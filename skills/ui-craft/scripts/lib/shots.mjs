// Screenshots for judgement: the first viewport, a full page in readable strips, the first viewport with its text
// masked, a round-to-round diff, and contact sheets of frames (used by motion.mjs). All image work runs in the
// headless browser's canvas; Node only reads and writes files.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { sleep } from '../cdp.mjs';

const write = (path, b64) => { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, Buffer.from(b64, 'base64')); return path; };
const dataUrl = (path) => 'data:image/png;base64,' + readFileSync(path).toString('base64');

export async function firstViewport(b, path) { return b.shot(path); }

// Strips: 1800px tall with 180px overlap at 1440 wide, 1500px at 390 wide, in between by width (derived, 08 section 3
// M1). Models see images downscaled to 1568 or 2576px on the long edge, so one tall capture is unreadable (08 H30).
export const stripFor = (w) => { const h = Math.round(w >= 1440 ? 1800 : w <= 390 ? 1500 : 1500 + (300 * (w - 390)) / 1050); return { height: h, overlap: Math.round(h / 10) }; };
export async function slices(b, { width, out, name = (n) => `full-${width}-${n}.png` }) {
  const total = Math.min(await b.eval('Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)'), 30000);
  const { height, overlap } = stripFor(width), list = [];
  for (let y = 0, n = 1; ; n++) {
    const h = Math.min(height, total - y);
    const r = await b.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y, width, height: Math.max(1, h), scale: 1 } });
    list.push({ path: write(join(out, name(n)), r.result.data), y, height: h });
    if (y + h >= total) break;
    y += height - overlap;
  }
  return list;
}

// The first viewport with each line of text replaced by a grey bar of the same box, images kept (08 H24: judges
// chose the page with more first-screen text 83% of the time, 55 to 57% with text hidden).
export async function masked(b, path) {
  await b.eval(`(() => {
    window.scrollTo(0, 0);
    const st = document.createElement('style'); st.id = 'ui-craft-mask';
    st.textContent = '* { -webkit-text-fill-color: transparent !important; text-shadow: none !important; text-decoration-color: transparent !important; caret-color: transparent !important; } ::placeholder { color: transparent !important; } ::marker { color: transparent !important; } [data-ucmask-clip] { background-image: none !important; }';
    for (const e of document.querySelectorAll('body *')) { const cs = getComputedStyle(e); if (cs.backgroundClip === 'text' || cs.webkitBackgroundClip === 'text') e.setAttribute('data-ucmask-clip', ''); }
    const layer = document.createElement('div'); layer.id = 'ui-craft-mask-layer';
    layer.style.cssText = 'position:fixed;inset:0;z-index:2147483647;pointer-events:none';
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      if (!n.textContent.trim() || !n.parentElement || n.parentElement.closest('script, style, noscript, template, title')) continue;
      const s = getComputedStyle(n.parentElement); if (s.visibility === 'hidden' || parseFloat(s.opacity) === 0) continue;
      const r = document.createRange(); r.selectNodeContents(n);
      for (const q of r.getClientRects()) { if (q.bottom < 0 || q.top > innerHeight || q.width < 1) continue; const bar = document.createElement('div'); bar.style.cssText = 'position:absolute;background:#9a9a9a;border-radius:2px;left:' + q.left + 'px;top:' + (q.top + q.height * 0.15) + 'px;width:' + q.width + 'px;height:' + (q.height * 0.7) + 'px'; layer.append(bar); }
    }
    document.head.append(st); document.documentElement.append(layer);
  })()`);
  await sleep(50);
  try { return await b.shot(path); }
  finally { await b.eval(`document.getElementById('ui-craft-mask')?.remove(); document.getElementById('ui-craft-mask-layer')?.remove(); for (const e of document.querySelectorAll('[data-ucmask-clip]')) e.removeAttribute('data-ucmask-clip');`); }
}

