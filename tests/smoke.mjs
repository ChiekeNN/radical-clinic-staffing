// Run against a started production server: npm run test:smoke
import assert from "node:assert/strict";

const base = process.env.BASE_URL ?? "http://localhost:3000";
for (const path of ["/", "/about-us", "/clients", "/candidates", "/contact-us", "/diversity-equity-and-inclusion", "/privacy-policy", "/admin"]) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  const html = await response.text();
  if (["/", "/candidates", "/contact-us"].includes(path)) {
    assert.match(html, /mailto:hello@radicalclinicstaffing\.com/, path);
  }
  if (path === "/admin") assert.match(html, /Admin console unavailable/);
  if (path === "/candidates") assert.doesNotMatch(html, /Placeholder copy — written from the source site/);
  if (path === "/clients") {
    assert.doesNotMatch(html, /Placeholder copy — written from the source site|See how we work|Specimen · Cambridge, MA/);
    assert.match(html, /Start a search/);
  }
  if (path === "/candidates") assert.match(html, /Specimen · Cambridge, MA/);
  if (path === "/") {
    assert.match(html, /rel="icon"[^>]*href="\/favicon\.ico/);
    assert.match(html, /rel="icon"[^>]*href="\/icon\.svg/);
  }
}
for (const icon of ["/favicon.ico", "/icon.svg"]) {
  assert.equal((await fetch(new URL(icon, base))).status, 200, icon);
}
for (const image of ["lab-team.jpg", "candidate-bench.jpg", "dei-panel.jpg", "network-abstract.jpg", "hero-assay.jpg"]) {
  assert.equal((await fetch(new URL(`/images/${image}`, base))).status, 200, image);
}
assert.equal((await fetch(new URL("/api/health", base))).status, 200);
for (const [method, path] of [
  ["POST", "/api/contact"], ["POST", "/api/candidates"], ["POST", "/api/newsletter"],
  ["POST", "/api/admin/login"], ["GET", "/api/admin/messages"], ["POST", "/api/admin/stats"],
  ["PATCH", "/api/admin/stats/1"], ["DELETE", "/api/admin/stats/1"],
]) {
  const response = await fetch(new URL(path, base), { method });
  assert.equal(response.status, 503, `${method} ${path}`);
  assert.equal((await response.json()).ok, false);
}
console.log("Database-free smoke tests passed.");
