#!/usr/bin/env node
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { cli, run, UsageError } from './lib/cli.mjs';
import { contactSheet, openBrowser } from './lib/browser.mjs';
import { plain } from './lib/text.mjs';

const USAGE = `
commons.mjs: find openly licensed photographs on Wikimedia Commons and look at them. No key, no account.

  node commons.mjs "bread oven" [--sheet DIR] [--n 24] [--min 3000] [--any-quality] [--sa]

Default: pictures under CC0 or CC BY, at least --min pixels wide, those the Commons community reviewed as "quality" first.
When fewer than 8 of those exist, unreviewed ones follow, marked "not reviewed".
  --any-quality   search reviewed and unreviewed pictures together, best match first
  --sa            also CC BY-SA (a cropped or graded copy must keep that licence) and public domain
  --sheet DIR     saves previews, DIR/sheet.jpg to judge by eye, and DIR/list.json with the author, licence and full-size URL
Keep the author, licence and file page of every picture you use, and credit CC BY pictures on the page.
`;

const API = 'https://commons.wikimedia.org/w/api.php';
const HEADERS = { 'user-agent': 'ui-craft-studio/1.0 (command-line photo search)' };
const LICENCES = `haswbstatement:${['Q6938433', 'Q20007257', 'Q14947546', 'Q18810333', 'Q19125117'].map((id) => `P275=${id}`).join('|')}`; // CC0, CC BY 4.0, 3.0, 2.5, 2.0
const ENOUGH = 8; // with fewer reviewed pictures than this, unreviewed ones are added

async function query(parameters) {
  let problem;
  for (let attempt = 1; attempt <= 15; attempt++) {
    const response = await fetch(`${API}?${new URLSearchParams({ action: 'query', format: 'json', ...parameters })}`, { headers: HEADERS });
    const body = response.ok ? await response.json() : { error: { info: `HTTP ${response.status}` } };
    if (!body.error) return body;
    problem = body.error.info;
    if (attempt === 1) console.error(`Commons says: ${problem} Trying again for up to a minute.`);
    await sleep(4000); // the search often refuses for some seconds, then answers
  }
  throw new Error(`Wikimedia Commons did not answer: ${problem}`);
}

/** The pictures one search finds, best match first. */
async function find(words, { n, min, sa, reviewed }) {
  const search = [words, 'filetype:bitmap', `filew:>${min}`];
  if (reviewed) search.push('incategory:"Quality images"');
  if (!sa) search.push(LICENCES);
  const answer = await query({
    generator: 'search', gsrnamespace: 6, gsrlimit: n, gsrsearch: search.join(' '),
    prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: 640,
  });
  return Object.values(answer.query?.pages ?? {}).sort((a, b) => a.index - b.index).flatMap((page) => {
    const info = page.imageinfo[0], meta = info.extmetadata, licence = plain(meta.LicenseShortName?.value);
    if (!/^(cc0|public domain|cc by(-sa)? )/i.test(licence)) return [];
    return [{
      size: `${info.width}x${info.height}`, licence, reviewed: reviewed || /Quality images/.test(meta.Categories?.value ?? ''),
      author: plain(meta.Artist?.value).replace(/^(.+)\1$/, '$1').slice(0, 60), title: plain(page.title).replace(/^File:/, ''),
      page: info.descriptionurl, full: info.url.split('?')[0], preview: info.thumburl.split('?')[0],
    }];
  });
}

await run(async () => {
  const { opt, args } = cli(USAGE, { sheet: '', n: 24, min: 3000, 'any-quality': false, sa: false }, { min: 1 });
  if (!(opt.n >= 1 && opt.n <= 50)) throw new UsageError('--n must be from 1 to 50');
  const words = args.join(' '), limits = { n: opt.n, min: opt.min, sa: opt.sa };
  let list = opt['any-quality'] ? [] : await find(words, { ...limits, reviewed: true });
  if (list.length < Math.min(ENOUGH, opt.n)) {
    const known = new Set(list.map((p) => p.page));
    list = [...list, ...(await find(words, { ...limits, reviewed: false })).filter((p) => !known.has(p.page))].slice(0, opt.n);
  }
  list = list.map((p, i) => ({ number: i + 1, ...p }));
  for (const p of list) console.log([p.number, p.size, p.licence, p.reviewed ? 'quality' : 'not reviewed', p.author, p.title.slice(0, 70), p.page].join(' | '));
  if (!list.length) return console.log('Nothing found. Try fewer words, --sa or a smaller --min.');
  if (!opt.sheet) return;

  mkdirSync(opt.sheet, { recursive: true });
  writeFileSync(join(opt.sheet, 'list.json'), JSON.stringify(list, null, 1));
  const shown = [];
  for (const p of list) {
    const response = await fetch(p.preview, { headers: HEADERS });
    if (!response.ok) {
      console.log(`no preview for ${p.number}: HTTP ${response.status}`);
      continue;
    }
    const file = join(opt.sheet, `${String(p.number).padStart(2, '0')}.${/png/.test(response.headers.get('content-type')) ? 'png' : 'jpg'}`);
    writeFileSync(file, Buffer.from(await response.arrayBuffer()));
    shown.push({ file, label: `${p.number}  ${p.licence}` });
  }
  const browser = await openBrowser();
  try {
    await contactSheet(browser, shown.map((s) => s.file), join(opt.sheet, 'sheet.jpg'), { columns: Math.min(4, shown.length), cell: 440, labels: shown.map((s) => s.label) });
  } finally {
    await browser.close();
  }
  console.log(`look at ${join(opt.sheet, 'sheet.jpg')}; full-size URLs are in ${join(opt.sheet, 'list.json')}`);
});
