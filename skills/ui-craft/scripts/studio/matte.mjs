#!/usr/bin/env node
import { cli, kb, run, UsageError } from './lib/cli.mjs';
import { openBrowser, outputType, readPixels, writePixels } from './lib/browser.mjs';

const USAGE = `
matte.mjs: a clean mask of the near subject, from a photograph and its depth map.

  node matte.mjs PHOTO DEPTH OUT LO HI [--w 2000] [--cut] [--preview LOOK.jpg]

DEPTH comes from depth.mjs. Depth below LO is background, above HI it is subject (0 to 1); between them it fades.
Values differ a lot: .01 and .04 for a far ridge against sky, .3 and .45 for a person near a wall. Without LO and HI it prints the
depths in the picture and a first guess. The edge is then pulled to the edges in the photograph.
  OUT.png or OUT.webp     white is subject, with the same shape in its transparency, so CSS mask works with it as it is
  --cut                   OUT holds the photograph itself, cut out
  --preview LOOK.jpg      the subject on flat magenta: open it at full size and look at the edge
Hair, leaves and glass come out badly.
`;

const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => x * x * (3 - 2 * x);

/** Average over a square of 2r + 1 pixels, with running sums, so its size costs nothing. */
function blur(source, w, h, r) {
  const pass = (from, count, length, step, stride) => {
    const to = new Float64Array(from.length);
    for (let line = 0; line < count; line++) {
      const start = line * stride;
      let sum = 0, n = 0;
      for (let i = 0; i <= r && i < length; i++, n++) sum += from[start + i * step];
      for (let i = 0; i < length; i++) {
        to[start + i * step] = sum / n;
        if (i + r + 1 < length) { sum += from[start + (i + r + 1) * step]; n++; }
        if (i - r >= 0) { sum -= from[start + (i - r) * step]; n--; }
      }
    }
    return to;
  };
  return pass(pass(source, h, w, 1, w), w, h, w, 1);
}

/** Guided filter: keeps the mask, but moves its edges to where the photograph has edges. */
function follow(mask, guide, w, h, r = 9, softness = 2e-4) {
  const mean = (a) => blur(a, w, h, r), times = (a, b) => a.map((v, i) => v * b[i]);
  const g = mean(guide), m = mean(mask), gm = mean(times(guide, mask)), gg = mean(times(guide, guide));
  const slope = gm.map((v, i) => (v - g[i] * m[i]) / (gg[i] - g[i] * g[i] + softness));
  const offset = m.map((v, i) => v - slope[i] * g[i]);
  const a = mean(slope), b = mean(offset);
  return guide.map((v, i) => clamp((a[i] * v + b[i] - 0.12) / 0.76));
}

/** The widest empty stretch between two groups of depths: where a background usually ends. */
function guess(depth) {
  const count = new Array(256).fill(0);
  for (const v of depth) count[Math.round(v * 255)]++;
  const share = (level) => { let n = 0; for (let i = 0; i <= level; i++) n += count[i]; return n / depth.length; };
  const at = (part) => count.findIndex((_, level) => share(level) >= part) / 255;
  // Otsu's method: the level that splits the depths into the two most separate groups.
  let best = 0, level = 0, below = 0, sumBelow = 0;
  const total = count.reduce((s, n, i) => s + n * i, 0);
  count.forEach((n, i) => {
    below += n;
    sumBelow += n * i;
    const above = depth.length - below;
    if (!below || !above) return;
    const between = below * above * (sumBelow / below - (total - sumBelow) / above) ** 2;
    if (between > best) [best, level] = [between, i / 255];
  });
  const two = (x) => x.toFixed(3);
  return `depths in the picture: 5 % of it is below ${two(at(0.05))}, 25 % below ${two(at(0.25))}, 50 % below ${two(at(0.5))}, 75 % below ${two(at(0.75))}\n`
    + `first guess for LO and HI: ${two(level * 0.85)} ${two(level * 1.15)}\nSky behind a far ridge: try ${two(0.01)} ${two(0.04)}`;
}

await run(async () => {
  const { opt, args } = cli(USAGE, { w: 2000, cut: false, preview: '' }, { min: 2 });
  const [photo, map, out] = args, [low, high] = [Number(args[3]), Number(args[4])];
  if (out) {
    outputType(out);
    if (/\.jpe?g$/i.test(out)) throw new UsageError('OUT needs transparency: use .png or .webp');
    if (!(low >= 0 && high > low && high <= 1)) throw new UsageError('LO and HI are needed, from 0 to 1, LO below HI; leave out OUT, LO and HI to get a first guess');
  }
  const browser = await openBrowser({ width: 400, height: 300 });
  try {
    const picture = await readPixels(browser, photo, { max: opt.w }), { width, height, data } = picture;
    const depthPicture = await readPixels(browser, map, { width, height });
    const depth = Float64Array.from({ length: width * height }, (_, i) => depthPicture.data[i * 4] / 255);
    if (!out) return console.log(guess(depth));

    const guide = Float64Array.from(depth, (_, i) => (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255);
    const mask = follow(depth.map((d) => smooth(clamp((d - low) / (high - low)))), guide, width, height);
    const paint = (pixel) => {
      const result = Buffer.alloc(data.length);
      for (let i = 0; i < mask.length; i++) result.set(pixel(i * 4, mask[i]), i * 4);
      return { width, height, data: result };
    };
    const result = paint((p, m) => (opt.cut ? [data[p], data[p + 1], data[p + 2], m * 255] : [255, 255, 255, m * 255]));
    const size = await writePixels(browser, out, result, 0.86);
    console.log(`saved ${out}, ${width} x ${height}, ${kb(size)}, subject covers ${Math.round((100 * mask.reduce((s, v) => s + v, 0)) / mask.length)} %`);
    if (opt.preview) {
      const back = [255, 0, 255];
      await writePixels(browser, opt.preview, paint((p, m) => [0, 1, 2].map((c) => data[p + c] * m + back[c] * (1 - m)).concat(255)));
      console.log(`look at ${opt.preview}`);
    }
  } finally {
    await browser.close();
  }
});
