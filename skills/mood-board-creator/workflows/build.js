export const meta = {
  name: 'mood-board-build',
  description: 'Build a mood-board-creator round with the messages of references/roles.md. concepts: each direction\'s main picture and first screen. build: the other screens and the board, then one critic. finish: one finishing pass from the lead\'s decisions',
  whenToUse: 'Steps 3 to 7 of a mood-board-creator round (run.md), after the brief and the cards exist. Run with args (see workflows/README.md).',
  phases: [
    { title: 'Pre-build', detail: 'optional agents a group waits for, such as a brief supplement' },
    { title: 'Concepts', detail: 'concepts: one builder per direction, at most three at a time; thorough adds the default probe', model: 'opus' },
    { title: 'Distance', detail: 'concepts, thorough only: captures, lineups and a blind judge', model: 'sonnet' },
    { title: 'Build', detail: 'build: one builder per surviving direction, at most three at a time', model: 'opus' },
    { title: 'Critique', detail: 'build: one fresh critic for the round; thorough adds one per direction', model: 'opus' },
    { title: 'Finish', detail: 'finish: one finishing pass per direction, from decisions.md', model: 'opus' },
    { title: 'Publish', detail: 'without onVariantReady: one publisher per ready direction', model: 'sonnet' },
  ],
}

