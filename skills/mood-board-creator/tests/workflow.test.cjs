// Runs both Workflow scripts with stub agents: dispatch order, caps, publication, the argument checks, and that the
// messages they send are the ones in references/roles.md and references/thorough.md. Design quality is not tested here.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = process.env.MOOD_SKILL_ROOT || path.resolve(__dirname, '..');
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const workflow = name => new AsyncFunction('args', 'agent', 'parallel', 'phase', 'log', fs.readFileSync(path.join(root, 'workflows', name + '.js'), 'utf8').replace('export const meta', 'const meta'));
const delay = ms => new Promise(r => setTimeout(r, ms));
const parallel = jobs => Promise.all(jobs.map(f => f()));
const quiet = [parallel, () => {}, () => {}];
const variants = (n = 6) => Array.from({ length: n }, (_, i) => ({ id: String(i + 1).padStart(2, '0'), name: 'Direction ' + (i + 1), slot: 'mid', group: ['A', 'B', 'C'][Math.floor(i / 2) % 3], recipe: 'lit-object', level: `Level line ${i + 1}.` }));
const args = (extra = {}) => ({ stage: 'build', product: 'a fixture app', task: '/process', skill: '/skills/mood-board-creator', shots: '/shots', screens: [{ n: '1', name: 'Home' }], flow: '1', variants: variants(), bar: { picks: '/bar/picks.png', admired: '/bar/admired.png', rejected: '/bar/rejected.png' }, target: { kind: 'standalone', out: '/out', roundJson: '/round.json' }, maxBuilders: 3, onVariantReady: async () => {}, ...extra });
const built = { summary: 'Fixture artifact', files: ['/fixture/artifact'], final_shots: ['/fixture/shot'], known_issues: [] };
const review = vs => ({ complete: true, screenshots: ['/fixture/strip'], verdicts: vs.map(v => ({ id: v.id, verdict: 'flat', why: 'even fills', lift: ['Make the picture larger'], do_not_touch: ['the list'], broken: [] })) });
const isBuilder = label => /^(concept|build|finish):v\d+$/.test(label);
const refuses = async (name, a, error) => { let calls = 0; await assert.rejects(workflow(name)(a, async () => { calls++; return structuredClone(built); }, ...quiet), error); assert.equal(calls, 0, 'refused before any dispatch'); };

// A message template in a reference file, as one pattern per line: <placeholders>, round-R, rR-vNN and vNN match anything.
const template = (file, after) => {
  const text = fs.readFileSync(path.join(root, 'references', file), 'utf8');
  const block = text.slice(text.indexOf(after)).match(/```md\n([\s\S]*?)```/)[1];
  return block.split('\n').map(l => l.trim()).filter(l => l && !/^<(build|finish):/.test(l)).map(line => {
    const parts = line.replace(/<[^<>]+>|round-R|rR-vNN|vNN/g, '\u0000').split('\u0000').map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return { line, pattern: new RegExp('^' + parts.join('.+') + '$') };
  });
};
const holds = (prompt, lines) => { const sent = prompt.split('\n').map(l => l.trim()); for (const { line, pattern } of lines) assert.ok(sent.some(l => pattern.test(l)), 'the message lacks this line of the template: ' + line); };

async function scenario(a, { fail } = {}) {
  let active = 0, maximum = 0, publishing = 0, maxPublishing = 0, settled = false, readyValid = true;
  const starts = [], after = [], publications = [], returned = new Set(a.ready || (a.firstChecked ? [a.firstChecked] : [])), prompts = {}, options = {};
  a.onVariantReady = async p => { readyValid = readyValid && p.readyIds.includes(p.id) && p.readyIds.every(id => returned.has(id)); if (settled) after.push('publish:' + p.id); publishing++; maxPublishing = Math.max(maxPublishing, publishing); await delay(3); publications.push(p.id); publishing--; };
  const agent = async (prompt, o) => {
    assert.ok(o.model, 'every agent names its model: ' + o.label);
    if (settled) after.push(o.label); starts.push(o.label); prompts[o.label] = prompt; options[o.label] = o;
    if (isBuilder(o.label)) {
      active++; maximum = Math.max(maximum, active); await delay(o.label === fail ? 5 : 25); active--;
      if (o.label === fail) throw Error('controlled writer failure');
      returned.add(o.label.split(':v')[1]); return structuredClone(built);
    }
    if (o.label === 'critique:round') return review(a.variants);
    if (o.label.startsWith('critique:v')) return { verdict: 'flat', why: 'thin', lift: ['Relight it'], do_not_touch: [], broken: [] };
    if (o.label === 'probe') return structuredClone(built);
    if (o.label === 'capture') return { sheets: 32, problems: [] };
    if (o.label === 'distance') return { answered: 32 };
    throw Error('Unexpected stage ' + o.label);
  };
  let result, error;
  try { result = await workflow('build')(a, agent, ...quiet); } catch (e) { error = e; }
  settled = true; const activeAtSettlement = active; await delay(60);
  return { result, error, starts, after, publications, activeAtSettlement, maximum, maxPublishing, readyValid, prompts, options };
}

