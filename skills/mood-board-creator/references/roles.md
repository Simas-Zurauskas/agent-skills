# Roles

One section per agent in a round. The lead briefs each agent with the paths and values its section needs and
tells it to read this file's Rules for every role and its own section. Both routes use these texts: the lead's
native dispatch and the Workflow scripts. `UC` is the ui-craft folder, `SK` this skill, `P` the process folder,
`R` the round.

## Models

| Role | Model (Claude Code alias) | Effort |
| --- | --- | --- |
| Lead | The session's model | — |
| Researcher, capture, distance judge | `sonnet` | Default |
| Publisher (Workflow scripts only; natively the lead publishes) | `sonnet` | Default |
| Proposer, selector, default probe, critics, repairer | `opus` | Default |
| Tile builder | `opus` | High |
| Builder | `opus` | High |

In another harness, use its nearest equivalent and write the mapping in `P/PLAN.md`. The owner may override any
row; record the override in `P/PLAN.md`. Set effort where the harness allows it per agent.

## Rules for every role

- Write only the files your brief names.
- Never start, stop or restart a server. If one is down, report it and do what you can without it.
- Render and look before you report. A check you did not run is reported as not run.
- Return your files, screenshot paths, check results and `known_issues`. `known_issues` lists unresolved
  defects, not prototype limits or later-stage notes.
- Start no agents of your own.

## Researcher

- **Gets:** one lane, the product's sources, the round's screens, the note path.
- **Reads:** the sources, and the web where a decision needs a current fact. Primary sources first.
- **Makes:** one note.
  - *Product and content lane:* who uses the product, where (locale, currency, spelling) and what they use now;
    five to seven product truths; the content each declared screen needs, as draft strings. Anything not in
    the sources is marked "proposed".
  - *Category lane:* the category's two or three camps in concrete objects; its default build and predictable
    opposites; the usual hero screen of the category, as the `standard` slot's starting point; the apps for the
    quality bar, each with what makes it good, within [SKILL.md](../SKILL.md), Rules that hold.
- **Done when:** every finding names its source.
- **Returns:** the note path and the findings that change a decision.

## Proposer

- **Gets:** `P/frame.md`, its group, one lens, the canvas; in a borrowed group, the research note on its source.
- **Reads:** [directions.md](directions.md), The ladder, Proposals, The card and Off the table, and what Off the
  table cites.
- **Makes:** nothing on disk.
- **Done when:** three cards follow directions.md, Proposals, each inside its lens, with its slot, and a hero
  screen could be built from each.
- **Returns:** the three cards.

## Selector

Under the Workflow scripts only; on the native route the lead selects.

- **Gets:** `P/frame.md`, the category note, every proposer's return, the count N.
- **Reads:** [directions.md](directions.md), The ladder, Selection and The card.
- **Makes:** `P/round-R/brief.md`.
- **Done when:** N + 2 cards fill the ladder, each face has passed `fonts.mjs`, and every cut card has its line.
- **Returns:** the N + 2 ids (`01`, `02` …) with their slots and names, and the cut list.

## Default probe

Shows what the build model makes for this content with no design help, so the distance check can see which
candidates sit on it.

- **Gets:** the hero screen's strings from `P/round-R/strings.json`, the canvas, and its two output paths, which
  `round.json` declares as `"probe": {"screen": …, "tile": …}`. Load no design skill.
- **Reads:** [directions.md](directions.md), The tile and the board, for the tile's blocks only; not the frame,
  the brief or any card.
- **Makes,** in one pass: the hero screen, then a tile of the same content (one root `<div class="tile"
  style="width:1286px">`, the blocks in that order, the name block reading "Default"), each one self-contained
  HTML file.
- **Done when:** both files exist and the screen shows every string.
- **Returns:** the two paths.

## Tile builder

- **Gets:** its card (`### VNN · Name` in `P/round-R/brief.md`), `P/frame.md`, `P/round-R/strings.json`, the
  quality-bar sheet, its target guide's variant contract, its file paths, the canvas, and its preview command
  and URL.
- **Reads:** its card and those files, not other cards. `<UC>/SKILL.md` and the ui-craft topic files its card
  touches, for judgement only: it does not propose directions, make a control build or start a reviewer, and it
  writes no `DESIGN.md`. The round does each of those once for every direction.
- **Makes,** in this order:
  1. the card's outstanding visual, alone and at full size, rendered and improved at least five times (light,
     material, crop, detail) until it could be a cover image. If five honest tries fail, change how it is made;
  2. the hero screen around it, with its colours and light direction taken from it, and the tokens in its
     stylesheet;
  3. the tile ([directions.md](directions.md), The tile and the board);
  4. `P/round-R/vNN/notes.md`, outside the output so it never ships: the decisions taken, the tokens, and what
     the other two screens should do.
