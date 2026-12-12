// node distance.mjs sheets --items items.json --out DIR [--seed WORD]
// node distance.mjs sheets --from-check REPORT.json --round ROUND.json --match 'v(\d+)/screen-2' [--tiles TILEDIR] --out DIR [--seed WORD]
// node distance.mjs tally  --dir DIR [--json]
//
// sheets: one lineup per direction and pass, twice with different shuffles. The reference sits on top and every
// other item below it under a letter, with no ids or names. Structure sheets show the masks in greyscale; style
// sheets show the tiles in colour, 640 px wide so a tile's type stays readable. Writes DIR/structure/sNN.png,
// DIR/style/sNN.png, DIR/key.json and an answers.json with an empty list per sheet. The judge writes the two
// letters closest to the reference.
//   items.json: [{ "id": "03", "slot": "mid", "structure": "/abs/mask.png", "style": "/abs/tile.png" }, …] plus one
//   item with "id": "probe". An item without an image for a pass sits out that pass.
//   --from-check reads ui-craft check.mjs's report.json: a page whose URL matches --match becomes the item named by
//   the first capture group, with structure = its mask-<w>.png. --round reads round.json: the page at its
//   "probe" → "screen" path is the probe, and "slots" gives each id its slot. Without --round, a page whose URL has
//   a "probe" folder or file is the probe (the older convention). --tiles DIR gives each direction's style image as
//   vNN.png or NN.png, and the probe's as probe.png (its tile). Without --tiles only the structure pass is built.
//   It also writes the items it found to DIR/items.json.
// tally: counts a pick only when both shuffles of a lineup agree. Prints each direction's nearest neighbours per
// pass, the share of picks dropped for disagreeing, and three lists: siblings (near each other on both passes),
// same structure (structure pass only), near the probe. Two directions are near on a pass when either one's agreed
// picks include the other. Exit 0 when every sheet is answered (the lead decides what to cut), 1 when a sheet is
// unanswered or malformed, 2 on a usage or file error.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch, isMain } from './cdp.mjs';

export const PASSES = ['structure', 'style'];
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const usage = `usage:
  node distance.mjs sheets --items items.json --out DIR [--seed WORD]
  node distance.mjs sheets --from-check REPORT.json --round ROUND.json --match 'v(\\d+)/screen-2' [--tiles TILEDIR] --out DIR [--seed WORD]
  node distance.mjs tally --dir DIR [--json]`;

