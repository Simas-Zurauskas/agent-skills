# Light, depth and surfaces

Contents: When flat is right · Tokens from one ground colour · Light the ground · Raised parts and wells ·
Shadows · Dark and coloured grounds · A picture into its ground · Glass · Grain and banding · Finished parts ·
Cost · When it fails · Not tested.

Basis: computed styles of 14 shipped sites and 19 studies, 16 of which show the same content twice, cheap and
finished, so that only light, colour and material differ. All rendered in headless Chrome on one Mac and
judged by the researcher. `[practice]`

## When flat is right

Depth is a choice. Flat works when something else on the screen is rich: a drawing, the type, a picture.
Vercel's design guide rejects "glass effects... ornamental shadows, and fake depth" and separates with space
and hairlines. `[vendor]` Flat with nothing rich is what looked cheap. If you choose flat, name the rich
thing.

When there is depth, there is one light. Picture, top edges and shadows agree on where it comes from.

## Tokens from one ground colour

Every surface, line, ink and shadow is derived from one ground colour. Changing that one value gave eight
coherent looks in the test, from ice blue to terracotta to near black. Take the ground from the picture
([visual.md](visual.md), Colours from the picture) or from the subject. Put `.lit` on every element that sets
a new `--ground`.

Light ground, L .90 to .96:

```css
.lit{
  --ground:oklch(.935 .016 225);  --sx:0;   /* 0 = light from above, .35 = above left */
  --sunken: oklch(from var(--ground) calc(l - .024) calc(c*1.1) h);
  --raised: oklch(from var(--ground) calc(l + (1 - l)*.74) calc(c*.45) h);
  --overlay:oklch(from var(--ground) calc(l + (1 - l)*.93) calc(c*.25) h);
  --shade:  oklch(from var(--ground) calc(l*.32) calc(c*1.5 + .018) h);   /* shadow colour */
  --glint:  oklch(from var(--ground) .998 calc(c*.3) h);
  --ink:    oklch(from var(--ground) .25  calc(c*.8 + .008) h);
  --ink2:   oklch(from var(--ground) .465 calc(c*.9 + .010) h);
  --hair:   oklch(from var(--shade) l c h/.11);
  --edge: inset 0 1px 0 var(--glint);
  --e1: 0 0 0 .5px oklch(from var(--shade) l c h/.16),
        calc(var(--sx)*1px) 1px 1px -.5px oklch(from var(--shade) l c h/.12),
        calc(var(--sx)*2px) 2px 3px -1px  oklch(from var(--shade) l c h/.08);
  --e2: 0 0 0 .5px oklch(from var(--shade) l c h/.13),
        calc(var(--sx)*1px) 1px 1px -.5px  oklch(from var(--shade) l c h/.09),
        calc(var(--sx)*3px) 3px 4px -1.5px oklch(from var(--shade) l c h/.07),
        calc(var(--sx)*8px) 8px 12px -4px  oklch(from var(--shade) l c h/.08),
        calc(var(--sx)*18px) 18px 28px -10px oklch(from var(--shade) l c h/.10);
  --e3: 0 0 0 .5px oklch(from var(--shade) l c h/.14),
        calc(var(--sx)*2px) 2px 3px -1px   oklch(from var(--shade) l c h/.10),
        calc(var(--sx)*8px) 8px 12px -4px  oklch(from var(--shade) l c h/.10),
        calc(var(--sx)*24px) 24px 36px -12px oklch(from var(--shade) l c h/.13),
        calc(var(--sx)*56px) 56px 90px -24px oklch(from var(--shade) l c h/.20);
  --well: inset 0 0 0 .5px oklch(from var(--shade) l c h/.12),
          inset calc(var(--sx)*1px) 1px 2px oklch(from var(--shade) l c h/.13), 0 1px 0 var(--glint);
}
.card{background:linear-gradient(170deg,var(--overlay),var(--raised) 75%);box-shadow:var(--edge),var(--e2)}
.field{background:var(--sunken);box-shadow:var(--well)}
```

Dark ground, L .17 to .30. Add `.dark` and replace:

