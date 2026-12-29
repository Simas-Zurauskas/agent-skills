# Evidence for the recipes

One section per file in [../recipes/](../recipes/), in alphabetical order. A recipe's "Values that worked" are the
settings of the one build its "Tested" section names, so a row here covers a group of values and says which of them were
**not** built. "V07 f3" is finding 3 of note 07 in `references/research/2026-12-visual/`; a key in capitals is a web
source listed in that note. The study kept no saved pages, so "Saved copy" names the note. For a figure measured later, on
a working page or a tool, it names that page or tool.

A setting that no public note repeats was compared with the study's private notes or code before it was listed here.

For every recipe: "When it fits" and "When it does not" are judgement, no recipe was tried with users, and nothing ran in
Safari, in Firefox or on a real phone.

## atmosphere

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| A cloud dawn, a sea and sky, a mountain in five lights, one CSS and SVG header | practice | Stills | Studies built, 2026-12-28 | V04 f8, values; V02 test builds; V05 f10; V03 f9 | `../research/2026-12-visual/04-main-picture.md` |
| 2400 by 1500 at `--aa 3` in 2 s; WebP 265 KB for the sea at 2000 by 1250, 49 KB at 1600 by 1000 through `cwebp -q 58` | practice | `air.mjs` with a GPU, one Mac. Time from the dawn scene, sizes from the sea scene | Test page built and measured, 2026-12-28 | none, measured while the page was built | page not kept |
| Longest flat run 9px in the PNG, 16 to 24px compressed, 6px with the noise tile | practice | One sky; the tile brought the AVIF from 17px to 6px | Studies built, 2026-12-28 | V04 f9 | `../research/2026-12-visual/04-main-picture.md` |
| Near-neutral stop between blue and amber; a green band at chroma .040 | practice | One CSS sky | Sites read and studies built, 2026-12-28 | V03 f9 | `../research/2026-12-visual/03-light-and-surfaces.md` |
| Small text under the headline measured about 4:1 | practice | Passes only as large text | Studies built, 2026-12-28 | V04 "Not checked" | `../research/2026-12-visual/04-main-picture.md` |
| Cross-fade of 1.4 s between states | practice | Demo | Store images and a demo, 2026-12-28 | V05 values | `../research/2026-12-visual/05-apps.md` |
| Horizon at 42% of the height | practice | One shader sea | Survey and test builds, 2026-12-28 | V02 test builds | `../research/2026-12-visual/02-range-of-looks.md` |
| Top 30 to 45% of a home screen | practice | From store images and judgement | Store images and a demo, 2026-12-28 | V05 "The picture budget" | `../research/2026-12-visual/05-apps.md` |

## chart-morph

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 241 points, periods .36 to .52 s, digits 610 ms and 35 ms apart, labels fading in .3 s, 62 frames a second | practice | Built in headless Chrome 154 with a GPU, one Mac; frames judged by the builder | Eleven pages built, 2026-12-28 | V07 speed table | `../research/2026-12-visual/07-techniques.md` |
| Fixed-width figures left a gap in "14.6" | practice | Seen in the build | Eleven pages built, 2026-12-28 | V07 f10 | `../research/2026-12-visual/07-techniques.md` |
| Rolling figure in shipped use | practice | stripe.com, looked at | Eleven pages built, 2026-12-28 | V07 "Shipped uses found" | `../research/2026-12-visual/07-techniques.md` |

## data-field

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 9,559 real earthquakes in three layouts, 1.7 s, 65 fps | practice | Built in headless Chrome 154 with a GPU, one Mac; frames judged by the builder. Data: USGS | Eleven pages built, 2026-12-28 | V07 f4, speed table | `../research/2026-12-visual/07-techniques.md` |
| Additive light burned dense areas; blend at .93 | practice | Seen in the build | Eleven pages built, 2026-12-28 | V07 f10 | `../research/2026-12-visual/07-techniques.md` |
| About 900 streaks over a painted field | practice | A computed sample, not real wind data | Survey and test builds, 2026-12-28 | V02 test builds | `../research/2026-12-visual/02-range-of-looks.md` |
| Particles that stand for nothing are the commonest clever hero | practice | Judgement. Shopify Editions and Emotion Agency use them as pictures | Eleven pages built, 2026-12-28 | V07 "Shipped uses found" | `../research/2026-12-visual/07-techniques.md` |

