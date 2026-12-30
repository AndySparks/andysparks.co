"use client";

import { track } from "@/lib/analytics";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Script from "next/script";
import { Container } from "@/components/Container";
import "../../styles/static-page.css";
import "../../styles/contact.css";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string | HTMLElement,
        options: { sitekey: string; appearance: string; callback: (token: string) => void; "expired-callback": () => void; "error-callback": () => void }
      ) => string;
      reset: (widgetId: string) => void;
    };
  }
}

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "preview" | "sent" | "error">(
    "idle"
  );
  const [turnstileToken, setTurnstileToken] = useState("");
  const [verificationFailed, setVerificationFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const widgetIdRef = useRef<string | null>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);

  function verificationError() {
    setTurnstileToken("");
    setVerificationFailed(true);
  }

  function renderTurnstile() {
    if (
      siteKey &&
      window.turnstile &&
      turnstileContainerRef.current &&
      !widgetIdRef.current
    ) {
      widgetIdRef.current = window.turnstile.render(
        turnstileContainerRef.current,
        {
          sitekey: siteKey,
          appearance: "interaction-only",
          callback: (token: string) => {
            setVerificationFailed(false);
            setTurnstileToken(token);
          },
          "error-callback": verificationError,
          "expired-callback": () => setTurnstileToken(""),
        }
      );
    }
  }

  useEffect(() => {
    if (!siteKey || turnstileToken || verificationFailed) return;
    const timer = window.setTimeout(() => setVerificationFailed(true), 15000);
    return () => window.clearTimeout(timer);
  }, [turnstileToken, verificationFailed, attempt]);

  function retryVerification() {
    setVerificationFailed(false);
    if (!window.turnstile) setAttempt(n => n + 1);
    if (window.turnstile && widgetIdRef.current) {
      window.turnstile.reset(widgetIdRef.current);
    } else if (window.turnstile) {
      renderTurnstile();
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending" || !turnstileToken) return;
    setStatus("sending");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
      website: (form.elements.namedItem("website") as HTMLInputElement).value,
      "cf-turnstile-response": turnstileToken,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Message failed");
      const result = await res.json();
      if (result.preview) setStatus("preview");
      else if (result.success) {
        setStatus("sent");
        if (!data.website) track("contact_sent");
      } else throw new Error("Message not confirmed");
    } catch {
      setStatus("error");
      setTurnstileToken("");
      if (window.turnstile && widgetIdRef.current) {
        window.turnstile.reset(widgetIdRef.current);
      }
    }
  }

  return (
    <section className="static-page">
      {siteKey && <Script
        key={attempt}
        src={`https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit${attempt ? "&retryId=" + attempt : ""}`}
        onError={verificationError}
        onReady={renderTurnstile}
      />}
      <Container wide>
        <h1>Contact</h1>
        <div className="static-page-content contact-body">
          <p>
            Email me at <a href="mailto:hi@andysparks.co">hi@andysparks.co</a> or find me on{" "}
            <a href="https://x.com/andysparks">X</a>.
          </p>

          <p>
            Interested in <Link href="/coaching">coaching</Link>? Tell me a little about your company and what’s got you looking for a coach. We’ll start with a free 45-minute consultation.
          </p>
          <p>
            Inviting me to <Link href="/media">speak or join your podcast</Link>? I’d love to hear about your audience, the topic, and the date you have in mind.
          </p>

          {!siteKey ? null : status === "sent" || status === "preview" ? (
            <div className="contact-success">
              {status === "preview" ? (
                <p role="status">Preview only. No message was sent.</p>
              ) : (
                <p role="status"><strong>Message sent!</strong> I&rsquo;ll get back to you soon.</p>
              )}
            </div>
          ) : (
            <form method="post" action="/api/contact" className="contact-form" onSubmit={handleSubmit}>
              {/* Honeypot — hidden from humans, bots fill it in */}
              <div className="contact-hp" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
              />

              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
              />

              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={6} required />

              <div ref={turnstileContainerRef} className="contact-turnstile" />

              {verificationFailed && (
                <div className="contact-error" role="alert">
                  Verification didn’t finish. You can email <a href="mailto:hi@andysparks.co">hi@andysparks.co</a> instead.
                  <div><button type="button" onClick={retryVerification}>Try verification again</button></div>
                </div>
              )}
              <button
                type="submit"
                disabled={status === "sending" || !turnstileToken}
              >
                {status === "sending" ? "Sending\u2026" : "Send message"}
              </button>

              {status === "error" && (
                <p className="contact-error" role="alert">
                  I couldn’t confirm your message went through. Try again or email{" "}
                  <a href="mailto:hi@andysparks.co">hi@andysparks.co</a>.
                </p>
              )}
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
