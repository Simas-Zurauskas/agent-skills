# Chart morph

A chart that changes shape when the range or the filter changes, with the headline figure rolling to its new
value, where a swap would lose the thread.

Where: everyday screens. Dashboards, usage, money, health, energy, any figure seen over day, week and year.

## When it fits

The same measure is shown over another period or group. The viewer should understand "this is the same data,
seen differently", and see where the new shape differs.

## When it does not

- The y axis changes what it measures (cost to count). A morph suggests a link that is not there. Cross-fade.
- The value updates every second. Rolling digits then never rest.
- People flip ranges many times a minute to compare. Switch at once.

## Build

**One point count for every range.** Resample each series to the same 241 points with a monotone cubic, so
any shape can move into any other and the line never dips below real values.

```js
const N = 241;
const mono = p => { const n = p.length, m = [], d = [];
  for (let i = 0; i < n-1; i++) d.push(p[i+1]-p[i]);
  m[0] = d[0]; m[n-1] = d[n-2];
  for (let i = 1; i < n-1; i++) m[i] = d[i-1]*d[i] <= 0 ? 0 : 2*d[i-1]*d[i]/(d[i-1]+d[i]);
  return x => { const i = Math.min(n-2, x|0), t = x-i, a = t*t, b = a*t;
    return p[i]*(2*b-3*a+1)+m[i]*(b-2*a+t)+p[i+1]*(-2*b+3*a)+m[i+1]*(b-a); }; };
for (const r of Object.values(R)) { const f = mono(r.pts), mx = Math.max(...r.pts)*1.06;     // each range fills its own height
  r.y = [...Array(N)].map((_, i) => f(i/(N-1)*(r.pts.length-1))/mx); }
```

**Each point is a spring.** Points further right are slower, so the change reads as a wave with a direction.

```js
const Y = Float64Array.from(R.day.y), V = new Float64Array(N); let raf = 0, last = 0, age = 1, fade = 1, key = 'day';
const loop = t => { const dt = Math.min(.034, (t-last)/1000); last = t; age += dt; let busy = false; const T = R[key].y;
  for (let i = 0; i < N; i++) { const w = 2*Math.PI/(.36+.16*i/N), d = Y[i]-T[i], c = V[i]+w*d, e = Math.exp(-w*dt);
    Y[i] = T[i]+(d+c*dt)*e; V[i] = (c-w*(d+c*dt))*e;
    if (Math.abs(d) > .0006 || Math.abs(V[i]) > .004) busy = true; else { Y[i] = T[i]; V[i] = 0; } }
  fade = Math.min(1, age/.3);                       // axis labels switch at once and fade in. They never slide
  draw(); raf = busy || fade < 1 ? requestAnimationFrame(loop) : 0; };
const set = k => { key = k; age = 0; setNum(R[k].sum);
  if (RM.matches) { R[k].y.forEach((v, i) => { Y[i] = v; V[i] = 0; }); fade = 1; draw(); }
  else if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
```

`draw()` strokes `Y` on a canvas and writes the tick labels at opacity `fade`; `setNum()` rolls the figure
(below). A change of range in mid-move needs nothing extra: the springs carry on.

```js
const px = i => pad+i/(N-1)*(W-2*pad), py = v => H-46-v*(H-80);      // W, H, pad: from the ResizeObserver
const draw = () => { x.clearRect(0, 0, W, H); const line = new Path2D(); for (let i = 0; i < N; i++) line.lineTo(px(i), py(Y[i]));
  const area = new Path2D(line); area.lineTo(px(N-1), H-34); area.lineTo(px(0), H-34); x.fillStyle = areaGradient; x.fill(area);
  x.lineWidth = 2.8; x.lineJoin = x.lineCap = 'round'; x.strokeStyle = lineGradient; x.stroke(line);
  x.globalAlpha = fade; for (const [i, text] of R[key].ticks) x.fillText(text, pad+i/(R[key].pts.length-1)*(W-2*pad), H-10); x.globalAlpha = 1; };
new ResizeObserver(() => { const ratio = Math.min(devicePixelRatio, 2); [W, H] = [plot.clientWidth, plot.clientHeight];
  canvas.width = W*ratio; canvas.height = H*ratio; x.scale(ratio, ratio); draw(); }).observe(plot);
```

**Rolling digits.** Each column holds 0 to 9 and moves by `translateY`. Columns are matched from the right, so
14.6 to 109.9 adds a column on the left.

```css
.big{font-variant-numeric:proportional-nums lining-nums;line-height:1.06}
.d{display:inline-block;height:1.06em;overflow:hidden;mask:linear-gradient(#0000,#000 14% 86%,#0000);transition:width var(--t) var(--e)}
.d>span{display:block;transition:transform var(--t) var(--e);transform:translateY(calc(var(--n)*-1.06em))}
.d i{display:block;width:max-content;font-style:normal;height:1.06em}
@media(prefers-reduced-motion:reduce){.d,.d>span{transition:none}}
```

```js
// per column, right to left, index i, new digit n; e is the column's inner span
e.style.transitionDelay = d.style.transitionDelay = (i*35)+'ms';
e.style.setProperty('--n', n);
d.style.width = e.children[n].offsetWidth+'px';      // each column takes the width of its digit
big.setAttribute('aria-label', '109.9 kilowatt hours');   // the whole figure once; columns are aria-hidden
```

`--t` and `--e` are the duration and curve from
`node <UC>/scripts/studio/spring.mjs --duration .45 --bounce 0` (`<UC>` is the ui-craft skill folder).

## Values that worked

| What | Value |
| --- | --- |
| Points | 241 for every range |
| Spring period | .36 s at the left edge to .52 s at the right, no bounce |
| Tick labels | Switch at once, fade in over .3 s |
| Digits | 610 ms each, 35 ms apart from the right; only changed columns move |
| Digit edges | Mask fading the top and bottom 14% |
| Figures | Proportional, with each column's width animated. Fixed-width figures left a gap in "14.6" |
| Headroom | Each range scaled to its own maximum × 1.06 |
| Range switch | A pill that slides under the pressed button in .48 s |

## Still, no script, reduced motion

Reduced motion: the line and the figure take their new values at once. No script: render the default range as
a still chart with its figure in text; the range buttons become links to pages for the other ranges. The
canvas has `role="img"` and a label; give the data as a table when the numbers matter.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| The line dips below zero between points | Monotone interpolation, as above |
| Tick labels slide to wrong places mid-way | Fade them. Never slide |
| A gap inside the figure | Proportional figures and animated column widths |
| The canvas stretches on resize | Redraw from a `ResizeObserver` |
| A screen reader reads ten digits per column | One `aria-label` on the figure, columns hidden |

## Tested

One home-electricity screen with sample data: day, week and year, a switch in mid-move, hover reading, desktop
and phone width, reduced motion. 62 frames a second. Headless Chrome 154 on one Mac. Not tested: bars, several
lines at once, or a live feed. `[practice]`