## depth-photo

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Shift 1.1% and 0.6%, push 4.5%, 62 fps, worst frame 17 ms; photographs 190 to 258 KB | practice | Built in headless Chrome 154 with a GPU, one Mac; frames judged by the builder. One mountain page | Eleven pages built, 2026-12-28 | V07 f3, speed table | `../research/2026-12-visual/07-techniques.md` |
| Depth 5 KB at 900 by 600, matte 15 KB at 1200 by 800, both through `cwebp` | practice | One rendered chess pawn, one Mac | Test page built and measured, 2026-12-28 | none, measured while the page was built | page not kept |
| Model download about 570 MB; 1.0 to 1.45 s a photograph | practice | Depth Anything V2 small. The size was read by the tools' author | Eleven pages built, 2026-12-28 | V07 f3 | `../research/2026-12-visual/07-techniques.md` |
| Relighting by depth exists elsewhere | practice | A tutorial, not used here | Codrops, https://tympanus.net/codrops/?p=119000 | V07 RELIGHT | `../research/2026-12-visual/07-techniques.md` |
| No shipped product found using type behind the subject | practice | A search, not a survey | Eleven pages built, 2026-12-28 | V07 f3 | `../research/2026-12-visual/07-techniques.md` |

## drawing

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| A flat scene read as stock and the lit one as made | practice | One sea scene with a swimmer; one ridge landscape | Survey and test builds, 2026-12-28 | V02 f3; V03 f9 | `../research/2026-12-visual/02-range-of-looks.md` |
| Labels of 15 to 20 units on a phone; a curve drawn once in about 1.4 s | practice | One lesson diagram in the demo | Store images and a demo, 2026-12-28 | V05 values | `../research/2026-12-visual/05-apps.md` |
| Three to five tones, five to seven colours, 35 to 50% of the screen, an act of 2 to 4 s, a drawing that reacts to state | practice | **Not built.** From the survey and judgement | Survey and test builds, 2026-12-28 | V02 table, row 10; V04 "The table of which visual" | `../research/2026-12-visual/02-range-of-looks.md` |
| In a lesson the drawing must be the thing taught | practice | Lessons seen in Brilliant, Duolingo and Imprint; the research is mixed | Store images and a demo, 2026-12-28 | V05 f8, WSU, FRONT, BROM | `../research/2026-12-visual/05-apps.md` |

## instrument

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Curve 3px past and 2.5px future; one lit marker and one filled area; -1.5% tracking | practice | One tide screen, a still with sample values | Survey and test builds, 2026-12-28 | V02 test builds | `../research/2026-12-visual/02-range-of-looks.md` |
| Fill fading as (1 - y)², future at 42% | practice | One finished chart beside its cheap twin | Sites read and studies built, 2026-12-28 | V03 basis | `../research/2026-12-visual/03-light-and-surfaces.md` |
| Figure of 60 to 110px, unit about a third | practice | From apps seen, not from the build | Survey and test builds, 2026-12-28 | V02 table, row 5 | `../research/2026-12-visual/02-range-of-looks.md` |
| The marker glides when time changes | practice | **Not built**; the recipe says so under Tested | Survey and test builds, 2026-12-28 | V02 test builds | `../research/2026-12-visual/02-range-of-looks.md` |
| A waterline as a forecast | practice | Built once | Studies built, 2026-12-28 | V04 f10 | `../research/2026-12-visual/04-main-picture.md` |

## item-pictures

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 10 to 15 rings, grain .018, thumbnails 68px, five in about 87 ms | practice | Built in headless Chrome 154 with a GPU, one Mac; frames judged by the builder. Sand ripples from a loudness curve | Eleven pages built, 2026-12-28 | V07 f4, speed table | `../research/2026-12-visual/07-techniques.md` |
| Other materials and mappings | practice | **Not built**; suggestions | Eleven pages built, 2026-12-28 | V07 f4 | `../research/2026-12-visual/07-techniques.md` |
| No shipped per-item case found | practice | A search | Eleven pages built, 2026-12-28 | V07 f4 | `../research/2026-12-visual/07-techniques.md` |

