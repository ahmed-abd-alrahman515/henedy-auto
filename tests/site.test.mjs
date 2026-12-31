// End-to-end checks against a running site. No dependencies: Node's built-in test runner.
//   npm run build && npm start            (with NEXT_PUBLIC_SITE_URL set)
//   BASE_URL=http://localhost:3000 SITE_URL=https://heneidyauto.com npm test
// or against production: BASE_URL=https://heneidyauto.com npm test
import { test } from "node:test";
import assert from "node:assert/strict";

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const SITE = (process.env.SITE_URL ?? "https://heneidyauto.com").replace(/\/$/, "");
const SLUGS = ["fortuner-2021", "lexus-lx570", "land-cruiser", "fortuner-black", "fortuner-silver", "corolla", "mercedes-e250", "mercedes-c180"];
const ROUTES = ["/", "/cars", ...SLUGS.map((s) => `/cars/${s}`)];

const get = (path, headers = {}) => fetch(BASE + path, { headers, redirect: "manual" });
const jsonLd = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
const types = (blocks) => blocks.flatMap((b) => (b["@graph"] ?? [b]).map((n) => n["@type"]));

for (const route of ROUTES) {
  test(`HTML ${route}`, async () => {
    const res = await get(route);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type"), /text\/html/);
    assert.equal(res.headers.get("x-robots-tag"), null, "HTML must never carry the Markdown noindex");
    // Vary on the HTML is set by Next.js itself and replaces the config header, so it is not asserted here.
    // The Markdown version is chosen by a header rewrite before any cache, and the Markdown response sends Vary: Accept.
    assert.match(res.headers.get("link") ?? "", /rel="describedby"/, "Link describedby");
    const html = await res.text();
    assert.match(html, /<html lang="ar" dir="rtl"/);
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, "one h1");
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(canonical, route === "/" ? SITE : SITE + route);
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/);
    for (const img of html.match(/<img [^>]*>/g) ?? []) assert.match(img, /alt="/, "img has alt");
    const blocks = jsonLd(html);
    const t = types(blocks);
    assert.ok(t.includes("AutoDealer"), "AutoDealer");
    if (route !== "/") assert.ok(t.includes("BreadcrumbList"), "BreadcrumbList");
    assert.doesNotMatch(JSON.stringify(blocks), /aggregateRating|"review"/, "no ratings or reviews");
  });

  test(`Markdown ${route}`, async () => {
    const res = await get(route, { accept: "text/markdown" });
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type"), /text\/markdown/);
    assert.match(res.headers.get("vary") ?? "", /(^|,)\s*accept\s*(,|$)/i);
    assert.match(res.headers.get("x-robots-tag") ?? "", /noindex/);
    const md = await res.text();
    assert.match(md, /^---\nagent:\n[\s\S]*?\n---\n\n# /, "front-matter then a heading");
    assert.match(md, /01016364393|\+201016364393/);
    const dot = await get(route === "/" ? "/index.md" : `${route}.md`);
    assert.equal(dot.status, 200);
    assert.equal(await dot.text(), md);
  });
}

test("robots.txt and sitemap.xml", async () => {
  const robots = await (await get("/robots.txt")).text();
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Content-Signal: search=yes, ai-input=yes, ai-train=no/);
  assert.match(robots, new RegExp(`Sitemap: ${SITE}/sitemap.xml`));
  const sitemap = await (await get("/sitemap.xml")).text();
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs.sort(), ROUTES.map((r) => SITE + r).sort());
  assert.ok((sitemap.match(/<video:video>/g) ?? []).length >= 1, "video sitemap entries");
});

