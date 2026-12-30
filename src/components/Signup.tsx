"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";
import { usePathname } from "next/navigation";
import { useState } from "react";

type Status = "idle" | "sending" | "error" | "preview" | "done";

export function FooterSignup() {
  if (usePathname() === "/newsletter") {
    return <Link href="/essays">Browse the essay archive →</Link>;
  }
  return (
    <div className="site-footer-signup">
      <h3>Essays by Andy</h3>
      <p>Occasionally, I write something worth sharing. I’ll send it your way.</p>
      <Signup compact />
    </div>
  );
}

export function Signup({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const prefix = compact ? "site-footer-signup" : "newsletter";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const email = new FormData(form).get("email");
    setStatus("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Signup failed");
      const result = await res.json();
      if (result.preview) setStatus("preview");
      else if (result.success) {
        setStatus("done");
        track("newsletter_signup");
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return <p role="status" className={`${prefix}-success`}>You’re subscribed to Essays by Andy.</p>;
  }

  return (
    <>
      <noscript>To subscribe, email <a href="mailto:hi@andysparks.co?subject=Subscribe%20to%20Essays%20by%20Andy">hi@andysparks.co</a>.</noscript>
      <form method="post" action="/api/newsletter" className={`${prefix}-form`} onSubmit={handleSubmit}>
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-label="Email address"
          className={`${prefix}-input`}
          required
          readOnly={status === "sending"}
        />
        <button type="submit" className={`${prefix}-button`} disabled={status === "sending"}>
          {status === "sending" ? "Subscribing…" : "Subscribe"}
        </button>
      </form>
      {status === "preview" && <p role="status">Preview only. No subscription was created.</p>}
      {status === "error" && (
        <p role="alert" className={`${prefix}-error`}>
          I couldn’t confirm your subscription. Try again or email <a href="mailto:hi@andysparks.co">hi@andysparks.co</a>.
        </p>
      )}
    </>
  );
}
