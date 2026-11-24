// Read-only external smoke test. Never submits a lead or modifies production.
import assert from "node:assert/strict";
const origin = new URL(process.env.RTI_RELEASE_URL ?? "https://rtiinstitute.id");
assert.equal(origin.protocol, "https:");
assert.equal(origin.pathname, "/");
assert.ok(!origin.username && !origin.password && !origin.search && !origin.hash);
const routes = ["/", "/training-perbankan", "/in-house-training-perbankan", "/solusi-hrd-bank", "/program", "/regulasi", "/trust-center", "/trainer", "/kontak", "/request-tema"];
const failures = [];
async function check(label, run) {
  try { await run(); console.log("PASS", label); }
  catch (error) { failures.push(label); console.error("FAIL", label, error.message); }
}
async function get(path) {
  const response = await fetch(new URL(path, origin), { redirect: "follow", signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, "Unexpected HTTP response");
  assert.equal(new URL(response.url).origin, origin.origin, "Unexpected redirect origin");
  return { response, body: await response.text() };
}
for (const route of routes) {
  await check(route, async () => {
    const { response, body } = await get(route);
    assert.match(body, /<h1\b/i);
    assert.match(body, /<title\b[^>]*>[^<]+<\/title>/i);
    assert.match(body, /<link\b[^>]*rel=["']canonical["'][^>]*>/i);
    assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /noindex/i);
    assert.doesNotMatch(body.match(/<meta\b[^>]*name=["'](?:robots|googlebot)["'][^>]*>/gi)?.join(" ") ?? "", /noindex/i);
    if (route === "/") {
      assert.match(body, /id=["']quick-inquiry["']/);
      assert.doesNotMatch(body, /306 Program\s*→/i);
    }
  });
}
await check("robots.txt", async () => {
  const { body } = await get("/robots.txt");
  assert.doesNotMatch(body, /^Disallow:\s*\/\s*$/mi);
  assert.ok(body.includes(new URL("/sitemap.xml", origin).href), "Missing sitemap declaration");
});
await check("sitemap.xml", async () => {
  const { body } = await get("/sitemap.xml");
  assert.match(body, /<urlset\b/i);
  for (const route of routes) {
    const loc = route === "/" ? origin.origin : new URL(route, origin).href;
    assert.ok(body.includes("<loc>" + loc + (route === "/" ? "" : "</loc>")) || (route === "/" && body.includes("<loc>" + origin.href + "</loc>")), "Missing sitemap entry: " + route);
  }
});
if (failures.length) { console.error("Release not verified:", failures.join(", ")); process.exitCode = 1; }
else console.log("Read-only public SEO smoke test passed.");
