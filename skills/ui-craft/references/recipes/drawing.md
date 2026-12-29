# Drawing

A scene or object drawn in SVG by one set of rules and lit by one sun, as the picture of the screen.

Where: both. Onboarding, empty states, a home header, a lesson figure, a landing page. In a lesson the drawing
must be the thing being taught.

## When it fits

The subject is a habit, a long effort, something people fear, a product for children or a warm brand. There
is one object or character from the subject to draw: a plant that needs water, a loaf rising, a bicycle in a
hallway. An illustrator's file from the owner is better than anything here.

## When it does not

- Expert tools and serious loss (a claim, a diagnosis).
- The drawing needs expressive figures, hands or faces. An agent draws landscapes, objects and very simple
  characters well, and those badly.
- Ten matching drawings are needed and there is time for one. Draw fewer, or use a stricter and simpler rule.

## Build

Write the rules before drawing:
one viewpoint, one shape rule (how round, how simple), one line rule (none, or one weight), five to seven
colours, and where the sun is.

```html
<svg viewBox="0 0 390 844" preserveAspectRatio="none"><defs>
 <!-- the sun is upper right, so every gradient runs from upper right (light, warm) to lower left (shade, cool) -->
 <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7fb4c4"/><stop offset=".28" stop-color="#f3c9a6"/><stop offset=".47" stop-color="#ffd9a3"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="#fff3d2"/><stop offset=".35" stop-color="#ffe0a3" stop-opacity=".8"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient>
 <linearGradient id="skin" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#f9c79c"/><stop offset=".6" stop-color="#d98a62"/><stop offset="1" stop-color="#a85a45"/></linearGradient>
 <linearGradient id="cap" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#ff8a5a"/><stop offset=".5" stop-color="#e2492b"/><stop offset="1" stop-color="#9c2a24"/></linearGradient>
</defs>
 <rect width="390" height="844" fill="url(#sky)"/>
 <circle cx="270" cy="350" r="190" fill="url(#halo)"/><circle cx="270" cy="352" r="40" fill="#fff6de"/>
 <!-- far hill: a body, a nearer shape, and one face that catches the sun -->
 <path d="M0 392C24 350 74 318 118 326C150 332 170 360 214 392Z" fill="#a98a92"/>
 <path d="M118 326C150 332 170 360 214 392L190 392C160 366 146 344 118 326Z" fill="#e9b48f"/>
 <!-- the figure: cast shadow first, then lit forms, then one rim line on the sun side -->
 <g transform="translate(150 520)"><ellipse cx="-8" cy="34" rx="84" ry="12" fill="#123f52" opacity=".38"/>
  <circle cx="0" cy="-8" r="40" fill="url(#skin)"/><path d="M-40 -13a40 40 0 0 1 80 0c-20 -8 -60 -8 -80 0Z" fill="url(#cap)"/>
  <path d="M14 -45a40 40 0 0 1 25 27" stroke="#ffd2a8" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/></g>
</svg>
```

Each band of water is a gradient from a light top to its body colour, with a broken warm line on its crest,
and a stack of short glints under the sun:

```js
const wave = (y, a, l, ph) => { let d = `M0 ${y}`; for (let x = 0; x <= 390; x += 6) d += `L${x} ${(y + a * Math.sin(x / l + ph)).toFixed(1)}`; return d; };
const crest = (y, a, l, ph, i) => `<path d="${wave(y + 1.5, a, l, ph)}" fill="none" stroke="#ffe3b8" stroke-opacity="${.75 - i * .12}"
  stroke-width="2.5" stroke-dasharray="${40 + i * 22} ${26 + i * 30} 9 ${60 + i * 18}" stroke-linecap="round"/>`;
const glints = [0,1,2,3,4,5,6].map(i => `<rect x="${244 - i * 5 + (i % 2) * 14}" y="${398 + i * 11}" width="${46 + i * 8 - (i % 3) * 18}"
  height="${3 + i * .5}" rx="2.5" fill="#fff0cf" opacity="${.95 - i * .1}"/>`).join('');
```

Finish with light grain over it all ([light.md](../light.md), Grain and banding). Put the scene and
its labels in one SVG so they crop together.

## Values that worked

| What | Value |
| --- | --- |
| Tones | Three to five per colour: light side, body, shade side |
| Light | One sun for the whole set. Warm light side, cool shade side, one cast shadow, one rim line |
| Colours | Five to seven, shared with the interface |
| Share of the screen | 35 to 50%, controls on solid ground below |
| Grain | Noise at about 16% in overlay or soft-light |
| Strokes | One small set shared with icons: 1.6 for icons, 2.4 to 2.6 for drawings |
| Labels on a phone | 15 to 20 px at the drawn size |
| Motion | Not built: one small act of 2 to 4 s (a blink, a breath), from the survey |
| State | The drawing reacts to real state: the plant droops, the character is tired |

## Still, no script, reduced motion

Inline SVG is a still with no script. Give it `role="img"` and a label, or `aria-hidden` when the text beside
it says the same. Unique gradient ids per instance: a hidden copy with the same ids makes them vanish. Under
reduced motion nothing blinks or breathes.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| Stock clip-art, flat wave layers and a circle | One flat tone per shape. Add the light side, the shade side, a cast shadow, crest lines, a halo, grain |
| Faceless people, mixed icon sets | One rule set; draw fewer things, or use a strict simple line throughout |
| A mascot that means nothing | It shows the product's state or it goes |
| Drawing beside a render or emoji | One technique per product |
| Beside the point, in a lesson | Draw the taught object, nothing unrelated |

## Tested

One sea scene with a simple swimmer at phone size, first with flat fills (read as stock) and then lit as above
(read as made). One ridge landscape in CSS and SVG. One lesson diagram drawn over a rendered scene. Headless
Chrome, one Mac, judged by the researchers. In one more test a plant droops when dry. No character with
poses, set of ten or strict line style was built. Tones, colours and share of the screen come from the survey
and from judgement. `[practice]`
