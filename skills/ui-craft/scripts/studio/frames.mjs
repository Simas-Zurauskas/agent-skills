#!/usr/bin/env node
import { cli, run, UsageError } from './lib/cli.mjs';
import { openTarget } from './lib/server.mjs';
import { contactSheet, openBrowser, openPage, save, sleep } from './lib/browser.mjs';

const USAGE = `
frames.mjs: look at a CSS film or a scroll scene as stills, at exact moments.

  node frames.mjs PAGE.html PREFIX WIDTH HEIGHT MOMENTS [--sheet OUT.png] [--scale 1]

MOMENTS is a comma list, saved as PREFIX-<moment>.png:
  1500    every CSS animation frozen at 1,500 ms
  y800    the page scrolled to 800 px
  still   the page as a visitor with reduced motion sees it
Example: node frames.mjs film.html shots/f 1200 750 still,0,1500,3000,4500 --sheet shots/film.png

It freezes CSS animations and element.animate(). A page moved by its own script (requestAnimationFrame) needs
motion.mjs, or a page function frame(t) and seq.mjs.
`;

const freeze = (ms) => `for (const a of document.getAnimations()) {
  if (a.timeline !== document.timeline) continue; // scroll-driven: its time is the scroll position
  a.pause();
  a.currentTime = ${ms};
}`;

await run(async () => {
  const { opt, args } = cli(USAGE, { sheet: '', scale: 1 }, { min: 5 });
  const [page, prefix, , , list] = args;
  const [width, height] = [Number(args[2]), Number(args[3])];
  const moments = list.split(',').filter(Boolean);
  if (!(width > 0 && height > 0)) throw new UsageError('WIDTH and HEIGHT must be numbers above 0');
  const odd = moments.find((m) => !/^(still|y?\d+(\.\d+)?)$/.test(m));
  if (odd) throw new UsageError(`unknown moment "${odd}"`);

  const target = await openTarget(page);
  const browser = await openBrowser({ width, height, scale: opt.scale, gpu: true });
  try {
    const files = [];
    let mode = null;
    for (const moment of moments) {
      const next = moment === 'still' ? 'reduce' : 'no-preference';
      if (next !== mode) {
        await browser.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: next }] });
        await openPage(browser, target.url);
        mode = next;
      }
      if (moment.startsWith('y')) await browser.eval(`scrollTo({ top: ${moment.slice(1)}, behavior: 'instant' })`);
      else if (moment !== 'still') await browser.eval(freeze(moment));
      await sleep(moment.startsWith('y') ? 500 : 120);
      const { result } = await browser.send('Page.captureScreenshot', { format: 'png' });
      const file = `${prefix}-${moment}.png`;
      save(file, Buffer.from(result.data, 'base64'));
      files.push(file);
    }
    console.log(`saved ${files.length} frames: ${files.join(' ')}`);
    if (opt.sheet) {
      await contactSheet(browser, files, opt.sheet, { labels: moments });
      console.log(`saved ${opt.sheet}`);
    }
  } finally {
    await browser.close();
    await target.close();
  }
});