test("llms.txt", async () => {
  const res = await get("/llms.txt");
  assert.equal(res.status, 200);
  const txt = await res.text();
  assert.match(txt, /^# /);
  for (const s of SLUGS) assert.ok(txt.includes(`/cars/${s}`), s);
});

test("unknown car is not indexable", async () => {
  // The first request to an unknown slug can stream as 200 before notFound() runs; it then carries noindex.
  const res = await get(`/cars/not-a-car-${Date.now()}`);
  if (res.status !== 404) assert.match(await res.text(), /<meta name="robots" content="noindex"/);
});

test("agent search", async () => {
  const res = await get(`/.well-known/search?q=${encodeURIComponent("لاند كروزر")}`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /text\/markdown/);
  const md = await res.text();
  assert.match(md, /^# Search results/);
  assert.ok(md.includes("/cars/land-cruiser"));
  assert.equal((await get("/.well-known/search")).status, 400);
});

test("agent discovery files", async () => {
  const idx = await (await get("/.well-known/agent-skills/index.json")).json();
  const skill = idx.skills[0];
  const body = await (await get(new URL(skill.url).pathname)).text();
  const { createHash } = await import("node:crypto");
  assert.equal(skill.digest, `sha256:${createHash("sha256").update(body, "utf8").digest("hex")}`, "skill digest");
  const cat = await get("/.well-known/ard.json");
  assert.match(cat.headers.get("content-type"), /application\/ai-catalog\+json/);
  assert.ok((await cat.json()).entries.length > 0);
  const api = await get("/.well-known/api-catalog");
  assert.match(api.headers.get("content-type"), /application\/linkset\+json/);
  assert.ok((await api.json()).linkset.length > 0);
  const home = await (await get("/")).text();
  assert.match(home, /<meta name="agent:endpoint" content="[^"]+\/\.well-known\/search\?q=\{query\}"/);
});

test("MCP server: card, catalog, initialize, tools", async () => {
  const card = await fetch(`${BASE}/mcp/server-card`);
  assert.equal(card.status, 200);
  assert.match(card.headers.get("content-type"), /application\/mcp-server-card\+json/);
  assert.equal(card.headers.get("access-control-allow-origin"), "*");
  const c = await card.json();
  assert.equal(c.$schema, "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json");
  assert.match(c.name, /^[a-z0-9.-]+\/[a-z0-9-]+$/);
  assert.ok(c.description.length <= 100);
  assert.equal(c.remotes[0].type, "streamable-http");
  assert.equal(c.remotes[0].url, `${SITE}/mcp`);

  const cat = await (await fetch(`${BASE}/.well-known/ai-catalog.json`)).json();
  assert.ok(cat.entries.some((e) => e.type === "application/mcp-server-card+json" && e.url === `${SITE}/mcp/server-card`));

  const rpc = async (body) => {
    const r = await fetch(`${BASE}/mcp`, { method: "POST", headers: { "content-type": "application/json", accept: "application/json, text/event-stream" }, body: JSON.stringify(body) });
    return { status: r.status, body: r.status === 202 ? null : await r.json() };
  };
  const init = await rpc({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } } });
  assert.equal(init.body.result.protocolVersion, "2025-06-18");
  assert.ok(init.body.result.capabilities.tools);
  assert.equal((await rpc({ jsonrpc: "2.0", method: "notifications/initialized" })).status, 202);
  const list = await rpc({ jsonrpc: "2.0", id: 2, method: "tools/list" });
  assert.deepEqual(list.body.result.tools.map((t) => t.name).sort(), ["get_page", "list_cars", "search_site"]);
  const search = await rpc({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "search_site", arguments: { query: "لكزس" } } });
  assert.match(search.body.result.content[0].text, /LX570/);
  const pageRes = await rpc({ jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "get_page", arguments: { path: "/cars/fortuner-2021" } } });
  assert.match(pageRes.body.result.content[0].text, /2021/);
  const bad = await rpc({ jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "get_page", arguments: { path: "/../etc" } } });
  assert.equal(bad.body.result.isError, true);
  assert.equal((await rpc({ jsonrpc: "2.0", id: 6, method: "nope" })).body.error.code, -32601);
  assert.equal((await fetch(`${BASE}/mcp`)).status, 405);
});
