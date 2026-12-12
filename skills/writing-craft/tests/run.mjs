// node tests/run.mjs
// cases/bad: each file must trip every check listed for it, and no floor check that is not listed.
// cases/ok: good text of many kinds; no floor failure allowed, and no tell unless listed.
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), check = join(here, '..', 'scripts', 'check.mjs');
const run = (file) => { let out; try { out = execFileSync('node', [check, file, '--json'], { encoding: 'utf8' }); } catch (e) { out = e.stdout; } return JSON.parse(out).files[0]; };
const ids = (r, list) => r[list].map((f) => f.id);
const BAD = {
  'slop-en.md': { lang: 'en',
    fail: ['placeholder', 'chatbot-residue', 'leaked-token', 'emoji', 'metadata-block', 'kicker-line'],
    tells: ['staged-contrast', 'trailing-ing', 'significance', 'vague-attribution', 'speculation', 'about-the-text', 'announce-count', 'closer', 'phantom-objection', 'colon-reveal', 'false-agency', 'copula-avoidance', 'hedge-stack', 'stock-phrase', 'stock-opener', 'closing-offer', 'unasked-caveat', 'history', 'exclamation', 'stock-words', 'intensifiers', 'long-sentence', 'long-paragraph', 'bold-lead-ins', 'title-case', 'repeated-openings', 'reasoning-in-bullets', 'em-dashes', 'bold-density'] },
  'slop-short.md': { lang: 'en', fail: [], tells: ['headings-short-text', 'thin-sections', 'title-case', 'generic-heading'] },
  'slop-ticket.txt': { lang: 'en', fail: [], tells: ['caps-labels', 'headings-short-text', 'thin-sections', 'generic-heading'] },
  'slop-handover.html': { lang: 'en', fail: ['metadata-block', 'footer-line'], tells: ['toc-short-text'] },
  'slop-box.md': { lang: 'en', fail: ['metadata-block'], tells: [] },
  'slop-lt.md': { lang: 'lt',
    fail: ['lt-quotes', 'lt-em-dash', 'lt-hyphen-dash', 'lt-decimal', 'lt-unit-space', 'lt-currency-order', 'lt-date-order'],
    tells: ['lt-calque', 'lt-staged-contrast', 'lt-stock', 'lt-english-date', 'lt-vague-words', 'exclamation'] },
  // from the independent review of 2026-12-01
  'bad-dara.md': { fail: ['metadata-block'], tells: ['generic-heading'] },        // a lone "Date:" line under the title
  'bad-kicker.md': { fail: ['kicker-line'], tells: [] },                           // mixed-case kicker above the title
  'bad-kicker.html': { fail: ['kicker-line', 'metadata-block'], tells: ['dated-footer'] },
  'spans.html': { fail: ['metadata-block'], tells: [] },                           // labels in adjacent spans
  'own1.md': { fail: ['kicker-line', 'metadata-block', 'footer-line', 'emoji'], tells: [] },
  'bad-quote.md': { fail: ['placeholder', 'chatbot-residue', 'emoji'], tells: [] }, // defects inside a blockquote
  'bad-rule.md': { fail: ['placeholder', 'metadata-block', 'chatbot-residue', 'emoji'], tells: [] }, // "---" first line, not front matter
  'bad-wrap.md': { fail: ['chatbot-residue'], tells: ['stock-phrase'] },           // phrases split by a hard wrap
  'lang2.txt': { lang: 'lt', fail: ['lt-quotes', 'lt-decimal', 'lt-unit-space'], tells: [] }, // Lithuanian with few diacritics
  'bad-jira.md': { fail: [], tells: ['headings-short-text', 'thin-sections'] },    // bold labels as headings
  'own2.md': { fail: [], tells: ['verification-section'] },
  'long.md': { fail: [], tells: ['generic-heading'] },
};
const OK_TELLS = { 'email-ok.txt': ['chat-phrase'], 'report.md': ['chat-phrase'] }; // real conversation words: a tell, never a failure
const OK_LANG = { 'clean-lt.md': 'lt', 'ui-lt.txt': 'lt', 'lt-email.txt': 'lt', 'lang1.txt': 'en', 'clean-en.md': 'en' };
let bad = 0; const miss = (what) => { bad++; console.error('✗ ' + what); };
let nFail = 0, nTells = 0;
for (const file of readdirSync(join(here, 'cases', 'bad'))) {
  const exp = BAD[file]; if (!exp) { miss(`cases/bad/${file} has no expectation in run.mjs`); continue; }
  const r = run(join(here, 'cases', 'bad', file));
  if (exp.lang && r.lang !== exp.lang) miss(`${file} should be detected as ${exp.lang}, got ${r.lang}`);
  for (const id of exp.fail) { nFail++; if (!ids(r, 'fail').includes(id)) miss(`${file} should fail ${id}`); }
  for (const id of exp.tells) { nTells++; if (!ids(r, 'tells').includes(id)) miss(`${file} should flag ${id}`); }
  for (const id of ids(r, 'fail')) if (!exp.fail.includes(id)) miss(`${file} has an unexpected failure ${id}`);
}
const okFiles = readdirSync(join(here, 'cases', 'ok'));
for (const file of okFiles) {
  const r = run(join(here, 'cases', 'ok', file));
  if (OK_LANG[file] && r.lang !== OK_LANG[file]) miss(`${file} should be detected as ${OK_LANG[file]}, got ${r.lang}`);
  for (const f of r.fail) miss(`${file} is good text but fails ${f.id} (L${f.line} ${f.excerpt})`);
  for (const f of r.tells) if (!(OK_TELLS[file] || []).includes(f.id)) miss(`${file} is good text but is flagged ${f.id} (L${f.line} ${f.excerpt})`);
}
console.log(bad ? `${bad} problems` : `ok: ${nFail} floor checks and ${nTells} tells fire on ${Object.keys(BAD).length} bad cases; ${okFiles.length} good cases are clear`);
process.exit(bad ? 1 : 0);
