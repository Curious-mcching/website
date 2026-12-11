import type { Metadata } from "next";

export const homeTitle = "Michelle Ching | Fractional CMO & Marketing Leadership";
export const homeDescription = "Fractional CMO, marketing leadership and advisory. Michelle Ching connects brand, acquisition and retention with clear strategy and hands-on leadership.";
export const defaultSiteUrl = "https://michelleching.ca";

export function getSiteUrl(value = process.env.SITE_URL ?? defaultSiteUrl): URL | undefined {
  if (!value?.trim()) return undefined;
  const url = new URL(value);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.pathname !== "/" || url.search || url.hash || ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
    throw new Error("SITE_URL must be the public website's absolute origin, without a path, query, credentials or fragment.");
  }
  return url;
}

export function pageMetadata(title: string, description: string, path: string, index = true): Metadata {
  const origin = getSiteUrl();
  const url = origin ? new URL(path, origin).href : undefined;
  return {
    title,
    description,
    ...(origin ? { metadataBase: origin, alternates: { canonical: url } } : {}),
    openGraph: { title, description, ...(url ? { url } : {}), type: "website", siteName: "Michelle Ching", locale: "en_CA" },
    robots: { index: Boolean(origin) && index, follow: true },
  };
}

export function homeJsonLd(linkedIn: string) {
  const origin = getSiteUrl();
  const url = origin?.href;
  const personId = origin ? new URL("/#michelle-ching", origin).href : "#michelle-ching";
  const siteId = origin ? new URL("/#website", origin).href : "#website";
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": personId, name: "Michelle Ching", description: homeDescription, sameAs: [linkedIn], ...(url ? { url, image: new URL("/images/michelle-ching-2025.jpg", origin).href } : {}) },
      { "@type": "WebSite", "@id": siteId, name: "Michelle Ching", description: homeDescription, inLanguage: "en-CA", publisher: { "@id": personId }, ...(url ? { url } : {}) },
      { "@type": "WebPage", name: homeTitle, description: homeDescription, isPartOf: { "@id": siteId }, mainEntity: { "@id": personId }, ...(url ? { url } : {}) },
    ],
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function publicSitemap(origin: URL | undefined, povs: readonly { id: string; hasPdf?: boolean; publishedAt: string }[]) {
  if (!origin) return [];
  return [
    { url: origin.href },
    ...povs.filter((pov) => pov.hasPdf !== false).map((pov) => ({ url: new URL(`/api/povs/${pov.id}`, origin).href, lastModified: pov.publishedAt })),
  ];
}

export function discoveryFiles(origin?: URL) {
  const agents = ["*", "GPTBot", "ClaudeBot", "Google-Extended", "PerplexityBot", "OAI-SearchBot"];
  const robots = agents.map((agent) => `User-agent: ${agent}\nAllow: /`).join("\n\n") + "\n\n" + (origin ? `Sitemap: ${new URL("/sitemap.xml", origin).href}\n` : "# Public domain pending. Run npm run seo:generate after setting SITE_URL.\n");
  const link = (path: string) => origin ? new URL(path, origin).href : path;
  const llms = `# Michelle Ching\n\n> Marketing leadership, fractional CMO and advisory grounded in customer insight, challenger thinking and commercial discipline.\n\nMichelle helps organizations identify what is holding back growth, decide where to focus and work alongside their teams to make it happen. Her experience spans agency and brand leadership, industries and international markets.\n\n## Core offerings\n\n- Growth and customer strategy: segmentation, acquisition, retention, customer journeys and lifecycle CRM.\n- Brand and go-to-market: positioning, value proposition, creative leadership and integrated go-to-market.\n- Marketing transformation: effectiveness, experimentation, capabilities and team leadership.\n- Advisory and speaking: strategic dialogue, collaboration and challenger conversations.\n\n## Website sections\n\nThis is a single-page website. These links identify sections, not separate pages.\n\n- [Home](${link("/")}): Michelle Ching's introduction and positioning.\n- [Experience and perspective](${link("/#agency-experience")}): Industry breadth, marketing disciplines and local/global experience.\n- [Ways to work together](${link("/#expertise")}): Growth, brand, go-to-market and marketing transformation.\n- [Leadership in action](${link("/#experience")}): Strategy examples, customer growth and retention, and human leadership.\n- [Thinking and perspectives](${link("/#challenger")}): Challenger Mindset, Human × Machine and Leading Through Reinvention.\n- [Writing library](${link("/#perspectives")}): Published perspectives and papers when available.\n- [Let's connect](${link("/#connect")}): Fractional leadership, advisory, opportunities and speaking enquiries.\n\n## Scope\n\nUse the visible website as the source for personal credentials and experience. Campaign films illustrate strategy; they do not independently establish financial results. The local publishing studio and service APIs are not public content pages.\n`;
  return { robots, llms };
}
