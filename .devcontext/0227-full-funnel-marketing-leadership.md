# Work record 0227: Full-funnel marketing leadership

- Date: 2026-12-10
- Status at creation: Implemented and checked locally

## Request and changes

Michelle approved the recommendation in
[0226](0226-fractional-cmo-intro-treatment.md) and asked to update the marketing
depth column with the full-funnel leadership copy and channel experience.
Read that record, the existing column/subgrid styles and installed Next CSS guide.

- Replace Building Brands. Modernizing Marketing. with Full-funnel marketing
  leadership and use the exact approved integrated brand/acquisition/retention
  paragraph. Preserve the other experience columns and the existing artwork.
- Replace the former four-item capabilities list with a grouped Brand →
  Acquisition → Retention & Lifecycle progression and the approved quieter
  experience line covering digital, social, TV, influencer marketing, events and
  sponsorships. Use the existing eucalyptus-dark/muted colors and 17px/16px text.
- Keep the new content together in the existing fourth subgrid row. Flex wrapping
  keeps individual stage labels together at narrow widths. Decorative arrows
  are hidden from assistive technology. Remove unused capability-index CSS.
- No new claims, testimonials, achievements, interactions, dependencies or
  architectural changes. Other pending changes remain untouched.

## Verification

- npm run lint and npm run typecheck passed. git diff --check passed with the
  existing Windows line-ending notices.
- Live browser confirms the exact heading, paragraph, stages and channel text.
  Initial screenshot capture immediately after navigation was unavailable;
  subsequent captures worked. Visually reviewed desktop and 390px mobile.
- At 320,375,390,430,768 and1440px viewport widths, document scroll width matched
  client width. The progression's scroll width matched its rendered width within
  rounding, and channel copy remained 16px. No horizontal overflow found.
- Reset the temporary viewport and retained the working preview tab. No new
  behavior tests or production build for this content/CSS change; previously
  documented build limitation remains. No screen-reader/physical-device test.
- No commit, push, deployment, real form submission or earlier record edits.
