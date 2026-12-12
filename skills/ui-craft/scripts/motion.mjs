// node motion.mjs <url-or-file> [--width 1440] [--height 900] [--do "click=#menu"] [--out DIR] [--json]
// Shows motion as frames, because a settled screenshot or the code shows neither the motion nor a reveal stuck
// hidden (references/motion.md, Checking motion). It writes and prints:
//   - load frames at 0.1, 0.2, 0.3, 0.5, 0.8, 1.2, 2.0 and 3.0 s after navigation starts, and load-sheet.png;
//   - with --do: eight frames across one interaction (before, then 0.05 to 1.0 s after the last step fires) and
//     do-sheet.png. --do takes act.mjs steps separated by spaces; all but the last set up the state;
//   - from document.getAnimations(), sampled every 40 ms for 5.5 s: the count, each duration, delay and easing,
//     properties other than transform and opacity, anything infinite, anything still running after 5 s;
//   - text still invisible 5.5 s after load (a stuck reveal), and what still moves or stays hidden when the page is
//     loaded again with prefers-reduced-motion: reduce.
// Frame times are what was captured: a capture takes tens of milliseconds, so each label gives the real time.
// Exit code: 0, or 1 when text stays hidden or something moves under reduced motion; 2 on usage or load error.
// Judge the frames by eye: whether the motion means anything is not measured here.
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch, sleep } from './cdp.mjs';
import { runSteps, isStep } from './act.mjs';
import { contactSheet } from './lib/shots.mjs';

const LOAD = [0.1, 0.2, 0.3, 0.5, 0.8, 1.2, 2.0, 3.0], AFTER = [0.05, 0.1, 0.15, 0.25, 0.4, 0.6, 1.0];
const usage = 'usage: node motion.mjs <url-or-file> [--width 1440] [--height 900] [--do "click=#menu"] [--out DIR] [--json]';
const args = process.argv.slice(2), opt = { width: 1440, height: 900, json: false, do: [] };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--width') opt.width = Number(args[++i]);
  else if (a === '--height') opt.height = Number(args[++i]);
  else if (a === '--out') opt.out = args[++i];
  else if (a === '--do') opt.do = String(args[++i] || '').split(/\s+(?=(?:click|type|key|hover|scroll|wait|focus)\b)/).filter(Boolean);
  else if (a === '--json') opt.json = true;
  else if (a.startsWith('--') || opt.url) { console.error(`${usage}`); process.exit(2); }
  else opt.url = /^(https?|file):/.test(a) ? a : pathToFileURL(resolve(a)).href;
}
if (!opt.url || !(opt.width >= 280) || !(opt.height >= 200) || !opt.do.every(isStep)) { console.error(usage); process.exit(2); }
if (!opt.height || opt.height === 900) opt.height = opt.width < 600 ? 844 : 900;
const out = resolve(opt.out || mkdtempSync(join(tmpdir(), 'ui-craft-motion-')));
mkdirSync(out, { recursive: true });

