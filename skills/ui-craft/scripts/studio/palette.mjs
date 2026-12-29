#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { cli, run, UsageError } from './lib/cli.mjs';
import { openBrowser, readPixels, save } from './lib/browser.mjs';
import { contrast, hex, hueGap, labToLch, lchToRgb, mixRgb, rgbToLab } from './lib/colour.mjs';

const USAGE = `
palette.mjs: page colours taken from a picture, so that the page and the picture are one world.

  node palette.mjs IMAGE [--json] [--scheme auto|dark|light] [--join bottom|top|left|right] [--band X,Y,W,H] [--preview OUT.png]

It prints a dark and a light scheme as CSS properties and says which one the picture asks for: the ground is the colour the
picture has where it meets the page. --join says at which side that is (default bottom); --scheme overrules the choice.
--veil-top, -middle and -bottom are the opacity of a layer in the ground colour over that third of the picture that brings
ink to 4.5:1 at the worst 5 % of pixels. Set text on the picture in ink; keep ink-2 for the ground and sheets. A smaller area? Give it with --band, in fractions of the picture
(0.05,0.6,0.5,0.3), and use --veil-band. Above .60 the veil kills the picture: move the text or choose another crop.
The accent is the most vivid colour in the picture that is not the ground's own hue. It says so when the picture has none.
Check the finished page with contrast.mjs.
`;

const clamp = (x, low, high) => Math.min(high, Math.max(low, x));
const TEXT = 4.5, GRAPHIC = 3;

/** Groups the pixels into 8 colours (k-means in OKLab, colour difference counted double). */
function clusters(pixels, k = 8) {
  const sorted = [...pixels].sort((a, b) => a[0] - b[0]);
  let centres = Array.from({ length: k }, (_, i) => sorted[Math.floor(((i + 0.5) * sorted.length) / k)]);
  let sums;
  for (let round = 0; round < 24; round++) {
    sums = centres.map(() => [0, 0, 0, 0]);
    for (const [l, a, b] of pixels) {
      let best = 0, distance = Infinity;
      centres.forEach((c, i) => {
        const d = (l - c[0]) ** 2 + 4 * (a - c[1]) ** 2 + 4 * (b - c[2]) ** 2;
        if (d < distance) [distance, best] = [d, i];
      });
      [l, a, b, 1].forEach((v, i) => { sums[best][i] += v; });
    }
    centres = sums.map((s, i) => (s[3] ? s.slice(0, 3).map((v) => v / s[3]) : centres[i]));
  }
  return centres.map((c, i) => ({ colour: labToLch(c), share: sums[i][3] / pixels.length })).filter((c) => c.share).sort((a, b) => b.share - a.share);
}

/** Average colour of a set of pixels. Averaging a and b weighs each hue by how strong its colour is. */
function average(pixels) {
  const sum = [0, 0, 0];
  for (const p of pixels) p.forEach((v, i) => { sum[i] += v; });
  return labToLch(sum.map((v) => v / Math.max(1, pixels.length)));
}

/** The most vivid hue that stands apart from the ground, or null. */
function vividHue(pixels, groundHue) {
  const bins = Array.from({ length: 24 }, () => ({ weight: 0, count: 0, pixels: [] }));
  for (const p of pixels) {
    const [l, c, h] = labToLch(p);
    if (c < 0.06 || l < 0.25 || l > 0.95) continue; // too grey, dark or light to read as a colour
    const bin = bins[Math.floor(h / 15) % 24];
    bin.weight += c ** 2 * (0.25 + 0.75 * Math.min(1, hueGap(h, groundHue) / 60));
    bin.count++;
    bin.pixels.push(p);
  }
  const best = bins.filter((b) => b.count / pixels.length > 0.004).sort((a, b) => b.weight - a.weight)[0];
  if (!best) return null;
  return average(best.pixels.sort((a, b) => labToLch(b)[1] - labToLch(a)[1]).slice(0, Math.ceil(best.count / 2)));
}

/** Moves lightness from `from` until the colour has the contrast on every ground. */
function solve([from, c, h], step, grounds, needed) {
  let l = from;
  while (l > 0 && l < 1 && grounds.some((g) => contrast(lchToRgb([l, c, h]), g) < needed)) l += step;
  return [clamp(l, 0, 1), c, h];
}

/** Smallest opacity of a layer of `ground` over the pixels at which the text reads at the worst 5 %. */
function veil(rgb, ground, text) {
  for (let g = 0; g <= 1; g += 0.01) {
    const ratios = rgb.map((p) => contrast(text, mixRgb(p, ground, g))).sort((a, b) => a - b);
    if (ratios[Math.floor(ratios.length * 0.05)] >= TEXT) return Math.round(g * 100) / 100;
  }
  return 1;
}

