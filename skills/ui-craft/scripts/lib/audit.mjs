// The in-page audit: floor checks, tells and inventory. v4's function with the changes of the v5 plan, 6.4 and 6.5.
// audit runs inside the page (serialized with toString), so it must stay self-contained. Its second argument
// carries the data check.mjs reads from scripts/data (cast names, stock shadcn values, Tailwind's type scale, font
// ranks). overflow-x and clipped-text moved to layout.mjs; font-not-loaded moved to glyphs.mjs.

// Installed before any page script (Page.addScriptToEvaluateOnNewDocument). Records every animation and transition
// that starts in the first three seconds, so entrances that have already finished can still be read.
export const recorder = `(() => {
  if (window.__ucRec) return;
  const rec = window.__ucRec = { anims: [] }, seen = new WeakSet();
  const desc = (e) => !e || e.nodeType !== 1 ? '?' : e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\\s+/)[0] : '');
  const note = (a) => {
    if (!a || seen.has(a) || !a.effect) return; seen.add(a);
    let kf = []; try { kf = a.effect.getKeyframes(); } catch {}
    const t = a.effect.getTiming ? a.effect.getTiming() : {}, props = new Set(), easings = new Set([t.easing]); let blur = false;
    for (const k of kf) { for (const p in k) if (!['offset', 'computedOffset', 'easing', 'composite'].includes(p)) { props.add(p); if (p === 'filter' && /blur/.test(k[p])) blur = true; } if (k.easing) easings.add(k.easing); }
    const scroll = !!a.timeline && !(a.timeline instanceof DocumentTimeline);
    rec.anims.push({ el: a.effect.target, who: desc(a.effect.target), props: [...props], blur, easings: [...easings].filter(Boolean), iterations: t.iterations, duration: t.duration, t: performance.now(), scroll });
  };
  const sweep = () => { try { for (const a of document.getAnimations()) note(a); } catch {} };
  addEventListener('animationstart', sweep, true); addEventListener('transitionrun', sweep, true);
  const orig = Element.prototype.animate; Element.prototype.animate = function (...args) { const a = orig.apply(this, args); note(a); return a; };
  const iv = setInterval(sweep, 100); setTimeout(() => clearInterval(iv), 3000);
})();`;

