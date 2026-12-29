# Screen in a room

The product's real screen on a device or as a floating window, in real light, in a place and at an hour.

Where: high pages only. Inside an app a device is a frame within a frame; show the screen itself.

`<UC>` is the ui-craft skill folder.

## When it fits

The best real thing the product has is its working screen, and the screen is already good. Show where it is
used: a recipe app on a counter in morning light, a till app beside a coffee machine.

## When it does not

- The screen is weak or invented. Fix the screen first; the set only magnifies it.
- You want a device in every section. One staged set per page.
- A plain screenshot explains more, as in docs.

## Build

1. Give the scene the real screen, with true sample content: a picture, or the HTML page itself, which
   `stage.py` renders. The starters take `--set screen=PAGE.html`.
2. Write the scene. Start from `phone.py` (a phone in window light) or `window.py` (a window off a wall) in
   `<UC>/scripts/studio/scenes/`. Phone in window light:

```python
import math
def build(S):
    S.cove("#e0d2c5", rough=0.9, back=1.1, r=.5, grain=0.12)
    S.phone("out/screen.png", h=1.6, body="#b7ab9e", at=(0, 0, 0), turn=(0, 0, 24), k=1.12, coat=.3, rough=.24)
    sun, aim = (-6.0, -4.6, 4.3), (-.2, .9, .8)
    S.softbox(sun, aim, size=(.42, .42), k=1250, color="#ffdab2", fall=0)         # small and far: a hard sun
    S.blinds((-3.1, -1.85, 2.55), aim, size=(1.25, 1.5), bars=(1, 1), bar=.07)    # the window frame it shines through
    S.softbox((2.6, .2, 1.3), (0, 0, .8), size=(.5, 2.6), k=7, color="#ffeedd", fall=.8)
    S.softbox((-2.4, -2.4, 1.4), (0, 0, .8), size=(1.1, 2.8), k=2.2, color="#ffe9d2", fall=1)
    S.world("#e9dcd6", .42)
    S.camera((-.6, -9.4, 1.5), (0, 0, .92), mm=100, f=1.8, focus=(0, -.05, .8), shift=(-.17, 0))

def frame(S, t):                                                                # optional loop, t runs 0 to 1
    s = math.sin(2 * math.pi * t)
    S.camera((-.6 + .55 * s, -9.4, 1.5), (0, 0, .92), mm=100, f=1.8, focus=(0, -.05, .8), shift=(-.17, 0))
```

   Window off a wall: `S.exact = True`, `S.cove("#a9b8ad", rough=0.8, back=.42, r=.4, grain=0.08)`,
   `S.window("out/desk.png", 1.5, h=1.12, at=(0, 0, .98), turn=(-4, 0, 17), k=1.0, coat=.12, body="#eef1ee")`,
   one small strong key `S.softbox((-3.0, -3.0, 4.0), (0, .3, .9), size=(.9, .9), k=80, color="#fff6e8", fall=.4)`,
   camera `mm=80, f=2.2, shift=(-.18, .01)`, so the left is free for words.
3. Render: `uv run <UC>/scripts/studio/stage.py SCENE.py out/set.webp --w 1600 --h 1000 --samples 128`
4. A loop or film is far faster from `white.js` or `black.js`:
   `node <UC>/scripts/studio/film.mjs SCENE.js out/set.mp4`.

## Values that worked

| What | Value |
| --- | --- |
| Screen colours | `S.exact = True` and `k=1`, so the screen shows the product's exact colours |
| Device | One device, a small turn (17 to 24°), a real wall colour and a real hour of light |
| White three.js set | Ground `#ffffff`, `knee: 1`, lens 24°, body `#d3d6dc` rough .2, glass .12 |
| Black three.js set | Ground `#030406`, ambient `#020203`, four narrow strips at 8 to 17, cold `#eaf1ff` on the left and warm `#ffe2c4` on the right, body `#a7a9ae` rough .17, glass .03 to .05 |
| Headline | 56 to 72 px, weight 500 |
| Cost | Window still, 2000 by 1250: 23 s, 46 KB as WebP. Path-traced loop, 120 frames: 723 s. three.js film, 180 frames at 720p: 11 to 14 s, 345 to 772 KB |

## Still, no script, reduced motion

The still is the default. A loop is a `<video muted playsinline loop>` whose poster is frame 0; under reduced
motion show the poster only. A loop longer than 5 s needs a pause control.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| Looks like a mockup site | A real wall and hour, one device, a small turn |
| Device floats | Three stacked contact shadows, tight to wide |
| Screen looks washed | Give the glass the scene's environment map, then lower glass to .03 to .12 |
| White set turns grey | `knee: 1`, exposure 1, and check that a corner pixel equals the page colour |
| Muddy dark hero | Darker ambient, narrower and stronger strips, product above 55 % of the frame height |
| Hard mirror under the device | Only on a truly dark glossy floor: fade with height, blur with depth. Else contact shadows |

## Tested

Phone in window light and a window off a green wall (path traced); three phones on white and black sets
(three.js; not shown to an owner, though earlier films from the same kind of set were picked for a portfolio
site). The 723 s loop ran beside other work, so it may be faster alone. One Mac. No user tests. `[practice]`
