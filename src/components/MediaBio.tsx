"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

export function MediaBio({ children }: { children: ReactNode }) {
  const bio = useRef<HTMLDivElement>(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(""), 4000);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copyBio() {
    const text = bio.current;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text.innerText.trim());
      setFeedback("Copied!");
    } catch {
      window.getSelection()?.selectAllChildren(text);
      setFeedback("Use your device’s Copy command.");
    }
  }

  return (
    <section className="media-bio" aria-labelledby="media-bio">
      <h2 id="media-bio">Media bio</h2>
      <div className="static-page-content" ref={bio}>{children}</div>
      <div className="bio-copy">
        <button type="button" onClick={copyBio}>Copy bio</button>
        <span role="status">{feedback}</span>
      </div>
      <figure className="press-photo">
        <Image src="/images/headshot.jpg" width={96} height={96} alt="Andy Sparks" />
        <figcaption>
          <a href="/images/andy-sparks-headshot.jpg" download="Andy-Sparks.jpg">Download headshot ↓</a>
          <span>JPG · 2,849 × 2,849</span>
          <span>Photo by Amy Little Photography</span>
        </figcaption>
      </figure>
    </section>
  );
}
