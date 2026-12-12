// check.mjs --steps and --storage, and act.mjs state=, on fixtures/state.html served over http (run by tests/run.mjs).
import { execFile } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '../scripts/lib/serve.mjs';

const here = dirname(fileURLToPath(import.meta.url)), scripts = join(here, '..', 'scripts');
const tmp = mkdtempSync(join(tmpdir(), 'ui-craft-state-'));
const node = (args) => new Promise((ok) => execFile('node', args, { encoding: 'utf8', maxBuffer: 64 << 20, timeout: 240000 }, (e, stdout, stderr) => ok({ code: e ? e.code ?? 1 : 0, stdout, stderr })));
const file = (name, text) => { const p = join(tmp, name); writeFileSync(p, text); return p; };
const FAST = ['--no-sweep', '--modes', ''];
let n = 0;
const s = await serve(join(here, 'fixtures'));
const page = `${s.url}state.html`;
const check = async (args) => {
  const r = await node([join(scripts, 'check.mjs'), page, '--json', '--out', join(tmp, `run-${++n}`), ...args]);
  try { return { ...JSON.parse(r.stdout).pages[0], code: r.code }; } catch { return { error: (r.stderr || r.stdout).slice(0, 300), code: r.code }; }
};
const contrast = (p) => (p.fail || []).filter((f) => f.id === 'contrast').flatMap((f) => f.samples).join(' | ');
const errors = [];
const expect = (ok, what) => { if (!ok) errors.push(what); };

try {
  const opened = file('open.steps', '# open the hours panel\nclick=#open\n');
  const missing = file('missing.steps', 'click=#open\nclick=#no-such-button\n');
  const signIn = file('signin.steps', 'click=#sign-in\nwait=200\n');
  const handmade = file('auth.json', JSON.stringify({ cookies: [{ name: 'session', value: 'ok', domain: '127.0.0.1', path: '/', expires: -1, httpOnly: false, secure: false, sameSite: 'Lax' }], origins: [{ origin: s.url, localStorage: [{ name: 'user', value: 'Rūta' }] }] }));
  const cookieOnly = file('cookie-only.json', JSON.stringify({ cookies: [{ name: 'session', value: 'ok', domain: '127.0.0.1', path: '/' }] }));
  const saved = join(tmp, 'saved.json'), save = file('save.steps', `click=#sign-in\nwait=200\nstate=${saved}\n`);

  const actRun = await node([join(scripts, 'act.mjs'), page, '--steps', save]);
  const [plain, steps, failing, fresh, stored, partial, savedRun, modes, badSteps, badStorage] = await Promise.all([
    check(FAST), check([...FAST, '--steps', opened]), check([...FAST, '--steps', missing]), check([...FAST, '--steps', signIn]),
    check([...FAST, '--storage', handmade]), check([...FAST, '--storage', cookieOnly]),
    actRun.code ? Promise.resolve({ error: `act.mjs state= failed: ${actRun.stderr}` }) : check([...FAST, '--storage', saved]),
    check(['--no-sweep', '--modes', 'forced,reduced', '--steps', opened]),
    node([join(scripts, 'check.mjs'), page, '--steps', file('bad.steps', 'click=#open\npress the button\n')]),
    node([join(scripts, 'check.mjs'), page, '--storage', file('bad.json', '{"cookies": {}}')]),
  ]);
  for (const [name, p] of Object.entries({ plain, steps, failing, fresh, stored, partial, savedRun, modes })) if (p.error) errors.push(`${name}: ${p.error}`);
  if (!errors.length) {
    expect(!/Saturday|Signed in/.test(contrast(plain)), `without flags the gated text should not be checked: ${contrast(plain)}`);
    expect(/Saturday 8 to 13/.test(contrast(steps)), `--steps should check the opened panel: ${contrast(steps) || 'no contrast failure'}`);
    for (const w of ['390', '1440']) {
      expect(/^step failed: click=#no-such-button: no element matches/.test(failing.widths[w]?.error || ''), `a failing step should be reported at ${w}px: ${JSON.stringify(failing.widths[w]?.error)}`);
      expect(!fresh.widths[w]?.error, `every width should start signed out, so #sign-in is there to click at ${w}px: ${fresh.widths[w]?.error}`);
    }
    expect(failing.code === 1, `a failing step should exit 1, exited ${failing.code}`);
    expect(!(failing.fail || []).some((f) => f.id === 'contrast'), 'a failing step should stop the checks at that width');
    expect(/Signed in as Rūta/.test(contrast(fresh)), `--steps sign-in should reach the account: ${contrast(fresh) || 'no contrast failure'}`);
    expect(/Signed in as Rūta/.test(contrast(stored)), `--storage (cookie + localStorage) should reach the account: ${contrast(stored) || 'no contrast failure'}`);
    expect(!/Signed in/.test(contrast(partial)), 'a cookie without the localStorage item should stay signed out');
    expect(/Signed in as Rūta/.test(contrast(savedRun)), `the file act.mjs state= saved should reach the account: ${contrast(savedRun) || 'no contrast failure'}`);
    expect(!(modes.fail || []).some((f) => f.id === 'step-failed'), `the steps should run in the forced and reduced runs: ${JSON.stringify((modes.fail || []).find((f) => f.id === 'step-failed'))}`);
    expect(/Saturday 8 to 13/.test(contrast(modes)), 'the steps should still be applied with modes on');
    expect(badSteps.code === 2 && /not a step: press the button/.test(badSteps.stderr), `a bad step file should exit 2 naming the line: ${badSteps.code} ${badSteps.stderr}`);
    expect(badStorage.code === 2 && /--storage/.test(badStorage.stderr), `a bad storage file should exit 2: ${badStorage.code} ${badStorage.stderr}`);
  }
} finally { await s.close(); rmSync(tmp, { recursive: true, force: true }); }
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('ok: check.mjs --steps and --storage, act.mjs state=');
