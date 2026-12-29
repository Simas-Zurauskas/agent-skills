// The studio's commands on small inputs (run by tests/run.mjs).
// Runs offline. What this machine cannot run is skipped, and the skip is printed with its reason.
import { execFile, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cacheDir } from '../scripts/studio/lib/cli.mjs';
import { plain } from '../scripts/studio/lib/text.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), studio = join(root, 'scripts', 'studio');
const tmp = mkdtempSync(join(tmpdir(), 'ui-craft-studio-')), out = (name) => join(tmp, name);
const errors = [], skipped = [];
let passed = 0;

const run = (program, args) => new Promise((ok) => execFile(program, args, { cwd: studio, encoding: 'utf8', maxBuffer: 64 << 20, timeout: 240000 }, (e, stdout, stderr) => ok({ code: e ? e.code ?? 1 : 0, text: stdout + stderr })));
const node = (command, ...args) => run('node', [join(studio, command), ...args.map(String)]);
const has = (program) => !spawnSync(program, ['-version'], { stdio: 'ignore' }).error;
const expect = (ok, what, detail = '') => { if (ok) passed++; else errors.push(`${what}${detail ? `: ${detail.trim().slice(-300)}` : ''}`); };
const made = (what, result, ...files) => expect(result.code === 0 && files.every((f) => existsSync(f) && statSync(f).size > 100), what, result.text);
const size = (folder) => readdirSync(folder, { withFileTypes: true }).reduce((sum, f) => sum + (f.isDirectory() ? size(join(folder, f.name)) : statSync(join(folder, f.name)).size), 0);

// A page with three known colours, a line of text that passes and one that fails, and one animation.
writeFileSync(out('page.html'), `<!doctype html><title>Test</title><style>body{margin:0;height:300px;background:linear-gradient(90deg,#12343b 60%,#e0a458 60% 85%,#f4efe3 85%)}
  p{margin:0;padding:20px;font:20px sans-serif;color:#fff}.weak{color:#1d4048}i{display:block;width:40px;height:40px;background:#fff;animation:go 1s linear both}@keyframes go{to{transform:translateX(200px)}}</style>
  <p class="good">Clear</p><p class="weak">Faint</p><i></i><script>window.frame=(t)=>{document.querySelector('i').style.marginLeft=t*100+'px'}</script>`);

