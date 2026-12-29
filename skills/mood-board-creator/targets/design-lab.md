# The Design Lab target

Use this target when it is named (`design-lab`, alias `lab`) or when the product workspace has exactly one
Design Lab and nothing names another destination. Otherwise use [standalone.md](standalone.md).

**The lab explains itself.** Read its `AGENTS.md` (`CLAUDE.md` in older labs) first, and give its path to every
agent that writes in the lab. Follow it for everything about the lab: commands, servers, links, toggles, icons,
devices, theme modes, and what may be edited. This guide holds only what a round adds. Where the two disagree
about how the lab works, the lab is right: follow it and report the difference.

A round changes files in `src/explorations/` only, never the workbench (`src/_lab/`, `scripts/`). Start it with
the lab's own `yarn new round`, where it has one: it adds the round to the menu and the redirect to it. Otherwise add
the round to `parts/rounds.html` and point `index.html` at the new round by hand.

## 1. Is the lab ready for rounds?

```sh
ls <LAB>/src/_lab/sheet/sheet.js <LAB>/src/_lab/shell/controls.html && grep -q 'round-' <LAB>/package.json && echo "rounds"
ls <LAB>/src/_lab/sheet/round.css && { ls <LAB>/src/_lab/frame/frame.js || ls <LAB>/src/_lab/sheet/frames.js; } && echo "frames"
```

- **Both words:** go to section 3.
- **"rounds" only:** the round works, and its page has the overview, the labels and one column width, written into
  the page itself. The live screens do not say which of them scroll, and a desktop screen has no browser window around it. Offer the owner
  section 2, and install it only when they agree: it changes their workbench.
- **Neither:** the lab is older than rounds. Use the standalone target for this round, and tell the owner, and offer
  a newer lab.

## 2. Add the round page to a lab

`round.css` is the one layout every round page uses, so all rounds look the same and change together. Three more
files say what a live screen is: a browser window around a desktop screen, and on one that scrolls a small mouse sign
beside its name and a scrollbar to drag. Until a screen is clicked the wheel moves the page. Nothing sticks to the
top while the page scrolls, and no label counts screens.

| File in the lab | Edit |
| --- | --- |
| `src/_lab/sheet/frames.js`, `src/_lab/sheet/frames.css`, `src/_lab/screen/extent.js` | copy from this skill's `targets/design-lab/frames/` |
| `src/_lab/sheet/round.css` | copy `targets/round.css` |
| `src/_lab/sheet/sheet.html` | load `frames.js` before `sheet.js` |
| `src/_lab/screen/chrome.html` | load `extent.js` before `bridge.js` |
| `src/_lab/lab.css` | import `sheet/frames.css`, then `sheet/round.css`, after `sheet/sheet.css` |
| `src/_lab/core/lab.js` | add `sheet:extent`, `sheet:press`, `sheet:inside` and `sheet:to` to the message types |
| `src/_lab/README.md` | the four files in its map |

Copy the way each file loads its neighbours. Then run every check the lab has, open a round page, and try it: the
wheel over a screen moves the page; after a click it scrolls the screen; when the pointer leaves, the page has it
back; the scrollbar drags.

## 3. The variant contract (round R, variant NN, prefix `rR-vNN`)

