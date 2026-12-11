# ADR and work record 0261: Full-time senior marketing leadership priority

- Date: 2026-12-11
- Status at creation: Implemented and locally verified; not committed/deployed

## Request and superseding direction

Michelle clarified that a full-time senior marketing leadership role is her
priority, with select fractional/advisory engagements also welcome. Implement
the approved intro, remove the hiring-model comparison and make fractional and
advisory a smaller offering while preserving the current design style.

Read AGENTS and0255,0258,0260. This supersedes0258's comparison-table presentation
and the earlier fractional-first positioning; historical records stay immutable.

## Changes and decisions

- Keep the existing Curious by nature / challenger headline and artwork. The
  positioning line now says Senior marketing leadership / for growth and
  transformation. Use the approved growth/strategy/creativity/commercial intro.
  Shorten the repeated challenger paragraph to keep the hero comfortable.
- Add explicit availability with full-time first in stronger text, followed by
  select fractional CMO/advisory work in a secondary line. No public explanation
  of fractional work as a temporary fallback or promise about availability dates.
- Replace the comparison with a compact Fractional & advisory section: two plain
  descriptions and an existing advisory-prefilled contact link. Preserve the
  published #leadership-models anchor so existing links still reach useful content.
- Remove the now-unused comparison data and CSS. Keep the metrics, four best-fit
  scenarios, leadership stories, contact form and freshness date intact.
- Align title/description, Person summary/role ordering, AI summary and generated
  share-card copy with senior marketing leadership first. Retain fractional,
  advisory and speaking capabilities; do not invent current employment or add a
  full-time vacancy as a purchasable Service. Shared HTTPS www URL fix remains.
- New availability/support styling uses existing colors, fonts, focus behavior
  and responsive conventions. No existing image asset, format or path changed;
  no dependencies or service configuration changed. Regenerate llms/robots.
- Fixed content revision date remains2026-12-11 because the update is on that
  same date. Person still links to the valid dated WebPage schema.

## Actual verification

- All46 regression tests, including10 SEO tests, pass. Updated runtime checks
  require the explicit full-time priority, secondary support and no comparison.
- npm run lint and npm run typecheck pass. npm run build exits0 on Next16.4.6:
  compilation17.1s, TypeScript24.3s and all8 static generation tasks18.2s.
- Dev and built-production HTTP checks pass: initial HTML positioning/secondary
  offering, retained metrics/scenarios, logical heading hierarchy, all four named
  crawler user-agent responses, schema, www URLs, crawler files and freshness.
  Local-only studio remains404 on the production check. No message was sent.
- Browser checks at320,375,390,430,768,1280px: no horizontal page overflow;
  table absent; support columns stack on phones; availability text16px. Hero
  footer remains clear of content (approximately63px gap on phones,25px at768+).
  Desktop support section is approximately377px tall. Screenshots inspected for
  desktop intro/support and phone intro. Reset viewport to its ordinary size.
- Keyboard Enter on Explore fractional or advisory support opens the form with
  Advisory selected. Closed the test form and returned preview to #top. One
  final heading-click timed out before dispatch; a subsequent read-only DOM
  check confirmed correct title, full-time text, no table/overflow and #top URL.
- Inspected the actual1200x630 production share image at the untracked
  tmp/full-time-social-preview.png; all new copy and portrait fit cleanly.
- Temporary hidden loopback production server9800 on3001 was stopped after
  verifying its exact command line. Regular preview on3000 remains running.
- git diff --check passes. globals.css and all existing image/logo assets have
  no diff. Older temporary live-audit helpers expect the superseded comparison;
  use current tracked test-seo-live.mjs for future checks of this revision.

## Limits and handoff

No commit, push, deployment or new public-domain verification. Current public
results in0260 describe the preceding deployed version until this change ships.
No real screen-reader/physical-device or LinkedIn cache test. No full compliance,
indexing or AI citation guarantee. Temporary proofs and private records stay
local under0246; the new source/docs are ready for review and later publication.