function scheme(kind, picture, edge, dominant, bands) {
  const dark = kind === 'dark', byLight = [...picture].sort((a, b) => a[0] - b[0]);
  const part = (from, to) => byLight.slice(Math.floor(byLight.length * from), Math.ceil(byLight.length * to));
  // The hue of a dark ground comes from the picture's shadows, of a light one from the side where picture and page meet.
  let source = dark ? average(part(0.05, 0.4)) : average(edge);
  if (source[1] < 0.012) source = dominant ?? source;
  const hue = source[2], grey = source[1] < 0.006, edgeLight = average(edge)[0];
  const ground = dark
    ? [clamp(edgeLight * 0.72, 0.2, 0.3), grey ? source[1] : clamp(source[1] * 0.7, 0.016, 0.04), hue]
    : [edgeLight > 0.9 ? Math.min(edgeLight, 0.985) : clamp(edgeLight * 0.3 + 0.65, 0.9, 0.92), grey ? source[1] : clamp(source[1] * 0.4, 0.006, 0.02), hue];
  const [l, c] = ground;
  const steps = dark
    ? { sunken: [l - 0.035, c, hue], sheet: [l + 0.038, c * 1.1, hue], raised: [l + 0.078, c * 1.2, hue] }
    : { sunken: [l - 0.024, c * 1.1, hue], sheet: [l + (1 - l) * 0.74, c * 0.45, hue], raised: [l + (1 - l) * 0.93, c * 0.25, hue] };
  const grounds = [ground, steps.sheet, steps.raised].map(lchToRgb);

  const lights = average(part(0.9, 1));
  const ink = dark ? [0.945, clamp(lights[1] * 0.4, 0.004, 0.02), lights[2]] : [0.25, clamp(c * 0.8 + 0.008, 0, 0.03), hue];
  const ink2 = solve(dark ? [0.78, c * 1.1, hue] : [0.46, c * 0.9 + 0.01, hue], dark ? 0.005 : -0.005, grounds, TEXT + 0.05);

  const vivid = vividHue(picture, hue);
  const accent = vivid && solve([dark ? clamp(vivid[0], 0.68, 0.82) : clamp(vivid[0], 0.45, 0.62), clamp(vivid[1], 0.09, 0.19), vivid[2]], dark ? 0.005 : -0.005, grounds, GRAPHIC + 0.05);
  const onAccent = accent && [[0.99, 0.004, accent[2]], [0.2, 0.03, accent[2]]].sort((a, b) => contrast(lchToRgb(b), lchToRgb(accent)) - contrast(lchToRgb(a), lchToRgb(accent)))[0];

  const colours = { ground, ...steps, ink, 'ink-2': ink2, ...(accent && { accent, 'on-accent': onAccent }) };
  return { colours, veils: Object.fromEntries(Object.entries(bands).map(([name, pixels]) => [name, veil(pixels, grounds[0], lchToRgb(ink))])) };
}

const css = ([l, c, h]) => `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${Math.round(h) % 360})`;

function print(name, { colours, veils }, chosen) {
  console.log(`\n/* ${name}${chosen ? ', the one this picture asks for' : ''} */`);
  for (const [key, value] of Object.entries(colours)) console.log(`--${key}: ${css(value)};  /* ${hex(lchToRgb(value))} */`);
  for (const [key, value] of Object.entries(veils)) console.log(`--veil-${key}: ${value};${value > 0.6 ? '  /* too much: move the text or choose another crop */' : ''}`);
}

