# Work record 0276: Larger C frames the full identity

- Date: 2026-12-11
- Status at creation: Local refinement visually verified; not published

## Request and decision

Michelle requested a further increase to option4's C so the name and Always
curious feel tucked into it. Read0275 and current styles/markup. Retain the
open-frame design, M and stacked text; scale only C130% around its center.
Allow the decorative SVG to overflow visibly so enlarged ends are not clipped.
Increase phone SVG container from36x40 to40x44 to retain the framing proportion.
No other layout, content, font, navigation or asset change.

When asked to compare this version with0275, recommended the larger version:
the C aligns more closely with the full text block and the identity feels more
cohesive. This is a design judgment, not a user-research result. Avoid further
enlargement without checking that the C does not overpower the name.

## Actual checks

- Actual local development page reflects C transform and accessible home name.
- Checked1280,320,390px: no horizontal overflow; phone header remains64px high.
- Desktop C geometry spans y21.2–64.8; text spans20.35–65.65, with stroke adding
  a little visual extent. Phone C spans12.2–51.8 and text10.4–53.6; no overlap
  with text/menu. Enlarged C retains a positive gap to text.
- Reviewed browser header image. Saved normal desktop viewport screenshot as
  option-4-tucked-c-desktop.jpg in0273's artifact directory. Restored viewport;
  the existing user tab stays open at its existing section/hash.
- git diff --check passes. No repeated compilation/tests for this transform
  and CSS sizing-only refinement; focused lint/typecheck passed for0275.

Screenshot lesson: a header-only screenshot clip can reflow the page and pull
the development indicator into the crop. Use a normal viewport screenshot for
faithful context. No app behavior change, commit, push or deployment performed.
