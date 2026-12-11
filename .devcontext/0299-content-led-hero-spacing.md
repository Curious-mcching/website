# Work record 0299: Content-led hero spacing

- Date: 2026-12-11
- Status at creation: Local layout refinement verified; not published

## Request and cause

Michelle flagged excessive empty space below the hero CTA and asked to tighten
the section/move the page up. Read0269 and current hero CSS. The viewport-filling
minimums on hero/hero-inner plus auto top margin on hero-bottom stretched the
gap on tall screens. Before changes at1440x1200, hero height1200px and gap from
hero-body bottom to hero-bottom top356.25px. User screenshot matches this cause.

## Changes

Supersede0269's viewport-filling height choice while preserving its visual
identity. Set hero/hero-inner min-height0 and remove hero-bottom auto spacing.
Reduce heading/body gap to clamp32–48px and body bottom margin to32px. Content
sets section height; narrow-screen copy may naturally exceed one viewport.
Keep header offsets, text, artwork/path/focal-position/overlays, typography,
buttons, desktop columns and phone stacking unchanged. No new animation or asset.

## Actual verification

- After at1440x1200, hero851.75px (348.25px shorter) and lower gap32px. Reviewed
  desktop screenshot showing results section sooner with retained breathing room.
- At320/375/390/430/768/1280, page overflow false and lower gap32px. Hero height
  follows actual content; no footer/body collision. All four revised cards also
  fit without horizontal overflow or body/tag overlap in these checks.
- Reviewed phone390px screenshot. Keyboard Enter on hero CTA navigates to
  #experience and focuses experience. Home link returns to#top.
- Local test:seo:live exits0. Combined final build exits0 onNext16.4.6:
  compile6.6s, TypeScript11.5s, all8static tasks2.7s. Focused card lint already
  passed in0298. git diff --check passes. No new test for reversible spacing.
- Saved/read compact-hero-desktop.jpg in0273's artifact directory. File inspected
  with view_image. Reset viewport and closed own test tabs18/19; user tabs remain.
- Browser runtime reset changed inventory IDs: old2 became MCP Apps, current1
  is IAB. Inventory/documentation identified the right browser before further
  work; do not assume numeric IDs stay stable across a runtime reset.

No commit, push, public-domain, physical-device or screen-reader verification.
