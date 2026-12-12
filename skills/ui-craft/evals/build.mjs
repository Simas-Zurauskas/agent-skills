// node evals/build.mjs <trial-dir> --brief E1 --arm v5|v4|none [--n 1] [--chrome PATH] [--budget USD]
// Runs one builder the way build-prompt.md describes, so every arm gets the same setup:
//   - the builder works in a fresh folder under the system temp directory with a random name, so it cannot see the
//     trial, other builds, the arm's name or any instruction file or project skill above it;
//   - it runs with its own HOME that holds only the arm's skill (copied from <trial>/skills/<arm>/, nothing for the
//     no-skill arm), a link to ~/Library for the sign-in, and a link to ~/.cache/puppeteer for the headless browser;
//   - account connectors and MCP servers are off (--strict-mcp-config, ENABLE_CLAUDEAI_MCP_SERVERS=false);
//   - file edits and the shell are allowed without prompts; web tools are not.
// When the run ends, the folder is copied to <trial>/builds/<brief>/<arm>-<n>/ and the log written to
// <trial>/logs/<brief>/<arm>-<n>.json (tokens by model, cost, seconds, finished, skills loaded, tool counts and the
// helper agents started) with the full event stream beside it as .stream.jsonl.
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadTrial } from '../scripts/lib/trial.mjs';

const usage = 'usage: node evals/build.mjs <trial-dir> --brief ID --arm v5|v4|none [--n 1] [--chrome PATH] [--budget USD]';
const a = process.argv.slice(2), opt = { n: 1, budget: 40 };
for (let i = 0; i < a.length; i++) {
  if (a[i] === '--brief') opt.brief = a[++i]; else if (a[i] === '--arm') opt.arm = a[++i];
  else if (a[i] === '--n') opt.n = Number(a[++i]); else if (a[i] === '--chrome') opt.chrome = a[++i];
  else if (a[i] === '--budget') opt.budget = Number(a[++i]); else if (!a[i].startsWith('--')) opt.dir = a[i];
}
if (!opt.dir || !opt.brief || !['v5', 'v4', 'none'].includes(opt.arm)) { console.error(usage); process.exit(2); }
const trial = loadTrial(opt.dir), brief = trial.brief(opt.brief);
if (!brief) { console.error(`no brief ${opt.brief} in trial.json`); process.exit(2); }
const id = `${opt.arm}-${opt.n}`, out = trial.path('builds', brief.id, id), log = trial.path('logs', brief.id, `${id}.json`);
if (existsSync(out)) { console.error(`${out} exists; a build is never re-run`); process.exit(2); }

function headlessShell() {
  const root = join(homedir(), '.cache/puppeteer/chrome-headless-shell');
  for (const v of readdirSync(root).sort((x, y) => y.localeCompare(x, undefined, { numeric: true })))
    for (const d of readdirSync(join(root, v))) { const b = join(root, v, d, 'chrome-headless-shell'); if (existsSync(b)) return b; }
  return null;
}
const chrome = opt.chrome || headlessShell();
if (!chrome) { console.error('chrome-headless-shell not found under ~/.cache/puppeteer'); process.exit(2); }

// The prompt: the text between the two --- lines of build-prompt.md, placeholders filled.
const here = dirname(fileURLToPath(import.meta.url));
const tpl = readFileSync(join(here, 'build-prompt.md'), 'utf8').split(/^---$/m)[1];
const fixture = { W4: 'themed', W5: 'stock' }[brief.id];
const lines = tpl.trim().split('\n').filter((l) => !(l.includes('{{PROJECT_LINE}}') && !fixture) && !(l.includes('{{SKILL_LINE}}') && opt.arm === 'none'));
const prompt = lines.join('\n')
  .replace('{{BRIEF}}', trial.briefText(brief.id).trim())
  .replace('{{DELIVERABLE}}', brief.deliverable || `The finished page must open at \`${brief.entry}\` in this folder.`)
  .replace('{{PROJECT_LINE}}', 'This folder already holds the project. Add to it; do not start a new one.')
  .replace('{{SKILL_LINE}}', 'Use the ui-craft skill.')
  .replace('{{WIDTHS}}', brief.email ? '390 and 600' : '390 and 1440')
  .replace('{{CHROME}}', chrome);

