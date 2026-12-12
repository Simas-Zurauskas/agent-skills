# ui-craft

Design judgement for any visual work an agent does: building or changing UI, setting a visual direction, reviewing
how something looks. The aim is output that belongs to the product and looks finished, not the generic average
models produce by default.

The agent entrypoint is [SKILL.md](SKILL.md). It sizes the task and reads only the references it needs.

| Request | What happens |
| --- | --- |
| any UI task (automatic) | Sized to the task: a small change gets the system's tokens, the floor and one rendered look; a new screen gets the full loop |
| `ui-craft direct` | New visual direction: the brief, the subject's world, one direction (or several when someone asks for options), a written contract in `DESIGN.md`, then the build |
| `ui-craft review [target]` | Critique of rendered UI: findings with evidence and the smallest fix; no changes unless asked |
| `ui-craft check <url-or-file>` | Runs `scripts/check.mjs`: screenshots at phone and desktop width, floor failures, tells, style inventory, width sweep, forced colours, reduced motion and dark mode |

| Script | What it does |
| --- | --- |
| `scripts/check.mjs` | Renders a page and reports floor failures, tells and an inventory; `--prev` compares with the last round |
| `scripts/act.mjs` | Operates a page (click, type, keys, hover, zoom, screenshots) so states that need interaction can be checked |
| `scripts/motion.mjs` | Captures load and one interaction as frames, and lists what animates |
| `scripts/fonts.mjs` | Checks a candidate face: popularity rank, weights, and whether it has the language's letters |
| `scripts/scan.mjs` | Reports a project's design context and whether its look is an untouched library default |
| `scripts/email.mjs` | Static checks of an HTML email |
| `scripts/deal.mjs` | Deals starting constraints when someone asked for directions to choose between |

## Why it is built this way

The research is in [references/research/](references/research/): five notes from 2026-11 and eight from 2026-12.
The evidence for each rule, with its strength, is in [references/evidence/](references/evidence/). In short:

- Each screen has a skeleton and a character. The skeleton comes from the category, because people judge a page
  within a moment and mark down the unfamiliar. The character comes from the product and replaces every default.
- Each screen is set low, mid or high, which fixes how much character shows before design starts. Pricing,
  checkout and sign-up are mid, because conventional, category-fit pages won a pricing page and a shop page in
  two small 2026 comparisons.
- Character is decided in writing before code, with every slot given a value, because open slots are where the
  model's defaults return. Render rounds are spent on finish, one repair target each, at most three.
- A distinct choice that cannot be finished is shown at a quieter strength, not dropped and not shipped rough.
- On a new direction at mid or high, a fresh agent builds the same brief without the skill, and the two builds are
  compared, so "would the generic version look better?" gets a real answer.
- What a script can measure (contrast, overflow, overlap, layout shift, missing letters) is measured, because
  models find overflow and overlap close to chance. Eyes judge the job, the feeling and the first read.

## Making sure it triggers

Skills are not always picked up from their description alone. Add one line to the always-loaded instructions
(`~/.claude/CLAUDE.md`, a project's `AGENTS.md` or `CLAUDE.md`):

```
Before building, changing or reviewing anything a person will see (UI, pages, components, styling, emails), load the ui-craft skill and follow it.
```

## Requirements

Node 22+ and `chrome-headless-shell` for the browser scripts:
`npx @puppeteer/browsers install chrome-headless-shell@stable --path ~/.cache/puppeteer`. `CHROME_PATH` overrides
discovery. The scripts never launch the user's own Chrome when the headless shell is installed, and always close
the browser they started. `scan.mjs` and `deal.mjs` need no browser.

## Maintaining it

- `references/tells.md` is dated. Review it with each new model generation; tells move. The same holds for every
  claim about model behaviour in the references.
- `references/lessons.md` collects what projects and trials teach. Add to it.
- `node tests/run.mjs` runs every check against its fixture. Run it after any change to a script.
- `node scripts/fonts.mjs --refresh` rewrites the dated Google Fonts snapshot in `scripts/data/fonts.json`. Ranks
  drift by a few places between fetches.
- To test an agent's cleanup, copy `tests/preservation/*` into one temporary directory. Ask a fresh agent to use
  this skill to remove filler and decorative badges from those three screens, keeping existing terminology and
  behavior. Run `node tests/preservation.mjs <edited-directory>` from the skill folder. It checks live status,
  localized form behavior, accessible names and the untouched clean page. This fixture design draws on
  [unslop-ui's preservation tests](https://github.com/felipebasurto/unslop-ui/blob/main/evals/expect.json).
- To compare a new version with the last one, run the trial in [evals/README.md](evals/README.md). Its decision
  rule is fixed before any build.
- `VERSION` holds one integer; put each change's reason and evidence in its commit message.
