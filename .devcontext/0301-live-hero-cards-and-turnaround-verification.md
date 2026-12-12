# Work record 0301: Live hero, cards and turnaround verification

- Date: 2026-12-11
- Status at creation: Live browser verification completed; no source changes

## Request

After checkpoint 0300 and successful push of 0bbfe7e, Michelle requested live
desktop/mobile confirmation of the tighter hero, four leadership cards and
acquisition turnaround visual. Read 0300 before checking the published site.

## Actual findings

Opened https://www.michelleching.ca/ in a fresh browser tab. The web lookup tool
could not access it, but direct browser navigation loaded the live site.

- At 1440x1200, hero height is 851.75px and hero-body to hero-bottom gap is 32px,
  matching 0299's approved local result. Reviewed the desktop hero screenshot.
- Reviewed desktop results panel and all four cards. Correct headlines are
  present: whole customer journey; insight into breakthrough work; AI to work
  with purpose; best in people. Curiosity, kindness and joy remain in People.
- Turnaround shows minus 11 pts / Below plan, dashed Plan reference, prominent
  rising green arrow, Above plan, and 6.5 months below. Shared context says
  helped close the gap and finish above plan. ROMI/supporting metrics retained.
- At 390x844, reviewed screenshots of the mobile hero, results and stacked
  leadership cards. Body text remains 17px. No horizontal page/card overflow;
  all descriptions remain above capability tags with clear separation.
- Additional live checks at 320, 375 and 430px show no page/card/turnaround
  horizontal overflow, no description/tag overlap, and the same 32px lower gap.
- At 430px, mobile menu opens, Escape closes it, and Leadership navigates to
  #expertise, focuses that section and closes the menu.

Viewport overrides can take until the following tool call to apply: checked
actual innerWidth before recording each result. Reset viewport and closed only
the temporary live verification tab; existing user tabs were preserved.

## Limitations

Browser viewport emulation, not physical-device or screen-reader testing.
No source edits, build rerun or deployment action was needed. This new work
record remains local unless included in a later requested Git checkpoint.
