import test from "node:test";
import assert from "node:assert/strict";
import { track, GA_ID } from "../src/lib/analytics.ts";

test("custom events require explicit consent and contain only the event name", t => {
  const calls = [];
  globalThis.window = { gtag: (...args) => calls.push(args) };
  t.after(() => { delete globalThis.window; });
  const key = `ga-disable-${GA_ID}`;
  track("contact_sent");
  window[key] = true;
  track("contact_sent");
  window[key] = false;
  track("newsletter_signup");
  window[key] = true;
  track("lesson_reveal");
  assert.deepEqual(calls, [["event", "newsletter_signup"]]);
});

test("an unavailable analytics provider cannot break a form", t => {
  globalThis.window = {
    [`ga-disable-${GA_ID}`]: false,
    gtag() { throw new Error("unavailable"); },
  };
  t.after(() => { delete globalThis.window; });
  assert.doesNotThrow(() => track("contact_sent"));
});
