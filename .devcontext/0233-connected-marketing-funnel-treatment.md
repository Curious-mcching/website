# Work record 0233: Connected marketing funnel treatment

- Date: 2026-12-10
- Status at creation: Revised option implemented locally

## Request and changes

Michelle said the editorial treatment in
[0232](0232-editorial-marketing-capabilities.md) was clearer but still boring.
Explained a more visual direction before implementing it, preserving approved
wording, surrounding layout and brand palette. Read 0232, relevant current code
and installed Next CSS guide.

- Replace the wrapping arrow paragraph with a named native ordered list of
  Brand, Acquisition and Retention & Lifecycle. Decorative 01–03 circles are
  connected by a subtle eucalyptus/iris line on an aubergine panel, with mist
  22px stage labels and an asymmetric top corner echoing existing imagery.
- Arrange the four existing capabilities in a two-column grid on quiet surface
  tiles, with small alternating eucalyptus-dark/iris accents and regular16px type.
  These are noninteractive, with no hover treatment or new focus stops.
- Use one capability column at<=380px so long words remain readable. Keep the
  left-aligned paragraph,22px spacing, body subgrid span and quieter channels.
- No content claims, additional animations, dependencies or behavior changes.
  This deliberately supersedes 0232's text-only presentation in response to the
  user's feedback, while preserving its copy/layout readability fixes.

## Verification

- npm run lint, npm run typecheck and git diff --check passed; existing Windows
  line-ending notices only. No new behavior tests for this static visual change.
- Live DOM confirms all original words, three ordered stages and four capabilities.
  Full390px screenshot visually reviewed: panel, capability grid and channel line
  fit cleanly. Measured320,375,390,430,768,1280,1440px: document scroll/client widths
  matched; wrapper overflow was zero and no capability item overflowed. Smallest
  two widths use one capability column; remaining sizes use two.
- Desktop screenshot capture had intermittent CDP timeouts and one cropped image;
  full desktop visual capture is not established. Desktop geometry checks passed.
  Reset viewport and retained the working section preview. Avoid repeated attempts
  to recover screenshots once geometry and phone visual checks are established.
- No physical-device, screen-reader, new axe scan or production build. The existing
  production CSS-worker build limitation remains separate from this design task.
- No commit, push, deployment, private metrics or earlier-record changes.