// A seeded shuffle, so a lineup can be rebuilt from key.json's seed.
export function seeded(word) {
  let h = 1779033703 ^ word.length;
  for (let i = 0; i < word.length; i++) { h = Math.imul(h ^ word.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  const rand = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const shuffle = (list) => { const out = [...list]; for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; };
  return { rand, shuffle };
}

export function checkItems(items) {
  if (!Array.isArray(items) || !items.length) throw new Error('items must be a nonempty array');
  const ids = new Set();
  for (const item of items) {
    if (!item || typeof item.id !== 'string' || !item.id) throw new Error('every item needs a string id');
    if (ids.has(item.id)) throw new Error(`duplicate item id: ${item.id}`);
    ids.add(item.id);
    for (const pass of PASSES) {
      if (item[pass] === undefined || item[pass] === null) continue;
      if (typeof item[pass] !== 'string' || !existsSync(item[pass])) throw new Error(`${item.id}: ${pass} image not found: ${item[pass]}`);
    }
  }
  if (items.filter((i) => i.id !== 'probe').length < 2) throw new Error('at least two directions are needed');
  for (const pass of PASSES) {
    const n = items.filter((i) => i[pass]).length;
    if (n && n < 3) throw new Error(`the ${pass} pass needs at least three items, so every lineup has two to pick`);
  }
  if (!PASSES.some((p) => items.some((i) => i[p]))) throw new Error('no item has a structure or style image');
  return items;
}

// The lineups, without images: which item sits under which letter on which sheet.
export function plan(items, seed) {
  const { shuffle } = seeded(seed);
  const sheets = [];
  for (const pass of PASSES) {
    const field = items.filter((i) => i[pass]);
    if (!field.length) continue;
    const lineups = [];
    for (const ref of field.filter((i) => i.id !== 'probe')) {
      const others = field.filter((i) => i !== ref).map((i) => i.id);
      const first = shuffle(others);
      let second = shuffle(others);
      // the second shuffle moves every item when it can, so a position habit cannot repeat a pick
      for (let tries = 0; tries < 50 && others.length > 1 && second.some((id, k) => id === first[k]); tries++) second = shuffle(others);
      lineups.push({ pass, ref: ref.id, shuffle: 1, order: first }, { pass, ref: ref.id, shuffle: 2, order: second });
    }
    // sheet numbers carry no order, so neighbouring files do not reveal a shared reference
    shuffle(lineups).forEach((l, k) => {
      sheets.push({ file: `${pass}/s${String(k + 1).padStart(2, '0')}.png`, pass, ref: l.ref, shuffle: l.shuffle, letters: Object.fromEntries(l.order.map((id, j) => [LETTERS[j], id])) });
    });
  }
  return sheets.sort((a, b) => a.file.localeCompare(b.file));
}

const page = (ref, letters, byId, pass) => {
  const width = pass === 'structure' ? 220 : 640;
  const columns = Math.min(pass === 'structure' ? 4 : 3, Object.keys(letters).length);
  const img = (path) => `<img src="${pathToFileURL(path).href}" style="display:block;width:${width}px;height:auto;outline:1px solid #bbb${pass === 'structure' ? ';filter:grayscale(1)' : ''}">`;
  const cell = (label, path) => `<figure style="margin:0"><figcaption style="padding:0 0 6px">${label}</figcaption>${img(path)}</figure>`;
  return `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#fff;color:#111;font:600 22px/1.2 system-ui,sans-serif">
<div id="sheet" style="width:max-content;padding:24px">
${cell('Reference', byId[ref][pass])}
<hr style="border:0;border-top:2px solid #111;margin:24px 0">
<div style="display:grid;gap:24px;grid-template-columns:repeat(${columns},${width}px);align-items:start">
${Object.entries(letters).map(([letter, id]) => cell(letter, byId[id][pass])).join('\n')}
</div></div>`;
};

export async function writeSheets({ items, out, seed }) {
  checkItems(items);
  out = resolve(out);
  const sheets = plan(items, seed);
  const byId = Object.fromEntries(items.map((i) => [i.id, i]));
  for (const pass of PASSES) if (sheets.some((s) => s.pass === pass)) mkdirSync(join(out, pass), { recursive: true });
  const work = mkdtempSync(join(tmpdir(), 'distance-sheets-'));
  const b = await launch({ width: 1600, height: 1200 });
  try {
    await b.send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1200, deviceScaleFactor: 1, mobile: false });
    for (const [k, sheet] of sheets.entries()) {
      const html = join(work, `sheet-${k}.html`);
      writeFileSync(html, page(sheet.ref, sheet.letters, byId, sheet.pass));
      const error = await b.goto(pathToFileURL(html).href, 0);
      if (error) throw new Error(`sheet ${sheet.file}: ${error}`);
      const size = await b.eval(`(async () => {
        for (const i of document.images) { try { await i.decode(); } catch { throw new Error('image did not load: ' + decodeURI(i.src)); } }
        const r = document.getElementById('sheet').getBoundingClientRect();
        return [Math.ceil(r.width), Math.ceil(r.height)];
      })()`);
      const shot = await b.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: size[0], height: size[1], scale: 1 } });
      writeFileSync(join(out, sheet.file), Buffer.from(shot.result.data, 'base64'));
    }
  } finally {
    await b.close();
    rmSync(work, { recursive: true, force: true });
  }
  writeFileSync(join(out, 'key.json'), JSON.stringify({ seed, items, sheets }, null, 1));
  writeFileSync(join(out, 'answers.json'), JSON.stringify(Object.fromEntries(sheets.map((s) => [s.file, []])), null, 1));
  return sheets;
}

const isProbe = (url) => { try { return /(^|\/)probe(\/|\.html?$)/.test(new URL(url).pathname); } catch { return false; } };
const filePath = (url) => { try { return new URL(url).protocol === 'file:' ? resolve(fileURLToPath(url)) : null; } catch { return null; } };

// round.json's "probe" (its "screen" and "tile" paths) and "slots" ({ "01": "standard", … }), both optional
export function roundFields(roundPath) {
  if (!roundPath) return { probe: null, slots: {} };
  const round = JSON.parse(readFileSync(roundPath, 'utf8'));
  const probe = round.probe ?? null;
  if (probe !== null && (typeof probe !== 'object' || typeof probe.screen !== 'string' || !probe.screen)) throw new Error(`${roundPath}: "probe" needs a "screen" path`);
  const slots = round.slots ?? {};
  if (typeof slots !== 'object' || Array.isArray(slots)) throw new Error(`${roundPath}: "slots" must map ids to slots`);
  return { probe: probe && resolve(probe.screen), slots };
}