/** The picture beside both schemes with text in place, to judge by eye. */
async function preview(browser, image, result, out) {
  const type = /png$/i.test(image) ? 'png' : /webp$/i.test(image) ? 'webp' : 'jpeg';
  const card = ({ colours, veils }, name) => `<section style="${Object.entries(colours).map(([k, v]) => `--${k}:${css(v)}`).join(';')}">
    <div class="picture"><i style="opacity:${veils.bottom}"></i><h2>Text on the picture</h2><p style="color:var(--ink)">Ink, veil ${veils.bottom}</p></div>
    <div class="sheet"><b>${name}${name === result.chosen ? ', chosen' : ''}</b><p>Second ink on a sheet</p><div class="raised"><span>Raised</span>${colours.accent ? '<em>Action</em>' : '<span>no accent</span>'}</div></div></section>`;
  const html = `<!doctype html><meta charset="utf-8"><style>
    * { margin: 0; box-sizing: border-box } body { display: flex; font: 400 17px/1.5 system-ui, sans-serif }
    section { flex: 1; background: var(--ground); color: var(--ink) } p { color: var(--ink-2) }
    .picture { position: relative; height: 420px; padding: 300px 32px 0; background: url(data:image/${type};base64,${readFileSync(image).toString('base64')}) center / cover }
    .picture > * { position: relative } .picture i { position: absolute; inset: 0; background: var(--ground); mask: linear-gradient(transparent 38%, #000 66%) }
    h2 { font: 500 34px/1.15 system-ui, sans-serif; letter-spacing: -.02em } .sheet { margin: 24px 32px 32px; padding: 24px; border-radius: 16px; background: var(--sheet) }
    .raised { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; padding: 12px 12px 12px 16px; border-radius: 10px; background: var(--raised) }
    em { padding: 8px 16px; border-radius: 8px; font-style: normal; font-weight: 600; background: var(--accent); color: var(--on-accent) }
  </style>${card(result.dark, 'dark')}${card(result.light, 'light')}`;
  await browser.goto('about:blank', 0);
  await browser.send('Emulation.setDeviceMetricsOverride', { width: 1100, height: 660, deviceScaleFactor: 1, mobile: false });
  await browser.eval(`document.open(); document.write(${JSON.stringify(html)}); document.close(); new Promise((ok) => setTimeout(() => ok(1), 400))`);
  const shot = await browser.send('Page.captureScreenshot', { format: 'png' });
  save(out, Buffer.from(shot.result.data, 'base64'));
}

await run(async () => {
  const { opt, args } = cli(USAGE, { json: false, scheme: 'auto', join: 'bottom', band: '', preview: '' }, { min: 1 });
  if (!['auto', 'dark', 'light'].includes(opt.scheme)) throw new UsageError('--scheme is auto, dark or light');
  const sides = { bottom: [0, 0.8, 1, 0.2], top: [0, 0, 1, 0.2], left: [0, 0, 0.2, 1], right: [0.8, 0, 0.2, 1] };
  if (!sides[opt.join]) throw new UsageError('--join is bottom, top, left or right');
  const band = opt.band && opt.band.split(',').map(Number);
  if (band && (band.length !== 4 || band.some((v) => !(v >= 0 && v <= 1)))) throw new UsageError('--band needs four fractions from 0 to 1: X,Y,W,H');

  const browser = await openBrowser({ width: 400, height: 300 });
  try {
    const { width, height, data } = await readPixels(browser, args[0], { max: 96 });
    const all = Array.from({ length: width * height }, (_, i) => [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]]);
    const cut = ([x, y, w, h]) => all.filter((_, i) => {
      const px = (i % width) / width, py = Math.floor(i / width) / height;
      return px >= x && px < x + w && py >= y && py < y + h;
    });
    const picture = all.map(rgbToLab), edge = cut(sides[opt.join]).map(rgbToLab);
    const groups = clusters(picture);
    const dominant = groups.filter((g) => g.colour[1] >= 0.012).sort((a, b) => b.share * b.colour[1] - a.share * a.colour[1])[0]?.colour;
    const bands = { top: cut([0, 0, 1, 1 / 3]), middle: cut([0, 1 / 3, 1, 1 / 3]), bottom: cut([0, 2 / 3, 1, 1 / 3]), ...(band && { band: cut(band) }) };
    if (band && !bands.band.length) throw new UsageError('--band covers no part of the picture');

    const result = {
      chosen: opt.scheme === 'auto' ? (average(edge)[0] > 0.62 ? 'light' : 'dark') : opt.scheme,
      dark: scheme('dark', picture, edge, dominant, bands),
      light: scheme('light', picture, edge, dominant, bands),
    };
    if (opt.preview) await preview(browser, args[0], result, opt.preview);
    if (opt.json) {
      const flat = ({ colours, veils }) => ({
        accent: null, ...Object.fromEntries(Object.entries(colours).map(([k, v]) => [k, { css: css(v), hex: hex(lchToRgb(v)) }])), veil: veils,
      });
      console.log(JSON.stringify({ chosen: result.chosen, dark: flat(result.dark), light: flat(result.light), picture: groups.map((g) => ({ css: css(g.colour), share: +g.share.toFixed(2) })) }, null, 2));
      return;
    }
    console.log(`In the picture: ${groups.slice(0, 5).map((g) => `${hex(lchToRgb(g.colour))} ${Math.round(g.share * 100)} %`).join(', ')}`);
    for (const name of ['dark', 'light']) print(name, result[name], name === result.chosen);
    if (!result.dark.colours.accent) console.log('\nNo accent: no colour in this picture stands apart from the ground. Use ink for the main action, or the product\'s own colour.');
    if (opt.preview) console.log(`\nsaved ${opt.preview}`);
  } finally {
    await browser.close();
  }
});
