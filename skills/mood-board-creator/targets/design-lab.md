# The Design Lab target

Use this target when it is named (`design-lab`, alias `lab`) or when the product workspace has exactly one
Design Lab and nothing names another destination. Otherwise use [standalone.md](standalone.md).

A Design Lab is an HTML and Tailwind v4 workbench built with Parcel and posthtml `<include>`: its system in
`src/_lab/`, its designs in `src/<section>/`. A round lives in `src/explorations/` as one sheet page per round.
Read the lab's own `CLAUDE.md` and `src/_lab/README.md` first. Its rules (links, toggles, aria-labels, Lucide
icons, no scripts in designs) apply to every screen.

## 1. Is the lab ready for rounds?

```sh
ls <LAB>/src/_lab/sheet/sheet.js <LAB>/src/_lab/shell/controls.html && grep -q 'round-\*' <LAB>/package.json && echo "sheets"
grep -q 'data-src' <LAB>/src/_lab/sheet/sheet.js && echo "loader"
```

Both words mean skip to section 3. "sheets" without "loader" means the lab has rounds but loads every screen at
once: copy the screen loader (the block from `const waiting` to its `else`) from this skill's `targets/design-
lab/sheet/sheet.js` into the lab's, after `const frames`, add the `.lab-sheet-stage` rule from its `sheet.css`, and
make the `gallery.js` edit and the `readCanvas` line of the `links.mjs` edit in the table below. Do not copy the
files over the lab's: a lab may have added to them. Without either word, install (section 2). Either way it is a
workbench change: tell the owner you are making it, and keep to these edits.

**Why a sheet, not the canvas.** The lab's sections are pan and zoom canvases. People read a board and then
compare phones, so a sheet is a scrolling page with the same pieces (`.lab-board`, `figure.lab-screen`,
`.lab-row`) and the same tools (Hotspots, ↺ reset, the full-screen viewer), one round per page, tabs between
rounds.

**Why the loader.** A built round page holds every screen of every direction twice, and Chromium does not
lazy-load frames on `file://` ([standalone.md](standalone.md), How the page behaves). The sheet's `sheet.js` loads
a screen when it comes within 1200 px of the view. Parcel leaves `data-src` alone and keeps the screens' file
names. `assemble-round.py` frames screens with `data-src` only when both the lab's `sheet.js` and its
`scripts/links.mjs` read it, so a lab without either edit still gets working `src` frames.

## 2. Install sheets and rounds

Copy `targets/design-lab/sheet/` from this skill to `<LAB>/src/_lab/sheet/`:

- **`sheet.css`**: `.lab-sheet` (the scroller, a size container), `.lab-sheet-body`, `.lab-sheet-section`,
  `.lab-sheet-fit` (a board and its row zoom down together when the window is narrow), `.lab-sheet-title` and
  `.lab-sheet-grid` (compare strips, five phones a row at about 55 %), `.lab-sheet-stage` (the concepts line).
- **`sheet.js`**: answers each framed screen's `canvas:hello` with `canvas:host`, so a wheel over a screen
  scrolls the page, a drag scrolls inside it and Alt-scroll works natively; and loads screens near the view.
- **`sheet.html`**: loads `sheet.js` and `canvas/gallery.js` (the ↺ reset buttons).

If `<LAB>/src/_lab/shell/controls.html` is missing, copy `targets/design-lab/controls.html` there (the header's
Groups switch, Hotspots switch and ↺ Reset all). Delete its `_lab/toc/toggle.html` include if the lab has no
`src/_lab/toc/`. Round pages and previews include it.

Then these edits. The file names are the lab's; where a lab version differs, apply the intent.

| File | Edit | Why |
| --- | --- | --- |
| `src/_lab/lab.css` | after the canvas import: `@import "./sheet/sheet.css";` | sheet styles reuse canvas.css's screen and board pieces |
| `src/_lab/core/lab.js` (`hostedByLab`) | `frame.closest('[data-canvas], .lab-viewer')` → `frame.closest('[data-canvas], [data-lab-sheet], .lab-viewer')` | a screen framed by a sheet is shown by the lab: its own lab bar and viewer stay off |
| `src/_lab/canvas/gallery.js` | `Lab.path(frame.getAttribute('src'))` → `Lab.path(frame.getAttribute('src') ?? frame.dataset.src)` | a screen not yet loaded has no `src`; without this its ↺ reset lights up on first load over http |
| `src/_lab/shell/sidebar.js` | after marking the current section, the snippet below | marks the current round tab |
| `src/_lab/shell/shell.css` | `.lab-header > div:first-child` gets `display:flex; align-items:center; gap:16px`; add the `.lab-seg > a` rules below | the title row holds the tabs, styled as the segmented pill |
| `src/_lab/screen/chrome.html` | the bar's `<a href="index.html" class="lab-btn">‹ Gallery</a>` gets `data-lab-gallery` | viewer.js retargets it |
| `src/_lab/screen/viewer.js` | the gallery-return snippet below | ‹ Gallery returns to the round the screen was opened from |
| `package.json` → `source` | add `"src/*/round-*.html"` | round pages are build entries |
| `<LAB>/scripts/links.mjs` | in `analyze`, check every `round-*.html` of a section like its `index.html`; in `readCanvas`, `src: frame?.attrs?.src ?? null` → `src: frame?.attrs?.src ?? frame?.attrs?.['data-src'] ?? null` (snippet below) | `yarn links` catches caption and title drift on round pages, and reads frames the loader has not filled yet |
| `test/links.test.mjs` | a fixture `other/round-01.html` with a wrong caption, asserting `round-01.html: caption "…" ≠ <title> "…"` | keeps the check honest |
| Docs (`CLAUDE.md`, `README.md`, `src/_lab/README.md`) | explorations are rounds on sheets; the sheet row in the map; `lab:gallery` storage; the "new round" recipe | the lab's docs stay true |

