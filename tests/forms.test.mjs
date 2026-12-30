// Run with Node 24+ via node --test tests/forms.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { POST as contact } from "../src/app/api/contact/route.ts";
import { POST as subscribe } from "../src/app/api/newsletter/route.ts";

const body = { email: "reader@example.com", name: "Reader", message: "Hello", "cf-turnstile-response": "test" };
const request = () => new Request("http://localhost/", { method: "POST", body: JSON.stringify(body) });

function providers(t, responses) {
  t.mock.method(globalThis, "fetch", async url => {
    const next = responses.shift();
    assert.ok(next, "unexpected network request");
    assert.ok(String(url).includes(next[0]));
    if (next[1] === null) throw new Error("offline");
    return Response.json(next[1], { status: next[2] ?? 200 });
  });
  t.after(() => assert.equal(responses.length, 0));
}

const verified = ["siteverify", { success: true }];
const accepted = ["emails", { id: "message" }];
const created = ["contacts", { id: "contact" }];
const rejected = { name: "validation_error", message: "rejected" };

process.env.VERCEL_ENV = "production";
process.env.RESEND_API_KEY = "test";
process.env.TURNSTILE_SECRET_KEY = "test";

test("contact rejects provider errors and accepts a verified retry", async t => {
  providers(t, [verified, ["emails", rejected, 422], verified, accepted]);
  assert.equal((await contact(request())).ok, false);
  assert.deepEqual(await (await contact(request())).json(), { success: true });
});

test("verification failure and network loss do not send mail", async t => {
  providers(t, [["siteverify", { success: false }], ["siteverify", null]]);
  assert.equal((await contact(request())).status, 400);
  assert.equal((await contact(request())).status, 500);
});

test("failed signup stops before the welcome email and permits a retry", async t => {
  providers(t, [["contacts", rejected, 422], created, accepted]);
  assert.equal((await subscribe(request())).ok, false);
  assert.deepEqual(await (await subscribe(request())).json(), { success: true, welcomeSent: true });
});

test("a welcome failure does not undo the signup", async t => {
  providers(t, [created, ["emails", rejected, 422]]);
  assert.deepEqual(await (await subscribe(request())).json(), { success: true, welcomeSent: false });
});

test("preview does not call external services", async t => {
  process.env.VERCEL_ENV = "preview";
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.error());
  for (const handler of [contact, subscribe]) {
    assert.deepEqual(await (await handler(request())).json(), { preview: true });
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test("local development cannot send mail or subscribe real addresses", async t => {
  delete process.env.VERCEL_ENV;
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.error());
  for (const handler of [contact, subscribe]) {
    assert.deepEqual(await (await handler(request())).json(), { preview: true });
  }
  assert.equal(fetch.mock.callCount(), 0);
});
