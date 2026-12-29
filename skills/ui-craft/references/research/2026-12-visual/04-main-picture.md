# 04. Making the main picture

Read and built on 2026-12-28, on an M1 Max with 32 GB. The code and values that worked are in the recipes named below.
"Tested" was built and rendered; "seen" is a render or code looked at; "judgement" is the researcher's.

## Findings

**f1. A path tracer can be installed as a Python package** (`bpy`), with no Blender app, account or key. A scene is
about 15 lines. Tested.

**f2. Light first, object second.** One large soft key above and behind, a thin strip at each side, a weak card in
front, each light fading from centre to edge. Glossy things are mirrors, so the reflected shape of the light shows the
material. In a side-by-side render even panels gave a brighter, flatter room and faded panels gave the wall a gradient
and the object more form; the metal itself changed little. Tested, and in the product lighting guides below.

**f3. Re-light a cut-out for its ground.** The first cut-out turned brown on a white page and vanished on black. Tested.

**f4. Real screens in the scene, with checked colours.** A filmic transform turned an interface white from 252 to 241;
the exact mode gave 252, 252, 250. Tested.

**f5. A shadow far to the side shows depth.** A window a hand's width off a wall under one small high key reads as a
real object; a centred CSS drop shadow does not. Seen.

**f6. A product film shows one useful thing with one object that never leaves the screen.** Built once: a receipt
arrives, is read and files itself beside its payment, and "3 left" becomes "2 left". Seen in two picked loops as well.

**f7. The finished state is the base style.** Under reduced motion the check reported "nothing moves" and "stuck
hidden: none". Tested.

**f8. An atmosphere needs a physical cause.** A flat noise version looked like a screensaver with stripes and a seam; a
version that marches light through a cloud looked like a photograph. Seen.

**f9. Dither twice.** The longest flat run in the sky was 9px in the PNG and 16 to 24px in WebP and AVIF. A 14 KB noise
tile over the AVIF brought it from 17px to 6px. Tested.

**f10. Join a photograph at a real line in it.** One forecast was drawn as a lake's surface, at .5215 of the picture's
height. Seen, once.

**f11. Pre-render by default.** A 5 s loop was 445 KB and needed no script. GitHub swaps an SVG for its live globe over
600 ms and lowers quality below 55.5 frames a second (GH).

**f12. Look at five frames or crops.** Most studies were wrong the first time in a way the code did not show: a black
light, a brown metal, a tick hidden behind paper. Tested.

The table of which visual suits which product is judgement, as is "choose the one that shows the product itself". So
are the direction values for live 3D, illustration and data or type, none of which was built here.

## Values and cost

| Piece | Time | Size |
| --- | --- | --- |
| Object still, 1600 by 900, 128 samples | 17 s on the GPU, 135 s on the CPU | 44 KB WebP |
| Cut-out, 1200 by 1000 | 15 to 21 s | 37 to 46 KB WebP |
| Phone or window, 1600 by 1000 | 13 to 15 s | 27 KB WebP |
| Loop, 1280 by 800, 120 frames | 723 s, with other work running | 445 KB MP4 |
| Cloud dawn, 2400 by 1500 | 18 to 21 s | 29 KB AVIF, 47 KB WebP |
| Lake photograph, 2400 wide | not timed | 70 KB WebP |

Setup downloads about 255 MB and takes about 770 MB on disk. The first GPU run prepared for 190 s. The film: 9 s, rest
14%, undo 5%, arrive 11%, read 14%, act 11%, confirm 7%, then rest.

## Evidence against this advice

Launch-video guides disagree on real screens: some insist on them, others say never to show the interface at its true
size (vendor guides, weak). Frame sequences scrubbed by scroll are heavy: one studio's page used 1,182 frames on desktop
(OPT). Rive's web runtime is 222 to 648 KB compressed (RIVE).

## Sources, read 2026-12-28

| Key | Source |
| --- | --- |
| BPY | pypi.org/project/bpy, GPL-3.0 |
| GH | GitHub, [How we built the GitHub globe](https://blog.github.com/engineering/engineering-principles/how-we-built-the-github-globe/); also stripe.com/blog/globe |
| OPT | Codrops, [scroll-synchronised frame sequences for OPTIKKA](https://tympanus.net/codrops/2025/10/16/creating-smooth-scroll-synchronized-animation-for-optikka-from-html5-video-to-frame-sequences), 2025-10-16 |
| RIVE | rive.app/docs/runtimes/runtime-sizes |
| GRAD | alexharri.com/blog/webgl-gradients |
| LIGHT | Product lighting articles on PetaPixel, Fstoppers, Squareshot and Zoner; softbox guides by xo3d and aztech3d. No single URL was recorded |
| LIC | polyhaven.com/license and docs.ambientcg.com/license (CC0); unsplash.com/license; pexels.com/license; Wikimedia Commons reuse page; nasa.gov/nasa-brand-center/images-and-media (no logos, no implied endorsement) |

Photograph: "The silence of light", Simon Buchou, CC0, Wikimedia Commons.

## Not checked or not finished

- Not built: live 3D, a crafted illustration, a data or type piece, a scroll scene, a view transition (illustration and
  data were built in study 02, techniques in study 07).
- Transparent video was written and never played in a browser.
- On a dark cut-out the glass is blacker than the page and reads slightly as a hole.
- The line under the headline of the cloud dawn measures about 4:1 and passes only as large text.
- The loop's seam differs by .64 grey levels against at most .43 elsewhere; it was not watched playing.
- Nothing ran on Windows, Linux or a phone. The study pages did not go through the full floor check.