```css
.lit.dark{
  --ground:oklch(.185 .010 250);
  --sunken: oklch(from var(--ground) calc(l - .035) c h);
  --raised: oklch(from var(--ground) calc(l + .038) calc(c*1.1) h);
  --overlay:oklch(from var(--ground) calc(l + .078) calc(c*1.2) h);
  --shade:  oklch(from var(--ground) calc(l*.25) c h);
  --glint:  oklch(from var(--ground) .97 calc(c*1.5) h/.10);
  --ink:    oklch(from var(--ground) .94 calc(c*.5) h);
  --ink2:   oklch(from var(--ground) calc(l*.4 + .645) calc(c*1.1) h);
  --hair:   oklch(from var(--ground) .97 c h/.075);
  --edge: inset 0 1px 0 var(--glint), inset 0 0 0 .5px oklch(from var(--ground) .97 c h/.07);
  --e1: 0 0 0 .5px oklch(from var(--shade) l c h/.7), 0 1px 2px oklch(from var(--shade) l c h/.5);
  --e2: 0 0 0 .5px oklch(from var(--shade) l c h/.8), 0 2px 4px -1px oklch(from var(--shade) l c h/.5),
        0 14px 28px -8px oklch(from var(--shade) l c h/.6);
  --e3: 0 0 0 .5px oklch(from var(--shade) l c h/.9), 0 4px 8px -2px oklch(from var(--shade) l c h/.5),
        0 18px 32px -6px oklch(from var(--shade) l c h/.6), 0 48px 90px -12px oklch(from var(--shade) l c h/.8);
  --well: inset 0 1px 2px oklch(from var(--shade) l c h/.7), inset 0 0 0 .5px oklch(from var(--shade) l c h/.6),
          0 1px 0 oklch(from var(--ground) .97 c h/.055);
}
```

Coloured ground, L .36 to .46. Set `--ground` yourself, add `.mid` and replace:

```css
.lit.mid{
  --sunken: oklch(from var(--ground) calc(l - .06) c h);
  --raised: oklch(from var(--ground) calc(l + .04) c h);
  --overlay:oklch(from var(--ground) calc(l + .08) calc(c*1.02) h);
  --shade:  oklch(from var(--ground) calc(l*.42) calc(c*.9) h);
  --glint:  oklch(from var(--ground) .95 .05 h/.26);
  --ink:    oklch(from var(--ground) .985 .01 h);
  --ink2:   oklch(from var(--ground) .925 .03 h);
  --edge: inset 0 1px 0 var(--glint), inset 0 0 0 .5px oklch(from var(--ground) .95 .04 h/.12);
  --e1: 0 0 0 .5px oklch(from var(--shade) l c h/.55), 0 1px 2px oklch(from var(--shade) l c h/.45);
  --e2: 0 1px 2px oklch(from var(--shade) l c h/.45), 0 10px 18px -6px oklch(from var(--shade) l c h/.42),
        0 34px 50px -20px oklch(from var(--shade) l c h/.65);
  --well: inset 0 1px 2.5px oklch(from var(--shade) calc(l*.7) c h/.55), 0 1px 0 oklch(from var(--ground) .95 .04 h/.13);
}
```

- **Four surfaces are enough:** sunken, ground, raised, overlay. Atlassian uses the same four. `[vendor]`
- **Three shadows are enough:** e1 for controls, e2 for resting cards, e3 for dialogs and dragged things.
  Nothing at rest needed e3; a resting card with e3 looked heavy.
- **Neutrals** read clean at chroma .006 to .016. A ground at L .918, chroma .010, hue 120 looked dirty; L .932
  with .015 fixed it. Take the hue from the subject, not pale cream by default.
- **Direction.** Every outer shadow read on the 14 sites had an x offset of 0. Use `--sx:0` for app screens and
  about .35 for a posed object, and move the ground's light to the same side.
- Second ink on cards measured 4.7:1 or more on all eight test grounds. Measure yours.

## Light the ground

Light the ground before styling anything on it. A flat ground makes good cards look pasted on.

```css
.ground{background:
  radial-gradient(90% 70% at 30% 0, oklch(from var(--ground) calc(l + .045) c h), transparent),
  radial-gradient(90% 60% at 70% 110%, oklch(from var(--ground) calc(l - .045) calc(c*1.25) h), transparent),
  var(--ground)}
```

One soft light area where the light comes from (L +.03 to +.05) and one darker area opposite (L -.045 to
-.055, slightly more chroma). A saturated ground takes far more: +.17 and -.12. Put the light under the
content: a white sheen laid over a window washed out its text.

## Raised parts and wells

