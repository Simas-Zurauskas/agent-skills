# Item pictures

A picture for each item, drawn from that item's own data as a lit relief in one material. For lists whose items
have no photographs.

Where: both. Lists, libraries and detail pages in an app; the lead picture of a high page.

## When it fits

The product has many items and none has a picture: recordings, runs, invoices, sessions, commits, journeys.
Each item has two or three real fields that differ enough to see: a loudness curve, a start hour, a length; a
pace profile; an amount over time.

## When it does not

- The items have real pictures (covers, photographs, products). Use those.
- The fields hardly differ between items. Every picture will look the same.
- A person could not learn to recognise an item from its picture. Then the mapping is decoration.

## Build

1. **Choose a material that suits the subject:** ripples in sand for sound, folded paper for documents, thread
   for journeys, ice, pressed metal. One material and one light direction for the whole set.
2. **Map fields to it and write the mapping down.** In the test: the ring number is the moment in the
   recording, ripple height is the loudness then, the centre comes from the start hour and the length, the
   colour from the place.
3. **Draw a height field, then light it.** One WebGL2 context draws every picture and hands back plain images,
   so a list never holds many contexts.

```glsl
uniform sampler2D D; uniform vec3 col, L; uniform vec2 c0; uniform float turn, rings;
float data(float t){ return texture(D, vec2(clamp(t,.004,.996), .5)).r; }       // the item's series, 64 steps
float H(vec2 p){                                   // height: ripples whose size is the data
  vec2 q = p - c0; float r = length(q), a = atan(q.y, q.x) + turn, t = r/2.5, e = data(t);   // centre = start, edge = end
  float push = (sin(a*2.+t*5.)*.55 + sin(a*3.-t*9.+1.7)*.3 + sin(a*5.+t*3.)*.15) * (.02+.085*data(t*.9+.05)) * smoothstep(0.,.3,r);
  float s = abs(fract((r+push)*rings) - .5) * 2.;  // 0 valley, 1 crest
  s = s*s*(3.-2.*s); s = mix(s, pow(s,2.2), .6);   // broad valley, soft crest
  return s*(.035+.965*e*e)*.085*(13./rings) + e*.10;
}
void main(){
  vec2 p = v; float h = H(p), d = .0035;
  vec3 n = normalize(vec3(H(p-vec2(d,0))-H(p+vec2(d,0)), H(p-vec2(0,d))-H(p+vec2(0,d)), 2.*d));
  vec3 l = normalize(L - vec3(p*.35, 0));          // L = (-.75, .8, .62): upper left
  float sh = 1.;                                   // soft shadow: 14 steps toward the light over the height field
  for (int i = 1; i <= 14; i++){ float k = float(i)/14.*.22; sh = min(sh, 1.-smoothstep(0.,.03, H(p+l.xy*k)-(h+l.z*k*.8))); }
  vec3 sky = mix(col*vec3(.42,.47,.56), col*vec3(.75,.8,.9), n.y*.5+.5);
  vec3 c = sky*.55 + col*vec3(1.16,1.08,.97)*max(dot(n,l),0.)*(.12+.88*sh)*1.12;
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453)-.5)*.018;   // grain; also stops banding
  o = vec4(pow(max(c/(1.+c*.12),0.), vec3(1./2.2)), 1.);
}
```

```js
const off = covers();                                              // one hidden canvas and context
img.src = off.draw(item, 204, undefined, .5).toDataURL('image/webp', .9);   // thumbnails: half the rings
```

   `covers()` makes one hidden canvas and compiles the shader once; `draw(item, size, light, detail)` draws
   one item and returns the canvas. Create the context with
   `preserveDrawingBuffer: true`, or the picture is empty when it is read. Two more touches from the test: make a
   point darker when it lies lower than its surroundings, and add a weak highlight,
   `pow(max(dot(n, normalize(l + vec3(0,0,1))), 0.), 26.) * .07 * sh`.
4. **On the lead picture only,** the light may follow the pointer and return when it leaves. Thumbnails stay
   still.

## Values that worked

| What | Value |
| --- | --- |
| Detail | 10 to 15 rings for a large picture, half that for thumbnails |
| Light | One direction for the set, upper left. A soft shadow and grain at .018 |
| What varies | Colour and data. Material and light never |
| Sizes | Lead picture square, radius 26px, with a deep soft shadow; thumbnails 68px, radius 13px |
| Range | Stretch each item's data to its own range if the set looks alike |
| Cost | Five thumbnails drawn and encoded in about 87 ms |

## Still, no script, reduced motion

Without WebGL: the same rings as flat SVG strokes on the item's colour, one dark and one light edge per ring,
with stroke width from the data. Better, draw the pictures at build time and ship images. Reduced motion: the
light stays put. Thumbnails take `alt=""` beside the item's title; the lead picture has `role="img"` and a
label saying what it is drawn from.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| Moiré in thumbnails | Too many rings. Reduce detail with size |
| All pictures look the same | The data range is too narrow. Stretch it per item, or map another field |
| It looks like a stock gradient | No shadow or no material. The lit relief makes it an object |
| Nobody can say what it shows | State the mapping once, near the list or on the detail page |
| Many canvases slow the list | One context; export images |

## Tested

One page with a lead cover and five thumbnails of sample recordings, at desktop and phone width, with WebGL
off. Headless Chrome with a GPU, one Mac. One material only (sand ripples) and one kind of data (a loudness
curve); paper, thread and other mappings are suggestions, not tested. No shipped product was found doing this
per item. `[practice]`
