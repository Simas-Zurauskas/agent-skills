// Opens the skill's own headless Chrome for the studio tools, with the GPU when there is one, and uses it to read and write pictures.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';
import { CHROME, launch, sleep } from '../../cdp.mjs';
import { openTarget } from './server.mjs';

const INSTALL = 'npx @puppeteer/browsers install chrome-headless-shell@stable --path ~/.cache/puppeteer';
const SOFTWARE = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const HARDWARE = {
  darwin: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
  linux: ['--use-angle=vulkan', '--enable-features=Vulkan', '--disable-vulkan-surface', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
};
const MIME = { '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.avif': 'image/avif', '.gif': 'image/gif', '.svg': 'image/svg+xml' };

const RENDERER = `(() => {
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return null;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  return gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
})()`;

/**
 * A browser from cdp.mjs plus `renderer`, the name of what draws WebGL.
 * gpu: true tries the graphics card and falls back to software; STUDIO_SOFTWARE=1 or cpu: true skips the card.
 */
export async function openBrowser({ width = 1440, height = 900, scale = 1, gpu = false, cpu = !!process.env.STUDIO_SOFTWARE } = {}) {
  if (CHROME.includes('/') && !existsSync(CHROME)) throw new Error(`headless Chrome is not installed. Install it: ${INSTALL}\nOr set CHROME_PATH to a Chrome or Chromium program.`);
  const start = (graphics) => launch({ width, height, graphics, timeout: 60000, requestTimeout: 600000 });
  let browser, renderer = null;
  if (gpu && !cpu && HARDWARE[process.platform]) {
    try {
      browser = await start(HARDWARE[process.platform]);
      renderer = await browser.eval(RENDERER);
      if (!renderer) await browser.close();
    } catch {
      await browser?.close();
      renderer = null;
    }
  }
  if (!renderer) {
    browser = await start(gpu ? SOFTWARE : undefined);
    renderer = gpu ? await browser.eval(RENDERER) : 'not used';
    if (!renderer) {
      await browser.close();
      throw new Error(`this Chrome has no WebGL2, not even in software: ${CHROME}`);
    }
  }
  await browser.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile: false });
  return Object.assign(browser, { renderer });
}

/** Short name for the log: "ANGLE (Apple, ANGLE Metal Renderer: Apple M1 Max, ...)" becomes "GPU: Apple M1 Max". */
export function rendererName(renderer) {
  if (/swiftshader|llvmpipe|software/i.test(renderer)) return 'software rendering (no GPU found, slower)';
  return `GPU: ${/Renderer: ([^,)]+)/.exec(renderer)?.[1] ?? renderer}`;
}

/** Loads a page and waits until its fonts and pictures are there. A page may set window.ready to a promise of its own. */
export async function openPage(browser, url, wait = 300) {
  const error = await browser.goto(url, wait);
  if (error) throw new Error(`could not open ${url}: ${error}`);
  await browser.eval(`Promise.race([
    (async () => {
      await window.ready;
      await document.fonts.ready;
      await Promise.all([...document.images].filter((i) => i.loading !== 'lazy').map((i) => i.decode().catch(() => {})));
    })(),
    new Promise((ok) => setTimeout(ok, 15000)),
  ]).then(() => 1)`);
}

/** Opens a page of a product at one size and returns it as PNG data. */
export async function shootPage(target, { width, height, scale = 2 }) {
  const page = await openTarget(target);
  let browser;
  try {
    browser = await openBrowser({ width, height, scale });
    await openPage(browser, page.url);
    const { result } = await browser.send('Page.captureScreenshot', { format: 'png' });
    return Buffer.from(result.data, 'base64');
  } finally {
    await browser?.close();
    await page.close();
  }
}

// ---- pictures, decoded and encoded by Chrome, so no image library is needed ----

const HELPERS = `globalThis.studio ??= {
  load: async (url) => createImageBitmap(await (await fetch(url)).blob()),
  text: (blob) => new Promise((ok) => {
    const reader = new FileReader();
    reader.onload = () => ok(reader.result.slice(reader.result.indexOf(',') + 1));
    reader.readAsDataURL(blob);
  }),
}`;

function dataUrl(file) {
  if (!existsSync(file)) throw new Error(`no such picture: ${file}`);
  const type = MIME[extname(file).toLowerCase()];
  if (!type) throw new Error(`cannot read ${extname(file) || 'a file without an extension'}; use ${Object.keys(MIME).join(', ')}`);
  return `data:${type};base64,${readFileSync(file).toString('base64')}`;
}

