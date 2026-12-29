// node act.mjs <url-or-file> [--width 1440] [--height 900] [--steps FILE] <step> [<step> ...]
// Operates a page so states that need interaction can be seen and checked. Steps run in order:
//   click=SELECTOR        real mouse click on the element's centre
//   type=SELECTOR::TEXT   click the field, replace its content with TEXT
//   key=Enter             Enter, Tab, Shift+Tab, Escape, Space, Backspace, ArrowUp/Down/Left/Right,
//                         PageUp, PageDown, Home, End
//   hover=SELECTOR        move the pointer over it
//   scroll=SELECTOR       scroll it into view        wait=MS   pause
//   shot=PATH.png         screenshot of the viewport full=PATH.png  whole page
//   zoom=SELECTOR::PATH.png   the element alone at 3x, for checking glyphs, diacritics and fine detail
//   text=SELECTOR         print its visible text      eval=JS   print the result of an expression
//   focus                 print what has keyboard focus
//   state=PATH.json       save the browser's cookies and this origin's localStorage, for check.mjs --storage
// --steps FILE reads steps from a file, one per line (blank lines and lines starting with # are skipped), before
// any given on the command line. check.mjs --steps takes the same file. To check a signed-in screen, sign in once
// and save the state (keep the file out of the repository: it holds a live session):
//   signin.steps:  type=#email::test@example.com
//                  type=#password::not-a-real-password
//                  click=button[type=submit]
//                  wait=1500
//                  state=auth.json
//   node act.mjs http://localhost:3000/login --steps signin.steps
//   node check.mjs http://localhost:3000/account --storage auth.json
// Example: node act.mjs index.html --width 390 click=#add type=#name::Žydrė key=Enter wait=300 shot=out/added.png
// Library: import { runSteps, isStep } from './act.mjs'; await runSteps(browser, ['click=#menu'], { pause: 0 });
// runSteps drives an open cdp.mjs browser (motion.mjs uses it to reach a state before capturing frames).
// { pause } replaces the settle time after each step (default as below); { log } receives each line printed.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch, sleep, isMain } from './cdp.mjs';

const KEYS = { Enter: [13, '\r'], Tab: [9], Escape: [27], Space: [32, ' '], Backspace: [8], PageUp: [33], PageDown: [34], End: [35], Home: [36], ArrowLeft: [37], ArrowUp: [38], ArrowRight: [39], ArrowDown: [40] };
export const isStep = (a) => a === 'focus' || /^(click|type|key|hover|scroll|wait|shot|full|zoom|text|eval|state)=/.test(a);
// readSteps(FILE) → the steps in a step file; throws on a line that is not a step
export function readSteps(file) {
  const steps = readFileSync(file, 'utf8').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  const bad = steps.find((s) => !isStep(s)); if (bad) throw new Error(`${file}: not a step: ${bad}`);
  if (!steps.length) throw new Error(`${file}: no steps`);
  return steps;
}
const save = (path, data) => { mkdirSync(dirname(resolve(path)), { recursive: true }); writeFileSync(resolve(path), Buffer.from(data, 'base64')); return resolve(path); };