Every raised thing gets a top edge (`--edge`). Every field, track and slot is a well: a slightly darker fill, an
inner shadow at the top and a light line under the lower edge (`--well`). The pair makes a form, a switch or a
dial look machined. Linear, Raycast, Clerk and Resend all ship inset top highlights. `[converged]`

Keep the finish quiet on things pressed often. A button with a 9-point lightness range, a dark outline and a
bright rim looked like a 2010 gel button; 5.5 points and a rim at 32% fixed it.

```css
.b{--c:oklch(.505 .088 182);--deep:oklch(from var(--c) calc(l*.52) calc(c*.75) h);color:oklch(.99 .01 182);
 background:linear-gradient(oklch(from var(--c) calc(l + .035) c h),oklch(from var(--c) calc(l - .02) c h));
 box-shadow:inset 0 1px 0 oklch(from var(--c) .90 .06 h/.32),
  0 0 0 .5px oklch(from var(--c) calc(l*.72) c h),0 1px 2px oklch(from var(--deep) l c h/.32),
  0 3px 5px -1px oklch(from var(--deep) l c h/.20),0 10px 16px -8px oklch(from var(--deep) l c h/.34)}
.b:active{background:linear-gradient(oklch(from var(--c) calc(l - .055) c h),oklch(from var(--c) calc(l - .025) c h));
 box-shadow:inset 0 1.5px 3px oklch(from var(--deep) l c h/.6);transform:translateY(.5px)}
```

Pressed inverts the light. Disabled loses its material: a flat fill and no shadow. A handled object (a dial,
a switch) is a dish, a groove and a knob, each lit on the light side and shaded opposite, with the lit arc as
the only colour.

## Shadows

A shadow is a thin ring, a contact shadow and one or two wide soft ones with negative spread. Negative spread
keeps the shadow under the object, so it reads as height and not as a grey halo. One shipped site uses a 1px ring, then y
and blur of 1, 3, 6, 12 and 24px with spread at minus half, all at one alpha of 2.4% or 5%. `[practice]`
Take the shadow colour from the ground (`--shade`) on a tinted page. Shipped sites split on this: some tint,
some use black.

## Dark and coloured grounds

- **Dark: tone and edges first, shadow last.** Raise surfaces by L +.038 and +.078, add a light top edge at
  about 10%, and use shadow alpha of .5 to .8. Atlassian says the same: lighter surfaces carry elevation in
  dark mode. `[vendor]`
- **Dark is a wide light range, not a theme.** Keep most of the frame near the ground and spend brightness on
  one thing.
- **Coloured: cards are lighter tints of the ground, never white.** White cards with grey shadows on green
  look like a kit on a coloured page.
- Glow is for things that emit light: a playing control, a lit arc. Not around cards.

## A picture into its ground

The largest gain of all the studies: a photograph in a rounded box on white reads as a template; the same
photograph full width, fading into a ground of its own hue, makes one world. It worked on three photographs,
two dark and one light.

1. Take the ground from the picture: `node <UC>/scripts/studio/palette.mjs IMAGE` (`<UC>` is the ui-craft
   skill folder). A picture whose lower edge is lighter than about L .62 asks for a light ground.
2. Fade the picture with an eased mask that starts below its subject:

```css
.photo{position:absolute;inset:0 0 34%;mask:linear-gradient(#000 0 46%,rgb(0 0 0/.88) 57%,
 rgb(0 0 0/.62) 69%,rgb(0 0 0/.30) 82%,rgb(0 0 0/.09) 93%,transparent)}
```

3. Put the text on the solid part (second ink measured 6.5:1 there). Choose pictures with a calm lower third.

## Glass

Use glass only over a picture or scrolling content, and tint it dark enough to read. The usual recipe (white
at 18%, blur 10px) measured 1.45:1 for small text over a pale sky. A dark tint from the picture at 66 to 68%
with blur 26px and saturate 1.7 measured 5.5:1.

```css
.p{position:relative;background:linear-gradient(170deg,oklch(.31 .032 240/.68),oklch(.23 .026 238/.66) 60%);
 backdrop-filter:blur(26px) saturate(1.7);
 box-shadow:inset 0 1px 1px oklch(.95 .02 240/.16),0 12px 24px -8px oklch(.12 .02 240/.45),0 40px 70px -20px oklch(.10 .02 240/.65)}
.p::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;
 background:linear-gradient(165deg,oklch(.97 .02 240/.55),oklch(.97 .02 240/.12) 32%,oklch(.97 .02 240/.05) 62%,oklch(.97 .02 240/.22));
 mask:linear-gradient(#000 0 0) exclude,linear-gradient(#000 0 0) content-box}
```