| File | Rules |
| --- | --- |
| `src/explorations/parts/rR-vNN-head.html` | `<link rel="stylesheet" href="rR-vNN.css">`, plus font links only when the faces need them (`templates/head.html`). Screens, the preview and the round page include it, so one file owns the variant's fonts. |
| `src/explorations/rR-vNN.css` | Every selector under `.rR-vNN`; custom properties on `.rR-vNN`; keyframes named `rR-vNN-*`. No `@import` (a production build may merge stylesheets and drop an `@import` that is no longer first), no `@font-face`, no `:root`, `html` or bare `body`. |
| `src/explorations/screen-rR-vNN-<n>.html` | One per declared screen (`templates/screen.html`). `<title>R{R} V{NN} · <Screen name></title>`, which `yarn links` checks against the caption. `<body class="rR-vNN">`, a status bar only on a phone platform, no `<script>` but the marked one below, the declared canvas: a screen that is not a phone names its device, `<html data-lab-device="desktop">` for 1440 × 900 (the names are in the lab's `core/tokens.css`). |
| `src/explorations/parts/rR-vNN-board.html` | The tile, grown into the board at build: one root `<div class="lab-board rR-vNN …">` as wide as its screens: `w-[1286px]` for three phones, `w-[1444px]` for a 1440 px desktop screen. The page scales it to its column. No links or buttons. Block order: [directions.md](../references/directions.md), The tile and the board. |
| `src/explorations/round-preview-rR-vNN.html` | The builder's preview written by the assembler's `--preview NN` and deleted by the final assembly. |
| `src/explorations/img/rR-vNN-*` | The direction's own pictures and films, written by its builder. |
| `src/explorations/img/*` | The shared image library. Only the lead writes other files here. |

**Screens:**

- Tailwind v4 utilities work, including arbitrary values like `bg-(--ink)` and `text-[17px]`. Bespoke styling
  lives in the scoped CSS.
- Make the main picture ahead: a rendered still, a film file, or CSS and SVG. A screen has no `<script>`, except
  `<script data-lab-script>` where the lab's own `CLAUDE.md` allows it and plain HTML cannot do the job. In a lab
  that does not, a direction that needs a live canvas belongs in a standalone round.
- To keep text one press away use `<details>`, `popovertarget`, a labelled checkbox or the lab's own toggle; a link
  to another screen does not count.
- Links follow the round's flow. Everything else is `href="#"` or a toggle (`<button aria-pressed>`). Icon-only
  controls get an `aria-label` and a size.
- Icons are Lucide only: `<i data-lucide="name" class="h-5 w-5"></i>`, inlined at build. A wrong name fails the
  build for everyone; check with `ls <LAB>/node_modules/lucide/dist/esm/icons/<name>.mjs`. Lucide renames icons
  between versions (`history` became `rotate-ccw-clock`). Every direction then shares one icon family, so say
  so in `"ask"`: icon style is not among the things the round varies.
- **Build traps.** Each broke a round; `check-round.py` fails the first four.
  - Every `img/…` path must exist ([next-round.md](../next-round.md), 3 Shape the round, on copying a parent).
  - No CSS mask from an image file (`mask-image: url(img/…)`): Chrome drops it on `file://`. Inline it as a data
    URI in a custom property.
  - No `url()` inside a Tailwind class (`bg-[url(img/…)]`): Tailwind resolves it from `src/styles.css` and the
    whole build fails. An older lab's dev server keeps the stale class until restarted with a fresh cache.
  - No SVG `id` containing "new": an older lab's minifier rewrites it to `new` and every `<use href="#…">` breaks.
  - Link to a screen only once its file exists: a missing target fails the shared build while builders work.

## 4. The round page

`scripts/design-lab/assemble-round.py <P>/round-R/round.json` writes `round-RR.html`: every variant's head part,
the sidebar, the header with the round menu, the overview ([standalone.md](standalone.md), The overview), one
section per variant (its board above its screens), and one compare strip per screen. Flags as in the standalone target:
`--preview NN`, `--draft --ready 01,03`, `--final`, `--keep-previews`; `--dry [--print]` writes nothing.
`scripts/design-lab/check-round.py <P>/round-R/round.json [--draft|--final]` is the mechanical gate, `yarn links`
included. When to run each: [run.md](../run.md), Commands. Where the lab has `yarn verify`, run it too before
showing a page: it holds the lab's own rules.

**The concepts stage.** With `"stage": "concepts"`, `round.json` declares every direction and the first screen
as its one screen. Each direction has its head part, CSS, tile and that one screen under its final file name. The
page says these are concepts, puts the "All concepts" strip right after the overview, and labels every section
Concept. At build, `"stage": "build"` declares the survivors ([run.md](../run.md), 5 Build) and all
screens. Example: `scripts/design-lab/round.example.json`; `"slots"` takes the shape in
[standalone.md](standalone.md), The concepts stage. Assembly deletes the preview of a direction moved to
`P/round-R/cut/vNN/`, and `check-round.py` fails on any preview of an undeclared id: the lab's build would fail on it.

**Variant themes (optional).** `"themes": {"01": ["Day", "Evening", "Night"], …}` (one to four names per variant,
theme 1 first) puts a theme switch over each such variant's board and one round-wide switch above the compare
strips. The lab drives them with its `sheet/sheet.js` and `screen/variant-theme.js`; a lab without those needs
them first, a workbench change for the owner to agree to. CSS, no script: theme-1 tokens stay on `.rR-vNN`; later themes
override the same custom properties under `[data-vt="2"] .rR-vNN`, `[data-vt="3"] .rR-vNN` and so on, which matches in the screens (`<html
data-vt>`) and on the board. A screen opens in a theme with `#vt=N` in its URL, also for `screen-shot.mjs`.

**Canvas.** Phone screens default to 390 × 844. `"viewport": {"width": 1366, "height": 900}` in `round.json`
sets another; 1440 × 900 and 1280 × 800 are the sizes a lab draws a browser window around. Screens wider than
600 px stack in each section and compare in pairs.

**Phone and desktop.** `"devices": ["phone", "desktop"]` in `round.json`, in place of `viewport`, for a product
designed for both: one screen file for both, with `lg:` or a media query for the desktop, and `<html
data-lab-devices="phone desktop">` in it. The lab's header switches the whole page between Phone, Desktop and Both. It
needs a lab with `src/_lab/device/device.js`; the assembler refuses without it. The first name is the main device: the
card and the first screen are designed for it.
