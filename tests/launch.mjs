// Run against a local production-mode server after a production-mode build.
import assert from "node:assert/strict";
import fs from "node:fs";

const base = process.argv[2] || "http://127.0.0.1:3000";
const origin = "https://andysparks.co";
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
const pages = new Map();
const links = new Set();
const images = new Set();
for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  assert.equal(new URL(url).origin, origin);
  const path = new URL(url).pathname;
  assert(!pages.has(path), path);
  const res = await fetch(base + path, { redirect: "manual" });
  assert.equal(res.status, 200, path);
  const html = await res.text();
  pages.set(path, html);
  assert(!html.includes("noindex") && !html.includes("Portrait draft"), path);
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(new URL(canonical).href, new URL(url).href, path);
  const meta = name => html.match(new RegExp('(?:property|name)="' + name + '" content="([^"]+)"'))?.[1];
  assert.equal(new URL(meta("og:url")).href, new URL(url).href, path);
  for (const name of ["description","og:title","og:description","og:image:alt","twitter:title","twitter:description","twitter:image:alt"]) {
    assert(meta(name), path + " missing " + name);
  }
  const image = new URL(meta("og:image"));
  assert.equal(image.origin, origin);
  assert.equal(meta("twitter:image"), image.href, path);
  if (path.startsWith("/essays/")) assert(image.pathname.startsWith("/images/essays/ink/"), path);
  if (["/", "/contact", "/media", "/legal"].includes(path)) {
    assert.equal(image.pathname, "/share/home-goose.jpg", path);
    assert.match(meta("og:image:alt"), /Goose patch/, path);
    assert.equal(meta("twitter:image:alt"), meta("og:image:alt"), path);
  }
  images.add(image.pathname);
  for (const [, href] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
    const target = new URL(href, url);
    if (target.origin === origin) links.add(target.pathname + target.hash);
  }
}
assert.equal(pages.size, 11 + fs.readdirSync("content/essays").filter(f => f.endsWith(".md")).length);
for (const path of ["/about/index", "/about/feature"]) {
  assert.equal((await fetch(base + path)).status, 404, path);
}
assert.equal((await fetch(base + "/images/headshot.jpg")).status, 200);
const about = pages.get("/about");
const coaching = pages.get("/coaching");
assert(about.includes("mag-feature") && !about.includes('id="caves"'));
for (const chapter of ["how-i-got-here", "coaching", "teaching", "writing", "library", "side-quests"]) {
  assert(about.includes(`id="${chapter}"`), chapter);
}
assert(coaching.includes("coaching-profile") && coaching.includes("profile-dialogue"));
for (const html of [about, coaching]) assert(!html.includes("coaching-preview.jpg"));
assert.equal(pages.get("/newsletter").match(/<form\b/g)?.length, 1);
for (const path of ["/coaching", "/coaching/logistics", "/contact"]) {
  assert(pages.get(path).includes("free 45-minute consultation"), path);
}
const homeCard = fs.readFileSync("public/share/home-goose.jpg");
for (const path of ["/share/home.jpg", "/share/home-goose.jpg"]) {
  const res = await fetch(base + path);
  assert.equal(res.status, 200, path);
  assert.deepEqual(Buffer.from(await res.arrayBuffer()), homeCard, path);
}
for (const path of images) {
  const res = await fetch(base + path);
  assert(res.ok && res.headers.get("content-type")?.startsWith("image/"), path);
  await res.body.cancel();
}
for (const link of links) {
  const [path, id] = link.split("#");
  if (pages.has(path)) {
    if (id) assert(pages.get(path).includes('id="' + decodeURIComponent(id) + '"'), link);
  } else {
    const res = await fetch(base + path, {method: "HEAD"});
    assert(res.ok, link);
  }
}
for (const path of ["/about-ohio","/about-portrait","/about-questions","/talks","/no-such-page"]) {
  assert.equal((await fetch(base + path)).status, 404, path);
}
console.log(pages.size, "pages,", images.size, "share images,", links.size, "internal destinations checked");
