#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { cacheDir, cli, kb, need, run, UsageError } from './lib/cli.mjs';
import { save } from './lib/browser.mjs';

const USAGE = `
depth.mjs: estimate how far every point of a photograph is, on this machine. White is near, black is far.

  node depth.mjs PHOTO OUT.png [PHOTO OUT.png ...] [--w 1000]

It uses the model Depth Anything V2 Small (Apache-2.0) through Transformers.js (Apache-2.0).
The first run puts both, about 570 MB, in ~/.cache/ui-craft-studio (UI_CRAFT_CACHE changes the place). Later runs need no network.
No picture leaves the machine. Next step: matte.mjs cuts the subject out with this map.
`;

const PACKAGE = '@huggingface/transformers', VERSION = '4.3.2';
const MODEL = 'onnx-community/depth-anything-v2-small';

/** Loads the packages from the user's cache and installs them there the first time. */
async function packages() {
  const home = join(cacheDir(), `depth-${VERSION}`), marker = join(home, 'package.json');
  if (!existsSync(join(home, 'node_modules', PACKAGE))) {
    need('npm', 'It comes with Node.js: https://nodejs.org');
    console.log(`first run: installing ${PACKAGE} ${VERSION} in ${home}`);
    mkdirSync(home, { recursive: true });
    writeFileSync(marker, '{ "private": true }');
    const done = spawnSync('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error', `${PACKAGE}@${VERSION}`], { cwd: home, stdio: 'inherit' });
    if (done.status !== 0) throw new Error('npm could not install it; see the message above');
  }
  const from = createRequire(marker);
  const load = async (name, parent = from) => import(pathToFileURL(parent.resolve(name)).href);
  const transformers = await load(PACKAGE);
  const sharp = await load('sharp', createRequire(from.resolve(PACKAGE)));
  transformers.env.cacheDir = join(home, 'models');
  return { pipeline: transformers.pipeline ?? transformers.default.pipeline, sharp: sharp.default };
}

await run(async () => {
  const { opt, args } = cli(USAGE, { w: 1000 }, { min: 2 });
  if (args.length % 2) throw new UsageError('every PHOTO needs its own OUT.png');
  const missing = args.find((file, i) => i % 2 === 0 && !existsSync(file));
  if (missing) throw new Error(`no such picture: ${missing}`);
  const { pipeline, sharp } = await packages();
  const estimate = await pipeline('depth-estimation', MODEL, { dtype: 'fp32' });
  for (let i = 0; i < args.length; i += 2) {
    const started = Date.now(), out = args[i + 1];
    const { depth } = await estimate(resolve(args[i]));
    const { width, height } = await sharp(args[i]).rotate().metadata();
    const raw = { raw: { width: depth.width, height: depth.height, channels: 1 } };
    const picture = await sharp(Buffer.from(depth.data), raw).resize(opt.w, Math.round((opt.w * height) / width), { fit: 'fill' }).median(3).png().toBuffer();
    mkdirSync(dirname(resolve(out)), { recursive: true });
    console.log(`saved ${out}, ${opt.w} px wide, ${kb(save(out, picture))}, ${((Date.now() - started) / 1000).toFixed(1)} s`);
  }
});
