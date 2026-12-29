// Real Chrome integration regressions. Run with TMPDIR pointing to a disposable lab directory.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { execFileSync, spawn } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, sleep } from '../scripts/cdp.mjs';
import { verifyPage } from '../scripts/verify-screens.mjs';
import { requiredStrings, screenSpec, checkStrings, stringProblems } from '../scripts/check-strings.mjs';
const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const temp = mkdtempSync(join(tmpdir(), 'browser-tests-'));
const profiles = () => readdirSync(tmpdir()).filter(p => p.startsWith('claude-cdp-')).sort();
const run = (script, args, env = {}) => new Promise((resolve, reject) => {
  const child = spawn(process.execPath, [script, ...args], { cwd: root, env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
  let output = '';
  child.stdout.on('data', d => output += d); child.stderr.on('data', d => output += d);
  const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error(`Test process timed out: ${output}`)); }, 45000);
  child.on('error', reject); child.on('exit', (code, signal) => { clearTimeout(timer); resolve({ code, signal, output }); });
});
let base, server, hits = {};
const html = '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Control</title><style>body{margin:0;background:white;color:black;font:16px sans-serif}button{width:80px;height:48px}#bottom{margin-top:900px}</style><main>Required text<button>Go</button><div id="bottom">Ending</div></main>';
// One screen with a string in each state the string check tells apart: on the screen, behind a <details>, behind a
// label-driven panel, behind a popover, in the page but behind no control, and a control that leads to another page.
const press = '<!doctype html><title>Press</title><style>.panel{display:none}#t:checked~.panel{display:block}#t{position:absolute;opacity:0}</style><main>Shown text'
  + '<details><summary>More</summary><p>Behind details</p></details>'
  + '<label for="t">Tab two</label><input id="t" type="checkbox"><div class="panel">Behind label</div>'
  + '<button popovertarget="pop">Open sheet</button><div id="pop" popover>Behind popover</div>'
  + '<span hidden>Never reachable</span><a href="/left/screen-2.html" role="button">Leave</a></main>';
