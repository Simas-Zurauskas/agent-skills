// Layout measured in the page: overflow, clipped text, text drawn over text, controls another element covers.
// layoutProbe runs in the page (serialized with toString) at the design widths and at every sweep width.
// Screenshot models score F1 20% on text overflow and 31% on container overlap, so these are measured (08 H10).
import { join } from 'node:path';
import { sleep } from '../cdp.mjs';

export const layoutProbe = () => {
  const out = { fail: [], warn: [] };
  const push = (list, id, msg, samples = []) => { const u = [...new Set(samples)]; out[list].push({ id, msg, count: u.length || 1, samples: u.slice(0, 4) }); };
  const memo = new WeakMap(), cs = (e) => { let s = memo.get(e); if (!s) { s = getComputedStyle(e); memo.set(e, s); } return s; };
  // the layout viewport: innerWidth grows past the device width when a phone layout overflows and zooms out
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const sel = (e) => `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${e.className && typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : ''}`;
  const clip = (t, n = 28) => { t = String(t).replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  const shown = (e) => { const r = e.getBoundingClientRect(); if (r.width <= 1 || r.height <= 1) return false; const s = cs(e); return s.visibility !== 'hidden' && s.display !== 'none' && e.checkVisibility(); }; // checkVisibility: a closed <details> keeps boxes for text nobody sees
  const opacityOf = (e) => { let o = 1; for (; e && e.nodeType === 1; e = e.parentElement) o *= parseFloat(cs(e).opacity); return o; };
  const ownText = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').replace(/\s+/g, ' ').trim();
  const SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION|SELECT|TEXTAREA|TITLE)$/;
  const all = [...document.querySelectorAll('body *')].filter((e) => !SKIP.test(e.tagName) && !e.closest('svg'));
  // the visible box of an element: the intersection of every ancestor that clips its overflow
  const clipMemo = new WeakMap();
  const clipBox = (e) => {
    if (!e || e === document.body || e === document.documentElement) return { left: -1e9, top: -1e9, right: 1e9, bottom: 1e9 };
    if (clipMemo.has(e)) return clipMemo.get(e);
    const p = clipBox(e.parentElement), s = cs(e); let box = p;
    if (s.overflowX !== 'visible' || s.overflowY !== 'visible' || s.contain.includes('paint')) {
      const r = e.getBoundingClientRect();
      box = { left: s.overflowX === 'visible' ? p.left : Math.max(p.left, r.left), right: s.overflowX === 'visible' ? p.right : Math.min(p.right, r.right), top: s.overflowY === 'visible' ? p.top : Math.max(p.top, r.top), bottom: s.overflowY === 'visible' ? p.bottom : Math.min(p.bottom, r.bottom) };
    }
    clipMemo.set(e, box); return box;
  };
  const pinMemo = new WeakMap();
  const pinned = (e) => { if (!e || e.nodeType !== 1) return null; if (pinMemo.has(e)) return pinMemo.get(e); const v = /fixed|sticky/.test(cs(e).position) ? e : pinned(e.parentElement); pinMemo.set(e, v); return v; };

  // overflow-x (FAIL): the page scrolls sideways; names the widest offending elements
  const docW = document.documentElement.scrollWidth;
  if (docW > vw + 1) {
    const past = all.filter((e) => shown(e) && e.getBoundingClientRect().right > vw + 1);
    const leaves = past.filter((e) => !past.some((c) => c !== e && e.contains(c))).sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right);
    push('fail', 'overflow-x', `page scrolls sideways (${docW}px wide in a ${vw}px viewport)`, leaves.slice(0, 4).map((e) => `${sel(e)} is ${Math.round(e.getBoundingClientRect().width)}px wide, reaches ${Math.round(e.getBoundingClientRect().right)}px`));
  }
  // clipped-text (warn): text cut off without an ellipsis
  const clipped = [];
  for (const e of all) {
    if (!shown(e)) continue; const s = cs(e);
    const srOnly = e.clientWidth <= 2 || e.clientHeight <= 2 || /rect\(0/.test(s.clip) || /inset\(50%/.test(s.clipPath);
    if (!srOnly && ownText(e).length > 1 && /hidden|clip/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 1 && s.textOverflow !== 'ellipsis') clipped.push(`"${clip(ownText(e))}" ${e.scrollWidth}px in ${e.clientWidth}px`);
  }
  if (clipped.length) push('warn', 'clipped-text', 'text cut off without an ellipsis', clipped);

  // text-overlap (FAIL): line boxes of two elements, neither containing the other, intersecting by over 2px on both
  // axes (derived). Each line box is cut to the used line height when that is smaller than the font's box.
  const lines = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode());) {
    if (!n.textContent.trim()) continue;
    const el = n.parentElement;
    if (!el || SKIP.test(el.tagName) || el.closest('svg, [aria-hidden="true"], [inert]') || !shown(el) || opacityOf(el) < 0.05) continue;
    const s = cs(el), px = parseFloat(s.fontSize), lh = s.lineHeight === 'normal' ? px * 1.2 : parseFloat(s.lineHeight);
    const box = clipBox(el), range = document.createRange(); range.selectNodeContents(n);
    for (const r of range.getClientRects()) {
      let top = r.top, h = r.height; if (lh > 0 && lh < h) { top += (h - lh) / 2; h = lh; }
      const q = { left: Math.max(r.left, box.left), right: Math.min(r.right, box.right), top: Math.max(top, box.top), bottom: Math.min(top + h, box.bottom), el, pin: pinned(el), text: n.textContent };
      if (q.right - q.left > 1 && q.bottom - q.top > 1) lines.push(q);
    }
  }
  const buckets = new Map();
  for (const [i, q] of lines.entries()) for (let b = Math.floor(q.top / 64); b <= Math.floor(q.bottom / 64); b++) { if (!buckets.has(b)) buckets.set(b, []); buckets.get(b).push(i); }
  const pairs = new Set(), overlaps = [];
  for (const list of buckets.values()) for (let x = 0; x < list.length; x++) for (let y = x + 1; y < list.length; y++) {
    const a = lines[list[x]], b = lines[list[y]];
    if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el) || (!a.pin !== !b.pin)) continue;
    const ix = Math.min(a.right, b.right) - Math.max(a.left, b.left), iy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    if (ix > 2 && iy > 2) { const key = list[x] + ':' + list[y]; if (pairs.has(key)) continue; pairs.add(key); overlaps.push(`"${clip(a.text, 20)}" and "${clip(b.text, 20)}" overlap ${Math.round(ix)}×${Math.round(iy)}px`); }
  }
  if (overlaps.length) push('fail', 'text-overlap', 'text drawn over other text', overlaps);

  // control-overlap: each control scrolled to the middle of the viewport; FAIL when the point at its centre belongs to
  // something else; warn when two controls' boxes cross (over 4px both ways, derived) and neither box holds the other
  const CTRL = 'a[href], button, input:not([type=hidden]), select, textarea, [role=button]';
  const ctrls = [...document.querySelectorAll(CTRL)].filter((e) => {
    if (!shown(e) || e.closest('[aria-hidden="true"], [inert]')) return false;
    const s = cs(e), r = e.getBoundingClientRect();
    if (s.pointerEvents === 'none' || (e.tagName === 'INPUT' && (parseFloat(s.opacity) < 0.05 || r.width <= 2 || r.height <= 2))) return false;
    return true;
  });
  const labelOf = (e) => e.closest('label') || (e.id && document.querySelector(`label[for="${CSS.escape(e.id)}"]`));
  const name = (e) => `${e.tagName.toLowerCase()} "${clip(e.getAttribute('aria-label') || e.textContent || e.value || e.getAttribute('placeholder') || e.getAttribute('name') || '', 20)}"`;
  const coveredBy = new Map(), covered = [];
  const sx = scrollX, sy = scrollY;
  for (const e of ctrls) {
    const r0 = e.getClientRects()[0] || e.getBoundingClientRect();
    if (!pinned(e)) window.scrollTo(0, Math.max(0, r0.top + scrollY - vh / 2 + r0.height / 2));
    const r = e.getClientRects()[0] || e.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2, box = clipBox(e.parentElement);
    if (cx < 0 || cy < 0 || cx >= vw || cy >= vh || cx < box.left || cx > box.right || cy < box.top || cy > box.bottom) continue;
    const hit = document.elementFromPoint(cx, cy);
    if (!hit || hit === e || e.contains(hit) || hit.contains(e)) continue;
    const lab = labelOf(e); if (lab && (lab === hit || lab.contains(hit))) continue;
    let cover = hit; for (let p = hit; p && p !== document.body; p = p.parentElement) if (cs(p).position !== 'static') { cover = p; break; }
    coveredBy.set(cover, (coveredBy.get(cover) || 0) + 1); covered.push([e, cover]);
  }
  window.scrollTo(sx, sy);
  const big = [...coveredBy.entries()].find(([, n]) => n > ctrls.length / 2);
  if (big) push('warn', 'overlay-at-load', `${sel(big[0])} covers ${big[1]} of ${ctrls.length} controls (a dialog, banner or overlay open at load?)`, [sel(big[0])]);
  else if (covered.length) push('fail', 'control-overlap', 'controls covered by another element at their centre', covered.map(([e, c]) => `${name(e)} under ${sel(c)}`));
  const frags = ctrls.map((e) => [e, [...e.getClientRects()]]);
  const inside = (a, b) => a.left >= b.left - 1 && a.right <= b.right + 1 && a.top >= b.top - 1 && a.bottom <= b.bottom + 1;
  const touching = [];
  for (let i = 0; i < frags.length; i++) for (let j = i + 1; j < frags.length; j++) {
    const [a, ra] = frags[i], [b, rb] = frags[j];
    if (a.contains(b) || b.contains(a) || (labelOf(a) && labelOf(a) === labelOf(b))) continue;
    const ba = a.getBoundingClientRect(), bb = b.getBoundingClientRect();
    if (inside(ba, bb) || inside(bb, ba)) continue;
    if (ra.some((p) => rb.some((q) => Math.min(p.right, q.right) - Math.max(p.left, q.left) > 4 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 4))) touching.push(`${name(a)} and ${name(b)}`);
  }
  if (touching.length) push('warn', 'control-overlap', 'controls that share space', touching);
  return out;
};

