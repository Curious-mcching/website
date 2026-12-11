# Work record 0271: Live header, MC identity and hero confirmed

- Date: 2026-12-11
- Status at creation: Public desktop/mobile checks passed; no application edits

## Request and evidence

Confirm the approved header, MC/name treatment and balanced hero are live on
desktop and mobile after cbc9682. Read0269/0270 and checked current Git state.
The web reader could not access the domain; direct HTTPS and a live browser
worked. Homepage returned200 at https://www.michelleching.ca/ with new wordmark,
MC letters, hero-inner/body grid, at heart phrase and full-time copy in HTML.

## Actual browser results

- Temporary public tab8 showed the approved design. Desktop1440px screenshot:
  two-tone MC, name/Always curious lockup, Leadership/Impact/Perspectives links,
  contact pill, wide headline, left introduction and right availability.
- Computed monogram colors match ink rgb34/27/56 and green rgb36/107/101.
- Checked320,375,390,430,768,1024,1440px. No horizontal page overflow; at heart
  stays intact. Hero context is one column on phones, two at768px and wider.
  Body copy17px on phones and18px elsewhere. Wordmark-to-name gap remains
  positive: about9.45px on phones and12.14px on larger displays.
- Hero footer clears the content:40px on phones and about98–124px in the tested
  larger layouts. No text/footer overlap observed. Reviewed390px hero screenshot.
- Mobile Enter opens the labelled menu; all three links and contact action are
  visible with48px targets and correct unchanged anchor destinations.
- Escape closes the menu, restores focus to Open menu and adds inert. Tab then
  skips hidden navigation and reaches See leadership in action.
- Reset temporary viewport and closed test tab8, preserving user's local tab.

## Limits

No code/style/configuration edit, form opening/submission, commit, push or
deployment during verification. This confirms the public presentation and menu
behavior, not full accessibility compliance or physical-device/screen-reader
testing. Production email issue0268 was not changed or retested here. No SEO
ranking or AI-ingestion claim. Private records and temporary artifacts remain
local per0246.
