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

- **Layout from the category, character from the product.** People judge a page within a moment and mark down the
  unfamiliar, so the structure stays conventional and the character replaces every default.
- **Each screen is set low, mid or high**, which fixes how much character shows. Pricing, checkout and sign-up are mid.
- **Character is decided in writing before code**, because anything left open falls back to the model's defaults.
- **Scripts measure what can be measured** (contrast, overflow, overlap, missing letters), because models find overflow
  and overlap close to chance. Eyes judge the rest.
- **A new direction is compared with a build made without the skill**, to check that it is better than the generic
  version.

The evidence for each rule, with its strength, is in [references/evidence/](references/evidence/), and the research is in
[references/research/](references/research/).

## Making sure it triggers

Skills are not always picked up from their description alone. Add this to your always-loaded instructions
(`~/.claude/CLAUDE.md`, or a project's `AGENTS.md` or `CLAUDE.md`):

```
Before building, changing or reviewing anything a person will see (UI, pages, components, styling, emails), load the ui-craft skill and follow it.
```

## Requirements

Node 22+ and `chrome-headless-shell`:

```sh
npx @puppeteer/browsers install chrome-headless-shell@stable --path ~/.cache/puppeteer
```

To use another browser, set `CHROME_PATH`. With the headless shell installed, the scripts never start your own Chrome.
`scan.mjs` and `deal.mjs` need no browser.

## Changing this skill

- Run `node tests/run.mjs` after any change to a script. It runs every check against its fixture.
- Add what projects and trials teach to `references/lessons.md`.
- Review `references/tells.md`, and every claim about model behaviour, with each new model generation.
- `node scripts/fonts.mjs --refresh` updates the Google Fonts snapshot in `scripts/data/fonts.json`.
- To compare a new version with the last one, run the trial in [evals/README.md](evals/README.md).
- To test how an agent cleans up a page:
  1. Copy `tests/preservation/*` into an empty folder.
  2. Ask a fresh agent to use this skill to remove filler and decorative badges from the three screens, keeping the
     existing terminology and behaviour.
  3. Run `node tests/preservation.mjs <folder>` from the skill folder. It checks that live status, localized forms and
     accessible names survived, and that the clean page is untouched. The fixtures draw on
     [unslop-ui's tests](https://github.com/felipebasurto/unslop-ui/blob/main/evals/expect.json).
- Bump `VERSION` with each change and give the reason and evidence in the commit message.
