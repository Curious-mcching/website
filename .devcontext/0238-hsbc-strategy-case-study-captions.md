# Work record 0238: HSBC strategy case-study captions

- Date: 2026-12-10
- Status at creation: Implemented; caption endings corrected after user feedback

## Request and implementation

Michelle wanted consistent green labels on the three HSBC films, with strategic
explanations that present her as a strategist who brings ideas to market through
agency partners. Then pointed out isolated last words on Welcome Mat and1on26.
Read0068,0169, relevant current source and installed Next server/client guidance.

- All three context labels now read HSBC Canada · Challenger strategy and use the
  same existing eucalyptus-dark12px style. Keep titles, video IDs/order and links.
- Add optional strategy text to the shared film props, rendered as Strategic move
  plus16px readable explanation beneath each title. Not a new interactive feature.
- Opera: make a product benefit memorable by dramatizing idle minimum balances.
  Welcome Mat: make a welcome promise tangible at arrival.1on26: demonstrate the
  global investment network in a customer conversation. Describe strategic intent,
  not fabricated results or Michelle's sole creative authorship.
- Rename the showcase Strategy in action / Challenger strategy. Brought to life.
  Intro and My role now emphasize integrated marketing strategy, insight, business
  challenge and agency partnership, grounded in her role confirmation in0169.
- Reproduced matters. and tangible. as single-word last lines at1280px. A trial
  text-wrap:balance rule computed correctly but did not fix rendered endings, so
  removed it. Use nonbreaking spaces only in that matters and network tangible;
  verified the actual rendered endings now contain both words. No fixed breaks.

## Sources checked

- https://vimeo.com/321819560 — campaign collaborator's Balance Tragedy case-study
  describes the product proposition and unexpected opera execution.
- https://eisentraut.co.uk/work/worlds-largest-welcome-mat — creative collaborator's
  campaign account establishes welcoming newcomers on arrival.
- https://lbbonline.com/news/hsbc-canada-surprises-customers-with-a-truly-global-stunt?edition=uk
  Campaign release describes Let's Meet1on26 and demonstration of26-country expertise.
- Public Michelle Behance metadata and source0169 corroborate campaign context.
  Did not import incidental testimonial quotations, new awards or business metrics.

## Verification

- Initial npm run lint/typecheck passed; six existing film ID/order and close/reset
  tests passed. Those tests were rerun/passed during the RBC follow-up in0239.
  No new tests mirroring caption text. git diff --check passed with existing Windows
  line-ending notices. No new dependency or player/cleanup logic changes.
- Desktop screenshot confirms consistent labels and both corrected endings.
  At320,375,390,430,768,1280px, document scroll/client widths match and no caption
  overflowed. All three green labels computed rgb(36,107,101),12px. Strategy text16px.
- No real video playback or YouTube fallback navigation tested; existing player
  code unchanged. Opening the RBC story closed the HSBC story normally in0239.
- Reset viewport and retained preview. No production build, screen-reader/axe or
  physical-device checks. Earlier production-build limitation remains separate.
- No commit, push, deployment, private figures or existing-record edits.
