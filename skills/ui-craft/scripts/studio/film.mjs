#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cli, kb, needFfmpeg, run, settings, UsageError } from './lib/cli.mjs';
import { serve } from './lib/server.mjs';
import { encode, openBrowser, outputType, rendererName, save, shootPage, sleep } from './lib/browser.mjs';
import { encoder } from './lib/video.mjs';

const USAGE = `
film.mjs: render a three.js scene to a still or a film. Fast, for films, loops and machines without Blender.

  node film.mjs SCENE.js OUT.png|OUT.webp|OUT.jpg|OUT.mp4 [options]

  --w 1600 --h 900     size in pixels
  --samples 32         pictures averaged into one frame: 16 for a look, 48 to 96 for the final
  --t 0                the moment of a still, in seconds; a list (0,1.5,3) saves OUT-0.png, OUT-1.5.png, OUT-3.png
  --fps 30 --crf 18    for a film; its length is the scene's duration
  --set name=value     a setting the scene reads as S.opt.name, for example --set screen=my-page.html (may be repeated)

A scene is a module: export default async function (S, studio) { ... return { scene, camera, update(t), duration } }
See scenes/white.js and lib/film/. Films need ffmpeg.
`;

const here = dirname(fileURLToPath(import.meta.url));

const page = (scene, w, h, opt) => `<!doctype html><meta charset="utf-8">
<script type="importmap">{ "imports": { "three": "/vendor/three.module.min.js" } }</script>
<body style="margin:0"><script type="module">
try {
  const [studio, { ground }, scene] = await Promise.all([import('/lib/studio.js'), import('/lib/ground.js'), import('/scene/${encodeURIComponent(scene)}')]);
  const S = { ...studio, ground, opt: ${JSON.stringify(opt).replaceAll('<', '\\u003c')} };
  const stage = new studio.Studio(${w}, ${h}), film = await scene.default(S, stage);
  window.duration = film.duration || 0;
  window.draw = (t, options) => { stage.frame(film, t, options); return stage.canvas.toDataURL('image/png').split(',')[1]; };
  window.state = 'ready';
} catch (error) {
  window.state = String(error.stack || error);
}
</script>`;

await run(async () => {
  const { opt, args } = cli(USAGE, { w: 1600, h: 900, samples: 32, t: '0', fps: 30, crf: 18, set: [] }, { min: 2 });
  const scene = resolve(args[0]), out = args[1], film = extname(out) === '.mp4', started = Date.now();
  if (!existsSync(scene)) throw new Error(`no such scene: ${args[0]}`);
  const times = opt.t.split(',').map(Number);
  if (times.some(Number.isNaN)) throw new UsageError('--t needs seconds, for example 0 or 0,1.5,3');
  const type = film ? null : outputType(out);
  if (film) needFfmpeg();

  const server = await serve({
    '/': (url, response) => response.writeHead(200, { 'content-type': 'text/html' }).end(page(basename(scene), opt.w, opt.h, settings(opt.set))),
    '/vendor/': join(here, 'vendor'),
    '/lib/': join(here, 'lib/film'),
    '/scene/': dirname(scene),
    // A screen in the scene: a picture as it is, or an HTML page rendered first.
    '/picture': async (url, response) => {
      const q = Object.fromEntries(url.searchParams);
      const file = [resolve(dirname(scene), q.source), resolve(q.source)].find(existsSync);
      if (!file) throw new Error(`no such picture or page: ${q.source}`);
      if (/\.html?$/.test(file)) return response.end(await shootPage(file, { width: +q.width, height: +q.height, scale: +q.scale }));
      return response.end(readFileSync(file));
    },
  });
  const browser = await openBrowser({ width: 800, height: 600, gpu: true });
  try {
    console.log(rendererName(browser.renderer));
    await browser.goto(`${server.url}/`, 100);
    let state;
    while (!(state = await browser.eval('window.state || null'))) await sleep(100);
    if (state !== 'ready') throw new Error(`the scene failed: ${state}`);
    const draw = async (t) => Buffer.from(await browser.eval(`draw(${t}, { samples: ${opt.samples}, shutter: ${0.5 / opt.fps} })`), 'base64');

    if (film) {
      const count = Math.round((await browser.eval('duration')) * opt.fps);
      if (!count) throw new Error('the scene has no duration, so it cannot be a film');
      const video = encoder(out, opt.fps, opt.crf);
      try {
        for (let i = 0; i < count; i++) await video.write(await draw(i / opt.fps));
        await video.end();
      } catch (error) {
        video.abort();
        throw error;
      }
      console.log(`saved ${out}, ${count} frames`);
    } else {
      for (const t of times) {
        const file = times.length > 1 ? out.replace(/(\.\w+)$/, `-${t}$1`) : out;
        const png = await draw(t);
        console.log(`saved ${file}, ${kb(save(file, type === 'image/png' ? png : await encode(browser, png, { type, quality: 0.9 })))}`);
      }
    }
    console.log(`${((Date.now() - started) / 1000).toFixed(1)} s`);
  } finally {
    await browser.close();
    await server.close();
  }
});
