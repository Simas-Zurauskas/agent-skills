# A thorough round

Only for `thorough`: when the owner asks for it, or for more than eight directions, where one lead writing
every card drifts into sameness. Everything in [run.md](../run.md) still holds. This file lists what is added
and the agents that do it. Marks as in [directions.md](directions.md).

What it costs: for six directions, 2 researchers, 4 proposers, 1 selector, 1 probe, 1 capture agent, 1 judge
and 6 direction critics, 16 runs on top of the normal round, and two spare concepts built. It has not been
shown to make a round look better: in the rounds this skill was written from, the round with four proposers and
the longest brief was called noisy, and rounds written by one lead were picked. `[practice]` It does give more
distinct cards.

| Step of run.md | Added |
| --- | --- |
| 1 Look | Two researchers, one per lane. Their notes go in `P/research/` |
| 2 Brief and cards | The lead writes the brief without cards. Proposers write candidate cards from it. The lead, or a selector under the Workflow scripts, picks count + 2 and writes them to `P/round-R/cards/` |
| 3 The first direction, 4 The other concepts | The first-direction check still runs. All count + 2 candidates are built, plus the default probe. Then a capture agent, the distance judge and `distance.mjs tally` |
| 6 Critique | A critic per direction after the round critic, and a second `distance.mjs` run on the new screens |

Models: researcher, capture and distance judge `sonnet`; proposer, selector, default probe and direction
critic `opus`. Every agent follows [roles.md](roles.md), Rules for every role.

## Researcher

- **Gets:** one lane, the product's sources, the round's screens, the note path.
- **Reads:** the sources, and the web where a decision needs a current fact. Primary sources first.
- **Makes:** one note.
  - *Product and content lane:* who uses the product, where (locale, currency, spelling) and what they use now;
    five to seven product truths, each with the real thing it could put on screen; the content each declared
    screen needs, as draft strings. Anything not in the sources is marked "proposed".
  - *Category lane:* the category's two or three camps in concrete objects; its usual first screen, as the
    `standard` slot's starting point; what its best apps show that the rest do not; real screens for the bar
    images, each with what makes it good.
- **Returns:** the note path and the findings that change a decision. Every finding names its source.

## Proposer

One proposer per two candidates, three at least and six at most (four for six directions), each in its own
context, in parallel. Each covers one lens, so no single agent invents the round from one mental model. In a
proposal-stage test on two briefs (2026-12-12), proposers split by lens gave more distinct structures than
proposers given dealt hands, ordinary personas and verbalized sampling, which won 14 of 33 blind comparisons.
`[practice]` That test used older lenses; the ones below follow the set rule and are untested.

- **Gets:** the brief, its group, one lens, the canvas; in a borrowed group, the research note on its source.
  No screenshots, no earlier rounds, no other proposals.
