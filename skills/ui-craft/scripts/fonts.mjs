// node fonts.mjs "Family Name" [--lang lt] [--weights 400,700] [--text STRING] [--json]
// node fonts.mjs --file path/to/face.woff2 [--lang lt] [--text STRING] [--json]
// node fonts.mjs --refresh
// Checks a candidate face before you build with it:
//   - its Google Fonts popularity rank, category, axes and styles, from the dated snapshot in data/fonts.json
//     (a face in the top 100 needs a stated reason: references/type.md, Choosing a face);
//   - whether each requested weight, and its italic, exists;
//   - glyph coverage of the language's test string in every requested weight and style, measured in
//     chrome-headless-shell: the family is loaded from Google Fonts' CSS endpoint (the request carries the family
//     name only) or, with --file, from a local file. A letter drawn by any other face is reported missing.
// --refresh rewrites data/fonts.json from https://fonts.google.com/metadata/fonts (the request carries nothing).
// Exit code: 0 all present, 1 a weight or letter is missing, 2 usage or load error.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './cdp.mjs';
import { probeCoverage, TEST_STRINGS } from './lib/coverage.mjs';

const here = dirname(fileURLToPath(import.meta.url)), DATA = join(here, 'data', 'fonts.json');
const SOURCE = 'https://fonts.google.com/metadata/fonts';
const usage = 'usage: node fonts.mjs "Family Name" [--lang lt] [--weights 400,700] [--text STRING] [--json]\n       node fonts.mjs --file FONTFILE [--lang lt] [--text STRING] [--json]\n       node fonts.mjs --refresh';
const args = process.argv.slice(2), opt = { lang: 'en', json: false };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--lang') opt.lang = args[++i];
  else if (a === '--weights') opt.weights = String(args[++i]).split(',').map(Number);
  else if (a === '--text') opt.text = args[++i];
  else if (a === '--file') opt.file = args[++i];
  else if (a === '--json') opt.json = true;
  else if (a === '--refresh') opt.refresh = true;
  else if (a.startsWith('--')) { console.error(`unknown option ${a}\n${usage}`); process.exit(2); }
  else opt.family = a;
}

if (opt.refresh) {
  const r = await fetch(SOURCE, { signal: AbortSignal.timeout(60000) });
  if (!r.ok) { console.error(`could not read ${SOURCE}: HTTP ${r.status}`); process.exit(2); }
  const meta = JSON.parse((await r.text()).replace(/^\)\]\}'\s*/, ''));
  const families = {};
  for (const f of meta.familyMetadataList.sort((a, b) => a.popularity - b.popularity)) {
    families[f.family] = {
      rank: f.popularity, category: f.category, added: f.dateAdded,
      axes: Object.fromEntries((f.axes || []).map((x) => [x.tag, [x.min, x.max]])),
      styles: Object.keys(f.fonts || {}), subsets: (f.subsets || []).filter((s) => s !== 'menu'),
    };
  }
  const snapshot = { fetched: new Date().toISOString().slice(0, 10), source: SOURCE, evidence: '05 E1 (same source, refetched)', count: Object.keys(families).length, note: 'rank is Google\'s popularity rank, 1 = most used. Google serves more than one ranking: on 2026-12-12 fetches minutes apart alternated (Inter 3 or 5, Syne 178 or 190), so read a rank as approximate by a few places, more far down the list. styles: weight, "i" = italic', families };
  writeFileSync(DATA, JSON.stringify(snapshot) + '\n');
  console.log(`wrote ${DATA}: ${snapshot.count} families, fetched ${snapshot.fetched}`);
  process.exit(0);
}
if (!opt.family === !opt.file) { console.error(usage); process.exit(2); }
const text = opt.text || TEST_STRINGS[opt.lang];
if (!text) { console.error(`no test string for --lang ${opt.lang}; give one with --text (known: ${Object.keys(TEST_STRINGS).join(', ')})`); process.exit(2); }

