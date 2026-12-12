// node evals/compare/build.mjs <trial-dir> --stage 1 --sitting 1 [--serve] [--port 8040]
// Builds the owner's comparison page for one sitting (plan 7.4) from page.html and pairs/stage-<s>.json:
// compare/stage-<s>-sitting-<k>.html. For each pair it shows the brief, then the two builds side by side as
// full-page screenshots at each width, with links that open each live build in a new tab, and asks:
//   1. "Which would you ship for this brief?" Left, Right, No difference.
//   2. "Does either look AI-made?" Left, Right, Both, Neither.   (plus an optional note)
// Only blind ids reach the page; the unblinding key stays in pairs/stage-<s>.key.json.
// --serve serves the trial folder's compare/ and blind/ on 127.0.0.1 (live builds with module scripts need http)
// and saves every answer to answers/stage-<s>-sitting-<k>.json as it is given. Without it, open the file directly:
// answers stay in the browser and the page offers a download. Ctrl-C stops the server.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '../../scripts/lib/serve.mjs';
import { loadTrial } from '../../scripts/lib/trial.mjs';

const usage = 'usage: node evals/compare/build.mjs <trial-dir> --stage 1 --sitting 1 [--serve] [--port 8040]';
const args = process.argv.slice(2), opt = { serve: args.includes('--serve'), port: 8040 };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--stage') opt.stage = args[++i]; else if (a === '--sitting') opt.sitting = Number(args[++i]);
  else if (a === '--port') opt.port = Number(args[++i]); else if (!a.startsWith('--')) opt.dir = a;
}
if (!opt.dir || !opt.stage || !(opt.sitting >= 1)) { console.error(usage); process.exit(2); }
let trial; try { trial = loadTrial(opt.dir); } catch (e) { console.error(e.message); process.exit(2); }
const list = trial.readJson(trial.path('pairs', `stage-${opt.stage}.json`));
if (!list) { console.error(`no pairs/stage-${opt.stage}.json: run evals/pairs.mjs first`); process.exit(2); }
const pairs = list.pairs.filter((p) => p.sitting === opt.sitting);
if (!pairs.length) { console.error(`stage ${opt.stage} has no sitting ${opt.sitting} (it has ${list.sittings})`); process.exit(2); }

const answersFile = trial.path('answers', `stage-${opt.stage}-sitting-${opt.sitting}.json`);
const saved = Object.fromEntries((trial.readJson(answersFile)?.answers || []).map(({ pid, ...a }) => [pid, a]));
const side = (blind, entry) => {
  const shots = {}, dir = trial.path('blind', blind, 'shots');
  for (const w of [1440, 600, 390]) if (existsSync(join(dir, `page-${w}.png`))) shots[w] = `../blind/${blind}/shots/page-${w}.png`;
  return { blind, live: `../blind/${blind}/site/${entry.replace(/^\//, '')}`, shots };
};
const data = {
  trial: trial.conf.name || 'trial', stage: opt.stage, sitting: opt.sitting, saved,
  pairs: pairs.map((p) => {
    const br = trial.brief(p.brief), left = side(p.left, br.entry), right = side(p.right, br.entry);
    const widths = (br.email ? [390, 600] : [390, 1440]);
    return { pid: p.pid, brief: p.brief, briefText: trial.briefText(p.brief), widths, left, right };
  }),
};
const template = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'page.html'), 'utf8');
if (!template.includes('/*DATA*/null')) { console.error('page.html has lost its /*DATA*/null placeholder'); process.exit(2); }
const page = template.replace('/*DATA*/null', JSON.stringify(data).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ''));
mkdirSync(trial.path('compare'), { recursive: true });
const name = `stage-${opt.stage}-sitting-${opt.sitting}.html`, out = trial.path('compare', name);
writeFileSync(out, page);
console.log(`wrote ${out}: ${pairs.length} pairs${Object.keys(saved).length ? `, ${Object.keys(saved).length} already answered` : ''}`);

if (opt.serve) {
  const valid = new Set(pairs.map((p) => p.pid));
  const s = await serve(trial.root, {
    port: opt.port, allow: ['/compare/', '/blind/'],
    post: {
      '/answers': (body, url) => {
        if (url.searchParams.get('stage') !== String(opt.stage) || url.searchParams.get('sitting') !== String(opt.sitting)) throw new Error('this server takes answers for another sitting');
        const doc = JSON.parse(body);
        if (!Array.isArray(doc.answers) || !doc.answers.every((a) => valid.has(a.pid))) throw new Error('answers name pairs outside this sitting');
        mkdirSync(dirname(answersFile), { recursive: true });
        writeFileSync(answersFile, JSON.stringify(doc, null, 2));
        return { ok: true, file: `answers/${answersFile.split(/[/\\]/).pop()}` };
      },
    },
  }).catch((e) => { console.error(`could not serve on port ${opt.port}: ${e.message}`); process.exit(2); });
  console.log(`open ${s.url}compare/${name}\nanswers are saved to ${answersFile} as you go; Ctrl-C to stop`);
  process.on('SIGINT', async () => { await s.close(); process.exit(0); });
}
