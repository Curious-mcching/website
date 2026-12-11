# Work record 0222: Local preview cache recovery

- Date: 2026-12-07
- Status at creation: Restored; homepage and studio return HTTP 200

## Request and scope

Michelle linked localhost:3000/#challenger and then clarified that she could not
load the site to update it. This is preview recovery, not approval to implement
the five recommendations in [0124](0124-three-audience-website-review.md).
Read AGENTS.md, README, package/configuration, [0075](0075-local-preview-restart.md),
0130 and the installed Next CLI documentation. Preserve all website design/content
and unrelated untracked resume records and tmp files.

## Diagnosis and recovery

- Browser reproduced ERR_CONNECTION_REFUSED. No port-3000 listener or Node process
  was visible in the initial checks. Historical .next/dev logs referenced an older
  already-fixed contact-route runtime error; that was not a new source failure.
- npm run dev initially reached Ready then stopped with EPERM rmdir for
  .next/dev/build/chunks. Inspected its metadata: read-only OneDrive/cloud reparse
  directory, no symbolic-link target, empty. Verified its resolved absolute path
  exactly matched the intended generated-output directory inside this workspace;
  cleared ReadOnly and removed only that empty directory, without recursion.
- Retrying exposed its read-only parent .next/dev/build. Verified the .next/dev
  root and every enumerated entry stayed inside that directory and had no LinkType.
  Cleared only the ReadOnly attribute on 112 generated-cache entries, preserving
  other attributes. No recursive deletion, source alteration, ACL changes or
  deletion of writing/content/environment data. Next regenerated its own output.
- Default restricted execution could not make local socket verification available
  to the user's browser. Stopped that command and started the installed official
  Node executable outside the restricted environment using a hidden background
  process, Next dev, hostname 127.0.0.1, port 3000, in the Website workspace.
  Local-only binding is retained to protect the unauthenticated development editor.
- That start was stopped by the framework's one-time security upgrade notice.
  Retried the same authorized dev command; startup then continued with its warning.
  No dependency upgrade, suppression flag, security setting change, new service,
  worktree or deployment. The package version remains Next 16.4.0 / React 19.3.0.
- Running background launcher PID at completion: 28112. Ignored startup logs:
  .next/local-preview-20261207.out.log and .next/local-preview-20261207.err.log.

## Actual verification

- Host-side GET http://localhost:3000/ returned 200; response contains Michelle
  Ching and id="challenger". GET /studio returned 200 with publishing form content.
- Browser opened http://localhost:3000/#challenger successfully, showing the
  Questions I'm exploring / Thinking that keeps growing section and all three
  existing pillars. A settled observation confirmed heading/content visible after
  the existing entrance animation. Marked the working tab as a deliverable.
- Earlier failed agent-created navigation tabs are unmarked and eligible for tool
  cleanup. The original user error tab was not explicitly closed or modified.
- git diff --stat is empty and source/package/configuration status is unchanged.
  Both new runtime logs are ignored. Only this new append-only work record was
  added. No confidential environment values were read or printed.
- No lint/typecheck/build or application tests repeated: recovery changed generated
  cache attributes and runtime processes, not app source or configuration. Actual
  HTTP/browser verification is the relevant check. Existing production-build
  limitation was not investigated, and no production-build success is claimed.
- No publication, real email submission, commit or push.

## Future guidance

localhost works while the local preview process is running; a future reboot or
process exit requires starting it again. Read-only cloud-synced generated folders
can prevent Next cleanup even after it first prints Ready, so confirm a real HTTP
response rather than relying on startup text. Do not clear the entire project or
change source code to fix this cache-specific failure.

The runtime reports a known Next.js security vulnerability and recommends an
upgrade. Raise that separately with Michelle; do not interpret a CLI notice as
authorization to modify dependencies or create a worktree. Maintainer advisories:
https://github.com/vercel/next.js/security/advisories . Any upgrade needs its own
scope, relevant Next guides, validation and record, preserving local credentials.
