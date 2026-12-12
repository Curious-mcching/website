# Work record 0304: Cutout portrait and quieter hero

- Date: 2026-12-11
- Status at creation: Implemented and verified locally; not published

## Request and decision

Michelle approved the personal hero direction but found the right side busy
and the green photo background clipart-like. She requested a background-free
cutout integrated into the page. Read 0303, current hero source/styles, installed
Next Image guide and imagegen skill/prompting guidance. Use the built-in image
tool for background extraction, preserve the original asset, and simplify the
right column to the portrait alone. This supersedes 0303's framed portrait and
caption placement; retain its name, headline, full-time-first positioning,
credentials, actions and other page sections.

## Changes and image asset

- Built-in image_gen background-extraction edit using the original portrait.
  Saved output non-destructively as public/images/michelle-ching-cutout.png.
  Actual dimensions1448x1086, 1,486,764 bytes,32-bitARGB, corner alpha0. Visually
  reviewed against original: recognizable face/expression, hair, pose and
  clothing. Generative extraction is not claimed to be pixel-identical.
- Original public/images/michelle-ching-2025.jpg and About portrait remain.
  Hero Next Image uses new dimensions/sizes/preload and alpha-preserving source.
- Remove framed corners and caption from portrait area. Static bottom/side
  CSS masks soften the original cropped arm edges. Portrait scales/crops closer
  on phones, max320px, with no box, outline, shadow or new moving decoration.
- Move Curious by nature / A challenger at heart to the hero's lower divider,
  replacing redundant name/signoff text there. Retain signature as HTML.
- Reduce existing background artwork container opacity to .45, preserving its
  path, palette and existing reduced-motion handling. No dependency or unrelated
  component changes. Remove superseded caption/dot styling.

## Actual verification

- Focused page/script lint exit0. Local test:seo:live exit0 (SSR, crawler,
  image attributes, metadata and discovery). Final production build exit0:
  compile9.8s, TypeScript45s, all8 static tasks17.1s. git diff --check passes.
- Reviewed final desktop1440px and phone390px screenshots. At320/375/390/430,
  image loaded, photo contained, photo clears heading/body, no horizontal page
  overflow and17px body text. At768, image is right of copy and no overflow.
  Signature text preserved; no caption remains in portrait column. Desktop
  hero height876.875px, still content-led. No image added to About or other sections.
- Browser reported mask-composite intersect support. Alpha visible against
  existing page background, without green matte. Original image remains intact.
- Earlier tab25 screenshot capture was stale/cropped/timed out; used a fresh
  verification tab with actual innerWidth checks. Reset viewport and closed
  own verification tabs; existing local preview25 marked as deliverable.
- Initial build failed on read-only OneDrive-generated .next/static build-ID
  folder. Read0222, inspected exact folder (ReadOnly,Directory,Archive,
  ReparsePoint; no LinkType), verified it inside resolved .next/static root,
  cleared only ReadOnly, then reran build successfully. No manual deletion,
  source/config workaround, ACL change or dev-server stop.

No physical-device/screen-reader or new reduced-motion emulation. No behavioral
changes to previously checked contact/evidence actions, no message sent, no
commit/push/public-domain verification. Existing module-type warning remains.

## Final image prompt (built-in image_gen, transparent_background true)

Use case: background-extraction. Input image: edit target, an existing photograph of Michelle Ching. Create a clean photographic cutout with a genuinely transparent alpha background. Remove ONLY the green wall/background. Preserve the woman's exact facial identity, expression, skin texture, hairstyle and loose hair edges, navy jacket, yellow scarf, patterned blouse, pose, clothing texture, lighting and framing. Do not retouch, beautify, stylize, redraw, alter facial features, change clothing, add objects, invent body parts, or add a shadow, outline, glow, white border, text, or backdrop. Keep all existing visible subject pixels/arms, with natural antialiased hair and clothing edges and no green fringe. Output a transparent PNG asset for a professional personal website.

Input edit target: public/images/michelle-ching-2025.jpg. Generated original:
C:/Users/mcchi/.codex/generated_images/01a135cb-99ad-7e32-ae40-c6d880496eb0/exec-fd0ffdaa-9c5e-4b96-ad1f-8bef9aba386a.png.
Copied into project; original generated output retained. No CLI/API fallback.
