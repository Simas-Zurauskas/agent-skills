# writing-craft

Writing judgement for any text an agent writes or edits for someone to read: documents, reports, handovers,
specs, task cards, pages, emails, messages, UI copy, CVs, posts, commits and PRs, in English and Lithuanian. The
aim is text that is short, specific, accurate and plain, not the padded, decorated, generic prose models write by
default.

The agent entrypoint is [SKILL.md](SKILL.md). It sizes the task and reads only the references it needs.

| Request | What happens |
| --- | --- |
| any writing task (automatic) | Sized to the task: a short message gets the rules and its type's entry; a document gets the full loop with the check script and, when it matters, a cold reader |
| `writing-craft review [file]` | Critique: findings with the quoted defect, the consequence and the smallest fix; no changes unless asked |
| `writing-craft check <file>` | Runs `scripts/check.mjs`: floor failures, tells and an inventory of length, sentences and formatting |

## Why it is built this way

- The corrections this skill was built from are mostly about padding, ornament, invented facts and the wrong form, not
  vocabulary.
- Word lists go stale; structural habits last. Banning words does not work; naming defects and supplying facts does.
- Models cannot judge their own length, so the script counts.
- Only a reader who has not seen the work can tell whether the text works.

The research is in [references/research/](references/research/): a report and five source notes.

## Making sure it triggers

Add these lines to the always-loaded instructions (`~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`, or a project's
`AGENTS.md`). The last sentence carries the rules for chat replies, which are too frequent to load a skill for:

```
Before writing or editing text meant to be read outside this chat (documents, reports, handovers, specs, task cards, tickets, README, wiki or Notion pages, emails, messages, comments, UI copy, store listings, CVs, posts, commit messages, PR descriptions), load the writing-craft skill and follow it. When briefing another agent for such work, tell it to do the same. In replies to me, answer the question first, lead with the status of my open request, and leave out progress reports, recaps and offers I did not ask for.
```

## Requirements

Node 22+ for `scripts/check.mjs`. No packages.

## Changing this skill

- Review `references/tells.md` with each new model generation; word habits move fastest.
- `references/lessons.md` collects the owner's corrections as rules. Add to it when a correction teaches
  something general.
- `node tests/run.mjs` runs the script over `tests/cases/bad` (each file must trip the checks listed for it) and
  `tests/cases/ok` (good text of many kinds, which must come out clear). When the script gets something wrong on
  a real text, add that text as a case before fixing it.
- Bump `VERSION` with each change and give the reason in the commit message.
