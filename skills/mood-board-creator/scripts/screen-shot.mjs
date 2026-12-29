// node screen-shot.mjs URL OUT_PREFIX [--dpr 2] [--reduced-motion] [--verify] [--strings FILE] [--width W] [--height H] [--desktop]
// node screen-shot.mjs --batch jobs.json [same flags]; jobs: [{url, prefix}]
// Saves PREFIX-top.png, PREFIX-scrolled.png and PREFIX-small.jpg (500 px wide, for round.json's about.NN.shot).
// One owned browser; each screen is visited once for capture and optional final checks.
// --strings: check-strings.mjs on the same visit, after both captures, because it presses the screen's controls.
// Floor checks (targets, overlaps, contrast) are ui-craft's: node <UC>/scripts/check.mjs <screens> --quick --widths W.
import { readFileSync, writeFileSync } from 'node:fs';
import { launch, sleep } from './cdp.mjs';
import { collectErrors, verifyPage } from './verify-screens.mjs';
import { screenSpec, checkStrings, stringProblems } from './check-strings.mjs';
const args = process.argv.slice(2);
if (args.includes('--audit')) {
  console.error("screen-shot.mjs has no --audit. The floor checks are ui-craft's: node <UC>/scripts/check.mjs <screens> --quick --widths W");
  process.exit(2);
}
// Scrolls the tallest scrolling element to its end; runs inside the page (serialized with toString).
const toEnd = () => {
  const all = [...document.querySelectorAll('*')].filter((e) => /(auto|scroll)/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 4);
  all.sort((a, b) => b.clientHeight - a.clientHeight);
  const scroller = all[0] || document.scrollingElement;
  if (!scroller || scroller.scrollHeight <= scroller.clientHeight + 4) return false;
  scroller.scrollTop = scroller.scrollHeight;
  return scroller.scrollTop > 0;
};
// a mistyped flag (--string, --verfy) must not silently skip a check
const VALUED = ['--dpr', '--width', '--height', '--batch', '--strings'], FLAGS = ['--reduced-motion', '--verify', '--desktop'];
for (let i = 0; i < args.length; i++) {
  if (!args[i].startsWith('--')) continue;
  if (VALUED.includes(args[i])) i++;
  else if (!FLAGS.includes(args[i])) { console.error(`screen-shot.mjs: unknown option ${args[i]}`); process.exit(2); }
}
const option = (key, fallback) => {
  if (!args.includes(key)) return fallback;
  const value = args[args.indexOf(key) + 1];
  if (!value || value.startsWith('--')) throw new Error(`Missing value for ${key}`);
  return value;
};
const dpr = Number(option('--dpr', 2));
const width = Number(option('--width', 390)), height = Number(option('--height', 844));
const mobile = !args.includes('--desktop');
const batch = option('--batch');
const jobs = batch ? JSON.parse(readFileSync(batch, 'utf8')) : [{ url: args[0], prefix: args[1] }];
const stringsFile = option('--strings');
const strings = stringsFile ? JSON.parse(readFileSync(stringsFile, 'utf8')) : null;
if (!Array.isArray(jobs) || !jobs.length || jobs.some(j => !j || typeof j.url !== 'string' || !j.url || typeof j.prefix !== 'string' || !j.prefix) || !Number.isFinite(dpr) || dpr <= 0) throw new Error('usage: node screen-shot.mjs URL OUT_PREFIX or --batch jobs.json [--dpr 2] [--reduced-motion] [--verify] [--strings FILE] [--width W] [--height H] [--desktop]');
for (const j of jobs) {
  j.width ??= width; j.height ??= height;
  if (![j.width, j.height].every(n => Number.isInteger(n) && n > 0)) throw new Error('Invalid screen width/height');
}
const b = await launch({ width: jobs[0].width, height: jobs[0].height });
try {
  await b.send('Log.enable');
  if (args.includes('--reduced-motion')) await b.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  for (const { url, prefix, width, height } of jobs) {
    const { logs, stop } = collectErrors(b);
    try {
      await b.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile });
      if (strings) screenSpec(strings, url);
      const target = new URL(url);
      if (!target.search) target.search = 'bare';
      const loadError = await b.goto(target.href, 5000);
      if (loadError) throw new Error(loadError);
      await b.eval(`(() => { const s = document.createElement('style'); s.textContent = '[data-lab-bar]{display:none!important}'; document.head.append(s); })()`);
      await sleep(600);
      const facts = await b.eval(`({
        title: document.title,
        overflowX: document.documentElement.scrollWidth > window.innerWidth ? document.documentElement.scrollWidth : false,
        brokenImages: [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.getAttribute('src')),
        uninlinedIcons: document.querySelectorAll('i[data-lucide]').length,
        fonts: [...new Set([...document.querySelectorAll('body *')].slice(0, 400).map(e => getComputedStyle(e).fontFamily.split(',')[0].trim()))].slice(0, 8),
        fontsLoaded: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight).slice(0, 12),
      })`);
      const problems = [];
      if (await b.eval('location.href') !== target.href) throw new Error('Page navigated away before capture');
      await b.shot(prefix + '-top.png');
      // the round page's small picture of the direction (round.json, about.NN.shot)
      const small = await b.send('Page.captureScreenshot', { format: 'jpeg', quality: 80, clip: { x: 0, y: 0, width, height, scale: Math.min(1, 500 / width) / dpr } });
      writeFileSync(prefix + '-small.jpg', Buffer.from(small.result.data, 'base64'));
      const scrolled = await b.eval(`(${toEnd.toString()})()`);
      await sleep(400);
      if (await b.eval('location.href') !== target.href) throw new Error('Page navigated away before scrolled capture');
      await b.shot(prefix + '-scrolled.png');
      if (args.includes('--verify')) problems.push(...await verifyPage(b, logs));
      const content = strings ? await checkStrings(b, strings, url) : null;
      if (content && stringProblems(content)) problems.push('required content missing, not shown or unreachable (see strings result)');
      if (problems.length) process.exitCode = 1;
      console.log(JSON.stringify({ url, ...facts, scrolled, consoleErrors: logs, problems, strings: content, saved: [prefix + '-top.png', prefix + '-scrolled.png', prefix + '-small.jpg'] }, null, 1));
    } catch (error) { process.exitCode = 1; console.error(`✗ ${url}: ${error.message}`); }
    finally { stop(); }
  }
} finally { await b.close(); }
