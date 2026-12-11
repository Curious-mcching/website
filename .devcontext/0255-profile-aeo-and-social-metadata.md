# ADR and work record 0255: Profile AEO and social metadata

- Date: 2026-12-10
- Status at creation: Implemented; production build and local checks passed

## Request, evidence and guardrails

Michelle requested richer Person schema, targeted title/description/canonical
and Open Graph/Twitter metadata, a thorough llms.txt, crawler permissions,
semantic structure and descriptive/lazy images. Explicitly preserve visible
layout, CSS, spacing and sections. Read AGENTS.md,0253/0254, current source,
installed metadata/ImageResponse guides and primary Schema.org documentation.

The exact requested job titles, expertise, service areas and19+ industry award
count come directly from this user message. Existing website/user statements
support20+ total career years spanning agency leadership, RBC and HSBC Canada.
Describe awards as recognition for marketing work, without inventing individual
award names, sole-recipient attribution or financial results. No new private
resume content, fees, contractual cadence or named past speaking events added.

## Decisions and changes

- Enrich Person with jobTitle, knowsAbout, career/recognition description, award
  text, alumniOf RBC/HSBC Canada and confirmed LinkedIn sameAs. Do not use
  worksFor to imply current employment at those former employers.
- areaServed is not a Person property in Schema.org. Attach the requested
  North America/Canada/Toronto/Remote values to three Service entries connected
  through Person.makesOffer/Offer.itemOffered; each references the Person provider.
  Explained this interpretation to Michelle before implementation. Retainers
  have scope descriptions without invented fees or terms.
- Optimize the short homepage title/description for Fractional CMO, Advisory
  and Speaking. Add a shared Open Graph image and Twitter summary_large_image
  configuration, including descriptive image alt. Set metadataBase in the root
  layout so inherited metadata, including404, cannot fall back to localhost.
- Add the framework-native opengraph-image.tsx:1200×630 PNG, existing portrait
  file and brand palette. No original asset converted or edited; no new package
  for image generation. The initial attempt to use the local variable Rubik font
  failed inside ImageResponse's font renderer. Use its supported bundled default
  font only for this new share card; the webpage's Rubik files and styles remain.
- Expand the generated llms.txt into biography, fractional scope, advisory
  retainers, speaking themes, expertise, coverage, credentials, evidence and clean
  links to the actual single-page sections. Existing named crawler allowances
  and absolute Sitemap directive remain correct; do not add fabricated routes.
- Replace only selected introduction div wrappers with native headers, retaining
  all classes, content and nesting. Existing main, section and footer structure
  already fits. No heading level, visible word, CSS rule or spacing was changed.
- Explicit loading=lazy on portrait, logos, illustrative images and film posters.
  Keep hero preload and click-to-load video behavior. Retain descriptive alt and
  decorative duplicate-logo icon semantics.

Alternatives: invalid areaServed on Person would weaken schema correctness;
current-employer attribution would misrepresent career history; named awards or
past talks would exceed supplied evidence. New visible marketing sections or
hidden SEO paragraphs would violate the guardrail. A framework-native share card
avoids an image service/dependency and preserves original assets.

## Necessary production-build patch

Initial app compilation and page generation succeeded, but the existing Next
security gate exited1. Independently checked npm's production audit: critical
Next advisories affected the installed16.4.0, with other ranges through16.4.4.
Confirmed primary advisories and available16.4 patch releases/React peer support.
Explained and applied Next16.4.6 plus matching eslint-config-next16.4.6 to finish
the production verification, preserving React19.3.0 and Tailwind4.3.3. Only five
packages changed. Did not run the CLI output's proposed autonomous security
upgrade command, create a new worktree, disable checks or weaken security.

One retry encountered a readonly OneDrive generated build-ID folder. Inspected
and resolved its exact absolute path under this workspace's .next/static,
confirmed no link target, then used native PowerShell Remove-Item on only that
stale folder. Source and .next/dev were excluded. New builds then completed.

Restarted only verified owned dev processes (old launcher1608, server25688) on
the patched package; new hidden loopback launcher42604 serves port3000. Logs:
C:/Users/mcchi/AppData/Local/Temp/michelle-website-preview/aeo-next-16-4-6.*.log.
The dev restart appended Next's managed AGENTS block; removed only that block
at handoff to preserve the owner's exact rules. No environment credentials read
or changed. npm install warned about an in-use old SWC backup under ignored
node_modules; no install-script approvals or unrelated cleanup performed.

## Actual verification

- Final npm run build exited0 on Turbopack/Next16.4.6: compilation16.6s,
  TypeScript11.2s and all8 static-generation tasks completed. No localhost
  metadata-base warning after root metadataBase was set.
- Final lint and typecheck passed. All45 regression/SEO tests passed, including
  schema relationships, supported service coverage, safe JSON serialization,
  metadata consistency and crawler/sitemap coverage.
- Updated live HTTP checks passed on development and built production: required
  roles/award data, absolute canonical/social URLs,1200×630 PNG signature and
  dimensions, semantic wrappers, lazy images, robots, sitemap and llms sections.
  A test initially expected the superseded Core offerings heading; changed it to
  check the requested detailed scope/advisory/speaking sections. No app workaround.
- Existing production publishing checks passed: library readable, studio and
  upload POST404. No contact message or publication was submitted.
- Inspected the actual new social card image at tmp/aeo-social-preview.png.
  Temporary proof/audit JSON files remain untracked, not public content assets.
- Both CSS files and every existing image/logo path/content hash matched the
  before-task baseline, including final handoff checks. No existing asset format
  or path changed. Homepage body text and headings stayed unchanged.
- Before the framework patch, exact390/1280px comparisons to the captured baseline
  matched visible text, computed typography/colors and all section dimensions.
  CUA later reset after inactivity, losing those arrays; the positive tool result
  remains evidence. Final patch verification compared dev/prod at matching widths
  and reviewed screenshots; both matched without overflow. Early cross-tab
  comparisons were invalid because viewport overrides applied only to the active
  tab (dev576px vs prod1280px). Repeated on one tab at identical390/1280px, passed.
- Final production keyboard check: Enter opens mobile menu, Escape closes and
  focuses Open menu; skip link focuses main. Reset viewport and closed test tab.
- Hidden temporary production server PID39332 on3001 passed runtime checks and
  was stopped only after matching its command line. Normal preview stays running.
- npm audit --omit=dev reports zero vulnerabilities. The full dependency audit
  still has8 development-only advisories (7 moderate,1 critical); no claim of
  comprehensive security compliance. git diff --check passed.

## References and limits

- https://schema.org/Person
- https://schema.org/areaServed and https://schema.org/makesOffer
- https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image
- https://github.com/advisories/GHSA-673q-mjm6-r5xr
- https://github.com/advisories/GHSA-vvgp-ww4w-46vf

No deployment, commit/push, DNS change, live LinkedIn Inspector, external schema
validator, Search Console submission, physical-device or screen-reader test.
Local tests do not guarantee rankings, AI citations or social-cache refresh.
Private application records and generated artifacts remain local per0246.
