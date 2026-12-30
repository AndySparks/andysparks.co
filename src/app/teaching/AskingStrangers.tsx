"use client";

import { track } from "@/lib/analytics";
import { useRef, useState } from "react";

// Study 1 reports mean requests needed for five yeses. Convert the observed mean
// to approximate yeses per ten requests, not individual probabilities.
const perTen = (requests: number) => Math.round(10 * 5 / requests);
const observed = perTen(10.5);

function verdict(guess: number) {
  if (guess === observed) return "Your guess matches the survey study. About 5 in 10 said yes.";
  return guess < observed ? "More people said yes than you expected." : "Fewer people said yes than you expected.";
}

export function AskingStrangers() {
  const [guess, setGuess] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);

  function changeView(show: boolean) {
    if (show) track("lesson_reveal");
    setRevealed(show);
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true });
      title.current?.scrollIntoView({ block: "start" });
    });
  }

  return (
    <div className="strangers">
      <p className="course-label">Try a lesson <a href="#session-05">Session 05 ↓</a></p>
      <h2 ref={title} tabIndex={-1}>
        {revealed ? verdict(guess)
          : "Would a stranger fill out a survey for you?"}
      </h2>
      <noscript>
        <style>{".strangers form { display: none; }"}</style>
        <p>People thought they’d have to ask about twenty strangers in person
            to get five to fill out a survey. It took about ten.</p>
        <a href="https://ecommons.cornell.edu/entities/publication/9c0adbfb-985c-4f7d-aae3-96959822bc4c">Read the study (2008) ↗</a>
      </noscript>
      {revealed ? (
        <div className="ask-results">
          <dl>
            {[
              { label: "Your guess", count: guess },
              { label: "Survey estimate", count: observed },
            ].map(({ label, count }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <span className="ask-count">
                    <span>{count}</span>
                    <small>of 10</small>
                  </span>
                  <span className="ask-dots" aria-hidden="true">
                    {Array.from({ length: 10 }, (_, i) => <i key={i} data-lit={i < count} />)}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p>People thought they’d have to ask about twenty strangers in person
            to get five to fill out a survey. It took about ten.</p>
          <p className="ask-takeaway">Now try asking a potential customer for fifteen minutes of their time. Who have you already counted out?</p>
          <div className="ask-actions">
            <a href="https://ecommons.cornell.edu/entities/publication/9c0adbfb-985c-4f7d-aae3-96959822bc4c">Read the study (2008) ↗</a>
            <button type="button" onClick={() => { setGuess(0); changeView(false); }}>Try again ↺</button>
          </div>
        </div>
      ) : (
        <form onSubmit={event => { event.preventDefault(); changeView(true); }}>
          <p>Imagine walking up to ten strangers, one at a time, and asking each to fill out a survey.</p>
          <p className="ask-question" id="ask-question">How many would say yes?</p>
          <div className="ask-people">
            {Array.from({ length: 10 }, (_, i) => (
              <button key={i} type="button" aria-label={"Predict " + (i + 1) + " out of 10"}
                data-lit={i < guess} aria-pressed={guess === i + 1}
                onClick={() => setGuess(i + 1)}>
                <span style={{ backgroundPosition: (i % 5) * 25 + "% " + (i < 5 ? "0%" : "100%") }} />
              </button>
            ))}
          </div>
          <div className="ask-scale">
            <input id="prediction" type="range" min="0" max="10" value={guess}
              aria-labelledby="ask-question"
              onChange={event => setGuess(event.target.valueAsNumber)} />
            <div aria-hidden="true">
              {Array.from({ length: 11 }, (_, n) => <span key={n}>{n}</span>)}
            </div>
          </div>
          <div className="ask-actions">
            <output htmlFor="prediction">{guess}<small> / 10</small></output>
            <button type="button" className="ask-clear" onClick={() => setGuess(0)}>Reset to 0</button>
            <button type="submit">See the research →</button>
          </div>
        </form>
      )}
    </div>
  );
}
