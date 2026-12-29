# Instrument

One changing quantity, drawn exactly and large, with "now" marked. The figure and its curve are the picture.

Where: both. It is the home screen of an app, the hero of its landing page, and it reduces to a widget.

## When it fits

The product has one true number that changes and that people come to read: the heat of an oven, money left
this month, a train's delay, the level in a tank, the tide, tonight's sleep. The curve has a real shape, a real
unit and a meaningful "now".

## When it does not

- There is no such number, or there are five of equal weight. Five rings compete.
- The data would be invented.
- People need to compare many items. That is a table ([working.md](../working.md)).

## Build

SVG alone: the whole curve, the past part again on top, the marker.

```js
// viewBox 0 0 342 330, drawn 24 units past both edges so the curve runs off the screen
const y = x => 165 - 105 * Math.cos((x - 222) / 342 * Math.PI * 2.05);     // replace with the real series
const path = (to) => { let d = ''; for (let x = -24; x <= to; x += 3) d += (d ? 'L' : 'M') + x + ' ' + y(x).toFixed(1); return d; };
const now = 168, all = path(366), past = path(now);
svg.innerHTML = `
 <defs>
  <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2fb6d4" stop-opacity=".42"/><stop offset="1" stop-color="#2fb6d4" stop-opacity="0"/></linearGradient>
  <radialGradient id="glow"><stop stop-color="#ffd9a0" stop-opacity=".65"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>
 </defs>
 <path d="${all}L366 310L-24 310Z" fill="url(#fill)"/>
 <path d="${all}"  fill="none" stroke="#3d8798" stroke-width="2.5"/>                         <!-- future: dimmer -->
 <path d="${past}" fill="none" stroke="#8be4f5" stroke-width="3" stroke-linecap="round"/>   <!-- past: brighter -->
 <circle cx="${now}" cy="${y(now)}" r="34"  fill="url(#glow)"/>
 <circle cx="${now}" cy="${y(now)}" r="6.5" fill="#ffd9a0" stroke="#0c1a22" stroke-width="3"/>
 <text x="222" y="42" text-anchor="middle" fill="#e9f1f4" font-size="18" font-weight="500">17:13</text>`;
```

Then the figure above it:

```css
.value{font-size:88px;font-weight:500;letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums}
.value small{font-size:26px;margin-left:6px;letter-spacing:0;color:var(--ink2)}      /* the unit, about a third */
.screen{background:linear-gradient(#10212c,#0a141b 46%,#0c1a22)}                     /* a graded ground, not flat */
```

Colours here are the test's. Take yours from the subject, and keep the marker as the one warm or bright thing.

The curve can also be a line in a picture: in one test a lake's waterline is the wind forecast
([photograph.md](photograph.md)). To let people read an exact point, add a scrubber
([lens.md](lens.md)); to change the period, morph the curve ([chart-morph.md](chart-morph.md)).

## Values that worked

| What | Value |
| --- | --- |
| Figure | 60 to 110px (from the survey), one weight; the unit at about a third of its size |
| Curve | 2.5 to 3px; the past brighter than the future (the future at about 42%) |
| Fill | Fades to nothing. Fading as (1 - y)² looked better than a flat 20% |
| Marker | A small lit bead, 6.5px radius, with a 34px glow; it is the one bright point |
| Labels | Only at the turning points (the peak, the trough) and the one current value |
| Edges | The curve runs off both sides of the screen |
| Ground | Graded, two or three near tones |
| Secondary facts | Two to four, in a plain grid below, label small and value at 27px |
| Motion | Not built: let the marker glide when time changes, and loop nothing |

## Still, no script, reduced motion

It is a still. Render the SVG on the server or inline, so no script is needed for the first view. Give the
`<svg>` `role="img"` and a label with the value, the unit, the direction and the next turning point ("3.1 m and
rising, high at 17:13"). The figure itself is real text. Under reduced motion the marker jumps.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| A dark instrument looks empty | One lit point and one filled area, not more tiles |
| The large numeral touches the label above | Set its margin from the glyph, not the line box |
| Heavy condensed figures collide | Tracking near -1.5%, not -5% |
| A chart in every tile | One instrument per screen; the rest are plain figures |
| The curve dips below real values | Interpolate with a monotone cubic, not a loose spline |
| A status colour has no meaning | Green, amber and red only for status, and say the status in words too |

## Tested

One tide screen at phone size, as a still, with sample values; one finished chart beside its cheap twin; one
wind line on a photograph. Headless Chrome, one Mac, judged by the researchers. The gliding marker and a live
feed were not built. `[practice]`
