# Lit object

One real object, modelled, lit and rendered, as the thing the first screen is made of.

Where: high pages, and the arrival, empty and result screens of an app. Not behind lists, forms or reading.

`<UC>` is the ui-craft skill folder.

## When it fits

The product is a physical thing, or has one part a person would know in the hand: a kettle, a hand plane, a
card reader, a jar of honey, a game controller. Its outline reads at thumbnail size.

## When it does not

- The product is software with nothing physical. Use [screen-in-a-room.md](screen-in-a-room.md) or
  [instrument.md](instrument.md).
- The object would be an abstract ornament (a knot, a blob) that could sit on any site.
- You cannot model it honestly. Use [photograph.md](photograph.md).

## Build

Light first, object second. A scene file defines `build(S)`: z is up, the camera looks along +y, the subject is
1 to 3 units tall. Start from `<UC>/scripts/studio/scenes/object.py` (a timer),
`heap.py` (many pieces) or `paper.py` (a letter). The light of the tested dial:

```python
def build(S):
    S.cove("#e6ddd2", rough=0.9, back=3.4, r=2.6, grain=0.10)   # floor that curves up into the wall
    alu = S.mat("#d2cfca", metal=1, rough=0.26)
    # the object: S.lathe(profile, alu), S.slab(w, h, d, r, mat), S.disc(r, mat),
    # S.tube(points, r, mat), S.paper(w, h, mat) or S.model(path, mat). S.lathe(S.curve(points), mat) smooths a profile
    S.softbox((-2.4, 1.9, 4.6), (0, 0, .2), size=(4.6, 2.6), k=9, color="#fff1de", fall=1)    # key: large, above, behind
    S.softbox((-3.4, -.9, 1.2), (0, 0, .3), size=(.55, 2.6), k=15, color="#ffdcb4", fall=.8)  # warm strip, left
    S.softbox((3.1, .2, 1.1), (0, 0, .3), size=(.4, 2.4), k=12, color="#e3ecff", fall=.8)     # cool strip, right
    S.softbox((-.6, -5, .9), (0, 0, .3), size=(3.0, 1.6), k=1.5, color="#fff4e6", fall=1)     # weak card in front
    S.world("#f3ece4", .22)
    S.camera((.0, -6.6, 3.7), (0, 0, .30), mm=95, f=1.4, focus=(0, -.5, .53), shift=(-.17, 0))
```

```bash
uv run <UC>/scripts/studio/stage.py SCENE.py out/object.webp --w 1600 --h 1000 --samples 128
uv run <UC>/scripts/studio/stage.py SCENE.py out/cut.webp --alpha --ground '#0e1113'
```

`--alpha` drops the floor and wall and keeps the object with its soft shadow. Give `--ground` the page colour,
so the object is lit for that ground. Place the cut-out straight on the page ground, with no box.

Without Blender's package, build the set in three.js from `scenes/white.js` or `scenes/black.js`:
`node <UC>/scripts/studio/film.mjs SCENE.js OUT.png --samples 48`.

## Values that worked

| What | Value |
| --- | --- |
| Ambient and front card in `object.py` | .38 and 4 on the set; .6 and 5 for a cut-out on a light page; .05 and 4 on a dark one (`S.dark`) |
| Size in frame | 35 to 60 % of the width on a light stage. On a dark stage 60 to 80 % of the frame stays dark, tinted, never pure black |
| Light ground | Two near tones, 3 to 8 L* apart |
| Metal | Long light cards with dark gaps between them. Rounded edges; flat bevelled pieces went grey |
| A screen on the object | `S.screen(image, k=1.3, coat=.5)` |
| three.js set | 24° lens, key `#fff1dd` at 3.1 above left, rim `#bfd8ff` at 1.3 behind, floor shadow opacity .34, clearcoat .35, a fine bump map |
| Cost at 128 samples | Scene, 1800 by 1200: 16 s, 42 KB as WebP. Cut-out, 1400 by 1400: 26 s, 40 KB. Without a graphics card about 8 times longer |

The first GPU run prepared for 190 s: start it in the background. Setup downloads 255 MB (1.5 GB
unpacked). `bpy` is GPL-3.0: ship only the pictures.

## Still, no script, reduced motion

The render is a still. Give the `<img>` its size and an `alt` that names the object. The headline and the main
action must stand with the picture missing.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| Looks like plastic | Two or three materials with different roughness, the strips, a small radius on edges |
| Object floats | A soft contact shadow under it |
| Grey cut-out on a dark page | Render again with `--ground` in the page's colour |
| Glass on a dark cut-out reads as a hole | Seen in the test, not solved. Prefer a matte part there |
| Every site gets the same object | Model this product's own thing; change piece, material and accent |

## Tested

One subject, a thermostat dial, on a plaster set and as cut-outs on light and black grounds; plus a three.js
swim float on a pale ground. One Mac. Judged by the researcher, not by users. `[practice]`