// ---- build.js: the normal round ----------------------------------------------------------------------------------

test('concepts: the first direction runs alone; the others wait for the lead\'s check and then run three at a time', async () => {
  const first = await scenario(args({ stage: 'concepts', flow: undefined, variants: variants().slice(1, 2) }));
  assert.ifError(first.error);
  assert.deepEqual(first.starts, ['concept:v02']);
  assert.deepEqual(first.publications, ['02']);
  assert.match(first.result.next, /bar\.md.*firstChecked: "02"/);
  await refuses('build', args({ stage: 'concepts', flow: undefined }), /Build one direction first and check it against the bar/);
  const rest = await scenario(args({ stage: 'concepts', flow: undefined, firstChecked: '02', variants: variants().filter(v => v.id !== '02') }));
  assert.ifError(rest.error);
  assert.equal(rest.maximum, 3); assert.equal(rest.maxPublishing, 1); assert.equal(rest.readyValid, true);
  assert.deepEqual(rest.publications.slice().sort(), ['01', '03', '04', '05', '06']);   // each concept is published when it arrives
  assert.ok(rest.starts.every(l => l.startsWith('concept:')), 'no critic, probe, capture or judge in a normal round');
  assert.deepEqual([rest.options['concept:v01'].model, rest.options['concept:v01'].effort], ['opus', 'high']);
  assert.equal(rest.result.concepts.length, 5); assert.match(rest.result.next, /stop for the owner/);
  await refuses('build', args({ stage: 'concepts', firstChecked: '02', screens: [{ n: '1', name: 'Home' }, { n: '2', name: 'Detail' }] }), /exactly one screen/);
});

