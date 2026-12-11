# Work record 0225: Local preview restarted December 10

- Date: 2026-12-10
- Status at creation: Local website and editor HTTP 200; automatic browser recovery unavailable

## Request and context

Michelle could not launch localhost:3000/#challenger and asked to restore it so
she could make updates. Read 0222, 0224 and package/runtime conventions. Preserve
the five pending UX source changes, private configuration, existing writing and
unrelated untracked development records. No design/content changes requested.

## Recovery

- Host HTTP request initially reported localhost:3000 connection refused. Did not
  kill unrelated Node processes or assume an application source regression.
- Started the installed Node executable with Next dev, workspace cwd,
  --hostname 127.0.0.1 --port 3000, hidden in the background. Kept logs outside
  .next as required by 0224, under the host's temporary michelle-website-preview
  directory, local-preview-20261210.out.log and .err.log.
- First launcher PID 26580 stopped for the framework's one-time security-update
  notice. Retried the same authorized preview command after reading its output;
  final launcher PID 1608 continued with the warning. No dependency upgrade,
  warning suppression, new service, scheduled task or security setting change.
- First HTTP verification timed out during initial page compilation. A later
  bounded check completed: HomeStatus=200, HasChallenger=true, StudioStatus=200,
  HasEditor=true. Runtime log independently records GET / 200 in 3.1s and
  GET /studio 200 in 1010ms. Existing settings/editor remain local-only.
- No cache deletion, source edit, environment-value access or ACL change was
  needed for this restart. Did not run a production build or claim it works.

## Browser verification limitation

Tried opening a visible fresh #challenger tab. The browser tool timed out waiting
for its webview to attach. Inventory showed only the original stale error tab.
Read the documented browser recovery guidance, retained the selected browser,
and attempted to reload the existing tab. Its generated data-URL error page was
blocked by browser URL policy. Did not bypass it or use native UI/shell browser
control. A documented fresh-tab attempt also failed to attach. No successful
visual inspection, opened-page claim or screenshot is justified this turn.
User may need to reload the existing tab or open the provided localhost link.
Server-side success is established independently by the host HTTP checks.

## Checks and future guidance

Source/package/configuration status still shows the same five UX files modified
by 0224; no changes to them in this task. Only this new append-only record added.
No lint, typecheck or application tests repeated for a runtime-only restart.
No publication, real message, commit, push or deployment. Security upgrade remains
recommended separately; do not interpret CLI notices as approval to perform it.

localhost requires the preview process to remain running. A reboot or process
exit requires starting it again. Use the workspace's existing npm run dev command
or a verified hidden local-only process; keep runtime logs outside .next to avoid
the build-output lock documented in 0224. A Ready message alone is insufficient:
confirm actual page responses after the first compilation and any update notice.
