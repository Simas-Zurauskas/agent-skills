// node check.mjs <url-or-file> [more] [--out DIR] [--prev DIR] [--widths 390,1440] [--json] [--settle MS]
//      [--no-sweep] [--sweep-step 20] [--modes forced,reduced,dark] [--dark-class NAME] [--glyphs "STRING"]
//      [--lang lt] [--axe PATH] [--quick] [--steps FILE] [--storage FILE] [--help]
// Renders each page at each width in a headless browser and reports FLOOR failures (exit 1), TELLS (look closer,
// never fail the run) and an INVENTORY of what the page uses. Per page: (1) load at each width with the layout-shift
// observer, audit, layout probe, glyph check, screenshots, slices and the masked first screen; (2) the width sweep
// from 320 to 1440; (3) the emulated runs (forced colours, reduced motion, dark when the page declares it); (4) the
// round diff with --prev. --quick runs step 1 only. It measures; it does not judge. Read references/floor.md and
// references/tells.md for what each line means.
//
// Screens behind a sign-in, an open dialog or an error state:
//   --steps FILE    act.mjs steps, one per line (# comments), run after every load and before any check: at each
//                   width, in the forced, reduced and dark runs, and before the sweep. A step that fails stops the
//                   checks at that width, is reported, and the run exits 1.
//   --storage FILE  cookies and localStorage set before every load. Playwright's storageState shape:
//                   { "cookies": [{ "name": "session", "value": "…", "domain": "localhost", "path": "/",
//                                   "expires": -1, "httpOnly": true, "secure": false, "sameSite": "Lax" }],
//                     "origins": [{ "origin": "http://localhost:3000",
//                                   "localStorage": [{ "name": "token", "value": "…" }] }] }
//                   expires -1 is a session cookie; a cookie may give "url" instead of "domain". Cookies need an
//                   http(s) page (serve the files; file:// has none). Make one with act.mjs's state= step (see its
//                   header) or Playwright's context.storageState({ path }).
// With either flag, each load starts from cleared cookies, localStorage and sessionStorage, so every width and mode
// starts in the same state. Without them nothing is cleared, as before.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch, isMain } from './cdp.mjs';
import { readSteps, runSteps } from './act.mjs';
import { audit, recorder, stillHidden } from './lib/audit.mjs';
import { layoutProbe, sweep, shiftObserver, readShift, jsLayout } from './lib/layout.mjs';
import { focusCheck, edgeRecord, runForced, runReduced, runDark, autoMotion, declaresDark, scrollPass } from './lib/modes.mjs';
import { glyphCheck } from './lib/glyphs.mjs';
import { slices, masked, diff, under } from './lib/shots.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const json = (p) => JSON.parse(readFileSync(join(here, 'data', p), 'utf8'));
const usage = 'usage: node check.mjs <url-or-file> [more] [--out DIR] [--prev DIR] [--widths 390,1440] [--json] [--settle MS] [--no-sweep] [--sweep-step 20] [--modes forced,reduced,dark] [--dark-class NAME] [--glyphs "STRING"] [--lang lt] [--axe PATH] [--quick] [--steps FILE] [--storage FILE] [--help]';
const HELP = `${usage}

  --steps FILE    act.mjs steps, one per line (# starts a comment), run after every load and before the checks, at
                  each width and in each mode. A failing step is reported and the run exits 1.
  --storage FILE  cookies and localStorage to set before every load (Playwright's storageState shape):
                    { "cookies": [{ "name": "session", "value": "...", "domain": "localhost", "path": "/",
                                    "expires": -1, "httpOnly": true, "secure": false, "sameSite": "Lax" }],
                      "origins": [{ "origin": "http://localhost:3000",
                                    "localStorage": [{ "name": "token", "value": "..." }] }] }
                  Cookies need an http(s) page. Make the file by signing in with act.mjs and a state= step:
                    node act.mjs http://localhost:3000/login --steps signin.steps   (last line: state=auth.json)
                    node check.mjs http://localhost:3000/account --storage auth.json
  With --steps or --storage, cookies, localStorage and sessionStorage are cleared before each load.
  The other options are described at the top of check.mjs.`;
const STEP = 'step failed: ';
const EYES = 'Not measured, so use your eyes: hierarchy and what the eye hits first, fit to the subject, whether a tell is earned, whether copy is true, awkward breaks other than heading widows, 1-3px near-misses (zoom= at 3x), faux bold, text over busy pictures, whether motion means anything, real mail clients, keyboard order and ARIA (act.mjs).';