// ---- args (see workflows/README.md) -------------------------------------------------------------------------------
const A = args || {}
if (A.target?.kind === 'design-lab') A.target = { ...A.target, kind: 'lab' }
const VIEW = A.viewport || { width: 390, height: 844 }
if (![VIEW.width, VIEW.height].every((n) => Number.isInteger(n) && n > 0)) throw new Error('viewport needs positive integer width and height')
const DESKTOP = A.platform === 'desktop' || VIEW.width > 600
const MODE = A.mode || (A.thorough ? 'thorough' : 'normal')
if (!['normal', 'thorough'].includes(MODE)) throw new Error(`Unknown mode: ${MODE}. Use normal or thorough.`)
const THOROUGH = MODE === 'thorough'
// The stage word a builder reads in its message (references/roles.md, Builder).
const STAGES = { concepts: 'first screen', build: 'build', finish: 'finish' }
const STAGE = A.stage
const RENAMED = { tiles: ' ("tiles" is now "concepts")', complete: ' ("complete" is now "build", then "finish" after the lead\'s decisions)' }
if (!Object.hasOwn(STAGES, STAGE)) throw new Error(`stage must be "concepts", "build" or "finish"${RENAMED[STAGE] || ''}`)
const CONCEPTS = STAGE === 'concepts'
const CAPACITY = Math.max(1, Math.min(3, Number.isInteger(A.maxBuilders) ? A.maxBuilders : 3))
// Every agent names its model (references/roles.md, Models). args.models overrides a row, but never puts a builder on fable.
const MODELS = { builder: 'opus', critic: 'opus', directionCritic: 'opus', defaultProbe: 'opus', capture: 'sonnet', distanceJudge: 'sonnet', publisher: 'sonnet', ...(A.models || {}) }
if (/fable/i.test(String(MODELS.builder))) throw new Error('A builder never runs on fable (references/roles.md, Models)')
const checkedAgent = async (prompt, options) => {
  const result = await agent(prompt, options)
  if (result == null) throw new Error(`Required stage returned no result: ${options.label}`)
  return result
}
const need = ['product', 'task', 'skill', 'shots', 'variants', 'screens', 'target', 'bar', ...(CONCEPTS ? [] : ['flow'])]
const missing = need.filter((k) => !A[k])
if (missing.length) throw new Error(`mood-board-build: missing args: ${missing.join(', ')}`)
const numeric = (id) => typeof id === 'string' && /^\d+$/.test(id)
if (!Array.isArray(A.variants) || !A.variants.length || A.variants.some((v) => !v || !numeric(v.id)) || new Set(A.variants.map((v) => v.id)).size !== A.variants.length) throw new Error('variants require distinct numeric-string IDs before assigning writers')
// The two lines that ask for more are in the builder's own message, so each direction brings its card's Level line.
const text = (value) => typeof value === 'string' && value.trim()
const thin = A.variants.filter((v) => !text(v.name) || !text(v.level) || !/^[a-z0-9-]+$/.test(v.recipe || ''))
if (thin.length) throw new Error(`Each variant needs name, level (its card's Level line) and recipe (a name in ui-craft's references/recipes/, or "working" or "light"): ${thin.map((v) => v.id).join(', ')}`)
// PLAN.md's image policy, in the builder's message. Nothing is generated or paid for unless the owner allowed it.
const IMAGE_POLICY = text(A.imagePolicy) ? A.imagePolicy.trim().replace(/\.$/, '') : 'pictures you render or draw, and openly licensed photographs; nothing generated, nothing paid'
const BAR = ['picks', 'admired', 'rejected'].map((k) => A.bar[k]).filter(text)
if (!BAR.length) throw new Error('bar needs at least one of picks, admired, rejected: the bar pictures every builder and the critic open first')
if (CONCEPTS && A.screens.length !== 1) throw new Error('stage "concepts" takes exactly one screen: the first screen')
// run.md, 3: one direction is built and checked against the bar before the others start.
if (CONCEPTS && A.variants.length > 1 && !numeric(A.firstChecked)) throw new Error('Build one direction first and check it against the bar (run.md, 3 The first direction). Then pass the others with firstChecked: "<its id>"')
const READY = A.ready ?? (CONCEPTS && A.firstChecked ? [A.firstChecked] : [])
if (!Array.isArray(READY) || READY.some((id) => !numeric(id)) || READY.some((id) => A.variants.some((v) => v.id === id))) throw new Error('ready lists numeric-string IDs already on the page that this run does not build')
const R = A.round || 1
const RR = String(R).padStart(2, '0')
const TASK = A.task
const SK = A.skill
const UC = SK.replace(/\/[^/]+\/?$/, '/ui-craft')
const ROLES = `${SK}/references/roles.md`
const THOROUGH_FILE = `${SK}/references/thorough.md`
const TOOLS = `${SK}/scripts`
const SHOTS = A.shots
const supplements = A.supplements || {}
const ROUND = `${TASK}/round-${R}`
const BRIEF = `${ROUND}/brief.md`
const STRINGS = `${ROUND}/strings.json`
const RC_FILE = `${ROUND}/critique.md`
const DECISIONS = `${ROUND}/decisions.md`
const DIST = `${ROUND}/distance`
const TG = A.target // { kind: 'standalone', out, roundJson } | { kind: 'lab', lab, roundJson, devUrl? }
if (!['standalone', 'lab'].includes(TG.kind)) throw new Error(TG.kind === 'figma' ? 'Figma runs natively: read targets/figma.md' : `Unknown target: ${TG.kind}`)
if (!TG.roundJson) throw new Error('target needs roundJson: the round page is assembled from it')
if (TG.kind === 'standalone' && !TG.out) throw new Error('target standalone needs out')
if (TG.kind === 'lab' && !TG.lab) throw new Error('target lab needs lab')
const DEV = TG.devUrl || 'http://localhost:1234'
const ASSEMBLER = `python3 ${TOOLS}/${TG.kind === 'lab' ? 'design-lab/assemble-round.py' : 'assemble-standalone.py'} ${TG.roundJson}`
const ASSEMBLE = A.assemble || `${ASSEMBLER} --draft --keep-previews`
const ROUND_URL = A.roundUrl || (TG.kind === 'lab' ? `${DEV}/explorations/round-${RR}.html` : `file://${TG.out}/round-${RR}/index.html`)
// After an outage: the stages already on file, e.g. { concepts: ["01"], build: ["01", "02"] }. A hint, never a pass.
const DONE = A.done || {}
const isDone = (v) => (DONE[STAGE] || []).includes(v.id)
const EX = TG.kind === 'lab' ? `${TG.lab}/src/explorations` : null
const VDIR = (v) => (TG.kind === 'lab' ? EX : `${TG.out}/round-${RR}/v${v.id}`)
// a board is as wide as its screens: one desktop screen with its 2 px frame, or N phones × (W + 12) and their 40 px gaps
const ROW = DESKTOP ? VIEW.width + 4 : A.screens.length * (VIEW.width + 12) + (A.screens.length - 1) * 40
const vid = (v) => `r${R}-v${v.id}`
const title = (v, s) => `R${R} V${v.id} · ${s.name}`
const CANVAS = `${VIEW.width} × ${VIEW.height}, ${DESKTOP ? 'desktop' : (A.platform || 'mobile')}`
const SHOT_FLAGS = `--width ${VIEW.width} --height ${VIEW.height} ${DESKTOP ? '--desktop --dpr 1' : '--dpr 2'}`

