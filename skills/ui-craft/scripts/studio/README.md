# Studio

Makes and measures pictures for a page. Each command prints its options with `--help`.

| Need | Command |
| --- | --- |
| A lit object, device, floating window or cut-out | `uv run stage.py SCENE.py OUT.webp` |
| A fast product film or still on a white or black set | `node film.mjs SCENE.js OUT.mp4` |
| Sky, sea, cloud, mountain | `node air.mjs SHADER.frag OUT.webp` |
| A picture of a real screen | `node screen.mjs PAGE.html OUT.png W H` |
| A licensed photograph with its credit | `node commons.mjs "query" --sheet DIR` |
| A photograph in the page's colours | `uv run grade.py IN.jpg OUT.webp --dark HEX --mid HEX --light HEX` |
| Colours for a page from its picture | `node palette.mjs IMAGE` |
| Contrast of text over a picture | `node contrast.mjs PAGE "SELECTOR"` |
| Depth of a photograph, then a mask of its subject | `node depth.mjs`, `node matte.mjs` |
| A spring as CSS | `node spring.mjs` |
| A lit block of real terrain | `node terrain.mjs PLACE.json OUTDIR` |
| An image sequence for scroll | `node seq.mjs PAGE.html OUTDIR 60 1440 78` |
| Moments of an animation on one sheet | `node frames.mjs PAGE.html PREFIX W H 0,400,900 --sheet OUT.png` |

`scenes/` holds the starters. `node serve.mjs FOLDER` opens your page from a local server; a page that loads modules
or data stays empty when opened as a file.

## What it needs

- Node 22 or later and headless Chrome, for every `.mjs` command.
- `uv`, for the two `.py` commands.
- `ffmpeg`, for films and `grade.py`. `cwebp`, for `.webp` from `grade.py`.

A command that misses one of these says how to install it.

`stage.py` downloads Blender's package on its first run, about 255 MB (1.5 GB unpacked), into uv's cache.
`depth.mjs` downloads about 570 MB, with its model, into `~/.cache/ui-craft-studio` (`UI_CRAFT_CACHE` moves it).

Without a graphics card everything still renders, more slowly. To force that: `STUDIO_SOFTWARE=1` for the `.mjs`
commands, `--cpu` for `stage.py`.

## Licences

Blender's `bpy` package is GPL-3.0. It is downloaded, not included, and the pictures it renders are yours.
Three.js in `vendor/` is MIT. The depth model is Depth Anything V2 Small, Apache-2.0.
