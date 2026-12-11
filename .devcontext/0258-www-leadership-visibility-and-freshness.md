# ADR and work record 0258: Preferred URLs and leadership discoverability

- Date: 2026-12-11
- Status at creation: Implemented and verified locally; not deployed

## Requests and context

First align every SEO URL with https://www.michelleching.ca, following the live
redirect mismatch found in [0257](0257-live-seo-aeo-verification.md). The later
request expands scope to visible service comparison, impact evidence, four
best-fit scenarios, SSR verification and December 2026 freshness signals.
Preserve the existing palette, typography, visual style and assets.

Read root AGENTS,0252,0257 and installed Next metadata/sitemap documentation.
This decision supersedes 0252's preferred non-www origin. Historical records
remain immutable. User explicitly supplied the public metrics in this request;
no private resume records were consulted or published, and no employer/campaign,
date or guarantee was invented for the numbers.

## Decisions and implementation

- Change the single shared origin to HTTPS www. Normalize older HTTP/non-www
  SITE_URL settings for this owned domain to the preferred origin, protecting
  against stale hosting configuration. Retain custom-domain overrides, invalid
  URL rejection and explicit blank/noindex/build-blocking behavior. Inspection
  of SITE_URL alone found no local override; credentials were not printed/read.
- Canonical, metadataBase, Open Graph/Twitter image URLs, linked JSON-LD IDs,
  schema asset/service URLs, sitemap and generated robots/llms links now agree.
  Hosting already provides 308 redirects; no DNS/redirect changes are needed.
- Add a Server Component with a five-metric definition list after the hero and
  the four scenario cards plus native comparison table inside the expertise
  section. Shared public content in seo.ts also supplies the AI summary.
- Comparison gives practical stage/scope/impact/model distinctions rather than
  invented time-to-results promises, fees or implied full-time vacancies.
- Only new selectors are added to editorial.css. Existing color/font tokens and
  styles remain; no existing image format, path or file was changed. No new
  dependency, animation, service, tracking or form was introduced.
- Mobile table retains native semantics and scoped row/column headers. Its own
  labelled keyboard-focusable scroll region prevents page overflow. Contact CTA
  uses the existing pathway and preselects advisory without submitting anything.
- One fixed actual content revision date,2026-12-11, drives the visible Updated
  December 2026 time element, homepage lastmod and WebPage dateModified. Published
  PDFs retain their own timestamps. Do not refresh dates on every request/build.
- Schema.org dateModified applies to CreativeWork/DataFeedItem, not Person.
  Explained this to the user; link Person.subjectOf to the dated WebPage via its
  stable @id instead of adding an unsupported Person field. Alternative of
  literal unsupported markup was rejected to preserve valid schema.

## Verification evidence

- Regenerated robots/llms and checked no old absolute non-www URLs remain in
  active src/public/README/audit content, apart from the intentional hostname
  normalization and legacy-input regression tests.
- All46 regression tests pass, including10 SEO tests. Tests cover default and
  legacy origin settings, metadata/schema/crawler agreement, blank safeguard,
  static freshness, schema relationships and separate PDF timestamps.
- npm run lint passed without warnings after removing an unused destructuring
  binding from this chat's untracked temporary live-audit helper. Typecheck
  passed. npm run build exited0 on Next16.4.6,8 generated static tasks.
- Updated live checks pass on dev and a built production server: complete
  evidence, scenarios, native table and JSON-LD in raw initial HTML; all four
  requested crawler user agents receive them; canonical/social/schema URLs,
 1200x630 image, robots, llms and homepage lastmod agree. These are emulated
  user agents, not proof of actual AI ingestion.
- Production publishing checks pass: library readable; studio/upload disabled.
  No contact submission or publication was sent.
- Browser inspection at320,375,390,430,768,1280px found no page overflow or metric
  clipping. Cards stack on phones; table scrolls inside its wrapper. Reviewed
  desktop metrics/cards and phone table screenshots. New body text is16–18px;
  existing eyebrow labels are intentionally smaller. Reset viewport afterward.
- Keyboard ArrowRight scrolled the focused table40px with a visible outline;
  Tab moved to the CTA; Enter opened the form with advisory selected. No send.
- Palette contrast calculations: muted/mist5.20:1, muted/eucalyptus tint5.11:1,
  green/tint4.90:1, mist/aubergine13.10:1, iris/mist4.68:1. No compliance claim.
- git diff --check passed; existing globals.css and image/logo inventory have
  no diff. Normal preview stays available on3000. Temporary production process
 40640 on3001 is stopped only after its command line is verified.

## Limits and handoff

No commit, push, public deployment, cache purge, Search Console submission,
LinkedIn Inspector or indexing/AI citation verification for these new changes.
Build output and temporary audit/proof files stay local. Preserve private career
records per0246. Recheck the public hostname/metadata/discovery files after the
next deployment before claiming that the live URL inconsistency is resolved.

References: https://schema.org/dateModified and https://schema.org/Person.