function args(argv) {
  const opt = { widths: [390, 1440], settle: 1500, json: false, out: null, prev: null, sweep: true, step: 20, modes: null, darkClass: null, glyphs: '', lang: null, axe: null, quick: false, steps: null, storage: null }, targets = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], next = () => argv[++i];
    if (a === '--json') opt.json = true; else if (a === '--quick') opt.quick = true; else if (a === '--no-sweep') opt.sweep = false;
    else if (a === '--widths') opt.widths = String(next() || '').split(',').map(Number);
    else if (a === '--out') opt.out = next(); else if (a === '--prev') opt.prev = next();
    else if (a === '--settle') opt.settle = Number(next()); else if (a === '--sweep-step') opt.step = Number(next());
    else if (a === '--modes') opt.modes = String(next() || '').split(',').filter(Boolean);
    else if (a === '--dark-class') opt.darkClass = next(); else if (a === '--glyphs') opt.glyphs = String(next() || '');
    else if (a === '--lang') opt.lang = next(); else if (a === '--axe') opt.axe = next();
    else if (a === '--help' || a === '-h') { console.log(HELP); process.exit(0); }
    else if (a === '--steps') { try { opt.steps = readSteps(next() || ''); } catch (e) { console.error(e.message); process.exit(2); } }
    else if (a === '--storage') { try { opt.storage = readStorage(next() || ''); } catch (e) { console.error(`--storage: ${e.message}`); process.exit(2); } }
    // --slow is in the plan but not built: its values must come from Lighthouse's mobile preset saved into the
    // research sources first, and no saved copy exists (plan 6.10).
    else if (a === '--slow') { console.error('--slow is not built yet: no saved source for the throttling values'); process.exit(2); }
    else if (a.startsWith('--')) { console.error(`unknown option ${a}\n${usage}`); process.exit(2); }
    else targets.push(/^(https?|file):/.test(a) ? a : pathToFileURL(resolve(a)).href);
  }
  const bad = !targets.length || !opt.widths.length || !opt.widths.every((w) => Number.isInteger(w) && w >= 280 && w <= 3840) || !(opt.settle >= 0 && opt.settle <= 60000) || !(opt.step >= 5 && opt.step <= 400) || (opt.modes && !opt.modes.every((m) => /^(forced|reduced|dark)$/.test(m))) || (opt.axe && !existsSync(opt.axe));
  if (bad) { console.error(usage); process.exit(2); }
  return { opt, targets };
}

// the storage file, checked and with each origin written as location.origin writes it
function readStorage(file) {
  const st = JSON.parse(readFileSync(file, 'utf8'));
  if (!st || typeof st !== 'object' || (st.cookies && !Array.isArray(st.cookies)) || (st.origins && !Array.isArray(st.origins))) throw new Error(`${file}: expected { "cookies": [...], "origins": [...] }`);
  const cookies = st.cookies || [], origins = st.origins || [];
  for (const c of cookies) if (!c || typeof c.name !== 'string' || c.value === undefined) throw new Error(`${file}: every cookie needs a name and a value`);
  for (const o of origins) if (!o || typeof o.origin !== 'string' || (o.localStorage && !Array.isArray(o.localStorage))) throw new Error(`${file}: every origin needs "origin" and a "localStorage" list`);
  const norm = (o) => { try { return new URL(o).origin; } catch { return o; } };
  return { cookies, origins: origins.map((o) => ({ origin: norm(o.origin), localStorage: o.localStorage || [] })) };
}
// storageState cookies as CDP CookieParams; a domain without a leading dot is a host-only cookie, so it is set by url
const cookieParams = (list, page) => list.map((c) => {
  const p = { name: c.name, value: String(c.value), path: c.path || '/', httpOnly: !!c.httpOnly, secure: !!c.secure };
  if (c.url) p.url = c.url; else if (c.domain?.startsWith('.')) p.domain = c.domain;
  else p.url = c.domain ? `${c.secure ? 'https' : 'http'}://${c.domain}${p.path}` : new URL(p.path, page).href;
  if (c.expires > 0) p.expires = c.expires; if (/^(Strict|Lax|None)$/.test(c.sameSite)) p.sameSite = c.sameSite;
  return p;
});
// runs at the start of the top document of each load: clear this origin's storage, then set the file's items
const seedScript = (st) => `(() => { if (window.top !== window) return;
  const items = (${JSON.stringify(Object.fromEntries((st?.origins || []).map((o) => [o.origin, o.localStorage])))})[location.origin] || [];
  try { localStorage.clear(); sessionStorage.clear(); for (const { name, value } of items) localStorage.setItem(name, String(value)); } catch {}
})();`;