// Runs in the page from document start: records every animation it sees, every 40 ms, for 6 seconds.
const RECORDER = `(() => {
  const seen = new Map(), t0 = performance.now();
  const sel = (e) => !e ? '?' : e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + [...e.classList].slice(0, 2).map((c) => '.' + c).join('');
  const describe = (a) => {
    const fx = a.effect, t = fx?.getComputedTiming?.() || {}, target = fx?.target, kf = fx?.getKeyframes?.() || [];
    const raw = [...new Set(kf.flatMap((k) => Object.keys(k)).filter((k) => !['offset', 'computedOffset', 'easing', 'composite'].includes(k)))];
    const group = (p) => (p.match(/^(background|border|margin|padding|outline|font|inset|gridTemplate)/) || [p])[0];
    const props = [...new Set(raw.map((p) => (raw.filter((q) => group(q) === group(p)).length > 1 ? group(p) : p)))];
    const cs = target ? getComputedStyle(target) : null, r = target?.getBoundingClientRect?.() || { width: 0, height: 0 };
    const kind = typeof CSSAnimation !== 'undefined' && a instanceof CSSAnimation ? 'css-animation' : typeof CSSTransition !== 'undefined' && a instanceof CSSTransition ? 'css-transition' : 'web-animation';
    const easing = fx?.getTiming?.().easing !== 'linear' ? fx.getTiming().easing : kf[0]?.easing && kf[0].easing !== 'linear' ? kf[0].easing : kind === 'css-animation' ? cs?.animationTimingFunction : kind === 'css-transition' ? cs?.transitionTimingFunction : 'linear';
    return { kind, name: a.animationName || a.transitionProperty || a.id || '', target: sel(target) + (fx?.pseudoElement || ''), text: (target?.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 30),
      duration: Math.round(Number(t.duration) || 0), delay: Math.round(t.delay || 0), iterations: t.iterations === Infinity ? 'infinite' : t.iterations, easing, props,
      size: [Math.round(r.width), Math.round(r.height)] };
  };
  const ignore = new Set();
  const poll = () => { for (const a of document.getAnimations()) { if (ignore.has(a)) continue; if (!seen.has(a)) seen.set(a, { first: Math.round(performance.now() - t0), ...describe(a) }); } };
  const tick = () => { try { poll(); } catch {} if (performance.now() - t0 < 6000) setTimeout(tick, 40); };
  window.__uiMotion = { poll, reset() { seen.clear(); for (const a of document.getAnimations()) ignore.add(a); },
    list() { poll(); const now = new Set(document.getAnimations()); return [...seen].map(([a, rec]) => ({ ...rec, state: now.has(a) ? a.playState : 'finished' })); } };
  tick();
})();`;
// Text in the first viewport that cannot be seen: opacity under 0.05 along its ancestors, or visibility hidden.
const INVISIBLE = `(() => [...document.querySelectorAll('body *')].filter((e) => {
  if (e.closest('[aria-hidden="true"]') || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return false;
  const r = e.getBoundingClientRect(); if (!r.width || !r.height || r.top > innerHeight || r.bottom < 0) return false;
  let o = 1; for (let x = e; x; x = x.parentElement) o *= parseFloat(getComputedStyle(x).opacity);
  return o < 0.05 || getComputedStyle(e).visibility === 'hidden';
}).map((e) => e.textContent.replace(/\\s+/g, ' ').trim().slice(0, 40)))()`;
const MOVES = /^(transform|translate|scale|rotate|offset)/;
// Under reduced motion only a change of position, size or angle counts; an opacity fade, looping or not, is fine.
const moving = (a) => a.props.some((p) => MOVES.test(p)) && !(a.size[0] < 48 && a.size[1] < 48);

const report = { url: opt.url, width: opt.width, out, load: [], interaction: null, animations: [], stuckHidden: [], reduced: { running: [], hidden: [] } };
const b = await launch({ width: opt.width, height: opt.height });
let code = 0;
try {
  await b.send('Emulation.setDeviceMetricsOverride', { width: opt.width, height: opt.height, deviceScaleFactor: 1, mobile: opt.width < 600 });
  const { result: { identifier } } = await b.send('Page.addScriptToEvaluateOnNewDocument', { source: RECORDER });
  const shoot = async (name) => { const r = await b.send('Page.captureScreenshot', { format: 'png' }); const f = join(out, name); writeFileSync(f, Buffer.from(r.result.data, 'base64')); return f; };
  // 1. load frames on a timer started before navigation
  const t0 = Date.now(), nav = await b.send('Page.navigate', { url: opt.url });
  if (nav.result.errorText) throw new Error(`could not load: ${nav.result.errorText}`);
  for (const [i, t] of LOAD.entries()) {
    await sleep(Math.max(0, t0 + t * 1000 - Date.now()));
    const at = (Date.now() - t0) / 1000, file = await shoot(`load-${i + 1}-${t.toFixed(1)}s.png`);
    report.load.push({ path: file, label: `${t.toFixed(1)} s (captured ${at.toFixed(2)} s)` });
  }
  await sleep(Math.max(0, t0 + 5500 - Date.now()));
  report.animations = await b.eval('window.__uiMotion ? window.__uiMotion.list() : []');
  report.stuckHidden = await b.eval(INVISIBLE);
  await contactSheet(b, report.load, join(out, 'load-sheet.png'), { columns: 4, title: `Load, ${opt.width}px: ${opt.url}` });
  // 2. the same page under prefers-reduced-motion: reduce
  await b.send('Emulation.setDeviceMetricsOverride', { width: opt.width, height: opt.height, deviceScaleFactor: 1, mobile: opt.width < 600 });
  await b.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  const err = await b.goto(opt.url, 1500); if (err) throw new Error(`could not load: ${err}`);
  report.reduced.running = (await b.eval('window.__uiMotion.list()')).filter((a) => a.state === 'running');
  report.reduced.hidden = (await b.eval(INVISIBLE)).filter((t) => !report.stuckHidden.includes(t));
  await b.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  // 3. one interaction: set up with all but the last step, then frames across the last one
  if (opt.do.length) {
    const e2 = await b.goto(opt.url, 3000); if (e2) throw new Error(`could not load: ${e2}`);
    const steps = [...opt.do], last = steps.pop(), quiet = () => {};
    await runSteps(b, steps, { log: quiet });
    const target = /^(click|hover|type)=/.test(last) && last.slice(last.indexOf('=') + 1).split('::')[0];
    if (target) await runSteps(b, [`scroll=${target}`], { log: quiet });
    await sleep(300);
    const frames = [{ path: await shoot('do-1-before.png'), label: `before: ${last}` }];
    await b.eval('window.__uiMotion.reset()');
    await runSteps(b, [last], { pause: 0, log: quiet });
    const t1 = Date.now();
    for (const [i, t] of AFTER.entries()) {
      await sleep(Math.max(0, t1 + t * 1000 - Date.now()));
      const at = (Date.now() - t1) / 1000;
      frames.push({ path: await shoot(`do-${i + 2}-${t.toFixed(2)}s.png`), label: `${t.toFixed(2)} s (captured ${at.toFixed(2)} s)` });
    }
    await sleep(200);
    report.interaction = { steps: opt.do, frames, animations: await b.eval('window.__uiMotion.list()') };
    await contactSheet(b, frames, join(out, 'do-sheet.png'), { columns: 4, title: `Interaction, ${opt.width}px: ${opt.do.join(' ')}` });
  }
  await b.send('Page.removeScriptToEvaluateOnNewDocument', { identifier }).catch(() => {});
} catch (e) { console.error(e.message); code = 2; } finally { await b.close(); }
if (code) process.exit(code);

