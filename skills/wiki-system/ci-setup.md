# Set up wiki-system in GitHub Actions

Each merge to a source repo refreshes the map in the docs repo, using an Anthropic API key. This page is for the person
setting it up; [ci.md](ci.md) is what the model follows during a run.

Two reusable workflows do the work, and your repos only call them:

- **Update**, called from the docs repo: clones the source repos, runs the model only when the map needs it, checks the
  result and pushes the map. It can also set a property on the Notion cards whose pull requests it covered.
- **Signal**, called from each source repo on push: starts the update. It cannot block a merge or a deploy.

## Steps

1. **Create a GitHub App**, one per organization, with Contents read, Pull requests read and Actions write. Install it on
   the docs repo and every source repo.

   Anyone who can change workflows in a repo that holds the app's key can read every repo the app is installed on.
   Install one app only across repos whose people may see each other's code. Give a client project with narrower access
   its own app.

2. **Add the secrets** at repository level:

   | Repo | Secret | Used for |
   | --- | --- | --- |
   | Docs | `WIKI_APP_PRIVATE_KEY` | Reading the source repos |
   | Docs | `ANTHROPIC_API_KEY` | The model step only |
   | Docs | `NOTION_TOKEN` (optional) | Reporting on cards. The Notion connection needs update content and insert comments |
   | Each source repo | `WIKI_APP_PRIVATE_KEY` | Sending the signal |

   On a paid GitHub plan the app key can be one organization secret. On GitHub Free, private repos cannot read
   organization secrets.

3. **Add the update caller** to the docs repo as `.github/workflows/wiki-update.yml`:

   ```yaml
   on:
     workflow_dispatch:
       inputs: {source: {default: ''}, sha: {default: ''}, full: {type: boolean, default: false}}
   permissions: {contents: write}
   jobs:
     update:
       if: vars.WIKI_AUTO_UPDATE != 'false'
       uses: Simas-Zurauskas/agent-skills/.github/workflows/wiki-system-update.yml@wiki-system/stable
       with:
         source: ${{ inputs.source }}
         sha: ${{ inputs.sha }}
         full: ${{ inputs.full }}
         app-client-id: YOUR_APP_CLIENT_ID       # not secret
         notion-property: Wiki                   # optional; omit to skip card reporting
         source-branch: test                     # optional; omit to document each repo's default branch
         repo-names: '{"web": "acme-web-app"}'   # optional; map folder -> GitHub repo name, where they differ
       secrets:
         anthropic-api-key: ${{ secrets.ANTHROPIC_API_KEY }}
         app-private-key: ${{ secrets.WIKI_APP_PRIVATE_KEY }}
         notion-token: ${{ secrets.NOTION_TOKEN }}   # optional
   ```

4. **Add the signal caller** to each source repo as `.github/workflows/wiki-signal.yml`:

   ```yaml
   on: {push: {branches: [main]}}
   permissions: {}
   jobs:
     signal:
       uses: Simas-Zurauskas/agent-skills/.github/workflows/wiki-system-signal.yml@wiki-system/stable
       with:
         wiki-repo: wiki-acme                    # the docs repo's name
         app-client-id: YOUR_APP_CLIENT_ID
       secrets:
         app-private-key: ${{ secrets.WIKI_APP_PRIVATE_KEY }}
   ```

   `branches` must be the branch the docs repo documents: the default branch, or `source-branch` when it is set. Commit
   the caller to that branch, because a push only runs workflows that exist on the pushed branch.

`@wiki-system/stable` moves to each release. To stay on one version, use its tag, such as `@wiki-system/v51`.

## Settings

Optional inputs of the update caller:

| Input | Default | Notes |
| --- | --- | --- |
| `model` | `claude-sonnet-5-5` | |
| `max-budget-usd` | `2` | Covers the update and its repair passes |
| `max-turns` | `150` | |
| `timeout-minutes` | `30` | |
| `map` | `AGENTS` | The map's folder in the docs repo |
| `task-link-label` | `Notion task:` | The pull request line that holds the card's link |
| `runs-on` | `ubuntu-latest` | Also on the signal; set it for your own runner |

A run that hits a limit publishes nothing, and the next one has the same commits to cover plus anything newer. Raise the
limit; waiting does not help.

## Running it

- **Pause:** set the docs repo variable `WIKI_AUTO_UPDATE` to `false`.
- **Add a source repo, in this order:** install the app on it; map it in the docs repo (`repos` in `.state.json`, and
  `repo-names` if its folder name differs); then add its signal caller and app key. Every run fails while the map
  names a repo the app cannot read.
- **Overlapping merges:** one run at a time per docs repo. Each covers everything since the last published map, so a
  queued run that GitHub drops loses nothing.
- **Find out what happened:** the run log is kept as an artifact for 7 days. With card reporting on, a failed run also
  comments the reason on the card.
- **Try it locally:** `scripts/ci_run.sh` runs the same path without committing or pushing. Its header lists the
  variables it needs.
- **Move to a cloud session:** follow [cloud.md](cloud.md#setting-up-a-task-for-a-project), keep the update caller for
  runs by hand, and remove the signal callers. `source-branch` and `repo-names` do not apply there; the cloud task
  always reads default branches.

## What limits the model

The limits are in the wrapper, not the prompt:

- **Environment:** an empty home and only the API key. No `CLAUDE.md`, memory, settings, hooks or MCP servers from the
  workspace.
- **Tools:** read, search and edit only. No shell, network tools or subagents.
- **Files:** it reads the workspace, the skill and the work folder, and edits only the map and its result file.

Afterwards a script checks the edits. It refuses the run if:

- anything outside the map or in a source repo changed;
- the map gained a file that is not a managed page;
- the structure check fails;
- the model did not finish, or left no valid result file.
