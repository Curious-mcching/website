# Work record 0280: Solid semibold M with wider signature

- Date: 2026-12-11
- Status at creation: Local identity refinement verified; not published

## Request and changes

Michelle authorized a solid semibold M about30–40% larger, keeping C thin,
then requested a little more M width. Read0279 and installed Next Server
Components guide. Replace outlined M path with decorative HTML M in existing
Rubik at600 weight,32px desktop/29px phone, optically sized roughly a third
larger than the previous path's geometry. Center it within the unchanged C.
Use scaleX(1.1) to widen M10% without increasing its height. Keep rounded C
path/transform/stroke, compact name/tagline, layout and navigation unchanged.
Remove superseded path-specific ink rule. No asset/font dependency added.

## Actual verification

- Focused npm run lint -- src/components/site-shell.tsx exits0.
- npm run typecheck exits0; git diff --check passes.
- Browser computed M weight600,32px desktop/29px phone and matrix scaleX1.1.
  C stroke remains3.5px desktop/3px phone. Actual desktop rendering reviewed.
- At320,390,1280px, no horizontal overflow; phone home-link target remains
  44px high. No text, C or menu collision observed. Reset temporary viewport
  and left existing user tab at#top to view the update.
- Saved normal desktop capture solid-wider-m-desktop.jpg under0273's artifact
  directory. No additional behavior tests or production build for this visual
  refinement. No commit, push, deployment or live-domain verification.

## Recommendation when asked to compare all directions

Recommend the current refined option4 for Michelle's personal style: prominent
M signature with the rounded C providing a curiosity connection. Option2 remains
stronger for immediate literal MC recognition, while current version expresses
her stated M association more personally. This is aesthetic advice, not a claim
from recognition testing. No further design change made in response to the
comparison question.