## lens

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 152px, magnification 1.32, flat to 66% of the radius, follow period .22 s, 63 frames a second | practice | Built in headless Chrome 154 with a GPU, one Mac; frames judged by the builder. One tide chart | Eleven pages built, 2026-12-28 | V07 speed table | `../research/2026-12-visual/07-techniques.md` |
| Safari caches a filter by its id | practice | One team's report; not reproduced | Aave, "Building glass for the web", https://aave.com/design/building-glass-for-the-web | V07 AAVE | `../research/2026-12-visual/07-techniques.md` |
| `backdrop-filter:url()` shows nothing outside Chromium | practice | One article. The recipe marks it vendor | "Liquid glass needs a ladder", https://dev.to/dimonb19a/liquid-glass-needs-a-ladder-394j | V07 LADDER | `../research/2026-12-visual/07-techniques.md` |
| Glass only on controls | practice | Aave uses its lens on switches, sliders, tabs and video controls | Eleven pages built, 2026-12-28 | V07 f1, AAVE | `../research/2026-12-visual/07-techniques.md` |

## lit-object

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| About 8 times longer without a graphics card (17 s and 135 s at 1600 by 900, 128 samples) | practice | Rendered on an M1 Max; judged by the researcher. One thermostat dial | Studies built, 2026-12-28 | V04 f2, f3, values | `../research/2026-12-visual/04-main-picture.md` |
| Ambient and front card .38 and 4, .6 and 5, .05 and 4; scene 1800 by 1200 in 16 s, 42 KB; cut-out 1400 by 1400 in 26 s, 40 KB; both WebP at 128 samples | practice | One timer, `object.py` with a GPU, one Mac | Test page built and measured, 2026-12-28 | none, measured while the page was built | page not kept |
| Three.js set: 24° lens, key 3.1, rim 1.3, shadow .34 | practice | One swim float | Survey and test builds, 2026-12-28 | V02 test builds | `../research/2026-12-visual/02-range-of-looks.md` |
| 35 to 60% of the width; 60 to 80% of a dark frame dark; two tones 3 to 8 L* apart | practice | By eye from the survey | Survey and test builds, 2026-12-28 | V02 table, rows 1 and 2 | `../research/2026-12-visual/02-range-of-looks.md` |
| Metal needs long light cards with dark gaps | practice | Seen in both renderers | Studies built, 2026-12-28 | V04 f2; V01 "Tested here" | `../research/2026-12-visual/04-main-picture.md` |
| `bpy` is GPL-3.0; 255 MB download; 190 s first run | spec | Package page and one install | https://pypi.org/project/bpy | V04 BPY, values | `../research/2026-12-visual/04-main-picture.md` |
| The 255 MB unpack to 1.5 GB | practice | One clean install, one Mac | Test page built and measured, 2026-12-28 | none, measured while the page was built | page not kept |

## one-panel

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 36px slide, 70 ms open delay, 220 ms grace | practice | Built in headless Chrome 154 with a GPU, one Mac; frames judged by the builder. One navigation | Eleven pages built, 2026-12-28 | V07 f5 | `../research/2026-12-visual/07-techniques.md` |
| Move and resize in .48 s, no bounce | practice | The default of `spring.mjs`; three menus in headless Chrome, one Mac. The study's own build used .44 s | Test page built and measured, 2026-12-28 | none, measured while the page was built | page not kept |
| Anchor positioning: Chrome 157, Safari 27, Firefox 162 | spec | Baseline newly available 2026-12-08. The recipe marks it vendor | npm `web-features` 3.51.0 and `@mdn/browser-compat-data` 8.1.14, read December 2026 | V07 f7, WF, BCD | `../research/2026-12-visual/07-techniques.md` |

## opening-object

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 60 frames, 1440 wide, quality 78: 1.4 MB, rendered in 19 s; pinned 1.5 screens, 61 fps | practice | Built in headless Chrome 154 with a GPU, one Mac; frames judged by the builder. One lens of eight parts | Eleven pages built, 2026-12-28 | V07 f9 | `../research/2026-12-visual/07-techniques.md` |
| 40 frames, 1200 wide, quality 70: 0.6 MB, rendered in 13 s | practice | One lens, `seq.mjs` in headless Chrome with a GPU, one Mac | Test page built and measured, 2026-12-28 | none, measured while the page was built | page not kept |

