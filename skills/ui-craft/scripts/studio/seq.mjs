#!/usr/bin/env node
import { join } from 'node:path';
import { cli, kb, run, UsageError } from './lib/cli.mjs';
import { openTarget } from './lib/server.mjs';
import { encode, openBrowser, openPage, rendererName, save } from './lib/browser.mjs';

const USAGE = `
seq.mjs: save a scripted object as an image sequence, for a page that plays it by scroll.

  node seq.mjs PAGE.html OUTDIR FRAMES WIDTH QUALITY [--view 1440x900]

PAGE draws one picture and has a global function frame(t), t from 0 to 1. It may set window.ready to a promise.
Each frame is taken at twice --view and scaled down to WIDTH, which smooths the edges. QUALITY is 1 to 100 (WebP; 70 to 80 is usual).
Files are OUTDIR/00.webp, 01.webp and so on. About 45 frames for one screen of scrolling looks smooth.
`;

await run(async () => {
  const { opt, args } = cli(USAGE, { view: '1440x900' }, { min: 5 });
  const [page, folder] = args;
  const [count, width, quality] = args.slice(2).map(Number);
  const [w, h] = opt.view.split('x').map(Number);
  if (![count, width, quality, w, h].every((n) => n > 0)) throw new UsageError('FRAMES, WIDTH, QUALITY and --view must be numbers above 0');

  const target = await openTarget(page);
  const browser = await openBrowser({ width: w, height: h, scale: 2, gpu: true });
  try {
    console.log(rendererName(browser.renderer));
    await openPage(browser, target.url);
    if (!(await browser.eval('typeof window.frame === "function"'))) throw new Error('the page has no global function frame(t)');
    let total = 0;
    for (let i = 0; i < count; i++) {
      await browser.eval(`Promise.resolve(frame(${count > 1 ? i / (count - 1) : 0})).then(() => 1)`);
      const { result } = await browser.send('Page.captureScreenshot', { format: 'png' });
      const frame = await encode(browser, Buffer.from(result.data, 'base64'), { width, quality: quality / 100 });
      total += save(join(folder, `${String(i).padStart(String(count - 1).length < 2 ? 2 : String(count - 1).length, '0')}.webp`), frame);
    }
    console.log(`saved ${count} frames in ${folder}, ${width} px wide, ${kb(total)} in all`);
  } finally {
    await browser.close();
    await target.close();
  }
});
