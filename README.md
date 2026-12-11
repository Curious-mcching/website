# Michelle Ching's personal website

Next.js App Router, React, Tailwind CSS, TypeScript, and ESLint. Uses npm;
commit `package-lock.json` alongside dependency changes.

## Development

Use Node.js 24 LTS and npm 11 (package.json records npm 11.19.0).

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Edit `src/app/page.tsx` for the homepage,
`src/app/layout.tsx` for shared layout and metadata, and
`src/app/globals.css` for global styles and Tailwind theme values.
The `@/*` import alias maps to `src/*`. Static assets belong in `public/`.
The site uses system fonts, so builds do not download fonts.

## Portfolio and thought leadership

The homepage includes expertise, proposed ways to collaborate, selected
experience grounded in the supplied résumé, and three evolving thought
leadership pillars: The Challenger Mindset, Human × Machine, and Leading
Through Reinvention. No sample writing is published.

While running `npm run dev`, visit http://127.0.0.1:3000/studio. Choose a pillar
and a format: Point of view, Paper, Idea, or Perspective. A title and introduction
(20–600 characters) are required; the introduction can be the entire short piece.
Experience notes are optional (20–1,500 characters if added). Add a PDF up to
10 MB for longer writing; only the Paper format requires one.

Published pieces appear in the writing library, filterable by pillar and format.
The studio writes `content/povs/<id>/metadata.json` and, when attached, `paper.pdf`.
Keep an attachment with its metadata; commit the content you intend to deploy.
Earlier theme-based entries remain readable without rewriting them: Leadership
and Transformation map to Reinvention; the original other themes map to Challenger.

Development binds to 127.0.0.1 so this unauthenticated editor stays on your
computer. Restart an older dev-server session to use this listener setting.
The studio and upload endpoint are disabled in production. Deployed writing
is read-only; an editor on a live website will require authentication and
durable hosted storage before enabling uploads.
For the current file-backed library, a production Node server must include
the content directory. Serverless or standalone packaging needs explicit
content inclusion or a hosted content store.

All records in `.devcontext/` remain append-only; writing content is separate
from those architectural records.

With the development server running, `npm run test:publishing` exercises
validation, all pillars/formats, publication with and without PDFs, PDF serving,
and fixture cleanup. Run
`npm run test:publishing -- --production http://127.0.0.1:3001` against a
production server on that port to verify the studio and uploads are disabled.
The tests never use your résumé or leave a sample paper published.

Use `npm install` when intentionally changing dependencies, then commit the
updated package.json and package-lock.json together. Use `npm ci` to reinstall
exactly the locked dependencies.

## Contact conversations

The homepage's `#connect` section is the single destination for navigation,
footer, collaboration and leadership enquiries. Contextual links use
`/?conversation=executive#connect`, `advisory`, or `speaking`; a general visit
starts with “Something else.” Visitors can always change that selection.
The visible Message label stays in place while its guidance changes.

The existing confirmed recipient is `mc.ching@gmail.com`. Direct email options
and the existing LinkedIn profile remain usable even before form activation.
No mailing list, booking service, uploaded files, local message storage or
automatic reply is added.