/** The picture formats a tool can write, checked before the slow work starts. */
export function outputType(file) {
  const type = MIME[extname(file).toLowerCase()];
  if (!['image/png', 'image/webp', 'image/jpeg'].includes(type)) throw new Error(`cannot write "${extname(file)}"; use .png, .webp or .jpg`);
  return type;
}

export function save(file, data) {
  mkdirSync(dirname(resolve(file)), { recursive: true });
  writeFileSync(file, data);
  return data.length;
}

/** Reads a picture (path or data URL) as RGBA. Give a width, or a longest side with `max`; the height follows. Rotation from the camera is applied. */
export async function readPixels(browser, source, { width, height, max } = {}) {
  await browser.eval(HELPERS);
  const url = source.startsWith('data:') ? source : dataUrl(source);
  const { w, h, data } = await browser.eval(`(async () => {
    const image = await studio.load(${JSON.stringify(url)});
    const max = ${max ?? 0}, k = max ? Math.min(1, max / Math.max(image.width, image.height)) : 1;
    const w = ${width ?? 0} || Math.round(image.width * k);
    const h = ${height ?? 0} || Math.max(1, Math.round(image.height * w / image.width));
    const x = new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true });
    x.imageSmoothingQuality = 'high';
    x.drawImage(image, 0, 0, w, h);
    return { w, h, data: await studio.text(new Blob([x.getImageData(0, 0, w, h).data])) };
  })()`);
  return { width: w, height: h, data: Buffer.from(data, 'base64') };
}

/** Writes RGBA pixels to a file. */
export async function writePixels(browser, file, { width, height, data }, quality = 0.9) {
  const type = outputType(file);
  await browser.eval(HELPERS);
  const out = await browser.eval(`(async () => {
    const bytes = new Uint8ClampedArray(await (await fetch('data:application/octet-stream;base64,${data.toString('base64')}')).arrayBuffer());
    const canvas = new OffscreenCanvas(${width}, ${height});
    canvas.getContext('2d').putImageData(new ImageData(bytes, ${width}, ${height}), 0, 0);
    return studio.text(await canvas.convertToBlob({ type: '${type}', quality: ${quality} }));
  })()`);
  return save(file, Buffer.from(out, 'base64'));
}

/** Re-encodes PNG data at another width or format. */
export async function encode(browser, png, { width, type = 'image/webp', quality = 0.8 }) {
  await browser.eval(HELPERS);
  const out = await browser.eval(`(async () => {
    const image = await studio.load('data:image/png;base64,${png.toString('base64')}');
    const w = ${width ?? 0} || image.width, h = Math.round(image.height * w / image.width);
    const canvas = new OffscreenCanvas(w, h), x = canvas.getContext('2d');
    x.imageSmoothingQuality = 'high';
    x.drawImage(image, 0, 0, w, h);
    return studio.text(await canvas.convertToBlob({ type: '${type}', quality: ${quality} }));
  })()`);
  return Buffer.from(out, 'base64');
}

/** Lays pictures out on one sheet, numbered or named, so that a set can be judged at a glance. */
export async function contactSheet(browser, files, out, { columns, cell = 480, labels } = {}) {
  const type = outputType(out);
  await browser.eval(HELPERS);
  await browser.eval('studio.set = []');
  for (const file of files) await browser.eval(`studio.load(${JSON.stringify(dataUrl(file))}).then((i) => { studio.set.push(i); })`);
  const data = await browser.eval(`(async () => {
    const set = studio.set, labels = ${JSON.stringify(labels ?? null)}, gap = 8, w = ${cell};
    const columns = ${columns ?? 0} || Math.min(4, Math.ceil(Math.sqrt(set.length)));
    const h = Math.round(Math.max(...set.map((i) => i.height * w / i.width))), row = h + (labels ? 26 : 0) + gap;
    const canvas = new OffscreenCanvas(columns * (w + gap) - gap, Math.ceil(set.length / columns) * row - gap), x = canvas.getContext('2d');
    x.fillStyle = '#767676';
    x.fillRect(0, 0, canvas.width, canvas.height);
    x.imageSmoothingQuality = 'high';
    x.font = '500 16px system-ui, sans-serif';
    set.forEach((image, i) => {
      const left = (i % columns) * (w + gap), top = Math.floor(i / columns) * row;
      x.drawImage(image, left, top, w, image.height * w / image.width);
      x.fillStyle = '#fff';
      if (labels) x.fillText(labels[i], left + 4, top + h + 19);
    });
    studio.set = [];
    return studio.text(await canvas.convertToBlob({ type: '${type}', quality: 0.86 }));
  })()`);
  return save(out, Buffer.from(data, 'base64'));
}

export { sleep };
