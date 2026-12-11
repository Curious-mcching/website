# Advisory record 0223: Navigation and accessibility UX review

- Date: 2026-12-07
- Status at creation: Three recommendations; website unchanged

Michelle requested a UX review with three improvements focused on navigation and
accessibility. Reviewed current source and live localhost, 0119 accessibility,
0127 short thought-graphic motion, 0128 restored desktop logo animation, and 0222
preview recovery. No new source, content, dependency, service or configuration
change requested or made. Existing fixes should not be recommended as missing:
skip link, semantic headings, labelled forms, focus treatment, inert mobile menu,
Escape dismissal, disclosure focus restoration and reduced-motion handling exist.

Recommendations:
1. Keep compact navigation visibly available from the initial hero, with a clear
   mobile Menu control and contact action. It currently appears visually only
   after leaving the hero (or on keyboard focus). This is a discoverability
   improvement, not a claim that its existing keyboard reveal is inaccessible.
   Preserve anchor scroll margins and ensure focused content remains visible.
2. Make destinations predictable and shorten the route to substantive evidence.
   The hero's Explore my thinking reaches exploratory pillars; the subsequent
   writing-space destination is currently empty. Prefer the primary CTA pointing
   to existing leadership stories, with clearer thinking/writing labels and a
   condensed empty-writing treatment until real pieces exist. This reduces
   navigation and cognitive effort without inventing published content.
3. Provide a persistent accessible Pause/Play control for the desktop employer-logo
   animation, or use the existing static logo layout. Current CSS runs logo-scroll
   for 32 seconds infinitely above 760px under no-preference motion; component has
   no pause button. Reduced-motion static behavior already exists and should stay.
   This is distinct from the user-approved 4.8-second one-shot decorative animations.

Evidence: fresh browser root showed navigation opacity 0. Activating the hero CTA
reached #challenger and focused that section. The writing library settled to its
truthful Nothing published yet state. Source confirmed the desktop logo animation
and lack of a pause control. Closed dedicated review tab and preserved user tabs.
No full automated audit, manual keyboard suite, screen-reader speech, viewport or
contrast audit in this advice-only task; do not claim WCAG compliance or imply
other existing controls failed. No lint, tests, build, commit, push or deployment.

Primary references checked:
- https://www.w3.org/WAI/tutorials/page-structure/
- https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html

WCAG 2.2.2 addresses automatically scrolling information lasting over five seconds
alongside other content; a keyboard-operable pause mechanism should retain its
paused state while focus moves elsewhere. Do not rely only on hover/focus pausing.
Recommendations are proposed, not approval to implement them.
