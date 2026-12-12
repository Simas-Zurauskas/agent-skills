// node email.mjs <file.html> [--json]
// Static checks of one HTML email (references/email.md). The file is parsed by chrome-headless-shell with
// JavaScript off; nothing is sent anywhere. FAIL (exit 1):
//   layout-table-role  a layout table without role="presentation" (tables with th or caption count as data)
//   lang, dir          no lang or no dir on <html>        title   no or empty <title>      h1   not exactly one h1
//   img-alt            an image without an alt attribute (alt="" is right for decoration)
//   link-text          link text that is a bare URL, "click here", "here" or "read more"
//   size               the file is over 100 KB (Gmail clips at about 102 KB)
// warn:
//   content-lang       a direct child of <body> holding text with no lang (or dir) of its own
//   color-scheme-meta  a dark block (@media prefers-color-scheme: dark, [data-ogsc]) but no color-scheme meta
//   white-in-dark      #ffffff inside a dark block; Apple Mail ignores it there, use #fffffe
//   style-not-inline   <style> rules outside @media that style classes or elements in the body; inline them
// How the mail renders in real clients is not tested here: email.md section 4 lists the manual tests.
import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch } from './cdp.mjs';

const args = process.argv.slice(2), json = args.includes('--json'), file = args.find((a) => !a.startsWith('--'));
if (!file) { console.error('usage: node email.mjs <file.html> [--json]'); process.exit(2); }
let bytes; try { bytes = statSync(file).size; readFileSync(file); } catch (e) { console.error(`cannot read ${file}: ${e.message}`); process.exit(2); }

const inPage = () => {
  const fail = [], warn = [], clip = (t, n = 50) => String(t).replace(/\s+/g, ' ').trim().slice(0, n);
  const add = (list, id, msg, samples = []) => list.push({ id, msg, count: samples.length || 1, samples: samples.slice(0, 4) });
  const html = document.documentElement;
  const layout = [...document.querySelectorAll('table')].filter((t) => !t.querySelector('th, caption') && t.getAttribute('role') !== 'presentation');
  if (layout.length) add(fail, 'layout-table-role', 'layout tables without role="presentation" (screen readers announce them as data)', layout.map((t) => clip(t.innerText, 30) || '<table>'));
  if (!html.getAttribute('lang')) add(fail, 'lang', '<html> has no lang');
  if (!html.getAttribute('dir')) add(fail, 'dir', '<html> has no dir');
  if (!document.title.trim()) add(fail, 'title', 'no <title>, or it is empty');
  const h1 = document.querySelectorAll('h1').length;
  if (h1 !== 1) add(fail, 'h1', `${h1} h1 elements; an email needs exactly one`);
  const noAlt = [...document.images].filter((i) => !i.hasAttribute('alt'));
  if (noAlt.length) add(fail, 'img-alt', 'images with no alt attribute (alt="" for decoration)', noAlt.map((i) => i.getAttribute('src') || '<img>'));
  const vague = [...document.links].filter((a) => { const t = clip(a.innerText, 200).toLowerCase(); return /^(https?:\/\/|www\.)\S+$/.test(t) || /^(click here|here|read more|more|link)$/.test(t); });
  if (vague.length) add(fail, 'link-text', 'link text that does not name its destination', vague.map((a) => `"${clip(a.innerText, 40)}"`));
  const kids = [...document.body.children].filter((e) => e.innerText?.trim() && !(e.hasAttribute('lang') && e.hasAttribute('dir')));
  if (kids.length) add(warn, 'content-lang', 'content blocks without their own lang and dir (some clients drop the <html> attributes)', kids.map((e) => `<${e.tagName.toLowerCase()}> ${clip(e.innerText, 30)}`));
  const dark = [], outside = [];
  const walk = (rules, inDark, inMedia) => {
    for (const r of rules) {
      if (r instanceof CSSMediaRule) walk(r.cssRules, inDark || /prefers-color-scheme:\s*dark/.test(r.conditionText), true);
      else if (r instanceof CSSStyleRule) {
        if (inDark || /\[data-ogsc\]|\[data-ogsb\]/.test(r.selectorText)) dark.push(r);
        else if (!inMedia) outside.push(r);
      }
    }
  };
  for (const s of document.styleSheets) { try { walk(s.cssRules, false, false); } catch {} }
  const meta = document.querySelector('meta[name="color-scheme"], meta[name="supported-color-schemes"]');
  if (dark.length && !meta) add(warn, 'color-scheme-meta', 'a dark-mode block exists but there is no <meta name="color-scheme" content="light dark">');
  const white = dark.filter((r) => /rgb\(255, 255, 255\)|#fff(fff)?\b|:\s*white\b/i.test(r.style.cssText));
  if (white.length) add(warn, 'white-in-dark', '#ffffff inside a dark block; Apple Mail ignores it there, use #fffffe', white.map((r) => clip(r.cssText, 60)));
  const RESET = /^(body|html|table|td|img|a|p|\*|#outlook|\.ExternalClass|u \+ #body|a\[x-apple-data-detectors\]|#MessageViewBody)/i;
  const used = outside.filter((r) => !RESET.test(r.selectorText.trim()) && (() => { try { return document.body.querySelector(r.selectorText); } catch { return null; } })());
  if (used.length) add(warn, 'style-not-inline', 'styles in <style> that body elements depend on; some clients strip <style>, so inline them', used.map((r) => r.selectorText));
  return { fail, warn };
};

const b = await launch({ width: 600, height: 900 });
let res;
try {
  await b.send('Emulation.setScriptExecutionDisabled', { value: true });
  const err = await b.goto(pathToFileURL(resolve(file)).href, 100);
  if (err) throw new Error(`could not load: ${err}`);
  res = await b.eval(`(${inPage.toString()})()`);
} catch (e) { console.error(e.message); process.exitCode = 2; } finally { await b.close(); }
if (!res) process.exit(2);
const kb = bytes / 1024;
if (kb > 100) res.fail.push({ id: 'size', msg: `the file is ${kb.toFixed(1)} KB, over 100 KB (Gmail clips at about 102 KB)`, count: 1, samples: [] });
res.size = Math.round(kb * 10) / 10;
if (json) { console.log(JSON.stringify({ file: resolve(file), ...res }, null, 2)); process.exit(res.fail.length ? 1 : 0); }
const line = (mark, f) => console.log(`  ${mark} ${f.id}: ${f.msg}${f.samples.length ? ': ' + f.samples.join('; ') : ''}${f.samples.length && f.count > f.samples.length ? ` (+${f.count - f.samples.length} more)` : ''}`);
console.log(`email  ${resolve(file)}  ${res.size} KB\nFLOOR  ${res.fail.length} failing, ${res.warn.length} to check`);
res.fail.forEach((f) => line('✗', f)); res.warn.forEach((f) => line('!', f));
if (!res.fail.length && !res.warn.length) console.log('  nothing measurable is failing');
console.log('Not tested: rendering in Apple Mail, Gmail and Outlook, light and dark (references/email.md, Test).');
process.exit(res.fail.length ? 1 : 0);
