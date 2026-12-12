// node scan.mjs <project-dir> [--json]
// Reports which design context a project has, in the lookup order of references/systems.md section 1, and whether
// its look is an untouched library default (references/systems.md, Is it a library default?). File search only:
// no browser, no network, nothing leaves the machine.
//   1. design-system server or skill hints in agent config files (.mcp.json, .cursor/, .vscode/, .claude/,
//      CLAUDE.md, AGENTS.md, GEMINI.md, .github/copilot-instructions.md)
//   2. a Figma link       3. DESIGN.md and the files it references with @path
//   4. token files, components.json, the Tailwind or CSS theme, the component folder
// Stock hits are the signals of note 06 section 3.3, read from data/stock.json (shadcnRoot and scan blocks); each
// signal counts once. Three or more hits with no DESIGN.md: "library default".
// Exit code 0 (the scan informs; it never fails), 2 on usage error.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2), json = args.includes('--json'), dir = args.find((a) => !a.startsWith('--'));
if (!dir || !existsSync(dir) || !statSync(dir).isDirectory()) { console.error('usage: node scan.mjs <project-dir> [--json]'); process.exit(2); }
const root = resolve(dir);
const stock = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'data', 'stock.json'), 'utf8'));
const SKIP = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'out', 'coverage', '.turbo', '.vercel', '.svelte-kit', '.nuxt', 'vendor', '.cache']);
const TEXT = /\.(css|scss|sass|less|ts|tsx|js|jsx|mjs|cjs|html|vue|svelte|astro|json|md|mdx|ya?ml|toml)$/i;

