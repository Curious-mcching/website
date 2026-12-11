import assert from "node:assert/strict";
import test from "node:test";
import { defaultSiteUrl, discoveryFiles, getSiteUrl, homeDescription, homeJsonLd, homeTitle, pageMetadata, publicSitemap, serializeJsonLd } from "../src/lib/seo.ts";

function withOrigin(value, run) {
  const original = process.env.SITE_URL;
  if (value === undefined) delete process.env.SITE_URL;
  else process.env.SITE_URL = value;
  try { return run(); }
  finally {
    if (original === undefined) delete process.env.SITE_URL;
    else process.env.SITE_URL = original;
  }
}

test("public origins are explicit and reject local, malformed and non-origin URLs", () => {
  assert.equal(getSiteUrl("") , undefined);
  assert.equal(getSiteUrl("https://portfolio.example").href, "https://portfolio.example/");
  for (const value of ["portfolio.example", "ftp://portfolio.example", "https://portfolio.example/about", "https://portfolio.example/?x=1", "https://portfolio.example/#home", "https://name:password@portfolio.example", "http://localhost:3000", "http://127.0.0.1:3000", "http://[::1]:3000"]) {
    assert.throws(() => getSiteUrl(value));
  }
});

test("configured metadata supplies matching absolute canonical and Open Graph URLs", () => withOrigin("https://portfolio.example", () => {
  const home = pageMetadata(homeTitle, homeDescription, "/");
  const studio = pageMetadata("Publishing Studio | Michelle Ching", "A local publishing workspace.", "/studio", false);
  assert.ok(homeTitle.length < 60);
  assert.ok(homeDescription.length < 155);
  assert.notEqual(home.title, studio.title);
  assert.equal(home.alternates.canonical, "https://portfolio.example/");
  assert.equal(home.openGraph.url, home.alternates.canonical);
  assert.equal(studio.alternates.canonical, "https://portfolio.example/studio");
  assert.equal(home.robots.index, true);
  assert.equal(studio.robots.index, false);
}));

test("the owner-confirmed public domain works without deployment environment configuration", () => withOrigin(undefined, () => {
  assert.equal(defaultSiteUrl, "https://michelleching.ca");
  assert.equal(getSiteUrl().href, "https://michelleching.ca/");
  const metadata = pageMetadata(homeTitle, homeDescription, "/");
  assert.equal(metadata.alternates.canonical, "https://michelleching.ca/");
  assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
  assert.equal(metadata.robots.index, true);
}));

test("an explicitly empty origin never invents a canonical or advertises indexing readiness", () => withOrigin("", () => {
  const metadata = pageMetadata(homeTitle, homeDescription, "/");
  assert.equal(metadata.alternates, undefined);
  assert.equal(metadata.openGraph.url, undefined);
  assert.equal(metadata.robots.index, false);
  assert.equal(publicSitemap(undefined, [] ).length, 0);
}));

test("homepage JSON-LD links the person, website and page without unsupported achievements", () => withOrigin("https://portfolio.example", () => {
  const schema = homeJsonLd("https://www.linkedin.com/in/chingmichelle/");
  assert.equal(schema["@context"], "https://schema.org");
  const [person, website, page] = schema["@graph"];
  assert.equal(person["@type"], "Person");
  assert.equal(website["@type"], "WebSite");
  assert.equal(page["@type"], "WebPage");
  assert.equal(website.publisher["@id"], person["@id"]);
  assert.equal(page.isPartOf["@id"], website["@id"]);
  assert.equal(page.mainEntity["@id"], person["@id"]);
  assert.equal(person.image, "https://portfolio.example/images/michelle-ching-2025.jpg");
  assert.equal(person.award, undefined);
  assert.equal(person.review, undefined);
  assert.equal(schema["@graph"].some((item) => item["@type"] === "FAQPage"), false);
}));

test("JSON-LD serialization cannot break out of its script element", () => {
  const payload = { description: "</script><script>alert('test')</script>" };
  const serialized = serializeJsonLd(payload);
  assert.equal(serialized.includes("<"), false);
  assert.deepEqual(JSON.parse(serialized), payload);
});

test("crawler files allow the requested agents and link only to real site sections", () => {
  const { robots, llms } = discoveryFiles(new URL("https://portfolio.example"));
  for (const agent of ["*", "GPTBot", "ClaudeBot", "Google-Extended", "PerplexityBot", "OAI-SearchBot"]) {
    assert.ok(robots.includes(`User-agent: ${agent}\nAllow: /`));
  }
  assert.ok(robots.includes("Sitemap: https://portfolio.example/sitemap.xml"));
  assert.ok(llms.includes("https://portfolio.example/#connect"));
  assert.equal(llms.includes("/studio)"), false);
  const pending = discoveryFiles();
  assert.equal(pending.robots.includes("Sitemap:"), false);
  assert.equal(pending.robots.includes("localhost"), false);
  assert.ok(pending.llms.includes("[Let's connect](/#connect)"));
});

test("sitemap lists the public homepage and published PDFs, not studio, JSON APIs or fragments", () => {
  const entries = publicSitemap(new URL("https://portfolio.example"), [
    { id: "paper", publishedAt: "2026-12-10T10:00:00.000Z", hasPdf: true },
    { id: "short-note", publishedAt: "2026-12-10T11:00:00.000Z", hasPdf: false },
    { id: "legacy-paper", publishedAt: "2026-12-10T09:00:00.000Z" },
  ]);
  assert.deepEqual(entries.map((entry) => entry.url), ["https://portfolio.example/", "https://portfolio.example/api/povs/paper", "https://portfolio.example/api/povs/legacy-paper"]);
  assert.equal(entries[1].lastModified, "2026-12-10T10:00:00.000Z");
});
