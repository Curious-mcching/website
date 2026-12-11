# Work record 0229: Full-funnel capability line

- Date: 2026-12-10
- Status at creation: Implemented and checked locally

## Request and changes

Michelle approved the capability line proposed in
[0228](0228-additional-marketing-disciplines-review.md), keeping channel experience
underneath. Read 0227/0228, current section CSS/markup and installed Next CSS guide.

- Insert Research & insights · Integrated go-to-market · CRM & lifecycle ·
  Measurement & experimentation between the existing funnel progression and
  channel paragraph. Use a single semantic paragraph, 16px medium weight, ink
  color and comfortable line height. Existing channel copy stays quieter below.
- Retain the existing grouped fourth subgrid row, artwork and other columns.
  No new behavior, dependency, claims or architectural change.

## Verification

- npm run lint passed. Initial npm run typecheck failed with EBUSY opening
  generated .next/types/root-params.d.ts while the preview was active; retry after
  page compilation settled passed. No cache deletion or configuration change.
- git diff --check passed with the existing Windows line-ending notices.
- Browser initially showed stale content; reload timed out during compilation,
  then a fresh DOM snapshot confirmed the exact new paragraph and retained
  channel copy. Visually reviewed desktop and 390px mobile screenshots.
- At 320,375,390,430,768 and1440px widths, document scroll/client widths matched;
  capability paragraph fit its width within rounding, stayed 16px, and channel
  copy was below it without overlap. Reset viewport and marked working tab.
- No behavioral tests or production build repeated for this small static change.
  No screen-reader or physical-device test. Earlier build limitation remains.
- No commit, push, deployment or previous-record edits. Subsequent request for
  comparative executive-site research is separate and remains advisory.