export function itemsFromCheck(reportPath, match, tilesDir, roundPath) {
  const report = JSON.parse(readFileSync(reportPath, 'utf8'));
  if (!Array.isArray(report.pages)) throw new Error(`${reportPath} has no pages list`);
  let pattern;
  try { pattern = new RegExp(match); } catch (error) { throw new Error(`--match is not a valid pattern: ${error.message}`); }
  const { probe, slots } = roundFields(roundPath);
  const items = [];
  for (const p of report.pages) {
    const m = String(p.url).match(pattern);
    const id = (probe ? filePath(p.url) === probe : isProbe(p.url)) ? 'probe' : m ? (m[1] ?? m[0]) : null;
    if (!id) continue;
    const width = Object.keys(p.widths || {}).find((w) => !p.widths[w]?.error);
    if (!width) throw new Error(`${p.url}: no width captured without error`);
    const structure = join(p.dir, `mask-${width}.png`);
    if (!existsSync(structure)) throw new Error(`${p.url}: ${structure} is missing (was check.mjs run with --out, from ui-craft 5 or later?)`);
    const item = { id, structure };
    if (slots[id]) item.slot = slots[id];
    if (tilesDir) {
      const names = id === 'probe' ? ['probe.png'] : [`v${id}.png`, `${id}.png`];
      const found = names.map((n) => join(tilesDir, n)).find(existsSync);
      const fallback = join(p.dir, `first-${width}.png`);
      if (found) item.style = found;
      else if (id === 'probe' && existsSync(fallback)) {
        item.style = fallback;
        console.error(`distance.mjs: no probe.png in ${tilesDir}; the probe's style image is its screen, which the judge can tell apart from the tiles`);
      } else throw new Error(`no tile for ${id} in ${tilesDir} (looked for ${names.join(', ')})`);
    }
    items.push(item);
  }
  if (!items.length) throw new Error(`no page in ${reportPath} matches ${match}`);
  if (probe && !items.some((i) => i.id === 'probe')) throw new Error(`round.json declares the probe at ${probe}, but ${reportPath} has no page for it`);
  return items;
}

const parseAnswer = (value, letters) => {
  let picks = Array.isArray(value) ? value : typeof value === 'string' && /^\s*[A-Za-z]\s*[, ]?\s*[A-Za-z]\s*$/.test(value) ? value.replace(/[\s,]/g, '').split('') : null;
  if (!picks) return null;
  picks = picks.map((x) => String(x).trim().toUpperCase());
  if (picks.length !== 2 || picks[0] === picks[1] || picks.some((x) => !(x in letters))) return null;
  return picks.map((x) => letters[x]);
};

export function tally(key, answers) {
  const items = key.items || [];
  const slot = Object.fromEntries(items.map((i) => [i.id, i.slot ?? null]));
  const directions = items.map((i) => i.id).filter((id) => id !== 'probe');
  const problems = [];
  const lineups = {};
  for (const sheet of key.sheets) {
    const picks = parseAnswer(answers?.[sheet.file], sheet.letters);
    if (!picks) problems.push(`${sheet.file}: ${answers?.[sheet.file] === undefined || (Array.isArray(answers[sheet.file]) && !answers[sheet.file].length) ? 'unanswered' : 'needs two different letters from the sheet'}`);
    ((lineups[sheet.pass] ??= {})[sheet.ref] ??= {})[sheet.shuffle] = picks;
  }
  const per = {};
  const dropped = {};
  for (const id of directions) {
    per[id] = { id, slot: slot[id] };
    for (const pass of PASSES) {
      const pair = lineups[pass]?.[id];
      if (!pair) continue;
      const [a, b] = [pair[1], pair[2]];
      if (!a || !b) { per[id][pass] = { agreed: [], dropped: 0, picks: 0, complete: false }; continue; }
      const agreed = a.filter((x) => b.includes(x));
      const d = a.length + b.length - 2 * agreed.length;
      per[id][pass] = { agreed, dropped: d, picks: a.length + b.length, complete: true };
      dropped[pass] ??= { dropped: 0, picks: 0 };
      dropped[pass].dropped += d; dropped[pass].picks += a.length + b.length;
    }
  }
  const near = (pass, x, y) => !!(per[x][pass]?.agreed.includes(y) || per[y][pass]?.agreed.includes(x));
  const siblings = [], sameStructure = [];
  directions.forEach((x, i) => directions.slice(i + 1).forEach((y) => {
    const s = near('structure', x, y), t = near('style', x, y);
    if (s && t) siblings.push([x, y]);
    else if (s) sameStructure.push([x, y]);
  }));
  const nearProbe = directions
    .map((id) => ({ id, slot: slot[id], passes: PASSES.filter((p) => per[id][p]?.agreed.includes('probe')) }))
    .filter((x) => x.passes.length);
  return { complete: problems.length === 0, problems, sheets: key.sheets.length, probe: items.some((i) => i.id === 'probe'), directions: directions.map((id) => per[id]), dropped, siblings, sameStructure, nearProbe };
}