export async function runSteps(b, steps, { pause, log = console.log } = {}) {
  const settle = (ms) => sleep(pause ?? ms);
  const mouse = async (x, y, click) => {
    for (const type of click ? ['mouseMoved', 'mousePressed', 'mouseReleased'] : ['mouseMoved']) await b.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
  };
  const centre = async (sel) => {
    const p = await b.eval(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; e.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return r.width && r.height ? [r.left + r.width / 2, r.top + r.height / 2] : 'hidden'; })()`);
    if (!p) throw new Error(`no element matches ${sel}`); if (p === 'hidden') throw new Error(`${sel} is not visible`); await sleep(120);
    return b.eval(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
  };
  for (const step of steps) {
    const eq = step.indexOf('='), verb = eq < 0 ? step : step.slice(0, eq), arg = eq < 0 ? '' : step.slice(eq + 1);
    if (verb === 'click') { const [x, y] = await centre(arg); await mouse(x, y, true); await settle(300); log(`clicked ${arg}`); }
    else if (verb === 'type') {
      const [sel, ...rest] = arg.split('::'), value = rest.join('::'); const [x, y] = await centre(sel); await mouse(x, y, true); await settle(300);
      await b.eval(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (e.select) e.select(); else document.getSelection().selectAllChildren(e); })()`);
      if (value) await b.send('Input.insertText', { text: value }); else await b.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Backspace', code: 'Backspace', windowsVirtualKeyCode: 8 });
      await settle(150); log(`typed "${value}" into ${sel}`);
    }
    else if (verb === 'key') {
      const shift = arg.startsWith('Shift+'), name = arg.replace('Shift+', ''), k = KEYS[name]; if (!k) throw new Error(`unknown key ${arg}`);
      const base = { key: name === 'Space' ? ' ' : name, code: name, windowsVirtualKeyCode: k[0], nativeVirtualKeyCode: k[0], modifiers: shift ? 8 : 0 };
      await b.send('Input.dispatchKeyEvent', { type: k[1] ? 'keyDown' : 'rawKeyDown', ...base, ...(k[1] ? { text: k[1] } : {}) });
      await b.send('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
      await settle(200); log(`pressed ${arg}`);
    }
    else if (verb === 'hover') { const [x, y] = await centre(arg); await mouse(x, y, false); await settle(300); log(`hovering ${arg}`); }
    else if (verb === 'scroll') { await centre(arg); log(`scrolled to ${arg}`); }
    else if (verb === 'wait') await sleep(Math.min(Number(arg) || 0, 30000));
    else if (verb === 'shot') log(`saved ${await b.shot(resolve(arg))}`);
    else if (verb === 'full') {
      const [w, h] = await b.eval('[innerWidth, Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)]');
      const r = await b.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: Math.min(h, 15000), scale: 1 } });
      log(`saved ${save(arg, r.result.data)}`);
    }
    else if (verb === 'zoom') {
      const [sel, path] = arg.split('::'); if (!path) throw new Error('zoom needs SELECTOR::PATH.png'); await centre(sel);
      const c = await b.eval(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, width: Math.min(r.width, 1600), height: Math.min(r.height, 1200) }; })()`);
      const r = await b.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...c, scale: 3 } });
      log(`saved ${save(path, r.result.data)} (3x)`);
    }
    else if (verb === 'text') log(`${arg}: ${await b.eval(`(() => { const e = document.querySelector(${JSON.stringify(arg)}); return e ? e.innerText.replace(/\\s+/g, ' ').trim() : '(no such element)'; })()`)}`);
    else if (verb === 'eval') log(JSON.stringify(await b.eval(arg)));
    else if (verb === 'state') {
      // cookies for every site the browser holds (a sign-in may pass through another domain), localStorage for this origin
      let cookies; try { cookies = (await b.send('Network.getAllCookies')).result.cookies; } catch { cookies = (await b.send('Network.getCookies')).result.cookies; }
      const origin = await b.eval('location.origin'), items = await b.eval('Object.entries(localStorage).map(([name, value]) => ({ name, value }))');
      const doc = { cookies: cookies.map((c) => ({ name: c.name, value: c.value, domain: c.domain, path: c.path, expires: c.session ? -1 : c.expires, httpOnly: c.httpOnly, secure: c.secure, sameSite: c.sameSite || 'Lax' })), origins: items.length ? [{ origin, localStorage: items }] : [] };
      mkdirSync(dirname(resolve(arg)), { recursive: true }); writeFileSync(resolve(arg), JSON.stringify(doc, null, 2));
      log(`saved ${resolve(arg)} (${doc.cookies.length} cookies, ${items.length} localStorage items for ${origin})`);
    }
    else if (verb === 'focus') log(`focus: ${await b.eval(`(() => { const e = document.activeElement; if (!e || e === document.body) return 'nothing'; const s = getComputedStyle(e); return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + ' "' + (e.getAttribute('aria-label') || e.textContent || e.getAttribute('name') || '').replace(/\\s+/g, ' ').trim().slice(0, 30) + '" outline: ' + s.outlineStyle + ' ' + s.outlineWidth; })()`)}`);
    else throw new Error(`unknown step ${step}`);
  }
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2); let width = 1440, height = 900, target; const steps = [], fromFile = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--width') width = Number(args[++i]);
    else if (a === '--steps') { try { fromFile.push(...readSteps(args[++i] || '')); } catch (e) { console.error(e.message); process.exit(2); } }
    else if (a === '--height') height = Number(args[++i]);
    else if (!target && !isStep(a)) target = /^(https?|file):/.test(a) ? a : pathToFileURL(resolve(a)).href;
    else steps.push(a);
  }
  steps.unshift(...fromFile);
  if (!target || !steps.length || !(width >= 280) || !(height >= 200)) { console.error('usage: node act.mjs <url-or-file> [--width N] [--height N] [--steps FILE] <step> [<step> ...]   (steps are listed at the top of this file)'); process.exit(2); }
  const b = await launch({ width, height });
  let failed = false;
  try {
    await b.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
    const err = await b.goto(target, 1200); if (err) throw new Error(`could not load: ${err}`);
    await runSteps(b, steps);
  } catch (e) { failed = true; console.error(`✗ ${e.message}`); } finally { await b.close(); }
  process.exit(failed ? 1 : 0);
}
