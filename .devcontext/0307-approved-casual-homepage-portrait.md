# Work record 0307: Approved casual homepage portrait

- Date: 2026-12-11
- Status at creation: Selected portrait applied; server checks passed locally

## Request and changes

Michelle selected Option2 (casual portrait) as her homepage hero, keeping current
copy/design. Read0306/current shared hero and installed Next Image guide. Set
the homepage HomeHero portrait prop to casual. This uses the exact existing
Option2 asset, dimensions, preload, alpha, CSS crop and masks. No CSS, copy,
spacing, image generation, image files, About portrait, header, schema or
metadata changes. Keep the development-only comparisons available.

Supersedes0305/0306's temporary homepage portrait selection. Update the existing
SEO test to assert casual plus its asset in homepage SSR, for both development
and production modes, removing the old current-baseline expectation. No new
test suite/dependency or architecture decision.

## Actual verification and limitations

- Local test:seo:live exits0, confirming the selected casual portrait in server
  HTML and existing content, full-time-first positioning, crawler access,
  metadata, discovery files and comparison-route assertions.
- git diff --check exits0.
- Browser attempts to open/check the updated homepage repeatedly timed out and
  reset the browser runtime. No fresh desktop/mobile visual or keyboard check
  is claimed. Option2's existing1440px desktop review and390px phone DOM evidence
  remain in0306. No viewport override was applied in this task, and no existing
  user tab was closed. A timed-out new homepage tab may have been created;
  its final state could not be inspected/marked reliably.
- Focused npm lint on page.tsx/test script did not finish in the stalled local
  environment. Interrupted only its own command session, retried outside the
  restricted process environment, then interrupted that stalled retry too.
  No lint pass or lint error is claimed for this task. Prior combined source
  lint/typecheck/build passes are recorded in0306; no repeat production build
  for this existing typed portrait-prop selection and assertion-only change.
- No physical-device, screen-reader, public-domain verification, commit, push
  or deployment. Existing preview component/default and archived portrait
  assets remain, preserving earlier work and comparisons.
