# Evidence for techniques.md

One row per sourced claim, in the order the claims appear in [../techniques.md](../techniques.md). "V03 f5" is finding
5 of note 03 in `references/research/2026-12-visual/`; a key in capitals is a web source listed in that note. The study
kept no saved pages, so "Saved copy" names the note. Values for each technique are in
[recipes.md](recipes.md).

## Opening and Start from the viewer

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| The strongest product pages looked at were mostly still | practice | Six live sites looked at on 2026-12-28 | Eleven pages built, 2026-12-28 | V07 f1 | `../research/2026-12-visual/07-techniques.md` |
| Nobody measured whether any of it raises liking or sales | practice | No clean measurement was found; redBus's reported gain also includes faster responses | Eleven pages built, 2026-12-28 | V07 "Not checked" | `../research/2026-12-visual/07-techniques.md` |
| The table from feeling to technique | practice | Judgement after building | Eleven pages built, 2026-12-28 | V07 ranking | `../research/2026-12-visual/07-techniques.md` |
| Effort pays in continuity on everyday products, in the product's data on high pages | practice | The builder's scores out of 5 | Eleven pages built, 2026-12-28 | V07 ranking, f5 | `../research/2026-12-visual/07-techniques.md` |

## The five questions, one number, what stays still

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Welcome on the twentieth visit? | practice | NN/g on animated controls: "on the tenth, twentieth, or hundredth time"; Family's designer on frequency | NN/g, "Liquid Glass", 2025-10-10, https://www.nngroup.com/articles/liquid-glass/; Benji Taylor, "Family Values", https://benji.org/family-values | V05 f7, NNG | `../research/2026-12-visual/05-apps.md` |
| Parts with their own timers showed double exposures and late labels | practice | Built and rendered in headless Chrome 154 with a GPU, one Mac | Eleven pages built, 2026-12-28 | V07 f2 | `../research/2026-12-visual/07-techniques.md` |
| Can the fallback stand alone? | practice | Four WebGL pages looked at with WebGL off | Eleven pages built, 2026-12-28 | V07 f11 | `../research/2026-12-visual/07-techniques.md` |

## Budgets and combining

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| One pin per page, about 1.5 screens | practice | The one pinned build. Counter-example: a picked page pinned its stage for about 4.6 screens | Eleven pages built, 2026-12-28 | V07 f9; V01 f26 | `../research/2026-12-visual/07-techniques.md` |
| Draw only on change, bake the light | practice | The terrain page held 62 fps | Eleven pages built, 2026-12-28 | V07 f8 | `../research/2026-12-visual/07-techniques.md` |
| 60 frames weighed 1.4 MB | practice | Built and rendered in headless Chrome 154 with a GPU, one Mac | Eleven pages built, 2026-12-28 | V07 f9 | `../research/2026-12-visual/07-techniques.md` |
| A still first, then a crossfade to live 3D | vendor | GitHub swaps an SVG for its globe over 600 ms | GitHub, "How we built the GitHub globe", https://blog.github.com/engineering/engineering-principles/how-we-built-the-github-globe/ | V04 GH | `../research/2026-12-visual/04-main-picture.md` |
| Pairs that work and pairs to avoid | practice | Judgement | Eleven pages built, 2026-12-28 | V07 f2 | `../research/2026-12-visual/07-techniques.md` |

## Springs and frames

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| A `linear()` spring reverses abruptly when interrupted | practice | A practitioner's article | Josh Comeau, springs in CSS, updated 2026-05-05, https://joshwcomeau.com/animation/linear-timing-function | V07 COMEAU | `../research/2026-12-visual/07-techniques.md` |
| An interrupted view transition snaps to its end | vendor | The makers of the Motion library | Motion, "A view transitions API for the rest of us", https://motion.dev/magazine/a-view-transitions-api-for-the-rest-of-us | V07 MOTION | `../research/2026-12-visual/07-techniques.md` |
| A real spring can be grabbed mid-way | practice | A sheet grabbed at .575 of its travel reversed smoothly; scripted pointer events | Eleven pages built, 2026-12-28 | V07 f6 | `../research/2026-12-visual/07-techniques.md` |
| Most defects were invisible in the first and last frame | practice | Built and rendered in headless Chrome 154 with a GPU, one Mac | Eleven pages built, 2026-12-28 | V07 f10 | `../research/2026-12-visual/07-techniques.md` |

## Leave alone

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| HTML drawn into canvas: a trial with a changing API | vendor | Extended to Chrome 160 | Chrome, HTML in canvas origin trial, https://developer.chrome.com/blog/html-in-canvas-origin-trial | V07 CANVAS | `../research/2026-12-visual/07-techniques.md` |
| `backdrop-filter:url()` is Chromium only | practice | One article; Firefox accepts it and draws nothing useful | "Liquid glass needs a ladder", https://dev.to/dimonb19a/liquid-glass-needs-a-ladder-394j | V07 LADDER | `../research/2026-12-visual/07-techniques.md` |
| Gaussian splats: 3 to 5 MB a scene | practice | Reported by the team behind Shopify Editions | Codrops, Shopify Editions Spring '26, https://tympanus.net/codrops/?p=116711 | V07 SHOP | `../research/2026-12-visual/07-techniques.md` |
| One studio moved back from WebGPU to WebGL for reach | practice | Emotion Agency | Codrops, 2026-12-18, https://tympanus.net/codrops/2026/12/18/emotion-agency/ | V07 EMO | `../research/2026-12-visual/07-techniques.md` |
| Letter-by-letter text: some screen readers read the pieces | practice | Adrian Roselli, 2026-02; the URL was not recorded | "You Know What? Just Don't Split Words into Letters", 2026-02 | V07 ROSELLI | `../research/2026-12-visual/07-techniques.md` |
| `vibrate` missing in Safari and Firefox | spec | Browser data | npm `web-features` 3.51.0 and `@mdn/browser-compat-data` 8.1.14, read December 2026 | V07 f7 | `../research/2026-12-visual/07-techniques.md` |
| Rive and Lottie not tested; free particles, custom cursors, tilt cards, icon morphs | practice | Judgement from sources | Eleven pages built, 2026-12-28 | V07 "Left alone" | `../research/2026-12-visual/07-techniques.md` |

## Derived numbers

- Nothing longer than about 610 ms on a product screen: the length of the tested page morph, taken as the limit.
- About 1.5 MB for one technique: rounded up from the heaviest build, 1.4 MB.
- Pixel ratio capped at 2, then 1.5, and one WebGL context at a time: the builder's settings, not measured limits.

## Left out

| Finding | Reason |
| --- | --- |
| Comeau's 40 to 50 points for a `linear()` spring | The generator places 16 points where the curve bends and stays within .0025 of the true curve |
| OPTIKKA's 1,182-frame sequence as a model | A campaign budget; heavier than video |
