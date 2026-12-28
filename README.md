# agent-skills

Simas's shared agent skills, in the open [Agent Skills](https://agentskills.io/specification) format.
One folder per skill under `skills/`. The same repo works as a Claude Code and Codex plugin marketplace,
an `npx skills` source for every other tool, and a claude.ai organization sync source.

| Skill | What it does |
|---|---|
| [agent-craft](skills/agent-craft) | Confirmed practice for building AI systems: agents, prompts, skills, tools, MCP, evals and features that use a model |
| [eng-rulebook](skills/eng-rulebook) | Engineering guidance, change checks and codebase audits |
| [mood-board-creator](skills/mood-board-creator) | Visual directions as moodboards and realistic screens |
| [product-spec](skills/product-spec) | Build and maintain a product's spec, and find what its sources contradict or leave undecided |
| [ui-craft](skills/ui-craft) | Design judgement for anything a person sees |
| [wiki-system](skills/wiki-system) | Source-backed codebase maps for coding agents |
| [writing-craft](skills/writing-craft) | Writing judgement for any text people read, English and Lithuanian |

Each skill is its own plugin, so it can be installed or shared on its own.

## Install

**Claude Code**
```
/plugin marketplace add Simas-Zurauskas/agent-skills
/plugin install ui-craft@simas-skills
```

**Codex**
```
codex plugin marketplace add Simas-Zurauskas/agent-skills
```

**Cursor, Gemini CLI, Copilot (VS Code), OpenCode, Amp, Goose and others**
```
npx skills add Simas-Zurauskas/agent-skills -g            # all skills, for you
npx skills add Simas-Zurauskas/agent-skills --skill ui-craft   # one skill, this project
```
Pin a version with `Simas-Zurauskas/agent-skills@<commit>`. Commit `skills-lock.json` in projects.

**A whole project** (everyone who opens it in Claude Code gets the skills): add to the project's
`.claude/settings.json`:
```json
{
  "extraKnownMarketplaces": {
    "simas-skills": { "source": { "source": "github", "repo": "Simas-Zurauskas/agent-skills" } }
  },
  "enabledPlugins": { "ui-craft@simas-skills": true, "eng-rulebook@simas-skills": true }
}
```

**A company** (claude.ai Team or Enterprise): an owner adds this repo under Organization settings →
Plugins & skills → sync from GitHub, then sets each skill to Available, Installed by default or Required.

## Editing (author machine)

Skills are edited here and linked into the tools, so changes are live:
```
scripts/link.sh
```
It links every skill into `~/.agents/skills` (Codex, Cursor, Gemini and the rest) and `~/.claude/skills`
(Claude Code). Use the links or the plugin install on a machine, not both, or skills appear twice.

## Rules

- Frontmatter uses only spec fields (`name`, `description`, `license`, `compatibility`, `metadata`,
  `allowed-tools`). Other fields work in Claude Code but are rejected by claude.ai and the API.
- Paths inside a skill are relative to the skill folder. No `/Users/...` or `~/.claude/skills/...`.
- No secrets in the repo. Skills read keys from the environment or 1Password.
- A new skill goes in `skills/<name>/` and gets an entry in `.claude-plugin/marketplace.json`, with the
  skill's own description.

Run `python3 scripts/validate.py` before you push. CI runs it on every pull request and push to `master`, with the
skills' Python tests and a secret scan.

## Releasing

- Bump the skill's `VERSION` in the same commit as the change, and say why in the commit message.
- `master` is what people get: claude.ai sync reads it, and unpinned installs follow it. Work on a branch
  and merge when ready.
- Only wiki-system is tagged, because projects run it in CI from its tags. Release it with
  `skills/wiki-system/scripts/release.sh <N>`; [ci-setup.md](skills/wiki-system/ci-setup.md) shows how a project uses it.