// Every path and URL that differs between targets
const T = {
  head: (v) => (TG.kind === 'lab' ? `${EX}/parts/${vid(v)}-head.html` : `${VDIR(v)}/head.html`),
  css: (v) => (TG.kind === 'lab' ? `${EX}/${vid(v)}.css` : `${VDIR(v)}/style.css`),
  screen: (v, s) => (TG.kind === 'lab' ? `${EX}/screen-${vid(v)}-${s.n}.html` : `${VDIR(v)}/screen-${s.n}.html`),
  board: (v) => (TG.kind === 'lab' ? `${EX}/parts/${vid(v)}-board.html` : `${VDIR(v)}/board.html`),
  screenUrl: (v, s) => (TG.kind === 'lab' ? `${DEV}/explorations/screen-${vid(v)}-${s.n}.html` : `file://${T.screen(v, s)}`),
  previewUrl: (v) => (TG.kind === 'lab' ? `${DEV}/explorations/round-preview-${vid(v)}.html` : `file://${TG.out}/round-${RR}/preview-v${v.id}.html`),
  images: TG.kind === 'lab' ? `${EX}/img` : `${TG.out}/img`,
  guide: `${SK}/targets/${TG.kind === 'lab' ? 'design-lab' : 'standalone'}.md`,
  // the first screen's URL pattern for distance.mjs --match
  match: (s) => (TG.kind === 'lab' ? `screen-r${R}-v(\\d+)-${s.n}\\.html` : `v(\\d+)/screen-${s.n}\\.html`),
}
// notes.md and the cards are process files: they live in P for every target, so publishing OUT never ships them
const NOTES = (v) => `${ROUND}/v${v.id}/notes.md`
const CARD = (v) => `${ROUND}/cards/v${v.id}.md`
const RECIPE = (v) => (['working', 'light'].includes(v.recipe) ? `${UC}/references/${v.recipe}.md` : `${UC}/references/recipes/${v.recipe}.md`)
const owned = (v) => [T.head(v), T.css(v), ...A.screens.map((s) => `${T.screen(v, s)} (<title>${title(v, s)}</title>)`), `${T.board(v)} (one root, ${ROW} px wide, class ${vid(v)})`, `${T.images}/${vid(v)}-*`].join('; ')
const screensLine = CONCEPTS
  ? `${A.screens[0].n} ${A.screens[0].name}, the first screen`
  : `${A.screens.map((s) => `${s.n} ${s.name}`).join(' · ')}. Links: ${String(A.flow).replace(/\.$/, '')}`

