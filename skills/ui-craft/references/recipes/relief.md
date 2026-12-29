# Relief

A block of real terrain with its light baked in, a route drawn on it, and an elevation profile that is also the
slider.

Where: both. A route, trip or property page in an app; the hero of a high page about a place.

## When it fits

The product is about a real place whose shape matters: a hike, a ski area, a vineyard slope, a delivery area
in a hilly town, a building site. Open elevation data covers it, and there is a real track or boundary to
draw.

## When it does not

- The land is flat, or the shape is not what people came for. A plain map is clearer.
- There is no real track. A computed route presented as a trail is an invented fact.
- Daily use on a slow phone. Ship the still.

## Build

1. **Bake offline.** Fetch open elevation tiles for the area and crop a square. Compute per pixel: sun from
   one direction with a soft edge (seven nearby sun positions averaged, each with a shadow test), plus sky
   light from 24 directions. Colour by height and slope. Save one lit texture and one height picture. All of
   this is `node <UC>/scripts/studio/terrain.mjs PLACE.json OUTDIR` (`<UC>` is the ui-craft skill folder).
   Show the elevation credit on the page.
2. **Show it without lamps.** A displaced plane with a basic material: the light is in the texture.

```js
const g = new THREE.PlaneGeometry(S, S, G - 1, G - 1); g.rotateX(-Math.PI / 2);
for (let i = 0; i < G * G; i++) g.attributes.position.setY(i, h[i]);              // h: heights, exaggerated 1.25 times
const land = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: litTexture })); // no lights, no shadow maps, one draw
```

   Add four cut sides down to a base, each a different shade, and one blurred contact shadow: a block on a
   table.
3. **Draw the route as tubes,** in passes, lowest first:

```js
const curve = new THREE.CatmullRomCurve3(points), tube = r => new THREE.TubeGeometry(curve, 1400, r, 8);
mesh(.012, { color: 0xffffff, transparent: true, opacity: .6, depthFunc: THREE.GreaterDepth, depthWrite: false }, 1); // behind a ridge: thin and pale
mesh(.034, { color: 0x4a3326, transparent: true, opacity: .5 }, 2);   // a dark bed that seats the path in the ground
mesh(.030, { color: 0xfffaf2, transparent: true }, 3);                // the path
const done = mesh(.036, { color: 0xe8531d, transparent: true }, 4);   // the part already walked
done.geometry.setDrawRange(0, Math.round(k * 1400) * 8 * 6);          // grows with k
```

4. **One value `k`, 0 to 1,** moves the pin, the walked part, the marker on the profile and the label
   ("2,339 m, 3.7 km"). The profile is an SVG with `role="slider"`, arrow keys, and `aria-valuetext` in words.
5. **Limit the camera and draw only on change.**

```js
// ctl: three.js's OrbitControls, not in vendor/. Your own drag control works as well
ctl.enablePan = false; ctl.enableZoom = false; ctl.minPolarAngle = .75; ctl.maxPolarAngle = 1.25; ctl.rotateSpeed = .55;
ctl.addEventListener('change', () => want = true);     // the loop renders only when want is set
```

## Values that worked

| What | Value |
| --- | --- |
| Height | Exaggerated 1.25 times |
| Camera | 26° lens; tilt held between .75 and 1.25 rad from vertical; no zoom, no pan |
| Area | A 4.6 km square from zoom-14 tiles, with a light 3 by 3 blur to remove tile steps |
| Sun | About 25° up, from the south-west; sunlight warm, sky light cool |
| Files | Lit texture 1600px, 66 KB as WebP; height picture 240 by 240, 119 KB as PNG. Baked in 22 s |
| Pin | Scaled with camera distance so it stays the same size on screen |
| Follow | A critically damped spring with a .3 s period moves `k` to the pointer |
| Speed | 62 fps |

## Still, no script, reduced motion

Without WebGL: a still of the same block without the pin (1280 by 800, 38 KB); the profile keeps working.
Reduced motion: `k` jumps and the camera has no damping. The canvas has `role="img"` and a label that names the
place and the route.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| Plastic hills | Live lights on flat green. Bake the light; colour by slope and height |
| A thick transparent line breaks into beads | Tubes, not wide lines |
| People get lost turning it | Limit tilt, no zoom, no pan |
| The route vanishes behind a ridge | The thin pale pass drawn where the depth test fails |
| The page drains a battery | Render only when the camera or `k` changes |
| An invented route | Use a real track. The test's was computed, and its page says so |

## Tested

One mountain loop from open elevation tiles, at desktop and phone width, with WebGL off. Headless Chrome with a
GPU, one Mac. Not on a real phone, not in Safari or Firefox, and not on gentle terrain, a city or a property
boundary. `[practice]`
