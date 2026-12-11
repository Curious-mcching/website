# Work record 0260: Live www and leadership SEO confirmed

- Date: 2026-12-11
- Status at creation: Public verification passed; no application changes

## Request

Recheck the live site after commit002e19d and confirm the www origin correction
and new SEO/leadership content are deployed. Read0258/0259 and current SEO source.

## Actual public evidence

Direct read-only HTTP checks outside sandbox network restrictions passed31
checks with zero failures. The web-reader tool still could not reach the site;
direct HTTPS returned the actual public responses. Temporary helper/report:
tmp/live-www-update-check.mjs and tmp/live-www-update-check.json; remain local.

- https://www.michelleching.ca/ returns200. HTTP www and HTTPS non-www use308
  redirects to this URL. HTTP non-www takes two permanent redirects, first to
  HTTPS non-www and then HTTPS www; final response is200 with no loop.
- Canonical and og:url now use HTTPS www. Open Graph/Twitter image URLs and
  first-party JSON-LD identity, image and service URLs use the same origin.
- Current title/description match source. HTML allows index,follow and no
  X-Robots-Tag restriction is present.
- All five metrics, all four scenario cards and the complete native comparison
  table appear in initial HTML. Table row/column headers are scoped; heading
  sequence has one H1 and no skipped levels.
- Person, WebSite and WebPage JSON-LD parse with current roles, recognition,
  LinkedIn and service coverage. WebPage dateModified is2026-12-11; Person links
  to that WebPage through subjectOf. The visible freshness time element is live.
- robots.txt and llms.txt return200 and match the generated source exactly.
  Requested crawler permissions and www links are present; llms includes the
  new career evidence, scenarios and leadership-model link.
- sitemap.xml returns valid XML with https://www.michelleching.ca/ and
  lastmod2026-12-11. No remaining non-www location in its response.
- The www social image returns200, image/png,1200x630,431217 bytes.
- OAI-SearchBot, PerplexityBot, GPTBot and Google-Extended user-agent requests
  all return200 with new server-rendered content and JSON-LD. These emulate
  headers and do not prove verified crawler visits or ingestion.

## Audit correction and limits

The first temporary test wrongly required a single redirect hop for HTTP
non-www, producing one false failure. Verified both known308 hops and adjusted
the temporary check to assert the final HTTPS www destination/200 instead.
No hosting or application change was needed; the31-check rerun passed fully.

The mismatch found in0257 is resolved on the public deployment. No Search
Console index coverage, actual AI citation, external schema-validator result
or LinkedIn cache refresh was verified. No form submission, code/style edit,
commit, push or deployment was performed during this read-only check.
