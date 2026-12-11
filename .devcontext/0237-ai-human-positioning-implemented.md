# Work record 0237: AI and human positioning implemented

- Date: 2026-12-10
- Status at creation: Implemented and checked locally

## Request and changes

Michelle approved Be found by AI. Be chosen by people. and the supporting copy
about her commercial track record. Read
[0236](0236-loop-label-cleanup-and-human-ai-positioning.md), current source/styles
and installed Next CSS guidance before editing.

- Replace the #marketing-loop feature heading with the exact approved phrase,
  keeping the human-focused second sentence in the existing eucalyptus emphasis.
- Use the previously proposed supporting copy: connecting search/social/AI
  discoverability with insight, breakthrough creativity and innovation; helping
  brands get found, earn preference and grow; a track record of award-winning work
  and commercial results. No private figures or newly invented attribution.
- Add inline-block balanced wrapping to the emphasized heading sentence after
  observing a dangling people. at320px. Final320px wrap is Be chosen / by people.
- Preserve the infinity illustration, current technical stage labels, three
  perspective columns, Logistics wording and removed channel line. The suggested
  plain-language stage replacements remain advisory, not authorized in this turn.

## Verification

- npm run lint, npm run typecheck and git diff --check passed; existing Windows
  line-ending notices only. Subsequent CSS-only balanced-wrap fix verified live.
- Live region text confirms the exact headline and approved commercial paragraph.
  At320,375,390,430,768,1280px, document scroll/client widths matched; heading and
  copy fit their widths. Reviewed1280px desktop and320px phone screenshots.
- Final320px screenshot verifies the balanced second sentence, and computed
  text-wrap is balance. No horizontal overflow. Reset viewport and retained the
  working #marketing-loop preview tab.
- No behavior tests, production build, screen-reader, new axe or physical-device
  test for this static content change. Earlier production-build limitation remains.
- No commit, push, deployment, external message or earlier record modification.
