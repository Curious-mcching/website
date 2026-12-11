# SEO and AI discoverability audit

Date: December 10, 2026

Follow-up implementation verified: December 11, 2026.

## Scope and visual guardrails

Audited the existing Next.js site against the exact rules now saved in root
AGENTS.md. The public HTML site currently has one page, `/`, with section anchors.
`/studio` is an existing development-only publishing workspace; it returns 404
in production. Contact and publishing APIs are services, not HTML landing pages.
Published PDFs are public documents when present.

The initial audit preserved CSS, layout, visible page copy, heading tags and
image formats/paths. The December 11 follow-up adds the explicitly requested
evidence, comparison and scenario sections with styles scoped to those additions.
Existing design rules and image formats/paths remain unchanged.

## Findings and implementation

| Area | Finding | Action / current status |
| --- | --- | --- |
| Root instructions | Existing filename was lowercase and contained different project rules. | Saved the supplied rules as `AGENTS.md`, reread it and registered the uppercase filename in Git. No extra rules were appended. |
| Search metadata | Homepage description was too long; canonical and Open Graph fields were absent. | Added a homepage title under 60 characters and description under 155 characters, shared URL validation and route-specific metadata using the confirmed `https://www.michelleching.ca` origin. |
| Local studio | Inherited homepage metadata. | Added a unique title/description, `noindex, follow` and WebPage JSON-LD. Existing production 404 remains. |
| Crawler access | No robots file. | Generated `public/robots.txt` permitting `*`, GPTBot, ClaudeBot, Google-Extended, PerplexityBot and OAI-SearchBot. The Sitemap directive points to `https://www.michelleching.ca/sitemap.xml`. |
| Sitemap | No sitemap. | Added the framework `/sitemap.xml` route. Includes the public homepage and published PDFs; excludes studio, JSON endpoints and hash fragments. The live local route now lists the confirmed public homepage. |
| AI-readable summary | No llms.txt. | Generated `public/llms.txt` with purpose, core offerings and real absolute section links at `www.michelleching.ca`. |
| Structured data | No JSON-LD. | Added connected Person, WebSite and WebPage entities. Person now carries the requested roles, expertise, past RBC/HSBC Canada experience, user-supplied 19+ award count and confirmed LinkedIn. Service coverage is on linked Service entries, where areaServed applies. No individual award names, invented results or testimonials. JSON serialization escapes `<`. |
| Social previews | Open Graph image and Twitter card fields were absent. | Added matching Open Graph/Twitter title, description and image metadata, plus a 1200×630 PNG generated from the existing portrait and brand palette. No homepage section or existing image file changed. |
| Server rendering | Core sections were already server-rendered; writing cards depended on client fetch. | Added a cached server snapshot for the existing writing component. Its client fetch/filter behavior and final appearance remain. A publication invalidates the writing/sitemap cache tag. |
| Heading hierarchy | One h1 on each existing page; no skipped levels in homepage server HTML. | Preserved the existing tags and their exact appearance. No semantic tag replacement was needed. |
| Images | Framework Image components already provide dimensions or responsive fill. Several artworks/posters had empty alt text. | Artwork descriptions and film-purpose alt text are in place. Explicit lazy loading covers below-the-fold images; the hero remains preloaded. Existing aria-hidden artwork wrappers and labelled play buttons remain. Duplicate decorative logo icons keep empty alt. No existing image converted, moved or renamed. |
| Semantic content | Existing lists cover offerings, capabilities, credentials and lifecycle stages. SVG numbers are decorative and the main labels are HTML text. | Preserved readable HTML, lists, main/footer and one site banner. Converted the hero and selected section introductions to header elements, retaining identical classes and hierarchy. No visible sections or comparison tables added. |
| FAQ applicability | Leadership disclosures are stories, not factual FAQ question/answer blocks. | No FAQPage markup or fabricated Q&A added. |
| Mobile/performance | Core copy uses readable sizes and existing touch/focus behavior. Smaller existing labels and control text remain. | Preserved styling and motion. Framework image optimization remains; source PNG/JPEG/SVG files are intentionally retained under the current guardrail. No Lighthouse score claim. |

## Remaining content considerations

December 2026 follow-up: the owner requested visible leadership evidence,
engagement comparison and best-fit scenarios. Those additions are server
components using the existing palette and typography. Core evidence and the
native table are in initial HTML, including responses to the named crawler user
agents in local HTTP checks. The public revision date is fixed to the actual
content update, used by the homepage sitemap and WebPage schema; Person links to
the dated WebPage rather than carrying an unsupported dateModified property.
This supersedes the initial audit's no-new-visible-content scope for these
explicitly requested additions. It does not establish indexing or AI citations.

Later December 11 positioning refinement: full-time senior marketing leadership
is the primary opportunity. The intro, metadata, Person description/role ordering,
AI summary and social card now reflect that priority. The comparison table and
its obsolete styles/data were removed; a compact Fractional & advisory section
retains the existing #leadership-models anchor and advisory contact pathway.
Metrics, best-fit scenarios, schema freshness and preferred www URLs remain.

