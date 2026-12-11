# Work record 0268: Live leadership route and form availability

- Date: 2026-12-11
- Status at creation: Content and selection verified; production email unavailable

## Request and checks

Confirm that The leadership I bring is updated publicly and its recruiting
button opens the form with the correct option. Read0266/0267 and source. The web
reader could not reach the domain; direct HTTPS returned200 and a live browser
tab worked. No application changes or form submission.

- Deployed HTML contains the new heading, recruiting button, Team &
  organizational leadership and four evidence links. No advisory/speaking
  routing remains in the main capability block.
- In temporary public browser tab7, clicked Discuss a leadership opportunity.
  Form opened visibly at /?conversation=executive#connect. Selected value is
  executive, visible label Leadership opportunities; advisory is unchecked.
  Correct role/organization prompt appears.
- The same live form displays The form is temporarily unavailable. Screenshot
  and DOM confirm the warning. Its Send message control was not disabled, but
  no typing or submission was attempted.
- Read-only GET https://www.michelleching.ca/api/contact returns200 with
  {"available":false}. Source configuration() requires nonempty trimmed
  RESEND_API_KEY and CONTACT_FROM_EMAIL, with no CR/LF in sender. This indicates
  production configuration is missing/invalid; the public boolean cannot tell
  which setting is responsible. Do not claim an actual provider delivery error
  or a bad API key was tested. Local credentials were not read or printed.
- Closed the test form and temporary live tab7, preserving the user's local
  preview. No viewport changes, message sent, deployment or configuration edit.

## Handoff

Report the content/button success and the separate production email blocker
together. The correct next fix is the production hosting environment's sending
configuration, followed by availability verification; never put keys in Git or
frontend code. Do not assume the hosting provider or copy/read secrets merely
because this was a read-only verification request. Earlier live checks verified
selection/content, not actual email delivery. No full delivery test, index/AI
test, commit or push performed here. Private records stay local per0246.
