# Advanced techniques

Contents: Start from the viewer · The five questions · One number · What stays still · Budgets · Combining ·
Springs · Check it as frames · Leave alone.

An effect is optional. In the live sites looked at for this file the strongest product pages were mostly
still. "None" is a full answer here, and for most everyday actions it is the right one. Durations, easing and
reduced motion: [motion.md](motion.md).

Basis: eleven pages built and rendered in headless Chrome with a GPU on one Mac. Nothing was run in Safari, in
Firefox or on a real phone, and nobody measured whether any of it raises liking or sales. `[practice]`

## Start from the viewer

Write one sentence: "the viewer must feel or understand ___". Take the matching row. If no row matches, use
none.

| The viewer should feel or understand | Use | Where |
| --- | --- | --- |
| "I am there": a place, a season, a product in its world | [depth-photo](recipes/depth-photo.md) | High pages, app home heroes |
| "This is the same thing I tapped" | [page-morph](recipes/page-morph.md) | Everyday and high |
| "This item is unlike the others", with no photograph | [item-pictures](recipes/item-pictures.md) | Everyday and high |
| "It obeys my hand" | [sheet](recipes/sheet.md) | Everyday |
| "I can read this exact point" | [lens](recipes/lens.md) | Everyday, one per screen |
| "I see the shape of this place or route" | [relief](recipes/relief.md) | Everyday and high |
| "The same data, over another period" | [chart-morph](recipes/chart-morph.md) | Everyday |
| "These menus belong together" | [one-panel](recipes/one-panel.md) | Everyday, web navigation |
| "Every one of these is a real event" | [data-field](recipes/data-field.md) | High pages, reports, one key dashboard view |
| "It is well made inside" | [opening-object](recipes/opening-object.md) | High pages only |
| "Read this slowly" | [words](recipes/words.md) | High pages only |
| "This is what it does for me" | [product-film](recipes/product-film.md) | High pages, onboarding |
| "I finished my task" | None. A state change in 120 to 200 ms | Everyday |
| "I trust this with money, health or a legal choice" | None beyond control feedback | Everyday |
| "I do this 50 times a day" | None. Instant | Everyday |

Open the one recipe the row names. Each says what was tested and what was not.

Where the effort pays, in the builder's judgement: on everyday products, continuity (page-morph, sheet,
one-panel, chart-morph), which shows where things went and dates slowly. On a high page with no photography,
the product's own data as the picture (item-pictures, relief, data-field). On a photo-led page, depth-photo.
`[practice]`

## The five questions

Ask in order. Stop at the first "no" and use none.

1. Does the sentence describe something the still version fails to say?
2. Does the product own the material: its data, its photograph, its object?
3. Will it be welcome on the twentieth visit? If not, it belongs on a page people see once.
4. Can the fallback stand alone? Build that first.
5. Can you name what stays still around it?

## One number

One idea per screen, driven by one value: progress from 0 to 1, a position on the route, a point in time.
Picture, text and control all read it. Where parts had their own timers, the frames showed double exposures
and labels arriving at the wrong moment.

## What stays still

Body text, form fields, navigation, prices, the main button, and whatever sits next to the thing that moves.
Motion on a control is feedback only.

## Budgets

| | Limit |
| --- | --- |
| Product screen | No loop when idle. Nothing longer than about 610 ms |
| High page | About 1.5 MB for the one technique, with its first frame shown before the rest loads |
| Pinned scroll | One per page, about 1.5 screens |
| WebGL | One context visible at a time, two for a front and back pair. Export small pictures as images |
| Live 3D | Loads after the first screen is usable: a still first, then a crossfade. Draw only when something changes, and bake the light. A pause control if it keeps moving |
| Scripted object | A short image sequence before live 3D: 60 frames weighed 1.4 MB |
| Frames drop | Lower the canvas resolution first: cap the pixel ratio at 2, then 1.5 |
| Fallback | A designed state: a masked image, a flat cover, a still or a 2D drawing. Look at the page with WebGL off |
| Reduced motion | The finished state, at once |

Give each technique its `@supports` or feature test and keep the fallback. The recipes give the first browser
versions as read in December 2026.

## Combining

- One technique per screen, plus feedback on controls.
- Pairs that work share a number or an object: an item picture that grows into the player on a sheet; a page
  morph with a colour theme from the picture; a relief with its profile.
- Do not pair two moving pictures, a pinned scroll with a pointer effect, glass over a moving scene, or a text
  reveal over a film.
- One light direction and one spring family across the page. Mixed ones look assembled from demos.

## Springs

```bash
node <UC>/scripts/studio/spring.mjs --duration .45 --bounce 0     # a CSS linear() curve and its duration
```

`<UC>` is the ui-craft skill folder. A perceived .45 s with no bounce suits page-level morphs; .35 s suits
panels. Bounce .15 is barely visible; .3 reads as playful.

Use a CSS spring only for motion nobody can interrupt. A `linear()` spring reverses abruptly when interrupted
`[practice]`, and an interrupted view transition snaps to its end `[vendor]`. Where a finger or a fast second click can
arrive mid-way, use a real spring that can be grabbed ([sheet](recipes/sheet.md)).

## Check it as frames

Most defects were invisible in the first and last frame: a title crossing the picture, a double exposure, a
stretched chart. Look at six to eight frames from the middle.

```bash
node <UC>/scripts/studio/frames.mjs PAGE.html PREFIX W H t1,t2,... [--sheet OUT.png]   # CSS animation at given ms; y800 = scrolled; still = reduced motion
node <UC>/scripts/motion.mjs PAGE [--do "click=#menu"] --out DIR                        # motion driven by the page's own script
```

## Leave alone

| Technique | Why | Instead |
| --- | --- | --- |
| HTML drawn into canvas | A browser trial with a changing API | Live HTML between canvases |
| `backdrop-filter:url()` glass | Chromium only | Filter a copy of the content ([lens](recipes/lens.md)) |
| Gaussian splats | 3 to 5 MB a scene, and a capture an agent does not have | A rendered still or sequence |
| WebGPU as a requirement | One studio moved back to WebGL for reach | WebGL2, WebGPU as an extra |
| Fluid and free particle heroes | They say nothing about the product | Dots that are records ([data-field](recipes/data-field.md)) |
| Long pinned stories, changed scroll speed | They take control from the reader | One pin of 1.5 screens |
| Custom cursors, magnetic buttons, tilt cards | Nothing on touch, a gimmick by the second visit | Feedback on the control |
| Letter-by-letter and scramble text | Harms reading; some screen readers read the pieces | Lines or phrases ([words](recipes/words.md)) |
| Sound by default, web haptics | Unasked sound is unwelcome; `vibrate` is missing in Safari and Firefox | Native haptics at a real threshold |
| Rive and Lottie authored by the agent | Good when the owner supplies the file; not tested here | SVG and CSS for one small loop |
| Morphing between unlike icon shapes | Middle frames look broken | A cross-fade |

`@property`, `color-mix()`, relative colour and container queries are plumbing, not a look: keep using them.
