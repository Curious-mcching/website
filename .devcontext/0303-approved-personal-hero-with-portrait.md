# Work record 0303: Approved personal hero with portrait

- Date: 2026-12-11
- Status at creation: Implemented and verified locally; not published

## Request and decision

Michelle approved 0302's personal introduction, clearer brands/growth/team
headline, photo on the right and smaller curiosity signature, preserving the
existing design style. Read AGENTS.md, 0302, 0299 and installed Next image and
Server Components guides before editing. This supersedes 0299's full-width
personality headline and separate availability column, preserving its
content-led section height and 32px lower spacing.

## Changes

In page.tsx, introduce I'm Michelle Ching and the senior marketing leadership
role. Promote the existing brands/growth/team statement to the single h1, with
the last phrase in the existing green serif italic. Shorten supporting copy to
the approved growth-challenge statement and a compact 20+ years/RBC/HSBC proof
line. Keep full-time preference strong beneath actions and advisory secondary.
Add the existing ContactEntryLink with executive intent alongside the retained
evidence action; no new form behavior or service.

Use the existing michelle-ching-2025.jpg path with Next Image, intrinsic
dimensions, responsive sizes and preload. Crop through object-fit/position;
no asset editing, conversion or new dependency. Display the portrait on the
right with the existing asymmetric corner language. Smaller Curious by nature /
A challenger at heart signature sits beneath it. On phones, order is identity,
headline, wide portrait/signature, supporting copy and actions. Existing About
portrait and all other sections remain unchanged.

Keep background art/palette/fonts, deprioritize its eager image fetch behind
the portrait, and use empty alt because it is decorative. Core copy remains
server-rendered. Update two existing SEO assertions to ignore inline heading
markup and exempt the above-the-fold hero portrait from below-fold lazy rules.
Remove obsolete hero heading/availability CSS. No added movement.

## Actual verification

- Focused page/script lint and typecheck exit 0. Final production build exits 0
  on Next16.4.6: compile4.2s, TypeScript10.2s, all8 static tasks6.4s.
- Local test:seo:live exits 0, including crawler responses, SSR, heading
  hierarchy, metadata, image attributes and discovery files. Initial assertion
  failure was a raw-HTML exact match split by new inline heading tags; corrected
  the existing assertion without weakening its required readable text.
- Reviewed desktop1440px, phone390/320px and tablet768px screenshots. At
  320/375/390/430/768/1280/1440, no page horizontal overflow, image loaded,
  contained actions and legible text. Phone body17px; desktop/tablet18px.
  Desktop image is on the right; phone image appears before supporting copy.
- Keyboard Enter on hero contact CTA opens #connect, focuses connect, selects
  executive (visible label Leadership opportunities). Enter on evidence CTA
  navigates to #experience and focuses experience. No message submitted.
- git diff --check passes. No unrelated source changes or dependency changes.

## Environment and limitations

Sandboxed local fetch timed out; approved elevated local test succeeded. First
build hit filesystem EPERM removing Next output; elevated build succeeded.
Attempting npm run dev detected the existing server PID38216 on3000 and exited
without stopping it. Browser used that server; viewport reset and own test tab
closed, preserving user tabs. Existing module-type warning remains nonblocking.

No physical-device, screen-reader, new reduced-motion emulation, measured
twenty-second user test or public-domain check. Existing reduced-motion CSS
is unchanged. No commit, push or deployment in this task.
