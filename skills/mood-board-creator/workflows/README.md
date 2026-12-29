# Workflow scripts

Use these only when the harness has a Workflow tool; otherwise the lead dispatches the same roles natively from
[run.md](../run.md). `build.js` sends the builder's and the critic's messages of
[roles.md](../references/roles.md), with the paths filled in; a test fails when the two texts drift apart. Every
agent names its model. `models` overrides a row, keyed `builder`, `critic`, `publisher`, and in a thorough round
`researcher`, `proposer`, `selector`, `defaultProbe`, `capture`, `distanceJudge`, `directionCritic`; a builder on
`fable` is refused. Figma runs natively; both scripts refuse it. `mode` is `normal` (default) or `thorough`.

Two things differ from the native route. A script's builders are fresh agents at each stage, so each reads its
direction's `notes.md` first. And a direction is published when its builder returns, before the lead has looked
at it; the lead looks when the stage returns.

## build.js: concepts, build, finish

The lead's own steps sit between the stages, so each is one run:

| Stage | Run it | Then the lead |
| --- | --- | --- |
| `concepts`, one variant | The first direction, to its first screen | Checks it against the bar ([run.md](../run.md), 3) |
| `concepts`, the others, with `firstChecked` | Three at a time, each published when it returns | Looks for look-alikes, writes `cut` and `ask`, assembles with `--final`, stops for the owner |
| `build` | The other screens and the board, three at a time; then one critic | Checks each finding, writes `decisions.md` ([run.md](../run.md), 7) |
| `finish` | One finishing pass per direction | Looks at old and new, sets `review_status`, assembles with `--final` |

| Arg | Req | What |
| --- | --- | --- |
| `stage` | ✓ | `concepts`, `build` or `finish` |
| `product`, `task`, `skill`, `shots` | ✓ | The product in a few words (it completes "for …" in the messages); `P`; this skill's folder; a scratch folder for screenshots |
| `target` | ✓ | `{ kind: "standalone", out, roundJson }` or `{ kind: "lab", lab, roundJson, devUrl? }` |
| `variants` | ✓ | `[{ id: "03", name, level, recipe, slot?, group?, owner? }]`. `level` is the card's Level line; `recipe` the card's recipe name, or `working` or `light`; `owner` the owner's words on the direction, for `build`. Ids keep their number across stages |
| `screens` | ✓ | `[{ n, name }]`. At `concepts`, exactly one: the first screen |
| `bar` | ✓ | `{ picks?, admired?, rejected? }`, the bar pictures; at least one |
| `imagePolicy` |  | The image policy from `PLAN.md`, in one phrase. Without it the message allows only pictures the builder renders or draws and openly licensed photographs |
| `flow` | build, finish | The links in words: "1 rows → 2; 2 Back → 1, primary → 3" |
| `firstChecked` | concepts | The id of the direction the lead already built and checked. More than one variant without it is refused |
| `ready` |  | Ids already on the page that this run does not build; default the `firstChecked` id. At `finish`, the directions with nothing to change |
| `round`, `viewport`, `platform` |  | Default 1, 390 × 844, mobile |
| `supplements`, `preBuild` |  | `{ A: "/abs/supplement.md" }` per group; `[{ group, prompt }]`, an agent that group waits for |
| `maxBuilders` |  | 1 to 3, default 3 |
| `onVariantReady` |  | A host callback `async ({ id, name, stage, result, readyIds })`. Without it, one publisher agent per returned direction runs the assembler with `--draft --ready <readyIds>` |
| `assemble`, `roundUrl`, `strips` |  | Overrides for the assembly command, the round page's URL and the compare strips' anchors |
| `done` |  | Resume hints, such as `{ build: ["01"] }`. The builder checks its files; a hint is never a pass |

A builder returns `{ summary, files, final_shots, known_issues, credits?, weakest?, best_earlier? }`; a result
without a file or a screenshot throws.

- **`concepts`** returns `{ stage, concepts: [{ id, name, slot, ok, summary, issues, shots, credits, weakest }],
  next }`. `thorough` with more than one variant adds the default probe to the queue, then one capture agent and
  one blind judge ([thorough.md](../references/thorough.md)), and returns `distance: { dir, sheets, answered,
  next }`; the lead runs the tally in `next`.
- **`build`** returns `{ stage, directions, critique: { file, verdicts: [{ id, verdict, why, lift, do_not_touch,
  broken }], directions, not_checked }, next }`. The critic must cover every id. `thorough` adds a critic per
  direction, returned under `critique.directions`. No repair follows: the lead decides first.
- **`finish`** returns one `{ id, name, ok, status, summary, issues, shots }` per direction; `status` is
  `incomplete` while it has `known_issues`.

Agent runs for six directions with a publishing callback: 6 at `concepts`, 7 at `build`, 6 at `finish`, 19 in
all. Without the callback each returned direction adds a publisher: 37.

## foundations.js: a thorough round's research, proposers and selector

A normal round has none of these agents, and the script refuses `mode: "normal"`. In a thorough round `stage` is
required. `research` runs the lanes and returns; the lead then writes the brief without cards and `strings.json`.
`directions` runs the proposers and the selector. `both` runs all of it, for a round whose brief already stands.

| Arg | Req | What |
| --- | --- | --- |
| `mode` | ✓ | `thorough` |
| `product`, `task`, `skill`, `scratch`, `sources`, `screens` | ✓ | One paragraph on the product; the process folder `P`; this skill's folder; scratch; where the sources are; `[{ n, name }]` |
| `stage` | ✓ | `research`, `directions` or `both` |
| `count` |  | Default 6, or the sum of `groups`. The selector returns `count + 2` candidates |
| `groups` |  | `[{ key, label, want, kind: "original" \| "borrowed", source?, guidance?, lenses? }]`. Quotas bind: each group gets at least `want` candidates and at least one proposer. `lenses` replaces the default lenses for its kind. A borrowed group adds a research lane on its source, and its proposers get that note |
| `notes` |  | Research note paths for `stage: "directions"`; default the notes in `P/research/` |
| `target`, `round`, `viewport`, `platform` |  | As in build.js; they only tell agents what is feasible |

Proposers: one per two candidates, three at least, six at most, each with one lens
([thorough.md](../references/thorough.md), Proposer). The script refuses a selection that is not `count + 2`
distinct ids, has more than one `standard`, lacks a slot, a recipe or a Level line, or, without `groups`, does not
hold something seen, something used and something told; with `groups`, the quotas bind instead. Returns `{ mode,
stage, brief, cards, notes, selection: { selected: [{ vid, name, slot, set, group, recipe, level }], cut } }`, or
after `research` the notes and the next step. For six directions, `both` makes 7 runs: 2 researchers, 4
proposers, 1 selector.

## Example: the first direction of a standalone round

```js
Workflow({ scriptPath: "<SK>/workflows/build.js", args: {
  stage: "concepts",
  product: "a shared-expenses app for flatmates",
  task: "<P>", skill: "<SK>", shots: "<SCR>/shots",
  target: { kind: "standalone", out: "<OUT>", roundJson: "<P>/round-1/round.json" },
  variants: [{ id: "03", name: "Kitchen ledger", slot: "near", recipe: "photograph",
    level: "The receipt on the fridge, lit by the kitchen window, that a flatmate would photograph." }],
  screens: [{ n: "2", name: "This week" }], bar: { admired: "<SCR>/bar-admired.png" },
} })
```