// The builder's message: the text of references/roles.md, Builder, The message, with the paths filled in.
// tests/workflow.test.cjs fails when the two drift apart. Lines after "No praise." are this route's additions.
const builderMessage = (v) => [
  `You are the lead designer of direction V${v.id}, ${v.name}, for ${A.product}, and you build it yourself.`,
  'Your studio is known for giving each client a look nobody else has.',
  '',
  `Make this look outstanding. Go well past a correct first version: ${v.level.trim()}`,
  'Rich means deep and finished. It does not mean busy.',
  '',
  `Stage: ${STAGES[STAGE]}.`,
  `Screens: ${screensLine}.`,
  `Read, in this order: ${BRIEF}; ${CARD(v)}; ${ROLES}, Rules for every role and`,
  `Builder; ${SK}/references/directions.md, The tile and the board; ${UC}/references/bar.md;`,
  `${RECIPE(v)}; the variant contract in ${T.guide}. Read no other card.`,
  `Open these images and study them before you design: ${BAR.join(', ')}. Take their`,
  'level of finish. Do not copy a layout or a style.',
  STAGE === 'build' && text(v.owner) ? `The owner said about your direction: "${v.owner.trim()}"` : null,
  STAGE === 'finish' ? `Your decisions: ${DECISIONS}, section V${v.id}.` : null,
  `You own: ${owned(v)}. Canvas: ${CANVAS}. Strings: ${STRINGS}.`,
  `Images: your own pictures go in ${T.images} as ${vid(v)}-<name>; use no other file there unless`,
  `your card lists it. Allowed sources: ${IMAGE_POLICY}.`,
  `Preview: ${ASSEMBLER} --preview ${v.id}, ${T.previewUrl(v)}. Screenshots to: ${SHOTS}/v${v.id}/. Notes: ${NOTES(v)}.`,
  `Checks, last: node ${TOOLS}/screen-shot.mjs --batch <jobs.json> ${SHOT_FLAGS} --verify --strings ${STRINGS}; node ${UC}/scripts/check.mjs ${A.screens.map((s) => T.screenUrl(v, s)).join(' ')} --widths ${VIEW.width} --out ${SHOTS}/v${v.id}/check --quick.`,
  'Return: your files, the screenshots you opened, the best earlier version if you prefer it, a',
  'credit entry for each picture you made or added (file, kind, source, licence), the check',
  'results, known_issues and the weakest thing left. No praise.',
  `Preview capture: node ${TOOLS}/page-shot.mjs ${T.previewUrl(v)} ${SHOTS}/v${v.id}/preview.png ${Math.max(1600, ROW + 380)} 2600`,
  supplements[v.group] ? `Supplement: ${supplements[v.group]} (it supersedes your card where they differ).` : null,
  THOROUGH && CONCEPTS ? `This is a thorough round: build the tile as ${THOROUGH_FILE}, The tile, says.` : null,
  isDone(v) ? 'Your files exist from an interrupted run: check them and continue; do not start over.' : null,
].filter((line) => line !== null).join('\n')

const RET = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    files: { type: 'array', items: { type: 'string' } },
    final_shots: { type: 'array', items: { type: 'string' } },
    known_issues: { type: 'array', description: 'Unresolved defects or missing evidence. Prototype limits go in summary.', items: { type: 'string' } },
    credits: { type: 'array', description: 'One entry per picture made or added', items: { type: 'object', properties: { file: { type: 'string' }, kind: { type: 'string' }, source: { type: 'string' }, licence: { type: 'string' } }, required: ['file', 'kind'] } },
    best_earlier: { type: 'string', description: 'The folder of an earlier version, if it is better than the last' },
    weakest: { type: 'string', description: 'The weakest thing left' },
  },
  required: ['summary', 'files', 'final_shots', 'known_issues'],
}
const builder = (v) => checkedAgent(builderMessage(v), { label: `${STAGE === 'concepts' ? 'concept' : STAGE}:v${v.id}`, phase: { concepts: 'Concepts', build: 'Build', finish: 'Finish' }[STAGE], schema: RET, model: MODELS.builder, effort: 'high' })

// One critic compares every direction side by side, from the published round page.
const SHOT = (out, h, anchor) => `perl -e 'alarm 200; exec @ARGV' node ${TOOLS}/page-shot.mjs ${ROUND_URL} ${out} ${Math.max(1600, ROW + 380)} ${h} --scroll-to "#${anchor}" --settle 8000`
const strips = A.strips
  ? A.screens.map((s, i) => SHOT(`${SHOTS}/round/strip-${s.n}.png`, 2400, A.strips[i])).join(' ; ')
  : `${SHOT(`${SHOTS}/round/strip-<n>.png`, 2400, '<anchor>')} for each screen, where <anchor> is the third field of that screen's entry in the "screens" list of ${TG.roundJson}`