try {
  const commands = readdirSync(studio).filter((f) => f.endsWith('.mjs'));
  const helps = await Promise.all(commands.map((f) => node(f, '--help')));
  helps.forEach((r, i) => expect(r.code === 0 && r.text.includes(commands[i]), `${commands[i]} --help`, r.text));

  made('screen.mjs', await node('screen.mjs', out('page.html'), out('page.png'), 400, 300, 1), out('page.png'));
  made('screen.mjs, a .webp', await node('screen.mjs', out('page.html'), out('page.webp'), 400, 300), out('page.webp'));
  const palette = await node('palette.mjs', out('page.png'), '--json');
  expect(palette.code === 0 && (() => { try { return JSON.parse(palette.text); } catch { return false; } })(), 'palette.mjs --json gives JSON', palette.text);
  expect((await node('contrast.mjs', out('page.html'), '.good')).code === 0, 'contrast.mjs passes white on dark teal');
  expect((await node('contrast.mjs', out('page.html'), '.weak')).code === 1, 'contrast.mjs fails dark teal on dark teal');
  expect((await node('contrast.mjs', out('page.html'), '.absent')).code === 1, 'contrast.mjs fails when nothing matches');
  const spring = await node('spring.mjs', '--duration', '.45', '--bounce', '0');
  expect(/linear\(0,.*1\)/.test(spring.text), 'spring.mjs prints a linear() curve', spring.text);
  made('frames.mjs', await node('frames.mjs', out('page.html'), out('f-'), 400, 300, '0,500', '--sheet', out('sheet.png')), out('sheet.png'));
  made('seq.mjs', await node('seq.mjs', out('page.html'), out('seq'), 3, 300, 70), out('seq/00.webp'), out('seq/02.webp'));
  made('air.mjs', await node('air.mjs', 'scenes/dawn.frag', out('air.png'), '--w', 240, '--h', 150, '--aa', 1), out('air.png'));
  made('film.mjs, a still', await node('film.mjs', 'scenes/white.js', out('film.png'), '--w', 320, '--h', 180), out('film.png'));

  if (has('ffmpeg')) made('film.mjs, a film', await node('film.mjs', 'scenes/white.js', out('film.mp4'), '--w', 320, '--h', 180, '--fps', 4), out('film.mp4'));
  else skipped.push('film.mjs, a film: ffmpeg is not installed');

  if (existsSync(cacheDir()) && readdirSync(cacheDir()).some((f) => f.startsWith('depth-'))) {
    made('depth.mjs', await node('depth.mjs', out('film.png'), out('depth.png')), out('depth.png'));
    made('matte.mjs', await node('matte.mjs', out('film.png'), out('depth.png'), out('matte.png'), '.4', '.6'), out('matte.png'));
  } else skipped.push('depth.mjs, matte.mjs: the depth model is not downloaded');

  if (!has('uv')) skipped.push('stage.py, grade.py: uv is not installed');
  else {
    // --offline: a test must not start a download of 255 MB.
    const uv = (...args) => run('uv', ['run', '--offline', ...args.map(String)]);
    if ((await uv('stage.py', '--help')).code) skipped.push("stage.py: Blender's package is not downloaded");
    else made('stage.py', await uv('stage.py', 'scenes/object.py', out('stage.png'), '--w', 160, '--h', 100, '--samples', 4, '--cpu'), out('stage.png'));
    if ((await uv('grade.py', '--help')).code) skipped.push('grade.py: numpy is not downloaded');
    else if (!has('ffmpeg')) skipped.push('grade.py: ffmpeg is not installed');
    else made('grade.py', await uv('grade.py', out('film.png'), out('grade.png'), '--dark', '#0f2a30', '--mid', '#6f8f90', '--light', '#eef0ea'), out('grade.png'));
  }
  skipped.push('commons.mjs, a search: needs the network');
  for (const [html, text] of [
    ['<a href="/wiki/User:A">Food &amp;amp; Health</a>', 'Food & Health'], ['Food &amp; Health', 'Food & Health'],
    ['Ren&eacute;e &#381;ydr&#x117;', 'Ren\u00e9e \u017dydr\u0117'], ['&lt;b&gt;Ann&lt;/b&gt;&nbsp; O&#039;Neil', "Ann O'Neil"],
    ['AT&T, R&D; &unknown; &#0;', 'AT&T, R&D; &unknown; &#0;'], [undefined, ''],
  ]) expect(plain(html) === text, `commons.mjs reads ${html} as ${text}`, plain(html));

  // The keys act.mjs sends reach a native slider: a page step each way, and both ends.
  writeFileSync(out('keys.html'), '<!doctype html><title>Keys</title><input type="range" min="0" max="100" value="50" aria-label="Amount">');
  const value = 'eval=document.querySelector("input").value';
  const keys = await run('node', [join(root, 'scripts', 'act.mjs'), out('keys.html'), 'eval=document.querySelector("input").focus()', 'key=PageUp', value, 'key=PageDown', value, 'key=End', value, 'key=Home', value]);
  const read = keys.text.split('\n').filter((line) => /^"?\d+"?$/.test(line.trim())).map((line) => Number(line.replace(/"/g, '')));
  expect(keys.code === 0 && read.length === 4 && read[0] > 50 && read[1] === 50 && read[2] === 100 && read[3] === 0, 'act.mjs sends PageUp, PageDown, End and Home', keys.text);

  expect(size(studio) < 1.5e6, 'the studio stays under 1.5 MB', `${Math.round(size(studio) / 1000)} KB`);
} catch (e) { errors.push(e.stack || String(e)); } finally { rmSync(tmp, { recursive: true, force: true }); }

for (const s of skipped) console.log(`skipped  ${s}`);
for (const e of errors) console.log(`FAILED   ${e}`);
console.log(`studio: ${passed} passed, ${errors.length} failed, ${skipped.length} skipped`);
process.exit(errors.length ? 1 : 0);
