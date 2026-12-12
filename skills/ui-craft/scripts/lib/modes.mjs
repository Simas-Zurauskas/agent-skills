// The emulated runs: forced colours, reduced motion and dark, plus the keyboard focus walk they share with the
// normal run. Each run reloads the page with Emulation.setEmulatedMedia, so it measures the result, not the rule
// (07 EMU-G). `load(url)` is check.mjs's loader: it sets the viewport, navigates, settles and waits for fonts.
import { join } from 'node:path';
import { sleep } from '../cdp.mjs';
import { audit, stillHidden } from './audit.mjs';

const f = (id, msg, samples, extra = {}) => ({ id, msg, count: new Set(samples).size || 1, samples: [...new Set(samples)].slice(0, 4), ...extra });
const media = (b, features) => b.send('Emulation.setEmulatedMedia', { features });
const scrollPass = async (b) => {
  const [height, vh] = await b.eval('[Math.max(document.documentElement.scrollHeight, document.body.scrollHeight), innerHeight]');
  for (let y = 0, n = 0; y < height && n < 30; y += Math.round(vh * 0.8), n++) { await b.eval(`window.scrollTo(0, ${y})`); await sleep(120); }
  await b.eval('window.scrollTo(0, 0)'); await sleep(250);
};
export { scrollPass };