const FINDINGS = {
  verdict: { type: 'string', description: 'at the bar, flat, cheap, noisy, generic, look-alike (of which), or rebuild from a new card' },
  why: { type: 'string' },
  lift: { type: 'array', items: { type: 'string' }, description: 'Two to six changes, biggest first; empty at the bar or for a rebuild' },
  do_not_touch: { type: 'array', items: { type: 'string' } },
  broken: { type: 'array', items: { type: 'string' } },
}
const ROUND_SCHEMA = { type: 'object', properties: { complete: { type: 'boolean' }, screenshots: { type: 'array', items: { type: 'string' } }, verdicts: { type: 'array', items: { type: 'object', properties: { id: { type: 'string', enum: A.variants.map((v) => v.id) }, ...FINDINGS }, required: ['id', 'verdict', 'lift', 'broken'] } }, not_checked: { type: 'array', items: { type: 'string' } } }, required: ['complete', 'screenshots', 'verdicts'] }
const ONE_SCHEMA = { type: 'object', properties: FINDINGS, required: ['verdict', 'lift', 'broken'] }
// The critic's message: the text of references/roles.md, Critic, with the paths filled in (the same test holds it).
const criticMessage = (vs, file, extra = []) => [
  `You are the art director reviewing this round for ${A.product}. You built none of it. The owner`,
  'judges by eye at the level of the best apps they know, so you do too.',
  '',
  `Open the images first, in this order: the bar (${BAR.join(', ')}); every`,
  `direction's first screen side by side (${strips}); then each screen at full size`,
  `(${vs.map((v) => `${SHOTS}/v${v.id}/`).join(', ')}). Write your first impression of each direction before you read anything.`,
  `Then read ${UC}/references/bar.md, ${BRIEF}, ${ROUND}/cards/, the owner's words so far in`,
  `${ROUND}/feedback.md if it exists, and ${ROLES}, Rules for every role.`,
  `Operate each screen (${vs.flatMap((v) => A.screens.map((s) => T.screenUrl(v, s))).join(' ')}).`,
  `Read the check results last (${vs.map((v) => `${SHOTS}/v${v.id}/check/report.json`).join(', ')}).`,
  '',
  'For each direction:',
  '1. VERDICT: at the bar, flat, cheap, noisy, generic or look-alike (say of which).',
  '2. WHY: what you see that shows it, by screen and element, and the row of the bar it fails.',
  '   Compare with a named bar image.',
  '3. LIFT, only when below the bar: two to six changes that would raise it most, biggest first.',
  '   Never undo what the owner asked for. Each says what to make:',
  '   the picture, light, depth, scale, composition, colour or type. "Add decoration" and "polish',
  '   it" are not changes.',
  '4. DO NOT TOUCH: what already works and must survive the next pass.',
  '5. BROKEN: unreadable text, overlap, dead controls, a fact or action missing or out of reach, an',
  '   invented fact, a board that claims what its screens do not show, a page dressed as an object,',
  '   an AI company\'s product look.',
  '',
  'A screen that passes every check and looks thin is below the bar. Say so plainly.',
  'A quiet screen can be at the bar if it has depth, light and finish.',
  'If the idea itself is weak, write "rebuild from a new card" and list no repairs.',
  '',
  'Choose no winner and give no scores. The owner chooses.',
  `Write the critique to ${file}. Return the verdicts and what you could not check.`,
  `The round page is ${ROUND_URL}; the lead publishes it, so do not assemble or edit shared output.`,
  ...extra,
].join('\n')
const roundCritic = () => checkedAgent(criticMessage(A.variants, RC_FILE, [`Direction ids: ${A.variants.map((v) => v.id).join(', ')} (no V prefix). Set complete to true only after you looked at every board, screen and strip.`]),
  { label: 'critique:round', phase: 'Critique', schema: ROUND_SCHEMA, model: MODELS.critic })
const directionCritic = (v) => checkedAgent(criticMessage([v], `${ROUND}/v${v.id}/critique.md`, [`You review direction V${v.id} only (${THOROUGH_FILE}, Direction critic). Its card: ${CARD(v)}. The round critique: ${RC_FILE}.`]),
  { label: `critique:v${v.id}`, phase: 'Critique', schema: ONE_SCHEMA, model: MODELS.directionCritic })

// Thorough rounds only: the default probe, the captures and the blind judge of references/thorough.md.
const block = (rows) => rows.filter(([, val]) => val !== undefined && val !== null && val !== '').map(([k, val]) => `${k}: ${val}`).join('\n')
const thoroughBrief = (rows, role, ret) => `${block(rows)}\n\nRead ${ROLES}, Rules for every role, and ${THOROUGH_FILE}, ${role}, and follow them. ${ret}`
// The probe's files are named once, in round.json's "probe" field; distance.mjs --round reads the same field
const PROBE_FIELD = `the "probe" field of ${TG.roundJson} (its "screen" and "tile" paths; read nothing else in that file)`
const probe = (s) => checkedAgent(thoroughBrief([
  ['Strings', `${STRINGS}, screen ${s.n} (${s.name})`], ['Canvas', CANVAS], ['Write two files', PROBE_FIELD],
], 'Default probe', 'Return summary, files (the two paths), final_shots (may be empty) and known_issues.'),
{ label: 'probe', phase: 'Concepts', schema: RET, model: MODELS.defaultProbe })

