import process from "node:process";

const BASE_URL = (
  process.env.SEO_BASE_URL ?? "http://localhost:3100"
).replace(/\/+$/, "");
const EXPECTED_ORIGIN = (
  process.env.SEO_EXPECTED_ORIGIN ?? "https://ugcflow.nexoraagent.online"
).replace(/\/+$/, "");

const errors = [];
const warnings = [];
const cache = new Map();

function error(message) {
  errors.push(message);
}

function warn(message) {
  warnings.push(message);
}

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function getMeta(html, key, value) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const attrs = {};
    for (const match of tag.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)) {
      attrs[match[1].toLowerCase()] = decodeEntities(match[2]);
    }
    if (attrs[key]?.toLowerCase() === value.toLowerCase()) return attrs.content ?? "";
  }
  return "";
}

function normalizePath(path) {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "");
}

async function fetchPath(path, { follow = true } = {}) {
  const normalized = normalizePath(path);
  if (cache.has(normalized)) return cache.get(normalized);

  const response = await fetch(`${BASE_URL}${normalized}`, { redirect: "follow" });
  const contentType = response.headers.get("content-type") ?? "";
  const text = contentType.includes("text") || contentType.includes("xml") || contentType.includes("json")
    ? await response.text()
    : "";
  const result = {
    status: response.status,
    url: response.url,
    contentType,
    text,
    ok: follow ? response.ok : response.status < 400,
  };
  cache.set(normalized, result);
  return result;
}

function extractInternalLinks(html) {
  const links = new Set();
  const hrefs = html.matchAll(/href="([^"]+)"/g);
  for (const match of hrefs) {
    const raw = decodeEntities(match[1]);
    if (!raw.startsWith("/") || raw.startsWith("//")) continue;
    if (raw.startsWith("/_next/") || raw.startsWith("/api/")) continue;
    if (/\.(?:png|jpg|jpeg|svg|webp|ico|css|js|xml|txt|woff2?)(?:\?|$)/i.test(raw)) continue;
    const clean = raw.split(/[?#]/)[0] || "/";
    links.add(normalizePath(clean));
  }
  return [...links];
}

function parseJsonLd(html, path) {
  const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  const types = new Set();
  for (const block of blocks) {
    try {
      const parsed = JSON.parse(block[1]);
      const nodes = Array.isArray(parsed) ? parsed.flat(Infinity) : [parsed];
      for (const node of nodes) {
        if (Array.isArray(node)) {
          for (const item of node) if (item?.["@type"]) types.add(item["@type"]);
        } else if (node?.["@type"]) {
          if (Array.isArray(node["@type"])) node["@type"].forEach((type) => types.add(type));
          else types.add(node["@type"]);
        }
      }
    } catch (err) {
      error(`${path}: invalid JSON-LD (${err.message})`);
    }
  }
  return types;
}

function expectSchema(path, types, required) {
  for (const type of required) {
    if (!types.has(type)) error(`${path}: missing ${type} JSON-LD schema`);
  }
}

const sitemapResponse = await fetchPath("/sitemap.xml");
if (sitemapResponse.status !== 200) {
  error(`/sitemap.xml returned ${sitemapResponse.status}`);
}

const sitemapLocs = [...sitemapResponse.text.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)].map((m) =>
  decodeEntities(m[1].trim()),
);

if (sitemapLocs.length === 0) error("sitemap.xml contains no URLs");

const sitemapRoutes = [];
for (const loc of sitemapLocs) {
  let parsed;
  try {
    parsed = new URL(loc);
  } catch {
    error(`sitemap contains invalid URL: ${loc}`);
    continue;
  }
  if (parsed.origin !== EXPECTED_ORIGIN) {
    error(`sitemap URL uses wrong origin: ${loc}`);
  }
  sitemapRoutes.push(normalizePath(parsed.pathname));
}

if (new Set(sitemapRoutes).size !== sitemapRoutes.length) {
  error("sitemap contains duplicate routes");
}
if (sitemapRoutes.includes("/login")) error("sitemap must not include /login");
if (sitemapRoutes.includes("/privacy") === false) error("sitemap missing /privacy");
if (sitemapRoutes.includes("/terms") === false) error("sitemap missing /terms");
if (sitemapRoutes.includes("/blog") === false) error("sitemap missing /blog");

const robots = await fetchPath("/robots.txt");
if (robots.status !== 200) error(`/robots.txt returned ${robots.status}`);
if (!robots.text.includes(`Sitemap: ${EXPECTED_ORIGIN}/sitemap.xml`)) {
  error("robots.txt does not reference the expected sitemap URL");
}
if (!robots.text.toLowerCase().includes("disallow: /api/")) error("robots.txt missing /api/ disallow");
if (!robots.text.toLowerCase().includes("disallow: /login")) error("robots.txt missing /login disallow");

const titles = new Map();
const descriptions = new Map();
const internalLinks = new Set();
const hashLinks = [];

