import assert from "node:assert/strict";
import test from "node:test";
import { defaultSiteUrl, discoveryFiles, getSiteUrl, homeDescription, homeJsonLd, homeTitle, pageMetadata, profileRoles, profileTopics, profileUpdatedAt, publicSitemap, serializeJsonLd, serviceAreas, socialImageAlt } from "../src/lib/seo.ts";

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
  assert.equal(home.openGraph.images[0].url, "https://portfolio.example/opengraph-image");
  assert.equal(home.openGraph.images[0].alt, socialImageAlt);
  assert.equal(home.twitter.card, "summary_large_image");
  assert.equal(home.twitter.title, home.title);
  assert.equal(home.twitter.description, home.description);
  assert.equal(home.twitter.images[0].url, home.openGraph.images[0].url);
  assert.equal(studio.alternates.canonical, "https://portfolio.example/studio");
  assert.equal(home.robots.index, true);
  assert.equal(studio.robots.index, false);
}));

test("the owner-confirmed public domain works without deployment environment configuration", () => withOrigin(undefined, () => {
  assert.equal(defaultSiteUrl, "https://www.michelleching.ca");
  assert.equal(getSiteUrl().href, "https://www.michelleching.ca/");
  const metadata = pageMetadata(homeTitle, homeDescription, "/");
  assert.equal(metadata.alternates.canonical, "https://www.michelleching.ca/");
  assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
  assert.equal(metadata.robots.index, true);
}));

test("legacy domain settings keep metadata, schema and discovery URLs on HTTPS www", () => {
  for (const value of ["https://michelleching.ca", "http://michelleching.ca", "http://www.michelleching.ca", "https://www.michelleching.ca/"]) withOrigin(value, () => {
    const origin = getSiteUrl();
    const metadata = pageMetadata(homeTitle, homeDescription, "/");
    assert.equal(origin.href, "https://www.michelleching.ca/");
    assert.equal(metadata.alternates.canonical, origin.href);
    assert.equal(metadata.openGraph.url, origin.href);
    assert.equal(metadata.openGraph.images[0].url, "https://www.michelleching.ca/opengraph-image");
    assert.equal(metadata.twitter.images[0].url, metadata.openGraph.images[0].url);
    const schema = homeJsonLd("https://www.linkedin.com/in/chingmichelle/");
    assert.equal(JSON.stringify(schema).includes('"https://michelleching.ca'), false);
    assert.ok(schema["@graph"].every((entity) => entity.url === origin.href));
    assert.deepEqual(publicSitemap(origin, []).map((entry) => entry.url), [origin.href]);
    const { robots, llms } = discoveryFiles(origin);
    assert.ok(robots.includes("Sitemap: https://www.michelleching.ca/sitemap.xml"));
    assert.ok(llms.includes("https://www.michelleching.ca/#connect"));
    assert.equal(llms.includes("https://michelleching.ca"), false);
  });
});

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
  assert.equal(person.subjectOf["@id"], page["@id"]);
  assert.equal(page.dateModified, profileUpdatedAt);
  assert.match(page.dateModified, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(person.dateModified, undefined, "dateModified applies to the linked WebPage, not Person.");
  assert.equal(person.image, "https://portfolio.example/images/michelle-ching-2025.jpg");
  assert.equal(person.award, "Marketing work recognized with 19+ industry awards");
  assert.equal(person.review, undefined);
  assert.equal(schema["@graph"].some((item) => item["@type"] === "FAQPage"), false);
}));

test("profile expertise and coverage use valid Person-to-Service relationships", () => withOrigin(undefined, () => {
  const person = homeJsonLd("https://www.linkedin.com/in/chingmichelle/")["@graph"][0];
  assert.deepEqual(person.jobTitle, ["Senior Marketing Leader", "Fractional CMO", "Executive Marketing Advisor", "Keynote Speaker"]);
  assert.deepEqual(person.jobTitle, profileRoles);
  assert.deepEqual(person.knowsAbout, profileTopics);
  assert.deepEqual(person.sameAs, ["https://www.linkedin.com/in/chingmichelle/"]);
  assert.ok(person.description.includes("20+ years"));
  assert.ok(person.description.includes("19+ industry awards"));
  assert.ok(person.description.includes("next full-time senior marketing leadership role"));
  assert.deepEqual(person.alumniOf.map((organization) => organization.name), ["RBC", "HSBC Canada"]);
  assert.equal(person.worksFor, undefined, "Former employers must not be presented as current employment.");
  assert.equal(person.areaServed, undefined, "areaServed belongs on the linked services, not Person.");
  assert.equal(person.makesOffer.length, 3);
  for (const offer of person.makesOffer) {
    assert.equal(offer["@type"], "Offer");
    assert.equal(offer.itemOffered["@type"], "Service");
    assert.equal(offer.itemOffered.provider["@id"], person["@id"]);
    assert.deepEqual(offer.itemOffered.areaServed, serviceAreas);
    assert.equal(offer.itemOffered.url, "https://www.michelleching.ca/#connect");
    assert.equal(offer.price, undefined, "Do not invent retainer fees.");
  }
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
  for (const heading of ["Professional biography", "Fractional CMO scope", "Executive advisory retainers", "Keynote speaking and leadership conversations", "Selected credentials and learning"]) assert.ok(llms.includes(`## ${heading}`));
  assert.ok(llms.includes("19+ industry awards"));
  assert.ok(llms.includes("https://www.linkedin.com/in/chingmichelle/"));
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
  assert.equal(entries[0].lastModified, profileUpdatedAt);
  assert.equal(entries[1].lastModified, "2026-12-10T10:00:00.000Z");
});
