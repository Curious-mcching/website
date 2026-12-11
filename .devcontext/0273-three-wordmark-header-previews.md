# Work record 0273: Options 2, 7 and 4 in the homepage header

- Date: 2026-12-11
- Status at creation: Visual comparison completed; application unchanged

## Request and approach

Michelle requested the overall page with identity options 2, 7 and 4 from
0272. Read the current header, hero and identity styles plus 0269/0271/0272.
Generated static visual proofs from the actual localhost homepage SSR output,
retaining its styles, assets, navigation labels, hero and copy. Replace only
the header identity, with scoped preview styles for header-size proportions.
Remove hydration scripts from these standalone proof documents so client code
does not restore the production identity. These are visual proofs, not
functional replacements for the application. No application route was added.

## Deliverables

Files live under the durable local artifact directory from 0272:
`wordmark-directions/header-previews/`. Each option has an HTML proof,
`option-N-desktop.jpg` and `option-N-mobile.jpg`. The repeatable generator is
`wordmark-directions/build-header-previews.py`. Assets remain referenced from
the existing localhost preview; JPEG captures are self-contained.

- Option 2: Precision, geometric two-tone MC and single-line name.
- Option 7: Compact emblem, purple/lime rounded badge and single-line name.
- Option 4: Open frame, open C surrounding M and stacked uppercase name.

## Actual verification

Reviewed all three desktop captures of the header and full hero at the same
1265 x 788 document crop, using the ordinary 1280 x 720 browser viewport.
The header remained 86px high. Checked each proof at 390px width: no horizontal
overflow; identity widths approximately 165.5, 162.5 and 125.5px respectively.
Saved all six JPEGs and verified they exist. Reviewed the option 4 phone image
and all three desktop images; verified final option 2 JPEG using view_image.
Corrected a preview-only issue where the site's generic SVG stroke style
overrode the monogram line weight; scoped CSS now preserves intended strokes.
Reset the viewport and closed the temporary preview tab, preserving user tabs.
Tracked application diff remained empty; no application tests needed for these
standalone visual artifacts. No commit, push or deployment performed.

## Cleanup correction and limits

0272 reported the temporary server stopped after a command session ended.
Process inspection during this task showed its Python process still running;
session termination alone was insufficient evidence. Identified both exact
logo-preview Python command lines and stopped their processes explicitly.
The website's port 3000 process was not stopped. An initial preview URL gave
404 because the existing server served the parent directory; using the actual
header-previews subdirectory resolved it.

Mobile screenshots assess visual fit only. Standalone proofs omit client
hydration, so menu interactions and contact submission were not retested here.
No final identity selected or installed; preserve existing site until Michelle
chooses the preferred direction.
