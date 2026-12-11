# Work record 0257: Live SEO and AEO verification

- Date: 2026-12-11
- Status at creation: Read-only live verification completed; URL inconsistency found

## Request

Verify that the SEO and AI discoverability changes are working on the public
https://michelleching.ca website. Read 0255 and the existing live-check script.
Do not change design, application code, deployment or domain configuration.

## Evidence and results

Direct public HTTPS checks outside the restricted sandbox succeeded. The web
reader could not access this domain; initial sandbox DNS failures did not reflect
the actual public site. Do not diagnose an outage from those sandbox failures.

- Homepage, robots.txt, llms.txt, sitemap.xml and opengraph-image all returned
  HTTP 200 after following redirects to https://www.michelleching.ca.
- Latest title and description exactly match source and meet length limits.
  HTML robots permits indexing; no X-Robots-Tag restriction was returned.
- Open Graph and Twitter large-image metadata are present. The share image is
  a valid 1200 by 630 PNG, 431217 bytes.
- Person, WebSite and WebPage JSON-LD parse. Requested roles, expertise,
  career/award information, LinkedIn and three service offerings with coverage
  are deployed.
- robots.txt and llms.txt match current source. Named AI crawler allowances,
  sitemap directive and detailed bio/services/advisory/speaking text are live.
- Sitemap is XML, includes homepage and excludes studio. No published PDFs are
  currently listed in the live sitemap.
- Raw server HTML contains the introduction, semantic landmarks, one H1 and no
  skipped heading levels. All 19 rendered images have alt attributes and sizing;
  below-fold images are lazy-loaded. This does not validate every alt description.
- Homepage returns 200 with GPTBot, ClaudeBot, PerplexityBot, Googlebot and
  OAI-SearchBot user-agent strings. These are emulated requests, not proof of
  actual verified crawler visits or search/AI ingestion.
- Custom local audit reported 23 of 24 checks passing. Temporary script/report:
  tmp/live-domain-seo-audit.mjs and tmp/live-domain-seo-audit.json; stay local.

## Remaining issue and recommendation

All five tested non-www paths return permanent HTTP 308 redirects to www. Yet
canonical, og:url, schema identity URLs, social-image URLs, robots Sitemap and
sitemap loc use the non-www origin. Assets resolve, but signals disagree.

Choose one preferred hostname. The simplest alignment with current hosting is
www everywhere in discovery URLs and metadata. Alternatively change hosting to
redirect www to the owner-confirmed non-www domain and retain existing metadata.
No change implemented because this request was verification only. Recheck both
redirect directions, discovery files and metadata after any future correction.

No Search Console, LinkedIn Post Inspector, external schema validator or real
screen-reader test was performed. No evidence of rankings, actual index coverage
or AI citations was obtained. llms.txt availability does not establish adoption
by any particular AI service. No commit/push or deployment performed here.