test('the builder\'s message is the one in roles.md, with the card\'s Level line and the stage\'s own lines', async () => {
  const lines = template('roles.md', '### The message');
  assert.ok(lines.length > 15);
  for (const [width, height, platform] of [[390, 844, 'mobile'], [1366, 900, 'desktop']]) {
    const base = { viewport: { width, height }, platform, screens: [{ n: '1', name: 'Home' }, { n: '2', name: 'Detail' }], flow: '1 rows → 2; 2 Back → 1' };
    const one = variants(1); one[0].owner = 'Lighter, please'; one[0].recipe = 'working';
    const concept = (await scenario(args({ ...base, stage: 'concepts', screens: [{ n: '2', name: 'Detail' }], variants: variants(1) }))).prompts['concept:v01'];
    const build = (await scenario(args({ ...base, stage: 'build', variants: one }))).prompts['build:v01'];
    const finish = (await scenario(args({ ...base, stage: 'finish', variants: variants(1) }))).prompts['finish:v01'];
    for (const p of [concept, build, finish]) {
      holds(p, lines);
      assert.ok(p.includes('Make this look outstanding. Go well past a correct first version: Level line 1.'));
      assert.ok(p.includes(`Canvas: ${width} × ${height}, ${platform}`) && p.includes(`--width ${width} --height ${height}`) && p.includes('--widths ' + width));
      assert.ok(p.includes('/bar/picks.png, /bar/admired.png, /bar/rejected.png'));
      assert.ok(p.includes('/process/round-1/cards/v01.md') && p.includes('Notes: /process/round-1/v01/notes.md'));
      assert.ok(p.includes('/out/img as r1-v01-<name>') && p.includes('/out/img/r1-v01-*'));
      assert.ok(!/fable|quality-bar|frame\.md/i.test(p));
    }
    assert.ok(concept.includes('Stage: first screen.') && concept.includes('Screens: 2 Detail, the first screen.'));
    assert.ok(concept.includes('/skills/ui-craft/references/recipes/lit-object.md') && !concept.includes('The owner said'));
    assert.ok(build.includes('Stage: build.') && build.includes('Screens: 1 Home · 2 Detail. Links: 1 rows → 2; 2 Back → 1.'));
    assert.ok(build.includes('The owner said about your direction: "Lighter, please"') && build.includes('/skills/ui-craft/references/working.md'));
    assert.ok(finish.includes('Stage: finish.') && finish.includes('Your decisions: /process/round-1/decisions.md, section V01.'));
  }
  const lab = (await scenario(args({ stage: 'concepts', variants: variants(1), target: { kind: 'lab', lab: '/lab', roundJson: '/round.json' } }))).prompts['concept:v01'];
  holds(lab, lines);
  assert.ok(lab.includes('Allowed sources: pictures you render or draw, and openly licensed photographs; nothing generated, nothing paid.'));
  const light = variants(1); light[0].recipe = 'light';
  const own = (await scenario(args({ stage: 'concepts', variants: light, imagePolicy: 'generated, up to 3 EUR.' }))).prompts['concept:v01'];
  assert.ok(own.includes('Allowed sources: generated, up to 3 EUR.') && !own.includes('nothing paid') && own.includes('/skills/ui-craft/references/light.md'));
  assert.ok(lab.includes('/lab/src/explorations/screen-r1-v01-1.html') && lab.includes('targets/design-lab.md') && lab.includes('/lab/src/explorations/img as r1-v01-<name>'));
});

test('build: three writers at most, one publication at a time, then one critic whose message is the one in roles.md', async () => {
  const r = await scenario(args());
  assert.ifError(r.error);
  assert.equal(r.maximum, 3); assert.equal(r.maxPublishing, 1); assert.equal(r.readyValid, true); assert.deepEqual(r.after, []);
  assert.deepEqual(r.starts.filter(l => !l.startsWith('build:')), ['critique:round']);
  assert.equal(r.starts.at(-1), 'critique:round');
  holds(r.prompts['critique:round'], template('roles.md', '## Critic'));
  assert.ok(r.prompts['critique:round'].includes('/process/round-1/critique.md') && r.prompts['critique:round'].includes('/bar/picks.png'));
  assert.equal(r.result.directions.length, 6); assert.ok(r.result.directions.every(d => d.ok));
  assert.equal(r.result.critique.verdicts.length, 6); assert.deepEqual(r.result.critique.directions, []);
  // the lead decides between the critique and the finishing pass, so the script stops here
  assert.match(r.result.next, /decisions\.md.*stage "finish"/);
});

test('a failed writer stops queued assignments and joins active work before the failure returns', async () => {
  const r = await scenario(args(), { fail: 'build:v01' });
  assert.match(r.error.message, /controlled writer failure/);
  assert.deepEqual(r.starts, ['build:v01', 'build:v02', 'build:v03']);
  assert.equal(r.activeAtSettlement, 0); assert.equal(r.readyValid, true); assert.deepEqual(r.after, []);
  assert.deepEqual(r.publications.sort(), ['02', '03']);
});

test('finish: a direction is off the page\'s ready list until its pass returns; untouched ones stay on it', async () => {
  const r = await scenario(args({ stage: 'finish', variants: variants().slice(0, 4), ready: ['05', '06'] }));
  assert.ifError(r.error);
  assert.equal(r.readyValid, true); assert.equal(r.maximum, 3);
  assert.ok(r.starts.every(l => l.startsWith('finish:')), 'no critic after the finishing pass');
  assert.deepEqual(r.result.map(d => d.status), ['reviewed', 'reviewed', 'reviewed', 'reviewed']);
  const open = await workflow('build')(args({ stage: 'finish', variants: variants(2) }), async () => ({ ...built, known_issues: ['Required content remains clipped'] }), ...quiet);
  assert.ok(open.every(d => d.ok === false && d.status === 'incomplete'));
  const failed = await scenario(args({ stage: 'finish', variants: variants(4) }), { fail: 'finish:v02' });
  assert.match(failed.error.message, /controlled writer failure/); assert.ok(!failed.publications.includes('02')); assert.equal(failed.readyValid, true);
});