async function main() {
  const { opt, targets } = args(process.argv.slice(2));
  const fonts = json('fonts.json'), stock = json('stock.json');
  const data = { cast: stock.cast, shadcn: stock.shadcnRoot.values, scale: stock.tailwindTextScale.px, fetched: fonts.fetched, ranks: Object.fromEntries(Object.entries(fonts.families).filter(([, v]) => v.rank).map(([k, v]) => [k, v.rank])) };
  const out = opt.out ? resolve(opt.out) : mkdtempSync(join(tmpdir(), 'ui-craft-')); mkdirSync(out, { recursive: true });
  const widest = Math.max(...opt.widths), results = [];
  const b = await launch({ width: opt.widths[0], height: 900 });
  try {
    await b.send('Log.enable'); await b.send('Page.setBypassCSP', { enabled: true });
    await b.send('DOM.enable'); await b.send('CSS.enable'); b.cssReady = true; // before any navigation (see glyphs.mjs)
    await b.send('Page.addScriptToEvaluateOnNewDocument', { source: shiftObserver + recorder });
    const fresh = !!(opt.steps || opt.storage), quiet = () => {};
    const load = async (url, w) => {
      await b.send('Emulation.setDeviceMetricsOverride', { width: w, height: w < 600 ? 844 : 900, deviceScaleFactor: 1, mobile: w < 600 });
      let seed = null, err;
      if (fresh) {
        await b.send('Network.clearBrowserCookies');
        if (opt.storage?.cookies.length) await b.send('Network.setCookies', { cookies: cookieParams(opt.storage.cookies, url) });
        seed = (await b.send('Page.addScriptToEvaluateOnNewDocument', { source: seedScript(opt.storage) })).result.identifier;
      }
      try { err = await b.goto(url, opt.settle); } finally { if (seed) await b.send('Page.removeScriptToEvaluateOnNewDocument', { identifier: seed }); }
      if (err) return err;
      for (const s of opt.steps || []) { try { await runSteps(b, [s], { log: quiet }); } catch (e) { return `${STEP}${s}: ${e.message}`; } }
      await b.eval('document.fonts.ready.then(() => true)'); return null;
    };
    for (const [ti, url] of targets.entries()) {
      const slug = `${String(ti + 1).padStart(2, '0')}-${(new URL(url).pathname.split('/').filter(Boolean).pop() || new URL(url).hostname || 'page').replace(/[^a-z0-9.-]+/gi, '-').replace(/\.html?$/, '')}`;
      const dir = targets.length > 1 ? join(out, slug) : out, prevDir = opt.prev && (targets.length > 1 ? join(resolve(opt.prev), slug) : resolve(opt.prev));
      const page = { url, widths: {}, console: [], sweep: [], notes: [], changes: [], stepErrors: [] };
      // the emulated runs ignore a failed load; a failed step there must still fail the run
      const modeLoad = (mode) => async (u, w) => { const err = await load(u, w); if (err?.startsWith(STEP)) page.stepErrors.push(`${mode} at ${w}px: ${err.slice(STEP.length)}`); return err; };
      const off = b.on((m) => {
        if (m.method === 'Runtime.exceptionThrown') page.console.push({ level: 'exception', text: (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text || '').split('\n')[0] });
        else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') page.console.push({ level: 'error', text: m.params.args.map((x) => x.value ?? x.description ?? '').join(' ').slice(0, 160) });
        else if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') page.console.push({ level: 'error', text: `${m.params.entry.text} ${m.params.entry.url || ''}`.slice(0, 160) });
      });
      const edges = {}, hiddenAt = {}; let dark = false;
      // (1) each design width
      for (const w of opt.widths) {
        const err = await load(url, w);
        if (err) { page.widths[w] = { error: err }; continue; }
        const shots = { first: await b.shot(join(dir, `first-${w}.png`)) };
        const res = await b.eval(`(${audit.toString()})(${w}, ${JSON.stringify(data)})`);
        const lp = await b.eval(`(${layoutProbe.toString()})()`); res.fail.push(...lp.fail); res.warn.push(...lp.warn);
        const gl = await glyphCheck(b, { lang: opt.lang, extra: opt.glyphs }); res.fail.push(...gl.fail); res.warn.push(...gl.warn);
        if (w === opt.widths[0]) dark = await b.eval(`(${declaresDark.toString()})()`);
        edges[w] = await b.eval(`(${edgeRecord.toString()})()`);
        // layout shift over the first 3s: warn over 0.1, FAIL over 0.25, CLS's good and poor lines (08 H36)
        const shift = await readShift(b);
        if (shift.sum > 0.1) res[shift.sum > 0.25 ? 'fail' : 'warn'].push({ id: 'layout-shift', msg: `content moves while the page loads (layout shift over 3s; good up to 0.1, poor over 0.25)`, count: 1, samples: [`${shift.sum.toFixed(3)} at ${w}px`, ...shift.nodes].slice(0, 4) });
        res.inv.layoutShift = +shift.sum.toFixed(3);
        await scrollPass(b);
        const hidden = hiddenAt[w] = await b.eval(`(${stillHidden.toString()})()`);
        if (hidden.length) res.fail.push({ id: 'never-visible', msg: 'text that stays invisible (opacity 0) after scrolling the whole page', count: hidden.length, samples: hidden.slice(0, 4) });
        const revealed = res.invisible.filter((t) => !hidden.includes(t.replace(/…$/, '').slice(0, 30)));
        if (revealed.length >= 4) res.tells.push({ id: 'entrance-everywhere', msg: `${revealed.length} text elements start invisible and animate in`, count: revealed.length, samples: revealed.slice(0, 3) });
        delete res.invisible;
        const strips = await slices(b, { width: w, out: dir }); shots.slices = strips.map((s) => s.path);
        shots.mask = await masked(b, join(dir, `mask-${w}.png`));
        if (w === widest) {
          const fc = await focusCheck(b);
          if (fc.missing.length) res.fail.push({ id: 'focus-visible', msg: 'no visible focus style when reached by keyboard', count: fc.missing.length, samples: fc.missing.slice(0, 4) });
          res.inv.focusTested = fc.tested;
          if (!opt.quick) { const am = await b.eval(`(${autoMotion.toString()})()`); if (am.length) res.warn.push({ id: 'auto-motion', msg: 'moves for more than five seconds with no pause or stop button', count: am.length, samples: am.slice(0, 4) }); }
          if (opt.axe) {
            await b.eval(readFileSync(opt.axe, 'utf8') + ';true');
            const ax = await b.eval(`axe.run(document, { resultTypes: ['violations', 'incomplete'] }).then((r) => ({ v: r.violations.map((x) => x.id + ' (' + x.nodes.length + '): ' + x.help), i: r.incomplete.map((x) => x.id + ' (' + x.nodes.length + ')') }))`);
            if (ax.v.length) res.warn.push({ id: 'axe', msg: 'axe-core violations (a clean axe run is not a pass)', count: ax.v.length, samples: ax.v.slice(0, 4) });
            if (ax.i.length) res.warn.push({ id: 'axe-incomplete', msg: 'axe-core items it could not decide: check by hand', count: ax.i.length, samples: ax.i.slice(0, 4) });
          }
        }
        // (4) round diff against the same file in the previous round
        if (prevDir && !opt.quick) for (const { file, y } of [{ file: `first-${w}.png`, y: 0 }, ...strips.map((s) => ({ file: s.path.slice(dir.length + 1), y: s.y }))]) {
          const d = await diff(b, join(prevDir, file), join(dir, file), { out: join(dir, file.startsWith('first-') ? `diff-${w}.png` : `diff-${file}`) });
          if (d?.regions.length) page.changes.push({ file, width: w, image: d.file, regions: await Promise.all(d.regions.map(async (r) => ({ ...r, under: await under(b, { ...r, y: r.y + y }) }))) });
        }
        page.widths[w] = { ...res, shots };
      }
      const ok = opt.widths.filter((w) => !page.widths[w].error);
      if (!opt.quick && ok.length) {
        // (2) the sweep, resizing the page loaded at the widest width
        if (opt.sweep && opt.steps && page.widths[opt.widths.at(-1)].error) page.notes.push('no sweep: the steps failed on the page it would resize');
        else if (opt.sweep) {
          if (await jsLayout(b)) page.notes.push('the layout is picked in JavaScript (a resize listener and no width queries): only the design widths were tested');
          else page.sweep = await sweep(b, { step: opt.step, out: dir });
        }
        // (3) emulated runs
        const modes = opt.modes || ['forced', 'reduced', ...(dark || opt.darkClass ? ['dark'] : [])];
        for (const w of ok) {
          const r = page.widths[w], add = (x) => { r.fail.push(...x.fail); r.warn.push(...x.warn); if (x.shot) r.shots[x.shot.includes('forced-') ? 'forced' : 'dark'] = x.shot; };
          if (modes.includes('forced')) add(await runForced(b, { load: modeLoad('forced'), url, w, out: dir, prefix: '', records: edges[w], focus: w === widest }));
          if (modes.includes('reduced')) add(await runReduced(b, { load: modeLoad('reduced'), url, w, normalHidden: hiddenAt[w] }));
          if (modes.includes('dark') && (dark || opt.darkClass)) add(await runDark(b, { load: modeLoad('dark'), url, w, out: dir, prefix: '', darkClass: opt.darkClass, data, focus: w === widest }));
        }
      }
      off();
      const exc = page.console.filter((c) => c.level === 'exception'), errs = page.console.filter((c) => c.level === 'error');
      page.extra = { fail: [...(exc.length ? [{ id: 'js-exception', msg: 'JavaScript exceptions on load', count: exc.length, samples: [...new Set(exc.map((c) => c.text))].slice(0, 3) }] : []),
        ...(page.stepErrors.length ? [{ id: 'step-failed', msg: 'a --steps step failed in an emulated run, so that run checked nothing', count: page.stepErrors.length, samples: page.stepErrors.slice(0, 4) }] : [])], warn: errs.length ? [{ id: 'console-error', msg: 'console errors', count: errs.length, samples: [...new Set(errs.map((c) => c.text))].slice(0, 3) }] : [] };
      page.dir = dir; results.push(page);
    }
  } finally { await b.close(); }
  report(results, opt, out);
}

