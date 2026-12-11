# Work record 0226: Fractional CMO intro and visual treatment

- Date: 2026-12-10
- Status at creation: Implemented locally and responsive layout checked; further positioning suggestions remain recommendations

## Request and context

Michelle approved a new organization-focused hero introduction and the descriptor
Executive marketing leadership · Fractional CMO · Advisory. After the first plain
line above the headline, she requested a stronger visual treatment. Read
[0224](0224-navigation-and-accessible-logo-controls.md),
[0225](0225-local-preview-restarted-december-10.md), current source and installed
Next CSS guidance. Preserve existing headline, artwork, palette, navigation,
contact behavior and prior pending UX changes.

## Changes

- Replace the two hero paragraphs with the approved growth-prioritization and
  challenger leadership copy. Do not limit the audience to founder-led firms.
- Place the descriptor immediately below the headline. Give Executive marketing
  leadership a larger, medium-weight lead line and Fractional CMO · Advisory an
  eucalyptus second line. A slim eucalyptus left rule and inset group the roles.
  These are descriptive text, not additional buttons.
- Keep the existing one leadership CTA. Retain its mobile position above the
  longer introduction. Adjust only local descriptor and paragraph spacing.
- Remove hero-phrase nowrap styling made unused by replacing the former intro;
  keep the existing experience-phrase wrapping treatment.
- No new component, dependency, animation, architectural change or service.

## Verification

- npm run lint and npm run typecheck passed after the final source changes.
  Earlier checks of the initial treatment also passed. git diff --check passed
  with existing Windows line-ending notices.
- Host HTTP GET / returned 200 and contains both the new strong role element and
  the approved intro. Initial HTTP probe had a PowerShell smart-quote parsing
  error; corrected the probe without changing application source.
- Initial stale browser tab was a generated error page blocked by browser URL
  policy. A fresh tab navigation timed out initially but subsequently loaded the
  actual site. Inspected its DOM and desktop/mobile screenshots successfully.
- Responsive viewport checks at 320, 375, 390, 430, 768 and 1440px found no
  horizontal overflow (document widths equal the available viewport after the
  scrollbar). Descriptor begins below the header at every size. Visually reviewed
  default desktop and 390px phone layouts. Reset viewport and marked the final
  #top preview tab as the deliverable. Longer approved copy extends the desktop
  hero beyond the initial 720px screen; do not reuse 0224's old CTA-fold metric.
- No new behavior tests needed for text/CSS-only work. No production build
  repeated: the previously documented Turbopack CSS worker failure remains
  unresolved. No new axe scan, screen-reader or physical-device test.

## Additional research requested during implementation

Michelle asked whether full-funnel/channel breadth matters for small and medium
business fractional CMO hiring. Reviewed current listings and provider criteria:

- https://www.gofractional.com/job/fractional-cmo-cmvk5umc
  Consumer financial services listing, posted November 5, 2026, closed November
  11. Useful recent hiring evidence, not an active opportunity: channel/funnel
  audit, budget and acquisition accountability, CRM measurement, sales alignment,
  team/agency leadership.
- https://authenticbrand.com/fractional-cmo-role/
  Direct hiring criteria for serving small and mid-sized businesses: modern
  omnichannel marketing, in-house leadership, high-performing teams and C-suite
  collaboration. Their service page emphasizes embedded execution and alignment.
- https://www.linkedin.com/jobs/view/fractional-cmo-at-symbiome-4470097881
  Search-indexed employer posting includes brand positioning, lifecycle, paid and
  organic integration, commercial trade-offs and retention. Direct open failed;
  do not imply independent verification beyond indexed posting content.

Recommendations frame breadth as connecting brand, acquisition and retention
with priorities and execution, with channel details as supporting evidence in the
existing marketing-depth area. Do not claim SMB, fractional, sales or commercial
results Michelle has not confirmed. No further site copy from this research was
implemented; user asked for advice, not those additional changes yet.

No commit, push, deployment, real message or earlier record modification.
