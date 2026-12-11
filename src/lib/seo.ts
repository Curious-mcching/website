import type { Metadata } from "next";

// Update this date only when the public profile content meaningfully changes.
export const profileUpdatedAt = "2026-12-11";
export const careerImpact = [
  { value: "33%", label: "Lower early customer attrition", context: "Contributed through onboarding and engagement journey redesign" },
  { value: "Up to 9.1×", label: "Return on marketing investment", context: "ROMI" },
  { value: "6.5 months", label: "Acquisition turnaround", context: "Helped close an 11-percentage-point acquisition gap and finish above plan" },
  { value: "214%", label: "Organic-search lead growth", context: "Year over year" },
  { value: "19+", label: "Industry awards", context: "Recognition for marketing work" },
];
export const bestFitScenarios = [
  { title: "Fintech & Consumer Scale-Ups", description: "Connect brand, acquisition and retention around a clear growth agenda." },
  { title: "Post-Merger & Turnaround Leadership", description: "Clarify the customer proposition, align teams and focus marketing priorities." },
  { title: "North American & Multicultural Market Entry", description: "Turn customer and cultural insight into relevant positioning and go-to-market decisions." },
  { title: "Human-First AI Marketing Transformation", description: "Connect AI discoverability with human insight, creative judgment and commercial priorities." },
];
export const homeTitle = "Michelle Ching | Senior Marketing Leadership";
export const homeDescription = "Senior marketing leader for growth, brand and transformation. Exploring full-time roles; open to select fractional CMO and advisory engagements.";
export const defaultSiteUrl = "https://www.michelleching.ca";
export const socialImagePath = "/opengraph-image";
export const socialImageAlt = "Michelle Ching — Senior Marketing Leadership for Growth and Transformation";
export const profileSummary = "Michelle Ching is a senior marketing leader with 20+ years of marketing leadership spanning agency roles, RBC and HSBC Canada. Her work has been recognized with 19+ industry awards. She is exploring her next full-time senior marketing leadership role and is also open to select fractional CMO and advisory engagements.";
export const profileRoles = ["Senior Marketing Leader", "Fractional CMO", "Executive Marketing Advisor", "Keynote Speaker"];
export const profileTopics = ["Go-to-market (GTM) strategy", "AI marketing transformation", "Customer acquisition", "Multicultural marketing", "Brand positioning"];
export const serviceAreas = ["North America", "Canada", "Toronto", "Remote"];
export const profileServices = [
  { name: "Fractional CMO", description: "Hands-on marketing leadership connecting strategy, brand, customer acquisition, retention and team execution." },
  { name: "Executive Advisory Retainers", description: "Ongoing strategic advice on growth priorities, brand positioning, go-to-market strategy and marketing transformation." },
  { name: "Keynote Speaking", description: "Keynotes and leadership conversations on challenger thinking, Human × Machine and leading through reinvention." },
];

export function getSiteUrl(value = process.env.SITE_URL ?? defaultSiteUrl): URL | undefined {
  if (!value?.trim()) return undefined;
  const url = new URL(value);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.pathname !== "/" || url.search || url.hash || ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
    throw new Error("SITE_URL must be the public website's absolute origin, without a path, query, credentials or fragment.");
  }
  if (["michelleching.ca", "www.michelleching.ca"].includes(url.hostname)) {
    return new URL(defaultSiteUrl);
  }
  return url;
}

export function pageMetadata(title: string, description: string, path: string, index = true): Metadata {
  const origin = getSiteUrl();
  const url = origin ? new URL(path, origin).href : undefined;
  const image = origin ? new URL(socialImagePath, origin).href : undefined;
  return {
    title,
    description,
    ...(origin ? { metadataBase: origin, alternates: { canonical: url } } : {}),
    openGraph: { title, description, ...(url ? { url } : {}), ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: socialImageAlt }] } : {}), type: "website", siteName: "Michelle Ching", locale: "en_CA" },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [{ url: image, alt: socialImageAlt }] } : {}) },
    robots: { index: Boolean(origin) && index, follow: true },
  };
}