// Is the layout picked in JavaScript at load? A resize listener and no width media or container queries.
export async function jsLayout(b) {
  const win = await b.send('Runtime.evaluate', { expression: 'window' });
  const { result } = await b.send('DOMDebugger.getEventListeners', { objectId: win.result.result.objectId }).catch(() => ({ result: { listeners: [] } }));
  const resize = result.listeners.some((l) => l.type === 'resize');
  const queries = await b.eval(`(() => { let n = 0; const walk = (rules) => { for (const r of rules) { if (r.conditionText && /width|inline-size/.test(r.conditionText)) n++; if (r.cssRules) walk(r.cssRules); } }; for (const s of document.styleSheets) { try { if (s.media && /width/.test(s.media.mediaText)) n++; walk(s.cssRules); } catch {} } return n; })()`);
  return resize && !queries;
}

// The sweep: resize without reloading from `from` to `to` in steps of `step` (step 20, 08 H34), wait two frames plus
// 120ms, run layoutProbe. Failing widths are merged into ranges, with one screenshot at the first width of each range.
export async function sweep(b, { from = 320, to = 1440, step = 20, out, prefix = '' }) {
  const widths = []; for (let w = from; w <= to; w += step) widths.push(w);
  const open = new Map(), ranges = [];
  for (const w of widths) {
    await b.send('Emulation.setDeviceMetricsOverride', { width: w, height: w < 600 ? 844 : 900, deviceScaleFactor: 1, mobile: w < 600 });
    await b.eval('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))'); await sleep(120);
    const res = await b.eval(`(${layoutProbe.toString()})()`);
    const now = new Set();
    for (const list of ['fail', 'warn']) for (const f of res[list]) {
      const key = `${list}|${f.id}`; now.add(key);
      let r = open.get(key);
      if (!r) {
        const shot = join(out, `${prefix}sweep-${f.id}-${w}.png`); await b.shot(shot);
        r = { list, id: f.id, msg: f.msg, from: w, to: w, samples: f.samples, count: f.count, shot }; open.set(key, r); ranges.push(r);
      } else { r.to = w; r.count = Math.max(r.count, f.count); }
    }
    for (const key of [...open.keys()]) if (!now.has(key)) open.delete(key);
  }
  return ranges;
}

