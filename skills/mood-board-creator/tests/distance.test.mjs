// distance.mjs without a browser or a model: the lineup plan and the tally on fixed answers.
// The judge is mocked by writing answers.json by hand.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { plan, tally, formatTally, checkItems } from '../scripts/distance.mjs';

const script = resolve(fileURLToPath(new URL('../scripts/distance.mjs', import.meta.url)));
const IDS = ['01', '02', '03', '04', 'probe'];
const LETTERS = 'ABCD';

// A key with known letters: shuffle 1 lists the others in id order, shuffle 2 in reverse.
function fixture(picks) {
  const items = IDS.map((id, i) => ({ id, slot: ['standard', 'near', 'mid', 'far'][i] }));
  const sheets = [], answers = {};
  let n = 0;
  for (const pass of ['structure', 'style']) for (const ref of IDS.slice(0, 4)) for (const shuffle of [1, 2]) {
    const others = IDS.filter((id) => id !== ref);
    const order = shuffle === 1 ? others : [...others].reverse();
    const letters = Object.fromEntries(order.map((id, k) => [LETTERS[k], id]));
    const file = `${pass}/s${String(++n).padStart(2, '0')}.png`;
    sheets.push({ file, pass, ref, shuffle, letters });
    const chosen = picks[pass][ref][shuffle - 1];
    answers[file] = chosen.map((id) => Object.keys(letters).find((l) => letters[l] === id));
  }
  return { key: { seed: 'fixed', items, sheets }, answers };
}
const both = (a, b) => [[a, b], [a, b]];
const PICKS = {
  structure: { '01': both('02', 'probe'), '02': [['01', '03'], ['01', '04']], '03': both('04', '01'), '04': both('03', 'probe') },
  style: { '01': both('02', 'probe'), '02': both('01', 'probe'), '03': both('02', 'probe'), '04': [['02', '03'], ['02', '01']] },
};

test('tally counts only picks both shuffles agree on and names siblings, same structure and the probe', () => {
  const { key, answers } = fixture(PICKS);
  const t = tally(key, answers);
  assert.equal(t.complete, true);
  const d = Object.fromEntries(t.directions.map((x) => [x.id, x]));
  assert.deepEqual(d['01'].structure.agreed.sort(), ['02', 'probe']);
  assert.deepEqual(d['02'].structure.agreed, ['01']);            // 03 and 04 each won only one shuffle
  assert.equal(d['02'].structure.dropped, 2); assert.equal(d['02'].structure.picks, 4);
  assert.deepEqual(d['04'].style.agreed, ['02']);
  assert.deepEqual(t.dropped, { structure: { dropped: 2, picks: 16 }, style: { dropped: 2, picks: 16 } });
  assert.deepEqual(t.siblings, [['01', '02']]);
  assert.deepEqual(t.sameStructure, [['01', '03'], ['03', '04']]);   // 02–03 and 02–04 are near in style only: not listed
  assert.deepEqual(t.nearProbe.map((x) => [x.id, x.passes]), [['01', ['structure', 'style']], ['02', ['style']], ['03', ['style']], ['04', ['structure']]]);
  const text = formatTally(t);
  assert.match(text, /4 directions and the probe; 16 of 16 sheets answered/);
  assert.match(text, /structure 2 of 16, style 2 of 16/);
  assert.match(text, /Siblings \(near on both passes\): 01 and 02/);
  assert.match(text, /Same structure \(near on the structure pass only\): 01 and 03; 03 and 04/);
  assert.match(text, /Near the probe: 01 standard \(structure, style\); 02 near \(style\)/);
  assert.doesNotMatch(text, /probe\s+probe/);
});

test('tally CLI exits 0 on complete answers, prints JSON, and exits 1 on an unanswered or malformed sheet', () => {
  const dir = mkdtempSync(join(tmpdir(), 'distance-tally-'));
  try {
    const { key, answers } = fixture(PICKS);
    writeFileSync(join(dir, 'key.json'), JSON.stringify(key));
    answers['structure/s01.png'] = answers['structure/s01.png'].join(', '); // "B, D" is accepted
    writeFileSync(join(dir, 'answers.json'), JSON.stringify(answers));
    const ok = spawnSync(process.execPath, [script, 'tally', '--dir', dir, '--json'], { encoding: 'utf8' });
    assert.equal(ok.status, 0, ok.stderr);
    assert.deepEqual(JSON.parse(ok.stdout).siblings, [['01', '02']]);
    answers['style/s16.png'] = ['A', 'A'];
    answers['structure/s02.png'] = [];
    writeFileSync(join(dir, 'answers.json'), JSON.stringify(answers));
    const bad = spawnSync(process.execPath, [script, 'tally', '--dir', dir], { encoding: 'utf8' });
    assert.equal(bad.status, 1, bad.stdout);
    assert.match(bad.stdout, /14 of 16 sheets answered/);
    assert.match(bad.stdout, /structure\/s02\.png: unanswered/);
    assert.match(bad.stdout, /style\/s16\.png: needs two different letters/);
    const usage = spawnSync(process.execPath, [script, 'tally'], { encoding: 'utf8' });
    assert.equal(usage.status, 2); assert.match(usage.stderr, /usage:/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('plan: two shuffles per direction and pass, every other item under a letter, the probe never a reference', () => {
  const items = IDS.map((id) => ({ id, structure: '/s.png', style: id === '04' ? undefined : '/t.png' }));
  const sheets = plan(items, 'word');
  assert.deepEqual(plan(items, 'word'), sheets, 'the same seed gives the same lineups');
  assert.notDeepEqual(plan(items, 'other'), sheets);
  assert.equal(sheets.filter((s) => s.pass === 'structure').length, 8);
  assert.equal(sheets.filter((s) => s.pass === 'style').length, 6);   // 04 has no tile and sits out the style pass
  for (const s of sheets) {
    assert.notEqual(s.ref, 'probe');
    const field = s.pass === 'style' ? IDS.filter((id) => id !== '04') : IDS;
    assert.deepEqual(Object.values(s.letters).sort(), field.filter((id) => id !== s.ref).sort());
    assert.deepEqual(Object.keys(s.letters), LETTERS.slice(0, field.length - 1).split(''));
  }
  for (const pass of ['structure', 'style']) for (const ref of ['01', '02', '03']) {
    const [a, b] = sheets.filter((s) => s.pass === pass && s.ref === ref).sort((x, y) => x.shuffle - y.shuffle).map((s) => Object.values(s.letters));
    assert.ok(a.every((id, k) => b[k] !== id), `${pass} ${ref}: the second shuffle moves every item`);
  }
});

test('items are refused before any browser starts when ids repeat or a pass has too few', () => {
  assert.throws(() => checkItems([{ id: '01' }, { id: '01' }]), /duplicate item id/);
  assert.throws(() => checkItems([{ id: '01' }, { id: 'probe' }]), /two directions/);
  assert.throws(() => checkItems([{ id: '01', structure: '/missing.png' }, { id: '02' }]), /not found/);
});
