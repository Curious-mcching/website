# Work record 0239: RBC strategy-card consistency

- Date: 2026-12-10
- Status at creation: Implemented and checked locally

## Request and changes

Michelle requested the same treatment on RBC Crochet as the HSBC cards in
[0238](0238-hsbc-strategy-case-study-captions.md), then explicitly requested no
Creative by Battery callout. Read0069,0157 and current shared film component.

- Use RBC · Enterprise reinvention as the green brand/category label. Same color,
  font, title, Strategic move paragraph and fallback-link structure as HSBC.
- Strategy line explains giving the product partnership a meaningful role in the
  brand story, connecting the iPad offer with everyday creativity and budgeting.
  Grounded in0069 and0157. No campaign-result, negotiation, award or sole-authorship
  claim added.
- Showcase now uses Strategy in action / Enterprise strategy. Brought to life.
  Intro explicitly links the commercial opportunity, insight and Apple partnership
  to a reason to choose the brand, supporting Michelle's strategist positioning.
- No separate agency/creative credit in the card, per direct user instruction.
  Remove the temporary unused optional credit prop/rendering/style as well. The
  pre-existing longer story still includes ordinary developed-with-Battery context;
  user asked about the card callout, not a wholesale rewrite of attribution.
- Preserve film ID, poster, native controls, story grouping, privacy-enhanced
  player loading/cleanup, external URL and the existing HSBC caption fixes.

## Verification

- Final npm run lint and npm run typecheck passed after the credit removal.
  Six existing film ID/order and reset/listener tests passed (same pre-existing
  module-type warning). git diff --check passed with Windows line-ending notices.
- Browser confirms full RBC region text and no Battery credit in figcaption.
  Label computes the same eucalyptus-dark rgb(36,107,101) as HSBC. Visually reviewed
  the full-width1280px card and390px phone card; strategy text fits/readable.
- At320,375,390,430,768,1280px, document scroll/client widths match, no caption
  overflows. Opening RBC closed HSBC through native details grouping; no initial
  iframes were loaded. Did not play videos or leave the site through fallback links.
- Reset viewport and retained the working preview. No new behavior tests, actual
  screen-reader/axe scan, physical-device test or production build; earlier build
  limitation remains separate.
- No commit, push, deployment, new testimonial, private figure or old-record edit.
