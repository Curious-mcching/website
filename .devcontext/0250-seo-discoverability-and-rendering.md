# ADR and work record 0250: SEO discoverability and server rendering

- Date: 2026-12-10
- Status at creation: Implemented and checked locally; public domain unconfirmed

## Context and request

Michelle supplied exact SEO/GEO rules for root AGENTS.md and requested a codebase
audit plus crawler files, metadata and JSON-LD. Explicit guardrails prohibit
visual design, CSS, layout and image-format/path changes. Read the old root
instructions, relevant records including 0246–0249, existing app/routes and
installed Next 16.4 metadata, sitemap, JSON-LD, use-cache and revalidateTag guides.
Save the exact new rules without mixing in old ones, then reread them before
implementation. On Windows, register the uppercase filename through a Git
case-only rename; only this file was staged, no commit or push.

Existing pending changes from 0247/0249 are preserved. The public site is one
homepage with section anchors. Studio is development-only; publishing is already
disabled in production. No public domain was found; the async question for the
confirmed domain remains unanswered at this record's creation.

## Decisions

1. Add one small shared SEO module for origin validation, short metadata,
   JSON-LD serialization, sitemap entries and generated crawler text. Require an
   explicit SITE_URL; never derive a canonical from an untrusted request host,
   invent a domain or point public metadata at localhost. Missing configuration
   keeps the preview usable, omits absolute canonical/og:url and adds noindex.
2. Generate the requested static public robots.txt and llms.txt before dev/build.
   Preserve wildcard and named AI crawler access; also allow OAI-SearchBot for
   ChatGPT search, distinct from GPTBot. A configured generator adds the absolute
   Sitemap directive and absolute links. Missing-domain preview files are honest:
   relative Markdown links and an explanatory robots comment, no fake Sitemap.
   Production prebuild refuses missing SITE_URL. This is deliberately incomplete
   activation until the owner supplies the actual domain.
3. Use the framework sitemap route, covering `/` and published PDF URLs. Exclude
   hash fragments, the local studio and service JSON endpoints. No imaginary
   service/article routes, synthetic publication dates or placeholder Articles.
4. Add Person/WebSite/WebPage JSON-LD to home and WebPage to local studio; keep
   studio noindex and its existing production 404. Use confirmed public identity,
   LinkedIn and portrait path. Escape `<` before script injection. No awards,
   financial metrics, testimonials or FAQ schema fabricated. Existing accordion
   stories and rhetorical contact heading are not a factual FAQ.
5. Supply the existing client writing library with a cached server snapshot for
   initial HTML. Retain its client refresh/filtering and failure behavior. Tag
   snapshot and sitemap published-povs; the successful existing publishing POST
   expires that tag so subsequent reads can reflect the new publication. Do not
   cache the general JSON API or alter its development/origin protections.
6. Preserve headings, visible copy, CSS and assets. Inspect local artwork before
   writing concise descriptive alt text; film thumbnails use their supplied
   titles. Keep existing aria-hidden decorative wrappers, labelled play buttons
   and duplicate decorative-logo icon semantics. No image conversion/dependency.

Alternatives considered: request-host canonical URLs risk inconsistent identity;
invented or localhost launch URLs are incorrect; static-only hardcoded discovery
URLs can drift from deployment configuration; a new animation/design/SEO package
is unnecessary. Turning stories into fake FAQ data is misleading. Converting
existing image sources or changing heading copy conflicts with this request.

Consequences: one required public-origin setting for production; generated text
files must match that setting. Source assets, settled layout and interaction
appearance are preserved. SSR introduces a small tagged-cache boundary and
invalidates it when local publishing succeeds. No new service or storage system.

## Audit and actual verification

- Detailed findings, remaining content considerations and references are saved
  in docs/seo-ai-discoverability-audit.md; README explains configuration/checks.
- Full lint and typecheck passed. All 43 unit/regression tests passed, including
  seven new meaningful tests for origin rejection, metadata consistency, schema
  references, script escaping, crawler rules and public-document sitemap coverage.
- Read-only live HTTP audit passed: server HTML includes the writing state and
  primary content, one h1, no heading-level jumps, image alt/dimensions/fill,
  parseable JSON-LD, crawler files, sitemap and studio metadata. It explicitly
  reports DOMAIN PENDING rather than pretending absolute URLs are ready.
- Both CSS files and every existing image/logo path/content hash matched the
  captured baseline. Browser checks at390/1280px showed matching heading text,
  font sizes, line heights and weights, no overflow, matching sections. Early
  leadership height samples were taken mid accordion transition; settled heights
  matched exactly:4054.025px phone,2770.825px desktop. No heading tag changes.
- Initial art description pass followed the full suite. A focused lint/typecheck
  was launched afterward; collect its actual result before final handoff. No
  functional logic changed after the full43-test run.
- npm run build stopped in prebuild because SITE_URL is unconfigured. Actual
  production compilation was not reached; older CSS-worker failure in0224 has
  not been retested with a configured build. No successful build claim.
- git diff --check passed before the final documentation additions.

## Limits and follow-up

Wait for the confirmed domain, set SITE_URL privately in local/deployment
configuration, regenerate files, check live absolute tags/sitemap and rerun the
production build. Until then robots has permissions but no Sitemap URL and the
sitemap has zero entries. No external Search Console/schema-validator, real
contact delivery, disposable upload/cache-invalidation end-to-end check,
screen-reader or physical-device check. Prior private application records remain
local per0246. No deployment, DNS change, commit or push.

The supplied AGENTS.md is exact at creation. Next's installed development launcher
can append its managed instruction block on a later restart; do not edit the
framework package to suppress that behavior. Earlier immutable records remain
unchanged, and the prior root rules remain recoverable in Git history.
