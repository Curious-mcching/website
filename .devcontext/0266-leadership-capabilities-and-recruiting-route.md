# Work record 0266: Leadership capabilities and recruiting contact route

- Date: 2026-12-11
- Status at creation: Implemented and verified locally; not committed/deployed

## Request and scope

Implement the first two positioning refinements from0265: reframe Expertise as
The leadership I bring and add a clear leadership-opportunity contact link.
Preserve the smaller advisory panel and current visual style. Read AGENTS,0265,
relevant existing components/tests and installed Next Server Components guide.

## Changes

- Retain #expertise and the existing two-line heading/illustration/card layout.
  Use The leadership / I bring, capability-led introductory copy and first-person
  I lead / I build descriptions. Replace Challenger conversations with Team &
  organizational leadership, grounded in existing design-thinking/agile/change
  experience. No new credentials, employment titles or results invented.
- Main Discuss a leadership opportunity CTA opens the existing contact form with
  stable intent executive. Rename that option's visible label to Leadership
  opportunities; retain existing value, prompt, validation, delivery and legacy
  URLs. The existing mocked-delivery test now verifies its email subject/text.
- Replace the four advisory/speaking card enquiries with native links to the
  existing #experience evidence section. Accessible names include visible link
  text and each capability. Capability lists no longer describe ways to engage.
- Keep the advisory panel's distinct advisory-prefilled route. Its presentation,
  footer date, hero, impact strip, best-fit cards and evidence stories remain.
- Only CSS change is max-width100% on the existing section-invitation control,
  allowing the longer recruiting CTA to wrap comfortably on narrow phones.
- Update in-place llms contact/anchor descriptions and regenerate discovery
  files. No AI-summary reordering or other unselected audit changes. Update
  README and mutable audit. No dependency, credential or asset changes.

## Actual verification

- All46 regression tests pass, including mocked delivery with the new label.
  npm run lint and npm run typecheck pass. npm run build exits0 on Next16.4.6:
  compile13.5s, TypeScript19.0s, all8 static generation tasks7.5s.
- Dev HTTP checks pass: server-rendered leadership framing; recruiting href;
  no advisory/speaking enquiries in the main capability block; four evidence
  links; retained advisory panel, schema, www URLs, footer freshness and crawlers.
- Browser checks at320,375,390,430,768,1280px show no page or card-link overflow.
  Four capability cards and supporting panel remain. Recruiting CTA is82px tall
  when it wraps on smaller phones and about55px on wider displays. Reviewed
  desktop and390px section screenshots; existing palette/type/layout retained.
- Keyboard Enter on primary CTA selects Leadership opportunities, leaves
  advisory unchecked, shows the role/organization prompt and opens the form.
  Advisory panel Enter switches selection to Advisory & collaboration and
  unchecks leadership. Closed both test forms without typing/sending.
- Keyboard Enter on a capability evidence link navigates to#experience and
  focuses the section's existing tabindex-1 target. Native links require no
  new client component or accordion behavior.
- Final navigation back to#expertise hit a CDP timeout; subsequent DOM read
  confirmed correct URL and content. An immediate post-navigation width sample
  was transient; settled inspection found root scrollWidth561 at innerWidth576,
  with decorative art intentionally clipped by the existing container. No CSS
  workaround was needed. Reset viewport and leave preview at/#expertise.
- git diff --check passes. globals.css and existing image/logo files have no diff.

## Limits and handoff

No real email, new production-runtime check, commit, push or public deployment.
Build/dev/browser checks establish local behavior. The public site still reflects
the last published version until deployment. No screen-reader/physical-device,
recruiter-conversion, indexing or AI-citation claim. Keep private records and
temporary files local per0246. Prior review/live records0264/0265 are also pending.
