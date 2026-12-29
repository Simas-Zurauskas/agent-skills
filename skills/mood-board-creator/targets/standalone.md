# The standalone target

A folder of static HTML that opens from disk (`file://`) and from any static host, with no build step and no
server. The round page needs its script, `moodboard.js`: without it no phone loads.

## Layout

```
<OUT>/
  index.html                  opens the latest round (the assembler writes it)
  assets/                     moodboard.css, moodboard.js, phone.js, copied by the assembler when missing
  img/                        the shared image library; rR-vNN-* are a direction's own pictures
  round-01/
    index.html                the round page (assembled): overview, directions, compare strips, round menu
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
  or `<button aria-pressed="false">`, and an icon-only control gets an `aria-label`. To keep text one press away use
  `<details>`, `popovertarget` or a labelled checkbox; a link to another screen does not count.
- **Pictures.** A builder writes its direction's own pictures and films as `img/rR-vNN-*`;
  only the lead writes other files in `img/`. A live picture's script and
  the files it loads sit in the variant folder, with a still under it.
- **Icons are the card's choice**, one family per direction: inline SVG, an icon font linked in `head.html`, or
  Lucide (its two script lines are in the screen template's comment). One icon family across six directions is
  an axis they all share.
- **`board.html`** is one root element, `<div class="mb-board rR-vNN board" style="width:1286px">`, as wide as its
  screens: 1286 px for three phones, the screen's width plus 4 px for a desktop one. It is static (no links or buttons) and styled under
  `.rR-vNN.board`. Write its `src`s relative to the variant folder (`../../img/x.webp`); the assembler rewrites
  them. Block order: [directions.md](../references/directions.md), The tile and the board.

## The overview

Both assemblers open the page with one panel, so the owner sees where the round stands before any design: the
steps, every direction with a small picture, its state and links to its parts, how to read the page, what to
answer. It is written from two files, never by hand.

- **`P/round-R/PROGRESS.md`**: `Now: <one sentence>`, then one line per step, `- <step>: done | in progress |
  next. <files>`. Any other state is refused; say more in `Now:`. The files stay off the page.
- **`round.json`**, all optional:

```json
"about": { "01": { "idea": "Opens on the shelf, not on a list.", "cost": "needs a photo of every item.",
                   "shot": "shots/v01-s1-small.jpg" } },
"state": { "02": "Being redrawn" },
"cut": ["Pantry door: the same picture and layout as 02"],
"ask": ["For each direction: keep, push or kill."]
```

`idea` is one sentence on what the owner will see, `cost` its real weak point. `shot` is the `-small.jpg` that
`screen-shot.mjs` saves of the first screen, relative to `round.json`. `state` replaces the page's own word for a
direction ("Ready to look at", "Being made now", "Not started", "Draft, still being checked"). `"ready": ["01"]` names
the directions the lead has looked at (`--ready` overrides it) and `"making": ["02"]` those whose builder is at work.
One being made whose first screen exists shows it live beside its name, with a link, marked unfinished. Write all of it for
someone who has not read the cards: no slot names, no carrier, no step numbers.

## The concepts stage

`P/round-R/round.json` at concepts (`"review_status"` comes after the critique; a `thorough` round adds
`"probe": { "screen": "/abs/…/screen-2.html", "tile": "/abs/…/tile.html" }`, which `distance.mjs --round` reads
with `"slots"`):

```json
{ "out": "/abs/OUT", "round": 1, "stage": "concepts", "project": "Larder",
  "variants": { "01": "Kitchen ledger", "02": "Shelf life" },
  "slots": { "01": "standard", "02": "near" },
  "screens": [["2", "Today", "compare-today"]], "content_specs": "strings.json" }
```

`strings.json` beside it: `{ "2": { "show": ["Today", "4 to use up"], "rest": ["Add to list", "…"] } }`
([run.md](../run.md), 1 Look).

Each direction has `head.html`, `style.css`, its tile in `board.html` and its first screen under that screen's
final file name. The page says these are concepts, labels every section Concept, puts the "All concepts" strip
right after the overview, and shows each tile above its one phone. At build, `"stage": "build"` declares the
survivors ([run.md](../run.md), 5 Build) and all screens.

## Commands

```sh
# a builder's preview of one variant (its board and phones); re-run after changes
python3 <SK>/scripts/assemble-standalone.py <P>/round-R/round.json --preview 03
node <SK>/scripts/page-shot.mjs file://<OUT>/round-01/preview-v03.html shots/v03-preview.png 1600 1800 --settle 2000

# the round page: --draft --ready 01,03 publishes the lead's ready ids; --final refuses missing work
python3 <SK>/scripts/assemble-standalone.py <P>/round-R/round.json --draft --ready 01,03 --keep-previews
python3 <SK>/scripts/assemble-standalone.py <P>/round-R/round.json --final
python3 <SK>/scripts/check-standalone.py <P>/round-R/round.json [--draft|--final]  # files, scope, links, stale previews
```

Captures, UC `check.mjs`, desktop canvases and when to publish: [run.md](../run.md), Commands. The checker's flow
is `"flow"` (`[]` means none), else 1 → 2 → … → 1; one declared screen has no flow.

## How the page behaves

- Phones load when they come within 1200 px of the viewport. Chromium ignores `loading="lazy"` on `file://`
  ("Only http:// or https:// URLs are eligible for lazy loading", its source as quoted in MDN's compatibility
  tracker, read 2026-12-12) `[vendor]`, and a 60-phone page loaded all 60 at once in one local test
  `[measured]`. Safari was not tested. A page capture shows only the phones near where it scrolled: use
  `--scroll-to` and a settle time.
- Assembling a new round rewrites the round menu on every earlier round's page. The overview, boards, screens and strips share one column, which gets smaller in
  steps with the window. A folder from an older version keeps its old `assets/`: delete them before assembling.
- A screen that scrolls has one small sign beside its name, a mouse in a chip, and a scrollbar; one that fits its
  frame says nothing. No direction's head sticks to the top while the page scrolls. The wheel moves the page until a screen is clicked, then that screen until the pointer leaves. A mouse
  drag, or Alt and the wheel, always scrolls the screen. Its name opens it alone, full size.
- Screens wider than 600 px (`"viewport": {"width": 1366, "height": 900}`) stack and compare in pairs.

## Sharing

The process folder (`P`: plan, brief, cards, each direction's `notes.md`, cut directions) lives outside `OUT`, a
sibling `<OUT>-process/` by default, so zipping or uploading `OUT/` never ships it. Relative paths keep working on
any static host. Hotlinked stock photos need a network connection, so a zipped folder opened offline shows them
empty; say so in the handoff. Rendered, generated and owner images are local and always show.