export function formatTally(t) {
  const lines = [];
  const answered = t.sheets - t.problems.length;
  lines.push(`${t.directions.length} directions${t.probe ? ' and the probe' : ', no probe'}; ${answered} of ${t.sheets} sheets answered.`);
  if (t.problems.length) lines.push(`Incomplete, so the lists below are partial:\n${t.problems.map((p) => `  ${p}`).join('\n')}`);
  const share = (p) => (t.dropped[p] ? `${p} ${t.dropped[p].dropped} of ${t.dropped[p].picks}` : null);
  lines.push(`Picks dropped because the two shuffles disagreed: ${PASSES.map(share).filter(Boolean).join(', ') || 'none counted'}.`);
  lines.push('', 'Nearest neighbours (picks both shuffles agreed on)');
  const col = (s, n) => String(s).padEnd(n);
  lines.push(`  ${col('id', 6)}${col('slot', 10)}${col('structure', 18)}${col('style', 18)}dropped`);
  for (const d of t.directions) {
    const cell = (p) => (!d[p] ? '-' : !d[p].complete ? 'unanswered' : d[p].agreed.join(', ') || 'no agreement');
    const drops = PASSES.filter((p) => d[p]?.complete);
    lines.push(`  ${col(d.id, 6)}${col(d.slot ?? '', 10)}${col(cell('structure'), 18)}${col(cell('style'), 18)}${drops.reduce((n, p) => n + d[p].dropped, 0)} of ${drops.reduce((n, p) => n + d[p].picks, 0)}`);
  }
  const pairs = (list) => (list.length ? list.map(([a, b]) => `${a} and ${b}`).join('; ') : 'none');
  lines.push('', `Siblings (near on both passes): ${pairs(t.siblings)}`);
  lines.push(`Same structure (near on the structure pass only): ${pairs(t.sameStructure)}`);
  lines.push(`Near the probe: ${t.nearProbe.length ? t.nearProbe.map((x) => `${x.id}${x.slot ? ` ${x.slot}` : ''} (${x.passes.join(', ')})`).join('; ') : t.probe ? 'none' : 'no probe in this run'}`);
  return lines.join('\n');
}

function option(args, key) {
  const i = args.indexOf(key);
  if (i < 0) return undefined;
  const value = args[i + 1];
  if (!value || value.startsWith('--')) throw new Error(`missing value for ${key}`);
  return value;
}

async function main(argv) {
  const [command, ...args] = argv;
  if (command === 'sheets') {
    const out = option(args, '--out');
    const itemsFile = option(args, '--items'), report = option(args, '--from-check');
    if (!out || !!itemsFile === !!report) throw new Error('sheets needs --out and one of --items or --from-check');
    if (report && !option(args, '--match')) throw new Error('--from-check needs --match');
    const tiles = option(args, '--tiles');
    if (tiles && !existsSync(tiles)) throw new Error(`--tiles folder not found: ${tiles}`);
    const round = option(args, '--round');
    if (round && !existsSync(round)) throw new Error(`--round file not found: ${round}`);
    const items = itemsFile ? JSON.parse(readFileSync(itemsFile, 'utf8')) : itemsFromCheck(report, option(args, '--match'), tiles, round);
    const seed = option(args, '--seed') || Math.random().toString(36).slice(2, 8);
    const sheets = await writeSheets({ items, out, seed });
    if (report) writeFileSync(join(out, 'items.json'), JSON.stringify(items, null, 1));
    const count = (p) => sheets.filter((s) => s.pass === p).length;
    console.log(`${sheets.length} sheets (structure ${count('structure')}, style ${count('style')}) for ${items.filter((i) => i.id !== 'probe').length} directions${items.some((i) => i.id === 'probe') ? ' and the probe' : ', no probe'}; seed ${seed}.`);
    console.log(`Wrote ${resolve(out)}/key.json and answers.json. The judge sees only the sheets and answers.json.`);
    return 0;
  }
  if (command === 'tally') {
    const dir = option(args, '--dir');
    if (!dir) throw new Error('tally needs --dir');
    const key = JSON.parse(readFileSync(join(dir, 'key.json'), 'utf8'));
    const answers = existsSync(join(dir, 'answers.json')) ? JSON.parse(readFileSync(join(dir, 'answers.json'), 'utf8')) : {};
    const t = tally(key, answers);
    console.log(args.includes('--json') ? JSON.stringify(t, null, 1) : formatTally(t));
    return t.complete ? 0 : 1;
  }
  throw new Error(command ? `unknown command: ${command}` : 'no command');
}

if (isMain(import.meta.url)) {
  try { process.exitCode = await main(process.argv.slice(2)); }
  catch (error) { console.error(`distance.mjs: ${error.message}\n${usage}`); process.exitCode = 2; }
}
