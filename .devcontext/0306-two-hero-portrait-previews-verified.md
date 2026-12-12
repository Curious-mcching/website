# Work record 0306: Two hero portrait previews

- Date: 2026-12-11
- Status at creation: Local comparison pages implemented; code checks passed
- Decision: 0305-adr-local-hero-portrait-comparisons.md

## Request and implementation

Michelle supplied Michelle Hero Pic.jpg and michelle .jpeg and requested two
hero pages to help choose. Read0304 and installed Next Server Components and
route guidance. Inspected both local input images. Apply the existing calm
background-free treatment, keeping copy, palette, typography and layout the
same. No winner selected or homepage portrait replaced.

Extract existing markup into HomeHero; main homepage uses default current
portrait. Add shared HeroPreview with development-only notFound guard, unique
noindex metadata and WebPage schema, static professional/casual route pages,
comparison Link navigation below hero and existing results panel. Header/action
links point to real homepage sections/contact, not missing preview anchors.
Image-specific focal positions keep headroom. Original photos remain untouched.
No new dependency, service, client-side portrait switch or public navigation.

## Built-in image tool assets

Two separate image_gen edits, transparent_background=true. Generated alpha
cutouts visually reviewed for recognizable face, pose, clothing and details;
generative extraction is not claimed to preserve every original pixel.

- public/images/michelle-hero-professional-cutout.png:1122x1402,
  2,001,320bytes, corner alpha0; output exec-ee91519a-ebbc-4c7c-9390-ad67b64dff95.png.
- public/images/michelle-hero-casual-cutout.png:1275x1234,
  2,522,127bytes, corner alpha0; output exec-58b969db-cbfd-431c-a744-38506d9b195b.png.

Generated originals remain under
C:/Users/mcchi/.codex/generated_images/01a135cb-99ad-7e32-ae40-c6d880496eb0/.
Final project assets copied into public/images; Next Image supplies responsive
optimized delivery. Browser professional currentSrc used w640 at1440px desktop.

## Actual verification

- Typecheck exit0. Initial lint caught native home anchor in preview navigation;
  corrected to existing framework Link. Final focused npm lint exits0.
- Local test:seo:live exits0. Extended it to verify both preview routes200,
  noindex, single h1, selected portrait, correct images, comparison links and
  homepage evidence/contact destinations; default homepage stays current.
- Production build exits0: compile109s, TypeScript60s, all10 static tasks18.7s.
  Inspected both generated route .meta files: status404, confirming guard.
  Added production404 assertions to existing --production script but did not
  launch a separate production HTTP server this time. Sitemap is unchanged.
- Reviewed both1440px desktop hero screenshots. Both use height876.875px,
  loaded images and no page horizontal overflow. Both names/headlines and
  core copy remain identical. Professional photo reads more formal/direct;
  casual photo more personal/warm. Recommendation only: professional for
  current full-time senior leadership emphasis, pending Michelle's choice.
- Casual390px DOM check shows loaded portrait, no page overflow, centered320px
  portrait width and1352.15px content-led hero. Complete mobile screenshot and
  professional-phone checks could not be finished because browser automation
  repeatedly timed out/reset. Do not claim full mobile/keyboard verification.
  Keyboard comparison-link attempt did navigate to professional URL, but focus
  emulation errored, so no full successful focus-behavior claim is made.
- git diff --check passes. Original homepage portrait selection remains current.

## Environment and cleanup

Browser reset changed IAB ID from1 to2; inventory identified it. Professional
preview28 marked deliverable. Closed own stalled duplicate29. A later casual
tab creation timed out/reset; do not claim both tabs were reliably kept open.
Both local route URLs are verified by HTTP and provided for direct comparison.
Reset viewport before leaving successful browser activity. Existing user tabs
and development server preserved. No screen-reader/physical-device test.

Before build, inspected/verified generated .next/static children stayed inside
resolved root with no LinkType and cleared ReadOnly on one build-output folder,
following0222/0304. No manual deletion or source configuration workaround.
Local system was unusually slow. Final npm lint completed successfully after a
long wait; redundant direct ESLint retry was interrupted via its own command
session after that success. Diagnostic CIM process lookup was denied; no process
inventory or unrelated process mutation followed. Existing module-type warning
remains. No commit, push or deployment. Future checkpoint must include both
new assets, both preview routes and shared components along with modified files.

## Final prompt set (built-in image_gen; no CLI fallback)

Shared prompt:

Use case: background-extraction. Edit target is the supplied photograph of Michelle Ching. Remove only the background and produce a clean photographic cutout with genuine transparent alpha. Preserve her exact facial identity, smile, expression, hair, skin texture and freckles, clothing, jewelry, pose and all existing visible body parts. Do not beautify, retouch, reshape, restyle, change age, relight, invent body parts or add a backdrop, outline, shadow, halo, glow or text. Preserve photographic detail, natural fine hair edges, original colors and proportions. Tighten only empty background space around the visible person, keeping modest headroom and the existing lower body crop. Output a transparent PNG for use as the portrait in the same professional website hero.

Professional prompt appends:

This is the formal portrait: remove the white studio background. Keep the navy blazer, gray knitted top and necklace unchanged.

Input edit target: C:/Users/mcchi/OneDrive/Professional Development/Michelle Profile/Michelle Hero Pic.jpg.

Casual prompt appends:

This is the casual portrait: remove the window, trees, buildings and seating background. Preserve the glasses on her head, her hand supporting her face, bracelet, patterned scarf and dark sweater. Do not remove her hand or glasses and do not change the original camera perspective.

Input edit target: C:/Users/mcchi/OneDrive/Professional Development/Michelle Profile/michelle .jpeg.