for (const route of sitemapRoutes) {
  const response = await fetchPath(route);
  if (response.status !== 200) {
    error(`${route}: expected 200, got ${response.status}`);
    continue;
  }

  const html = response.text;
  const title = decodeEntities((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim());
  const description = getMeta(html, "name", "description");
  const canonical = decodeEntities(
    (html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1] ??
      html.match(/<link\b[^>]*href="([^"]+)"[^>]*rel="canonical"/i)?.[1] ?? ""),
  );
  const robotsMeta = `${getMeta(html, "name", "robots")} ${getMeta(html, "name", "googlebot")}`.toLowerCase();
  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  const expectedCanonical = normalizePath(route) === "/" ? `${EXPECTED_ORIGIN}/` : `${EXPECTED_ORIGIN}${normalizePath(route)}`;

  if (!title) error(`${route}: missing title`);
  if (title.length > 65) warn(`${route}: title is ${title.length} chars (${title})`);
  if (!description) error(`${route}: missing meta description`);
  if (description.length < 70) warn(`${route}: meta description is only ${description.length} chars`);
  if (description.length > 170) warn(`${route}: meta description is ${description.length} chars`);
  if (!canonical) error(`${route}: missing canonical`);
  if (canonical && normalizePath(canonical) !== normalizePath(expectedCanonical)) {
    error(`${route}: canonical is ${canonical}, expected ${expectedCanonical}`);
  }
  if (robotsMeta.includes("noindex")) error(`${route}: sitemap page is noindex`);
  if (h1Count !== 1) error(`${route}: expected exactly one h1, found ${h1Count}`);
  if (!/<html[^>]*lang="en-IN"/i.test(html)) warn(`${route}: html lang is not en-IN`);
  if (/https?:\/\/ugcflow\.in/i.test(html)) error(`${route}: references legacy domain ugcflow.in`);

  const ogUrl = getMeta(html, "property", "og:url");
  if (ogUrl && normalizePath(ogUrl) !== normalizePath(expectedCanonical)) {
    error(`${route}: og:url is ${ogUrl}, expected ${expectedCanonical}`);
  }
  const ogImage = getMeta(html, "property", "og:image");
  if (!ogImage) error(`${route}: missing og:image`);
  if (ogImage && !ogImage.startsWith(`${EXPECTED_ORIGIN}/`)) {
    error(`${route}: og:image is not absolute on the expected origin (${ogImage})`);
  }
  const twitterCard = getMeta(html, "name", "twitter:card");
  if (twitterCard !== "summary_large_image") error(`${route}: missing summary_large_image twitter card`);

  if (title) {
    if (titles.has(title)) error(`${route}: duplicate title also used by ${titles.get(title)}`);
    titles.set(title, route);
  }
  if (description) {
    if (descriptions.has(description)) {
      error(`${route}: duplicate description also used by ${descriptions.get(description)}`);
    }
    descriptions.set(description, route);
  }

  const schemaTypes = parseJsonLd(html, route);
  if (schemaTypes.size === 0) error(`${route}: no JSON-LD structured data`);

  if (route === "/") {
    expectSchema(route, schemaTypes, ["Organization", "WebSite", "SoftwareApplication", "FAQPage"]);
  } else if (route === "/blog") {
    expectSchema(route, schemaTypes, ["Blog", "BreadcrumbList"]);
  } else if (route.startsWith("/blog/")) {
    expectSchema(route, schemaTypes, ["BlogPosting", "BreadcrumbList", "FAQPage"]);
  } else if (route === "/privacy" || route === "/terms") {
    if (schemaTypes.size === 0) error(`${route}: legal page has no structured data`);
  } else {
    expectSchema(route, schemaTypes, ["WebPage", "BreadcrumbList", "FAQPage"]);
  }

  for (const link of extractInternalLinks(html)) internalLinks.add(link);

  for (const match of html.matchAll(/href="([^"]*#[^"]+)"/g)) {
    const raw = decodeEntities(match[1]);
    if (raw.startsWith("mailto:") || raw.startsWith("tel:") || /^https?:\/\//.test(raw)) continue;
    const [target, hash] = raw.split("#");
    if (!hash || hash === "waitlist-form") continue;
    const targetPath = target ? normalizePath(target) : route;
    hashLinks.push({ from: route, targetPath, hash });
  }
}

for (const { from, targetPath, hash } of hashLinks) {
  const targetResponse = await fetchPath(targetPath);
  if (targetResponse.status !== 200) {
    error(`${from}: hash link target ${targetPath}#${hash} returned ${targetResponse.status}`);
  } else if (!new RegExp(`id=["']${hash}["']`).test(targetResponse.text)) {
    error(`${from}: hash link #${hash} has no matching id on ${targetPath}`);
  }
}

for (const link of [...internalLinks].sort()) {
  const response = await fetchPath(link);
  if (response.status >= 400) error(`broken internal link: ${link} returned ${response.status}`);
}

const login = await fetchPath("/login");
if (login.status !== 200) error(`/login expected 200, got ${login.status}`);
else if (!getMeta(login.text, "name", "robots").toLowerCase().includes("noindex")) {
  error("/login must be noindex");
}
if (extractInternalLinks(login.text).some((link) => link === "/api/waitlist")) {
  warn("/login exposes an API link in HTML");
}

const missing = await fetchPath("/this-route-should-not-exist");
if (missing.status !== 404) error(`unknown route expected 404, got ${missing.status}`);

const og = await fetchPath("/og.png");
if (og.status !== 200) error(`/og.png returned ${og.status}`);
else if (!og.contentType.startsWith("image/")) error(`/og.png is not an image (${og.contentType})`);

const icon = await fetchPath("/icon.svg");
if (icon.status !== 200) error(`/icon.svg returned ${icon.status}`);

console.log(`SEO check against ${BASE_URL}`);
console.log(`Expected origin: ${EXPECTED_ORIGIN}`);
console.log(`Sitemap URLs checked: ${sitemapRoutes.length}`);
console.log(`Unique titles: ${titles.size}`);
console.log(`Unique descriptions: ${descriptions.size}`);
console.log(`Internal links checked: ${internalLinks.size}`);
console.log(`Warnings: ${warnings.length}`);
console.log(`Errors: ${errors.length}`);

for (const warning of warnings) console.log(`WARN  ${warning}`);
for (const message of errors) console.log(`ERROR ${message}`);

if (errors.length > 0) process.exit(1);