- **Reads:** [directions.md](directions.md), all but the brief template, and `<UC>/references/range.md`.
- **Lenses,** in proposer order (a fifth or sixth starts again; a group's own `lenses` replace them):
  1. something seen: an object, a room or a place this product can show;
  2. something used: a changing number, a working screen or a dataset of this product;
  3. something told: somebody's work, a character, a thing to handle or a drawn world;
  4. the category's usual screen raised to the bar, and what its best apps show that the rest do not.
  A borrowed group's lenses: the facets research found most characteristic; those it found least used; one
  facet pushed to its extreme.
- **Makes:** nothing on disk.
- **Returns:** three cards in the card template, each inside its lens, each from a different product truth, and
  each buildable as a first screen.

## Selector

Under the Workflow scripts only; natively the lead selects.

- **Gets:** the brief, the category note, every proposer's return, the count N.
- **Reads:** [directions.md](directions.md), all but the brief template.
- **Does:** strikes any card that falls in a trap of directions.md, cannot do the job, needs material the
  product does not have or breaks an owner constraint. Writes the `standard` card from the category note. Then
  fills N + 2 places, each time adding the card that differs most from those chosen in carrier, kind of look
  and composition, until the set rule holds. It merges nothing: a merge before the owner has seen anything is a
  hybrid with no idea behind it. It runs `node <UC>/scripts/fonts.mjs "Family"` for each face.
- **Makes:** `P/round-R/cards/vNN.md`, one per selected card.
- **Returns:** the N + 2 ids (`01`, `02` …), each with its name, its slot, which of `seen`, `used` or `told`
  it is, its recipe and its Level line, and the cut cards with one line each.

## Default probe

Shows what the build model makes for this content with no design help, so the distance check can see which
candidates sit on it.

- **Gets:** the first screen's strings from `P/round-R/strings.json`, the canvas, and its two output paths,
  which `round.json` declares as `"probe": {"screen": …, "tile": …}`. It loads no design skill and reads no
  brief or card.
- **Makes,** in one pass: the screen, then a tile of the same content (one root
  `<div class="tile">` as wide as the other tiles, the blocks of The tile below, the name block reading
  "Default"), each one self-contained HTML file.
- **Returns:** the two paths.

## The tile, for the distance check

In a thorough round every tile keeps one block order, so that tiles differ in style and not in layout: the name
block (name, slot, carrier, kind) in one element marked `data-distance-hide`, which the capture hides; the idea;
the palette swatches; the type on real strings; the cost.

## Capture

- **Gets:** every first screen's URL and id, every tile preview's URL, `round.json`'s path, the folder for tile
  captures and `P/round-R/distance/`.
- **Makes:** one `<UC>/scripts/check.mjs --quick --out P/round-R/distance/check` run over every first screen and
  the probe's screen; each tile clipped to its root with the name block hidden, as `vNN.png`, the probe's as
  `probe.png`; then `distance.mjs sheets --from-check` with `--round` and `--tiles` (Commands below). It changes
  no design file.
- **Returns:** the number of sheets written and any problem (a failed capture, a missing tile).

## Distance judge

- **Gets:** the `structure/` and `style/` sheet folders and the path of the empty `answers.json`. Never the
  folder above them, the ids behind the letters, names, slots or cards.
- **Makes:** `answers.json`, filled: for each sheet, the two letters closest to the reference on top. On a
  structure sheet: closest in where regions sit, their size, how they are grouped and contained. On a style
  sheet: closest in colour, type, surface and imagery, ignoring layout.
- **Returns:** the number of sheets answered. It compares; it does not score, rank or say which is better.

## The distance check

Two passes over the concepts, judged as lineups:

- **Structure:** each first screen's text-masked capture, `mask-<w>.png` from UC `check.mjs --out`, in greyscale.
- **Style:** each tile's capture, clipped to the tile. The probe writes a tile too, so no image stands out.

A recolour of one skeleton differs in style only, and whole-screenshot embeddings told a recolour from a
structural change barely above chance (Design Creativity Bench). `[measured]` Each sheet shows one reference on
top and every other item under a letter, twice in different shuffles; `tally` counts a pick only when both
shuffles agree. In that benchmark a model choosing which of two pairs was more distinct matched the pooled human
label on 88.5% of 78 cases, where three human reviewers agreed with each other 85% of the time; as a graded
score it plateaued or reversed on 3 of 18 edit ladders. `[measured]` The lineup is derived from that pairwise
question and is not validated itself. `[practice]`

```sh
# items.json: [{ "id": "03", "slot": "mid", "structure": "…/mask-390.png", "style": "…/tile.png" }, { "id": "probe", … }]
node <SK>/scripts/distance.mjs sheets --items items.json --out <P>/round-R/distance [--seed WORD]
node <SK>/scripts/distance.mjs sheets --from-check REPORT.json --round <P>/round-R/round.json --match 'v(\d+)/screen-2' --tiles TILEDIR --out DIR
node <SK>/scripts/distance.mjs tally --dir <P>/round-R/distance [--json]   # exits 1 while a sheet is unanswered
# Tiles: page-shot.mjs on each preview with "selector":".r1-v01" (the probe's: ".tile"), "clip":true, "hide":"[data-distance-hide]"
```

`tally` prints nearest neighbours per pass and three lists. They are leads: look at both renders before acting.

- **Siblings** (nearest to each other on both passes): keep the one that fits the set and fails fewer checks. Cut
  the other or, with no spare left, send it back once with what to change and how far.
- **Same structure:** expected between `standard` and `near`. A `mid` or `far` candidate that shares structure
  with another is cut or reworked.
- **Near the probe** on both passes: cut. The `standard` slot may sit near the probe in structure, never in
  style.
- **Fewer than N distinct:** build fewer and say so.

A cut candidate gets one line under `"cut"` in `round.json`; its files move to `P/round-R/cut/vNN/`.

## Direction critic

One per direction, fresh, after the round critic. It gets the critic's message from [roles.md](roles.md) for
its one direction, plus that direction's card and the round critique. It writes
`P/round-R/vNN/critique.md` and returns the same five parts. The lead reads both critiques before deciding.
