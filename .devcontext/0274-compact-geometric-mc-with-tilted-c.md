# Work record 0274: Compact geometric MC with forward-tilted C

- Date: 2026-12-11
- Status at creation: Local trial implemented and verified; not published

## Request and interpretation

Michelle requested the compact MC/name/tagline arrangement in her reference,
with the clean lettering of option 2 from 0272/0273. She then requested a more
tilted C for visual character. Stated the intended interpretation before editing:
keep the compact lockup and use option 2's geometric MC, then tilt the green C.
Read 0269/0273, current shared header/styles and installed Next Server Components
guide. The monogram is decorative; the name/tagline remain server-rendered HTML.

## Changes

- Replace serif MC spans with option 2's two-tone SVG paths in SiteHeader.
- Rotate only the green C 12 degrees clockwise around (61,39), creating a
  subtle forward lean. M remains upright. Keep existing home-link accessible name.
- Preserve existing 44px desktop / 36px phone monogram width, header height,
  name/tagline typography, navigation and the rest of the homepage.
- Use scoped 3.5px desktop / 3px phone strokes so generic SVG styles cannot
  override the intended line weight. Remove unused serif monogram styling.
- Update README's identity description. No dependency or image asset change.

## Actual verification

- npm run lint exits 0; npm run typecheck exits 0.
- npm run build exits 0: compile 7.1s, TypeScript 16.1s, all 8 static generation
  tasks 16.0s. This build preceded the final 12-degree transform-only edit;
  final rotated version was verified through the development renderer/browser.
- Initial browser navigation timed out; the same created tab subsequently
  completed loading. Reused that tab and verified actual DOM, not a static proof.
- Desktop screenshot shows the new MC/name/tagline; DOM confirms rotation and
  44px square mark. Reviewed 320, 390 and 1024px: no horizontal overflow,
  name/tagline remain visible, home-link tap target 44px high. Phone logo link
  width about158px. Existing 1280px desktop header also reviewed.
- At390px keyboard Enter opens menu; Escape closes it and aria-expanded becomes
  false. Navigation destinations and accessible home-link name remain unchanged.
- Reset viewport and closed only the temporary test tab; user tabs preserved.
- git diff --check passes. Build regeneration caused no content diff in crawler
  files. No new tests for this reversible visual treatment.
- Captured header JPEG (2,417 bytes) in the 0273 artifact directory as
  compact-tilted-c-header.jpg. No commit, push or deployment performed.

## Limits and handoff

Local design trial only. No physical-device, screen-reader, email-submission or
live-domain check during this task. Contact service issue0268 remains separate.
The shared header also supplies the studio identity; its page layout is unchanged.
Preserve private records and temporary outputs per0246 when publishing later.