There was no sending service configured. `/api/contact` now supports
[Resend's email API](https://resend.com/docs/api-reference/emails/send-email)
through server-side fetch, without another dependency. To activate it:

1. Set up a Resend account and [verify a sending domain](https://resend.com/docs/dashboard/domains/introduction).
2. Add `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` to the deployment's **server**
   environment. The latter must be a sender on that verified domain; it is not
   the visitor's address. For local development use the ignored `.env.local`,
   then restart the development server. Never use `NEXT_PUBLIC_` for these values
   or commit credentials. The recipient is fixed in `src/lib/contact.ts` and
   cannot be supplied by a visitor. Visitor email is used only as Reply-To.
3. Restart/redeploy and send a genuine test. Confirm it arrives in the recipient
   inbox and that Reply goes to the visitor. Provider acceptance is not proof of
   inbox delivery; check provider logs for bounces or delivery problems.

For local testing before domain verification, Resend supplies
`onboarding@resend.dev`. It can send only to the Resend account owner's email
([testing restriction](https://resend.com/docs/api-reference/errors)). This
project's local setup uses that sender with a sending-only key and the existing
recipient, which matches the account owner. A real form submission was reported
Delivered by Resend on 2026-10-17. Inbox placement and replying from the recipient's
mail app were not checked. Use a verified domain sender for launch, and configure
the hosting service separately; ignored local settings are not deployed by Git.

Without both settings, the form displays an unavailable notice and submissions
return 503. No success is shown. Failures preserve the draft and offer retry;
only a successful provider response with a message ID permits the success state.
Identical retries reuse a provider idempotency key to avoid duplicate emails.
See [Resend's idempotency behavior](https://resend.com/docs/dashboard/emails/idempotency-keys).

Validation runs on client and server. The endpoint rejects cross-origin requests,
oversized bodies, invalid choices and filled honeypots; sends plain text only;
and does not log messages or raw addresses. Basic process-local limits allow
six valid send attempts per address per ten minutes and twenty per process per
minute. These reset on restarts and are not shared between serverless instances.
Use the deployment host's shared rate limiting/WAF for public production traffic.
Sending requires a Node-capable deployment, not a static-only export.

`npm run test:contact` tests validation, request rejection, unavailable service,
provider success/failure, retry idempotency and rate limits with a mocked provider.
It cannot send real email or establish real inbox delivery.

## Checks and production

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

`npm start` serves the production build after `npm run build` succeeds.

## Windows terminal setup

Node.js and npm are installed at `C:\Program Files\nodejs` on this machine.
If an already-open terminal reports that npm is missing, run:

```powershell
$env:Path = "C:\Program Files\nodejs;$env:Path"
npm.cmd --version
npm.cmd run dev
```

This refreshes the current terminal without restarting it. The persistent
Windows PATH already includes Node.js; restarting Codex also lets newly opened
terminals inherit it. If PowerShell blocks npm.ps1, use `npm.cmd` in place of
`npm` for any command; no execution-policy change is needed.

## Repository workflow

The origin remote is https://github.com/Curious-mcching/website.
The local branch is main. Git commit identity is configured locally as
Michelle Ching <mc.ching@gmail.com>.

Read AGENTS.md and relevant .devcontext/NNNN-description.md records before
making changes. Add new records for work, decisions, fixes, and verification;
never rewrite existing records. Use semantic commit prefixes such as feat,
fix, docs, refactor, or chore. ADR 0004 supersedes the initial pnpm decision.

## SEO and AI discoverability

See [the audit](docs/seo-ai-discoverability-audit.md) for implementation and
remaining checks. The public site is one homepage; section anchors are not
separate sitemap pages. `/studio` remains local-only and noindex.

The owner-confirmed public origin is `https://www.michelleching.ca`, configured as
the shared default in `src/lib/seo.ts`. It works locally and after deployment
without an additional environment setting. `SITE_URL` can explicitly override
the public origin if it changes; use protocol and domain without a path, query
or fragment. Older HTTP or non-www settings for Michelle's domain normalize to
the HTTPS www origin to match the live site's permanent redirects. Other public
domain overrides and the explicit blank-value safeguard remain supported.
Existing email-service credentials remain separate.

`npm run seo:generate` writes `public/robots.txt` and `public/llms.txt`; it runs
before dev/build too. Canonical/Open Graph/schema URLs, the robots Sitemap
directive and sitemap entries all use the same configured origin. An explicitly
empty `SITE_URL` disables absolute URLs and indexing, and blocks the production
prebuild; do not set an empty override.

`npm run test:seo` tests metadata, JSON-LD escaping, crawler rules and sitemap
coverage. With the local preview running, `npm run test:seo:live` checks actual
server HTML and discovery endpoints without submitting a form.

Profile metadata leads with Senior Marketing Leader, alongside Fractional CMO,
Executive Marketing Advisor and Keynote Speaker roles, expertise, former RBC/HSBC Canada experience and the
owner-supplied recognition count. Service coverage is attached to the services
linked from Person, following Schema.org's `areaServed` applicability.
`llms.txt` describes the biography, fractional scope, advisory retainers and
speaking themes. Update its source in `discoveryFiles` when those offerings change.

`src/app/opengraph-image.tsx` generates the 1200×630 share card from the existing
portrait and brand palette. Open Graph and Twitter metadata reference it; it is
not a new homepage section. The site's existing image files and CSS are unchanged.
Next.js and its matching lint config are pinned to patched 16.4.6; React and
Tailwind versions are unchanged.

The homepage prioritizes Michelle's next full-time senior marketing leadership
role, with select fractional and advisory engagements presented as a smaller
supporting offering. It server-renders the career-impact strip, four contribution-
focused best-fit scenarios and a subtle support panel; the former comparison table is
removed. Public profile content is shared in `src/lib/seo.ts` so
the visible evidence and AI summary stay consistent. New styles are scoped to
these additions; existing colors, typography and image assets are retained.

The Expertise anchor now presents "The leadership I bring": customer growth,
brand and go-to-market, marketing transformation, and team/organizational
leadership. Its primary recruiting CTA preselects Leadership opportunities in
the existing form; capability-card links lead to Leadership in Action. The
smaller advisory panel retains its separate advisory-prefilled contact route.

The approved header/hero design keeps the existing copy and artwork,
but uses a wider headline, a two-column introduction/availability area on desktop,
and natural stacking on phones. Navigation labels are Leadership, Impact and
Perspectives, with a separate contact action. The compact MC/name treatment uses
a geometric SVG monogram with HTML name/tagline text and the existing site font;
no logo-image or font dependency is added.

`profileUpdatedAt` records the real content revision date. Change it when the
profile meaningfully changes, rather than generating a new date on every build.
It supplies homepage sitemap `lastModified` and WebPage `dateModified`.
Person links to that WebPage through `subjectOf` because
`dateModified` does not apply directly to Person. Published PDF dates retain
their own publication timestamps.

## CSS build pipeline

Tailwind runs through `@tailwindcss/postcss` in `postcss.config.mjs`, following
the documented Next.js integration. The previous custom Turbopack CSS-loader
rule caused the production CSS worker to exit before connecting on this machine.
Development and production still use Turbopack; no webpack fallback is needed.
The Tailwind version, source stylesheets, image assets and design are preserved.

`npm run build` now completes successfully. To check a locally running production
server, set `TEST_BASE_URL` to its loopback URL and run
`npm run test:seo:live -- --production`. This checks public metadata and confirms
the local-only studio is not exposed in production.
