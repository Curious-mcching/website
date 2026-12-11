# ADR and work record 0224: Navigation and accessible logo controls

- Date: 2026-12-07
- Status at creation: Implemented and checked locally; production build remains blocked by the existing CSS worker failure

## Request and context

Michelle approved all three recommendations in
[0223](0223-navigation-accessibility-ux-review.md): immediately visible navigation,
a primary path to leadership evidence plus a shorter empty writing area, and
user control over the automatically moving employer logos. Read that record,
0119, 0127, 0128, 0222, current components/styles and installed Next client/server
component guidance. This does not authorize the separate five-part executive
positioning review or a dependency/security upgrade. Preserve branding, content,
existing accessibility/contact behavior and unrelated untracked resume records.

## Decisions and implementation

- HomeHeader is now a simple Server Component. Remove its scroll listener/state
  and the desktop hidden/reveal styling. Keep the existing fixed mist header,
  navigation/menu, active-section indicator, contact action and measured anchor
  offsets. Add 28px desktop hero top padding for breathing room below the header.
  Phones retain their existing 68px rendered header and 104px hero top padding.
- Change the one hero CTA to See leadership in action, linking to #experience.
  Keep thought leadership in the navigation and its existing secondary route from
  the leadership introduction. Do not introduce competing primary hero buttons.
- At desktop widths >=1051px and heights <=780px, slightly scale the hero headline
  so the fixed header does not push the primary CTA below the initial view.
  At 1280x720, heading is 79.36px and button bottom 705.39px. Full-height desktop
  and phone heading rules remain unchanged; all approved hero copy/artwork stays.
- Return a compact truthful empty-writing card before rendering filters when
  there are no records. Keep the abstract artwork on desktop, existing contact
  invitation, three-pillar content, actual published-item rendering and filter
  announcements. Shorten introductory/empty copy; do not fabricate publications.
  Use a 160px desktop art column, smaller padding/headline and 48px section padding
  for this state. Hide only the decorative card image on phones and keep 17px copy.
  text-wrap:pretty avoids a dangling last word where supported. Drop the now-unused
  CSS selector that formerly hid rendered empty filters.
- Add a small client boundary only to LogoCarousel for useState/useId. A native
  Pause logos / Play logos button controls the existing CSS animation through a
  data-paused attribute and aria-controls. The visible action supplies its accessible
  name; the icon is decorative. Minimum button height 44px, visible keyboard focus,
  understated hover/focus color. Pausing remains effective after focus moves away.
  Existing duplicate-logo aria-hidden/empty-alt semantics remain intact.
- Show the control only when the desktop animation is enabled (>760px and
  no-preference motion). Keep the existing static phone/reduced-motion grid and
  global motion suppression; preserve a visitor's paused choice across resizing.

Alternatives: static logos would also satisfy the motion recommendation, but the
user previously requested the carousel. A small native control preserves it.
Keeping an unnecessary client header/listener or adding an animation dependency
adds complexity without benefit. Pausing only on hover/focus would not provide a
persistent choice. Consequences: slightly more interactivity in the logo component,
less JavaScript in the header, no new package, API, public credential or data store.
This supersedes only 0128's lack of a logo pause control, not its approved layout.

## Verification and evidence

- npm run lint and npm run typecheck passed. Existing contact, navigation, section
  motion, film cleanup and publishing-validation suites: 36/36 tests passed.
  No implementation-mirroring unit tests or new test dependency. The new control
  was checked through real browser interaction. Final CSS-only laptop/pretty-wrap
  refinements were visually measured; type/logic source did not change afterward.
- Live initial screen: header opacity 1, top 0, bottom 86px. Heading top 118px.
  Hero action text/href correct. Native Enter moved focus to #experience. A settled
  desktop observation placed it below the header (section top ~130px vs 86px).
- Logo Enter paused and changed the button to Play logos; Space resumed. Tab moved
  to the following link while CSS animation-play-state remained paused. Early
  measurements included one pending animation frame; two settled later transforms
  both equaled matrix(1,0,0,1,-373.272,0), verifying the position stopped. Paused state
  also survived switching to the static mobile view and back to desktop.
- At 320,375,390,430,768,1024,1440px widths, document scroll/client widths matched.
  Header heights 68px on phones and 86px on tablet/desktop; all measured hero title
  starts clear the header. Mobile logos have animation none and no pause control.
  Existing Menu/Close controls are immediately visible and usable. Hidden panel
  links are skipped by Tab; Enter navigation closes the panel and moves focus to
  #experience; Escape closes it and focuses Open menu. Some scroll measurements
  were taken mid-smooth-scroll and are not used as settled anchor assertions.
- Empty library renders no filter controls. Desktop card height measured 259.2px,
  with responsive phone text-only versions fitting each width. The existing writing
  invitation opened the real contact form with Something else selected; Escape
  returned to the circle. No real message or publication was submitted.
- Visually reviewed default 1280x720 hero, desktop writing card, pause control and
  390px menu. Reset the viewport. Kept final working browser tab at #top as a
  deliverable. The first QA tab became an error page during the server restart;
  its explicit close was blocked by the browser's data-URL policy, so it remains
  unmarked for automatic cleanup. User tabs were not explicitly closed.
- No fresh automated axe scan, actual screen-reader speech, physical-device test
  or OS reduced-motion emulation. Existing reduced-motion CSS and motion tests
  were inspected/passed; do not claim full accessibility compliance.
- git diff --check passed with existing Windows line-ending notices.

Evidence directory remains this chat's visualization folder:
navigation-first-screen.jpg, navigation-mobile-menu.jpg,
navigation-compact-writing.jpg, navigation-paused-logos.jpg and
navigation-accessibility-responsive.json. The first-screen image shows the complete
primary CTA with the development issue badge collapsed through its normal UI.

## Build and preview recovery

The first build found an EBUSY lock on the preview error log created inside .next
by 0222. Verified our preview launcher PID 28112 and its exact Next dev command,
then stopped only that process tree. Moved its two runtime logs to
%TEMP%/michelle-website-preview instead of build output. Verified generated .next
paths and lack of symlink targets, and cleared only ReadOnly attributes on generated
entries. No source/content/environment deletion or ACL change.

With that log conflict resolved, npm run build reached compilation but failed
in Turbopack's CSS worker: Node exited before connection (exit code 0). Same
pre-existing worker failure as 0099/0103 occurred both restricted and host-side;
a retry after the one-time security reminder failed identically. Latest host panic
log: C:/Users/mcchi/AppData/Local/Temp/next-panic-bf1bdd2886d649e2b732c7761369eebd.log.
Do not report a successful production build. No build-system/dependency workaround.

Restarted the local-only dev preview hidden, using the installed Node executable,
workspace cwd, 127.0.0.1:3000 and temporary runtime logs. One-time Next security
notice stopped its initial launch; the same-command retry continued successfully.
Final launcher PID 31832. Host GET / returned HTTP 200 and contains both the new
hero CTA and Pause logos. Fresh browser tab loaded the full updated site. These
temporary logs must remain outside .next so future builds can clean output.

Next still warns of a known security vulnerability; a separate dependency upgrade
is recommended but was not performed. Keep credentials private and uncommitted.
No commit, push, deployment, new service or modification of earlier context records.