## page-morph

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 610 ms, old text out in 140 ms, new in 240 ms | practice | Built in headless Chrome 154 with a GPU, one Mac; frames judged by the builder. One list of three | Eleven pages built, 2026-12-28 | V07 f2, f5 | `../research/2026-12-visual/07-techniques.md` |
| Page-to-page: Chrome 126, Safari 18.2, Firefox 162; same-page 111, 18, 144; speculation rules 109, 27.3 | spec | Checked again on 2026-12-28 for Firefox 162. The recipe marks it vendor | npm `web-features` 3.51.0 and `@mdn/browser-compat-data` 8.1.14, read December 2026; MDN, Firefox 162 release notes, https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162 | V07 f7, FF162, WF, BCD | `../research/2026-12-visual/07-techniques.md` |
| An interrupted transition snaps to its end | vendor | The makers of the Motion library | https://motion.dev/magazine/a-view-transitions-api-for-the-rest-of-us | V07 MOTION | `../research/2026-12-visual/07-techniques.md` |
| With scripts off there is no morph: the new picture is there at once and the rest fades | practice | Run once in headless Chrome, one Mac | Test page built and measured, 2026-12-28 | none, measured while the page was built | page not kept |
| A bus-booking product's sales gain also includes faster responses | vendor | redBus on itself | Eleven pages built, 2026-12-28 | V07 "Shipped uses found" | `../research/2026-12-visual/07-techniques.md` |

## photograph

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Joined at .5215 of the height; a 176px figure at weight 200; 70 KB at 2400 wide | practice | One lake photograph at desktop size | Studies built, 2026-12-28 | V04 f10, values | `../research/2026-12-visual/04-main-picture.md` |
| A detailed landscape, 1200 by 800, 83 KB as WebP | practice | One picture through `grade.py`, one Mac | Tools run and measured, 2026-12-28 | none, measured while the tools were tested | `../../scripts/studio/grade.py` |
| Three photographs faded into their own grounds | practice | Two dark, one light | Sites read and studies built, 2026-12-28 | V03 f1 | `../research/2026-12-visual/03-light-and-surfaces.md` |
| Darken the whole picture by 10 to 30%, not a patch | practice | Study | Sites read and studies built, 2026-12-28 | V03 "What failed" | `../research/2026-12-visual/03-light-and-surfaces.md` |
| The ink conversion of a foreign photograph | practice | Seen in kept invitations, not rebuilt alone | One owner's design rounds, read 2026-12-28 | V01 f14 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| The four CSS grades | practice | **Not built in this study**; from earlier design rounds, as the recipe says | One owner's design rounds, read 2026-12-28 | V01 basis | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| Licences: CC0 at Poly Haven and ambientCG; NASA without logos or implied endorsement | spec | Licence pages | https://polyhaven.com/license, https://docs.ambientcg.com/license | V04 LIC | `../research/2026-12-visual/04-main-picture.md` |

## product-film

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 9 s loop, the beat table, 40 elements or fewer | practice | One film, viewed as frames | Studies built, 2026-12-28 | V04 f6, values | `../research/2026-12-visual/04-main-picture.md` |
| 11 to 12 s; entrance 400 to 820 ms, move 600 to 750 ms, exit .7, stagger 40 to 110 ms | practice | Two loops picked by one owner | One owner's design rounds, read 2026-12-28 | V01 "Values read from picked films and loops" | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| Rest: 2.5 to 2.7 s in the picked loops | practice | That is 21 to 25% of 11 to 12 s. The built film rested 41% (73 to 100 and 0 to 14) | One owner's design rounds, read 2026-12-28 | V01 values; V04 values | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| A loop over 5 s needs a pause control | spec | WCAG 2.2.2; source in `floor.md`. The tested page had none | Studies built, 2026-12-28 | V04 "Not checked" | `../research/2026-12-visual/04-main-picture.md` |

## relief

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| A 4.6 km square at zoom 14, 26° lens, height 1.25 times, seven sun positions, 24 sky directions, .3 s spring, 62 fps | practice | Built in headless Chrome 154 with a GPU, one Mac; frames judged by the builder. One mountain; the route was computed and is not an official trail | Eleven pages built, 2026-12-28 | V07 f4, f8, speed table | `../research/2026-12-visual/07-techniques.md` |
| Texture 1600px, 66 KB as WebP; height picture 240 by 240, 119 KB as PNG; still 1280 by 800, 38 KB; baked in 22 s | practice | One mountain, one Mac | Test page built and measured, 2026-12-28 | none, measured while the page was built | page not kept |
| The idea in shipped work | practice | A demo looked at, not used | Codrops, Ridgeline, https://tympanus.net/codrops/?p=117733 | V07 RIDGE | `../research/2026-12-visual/07-techniques.md` |

