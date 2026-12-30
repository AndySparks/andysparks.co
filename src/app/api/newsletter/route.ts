import { Resend } from "resend";

const AUDIENCE_ID = "aff60c34-aad3-4f91-9875-7e2c6ee50fc3";

type NewsletterRequest = {
  email?: string;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as NewsletterRequest;
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
    return Response.json(
      { error: "Email is required." },
      { status: 400 }
    );
  }

  if (process.env.VERCEL_ENV !== "production") {
    return Response.json({ preview: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "Server misconfiguration." },
      { status: 500 }
    );
  }

  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.contacts.create({
      audienceId: AUDIENCE_ID,
      email,
      unsubscribed: false,
    });

    if (error || !data?.id) throw new Error("Contact not accepted");
  } catch {
    return Response.json(
      { error: "Could not confirm signup. Please try again." },
      { status: 502 }
    );
  }

  // A failed welcome note must not prompt a second subscription.
  try {
    const { data, error } = await resend.emails.send({
      from: "Andy Sparks <hi@andysparks.co>",
      to: email,
      subject: "Welcome to Essays by Andy",
      text: [
        "Thanks for subscribing. I’ll send you a note when I have something worth sharing.",
        "",
        "In the meantime, you can browse past essays at https://andysparks.co/essays",
        "",
        "Andy",
      ].join("\n"),
    });
    if (error || !data?.id) throw new Error("Welcome email not accepted");
  } catch {
    console.warn("Newsletter welcome email failed after signup");
    return Response.json({ success: true, welcomeSent: false });
  }
  return Response.json({ success: true, welcomeSent: true });
}
