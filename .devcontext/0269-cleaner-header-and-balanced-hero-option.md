# Work record 0269: Cleaner header and balanced hero design option

- Date: 2026-12-11
- Status at creation: Local design option implemented and verified; not published

## Request and evidence

Michelle found the hero too left-heavy and the navigation busy, and requested a
more modern, sophisticated, simple option, including a better name/MC treatment.
Read AGENTS,0266/0268 and installed Next Server Components guide. Reviewed NN/g
visual hierarchy/menu guidance and W3C target-size guidance. Left alignment and
three visible desktop links are sound; hierarchy, distribution and styling are
the design opportunities. No universal best-look or user-study claim.

## Local option

- Treat the existing homepage changes as a reversible review option. Preserve
  approved hero copy, exact full-time/secondary availability, artwork and palette.
  Use a wider headline above a desktop grid: introduction/action left, full-time
  availability right. Stack naturally on phones in DOM reading order.
- Keep at heart together to avoid a one-word heading orphan. Maintain the native
  H1, semantic header/body text and server rendering. Use dark artwork gradients
  behind reading areas and natural footer flow; no new images, fonts or motion.
- Replace the small mc. wordmark with a two-tone serif MC and a clear name /
  Always curious lockup using HTML text. Keep the monogram decorative and the
  home link named Michelle Ching home. Shared studio header gets the same identity.
- Simplify visible labels to Leadership, Impact, Perspectives; existing section
  IDs/order, active-state detection, scroll offsets and contact route remain.
  Contact becomes one restrained pill rather than another underlined text item.
  Keep navigation visible on desktop and the labelled mobile menu on phones.
- Keep all lower sections and original asset paths/formats unchanged. No new
  route, canvas/SVG body text, dependency, service or deployment. README describes
  the local option. Production email availability issue0268 remains separate.

## Actual verification

- All46 regression tests pass. Lint and typecheck pass. npm run build exits0 on
  Next16.4.6: compile3.9s, TypeScript6.9s, all8 static tasks1.863s.
- Existing raw-HTML SEO checks pass, preserving full-time copy, recruiting and
  advisory routes, semantics, metadata/schema, images, freshness and crawler files.
- Final browser checks at320,375,390,430,768,1024,1440px show no horizontal page
  overflow and an intact at heart phrase. Body copy17px on phones,18px elsewhere.
  Desktop context uses two columns; phones stack. All desktop nav targets are
  at least44px high and45.5px wide; mobile links are48px high.
- Keyboard Enter opens the mobile menu; Escape closes and returns focus to
  Open menu. Closed panel has inert; Tab advances from menu control to hero CTA,
  skipping hidden links. Settled Impact navigation goes to#experience, focuses
  the target and closes/inerts the menu. Home link returns to#top.
- An initial tightly batched open/activate test ran before menu state settled;
  observing expanded/inert state before activation confirmed correct behavior.
  No JavaScript workaround or focus-timing change was needed.
- Reviewed desktop and phone screenshots. Increased lower artwork darkening for
  text legibility and fixed footer placement: at1440x1000 its bottom is968px.
  No pixel-level contrast certification or full accessibility compliance claim.
- Saved actual1440px desktop JPEG at tmp/hero-header-option.jpg (86480 bytes),
  inspected its image and verified it exists. This temporary proof stays local.
- Reset viewport, made preview visible, marked local tab2 as deliverable and
  left it at/#top. Existing user tabs remain. git diff --check passes; globals.css
  and original image/logo files have no changes.

## Handoff and limits

Show the JPEG and local preview as an option for review, not as a published
replacement. No commit, push, deployment, live-domain refresh, real email send,
physical-device or screen-reader test. Preserve private records and temporary
artifacts under0246. Do not claim the production contact configuration is fixed.

References:
- https://www.nngroup.com/articles/principles-visual-design/
- https://www.nngroup.com/articles/menu-design/
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
