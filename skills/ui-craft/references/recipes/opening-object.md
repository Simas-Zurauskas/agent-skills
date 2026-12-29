# Opening object

A made object that comes apart along one axis as the page scrolls, played from a short pre-rendered image
sequence.

Where: high pages only, once. Never in an app: it has no use on the twentieth visit.

`<UC>` is the ui-craft skill folder.

## When it fits

The product is a physical thing whose inside is the argument: a lens, a watch movement, a speaker, a shoe
sole, a filter cartridge, a layered cake. The viewer can name four parts afterwards.

## When it does not

- Software. Its "inside" as floating layers is a metaphor: use
  [product-film.md](product-film.md).
- You cannot model the parts honestly. An invented inside is an invented fact.
- The page already has a moving picture or a pointer effect.

## Build

1. **Model and light the object** in a three.js page, with one global `frame(t)` for t from 0 to 1 that sets
   every part and renders. Lighting is the lit-object rig ([lit-object.md](lit-object.md)): bright panels in a
   grey room, because metal and glass only look real with something to reflect.

```js
const ez = x => x < 0 ? 0 : x > 1 ? 1 : x*x*x*(x*(x*6-15)+10);
window.frame = t => {
  parts.forEach((p, i) => {                                   // the middle parts leave last
    const d = Math.abs(i - 4) / 4, k = ez((t - .04 - (1 - d) * .12) / .8);
    p.position.z = p.userData.z + (p.userData.ex * 1.06 - p.userData.z) * k;
  });
  root.rotation.y = .62 + .40 * ez(t);                        // a slow turn while it opens
  const f = 1 - ez(t / .9); cam.position.set(4.2, 4.4 - f * .9, 17.5).multiplyScalar(1 - .27 * f);   // and the camera pulls back
  cam.lookAt(0, -.12, 0); renderer.render(scene, cam); return true;
};
```

2. **Save the sequence.**

```bash
node <UC>/scripts/studio/seq.mjs render.html assets/seq 60 1440 78      # 60 WebP frames, 1440 wide, quality 78
```

3. **Play it from scroll.** A sticky stage inside a tall section; one value follows the scroll.

```css
.stage{position:relative;height:100svh;min-height:560px;overflow:clip}
.js .pin{height:250svh}.js .stage{position:sticky;top:0}      /* 1.5 screens of travel */
.stage img,.stage canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.js .stage img{display:none}
```

```js
const read = () => { const h = pin.offsetHeight - stage.offsetHeight;
  to = reduced ? 1 : Math.min(1, Math.max(0, (scrollY - pin.offsetTop) / (h * .86))); kick(); };   // the last 14% holds still
const step = now => { const dt = Math.min(.05, (now - last) / 1000); last = now;
  cur += (to - cur) * (1 - Math.exp(-dt / .07)); if (Math.abs(to - cur) < .0008) cur = to;          // light smoothing
  draw(nearestLoaded(Math.round(cur * 59))); raf = cur !== to ? requestAnimationFrame(step) : 0; };
const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
const nearestLoaded = i => { for (let d = 0; d < 60; d++) { if (frames[i-d]) return i-d; if (frames[i+d]) return i+d; } return -1; };
const load = async () => { await get(0);                     // get(i) fetches frame i into frames[i] with createImageBitmap, then kick()
  for (const every of [8, 4, 2, 1]) { const want = [...Array(60).keys()].filter(i => i % every === 0 || i === 59);      // coarse to fine
    for (let k = 0; k < want.length; k += 6) await Promise.all(want.slice(k, k+6).map(get)); } };                       // six at a time
addEventListener('scroll', read, { passive: true });
```

   Fill the canvas with the frame's exact ground colour before drawing, so a phone can show the subject at
   another size with no visible edge. Labels are HTML list items on one shared line with thin stems, and fade
   in over the last part of the travel. For each part's place in the frame,
   project its position with the camera in the render page: `p.clone().project(cam)`.

## Values that worked

| What | Value |
| --- | --- |
| Travel | 250svh section, so 1.5 screens pinned; the last 14% holds still so labels can be read |
| Frames | 60 for 1.5 screens, about 40 per screen, was smooth |
| Weight | 60 frames, 1440 wide, quality 78: 1.4 MB, 19 s. 40 frames, 1200 wide, quality 70: 0.6 MB, 13 s |
| Labels | Four on one line read well. Eight collided |
| Camera | 20° lens, slightly above, a small turn (.62 to 1.02 rad) while opening |
| Shadow | One soft floor shadow at opacity .24 |
| Materials | Two or three metals of different roughness, one accent ring, glass with a coloured coating |
| Edges | Every lathe profile bevelled by a small amount; sharp edges read as plastic |

## Still, no script, reduced motion

With no script or with reduced motion there is no pin. The section is one screen tall and shows the opened
object as an `<img>` with a full `alt` ("A 50 mm lens drawn apart into its eight parts along one axis"). The
labels are a plain list.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| Frames jump | Too few for the travel. About 40 per screen |
| Labels collide | Fewer labels, on one line, only at the end |
| A visible box around the object on a phone | Paint the canvas with the frame's ground colour first |
| The page feels hijacked | The pin is longer than 1.5 screens, or the scroll was altered. Never touch the wheel |
| A blank stage while loading | Frame 0 first, then coarse to fine; draw the nearest loaded frame |
| Heavier than a video | It can be. Choose a sequence for control of the frame, not for size |

## Tested

One camera lens of eight parts, at desktop and phone width, with reduced motion and without script. Headless
Chrome with a GPU, one Mac, 61 fps. Not on a real phone or a slow connection, not in Safari or Firefox.
`[practice]`