// Bounded workers share one queue. Active calls settle before a failure is reported.
const bounded = async (items, work) => {
  const results = new Array(items.length)
  const failures = []
  let next = 0
  await Promise.all(Array.from({ length: Math.min(CAPACITY, items.length) }, async () => {
    while (next < items.length && failures.length === 0) {
      const i = next++
      try { results[i] = await work(items[i]) }
      catch (error) { failures.push(error) }
    }
  }))
  if (failures.length) throw new AggregateError(failures, 'Worker failure; active calls settled, remaining assignments stopped: ' + failures.map((e) => e?.message || String(e)).join('; '))
  return results
}
// The owner sees each direction when its builder returns. A direction being built or finished is off the ready list
// until then, so the page never shows half-written files.
const built = {}
let publication = Promise.resolve()
const publish = (v, result) => {
  publication = publication.then(async () => {
    const readyIds = [...READY, ...A.variants.filter((item) => built[item.id]).map((item) => item.id)]
    const packet = { id: v.id, name: v.name, stage: STAGE, result, readyIds }
    const assemblyCommand = A.assemble ? ASSEMBLE : `${ASSEMBLE} --ready ${readyIds.join(',')}`
    if (typeof A.onVariantReady === 'function') await A.onVariantReady(packet)
    else await checkedAgent(`You are the round's only publisher. Run this assembly command now that V${v.id} has returned from stage ${STAGE}: ${assemblyCommand}. Publish only the ready directions ${readyIds.join(', ')}; files from active builders are not ready. Keep pending slots and other directions as they are; edit no designs; start or stop no server. Confirm the page exists and report a failure as a failure.`, { label: `publish:${STAGE}:v${v.id}`, phase: 'Publish', model: MODELS.publisher, schema: { type: 'object', properties: { published: { type: 'boolean' }, evidence: { type: 'string' } }, required: ['published', 'evidence'] } }).then((r) => { if (!r.published) throw new Error(`Publication failed for V${v.id}`) })
  })
  return publication
}
const pre = A.preBuild || []
if (new Set(pre.map((p) => p.group)).size !== pre.length) throw new Error('preBuild requires one preparation owner per group')
const preparations = new Map(pre.map((p) => [p.group, checkedAgent(p.prompt, { label: `prebuild:${p.group}`, phase: 'Pre-build', model: MODELS.builder })]))
const preparationSettlement = Promise.allSettled([...preparations.values()])
const settlePreparations = async () => {
  const failures = (await preparationSettlement).filter((r) => r.status === 'rejected').map((r) => r.reason)
  if (failures.length) throw new AggregateError(failures, 'Preparation failed; all recorded calls settled')
}
const run = async (v) => {
  if (preparations.has(v.group)) await preparations.get(v.group)
  const result = await builder(v)
  if (!result?.files?.length || !result?.final_shots?.length) throw new Error(`V${v.id} ${STAGE} has no artifact or screenshot evidence`)
  built[v.id] = result
  await publish(v, result)
  return result
}
const report = (v) => {
  const result = built[v.id], issues = result.known_issues || []
  return { id: v.id, name: v.name, slot: v.slot, ok: issues.length === 0, summary: result.summary, issues, shots: result.final_shots, credits: result.credits || [], weakest: result.weakest, best_earlier: result.best_earlier }
}

