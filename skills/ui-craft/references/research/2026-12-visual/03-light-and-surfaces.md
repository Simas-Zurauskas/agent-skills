# 03. Light, depth, colour and material in CSS and SVG

Read on 2026-12-28. Basis: computed styles and first-screen captures of 14 shipped sites, and 19 studies built and
rendered in headless Chrome. In 16 studies the same content, type and near-identical geometry appear twice, cheap and
finished, so only light, colour and material differ. "Better" is the researcher's judgement of the renders; nobody
else compared them. The code that worked is in light.md and is not repeated here.

## Findings

**f1. The page's colour from its picture** was the largest gain of all the studies. A photograph in a rounded box on
white with a stock blue button reads as a template; the same photograph full width, fading into a ground of its own
hue, makes one world. One script did it for three photographs, two dark and one light.

**f2. Light the ground first.** One soft light area where the light comes from (L +.03 to +.05) and one darker area
opposite (L -.045 to -.055, slightly more chroma, hue moved by up to 18°). A saturated ground took +.17 and -.12.
Shipped: Mercury's first screen is four CSS gradient layers; Linear puts a 300px white glow at 3% in the corner of its
product window.

**f3. Everything from one ground colour.** One formula set gave eight coherent looks, from ice blue to terracotta to
near black. Linear replaced 98 variables a theme with base, accent and contrast in LCH.

**f4. On a coloured ground, cards are lighter tints of it.** White cards with grey shadows on green look like a kit on
a coloured page.

**f5. A shadow is a thin ring, a contact shadow and one or two wide soft ones with negative spread.** Clerk ships a
1px ring, then y and blur of 1, 3, 6, 12 and 24px with spread at minus half, all at one alpha (2.4% or 5%). Amie ships
the same series at 4 to 6%. Raycast and Craft stack four.

**f6. Top edge and well.** Linear, Raycast, Clerk and Resend all use inset top highlights. A slightly darker fill, a 1
to 2px inner shadow and a light line under the lower edge make the matching well.

**f7. Dark themes: tone and edges first, shadow last.** Raised by L +.038 and +.078, a top edge at about 10%, shadow
alpha .5 to .8. Atlassian says shadows are hard to see in dark mode, so lighter surfaces carry elevation. Linear's hero
steps from rgb(8,9,10) to (19,20,21) to (26,26,27) with 8% white rings.

**f8. Glass must be tinted.** White at 18% with blur 10px measured 1.45:1 for small text over a pale sky. A dark tint
from the photograph at 66 to 68%, blur 26px, saturate 1.7, measured 5.5:1.

**f9. An atmosphere needs a place and a light source.** Two blurred blobs could belong to any product; a sky with a
horizon, a glow behind ridges, haze and one lit train belongs to one.

**f10. Quiet finish on what is pressed often.** A button with a 9-point lightness range, a dark outline and a bright
rim looked like a 2010 gel button. A range of 5.5 points and a rim at 32% fixed it; white on it measured 5.1:1.

**Contradicting evidence.** Depth is a choice. Vercel's public design guide rejects "glass effects... ornamental
shadows, and fake depth". Family and Cursor are nearly flat on their first screens; Family carries the page with
illustration. Flat with nothing rich is what looked cheap.

## Measured values

- **Direction:** every outer drop shadow read on the 14 sites had an x offset of 0.
- **Neutrals:** chroma .006 to .016 read as clean. L .918 with chroma .010 at hue 120 looked dirty; L .932 with .015
  fixed it. Linear also warns that too much warmth looks "muddy".
- **Second ink on cards** measured 4.7:1 or more on all eight grounds, after fixes. Before them the measuring tool had
  found 3.1 (glass) and 3.9 to 4.0 (coloured cards) that the eye had passed.
- **Photograph into ground:** second ink on the solid part 6.5:1. A lower edge above L .62 asked for a light ground.
- **Grain:** .18 to .30 in soft light; at .40 plain noise. One first grain layer rendered as nothing.
- **Banding:** a dark, subtle CSS gradient changed value every 1.2px on average in Chrome, which already dithers.

Cost of 300 cards scrolling at 1440 by 900, 2x, software rendering. Relative only; with the GPU on no difference
showed, and the uncapped GPU test did not separate the techniques:

| Technique | Raster, ms a frame | Draw, ms a frame | fps |
| --- | --- | --- | --- |
| Border only | 1.0 | 2.9 | 61 |
| Five-layer shadow | 1.8 | 2.2 | 61 |
| Plus gradient and inset edge | 2.3 | 2.3 | 61 |
| One fixed bar, blur 20px | 1.0 | 6.0 | 61 |
| Three-layer progressive blur | 1.2 | 14.8 | 61 |
| Full-screen grain, soft-light | 3.0 | 12.3 | 60 |
| Blur on every card | 1.0 | 29.3 | 33 |

## What failed

| What happened | Fix |
| --- | --- |
| A white sheen over a whole window washed out its text | Light on the surface, under the content |
| A dark halo behind a panel on a photograph looked like dirt | Darken the whole photograph by 10 to 30% |
| A resting card with the largest shadow looked heavy | The middle shadow at rest |
| A nested area kept beige fields on a green ground | Formulas resolve where they are declared: put the class on the element that sets the ground |
| SVG gradients vanished when a hidden copy used the same ids | Unique ids |
| A pale cream ground with everything beige | A default by now; take the hue from the subject |
| A reflection under objects | Works only for a posed object on a dark glossy floor; the weakest of the kept studies |

## Sources, read 2026-12-28

| Key | Source |
| --- | --- |
| SITES | Computed styles of linear.app, raycast.com, stripe.com, vercel.com, family.co, cursor.com, culturedcode.com/things, craft.do, mercury.com, resend.com, clerk.com, amie.so, apple.com/os/macos, superhuman.com |
| LIN-24 | Linear, [How we redesigned the Linear UI](https://linear.app/now/how-we-redesigned-the-linear-ui), 2024-03-28 |
| LIN-26 | Linear, [Behind the latest design refresh](https://linear.app/now/behind-the-latest-design-refresh), 2026-03-12 |
| LIN-LG | Linear, [Linear Liquid Glass](https://linear.app/blog/linear-liquid-glass), 2025-10-21: blur, gradient, then a computed highlight; no values |
| COMEAU | Josh Comeau, [Designing beautiful shadows](https://joshwcomeau.com/css/designing-shadows/), updated 2026-04-27: one light, layers, colour-matched shadows, do not animate them. Sites split on colour: Stripe, Clerk, Mercury and Superhuman tint; Raycast, Craft and Amie mostly use black |
| ATL | Atlassian, [Elevation](https://atlassian.design/foundations/elevation): four surfaces, lighter in dark mode |
| VERCEL | Vercel, [design.md](https://vercel.com/design.md) |
| TUDOR | Ana Tudor, [Grainy gradients](https://blog.master.dev/grainy-gradients/), 2025-06-13: displacing a gradient with noise keeps its colours. Not tested |
| DITHER | [Mozilla bug 627771](https://bugzilla.mozilla.org/show_bug.cgi?id=627771), fixed in 145; [WebKit bug 90339](https://bugs.webkit.org/show_bug.cgi?id=90339), still open |

Photographs: "The silence of light" and "Muir Woods, United States" (Wikimedia Commons, CC0), "Misty
morning-Chugach-SAO-013" (public domain).

## Not checked

Safari, Firefox, phones, wide-gamut screens, forced colours, the cost on a weak phone, light that follows a pointer or
scroll. The sites were read on first load, without menus or sign-in. Contrast was measured on the text named above, not
on every string.