**sidebar.js**:

```js
  // page tabs sit in the header, after this script: mark them once the page is parsed
  document.addEventListener('DOMContentLoaded', () => {
    for (const a of document.querySelectorAll('[data-lab-pages] a[href]')) {
      if (Lab.path(a.getAttribute('href')) === Lab.path(location.href)) a.setAttribute('aria-current', 'page');
    }
  });
```

**shell.css** (after the `.lab-seg > button[aria-pressed="true"]` rule):

```css
.lab-seg > a { padding: 3px 10px; border-radius: 999px; white-space: nowrap; }
.lab-seg > a:hover { color: var(--lab-text); }
.lab-seg > a[aria-current="page"] { background-color: var(--lab-strong); color: var(--lab-on-strong); }
```

**viewer.js**: replace the entry block. "From a screen" means a `screen-*` page, because a round page is not one:

```js
  const KEY = 'lab:entry';
  const GALLERY = 'lab:gallery';
  const nav = Lab.navType();
  const from = document.referrer && new URL(document.referrer);
  const inSection = !!from && from.origin === location.origin && Lab.dir(from.href) === Lab.dir(location.href);
  const fromScreen = inSection && !!from && /(^|\/)screen-[^/]*$/.test(Lab.path(from.href) ?? '');
  let entry = Lab.session.get(KEY);
  if (!entry || Lab.dir(entry) !== Lab.dir(location.href) || (nav === 'navigate' && !fromScreen)) {
    entry = location.href;
    Lab.session.set(KEY, entry);
    Lab.session.set(GALLERY, inSection && from ? from.href : ''); // the page this viewing was opened from
  }
  const gallery = Lab.session.get(GALLERY);
  const back = bar?.querySelector('[data-lab-gallery]');
  if (back instanceof HTMLAnchorElement && gallery && Lab.dir(gallery) === Lab.dir(location.href)) back.href = gallery;
```

**links.mjs** (in `analyze`, replacing the `readCanvas(join(dir, 'index.html'))` loop):

```js
      const pages = ['index.html', ...readdirSync(dir).filter((f) => /^round-.*\.html$/.test(f)).sort()];
      for (const page of pages) {
        const where = page === 'index.html' ? 'canvas' : page;
        for (const f of readCanvas(join(dir, page))) {
          // …the existing body, with every `canvas:` prefix in the messages replaced by `${where}:`
        }
      }
```

**Content files** (`src/explorations/`): `index.html` becomes `targets/design-lab/templates/index-redirect.html`
(a meta refresh to the latest round); `parts/rounds.html` is `targets/design-lab/templates/rounds.html` (the tabs).

**Verify the install:** `yarn lint && yarn typecheck && yarn test && yarn links`. Then a scratch build,
`npx parcel build --public-url ./ --dist-dir <scratch>/dist --cache-dir <scratch>/cache-<fresh>` and
`node scripts/fix-nested-urls.mjs <scratch>/dist`. With a probe screen on a probe round page, drive it with
`scripts/cdp.mjs` and check: `index.html` redirects to the round; the tab has `aria-current="page"`; the framed
screen has `Lab.hosted === true`; a wheel over the screen scrolls the sheet and a drag scrolls inside it; the
caption opens the viewer and ‹ Gallery returns to the round; screens below the view have no `src` until scrolled
to. Delete the probe.

## 3. The variant contract (round R, variant NN, prefix `rR-vNN`)

