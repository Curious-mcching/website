# Work record 0284: Approved growth and leadership intro

- Date: 2026-12-11
- Status at creation: Local copy updated and checked; not published

## Request and changes

Michelle approved0283's two-paragraph intro and requested implementation with
full-time positioning and design preserved. Read0283 and installed Next Server
Components guide. Replace only the two hero-description paragraphs with the
approved stronger-brands/growth/change opening and20+years/RBC/HSBC/challenger
thinking paragraph. Preserve headline, availability copy, CTA, styles and layout.
Update existing SSR/crawler intro assertions for the newly approved text.

## Actual verification

Focused lint for page.tsx/test-seo-live.mjs exits0. Local test:seo:live exits0,
verifying intro in initial HTML for standard and crawler requests, full-time
priority, subordinate advisory offering, metadata/schema and discovery files.
Browser DOM confirms exact paragraphs and unchanged availability. Reviewed
desktop1280px and phone390px screenshots; no horizontal overflow at1280/390/320,
17px phone body copy and no hero footer overlap at320. Reset viewport, kept user
tab at#top. git diff --check passes. Saved updated-leadership-intro-desktop.jpg
in0273's artifact directory. No repeated build/typecheck for copy-only update.
No commit, push or deployment.

Execution note: default shell and some compound PowerShell invocations returned
exit1 with no output. Explicit Windows PowerShell executable, login:false, and
single-command invocations worked. No terminal/profile configuration changed.
