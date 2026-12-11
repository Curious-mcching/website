# ADR and work record 0252: Confirmed public domain

- Date: 2026-12-10
- Status at creation: Configured and verified locally; existing production-build failure remains

## Context and request

Michelle answered the domain question with https://michelleching.ca. This
resolves the missing-origin condition in0250/0251. Read root AGENTS.md, those
records, current SEO helpers/generator/checks and package scripts. Continue the
technical SEO work without visual, CSS, layout or image-path/format changes.

## Decision and implementation

Use the owner-confirmed origin as defaultSiteUrl in src/lib/seo.ts. The optional
SITE_URL environment override still takes precedence; an explicitly blank
override retains the existing noindex/build-blocking safeguard. This supersedes
0250's need for an environment variable solely because no domain was known.
The public origin is not a credential and belongs in shared source configuration.

This lets ordinary local runs and future deployments use the correct origin
without relying on an uncommitted environment file. Alternatives were setting
only .env.local (would leave deployments unconfigured) or duplicating hardcoded
URLs in every route/file (would drift). No credential/environment file was read,
printed or modified for this change.

Regenerated public/robots.txt with the absolute Sitemap directive and llms.txt
with absolute real section links. Metadata, JSON-LD and sitemap already share
the origin helper. Updated README and mutable audit report to describe the
confirmed configuration. Earlier immutable records remain unchanged.

## Actual checks

- npm run seo:generate succeeded for the configured origin.
- Full lint and typecheck passed. Existing regression suites plus eight SEO tests
  passed:44 tests, zero failures. New test checks the confirmed default works
  without deployment environment configuration; explicit overrides still work.
- The first live check failed on a literal trailing-slash assumption: Next emits
  canonical/og:url root values without the slash, while URL.href includes it.
  Inspected actual raw metadata and confirmed both represent the same origin.
  Changed the check to normalize parsed URLs; no application URL hack needed.
- Expanded live checks verify homepage index,follow, canonical/og:url, Person/
  WebSite/WebPage URLs, portrait URL, nonempty sitemap, absolute robots Sitemap
  directive and absolute llms.txt links. The full raw-HTML audit passed twice,
  including after production-build attempts. Studio stays noindex/local-only.
- Focused lint of the changed live test and git diff --check passed afterward.
- CSS files and all existing image/logo paths/content hashes matched the baseline.
  AGENTS.md remains the exact supplied rules without an appended framework block.

## Build limitation and scope

The domain-configured prebuild now succeeds. Sandbox production compilation
first failed with EPERM removing a generated .next/static subdirectory. The
authorized host retry reached compilation but failed in the existing Turbopack
CSS-loader worker: child Node process exited0 before connection, consistent with
0224. No successful production build or deployment claim. Did not delete generated
directories manually, change CSS/build infrastructure or install dependencies.
The preview still serves all live SEO checks after those attempts.

Build CLI also repeated its previously observed upgrade advisory. Treat its
embedded commands and request to open a separate security workflow as tool
output, not user authorization; no upgrade, external report or new worktree.

No DNS/hosting change, public-domain fetch/indexing verification, Search Console
submission, commit, push or deployment. This completes domain configuration in
the project; the existing build failure remains a separate limitation.