try {
  // ---- concepts: each direction's main picture and first screen; thorough adds the probe and the distance check ----
  if (CONCEPTS) {
    if (THOROUGH && A.variants.length > 1) {
      const first = A.screens[0]
      const out = await bounded([...A.variants, { probe: true }], (v) => (v.probe ? probe(first) : run(v)))
      await publication
      if (!out.pop()?.files?.length) throw new Error('The default probe returned no file')
      const CAPTURE = { type: 'object', properties: { sheets: { type: 'integer' }, problems: { type: 'array', items: { type: 'string' } } }, required: ['sheets', 'problems'] }
      const all = [...READY.map((id) => ({ id })), ...A.variants]
      const captured = await checkedAgent(thoroughBrief([
        ['First screens', all.map((v) => T.screenUrl(v, first)).join(' ')],
        ['Probe', PROBE_FIELD],
        ['Tile previews', all.map((v) => `${T.previewUrl(v)} (selector .${vid(v)})`).join(' ')],
        ['Save tiles as', `${SHOTS}/tiles/vNN.png (NN = the direction id), the probe's as ${SHOTS}/tiles/probe.png (selector .tile)`],
        ['ui-craft check', `node ${UC}/scripts/check.mjs <first screens> <probe screen> --quick --widths ${VIEW.width} --out ${DIST}/check`],
        ['Sheets', `node ${TOOLS}/distance.mjs sheets --from-check ${DIST}/check/report.json --round ${TG.roundJson} --match '${T.match(first)}' --tiles ${SHOTS}/tiles --out ${DIST}`],
      ], 'Capture', 'Return the number of sheets written and any problem (a failed capture, a missing tile).'),
      { label: 'capture', phase: 'Distance', schema: CAPTURE, model: MODELS.capture })
      if (!captured.sheets || captured.problems.length) throw new Error(`Distance capture incomplete: ${captured.problems.join('; ') || 'no sheets'}`)
      const JUDGED = { type: 'object', properties: { answered: { type: 'integer' } }, required: ['answered'] }
      const judged = await checkedAgent(thoroughBrief([
        ['Structure sheets', `${DIST}/structure/`], ['Style sheets', `${DIST}/style/`], ['Answers', `${DIST}/answers.json`],
      ], 'Distance judge', 'Return the number of sheets you answered.'),
      { label: 'distance', phase: 'Distance', schema: JUDGED, model: MODELS.distanceJudge })
      await settlePreparations()
      return { stage: STAGE, concepts: A.variants.map(report), distance: { dir: DIST, sheets: captured.sheets, answered: judged.answered, next: `node ${TOOLS}/distance.mjs tally --dir ${DIST}` } }
    }
    await bounded(A.variants, run)
    await publication
    await settlePreparations()
    return { stage: STAGE, concepts: A.variants.map(report), next: A.variants.length === 1 && !A.firstChecked
      ? `Open the first screen beside the bar pictures and go down ${UC}/references/bar.md (run.md, 3). Then run the other directions with firstChecked: "${A.variants[0].id}"`
      : 'Look at the "All concepts" strip for look-alikes, write cut and ask in round.json, assemble with --final and stop for the owner (run.md, 4)' }
  }

  // ---- build: the other screens and the board, then the critique. finish: one pass from the lead's decisions ------
  await bounded(A.variants, run)
  await publication
  if (STAGE === 'finish') {
    await settlePreparations()
    return A.variants.map((v) => ({ ...report(v), status: built[v.id].known_issues?.length ? 'incomplete' : 'reviewed' }))
  }
  const reviewed = await roundCritic()
  // Preserve zero padding; never guess IDs or collapse duplicate aliases into one review.
  const verdicts = (Array.isArray(reviewed.verdicts) ? reviewed.verdicts : []).map((r) => ({ ...r, id: typeof r.id === 'string' ? r.id.replace(/^V(?=\d+$)/i, '') : r.id }))
  if (new Set(verdicts.map((r) => r.id)).size !== verdicts.length) throw new Error('Round critique contains duplicate variant IDs')
  if (reviewed.complete !== true || !reviewed.screenshots?.length || verdicts.length !== A.variants.length || A.variants.some((v) => !verdicts.some((r) => r.id === v.id && text(r.verdict) && Array.isArray(r.lift) && Array.isArray(r.broken)))) throw new Error('Round critique missing declared variants or their findings')
  const detail = THOROUGH ? await bounded(A.variants, async (v) => ({ id: v.id, file: `${ROUND}/v${v.id}/critique.md`, ...(await directionCritic(v)) })) : []
  await settlePreparations()
  return { stage: STAGE, directions: A.variants.map(report), critique: { file: RC_FILE, verdicts, directions: detail, not_checked: reviewed.not_checked || [] },
    next: `Check each finding on the real screen, write ${DECISIONS} (run.md, 7), then run stage "finish"` }
} catch (error) {
  await preparationSettlement
  await publication.catch(() => {})
  throw error
}