test('without a publishing callback, one publisher agent per returned direction runs the assembler', async () => {
  const a = args({ variants: variants(2) }); delete a.onVariantReady; const published = [];
  await workflow('build')(a, async (p, o) => {
    if (o.label.startsWith('publish:')) { published.push([o.label, o.model, p]); return { published: true, evidence: 'page exists' }; }
    return o.label === 'critique:round' ? review(a.variants) : structuredClone(built);
  }, ...quiet);
  assert.deepEqual(published.map(p => p[0]).sort(), ['publish:build:v01', 'publish:build:v02']);
  assert.ok(published.every(p => p[1] === 'sonnet' && p[2].includes('assemble-standalone.py /round.json --draft --keep-previews --ready ')));
  await assert.rejects(workflow('build')(a, async (_, o) => o.label.startsWith('publish:') ? { published: false, evidence: 'no page' } : structuredClone(built), ...quiet), /Publication failed/);
});

test('an optional preparation failure waits for the other preparation calls', async () => {
  const a = args({ preBuild: [{ group: 'A', prompt: 'a' }, { group: 'B', prompt: 'b' }], variants: variants(1) }); let active = 0, builders = 0;
  await assert.rejects(workflow('build')(a, async (_, o) => {
    if (!o.label.startsWith('prebuild:')) { builders++; return built; }
    active++; await delay(o.label === 'prebuild:A' ? 5 : 35); active--; if (o.label === 'prebuild:A') throw Error('prep failure'); return { summary: 'done' };
  }, ...quiet), /prep failure/);
  assert.equal(active, 0); assert.equal(builders, 0);
});

test('bad arguments refuse before any dispatch', async () => {
  for (const ids of [['01', '01'], ['../01', '02'], ['', '02'], [1, '02']]) await refuses('build', args({ variants: ids.map(id => ({ ...variants(1)[0], id })) }), /distinct numeric/);
  await refuses('build', args({ preBuild: [{ group: 'A', prompt: 'first' }, { group: 'A', prompt: 'second' }] }), /one preparation owner/);
  // the lines that ask for more need the card's Level line, and the builder its recipe
  for (const drop of ['level', 'recipe', 'name']) await refuses('build', args({ variants: variants(2).map((v, i) => i ? { ...v, [drop]: '' } : v) }), /Each variant needs name, level .* and recipe .*: 02/);
  await refuses('build', args({ models: { builder: 'fable' } }), /never runs on fable/);
  await refuses('build', args({ bar: {} }), /bar needs at least one/);
  await refuses('build', args({ bar: undefined }), /missing args: bar/);
  await refuses('build', args({ stage: 'tiles' }), /"tiles" is now "concepts"/);
  await refuses('build', args({ stage: 'complete' }), /"complete" is now "build", then "finish"/);
  await refuses('build', args({ stage: undefined }), /stage must be/);
  await refuses('build', args({ mode: 'lite' }), /Unknown mode: lite/);
  await refuses('build', args({ target: { kind: 'figma' } }), /Figma runs natively/);
  await refuses('build', args({ target: { kind: 'lab', lab: '/lab' } }), /needs roundJson/);
  await refuses('build', args({ stage: 'finish', ready: ['01'] }), /does not build/);
  await refuses('build', args({ flow: undefined }), /missing args: flow/);
});

test('the round critique accepts an exact V prefix and rejects duplicate, missing, unknown and unfinished reviews', async () => {
  for (const kind of ['prefixed', 'duplicate', 'missing', 'unknown', 'unfinished', 'noLift']) {
    const a = args(); const r = review(a.variants); r.verdicts.forEach(v => { v.id = 'V' + v.id; });
    if (kind === 'duplicate') r.verdicts[1].id = '01';
    if (kind === 'missing') r.verdicts.pop();
    if (kind === 'unknown') r.verdicts[0].id = 'V1'; // no guessing zero padding
    if (kind === 'unfinished') r.complete = false;
    if (kind === 'noLift') delete r.verdicts[2].lift;
    const promise = workflow('build')(a, async (_, o) => o.label === 'critique:round' ? r : structuredClone(built), ...quiet);
    if (kind === 'prefixed') assert.deepEqual((await promise).critique.verdicts.map(v => v.id), a.variants.map(v => v.id));
    else await assert.rejects(promise, /Round critique/);
  }
});

