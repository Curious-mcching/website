# Work record 0275: Option 4 with a larger C

- Date: 2026-12-11
- Status at creation: Local design trial updated; not published

## Request and superseding direction

Michelle requested option 4 instead of the tilted option 2 trial in 0274,
with a slightly larger C. Read 0273/0274 and current shared header/styles.
This supersedes the identity direction in 0274 without editing that record.

## Changes

Use the open-frame C surrounding an upright M, with stacked uppercase name
and sentence-case Always curious tagline from option 4. Expand the C outline
from its original 60 x 57 viewBox units to69 x64, retaining the original M size.
Remove the option2 C rotation with its superseded path. Keep the existing
44px desktop/36px phone SVG container and header/navigation layout. Name uses
the existing site font at15px desktop/14px narrower screens. No dependency,
asset, page-copy, hero, metadata or navigation behavior change.

## Actual verification

- Focused npm run lint -- src/components/site-shell.tsx exits0.
- npm run typecheck exits0; git diff --check passes.
- Browser confirms actual development page renders open-frame mark and stacked
  name, with unchanged accessible home-link name. Desktop header86px high.
- At320 and390px, no horizontal overflow; identity link is44px high and about
  126.3px wide; phone header remains64px high.
- Desktop visual reviewed and JPEG saved as option-4-larger-c-desktop.jpg in
  the 0273 header-previews artifact directory (87,192 bytes), then read/inspected
  with view_image. A header-only capture timed out; a normal viewport capture
  succeeded. Initial tab navigation also timed out but completed subsequently;
  reused the same tab rather than creating duplicates.
- Reset viewport and closed temporary test tab, preserving user tabs and local
  website service. No new tests or repeated production build for this visual-only
  iteration; earlier geometric-header build results remain recorded in0274.

No commit, push, deployment, live-domain check, full accessibility audit or
contact submission. This remains a local trial for visual review.
