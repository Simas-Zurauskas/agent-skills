// node evals/render.mjs <trial-dir> [--only E1,W3] [--build v5-1] [--force]
// Renders every build of a trial the same way, never by the builder (plan 7.3), and writes its mechanical layer.
// For each builds/<brief>/<arm>-<n>/ (layout in scripts/lib/trial.mjs) it:
//   1. serves the build folder on 127.0.0.1 and opens the brief's entry (module scripts need http);
//   2. runs v5's check.mjs at 390 and 1440 (an email at 390 and 600) with slices, sweep, emulated runs, layout
//      shift and glyph coverage, into render/<brief>/<build>/v5/ (report.json, first-, full-, mask- images);
//   3. runs v4's check.mjs (trial.json "v4Check") at the same widths into v4/, so both counts can be reported;
//   4. for an email brief, runs email.mjs on the entry file;
//   5. takes the full-page screenshots for the owner's page (page-<w>.png, scroll pass first) and reads the
//      heading family, the ground colour and a coarse first-screen arrangement for the distinctness count;
//   6. writes mechanical.json. A build whose entry is missing or does not load is recorded as a failed build.
// Existing results are kept unless --force. Runs one build at a time; expect about a minute a build.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, sleep } from '../scripts/cdp.mjs';
import { serve } from '../scripts/lib/serve.mjs';
import { loadTrial } from '../scripts/lib/trial.mjs';

const usage = 'usage: node evals/render.mjs <trial-dir> [--only E1,W3] [--build v5-1] [--force]';
const args = process.argv.slice(2), opt = { force: args.includes('--force') };
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--only') opt.only = args[++i].split(','); else if (args[i] === '--build') opt.build = args[++i];
  else if (!args[i].startsWith('--')) opt.dir = args[i];
}
if (!opt.dir) { console.error(usage); process.exit(2); }
let trial; try { trial = loadTrial(opt.dir); } catch (e) { console.error(e.message); process.exit(2); }
const check5 = join(trial.skill, 'scripts', 'check.mjs'), email = join(trial.skill, 'scripts', 'email.mjs');
if (!existsSync(check5)) { console.error(`v5 check.mjs not found: ${check5}`); process.exit(2); }
if (!trial.v4Check || !existsSync(trial.v4Check)) console.error(`note: v4 check.mjs not found (${trial.v4Check}); only v5's counts will be written`);

// Async on purpose: the build's static server runs in this process and must keep answering while check.mjs loads it.
const node = (script, argv) => new Promise((done) => {
  const child = spawn(process.execPath, [script, ...argv], { stdio: ['ignore', 'pipe', 'pipe'] });
  let stdout = '', stderr = '';
  child.stdout.on('data', (c) => { stdout += c; }); child.stderr.on('data', (c) => { stderr += c; });
  const timer = setTimeout(() => child.kill('SIGTERM'), 15 * 60 * 1000);
  child.on('close', (code) => {
    clearTimeout(timer);
    try { done({ json: JSON.parse(stdout), code }); } catch { done({ json: null, code, error: (stderr || stdout).trim().slice(-400) || `exit ${code}` }); }
  });
});
const ids = (page, list) => (page?.[list] || []).map((f) => (f.mode ? `${f.id}:${f.mode}` : f.id));
const counts = (doc) => {
  const p = doc?.pages?.[0];
  if (!p) return null;
  const all = ['fail', 'warn', 'tells'].flatMap((l) => (p[l] || []).map((f) => ({ ...f, list: l })));
  const pick = (re) => all.filter((f) => re.test(f.id) || re.test(f.mode || '')).map((f) => `${f.list}:${f.id}${f.mode ? ':' + f.mode : ''}`);
  return {
    loaded: !Object.values(p.widths || {}).some((w) => w.error),
    fail: ids(p, 'fail'), warn: ids(p, 'warn'), tells: ids(p, 'tells'),
    sweep: all.filter((f) => f.ranges?.length).map((f) => `${f.id} at ${f.ranges.join(', ')}px`),
    forced: pick(/forced/), reduced: pick(/reduced|motion-not-reduced/), glyph: pick(/glyph|font-not-loaded/),
    layoutShift: all.filter((f) => f.id === 'layout-shift').map((f) => f.value ?? f.samples?.[0] ?? f.msg),
  };
};

