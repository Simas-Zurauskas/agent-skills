export const meta = {
  name: 'mood-board-build',
  description: 'Build a round. tiles: hero screen and style tile per candidate, the default probe, then the distance sheets and answers. complete: the other screens and boards, one round critique, one repair pass',
  whenToUse: 'Step 3 (stage "tiles") or step 4 and 5 (stage "complete") of a mood-board-creator round, after the brief exists. Run with args (see workflows/README.md).',
  phases: [
    { title: 'Pre-build', detail: 'optional agents a group waits for, such as a brief supplement' },
    { title: 'Tiles', detail: 'tiles: one tile builder per candidate, at most three at a time, and the default probe', model: 'opus' },
    { title: 'Distance', detail: 'tiles: capture heroes and tiles, build the lineups, a blind judge fills the answers', model: 'sonnet' },
    { title: 'Build', detail: 'complete: one builder per surviving direction, at most three at a time', model: 'opus' },
    { title: 'Round critique', detail: 'complete: one fresh critic compares every direction from screenshots', model: 'opus' },
    { title: 'Critique', detail: 'complete, thorough only: a fresh critic per direction', model: 'opus' },
    { title: 'Refine', detail: 'complete: one repair pass for substantive findings', model: 'opus' },
  ],
}

// ---- args (see workflows/README.md) -------------------------------------------------------------------------------
const A = args || {}
if (A.target?.kind === 'design-lab') A.target = { ...A.target, kind: 'lab' }
const VIEW = A.viewport || { width: 390, height: 844 }
if (![VIEW.width, VIEW.height].every((n) => Number.isInteger(n) && n > 0)) throw new Error('viewport needs positive integer width and height')
const DESKTOP = A.platform === 'desktop' || VIEW.width > 600
const MODE = A.mode === 'speed' ? 'normal' : (A.mode || (A.thorough ? 'thorough' : 'normal'))
if (!['normal', 'thorough'].includes(MODE)) throw new Error(`Unknown mode: ${MODE}. Use normal or thorough.`)
const STAGE = A.stage || 'complete'
if (!['tiles', 'complete'].includes(STAGE)) throw new Error('stage must be "tiles" or "complete"')
const TILES = STAGE === 'tiles'
const CAPACITY = Math.max(1, Math.min(3, Number.isInteger(A.maxBuilders) ? A.maxBuilders : 3))
// Every agent names its model (references/roles.md, Models). args.models overrides a row.
const MODELS = { tileBuilder: 'opus', defaultProbe: 'opus', capture: 'sonnet', distanceJudge: 'sonnet', builder: 'opus', roundCritic: 'opus', directionCritic: 'opus', repairer: 'opus', publisher: 'sonnet', ...(A.models || {}) }
const checkedAgent = async (prompt, options) => {
  const result = await agent(prompt, options)
  if (result == null) throw new Error(`Required stage returned no result: ${options.label}`)
  return result
}
const need = ['product', 'task', 'skill', 'shots', 'variants', 'screens', 'target', ...(TILES ? [] : ['flow'])]
const missing = need.filter((k) => !A[k])
if (missing.length) throw new Error(`mood-board-build: missing args: ${missing.join(', ')}`)
if (!Array.isArray(A.variants) || !A.variants.length || A.variants.some((v) => !v || typeof v.id !== 'string' || !/^\d+$/.test(v.id)) || new Set(A.variants.map((v) => v.id)).size !== A.variants.length) throw new Error('variants require distinct numeric-string IDs before assigning writers')
if (TILES && A.screens.length !== 1) throw new Error('stage "tiles" takes exactly one screen: the hero screen')
if (TILES && !A.target?.roundJson) throw new Error('stage "tiles" needs target.roundJson: its "probe" field names the default probe\'s files')
const R = A.round || 1
const RR = String(R).padStart(2, '0')
const TASK = A.task
const SK = A.skill
const UC = SK.replace(/\/[^/]+\/?$/, '/ui-craft')
const ROLES = `${SK}/references/roles.md`
const TOOLS = `${SK}/scripts`
const SHOTS = A.shots
const supplements = A.supplements || {}
const RC_FILE = `${TASK}/round-${R}/critique.md`
const DIST = `${TASK}/round-${R}/distance`
const TG = A.target // { kind: 'standalone', out, roundJson } | { kind: 'lab', lab, roundJson?, devUrl? }
if (!['standalone', 'lab'].includes(TG.kind)) throw new Error(TG.kind === 'figma' ? 'Figma runs natively: read targets/figma.md' : `Unknown target: ${TG.kind}`)
if (TG.kind === 'standalone' && !(TG.out && TG.roundJson)) throw new Error('target standalone needs out and roundJson')
if (TG.kind === 'lab' && !TG.lab) throw new Error('target lab needs lab')
const DEV = TG.devUrl || 'http://localhost:1234'
// The round critique shoots a viewable round page: the assembler (keeping the builders' previews) and the page's URL.
const ASSEMBLE = A.assemble || (TG.roundJson && (TG.kind === 'lab'
  ? `python3 ${TOOLS}/design-lab/assemble-round.py ${TG.roundJson} --draft --keep-previews`
  : `python3 ${TOOLS}/assemble-standalone.py ${TG.roundJson} --draft --keep-previews`))
