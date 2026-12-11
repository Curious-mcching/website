import type { Metadata } from "next";

// Update this date only when the public profile content meaningfully changes.
export const profileUpdatedAt = "2026-12-11";
export const careerImpact = [
  { value: "20+", label: "Years of marketing leadership", context: "Agency and brand roles, including RBC and HSBC Canada" },
  { value: "Up to 9.1×", label: "Return on marketing investment", context: "ROMI" },
  { value: "16.8%", label: "New-client acquisition growth", context: "Customer growth" },
  { value: "28", label: "People in a multidisciplinary team", context: "Team leadership" },
  { value: "19+", label: "Industry awards", context: "Recognition for marketing work" },
];
export const bestFitScenarios = [
  { title: "Fintech & Consumer Scale-Ups", description: "For founders who need a clearer growth direction. Connect brand, acquisition and customer lifecycle priorities—and bring the team and agency partners together around what matters most." },
  { title: "Post-Merger & Turnaround Leadership", description: "For leaders navigating integration or a reset. Clarify the customer proposition, align competing priorities and help teams move from uncertainty to shared ownership and action." },
  { title: "North American & Multicultural Market Entry", description: "For businesses entering a new market or reaching different communities. Bring customer insight and cultural context to positioning, go-to-market decisions and locally relevant execution." },
  { title: "Human-First AI Marketing Transformation", description: "For teams exploring how AI changes marketing. Pair AI discoverability and better ways of working with human insight, creative judgment and a clear commercial purpose." },
];
export const leadershipComparison = [
  { criterion: "Best Company Stage", fractional: "A growth-stage business, scale-up or marketing function at an inflection point.", advisory: "A founder, board or leadership team facing an important growth or change decision.", fullTime: "An organization ready for a permanent leader with an ongoing functional remit." },
  { criterion: "Strategic Scope", fractional: "Set direction and lead delivery across brand, acquisition, retention, teams and partners.", advisory: "Challenge assumptions, clarify choices and guide strategy alongside your existing team.", fullTime: "Own the marketing function, its people, investment and long-term operating agenda." },
  { criterion: "Time to Impact", fractional: "Hands-on leadership and focused priorities from the start; outcomes depend on the brief.", advisory: "A fresh perspective on near-term decisions; implementation stays with your team.", fullTime: "An ongoing remit, with hiring and onboarding shaping the starting point." },
  { criterion: "Engagement Model", fractional: "Part-time, embedded leadership with scope and cadence shaped around the business.", advisory: "An ongoing advisory retainer or a focused strategic engagement.", fullTime: "A permanent employment role within the organization." },
];

export const homeTitle = "Michelle Ching | Fractional CMO, Advisory & Speaking";
export const homeDescription = "Fractional CMO, executive marketing advisory and keynote speaking. 20+ years of brand, growth and transformation leadership across RBC and HSBC Canada.";
export const defaultSiteUrl = "https://www.michelleching.ca";
export const socialImagePath = "/opengraph-image";
export const socialImageAlt = "Michelle Ching — Fractional CMO, Executive Marketing Advisor and Keynote Speaker";
export const profileSummary = "Michelle Ching is a fractional CMO, executive marketing advisor and keynote speaker with 20+ years of marketing leadership spanning agency roles, RBC and HSBC Canada. Her work has been recognized with 19+ industry awards.";
export const profileRoles = ["Fractional CMO", "Executive Marketing Advisor", "Keynote Speaker"];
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

> Fractional CMO, Executive Marketing Advisor and Keynote Speaker. Clear strategy, hands-on marketing leadership and a challenger mindset.

## Professional biography

${profileSummary}

Michelle helps organizations identify what is holding back growth, decide where to focus and work alongside their teams to make it happen. She combines customer insight, brand strategy, breakthrough creative leadership, commercial discipline and human leadership.

Her experience spans agency and brand leadership, with marketing leadership roles at RBC and HSBC Canada. Selected agency client experience includes IBM, BMW, Kraft Foods, Rogers, Canada Post, Purolator, OLG and SickKids Foundation.

She brings a Canadian perspective shaped by collaboration with teams in the United States, United Kingdom, Europe and Asia. Industry experience includes financial services, automotive, technology, consumer packaged goods, telecommunications, logistics, lottery and gaming, and non-profit.

## Fractional CMO scope

Fractional CMO work connects strategic marketing direction with hands-on leadership alongside the team. Areas of focus include:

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
- [Ways to work together](${link("/#expertise")}): growth, brand, go-to-market and transformation.
- [Best-fit scenarios](${link("/#best-fit")}): business challenges where senior marketing leadership can help.
- [Leadership models](${link("/#leadership-models")}): compare Fractional CMO, Executive Marketing Advisor and Full-Time VP/CMO.
- [Leadership in action](${link("/#experience")}): campaign strategy, customer growth and human leadership.
- [Thinking and perspectives](${link("/#challenger")}): Challenger Mindset, Human × Machine and Leading Through Reinvention.
- [Writing library](${link("/#perspectives")}): published perspectives and papers when available.
- [Let's connect](${link("/#connect")}): fractional CMO, executive advisory, speaking and other enquiries.
- [LinkedIn](https://www.linkedin.com/in/chingmichelle/): professional profile and credentials.

The contact form supports executive opportunities, advisory and collaboration, speaking and conversations, and other enquiries. The local publishing studio and service APIs are not public content pages.

Profile content last updated: ${profileUpdatedAt}.
`;
  return { robots, llms };
}