export function homeJsonLd(linkedIn: string) {
  const origin = getSiteUrl();
  const url = origin?.href;
  const personId = origin ? new URL("/#michelle-ching", origin).href : "#michelle-ching";
  const siteId = origin ? new URL("/#website", origin).href : "#website";
  const pageId = origin ? new URL("/#webpage", origin).href : "#webpage";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person", "@id": personId, name: "Michelle Ching", description: profileSummary,
        jobTitle: profileRoles, knowsAbout: profileTopics,
        alumniOf: [{ "@type": "Organization", name: "RBC" }, { "@type": "Organization", name: "HSBC Canada" }],
        award: "Marketing work recognized with 19+ industry awards",
        sameAs: [linkedIn],
        subjectOf: { "@id": pageId },
        makesOffer: profileServices.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.name, description: service.description, provider: { "@id": personId }, areaServed: serviceAreas, ...(origin ? { url: new URL("/#connect", origin).href } : {}) },
        })),
        ...(url ? { url, image: new URL("/images/michelle-ching-2025.jpg", origin).href } : {}),
      },
      { "@type": "WebSite", "@id": siteId, name: "Michelle Ching", description: homeDescription, inLanguage: "en-CA", publisher: { "@id": personId }, ...(url ? { url } : {}) },
      { "@type": "WebPage", "@id": pageId, name: homeTitle, description: homeDescription, dateModified: profileUpdatedAt, isPartOf: { "@id": siteId }, mainEntity: { "@id": personId }, ...(url ? { url } : {}) },
    ],
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function publicSitemap(origin: URL | undefined, povs: readonly { id: string; hasPdf?: boolean; publishedAt: string }[]) {
  if (!origin) return [];
  return [
    { url: origin.href, lastModified: profileUpdatedAt },
    ...povs.filter((pov) => pov.hasPdf !== false).map((pov) => ({ url: new URL(`/api/povs/${pov.id}`, origin).href, lastModified: pov.publishedAt })),
  ];
}

