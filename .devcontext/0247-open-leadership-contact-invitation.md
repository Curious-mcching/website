# Work record 0247: Open leadership contact invitation

- Date: 2026-12-10
- Status at creation: Implemented; lint and type checking passed

## Request and changes

Michelle approved replacing Discuss an executive opportunity with Let’s explore
how we could work together to welcome fractional and advisory clients. Read
0244 and the existing contact-link/form implementation, plus installed Next Link
guidance. This implements the previously advisory-only recommendation.

Change the Leadership in Action link text in src/app/page.tsx and remove its
conversation="executive" prop. Keep the shared contact destination, arrow and
existing visual styling. The generic invitation does not force an executive
intent; existing form selection and draft-preservation behavior stays intact.
No contact categories, form logic, credentials or other copy changes.

## Verification and limits

- npm run lint -- src/app/page.tsx passed.
- npm run typecheck passed, including generated route types.
- Executed the actual contactHref function and confirmed the generic destination
  is /#connect, without an executive query parameter.
- git diff --check passed with the existing Windows line-ending notice.
- No new tests for this small copy/prop change. No browser, real submission,
  screen-reader or production-build check for this task. Existing build limitation
  remains documented in 0224. No commit or push requested for this edit.

Unrelated private records and temporary previews remain local per 0246.
