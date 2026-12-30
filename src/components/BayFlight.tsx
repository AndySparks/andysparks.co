"use client";

import { useEffect, useRef, useState } from "react";

// Five poses, from a shallow glide through a full stroke and back.
// The far wing is foreshortened as the bird banks toward the trees.
const near = [
  "M31 23 Q23 25 18 29 L7 32 L14 32 L11 34 Q21 33 26 28 Z",
  "M31 23 Q28 11 22 8 L10 3 L15 8 L11 7 Q18 14 26 28 Z",
  "M31 23 Q27 21 20 21 L7 24 L14 24 L10 26 Q19 25 26 28 Z",
  "M31 23 Q29 32 23 37 L14 42 L17 38 L13 39 Q21 32 26 28 Z",
  "M31 23 Q23 25 18 29 L7 32 L14 32 L11 34 Q21 33 26 28 Z",
];
const far = [
  "M28 24 Q31 12 42 12 Q36 15 34 25 Z",
  "M28 24 Q29 10 36 5 Q33 11 34 25 Z",
  "M28 24 Q34 19 42 20 Q36 22 34 25 Z",
  "M28 24 Q32 32 39 34 Q36 31 34 25 Z",
  "M28 24 Q31 12 42 12 Q36 15 34 25 Z",
];

// The second pair starts half a stroke before the bottom of cross-bay
// (350ms delay + 55% of 8s). Both wings are pushing down as the climb begins.
const wingbeats = { begin: ".65s;4.525s", dur: ".45s", repeatCount: 2 };

export function BayFlight() {
  const sky = useRef<HTMLDivElement>(null);
  const [flying, setFlying] = useState(false);

  useEffect(() => {
    if (!sky.current || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.95) return;
      observer.disconnect();
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setFlying(true);
      }
    }, { threshold: 0.95 });
    observer.observe(sky.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bay-sky" ref={sky} aria-hidden="true">
      {flying && (
        <div className="bay-crossing" onAnimationEnd={() => setFlying(false)}>
          <svg viewBox="0 0 48 48" fill="currentColor">
            <path d={far[0]} opacity=".7">
              <animate attributeName="d" values={far.join(";")} {...wingbeats} />
            </path>
            <path d="M2 26L18 23Q23 21 31 22L38 20Q43 19 46 23L42 23Q37 28 27 28L17 27L9 30L8 27L7 27L8 30L3 32Z" />
            <path d={near[0]}>
              <animate attributeName="d" values={near.join(";")} {...wingbeats} />
            </path>
          </svg>
        </div>
      )}
    </div>
  );
}