Hue 240 is that picture's hue; replace it. The uneven rim reads as glass; an even white border reads as a
sticker. Glass as a card style everywhere is a trend skin.

**Blur under a header.** Three layers over a 140px strip, then a fade in the ground colour, which does most of
the work: keep it at 93% or more behind the title. Mask the list out under a floating tab bar, or its text
shows through.

```css
.pb i{position:absolute;inset:0}
.pb i:nth-child(1){backdrop-filter:blur(1px);mask:linear-gradient(#000 60%,transparent)}
.pb i:nth-child(2){backdrop-filter:blur(3px);mask:linear-gradient(#000 42%,transparent 80%)}
.pb i:nth-child(3){backdrop-filter:blur(8px);mask:linear-gradient(#000 24%,transparent 62%)}
```

## Grain and banding

```css
.grain{position:absolute;inset:0;pointer-events:none;mix-blend-mode:soft-light;opacity:.18;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Cfilter id='n' x='0' y='0' width='1' height='1' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='1.6 0 0 0 -.3 1.6 0 0 0 -.3 1.6 0 0 0 -.3 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='256' height='256' filter='url(%23n)'/%3E%3C/svg%3E")}
```

Grain is a material on a picture or an atmosphere, at .18 to .30; at .40 it shows as noise. Not over an app
screen, and not as the page's only finish. It is not a general cure for banding in CSS gradients: Chrome
dithered them in the test `[practice]`, and Firefox does from version 145; WebKit's bug is still open, so check soft dark
gradients in Safari. `[vendor]` For a compressed image, lay `scripts/studio/noise-128.png` over it
([recipes/atmosphere.md](recipes/atmosphere.md)). Sample pixels to prove a faint layer is there: the first
grain layer in the test rendered as nothing.

## Finished parts

| Part | What made the difference |
| --- | --- |
| List | One sheet, not ruled rows. Lines start at the text and fade out at the right. The current row lifts out 8px wider than the sheet |
| Workspace | The sidebar lies on the ground; the canvas is a raised sheet 8px from the edge; columns are wells. A dragged card has e3 and a 1.1° tilt |
| Floating window | Two blurred shapes behind it: near (10px, 22px, blur 14px, 42%) and far (46px, 78px, blur 46px, 50%, scaled .93), offset to match the light on the ground |
| Dialog | The scrim is the ground's shadow colour, 34% in the centre and 60% at the edges, not black at 50%. The page behind shrinks to .965 |
| Chart | The area fill fades as (1 - y)² instead of a flat 20%. The past is bright, the future 42%. The current value is a small lit bead |

## Cost

300 cards scrolling at 1440 by 900, 2x, software rendering. Relative only; with the GPU on, no difference
showed. `[practice]`

| Technique | Draw, ms a frame | fps |
| --- | --- | --- |
| Border only | 2.9 | 61 |
| Five-layer shadow, with gradient and inset edge | 2.3 | 61 |
| One fixed bar, blur 20px | 6.0 | 61 |
| Three-layer blur under a header | 14.8 | 61 |
| Full-screen grain, soft-light | 12.3 | 60 |
| Blur on every card | 29.3 | 33 |

Layered shadows are cheap when still. Blur belongs on one or two fixed elements, never on repeated cards. To
animate a shadow, fade a second layer's opacity.

## When it fails

| What you see | Fix |
| --- | --- |
| A nested area keeps the outer colours | Put `.lit` on the element that sets `--ground` |
| A dark halo behind a panel on a photograph looks like dirt | Darken the whole photograph gently, 10 to 30%, not a patch |
| SVG gradients vanish when a hidden copy uses the same ids | Unique ids per instance |
| Two blurred blobs on a diagonal gradient | An atmosphere needs a place and a light source ([recipes/atmosphere.md](recipes/atmosphere.md)) |
| Shadows and gradients gone in forced colours | Keep a transparent border on every control and card |

## Not tested

Safari, Firefox, real phones, wide-gamut screens and forced colours. Relative colour (`oklch(from ...)`) and
`mask ... exclude` need a support check for the project's browsers; where they fail, paste the computed
values. Light that follows a pointer or the scroll was not built.