const ROUND_URL = A.roundUrl || (TG.kind === 'lab' ? `${DEV}/explorations/round-${RR}.html` : `file://${TG.out}/round-${RR}/index.html`)
const ROUND_CRIT = !TILES && A.roundCritique !== false && !!ASSEMBLE
// The round critique is the only critique in normal mode. Thorough, or no round page: a critic per direction too.
const PER_VARIANT = !TILES && (MODE === 'thorough' || !ROUND_CRIT)
// After an outage: the stages already on file, e.g. { build: ["01", …], roundCritique: true, critique: [], refine: [] }
const DONE = A.done || {}
const isDone = (stage, v) => (DONE[stage] || []).includes(v.id)
const EX = TG.kind === 'lab' ? `${TG.lab}/src/explorations` : null
const VDIR = (v) => (TG.kind === 'lab' ? EX : `${TG.out}/round-${RR}/v${v.id}`)
// a board lines up with its row of phones: N × (W + 12) + (N − 1) × 40 gaps (1286 for three at 390)
const ROW = DESKTOP ? Math.max(1286, VIEW.width + 12) : A.screens.length * (VIEW.width + 12) + (A.screens.length - 1) * 40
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
  preview: (v) => (TG.roundJson
    ? `python3 ${TOOLS}/${TG.kind === 'lab' ? 'design-lab/assemble-round.py' : 'assemble-standalone.py'} ${TG.roundJson} --preview ${v.id}`
    : `copy ${SK}/targets/design-lab/templates/preview.html to ${EX}/round-preview-${vid(v)}.html and fill it`),
  checker: TG.kind === 'lab' ? `cd ${TG.lab} && yarn -s links` : `python3 ${TOOLS}/check-standalone.py ${TG.roundJson}`,
  images: TG.kind === 'lab' ? `${EX}/img/` : `${TG.out}/img/`,
  guide: `${SK}/targets/${TG.kind === 'lab' ? 'design-lab' : 'standalone'}.md`,
  // the hero screen's URL pattern for distance.mjs --match
  match: (s) => (TG.kind === 'lab' ? `screen-r${R}-v(\\d+)-${s.n}\\.html` : `v(\\d+)/screen-${s.n}\\.html`),
}
// notes.md is a process file: it lives in P for every target, so publishing OUT never ships it
const NOTES = (v) => `${TASK}/round-${R}/v${v.id}/notes.md`
// The default probe's files are named once, in round.json's "probe" field; distance.mjs --round reads the same field
const PROBE_FIELD = `the "probe" field of ${TG.roundJson} (its "screen" and "tile" paths; read nothing else in that file)`