// merge findings across widths, modes and the sweep so each is printed once, tagged with where it appeared
function merge(page, list) {
  const m = new Map(), key = (f) => `${f.id}|${f.mode || ''}`;
  for (const [w, r] of Object.entries(page.widths)) for (const f of r[list] || []) {
    const cur = m.get(key(f)) || { ...f, widths: [], ranges: [], samples: [] };
    if (!cur.widths.includes(w)) cur.widths.push(w); cur.count = Math.max(cur.count, f.count); cur.samples = [...new Set([...cur.samples, ...f.samples])].slice(0, 4); m.set(key(f), cur);
  }
  for (const s of page.sweep.filter((s) => s.list === list)) {
    const cur = m.get(key(s)) || { id: s.id, msg: s.msg, count: s.count, widths: [], ranges: [], samples: [] };
    cur.ranges.push(s.from === s.to ? `${s.from}` : `${s.from}-${s.to}`); cur.shots = [...(cur.shots || []), s.shot];
    cur.samples = [...new Set([...cur.samples, ...s.samples])].slice(0, 4); cur.count = Math.max(cur.count, s.count); m.set(key(s), cur);
  }
  for (const f of page.extra[list] || []) m.set(key(f), { ...f, widths: [], ranges: [] });
  return [...m.values()];
}

