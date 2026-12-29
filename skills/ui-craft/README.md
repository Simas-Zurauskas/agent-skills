# ui-craft

Design judgement for any visual work an agent does: building or changing UI, setting a visual direction, reviewing
how something looks. The aim is output that belongs to the product and looks finished, not the average models
produce by default.

The agent entrypoint is [SKILL.md](SKILL.md). It sizes the task and reads only the references it needs.

| Request | What happens |
| --- | --- |
| any UI task (automatic) | Sized to the task: a small change gets the system's tokens, the floor and one rendered look; a new screen gets the full loop, with a picture where its job gives it one |
| `ui-craft direct` | New visual direction: the brief, the subject's world, the carrier, one direction (or several when someone asks for options), a written contract in `DESIGN.md`, then the build |
| `ui-craft review [target]` | Critique of rendered UI: a verdict against the bar, what would lift it, then defects with evidence and the smallest fix; no changes unless asked |
| `ui-craft check <url-or-file>` | Runs `scripts/check.mjs`: screenshots at phone and desktop width, floor failures, tells, style inventory, width sweep, forced colours, reduced motion and dark mode |

| Script | What it does |
| --- | --- |
| `scripts/check.mjs` | Renders a page and reports floor failures, tells and an inventory; `--prev` compares with the last round |
| `scripts/act.mjs` | Operates a page (click, type, keys, hover, zoom, screenshots) so states that need interaction can be checked |
| `scripts/motion.mjs` | Captures load and one interaction as frames, and lists what animates |
| `scripts/fonts.mjs` | Checks a candidate face: popularity rank, weights, and whether it has the language's letters |
| `scripts/scan.mjs` | Reports a project's design context and whether its look is an untouched library default |
| `scripts/email.mjs` | Static checks of an HTML email |
| `scripts/deal.mjs` | Deals starting constraints, only when someone asks for a dealt hand |
| `scripts/studio/` | Makes and measures pictures: rendered stills and films, licensed photographs, a palette from a picture, text contrast over one. Commands are in `references/visual.md` and the recipes |

## Why it is built this way

The research is in [references/research/](references/research/): notes from 2026-11 and 2026-12, and a 2026-12 study
of kept and rejected designs. The evidence for each rule, with its strength, is in
[references/evidence/](references/evidence/). In short:

- Each screen has controls and a subject. Controls follow the category and stay plain, because people mark down the
  unfamiliar within a moment. The richness goes into the subject, and how much picture a screen gets depends on its
  job: none on a table, about a third of a home screen, up to all of an arrival screen.
- A new direction starts from a carrier, one real thing the first screen is made of, chosen before any style. Kept
  and rejected designs used the same fonts, shadows and textures; the kept ones had one such thing, and took colour
  and light from it.
- The picture is made first and the screen is built around it. The render is raised against the six rows of
  `references/bar.md`, then repaired one target a round, then finished. No fix removes the picture, the light or the
  depth.
- The list of generated-design habits is a check after the first render, never the brief: rounds briefed with bans
  came back bare.
- On a new direction, a fresh agent builds the same brief without the skill, so "would the generic version look
  better?" gets a real answer.
- What a script can measure (contrast, overflow, overlap, layout shift, missing letters) is measured, because models
  find overflow and overlap close to chance. Eyes judge the job, the feeling and the bar.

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
`scan.mjs` and `deal.mjs` need no browser. Each studio script names what it needs.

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
