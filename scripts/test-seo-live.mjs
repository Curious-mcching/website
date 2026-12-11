import assert from "node:assert/strict";
import env from "@next/env";
import { getSiteUrl, homeDescription, homeTitle } from "../src/lib/seo.ts";

env.loadEnvConfig(process.cwd(), true);
const base = new URL(process.env.TEST_BASE_URL || "http://127.0.0.1:3000");
assert.ok(["localhost", "127.0.0.1"].includes(base.hostname), "Use a local preview for this read-only check.");
const origin = getSiteUrl();

async function read(path) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, `${path} must respond successfully`);
  return { html: await response.text(), type: response.headers.get("content-type") };
}

const { html } = await read("/");
const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
assert.equal((body.match(/<h1\b/gi) || []).length, 1, "Homepage must have exactly one h1.");
const levels = [...body.matchAll(/<h([1-6])\b/gi)].map((match) => Number(match[1]));
assert.ok(levels.every((level, index) => index === 0 || level <= levels[index - 1] + 1), "Homepage headings must not skip levels.");
assert.ok(body.includes("I help organizations figure out"), "Core introduction must be in server HTML.");
assert.ok(body.includes("Growth doesn’t stop at acquisition."), "Expanded story copy must be in server HTML.");
assert.ok(body.includes("Let’s explore how we could work together"));
assert.ok(body.includes("Ideas are taking shape.") || body.includes('class="pov-card"'), "Writing library must be server-rendered, not only fetched after hydration.");
assert.ok(html.includes(`<title>${homeTitle.replace(/&/g, "&amp;")}</title>`));
assert.ok(html.includes(`name="description" content="${homeDescription}"`));
assert.ok(html.includes('property="og:title"'));
assert.ok(html.includes('property="og:description"'));
if (origin) {
  // Next normalizes root metadata URLs without a trailing slash.
  const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
  const openGraphUrl = html.match(/<meta\b[^>]*property="og:url"[^>]*content="([^"]+)"/)?.[1];
  assert.equal(new URL(canonical).href, origin.href);
  assert.equal(new URL(openGraphUrl).href, origin.href);
  assert.ok(html.includes('name="robots" content="index, follow"'));
} else {
  assert.equal(body.includes('rel="canonical"'), false);
  assert.ok(html.includes('name="robots" content="noindex, follow"'));
}
const structured = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((match) => JSON.parse(match[1]));
const graph = structured.flatMap((schema) => schema["@graph"] || [schema]);
for (const type of ["Person", "WebSite", "WebPage"]) assert.ok(graph.some((item) => item["@type"] === type));
if (origin) {
  for (const entity of graph) assert.equal(entity.url, origin.href, "Homepage schema URLs must use the confirmed public origin.");
  assert.equal(graph.find((item) => item["@type"] === "Person").image, new URL("/images/michelle-ching-2025.jpg", origin).href);
}
for (const match of body.matchAll(/<img\b[^>]*>/gi)) {
  assert.ok(/\balt="[^"]*"/.test(match[0]), "Every image needs an alt attribute.");
  assert.ok(/data-nimg="fill"/.test(match[0]) || (/\bwidth="/.test(match[0]) && /\bheight="/.test(match[0])), "Images need dimensions or responsive framework fill.");
}

const { html: robots } = await read("/robots.txt");
for (const agent of ["*", "GPTBot", "ClaudeBot", "Google-Extended", "PerplexityBot", "OAI-SearchBot"]) assert.ok(robots.includes(`User-agent: ${agent}\nAllow: /`));
if (origin) assert.ok(robots.includes(`Sitemap: ${new URL("/sitemap.xml", origin).href}`));
const { html: sitemap, type: sitemapType } = await read("/sitemap.xml");
assert.ok(sitemapType.includes("xml"));
assert.ok(sitemap.includes("http://www.sitemaps.org/schemas/sitemap/0.9"));
assert.equal(sitemap.includes("/studio"), false);
if (origin) assert.ok(sitemap.includes(`<loc>${origin.href}</loc>`));
const { html: llms } = await read("/llms.txt");
assert.ok(llms.startsWith("# Michelle Ching\n"));
assert.ok(llms.includes("## Core offerings"));
assert.ok(llms.includes("/#connect"));
if (origin) assert.ok(llms.includes(new URL("/#connect", origin).href));

if (process.argv.includes("--production")) {
  assert.equal((await fetch(new URL("/studio", base))).status, 404, "The publishing studio must stay unavailable in production.");
} else {
  const { html: studio } = await read("/studio");
  assert.ok(studio.includes("<title>Publishing Studio | Michelle Ching</title>"));
  assert.ok(studio.includes('name="robots" content="noindex, follow"'));
  assert.equal((studio.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").match(/<h1\b/gi) || []).length, 1);
}
console.log("PASS: raw server HTML, heading hierarchy, alt/dimensions, JSON-LD, crawler files and local studio metadata.");
if (!origin) console.log("DOMAIN PENDING: canonical URLs, og:url, the absolute robots Sitemap directive and nonempty sitemap require SITE_URL.");