// ---- build.js: a thorough round ----------------------------------------------------------------------------------

test('thorough concepts: the probe shares the queue of three; then one capture and one blind judge', async () => {
  const a = args({ stage: 'concepts', mode: 'thorough', flow: undefined, firstChecked: '08', variants: variants(7) });
  const r = await scenario(a);
  assert.ifError(r.error);
  assert.equal(r.maximum, 3);
  assert.equal(r.starts.filter(l => l.startsWith('concept:')).length, 7);
  assert.equal(r.starts.filter(l => l === 'probe').length, 1);
  assert.deepEqual(r.starts.slice(-2), ['capture', 'distance']);
  assert.ok(!r.starts.some(l => /crit|finish|build:/.test(l)));
  assert.equal(r.result.distance.answered, 32);
  // the lead runs the tally; the judge does not
  assert.match(r.result.distance.next, /distance\.mjs tally --dir \/process\/round-1\/distance$/);
  assert.ok(!r.prompts.distance.includes('tally'));
  assert.deepEqual([r.options.distance.model, r.options.capture.model, r.options.probe.model], ['sonnet', 'sonnet', 'opus']);
  for (const [label, role] of [['probe', 'Default probe'], ['capture', 'Capture'], ['distance', 'Distance judge']]) assert.ok(r.prompts[label].includes(`references/roles.md, Rules for every role, and /skills/mood-board-creator/references/thorough.md, ${role},`));
  assert.ok(r.prompts['concept:v01'].includes('references/thorough.md, The tile,'));
  // the probe's files are named once, by round.json's "probe" field, which distance.mjs --round reads too
  assert.ok(r.prompts.probe.includes('"probe" field of /round.json') && !r.prompts.probe.includes('brief.md'));
  assert.ok(r.prompts.capture.includes("--match 'v(\\d+)/screen-1\\.html'") && r.prompts.capture.includes('--round /round.json'));
  // the direction checked first is captured with the rest
  assert.ok(r.prompts.capture.includes('preview-v08.html (selector .r1-v08)') && r.prompts.capture.includes('preview-v01.html (selector .r1-v01)') && r.prompts.capture.includes('/shots/tiles/probe.png'));
  // the judge sees the sheets and nothing that names a direction or the probe
  assert.ok(!/Direction \d|probe\/|slot|V0\d/.test(r.prompts.distance));
  await assert.rejects(workflow('build')(a, async (_, o) => o.label === 'capture' ? { sheets: 0, problems: ['tile 04 missing'] } : o.label === 'distance' ? 'x' : structuredClone(built), ...quiet), /Distance capture incomplete: tile 04 missing/);
  // the first direction of a thorough round is still built alone, with no probe
  const first = await scenario(args({ stage: 'concepts', mode: 'thorough', flow: undefined, variants: variants(1) }));
  assert.deepEqual(first.starts, ['concept:v01']);
});

test('thorough build: a critic per direction follows the round critic, each with its card and the round critique', async () => {
  const r = await scenario(args({ mode: 'thorough', variants: variants(4) }));
  assert.ifError(r.error);
  const critics = r.starts.filter(l => l.startsWith('critique:'));
  assert.equal(critics[0], 'critique:round'); assert.deepEqual(critics.slice(1).sort(), ['critique:v01', 'critique:v02', 'critique:v03', 'critique:v04']);
  const p = r.prompts['critique:v03'];
  holds(p, template('roles.md', '## Critic'));
  assert.ok(p.includes('/process/round-1/v03/critique.md') && p.includes('/process/round-1/cards/v03.md') && p.includes('The round critique: /process/round-1/critique.md'));
  assert.ok(!p.includes('/shots/v01/'));
  assert.deepEqual(r.result.critique.directions.map(d => d.id), ['01', '02', '03', '04']);
});

// ---- foundations.js: thorough rounds only ------------------------------------------------------------------------

