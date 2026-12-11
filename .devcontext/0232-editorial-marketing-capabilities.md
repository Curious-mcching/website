# Work record 0232: Editorial marketing capabilities

- Date: 2026-12-10
- Status at creation: Implemented and checked locally

## Request and changes

Michelle disliked the full-funnel column's justified paragraph, large gap,
wrapped arrows and dense bold capability text. Approved an editorial treatment:
left-aligned copy, closer spacing, quieter wrapping funnel, four capability rows
and lighter channel copy, with no new boxes or divider lines. Read 0227,0229,0231,
current source/styles and installed Next CSS guidance before changes.

- Group the column paragraph and supporting content in marketing-editorial.
  It spans the two existing body rows of the desktop subgrid, keeping artwork
  and title alignment while allowing the shorter paragraph to flow directly
  into its support content. Other columns keep their existing layout/copy.
- Scope left alignment, disabled automatic hyphenation and pretty wrapping to
  this paragraph only. Keep the existing words, heading, artwork and channel copy.
- Set a consistent 22px paragraph-to-funnel gap. Reduce the funnel to regular
  16px eucalyptus-dark text with restrained flexible wrapping.
- Replace the bold dot-separated paragraph with a named native four-item list,
  regular 16px ink text and 8px row spacing. Keep the channel paragraph below in
  regular 16px muted text with 20px separation. No bullets, cards or new lines.
- No behavior, dependency, architecture or other section changes.

## Verification

- npm run lint, npm run typecheck and git diff --check passed (existing Windows
  line-ending notices only). No new behavior tests needed for this static change.
- Live browser confirmed retained copy and four list entries. Visually reviewed
  the desktop three-column context, 390px phone heading/body and phone list/footer.
- At320,375,390,430,768 and1440px, document scroll/client widths matched and the
  editorial wrapper had no overflow. All measured paragraph-to-funnel gaps were
  22px; text-align left, hyphens none and capability font16px at every width.
- Reset viewport, brought the updated section into view and retained its working
  preview tab. No automated accessibility scan, physical device or screen-reader
  test repeated. Existing production-build limitation remains; build not repeated.
- No commit, push, deployment, earlier-record edits or private result disclosure.

This supersedes the visual paragraph treatment in0229 without changing the
approved capability words. Keep the body wrapper's desktop subgrid span when
adjusting this column so the large gap does not return.
