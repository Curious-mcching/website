# Work record 0236: Loop label cleanup and human/AI positioning

- Date: 2026-12-10
- Status at creation: Requested cleanup implemented; language recommendations advisory

## Requests and changes

Michelle reported white boxes around loop labels, requested removal of the
channel-experience line, and then requested removing Postal from the industry
label. Also asked whether Brand/Discoverability resonate with smaller companies,
and proposed combining winning the machine (AI discovery) and winning the human
(insight, creative, innovation), grounded in commercial results.

Read0235, current markup/CSS and installed Next CSS guidance.

- Remove the mist background on all six HTML loop labels; retain dark text and
  add a soft text shadow for legibility where labels cross the thread. Keep the
  actual illustration, label copy, centre caption and responsive layout intact.
- Remove Experience spanning digital, social, TV, influencer marketing, events
  and sponsorships and both now-unused marketing-channels CSS rules.
- Change Postal & Logistics to Logistics in the industry list. Do not remove
  Canada Post/Purolator brand names or change other industry names.

## Verification

- npm run lint and npm run typecheck passed for background/channel-line changes.
  The subsequent one-word Logistics replacement was verified in the live list;
  no unnecessary full test rerun. git diff --check passed with existing Windows
  line-ending notices.
- Desktop1280px screenshot shows the removed rectangular label masks. Computed
  backgrounds are transparent for all six labels. Live DOM confirms removed
  channel line and Logistics rather than Postal & Logistics.390px document scroll
  and client widths both375px (viewport minus scrollbar); backgrounds remain clear.
- Reset viewport and retained the working preview. No production build, behavior
  tests, new accessibility scan, screen-reader or physical-device verification.
- No commit, push, publication of metrics or previous-record edits.

## Positioning advice and research

No further public copy changed: user asked for advice on the human/AI framing.
Recommend a plain-language public expression such as Be found by AI. Be chosen
by people. Explain the commercial contribution through customer insight,
breakthrough creative, innovation, discoverability and measurement. Keep specific
proven commercial results distinct from an unverified claim that AI activity
caused all of them. Do not imply autonomous technical AI/model engineering.

For smaller-company readers, recommend action labels: Build preference, Get found,
Win customers, Keep customers, Earn loyalty, Win customers back. Retain technical
capability detail in supporting prose. These are recommendations, not validated
customer-test results or implemented replacements.

Re-read current first-party fractional-services examples from Authentic and Joel
Arbuckle; both connect leadership to business priorities/outcomes. Re-read McKinsey
AI-discovery analysis to ground the relevance of AI-assisted discovery/evaluation:

- https://authenticbrand.com/services/fractional-leadership/
- https://joelarbuckle.com/
- https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/new-front-door-to-the-internet-winning-in-the-age-of-ai-search

No numerical claims, universal buyer-response claim, invented credentials or new
causal attribution. Further wording implementation awaits a user request.