- **Done when:** it has run the screen capture with `--verify --strings` and UC `check.mjs --quick` on the hero
  ([run.md](../run.md), Commands), built its preview and captured it, opened every screenshot, and worked
  through at least two look-and-rework passes. On each pass it puts its screenshot beside the quality-bar sheet,
  goes down [directions.md](directions.md), The bar, names the weakest row and reworks that, then fixes defects.
- **Returns:** files, screenshot paths, the check results, `known_issues`.

## Capture

- **Gets:** every hero screen's URL and id, every tile preview's URL, `round.json`'s path (its `"probe"` field
  names the probe's screen and tile), the folder for tile captures and `P/round-R/distance/`.
- **Reads:** [run.md](../run.md), Commands: ui-craft check, Tiles, Distance.
- **Makes:** one UC `check.mjs --quick --out P/round-R/distance/check` run over every hero and the probe's screen;
  each tile clipped to its root, name block hidden, as `vNN.png`, the probe's as `probe.png`; then
  `distance.mjs sheets --from-check` with `--round` and `--tiles`. It changes no design file.
- **Done when:** the sheets, `key.json` and an empty `answers.json` exist.
- **Returns:** the number of sheets written and any problem (a failed capture, a missing tile).

## Distance judge

- **Gets:** the `structure/` and `style/` sheet folders and the path of the empty `answers.json`. Never the
  folder above them, the ids behind the letters, names, slots or cards.
- **Reads:** each sheet image.
- **Makes:** `answers.json`, filled: for each sheet, the two letters closest to the reference on top.
  - On a structure sheet: closest in where regions sit, their size, how they are grouped and contained.
  - On a style sheet: closest in colour, type, surface and imagery. Ignore layout.
- **Done when:** every sheet has two letters.
- **Returns:** the number of sheets answered. The lead runs `distance.mjs tally`.

It compares; it does not score, rank or say which direction is better.

## Builder

- **Gets:** what the tile builder got, plus its direction's `notes.md`, the tile and hero screenshots, and every
  screen's paths.
- **Reads:** as the tile builder. When it is a fresh agent, `notes.md` first.
- **Makes:** the other screens and the full board ([directions.md](directions.md), The tile and the board),
  keeping the hero screen's decisions; then updates `notes.md`.
- **Done when:** the same checks and the same two look-and-rework passes have run on every screen and the board, and
  the board claims only what the screens show.
- **Returns:** files, screenshot paths, the check results, `known_issues`.

## Round critic

A fresh agent that built nothing in the round.

- **Gets** a packet, in this order: the quality-bar sheet, the brief, `P/frame.md`, `P/round-R/strings.json`, every screen's and
  board's screenshot, the structure masks, every screen's `file://` URL to operate, then the check output last.
  No build history and no builder's opinion of its own work.
- **Reads:** `<UC>/references/review.md`, and follows its order of work for an independent reviewer.
- **Judges the bar first.** Before reading any check output it looks at every direction beside the quality-bar
  sheet and the others, at thumbnail and full size, and gives each one verdict: `at the bar`, `flat`, `cheap`,
  `noisy`, `generic` or `look-alike`, with the row of [directions.md](directions.md), The bar, it fails on, what
  you can see that shows it, and two to six changes that would lift it (structure, light, the visual, scale,
  composition; not "add decoration"), and what already works and must survive the rework. Flat or cheap is a finding of the first rank, even when every check passes.
- **Then looks for,** beyond what review.md lists:
  - the same content in every direction;
  - each board true to its screens;
  - for each new screen, the nearest pair, with one verdict: different structure, same structure with different
    style, or siblings;
  - a breach of [SKILL.md](../SKILL.md), Rules that hold, on AI companies' product looks;
  - any direction that is its card in name only.
- **Makes:** `P/round-R/critique.md`. Each finding names the evidence, the direction and screen, the
  consequence and the change. A taste of the critic's own that fails no row of the bar is left out.
- **Done when:** every direction and every screen has been looked at. A direction at the bar may have no
  findings.
- **Returns:** the findings, and what it could not check. It picks no winner and gives no scores.

## Direction critic

In `thorough` rounds only, one per direction, fresh.

- **Gets:** the round critic's packet for its one direction, plus its card.
- **Reads:** `<UC>/references/review.md`, as the round critic.
- **Makes:** nothing on disk; the lead adds its findings to `P/round-R/critique.md`.
- **Done when and Returns:** as the round critic.

## Repairer

- **Gets:** the quality-bar sheet, the findings the lead accepted for one direction, that direction's files and `notes.md`.
- **Reads:** its card, [directions.md](directions.md), The bar, and those findings. For a defect it changes nothing
  else. For a verdict below the bar it reworks the screen as far as the finding needs, new visual included.
- **Makes:** the repairs, then new captures and checks of every screen it touched.
- **Done when:** each accepted finding is fixed or reported open, and the old and new screenshots side by side
  show a plain improvement.
- **Returns:** what changed per finding, the new screenshot paths, `known_issues`.
