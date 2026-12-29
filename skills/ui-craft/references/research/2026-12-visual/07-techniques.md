# 07. Advanced techniques: which lift a design, and which to leave

Eleven pages built and rendered in headless Chrome 154 with a GPU on one Mac, December 2026. Nothing ran in Safari, in
Firefox or on a real phone. The code and values are in the recipes. "Tested" was built, "seen" is a live site looked
at, "judgement" is the builder's.

## Findings

**f1. The strongest product pages looked at were mostly still.** Linear hardly moves. Aave uses its glass lens only on
switches, sliders, tabs and video controls. Shopify's content cards stay still while its atmosphere moves. Seen, six
sites.

**f2. One idea a screen, driven by one number.** When parts had their own timers the frames showed double exposures and
labels at the wrong moment. Tested.

**f3. Type behind the subject** gave the most lift for the least code, in the builder's judgement. A local depth model
took 1.0 to 1.45 s a photograph. Tested on one mountain page. No large product was found using it.

**f4. The product's own data as the picture:** covers from a loudness curve, a hill from real elevation, one dot for
each of 9,559 real earthquakes. Tested. No shipped per-item case was found.

**f5. Continuity for everyday products:** card to page, sheet, one menu panel, chart morph. That they date slowly is
judgement.

**f6. A real spring where a finger or a fast second click can arrive.** A CSS `linear()` spring reverses abruptly when
interrupted (COMEAU); an interrupted view transition snaps to its end (MOTION). A sheet grabbed in flight at .575 of
its travel reversed smoothly. Tested with scripted pointer events.

**f7. Browser support,** from WF and BCD, read locally. The first row was checked again on 2026-12-28 against the Firefox
162 release notes (FF162):

| Feature | Baseline newly available | Chrome / Safari / Firefox |
| --- | --- | --- |
| Page-to-page view transitions | 2026-12-08 | 126 / 18.2 / 162 |
| Same-page view transitions | 2025-10-14 | 111 / 18 / 144 |
| Anchor positioning | 2026-12-08 | 157 / 27 / 162 |
| Scroll-driven animation | 2026-10-27 | 115 / 26 / 159 |
| `shape()` | 2026-02-24 | 135 / 18.4 / 148 |
| Container style queries | 2026-05-19 | 111 / 18 / 151 |
| Relative colour | 2024-09-16 | 125 / 18 / 128 |
| `linear()` easing | 2023-12-11, widely available | 113 / 17.2 / 112 |
| Speculation rules | not Baseline | 109 / 27.3 / none |
| `corner-shape` | not Baseline | 139 / 27.3 / none |
| `vibrate` | not Baseline | 32 / none / none |

**f8. Live 3D draws only on change, with its light baked in.** The terrain page held 62 fps. Tested.

**f9. A short image sequence for a scripted object.** Sixty frames of a lens weighed 1.4 MB and rendered in 19 s; pinned
for 1.5 screens. Tested.

**f10. Judge from the middle frames.** Most defects fixed were invisible in the first and last frame. Tested.

**f11. The fallback is a designed state.** With WebGL off, a mask image, a flat cover, a still and a 2D drawing took the
place of the four WebGL pages, and all still looked finished. Tested, builder's judgement.

## The builder's ranking

Scores out of 5, judgement after building each.

| Technique | Lift | In a product | High page | Easy to build | Lasts |
| --- | --- | --- | --- | --- | --- |
| Depth photo | 5 | 3 | 5 | 3 | 4 |
| Page morph | 4 | 5 | 4 | 4 | 5 |
| Item pictures | 5 | 5 | 4 | 3 | 4 |
| Sheet | 4 | 5 | 2 | 3 | 5 |
| Lens | 4 | 4 | 3 | 2 | 2 |
| Relief | 5 | 4 | 5 | 2 | 4 |
| Chart morph | 4 | 5 | 3 | 4 | 5 |
| One panel | 3 | 5 | 3 | 4 | 5 |
| Dots | 5 | 3 | 5 | 2 | 4 |
| Opening object | 4 | 1 | 5 | 2 | 3 |
| Words | 3 | 1 | 4 | 5 | 3 |

## Speed and weight, tested on the one Mac

