# ADR 0305: Local hero portrait comparisons

- Date: 2026-12-11
- Status at creation: Accepted; implementation under verification
- Relevant records: 0303-approved-personal-hero-with-portrait.md,
  0304-cutout-portrait-and-quieter-hero.md

## Context

Michelle supplied two new photos and requested two hero pages to compare them.
The current homepage, copy and visual treatment should remain the baseline
while she chooses. Comparison pages are design work, not new public offerings
or search landing pages. Existing studio demonstrates development-only routes.

## Decision

Extract the existing server-rendered hero into HomeHero, used by the homepage
and two static development-only routes: /hero-preview/professional and
/hero-preview/casual. Default portrait remains the previously approved cutout.
Use matching hero structure, current styles, source copy and image dimensions;
allow only asset selection and image-specific focal positions in previews.
Keep preview links pointing to real homepage evidence/contact destinations.
Add simple comparison navigation beneath the hero and the existing results
panel for context. Shared HeroPreview guards with notFound outside development,
sets per-page noindex metadata, and supplies WebPage JSON-LD. Neither route is
included in the public sitemap or navigation. No animation/dependency/service.

Prepare separate transparent assets with the built-in image tool from the two
user-supplied photos; never overwrite originals or change the default selection.
Record exact prompts, dimensions and actual validation in a later work record.

## Alternatives considered

- Query-controlled homepage: rejected because it would complicate the cached
  public route and mix design experiments into normal visitor behavior.
- Duplicating the full hero for each preview: rejected because layouts/copy
  would drift and future refinements would need three edits.
- Flat image mockups: less useful for checking real responsive typography,
  navigation and how the hero connects to the following results section.

## Consequences

One small shared Server Component now maintains the three instances. Preview
pages work on the local development server; they must return404 in production.
Two additional portrait assets remain available for selection, with originals
outside the project untouched. Existing homepage SSR, SEO, image loading and
current portrait must be regression-checked. Production exclusion and noindex
are added to the existing local SEO verification script. No chosen winner,
commit, push or deployment is implied by this comparison task.