const block = (rows) => rows.filter(([, val]) => val !== undefined && val !== null && val !== '').map(([k, val]) => `${k}: ${val}`).join('\n')
const COMMON = [
  ['Product', A.product],
  ['Round', R],
  ['Process folder', TASK],
  ['Plan', `${TASK}/PLAN.md`],
  ['Frame', `${TASK}/frame.md`],
  ['Strings', `${TASK}/round-${R}/strings.json`],
  ['Skill folder', SK],
  ['ui-craft folder', `${UC} (if missing: ~/.claude/skills/ui-craft)`],
  ['Target contract', T.guide],
  ['Canvas', CANVAS],
  ['Quality-bar sheet', A.bar?.good],
]
const direction = (v) => [
  ['Direction', `V${v.id} · ${v.name}${v.slot ? ` (slot ${v.slot})` : ''}${v.group ? `, group ${v.group}` : ''}`],
  ['Your card', `${TASK}/round-${R}/brief.md, section "### V${v.id} · ${v.name}"${v.lines ? `, lines ${v.lines}` : ''}`],
  ['Supplement', supplements[v.group] && `${supplements[v.group]} (supersedes your card where they differ)`],
  ['Your notes', NOTES(v)],
  ['Files you own', [T.head(v), T.css(v), ...A.screens.map((s) => `${T.screen(v, s)} (<title>${title(v, s)}</title>)`), `${T.board(v)} (one root, ${ROW} px wide, class ${vid(v)})`].join('; ')],
  ['CSS scope', `.${vid(v)}`],
  ['Images', `only from ${T.images}${A.images ? ` (${A.images})` : ''}`],
  ['Your preview', T.preview(v)],
  ['Screenshots to', `${SHOTS}/v${v.id}/`],
  ['Screen capture', `node ${TOOLS}/screen-shot.mjs --batch <jobs.json> ${SHOT_FLAGS} --verify --strings ${TASK}/round-${R}/strings.json`],
  ['ui-craft check', `node ${UC}/scripts/check.mjs ${A.screens.map((s) => T.screenUrl(v, s)).join(' ')} --quick --widths ${VIEW.width} --out ${SHOTS}/v${v.id}/check`],
  ['Preview capture', `node ${TOOLS}/page-shot.mjs ${T.previewUrl(v)} ${SHOTS}/v${v.id}/preview.png ${Math.max(1600, ROW + 380)} 2600`],
  ['Target checker', T.checker],
  ['Earlier work', isDone(TILES ? 'tiles' : 'build', v) ? 'your files exist from an interrupted run: check them and continue' : undefined],
]