// Layout shift over the first three seconds, from entries without recent input (08 H14 method; lines 08 H36).
// The sum over three seconds can only overstate CLS's session window.
export const shiftObserver = `(() => {
  if (window.__ucShift) return;
  const s = window.__ucShift = { sum: 0, nodes: [] };
  const desc = (e) => !e || e.nodeType !== 1 ? (e && e.nodeType === 3 ? 'text' : '?') : e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\\s+/)[0] : '');
  try { new PerformanceObserver((list) => { for (const e of list.getEntries()) { if (e.hadRecentInput || e.startTime > 3000) continue; s.sum += e.value;
    for (const src of e.sources || []) s.nodes.push({ who: desc(src.node), dy: Math.round(src.currentRect.y - src.previousRect.y), area: src.currentRect.width * src.currentRect.height }); } }).observe({ type: 'layout-shift', buffered: true }); } catch {}
})();`;

export async function readShift(b) {
  await b.eval('new Promise((r) => setTimeout(r, Math.max(0, 3000 - performance.now())))');
  return b.eval(`(() => { const s = window.__ucShift || { sum: 0, nodes: [] }; const m = new Map(); for (const n of s.nodes) { const k = n.who; if (/^(body|html)\b/.test(k) && s.nodes.some((x) => !/^(body|html)\b/.test(x.who))) continue; const c = m.get(k); if (!c || n.area > c.area) m.set(k, n); } return { sum: s.sum, nodes: [...m.values()].sort((a, b) => b.area - a.area).slice(0, 4).map((n) => n.who + ' moved ' + n.dy + 'px') }; })()`);
}
