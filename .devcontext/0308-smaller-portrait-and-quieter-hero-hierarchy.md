# Work record 0308: Smaller portrait and quieter hero hierarchy

- Date: 2026-12-11
- Status at creation: Implemented and verified locally; not published

## Request and decisions

Michelle requested a smaller casual portrait and a simpler, more elegant/modern
structure for the left hero copy. Read0307/current shared component and styles,
plus installed Next Server Components guide. State the content/visual approach
before editing: preserve all approved wording and branding, reduce portrait,
focus main message/actions, move career proof and availability below.

## Changes

- HomeHero keeps identical text, links, selected image, alpha masks and image
  source paths. Move credentials and availability from hero-body into hero-bottom
  above the existing signature/discovery row. Desktop uses two aligned columns;
  phones stack these secondary details with18px gaps. No new content or controls.
- Portrait max430 to350px (18.6% smaller), center within its column with85% width;
  phone max320 to270px (15.6% smaller). Update Next Image sizes accordingly.
- Name22 to20px and desktop h1 max64 to60px; preserve green italic phrase,
  responsive heading rules and body17px on phones/18px desktop/tablet. Narrow
  supporting paragraph measure to560px. Main headline/paragraph/actions now
  read as one group, with quieter secondary contact link font-weight400.
- Credentials use existing on-dark color,16px and weight400. Full-time line
  retains500 weight; advisory400 with muted on-dark color. Small margin before
  italic signature improves separation. Current content-led height preserved.
- No image editing/generation, dependency, metadata, navigation behavior or
  unrelated page changes. Shared local previews inherit the same refinement.

## Actual verification

- Focused home-hero lint exits0. Local test:seo:live exits0, retaining all copy,
  selected casual portrait, SSR/crawler/metadata checks and preview assertions.
- Final production build exits0: compile6.2s, TypeScript22.0s, all10 static
  tasks13.4s. git diff --check exits0. No new tests for reversible styling.
- Browser connection succeeded this turn via existing local tab25 after earlier
  turns' timeouts. Reviewed1440px desktop and390px phone screenshots. Desktop
  photo350px and hero816.25px (previous876.875px); phone photo270px.
- Layout checks at320/375/390/430/768/1280/1440 found no horizontal page overflow
  and loaded portrait. Phone body17px; tablet18px. At320 available photo width
  is264.8px, contained within content. Desktop/tablet keep portrait on right;
  phones keep portrait after headline and before paragraph/actions.
- A strict tablet footer scrollWidth check flagged a one-pixel rounding
  difference. Inspected child boxes and screenshot: columns/text fit without
  collision or page overflow. No speculative overflow clipping workaround.
- Final refinement specifically verified at1280/390: full-time weight500,
  advisory400, no page overflow and all stacked footer children separated.
- Keyboard Enter on main evidence CTA navigates to#experience and focuses it;
  home wordmark returns to hero. No form submission or changed form behavior.
- Reset viewport and marked existing homepage tab25 deliverable. No user tabs
  closed or additional browser tab needed. No physical-device or screen-reader
  verification. Reduced-motion handling unchanged; no added movement.

## Build environment and publication

Before build, verified direct generated .next/static children stayed within
resolved root and had no LinkType; cleared ReadOnly on one generated output
folder following0222/0304. No manual deletion or source/config workaround.
Existing module-type warning remains nonblocking. No commit/push, public-site
verification or deployment. This supersedes0307's hero arrangement/scale only;
casual portrait choice and approved wording remain.
