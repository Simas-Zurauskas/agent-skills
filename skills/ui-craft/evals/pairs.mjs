// node evals/pairs.mjs <trial-dir> --stage 1 [--seed WORD] [--sitting 18]
// Makes the pair list for one stage (plan 7.4): for each brief, every v5 build against every v4 build and each v5
// build against one no-skill build (v5-n against none-n). Sides come from the seed, pairs are shuffled across
// briefs and cut into sittings of 18. Writes:
//   pairs/stage-<s>.json      public: pair id, sitting, brief, left and right blind ids (what the owner's page uses)
//   pairs/stage-<s>.key.json  the unblinding key: which build and arm each side is (read only by analyse.mjs)
//   pairs/stage-<s>.judge.jsonl  one line per judge call: each pair in both orders, on full slices and on the
//                             masked first viewports (plan 7.5); the images are blind copies
//   blind/<id>/               a copy of each build and its render screenshots, under a random blind id
// The seed is printed and stored; the same seed gives the same list. Re-running keeps existing blind ids.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { seeded } from '../scripts/lib/seeded.mjs';
import { loadTrial } from '../scripts/lib/trial.mjs';

const usage = 'usage: node evals/pairs.mjs <trial-dir> --stage 1 [--seed WORD] [--sitting 18]';
const args = process.argv.slice(2), opt = { sitting: 18 };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--stage') opt.stage = args[++i]; else if (a === '--seed') opt.seed = args[++i];
  else if (a === '--sitting') opt.sitting = Number(args[++i]); else if (!a.startsWith('--')) opt.dir = a;
}
if (!opt.dir || !opt.stage || !(opt.sitting > 0)) { console.error(usage); process.exit(2); }
let trial; try { trial = loadTrial(opt.dir); } catch (e) { console.error(e.message); process.exit(2); }
const keyFile = trial.path('pairs', `stage-${opt.stage}.key.json`), old = trial.readJson(keyFile);
const seed = opt.seed || old?.seed || Math.random().toString(36).slice(2, 10);
const { shuffle, int } = seeded(`${seed}:${opt.stage}`);
const blindOf = trial.readJson(trial.path('blind', 'index.json'), {}); // build key -> blind id, kept across stages
const taken = new Set(Object.values(blindOf));
const blindId = (b) => {
  const k = `${b.brief}/${b.id}`;
  if (!blindOf[k]) { let id; do { id = Array.from({ length: 6 }, () => 'abcdefghjkmnpqrstuvwxyz23456789'[int(31)]).join(''); } while (taken.has(id)); taken.add(id); blindOf[k] = id; }
  return blindOf[k];
};

const raw = [], problems = [];
for (const br of trial.briefsOf(opt.stage)) {
  const builds = trial.builds(br.id), of = (arm) => builds.filter((b) => b.arm === arm);
  const v5 = of('v5'), v4 = of('v4'), none = of('none');
  if (!v5.length || !v4.length || !none.length) problems.push(`${br.id}: ${v5.length} v5, ${v4.length} v4, ${none.length} no-skill builds`);
  for (const a of v5) for (const b of v4) raw.push({ brief: br.id, group: br.group, kind: 'v5-v4', builds: [a, b] });
  for (const a of v5) { const b = none.find((x) => x.n === a.n) || none[(a.n - 1) % Math.max(1, none.length)]; if (b) raw.push({ brief: br.id, group: br.group, kind: 'v5-none', builds: [a, b] }); }
}
if (!raw.length) { console.error(`no pairs for stage ${opt.stage}: ${problems.join('; ') || 'no briefs in this stage'}`); process.exit(1); }