| Technique | Speed | Weight |
| --- | --- | --- |
| Depth photo | 62 fps, worst frame 17ms | Photograph 190 to 258 KB, packed maps 28 to 34 KB, CSS mask 16 to 19 KB |
| Item pictures | Five thumbnails in about 87ms | none beyond the script |
| Sheet | 64 fps, worst frame 17ms | |
| Lens | 63 fps | |
| Relief | 62 fps | Lit texture 120 KB, height picture 498 KB, fallback still 27 KB |
| Chart morph | 62 fps | |
| Dots | 65 fps | |
| Opening object | 61 fps | 1.4 MB |

## Shipped uses found

Page morph: redBus, whose reported sales gain also includes faster responses. Lens: Aave. Relief: Ridgeline. Rolling
figure: stripe.com. Dots as pictures and not data: Shopify Editions, Emotion Agency (78,400 particles). Opening object:
Apple's AirPods Pro 3 page, and OPTIKKA with 1,182 frames. One phrase dark and the rest grey: AirPods Pro 3. None was
looked for or found for the sheet and the menu panel on the web.

## Left alone, with the reason

| Technique | Reason |
| --- | --- |
| HTML drawn into canvas | A Chrome trial extended to version 160 with a changing API (CANVAS) |
| `backdrop-filter:url()` | Chromium only; Firefox accepts it and draws nothing useful (LADDER) |
| Gaussian splats | Shopify found full splats too heavy at 3 to 5 MB a scene (SHOP) |
| WebGPU as a requirement | Emotion Agency moved back to WebGL for reach (EMO) |
| Letter-by-letter text | Some screen readers read the pieces (ROSELLI) |
| Rive, Lottie, sound | Judged from sources, not built |
| Free particles, custom cursors, tilt cards, morphs between unlike icons | Judgement |

**Contradicting evidence.** Comeau advises 40 to 50 points for a `linear()` spring, or 25 when points carry times. The
generator used here writes 16, placed where the curve bends, and stays within .0025 of the true curve. OPTIKKA's
sequence was heavier than video: choose a sequence for control, not for size.

## Sources, read December 2026

| Key | Source |
| --- | --- |
| WF, BCD | npm `web-features` 3.51.0 and `@mdn/browser-compat-data` 8.1.14 |
| FF162 | MDN, [Firefox 162 release notes](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162), released 2026-12-08; also [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/features/cross-document-view-transitions/) |
| COMEAU | Josh Comeau, [springs in CSS](https://joshwcomeau.com/animation/linear-timing-function), updated 2026-05-05 |
| MOTION | Motion, [a view transitions API for the rest of us](https://motion.dev/magazine/a-view-transitions-api-for-the-rest-of-us) |
| AAVE | Aave, [Building glass for the web](https://aave.com/design/building-glass-for-the-web): Safari caches a filter by its id |
| LADDER | [Liquid glass needs a ladder](https://dev.to/dimonb19a/liquid-glass-needs-a-ladder-394j), dev.to |
| EMO | Codrops, [Emotion Agency](https://tympanus.net/codrops/2026/12/18/emotion-agency/), 2026-12-18 |
| SHOP | Codrops, [Shopify Editions Spring '26](https://tympanus.net/codrops/?p=116711) |
| OPT | Codrops, OPTIKKA image sequence, 2025-10-16 (note 04) |
| RIDGE | Codrops, [Ridgeline](https://tympanus.net/codrops/?p=117733) |
| RELIGHT | Codrops, [relighting images with depth maps](https://tympanus.net/codrops/?p=119000); [img-auto-parallax](https://tympanus.net/codrops/discover/img-auto-parallax/) |
| SHADER | Codrops, [Shader.se](https://tympanus.net/codrops/2026/05/19/80s-business-tech-seamless-scene-transitions-inside-shader-ses-scroll-driven-webgpu-pipeline/), 2026-05-19 |
| CANVAS | Chrome, [HTML in canvas origin trial](https://developer.chrome.com/blog/html-in-canvas-origin-trial) |
| ROSELLI | Adrian Roselli, "You Know What? Just Don't Split Words into Letters", 2026-02. No URL was recorded |
| LIVE | stripe.com, linear.app, Shopify Editions, aave.com, Apple AirPods Pro 3, shader.se, looked at 2026-12-28 |

Data: USGS earthquake feed, AWS Terrain Tiles, Natural Earth. The depth model is Depth Anything V2 small (Apache-2.0).
three.js 0.188.0 (MIT).

## Not checked

Safari and Firefox rendering, phones (speed, heat, touch), screen readers, and whether any of this raises liking or
sales: no clean measurement was found. The hiking route in the relief page was computed and is not an official trail;
other text in the studies is sample content.
