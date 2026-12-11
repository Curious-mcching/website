# Work record 0241: Human Leadership training implemented

- Date: 2026-12-10
- Status at creation: Implemented and checked locally

## Request and changes

Michelle approved the copy, Building teams ready for what's next title and
credentials underneath proposed in
[0240](0240-human-leadership-credential-positioning.md). Read that record, current
story/styles and installed Next CSS guidance before editing.

- Change the Human Leadership story title to Building teams ready for what’s next.
  Preserve HUMAN LEADERSHIP, story number, grouping, controls and existing IDs.
- Keep the People do opening. Insert the exact approved broader introduction
  about participation in change, training-informed leadership, shared ownership
  and confidence immediately before the existing practical contribution summary.
- Preserve all agile example details, one-of-three-market qualifier, qualitative
  outcome, acquisition/change experience and concluding lesson/themes.
- Add The learning behind my leadership beneath the narrative, before the final
  lesson/theme paragraphs. This preserves the last-two-direct-paragraph selectors
  used by existing lesson styling instead of accidentally restyling another block.
- Separate Professional certifications (Prosci Certified Change Practitioner;
  Agile leadership & coaching) from Executive education & specialist training
  (MIT Executive Certificate in Strategy & Innovation; Stanford design thinking;
  IDEO AI x Design Thinking; Foresight Essentials with user-supplied description).
  Use supplied provider labels and general agile description; no guessed issuing
  organization, named Stanford program, IFTF attribution or degree/alumni claim.
  Change-management training is reflected in the intro and named Prosci credential,
  not double-counted as an unspecified additional credential.
- Reuse mist/ink/eucalyptus-dark for a compact panel, with grouped lists and16px
  credential text. Desktop education list has two columns, smaller widths stack.
  Balanced heading wraps and a nonbreaking Change Practitioner phrase avoid lonely
  final words observed during phone review. No logos, badges, new behavior or deps.

## Verification

- npm run lint, npm run typecheck and git diff --check passed (existing Windows
  line-ending notices only). Later changes only refine wrapping/whitespace; final
  diff check and browser typography checks completed. No implementation-mirroring
  tests or production build for static content/CSS. Prior build limitation remains.
- Live DOM confirms exact introduction, new title, six selected entries and open
  Human Leadership disclosure. Visually reviewed1280px credential panel and390px
  phone layout, including final balanced headings/Prosci wording.
- At320,375,390,430,768,1280px, document client/scroll widths matched, credential
  panel fit and no list item overflowed. Final320px recheck still passes after
  typography changes. Heading24–30px, credential text16px.
- Verified the penultimate direct paragraph is still What it taught me. No existing
  lesson selector regression. Existing native disclosure opens normally; no new
  interaction or change to video/contact functionality.
- Reset viewport and retained working preview with Human Leadership open. No fresh
  axe scan, actual screen-reader speech or physical-device test.
- No commit, push, deployment, private metrics or previous-record edits.