// ---- keyboard focus: Tab through the page and compare each element's look with its unfocused state ----
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([type=hidden]):not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
// normal and dark: any visible change counts (v4). forced: only outline and border survive forced colours (07 W3C-FA).
const SIG = {
  normal: `(e) => { const g = (x) => { if (!x || x.nodeType !== 1) return ''; const s = getComputedStyle(x), b = getComputedStyle(x, '::before'), a = getComputedStyle(x, '::after'); return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.borderColor, s.borderWidth, s.backgroundColor, s.textDecorationLine, s.color, b.boxShadow, b.outlineStyle, b.opacity, b.borderColor, a.boxShadow, a.outlineStyle, a.opacity, a.borderColor].join('|'); }; return g(e) + '||' + g(e.parentElement); }`,
  forced: `(e) => { const g = (x) => { if (!x || x.nodeType !== 1) return ''; const s = getComputedStyle(x); return [s.outlineStyle, s.outlineWidth, s.borderTopStyle, s.borderTopWidth, s.borderBottomStyle, s.borderBottomWidth, s.borderLeftWidth, s.borderRightWidth].join('|'); }; return g(e) + '||' + g(e.parentElement); }`,
};
export async function focusCheck(b, { kind = 'normal', limit = 30 } = {}) {
  const sig = SIG[kind];
  const total = await b.eval(`(() => { const sig = ${sig}; window.__ucf = new Map(); for (const e of document.querySelectorAll(${JSON.stringify(FOCUSABLE)})) { const r = e.getBoundingClientRect(); if (r.width > 1 && r.height > 1) window.__ucf.set(e, sig(e)); } window.scrollTo(0, 0); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); return window.__ucf.size; })()`);
  if (!total) return { tested: 0, missing: [] };
  const missing = new Set(); let tested = 0; const seen = new Set();
  for (let i = 0; i < Math.min(total, limit); i++) {
    for (const type of ['rawKeyDown', 'keyUp']) await b.send('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
    await sleep(140);
    const ring = kind === 'forced' ? 'false' : `s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0`;
    const res = JSON.parse(await b.eval(`(() => { const sig = ${sig}; const e = document.activeElement; if (!e || e === document.body || e === document.documentElement) return 'null'; const before = window.__ucf.get(e); const s = getComputedStyle(e); const ring = ${ring}; const name = (e.getAttribute('aria-label') || e.textContent || e.getAttribute('placeholder') || e.getAttribute('name') || e.tagName).replace(/\\s+/g, ' ').trim().slice(0, 30) || e.tagName.toLowerCase(); if (!window.__ucn) window.__ucn = new WeakMap(); let id = window.__ucn.get(e); if (!id) { id = Math.random().toString(36).slice(2); window.__ucn.set(e, id); } return JSON.stringify({ id, name: e.tagName.toLowerCase() + ' "' + name + '"', ok: ring || (before !== undefined && before !== sig(e)), known: before !== undefined }); })()`));
    if (!res) continue;
    if (seen.has(res.id)) break; seen.add(res.id);
    if (!res.known) continue;
    tested++; if (!res.ok) missing.add(res.name);
  }
  return { tested, missing: [...missing] };
}

// ---- forced colours ----
// Normal run: which fields, buttons and boxes show a boundary (border, outline, shadow, or a background unlike the
// parent's). Boxes are blocks of at least 120×60 (v4's card size) and narrower than 95% of the viewport, so
// full-width section bands and boxes with no text (decorative layers) are left out (derived).
export const edgeRecord = () => {
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgba = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); return [...cv.getImageData(0, 0, 1, 1).data]; };
  const behind = (el) => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const c = rgba(getComputedStyle(e).backgroundColor); if (c[3] > 200) return c; } return [255, 255, 255, 255]; };
  const path = (e) => { const p = []; for (; e && e !== document.documentElement; e = e.parentElement) p.unshift([...e.parentElement.children].indexOf(e)); return p.join('.'); };
  const recs = [];
  for (const e of document.querySelectorAll('body *')) {
    if (e.closest('svg, [aria-hidden="true"]')) continue;
    const s = getComputedStyle(e), r = e.getBoundingClientRect();
    if (r.width <= 2 || r.height <= 2 || s.visibility === 'hidden' || s.display === 'none' || parseFloat(s.opacity) < 0.05) continue;
    if (s.forcedColorAdjust === 'none' || e.closest('[style*="forced-color-adjust"]')) continue;
    let kind = null;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) && !/^(checkbox|radio|range|hidden|submit|button|reset|image|color|file)$/.test(e.type)) kind = 'field';
    else if (e.tagName === 'BUTTON' || e.getAttribute('role') === 'button' || (e.tagName === 'INPUT' && /^(submit|button|reset)$/.test(e.type))) kind = 'button';
    else if (e.tagName === 'A' && rgba(s.backgroundColor)[3] > 10) kind = 'button';
    else if (r.width >= 120 && r.height >= 60 && r.width < innerWidth * 0.95 && !/^(A|LABEL|SUMMARY|TABLE|TBODY|THEAD|TR|TD|TH|IMG|VIDEO|CANVAS|IFRAME)$/.test(e.tagName) && e.textContent.trim()) kind = 'box';
    if (!kind) continue;
    const border = ['Top', 'Right', 'Bottom', 'Left'].some((k) => parseFloat(s[`border${k}Width`]) > 0 && !/none|hidden/.test(s[`border${k}Style`]) && rgba(s[`border${k}Color`])[3] > 20);
    const outline = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0;
    const bg = rgba(s.backgroundColor), back = behind(e.parentElement);
    const tint = bg[3] > 10 && bg.slice(0, 3).some((v, i) => Math.abs(v - back[i]) > 8);
    if (!(border || outline || s.boxShadow !== 'none' || tint)) continue;
    const name = (e.getAttribute('aria-label') || e.textContent || e.getAttribute('placeholder') || e.getAttribute('name') || '').replace(/\s+/g, ' ').trim().slice(0, 24);
    recs.push({ path: path(e), kind, name: `${e.tagName.toLowerCase()}${typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : ''} "${name}"` });
  }
  return recs;
};
const edgeTest = (recs) => {
  const find = (p) => { let e = document.documentElement; for (const i of p.split('.')) { e = e && e.children[+i]; } return e; };
  const lost = [];
  for (const r of recs) {
    const e = find(r.path); if (!e) continue; const s = getComputedStyle(e);
    const edge = ['Top', 'Right', 'Bottom', 'Left'].some((k) => parseFloat(s[`border${k}Width`]) > 0 && !/none|hidden/.test(s[`border${k}Style`])) || (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0);
    if (!edge) lost.push(r);
  }
  return lost;
};

