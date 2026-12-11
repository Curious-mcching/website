# Work record 0282: Subtly brighter hero artwork

- Date: 2026-12-11
- Status at creation: Local styling refinement visually checked; not published

## Request and change

Michelle found hero artwork dull and requested a small brightness lift without
overpowering the page. Read0269's text-legibility rationale and current overlays.
Apply brightness1.1/saturation1.04 to existing image through CSS. Slightly reduce
horizontal overlay opacity at middle/right (.55/.1 to.5/.06). Keep strong left
and lower shading and phone-specific overlays intact. No original image/file
format/path, typography, copy, layout, motion or dependency change.

## Actual verification

Browser computed filter matches intended values. Reviewed desktop1280px and
phone390px screenshots; artwork is slightly brighter with body-copy shading
retained. No horizontal overflow at1280,390,320px. Phone overlay remains .9/.76
plus original vertical fade. Reset viewport; user's tab at#top remains open.
Saved brighter-hero-desktop.jpg in0273's artifact directory. git diff --check
passes. No repeated build/tests for this CSS-only visual adjustment. No claim
of measured pixel contrast certification. No commit, push or deployment.
