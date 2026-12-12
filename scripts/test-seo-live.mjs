import assert from "node:assert/strict";
import env from "@next/env";
import { bestFitScenarios, careerImpact, getSiteUrl, homeDescription, homeTitle, profileUpdatedAt } from "../src/lib/seo.ts";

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
assert.ok(body.replace(/<[^>]*>/g, "").includes("I build stronger brands, unlock growth and lead teams through change."), "Core introduction must be in server HTML.");
assert.ok(body.includes('data-portrait="casual"') && body.includes("michelle-hero-casual-cutout.png"), "Homepage must use the approved casual portrait.");
assert.ok(body.includes("Exploring my next full-time senior marketing leadership role."));
assert.ok(body.includes("Also open to select fractional CMO and advisory engagements."));
assert.ok(body.includes("Growth doesn’t stop at acquisition."), "Expanded story copy must be in server HTML.");
assert.ok(body.includes("Let’s explore how we could work together"));
const leadershipCapabilities = body.slice(body.indexOf('<section id="expertise"'), body.indexOf('<section id="best-fit"'));
assert.ok(leadershipCapabilities.includes("The leadership"));
assert.ok(leadershipCapabilities.includes("Discuss a leadership opportunity"));
assert.ok(leadershipCapabilities.includes('href="/?conversation=executive#connect"'));
assert.equal(leadershipCapabilities.includes("conversation=advisory"), false, "Primary capabilities must not funnel recruiters into advisory.");
assert.equal(leadershipCapabilities.includes("conversation=speaking"), false);
assert.ok(leadershipCapabilities.includes("Team &amp; organizational leadership"));
assert.equal((leadershipCapabilities.match(/href="#experience"/g) || []).length, 4, "Capability cards should lead to evidence, not enquiry categories.");
const readableBody = body.replace(/&amp;/g, "&");
const readableText = readableBody.replace(/<[^>]*>/g, "");
for (const metric of careerImpact) {
  assert.ok(readableText.includes(metric.value), "Career evidence must be server-rendered.");
  assert.ok(readableBody.includes(metric.label));
}
for (const scenario of bestFitScenarios) {
  assert.ok(readableBody.includes(scenario.title), "Best-fit headings must be server-rendered.");
  assert.ok(readableBody.includes(scenario.description));
}
assert.equal(body.includes('class="leadership-comparison"'), false, "The comparison table must be removed.");
assert.ok(body.includes("Where I can make"));
assert.ok(body.includes("Also available for select engagements."));
const footer = body.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
assert.ok(footer, "The page must retain its footer.");
assert.equal(/Updated|Toronto|Always curious/i.test(footer), false, "The footer must omit the update date, location and tagline.");
const supportSection = body.match(/<section\b[^>]*id="leadership-models"[\s\S]*?<\/section>/)?.[0];
assert.ok(supportSection?.includes("Let’s connect"));
assert.equal(supportSection?.includes("profile-freshness"), false, "The secondary offering must not contain the date.");
assert.ok(body.includes("Ideas are taking shape.") || body.includes('class="pov-card"'), "Writing library must be server-rendered, not only fetched after hydration.");
assert.ok(html.includes(`<title>${homeTitle.replace(/&/g, "&amp;")}</title>`));
assert.ok(html.includes(`name="description" content="${homeDescription}"`));
assert.ok(html.includes('property="og:title"'));
assert.ok(html.includes('property="og:description"'));
assert.ok(html.includes('name="twitter:card" content="summary_large_image"'));
const shareImage = html.match(/<meta\b[^>]*property="og:image"[^>]*content="([^"]+)"/)?.[1];
const twitterImage = html.match(/<meta\b[^>]*name="twitter:image"[^>]*content="([^"]+)"/)?.[1];
assert.equal(new URL(shareImage).pathname, "/opengraph-image");
assert.equal(new URL(twitterImage).pathname, "/opengraph-image");
if (origin) {
  assert.equal(new URL(shareImage).origin, origin.origin);
  assert.equal(new URL(twitterImage).origin, origin.origin);
}
const localShareImage = new URL(new URL(shareImage).pathname + new URL(shareImage).search, base);
const imageResponse = await fetch(localShareImage);
assert.equal(imageResponse.status, 200, "Share-preview image must render successfully.");
assert.ok(imageResponse.headers.get("content-type").includes("image/png"));
const imageBytes = Buffer.from(await imageResponse.arrayBuffer());
assert.deepEqual([...imageBytes.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
assert.equal(imageBytes.readUInt32BE(16), 1200);
assert.equal(imageBytes.readUInt32BE(20), 630);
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
const profile = graph.find((item) => item["@type"] === "Person");
assert.ok(profile.jobTitle.includes("Fractional CMO"));
assert.ok(profile.jobTitle.includes("Keynote Speaker"));
assert.ok(profile.award.includes("19+"));
assert.equal(profile.makesOffer.length, 3);
const webPage = graph.find((item) => item["@type"] === "WebPage");
assert.equal(webPage.dateModified, profileUpdatedAt);
assert.equal(profile.subjectOf["@id"], webPage["@id"]);
for (const match of body.matchAll(/<img\b[^>]*>/gi)) {
  assert.ok(/\balt="[^"]*"/.test(match[0]), "Every image needs an alt attribute.");
  assert.ok(/data-nimg="fill"/.test(match[0]) || (/\bwidth="/.test(match[0]) && /\bheight="/.test(match[0])), "Images need dimensions or responsive framework fill.");
  if (!match[0].includes("layered-possibilities-hero") && !/class="hero-portrait"/.test(match[0])) assert.ok(/loading="lazy"/.test(match[0]), "Below-the-fold images should be lazy-loaded.");
}
assert.ok(/<header\b[^>]*class="hero-copy"/.test(body));
assert.ok(/<header\b[^>]*class="section-heading leadership-intro"/.test(body));

const { html: robots } = await read("/robots.txt");
for (const agent of ["*", "GPTBot", "ClaudeBot", "Google-Extended", "PerplexityBot", "OAI-SearchBot"]) assert.ok(robots.includes(`User-agent: ${agent}\nAllow: /`));
if (origin) assert.ok(robots.includes(`Sitemap: ${new URL("/sitemap.xml", origin).href}`));
const { html: sitemap, type: sitemapType } = await read("/sitemap.xml");
assert.ok(sitemapType.includes("xml"));
assert.ok(sitemap.includes("http://www.sitemaps.org/schemas/sitemap/0.9"));
assert.equal(sitemap.includes("/studio"), false);
assert.ok(sitemap.includes(`<lastmod>${profileUpdatedAt}</lastmod>`));
if (origin) assert.ok(sitemap.includes(`<loc>${origin.href}</loc>`));
const { html: llms } = await read("/llms.txt");
assert.ok(llms.startsWith("# Michelle Ching\n"));
for (const heading of ["Professional biography", "Fractional CMO scope", "Executive advisory retainers", "Keynote speaking and leadership conversations"]) assert.ok(llms.includes(`## ${heading}`));
assert.ok(llms.includes("/#connect"));
if (origin) assert.ok(llms.includes(new URL("/#connect", origin).href));

for (const agent of ["OAI-SearchBot", "PerplexityBot", "GPTBot", "Google-Extended"]) {
  const response = await fetch(base, { headers: { "User-Agent": agent } });
  assert.equal(response.status, 200, `${agent} must receive the homepage.`);
  const crawlerHtml = await response.text();
  assert.ok(crawlerHtml.replace(/<[^>]*>/g, "").includes("I build stronger brands, unlock growth and lead teams through change."));
  assert.ok(careerImpact.every((metric) => crawlerHtml.includes(metric.label)), "All current career outcomes must be available to crawlers.");
  assert.ok(crawlerHtml.includes("Exploring my next full-time senior marketing leadership role."));
  assert.equal(crawlerHtml.includes('class="leadership-comparison"'), false);
  assert.ok(crawlerHtml.includes('type="application/ld+json"'));
}

if (process.argv.includes("--production")) {
  assert.equal((await fetch(new URL("/studio", base))).status, 404, "The publishing studio must stay unavailable in production.");
  for (const portrait of ["professional", "casual"]) assert.equal((await fetch(new URL(`/hero-preview/${portrait}`, base))).status, 404, "Design previews must stay unavailable in production.");
} else {
  const { html: studio } = await read("/studio");
  assert.ok(studio.includes("<title>Publishing Studio | Michelle Ching</title>"));
  assert.ok(studio.includes('name="robots" content="noindex, follow"'));
  assert.equal((studio.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").match(/<h1\b/gi) || []).length, 1);
  for (const portrait of ["professional", "casual"]) {
    const { html: preview } = await read(`/hero-preview/${portrait}`);
    const previewBody = preview.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    assert.ok(preview.includes('name="robots" content="noindex, follow"'), "Design previews must be noindex.");
    assert.equal((previewBody.match(/<h1\b/gi) || []).length, 1);
    assert.ok(previewBody.includes(`data-portrait="${portrait}"`));
    assert.ok(previewBody.includes(`michelle-hero-${portrait}-cutout.png`));
    assert.ok(previewBody.includes('href="/#experience"'), "Preview evidence actions must reach the real homepage.");
    assert.ok(previewBody.includes('href="/?conversation=executive#connect"'));
    assert.ok(previewBody.includes('href="/hero-preview/professional"') && previewBody.includes('href="/hero-preview/casual"'));
  }
}
console.log("PASS: full-time leadership positioning, secondary offerings, SSR evidence, crawler access, metadata, freshness and discovery files.");
if (!origin) console.log("DOMAIN PENDING: canonical URLs, og:url, the absolute robots Sitemap directive and nonempty sitemap require SITE_URL.");
