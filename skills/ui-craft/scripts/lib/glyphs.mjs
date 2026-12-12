// Glyph coverage of the page's own fonts, through CSS.getPlatformFontsForNode (05 E2 method).
// For each family stack, weight and style in use, an off-screen probe holds the letters the page sets in that style
// plus the test string of the page's language; more than one face drawing it means a fallback. Each letter is then
// probed alone to name the ones that fall back. fonts.mjs checks one face before building (lib/coverage.mjs).
import { TEST_STRINGS } from './coverage.mjs';

// Letters the page sets in each style. Only Latin, Greek and Cyrillic letters are taken from the page: a Latin face
// is not expected to hold CJK or other scripts, which every system draws in its own face (derived).
const styles = () => {
  const combos = new Map();
  for (const el of document.querySelectorAll('body *')) {
    if (el.closest('script, style, noscript, template, svg, [aria-hidden="true"]')) continue;
    const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('');
    if (!text.trim()) continue;
    const r = el.getBoundingClientRect(), s = getComputedStyle(el);
    if (r.width < 1 || r.height < 1 || s.visibility === 'hidden') continue;
    const key = `${s.fontFamily}|${s.fontWeight}|${s.fontStyle}`;
    const c = combos.get(key) || { stack: s.fontFamily, weight: s.fontWeight, style: s.fontStyle, letters: new Set(), ascii: '' };
    for (const ch of text) if (ch.codePointAt(0) > 127 && /[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}]/u.test(ch) && /\p{L}/u.test(ch)) c.letters.add(ch);
    if (c.ascii.length < 8) c.ascii += (text.match(/[A-Za-z]/g) || []).join('').slice(0, 8 - c.ascii.length);
    combos.set(key, c);
  }
  const declared = new Map();
  for (const ff of document.fonts) { const fam = ff.family.replace(/^["']|["']$/g, ''); declared.set(fam, declared.get(fam) || ff.status === 'loaded'); }
  return { combos: [...combos.values()].map((c) => ({ ...c, letters: [...c.letters].join('') })), declared: [...declared] };
};

export async function glyphCheck(b, { lang, extra = '' } = {}) {
  const pageLang = (lang || (await b.eval('document.documentElement.lang || ""'))).toLowerCase().split('-')[0];
  const test = (pageLang !== 'en' && TEST_STRINGS[pageLang]) || '';
  const { combos, declared } = await b.eval(`(${styles.toString()})()`);
  const res = { fail: [], warn: [], probed: combos.length, lang: pageLang };
  if (!combos.length) return res;
  // build one probe per style: a span with ASCII letters (names the primary face), then one span per letter
  const probes = combos.map((c) => ({ ...c, chars: [...new Set([...c.letters, ...test, ...extra].filter((ch) => ch.trim()))] }));
  await b.eval(`(async () => {
    document.getElementById('ui-craft-glyphs')?.remove();
    const box = document.createElement('div'); box.id = 'ui-craft-glyphs'; box.setAttribute('aria-hidden', 'true');
    box.style.cssText = 'position:absolute;left:-20000px;top:0;width:10000px;white-space:pre;font-size:24px;line-height:1.2;pointer-events:none';
    for (const [i, p] of ${JSON.stringify(probes)}.entries()) {
      const d = document.createElement('div'); d.dataset.i = i; d.style.fontFamily = p.stack; d.style.fontWeight = p.weight; d.style.fontStyle = p.style;
      const a = document.createElement('span'); a.className = 'ascii'; a.textContent = p.ascii || 'abc'; d.append(a);
      for (const ch of p.chars) { const s = document.createElement('span'); s.textContent = ch; d.append(s); }
      box.append(d);
      try { await document.fonts.load(p.style + ' ' + p.weight + ' 24px ' + p.stack, (p.ascii || 'abc') + p.chars.join('')); } catch {}
    }
    document.body.append(box); await document.fonts.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return true;
  })()`);
  // Enabling CSS on a loaded file:// page logs an "Unsafe attempt to load URL" error; check.mjs enables it before
  // navigating and sets b.cssReady.
  if (!b.cssReady) { await b.send('DOM.enable'); await b.send('CSS.enable'); b.cssReady = true; }
  const missing = [], notLoaded = new Set();
  try {
    const { result: { root } } = await b.send('DOM.getDocument', { depth: -1 });
    const loadedNow = new Map(await b.eval(`(${styles.toString()})().declared`));
    for (const [i, p] of probes.entries()) {
      const q = async (s) => (await b.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: `#ui-craft-glyphs > div[data-i="${i}"] ${s}` })).result.nodeIds;
      const fonts = async (id) => (await b.send('CSS.getPlatformFontsForNode', { nodeId: id })).result.fonts || [];
      const [asciiNode] = await q('> span.ascii');
      const primary = (await fonts(asciiNode)).sort((x, y) => y.glyphCount - x.glyphCount)[0];
      const first = p.stack.split(',')[0].trim().replace(/^["']|["']$/g, '');
      // font-not-loaded: a family declared with @font-face that drew nothing (neither a web face nor a loaded local())
      if (declared.some(([fam]) => fam === first) && !(primary && primary.isCustomFont) && !loadedNow.get(first)) { notLoaded.add(first); continue; }
      if (!primary || !p.chars.length) continue;
      const nodes = await q('> span:not(.ascii)'), lost = new Map();
      for (const [k, id] of nodes.entries()) {
        const used = await fonts(id);
        if (!used.some((x) => x.familyName === primary.familyName)) { const by = used.map((x) => x.familyName).join(' + ') || '?'; lost.set(by, [...(lost.get(by) || []), p.chars[k]]); }
      }
      for (const [by, chars] of lost) missing.push(`${first} ${p.weight}${p.style === 'normal' ? '' : ' ' + p.style}: ${chars.join(' ')} drawn in ${by}`);
    }
  } finally { await b.eval(`document.getElementById('ui-craft-glyphs')?.remove()`); }
  const uniq = [...new Set(missing)];
  if (uniq.length) res.fail.push({ id: 'glyph-fallback', msg: `letters the font lacks, shown in a fallback face${test ? ` (test string for "${pageLang}" included)` : ''}`, count: uniq.length, samples: uniq.slice(0, 4) });
  if (notLoaded.size) res.warn.push({ id: 'font-not-loaded', msg: 'declared web fonts that did not load (fallback is showing)', count: notLoaded.size, samples: [...notLoaded].slice(0, 4) });
  return res;
}