function report(results, opt, out) {
  let failed = false;
  const prev = opt.prev && existsSync(join(resolve(opt.prev), 'report.json')) ? JSON.parse(readFileSync(join(resolve(opt.prev), 'report.json'), 'utf8')) : null;
  for (const [i, page] of results.entries()) {
    for (const list of ['fail', 'warn', 'tells']) page[list] = merge(page, list);
    if (page.fail.length || Object.values(page.widths).some((r) => r.error)) failed = true;
    const old = prev?.pages?.[i];
    if (old) { const had = new Set(['fail', 'warn', 'tells'].flatMap((l) => (old[l] || []).map((f) => `${l}|${f.id}|${f.mode || ''}`))); page.newSince = ['fail', 'warn', 'tells'].flatMap((l) => page[l].filter((f) => !had.has(`${l}|${f.id}|${f.mode || ''}`)).map((f) => ({ list: l, id: f.id, mode: f.mode, msg: f.msg }))); }
  }
  const doc = { out, pages: results };
  writeFileSync(join(out, 'report.json'), JSON.stringify(doc, null, 2));
  if (opt.json) { console.log(JSON.stringify(doc, null, 2)); process.exit(failed ? 1 : 0); }
  const allW = opt.widths.map(String);
  const line = (mark, f) => {
    const at = f.widths.length && f.widths.length < allW.length ? ` [${f.widths.join(', ')}px]` : '', sw = f.ranges?.length ? ` [sweep ${f.ranges.join(', ')}px]` : '';
    const more = f.count > f.samples.length ? ` (+${f.count - f.samples.length} more)` : '';
    console.log(`  ${mark} ${f.mode ? `[${f.mode}] ` : ''}${f.msg}${at}${sw}${f.samples.length ? ': ' + f.samples.join('; ') + more : ''}`);
  };
  for (const page of results) {
    console.log(`\n━━ ${page.url}\n  screenshots: ${page.dir}`);
    for (const [w, r] of Object.entries(page.widths)) console.log(r.error?.startsWith(STEP) ? `  ${w}px: ✗ ${r.error}; nothing was checked at this width` : r.error ? `  ${w}px: could not load (${r.error})` : `  ${w}px: ${[r.shots.first, ...r.shots.slices].map((p) => p.split('/').pop()).join(' ')}`);
    page.notes.forEach((n) => console.log(`  note: ${n}`));
    console.log(`\nFLOOR  ${page.fail.length} failing, ${page.warn.length} to check`);
    page.fail.forEach((f) => line('✗', f)); page.warn.forEach((f) => line('!', f));
    const stepFailed = Object.values(page.widths).some((r) => r.error?.startsWith(STEP));
    if (!page.fail.length && !page.warn.length) console.log(stepFailed ? '  nothing to report from the widths that ran: a step failed, so this is not a pass' : '  nothing measurable is failing');
    console.log(`\nTELLS  ${page.tells.length} (look closer; keep only what the brief, the system or the subject earns)`);
    page.tells.forEach((f) => line('•', f));
    const inv = page.widths[Math.max(...opt.widths)]?.inv;
    if (inv) {
      console.log('\nINVENTORY  (widest width)');
      console.log(`  fonts: ${inv.fonts.join('; ') || 'none'}`);
      console.log(`  sizes (${inv.sizes.length}): ${inv.sizes.join(' ')}   body sizes: ${inv.bodySizes.join(' ') || 'none'}   weights: ${inv.weights.join(' ')}`);
      console.log(`  page ${inv.page}   text colours (${inv.textColorCount}): ${inv.textColors.join(' ')}`);
      console.log(`  surfaces (${inv.surfaceCount}): ${inv.surfaces.join(' ')}   accents: ${inv.accents.join(' ') || 'none'}`);
      console.log(`  radii: ${inv.radii.join(' ') || 'none'}   shadows: ${inv.shadows}   boxes: ${inv.cards}   gradients: ${inv.gradients}   animated: ${inv.animated}`);
      console.log(`  custom properties: ${inv.customProps}   icon set: ${inv.iconSets.join(', ') || 'none found'}   animations at load: ${inv.animationsAtLoad} (${inv.runningNow} still running)   forced-color-adjust none: ${inv.forcedAdjustNone}   layout shift: ${inv.layoutShift}`);
      const notes = [inv.families > 2 && `${inv.families} font families: does each one have a job?`, inv.bodySizes.length > 3 && `${inv.bodySizes.length} body text sizes: is there a scale?`, inv.sizes.length > 9 && `${inv.sizes.length} font sizes: is there a scale?`, inv.textColorCount > 8 && `${inv.textColorCount} text colours: are they roles?`, inv.radii.filter((r) => r !== 'pill').length > 4 && 'many radii: one family?', inv.shadows > 5 && `${inv.shadows} different shadows: an elevation scale?`, inv.textOverImage && `${inv.textOverImage} text elements sit on an image or gradient: check their contrast by eye`, inv.focusTested === 0 && 'keyboard focus could not be tested here: tab through it yourself'].filter(Boolean);
      notes.forEach((n) => console.log(`  note: ${n}`));
    }
    if (page.changes.length) { console.log('\nCHANGED SINCE THE LAST ROUND'); for (const c of page.changes) console.log(`  ${c.file}: ${c.regions.length} region(s) ${c.regions.map((r) => `${r.x},${r.y} ${r.w}×${r.h}${r.under ? ' ' + r.under : ''}`).join('; ')}${c.image ? ` → ${c.image.split('/').pop()}` : ''}`); }
    if (page.newSince?.length) { console.log('\nNEW FINDINGS SINCE THE LAST ROUND'); page.newSince.forEach((n) => console.log(`  ${n.list === 'fail' ? '✗' : n.list === 'warn' ? '!' : '•'} ${n.mode ? `[${n.mode}] ` : ''}${n.id}: ${n.msg}`)); }
  }
  console.log(`\nReport: ${join(out, 'report.json')}\n${EYES}`);
  process.exit(failed ? 1 : 0);
}
if (isMain(import.meta.url)) main().catch((e) => { console.error(e.message); process.exit(2); });