const snap = JSON.parse(readFileSync(DATA, 'utf8'));
const report = { family: opt.family || opt.file, snapshot: snap.fetched, lang: opt.text ? 'custom' : opt.lang, text, styles: [], missingStyles: [] };
let styles; // [{ weight, style }]
if (opt.family) {
  const key = Object.keys(snap.families).find((k) => k.toLowerCase() === opt.family.toLowerCase());
  const meta = key && snap.families[key];
  if (meta) {
    report.family = key; report.meta = { ...meta, of: snap.count };
    const has = (w, it) => meta.styles.includes(`${w}${it ? 'i' : ''}`);
    const weights = opt.weights || [400, 700].filter((w) => has(w, false));
    if (!weights.length) weights.push(Number(meta.styles[0].replace('i', '')));
    styles = [];
    for (const w of weights) for (const it of [false, true]) {
      if (has(w, it)) styles.push({ weight: w, style: it ? 'italic' : 'normal' });
      else if (!it || meta.styles.some((s) => s.endsWith('i'))) report.missingStyles.push(`${w}${it ? ' italic' : ''}`);
    }
    if (!meta.styles.some((s) => s.endsWith('i'))) report.noItalic = true;
  } else {
    report.notInSnapshot = true;
    styles = (opt.weights || [400]).map((weight) => ({ weight, style: 'normal' }));
  }
} else styles = [{ weight: 400, style: 'normal' }];

const dir = mkdtempSync(join(tmpdir(), 'ui-craft-fonts-'));
const fam = opt.file ? 'ui-craft-local-face' : report.family;
const head = opt.file
  ? `<style>@font-face { font-family: '${fam}'; src: url('${pathToFileURL(resolve(opt.file)).href}'); font-display: block; }</style>`
  : `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(fam).replace(/%20/g, '+')}:ital,wght@${styles.map((s) => `${s.style === 'italic' ? 1 : 0},${s.weight}`).sort().join(';')}&display=block">`;
writeFileSync(join(dir, 'probe.html'), `<!doctype html><html><head><meta charset="utf-8">${head}</head><body></body></html>`);
let exit = 0;
const b = await launch({ width: 800, height: 600 });
try {
  const err = await b.goto(pathToFileURL(join(dir, 'probe.html')).href, 300);
  if (err) throw new Error(`probe page did not load: ${err}`);
  const sheetOk = opt.file || await b.eval('[...document.styleSheets].some((s) => { try { return s.cssRules.length > 0; } catch { return true; } })');
  if (!sheetOk) throw new Error(`Google Fonts did not serve "${report.family}" in the requested styles (offline, or not a Google family)`);
  for (const s of styles) report.styles.push({ ...s, ...(await probeCoverage(b, { family: fam, ...s, text })) });
} catch (e) { console.error(e.message); exit = 2; } finally { await b.close(); rmSync(dir, { recursive: true, force: true }); }
if (exit) process.exit(exit);

const bad = report.missingStyles.length || report.styles.some((s) => s.missing.length || !s.faces.length);
if (opt.json) { console.log(JSON.stringify(report, null, 2)); process.exit(bad ? 1 : 0); }
const m = report.meta;
console.log(`${report.family}`);
if (m) {
  const range = (v) => (v[0] === v[1] ? `${v[0]}` : `${v[0]}–${v[1]}`);
  console.log(`  popularity rank ${m.rank} of ${m.of} on Google Fonts (snapshot ${report.snapshot})   ${m.category}   added ${m.added}`);
  console.log(`  axes: ${Object.entries(m.axes).map(([t, v]) => `${t} ${range(v)}`).join(', ') || 'none (static)'}   styles: ${m.styles.join(' ')}`);
  console.log(`  subsets: ${m.subsets.join(', ')}`);
  if (m.rank <= 100) console.log('  note: a top-100 face; using it needs a stated reason (references/type.md, Choosing a face)');
  if (report.noItalic) console.log('  note: no italic; the browser would draw a slanted fake. Set font-synthesis: none or pick another face');
} else if (report.notInSnapshot) console.log(`  not in the Google Fonts snapshot of ${report.snapshot}`);
for (const s of report.missingStyles) console.log(`  ✗ ${s} does not exist in this family`);
console.log(`  coverage of ${report.lang === 'custom' ? 'the given text' : `the ${report.lang} test string`}: ${text}`);
for (const s of report.styles) {
  const name = `${s.weight} ${s.style}`.padEnd(12);
  if (!s.faces.length) console.log(`  ✗ ${name} the face did not load; every letter was drawn by ${s.fallbackFaces.join(', ') || 'a fallback'}`);
  else if (s.missing.length) console.log(`  ✗ ${name} missing ${s.missing.join(' ')} (drawn by ${s.fallbackFaces.join(', ')})`);
  else console.log(`  ✓ ${name} every letter drawn by ${s.faces.join(', ')}`);
}
process.exit(bad ? 1 : 0);
