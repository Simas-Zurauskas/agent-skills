# Depth photo

A photograph split by depth, so that large type sits behind its subject and the scene moves slightly with the
pointer.

Where: high pages and the hero of an app's home screen. Once per page.

`<UC>` is the ui-craft skill folder.

## When it fits

The page is led by a photograph of the product's own place or thing. It has a clear subject against sky or a
plain ground: a peak, a tower, a ship, a dish on a table, a person against a wall. One short word or number
(a height, a price, a name) can stand behind the subject.

## When it does not

- The subject has hair, leaves or a fuzzy edge. The cut-out shows a halo.
- The word must be read to use the page. Text behind a subject is partly hidden by design.
- There is no good photograph. This technique adds nothing to a weak one.

## Build

Build the still version first: it is the fallback.

1. Make the maps. White is near.

```bash
node <UC>/scripts/studio/depth.mjs photo.jpg depth.png            # a local depth model; nothing leaves the machine
node <UC>/scripts/studio/matte.mjs photo.jpg depth.png            # prints the depths found and a first guess for LO HI
node <UC>/scripts/studio/matte.mjs photo.jpg depth.png matte.png .03 .1 --preview look.jpg
```

   Depth below `LO` is background, above `HI` subject. They differ per picture (.03 and .1 for one, .34 and .46
   for another). Open the preview at full size and adjust until the edge is clean. The first run of
   `depth.mjs` downloads the model, about 570 MB, into a cache in the home folder.
2. Stack three layers: the photograph, the live HTML text, then the photograph again cut by the matte.

```css
.scene{position:relative;height:100svh;min-height:620px;overflow:hidden;isolation:isolate}
.back,.front{position:absolute;inset:0;background:url(photo.webp) 50% 0/cover}
.front{mask:url(matte.webp) 50% 0/cover}                    /* only what is nearer than the text */
.big{position:absolute;left:50%;top:9.2vh;translate:-49% 0;font-size:clamp(120px,26.5vw,52vh);line-height:.8;
  background:linear-gradient(#fffdf8 20%,#fffdf8d9 60%,#f6ead69e);-webkit-background-clip:text;background-clip:text;color:transparent}
```

```html
<main class="scene"><div class="back"></div><div class="big" aria-hidden="true">4478<small>m</small></div><div class="front"></div>
  <h1>Matterhorn, 4,478 m. A clear window until 15:00</h1></main>
```

   The big word is hidden from assistive technology, and the same fact is repeated in plain text.
3. For parallax, replace the two backgrounds with two WebGL2 canvases that share one shader and three textures:
   the photograph, the depth (grey) and the matte (alpha).

```glsl
vec2 off = ptr * vec2(.011, .006), uv = u;                 // pointer shift: 1.1% across, 0.6% down
for (int i = 0; i < 3; i++) uv = u + off * (texture(depthMap, uv).r - .25);   // three small steps hide tearing at edges
float m = texture(matte, uv).a;  vec3 c = texture(photo, uv).rgb;
o = front == 1 ? vec4(c * m, m) : vec4(c, 1.);
```

```js
S.x += (T.x - S.x) * (1 - Math.exp(-5 * dt));               // follow the pointer; the same for y
// push: starts at 1 and eases to 0 with rate 1.6, scaling the picture by 1 - .045 * push (a 4.5% camera push on load)
// stop requesting frames when nothing changes; move the big word a few pixels the other way
```

   Add the pointer listener only when `(hover: hover)` matches and motion is allowed.
4. Optional: a change of light that travels through the scene. Load a second photograph of the same place at
   another hour and mix by depth: `k = smoothstep(near - .15, near + .15, e)` with
   `e = w*w*(3. - 2.*w)*1.3 - .15`, `w` running 0 to 1 in 1.3 s.

## Values that worked

| What | Value |
| --- | --- |
| Pointer shift | 1.1% across, 0.6% down. Stay under 1.5% |
| Camera push on load | 4.5% |
| Hidden part of the word | No more than about a third of one character |
| Word position | On a phone the peak hid a digit at 17% from the top; 9% fixed it |
| Over the lower text | A gradient in the picture's dark colour, 0 to 90% over the bottom 62% |
| Weight | Photographs 190 to 258 KB. In the test, through `cwebp`: depth 5 KB at 900 by 600, matte 15 KB at 1200 by 800 |
| Speed | 62 fps, worst frame 17 ms, on the test Mac |

## Still, no script, reduced motion

Step 2 alone is the page without script or WebGL. Under reduced motion: no push, no parallax, and the light
changes at once.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| The word cannot be read | Hide less of it, and repeat the fact in plain text |
| A halo around the subject | Tighten `LO` and `HI`, or choose a photograph with a cleaner edge |
| Rubber edges when the pointer moves | The shift is too large. Under 1.5% |
| A double exposure during the light change | The threshold band is too wide. Keep it at .15 |
| Wrong on a phone | Check that crop: the subject moves under the word |

## Tested

One mountain page with a midday and a last-light photograph, at desktop and phone width, with WebGL off and
with reduced motion. A third page used a rendered chess pawn. Headless Chrome with a GPU, one Mac. Not in
Safari or Firefox, on a real phone, or on a portrait or an interior. No shipped product was found using it.
`[practice]`
