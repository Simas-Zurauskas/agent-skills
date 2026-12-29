// node check-strings.mjs STRINGS.json URL [URL…]
// STRINGS.json maps a screen number to its frozen strings: { "1": { "show": […], "rest": […] } } or { "1": […] }.
// "show" strings must be rendered without a press. "rest" strings (a plain list is all "rest") must be rendered or
// appear when one control that is visible on the first view is pressed: the check presses each such control in turn
// and names the press that showed the string. Fails on a string that is absent, a "show" string that is not
// rendered, and a "rest" string that no press shows.
// Limits: "rendered" means in the rendered text, so text scrolled or clipped out of view counts as shown. Presses are
// not undone, so a string that needs two presses in a row can pass. A control that leads to another page is not
// pressed. The presses change the page, so run this after any capture of it.
import { readFileSync } from 'node:fs';
import { launch, isMain } from './cdp.mjs';
const norm = s => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
const list = v => Array.isArray(v) && v.every(s => typeof s === 'string' && norm(s));
export function screenSpec(req, url) {
  const n = new URL(url).pathname.match(/screen-(?:r\d+-v\d+-)?(\d+)\.html$/)?.[1];
  const want = n && req[n];
  const spec = Array.isArray(want) ? { show: [], rest: want } : { show: want?.show ?? [], rest: want?.rest ?? [] };
  if (!want || !list(spec.show) || !list(spec.rest) || !(spec.show.length + spec.rest.length)) throw new Error(`No valid required string spec for screen ${n ?? '(unknown)'}: ${url}`);
  return spec;
}
export const requiredStrings = (req, url) => { const { show, rest } = screenSpec(req, url); return [...show, ...rest]; };
// Runs inside the page (serialized with toString). Returns the rendered text, all text, and for each wanted string
// that is not rendered the label of the control whose press showed it.
const probe = async (wanted) => {
  const norm = s => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
  const fields = () => [...document.querySelectorAll('input, textarea, select')]
    .filter(e => e.tagName !== 'INPUT' || !['hidden', 'password', 'checkbox', 'radio', 'file', 'range', 'color'].includes(e.type));
  const displayed = e => e.tagName === 'SELECT'
    ? [...e.selectedOptions].map(o => o.textContent).join(' ')
    : e.value || ((e.tagName === 'TEXTAREA' || ['text', 'search', 'url', 'tel', 'email', 'number'].includes(e.type)) ? e.placeholder : '') || '';
  const visible = e => e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && e.getClientRects().length;
  const rendered = () => norm(document.body.innerText + ' ' + fields().filter(visible).map(displayed).join(' '));
  const first = rendered();
  const all = norm(document.body.textContent + ' ' + fields().map(displayed).join(' '));
  let left = wanted.map(norm).filter(s => !first.includes(s) && all.includes(s));
  const pressed = {};
  if (left.length) {
    window.alert = window.confirm = window.prompt = () => {}; window.open = () => null;
    addEventListener('submit', e => e.preventDefault(), true);
    const controls = 'summary, button, [role="button"], [role="tab"], [popovertarget], [aria-expanded], [aria-controls], label, input[type="checkbox"], input[type="radio"], a[href^="#"]';
    const label = e => norm(e.getAttribute('aria-label') || e.innerText || e.textContent || e.value || e.tagName.toLowerCase()).slice(0, 60);
    const leaves = e => e.closest('a[href]:not([href^="#"])');
    for (const control of [...document.querySelectorAll(controls)].filter(e => visible(e) && !leaves(e)).slice(0, 200)) {
      if (!left.length) break;
      if (control.disabled || !visible(control)) continue;
      const name = label(control);
      control.click();
      await new Promise(r => setTimeout(r, 30));
      const now = rendered();
      for (const s of left.filter(s => now.includes(s))) pressed[s] = name;
      left = left.filter(s => !(s in pressed));
    }
  }
  return { first, all, pressed };
};
export async function checkStrings(b, req, url) {
  const { show, rest } = screenSpec(req, url);
  const { first, all, pressed } = await b.eval(`(${probe.toString()})(${JSON.stringify([...show, ...rest])})`);
  const shown = s => first.includes(norm(s)), present = s => all.includes(norm(s));
  return {
    missing: [...show, ...rest].filter(s => !shown(s) && !present(s)),
    notShown: show.filter(s => !shown(s) && present(s)),
    behindPress: rest.filter(s => !shown(s) && norm(s) in pressed).map(s => ({ string: s, press: pressed[norm(s)] })),
    unreachable: rest.filter(s => !shown(s) && present(s) && !(norm(s) in pressed)),
    evidence: 'Rendered text includes offscreen content; screenshot inspection is still required for visual evidence.',
  };
}
export const stringProblems = r => r.missing.length + r.notShown.length + r.unreachable.length;
if (isMain(import.meta.url)) {
  const [file, ...urls] = process.argv.slice(2);
  if (!file || !urls.length) { console.error('usage: node check-strings.mjs STRINGS.json URL [URL…]'); process.exitCode = 2; }
  else {
    const req = JSON.parse(readFileSync(file, 'utf8'));
    const b = await launch({ width: 600, height: 1000 });
    try {
      await b.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
      for (const url of urls) {
        try {
          screenSpec(req, url);
          const error = await b.goto(url, 3500);
          if (error) throw new Error(error);
          const result = await checkStrings(b, req, url);
          if (stringProblems(result)) process.exitCode = 1;
          console.log(JSON.stringify({ url, ...result }));
        } catch (error) { process.exitCode = 1; console.error(`✗ ${url}: ${error.message}`); }
      }
    } finally { await b.close(); }
  }
}
