// The trial folder the evals/ scripts share (plan section 7). One folder per trial, outside the repository:
//   trial.json                      the configuration below (brief fields: id, stage, group, file, entry; email and
//                                   deliverable optional; see evals/build-prompt.md)
//   builds/<brief>/<arm>-<n>/       one builder's output, untouched (arm: v5, v4 or none; n from 1)
//   logs/<brief>/<arm>-<n>.json     { "tokens": N, "seconds": N, "finished": true, "model": "..." } per build
//   render/<brief>/<arm>-<n>/       render.mjs output: mechanical.json, page-<w>.png, v5/ and v4/ check output
//   truth/<brief>/<arm>-<n>.json    the truth audit's JSON answer (evals/truth-prompt.md)
//   pairs/stage-<s>.json, .key.json pairs.mjs output; the .key file unblinds and is read only by analyse.mjs
//   blind/<id>/                     copies of builds and their screenshots under blind ids, for the owner's page
//   compare/stage-<s>-sitting-<k>.html, answers/stage-<s>-sitting-<k>.json   the owner's page and answers
//   judges/<judge>.jsonl            one line per judge call (evals/judge-prompt.md)
//   report/                         analyse.mjs output
// import { loadTrial } from '../scripts/lib/trial.mjs'; const t = loadTrial(dir); t.builds('E1') -> [{ brief, arm, n, id, dir }]
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SKILL = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const TRIAL_EXAMPLE = {
  name: 'ui-craft v5 against v4 and no skill',
  skill: '(optional) folder of the frozen v5 skill whose check.mjs and email.mjs render every build; default: this repository',
  v4Check: '/path/to/v4-snapshot/scripts/check.mjs',
  arms: ['v5', 'v4', 'none'],
  briefs: [
    { id: 'E1', stage: 1, group: 'expressive', file: 'briefs/E1.md', entry: 'index.html' },
    { id: 'E6', stage: 2, group: 'expressive', file: 'briefs/E6.md', entry: 'email.html', email: true },
    { id: 'W4', stage: 1, group: 'working', file: 'briefs/W4.md', entry: 'screens/<new-screen>.html', deliverable: 'The new screen must open at `screens/<new-screen>.html` in this folder.' },
    { id: 'W5', stage: 2, group: 'working', file: 'briefs/W5.md', entry: 'dist/index.html?screen=<id>', deliverable: 'Give the new screen the id `<id>` and run `npm run build`, so it opens at `dist/index.html?screen=<id>` in this folder.' },
  ],
};
const ID = /^(v5|v4|none)-(\d+)$/;

export function loadTrial(dir) {
  const root = resolve(dir), file = join(root, 'trial.json');
  if (!existsSync(file)) throw new Error(`no trial.json in ${root}. Write one like:\n${JSON.stringify(TRIAL_EXAMPLE, null, 2)}`);
  const conf = JSON.parse(readFileSync(file, 'utf8'));
  const abs = (p) => (p && !isAbsolute(p) ? join(root, p) : p);
  if (!Array.isArray(conf.briefs) || !conf.briefs.every((b) => b.id && b.stage && b.group && b.entry)) throw new Error('trial.json: every brief needs id, stage, group and entry');
  const brief = (id) => conf.briefs.find((b) => b.id === id);
  const builds = (id) => {
    const d = join(root, 'builds', id);
    if (!existsSync(d)) return [];
    return readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory() && ID.test(e.name)).map((e) => {
      const [, arm, n] = e.name.match(ID);
      return { brief: id, arm, n: Number(n), id: e.name, dir: join(d, e.name) };
    }).sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
  };
  const readJson = (p, fallback = null) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return fallback; } };
  return {
    root, conf, brief, builds, readJson,
    skill: abs(conf.skill && !conf.skill.startsWith('(') ? conf.skill : null) || SKILL,
    v4Check: abs(conf.v4Check),
    briefsOf: (stage) => conf.briefs.filter((b) => stage === 'all' || String(b.stage) === String(stage)),
    path: (...p) => join(root, ...p),
    briefText: (id) => { const f = abs(brief(id)?.file); return f && existsSync(f) ? readFileSync(f, 'utf8') : `(brief ${id}: no file)`; },
  };
}
