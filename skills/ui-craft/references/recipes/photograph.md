# Photograph

A licensed or client photograph, graded to the palette and joined to the interface at a real line in it.

Where: high pages; in an app the home, arrival, empty and detail screens. Not behind lists or forms.

`<UC>` is the ui-craft skill folder.

## When it fits

The best real thing is a place, food, people at work or a made object, and a good photograph of it exists: the
client's own, or an openly licensed one. One light direction, one obvious subject, and a calm area where words
can go.

## When it does not

- Only generic stock is available. A stock mood picture is worse than none: use [drawing.md](drawing.md) or
  [item-pictures.md](item-pictures.md).
- The pictures come from different shoots with different light and cannot be graded together.
- The words would have to sit on the busy part.

## Build

1. **Find and judge by eye.** Open the contact sheet; do not pick from titles.

```bash
node <UC>/scripts/studio/commons.mjs "bread oven" --sheet out/oven    # CC0, public domain and CC BY; reviewed ones first
```

   `out/oven/list.json` holds the author, licence and full-size URL of each. Keep that record beside every
   picture you use and credit CC BY pictures on the page. Prefer one photographer's set for a whole product.
2. **Grade to three palette colours.** Lightness stays the photograph's own, so form and depth survive; only
   hue and chroma move.

```bash
uv run <UC>/scripts/studio/grade.py in.jpg out.webp --dark '#0c2a30' --mid '#6b8d90' --light '#f0eee6' \
  --mix .62 --black .16 --white .965 --gamma 1.15 --w 2400
```

   `--black` and `--white` set where the darkest and lightest parts land: a page with no pure black needs a
   photograph with none.
3. **Take the page colours from the graded file:** `node <UC>/scripts/studio/palette.mjs out.webp`.
4. **Join it.** Either hang the data from a real line, or fade the picture into its ground
   ([light.md](../light.md), A picture into its ground). For a line (a waterline, a counter edge, a shelf):
   measure its height as a share of the picture, here .5215, and place picture and data from one variable.

```css
:root{--y:50vh;--h:max(100vh,64vw);--ph:calc(var(--h)*1.06)}       /* --y: where the line sits on screen */
.pic{position:absolute;left:0;right:0;height:var(--ph);top:calc(var(--y) - var(--ph)*.5215);
  background:url(out.webp) 12% 0/cover}
.chart{position:absolute;left:0;width:100%;top:calc(var(--y) - 60px);height:120px}   /* the data lies on the line */
.hours{position:absolute;top:calc(var(--y) + 26px)}
```

5. **Measure the words:** `node <UC>/scripts/studio/contrast.mjs PAGE "h1" ".lead"`.

**A photograph from outside the world** (a user's, a partner's) is printed in the page's ink before it is
shown. Grey, lift, then map to four stops of the palette, from shadow to paper:

```html
<filter id="duo" color-interpolation-filters="sRGB">
 <feColorMatrix values=".2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 0 0 0 1 0"/>
 <feComponentTransfer><feFuncR type="gamma" exponent=".75"/><feFuncG type="gamma" exponent=".75"/><feFuncB type="gamma" exponent=".75"/></feComponentTransfer>
 <feComponentTransfer><feFuncR type="table" tableValues=".184 .3 .62 .957"/><feFuncG type="table" tableValues=".333 .45 .72 .945"/><feFuncB type="table" tableValues=".522 .63 .82 .914"/></feComponentTransfer>
</filter>
```

   Each `tableValues` row is one channel. The first stop is a lifted colour, not black: that makes it look
   printed.

**A file you cannot change** (hotlinked stock, a listing's photographs) takes one CSS grade, the same on every
shared photograph. It shifts tone and colour; it cannot relight.

| Look | CSS on the `img` |
| --- | --- |
| Tungsten | `sepia(.3) saturate(1.1) contrast(1.08) brightness(.95)` |
| One-ink print | `grayscale(1) contrast(1.22) brightness(1.06)`, with `mix-blend-mode:multiply` over the paper |
| Black-and-white print | `grayscale(1) contrast(1.35)` |
| Fluorescent | `saturate(.82) hue-rotate(-12deg) brightness(1.06) contrast(.9)` |

## Values that worked

| What | Value |
| --- | --- |
| Grade | `--mix` near .6. Higher reads as a filter |
| Crop | Hard, to one subject, with the quiet area where the words go |
| Words | On the picture's own quiet part, in ink from the palette. A figure of 176px, weight 200, sat well on fog |
| Panel on the picture | One. Glass must be tinted to read ([light.md](../light.md), Glass) |
| Several pictures | One grade for all of them |
| Size | From `grade.py` as WebP: a fogged lake 2400 wide, 70 KB; a detailed landscape 1200 by 800, 83 KB |
| Other free sources | Poly Haven and ambientCG (CC0), NASA (no logos, no implied endorsement) |

## Still, no script, reduced motion

A still. Use `<img alt>`, or `role="img"` and a label that says what is in the picture. Data drawn on the
line needs its values in text as well. Set a ground colour under the picture, so headline and action stand
without it.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| It looks filtered | Colour was laid over everything. Move hue and chroma only; `--mix` near .6 |
| A dark halo behind a panel | Darken the whole picture by 10 to 30%, not a patch |
| The line drifts off the picture's line at other sizes | Both must be placed from the same variable; check phone and wide |
| A changed CC BY-SA picture | It keeps that licence. Prefer CC0 and CC BY |

## Tested

One fogged-lake photograph graded and joined at its waterline at desktop size; three photographs (two dark, one
light) faded into grounds taken from them. Headless Chrome, one Mac. The duotone filter was seen working in a
built invitation, not rebuilt alone. The CSS grades come from earlier design rounds, not from this study. The
test page joins a rendered shelf of jars at desktop and phone width. No join on people or interiors.
`[practice]`
