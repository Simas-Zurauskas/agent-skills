# The standalone target

A folder of static HTML that opens from disk (`file://`) and from any static host, with no build step and no
server. The round page needs its script, `moodboard.js`: without it no phone loads.

## Layout

```
<OUT>/
  index.html                  opens the latest round (the assembler writes it)
  assets/                     moodboard.css, moodboard.js, phone.js, copied by the assembler when missing
  img/                        the shared image library, with CREDITS.json
  round-01/
    index.html                the round page (assembled): progress, cover, directions, compare strips, round tabs, credits
    cover.html                the cover (you write it from templates/cover.html)
    preview-v03.html          a builder's preview (generated)
    v01/
      head.html, style.css    font and icon-font links; everything visual, scoped to .r1-v01
      board.html, screen-N.html  the tile (the board at build) and one file per declared screen
```

## The variant contract (round R, variant NN, class `rR-vNN`)

The round page loads every variant's stylesheet at once, so one unscoped rule restyles all of them.

- **`style.css`**: every selector starts with `.rR-vNN`; keyframes are named `rR-vNN-*`; no `@import` or
  `@font-face` (fonts go in `head.html` and the screens' `<head>`); no `:root`, `html` or bare `body`.
- **Screens** start from `templates/screen.html`: the declared canvas (390 × 844 unless `round.json` sets
  `"viewport"`); `<title>R{R} V{NN} · <Screen></title>`, which becomes the caption; `<body class="rR-vNN"
  style="margin:0">`; a status bar only on a phone platform; `../../assets/phone.js` last; images as
  `src="../../img/<file>"`. Links follow the round's flow (`href="screen-2.html"`); everything else is `href="#"`
  or `<button aria-pressed="false">`, and an icon-only control gets an `aria-label`.
- **Icons are the card's choice**, one family per direction: inline SVG, an icon font linked in `head.html`, or
  Lucide (its two script lines are in the screen template's comment). One icon family across six directions is
  an axis they all share.
- **`board.html`** is one root element, `<div class="mb-board rR-vNN board" style="width:1286px">`: three 402 px
  devices and two 40 px gaps, so it sits above the phones. It is static (no links or buttons) and styled under
  `.rR-vNN.board`. Write its `src`s relative to the variant folder (`../../img/x.webp`); the assembler rewrites
  them. Block order: [directions.md](../references/directions.md), The tile and the board.

## The concepts stage

`P/round-R/round.json` at concepts (`"slots"` and `"probe"` feed `distance.mjs --round`; `"review_status"` comes
after the critique):

```json
{ "out": "/abs/OUT", "round": 1, "stage": "concepts", "project": "Larder",
  "variants": { "01": "Kitchen ledger", "02": "Shelf life" },
  "slots": { "01": "standard", "02": "near" },
  "screens": [["2", "Today", "compare-today"]], "content_specs": "strings.json",
  "probe": { "screen": "/abs/P/round-1/probe/screen-2.html", "tile": "/abs/P/round-1/probe/tile.html" } }
```

Each candidate has `head.html`, `style.css`, its tile in `board.html` and the hero screen under its final file
name. The page says these are concepts, labels every section Concept, puts the "All concepts" hero strip right
after the cover, and shows each tile above its one phone. At build, `"stage": "build"` declares the survivors
([run.md](../run.md), 4 Build) and all screens.

Credits: [images.md](../references/images.md), Credits, enforced by `check-standalone.py` and `--final`.

## Commands

```sh
# a builder's preview of one variant (its board and phones); re-run after changes
python3 <SK>/scripts/assemble-standalone.py <P>/round-R/round.json --preview 03
node <SK>/scripts/page-shot.mjs file://<OUT>/round-01/preview-v03.html shots/v03-preview.png 1600 1800 --settle 2000

# the round page: --draft --ready 01,03 publishes the lead's ready ids; --final refuses missing work
python3 <SK>/scripts/assemble-standalone.py <P>/round-R/round.json --draft --ready 01,03 --keep-previews
python3 <SK>/scripts/assemble-standalone.py <P>/round-R/round.json --final
python3 <SK>/scripts/check-standalone.py <P>/round-R/round.json [--draft|--final]  # files, scope, links, credits, stale previews
```

Captures, UC `check.mjs`, desktop canvases and when to publish: [run.md](../run.md), Commands. The checker's flow
is `"flow"` (`[]` means none), else 1 → 2 → … → 1; one declared screen has no flow.

## How the page behaves

- Phones load when they come within 1200 px of the viewport. Chromium ignores `loading="lazy"` on `file://`
  ("Only http:// or https:// URLs are eligible for lazy loading", its source as quoted in MDN's compatibility
  tracker, read 2026-12-12) `[vendor]`, and a 60-phone page loaded all 60 at once in one local test
  `[measured]`. Safari was not tested. A page capture shows only the phones near where it scrolled: use
  `--scroll-to` and a settle time.
- Assembling a new round rewrites the round tabs on every earlier round's page; the page closes with the credits
  list for the images in use. A board and its phones zoom down together below about 1370 px of width.
- Over a phone, the wheel scrolls the page (`phone.js` forwards it); Alt and the wheel scroll the phone. A mouse
  drag scrolls inside the phone. A phone's caption opens that screen alone, full size.
- Screens wider than 600 px (`"viewport": {"width": 1366, "height": 900}`) stack and compare in pairs.

## Sharing

The process folder (`P`: research, frame, brief, each direction's `notes.md`, cut candidates) lives outside `OUT`, a
sibling `<OUT>-process/` by default, so zipping or uploading `OUT/` never ships it. Relative paths keep working on
any static host. Hotlinked stock photos need a network connection, so a zipped folder opened offline shows them
empty; say so in the handoff. Generated and owner images are local and always show.
