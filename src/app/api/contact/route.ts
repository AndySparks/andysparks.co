import { Resend } from "resend";

type ContactRequest = {
  name?: string;
  email?: string;
  message?: string;
  website?: string;
  "cf-turnstile-response"?: string;
};

type TurnstileVerifyResponse = {
  success: boolean;
  "error-codes"?: string[];
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null) ?? {}) as ContactRequest;
  const { name, email, message, website } = body;
  const turnstileToken = body["cf-turnstile-response"];

  // Honeypot check — if the hidden field has a value, it's a bot
  if (website) {
    // Return 200 so bots think it worked
    return Response.json({ success: true });
  }

  if (
    typeof name !== "string" || !name.trim() ||
    typeof message !== "string" || !message.trim() ||
    typeof email !== "string" || !/^[^\s@]+@[^\s@]+$/.test(email)
  ) {
    return Response.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  if (process.env.VERCEL_ENV !== "production") {
    return Response.json({ preview: true });
  }

  // Verify Turnstile token — fail closed if secret is missing
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  const apiKey = process.env.RESEND_API_KEY;
  if (!turnstileSecret || !apiKey) {
    return Response.json(
      { error: "Server misconfiguration." },
      { status: 500 }
    );
  }

  try {
    const verification = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: turnstileToken || "",
        }),
      }
    );
    if (!verification.ok) throw new Error("Verification unavailable");
    const result = (await verification.json()) as TurnstileVerifyResponse;
    if (!result.success) {
      return Response.json(
        { error: "Verification failed. Please try again." },
        { status: 400 }
      );
    }

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: "Contact Form <contact@andysparks.co>",
      to: "hi@andysparks.co",
      replyTo: email,
      subject: `Contact form: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error || !data?.id) throw new Error("Message not accepted");
    return Response.json({ success: true });
  } catch {
    return Response.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