// Runs in the page: heading family, ground colour, coarse arrangement of the first screen.
const distinct = () => {
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== 'hidden'; };
  const texts = [...document.querySelectorAll('h1, h2, [role=heading], p, div, span, a')].filter((e) => vis(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  const h = document.querySelector('h1') && vis(document.querySelector('h1')) ? document.querySelector('h1') : texts.sort((a, b) => parseFloat(getComputedStyle(b).fontSize) - parseFloat(getComputedStyle(a).fontSize))[0];
  const family = h ? getComputedStyle(h).fontFamily.split(',')[0].replace(/["']/g, '').trim() : null;
  let ground = null;
  for (const e of [document.querySelector('main'), document.body, document.documentElement]) { if (!e) continue; const c = getComputedStyle(e).backgroundColor; if (c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c)) { ground = c; break; } }
  const hr = h?.getBoundingClientRect(), mid = hr ? hr.left + hr.width / 2 : 0;
  const align = !hr ? 'none' : Math.abs(mid - innerWidth / 2) < innerWidth * 0.08 ? 'centred' : mid < innerWidth / 2 ? 'left' : 'right';
  const media = [...document.querySelectorAll('img, svg, video, canvas, picture')].filter((m) => { const r = m.getBoundingClientRect(); return vis(m) && r.top < innerHeight && r.width * r.height > innerWidth * innerHeight * 0.08; });
  const side = hr && media.some((m) => { const r = m.getBoundingClientRect(); return r.top < hr.bottom + 200 && (r.left >= hr.right - 20 || r.right <= hr.left + 20); });
  return { headingFamily: family, ground: ground || 'rgb(255, 255, 255)', arrangement: `${align}${media.length ? (side ? '+media-beside' : '+media') : ''}`, headingTop: hr ? Math.round(hr.top) : null };
};

const briefs = trial.conf.briefs.filter((b) => !opt.only || opt.only.includes(b.id));
let done = 0, failedBuilds = 0;
for (const br of briefs) for (const build of trial.builds(br.id).filter((x) => !opt.build || x.id === opt.build)) {
  const out = trial.path('render', br.id, build.id), file = join(out, 'mechanical.json');
  if (existsSync(file) && !opt.force) continue;
  mkdirSync(out, { recursive: true });
  const widths = br.email ? [390, 600] : [390, 1440], entryFile = br.entry.split('?')[0];
  const mech = { brief: br.id, group: br.group, build: build.id, arm: build.arm, n: build.n, entry: br.entry, widths, rendered: false, renderedAt: new Date().toISOString() };
  process.stdout.write(`${br.id} ${build.id} ... `);
  if (!existsSync(join(build.dir, entryFile))) { mech.reason = `entry ${entryFile} missing`; }
  else {
    const server = await serve(build.dir), url = server.url + br.entry.replace(/^\//, '');
    try {
      const w = widths.join(',');
      const v5 = await node(check5, [url, '--out', join(out, 'v5'), '--json', '--widths', w]);
      mech.v5 = counts(v5.json) || { error: v5.error || 'no JSON from check.mjs' };
      if (trial.v4Check && existsSync(trial.v4Check)) { const v4 = await node(trial.v4Check, [url, '--out', join(out, 'v4'), '--json', '--widths', w]); mech.v4 = counts(v4.json) || { error: v4.error || 'no JSON from v4 check.mjs' }; }
      if (br.email) { const e = await node(email, [join(build.dir, entryFile), '--json']); mech.email = e.json ? { fail: e.json.fail.map((f) => f.id), warn: e.json.warn.map((f) => f.id), kb: e.json.size } : { error: e.error }; }
      const b = await launch({ width: widths[1], height: 900 });
      try {
        for (const width of widths) {
          const height = width < 600 ? 844 : 900;
          await b.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
          const err = await b.goto(url, 1500); if (err) throw new Error(err);
          await b.eval('document.fonts.ready.then(() => true)');
          if (width === widths[1]) Object.assign(mech, await b.eval(`(${distinct.toString()})()`));
          await b.shot(join(out, `first-${width}.png`));
          const total = await b.eval('Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)');
          for (let y = 0, k = 0; y < total && k < 40; y += Math.round(height * 0.8), k++) { await b.eval(`window.scrollTo(0, ${y})`); await sleep(120); }
          await b.eval('window.scrollTo(0, 0)'); await sleep(400);
          const h = Math.min(await b.eval('Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)'), 12000);
          const r = await b.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: h, scale: 1 } });
          writeFileSync(join(out, `page-${width}.png`), Buffer.from(r.result.data, 'base64'));
        }
        mech.rendered = mech.v5?.loaded !== false;
        if (mech.v5?.error) console.error(`\n  v5 check.mjs gave no report: ${mech.v5.error}`);
        if (!mech.rendered) mech.reason = 'check.mjs could not load the page';
      } catch (e) { mech.reason = `did not load: ${e.message}`; } finally { await b.close(); }
    } finally { await server.close(); }
  }
  mech.log = trial.readJson(trial.path('logs', br.id, `${build.id}.json`));
  writeFileSync(file, JSON.stringify(mech, null, 2));
  done++; if (!mech.rendered) failedBuilds++;
  console.log(mech.rendered ? `${mech.v5?.fail?.length ?? '?'} FAIL, ${mech.v5?.warn?.length ?? '?'} warn, ${mech.v5?.tells?.length ?? '?'} tells` : `failed build: ${mech.reason}`);
}
const all = briefs.flatMap((b) => trial.builds(b.id).map((x) => trial.readJson(trial.path('render', b.id, x.id, 'mechanical.json')))).filter(Boolean);
mkdirSync(trial.path('render'), { recursive: true });
writeFileSync(trial.path('render', 'summary.json'), JSON.stringify(all, null, 2));
console.log(`rendered ${done} builds now (${failedBuilds} failed); ${all.length} in render/summary.json`);