| File | Rules |
| --- | --- |
| `src/explorations/parts/rR-vNN-head.html` | `<link rel="stylesheet" href="rR-vNN.css">`, plus font links only when the faces need them (`templates/head.html`). Screens, the preview and the round page include it, so one file owns the variant's fonts. |
| `src/explorations/rR-vNN.css` | Every selector under `.rR-vNN`; custom properties on `.rR-vNN`; keyframes named `rR-vNN-*`. No `@import` (a production build may merge stylesheets and drop an `@import` that is no longer first), no `@font-face`, no `:root`, `html` or bare `body`. |
| `src/explorations/screen-rR-vNN-<n>.html` | One per declared screen (`templates/screen.html`). `<title>R{R} V{NN} · <Screen name></title>`, which `yarn links` checks against the caption. `<body class="rR-vNN">`, a status bar only on a phone platform, no `<script>`, the declared canvas. |
| `src/explorations/parts/rR-vNN-board.html` | The tile, grown into the board at build: one root `<div class="lab-board rR-vNN …">`, 1286 px wide for three 402 px frames and two 40 px gaps. No links or buttons. Block order: [directions.md](../references/directions.md), The tile and the board. |
| `src/explorations/round-preview-rR-vNN.html` | The builder's preview (`templates/preview.html`), deleted by the final assembly. |
| `src/explorations/img/*` | The shared image library, with `CREDITS.json`. |

**Screens:**

- Tailwind v4 utilities work, including arbitrary values like `bg-(--ink)` and `text-[17px]`. Bespoke styling
  lives in the scoped CSS.
- Links follow the round's flow. Everything else is `href="#"` or a toggle (`<button aria-pressed>`). Icon-only
  controls get an `aria-label` and a size.
- Icons are Lucide only: `<i data-lucide="name" class="h-5 w-5"></i>`, inlined at build. A wrong name fails the
  build for everyone; check with `ls <LAB>/node_modules/lucide/dist/esm/icons/<name>.mjs`. Lucide renames icons
  between versions (`history` became `rotate-ccw-clock`). Every direction then shares one icon family, so the
  cover says so: icon style is not among the things the round varies.
- **Build traps.** Each broke a round; `check-round.py` fails the first four.
  - Every `img/…` path must exist ([next-round.md](../next-round.md), 2 Shape the round, on copying a parent).
  - No CSS mask from an image file (`mask-image: url(img/…)`): Chrome drops it on `file://`. Inline it as a data
    URI in a custom property.
  - No `url()` inside a Tailwind class (`bg-[url(img/…)]`): Tailwind resolves it from `src/styles.css` and the
    whole build fails. A running dev server keeps the stale class until restarted with a fresh cache.
  - No SVG `id` containing "new": the minifier rewrites it to `new` and every `<use href="#…">` breaks.
  - Link to a screen only once its file exists: a missing target fails the shared build while builders work.

## 4. The round page

`scripts/design-lab/assemble-round.py <P>/round-R/round.json` writes `round-RR.html`: every variant's head part,
the sidebar, the header with the round tabs, the progress list (`PROGRESS.md` beside `round.json`), the cover (`"cover"`, from `templates/cover.example.html`), one
section per variant (its board above a `.lab-row` of screens), one compare strip per screen, and a closing
credits list for the images in use when `img/CREDITS.json` exists. Flags as in the standalone target:
`--preview NN`, `--draft --ready 01,03`, `--final`, `--keep-previews`; `--dry [--print]` writes nothing.
`scripts/design-lab/check-round.py <P>/round-R/round.json [--draft|--final]` is the mechanical gate, `yarn links`
included. When to run each: [run.md](../run.md), Commands. For a new round, the lab's own `yarn new round` first,
where it has one: it adds the round's tab and the redirect to it.

**The concepts stage.** With `"stage": "concepts"`, `round.json` declares the eight candidates and the one hero
screen. Each candidate has its head part, CSS, tile and that one screen under its final file name. The page opens
with a line saying these are concepts, puts the "All concepts" hero strip right after the cover, and labels every
section Concept. At build, `"stage": "build"` declares the survivors ([run.md](../run.md), 4 Build) and all
screens. Example: `scripts/design-lab/round.example.json`; `"slots"` and `"probe"` take the shape in
[standalone.md](standalone.md), The concepts stage. Assembly deletes the preview of a candidate moved to
`P/round-R/cut/vNN/`, and `check-round.py` fails on any preview of an undeclared id: Parcel would fail on it.

**Credits.** [images.md](../references/images.md), Credits, enforced by `check-round.py` and `--final`.

**Variant themes (optional).** `"themes": {"01": ["Day", "Evening", "Night"], …}` (one to four names per variant,
theme 1 first) puts a theme switch over each such variant's board and one round-wide switch above the compare
strips. The lab drives them with its `sheet/sheet.js` and `screen/variant-theme.js`; a lab without those needs
them and the `variant:theme` message first. CSS, no script: theme-1 tokens stay on `.rR-vNN`; later themes
override the same custom properties under `[data-vt="2"] .rR-vNN`, `[data-vt="3"] .rR-vNN` and so on, which matches in the screens (`<html
data-vt>`) and on the board. A screen opens in a theme with `#vt=N` in its URL, also for `screen-shot.mjs`.

**Canvas.** Phone screens default to 390 × 844. `"viewport": {"width": 1366, "height": 900}` in `round.json`
sets another; screens wider than 600 px stack in each section and compare in pairs.
