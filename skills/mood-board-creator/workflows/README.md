# Workflow scripts

Use these only when the harness has a Workflow tool; otherwise the lead dispatches the same roles natively from
[run.md](../run.md). Each agent's brief is a block of paths and values plus "Read `references/roles.md`, <role>, and
follow it", so both routes share one text. Every agent names its model from the [roles.md](../references/roles.md)
Models table; `models` overrides a row, keyed `researcher`, `proposer`, `selector`, `tileBuilder`, `defaultProbe`,
`capture`, `distanceJudge`, `builder`, `roundCritic`, `directionCritic`, `repairer`, `publisher`. Figma runs
natively; both scripts refuse it. `mode` is `normal` (default; `speed` is accepted as normal) or `thorough`; any
other mode refuses before dispatch.

## foundations.js: research, then proposals and selection

`stage` is required. `research` runs the lanes and returns; the lead then writes `frame.md` and `strings.json`.
`directions` runs the proposers and the selector. `both` runs all of it, for a round whose frame already stands.

| Arg | Req | What |
| --- | --- | --- |
| `product`, `task`, `skill`, `scratch`, `sources`, `screens` | ✓ | One paragraph on the product; the process folder `P`; this skill's folder; scratch; where the sources are; `[{ n, name, wireframe? }]` |
| `stage` | ✓ | `research`, `directions` or `both` |
| `count` |  | Default 6, or the sum of `groups`. The selector returns `count + 2` candidates |
| `groups` |  | `[{ key, label, want, kind: "original" \| "borrowed", source?, guidance?, lenses? }]`. Quotas bind: each group gets at least `want` candidates and at least one proposer. `lenses` replaces the default lenses for its kind. A borrowed group adds a research lane on its source, and its proposers get that note |
| `notes` |  | Research note paths for `stage: "directions"`; default the notes in `P/research/` |
| `target`, `round`, `viewport`, `platform` |  | As in build.js; they only tell agents what is feasible |

Proposers: one per two candidates, three at least, six at most, each with one lens
([directions.md](../references/directions.md), Proposals). In round 1 without groups the script refuses a
selection that does not fill the ladder exactly ([directions.md](../references/directions.md), The ladder); with
groups, the quotas bind instead. `refreshResearch` and `finalize` are accepted, ignored and logged. Returns `{ mode,
stage, frame, brief, notes, selection: { selected: [{ vid, name, slot, group, first_line, last_line }], cut,
image_needs } }`, or after `research` the notes and the next step.

## build.js: concepts, or the full build

| Arg | Req | What |
| --- | --- | --- |
| `stage` |  | `tiles` or `complete` (default) |
| `product`, `task`, `skill`, `shots` | ✓ | One line on the product; `P`; this skill's folder; a scratch folder for screenshots |
| `target` | ✓ | `{ kind: "standalone", out, roundJson }` or `{ kind: "lab", lab, roundJson?, devUrl? }`; `tiles` needs `roundJson`, whose `"probe"` field names the probe's files |
| `variants` | ✓ | `[{ id: "03", name, slot?, group?, lines? }]`. Ids keep their number across stages |
| `screens` | ✓ | `[{ n, name, wireframe? }]`. At `tiles`, exactly one: the hero screen |
| `flow` | complete | The links in words: "1 rows → 2; 2 Back → 1, primary → 3" |
| `round`, `viewport`, `platform` |  | Default 1, 390 × 844, mobile |
| `bar` |  | `{ good: "/abs/sheet.png" }`, the quality-bar sheet |
| `images`, `supplements`, `preBuild` |  | The shared image library; `{ A: "/abs/supplement.md" }`; `[{ group, prompt }]`, an agent that group waits for |
| `maxBuilders` |  | 1 to 3, default 3 |
| `onVariantReady` |  | A host callback `async ({ id, name, stage, result, readyIds })`. Without it, one publisher agent per ready direction runs the assembler with `--draft --ready <readyIds>` |
| `assemble`, `roundUrl`, `strips`, `roundCritique` |  | Overrides for the round page the critic shoots; `roundCritique: false` gives a critic per direction instead |
| `done` |  | Resume hints, such as `{ tiles: ["01"], build: ["01"] }`. Agents check the files; a hint is never a pass |

**`tiles`**: tile builders and the default probe share the queue of three. Then one `capture` agent
([roles.md](../references/roles.md), Capture) captures the heroes, the probe and the tiles (into
`shots/tiles/vNN.png` and `probe.png`) and builds the sheets with `--round`. One `distance` agent, the blind judge,
fills `answers.json`. No critic, no publisher agent: while it runs, the lead assembles with `--draft` as each
direction's files are complete, so the owner sees it. Then the lead runs `distance.mjs tally` (the returned `next`), cuts, and
assembles the concepts page. Returns `{ stage, tiles: [{ id, name, slot, ok, summary, issues, shots }], probe,
distance: { dir, sheets, answered, next } }`.

**`complete`**: builders, at most three at a time, each published as a draft when it returns. One round critic
returns `{ complete, screenshots, verdicts: [{ id, verdict, must_fix, notes? }] }` covering every id; `thorough`
adds a direction critic each. Only nonempty `must_fix` triggers the one repair pass, and a direction under repair
leaves the ready list until its repair returns. Returns one `{ id, name, ok, status, summary, issues, shots,
repaired }` per direction; `ok: false` means unresolved `known_issues`. A missing result or screenshot throws.

Agent runs for six directions from eight candidates, with four repairs: `foundations.js` at `both` makes 7
(researchers 2, proposers 4, selector 1) and `build.js` at `tiles` 11 (tile builders 8, probe, capture, judge), 18
to the concepts stop. `complete` makes 11 (builders 6, round critic, repairers 4), or 21 without `onVariantReady`
(ten publishers): 29 or 39 in all. `thorough` adds six direction critics; its second distance check is the lead's.

## Example: the concepts stage of a standalone round

```js
Workflow({ scriptPath: "<SK>/workflows/build.js", args: {
  stage: "tiles",
  product: "A shared-expenses app for flatmates; the key number is who owes what this week",
  task: "<P>", skill: "<SK>", shots: "<SCR>/shots",
  target: { kind: "standalone", out: "<OUT>", roundJson: "<P>/round-1/round.json" },
  variants: [{ id: "01", name: "Kitchen ledger", slot: "standard" }, /* … eight in all */],
  screens: [{ n: "2", name: "This week" }], bar: { good: "<SCR>/quality-bar.png" },
} })
```
