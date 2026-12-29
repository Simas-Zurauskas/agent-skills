# Data field

The product's own records as the ground of the screen: one dot per record, rearranged between views, or a
continuous field with the controls floating on it.

Where: high pages, reports, and one key view of a dashboard or a map app. Not every dashboard tile.

## When it fits

The product holds many real records or a measured field, and seeing all of them says something a total
cannot. Every delivery this year, every seat in the hall, each note in a recording, wind over a coast.

## When it does not

- The data is invented, thin or private.
- A beginner needs one answer. Give that.
- A map would only be texture.

## Build: one dot per record

Compute every layout once and send them as position attributes. The vertex shader mixes two of them; one value
`t` from 0 to 1 moves everything.

```glsl
// a, b, d: the dot's place in three layouts. m = (magnitude, random delay, random side)
vec2 P(int s){ return s==0 ? a : s==1 ? b : d; }
float k = clamp(t*1.75 - m.y*.75, 0., 1.);            // each dot starts at its own moment, so the crowd flows
k = k*k*k*(k*(k*6.-15.)+10.);
vec2 p = mix(P(s0), P(s1), k), dir = P(s1) - P(s0);
p += vec2(-dir.y, dir.x) * sin(k*3.14159) * (m.z-.5) * .22;   // slight arcs, so dots do not cross in straight lines
```

```js
g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);   // premultiplied; the fragment writes vec4(c*a, a*.93)
records.sort((x, y) => x.size - y.size);                         // large dots are drawn last
let t = 1, raf = 0, last;
const loop = now => { t = Math.min(1, t + (now - last) / 1700); last = now; draw(); raf = t < 1 ? requestAnimationFrame(loop) : 0; };
const go = view => { if (t > .5) s0 = s1;                      // a click early in a move keeps the old start
  s1 = view; t = reduced || !g ? 1 : 0;                         // reduced motion and no WebGL: jump
  if (t === 1) return draw(); cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop); };
```

- Each view has one sentence that says what to see ("They follow the edges of the plates"). That sentence is
  the button, with `aria-pressed`.
- Axes and labels are SVG or HTML over the canvas. They fade in after the dots arrive (delay .7 s) and never
  slide.
- Draw a static layer (a coastline, a floor plan) on its own 2D canvas and fade it with `t`.
- Draw only while `t` changes.

A world map needs no library. This is the Natural Earth projection (T. Patterson; polynomial by B. Šavrič), in
units where the map is 2 by 1.04:

```js
const RAD = Math.PI/180, flat = (lon, lat) => { const f = lat*RAD, a = f*f, b = a*a;      // lon from -180 to 180
  return [lon*RAD*(.8707-.131979*a+b*(-.013791+b*(.003971*a-.001529*b)))/2.7354, f*(1.007226+a*(.015085+b*(-.044475+.028874*a-.005916*b)))/2.7354]; };
```

For a histogram, dot `j` of a bin stands at column `j % row` and height `floor(j/row)`; choose the largest cell at
which the tallest bin still fits.

## Build: a continuous field

Paint the field once to a 2D canvas. Each pixel takes its colour from a scale of four or five stops. Then
draw about 900 short streaks that follow the field's direction and fade in along their length (white, up to
50% opacity, .9px). Controls sit at the edges; detail arrives in a sheet over the lower part. The same scale colours the
cells of the table in the sheet, so picture and numbers explain each other.

## Values that worked

| What | Value |
| --- | --- |
| Move between layouts | 1.7 s for the whole crowd |
| Blending | Almost normal (alpha times .93). Fully additive light burned dense areas to pale yellow |
| Small dots | Under about 3px, draw solid squares; soft discs turn grey |
| Colour | A scale with meaning, three stops here, read again in the legend or table. It must still read in greyscale |
| Size | From the record (magnitude here), with a steep curve so the few large ones stand out |
| Ground | Dark and tinted, with one soft light area behind the densest part |
| Speed | 9,559 dots at 65 fps on the test Mac |

## Still, no script, reduced motion

Without WebGL, draw each layout once with canvas 2D and no travel. Under
reduced motion, jump between layouts. Without script, ship a still of the first view with the headline number
as text. The canvas has `role="img"` and a label that says what the dots are.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| Dense areas burn out | Not additive. Blend normally and draw large dots last |
| It reads as a particle demo | Each dot must be a record. State the count, the source and the dates on the page |
| An oddity in the data looks like a finding | Say it. In the test a row of dots at 10 km was the default used when depth is unknown |
| Labels arrive before the dots | Delay the axes until the move ends |
| Blurred on a phone | Cap the pixel ratio at 2 and resize the canvas with the layout |

## Tested

One page of 9,559 real earthquake records in three layouts (map, depth, histogram), at desktop and phone width,
with WebGL off and with reduced motion. One wind field on a phone screen with a table, drawn from a computed
sample field, not real data. Headless Chrome with a GPU, one Mac. Nothing in Safari, Firefox or on a real
phone. `[practice]`