The scenario heading now states Michelle's contribution directly, with concise
action-focused descriptions in all four cards. The secondary offering sits in a
subtle existing-palette panel; the visible update date is in the shared footer.

The Expertise section now frames capabilities as "The leadership I bring" with
ownership-led copy and a recruiting CTA. Main capability links lead to evidence
rather than advisory/speaking enquiries. The smaller advisory panel keeps its
own contact route; the form's stable executive intent is labelled Leadership
opportunities for visitors.

The current h1 is a personal brand statement (“Curious by nature…”), rather than
an explicit service heading. The new page title and description identify
Michelle and her fractional CMO/marketing leadership offering. Changing the
visible h1 copy would be an editorial decision and was not done in this audit.

The question-shaped contact headline is an invitation, followed by the approved
contact prompt. It is not a conventional Q&A block. A literal answer-first rewrite
would change visible copy and wrapping, so it was deferred under the guardrail.
No invisible SEO paragraphs or keywords were inserted.

## Confirmed public domain

After live verification found permanent redirects to www, Michelle confirmed
`https://www.michelleching.ca` as the preferred public origin. It is now
the shared default in `src/lib/seo.ts`, used by metadata, JSON-LD, the sitemap and
generated discovery files. No hosting environment variable is required for this
confirmed origin to work after deployment. `SITE_URL` remains an optional override
if the public origin changes; an explicitly blank override blocks production.
Older non-www or HTTP overrides for Michelle's domain normalize to HTTPS www.
This aligns canonical, social, schema, sitemap and crawler-file URLs with the
live redirect destination without changing any visible page content or styling.

Regenerate and check with:

```text
npm run seo:generate
npm run test:seo
npm run test:seo:live
npm run build
```

The generator runs automatically before dev/build as well. The initial missing
domain condition is resolved: homepage metadata allows indexing, canonical and
Open Graph URL tags are present, robots advertises the sitemap and the sitemap
contains the homepage URL. Studio remains noindex and development-only.

Do not submit the sitemap to a search console until the production domain and
deployment are verified. No search-console submission, external indexing test,
DNS change, deployment or AI-citation/ranking guarantee is part of this audit.

## Verification

- Lint and TypeScript checks passed.
- All 46 automated unit/regression tests passed, including ten SEO checks and
  coverage of the confirmed-domain default without deployment configuration.
- The read-only live audit passed against raw HTTP responses: initial HTML,
  heading sequence, image attributes, parsed JSON-LD, robots.txt, llms.txt,
  sitemap.xml and local studio metadata. Confirmed the public-domain canonical,
  og:url, schema entity URLs, indexing state and absolute llms.txt links.
  Next normalizes root metadata URLs without a trailing slash; the live check
  compares normalized URLs rather than assuming one serialization.
- Byte hashes of both CSS files and all existing image/logo files matched the
  captured baseline, including names and paths.
- Browser comparison at 390px and 1280px confirmed identical heading text/font
  sizes/line heights/weights, no horizontal overflow and matching settled section
  dimensions. Early samples during the existing accordion transition were not
  treated as layout regressions; settled leadership heights matched exactly.
- Production build now passes after replacing the custom Tailwind Turbopack
  loader with the standard PostCSS integration at the same Tailwind version.
  Turbopack remains enabled. The latest verification also includes the generated
  share image and patched Next.js 16.4.6, with static generation and TypeScript completed.
  A temporarily served production build passed the raw-HTTP audit, including
  canonical/schema URLs and production studio/upload restrictions. Phone/desktop
  style and section-geometry comparisons matched the earlier baseline. See0253.
- The later profile/social-metadata work is recorded in0255. Its pre-patch
  390/1280px baseline comparison found identical visible text, computed styles
  and section dimensions. After the framework patch, production and development
  also matched at identical 390/1280px viewports, with screenshots reviewed.
- Existing critical Next.js production advisories blocked final builds. Applied
  the compatible16.4.6 patch and matching lint config; production npm audit now
  reports zero vulnerabilities. This is not a full security assessment; existing
  development-dependency advisories remain outside this SEO task.
- No real contact submission, disposable publication, physical-device,
  screen-reader, new axe or external schema-validator test for this task. The
  new publication cache invalidation has type/source verification, not a fresh
  end-to-end upload check.

## Technical references

- [Next.js metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
  and installed Next 16.4 guides for sitemap, cache tags and JSON-LD.
- [Google robots specification](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec):
  Sitemap directives use absolute URLs.
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots):
  OAI-SearchBot is the search crawler, distinct from GPTBot.
- [llms.txt proposal](https://llmstxt.org/): a machine-readable site summary;
  publishing it does not establish that every AI service will use it.
- [Google structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies):
  structured data must represent the actual content rather than invented claims.