// Isolated HOME and work folder.
const base = mkdtempSync(join(tmpdir(), 'uc-'));
const home = join(base, 'home'), work = join(base, 'w' + Math.random().toString(36).slice(2, 8));
mkdirSync(join(home, '.cache'), { recursive: true }); mkdirSync(join(home, '.claude', 'skills'), { recursive: true }); mkdirSync(work);
symlinkSync(join(homedir(), 'Library'), join(home, 'Library'));
symlinkSync(join(homedir(), '.cache', 'puppeteer'), join(home, '.cache', 'puppeteer'));
if (opt.arm !== 'none') {
  const src = trial.path('skills', opt.arm);
  if (!existsSync(join(src, 'SKILL.md'))) { console.error(`no frozen skill at ${src}`); process.exit(2); }
  cpSync(src, join(home, '.claude', 'skills', 'ui-craft'), { recursive: true });
}
if (fixture) cpSync(join(here, 'fixtures', fixture), work, { recursive: true });

const args = ['-p', prompt, '--model', 'claude-opus-5-5', '--output-format', 'stream-json', '--verbose', '--strict-mcp-config',
  '--permission-mode', 'acceptEdits', '--allowedTools', 'Bash', 'Read', 'Write', 'Edit', 'Glob', 'Grep', 'Agent', 'Skill', 'TodoWrite',
  '--disallowedTools', 'WebSearch', 'WebFetch', '--max-budget-usd', String(opt.budget)];
const env = { ...process.env, HOME: home, CHROME_PATH: chrome, ENABLE_CLAUDEAI_MCP_SERVERS: 'false' };
delete env.CLAUDECODE; delete env.CLAUDE_CODE_ENTRYPOINT;
const started = Date.now();
console.error(`building ${brief.id} ${id} in ${work}`);
const child = spawn('claude', args, { cwd: work, env, stdio: ['ignore', 'pipe', 'pipe'] });
let stdout = '', stderr = '';
child.stdout.on('data', (c) => { stdout += c; }); child.stderr.on('data', (c) => { stderr += c; });
const timer = setTimeout(() => child.kill('SIGTERM'), 3 * 60 * 60 * 1000);
child.on('close', (code) => {
  clearTimeout(timer);
  const seconds = Math.round((Date.now() - started) / 1000);
  // stream-json: one event per line; the last 'result' event carries cost and usage. Tool calls are counted from
  // the assistant events, subagents' included (they carry parent_tool_use_id), so the log shows whether the
  // builder loaded the skill and which helper agents it started.
  const events = stdout.split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
  const raw = events.filter((e) => e.type === 'result').pop() || null;
  const tools = {}, agents = [], skills = [];
  for (const e of events) {
    if (e.type !== 'assistant') continue;
    for (const c of e.message?.content || []) {
      if (c.type !== 'tool_use') continue;
      tools[c.name] = (tools[c.name] || 0) + 1;
      if (c.name === 'Agent' || c.name === 'Task') agents.push({ by: e.parent_tool_use_id ? 'subagent' : 'builder', description: c.input?.description, prompt: String(c.input?.prompt || '').slice(0, 600) });
      if (c.name === 'Skill') skills.push(c.input?.skill);
    }
  }
  mkdirSync(dirname(out), { recursive: true }); mkdirSync(dirname(log), { recursive: true });
  cpSync(work, out, { recursive: true });
  const models = raw?.modelUsage || {};
  const tokens = Object.values(models).reduce((s, m) => s + (m.inputTokens || 0) + (m.outputTokens || 0) + (m.cacheReadInputTokens || 0) + (m.cacheCreationInputTokens || 0), 0);
  const entry = existsSync(join(out, brief.entry.split('?')[0]));
  const summary = { tokens, costUsd: raw?.total_cost_usd ?? null, seconds, finished: code === 0 && !raw?.is_error && entry, entryExists: entry, exitCode: code, model: 'claude-opus-5-5', models, turns: raw?.num_turns ?? null, subagents: raw?.subagent_stats?.spawned ?? null, skills, tools, agents };
  writeFileSync(log, JSON.stringify(summary, null, 2) + '\n');
  writeFileSync(log.replace(/\.json$/, '.stream.jsonl'), stdout || JSON.stringify({ stderr: stderr.slice(-4000) }));
  rmSync(base, { recursive: true, force: true });
  console.log(JSON.stringify({ build: `${brief.id}/${id}`, ...summary, models: undefined, agents: agents.map((x) => x.description) }));
  process.exit(summary.finished ? 0 : 1);
});
