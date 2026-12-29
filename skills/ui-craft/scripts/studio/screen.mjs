#!/usr/bin/env node
import { cli, kb, run, UsageError } from './lib/cli.mjs';
import { encode, openBrowser, outputType, save, shootPage } from './lib/browser.mjs';

const USAGE = `
screen.mjs: render a page of the product to a picture, to use as the lit screen of a phone or window in a scene.

  node screen.mjs PAGE.html OUT.png WIDTH HEIGHT [SCALE]

PAGE is a file or a URL. SCALE is pixels per CSS pixel (default 2); use 3 for a phone that fills the frame.
The scenes also accept a page directly: stage.py scenes/phone.py OUT.webp --set screen=PAGE.html
`;

await run(async () => {
  const { args } = cli(USAGE, {}, { min: 4 });
  const [page, out] = args;
  const [width, height, scale] = [args[2], args[3], args[4] ?? 2].map(Number);
  if (![width, height, scale].every((n) => n > 0)) throw new UsageError('WIDTH, HEIGHT and SCALE must be numbers above 0');
  const type = outputType(out);
  let picture = await shootPage(page, { width, height, scale });
  if (type !== 'image/png') {
    const browser = await openBrowser();
    try {
      picture = await encode(browser, picture, { type, quality: 0.92 });
    } finally {
      await browser.close();
    }
  }
  console.log(`saved ${out}, ${Math.round(width * scale)} x ${Math.round(height * scale)}, ${kb(save(out, picture))}`);
});