export async function runForced(b, { load, url, w, out, prefix, records, focus }) {
  await media(b, [{ name: 'forced-colors', value: 'active' }]);
  const res = { fail: [], warn: [], shot: join(out, `${prefix}forced-${w}.png`) };
  try {
    const err = await load(url, w); if (err) return res;
    await b.shot(res.shot);
    const lost = await b.eval(`(${edgeTest.toString()})(${JSON.stringify(records)})`);
    const fields = lost.filter((r) => r.kind === 'field'), rest = lost.filter((r) => r.kind !== 'field');
    if (fields.length) res.fail.push(f('forced-edge', 'fields with no edge in forced colours (the boundary was a shadow or a tint)', fields.map((r) => r.name), { mode: 'forced' }));
    if (rest.length) res.warn.push(f('forced-edge', 'buttons or boxes with no edge in forced colours (keep a 1px transparent border)', rest.map((r) => `${r.kind} ${r.name}`), { mode: 'forced' }));
    if (focus) { const fc = await focusCheck(b, { kind: 'forced', limit: 20 }); if (fc.missing.length) res.fail.push(f('forced-focus', 'focus shown only by a shadow or a background, which forced colours remove', fc.missing, { mode: 'forced' })); }
  } finally { await media(b, []); }
  return res;
}

// ---- reduced motion ----
// Elements under 48px on both sides are skipped as progress indicators (derived). Opacity-only animations pass:
// a crossfade may remain (05 E44). Scroll-linked animations are left to parallax-reduced.
export const motionProbe = async () => {
  const small = (e) => { if (!e || e.nodeType !== 1) return true; const r = e.getBoundingClientRect(); return (r.width < 48 && r.height < 48) || !!e.closest('[role=progressbar], [aria-busy=true]'); };
  const desc = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '');
  const hits = new Map();
  for (const a of document.getAnimations()) {
    if (a.playState !== 'running' || !a.effect || (a.timeline && !(a.timeline instanceof DocumentTimeline))) continue;
    const e = a.effect.target; if (small(e)) continue;
    const props = new Set(); try { for (const k of a.effect.getKeyframes()) for (const p in k) if (!['offset', 'computedOffset', 'easing', 'composite'].includes(p)) props.add(p); } catch {}
    const only = [...props].every((p) => p === 'opacity'), forever = a.effect.getTiming().iterations === Infinity;
    if (!only && ([...props].some((p) => /^(transform|translate|scale|rotate|offset)/.test(p)) || forever)) hits.set(e, `${desc(e)} (${a.animationName || a.transitionProperty || 'animation'}: ${[...props].join(', ')}${forever ? ', repeats forever' : ''})`);
  }
  const els = [...document.querySelectorAll('body *')].filter((e) => !small(e) && !e.closest('svg'));
  const tf = (e) => { const s = getComputedStyle(e); return [s.transform, s.translate, s.scale, s.rotate].join('|'); };
  const t0 = new Map(els.map((e) => [e, tf(e)]));
  await new Promise((r) => setTimeout(r, 500));
  for (const e of els) if (!hits.has(e) && t0.get(e) !== tf(e)) hits.set(e, `${desc(e)} (moved by script)`);
  return [...hits.values()];
};
export const parallaxProbe = async () => {
  const pinned = (e) => { for (; e && e.nodeType === 1; e = e.parentElement) if (/fixed|sticky/.test(getComputedStyle(e).position)) return true; return false; };
  const desc = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '');
  const frames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 100))));
  window.scrollTo(0, 0); await frames();
  const els = [...document.querySelectorAll('body *')].filter((e) => !e.closest('svg') && !pinned(e));
  const before = new Map(els.map((e) => [e, [e.getBoundingClientRect().top, getComputedStyle(e).transform]]));
  window.scrollTo(0, 600); await frames();
  const d = scrollY, moved = [];
  for (const e of els) {
    const [top, t] = before.get(e), r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || (t === 'none' && getComputedStyle(e).transform === 'none')) continue;
    const off = (r.top - top) + d;
    if (Math.abs(off) > 8 && !moved.some(([p]) => p.contains(e))) moved.push([e, `${desc(e)} moved ${Math.round(top - r.top)}px for a ${d}px scroll`]);
  }
  window.scrollTo(0, 0);
  return d ? moved.map(([, s]) => s) : [];
};