export function discoveryFiles(origin?: URL) {
  const agents = ["*", "GPTBot", "ClaudeBot", "Google-Extended", "PerplexityBot", "OAI-SearchBot"];
  const robots = agents.map((agent) => `User-agent: ${agent}\nAllow: /`).join("\n\n") + "\n\n" + (origin ? `Sitemap: ${new URL("/sitemap.xml", origin).href}\n` : "# Public domain pending. Run npm run seo:generate after setting SITE_URL.\n");
  const link = (path: string) => origin ? new URL(path, origin).href : path;
  const llms = `# Michelle Ching

> Senior marketing leadership for growth and transformation. Clear strategy, breakthrough creativity, commercial discipline and a challenger mindset.

## Professional biography

${profileSummary}

Michelle helps organizations identify what is holding back growth, decide where to focus and work alongside their teams to make it happen. She combines customer insight, brand strategy, breakthrough creative leadership, commercial discipline and human leadership.

Her experience spans agency and brand leadership, with marketing leadership roles at RBC and HSBC Canada. Selected agency client experience includes IBM, BMW, Kraft Foods, Rogers, Canada Post, Purolator, OLG and SickKids Foundation.

She brings a Canadian perspective shaped by collaboration with teams in the United States, United Kingdom, Europe and Asia. Industry experience includes financial services, automotive, technology, consumer packaged goods, telecommunications, logistics, lottery and gaming, and non-profit.

## Fractional CMO scope

Alongside her priority of finding the right full-time leadership role, Michelle is open to select fractional CMO engagements. This work connects strategic marketing direction with hands-on leadership alongside the team. Areas of focus include:

- Growth diagnosis, customer insight, segmentation and deciding where to focus.
- Brand positioning, differentiated value propositions and integrated go-to-market strategy.
- Full-funnel marketing: brand building, discoverability, customer acquisition, onboarding, engagement, retention, loyalty, reactivation and winback.
- CRM and customer lifecycle strategy, with measurement and experimentation.
- Integrated channel planning across digital, social, TV, radio, out-of-home, creators, influencers, affiliate marketing, events and sponsorships.
- AI discoverability and marketing transformation, connecting emerging tools with human judgment, creativity and customer needs.
- Alignment of marketing teams, agency partners, priorities and execution.

## Executive advisory retainers

Executive advisory retainers offer an ongoing strategic perspective for leaders and teams working through growth opportunities, brand and go-to-market decisions, marketing transformation or organizational change. The work can include questioning familiar playbooks, framing the business challenge, identifying priorities, and helping teams connect strategy with action.

An advisory engagement can complement an existing marketing leader or team. Scope, cadence and responsibilities are shaped around the business need and discussed directly.

## Keynote speaking and leadership conversations

Topics draw on the site's established thinking themes and Michelle's experience:

- The Challenger Mindset: questioning category conventions and finding different ways to earn customer preference.
- Human × Machine: pairing AI discoverability and AI-enabled work with customer insight, human judgment and creativity. Be found by AI. Be chosen by people.
- Leading Through Reinvention: helping people and teams navigate change, build shared ownership and develop readiness for what comes next.
- Connected customer growth: bringing brand, acquisition, retention and lifecycle thinking together beyond a linear funnel.

Use the contact section to discuss the audience, topic, format and timing.

## Expertise and service coverage

- Roles: ${profileRoles.join("; ")}.
- Focus areas: ${profileTopics.join("; ")}.
- Areas served: ${serviceAreas.join("; ")}. Remote engagements are available.
- Recognition: marketing work recognized with 19+ industry awards.

## Selected credentials and learning

- MIT: Executive Certificate in Strategy & Innovation.
- Stanford Graduate School of Education: Design Thinking.
- Prosci: Certified Change Practitioner.
- Scrum Alliance: Certified Agile Leadership — Essentials and Organizations (CAL-E and CAL-O).
- ICAgile: Leading with Agility.
- IDEO: AI X Design Thinking; Designing Strategy.
- Forrester: Certification for CX Foundations.
- Trend Hunter: Futurist Program Graduate | FuturistU.
- Foresight Essentials: trends, signals and future thinking.

## Work and leadership evidence

Selected career outcomes and experience:

${careerImpact.map((metric) => `- ${metric.value}: ${metric.label}. ${metric.context}.`).join("\n")}

The Leadership in Action section includes HSBC Canada challenger-strategy films, RBC's Apple-partnership campaign, customer onboarding and lifecycle work, and an agile change-leadership example. Michelle's role is strategic and cross-functional leadership, working with teams and agency partners to bring ideas to market.

The human-leadership example describes serving as an agile change champion in one of three markets, adapting agile practices for marketing, visualizing work in monday.com and establishing shared ownership with product owners and Scrum Masters. The stated outcome is greater transparency and visibility of the team's work.

## Best-fit business challenges

${bestFitScenarios.map((scenario) => `- ${scenario.title}: ${scenario.description}`).join("\n")}

## Website and contact links

This is a single-page professional website with the following section anchors.

- [Home](${link("/")}): introduction and positioning.
- [Experience and perspective](${link("/#agency-experience")}): industry breadth, disciplines and local/global perspective.
- [The leadership I bring](${link("/#expertise")}): growth and customer strategy, brand and go-to-market, marketing transformation, and team and organizational leadership.
- [Best-fit scenarios](${link("/#best-fit")}): business challenges where senior marketing leadership can help.
- [Fractional and advisory support](${link("/#leadership-models")}): select engagements alongside Michelle's primary focus on full-time senior marketing leadership.
- [Leadership in action](${link("/#experience")}): campaign strategy, customer growth and human leadership.
- [Thinking and perspectives](${link("/#challenger")}): Challenger Mindset, Human × Machine and Leading Through Reinvention.
- [Writing library](${link("/#perspectives")}): published perspectives and papers when available.
- [Let's connect](${link("/#connect")}): full-time leadership opportunities, select fractional CMO and advisory engagements, speaking and other enquiries.
- [LinkedIn](https://www.linkedin.com/in/chingmichelle/): professional profile and credentials.

The contact form supports leadership opportunities, advisory and collaboration, speaking and conversations, and other enquiries. The local publishing studio and service APIs are not public content pages.

Profile content last updated: ${profileUpdatedAt}.
`;
  return { robots, llms };
}
