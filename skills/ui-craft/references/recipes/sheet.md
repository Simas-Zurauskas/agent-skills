# Sheet that follows the hand

A sheet, drawer or player that can be dragged, thrown, caught in mid-flight and reversed, with everything on
screen driven by one number.

Where: both. Mostly everyday screens on a phone: a player, a cart, a map panel, filters, a detail drawer.

## When it fits

Something small expands into something full, many times a day, and touch is the main input.

## When it does not

- The panel opens rarely and only from a button. Use a timed transition.
- Desktop with a mouse as the main input. Use a dialog or a side panel.
- The sheet's content scrolls and there is no clear area to drag from.

## Build

One spring holds position and speed. `x` runs from 0 (small) to 1 (full). The solution is exact, so it is
stable at any frame rate and can start from any speed.

```js
class Spring { constructor(v){ this.x = this.to = v; this.v = 0; this.per = .38; this.b = 0; }
  step(dt){ const w = 2*Math.PI/this.per, z = 1-this.b, d = this.x-this.to;
    if (z >= 1) { const c = this.v+w*d, e = Math.exp(-w*dt); this.x = this.to+(d+c*dt)*e; this.v = (c-w*(d+c*dt))*e; }
    else { const q = w*Math.sqrt(1-z*z), e = Math.exp(-z*w*dt), s = Math.sin(q*dt), c = Math.cos(q*dt), B = (this.v+z*w*d)/q;
      this.x = this.to+e*(d*c+B*s); this.v = e*((B*q-z*w*d)*c-(d*q+z*w*B)*s); }
    if (Math.abs(this.x-this.to) < .0004 && Math.abs(this.v) < .004) { this.x = this.to; this.v = 0; return false; }
    return true; } }

const S = new Spring(0), RM = matchMedia('(prefers-reduced-motion: reduce)');
let raf = 0, last = 0, g = null;
const loop = t => { const dt = Math.min(.034, (t-last)/1000); last = t; const go = S.step(dt); render(); raf = go ? requestAnimationFrame(loop) : 0; };
const to = (v, vel = S.v) => { S.to = v; S.v = vel; S.b = Math.abs(vel) > 2.2 ? .12 : 0;      // bounce only after a real throw
  if (RM.matches) { S.x = v; S.v = 0; render(); return; }
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };

sheet.addEventListener('pointerdown', e => { if (e.target.closest('button')) return;
  cancelAnimationFrame(raf); raf = 0;                                    // grabbing stops the spring where it is
  g = { y: e.clientY, p: S.x, h: [[e.timeStamp, e.clientY]], moved: 0 }; sheet.setPointerCapture(e.pointerId); });
sheet.addEventListener('pointermove', e => { if (!g) return;
  g.h.push([e.timeStamp, e.clientY]); if (g.h.length > 6) g.h.shift();
  g.moved = Math.max(g.moved, Math.abs(e.clientY-g.y));
  let p = g.p-(e.clientY-g.y)/travel; if (p > 1) p = 1+(p-1)*.18; if (p < 0) p *= .25;   // resistance past the ends
  S.x = p; render(); });
const end = e => { if (!g) return; const a = g.h[0], b = g.h.at(-1);
  const vy = b[0] > a[0] && e.timeStamp-b[0] < 90 ? (b[1]-a[1])/(b[0]-a[0])*1000 : 0, v = -vy/travel;
  const tap = g.moved < 6; g = null;
  if (tap) return S.x < .5 ? to(1, 0) : to(S.to);
  to(S.x+v*.16 > .5 ? 1 : 0, v); };            // decide by where the throw would land, then hand over the finger's speed
sheet.addEventListener('pointerup', end); sheet.addEventListener('pointercancel', end);
```

`travel` is the distance in pixels between the two states. `render()` sets everything from `S.x`: the sheet, the
cover, the corners, the dimming and the page behind.

```js
const lerp = (a,b,t) => a+(b-a)*t, cl = (v,a=0,b=1) => Math.min(b, Math.max(a, v)),
      seg = (p,a,b) => { const t = cl((p-a)/(b-a)); return t*t*(3-2*t); };   // a part that moves only between a and b
// inside render(), with q = cl(S.x):
sheet.style.transform = `translate3d(0,${travel*(1-S.x)}px,0)`;
sheet.style.clipPath = `inset(0 ${lerp(8, 0, seg(q, 0, .35))}px ${lerp(H-BAR, 0, q)}px round ${lerp(20, 34, seg(q, 0, .5))*(1-seg(q, .9, 1))}px)`;   // BAR: height when small
cover.style.transform = `translate3d(${lerp(20, (W-size)/2, q)}px,${lerp(12, 56, q)}px,0) scale(${lerp(SMALL/size, 1, q)})`;   // SMALL, size: its two widths
mini.style.opacity = 1-seg(q, 0, .16);   full.style.opacity = seg(q, .45, .9);
page.style.transform = `scale(${lerp(1, .93, q)})`;   dim.style.opacity = .5*q;   page.inert = q > .5;
```

Also needed: a close button (the grip is a real `button`), Escape, `inert` on the page behind,
`touch-action:none` and `user-select:none` on the drag area, and on resize
`measure()`: `travel = H-BAR-MARGIN`, `size = Math.min(W-52, H*.46)`, then `render()`.

## Values that worked

| What | Value |
| --- | --- |
| Spring period | .38 s, no bounce |
| Bounce | .12, only when the release speed is above 2.2 (in sheet-travels per second) |
| Throw | Lands at `x + v × .16`; over .5 opens, under closes |
| Speed sample | Last six pointer points; ignored if the newest is older than 90 ms |
| Past the ends | 18% of the movement counts above 1, 25% below 0 |
| Tap | Under 6 px of movement |
| Page behind | Scale 1 to .93, dimmed to 50%, corners 0 to 26 px |
| Small text out, full text in | Out by x = .16; in between .45 and .9, so the two never overlap |
| Properties moved | `transform`, `opacity`, `clip-path` only |

## Still, no script, reduced motion

Reduced motion: the sheet jumps to its end state; dragging still works. No script: the sheet cannot move, so
the small state must link to a full page that holds the same content. Hidden parts get `visibility:hidden`,
not only zero opacity, so they cannot be focused or pressed.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| It fights scrolling | When the sheet's content scrolls, drag from the header or grip only |
| It feels dead after a throw | The finger's speed was not handed to the spring |
| It bounces on a tap | Bounce belongs to throws only |
| A grab in mid-flight jumps | Stop the frame loop on pointer down and start the drag from the current `x` |
| The two layouts show through each other | Give each part its own stretch of `x` with `seg` |

## Tested

One audio player on a phone-width page: tap, drag, throw, a grab in mid-flight at x = .575 that reversed
smoothly, Escape, reduced motion. 64 frames a second, worst frame 17 ms. Driven by scripted pointer events in
headless Chrome 154 on one Mac, not by a finger on a phone, and not with scrolling content inside the sheet.
`[practice]`