const foundationArgs = (extra = {}) => ({ mode: 'thorough', product: 'a fixture app', task: '/process', skill: '/skills/mood-board-creator', scratch: '/scratch', sources: '/requirements', screens: [{ n: '1', name: 'Home' }, { n: '2', name: 'Detail' }, { n: '3', name: 'Done' }], stage: 'both', ...extra });
const selection = (n = 6) => Array.from({ length: n + 2 }, (_, i) => ({ vid: String(i + 1).padStart(2, '0'), name: 'Direction ' + (i + 1), slot: i ? ['near', 'mid', 'far'][i % 3] : 'standard', set: ['seen', 'used', 'told'][i % 3], group: 'A', recipe: 'instrument', level: 'A level line.' }));
const runFoundations = async (a, selected = selection()) => {
  const labels = [], prompts = [], options = [];
  const result = await workflow('foundations')(a, async (p, o) => {
    labels.push(o.label); prompts.push(p); options.push(o);
    if (o.label.startsWith('research:')) return { file: '/process/research/' + o.label.slice(9) + '.md', key_findings: ['source'] };
    if (o.label.includes('propose')) return { cards: [{ name: 'Card', card: '### Card' }] };
    if (o.label === 'directions:select') return { selected: structuredClone(selected), cut: ['one line'] };
    throw Error('Unexpected stage ' + o.label);
  }, ...quiet);
  return { result, labels, prompts, options };
};

test('a normal round has no researchers, proposers or selector: the script refuses it', async () => {
  for (const mode of [undefined, 'normal']) await refuses('foundations', foundationArgs({ mode }), /the lead writes the brief and the cards/);
});

test('thorough: two research lanes, four proposers and one selector, each on its named model', async () => {
  const r = await runFoundations(foundationArgs());
  assert.equal(r.labels.length, 7);
  assert.deepEqual(r.labels.filter(l => l.startsWith('research:')), ['research:product', 'research:category']);
  assert.equal(r.labels.filter(l => l.includes('propose')).length, 4);
  assert.equal(r.result.selection.selected.length, 8);
  assert.equal(r.result.cards, '/process/round-1/cards');
  r.options.forEach(o => assert.equal(o.model, o.label.startsWith('research:') ? 'sonnet' : 'opus'));
  for (const [label, role] of [['research:product', 'Researcher'], ['directions:propose-1', 'Proposer'], ['directions:select', 'Selector']]) assert.ok(r.prompts[r.labels.indexOf(label)].includes(`references/roles.md, Rules for every role, and /skills/mood-board-creator/references/thorough.md, ${role},`));
  const select = r.prompts[r.labels.indexOf('directions:select')];
  assert.ok(select.includes('The set: at least one each of seen, used, told; at most one standard') && select.includes('Write the cards to: /process/round-1/cards/vNN.md'));
});

