# Work record 0249: Customer growth story treatment

- Date: 2026-12-10
- Status at creation: Implemented; type, lint and responsive checks passed

## Request and evidence

Michelle approved the recommendation in 0248: rename the third leadership story
Customer Growth & Retention, use Growth doesn’t stop at acquisition, tighten its
copy using known experience and improve the visual presentation. Read current
source, 0243/0247/0248, relevant existing user-confirmation records and installed
Next CSS guidance. No external hiring claims or additional market research.

The existing public story supports helping modernize onboarding and engagement
within a large financial institution. Earlier direct user confirmations also
support holistic CRM strategy and customer experience for Purolator, spanning
the lifecycle through winback. The user separately described retention,
reactivation and winback experience. Use those facts without publishing internal
performance metrics, inventing a measured retention improvement or implying
specific automation/trigger technology.

## Changes and treatment

- Replace the third disclosure's eyebrow and headline with the approved wording.
  Open with The first conversion is the beginning of the relationship.
- Condense repetitive philosophical paragraphs into The challenge and My
  contribution. Preserve the supported scope and cross-functional contribution.
- Add a static lifecycle panel with the headline Give people a reason to stay:
  Onboard, Engage, Retain & reconnect. Its label My lifecycle lens distinguishes
  the approach from a claimed chronological implementation or proven result.
- Use one mist/eucalyptus gradient surface, serif emphasis, numbered circular
  milestones and fine connectors. Three desktop columns become a vertical
  sequence at <=1050px. Native section, heading and list semantics; decorative
  milestone numbers are aria-hidden. No dependency, hover-only information,
  image asset, extra interactive controls or new animation.
- Add a short Beyond banking Purolator experience example and retain a concise
  lesson plus capability themes. Keep the last two direct paragraphs in place
  for existing positional lesson/theme selectors. Preserve all other stories,
  disclosure behavior and the broader contact invitation from 0247.

## Checks and adjustments

- npm run lint -- src/app/page.tsx passed; npm run typecheck passed.
- git diff --check passed with the existing Windows line-ending notice.
- Live browser confirmed the new story and full supporting copy. Enter opened,
  closed and reopened the native disclosure successfully.
- Measured 320, 375, 390, 430, 768, 1024, 1280 and 1440px viewports: document
  client/scroll widths matched; final stage headings and paragraphs had no
  horizontal overflow. Three columns on desktop; one column on phone/tablet.
- Initial tablet columns were too narrow, so moved stacking to <=1050px. The
  opened story's existing small-label selector initially overrode dark labels;
  scoped the panel/example labels to keep eucalyptus-dark on the pale surface.
  Final computed color is rgb(36,107,101) at all measured widths.
- Reviewed desktop story screenshot and a normal 390px phone screenshot.
  A clipped screenshot after rapid viewport changes was misframed; normal
  heading-targeted phone observation confirmed the actual rendering.
- Existing lesson selector still resolves to What it taught me. Reset viewport
  and retained the expanded story as the preview deliverable.

No new tests for static presentation changes, real contact submission,
screen-reader/physical-device test or fresh production build. Existing build
limitation remains in 0224. No commit, push, earlier-record edit or publication
of private application records; keep those local per 0246.
