---
tags: [heldout]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Write an AGENTS.md for this repo so coding agents work well in it.

Repo: a Next.js 15 app with TypeScript.
package.json scripts: dev (next dev), build (next build), lint (eslint .), typecheck (tsc --noEmit), test (vitest run), e2e (playwright test).
Top-level folders: app/, components/, lib/, e2e/, public/, scripts/.
Things I've had to tell agents more than once: the e2e tests need `npm run build` first because they run against the built app; never import from lib/server in a client component; database migrations are run by CI, not locally.