test.before(async () => {
  server = createServer((req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    hits[path] = (hits[path] || 0) + 1;
    if (path === '/redirect') { res.writeHead(302, { Location: '/screen-1.html' }); return res.end(); }
    res.writeHead(path.startsWith('/404') ? 404 : 200, { 'Content-Type': 'text/html' });
    res.end(path.startsWith('/press') ? press : path.startsWith('/hidden') ? html.replace('Required text', '<span hidden>Required text</span>') : html);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
test.after(async () => { await new Promise(resolve => server.close(resolve)); rmSync(temp, { recursive: true, force: true }); });
test('real Chrome owns a fresh profile; valid navigation, protocol failures and request timeout remain bounded', async () => {
  const before = profiles();
  const b = await launch({ requestTimeout: 500 });
  try {
    assert.equal(await b.goto(base + '/screen-1.html', 0), null);
    assert.equal(await b.eval('document.title'), 'Control');
    assert.deepEqual(await verifyPage(b), []);
    assert.match(await b.goto(base + '/404/screen-1.html', 0), /HTTP 404/);
    assert.match(await b.goto(base + '/redirect', 0), /unexpected page/);
    assert.match(await b.goto('file:///nonexistent/browser-control.html', 0), /ERR_FILE_NOT_FOUND/);
    await assert.rejects(b.send('NotAProtocol.command'), /wasn't found|not found/);
    const started = Date.now();
    await assert.rejects(b.eval('new Promise(() => {})'), /request timed out/);
    assert.ok(Date.now() - started < 2000);
  } finally { await b.close(); await b.close(); }
  assert.deepEqual(profiles(), before);
});
test('a string spec is a plain list or show and rest lists; anything else is refused', () => {
  const url = base + '/screen-1.html';
  for (const bad of [{}, { 1: [] }, { 1: {} }, { 1: { show: [], rest: [] } }, { 1: { show: 'Required text' } }, { 1: { rest: [''] } }, { 1: 'Required text' }]) assert.throws(() => screenSpec(bad, url), /No valid required/);
  assert.deepEqual(screenSpec({ 1: ['a', 'b'] }, url), { show: [], rest: ['a', 'b'] });
  assert.deepEqual(screenSpec({ 1: { show: ['a'] } }, url), { show: ['a'], rest: [] });
  assert.deepEqual(requiredStrings({ 1: { show: ['a'], rest: ['b'] } }, url), ['a', 'b']);
  assert.throws(() => screenSpec({ 1: ['a'] }, base + '/home.html'), /No valid required/);
});
test('strings: shown passes, one press away passes and names the press, unreachable and missing fail', async () => {
  const url = base + '/press/screen-1.html';
  const b = await launch();
  const check = async spec => { assert.equal(await b.goto(url, 0), null); return checkStrings(b, { 1: spec }, url); };
  try {
    const good = await check({ show: ['Shown text'], rest: ['Behind details', 'Behind label', 'Behind popover'] });
    assert.equal(stringProblems(good), 0, JSON.stringify(good));
    assert.deepEqual(good.behindPress, [{ string: 'Behind details', press: 'More' }, { string: 'Behind label', press: 'Tab two' }, { string: 'Behind popover', press: 'Open sheet' }]);
    // the control that leads to another page was not pressed
    assert.equal(await b.eval('location.pathname'), '/press/screen-1.html');
    const bad = await check({ show: ['Shown text', 'Behind details'], rest: ['Never reachable', 'Absent string'] });
    assert.deepEqual(bad.notShown, ['Behind details']);       // a "show" string may not wait behind a press
    assert.deepEqual(bad.unreachable, ['Never reachable']);   // in the page, behind no control
    assert.deepEqual(bad.missing, ['Absent string']);
    assert.deepEqual(bad.behindPress, []);
    assert.equal(stringProblems(bad), 3);
    // the old form, a plain list: every string may be shown or one press away
    const plain = await check(['Shown text', 'Behind details', 'Never reachable']);
    assert.deepEqual(plain.notShown, []); assert.deepEqual(plain.missing, []);
    assert.deepEqual(plain.behindPress, [{ string: 'Behind details', press: 'More' }]);
    assert.deepEqual(plain.unreachable, ['Never reachable']);
    // a press that only shows text after another press does not count: the panel's own button was not on the first view
    assert.equal(await b.goto(url, 0), null);
    await b.eval(`document.querySelector('.panel').innerHTML = '<details><summary>Deeper</summary>Two presses away</details>'`);
    const deep = await checkStrings(b, { 1: ['Two presses away'] }, url);
    assert.deepEqual(deep.unreachable, ['Two presses away']);
  } finally { await b.close(); }
});
test('strings in form controls: a displayed value or placeholder counts, a hidden or secret one does not', async () => {
  const b = await launch();
  try {
    assert.equal(await b.goto(base + '/hidden/screen-1.html', 0), null);
    const hidden = await checkStrings(b, { 1: ['Required text'] }, base + '/hidden/screen-1.html');
    assert.deepEqual(hidden.unreachable, ['Required text']); assert.equal(stringProblems(hidden), 1);
    assert.equal(await b.goto(base + '/screen-1.html', 0), null);
    const visible = await checkStrings(b, { 1: ['Required text'] }, base + '/screen-1.html');
    assert.equal(stringProblems(visible), 0); assert.deepEqual(visible.behindPress, []);
    await b.eval(`document.body.innerHTML = '<input value="09 Nov 16:00"><input placeholder="Find work"><input value="Chosen" placeholder="Unused placeholder"><textarea>Notes</textarea><select><option selected>Open</option></select><input style="display:none" value="Hidden control"><input type="hidden" value="Hidden type"><input type="password" value="Secret"><input type="checkbox" value="Checkbox value"><input type="button" placeholder="Not displayed">'`);
    const controls = await checkStrings(b, { 1: ['09 Nov 16:00', 'Find work', 'Chosen', 'Notes', 'Open', 'Hidden control', 'Hidden type', 'Secret', 'Checkbox value', 'Unused placeholder', 'Not displayed'] }, base + '/screen-1.html');
    assert.deepEqual(controls.unreachable, ['Hidden control']);
    assert.deepEqual(controls.missing, ['Hidden type', 'Secret', 'Checkbox value', 'Unused placeholder', 'Not displayed']);
  } finally { await b.close(); }
});
test('page batch reuses one visit and rejects missing selector without a PNG; positional CLI still works', async () => {
  const jobs = join(temp, 'pages.json');
  const out = n => join(temp, `${n}.png`);
  writeFileSync(jobs, JSON.stringify([{ url: base + '/page', out: out('first'), settle: 0 }, { url: base + '/page', out: out('second'), selector: '#bottom', settle: 0 }, { url: base + '/page', out: out('missing'), selector: '#absent', settle: 0 }]));
  const before = hits['/page'] || 0;
  const result = await run('scripts/page-shot.mjs', ['--batch', jobs]);
  assert.equal(result.code, 1, result.output); assert.match(result.output, /Requested selector not found/);
  assert.ok(existsSync(out('first')) && existsSync(out('second'))); assert.equal(existsSync(out('missing')), false);
  assert.equal(hits['/page'] - before, 1);
  const positional = await run('scripts/page-shot.mjs', [base + '/positional', out('positional'), '800', '900', '--settle', '0']);
  assert.equal(positional.code, 0, positional.output); assert.ok(existsSync(out('positional')));
});
test('a tile capture clips to its element below the fold and hides its name block, keeping the space', async () => {
  const dir = join(temp, 'tile'); mkdirSync(dir, { recursive: true });
  const tile = (name) => `<!doctype html><body style="margin:0;background:#fff"><div style="height:2600px"></div><div class="r1-v01 board" style="width:600px;height:300px;background:rgb(10,200,30)">${name}<div style="height:40px;background:#000"></div></div></body>`;
  writeFileSync(join(dir, 'named.html'), tile('<div data-distance-hide style="height:60px;background:rgb(220,0,0)">V01 near</div>'));
  writeFileSync(join(dir, 'blank.html'), tile('<div style="height:60px"></div>'));
  const job = (page, out, hide) => ({ url: `file://${join(dir, page)}`, out: join(dir, out), width: 1200, height: 900, selector: '.r1-v01', clip: true, settle: 0, ...(hide ? { hide: '[data-distance-hide]' } : {}) });
  writeFileSync(join(dir, 'jobs.json'), JSON.stringify([job('named.html', 'hidden.png', true), job('blank.html', 'blank.png'), job('named.html', 'shown.png')]));
  const result = await run('scripts/page-shot.mjs', ['--batch', join(dir, 'jobs.json')]);
  assert.equal(result.code, 0, result.output);
  const size = (f) => { const b = readFileSync(join(dir, f)); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
  assert.deepEqual(size('hidden.png'), [600, 300], 'the capture is the tile alone, though it sits below the first viewport');
  assert.deepEqual(readFileSync(join(dir, 'hidden.png')), readFileSync(join(dir, 'blank.png')), 'the name block is invisible and its space kept');
  assert.notDeepEqual(readFileSync(join(dir, 'shown.png')), readFileSync(join(dir, 'blank.png')));
  writeFileSync(join(dir, 'bad.json'), JSON.stringify([{ url: `file://${join(dir, 'named.html')}`, out: join(dir, 'x.png'), clip: true }]));
  const bad = await run('scripts/page-shot.mjs', ['--batch', join(dir, 'bad.json')]);
  assert.notEqual(bad.code, 0); assert.match(bad.output, /clip needs a selector/);
});
test('screen-shot.mjs refuses a mistyped flag instead of skipping its check', async () => {
  for (const flag of ['--string', '--verfy']) {
    const result = await run('scripts/screen-shot.mjs', [base + '/screen-1.html', join(temp, 'typo'), flag]);
    assert.equal(result.code, 2, result.output); assert.match(result.output, new RegExp(`unknown option ${flag}`));
  }
});
test('screen batch captures and checks on one visit each; invalid spec and HTTP errors fail without PNGs', async () => {
  const jobs = join(temp, 'screens.json'), strings = join(temp, 'strings.json');
  const prefix = n => join(temp, n);
  writeFileSync(strings, JSON.stringify({ 1: ['Required text'] }));
  writeFileSync(jobs, JSON.stringify([
    { url: base + '/batch/screen-1.html', prefix: prefix('valid') },
    { url: base + '/desktop/screen-1.html', prefix: prefix('desktop'), width: 1280, height: 900 },
    { url: base + '/hidden/screen-1.html', prefix: prefix('hidden') },
    { url: base + '/404/screen-1.html', prefix: prefix('404') },
    { url: base + '/batch/screen-2.html', prefix: prefix('nospec') },
  ]));
  const before = hits['/batch/screen-1.html'] || 0;
  const result = await run('scripts/screen-shot.mjs', ['--batch', jobs, '--strings', strings, '--verify']);
  assert.equal(result.code, 1, result.output);
  assert.ok(existsSync(prefix('valid-top.png')) && existsSync(prefix('valid-scrolled.png')));
  const png = readFileSync(prefix('valid-top.png'));
  assert.equal(png.readUInt32BE(16), 780); assert.equal(png.readUInt32BE(20), 1688);
  assert.notDeepEqual(png, readFileSync(prefix('valid-scrolled.png')));
  assert.match(result.output, /"problems": \[\]/);
  const desktop = readFileSync(prefix('desktop-top.png'));
  assert.equal(desktop.readUInt32BE(16), 2560); assert.equal(desktop.readUInt32BE(20), 1800);
  assert.match(result.output, /"unreachable": \[\s*"Required text"/); assert.match(result.output, /HTTP 404/); assert.match(result.output, /No valid required string spec/);
  assert.equal(existsSync(prefix('404-top.png')), false); assert.equal(existsSync(prefix('nospec-top.png')), false);
  assert.equal(hits['/batch/screen-1.html'] - before, 1);
  const desktopResult = await run('scripts/screen-shot.mjs', [base + '/desktopcontrol/screen-1.html', prefix('desktopcli'), '--width', '1280', '--height', '900', '--desktop', '--dpr', '1', '--verify', '--strings', strings]);
  assert.equal(desktopResult.code, 0, desktopResult.output);
  const desktopCLI = readFileSync(prefix('desktopcli-top.png'));
  assert.equal(desktopCLI.readUInt32BE(16), 1280); assert.equal(desktopCLI.readUInt32BE(20), 900);
  // show and rest through the capture: a string one press away passes, and a "show" string behind a press fails
  const split = join(temp, 'split.json');
  writeFileSync(split, JSON.stringify({ 1: { show: ['Shown text'], rest: ['Behind details'] } }));
  const pressed = await run('scripts/screen-shot.mjs', [base + '/press/screen-1.html', prefix('press'), '--strings', split]);
  assert.equal(pressed.code, 0, pressed.output); assert.match(pressed.output, /"press": "More"/); assert.ok(existsSync(prefix('press-top.png')));
  writeFileSync(split, JSON.stringify({ 1: { show: ['Behind details'] } }));
  const notShown = await run('scripts/screen-shot.mjs', [base + '/press/screen-1.html', prefix('notshown'), '--strings', split]);
  assert.equal(notShown.code, 1, notShown.output); assert.match(notShown.output, /"notShown": \[\s*"Behind details"/);
  const cli = await run('scripts/check-strings.mjs', [split, base + '/press/screen-1.html']);
  assert.equal(cli.code, 1, cli.output); assert.match(cli.output, /"notShown":\["Behind details"\]/);
  const audit = await run('scripts/screen-shot.mjs', [base + '/batch/screen-1.html', prefix('audit'), '--audit']);
  assert.equal(audit.code, 2, audit.output); assert.match(audit.output, /check\.mjs/); assert.equal(existsSync(prefix('audit-top.png')), false);
});
test('failed binary startup cleans its owned profile', async () => {
  const before = profiles();
  const script = join(temp, 'bad-launch.mjs');
  writeFileSync(script, `import {launch} from ${JSON.stringify(new URL('../scripts/cdp.mjs', import.meta.url).href)}; await launch({timeout:300});`);
  const result = await run(script, [], { CHROME_PATH: join(temp, 'missing-chrome') });
  assert.notEqual(result.code, 0); assert.match(result.output, /ENOENT/); assert.deepEqual(profiles(), before);
});
test('SIGTERM removes only owned browser/profile while unrelated Chrome survives', async () => {
  const unrelated = await launch();
  const before = profiles();
  const script = join(temp, 'interrupt.mjs');
  writeFileSync(script, `import {launch} from ${JSON.stringify(new URL('../scripts/cdp.mjs', import.meta.url).href)}; const b=await launch(); console.log('READY'); setInterval(()=>{},1000);`);
  const child = spawn(process.execPath, [script], { stdio: ['ignore', 'pipe', 'pipe'] });
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Interruption child did not start')), 15000);
      child.stdout.on('data', d => { if (String(d).includes('READY')) { clearTimeout(timer); resolve(); } });
      child.on('error', reject);
    });
    assert.equal(profiles().length, before.length + 1);
    const exited = new Promise(resolve => child.once('exit', resolve));
    child.kill('SIGTERM'); await exited;
    assert.deepEqual(profiles(), before);
    assert.equal(await unrelated.goto(base + '/survivor', 0), null);
    assert.equal(await unrelated.eval('document.title'), 'Control');
  } finally { child.kill('SIGKILL'); await unrelated.close(); }
});

test('stalled startup and websocket connect time out and reap only their owned fake browser', async () => {
  const before = profiles();
  const executable = join(temp, 'fake-chrome.mjs'), pidFile = join(temp, 'fake.pid'), runner = join(temp, 'bounded.mjs');
  writeFileSync(executable, `#!${process.execPath}
import {createServer} from 'node:http';
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
writeFileSync(process.env.FAKE_PID, String(process.pid));
if(process.env.FAKE_MODE==='startup') setInterval(()=>{},1000);
else {
 const profile=process.argv.find(a=>a.startsWith('--user-data-dir=')).split('=').slice(1).join('=');
 const server=createServer((req,res)=>{
  const endpoint='ws://127.0.0.1:'+server.address().port;
  res.setHeader('Content-Type','application/json');
  res.end(JSON.stringify(req.url==='/json/version'?{webSocketDebuggerUrl:endpoint+'/devtools/browser/fake'}:[{type:'page',url:'about:blank',webSocketDebuggerUrl:endpoint+'/devtools/page/fake'}]));
 });
 server.on('upgrade',()=>{});
 server.listen(0,'127.0.0.1',()=>writeFileSync(join(profile,'DevToolsActivePort'),server.address().port+${JSON.stringify('\n/devtools/browser/fake')}));
}
`);
  chmodSync(executable, 0o755);
  writeFileSync(runner, `import {launch} from ${JSON.stringify(new URL('../scripts/cdp.mjs', import.meta.url).href)}; await launch({timeout:500});`);
  for (const mode of ['startup', 'connect']) {
    const start = Date.now();
    const result = await run(runner, [], { CHROME_PATH: executable, FAKE_MODE: mode, FAKE_PID: pidFile });
    assert.notEqual(result.code, 0, result.output);
    assert.match(result.output, mode === 'connect' ? /connection timed out/ : /endpoint timed out/);
    assert.ok(Date.now() - start < 3000, result.output);
    const pid = Number(readFileSync(pidFile, 'utf8'));
    assert.throws(() => process.kill(pid, 0), /ESRCH/);
    assert.deepEqual(profiles(), before);
  }
});

test('shutdown failures retain owned evidence, report failure, and permit bounded cleanup retry', async () => {
  const before = profiles(), script = join(temp, 'cleanup-fault.mjs');
  writeFileSync(script, `
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {syncBuiltinESMExports} from 'node:module';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {launch} from ${JSON.stringify(new URL('../scripts/cdp.mjs', import.meta.url).href)};
const before=new Set(fs.readdirSync(tmpdir()));
const b=await launch();
const profile=join(tmpdir(),fs.readdirSync(tmpdir()).find(p=>p.startsWith('claude-cdp-')&&!before.has(p)));
const kill=process.kill, remove=fs.rmSync;
const mode=process.env.CLEANUP_FAULT;
try {
 process.kill=(pid,signal)=>{
  if(pid<0 && mode==='denied') throw Object.assign(new Error('injected kill denial'),{code:'EPERM'});
  if(pid<0 && signal==='SIGKILL' && mode==='unobserved') return true;
  return kill(pid,signal);
 };
 if(mode==='remove') {
  fs.rmSync=(path,...args)=>{if(path===profile) throw Object.assign(new Error('injected remove denial'),{code:'EACCES'}); return remove(path,...args);};
  syncBuiltinESMExports();
 }
 const started=Date.now();
 await assert.rejects(b.close(),/Owned browser cleanup failed/);
 assert.ok(Date.now()-started<2500);
 assert.ok(fs.existsSync(profile),'uncertain cleanup must retain profile');
 assert.equal(process.exitCode,1,'cleanup failure must not produce successful exit');
 console.log('retained and reported '+mode);
} finally {
 process.kill=kill; fs.rmSync=remove; syncBuiltinESMExports();
 await b.close();
 assert.equal(fs.existsSync(profile),false);
 console.log('retry reaped owned resources');
}
`);
  for (const mode of ['denied', 'unobserved', 'remove']) {
    const result = await run(script, [], { CLEANUP_FAULT: mode });
    assert.equal(result.code, 1, result.output);
    assert.match(result.output, new RegExp('retained and reported ' + mode));
    assert.match(result.output, /retry reaped owned resources/);
    assert.deepEqual(profiles(), before);
  }
});

// A solid-colour PNG, so the distance fixtures need no image library.
const png = (width, height, [r, g, b]) => {
  const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (buf) => { let c = 0xffffffff; for (const x of buf) c = crcTable[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const body = Buffer.concat([Buffer.from(type), data]); const sum = Buffer.alloc(4); sum.writeUInt32BE(crc(body)); return Buffer.concat([len, body, sum]); };
  const header = Buffer.alloc(13); header.writeUInt32BE(width, 0); header.writeUInt32BE(height, 4); header[8] = 8; header[9] = 2;
  const row = Buffer.concat([Buffer.from([0]), Buffer.from(Array.from({ length: width }, () => [r, g, b]).flat())]);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', header), chunk('IDAT', deflateSync(Buffer.concat(Array(height).fill(row)))), chunk('IEND', Buffer.alloc(0))]);
};
test('distance sheets: four fixture images give lineups, a key that maps every letter and empty answers', async () => {
  const dir = join(temp, 'distance'), out = join(dir, 'out');
  mkdirSync(dir, { recursive: true });
  const colours = { '01': [200, 40, 40], '02': [40, 160, 60], '03': [40, 60, 200], probe: [120, 120, 120] };
  const items = Object.entries(colours).map(([id, c], i) => {
    writeFileSync(join(dir, `mask-${id}.png`), png(39, 84, c)); writeFileSync(join(dir, `tile-${id}.png`), png(60, 40, c.map((x) => 255 - x)));
    return { id, slot: id === 'probe' ? undefined : ['standard', 'near', 'far'][i], structure: join(dir, `mask-${id}.png`), style: join(dir, `tile-${id}.png`) };
  });
  writeFileSync(join(dir, 'items.json'), JSON.stringify(items));
  const before = profiles();
  const result = await run('scripts/distance.mjs', ['sheets', '--items', join(dir, 'items.json'), '--out', out, '--seed', 'fixture']);
  assert.equal(result.code, 0, result.output);
  assert.deepEqual(profiles(), before);
  const key = JSON.parse(readFileSync(join(out, 'key.json'), 'utf8'));
  assert.equal(key.seed, 'fixture');
  assert.equal(key.sheets.length, 12); // 3 directions × 2 passes × 2 shuffles; the probe is never a reference
  for (const pass of ['structure', 'style']) assert.deepEqual(readdirSync(join(out, pass)).sort(), Array.from({ length: 6 }, (_, k) => `s${String(k + 1).padStart(2, '0')}.png`));
  for (const sheet of key.sheets) {
    assert.ok(existsSync(join(out, sheet.file)));
    assert.deepEqual(Object.keys(sheet.letters), ['A', 'B', 'C']);
    assert.deepEqual(Object.values(sheet.letters).sort(), Object.keys(colours).filter((id) => id !== sheet.ref).sort());
    assert.notEqual(sheet.ref, 'probe');
    assert.equal(readFileSync(join(out, sheet.file)).readUInt32BE(0), 0x89504e47);
  }
  for (const pass of ['structure', 'style']) for (const ref of ['01', '02', '03']) {
    const pair = key.sheets.filter((s) => s.pass === pass && s.ref === ref);
    assert.deepEqual(pair.map((s) => s.shuffle).sort(), [1, 2]);
    assert.notDeepEqual(Object.values(pair[0].letters), Object.values(pair[1].letters));
  }
  const answers = JSON.parse(readFileSync(join(out, 'answers.json'), 'utf8'));
  assert.deepEqual(Object.keys(answers).sort(), key.sheets.map((s) => s.file).sort());
  assert.ok(Object.values(answers).every((a) => Array.isArray(a) && !a.length));
  // the same seed rebuilds the same lineups
  const again = await run('scripts/distance.mjs', ['sheets', '--items', join(dir, 'items.json'), '--out', join(dir, 'again'), '--seed', 'fixture']);
  assert.equal(again.code, 0, again.output);
  assert.deepEqual(JSON.parse(readFileSync(join(dir, 'again', 'key.json'), 'utf8')).sheets, key.sheets);
  // an unanswered round is incomplete, not clean
  const tally = await run('scripts/distance.mjs', ['tally', '--dir', out]);
  assert.equal(tally.code, 1, tally.output); assert.match(tally.output, /0 of 12 sheets answered/);
});
test('distance sheets --from-check reads masks from a check report, tiles from a folder and finds the probe', async () => {
  const dir = join(temp, 'fromcheck'), tiles = join(dir, 'tiles');
  mkdirSync(tiles, { recursive: true });
  const pages = ['01', '02', '03', 'probe'].map((id, i) => {
    const pageDir = join(dir, 'check', `0${i + 1}-screen-1`);
    mkdirSync(pageDir, { recursive: true });
    writeFileSync(join(pageDir, 'mask-390.png'), png(39, 84, [i * 60, 80, 80])); writeFileSync(join(pageDir, 'first-390.png'), png(39, 84, [80, i * 60, 80]));
    if (id !== 'probe') writeFileSync(join(tiles, `v${id}.png`), png(60, 40, [80, 80, i * 60]));
    const url = id === 'probe' ? `file://${dir}/probe/screen-1.html` : `file://${dir}/round-01/v${id}/screen-1.html`;
    return { url, dir: pageDir, widths: { 390: {} } };
  });
  pages.push({ url: `file://${dir}/round-01/cover.html`, dir: join(dir, 'check', '05-cover'), widths: { 390: {} } });
  writeFileSync(join(dir, 'report.json'), JSON.stringify({ out: join(dir, 'check'), pages }));
  const out = join(dir, 'out');
  const result = await run('scripts/distance.mjs', ['sheets', '--from-check', join(dir, 'report.json'), '--match', 'v(\\d+)/screen-1', '--tiles', tiles, '--out', out, '--seed', 'check']);
  assert.equal(result.code, 0, result.output);
  const items = JSON.parse(readFileSync(join(out, 'items.json'), 'utf8'));
  assert.deepEqual(items.map((i) => i.id), ['01', '02', '03', 'probe']);
  assert.match(items.find((i) => i.id === 'probe').style, /first-390\.png$/);
  assert.match(items.find((i) => i.id === '02').style, /v02\.png$/);
  assert.equal(JSON.parse(readFileSync(join(out, 'key.json'), 'utf8')).sheets.length, 12);
  rmSync(join(tiles, 'v03.png'));
  const missing = await run('scripts/distance.mjs', ['sheets', '--from-check', join(dir, 'report.json'), '--match', 'v(\\d+)/screen-1', '--tiles', tiles, '--out', join(dir, 'out2')]);
  assert.equal(missing.code, 2, missing.output); assert.match(missing.output, /no tile for 03/);
});

test('distance sheets --round names the probe by round.json, not by its file name, and fills the slots', async () => {
  const dir = join(temp, 'fromround'), tiles = join(dir, 'tiles');
  mkdirSync(tiles, { recursive: true });
  const pages = ['01', '02', '03', 'default'].map((id, i) => {
    const pageDir = join(dir, 'check', `0${i + 1}-screen-2`);
    mkdirSync(pageDir, { recursive: true });
    writeFileSync(join(pageDir, 'mask-390.png'), png(39, 84, [i * 60, 80, 80])); writeFileSync(join(pageDir, 'first-390.png'), png(39, 84, [80, i * 60, 80]));
    writeFileSync(join(tiles, id === 'default' ? 'probe.png' : `v${id}.png`), png(60, 40, [80, 80, i * 60]));
    const url = id === 'default' ? `file://${dir}/round-1/default-screen.html` : `file://${dir}/out/round-01/v${id}/screen-2.html`;
    return { url, dir: pageDir, widths: { 390: {} } };
  });
  writeFileSync(join(dir, 'report.json'), JSON.stringify({ out: join(dir, 'check'), pages }));
  const round = join(dir, 'round.json');
  writeFileSync(round, JSON.stringify({ out: join(dir, 'out'), round: 1, variants: { '01': 'A', '02': 'B', '03': 'C' }, slots: { '01': 'standard', '02': 'near', '03': 'far' }, screens: [['2', 'Today', 'compare-today']], probe: { screen: join(dir, 'round-1/default-screen.html'), tile: join(dir, 'round-1/default-tile.html') } }));
  const out = join(dir, 'out-sheets');
  const result = await run('scripts/distance.mjs', ['sheets', '--from-check', join(dir, 'report.json'), '--round', round, '--match', 'v(\\d+)/screen-2', '--tiles', tiles, '--out', out, '--seed', 'round']);
  assert.equal(result.code, 0, result.output);
  assert.match(result.output, /3 directions and the probe/);
  const items = JSON.parse(readFileSync(join(out, 'items.json'), 'utf8'));
  assert.deepEqual(items.map((i) => [i.id, i.slot ?? null]), [['01', 'standard'], ['02', 'near'], ['03', 'far'], ['probe', null]]);
  assert.match(items.find((i) => i.id === 'probe').style, /probe\.png$/, 'the probe is judged on its tile, like every candidate');
  // the probe declared in round.json but missing from the check is an error, not a silent "no probe"
  writeFileSync(join(dir, 'report.json'), JSON.stringify({ out: join(dir, 'check'), pages: pages.slice(0, 3) }));
  const missing = await run('scripts/distance.mjs', ['sheets', '--from-check', join(dir, 'report.json'), '--round', round, '--match', 'v(\\d+)/screen-2', '--out', join(dir, 'out2')]);
  assert.equal(missing.code, 2, missing.output); assert.match(missing.output, /declares the probe/);
});

// The standalone round page over file://: phones load near the viewport, not all at once, and a link in the overview lands
// on its section. Sections are shorter than a viewport-height guess, as real ones are.
const pageOut = join(temp, 'page', 'out');
const pageIds = Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(2, '0'));
const pageScreens = [['1', 'Home', 'compare-home'], ['2', 'Today', 'compare-today'], ['3', 'Done', 'compare-done']];
test.before(() => {
  for (const v of pageIds) {
    const dir = join(pageOut, 'round-01', `v${v}`);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'head.html'), '');
    writeFileSync(join(dir, 'style.css'), `.r1-v${v}.board { height: 240px; background: #ddd; }`);
    writeFileSync(join(dir, 'board.html'), `<div class="mb-board r1-v${v} board" style="width:1286px">V${v}</div>`);
    for (const [n, name] of pageScreens) {
      writeFileSync(join(dir, `screen-${n}.html`), `<!doctype html><title>R1 V${v} · ${name}</title><body class="r1-v${v}" style="margin:0">${name}<script src="../../assets/phone.js"></script></body>`);
    }
  }
  const config = join(temp, 'page', 'round.json');
  writeFileSync(config, JSON.stringify({ out: pageOut, round: 1, variants: Object.fromEntries(pageIds.map(v => [v, `Direction ${v}`])), screens: pageScreens }));
  execFileSync('python3', [join(root, 'scripts/assemble-standalone.py'), config]);
});
const loaded = b => b.eval(`[...document.querySelectorAll('iframe')].filter(f => f.getAttribute('src')).length`);
const total = b => b.eval(`document.querySelectorAll('iframe').length`);
const sectionLoaded = (b, i) => b.eval(`[...document.querySelectorAll('.mb-section')].at(${i}).querySelectorAll('iframe:not([src])').length === 0`);
// the section whose box covers the line just under the sticky header
const sectionInView = b => b.eval(`[...document.querySelectorAll('.mb-section')].find(s => { const r = s.getBoundingClientRect(); return r.top <= 140 && r.bottom > 140; })?.id ?? null`);
test('30 screens over file:// load near the viewport, and a late link in the overview shows its own section', async () => {
  const page = join(pageOut, 'round-01', 'index.html');
  const b = await launch({ width: 1440, height: 900 });
  try {
    assert.equal(await b.goto('file://' + page, 1000), null);
    assert.equal(await total(b), 60, 'ten directions of three screens, plus three compare strips');
    const atLoad = await loaded(b);
    assert.ok(atLoad > 0 && atLoad < 30, `${atLoad} of 60 phones had src at load`);
    assert.equal(await sectionLoaded(b, -1), false);
    await b.eval(`[...document.querySelectorAll('.mb-section')].at(-1).scrollIntoView({ block: 'start', behavior: 'instant' })`);
    await sleep(800);
    assert.equal(await sectionLoaded(b, -1), true, 'the last section loads after scrolling to it');
    for (const v of ['08', '05']) {
      // a fresh load each time: nothing below the overview has been laid out yet, as when the owner opens the page
      assert.equal(await b.goto('file://' + page, 500), null);
      await b.eval(`document.querySelector('.rd-over h3 a[href="#r1-v${v}"]').click()`);
      await sleep(2500);
      assert.equal(await sectionInView(b), `r1-v${v}`, `the V${v} link shows V${v}`);
      assert.equal(await b.eval(`document.querySelectorAll('#r1-v${v} iframe:not([src])').length`), 0, 'the jumped-to section loads');
    }
  } finally { await b.close(); }
});
test('the page needs its script: moodboard.js is linked and sets src from data-src', () => {
  const page = readFileSync(join(pageOut, 'round-01', 'index.html'), 'utf8');
  assert.match(page, /<script src="\.\.\/assets\/moodboard\.js"><\/script>/);
  assert.doesNotMatch(page, /<iframe src=/);
  assert.match(readFileSync(join(pageOut, 'assets', 'moodboard.js'), 'utf8'), /dataset\.src/);
});
