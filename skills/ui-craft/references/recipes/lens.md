# Lens

A glass circle that is the thumb of a slider. It magnifies the point being read on a chart, a timeline or a
map, and bends the picture at its rim.

Where: everyday screens, one per screen. On a high page only when reading the point is the page's job.

## When it fits

The viewer needs one exact point out of a dense line: the tide at 14:50, the price on one day, the frame of a
recording. The lens earns its glass: it is the control, and it shows what the control selected.

## When it does not

- Glass as a style for cards, bars or buttons. That is a trend skin, and it dates fast.
- The value is already readable without help. Use a plain marker and a label.
- Text would pass under the lens and cannot be removed from it.

## Build

`<UC>` is the ui-craft skill folder.

**The control.** A real slider with a role, a label, values and keys. A spring makes it trail the pointer.

```html
<div class="lens" id="lens" role="slider" tabindex="0" aria-label="Time of day" aria-valuemin="0" aria-valuemax="1440">
  <div class="glass"><div class="in" id="in"><div class="world" id="w1"></div></div></div><div class="rim"></div></div>
```

```js
lens.addEventListener('keydown', e => { const s = {ArrowRight:15, ArrowLeft:-15, PageUp:60, PageDown:-60}[e.key];
  if (s) { e.preventDefault(); go(to+s); } });
// on every move: aria-valuenow, and aria-valuetext in words ("14:50, 2.4 metres")
```

**The magnified copy.** Inside the lens is a second copy of the same scene (`w1`), the full size of the first,
scaled by `Z` and shifted so the point under the lens centre stays at the centre:

```js
const Z = 1.32, r = D/2;                                   // D = lens width in px
lens.style.transform = `translate3d(${x-r}px,${y-r}px,0)`;
w1.style.transform   = `translate3d(${r-x*Z}px,${r-y*Z}px,0) scale(${Z})`;   // transform-origin: 0 0
```

**The bend.** A displacement map that is flat in the middle and bends only near the rim, applied three times
at slightly different strengths for red, green and blue, which gives the thin colour fringe of real glass.

```js
const makeLens = () => { const n = D*2, c = document.createElement('canvas'); c.width = c.height = n;
  const cx = c.getContext('2d'), im = cx.createImageData(n, n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const u = (i+.5)/n*2-1, v = (j+.5)/n*2-1, r = Math.hypot(u, v), k = (j*n+i)*4;
    const t = Math.min(1, Math.max(0, (r-.66)/.34)), f = r > 1 ? 0 : 1-Math.sqrt(1-t*t*.98);
    im.data[k] = 127.5-127.5*f*u/(r||1); im.data[k+1] = 127.5-127.5*f*v/(r||1); im.data[k+2] = 128; im.data[k+3] = 255; }
  cx.putImageData(im, 0, 0);
  const id = 'lens'+Date.now().toString(36), s = D*.40;            // a new map needs a new id
  const ch = (k, row) => `<feDisplacementMap in="SourceGraphic" in2="m" scale="${(s*k).toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="d${row}"/>
    <feColorMatrix in="d${row}" values="${[0,1,2].map(q => q === row ? [0,1,2,3,4].map(p => p === row ? 1 : 0).join(' ') : '0 0 0 0 0').join(' ')} 0 0 0 1 0" result="c${row}"/>`;
  defs.innerHTML = `<filter id="${id}" x="0" y="0" width="${D}" height="${D}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feImage href="${c.toDataURL()}" x="0" y="0" width="${D}" height="${D}" preserveAspectRatio="none" result="m"/>
    ${ch(1,0)}${ch(1.05,1)}${ch(1.1,2)}<feBlend in="c0" in2="c1" mode="screen" result="a"/><feBlend in="a" in2="c2" mode="screen"/></filter>`;
  document.getElementById('in').style.filter = `url(#${id})`; };
```

`defs` is the `<defs>` of an empty, zero-size SVG in the page. Rebuild the map when the lens size changes.

**Light on the glass**, in CSS: a bright arc toward the light, a weaker one opposite, a soft inner shade.

```css
.lens{border-radius:50%;touch-action:none;cursor:grab;box-shadow:0 22px 34px -14px #03202f8c,0 3px 8px #03202f33}
.glass{position:absolute;inset:0;border-radius:50%;overflow:hidden;transform:translateZ(0)}
.rim{position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 0 1px #ffffff59,inset 0 10px 18px -10px #ffffffd9,
  inset 0 -14px 22px -12px #06263a80,inset 0 -3px 5px -2px #ffffffa6}
.rim::before{content:"";position:absolute;inset:0;border-radius:50%;padding:2px;
  background:conic-gradient(from -70deg,#fff0,#fff 9%,#fff 17%,#fff0 30%,#fff0 58%,#ffffffb3 66%,#fff0 78%);
  mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
```

**Labels.** Hide text in the lens copy (`.glass .world text{display:none}`), and fade any label of the scene
beneath that comes within the lens radius plus 30 px. A label is readable or gone, never half under glass.
The reading itself is ordinary text elsewhere on the screen.

## Values that worked

| What | Value |
| --- | --- |
| Lens width | 152 px; 124 px under 700 px wide |
| Magnification | 1.32 |
| Bend | Flat to 66% of the radius, then to the rim; filter scale 40% of the width |
| Colour fringe | Scales × 1, 1.05, 1.1 for red, green, blue, joined with `screen` |
| Map size | Twice the lens width |
| Follow spring | Period .22 s, no bounce |
| Keys | Arrows 15 minutes, Page Up and Down 60 |
| Rim light | From the upper left, the same side as the light in the picture |

For glass as a surface, see [Glass](../light.md#glass).

## Still, no script, reduced motion

Without the filter the lens is a plain magnifier and still works. Reduced motion: it jumps to the pointer. No
script: draw the chart with its labels and state the current reading in text; the lens is not shown.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| Garbled letters | Never bend text. Take labels out of the lens copy and fade the ones beneath it |
| Glass everywhere | Keep it to the one tool |
| The bend is stale after a resize in Safari | One article reports that Safari caches the filter by id. Give each new map a new id `[practice]` |
| `backdrop-filter:url()` shows nothing outside Chromium | Filter a copy of the scene instead, as above `[vendor]` |
| Dragging selects page text | `user-select:none` on the page area and `preventDefault` on pointer down |
| The lens runs off the chart | Clamp the value so the whole circle stays inside |

## Tested

One tide chart over a photograph, desktop and phone width, drag, keys, the filter removed, reduced motion. 63
frames a second. Headless Chrome 154 on one Mac. The Safari and Firefox behaviour above is from sources, not
from renders there. Not tested: a lens over a map, over live video, or over a scene that itself moves.
`[practice]`