test('proposers get the brief and one lens each, and the lenses are the list in thorough.md', async () => {
  const listed = [...fs.readFileSync(path.join(root, 'references/thorough.md'), 'utf8').matchAll(/^\s+\d\. (something [^\n]+?|the category's usual screen[^\n]+?)[;.]$/gm)].map(m => m[1]);
  assert.equal(listed.length, 4);
  const r = await runFoundations(foundationArgs());
  const proposers = r.prompts.filter((_, i) => r.labels[i].includes('propose'));
  proposers.forEach((p, i) => {
    assert.ok(p.includes(`Your lens: ${listed[i]} (`), 'lens ' + (i + 1));
    assert.ok(p.includes('stay inside yours') && p.includes('Brief: /process/round-1/brief.md'));
    assert.ok(!p.includes('Research notes') && !p.includes('Source note') && !p.includes('frame.md'));
  });
});

test('a group\'s own lenses replace the defaults, and a borrowed group\'s proposers get its source note', async () => {
  const groups = [{ key: 'A', label: 'Product ritual', kind: 'original', want: 3, lenses: ['the receipt', 'the queue'] }, { key: 'B', label: 'Swiss railways', kind: 'borrowed', source: 'SBB timetables', want: 3 }];
  const r = await runFoundations(foundationArgs({ groups }), selection().map((v, i) => ({ ...v, group: i < 4 ? 'A' : 'B' })));
  const proposers = r.prompts.filter((_, i) => r.labels[i].includes('propose'));
  assert.equal(proposers.length, 4);
  assert.ok(proposers[0].includes('Your lens: the receipt') && proposers[1].includes('Your lens: the queue'));
  assert.ok(proposers[2].includes('Your lens: the facets research found most characteristic') && proposers[3].includes('Your lens: the facets research found least used so far'));
  proposers.slice(2).forEach(p => assert.ok(p.includes('Source note: /process/research/01-source-b.md')));
});

test('proposer count follows the candidate count, three at least and six at most', async () => {
  for (const [count, proposers] of [[2, 3], [6, 4], [8, 5], [12, 6]]) {
    const r = await runFoundations(foundationArgs({ count }), selection(count));
    assert.equal(r.labels.filter(l => l.includes('propose')).length, proposers, `count ${count}`);
  }
});

test('the research stage stops before proposals; the directions stage skips research', async () => {
  const research = await runFoundations(foundationArgs({ stage: 'research' }));
  assert.deepEqual(research.labels, ['research:product', 'research:category']);
  assert.match(research.result.next, /brief\.md without cards/);
  const directions = await runFoundations(foundationArgs({ stage: 'directions' }));
  assert.equal(directions.labels.filter(l => l.startsWith('research:')).length, 0);
  assert.equal(directions.labels.length, 5);
});

test('a selection must be count + 2 distinct ids that cover the set, with slots, recipes, Level lines and group quotas', async () => {
  const bad = {
    short: [selection().slice(0, 6), /count \+ 2/],
    duplicate: [selection().map((v, i) => i === 1 ? { ...v, vid: '01' } : v), /distinct numeric/],
    noslot: [selection().map((v, i) => i === 0 ? { ...v, slot: 'wild' } : v), /needs a slot/],
    standards: [selection().map((v, i) => i === 1 ? { ...v, slot: 'standard' } : v), /At most one candidate takes the standard slot/],
    noset: [selection().map((v, i) => i === 2 ? { ...v, set: 'felt' } : v), /says which it is/],
    uncovered: [selection().map(v => ({ ...v, set: v.set === 'used' ? 'seen' : v.set })), /does not cover the set: nothing used/],
    nolevel: [selection().map((v, i) => i === 3 ? { ...v, level: ' ' } : v), /recipe and its Level line/],
    norecipe: [selection().map((v, i) => i === 3 ? { ...v, recipe: 'Lit Object.md' } : v), /recipe and its Level line/],
  };
  for (const [kind, [selected, error]] of Object.entries(bad)) await assert.rejects(runFoundations(foundationArgs(), selected), error, kind);
  const groups = [{ key: 'A', label: 'Product ritual', kind: 'original', want: 3 }, { key: 'B', label: 'Physical world', kind: 'original', want: 3 }];
  const labelled = selection().map((v, i) => ({ ...v, group: i < 4 ? 'Product ritual' : 'B · Physical world' }));
  const r = await runFoundations(foundationArgs({ groups }), labelled);
  assert.deepEqual(r.result.selection.selected.map(x => x.group), ['A', 'A', 'A', 'A', 'B', 'B', 'B', 'B']);
  await assert.rejects(runFoundations(foundationArgs({ groups }), selection().map((v, i) => ({ ...v, group: i < 6 ? 'A' : 'B' }))), /group quotas/);
  await assert.rejects(runFoundations(foundationArgs({ groups }), selection().map(v => ({ ...v, group: 'Unrequested' }))), /group quotas/);
  // the owner's own groups replace the set rule
  await runFoundations(foundationArgs({ groups }), labelled.map(v => ({ ...v, set: 'seen' })));
});

test('more than six groups, an unknown stage, an unknown mode and Figma refuse before any dispatch', async () => {
  const seven = Array.from({ length: 7 }, (_, i) => ({ key: 'G' + i, label: 'Group ' + i, kind: 'original', want: 1 }));
  await refuses('foundations', foundationArgs({ groups: seven }), /At most six groups/);
  await refuses('foundations', foundationArgs({ stage: 'all' }), /stage must be/);
  await refuses('foundations', foundationArgs({ mode: 'lite' }), /Unknown mode: lite/);
  await refuses('foundations', foundationArgs({ target: { kind: 'figma' } }), /Figma runs natively/);
});
