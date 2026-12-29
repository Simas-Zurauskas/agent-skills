// Plain text from the HTML that a web API returns.

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '\u2013', mdash: '\u2014', lsquo: '\u2018', rsquo: '\u2019', ldquo: '\u201c', rdquo: '\u201d', hellip: '\u2026', middot: '\u00b7', szlig: '\u00df', oslash: '\u00f8', Oslash: '\u00d8', aelig: '\u00e6', AElig: '\u00c6', lstrok: '\u0142', Lstrok: '\u0141', copy: '\u00a9' };
const ACCENTS = { grave: '\u0300', acute: '\u0301', circ: '\u0302', tilde: '\u0303', macr: '\u0304', uml: '\u0308', ring: '\u030a', caron: '\u030c', cedil: '\u0327', ogon: '\u0328' };

/** One pass over the entities. An unknown one stays as it is. */
const decode = (text) => text.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi, (whole, hex, decimal, name) => {
  if (name) {
    const accented = name.match(/^([a-z])(grave|acute|circ|tilde|macr|uml|ring|caron|cedil|ogon)$/i);
    return NAMED[name] ?? (accented ? (accented[1] + ACCENTS[accented[2]]).normalize('NFC') : whole);
  }
  const code = hex ? parseInt(hex, 16) : Number(decimal);
  return code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff) ? String.fromCodePoint(code) : whole;
});

const stripTags = (text) => text.replace(/<\/?[a-z!][^>]*>/gi, '');

/** Without tags and entities, also when the text was encoded twice ("&amp;amp;"), and with single spaces. */
export function plain(html = '') {
  let text = stripTags(html);
  for (let pass = 0; pass < 3; pass++) text = stripTags(decode(text));
  return text.replace(/\s+/g, ' ').trim();
}
