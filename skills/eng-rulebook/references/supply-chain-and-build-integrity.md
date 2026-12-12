# Dependencies and build integrity

## Applicability

Adding or updating dependencies, CI and release code, install hooks, artifacts and build identity.

## Checks

### BUILD1 — Admit authentic, suitable dependencies

Confirm a new dependency in its registry (`npm view <pkg> name version time repository`,
`pip index versions <pkg>`, `composer show -a <pkg>`): real history, matching repository, no
near-name of a popular package, and the import name maps to it. Check maintenance, advisories and
transitive footprint. Install from a lockfile; private namespaces never resolve to public packages.
Keep a release-age window of at least one day in the manager's unit and file: npm `min-release-age`
(days, `.npmrc`), pnpm `minimumReleaseAge` (minutes, default 1440, `pnpm-workspace.yaml`), Bun
`minimumReleaseAge` (seconds, `bunfig.toml`), uv `exclude-newer` (duration), Composer
`config.policy.cooldown.period`. Urgent fixes use a per-package exclusion with a comment giving the
reason and date, never a disabled window: npm `min-release-age-exclude`, pnpm
`minimumReleaseAgeExclude`, Bun `minimumReleaseAgeExcludes`, uv `exclude-newer-package`
(`<pkg> = false`), `composer update --no-cooldown <vendor/pkg>`. Install-time code is default-deny:
npm `allowScripts`, pnpm `allowBuilds`, Bun `trustedDependencies`, Composer `allow-plugins`; no git,
URL or tarball dependency without a reason. Do not write pnpm's removed `onlyBuiltDependencies` or
disable Composer's policy.

### BUILD2 — Build inputs and credentials have controlled authority

Workflows and agent or build instructions are privileged inputs; scope tokens and secrets per job.
In GitHub Actions, no `pull_request_target`, `workflow_run` or `issue_comment` job checks out or
builds pull-request code; `${{ github.event.* }}` text never goes into `run:`; release workflows
restore no cache and untrusted triggers write none; a privileged job never executes an artifact from
an untrusted run; checkout sets `persist-credentials: false`. Pin third-party actions to a 40-hex
SHA from the upstream's own history, or a committed workflow lockfile, kept current by an update
bot. Pin images and downloaded tools too. Run `zizmor`.

### BUILD3 — Release identity is constrained

Prefer short-lived workload identity bound to the repository and ref or environment; scope and
rotate any static keys. `id-token: write` sits only on a minimal publish job that installs nothing,
restores no cache and runs no tests. Review who can publish. Provenance shows which workflow
published, not that the code is safe; for npm prefer staged publishing with a stage-only trusted
publisher and tokens disallowed.

### BUILD4 — Verify artifacts when trust depends on provenance

Where consumers rely on signatures or provenance, verify against the artifact digest and expected
signer and issuer, rejecting gaps and mismatches; derive inventories from the resolved artifact.
After a compromise, deprecate or yank versions published during it, rebuild affected artifacts from
trusted inputs and rotate every credential the runner or machine could read or mint (environment,
files, cloud metadata, OIDC audiences) in one pass, then verify the old ones are rejected.

### BUILD5 — Runtimes and frameworks still receive security fixes

Deployed runtimes (Node, PHP, Python) and internet-facing frameworks are on a supported line at or
above the latest security release. Read the installed version and the current advisory, not memory.
Unused Server Actions do not make a React Server Components flaw unreachable.