const RET = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    files: { type: 'array', items: { type: 'string' } },
    final_shots: { type: 'array', items: { type: 'string' } },
    known_issues: { type: 'array', description: 'Unresolved defects or missing evidence. Prototype limits go in summary.', items: { type: 'string' } },
  },
  required: ['summary', 'files', 'final_shots', 'known_issues'],
}
const CRIT = {
  type: 'object',
  properties: {
    must_fix: { type: 'array', items: { type: 'object', properties: { screen: { type: 'string' }, where: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['screen', 'where', 'problem', 'fix'] } },
    push_further: { type: 'array', items: { type: 'string' } },
  },
  required: ['must_fix', 'push_further'],
}
const brief = (rows, role, ret) => `${block(rows)}\n\nRead ${ROLES}, ${role}, and follow it. ${ret}`

const tile = (v) => checkedAgent(brief([...COMMON, ...direction(v), ['Hero screen', `${A.screens[0].n} ${A.screens[0].name}`]], 'Tile builder',
  'Return summary, files, final_shots (screenshots you opened) and known_issues.'),
{ label: `tile:v${v.id}`, phase: 'Tiles', schema: RET, model: MODELS.tileBuilder, effort: 'high' })

const probe = (s) => checkedAgent(brief([
  ['Strings', `${TASK}/round-${R}/strings.json, screen ${s.n} (${s.name})`], ['Canvas', CANVAS], ['Write two files', PROBE_FIELD],
], 'Default probe', 'Return summary, files (the two paths), final_shots (may be empty) and known_issues.'),
{ label: 'probe', phase: 'Tiles', schema: RET, model: MODELS.defaultProbe })

const build = (v) => checkedAgent(brief([...COMMON, ...direction(v),
  ['Screens', A.screens.map((s) => `${s.n} ${s.name}${s.wireframe ? ` (wireframe ${s.wireframe}, for structure only)` : ''}`).join(' · ')],
  ['Links', A.flow],
], 'Builder', 'Return summary, files, final_shots (screenshots you opened) and known_issues.'),
{ label: `build:v${v.id}`, phase: 'Build', schema: RET, model: MODELS.builder, effort: 'high' })

const critique = (built, v) => checkedAgent(brief([...COMMON, ...direction(v).filter(([k]) => !['Files you own', 'Earlier work'].includes(k)),
  ['Builder files', JSON.stringify(built?.files || [])],
  ['Builder screenshots', JSON.stringify(built?.final_shots || [])],
  ['Round critique', ROUND_CRIT ? `${RC_FILE} (its items for V${v.id} already bind the repairer)` : undefined],
  ['Write your critique to', `${TASK}/round-${R}/v${v.id}/critique.md`],
], 'Direction critic', 'Return must_fix (screen, where, problem, fix; empty is valid) and push_further. Edit no direction files.'),
{ label: `critique:v${v.id}`, phase: 'Critique', schema: CRIT, model: MODELS.directionCritic })

const refine = (crit, v) => checkedAgent(brief([...COMMON, ...direction(v),
  ['Screens', A.screens.map((s) => `${s.n} ${s.name}`).join(' · ')],
  ['Links', A.flow],
  ['Round critique', ROUND_CRIT ? `${RC_FILE}, section V${v.id}` : undefined],
  ['Accepted findings', crit && crit.must_fix ? JSON.stringify(crit.must_fix) : 'required critique missing: report the repair incomplete'],
], 'Repairer', 'Return summary, files, final_shots and known_issues.'),
{ label: `refine:v${v.id}`, phase: 'Refine', schema: RET, model: MODELS.repairer })

// One critic compares every direction side by side, from the published round page.
const SHOT = (out, h, anchor) => `perl -e 'alarm 200; exec @ARGV' node ${TOOLS}/page-shot.mjs ${ROUND_URL} ${out} ${Math.max(1600, ROW + 380)} ${h} --scroll-to "#${anchor}" --settle 8000`
const stripIds = A.strips || (TG.roundJson ? null : A.screens.map((s) => `compare-${s.n}`))
const strips = stripIds
  ? A.screens.map((s, i) => SHOT(`${SHOTS}/round/strip-${s.n}.png`, 2400, stripIds[i])).join(' ; ')
  : `${SHOT(`${SHOTS}/round/strip-<n>.png`, 2400, '<anchor>')} for each screen, where <anchor> is the third field of that screen's entry in the "screens" list of ${TG.roundJson}`
const ROUND_SCHEMA = { type: 'object', properties: { complete: { type: 'boolean' }, screenshots: { type: 'array', items: { type: 'string' } }, verdicts: { type: 'array', items: { type: 'object', properties: { id: { type: 'string', enum: A.variants.map((v) => v.id) }, verdict: { type: 'string' }, notes: { type: 'string' }, must_fix: { type: 'array', items: { type: 'string' } } }, required: ['id', 'verdict', 'must_fix'] } } }, required: ['complete', 'screenshots', 'verdicts'] }
const roundCritique = () => checkedAgent(brief([...COMMON,
  ['Brief', `${TASK}/round-${R}/brief.md`],
  ['Round page', `${ROUND_URL} (published by the lead; do not assemble or edit shared output)`],
  ['Compare strips', strips],
  ['Evidence from the builders', JSON.stringify(A.variants.map((v) => ({ id: v.id, files: built[v.id]?.files || [], screenshots: built[v.id]?.final_shots || [] })))],
  ['Write your critique to', RC_FILE],
  ['Direction ids', `${A.variants.map((v) => v.id).join(', ')} (no V prefix)`],
], 'Round critic', 'Return complete (true only after you inspected every board, screen and strip), the screenshot paths, and one verdict per direction id: at the bar, flat, cheap, noisy, generic or look-alike, judged first, beside the quality-bar sheet. must_fix holds the changes that would lift a direction below the bar, then defects, each naming screen, element, what you see and the change. It may be empty only for a direction at the bar.'),
{ label: 'round-critique', phase: 'Round critique', schema: ROUND_SCHEMA, model: MODELS.roundCritic })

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
const pendingRepairs = new Set()
let publication = Promise.resolve()
const publish = (v, result, stage) => {
  publication = publication.then(async () => {
    const readyIds = A.variants.filter((item) => built[item.id] && !pendingRepairs.has(item.id)).map((item) => item.id)
    const packet = { id: v.id, name: v.name, stage, result, readyIds }
    const assemblyCommand = A.assemble ? ASSEMBLE : `${ASSEMBLE} --ready ${readyIds.join(',')}`
    if (typeof A.onVariantReady === 'function') await A.onVariantReady(packet)
    else if (ASSEMBLE) await checkedAgent(`You are the round's only publisher. Run this assembly command after V${v.id} ${stage}: ${assemblyCommand}. Publish only the ready directions ${readyIds.join(', ')}; files from active builders are not ready. Keep pending slots and other directions as they are; edit no designs; start or stop no server. Confirm the page exists and report a failure as a failure.`, { label: `publish:${stage}:v${v.id}`, phase: 'Publish', model: MODELS.publisher, schema: { type: 'object', properties: { published: { type: 'boolean' }, evidence: { type: 'string' } }, required: ['published', 'evidence'] } }).then((r) => { if (!r.published) throw new Error(`Publication failed for V${v.id}`) })
    else if (ROUND_CRIT) throw new Error('No shared publisher available')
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
const built = {}
const evidence = (v, result, what) => {
  if (!result?.files?.length || !result?.final_shots?.length) throw new Error(`V${v.id} ${what} has no artifact or screenshot evidence`)
}

// ---- tiles: a hero screen and a style tile per candidate, the default probe, the distance check ----------------
if (TILES) {
  try {
    const hero = A.screens[0]
    const jobs = [...A.variants, { probe: true }]
    const out = await bounded(jobs, async (v) => {
      if (v.probe) return probe(hero)
      if (preparations.has(v.group)) await preparations.get(v.group)
      const result = await tile(v)
      evidence(v, result, 'tile')
      built[v.id] = result
      return result
    })
    const probeResult = out.pop()
    if (!probeResult?.files?.length) throw new Error('The default probe returned no file')
    const CAPTURE = { type: 'object', properties: { sheets: { type: 'integer' }, problems: { type: 'array', items: { type: 'string' } } }, required: ['sheets', 'problems'] }
    const captured = await checkedAgent(brief([
      ['Hero screens', A.variants.map((v) => T.screenUrl(v, hero)).join(' ')],
      ['Probe', PROBE_FIELD],
      ['Tile previews', A.variants.map((v) => `${T.previewUrl(v)} (selector .${vid(v)})`).join(' ')],
      ['Save tiles as', `${SHOTS}/tiles/vNN.png (NN = the direction id), the probe's as ${SHOTS}/tiles/probe.png (selector .tile)`],
      ['Commands', `${SK}/run.md, Commands: ui-craft check and Tiles`],
      ['ui-craft check', `node ${UC}/scripts/check.mjs <hero screens> <probe screen> --quick --widths ${VIEW.width} --out ${DIST}/check`],
      ['Sheets', `node ${TOOLS}/distance.mjs sheets --from-check ${DIST}/check/report.json --round ${TG.roundJson} --match '${T.match(hero)}' --tiles ${SHOTS}/tiles --out ${DIST}`],
    ], 'Capture', 'Return the number of sheets written and any problem (a failed capture, a missing tile).'),
    { label: 'capture', phase: 'Distance', schema: CAPTURE, model: MODELS.capture })
    if (!captured.sheets || captured.problems.length) throw new Error(`Distance capture incomplete: ${captured.problems.join('; ') || 'no sheets'}`)
    const JUDGED = { type: 'object', properties: { answered: { type: 'integer' } }, required: ['answered'] }
    const judged = await checkedAgent(brief([
      ['Structure sheets', `${DIST}/structure/`], ['Style sheets', `${DIST}/style/`], ['Answers', `${DIST}/answers.json`],
    ], 'Distance judge', 'Return the number of sheets you answered.'),
    { label: 'distance', phase: 'Distance', schema: JUDGED, model: MODELS.distanceJudge })
    await settlePreparations()
    return {
      stage: STAGE,
      tiles: A.variants.map((v) => ({ id: v.id, name: v.name, slot: v.slot, ok: !built[v.id].known_issues?.length, summary: built[v.id].summary, issues: built[v.id].known_issues || [], shots: built[v.id].final_shots })),
      probe: probeResult.files,
      distance: { dir: DIST, sheets: captured.sheets, answered: judged.answered, next: `node ${TOOLS}/distance.mjs tally --dir ${DIST}` },
    }
  } catch (error) {
    await preparationSettlement
    throw error
  }
}

// ---- complete: the other screens and the full board, round critique, one repair pass ---------------------------
try {
  await bounded(A.variants, async (v) => {
    if (preparations.has(v.group)) await preparations.get(v.group)
    // done is a resume hint: the builder verifies existing files and evidence instead of rewriting them.
    const result = await build(v)
    evidence(v, result, 'build')
    built[v.id] = result
    await publish(v, result, isDone('build', v) ? 'resume-verified' : 'draft')
  })
  await publication
  const reviewed = ROUND_CRIT ? await roundCritique() : null
  // Preserve zero padding; never guess IDs or collapse duplicate aliases into one review.
  if (reviewed?.verdicts) {
    const verdicts = reviewed.verdicts.map((r) => ({ ...r, id: typeof r.id === 'string' ? r.id.replace(/^V(?=\d+$)/i, '') : r.id }))
    if (new Set(verdicts.map((r) => r.id)).size !== verdicts.length) throw new Error('Round critique contains duplicate variant IDs')
    reviewed.verdicts = verdicts
  }
  if (ROUND_CRIT && (reviewed?.complete !== true || !reviewed?.screenshots?.length || !reviewed?.verdicts || reviewed.verdicts.length !== A.variants.length || A.variants.some((v) => !reviewed.verdicts.some((r) => r.id === v.id && Array.isArray(r.must_fix))))) throw new Error('Round critique missing declared variants or repair findings')
  // Exclude queued repairs too: publication may overlap the next worker starting.
  if (PER_VARIANT) A.variants.forEach((v) => pendingRepairs.add(v.id))
  for (const verdict of reviewed?.verdicts || []) if (verdict.must_fix.length) pendingRepairs.add(verdict.id)
  const results = await bounded(A.variants, async (v) => {
    const roundFinding = reviewed?.verdicts.find((r) => r.id === v.id)
    const detail = PER_VARIANT ? await critique(built[v.id], v) : null
    if (PER_VARIANT && !Array.isArray(detail?.must_fix)) throw new Error(`Required critique incomplete for V${v.id}`)
    const needsRepair = !!(roundFinding?.must_fix.length || detail?.must_fix.length)
    if (needsRepair) pendingRepairs.add(v.id)
    else pendingRepairs.delete(v.id)
    const findings = detail ? { must_fix: [...(roundFinding?.must_fix || []), ...detail.must_fix] } : { must_fix: roundFinding?.must_fix || [] }
    const result = needsRepair ? await refine(findings, v) : built[v.id]
    if (needsRepair && !result?.final_shots?.length) throw new Error(`Repair verification screenshots missing for V${v.id}`)
    if (needsRepair) {
      if (!result?.files?.length) throw new Error(`V${v.id} repair has no artifact evidence`)
      built[v.id] = result
      pendingRepairs.delete(v.id)
      await publish(v, result, 'repaired')
    }
    const issues = result.known_issues || []
    return { id: v.id, name: v.name, ok: issues.length === 0, status: issues.length ? 'incomplete' : 'reviewed', summary: result.summary, issues, shots: result.final_shots, repaired: needsRepair }
  })
  await publication
  await settlePreparations()
  return results
} catch (error) {
  await preparationSettlement
  await publication.catch(() => {})
  throw error
}