## screen-in-a-room

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Interface white of 252 fell to 241 under a filmic transform and stayed 252, 252, 250 in exact mode | practice | Rendered on an M1 Max; judged by the researcher | Studies built, 2026-12-28 | V04 f4 | `../research/2026-12-visual/04-main-picture.md` |
| A 120-frame path-traced loop in 723 s | practice | Measured with other work running | Studies built, 2026-12-28 | V04 values | `../research/2026-12-visual/04-main-picture.md` |
| Window still, 2000 by 1250: 23 s, 46 KB as WebP | practice | `stage.py` with a GPU, one Mac | Test page built and measured, 2026-12-28 | none, measured while the page was built | page not kept |
| 180 frames at 720p in 11 to 14 s, 345 to 772 KB | practice | White set 11.3 s, black set 14.4 s; `film.mjs` with a GPU, one Mac. The study's earlier run: 14.7 s, 345 KB | Tools run and measured, 2026-12-28 | none, measured while the tools were tested | `../../scripts/studio/scenes/` |
| `knee: 1` for a white set | practice | The portable three.js renderer | One owner's design rounds, read 2026-12-28 | V01 "Tested here" | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| Three phones on white and black sets | practice | The recipe's own sets were **not** shown to the owner. What was picked are earlier films made with the original renderer | One owner's design rounds, read 2026-12-28 | V01 "Tested here", f16, f22 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| A shadow far to the side shows depth | practice | Seen | Studies built, 2026-12-28 | V04 f5 | `../research/2026-12-visual/04-main-picture.md` |

## sheet

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| .38 s, bounce .12 above a speed of 2.2, throw .16, tap under 6px, page behind .93 and 26px, grabbed at .575; 64 fps, worst frame 17 ms | practice | Built in headless Chrome 154 with a GPU, one Mac; frames judged by the builder. One audio player, scripted pointer events | Eleven pages built, 2026-12-28 | V07 f6, speed table | `../research/2026-12-visual/07-techniques.md` |
| No shipped web case | practice | None was looked for | Eleven pages built, 2026-12-28 | V07 "Shipped uses found" | `../research/2026-12-visual/07-techniques.md` |

## words

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Rise .85 s, five phrases 8% apart and 10% long, headline 44 to 112px | practice | Built in headless Chrome 154 with a GPU, one Mac; frames judged by the builder. One page, English, one serif face | Eleven pages built, 2026-12-28 | V07 ranking | `../research/2026-12-visual/07-techniques.md` |
| Scroll-driven animation: Chrome 115, Safari 26, Firefox 159 | spec | Baseline newly available 2026-10-27. The recipe marks it vendor | npm `web-features` 3.51.0 and `@mdn/browser-compat-data` 8.1.14, read December 2026 | V07 f7, WF, BCD | `../research/2026-12-visual/07-techniques.md` |
| One phrase dark and the rest grey in shipped use | practice | Apple's AirPods Pro 3 page, looked at | Eleven pages built, 2026-12-28 | V07 "Shipped uses found" | `../research/2026-12-visual/07-techniques.md` |
| Lines or phrases, not letters | practice | Adrian Roselli, 2026-02; the URL was not recorded | Eleven pages built, 2026-12-28 | V07 ROSELLI | `../research/2026-12-visual/07-techniques.md` |

## Derived numbers

- Film rest: (14 + 27) / 100 = 41% of 9 s, or 3.7 s; picked loops 2.5 / 12 = 21% to 2.7 / 11 = 25%.
- Frames per screen in the opening object: 60 / 1.5 = 40 a screen.
- Without a graphics card: 135 / 17 = 7.9, so about 8 times longer.

## Left out

| Finding | Reason |
| --- | --- |
| Live 3D of a product that a visitor turns | Not built in this study (V04) |
| One studio's sequence of 1,182 frames (V04 OPT) | A campaign budget, not a default; the recipe no longer names it |
| Transparent video | Written, never played in a browser (V04) |
