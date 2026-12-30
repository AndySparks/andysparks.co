"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Script from "next/script";
import "../styles/cookie-consent.css";

import { GA_ID, CONSENT_KEY, track } from "@/lib/analytics";

type Consent = "granted" | "denied" | null;

function getStoredConsent(): Consent {
  if (typeof window === "undefined") return null;
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener("consent-change", notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("consent-change", notify);
  };
}

export function CookieSettings() {
  return (
    <button className="cookie-settings" type="button"
      onClick={() => window.dispatchEvent(new Event("cookie-settings"))}>
      Cookies
    </button>
  );
}

export function CookieConsent() {
  const stored = useSyncExternalStore(subscribe, getStoredConsent, () => undefined);
  const [session, setSession] = useState<Consent>(null);
  const consent = session ?? stored;
  const [editing, setEditing] = useState(false);
  const visible = consent === null || editing;

  useEffect(() => {
    const edit = () => setEditing(true);
    window.addEventListener("cookie-settings", edit);
    return () => window.removeEventListener("cookie-settings", edit);
  }, []);

  useEffect(() => {
    if (consent === undefined) return;
    window[`ga-disable-${GA_ID}`] = consent !== "granted";
    if (consent !== "granted") return;
    function onClick(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest("a[data-course-interest]")) {
        track("course_interest");
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [consent]);

  function choose(value: Exclude<Consent, null>) {
    setEditing(false);
    window[`ga-disable-${GA_ID}`] = value === "denied";
    try {
      localStorage.setItem(CONSENT_KEY, value);
      setSession(null);
      window.dispatchEvent(new Event("consent-change"));
    } catch {
      setSession(value);
    }
  }

  return (
    <>
      {consent === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `}
          </Script>
        </>
      )}

      {visible && (
        <div className="cookie-banner" role="dialog" aria-label="Cookie consent">
          <p className="cookie-banner-text">
            {editing && consent ? `Analytics cookies are ${consent === "granted" ? "on" : "off"}.` : "This site uses cookies for analytics."}{" "}
            <a href="/legal">
              Learn more
            </a>
          </p>
          <div className="cookie-banner-actions">
            <button className="cookie-banner-decline" onClick={() => choose("denied")}>
              Decline
            </button>
            <button className="cookie-banner-accept" onClick={() => choose("granted")}>
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
}
