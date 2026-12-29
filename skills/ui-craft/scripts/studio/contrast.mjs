#!/usr/bin/env node
import { cli, run } from './lib/cli.mjs';
import { openTarget } from './lib/server.mjs';
import { openBrowser, openPage, readPixels, sleep } from './lib/browser.mjs';
import { contrast, mixRgb } from './lib/colour.mjs';

const USAGE = `
contrast.mjs: contrast of text over a picture, a gradient or glass. It hides the text and measures what is behind it.

  node contrast.mjs PAGE "SELECTOR" ["SELECTOR" ...] [--width 1440] [--height 900] [--wait 600] [--json]

For each selector it reports WCAG contrast at the worst 5 % of pixels and at the median. Judge by the worst 5 %.
Needed: 4.5, or 3 for text of 24 px and up (18.66 px when bold). Exit code 1 when a text misses it.
Every piece of text in the matches is measured (at most 40) in its own colour, and the weakest is reported; icons are left out.
??? marks a selector without visible text; it also gives exit code 1. --wait is the time for entrances to finish, in ms.
`;

// Every piece of visible text in the matches, with its own colour, size and lines. Icons are left out: they are not text. Runs in the page.
const FIND = (selector) => `(() => {
  const x = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true });
  const rgba = (colour) => {
    x.clearRect(0, 0, 1, 1);
    x.fillStyle = colour;
    x.fillRect(0, 0, 1, 1);
    return [...x.getImageData(0, 0, 1, 1).data];
  };
  const pieces = new Map(); // element that holds the text → its text nodes, or [] for a field
  for (const match of document.querySelectorAll(${JSON.stringify(selector)})) {
    if (match.matches('input, textarea, select')) { pieces.set(match, []); continue; }
    const walk = document.createTreeWalker(match, NodeFilter.SHOW_TEXT);
    for (let node; (node = walk.nextNode());) {
      const holder = node.parentElement;
      if (!node.data.trim() || holder.closest('style, script, title, desc')) continue;
      pieces.set(holder, [...(pieces.get(holder) ?? []), node]);
    }
  }
  return [...pieces].slice(0, 40).map(([e, nodes], index) => {
    const style = getComputedStyle(e), own = e.getBoundingClientRect();
    const boxes = nodes.length ? nodes.flatMap((node) => {
      const range = document.createRange();
      range.selectNodeContents(node);
      return [...range.getClientRects()];
    }) : [own];
    let opacity = 1;
    for (let p = e; p; p = p.parentElement) opacity *= +getComputedStyle(p).opacity;
    const hidden = style.visibility !== 'visible' || (own.width <= 2 && own.height <= 2); // text only a screen reader gets
    return {
      index, opacity: hidden ? 0 : opacity, colour: rgba(e instanceof SVGElement ? style.fill : style.color),
      clip: style.webkitTextFillColor !== style.color && rgba(style.webkitTextFillColor)[3] === 0,
      large: parseFloat(style.fontSize) >= 24 || (parseFloat(style.fontSize) >= 18.66 && +style.fontWeight >= 700),
      text: (nodes.length ? nodes.map((n) => n.data).join(' ') : e.value ?? '').trim().replace(/\\s+/g, ' ').slice(0, 40),
      lines: boxes.filter((r) => r.width > 1 && r.height > 1).map((r) => [r.x + scrollX, r.y + scrollY, r.width, r.height]),
    };
  });
})()`;

const HIDE = (selector) => `{
  const css = document.createElement('style');
  css.id = 'studio-hide';
  css.textContent = ${JSON.stringify(`:is(${selector}), :is(${selector}) * {
    color: transparent !important; -webkit-text-fill-color: transparent !important; fill: transparent !important; stroke: transparent !important;
    text-shadow: none !important; text-decoration-color: transparent !important; caret-color: transparent !important; transition: none !important; }`)};
  document.head.append(css);
}`;

async function measure(browser, selector, height) {
  const found = await browser.eval(FIND(selector));
  if (!found.length) return { selector, missing: 'no text matches' };
  await browser.eval(HIDE(selector));
  let worst = null, skipped = 0;
  for (const item of found) {
    const { lines } = item;
    if (item.clip) throw new Error(`"${selector}" paints its text with a background (background-clip: text); judge it by eye`);
    if (!lines.length || !item.opacity || !item.colour[3]) {
      skipped++;
      continue;
    }
    // Scroll it into view, so sticky layers and lazy pictures are what a reader sees behind it.
    const middle = (Math.min(...lines.map((l) => l[1])) + Math.max(...lines.map((l) => l[1] + l[3]))) / 2;
    await browser.eval(`scrollTo({ top: ${middle - height / 2}, behavior: 'instant' })`);
    await sleep(120);
    const now = (await browser.eval(FIND(selector)))[item.index].lines;
    const scroll = await browser.eval('[scrollX, scrollY]');
    const { result } = await browser.send('Page.captureScreenshot', { format: 'png' });
    const shot = await readPixels(browser, `data:image/png;base64,${result.data}`);
    const alpha = (item.colour[3] / 255) * item.opacity, ratios = [];
    for (const [x, y, w, h] of now) {
      const x0 = Math.max(0, Math.round(x - scroll[0])), x1 = Math.min(shot.width, Math.round(x - scroll[0] + w));
      const y0 = Math.max(0, Math.round(y - scroll[1])), y1 = Math.min(shot.height, Math.round(y - scroll[1] + h));
      for (let row = y0; row < y1; row++) {
        for (let column = x0; column < x1; column++) {
          const at = (row * shot.width + column) * 4, behind = [shot.data[at], shot.data[at + 1], shot.data[at + 2]];
          ratios.push(contrast(mixRgb(behind, item.colour, alpha), behind));
        }
      }
    }
    if (!ratios.length) {
      skipped++;
      continue;
    }
    ratios.sort((a, b) => a - b);
    const needed = item.large ? 3 : 4.5;
    const result5 = { selector, text: item.text, worst: ratios[Math.floor(ratios.length * 0.05)], median: ratios[Math.floor(ratios.length / 2)], needed };
    if (!worst || result5.worst / needed < worst.worst / worst.needed) worst = result5;
  }
  await browser.eval(`document.getElementById('studio-hide').remove()`);
  if (!worst) return { selector, missing: 'its text is not visible' };
  const two = (n) => Math.floor(n * 100) / 100; // never round a fail up to a pass
  return { ...worst, worst: two(worst.worst), median: two(worst.median), pass: worst.worst >= worst.needed, measured: found.length - skipped };
}

await run(async () => {
  const { opt, args } = cli(USAGE, { width: 1440, height: 900, wait: 600, json: false }, { min: 2 });
  const [page, ...selectors] = args;
  const target = await openTarget(page);
  const browser = await openBrowser({ width: opt.width, height: opt.height, gpu: true });
  try {
    await openPage(browser, target.url, opt.wait);
    const results = [];
    for (const selector of selectors) results.push(await measure(browser, selector, opt.height));
    if (opt.json) console.log(JSON.stringify(results, null, 2));
    else {
      for (const r of results) {
        if (r.missing) {
          console.log(`???  ${r.missing}: ${r.selector}`);
          continue;
        }
        console.log(`${r.pass ? 'pass' : 'FAIL'}  worst 5 %: ${r.worst}  median: ${r.median}  needs ${r.needed}  ${r.selector} "${r.text}"${r.measured > 1 ? ` (weakest of ${r.measured})` : ''}`);
      }
    }
    if (results.some((r) => !r.pass)) process.exitCode = 1;
  } finally {
    await browser.close();
    await target.close();
  }
});