const files = [];
(function walk(d, depth) {
  if (depth > 12 || files.length > 20000) return;
  let entries; try { entries = readdirSync(d, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const p = join(d, e.name);
    if (e.isDirectory()) { if (!SKIP.has(e.name)) walk(p, depth + 1); }
    else if (e.isFile() && TEXT.test(e.name)) { try { if (statSync(p).size <= 512 * 1024) files.push(p); } catch {} }
  }
})(root, 0);
const rel = (p) => relative(root, p) || '.';
const cache = new Map(), read = (p) => { if (!cache.has(p)) { try { cache.set(p, readFileSync(p, 'utf8')); } catch { cache.set(p, ''); } } return cache.get(p); };
const lineOf = (text, index) => text.slice(0, index).split('\n').length;
const ext = (p) => extname(p).slice(1).toLowerCase();

// ---- design context ----
const ctx = { servers: [], figma: [], designMd: [], tokens: [], componentsJson: null, theme: [], components: [] };
const AGENT = /(^|\/)(\.mcp\.json|\.cursor\/mcp\.json|\.vscode\/mcp\.json|\.claude\/settings(\.local)?\.json|CLAUDE\.md|AGENTS\.md|GEMINI\.md|\.github\/copilot-instructions\.md|\.claude\/skills\/[^/]+\/SKILL\.md)$/;
const DS = /ads-mcp|carbon[\w-]*mcp|mcp[\w-]*carbon|polaris[\w-]*mcp|dev-mcp|react-spectrum\/mcp|storybook[\w-]*mcp|mcp[\w-]*storybook|\bshadcn\b|\bfigma\b|design[- ]system/gi;
for (const p of files.filter((f) => AGENT.test(rel(f)))) {
  const t = read(p), names = new Set((t.match(DS) || []).map((m) => m.toLowerCase()));
  if (/mcp\.json$/.test(p)) { try { for (const k of Object.keys(JSON.parse(t).mcpServers || JSON.parse(t).servers || {})) names.add(`server ${k}`); } catch {} }
  if (/\/skills\//.test(rel(p))) names.add(`skill ${basename(dirname(p))}`);
  if (names.size) ctx.servers.push({ file: rel(p), names: [...names] });
}
for (const p of files) {
  const m = read(p).match(/https:\/\/(www\.)?figma\.com\/(design|file|make|proto|board)\/[A-Za-z0-9]+[^\s)"'`]*/);
  if (m) ctx.figma.push({ file: rel(p), url: m[0] });
}
for (const p of files.filter((f) => basename(f).toLowerCase() === 'design.md')) {
  const refs = [...read(p).matchAll(/(?:^|\s)@([\w./-]+\.[a-z]+)/g)].map((m) => m[1]);
  ctx.designMd.push({ file: rel(p), references: refs.map((r) => (existsSync(join(dirname(p), r)) ? r : `${r} (missing)`)) });
}
for (const p of files) {
  const name = basename(p), t = read(p);
  if (/\.tokens(\.json)?$|^tokens\.(json|css)$|^style-dictionary\.config\./i.test(name)) ctx.tokens.push(rel(p));
  if (name === 'components.json') {
    try { const c = JSON.parse(t); ctx.componentsJson = { file: rel(p), style: c.style, baseColor: c.tailwind?.baseColor, css: c.tailwind?.css, iconLibrary: c.iconLibrary }; } catch {}
  }
  if (/^tailwind\.config\./.test(name)) ctx.theme.push(`${rel(p)} (Tailwind config)`);
  if (/\.(css|scss)$/.test(name)) {
    const theme = (t.match(/@theme\b/g) || []).length, props = new Set(t.match(/--[\w-]+(?=\s*:)/g) || []).size;
    if (theme || props >= 5) ctx.theme.push(`${rel(p)} (${theme ? '@theme, ' : ''}${props} custom properties)`);
  }
}
const compDirs = new Map();
for (const p of files) {
  const m = rel(p).match(/^(.*?(?:^|\/)(?:components\/ui|components|ui))\/[^/]+\.(tsx|jsx|vue|svelte|astro|html)$/);
  if (m && !/node_modules/.test(m[1])) compDirs.set(m[1], (compDirs.get(m[1]) || 0) + 1);
}
ctx.components = [...compDirs].map(([d, n]) => `${d} (${n} files)`);

// ---- stock hits ----
const hits = [];
const first = (re, filter) => {
  for (const p of files.filter(filter)) { const t = read(p); re.lastIndex = 0; const m = re.exec(t); if (m) return { at: `${rel(p)}:${lineOf(t, m.index)}`, sample: m[0].slice(0, 60) }; }
  return null;
};
const isCss = (p) => /\.(css|scss)$/.test(p);
for (const [prop, value] of Object.entries(stock.shadcnRoot.values)) {
  const re = new RegExp(`${prop.replace(/[-]/g, '\\-')}\\s*:\\s*${value.replace(/[.()]/g, '\\$&')}`, 'g');
  const f = first(re, isCss);
  if (f) hits.push({ id: `shadcn${prop.replace('--', '-')}`, label: `stock shadcn ${prop}: ${value}`, ...f });
}
for (const s of stock.scan.signals) {
  const re = new RegExp(s.pattern, 'g'), where = (p) => s.ext.includes(ext(p)) && (!s.path || rel(p).includes(s.path));
  let count = 0, at = null, sample = null;
  for (const p of files.filter(where)) {
    const t = read(p);
    for (const m of t.matchAll(re)) { count++; if (!at) { at = `${rel(p)}:${lineOf(t, m.index)}`; sample = m[0].slice(0, 60); } }
  }
  if (count >= s.min) hits.push({ id: s.id, label: s.label, at, sample, count });
}
const cj = ctx.componentsJson;
if (cj && stock.scan.componentsJsonStyles.includes(cj.style)) hits.push({ id: 'components-json', label: `components.json style "${cj.style}" with base colour "${cj.baseColor}"`, at: cj.file, sample: '' });

const hasDesign = ctx.designMd.length > 0, hasContext = hasDesign || ctx.servers.length || ctx.figma.length || ctx.tokens.length || ctx.theme.length;
const verdict = hits.length >= 3 && !hasDesign ? 'default' : hits.length >= 3 ? 'explained' : hasContext ? 'design' : 'none';
const VERDICT = {
  default: `library default: ${hits.length} stock hits and no DESIGN.md. Say so and offer a direction; do not restyle silently (references/systems.md, Is it a library default?).`,
  explained: `${hits.length} stock hits, and a DESIGN.md exists: read whether it chose them on purpose before treating them as decisions.`,
  design: `the project has its own design context (${hits.length} stock ${hits.length === 1 ? 'hit' : 'hits'}). Fit it and raise its craft.`,
  none: 'no design context found: no DESIGN.md, tokens, theme or design-system hints.',
};
if (json) { console.log(JSON.stringify({ dir: root, files: files.length, context: ctx, hits, verdict, message: VERDICT[verdict] }, null, 2)); process.exit(0); }

const list = (items, empty = 'none found') => (items.length ? items.join('\n     ') : empty);
console.log(`Design context in ${root} (${files.length} text files read; order of references/systems.md section 1)`);
console.log(`  1. design-system server or skill: ${list(ctx.servers.map((s) => `${s.file}: ${s.names.join(', ')}`))}`);
console.log(`  2. Figma link: ${list(ctx.figma.slice(0, 3).map((f) => `${f.file}: ${f.url}`))}`);
console.log(`  3. DESIGN.md: ${list(ctx.designMd.map((d) => d.file + (d.references.length ? ` (references ${d.references.join(', ')})` : '')))}`);
console.log(`  4. token files: ${list(ctx.tokens)}`);
console.log(`     components.json: ${cj ? `${cj.file}: style ${cj.style}, base colour ${cj.baseColor}, icons ${cj.iconLibrary || 'not set'}` : 'none'}`);
console.log(`     theme: ${list(ctx.theme.slice(0, 6))}`);
console.log(`     components: ${list(ctx.components.slice(0, 6))}`);
console.log(`\nSTOCK HITS  ${hits.length} (three or more with no DESIGN.md mean the look is the kit's)`);
for (const h of hits) console.log(`  • ${h.id}  ${h.label}${h.count > 1 ? ` (${h.count} matches)` : ''}  ${h.at}${h.sample ? `  "${h.sample}"` : ''}`);
console.log(`\nVERDICT  ${VERDICT[verdict]}`);
console.log('This reads files only. Whether the design is any good, or right for this product, still needs eyes.');
