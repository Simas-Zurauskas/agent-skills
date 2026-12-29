# Atmosphere

A place, an hour and its air as the ground of the screen, computed from a physical cause and rendered once to
a still.

Where: high pages; in an app the arrival, empty, waiting, focus and result screens, and the top 30 to 45% of a
home screen. Never behind body text, forms or tables, and never as a loop beside reading.

`<UC>` is the ui-craft skill folder.

## When it fits

The product is about a place, an hour or a state of rest: sleep, weather, travel, waiting, audio. The scene can
show a true state of the product: the hour, the forecast, how far the person has come.

## When it does not

- The data changes and the scene does not. Then it is wallpaper.
- The place is man-made (a kitchen, a street, a workshop). Use [photograph.md](photograph.md); a shader does
  air, water, cloud and rock, not rooms.
- The product has a real object or a good screen. That is the carrier.
- This round already has a landscape or a sky, and the product is not about places.

## Build

Name the cause first: where the sun is, what the air holds, what the surface is. Then one of three routes.

**1. A shader still.** Start from a scene in `<UC>/scripts/studio/scenes/`, or write your own for this place.

```bash
cd <UC>/scripts/studio
node air.mjs scenes/dawn.frag --values                                          # what the scene can vary
node air.mjs scenes/dawn.frag out/a.png --w 2400 --h 1500 --aa 3 --set height=.13
```

| Starter | Varies |
| --- | --- |
| `dawn.frag`: above a sea of cloud before sunrise | `height` of the sun (.05 first light, .13 dawn, .35 morning), `warmth` |
| `sea.frag`: open water and sky | `light` (0 night, .3 dusk, .55 low sun, 1 midday), `wind`, `sun` position |
| `mountain.frag`: a peak and a valley | `light` (0 night, .4 sunrise, .7 day, 1 midday), `fog` (0 clear, 1 closed) |

A scene defines `vec3 scene(vec2 uv, vec2 p)` in linear light and may use `hash`, `noise`, `fbm` and `srgb`. A
value is declared with its default: `uniform float light; // = .5  time of day`.

**2. One scene in several lights, for an app.** Render the same scene once per state and ship only the stills:
home at dawn, empty at night, waiting in fog, done in sun.

```bash
node air.mjs scenes/mountain.frag out/dawn.webp --w 2000 --h 1200 --set light=.4
node air.mjs scenes/mountain.frag out/fog.webp  --w 2000 --h 1200 --set light=.55 --set fog=.8
```

**3. CSS and SVG, no image.** For a header that must stay sharp at any size.

- Sky: about nine gradient stops. Pass from blue to amber through a near-neutral stop
  (`oklch(.76 .016 100)`); with chroma .040 there the sky showed a green band.
- Glow: an ellipse behind the land, `radial-gradient(46% 30% at 64% 66%, oklch(.97 .07 88/.85), ... transparent)`.
- Land: five ridge paths, the farthest close to the sky's colour and the nearest almost black. Each fades to
  a lighter tone at its foot, with a haze strip in front at opacity .55, .45, .32 and .12 from far to near.
- One small lit detail that belongs to the product (a row of train windows, a lamp), with a `drop-shadow` glow.
- A vignette, then grain at .30 ([light.md](../light.md), Grain and banding).

**Then put the words on it.** Deepen the sky behind the words in the sky's own colour, and put the noise back
after compression. A veil over the sun turns it grey: use a radial one behind the words, or end it above the
sun.

```css
.hero{background:url(noise-128.png),
  linear-gradient(rgb(26 52 74/.46),rgb(26 52 74/.42) 22%,rgb(26 52 74/.3) 32%,rgb(26 52 74/.1) 46%,rgb(26 52 74/0) 56%),
  url(dawn.avif) 50% 60%/cover}
```

`noise-128.png` is in `<UC>/scripts/studio/`. Take the page colours from the still with `palette.mjs` and
measure the text with `contrast.mjs` ([visual.md](../visual.md)).

## Values that worked

| What | Value |
| --- | --- |
| Depth | Three or more layers that lose contrast with distance; two or three hue families |
| Horizon | Off centre; at 42% of the height in the sea test |
| Words over sky | Headline 76px, weight 500, tracking -.04em; the veil above, top .46 fading to 0 at 56% |
| Panel on it | One, at the foot. Glass must be tinted to read ([light.md](../light.md), Glass) |
| Banding | Longest flat run in the sky: 9px in the PNG, 16 to 24px after WebP or AVIF, 6px with the noise tile |
| Cost | 2400 by 1500 at `--aa 3`: 2 s on a GPU. WebP: 265 KB for the sea at 2000 by 1250; 49 KB at 1600 by 1000 through `cwebp -q 58` |
| Phone | A separate crop: the subject fills the width |

## Still, no script, reduced motion

The result is a still, so no route needs a fallback. Across states, cross-fade the old light over the new in
about 1.4 s; under reduced motion, swap.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| A blurry gradient, blobs or a screensaver | No cause. Name the place; add a horizon, a sun, haze by distance and lit edges |
| Stripes in the sky | The noise tile over the compressed file |
| A dark band behind the headline | The veil is too steep. Stretch it over more of the height |
| Small text under the headline fails contrast | It measured about 4:1 in the test. Move it, or set it at 24px and up |
| Haze everywhere, nothing sharp | One crisp silhouette and a full range from dark to light |
| It could belong to any product | Put one true thing in it: the product's hour, place, route or lit detail |

## Tested

A cloud dawn with a headline and one glass panel; a sea and sky in one shader; one mountain in five lights
across nine app screens; one CSS and SVG night-train header; a sea at two hours. Headless
Chrome, one Mac, judged by the researchers. No city, room or crowd was tried.
`[practice]`