// Round diff, in the page's canvas. Pixels whose YIQ difference passes Playwright's default threshold of 0.2 (08 H35,
// the pixelmatch measure: 35215 × 0.2²) are grouped into 32px blocks; touching blocks form one region.
const diffInPage = async (a, b, threshold, block) => {
  const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const [A, B] = await Promise.all([load(a), load(b)]);
  const W = Math.max(A.width, B.width), H = Math.max(A.height, B.height);
  const px = (img) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#ff00ff'; x.fillRect(0, 0, W, H); x.drawImage(img, 0, 0); return x.getImageData(0, 0, W, H).data; };
  const pa = px(A), pb = px(B), max = 35215 * threshold * threshold;
  const yiq = (r, g, b) => [r * 0.29889531 + g * 0.58662247 + b * 0.11448223, r * 0.59597799 - g * 0.2741761 - b * 0.32180189, r * 0.21147017 - g * 0.52261711 + b * 0.31114694];
  const bw = Math.ceil(W / block), bh = Math.ceil(H / block), hot = new Uint8Array(bw * bh);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const k = (y * W + x) * 4; if (pa[k] === pb[k] && pa[k + 1] === pb[k + 1] && pa[k + 2] === pb[k + 2]) continue;
    const [y1, i1, q1] = yiq(pa[k], pa[k + 1], pa[k + 2]), [y2, i2, q2] = yiq(pb[k], pb[k + 1], pb[k + 2]);
    const d = 0.5053 * (y1 - y2) ** 2 + 0.299 * (i1 - i2) ** 2 + 0.1957 * (q1 - q2) ** 2;
    if (d > max) hot[Math.floor(y / block) * bw + Math.floor(x / block)] = 1;
  }
  const seen = new Uint8Array(bw * bh), regions = [];
  for (let i = 0; i < hot.length; i++) {
    if (!hot[i] || seen[i]) continue;
    let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; const stack = [i]; seen[i] = 1;
    while (stack.length) { const j = stack.pop(), bx = j % bw, by = Math.floor(j / bw); x0 = Math.min(x0, bx); x1 = Math.max(x1, bx); y0 = Math.min(y0, by); y1 = Math.max(y1, by);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = bx + dx, ny = by + dy, n = ny * bw + nx; if (nx >= 0 && ny >= 0 && nx < bw && ny < bh && hot[n] && !seen[n]) { seen[n] = 1; stack.push(n); } } }
    regions.push({ x: x0 * block, y: y0 * block, w: Math.min(W, (x1 + 1) * block) - x0 * block, h: Math.min(H, (y1 + 1) * block) - y0 * block });
  }
  let marked = null;
  if (regions.length) { const c = document.createElement('canvas'); c.width = B.width; c.height = B.height; const x = c.getContext('2d'); x.drawImage(B, 0, 0); x.strokeStyle = '#ff0050'; x.lineWidth = 3; for (const r of regions) x.strokeRect(r.x + 1.5, r.y + 1.5, r.w - 3, r.h - 3); marked = c.toDataURL('image/png').split(',')[1]; }
  return { regions, marked, size: [A.width, A.height, B.width, B.height] };
};
export async function diff(b, prevPath, curPath, { threshold = 0.2, block = 32, out } = {}) {
  if (!existsSync(prevPath) || !existsSync(curPath)) return null;
  const r = await b.eval(`(${diffInPage.toString()})(${JSON.stringify(dataUrl(prevPath))}, ${JSON.stringify(dataUrl(curPath))}, ${threshold}, ${block})`);
  if (r.marked && out) write(out, r.marked);
  return { regions: r.regions, sizeChanged: r.size[0] !== r.size[2] || r.size[1] !== r.size[3], file: r.marked && out ? out : null };
}
// What sits under a region of the current page: y is in document coordinates.
export async function under(b, { x, y, w, h }) {
  return b.eval(`(() => { const vh = innerHeight; window.scrollTo(0, Math.max(0, ${y + h / 2} - vh / 2)); const cy = ${y + h / 2} - scrollY, cx = Math.min(innerWidth - 1, ${x + w / 2});
    const e = document.elementFromPoint(cx, cy); window.scrollTo(0, 0); if (!e || e === document.documentElement || e === document.body) return '(empty page area now)';
    const t = (e.innerText || e.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 24);
    return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\\s+/)[0] : '') + (t ? ' "' + t + '"' : ''); })()`);
}

// Pixels in a box of a PNG within `tol` of a colour (used by tests to prove the mask hides text).
export async function countColour(b, path, { x, y, w, h }, [r, g, bl], tol = 40) {
  return b.eval(`(async () => { const i = new Image(); i.src = ${JSON.stringify(dataUrl(path))}; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0);
    const d = x.getImageData(${Math.round(x)}, ${Math.round(y)}, ${Math.max(1, Math.round(w))}, ${Math.max(1, Math.round(h))}).data; let n = 0;
    for (let k = 0; k < d.length; k += 4) if (Math.abs(d[k] - ${r}) + Math.abs(d[k + 1] - ${g}) + Math.abs(d[k + 2] - ${bl}) <= ${tol}) n++; return n; })()`);
}

// A contact sheet: frames laid out as an <img> grid in the headless browser, with a label under each.
// frames: [{ path, label }]. Navigates the browser to about:blank; load the page again afterwards if needed.
export async function contactSheet(b, frames, outPath, { columns = 4, cellWidth = 360, title = '' } = {}) {
  await b.send('Page.navigate', { url: 'about:blank' }); await sleep(100);
  const items = frames.map((f) => ({ src: dataUrl(f.path), label: f.label || '' }));
  const size = await b.eval(`(async () => {
    document.body.style.cssText = 'margin:0;background:#fff;font:13px/1.3 system-ui,sans-serif;color:#111';
    const g = document.createElement('div'); g.style.cssText = 'display:grid;gap:12px;padding:12px;grid-template-columns:repeat(${columns}, ${cellWidth}px);width:max-content';
    if (${JSON.stringify(title)}) { const t = document.createElement('div'); t.textContent = ${JSON.stringify(title)}; t.style.cssText = 'grid-column:1/-1;font-weight:600'; g.append(t); }
    for (const it of ${JSON.stringify(items)}) { const f = document.createElement('figure'); f.style.cssText = 'margin:0'; const i = new Image(); i.src = it.src; i.style.cssText = 'width:100%;display:block;outline:1px solid #ccc'; await i.decode(); const c = document.createElement('figcaption'); c.textContent = it.label; c.style.cssText = 'padding-top:4px'; f.append(i, c); g.append(f); }
    document.body.append(g); const r = g.getBoundingClientRect(); return [Math.ceil(r.width), Math.ceil(r.height)];
  })()`);
  const r = await b.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: size[0], height: size[1], scale: 1 } });
  return write(outPath, r.result.data);
}
