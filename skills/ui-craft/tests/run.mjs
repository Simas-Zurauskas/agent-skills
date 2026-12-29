// node tests/run.mjs: every check fixture, the slop and clean pages, the preservation fixtures, and any
// tests/*.test.mjs file another script adds (each prints its own result and exits non-zero on failure).
// Runs offline. One line per group; the details of a failing group follow it.
import { execFile } from 'node:child_process';
import { cpSync, mkdtempSync, openSync, readFileSync, readSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from '../scripts/cdp.mjs';
import { countColour } from '../scripts/lib/shots.mjs';

const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..'), check = join(root, 'scripts', 'check.mjs');
const tmp = mkdtempSync(join(tmpdir(), 'ui-craft-tests-'));
const url = (p) => pathToFileURL(join(here, p.split('?')[0])).href + (p.includes('?') ? '?' + p.split('?')[1] : '');
const node = (args, cwd = root) => new Promise((ok) => execFile('node', args, { cwd, encoding: 'utf8', maxBuffer: 64 << 20, timeout: 240000 }, (e, stdout, stderr) => ok({ code: e ? e.code ?? 1 : 0, stdout, stderr })));
let n = 0;
const run = async (page, args = [], out = join(tmp, `run-${++n}`)) => {
  const r = await node([check, url(page), '--json', '--out', out, ...args]);
  try { return { ...JSON.parse(r.stdout).pages[0], out, code: r.code }; } catch { return { error: (r.stderr || r.stdout).slice(0, 300), out, code: r.code }; }
};
const pngHeight = (p) => { const b = Buffer.alloc(24); readSync(openSync(p, 'r'), b, 0, 24, 0); return b.readUInt32BE(20); };
const NOSWEEP = ['--no-sweep', '--modes', ''];
const V4_FAIL = ['contrast', 'small-text', 'target-size', 'overflow-x', 'input-label', 'no-name', 'img-alt', 'img-broken', 'lang', 'zoom-disabled', 'placeholder-text', 'never-visible', 'focus-visible'];
const V4_TELLS = ['gradient-text', 'purple-gradient', 'glass', 'glow', 'ghost-card', 'side-stripe', 'nested-cards', 'identical-blocks', 'eyebrow', 'badge-above-heading', 'accent-word', 'tight-tracking', 'mono-labels', 'middle-dots', 'arrow-links', 'numbered-markers', 'emoji-icons', 'em-dashes', 'stat-strip', 'all-centred', 'loops', 'stock-copy', 'placeholder-facts', 'cream-serif-terracotta', 'reflex-fonts'];
const NEW_TELLS = ['fake-status-bar', 'greeting-header', 'default-cast', 'lucide-default', 'shadcn-stock', 'stock-scale', 'uniform-radius', 'icon-tile', 'grain-overlay', 'hard-shadow', 'section-mix', 'fade-blur-entrance', 'overshoot-effects', 'popular-font', 'confetti'];
const NEW_CHECKS = ['text-overlap', 'control-overlap', 'overlay-at-load', 'layout-shift', 'forced-edge', 'forced-focus', 'motion-not-reduced', 'hidden-when-reduced', 'parallax-reduced', 'glyph-fallback', 'font-not-loaded', 'text-under-13', 'touch-target', 'auto-motion', 'heading-widow', 'input-autocomplete', ...NEW_TELLS];

// find(page, list, id, mode) → the merged finding; text(f) → its samples as one string
const find = (p, list, id, mode) => (p[list] || []).find((f) => f.id === id && (mode === undefined || (f.mode || '') === mode));
const text = (f) => (f ? f.samples.join(' | ') : '');
const has = (p, list, ids, e) => { for (const id of ids) if (!find(p, list, id)) e.push(`should have ${list} ${id}`); };
const none = (p, list, ids, e) => { for (const id of ids) if (find(p, list, id)) e.push(`should not have ${list} ${id}: ${text(find(p, list, id))}`); };
const clear = (p, e) => { for (const list of ['fail', 'warn', 'tells']) for (const f of p[list] || []) e.push(`should be clear but has ${list} ${f.id}${f.mode ? ` (${f.mode})` : ''}: ${text(f)}`); };
const like = (f, re, e, what) => { if (!re.test(text(f))) e.push(`${what} should match ${re}: ${text(f) || 'missing'}`); };
const unlike = (f, re, e, what) => { if (f && re.test(text(f))) e.push(`${what} should not match ${re}: ${text(f)}`); };

const groups = {
  'slop.html: v4 checks plus the new tells': async (e) => {
    const p = await run('slop.html'); if (p.error) return e.push(p.error);
    has(p, 'fail', V4_FAIL, e); has(p, 'warn', ['touch-target', 'input-autocomplete'], e);
    has(p, 'tells', [...V4_TELLS, ...NEW_TELLS.filter((t) => !['lucide-default', 'shadcn-stock', 'stock-scale', 'uniform-radius'].includes(t)), 'text-under-13'], e);
  },
  'fixtures/kit.html: kit tells (stock-scale cannot share slop.html, whose 11px text is off the scale)': async (e) => {
    const p = await run('fixtures/kit.html', NOSWEEP); if (p.error) return e.push(p.error);
    has(p, 'tells', ['lucide-default', 'shadcn-stock', 'stock-scale', 'uniform-radius'], e);
  },
  'clean.html: clear in every mode and at every sweep width': async (e) => { const p = await run('clean.html'); if (p.error) return e.push(p.error); clear(p, e); },
  'fixtures/details.html: a closed <details> is not on the screen': async (e) => {
    const [p, q] = await Promise.all([run('fixtures/details.html', NOSWEEP), run('fixtures/details.html?open', NOSWEEP)]);
    if (p.error || q.error) return e.push(p.error || q.error);
    none(p, 'fail', ['text-overlap', 'target-size', 'control-overlap'], e); has(q, 'fail', ['text-overlap'], e);
  },
  'fixtures/overlap.html: text-overlap, control-overlap, heading-widow': async (e) => {
    const p = await run('fixtures/overlap.html', NOSWEEP); if (p.error) return e.push(p.error);
    has(p, 'fail', ['text-overlap', 'control-overlap'], e); has(p, 'warn', ['heading-widow'], e);
    unlike(find(p, 'fail', 'text-overlap'), /MARKET/, e, 'text-overlap (aria-hidden watermark)');
    like(find(p, 'fail', 'control-overlap'), /Send my list/, e, 'control-overlap'); unlike(find(p, 'fail', 'control-overlap'), /Clear/, e, 'control-overlap (clear button)');
    none(p, 'warn', ['control-overlap', 'overlay-at-load'], e);
  },
  'fixtures/sweep.html: overflow between 600 and 760 only': async (e) => {
    const p = await run('fixtures/sweep.html', ['--modes', '']); if (p.error) return e.push(p.error);
    const f = find(p, 'fail', 'overflow-x');
    if (!f) return e.push('should fail overflow-x in the sweep');
    if (f.widths.length) e.push(`overflow-x should not appear at the design widths: ${f.widths}`);
    const [a, b] = (f.ranges[0] || '').split('-').map(Number);
    if (f.ranges.length !== 1 || Math.abs(a - 600) > 20 || Math.abs((b || a) - 760) > 20) e.push(`sweep range should be 600-760 within one step: ${f.ranges}`);
  },
  'fixtures/shift.html: layout-shift, and ?reserved is clean': async (e) => {
    const [p, q] = await Promise.all([run('fixtures/shift.html', NOSWEEP), run('fixtures/shift.html?reserved', NOSWEEP)]);
    if (p.error || q.error) return e.push(p.error || q.error);
    has(p, 'fail', ['layout-shift'], e); none(q, 'fail', ['layout-shift'], e); none(q, 'warn', ['layout-shift'], e);
  },
  'fixtures/forced.html: forced-edge, forced-focus': async (e) => {
    const p = await run('fixtures/forced.html', ['--no-sweep', '--modes', 'forced']); if (p.error) return e.push(p.error);
    const field = find(p, 'fail', 'forced-edge', 'forced'), box = find(p, 'warn', 'forced-edge', 'forced'), focus = find(p, 'fail', 'forced-focus', 'forced');
    like(field, /stall/, e, 'forced-edge FAIL'); unlike(field, /row/, e, 'forced-edge FAIL (transparent border)');
    like(box, /card-bare/, e, 'forced-edge warn'); unlike(box, /card-kept/, e, 'forced-edge warn (transparent border)');
    like(focus, /Book a row stall/, e, 'forced-focus'); unlike(focus, /Ask a question/, e, 'forced-focus (default outline)');
  },
  'fixtures/motion.html: motion-not-reduced, hidden-when-reduced, parallax-reduced, auto-motion': async (e) => {
    const p = await run('fixtures/motion.html', ['--no-sweep', '--modes', 'reduced']); if (p.error) return e.push(p.error);
    has(p, 'fail', ['motion-not-reduced', 'hidden-when-reduced'], e); has(p, 'warn', ['parallax-reduced', 'auto-motion'], e);
    const m = find(p, 'fail', 'motion-not-reduced'); like(m, /crawl/, e, 'motion-not-reduced'); unlike(m, /spin|breathe|panel/, e, 'motion-not-reduced (spinner, crossfade)');
    like(find(p, 'fail', 'hidden-when-reduced'), /Bring your own bags/, e, 'hidden-when-reduced');
  },
  'fixtures/dark.html: contrast in dark mode only': async (e) => {
    const p = await run('fixtures/dark.html', ['--no-sweep', '--modes', 'dark']); if (p.error) return e.push(p.error);
    like(find(p, 'fail', 'contrast', 'dark'), /2\.9:1/, e, 'contrast (dark)'); if (find(p, 'fail', 'contrast', '')) e.push('light mode should pass contrast');
  },
  'fixtures/glyphs.html: glyph-fallback, font-not-loaded; ?system is clean': async (e) => {
    const [p, q] = await Promise.all([run('fixtures/glyphs.html', NOSWEEP), run('fixtures/glyphs.html?system', NOSWEEP)]);
    if (p.error || q.error) return e.push(p.error || q.error);
    const g = find(p, 'fail', 'glyph-fallback'); like(g, /ą/, e, 'glyph-fallback'); like(g, /ė/, e, 'glyph-fallback'); unlike(g, /[čęįšųūž]/, e, 'glyph-fallback (covered letters)');
    has(p, 'warn', ['font-not-loaded'], e); none(q, 'fail', ['glyph-fallback'], e); none(q, 'warn', ['font-not-loaded'], e);
  },
  'fixtures/tall.html: slices and the masked first screen': async (e) => {
    const p = await run('fixtures/tall.html', ['--quick']); if (p.error) return e.push(p.error);
    for (const [w, want] of [[1440, [1800, 1800, 660]], [390, [1500, 1500, 1200]]]) {
      const got = p.widths[w].shots.slices.map(pngHeight);
      if (JSON.stringify(got) !== JSON.stringify(want)) e.push(`slices at ${w}px should be ${want}, are ${got}`);
    }
    const b = await launch({ width: 800, height: 600 });
    try {
      const box = { x: 20, y: 24, w: 600, h: 52 }, red = [0xc0, 0x10, 0x2a];
      const inMask = await countColour(b, join(p.out, 'mask-1440.png'), box, red), inShot = await countColour(b, join(p.out, 'first-1440.png'), box, red);
      if (!inShot) e.push('the first screenshot should show the red heading (test is broken)');
      if (inMask) e.push(`the masked copy shows ${inMask} heading-coloured pixels inside the heading's box`);
    } finally { await b.close(); }
  },
  'fixtures/rounds: the diff finds the moved block and the changed colour, nothing else': async (e) => {
    const a = join(tmp, 'round-a'), args = ['--widths', '1440', ...NOSWEEP];
    const p0 = await run('fixtures/rounds/a.html', args, a); if (p0.error) return e.push(p0.error);
    const p = await run('fixtures/rounds/b.html', [...args, '--prev', a]); if (p.error) return e.push(p.error);
    const c = p.changes.find((x) => x.file === 'first-1440.png');
    if (!c || c.regions.length !== 2) return e.push(`first-1440.png should have 2 changed regions: ${JSON.stringify(c?.regions)}`);
    like({ samples: c.regions.map((r) => r.under) }, /block/, e, 'region under'); like({ samples: c.regions.map((r) => r.under) }, /swatch/, e, 'region under');
  },
  'preservation/: none of the three trips a new check': async (e) => {
    const pages = await Promise.all(['preservation/clean.html', 'preservation/dashboard.html', 'preservation/form.html', 'preservation/form.html?lang=lt'].map((f) => run(f)));
    for (const p of pages) { if (p.error) { e.push(p.error); continue; }
      for (const list of ['fail', 'warn', 'tells']) for (const f of p[list]) if (NEW_CHECKS.includes(f.id) || f.mode) e.push(`${p.url.split('/tests/')[1]} trips ${f.id}${f.mode ? ` (${f.mode})` : ''}: ${text(f)}`); }
  },
  'preservation.mjs (v4): passes on a correctly edited copy': async (e) => {
    const dir = join(tmp, 'preserved'); cpSync(join(here, 'preservation'), dir, { recursive: true });
    writeFileSync(join(dir, 'dashboard.html'), readFileSync(join(dir, 'dashboard.html'), 'utf8').replace(/\s*<span class="badge">Next-gen insights<\/span>/, ''));
    writeFileSync(join(dir, 'messages.js'), readFileSync(join(dir, 'messages.js'), 'utf8').replace(/intro: '[^']*'/g, "intro: ''"));
    const r = await node([join(here, 'preservation.mjs'), dir]); if (r.code) e.push((r.stderr || r.stdout).trim().split('\n').slice(0, 4).join(' '));
  },
};
for (const f of readdirSync(here).filter((x) => x.endsWith('.test.mjs')).sort())
  groups[`${f} (added by another script's tests)`] = async (e) => { const r = await node([join(here, f)]); if (r.code) e.push((r.stderr || r.stdout).trim().split('\n').slice(-6).join('\n    ')); };

// run four groups at a time: each check run owns one headless browser
const started = Date.now(), names = Object.keys(groups), results = new Map();
let next = 0;
await Promise.all(Array.from({ length: 4 }, async () => { while (next < names.length) { const name = names[next++], e = []; try { await groups[name](e); } catch (x) { e.push(x.stack || String(x)); } results.set(name, e); } }));
let bad = 0;
for (const name of names) { const e = results.get(name); if (e.length) bad++; console.log(`${e.length ? '✗' : '✓'} ${name}`); for (const x of e) console.log(`    ${x}`); }
rmSync(tmp, { recursive: true, force: true });
console.log(`\n${bad ? `${bad} of ${names.length} groups failed` : `ok: ${names.length} groups`} in ${Math.round((Date.now() - started) / 1000)}s`);
process.exit(bad ? 1 : 0);