// copy each build and its owner-page screenshots under its blind id
const copied = new Set();
const blindCopy = (b) => {
  const id = blindId(b), dest = trial.path('blind', id);
  if (copied.has(id)) return id; copied.add(id);
  if (!existsSync(join(dest, 'site'))) cpSync(b.dir, join(dest, 'site'), { recursive: true, filter: (src) => !/[/\\](node_modules|\.git)([/\\]|$)/.test(src) });
  const render = trial.path('render', b.brief, b.id);
  if (existsSync(render)) {
    mkdirSync(join(dest, 'shots'), { recursive: true });
    const v5dir = join(render, 'v5');
    const v5files = existsSync(v5dir) ? readdirSync(v5dir, { recursive: true }).map(String).filter((f) => /(^|[/\\])(full-\d+-\d+|mask-\d+|first-\d+)\.png$/.test(f)) : [];
    for (const f of readdirSync(render).filter((f) => /^(page|first)-\d+\.png$/.test(f))) cpSync(join(render, f), join(dest, 'shots', f));
    for (const f of v5files) cpSync(join(v5dir, f), join(dest, 'shots', 'judge-' + f.split(/[/\\]/).pop()));
  }
  return id;
};

const pairs = shuffle(raw).map((p, i) => {
  const flip = int(2) === 1, [l, r] = flip ? [p.builds[1], p.builds[0]] : p.builds;
  return { pid: `s${opt.stage}-p${String(i + 1).padStart(2, '0')}`, sitting: Math.floor(i / opt.sitting) + 1, brief: p.brief, group: p.group, kind: p.kind,
    left: { blind: blindCopy(l), build: l.id, arm: l.arm }, right: { blind: blindCopy(r), build: r.id, arm: r.arm } };
});
mkdirSync(trial.path('pairs'), { recursive: true });
writeFileSync(trial.path('blind', 'index.json'), JSON.stringify(blindOf, null, 2));
writeFileSync(keyFile, JSON.stringify({ seed, stage: opt.stage, created: new Date().toISOString(), sittingSize: opt.sitting, pairs }, null, 2));
writeFileSync(trial.path('pairs', `stage-${opt.stage}.json`), JSON.stringify({ stage: opt.stage, sittings: Math.max(...pairs.map((p) => p.sitting)),
  pairs: pairs.map(({ pid, sitting, brief, left, right }) => ({ pid, sitting, brief, left: left.blind, right: right.blind })) }, null, 2));

// judge jobs: both orders, full slices and masked first viewports; "A" is shown first
const shots = (id, re) => { const d = trial.path('blind', id, 'shots'); return existsSync(d) ? readdirSync(d).filter((f) => re.test(f)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map((f) => join(d, f)) : []; };
const jobs = [];
for (const p of pairs) for (const mode of ['full', 'masked']) for (const order of ['LR', 'RL']) {
  const [A, B] = order === 'LR' ? [p.left.blind, p.right.blind] : [p.right.blind, p.left.blind];
  const re = mode === 'full' ? /^judge-full-\d+-\d+\.png$/ : /^judge-mask-\d+\.png$/;
  jobs.push({ job: `${p.pid}-${mode}-${order}`, pid: p.pid, mode, order, brief: trial.conf.briefs.find((b) => b.id === p.brief).file, A: { blind: A, images: shots(A, re) }, B: { blind: B, images: shots(B, re) } });
}
writeFileSync(trial.path('pairs', `stage-${opt.stage}.judge.jsonl`), jobs.map((j) => JSON.stringify(j)).join('\n') + '\n');
const sittings = Math.max(...pairs.map((p) => p.sitting));
console.log(`stage ${opt.stage}, seed ${seed}: ${pairs.length} pairs (${pairs.filter((p) => p.kind === 'v5-v4').length} v5 against v4, ${pairs.filter((p) => p.kind === 'v5-none').length} against no skill) in ${sittings} sitting${sittings > 1 ? 's' : ''}; ${jobs.length} judge calls`);
if (problems.length) console.log(`check: ${problems.join('; ')}`);
const bare = [...new Set(jobs.flatMap((j) => [j.A, j.B]).filter((x) => !x.images.length).map((x) => x.blind))];
if (bare.length) console.log(`note: no screenshots for ${bare.map((id) => Object.keys(blindOf).find((k) => blindOf[k] === id) || id).join(', ')}; a build that failed stays in its pairs (plan 7.1); any other needs render.mjs before pairs.mjs`);
console.log(`next: node evals/compare/build.mjs ${opt.dir} --stage ${opt.stage} --sitting 1`);
