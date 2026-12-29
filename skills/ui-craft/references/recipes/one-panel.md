# One panel

One menu panel for all triggers in a bar. It moves and reshapes between items, and its content slides in the
direction of travel, where separate menus would blink.

Where: everyday screens and web navigation on desktop. On a phone the panel is a full-width list.

## When it fits

A bar has three or more triggers that each open a rich menu: links with a line of description, a picture, two
columns. People sweep the pointer along the bar. The viewer should feel the menus belong together.

## When it does not

- Each menu holds two or three plain links. A plain menu is better.
- The product is an app with a sidebar. Leave the sidebar alone.
- Anything larger than a menu. Animating width and height costs layout.

## Build

```html
<nav aria-label="Main"><ul class="bar" id="bar">
  <li><button aria-expanded="false">Routes</button></li>
  <li><button aria-expanded="false">Freight</button></li>
  <li><button aria-expanded="false">Help</button></li></ul></nav>
<div class="panel" id="panel"><div class="pg two">…</div><div class="pg one">…</div><div class="pg three">…</div></div>
```

Each `.pg` is one menu with its own fixed width. The browser places the panel under the active trigger; only
its left edge and size animate.

```css
.bar button.on{anchor-name:--now}
.panel{position:absolute;left:28px;top:80px;overflow:hidden;width:var(--w,560px);height:var(--h,300px);
  opacity:0;visibility:hidden;translate:0 -6px;scale:.975;transform-origin:120px 0;
  transition:opacity .14s,translate .14s,scale .14s,visibility 0s .14s}
@supports(top:anchor(bottom)){.panel{position-anchor:--now;top:calc(anchor(bottom) + 10px);left:max(20px,calc(anchor(left) - 18px))}}
.panel.open{opacity:1;visibility:visible;translate:0;scale:1;
  transition:opacity .16s,translate .3s var(--e),scale .3s var(--e),left var(--t) var(--e),width var(--t) var(--e),height var(--t) var(--e)}
.pg{position:absolute;left:0;top:0;opacity:0;visibility:hidden;translate:calc(var(--dir,1)*36px) 0;
  transition:opacity .12s,translate var(--t) var(--e),visibility 0s .12s}
.pg.was{translate:calc(var(--dir,1)*-36px) 0}
.pg.on{opacity:1;visibility:visible;translate:0;transition:opacity .22s .05s,translate var(--t) var(--e)}
@media(prefers-reduced-motion:reduce){.panel,.panel.open{transition:opacity .12s,visibility 0s;translate:0;scale:1}
  .pg,.pg.was,.pg.on{transition:opacity .12s;translate:0}}
@media(max-width:760px){.panel{left:12px!important;width:calc(100vw - 24px)}.pg{width:calc(100vw - 24px)!important}}
```

```js
const B = [...bar.querySelectorAll('button')], P = [...panel.querySelectorAll('.pg')]; let cur = -1, tm;
const open = i => { clearTimeout(tm); if (i === cur) return;
  const first = cur < 0; panel.style.setProperty('--dir', first ? 0 : Math.sign(i-cur));
  P.forEach((p, k) => p.classList.toggle('was', k === cur));
  if (first) panel.style.transition = 'none';             // first opening appears in place, never slides from the last spot
  B.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-expanded', k === i); });
  panel.style.setProperty('--w', P[i].offsetWidth+'px'); panel.style.setProperty('--h', P[i].offsetHeight+'px');
  if (!CSS.supports('top:anchor(bottom)')) panel.style.left = Math.max(20, B[i].offsetLeft-18)+'px';
  if (first) { P[i].style.transition = 'none'; P[i].style.translate = '0'; panel.offsetWidth;
    panel.style.transition = P[i].style.transition = P[i].style.translate = ''; }
  P.forEach((p, k) => { p.classList.toggle('on', k === i); p.inert = k !== i; });
  panel.classList.add('open'); cur = i; };
const close = () => { panel.classList.remove('open'); B.forEach(b => b.setAttribute('aria-expanded', false));
  B[cur]?.classList.remove('on'); P.forEach(p => p.classList.remove('on', 'was')); cur = -1; };
const later = () => { clearTimeout(tm); tm = setTimeout(close, 220); };   // a diagonal move toward the panel must not close it
B.forEach((b, i) => { b.onpointerenter = e => e.pointerType === 'mouse' && (cur < 0 ? tm = setTimeout(() => open(i), 70) : open(i));
  b.onclick = e => { if (cur === i && e.detail === 0) close(); else open(i); }; });    // keyboard press toggles
for (const n of [bar, panel]) n.addEventListener('pointerleave', e => e.pointerType === 'mouse' && later());
panel.addEventListener('pointerenter', () => clearTimeout(tm));
addEventListener('keydown', e => { if (e.key === 'Escape' && cur >= 0) { const b = B[cur]; close(); b.focus(); } });
addEventListener('pointerdown', e => { if (!e.target.closest('nav,.panel')) close(); });
```

`--e` and `--t` are what `node <UC>/scripts/studio/spring.mjs` prints
(`<UC>` is the ui-craft skill folder).

## Values that worked

| What | Value |
| --- | --- |
| Move and resize | .48 s, `spring.mjs`'s own default, no bounce |
| Content slide | 36 px in the direction of travel; old out in .12 s, new in over .22 s after .05 s |
| Open delay | 70 ms of hover, for the first opening only |
| Close grace | 220 ms |
| First opening | In place: 6 px rise, scale .975 to 1, .3 s |
| Panel offset | 10 px below the trigger, 18 px left of it, never closer than 20 px to the window edge |
| Anchor positioning, first versions | Chrome 157, Safari 27, Firefox 162 `[spec]` |

## Still, no script, reduced motion

Reduced motion: opacity only, no travel. Without anchor positioning the script sets `left`. No script: the
triggers must be links to section pages, or each menu a `details` element; the panel is an upgrade. Touch
opens by tap and closes by a tap outside.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| The panel slides in from where it last was | Switch transitions off for the first opening |
| It closes on the way from trigger to panel | Grace time, and cancel it when the pointer enters the panel |
| Hidden menus take focus | `inert` and `visibility:hidden` on every menu but the open one |
| Janky on a slow machine | Width and height cost layout. Keep the panel small, or cut the resize |
| It opens when the pointer only crosses the bar | The 70 ms delay |

## Tested

One ferry company's navigation with three menus of different size: hover sweep in both directions, click,
keyboard, Escape, a phone width, reduced motion, and the path without anchor positioning. Headless Chrome 154
on one Mac. Not rendered in Safari or Firefox, and not tried with a screen reader. `[practice]`