export const audit = (W, D = {}) => {
  const out = { fail: [], warn: [], tells: [], inv: {}, notes: [] };
  const push = (list, id, msg, samples = []) => {
    const uniq = [...new Set(samples)];
    out[list].push({ id, msg, count: uniq.length || 1, samples: uniq.slice(0, 4) });
  };
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const colorCache = new Map();
  const rgba = (c) => {
    if (colorCache.has(c)) return colorCache.get(c);
    cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1);
    const v = [...cv.getImageData(0, 0, 1, 1).data]; colorCache.set(c, v); return v;
  };
  const over = ([r, g, b, a], [R, G, B]) => { a /= 255; return [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a)]; };
  const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const hsl = ([r, g, b]) => {
    r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    if (!d) return [0, 0, l];
    const s = d / (1 - Math.abs(2 * l - 1));
    const h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
  };
  const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const styles = new WeakMap();
  const cs = (e) => { let s = styles.get(e); if (!s) { s = getComputedStyle(e); styles.set(e, s); } return s; };
  const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'HEAD', 'META', 'LINK', 'TITLE', 'BR', 'WBR']);
  const all = [...document.querySelectorAll('body *')].filter((e) => !SKIP.has(e.tagName) && !e.closest('svg'));
  const rect = (e) => e.getBoundingClientRect();
  const shown = (e) => { const r = rect(e); if (r.width <= 1 || r.height <= 1) return false; const s = cs(e); return s.visibility !== 'hidden' && s.display !== 'none' && e.checkVisibility(); }; // checkVisibility: a closed <details> keeps boxes for text nobody sees
  const ownText = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').replace(/\s+/g, ' ').trim();
  const clip = (t, n = 36) => { t = String(t).replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  const label = (e) => clip(e.getAttribute('aria-label') || e.textContent || e.getAttribute('placeholder') || e.getAttribute('name') || e.tagName.toLowerCase(), 30) || e.tagName.toLowerCase();
  const sel = (e) => `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${e.className && typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : ''}`;
  const opacityOf = (e) => { let o = 1; for (; e && e.nodeType === 1; e = e.parentElement) o *= parseFloat(cs(e).opacity); return o; };
  const bgOf = (el) => {
    const layers = []; let img = false;
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const s = cs(e); if (s.backgroundImage !== 'none') img = true;
      const c = rgba(s.backgroundColor); if (c[3]) { layers.push(c); if (c[3] === 255) break; }
    }
    return [layers.reverse().reduce((acc, c) => over(c, acc), [255, 255, 255]), img];
  };
  const family = (s) => s.fontFamily.split(',')[0].trim().replace(/^["']|["']$/g, '');
  const SERIF = /serif$|playfair|fraunces|cormorant|georgia|times|lora|newsreader|dm serif|crimson|baskerville|garamond|merriweather|spectral|bodoni|didot|caslon|tiempos|canela|sectra|literata|libre caslon|charter|palatino|book antiqua|cambria/i;
  const isSerif = (s) => { const f = family(s); if (/sans|grotesk|mono/i.test(f)) return false; if (SERIF.test(f)) return true; const stack = s.fontFamily.toLowerCase(); return /(^|,)\s*serif\s*$/.test(stack) && !/sans-serif/.test(stack); };
  const isMono = (s) => /mono|menlo|consolas|courier|sfmono|sf mono/i.test(family(s));
  const colors = (str) => (str.match(/(rgba?\([^)]+\)|hsla?\([^)]+\)|oklch\([^)]+\)|oklab\([^)]+\)|lab\([^)]+\)|lch\([^)]+\)|color\([^)]+\)|#[0-9a-f]{3,8}\b)/gi) || []).map(rgba);
  const decorative = (e) => !!e.closest('[aria-hidden="true"], [inert]');
  const pinned = (e) => { for (; e && e.nodeType === 1; e = e.parentElement) if (/fixed|sticky/.test(cs(e).position)) return true; return false; };
  const phone = W < 600;
  const vw = innerWidth, vh = innerHeight;
  const rec = (window.__ucRec && window.__ucRec.anims) || [];
  const small48 = (e) => { if (!e || e.nodeType !== 1) return true; const r = rect(e); return r.width < 48 && r.height < 48; };

  // ---------- FLOOR ----------
  const low = [], tiny = [], invisible = [], under13 = []; let onImage = 0, under13Top = false;
  const textEls = [];
  for (const el of all) {
    const text = ownText(el).replace(/\p{Extended_Pictographic}|️|‍/gu, '').trim();
    if (text.length < 2 || !shown(el)) continue;
    const s = cs(el), px = parseFloat(s.fontSize);
    if (opacityOf(el) < 0.05) { if (!decorative(el) && !el.closest('a[href^="#"]')) invisible.push(clip(text)); continue; }
    textEls.push([el, text, s, px]);
    if (decorative(el)) continue;
    if (px < 12) tiny.push(`"${clip(text, 28)}" ${px}px`);
    else if (px < 13) { under13.push(`"${clip(text, 28)}" ${px}px`); if (rect(el).top < vh) under13Top = true; }
    if (s.webkitBackgroundClip === 'text' || s.backgroundClip === 'text') continue;
    const [bg, img] = bgOf(el);
    if (img) { onImage++; continue; }
    const c = rgba(s.color), fg = over([c[0], c[1], c[2], c[3] * opacityOf(el)], bg), cr = ratio(fg, bg);
    const large = px >= 24 || (px >= 18.66 && +s.fontWeight >= 700), need = large ? 3 : 4.5;
    if (cr < need - 0.05) low.push(`"${clip(text, 28)}" ${cr.toFixed(1)}:1, needs ${need} (${px}px ${hex(fg)} on ${hex(bg)})`);
  }
  if (low.length) push('fail', 'contrast', 'text contrast too low', low);
  if (tiny.length) push('fail', 'small-text', 'text under 12px', tiny);
  if (onImage) out.inv.textOverImage = onImage;

  const hitSel = 'a[href], button, [role=button], [role=tab], [role=link], [role=menuitem], [role=switch], [role=checkbox], [role=radio], input:not([type=hidden]), select, textarea, summary';
  const small = [], touch = [], edge = [], hits = [];
  for (const e of document.querySelectorAll(hitSel)) {
    if (!shown(e) || e.closest('svg') || decorative(e)) continue;
    let r = rect(e);
    if (e.tagName === 'INPUT' && /checkbox|radio/.test(e.type)) { const l = e.closest('label') || (e.id && document.querySelector(`label[for="${CSS.escape(e.id)}"]`)); if (l) r = rect(l); }
    if (e.tagName === 'A' && cs(e).display.startsWith('inline') && e.parentElement && ownText(e.parentElement).length > 20) continue; // links inside a sentence are exempt
    hits.push([e, r]);
  }
  // WCAG 2.5.8: an undersized target passes when a 24px box centred on it touches no other target
  const box24 = (r) => { const cx = r.left + r.width / 2, cy = r.top + r.height / 2; return { left: Math.min(r.left, cx - 12), right: Math.max(r.right, cx + 12), top: Math.min(r.top, cy - 12), bottom: Math.max(r.bottom, cy + 12) }; };
  const meet = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  for (const [e, r] of hits) {
    const w = Math.round(r.width), h = Math.round(r.height);
    if (w < 24 || h < 24) { const mine = box24(r); if (hits.some(([o, q]) => o !== e && !o.contains(e) && !e.contains(o) && meet(mine, q.width < 24 || q.height < 24 ? box24(q) : q))) small.push(`"${label(e)}" ${w}×${h}`); }
    else if (phone) {
      // corners of the first screen need about 12 mm, 73px (07 HOOBER, 6.06 px per mm, derived): a corner target under 73px
      // both ways is listed (a menu or close icon in the corner); elsewhere 44px, about 7 mm
      const y = r.top + scrollY, corner = (y < 73 || (y + r.height > vh - 73 && y < vh)) && (r.left < 73 || r.right > vw - 73);
      if (corner && w < 73 && h < 73) edge.push(`"${label(e)}" ${w}×${h}`); else if (w < 44 || h < 44) touch.push(`"${label(e)}" ${w}×${h}`);
    }
  }
  if (small.length) push('fail', 'target-size', 'targets under 24×24 and crowded by another target', small);
  if (touch.length || edge.length) push('warn', 'touch-target', `small targets on a phone layout: ${[touch.length && `${touch.length} under 44×44`, edge.length && `${edge.length} in a corner of the first screen, under about 73px both ways`].filter(Boolean).join('; ')}`, [...edge.map((t) => t + ' in a corner'), ...touch]);

  const hScroll = [], vScroll = [];
  const docScrolls = document.documentElement.scrollHeight > vh + 4;
  for (const e of all) {
    if (!shown(e)) continue; const s = cs(e), tag = e.tagName.toLowerCase();
    if (/auto|scroll/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 1 && !/^(pre|code|textarea|input|select)$/.test(tag)) hScroll.push(sel(e));
    if (/auto|scroll/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 1 && e.clientHeight > vh * 0.6 && docScrolls && !/^(textarea)$/.test(tag)) vScroll.push(sel(e));
  }
  if (hScroll.length) push('warn', 'scroll-x-inner', 'scrolls sideways inside the page (intended?)', hScroll);
  if (vScroll.length) push('warn', 'double-scroll', 'tall inner scroller inside a scrolling page (two scroll bars)', vScroll);

  const noLabel = [], noVisible = [], smallInput = [], noAuto = [];
  // sign-in and checkout fields (07 W3C-AUTH, W3C-22); "code" only with a one-time, postal or card prefix
  const AUTO = /^(full-?|first-?|last-?|given-?|family-?|user-?|sur)?name$|address|street|city|post-?code|postal|zip|card|cc-|cvc|cvv|expir|(otp|one-?time|verification|security|sms|auth)[-_]?code/i;
  for (const e of document.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=reset]):not([type=image]), select, textarea')) {
    if (!shown(e)) continue;
    const lab = e.closest('label') || (e.id && document.querySelector(`label[for="${CSS.escape(e.id)}"]`));
    const aria = e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.getAttribute('title');
    const n = e.getAttribute('placeholder') || e.getAttribute('name') || e.type || e.tagName.toLowerCase();
    if (!lab && !aria) noLabel.push(n); else if (!lab && !/checkbox|radio|search/.test(e.type || '')) noVisible.push(n);
    if (phone && parseFloat(cs(e).fontSize) < 16 && !/checkbox|radio|range|color|file/.test(e.type || '')) smallInput.push(`${n} ${parseFloat(cs(e).fontSize)}px`);
    if (!e.hasAttribute('autocomplete') && e.tagName === 'INPUT' && (/^(email|password|tel)$/.test(e.type) || AUTO.test(e.name || '') || AUTO.test(e.id || ''))) noAuto.push(`${e.type} "${n}"`);
  }
  if (noLabel.length) push('fail', 'input-label', 'inputs with no label', noLabel);
  if (noVisible.length) push('warn', 'input-visible-label', 'inputs with no visible label (a placeholder is not a label)', noVisible);
  if (smallInput.length) push('warn', 'input-zoom', 'input text under 16px on a phone (the page zooms on focus)', smallInput);
  if (noAuto.length) push('warn', 'input-autocomplete', 'sign-in or checkout fields with no autocomplete attribute', noAuto);

  const unnamed = [];
  for (const e of document.querySelectorAll('button, a[href], [role=button]')) {
    if (!shown(e)) continue;
    const named = e.textContent.trim() || e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.getAttribute('title') || e.querySelector('img[alt]:not([alt=""]), svg title');
    if (!named) unnamed.push(sel(e));
  }
  if (unnamed.length) push('fail', 'no-name', 'icon-only controls with no accessible name', unnamed);

  const noAlt = [], broken = [], noDims = [];
  for (const e of document.querySelectorAll('img')) {
    const src = clip((e.currentSrc || e.src || '').split('/').pop() || 'img', 30);
    if (!e.hasAttribute('alt')) noAlt.push(src);
    if (e.complete && e.naturalWidth === 0 && (e.currentSrc || e.src)) broken.push(src);
    else if (!e.getAttribute('width') && !e.getAttribute('height') && cs(e).aspectRatio === 'auto' && shown(e)) noDims.push(src);
  }
  if (noAlt.length) push('fail', 'img-alt', 'images with no alt attribute', noAlt);
  if (broken.length) push('fail', 'img-broken', 'images that did not load', broken);
  if (noDims.length) push('warn', 'img-dimensions', 'images with no width/height or aspect-ratio (layout jumps)', noDims);

  const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(shown);
  const h1s = hs.filter((h) => h.tagName === 'H1').length;
  if (h1s !== 1) push('warn', 'h1', h1s ? `${h1s} h1 elements (one expected)` : 'no h1');
  const skips = []; hs.reduce((prev, h) => { const lv = +h.tagName[1]; if (prev && lv > prev + 1) skips.push(`h${prev} → h${lv} "${clip(h.textContent, 24)}"`); return lv; }, 0);
  if (skips.length) push('warn', 'heading-order', 'heading levels skip', skips);
  if (!document.documentElement.getAttribute('lang')) push('fail', 'lang', 'no lang attribute on <html>');
  const vp = document.querySelector('meta[name=viewport]')?.content || '';
  if (!vp) push('warn', 'viewport', 'no viewport meta tag');
  else if (/user-scalable\s*=\s*(no|0)/i.test(vp) || /maximum-scale\s*=\s*1(\.0*)?(\D|$)/i.test(vp)) push('fail', 'zoom-disabled', `zoom is disabled (${vp})`);

  // a heading whose last line is one short word: under 15% of the widest line (derived; v4 craft.md)
  const widows = [];
  for (const h of hs.filter((x) => /^H[123]$/.test(x.tagName))) {
    const range = document.createRange(); range.selectNodeContents(h);
    const lines = [];
    for (const r of range.getClientRects()) { if (r.width < 1) continue; const l = lines.find((x) => Math.abs(x.top - r.top) < r.height / 2); if (l) { l.left = Math.min(l.left, r.left); l.right = Math.max(l.right, r.right); } else lines.push({ top: r.top, left: r.left, right: r.right }); }
    if (lines.length < 2) continue;
    const widest = Math.max(...lines.map((l) => l.right - l.left)), last = lines.sort((a, b) => a.top - b.top).at(-1), lw = last.right - last.left;
    if (lw < widest * 0.15) {
      const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let tn, lastText = null; while ((tn = walker.nextNode())) if (tn.textContent.trim()) lastText = tn;
      if (!lastText) continue;
      const lastWord = lastText.textContent.trim().split(/\s+/).at(-1);
      const t = lastText.textContent, end = t.trimEnd().length, start = t.lastIndexOf(lastWord, end);
      if (start < 0) continue;
      const wr = document.createRange(); wr.setStart(lastText, start); wr.setEnd(lastText, end); const r = wr.getBoundingClientRect();
      if (Math.abs(r.left - last.left) < 2) widows.push(`"${clip(h.textContent, 30)}" ends with "${lastWord}" alone (${Math.round(lw)} of ${Math.round(widest)}px)`);
    }
  }
  if (widows.length) push('warn', 'heading-widow', 'heading whose last line is one short word', widows);

  const long = [];
  for (const [el, text, s, px] of textEls) {
    if (!/^(P|LI|BLOCKQUOTE|DD)$/.test(el.tagName) || text.length < 240) continue;
    const lh = parseFloat(s.lineHeight) || px * 1.2, lines = Math.round(rect(el).height / lh);
    if (lines >= 3 && text.length / lines > 85) long.push(`"${clip(text, 24)}" about ${Math.round(text.length / lines)} characters per line`);
  }
  if (long.length) push('warn', 'measure', 'lines longer than about 85 characters', long);

  const transAll = all.filter((e) => shown(e) && cs(e).transitionProperty === 'all' && parseFloat(cs(e).transitionDuration) > 0);
  if (transAll.length) push('warn', 'transition-all', `transition: all on ${transAll.length} elements (name the properties)`);
  let moving = 0; const tokenNames = new Set(), customProps = new Set();
  let widthQueries = 0;
  const walk = (rules) => { for (const r of rules) {
    if (r.conditionText && /width|inline-size/.test(r.conditionText)) widthQueries++;
    if (r.style) for (const p of r.style) { if (p.startsWith('--')) customProps.add(p); if (/^--(paper|cream|parchment|ivory|sand|linen|bone)\b/.test(p)) tokenNames.add(p); }
    if (r.cssRules) walk(r.cssRules);
  } };
  for (const sheet of document.styleSheets) { try { walk(sheet.cssRules); } catch { /* cross-origin sheet */ } }
  out.inv.widthQueries = widthQueries;
  const loops = [];
  for (const e of all) { if (!shown(e)) continue; const s = cs(e);
    if (s.animationName !== 'none') { moving++; if (s.animationIterationCount.includes('infinite') && !e.closest('[role=progressbar], [aria-busy="true"]')) loops.push(`${sel(e)} (${s.animationName})`); }
    else if (parseFloat(s.transitionDuration) > 0 && /transform|all|translate|scale/.test(s.transitionProperty)) moving++;
  }
  const text = document.body.innerText || '';
  if (/lorem ipsum|dolor sit amet/i.test(text)) push('fail', 'placeholder-text', 'placeholder text left in (lorem ipsum)');
  // on a phone, the page's main action should be in the first screen (outside the header and its menu)
  if (vw <= 480) {
    const pageBg = cs(document.body).backgroundColor;
    const acts = [...document.querySelectorAll('a[href], button, [role="button"], input[type="submit"]')].filter((e) => {
      if (e.closest('header, nav, [role="banner"], [role="navigation"], [aria-hidden="true"], [inert]') || !shown(e)) return false;
      const s = cs(e), r = rect(e);
      if (r.width < 24 || r.height < 24) return false;
      const filled = rgba(s.backgroundColor)[3] > 0 && s.backgroundColor !== pageBg;
      const boxed = parseFloat(s.borderTopWidth) >= 1 && s.borderTopStyle !== 'none' && parseFloat(s.borderBottomWidth) >= 1;
      return filled || boxed;
    });
    const top = (e) => rect(e).top + scrollY;
    if (acts.length && !acts.some((e) => top(e) >= 0 && top(e) + rect(e).height <= vh))
      push('warn', 'action-below-fold', 'no button in the first phone screen outside the header: the main action needs a scroll', acts.slice(0, 3).map((e) => `"${clip(e.textContent || e.value, 24)}" at ${Math.round(top(e))}px`));
  }
  out.invisible = invisible;

  // ---------- TELLS ----------
  const tell = (id, msg, samples) => push('tells', id, msg, samples);
  const gradText = [], purple = [], glass = [], glow = [], ghost = [], stripe = [], hard = [];
  let gradients = 0;
  const HIT = /^(BUTTON|A|INPUT|SELECT|TEXTAREA|LABEL|SUMMARY)$/;
  const cards = [];
  for (const e of all) {
    if (!shown(e)) continue; const s = cs(e), r = rect(e);
    const bi = s.backgroundImage;
    if (bi.includes('gradient')) {
      if (s.webkitBackgroundClip === 'text' || s.backgroundClip === 'text') gradText.push(`"${clip(e.textContent, 28)}"`);
      else if (r.width * r.height > 2000) gradients++;
      if (colors(bi).some((c) => { const [h, sat, l] = hsl(c); return c[3] > 60 && h >= 245 && h <= 300 && sat > 0.35 && l > 0.25 && l < 0.8; })) purple.push(`${e.tagName.toLowerCase()} ${Math.round(r.width)}×${Math.round(r.height)}`);
    }
    // blur on a sticky or fixed bar is not a tell any more (01 designpixil-832-sites)
    if (((s.backdropFilter && s.backdropFilter !== 'none') || (s.webkitBackdropFilter && s.webkitBackdropFilter !== 'none')) && !pinned(e)) glass.push(`${e.tagName.toLowerCase()} ${Math.round(r.width)}×${Math.round(r.height)}`);
    const radius = parseFloat(s.borderTopLeftRadius) || 0;
    const bw = ['Top', 'Right', 'Bottom', 'Left'].map((k) => (rgba(s[`border${k}Color`])[3] > 20 && s[`border${k}Style`] !== 'none' ? parseFloat(s[`border${k}Width`]) : 0));
    const hasBorder = bw.some((w) => w > 0);
    let wideSoft = false;
    if (s.boxShadow !== 'none') for (const sh of s.boxShadow.split(/,(?![^(]*\))/)) {
      const c = colors(sh)[0] || [0, 0, 0, 255], nums = (sh.replace(/(rgba?|hsla?|oklch|oklab|lab|lch|color)\([^)]+\)/gi, '').match(/-?[\d.]+px/g) || []).map(parseFloat);
      const [x = 0, y = 0, blur = 0] = nums, [, sat] = hsl(c);
      if (Math.abs(x) < 1 && Math.abs(y) < 1 && blur >= 20 && sat > 0.4 && c[3] > 40 && !sh.includes('inset')) glow.push(`${e.tagName.toLowerCase()} glow ${hex(c)} blur ${blur}px`);
      if (blur >= 20 && !sh.includes('inset')) wideSoft = true;
      if (blur === 0 && (Math.abs(x) >= 3 || Math.abs(y) >= 3) && !sh.includes('inset') && c[3] > 40) hard.push(`${sel(e)} ${x}px ${y}px`);
    }
    const big = r.width >= 120 && r.height >= 60;
    if (big && !HIT.test(e.tagName) && hasBorder && wideSoft) ghost.push(e);
    if (big && radius > 0) { const max = Math.max(...bw), others = bw.filter((w) => w < max); if (max >= 3 && others.length === 3 && others.every((w) => w <= 1)) stripe.push(`"${clip(e.textContent, 24)}"`); }
    if (big && !HIT.test(e.tagName) && radius >= 4 && (s.boxShadow !== 'none' || hasBorder)) cards.push({ e, r, radius, shadow: s.boxShadow });
  }
  const fading = ' (fading on builders, still a default for some models)';
  if (gradText.length) tell('gradient-text', 'gradient text' + fading, gradText);
  if (purple.length) tell('purple-gradient', 'purple / indigo / violet gradient' + fading, purple);
  if (gradients >= 3) tell('gradients', `decorative gradients on ${gradients} elements`);
  if (glass.length) tell('glass', 'backdrop blur (glass) away from a sticky or fixed bar', glass);
  if (glow.length) tell('glow', 'coloured glow with no offset', glow);
  if (ghost.length >= 3) tell('ghost-card', `hairline border plus wide soft shadow on ${ghost.length} boxes`);
  if (stripe.length) tell('side-stripe', 'coloured stripe on one side of a rounded box (does it encode a state?)', stripe);
  if (hard.length >= 3) tell('hard-shadow', `hard offset shadows with no blur on ${hard.length} boxes`, hard);
  const nested = cards.filter((c) => cards.some((p) => p.e !== c.e && p.e.contains(c.e)));
  if (nested.length) tell('nested-cards', `cards inside cards (${nested.length})`, nested.map((c) => `"${clip(c.e.textContent, 24)}"`));
  if (cards.length >= 5) { const rset = new Set(cards.map((c) => c.radius)), sset = new Set(cards.map((c) => c.shadow));
    if (rset.size === 1 && sset.size === 1 && cards[0].shadow !== 'none') tell('kit-defaults', `${cards.length} boxes share one radius (${cards[0].radius}px) and one shadow: hierarchy is not shown in depth`); }

  // identical repeated blocks: 3+ siblings of the same size, each a heading plus text
  const groups = [], tiles = [];
  const iconish = (x) => x.querySelector('svg, img, i') || /^(\p{Extended_Pictographic}|️|‍|\s)+$/u.test(x.textContent.trim());
  const isTile = (x) => { const r = rect(x), s = cs(x); return r.width >= 16 && r.height >= 16 && r.width < 64 && r.height < 64 && rgba(s.backgroundColor)[3] > 10 && parseFloat(s.borderTopLeftRadius) > 0 && iconish(x); };
  for (const p of new Set(all.map((e) => e.parentElement))) {
    if (!p) continue; const kids = [...p.children].filter(shown); if (kids.length < 3) continue;
    const same = kids.filter((k) => Math.abs(rect(k).width - rect(kids[0]).width) < 4 && k.querySelector('h2,h3,h4,h5,h6,strong,b') && k.querySelector('p,span,li') && rect(k).height > 80);
    if (same.length >= 3 && same.length === kids.length) groups.push({ n: same.length, icon: same.every((k) => k.querySelector('svg, img, i')), card: same.every((k) => cards.some((c) => c.e === k)), sample: clip(same[0].querySelector('h2,h3,h4,h5,h6,strong,b').textContent, 24) });
    const tiled = kids.filter((k) => isTile(k) || [...k.querySelectorAll('*')].some((x) => !x.closest('svg') && isTile(x)));
    if (tiled.length >= 3 && !kids.every(isTile)) tiles.push(`${tiled.length}× in ${sel(p)}, starting "${clip(tiled[0].textContent, 24)}"`);
  }
  const idGrid = groups.filter((g) => g.icon || g.card);
  if (idGrid.length) tell('identical-blocks', 'rows of identical blocks (same size, each a heading and text)', idGrid.map((g) => `${g.n}× ${g.card ? 'card' : 'block'}${g.icon ? ' with icon' : ''}, starting "${g.sample}"`));
  if (tiles.length) tell('icon-tile', 'an icon in a tinted rounded square beside every item', tiles);

  const eyebrows = [], pills = [], accents = [], tight = [], italicSerif = [];
  const isCaps = (t, s) => s.textTransform === 'uppercase' || (t === t.toUpperCase() && /\p{Lu}{3,}/u.test(t));
  for (const h of hs) {
    const s = cs(h), hpx = parseFloat(s.fontSize), ht = h.textContent.trim();
    if (/^H[123]$/.test(h.tagName)) {
      let prev = h.previousElementSibling;
      if (!prev && h.parentElement && !/^(BODY|MAIN)$/.test(h.parentElement.tagName)) prev = h.parentElement.previousElementSibling;
      if (prev && shown(prev)) {
        const t = prev.textContent.trim();
        if (t && t.length < 40 && prev.querySelectorAll('*').length <= 3) {
          const leaf = [...prev.querySelectorAll('*')].reverse().find((x) => ownText(x)) || prev, ls = cs(leaf), lpx = parseFloat(ls.fontSize);
          const tracked = parseFloat(ls.letterSpacing) / lpx >= 0.04;
          const r = rect(prev), ps = cs(prev), pill = parseFloat(ps.borderTopLeftRadius) >= r.height / 2 - 1 && r.height < 48 && (rgba(ps.backgroundColor)[3] > 10 || parseFloat(ps.borderTopWidth) > 0);
          if (pill) pills.push(`"${clip(t, 24)}" above "${clip(ht, 20)}"`);
          else if ((lpx <= 14 || lpx <= hpx * 0.45) && (isCaps(t, ls) || tracked)) eyebrows.push(`"${clip(t, 24)}" above "${clip(ht, 20)}"`);
        }
      }
    }
    if (/^H[12]$/.test(h.tagName)) {
      for (const c of h.querySelectorAll('em, i, span, strong, b, mark, u')) {
        const t = c.textContent.trim(); if (!t || t.length >= ht.length * 0.6) continue; const k = cs(c);
        if (k.fontStyle !== s.fontStyle || k.color !== s.color || family(k) !== family(s) || (k.backgroundImage !== 'none' && k.backgroundImage !== s.backgroundImage)) { accents.push(`"${clip(t, 20)}" in "${clip(ht, 28)}"`); break; }
      }
      if (s.fontStyle === 'italic' && isSerif(s)) italicSerif.push(`"${clip(ht, 24)}"`);
    }
  }
  // tracking tied to size (type.md 5): under 56px no tighter than -0.03em, never tighter than -0.05em;
  // exactly -0.05em on text under 24px is Tailwind's tracking-tighter left on small text (06 W1)
  for (const [, t, s, px] of textEls) {
    const em = (parseFloat(s.letterSpacing) || 0) / px;
    if (Math.abs(em + 0.05) < 0.002 && px < 24) tight.push(`"${clip(t, 24)}" -0.05em at ${px}px (Tailwind's tracking-tighter on small text)`);
    else if (em < -0.0505) tight.push(`"${clip(t, 24)}" ${em.toFixed(3)}em at ${px}px (tighter than -0.05em)`);
    else if (px < 56 && em < -0.0305) tight.push(`"${clip(t, 24)}" ${em.toFixed(3)}em at ${px}px (under 56px, tighter than -0.03em)`);
  }
  if (eyebrows.length) tell('eyebrow', 'small tracked or all-caps label above a heading', eyebrows);
  if (pills.length) tell('badge-above-heading', 'badge pill above a heading', pills);
  if (accents.length) tell('accent-word', 'one word or phrase in a headline styled differently', accents);
  if (tight.length) tell('tight-tracking', 'type tracked tighter than its size allows', tight);
  if (italicSerif.length) tell('italic-serif-display', 'italic serif display headline', italicSerif);
  // 12 to under 13px: listed in the first screen or on over 10% of text elements (10% derived; 13px line 01 section 6 item 10)
  if (under13.length && (under13Top || under13.length > textEls.length * 0.1)) tell('text-under-13', `text from 12 to under 13px${under13Top ? ' in the first screen' : ` on ${under13.length} of ${textEls.length} text elements`}`, under13);

  const caps = [], monoLabels = [], dots = [], arrows = [], numbered = [], emoji = [], stats = [], centered = [];
  let blocks = 0, dashes = 0;
  for (const [el, t, s, px] of textEls) {
    if (isCaps(t, s) && t.replace(/[^\p{L}]/gu, '').length >= 4 && !/^H[1-6]$/.test(el.tagName)) caps.push(clip(t, 20));
    if (isMono(s) && px <= 13 && t.length < 40 && !el.closest('pre, code, kbd, samp, textarea')) monoLabels.push(clip(t, 20));
    if (/\S\s[·•]\s\S/.test(t) && t.length < 80) dots.push(clip(t, 30));
    if (el.closest('a, button') && /(→|->|›|»|➜|⟶)\s*$/.test(t)) arrows.push(clip(t, 24));
    if (/^0[1-9](\s*[./—–-])?$/.test(t) || /^0[1-9]\s*[./—–-]\s/.test(t)) numbered.push(clip(t, 16));
    dashes += (t.match(/\s—\s/g) || []).length;
    if (px >= 28 && /^[~≈<>]?[€$£]?\d[\d.,\s]*\s?(%|\+|k|K|M|B|x|×|ms|s|h|min)?\+?$/.test(t) && t.length <= 9) stats.push(t);
    if (/^(P|H[1-6]|LI)$/.test(el.tagName)) { blocks++; if (s.textAlign === 'center') centered.push(1); }
  }
  for (const el of all) { const raw = ownText(el); if (raw && shown(el) && /^(\p{Extended_Pictographic}|️|‍|\s)+$/u.test(raw)) emoji.push(raw.trim()); }
  if (caps.length >= 6) tell('caps-labels', `all-caps labels (${caps.length})`, caps);
  if (monoLabels.length >= 3) tell('mono-labels', `monospace on small labels (${monoLabels.length}): is it code or data?`, monoLabels);
  if (dots.length >= 2) tell('middle-dots', 'meta strings joined with middle dots', dots);
  if (arrows.length >= 2) tell('arrow-links', 'arrows glued to link or button text', arrows);
  if (numbered.length >= 2) tell('numbered-markers', '01 / 02 / 03 markers (a real sequence?)', numbered);
  if (emoji.length >= 2) tell('emoji-icons', 'emoji used as icons', emoji);
  if (dashes >= 4) tell('em-dashes', `${dashes} spaced em dashes in the copy`);
  if (stats.length >= 3) tell('stat-strip', 'row of big numbers (is every number real?)', stats);
  if (blocks >= 8 && centered.length / blocks > 0.6) tell('all-centred', `${Math.round((centered.length / blocks) * 100)}% of text blocks are centred`);
  if (loops.length) tell('loops', 'animations that never stop (a true live state?)', loops);
  const stock = (text.match(/\b(elevate[sd]?|seamless(ly)?|unlock(s|ed|ing)?|supercharge[sd]?|effortless(ly)?|world-class|cutting-edge|next-generation|reimagine[sd]?|revolutioni[sz]e[sd]?|game-chang(er|ing)|delve|tapestry|empower(s|ed|ing)?|leverage[sd]?|ai-powered|scroll to explore)\b/gi) || []).map((w) => w.toLowerCase());
  if (stock.length) tell('stock-copy', 'stock marketing words', stock);
  // invented facts: v4's names and figures, plus ratings, review and follower counts, scarcity and countdowns (07 FTC-QA)
  const FAKE = /\b(John Doe|Jane Doe|Acme( Inc| Corp)?|Lorem|99\.9+%)|★{3,}|\b[1-5]\.\d\s?(\/\s?5|out of 5|stars?)\b|\brated [1-5]\.\d\b|\b[\d,.]+[kKmM]?\+?\s(reviews|ratings|followers)\b|\bonly \d+ left\b|\b(offer|sale|deal) ends in\b|\b\d\d:\d\d:\d\d\b/gi;
  const fake = text.match(FAKE) || [];
  if (fake.length) tell('placeholder-facts', 'placeholder names or invented-sounding figures, ratings, counts or countdowns', fake);

  // the names models invent (tells.md 4; 02 TASTE, POLI)
  const cast = [...(D.cast?.people || []), ...(D.cast?.companies || [])];
  const castHits = cast.length ? [...new Set(text.match(new RegExp(`\\b(${cast.join('|')})\\b`, 'g')) || [])] : [];
  if (castHits.length >= 2) tell('default-cast', 'names models invent for people and companies', castHits);
  // a drawn phone status bar: 9:41 in the top 60px of a box at most 430px wide (02 POLI)
  const bar = textEls.filter(([el, t]) => /^9:41$/.test(t) && (() => { const y = rect(el).top; for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) { const r = rect(p); if (r.width <= 430 && y - r.top < 60 && y >= r.top) return true; } return false; })());
  if (bar.length) tell('fake-status-bar', 'a drawn phone status bar (9:41)', bar.map(([el]) => sel(el)));
  // a greeting with a name as the first heading of an app screen ([practice]: one screenshot of no-skill app screens, 02 SHOT-matrix)
  const first = hs[0], ft = first ? first.textContent.trim() : '', greet = ft.match(/^(good\s+(morning|afternoon|evening|day)|hello|hi|hey|welcome back)/i);
  if (greet && /^(\s*,|!?\s+\p{Lu})/u.test(ft.slice(greet[0].length))) tell('greeting-header', 'a greeting with a name as the first heading', [clip(ft, 30)]);
  // Lucide as shipped: eight or more icons, all stroke 2 and one size (02 LPG-72)
  const luc = [...document.querySelectorAll('svg')].filter((s) => /\blucide\b/.test(s.getAttribute('class') || '') && shown(s));
  if (luc.length >= 8) { const sw = new Set(luc.map((s) => parseFloat(s.getAttribute('stroke-width') || cs(s).strokeWidth))), sz = new Set(luc.map((s) => `${Math.round(rect(s).width)}×${Math.round(rect(s).height)}`));
    if (sw.size === 1 && sw.has(2) && sz.size === 1) tell('lucide-default', `${luc.length} Lucide icons, all stroke 2 at ${[...sz][0]}`); }
  // stock shadcn theme values on the root (06 X1, H1)
  const rootS = getComputedStyle(document.documentElement), norm = (v) => v.trim().replace(/\s+/g, ' ');
  const shad = Object.entries(D.shadcn || {}).filter(([k, v]) => norm(rootS.getPropertyValue(k)) === v).map(([k, v]) => `${k}: ${v}`);
  if (shad.length >= 2) tell('shadcn-stock', 'stock shadcn theme values', shad);
  // Tailwind's type scale unchanged: five or more sizes, all on the default steps (05 E19)
  const sizesUsed = [...new Set(textEls.map(([, , , px]) => Math.round(px * 100) / 100))];
  if (D.scale && sizesUsed.length >= 5 && sizesUsed.every((px) => D.scale.some((x) => Math.abs(x - px) < 0.05))) tell('stock-scale', `all ${sizesUsed.length} text sizes are Tailwind's default steps (fine on a working screen)`, sizesUsed.map((x) => x + 'px'));
  // one radius on everything: buttons, fields, boxes, images and tags (02 WELLS)
  const kinds = new Map(), radiiSeen = new Set();
  const kindOf = (e, s, r) => {
    if (/^(BUTTON)$/.test(e.tagName) || e.getAttribute('role') === 'button' || /^(submit|button)$/.test(e.type || '') && e.tagName === 'INPUT') return 'button';
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) && !/checkbox|radio|range|hidden/.test(e.type || '')) return 'field';
    if (/^(IMG|VIDEO|CANVAS|PICTURE)$/.test(e.tagName)) return 'image';
    if (e.tagName === 'A' && rgba(s.backgroundColor)[3] > 10) return 'button';
    if (r.height < 36 && rgba(s.backgroundColor)[3] > 10 && ownText(e)) return 'tag';
    if (r.width >= 120 && r.height >= 60 && !HIT.test(e.tagName) && (s.boxShadow !== 'none' || rgba(s.backgroundColor)[3] > 10 || parseFloat(s.borderTopWidth) > 0)) return 'box';
    return null;
  };
  for (const e of all) { if (!shown(e)) continue; const s = cs(e), r = rect(e), rad = parseFloat(s.borderTopLeftRadius) || 0; if (!rad || rad >= Math.min(r.width, r.height) / 2 - 1 || rad >= 999) continue; const k = kindOf(e, s, r); if (!k) continue; radiiSeen.add(Math.round(rad)); kinds.set(k, Math.round(rad)); }
  if (radiiSeen.size === 1 && kinds.size >= 4) tell('uniform-radius', `one ${[...radiiSeen][0]}px radius on ${[...kinds.keys()].join(', ')}`);
  // a noise layer over the whole page (05 E51, E34)
  const grainy = (s) => /feTurbulence|noise|grain/i.test(s.backgroundImage) || (/url\(/.test(s.filter) && (() => { const m = s.filter.match(/url\(["']?#([^"')]+)/); const f = m && document.getElementById(m[1]); return !!(f && f.querySelector('feTurbulence')); })());
  const grain = [];
  for (const e of [document.documentElement, document.body, ...all]) { if (!e) continue; const s = cs(e), r = rect(e), vis = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
    if (s.pointerEvents === 'none' && vis > vw * vh * 0.8 && grainy(s)) grain.push(sel(e));
    if (e === document.documentElement || e === document.body || vis > vw * vh * 0.8) for (const p of ['::before', '::after']) { const ps = getComputedStyle(e, p); if (ps.content !== 'none' && ps.pointerEvents === 'none' && parseFloat(ps.width) * parseFloat(ps.height) > vw * vh * 0.8 && grainy(ps)) grain.push(sel(e) + p); } }
  if (grain.length) tell('grain-overlay', 'a noise layer over the whole page', grain);
  // the pricing, numbered steps and FAQ set (02 BAG-10)
  const ht3 = hs.map((h) => h.textContent.trim());
  if (ht3.some((t) => /\b(pricing|plans|prices?)\b/i.test(t)) && ht3.some((t) => /\b(how it works|(three|four|\d) (simple |easy )?steps)\b|^(step\s*)?0?\d\s*[.:)—–-]\s/i.test(t)) && ht3.some((t) => /\b(faq|frequently asked|questions)\b/i.test(t))) tell('section-mix', 'the pricing, numbered steps and FAQ set of sections');
  // motion habits read from the load recorder: blur-and-fade entrances and overshoot on colour or opacity
  const byEl = new Map(); for (const a of rec) { if (a.scroll) continue; const m = byEl.get(a.el) || { who: a.who, blur: false, opacity: false }; if (a.blur) m.blur = true; if (a.props.includes('opacity')) m.opacity = true; byEl.set(a.el, m); }
  const fb = [...byEl.values()].filter((m) => m.blur && m.opacity).map((m) => m.who);
  if (fb.length) tell('fade-blur-entrance', 'entrances that fade and blur in', fb);
  const overshoot = (ease) => { const m = /cubic-bezier\(([^)]+)\)/.exec(ease || ''); if (!m) return false; const [, y1, , y2] = m[1].split(',').map(parseFloat); return y1 < 0 || y1 > 1 || y2 < 0 || y2 > 1; };
  const COLORISH = /^(opacity|color|background-color|background|backgroundColor)$/;
  const bounce = [];
  for (const e of all) { const s = cs(e); if (s.transitionProperty === 'none' || !(parseFloat(s.transitionDuration) > 0)) continue;
    const props = s.transitionProperty.split(',').map((p) => p.trim()), eases = s.transitionTimingFunction.split(/,(?![^(]*\))/).map((x) => x.trim());
    props.forEach((p, i) => { if (COLORISH.test(p) && overshoot(eases[i % eases.length])) bounce.push(`${sel(e)} ${p}`); }); }
  for (const a of rec) if (a.props.some((p) => COLORISH.test(p)) && a.easings.some(overshoot)) bounce.push(`${a.who} ${a.props.filter((p) => COLORISH.test(p)).join(', ')}`);
  if (bounce.length) tell('overshoot-effects', 'overshooting easing on colour or opacity (bounce belongs to movement)', bounce);
  // confetti, by class, id, script name or the libraries' globals (02 DA-sol)
  const conf = [...document.querySelectorAll('[class*="confetti" i], [id*="confetti" i], script[src*="confetti" i]')].map(sel);
  if (typeof window.confetti === 'function') conf.push('window.confetti'); if (window.JSConfetti) conf.push('JSConfetti');
  if (conf.length) tell('confetti', 'confetti', conf);

  // palette-level tells
  const bodyBg = bgOf(document.body)[0], [bh, bs, bl] = hsl(bodyBg);
  const accentsUsed = new Map();
  for (const e of all) { if (!shown(e)) continue; const s = cs(e);
    for (const c of [rgba(s.backgroundColor), ...(ownText(e) ? [rgba(s.color)] : [])]) { if (c[3] < 200) continue; const [h, sat, l] = hsl(c); if (sat > 0.35 && l > 0.2 && l < 0.8) { const k = hex(c); accentsUsed.set(k, (accentsUsed.get(k) || 0) + 1); } } }
  const acc = [...accentsUsed.keys()].map((k) => [k, hsl(rgba(k))]);
  const h1 = hs.find((h) => h.tagName === 'H1') || hs[0];
  const cream = bl >= 0.88 && bl < 0.99 && bh >= 25 && bh <= 75 && bodyBg[0] - bodyBg[2] >= 5 && bs >= 0;
  const serifDisplay = !!h1 && isSerif(cs(h1));
  const terracotta = acc.filter(([, [h, sat, l]]) => h >= 5 && h <= 32 && sat >= 0.35 && l >= 0.3 && l <= 0.68).map(([k]) => k);
  const parts = [cream && `warm cream page ${hex(bodyBg)}`, serifDisplay && `serif display (${family(cs(h1))})`, terracotta.length && `terracotta / clay accent ${terracotta[0]}`, tokenNames.size && `tokens named ${[...tokenNames].slice(0, 3).join(', ')}`].filter(Boolean);
  if (cream && parts.length >= 2) tell('cream-serif-terracotta', 'the warm "tasteful" default', parts);
  const neon = acc.filter(([, [h, sat, l]]) => sat >= 0.75 && l >= 0.45 && l <= 0.7 && ((h >= 60 && h <= 170) || h <= 20 || h >= 340)).map(([k]) => k);
  if (lum(bodyBg) < 0.02 && neon.length) tell('dark-neon', 'near-black page with a neon or acid accent', [`page ${hex(bodyBg)}`, `accent ${neon[0]}`]);
  const STOCK = { '#6366f1': 'indigo-500', '#4f46e5': 'indigo-600', '#8b5cf6': 'violet-500', '#7c3aed': 'violet-600', '#a855f7': 'purple-500', '#9333ea': 'purple-600', '#615fff': 'indigo-500', '#4f39f6': 'indigo-600', '#8e51ff': 'violet-500', '#7f22fe': 'violet-600', '#ad46ff': 'purple-500', '#9810fa': 'purple-600' };
  const near = (a, b) => rgba(a).slice(0, 3).every((v, i) => Math.abs(v - rgba(b)[i]) <= 5);
  const stockHits = [...accentsUsed.keys()].flatMap((k) => Object.keys(STOCK).filter((s) => near(k, s)).map((s) => `${k} (Tailwind ${STOCK[s]})`));
  if (stockHits.length) tell('stock-accent', "the framework's stock purple as the accent", stockHits);

  // ---------- INVENTORY ----------
  const fams = new Map(), sizes = new Map(), bodySizes = new Set(), weights = new Set(), textColors = new Map(), bgColors = new Map(), radii = new Map(), shadows = new Set();
  for (const [el, t, s, px] of textEls) {
    const f = family(s), role = el.closest('h1,h2,h3') ? 'headings' : 'text';
    const r = fams.get(f) || { headings: 0, text: 0 }; r[role] += t.length; fams.set(f, r);
    sizes.set(px, (sizes.get(px) || 0) + 1); weights.add(s.fontWeight);
    if (/^(P|LI|DD|DT|TD|TH|BLOCKQUOTE|FIGCAPTION)$/.test(el.tagName) && !el.closest('h1,h2,h3,h4,h5,h6,button,a,label')) bodySizes.add(px);
    const c = hex(over(rgba(s.color), bgOf(el)[0])); textColors.set(c, (textColors.get(c) || 0) + t.length);
  }
  let adjustNone = 0;
  for (const e of all) { const s = cs(e); if (s.forcedColorAdjust === 'none') adjustNone++; if (!shown(e)) continue; const c = rgba(s.backgroundColor), r = rect(e);
    if (c[3] > 200) bgColors.set(hex(c), (bgColors.get(hex(c)) || 0) + r.width * r.height);
    const rad = parseFloat(s.borderTopLeftRadius); if (rad > 0 && r.width > 20) radii.set(rad >= r.height / 2 ? 'pill' : Math.round(rad), (radii.get(rad >= r.height / 2 ? 'pill' : Math.round(rad)) || 0) + 1);
    if (s.boxShadow !== 'none') shadows.add(s.boxShadow);
  }
  const top = (m, n) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k]) => k);
  const REFLEX = /^(inter|roboto|open sans|lato|poppins|montserrat|manrope|space grotesk|space mono|playfair display|fraunces|cormorant( garamond)?|instrument (serif|sans)|geist( mono| sans)?|google sans flex|satoshi|outfit|dm sans|dm serif (display|text)|dm mono|ibm plex (sans|mono|serif)|plus jakarta sans|syne|newsreader|lora|crimson (pro|text)|cabinet grotesk|clash display|general sans|bricolage grotesque|jetbrains mono)$/i;
  const SYSTEM = /^(system-ui|-apple-system|blinkmacsystemfont|ui-sans-serif|ui-serif|arial|helvetica|helvetica neue|segoe ui|sans-serif|serif|times|times new roman)$/i;
  const rank = (f) => (D.ranks || {})[f];
  const famList = [...fams.entries()].sort((a, b) => b[1].headings + b[1].text - (a[1].headings + a[1].text));
  const roles = (r) => [r.headings && 'headings', r.text && 'text'].filter(Boolean).join(', ');
  out.inv.fonts = famList.map(([f, r]) => `${f} (${roles(r)}${rank(f) ? `, Google Fonts #${rank(f)}` : ''})`);
  const reflex = famList.filter(([f]) => REFLEX.test(f)).map(([f, r]) => `${f} (${roles(r)})`);
  if (reflex.length) tell('reflex-fonts', 'faces models reach for by habit (fine with a reason from the subject)', reflex);
  // a top-100 face on headings needs a reason (05 E1); reflex-fonts already covers its own list
  const headFams = [...new Set(hs.filter((h) => /^H[123]$/.test(h.tagName)).map((h) => family(cs(h))))];
  const popular = headFams.filter((f) => rank(f) <= 100 && !REFLEX.test(f)).map((f) => `${f} #${rank(f)} (Google Fonts, snapshot ${D.fetched || 'undated'})`);
  if (popular.length) tell('popular-font', 'a top-100 Google face on headings (give it a reason)', popular);
  if (h1 && SYSTEM.test(family(cs(h1)))) tell('system-display', `the main heading is set in a system default (${family(cs(h1))})`);
  if (famList.length === 1 && textEls.length > 12) out.inv.singleFamily = true;
  out.inv.families = famList.length;
  out.inv.sizes = [...sizes.keys()].sort((a, b) => a - b);
  out.inv.bodySizes = [...bodySizes].sort((a, b) => a - b);
  out.inv.weights = [...weights].sort();
  out.inv.textColors = top(textColors, 8); out.inv.textColorCount = textColors.size;
  out.inv.surfaces = top(bgColors, 8); out.inv.surfaceCount = bgColors.size;
  out.inv.radii = [...radii.keys()].sort((a, b) => (a === 'pill') - (b === 'pill') || a - b);
  out.inv.shadows = shadows.size;
  out.inv.page = hex(bodyBg);
  out.inv.accents = top(accentsUsed, 6);
  out.inv.cards = cards.length; out.inv.gradients = gradients; out.inv.animated = moving;
  out.inv.customProps = customProps.size;
  out.inv.forcedAdjustNone = adjustNone;
  out.inv.animationsAtLoad = rec.filter((a) => a.t < 3000 && !a.scroll).length;
  out.inv.runningNow = document.getAnimations().filter((a) => a.playState === 'running').length;
  const ICONS = [['Lucide', 'svg.lucide, [class*="lucide-"]'], ['Heroicons', 'svg[data-slot="icon"]'], ['Material Symbols', '[class*="material-symbols"], .material-icons'], ['Font Awesome', '[class*="fa-"], .svg-inline--fa'], ['Phosphor', '[class^="ph-"], [class*=" ph-"], i.ph'], ['Tabler', '.tabler-icon, [class*="ti-"]'], ['Bootstrap Icons', '[class*="bi-"]'], ['Feather', 'svg.feather']];
  out.inv.iconSets = ICONS.filter(([, q]) => { try { return !!document.querySelector(q); } catch { return false; } }).map(([n]) => n);
  return out;
};

// text that is still invisible after the whole page has been scrolled
export const stillHidden = () => {
  const hidden = [];
  for (const el of document.querySelectorAll('body *')) {
    const t = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').trim();
    if (t.length < 2 || el.closest('[aria-hidden="true"], [inert], a[href^="#"], svg, script, style, noscript, template')) continue;
    const r = el.getBoundingClientRect(); if (r.width <= 1 || r.height <= 1) continue;
    let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.visibility === 'hidden' || s.display === 'none') { o = 1; break; } o *= parseFloat(s.opacity); }
    if (o < 0.05) hidden.push(t.replace(/\s+/g, ' ').slice(0, 30));
  }
  return [...new Set(hidden)];
};
