// Strict allowlist. Never pass field values, guesses, or contact details.
type EventName = "newsletter_signup" | "contact_sent" | "lesson_reveal" | "course_interest";
export const GA_ID = "G-Q6TXGGC33Q";
export const CONSENT_KEY = "cookie-consent";

declare global {
  interface Window {
    gtag?: (command: "event", name: EventName) => void;
    "ga-disable-G-Q6TXGGC33Q"?: boolean;
  }
}

export function track(name: EventName) {
  try {
    if (window[`ga-disable-${GA_ID}`] === false) window.gtag?.("event", name);
  } catch {
    // Analytics must never turn a successful submission into an error.
  }
}
