#!/usr/bin/env node
// writing-craft check: counts what can be counted in a text and points at places worth a second look.
//   node check.mjs <file> [more files] [--lang en|lt] [--json]
// Reads Markdown, plain text or HTML. Prints floor failures (exit 1), tells (never fail) and an inventory.
// Floor failures are kept to defects that are wrong in almost any text people read. Everything else is a tell.
// It does not score text and does not detect authorship. Whether facts are true, whether the point comes first
// and whether the reader can act still need a person or an agent reading it.
import { readFileSync } from 'node:fs';
import { extname, basename } from 'node:path';

const args = process.argv.slice(2);
const files = [];
let forcedLang = null, json = false;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--json') json = true;
  else if (a === '--lang') forcedLang = args[++i] ?? '';
  else if (a.startsWith('--lang=')) forcedLang = a.slice(7);
  else if (a === '-h' || a === '--help') usage(0);
  else if (a.startsWith('--')) { console.error(`unknown option ${a}`); usage(2); }
  else files.push(a);
}
if (forcedLang !== null && !['en', 'lt'].includes(forcedLang)) { console.error('--lang must be en or lt'); process.exit(2); }
if (!files.length) usage(2);

function usage(code) {
  console.log('usage: node check.mjs <file> [more files] [--lang en|lt] [--json]');
  process.exit(code);
}

// Word boundaries that know all letters: JavaScript's \b only knows ASCII. Write << and >> in a pattern.
const rx = (src, flags = 'iu') => new RegExp(src.replaceAll('<<', '(?<![\\p{L}\\p{N}_])').replaceAll('>>', '(?![\\p{L}\\p{N}_])'), flags);
const WORD = /[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu;
const words = (s) => s.match(WORD) || [];
const QUOTED = /"[^"\n]{1,80}"|“[^”\n]{1,80}”|«[^»\n]{1,80}»|„[^“”\n]{1,80}[“”]/gu;
const MONTHS = 'january|february|march|april|may|june|july|august|september|october|november|december|sausi\\p{L}*|vasari\\p{L}*|kov\\p{L}{1,2}|balandži\\p{L}*|gegužė\\p{L}*|birželi\\p{L}*|liep\\p{L}{1,2}|rugpjū\\p{L}*|rugsėj\\p{L}*|spali\\p{L}*|lapkri\\p{L}*|gruodži\\p{L}*';
const DATED = rx('<<(19|20)\\d\\d>>|<<(' + MONTHS + ')>>');
const SEPS = /[·|•]/g;

// ---------- input ----------
function htmlToText(html) {
  let s = html.replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|head|svg|noscript|template)[\s\S]*?<\/\1>/gi, '')
    // drop attributes first: a ">" inside a quoted attribute (onclick="a => b") would otherwise leak code into the text
    .replace(/<([a-zA-Z][a-zA-Z0-9-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*>/g, '<$1>');
  s = s.replace(/<pre>([\s\S]*?)<\/pre>/gi, (_, c) => '\n```\n' + c.replace(/<[^>]+>/g, '') + '\n```\n')
    .replace(/<h([1-6])>([\s\S]*?)<\/h\1>/gi, (_, n, c) => '\n' + '#'.repeat(+n) + ' ' + c.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() + '\n')
    .replace(/<li>/gi, '\n- ').replace(/<\/li>/gi, '\n')
    .replace(/<tr>/gi, '\n|').replace(/<\/t[dh]>/gi, ' |').replace(/<\/tr>/gi, '\n')
    .replace(/<(strong|b)>/gi, '**').replace(/<\/(strong|b)>/gi, '**')
    .replace(/<(del|s|strike)>/gi, '~~').replace(/<\/(del|s|strike)>/gi, '~~')
    .replace(/<code>/gi, '`').replace(/<\/code>/gi, '`')
    .replace(/<blockquote>/gi, '\n> ').replace(/<\/blockquote>/gi, '\n')
    .replace(/<(br|hr)\s*\/?>/gi, '\n').replace(/<\/span>/gi, ' ')
    .replace(/<\/(p|div|section|article|header|footer|main|ul|ol|table|thead|tbody|figure|figcaption|nav|aside|dd|dt)>/gi, '\n')
    .replace(/<[^>]+>/g, '');
  const ent = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", ndash: '–', mdash: '—', bdquo: '„', ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', hellip: '…', middot: '·', euro: '€', laquo: '«', raquo: '»', copy: '©' };
  s = s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ent[e.toLowerCase()] ?? m;
  });
  return s.split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trimEnd()).join('\n').replace(/\n{3,}/g, '\n\n');
}

