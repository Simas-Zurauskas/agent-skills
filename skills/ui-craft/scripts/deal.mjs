// node deal.mjs [--kind expressive|working] [--hands 3] [--seed WORD] [--hand N]
// Deals starting constraints for visual directions a person will choose between, so their spread comes from outside
// the model (references/direction.md, How many directions). Deal once, then give each direction's context only its
// own hand: `--hand 2 --seed WORD` prints hand 2 of the same deal, so no context sees another's hand.
// Working alone with nobody to choose, do not deal: make one direction.
import { seeded } from './lib/seeded.mjs';

const usage = 'usage: node deal.mjs [--kind expressive|working] [--hands 3] [--seed WORD] [--hand N]';
const args = process.argv.slice(2);
const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const kind = opt('--kind', 'expressive'), only = args.includes('--hand') ? Number(opt('--hand')) : null;
const hands = Math.max(1, Math.min(6, Number(opt('--hands', 3)) || 3, 6), only || 0);
const seed = opt('--seed', Math.random().toString(36).slice(2, 8));
if (!['expressive', 'working'].includes(kind) || (only !== null && !(Number.isInteger(only) && only >= 1 && only <= 6))) { console.error(usage); process.exit(2); }
if (only !== null && !args.includes('--seed')) console.error(`note: no --seed given, so this hand comes from a new deal (seed ${seed}). Deal once and pass the same --seed to every --hand.`);

const { shuffle } = seeded(seed);
const AXES = {
  lens: [
    'Places: where the activity happens and where it is talked about afterwards',
    'Materials: what it is made of, written on, printed on, wrapped in',
    'Rituals: the repeated moments around it',
    'Records and instruments: how that world counts, measures, labels and keeps track',
    'Media: how it is shown to others (signage, print, packaging, broadcast)',
    'Systems: a current civic or commercial system that organises similar information well',
    'Before the web: what this looked like on paper, on a wall or over a counter',
    'Community: who already uses it, and the groups they gather in; take one ordinary member as your eyes',
    'Shared story: a belief or phrase those people use about it, said in their words',
    'Familiar element: an interface or object its users already recognise and operate without thinking',
  ],
  composition: kind === 'working' ? [
    'table first: comparable rows, the columns do the work',
    'master and detail: a list beside the thing selected',
    'single column feed: one item after another, newest or most urgent first',
    'lanes: items grouped side by side by state',
    'timeline or calendar: position means time',
    'ledger: dense ruled lines, figures aligned, totals at the foot',
    'one object at a time: a large focused record with quiet navigation',
  ] : [
    'tool first: the working part fills the first screen, the words sit beside or under it',
    'statement first: one large line of type, everything else small',
    'index: the page is a list or table to scan, like a menu or a timetable',
    'bands: full-width horizontal bands, each with one job and its own height',
    'single narrow column, read top to bottom like a letter or a ticket',
    'fixed side and scrolling side: one panel stays while the other moves',
    'poster: one image-like composition owns the first screen',
    'unequal tiles: blocks sized by importance, none the same',
  ],
  containment: ['open: space alone separates things', 'ruled: lines separate things', 'boxed: surfaces separate things', 'banded: fields of colour separate things'],
  colour: kind === 'working'
    ? ['restrained: neutrals and one accent used sparingly', 'chrome carries the colour: navigation or header owns it, the work area stays neutral', 'tinted neutrals: every surface leans toward one hue', 'state only: colour appears only where it reports a state']
    : ['restrained: neutrals and one accent used sparingly', 'committed: one colour owns a third or more of the surface', 'full palette: several colours, each with a role', 'drenched: the page is the colour'],
  density: ['airy', 'medium', 'dense'],
};
const decks = Object.fromEntries(Object.entries(AXES).map(([k, v]) => [k, shuffle(v)]));
const print = (i) => {
  console.log(`Hand ${i + 1}`);
  for (const [k, deck] of Object.entries(decks)) console.log(`  ${k.padEnd(12)} ${deck[i % deck.length]}`);
  console.log('');
};
console.log(`ui-craft deal · ${kind} · seed ${seed}${only ? ` · hand ${only} of the deal` : ''}\n`);
if (only) print(only - 1); else for (let i = 0; i < hands; i++) print(i);
console.log(`${only ? 'Build this direction from the hand above' : 'Each direction is built from one hand'}: find its source through the lens, then let the other lines shape it.
Light or dark, the typefaces and the signature are not dealt; they come from the scene and the source.
${only ? 'Other directions are built in their own contexts; do not look at their hands or drafts.'
    : `Give each direction its own context and only its own hand: node deal.mjs --kind ${kind} --seed ${seed} --hand N.`}
A hand that cannot serve the job may be swapped for hand ${hands + 1} of the same seed; say why in one line.`);