export async function runReduced(b, { load, url, w, normalHidden }) {
  await media(b, [{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  const res = { fail: [], warn: [] };
  try {
    const err = await load(url, w); if (err) return res;
    await scrollPass(b);
    const moving = await b.eval(`(${motionProbe.toString()})()`);
    if (moving.length) res.fail.push(f('motion-not-reduced', 'movement that continues when the person asked for less motion', moving, { mode: 'reduced' }));
    const hidden = (await b.eval(`(${stillHidden.toString()})()`)).filter((t) => !normalHidden.includes(t));
    if (hidden.length) res.fail.push(f('hidden-when-reduced', 'text left invisible because its reveal was switched off', hidden, { mode: 'reduced' }));
    const para = await b.eval(`(${parallaxProbe.toString()})()`);
    if (para.length) res.warn.push(f('parallax-reduced', 'scroll-linked movement under reduced motion (over 8px off the scroll)', para, { mode: 'reduced' }));
  } finally { await media(b, []); }
  return res;
}

// Something that moves for more than five seconds with no pause control (07 W3C-22, 2.2.2). Read 5.5s after load.
export const autoMotion = async () => {
  await new Promise((r) => setTimeout(r, Math.max(0, 5500 - performance.now())));
  if ([...document.querySelectorAll('button, [role=button], input[type=button]')].some((e) => /pause|stop/i.test(e.getAttribute('aria-label') || e.textContent || e.value || ''))) return [];
  const out = new Set();
  for (const a of document.getAnimations()) {
    if (a.playState !== 'running' || !a.effect || (a.timeline && !(a.timeline instanceof DocumentTimeline))) continue;
    const e = a.effect.target; if (!e || e.nodeType !== 1 || e.closest('[role=progressbar], [aria-busy=true]')) continue;
    const r = e.getBoundingClientRect(); if (r.width < 48 && r.height < 48) continue;
    out.add(e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '') + ` (${a.animationName || 'animation'})`);
  }
  return [...out];
};

// ---- dark ----
export const declaresDark = () => {
  let rule = false;
  const walk = (rules) => { for (const r of rules) { if (r.conditionText && /prefers-color-scheme:\s*dark/.test(r.conditionText)) rule = true; if (r.cssRules) walk(r.cssRules); } };
  for (const s of document.styleSheets) { try { if (s.media && /prefers-color-scheme:\s*dark/.test(s.media.mediaText)) rule = true; walk(s.cssRules); } catch {} }
  const meta = document.querySelector('meta[name="color-scheme"]')?.content || '';
  return rule || /dark/.test(getComputedStyle(document.documentElement).colorScheme) || /dark/.test(meta);
};

export async function runDark(b, { load, url, w, out, prefix, darkClass, data, focus }) {
  if (!darkClass) await media(b, [{ name: 'prefers-color-scheme', value: 'dark' }]);
  const res = { fail: [], warn: [], shot: join(out, `${prefix}dark-${w}.png`) };
  try {
    const err = await load(url, w); if (err) return res;
    if (darkClass) { await b.eval(`document.documentElement.classList.add(${JSON.stringify(darkClass)})`); await sleep(300); }
    await b.shot(res.shot);
    const a = await b.eval(`(${audit.toString()})(${w}, ${JSON.stringify(data)})`);
    for (const x of a.fail.filter((x) => x.id === 'contrast')) res.fail.push({ ...x, msg: 'text contrast too low in the dark theme', mode: 'dark' });
    if (focus) { const fc = await focusCheck(b); if (fc.missing.length) res.fail.push(f('focus-visible', 'no visible focus style in the dark theme', fc.missing, { mode: 'dark' })); }
  } finally { if (!darkClass) await media(b, []); }
  return res;
}
