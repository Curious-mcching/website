# Work record 0235: Infinity loop and perspective balance

- Date: 2026-12-10
- Status at creation: Implemented and checked locally

## Request and context

Michelle approved the infinity concept in
[0234](0234-connected-customer-growth-loop-recommendation.md) and requested a live
option plus rebalanced experience columns. Read0233/0234, current page/component
styles and installed Next CSS guide. Preserve established content, brand palette,
artwork, existing contact/navigation behavior and private-result restrictions.

## Changes and rationale

- Remove the dark three-stage panel and capability tiles from the centre column.
  Use the existing experience-ribbon style for its four capabilities. Three columns
  now share transparent backgrounds, left-aligned unhyphenated paragraphs, matching
  artwork/title rows and aligned lists through the existing four-row subgrid.
  Remove the superseded marketing-editorial/scope/funnel/index/tile selectors and
  redundant380px tile override, keeping all existing capability words.
- Add a wider #marketing-loop section beneath the three columns. Heading is From
  brand discovery / to lasting customer value. Supporting copy is the approved
  brand/discoverability/acquisition/CRM/lifecycle/winback paragraph from0234.
- Export MarketingGrowthLoop from the existing server-rendered perspectives module.
  Decorative native SVG uses a static eucalyptus-to-iris infinity thread with a
  subtle broad tint underneath. HTML labels remain actual readable text: Brand,
  Discoverability, Acquisition; Retention, Loyalty, Reactivation & winback.
  Create demand and Grow customer value label the halves. Customer insight plus
  measurement is the crossing. Native named lists express connected capabilities
  without imposing a numbered six-step journey. SVG is aria-hidden/nonfocusable.
- At<=1050px, show the unlabelled decorative loop above the centre caption and two
  HTML groups. Phone labels are16px; desktop labels18px. Avoid squeezing scaled
  SVG text or adding new controls. Preserve the channel-experience line underneath
  this wider feature instead of weighing down only the centre column.
- The established global svg path rule overrode SVG presentation attributes during
  first QA. Add narrowly scoped growth-loop-thread path CSS for gradient/widths,
  rather than changing global icon styling. Verified computed3px thread/40px tint.
- No new client boundary, animation, dependency, architectural service or evidence
  claims. Existing palette, employer/client band, videos and leadership stories stay.

## Verification

- npm run lint and npm run typecheck passed after markup/component changes.
  Subsequent CSS-only stroke fix was checked live; git diff --check passed with
  existing Windows line-ending notices. No behavior test for static illustration.
- Live DOM confirms approved feature copy, all six capabilities, two group names,
  centre caption and relocated channel text. Initial screenshot after viewport
  change showed a different scroll area; used visible text locators to bring the
  actual feature into view. Reviewed complete desktop1280px loop, desktop column
  context and390px phone layout, including final gradient correction.
- At320,375,390,430,768,1024,1280,1440px, document client/scroll widths matched and
  no label overflowed. Figure dimensions matched its scroll width at all sizes.
  Desktop switches to the labelled wide figure; smaller sizes use grouped HTML.
- At1280px all three column headings shared the same measured top501.825px and
  lists top818.825px. All column backgrounds transparent. Existing copy is shorter
  in the middle, so whitespace above lists is intentionally not artificially filled.
- Reset temporary viewport, navigated to #marketing-loop and retained working tab.
  No physical-device, screen-reader, fresh axe scan or production build. Prior
  Turbopack CSS-worker build limitation remains separate; no build-success claim.
- No commit, push, deployment, publication of private figures or old-record edits.

This supersedes0233's narrow dark panel in response to Michelle's approved direction.
Keep SVG stroke overrides: the generic svg path rule otherwise flattens the gradient
and weights. Keep text labels in HTML for phone readability and accessibility.
