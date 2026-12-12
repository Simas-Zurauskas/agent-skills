// Glyph coverage of one face, measured in the browser with CSS.getPlatformFontsForNode.
// import { probeCoverage, TEST_STRINGS } from './lib/coverage.mjs';
// const r = await probeCoverage(browser, { family: 'Inter', weight: 700, style: 'italic', text: TEST_STRINGS.lt });
// r = { faces: ['Inter'], missing: ['ą', 'ė'], fallbackFaces: ['Helvetica'] }. A letter is missing when no web font
// (an @font-face or Google Fonts face) drew it. Used by fonts.mjs; check.mjs has its own page-wide probe.

// Test strings by language. lt is the one in the plan (05 E2); others are added when language.md sources one.
export const TEST_STRINGS = {
  lt: 'ąčęėįšųūž ĄČĘĖĮŠŲŪŽ „“ – …',
  en: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 “”‘’ – — …',
};

const letters = (text) => [...new Set([...text].filter((c) => c.trim()))];

export async function probeCoverage(b, { family, weight = 400, style = 'normal', text }) {
  const chars = letters(text);
  await b.send('DOM.enable'); await b.send('CSS.enable');
  await b.eval(`(async () => {
    document.getElementById('ui-craft-probe')?.remove();
    const box = document.createElement('div'); box.id = 'ui-craft-probe';
    box.style.cssText = 'position:absolute;left:0;top:0;font-size:32px;line-height:1.2';
    box.style.fontFamily = ${JSON.stringify(`"${family}", monospace`)};
    box.style.fontWeight = ${JSON.stringify(String(weight))}; box.style.fontStyle = ${JSON.stringify(style)};
    for (const [i, c] of ${JSON.stringify(chars)}.entries()) { const s = document.createElement('span'); s.dataset.i = i; s.textContent = c; box.append(s); }
    document.body.append(box);
    await document.fonts.load(${JSON.stringify(`${style} ${weight} 32px "${family}"`)}, ${JSON.stringify(chars.join(''))}).catch(() => {});
    await document.fonts.ready; await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return true;
  })()`);
  const { result: { root } } = await b.send('DOM.getDocument', { depth: -1 });
  const { result: { nodeIds } } = await b.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '#ui-craft-probe span' });
  const faces = new Set(), fallbackFaces = new Set(), missing = [];
  for (const [i, nodeId] of nodeIds.entries()) {
    const { result } = await b.send('CSS.getPlatformFontsForNode', { nodeId });
    const used = result.fonts || [];
    for (const f of used) (f.isCustomFont ? faces : fallbackFaces).add(f.familyName);
    if (!used.some((f) => f.isCustomFont)) missing.push(chars[i]);
  }
  return { faces: [...faces], missing, fallbackFaces: missing.length ? [...fallbackFaces] : [] };
}
