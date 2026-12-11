# ADR and work record 0253: Tailwind PostCSS production build

- Date: 2026-12-10
- Status at creation: Fixed; production build, runtime and design checks passed

## Request and diagnosis

Michelle requested fixing the Turbopack CSS-worker failure so the website builds
successfully without changing the design. Read AGENTS.md,0252 and relevant older
build records, installed Next CSS/Turbopack guides, the installed Tailwind loader
README and the existing panic log. Public origin remains michelleching.ca.

The custom turbopack.rules CSS path failed before its worker connected, with
exit0. A temporary loopback diagnostic launched the generated production and dev
workers directly; both connected and sent the expected empty ready packet. Its
first diagnostic parser incorrectly expected JSON for that empty packet; fixed
the diagnostic, confirmed both startup handshakes, then removed the temporary
script. No generated worker or node_modules source was patched. Diagnosis
narrows the failure to the build's custom loader/worker execution path; it does
not establish a general fault in Node, source CSS or Windows security settings.

## Decision and changes

Use Tailwind's standard Next.js/PostCSS integration:

- Replace @tailwindcss/turbopack with @tailwindcss/postcss4.3.3 and explicit
  postcss8.5.23 dev dependencies. Tailwind itself stays at locked4.3.3; no Next,
  React or other package-version upgrade. package-lock.json changes correspond
  to the dependency replacement and explicit existing PostCSS version.
- Add postcss.config.mjs with the @tailwindcss/postcss plugin. Use a named config
  variable to satisfy the existing ESLint default-export rule.
- Remove the custom *.css Turbopack loader rule from next.config.ts. Keep all
  image, caching and prefetch settings; development/production use Turbopack.
- Add a production mode to the existing read-only live SEO script so it expects
  the studio404 rather than trying to inspect its local-development metadata.
- Update README and mutable SEO audit to reflect the successful build.

No CSS, layout, component content or image path/format changes. No compiler
fallback, disabled validation, runtime security bypass or new service. Standard
PostCSS replaces the failing loader path while compiling the same CSS inputs.

Alternatives: webpack fallback would change the bundler unnecessarily; patching
generated workers would be transient; upgrading the whole framework would expand
scope. Retaining both Tailwind integrations would duplicate CSS processing.
Consequences: one standard PostCSS config, matching Tailwind processing version,
successful Turbopack builds and reproducible npm lockfile.

Reference: https://tailwindcss.com/docs/installation/framework-guides/nextjs
and installed node_modules/next/dist/docs/01-app/01-getting-started/11-css.md.

## Actual verification

- npm run build completed with exit0 using Turbopack16.4.0. Compilation101s,
  TypeScript22.1s, all7 static pages generated, route optimization completed.
  The named-variable ESLint refinement afterward changes no plugin/config values.
- Full lint initially had only an anonymous-default-export warning in the new
  PostCSS config. Fixed it; focused lint of config and changed live checker then
  exited0 without warnings. Full typecheck passed.
- All44 existing/SEO regression tests passed. No implementation-mirroring test
  or new test dependency: the successful production compile/runtime exercises
  the reported failure directly.
- Started a hidden, loopback-only production server on verified-free port3001,
  PID8184, with logs outside .next. Raw-HTTP production SEO checks passed.
  Existing production publishing checks passed: library readable; studio and
  upload POST404. No actual publication or contact email was sent.
- Browser compared the built production site to the pre-change dev baseline at
  390/1280px. Selected typography sizes/weights/line heights, colors/backgrounds
  and every main-section dimension matched; no horizontal overflow. Reviewed
  desktop and phone screenshots. Mobile menu Enter opened; Escape closed and
  returned focus to Open menu. Native customer-growth story expanded via Enter.
- Reset viewport, closed temporary browser tab, verified the production PID's
  command line still matched this task before stopping only that process.
  Normal port3000 preview stayed available and its live SEO audit passed again.
- The next.config change automatically restarted dev and appended Next's managed
  AGENTS block. Removed only that generated block to honor the owner's exact-file
  request; git diff against the staged AGENTS.md content was empty afterward.
- git diff --check passed. Final source-CSS and existing image hashes are checked
  against the captured baseline at handoff; no intentional changes to them.

## Remaining limits

No deployment, commit, push, external Search Console submission, screen-reader
or physical-device check. Existing npm audit output still reports9 advisories
(7 moderate,2 critical); this targeted build-pipeline fix is not a security
upgrade or full security assessment. No install-script approvals or automatic
audit-fix commands were executed. Earlier private resume records remain local
per0246, and older immutable build-failure records remain historical evidence.