const flags = (a) => [a.iterations === 'infinite' && 'infinite', a.state === 'running' && 'still running after 5 s', a.props.filter((p) => p !== 'opacity' && !MOVES.test(p)).length && `animates ${a.props.filter((p) => p !== 'opacity' && !MOVES.test(p)).join(', ')}`].filter(Boolean);
for (const a of [...report.animations, ...(report.interaction?.animations || [])]) a.flags = flags(a);
report.reduced.moving = report.reduced.running.filter(moving);
if (report.stuckHidden.length || report.reduced.moving.length || report.reduced.hidden.length) code = 1;
writeFileSync(join(out, 'motion.json'), JSON.stringify(report, null, 2));
if (opt.json) { console.log(JSON.stringify(report, null, 2)); process.exit(code); }

const line = (a) => `  ${a.target}${a.text ? ` "${a.text}"` : ''}  ${a.kind} ${a.name || ''}  ${a.duration}ms${a.delay ? ` after ${a.delay}ms` : ''}  ${a.easing}  [${a.props.join(', ')}]${a.flags.length ? `  ! ${a.flags.join('; ')}` : ''}`;
console.log(`motion  ${opt.url} at ${opt.width}px\n  load frames: ${join(out, 'load-sheet.png')}`);
if (report.interaction) console.log(`  interaction frames: ${join(out, 'do-sheet.png')}`);
console.log(`\nANIMATIONS AT LOAD  ${report.animations.length}`);
report.animations.forEach((a) => console.log(line(a)));
if (report.interaction) { console.log(`\nANIMATIONS IN THE INTERACTION  ${report.interaction.animations.length}`); report.interaction.animations.forEach((a) => console.log(line(a))); }
console.log(`\nSTUCK HIDDEN  ${report.stuckHidden.length ? `${report.stuckHidden.length} text elements in the first viewport still invisible 5.5 s after load: ${report.stuckHidden.slice(0, 4).join('; ')}` : 'none'}`);
console.log(`REDUCED MOTION  ${report.reduced.moving.length ? `${report.reduced.moving.length} still move: ${report.reduced.moving.slice(0, 4).map((a) => `${a.target} [${a.props.join(', ')}]`).join('; ')}` : 'nothing moves'}${report.reduced.running.length > report.reduced.moving.length ? `; ${report.reduced.running.length - report.reduced.moving.length} opacity-only or small (fine)` : ''}`);
if (report.reduced.hidden.length) console.log(`  hidden only under reduced motion: ${report.reduced.hidden.slice(0, 4).join('; ')}`);
console.log('\nOpen the sheets. Whether the motion explains where something went, and fits the screen\'s setting, needs eyes.');
process.exit(code);