// ---------- structure ----------
const strip = (t) => t.replace(/\*\*|__/g, '').replace(/^[*_]+|[*_]+$/g, '').trim();
const endsSentence = (t) => /[.!?…]["”“)]?\s*$/.test(t.trim());
// a kicker or running header: "ACME · HANDOVER · NOVEMBER 2026", in any case when it carries a date
function isKicker(t) {
  const s = strip(t); const letters = s.replace(/[^\p{L}]/gu, '');
  if (letters.length < 8 || words(s).length > 12 || endsSentence(s) || /^\s*\|.*\|\s*$/.test(t)) return false;
  const seps = (s.match(SEPS) || []).length, upper = letters === letters.toUpperCase();
  if (upper && (seps >= 2 || (/[—–]/.test(s) && DATED.test(s)))) return true;
  // mixed case ("Acme platform · Handover · November 2026"): short, dated, no labels, every part starts like a title
  const parts = s.split(/\s*[·|•]\s*/);
  return seps >= 1 && DATED.test(s) && words(s).length <= 8 && !s.includes(':') && parts.every((p) => /^[\p{Lu}\d]/u.test(p));
}

function parse(text) {
  const raw = text.split(/\r?\n/);
  const lines = []; // {n, kind, text}
  // front matter only when it is closed
  let frontEnd = -1;
  if (raw[0]?.trim() === '---') { const j = raw.findIndex((t, i) => i > 0 && t.trim() === '---'); if (j > 0 && j < 60) frontEnd = j; }
  let inFence = false;
  raw.forEach((t, i) => {
    const n = i + 1;
    if (i <= frontEnd) { lines.push({ n, kind: 'front', text: t }); return; }
    if (/^\s*(```|~~~)/.test(t)) { inFence = !inFence; lines.push({ n, kind: 'code', text: t }); return; }
    if (inFence) { lines.push({ n, kind: 'code', text: t }); return; }
    if (!t.trim()) { lines.push({ n, kind: 'blank', text: t }); return; }
    if (/^\s{0,3}#{1,6}\s/.test(t)) { lines.push({ n, kind: 'heading', md: true, level: t.match(/#+/)[0].length, text: t.replace(/^\s*#+\s*/, '').replace(/\s*#+\s*$/, '') }); return; }
    if (/^\s*\|.*\|\s*$/.test(t)) { lines.push({ n, kind: 'table', text: t }); return; }
    if (/^\s*>/.test(t)) { lines.push({ n, kind: 'quote', text: t.replace(/^\s*>\s?/, '') }); return; }
    if (/^\s*([-*+•]|\d+[.)])\s+/.test(t)) { lines.push({ n, kind: 'item', text: t.replace(/^\s*([-*+•]|\d+[.)])\s+/, '') }); return; }
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(t)) { lines.push({ n, kind: 'rule', text: t }); return; }
    const first = !lines.some((x) => !['blank', 'front', 'rule'].includes(x.kind));
    if (isKicker(t)) { lines.push({ n, kind: 'para', kicker: true, text: t }); return; }
    // plain text: an unpunctuated first line is the title
    if (first && words(t).length <= 20 && !/[.!?:;,…]\s*$/.test(t.trim())) { lines.push({ n, kind: 'heading', title: true, text: t.trim() }); return; }
    // plain text: a short all-caps line is a label used as a heading
    const letters = t.replace(/[^\p{L}]/gu, ''), ws = words(t);
    if (letters.length >= 4 && letters === letters.toUpperCase() && ws.length <= 8 && ws.filter((x) => /\d/.test(x)).length * 3 < ws.length && !/[.!?]$/.test(t.trim())) { lines.push({ n, kind: 'heading', caps: true, text: t.trim().replace(/:$/, '') }); return; }
    // a line that is only a bold label ("**Steps**") is a heading in disguise
    if (/^\s*(\*\*|__)[^*_]{2,40}(\*\*|__):?\s*$/.test(t) && ws.length <= 6) { lines.push({ n, kind: 'heading', bold: true, text: strip(t).replace(/:$/, '') }); return; }
    lines.push({ n, kind: 'para', text: t, indented: /^\s+/.test(t) });
  });
  return lines;
}

// Units are what the rules read: a whole paragraph, list item, heading, quote or table row, with hard wraps joined.
const isTitleish = (t) => words(t).length <= 10 && !/[.!?:;,…]\s*$/.test(t.trim());
function units(lines) {
  const out = []; let cur = null, prev = null;
  for (const l of lines) {
    if (l.kind === 'para') {
      const t = l.text.trim();
      if (cur && cur.kind === 'item' && prev && (prev.kind === 'item' || prev.cont) && l.indented) { cur.raw += ' ' + t; cur.end = l.n; l.cont = true; }
      else if (cur && cur.kind === 'para' && prev && prev.kind === 'para' && !l.kicker && !cur.kicker && !(cur.lastShort && /^\P{Ll}/u.test(t))) { cur.raw += ' ' + t; cur.end = l.n; cur.lastShort = isTitleish(t); }
      else { cur = { kind: 'para', n: l.n, raw: t, lastShort: isTitleish(t), kicker: l.kicker }; out.push(cur); }
    } else if (l.kind === 'item') { cur = { kind: 'item', n: l.n, raw: l.text.trim() }; out.push(cur); }
    else if (l.kind === 'quote') { if (cur && cur.kind === 'quote' && prev && prev.kind === 'quote') cur.raw += ' ' + l.text.trim(); else { cur = { kind: 'quote', n: l.n, raw: l.text.trim() }; out.push(cur); } }
    else if (l.kind === 'heading') { cur = null; out.push({ kind: 'heading', n: l.n, raw: l.text, line: l }); }
    else if (l.kind === 'table') { cur = null; if (!/^\s*\|[\s:|-]+\|\s*$/.test(l.text)) out.push({ kind: 'table', n: l.n, raw: l.text }); }
    else cur = null;
    prev = l;
  }
  for (const u of out) {
    // prose: inline code and URLs removed, links reduced to their text; use: quoted phrases removed too (a mention is not a use)
    u.prose = u.raw.replace(/`[^`]*`/g, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<https?:[^>]+>/g, ' ').replace(/https?:\/\/\S+/g, ' ');
    u.use = u.prose.replace(QUOTED, ' ');
  }
  return out;
}

const EN_ABBR = /\b(e\.g|i\.e|etc|vs|approx|Mr|Mrs|Ms|Dr|Inc|Ltd|No)\.(?=\s)/g;
const LT_ABBR = /(?<![\p{L}])(pvz|t\. ?y|t\. ?t|kt|pan|m|d|val|min|sek|nr|p|psl|str|g|tūkst|mln|proc|gerb|a\. ?s)\.(?=\s)/giu;
function sentences(text, lang) {
  let clean = text.replace(/\*\*|__|~~/g, '').trim();
  if (!clean) return [];
  clean = clean.replace(EN_ABBR, (m) => m.slice(0, -1) + '\u0001');
  if (lang === 'lt') clean = clean.replace(LT_ABBR, (m) => m.slice(0, -1) + '\u0001');
  return clean.split(/(?<=[.!?…])["”“)\]]?\s+(?=["„“(\[]?[\p{Lu}0-9])/u).map((s) => s.replaceAll('\u0001', '.').trim()).filter((s) => words(s).length);
}

function detectLang(text) {
  const lt = (text.match(rx('<<(ir|kad|yra|nėra|nes|bet|kaip|ar|arba|jei|kai|kol|kur|kuris|kuri|buvo|į|iš|apie|dėl|nuo|iki|prie|už|jūs|jums|jūsų|mūsų|savo|tik|dar|jau|taip|todėl|tačiau|galima|reikia|nereikia|nieko|gali|turi|tokiu|šiuo|mano|tavo)>>', 'giu')) || []).length;
  const en = (text.match(rx('<<(the|and|is|are|was|were|of|to|that|with|for|this|it|its|been|you|your|we|our|on|in|at|by|from|as|or|not|but|if|can|will|has|have|which|when|then|than|there|their|they|also|a|an|per|my)>>', 'giu')) || []).length;
  const marks = (text.match(/[ąčęėįšųūž]/giu) || []).length, n = words(text).length;
  // short texts (a list of UI strings, a few lines) have few function words: Lithuanian letters decide there
  if (n < 60 && Math.abs(lt - en) < 3) return marks >= 1 && lt >= en ? 'lt' : (marks >= 3 && marks / Math.max(n, 1) > 0.15 ? 'lt' : 'en');
  if (lt !== en) return lt > en ? 'lt' : 'en';
  return marks >= 3 && marks / Math.max(n, 1) > 0.15 ? 'lt' : 'en';
}

// ---------- rules ----------
// Floor: wrong in almost any text people read. Matched on whole units, so a hard wrap does not hide them.
const FLOOR = [
  { id: 'placeholder', msg: 'Unfilled placeholder: fill it from a source or remove it', view: 'use',
    re: rx('\\[(?:[Yy]our [Nn]ame|[Nn]ame|[Cc]ompany( [Nn]ame)?|[Cc]lient( [Nn]ame)?|[Dd]ate|[Ii]nsert[^\\]]*|TBD|TODO|[Pp]laceholder)\\]|(?<![\\p{L}\\p{N}_./-])(TODO|TBD|FIXME)\\s*(:|\\||$)|[Ll]orem ipsum', 'u') },
  { id: 'chatbot-residue', msg: 'Words addressed to a chat window, not the reader: delete', view: 'use',
    re: rx("<<(as an ai( language model| assistant)?|as a large language model|i hope this helps|certainly!|as of my (last )?(knowledge|training) (update|cut-?off))>>") },
  { id: 'leaked-token', msg: 'Leaked tool or citation token: remove', view: 'nocode',
    re: /oaicite|turn\d+(search|view|news)\d+|utm_source=chatgpt|contentReference\[|【\d+†/u },
  { id: 'emoji', msg: 'Emoji in the text: remove unless the brief or brand asks for it', view: 'prose',
    re: /\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F|\d\uFE0F?\u20E3/u },
];

const LT_FLOOR = [
  { id: 'lt-quotes', msg: 'Lithuanian quotes are „…“', re: /"[^"\n]{1,120}"|“[^”\n]{1,120}”/u },
  { id: 'lt-em-dash', msg: 'Lithuanian uses an en dash (–), with spaces as a pause and without spaces in ranges', re: /—/u },
  { id: 'lt-hyphen-dash', msg: 'A hyphen used as a dash: write – (en dash) with spaces', re: /[\p{L}\p{N}),.] - [\p{L}\p{N}(„]/u },
  { id: 'lt-decimal', msg: 'Lithuanian decimals use a comma (12,50 €)', re: /\d+\.\d{1,2}\s?(€|%|eur\b|Eur\b)/u },
  { id: 'lt-unit-space', msg: 'Put a (non-breaking) space before €, % and °C', re: /\d(%|€|°C)/u },
  { id: 'lt-currency-order', msg: 'The currency sign goes after the number: 12,50 €', re: /(?<!\d\s?)€\s?\d/u },
  { id: 'lt-date-order', msg: 'Date order: 2026 m. gruodžio 1 d. or 2026-12-01',
    re: rx('<<\\d{1,2}(-ą|-oji)? (sausio|vasario|kovo|balandžio|gegužės|birželio|liepos|rugpjūčio|rugsėjo|spalio|lapkričio|gruodžio),? \\d{4}>>') },
];

// Tells: look closer. Never a failure.
const TELLS = [
  { id: 'staged-contrast', lang: 'en', msg: 'Staged contrast: state the point directly unless you are correcting a real belief',
    re: rx("<<(it'?s|this is|that'?s|this isn'?t|it isn'?t|is) not (just |only |merely |about )?[^.;:!?]{1,60}[,;:—–-]\\s*(it'?s|but|it is|this is)>>|<<not (just|only|merely) [^.;]{1,60},? but( also)?>>|<<isn'?t about [^.]{1,60}\\. (it'?s|this is) about>>|<<rather than (simply|just)>>") },
  { id: 'trailing-ing', lang: 'en', msg: 'Trailing -ing commentary: cut it, or make it a sentence with an actor and a fact',
    re: rx(',\\s+(highlighting|underscoring|emphasi[sz]ing|reflecting|showcasing|ensuring|demonstrating|illustrating|signall?ing|contributing to|paving the way|fostering|reinforcing|cementing|solidifying)>>') },
  { id: 'significance', lang: 'en', msg: 'Claimed importance: give the fact that makes it important, or cut',
    re: rx("<<(pivotal|testament to|plays? an? (crucial|key|vital|pivotal|important|central) role|marks? an? (pivotal|significant|major|important) (moment|milestone|shift|step)|this matters|why (this|it) matters|cannot be overstated|game[- ]chang(er|ing)|is more than (just )?an?>>)") },
  { id: 'vague-attribution', lang: 'en', msg: 'Vague attribution: name the source or drop the claim',
    re: rx('<<(experts (say|agree|argue|note|believe)|studies (show|suggest|have shown)|research (shows|suggests|has shown)|industry (reports|experts|leaders)|it is widely (known|accepted|recognised|recognized)|many (believe|argue|experts))>>') },
  { id: 'speculation', lang: 'en', msg: 'Speculation filling a gap: state what is known and name what is not',
    re: rx('<<(details are (limited|scarce)|based on (the )?available information|information is limited|not widely documented|it is likely that|presumably)>>') },
  { id: 'about-the-text', lang: 'en', msg: 'Text about the text: give the content instead of announcing it',
    re: rx("<<(this (document|report|note|page|guide|section|summary|proposal|memo) (outlines|describes|provides|covers|explains|summari[sz]es|aims|presents|details|sets out|says|lists|shows|contains|gives)|below you('ll| will) find|in this (document|report|section|guide|note)|let'?s (dive|take a (closer )?look|explore|break (it|this) down|unpack)|here'?s (the thing|what you need|a breakdown|an overview))>>") },
  { id: 'announce-count', lang: 'en', sentenceStart: true, msg: 'Announced count: give the items without the drumroll',
    re: rx('^(here are |there are )?(two|three|four|five|six|seven|\\d+) (things|reasons|key|ways|points|takeaways|factors|constraints|lessons|pillars)>>') },
  { id: 'closer', lang: 'en', sentenceStart: true, msg: 'Closing summary: end on the last fact or the next step',
    re: rx('^(in (conclusion|summary|closing)|overall|to (sum up|summari[sz]e|wrap up|conclude)|ultimately|all in all|moving forward|looking ahead|the bottom line)>>') },
  { id: 'phantom-objection', lang: 'en', msg: 'Arguing with no one: delete',
    re: rx("<<(to be clear|don'?t get me wrong|i'?m not saying|make no mistake|let'?s be honest|the truth is|here'?s the kicker)>>") },
  { id: 'colon-reveal', lang: 'en', sentenceStart: true, msg: 'Staged reveal: say it directly',
    re: rx('^(the (result|answer|catch|best part|kicker|twist|short answer|good news|bad news|key insight|takeaway))\\s*[?:]') },
  { id: 'false-agency', lang: 'en', msg: 'False agency: name who did or decided what',
    re: rx('<<(the (data|numbers) (tells?|shows? us|speaks?)|speaks? for (itself|themselves)|the market rewards|the decision emerged)>>') },
  { id: 'copula-avoidance', lang: 'en', msg: 'Use "is" or "has"', re: rx('<<(serves as|boasts)>>') },
  { id: 'hedge-stack', lang: 'en', msg: 'Stacked hedge: one hedge, where you are actually unsure',
    re: rx('<<(could|may|might|can) (potentially|possibly|perhaps|conceivably)>>|<<potentially could>>') },
  { id: 'stock-phrase', lang: 'en', msg: 'Stock phrase: cut it or say the thing',
    re: rx("<<(it'?s (important|worth|crucial) (to note|noting|to remember|mentioning)|it is (important|worth|crucial) (to note|noting)|in today'?s (fast-paced|digital|ever-changing|modern)|in the ever-(evolving|changing)|at its core|when it comes to|please note|at this (point in )?time|a wide (range|array|variety) of|in the realm of|navigate the (complex|ever)|without further ado|it goes without saying)>>") },
  { id: 'stock-opener', lang: 'en', msg: 'Stock opener: start with the point',
    re: rx("<<(i hope (this|you)[^.!?]{0,30}(finds you|doing well|are well)|i wanted to reach out|i'?m reaching out|i am reaching out|i am writing to (inform|let you know|update)|thank you for reaching out)>>") },
  { id: 'chat-phrase', lang: 'en', msg: 'Chat-style phrase: fine in a real conversation, out of place in a document',
    re: rx("<<(great question|i'?d be (happy|glad) to|happy to help|would you like me to|absolutely!)") },
  { id: 'closing-offer', lang: 'en', msg: 'Closing offer: keep it only if it is a real ask the reader must answer',
    re: rx("<<(feel free to (reach out|ask|contact|let me know)|let me know if you('d| would)? (like|need|want|have)|(don'?t|do not) hesitate to|if you have any (further |other )?questions|happy to (discuss|jump on|hop on))>>") },
  { id: 'unasked-caveat', lang: 'en', msg: 'Caveat: keep it only if its absence would mislead or harm the reader',
    re: rx('<<(consult (a|an|your) (lawyer|attorney|legal|professional|accountant|doctor)|this is not (legal|financial|medical) advice|results may vary|seek professional advice)>>') },
  { id: 'history', view: 'history', msg: 'History in a current document: state how things are now',
    re: rx('~~[^~]+~~|<<decided (on|\\d)|\\(was v\\d\\)') },
  // Lithuanian
  { id: 'lt-calque', lang: 'lt', msg: 'Calque or chancery form: see lithuanian.md for the better form',
    re: rx('<<(pilnai|pilnutinai|(?<!(tokiu|šiuo|tuo|kitu|kuriuo|vienu|kiekvienu|jokiu|priešingu|geriausiu|blogiausiu|tikru|kokiu|abiem|daugeliu|retu|dažnu|atskiru|konkrečiu|bet)\\s)atveju|jūsų žiniai|pajung\\p{L}*|vartotoj\\p{L}*|patalpin\\p{L}*|deleguo\\p{L}*|(vykdo|vykdyti|vykdė|vykdys) (kontrolę|patikrinimą|stebėseną|priežiūrą)|(atlieka|atlikti|atliko|atliks) (patikrinimą|analizę|vertinimą|įvertinimą|pakeitimus)|žemiau (esan|pateik)\\p{L}*)>>') },
  { id: 'lt-staged-contrast', lang: 'lt', msg: 'Negate-then-assert template: state the claim',
    re: rx('<<tai ne>>[^.]{1,60}[–-]\\s*tai>>|<<ne tik>>[^.]{1,80}<<bet ir>>|<<tai nėra apie>>') },
  { id: 'lt-stock', lang: 'lt', msg: 'Stock phrase or empty encouragement: cut it or state the fact',
    re: rx('<<(tikiuosi, kad ši informacija|su geriausiais linkėjimais|puikus darbas|puiku!|nesijaudink|nesijaudinkite|kamuolys (tavo|jūsų) pusėje|kiekviena klaida)>>') },
  { id: 'lt-english-date', lang: 'lt', msg: 'Short dates are 2026-12-01', re: /(?<!\d)\d{1,2}[./]\d{1,2}[./]\d{4}(?!\d)/u },
];

const CLUSTER = [
  { id: 'stock-words', lang: 'en', min: 3, msg: 'Words chosen for sound rather than meaning; replace each with the plain or exact word',
    re: rx('<<(delve[sd]?|tapestry|testament|underscores?|pivotal|crucial|intricate|landscape|realm|journey|ecosystem|robust|seamless(ly)?|comprehensive|holistic|leverag(e|es|ed|ing)|utili[sz](e|es|ed|ing)|unlock(s|ed|ing)?|empower(s|ed|ing)?|elevat(e|es|ed|ing)|streamlin(e|es|ed|ing)|foster(s|ed|ing)?|enhanc(e|es|ed|ing)|quietly|dependable|genuinely|honestly|truly|straightforward|cutting-edge|state-of-the-art|game-changer|synergy|paradigm|actionable|impactful|meticulous(ly)?|thrilled)>>', 'giu') },
  { id: 'lt-vague-words', lang: 'lt', min: 3, msg: 'Vague words: name the actual thing',
    re: rx('<<(platform\\p{L}*|sprendim\\p{L}*|patirt\\p{L}*|kelion\\p{L}*|efektyv\\p{L}*|inovatyv\\p{L}*|sklandž\\p{L}*|sklandus|užtikrin\\p{L}*|optimal\\p{L}*|holistin\\p{L}*)>>', 'giu') },
  { id: 'intensifiers', min: 3, msg: 'Intensifiers: cut them; the fact carries the weight',
    re: rx('<<(really|very|extremely|incredibly|deeply|fundamentally|absolutely|significantly|labai|itin|ypač|nepaprastai)>>', 'giu') },
];

// Metadata labels. A label counts when a colon or table bar follows it, or, written with a capital, when a value
// follows that looks like one (a capital, a digit, a domain): "Prepared by Example Studio", "Region eu-west-2".
const LABELS = 'prepared (?:by|for)|for|to|from|authors?|date|dated|version|doc(?:ument)? version|revision|last (?:updated|modified|revised)|status|client|project|classification|aws account|account|region|domain|environment|parengė|parengta|data|versija|klientas|projektas|atnaujinta|būsena|paskyra|regionas|domenas';
const LABEL_COLON_START = rx('^(' + LABELS + ')\\s*(?::|\\|)\\s*\\S', 'iu');
const LABEL_BARE = rx('<<(Prepared (?:by|for)|For|Authors?|Date|Dated|Version|Document version|Revision|Last (?:updated|modified|revised)|Client|Project|AWS account|Account|Region|Domain|Environment|Parengė|Parengta|Data|Versija|Klientas|Projektas|Atnaujinta|Paskyra|Regionas|Domenas)\\s+(?=[\\p{Lu}\\d]|\\S+\\.\\p{L}{2,})', 'gu');
const LABEL_ALONE = rx('^(' + LABELS + ')$', 'iu');
const LONE_FAIL = /^(prepared (by|for)|date|dated|last (updated|modified|revised)|authors?|parengė|parengta|atnaujinta)$/i;
function labelsIn(text, isTable) {
  const t = strip(text.replace(/`[^`]*`/g, ' ')).replace(/^\|\s*/, '').replace(/\s*\|\s*$/, '');
  if (words(t).length > 18) return [];
  // a table row is metadata only as "label | value"
  if (isTable && t.split('|').length !== 2) return [];
  const found = [];
  // each part between separators must start with its label: "Prepared for: Mike · Date: 8 October"
  for (const part of t.split(/\s*[·•]\s*/)) {
    const m = part.match(LABEL_COLON_START); if (m) found.push(m[1].toLowerCase());
    // without a colon, the part must start with a capitalised label; more may follow (labels joined from spans)
    const bare = endsSentence(part) || /[,;]$/.test(part) ? [] : [...part.matchAll(LABEL_BARE)];
    if (bare.length && bare[0].index === 0) for (const b of bare) found.push(b[1].toLowerCase());
    if (LABEL_ALONE.test(part)) found.push(part.toLowerCase());
  }
  return [...new Set(found)];
}

// ---------- analysis ----------
function analyse(file, text) {
  const lines = parse(text);
  const us = units(lines);
  const reading = us.filter((u) => ['para', 'item', 'heading', 'table'].includes(u.kind));
  const allProse = reading.map((u) => u.prose).join('\n');
  const lang = forcedLang || detectLang(allProse);
  const fail = [], tells = [];
  const add = (list, id, n, msg, excerpt) => list.push({ id, line: n, msg, excerpt: (excerpt || '').replace(/\s+/g, ' ').trim().slice(0, 90) });

  // floor: per unit, quotes included
  for (const u of us) {
    for (const r of FLOOR) {
      const src = r.view === 'nocode' ? u.raw.replace(/`[^`]*`/g, ' ') : u[r.view];
      const m = src.match(r.re);
      if (m) add(fail, r.id, u.n, r.msg, m[0]);
    }
    if (lang === 'lt' && u.kind !== 'quote') for (const r of LT_FLOOR) { const m = u.prose.match(r.re); if (m) add(fail, r.id, u.n, r.msg, m[0]); }
  }

  // floor: kicker lines among the first lines
  const solid = lines.filter((l) => !['blank', 'front', 'code', 'rule'].includes(l.kind));
  for (const l of solid.slice(0, 6)) if (l.kicker || (l.kind === 'heading' && !l.md && isKicker(l.text))) add(fail, 'kicker-line', l.n, 'Kicker or running-header line: remove it', strip(l.text));

  // floor: metadata block. The zone is what sits directly under the title, before the first sentence of prose
  // or the next heading.
  const titleIdx = solid.findIndex((l) => l.kind === 'heading');
  const start = titleIdx >= 0 && titleIdx <= 2 ? titleIdx + 1 : 0;
  const zone = [];
  for (const l of solid.slice(start, start + 10)) {
    if (l.kind === 'heading') break;
    // prose ends the zone: a sentence on its own line, or a line inside a wrapped paragraph of sentences
    if (l.kind === 'para' && !l.kicker && words(l.text).length >= 9 && endsSentence(l.text)) break;
    const u = us.find((x) => x.kind === 'para' && x.n <= l.n && (x.end ?? x.n) >= l.n);
    if (u && words(u.raw).length > 14 && /[.!?]["”)]?(\s|$)/.test(strip(u.raw).replace(/\*\*/g, ''))) break;
    zone.push(l);
  }
  const hits = []; // {line, label}
  zone.forEach((l, i) => {
    if (!['para', 'table', 'item'].includes(l.kind) || l.kicker) return;
    if (l.kind === 'table' && /^\s*\|[\s:|-]+\|\s*$/.test(zone[i + 1]?.text || '')) return; // a table's header row
    for (const k of labelsIn(l.text, l.kind === 'table')) hits.push({ line: l, label: k });
  });
  const distinct = [...new Set(hits.map((h) => h.label))];
  if (distinct.some((k) => /^(prepared|pareng)/i.test(k)) || distinct.length >= 2 || (distinct.length === 1 && LONE_FAIL.test(distinct[0]))) {
    add(fail, 'metadata-block', hits[0].line.n, 'Metadata under the title (prepared by, for, date, version, account, region): keep the title alone; put each needed fact in the section that uses it', hits[0].line.text);
  }

  // floor and tell: running footer among the last lines
  for (const l of solid.slice(-3)) {
    if (l.kind !== 'para' && l.kind !== 'item') continue;
    if (solid.indexOf(l) < 3) continue;
    const t = strip(l.text);
    if (words(t).length > 12 || endsSentence(t)) continue;
    if (rx('<<page \\d+ of \\d+>>|<<puslapis \\d+ iš \\d+>>').test(t) || (words(t).length <= 8 && rx('<<(confidential|konfidencialu)>>').test(t)) || rx('^(prepared (by|for)|parengė)>>').test(t)) add(fail, 'footer-line', l.n, 'Running footer (confidentiality, page or prepared-by line): remove it', t);
    // "Company · Month Year" is a footer in a document but normal on a web page, so it is only a tell
    else if (/[·|•]/.test(t) && DATED.test(t)) add(tells, 'dated-footer', l.n, 'Last line looks like a running footer with a date: remove it from a document', t);
  }

  // tells: per unit
  for (const u of us) {
    if (!['para', 'item', 'heading'].includes(u.kind) || u.kicker) continue;
    for (const r of TELLS) {
      if (r.lang && r.lang !== lang) continue;
      if (r.sentenceStart) {
        if (u.kind === 'heading') continue;
        for (const s of sentences(u.use, lang)) { const m = s.match(r.re); if (m) { add(tells, r.id, u.n, r.msg, s); break; } }
      } else {
        const m = (r.view === 'history' ? u.raw.replace(/`[^`]*`/g, ' ').replace(QUOTED, ' ') : u.use).match(r.re);
        if (m) add(tells, r.id, u.n, r.msg, m[0]);
      }
    }
    if (u.kind !== 'heading' && /!(\s|$)/u.test(u.prose)) add(tells, 'exclamation', u.n, 'Exclamation mark: state it plainly', u.prose);
  }
  for (const r of CLUSTER) {
    if (r.lang && r.lang !== lang) continue;
    const found = [];
    for (const u of us) { if (!['para', 'item', 'heading'].includes(u.kind)) continue; for (const m of u.use.matchAll(r.re)) found.push({ n: u.n, word: m[0].toLowerCase() }); }
    if (found.length >= r.min) add(tells, r.id, found[0].n, `${r.msg} (${found.length}: ${[...new Set(found.map((h) => h.word))].slice(0, 8).join(', ')}; lines ${[...new Set(found.map((h) => h.n))].slice(0, 8).join(', ')})`, '');
  }

  // structure and inventory
  const paras = us.filter((u) => u.kind === 'para' && !u.kicker), items = us.filter((u) => u.kind === 'item');
  const headings = us.filter((u) => u.kind === 'heading'), tables = us.filter((u) => u.kind === 'table'), quotes = us.filter((u) => u.kind === 'quote');
  const clean = (u) => u.prose.replace(/\*\*|__/g, '');
  const sents = []; for (const u of [...paras, ...items]) for (const s of sentences(u.prose, lang)) sents.push({ n: u.n, s, len: words(s).length, kind: u.kind });
  sents.sort((a, b) => a.n - b.n);
  const wordCount = [...paras, ...items, ...headings, ...tables, ...quotes].reduce((a, u) => a + words(clean(u)).length, 0);
  const longParas = paras.filter((u) => sentences(u.prose, lang).length > 8 || words(u.prose).length > 120);
  const boldSpans = us.reduce((a, u) => a + (u.raw.match(/\*\*[^*\n]+\*\*|__[^_\n]+__/g) || []).length, 0);
  const leadIn = /^\s*(\*\*|__)[^*_\n]{1,50}(\*\*|__)\s*[:–—-]|^\s*(\*\*|__)[^*_\n]{1,50}[:.–—-]\s*(\*\*|__)/u;
  const boldLead = [...paras, ...items].filter((u) => leadIn.test(u.raw)).sort((a, b) => a.n - b.n);
  const tableBlocks = lines.filter((l, i) => l.kind === 'table' && (i === 0 || lines[i - 1].kind !== 'table')).length;
  const emDashes = (allProse.match(/—/g) || []).length;
  const exclam = ([...paras, ...items].map((u) => u.prose).join(' ').match(/!(\s|$)/g) || []).length;
  const longest = sents.reduce((a, s) => (s.len > (a?.len || 0) ? s : a), null);
  const proseSents = sents.filter((s) => s.kind === 'para');
  const avg = proseSents.length ? proseSents.reduce((a, s) => a + s.len, 0) / proseSents.length : 0;

  const longS = sents.filter((s) => s.len > 35).sort((a, b) => b.len - a.len);
  for (const s of longS.slice(0, 5)) add(tells, 'long-sentence', s.n, `Sentence of ${s.len} words${longS.length > 5 ? ` (one of ${longS.length} over 35)` : ''}: split it where the ideas split`, s.s);
  for (const u of longParas.slice(0, 5)) add(tells, 'long-paragraph', u.n, `Paragraph of ${sentences(u.prose, lang).length} sentences and ${words(u.prose).length} words${longParas.length > 5 ? ` (one of ${longParas.length})` : ''}: one idea per paragraph`, u.prose);
  if (boldLead.length >= 3) add(tells, 'bold-lead-ins', boldLead[0].n, `${boldLead.length} lines start with a bold label: use plain bullets or a paragraph`, boldLead[0].raw);
  if (wordCount && boldSpans / wordCount * 100 > 2 && boldSpans >= 4) add(tells, 'bold-density', 1, `${boldSpans} bold spans in ${wordCount} words: bold only what a scanner must catch`, '');

  // headings. The document title (the plain-text first line, or a lone first H1) is not a section.
  const h1s = headings.filter((h) => h.line.md && h.line.level === 1);
  const isTitle = (h) => h === headings[0] && (h.line.title || (h.line.md && h.line.level === 1 && h1s.length === 1));
  const sections = headings.filter((h) => !isTitle(h));
  if (wordCount < 300 && sections.length >= 3 && wordCount / sections.length < 40) add(tells, 'headings-short-text', sections[0].n, `${sections.length} section headings in ${wordCount} words: a short text reads better as prose`, '');
  let thin = 0;
  sections.forEach((h) => {
    const next = headings[headings.indexOf(h) + 1];
    const body = us.filter((u) => u.n > h.n && (!next || u.n < next.n) && u.kind !== 'heading').map((u) => u.prose).join(' ');
    const nextIsChild = next && !us.some((u) => u.n > h.n && u.n < next.n);
    if (!nextIsChild && words(body).length < 12) thin++;
  });
  if (thin >= 2) add(tells, 'thin-sections', sections[0].n, `${thin} sections under 12 words: merge them or drop their headings`, '');
  for (const h of sections) {
    const t = strip(h.prose).replace(/^\d+[.)]\s*/, '');
    if (/^(executive summary|summary|overview|introduction|background|conclusions?|final thoughts|key takeaways|purpose|document information|how this document is organi[sz]ed|important things to note|santrauka|įvadas|išvados|apžvalga)$/i.test(t)) add(tells, 'generic-heading', h.n, 'Generic section heading: name what the section says, or fold it into the text', t);
    if (/how (we|it|this|everything) (was |were |got )?(checked|verified|tested|validated)|^(verification|methodology|how we (verified|tested|checked)[^.]*)$/i.test(t)) add(tells, 'verification-section', h.n, 'A section on how the work was checked: leave it out of a client document unless asked', t);
  }
  const toc = us.find((u) => ['heading', 'para'].includes(u.kind) && /^\W*(table of contents|contents|turinys)\W*$/iu.test(u.prose));
  if (toc && wordCount < 600) add(tells, 'toc-short-text', toc.n, `Table of contents in ${wordCount} words: only a long document needs one`, '');
  if (tableBlocks && wordCount < 120 && !headings.some((h) => h.line.md)) add(tells, 'table-short-text', tables[0].n, `A table in ${wordCount} words: a sentence or a short list usually reads better`, '');
  const capsHeads = headings.filter((h) => h.line.caps);
  if (capsHeads.length >= 2) add(tells, 'caps-labels', capsHeads[0].n, `${capsHeads.length} all-caps labels used as headings: in a short text, use paragraphs; otherwise sentence-case headings`, capsHeads.map((h) => h.raw).join(', '));
  for (const h of headings.filter((x) => !x.line.caps)) {
    const ws = words(strip(h.prose)).slice(1).filter((x) => x.length > 3 && !/^[\p{Lu}\d]{2,}$/u.test(x));
    if (ws.length >= 2 && ws.filter((x) => /^\p{Lu}/u.test(x)).length / ws.length > 0.6) add(tells, 'title-case', h.n, 'Title Case heading: use sentence case', h.prose);
  }
  // repeated sentence openings inside one paragraph
  const SKIP = new Set(['the', 'a', 'an', 'in', 'for', 'to', 'if', 'when', 'on', 'at']);
  let reps = 0;
  for (let i = 0; i + 2 < sents.length && reps < 3; i++) {
    const f = (s) => (words(s.s)[0] || '').toLowerCase();
    if (f(sents[i]) && !SKIP.has(f(sents[i])) && sents[i].n === sents[i + 2].n && sents[i].kind === 'para' && f(sents[i]) === f(sents[i + 1]) && f(sents[i]) === f(sents[i + 2]) && !/^\d/.test(f(sents[i]))) {
      reps++; add(tells, 'repeated-openings', sents[i].n, `Three sentences in a row start with "${words(sents[i].s)[0]}"`, sents[i].s); i += 2;
    }
  }
  const reasonItems = items.filter((u) => rx('<<(because|but|so that|therefore|however|nes|todėl|tačiau|bet)>>').test(u.prose));
  if (reasonItems.length >= 3) add(tells, 'reasoning-in-bullets', reasonItems[0].n, `${reasonItems.length} bullets carry reasoning (because, but, so): a paragraph may connect them better`, '');
  if (lang === 'en' && wordCount >= 150 && emDashes / wordCount * 100 > 0.8 && emDashes >= 3) add(tells, 'em-dashes', 1, `${emDashes} em dashes in ${wordCount} words: use a full stop, comma or brackets where they fit`, '');

  fail.sort((a, b) => a.line - b.line); tells.sort((a, b) => a.line - b.line);
  return {
    file, lang, fail, tells,
    inventory: {
      words: wordCount, sentences: sents.length, avgSentence: +avg.toFixed(1), longestSentence: longest ? { words: longest.len, line: longest.n } : null,
      sentencesOver25: sents.filter((s) => s.len > 25).length, paragraphs: paras.length, longParagraphs: longParas.length, headings: headings.length,
      listItems: items.length, bold: boldSpans, boldLeadIns: boldLead.length, tables: tableBlocks,
      emDashesPer100: wordCount ? +(emDashes / wordCount * 100).toFixed(2) : 0, exclamations: exclam,
    },
  };
}

// ---------- run ----------
const results = [];
for (const f of files) {
  let text;
  try { text = readFileSync(f, 'utf8'); } catch (e) { console.error(`cannot read ${f}: ${e.message}`); process.exit(2); }
  const ext = extname(f).toLowerCase();
  const isHtml = ['.html', '.htm'].includes(ext) || /^\s*<(!doctype|html)/i.test(text);
  const r = analyse(f, isHtml ? htmlToText(text) : text);
  r.html = isHtml;
  results.push(r);
}

if (json) {
  console.log(JSON.stringify({ files: results }, null, 2));
} else {
  for (const r of results) {
    const i = r.inventory;
    console.log(`\n${basename(r.file)}  (${r.lang}, ${i.words} words${r.html ? '; line numbers refer to the text extracted from HTML' : ''})`);
    console.log(`FLOOR ${r.fail.length ? r.fail.length + ' failure' + (r.fail.length > 1 ? 's' : '') : 'clear'}`);
    for (const x of r.fail) console.log(`  ✗ L${x.line}  ${x.id}  ${x.msg}${x.excerpt ? `  «${x.excerpt}»` : ''}`);
    console.log(`TELLS ${r.tells.length ? r.tells.length + ' to look at (not failures)' : 'none'}`);
    for (const x of r.tells) console.log(`  · L${x.line}  ${x.id}  ${x.msg}${x.excerpt ? `  «${x.excerpt}»` : ''}`);
    const ls = i.longestSentence ? `${i.longestSentence.words} (L${i.longestSentence.line})` : '-';
    console.log('INVENTORY');
    console.log(`  words ${i.words} · sentences ${i.sentences} · average sentence ${i.avgSentence} · longest ${ls} · over 25 words ${i.sentencesOver25}`);
    console.log(`  paragraphs ${i.paragraphs} (${i.longParagraphs} long) · headings ${i.headings} · list items ${i.listItems} · tables ${i.tables} · bold ${i.bold} (${i.boldLeadIns} bold lead-ins) · em dashes per 100 words ${i.emDashesPer100} · exclamation marks ${i.exclamations}`);
  }
  if (results.some((r) => r.fail.length)) console.log('\nFloor failures make the exit code 1. A floor failure that is wrong for this text (a real label in a config file, a brand emoji) is reported, not fixed. Tells are places to look, not verdicts.');
}
// exitCode, not exit(): exit() can cut off output still being written to a pipe
process.exitCode = results.some((r) => r.fail.length) ? 1 : 0;
