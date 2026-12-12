export const meta = {
  name: 'mood-board-foundations',
  description: 'Research the product and its category, then propose directions through complementary lenses and select count + 2 candidates on the ladder',
  whenToUse: 'Steps 1 and 2 of a mood-board-creator round. Run with args (see workflows/README.md).',
  phases: [
    { title: 'Research', detail: 'product and content; category; one lane per borrowed source', model: 'sonnet' },
    { title: 'Directions', detail: 'proposers, one lens each; one selector fills the ladder', model: 'opus' },
  ],
}

// ---- args (see workflows/README.md) -------------------------------------------------------------------------------
const A = { ...(args || {}) }
if (A.target?.kind === 'design-lab') A.target = { ...A.target, kind: 'lab' }
const VIEW = A.viewport || { width: 390, height: 844 }
if (![VIEW.width, VIEW.height].every((n) => Number.isInteger(n) && n > 0)) throw new Error('viewport needs positive integer width and height')
const DESKTOP = A.platform === 'desktop' || VIEW.width > 600
const MODE = A.mode === 'speed' ? 'normal' : (A.mode || (A.thorough ? 'thorough' : 'normal'))
if (!['normal', 'thorough'].includes(MODE)) throw new Error(`Unknown mode: ${MODE}. Use normal or thorough.`)
if (A.target?.kind === 'figma') throw new Error('Figma runs natively: read targets/figma.md. These HTML workflows do not support it')
if (A.target && !['lab', 'standalone'].includes(A.target.kind)) throw new Error(`Unknown target: ${A.target.kind}`)
const STAGE = A.stage
if (!['research', 'directions', 'both'].includes(STAGE)) throw new Error('stage must be "research", "directions" or "both"')
const RESEARCH = STAGE !== 'directions'
const DIRECTIONS = STAGE !== 'research'
const count = A.count ?? (A.groups?.reduce((n, g) => n + g.want, 0) || 6)
if (!Number.isInteger(count) || count < 1) throw new Error('count must be a positive integer')
const explicitGroups = !!A.groups
if (!A.groups) A.groups = [{ key: 'A', label: 'Product-appropriate directions', kind: 'original', want: count }]
if (A.groups.reduce((n, g) => n + g.want, 0) !== count) throw new Error('count conflicts with group quotas')
const need = ['product', 'task', 'skill', 'scratch', 'sources', 'screens']
const missing = need.filter((k) => !A[k])
if (missing.length) throw new Error(`mood-board-foundations: missing args: ${missing.join(', ')}`)
for (const key of ['refreshResearch', 'finalize']) if (A[key] !== undefined) log(`${key} is accepted and ignored`)

// Every agent names its model (references/roles.md, Models). args.models overrides a row.
const MODELS = { researcher: 'sonnet', proposer: 'opus', selector: 'opus', ...(A.models || {}) }
const checkedAgent = async (prompt, options) => {
  const result = await agent(prompt, options)
  if (result == null) throw new Error(`Required stage returned no result: ${options.label}`)
  return result
}

const R = A.round || 1
const TASK = A.task
const SK = A.skill
const UC = A.skill.replace(/\/[^/]+\/?$/, '/ui-craft')
const ROLES = `${SK}/references/roles.md`
const FRAME = `${TASK}/frame.md`
const BRIEF = `${TASK}/round-${R}/brief.md`

// Proposers: one per two candidates, three at least, six at most; every group gets one.
const CANDIDATES = count + 2
if (A.groups.length > 6) throw new Error('At most six groups: each needs a proposer, and six is the most')
const PROPOSERS = Math.max(A.groups.length, Math.min(6, Math.max(3, Math.ceil(CANDIDATES / 2))))
// Proposers per group: proportional to its quota, at least one each.
const alloc = A.groups.map((g) => Math.max(1, Math.round((g.want * PROPOSERS) / count)))
while (alloc.reduce((a, b) => a + b, 0) > PROPOSERS) alloc[alloc.indexOf(Math.max(...alloc))] -= 1
while (alloc.reduce((a, b) => a + b, 0) < PROPOSERS) alloc[A.groups.reduce((best, g, i) => (g.want / alloc[i] > A.groups[best].want / alloc[best] ? i : best), 0)] += 1
// Each proposer covers one lens (references/directions.md, Proposals): g.lenses, or these defaults.
const DEFAULT_LENSES = {
  original: ['the core task and usage context: choose a product-specific visual approach from the verified brief', 'information hierarchy, navigation and interaction rhythm appropriate to this content', 'identity and distinguishing character within owner constraints; choose relevant visual references, with physical sources only when useful', 'density and emphasis trade-offs for this audience and form factor'],
  borrowed: ['the facets research found most characteristic', 'the facets research found least used so far', 'a facet pushed to its extreme'],
}

// The ladder for round 1 without groups: one standard, one far, the rest near and mid (near takes the odd one),
// then one extra mid and one extra far.
const SLOTS = ['standard', 'near', 'mid', 'far']
const ladder = (n) => {
  const l = { standard: 1, near: 0, mid: 0, far: 0 }
  if (n > 1) { const rest = n - 2; l.far = 1; l.near = Math.ceil(rest / 2); l.mid = Math.floor(rest / 2) }
  l.mid += 1; l.far += 1
  return l
}
const LADDER = ladder(count)
const ladderText = SLOTS.map((s) => `${LADDER[s]} ${s}`).join(', ')
const LADDER_BINDS = R === 1 && !explicitGroups

const block = (rows) => rows.filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) => `${k}: ${v}`).join('\n')
const screensText = A.screens.map((s) => `${s.n} ${s.name}${s.wireframe ? ` (wireframe ${s.wireframe})` : ''}`).join(' · ')
const CANVAS = `${VIEW.width} × ${VIEW.height}, ${DESKTOP ? 'desktop' : (A.platform || 'mobile')}`
const COMMON = [
  ['Product', A.product],
  ['Round', R],
  ['Process folder', TASK],
  ['Plan', `${TASK}/PLAN.md`],
  ['Skill folder', SK],
  ['ui-craft folder', `${UC} (if missing: ~/.claude/skills/ui-craft)`],
  ['Sources', A.sources],
  ['Screens', screensText],
  ['Canvas', CANVAS],
  ['Target', A.target ? (A.target.kind === 'lab' ? `Design Lab at ${A.target.lab}` : `standalone folder ${A.target.out || ''}`) : undefined],
  ['Scratch', A.scratch],
]

const validateSelection = (selection) => {
  const chosen = selection?.selected
  if (!Array.isArray(chosen) || chosen.length !== CANDIDATES) throw new Error(`Selection needs ${CANDIDATES} candidates (count + 2)`)
  const ids = chosen.map((v) => (typeof v?.vid === 'string' ? v.vid.replace(/^V/i, '') : ''))
  if (ids.some((id) => !/^\d+$/.test(id)) || new Set(ids).size !== ids.length) throw new Error('Selected directions require distinct numeric IDs')
  if (chosen.some((v) => !SLOTS.includes(v.slot))) throw new Error(`Every candidate needs a slot: ${SLOTS.join(', ')}`)
  if (LADDER_BINDS && SLOTS.some((s) => chosen.filter((v) => v.slot === s).length !== LADDER[s])) throw new Error(`Selection does not fill the ladder: ${ladderText}`)
  // Older hosts may return the displayed label. Accept only an exact, unique correspondence.
  const keys = chosen.map((v) => {
    if (A.groups.some((g) => g.key === v.group)) return v.group
    const matches = A.groups.filter((g) => g.label === v.group || `${g.key} · ${g.label}` === v.group)
    return matches.length === 1 ? matches[0].key : null
  })
  if (keys.some((k) => k === null) || A.groups.some((g) => keys.filter((k) => k === g.key).length < g.want)) throw new Error('Selected directions do not match the declared group quotas')
  chosen.forEach((v, i) => { v.group = keys[i] })
}

// ---- Research ------------------------------------------------------------------------------------------------------
const NOTE = { type: 'object', properties: { file: { type: 'string' }, key_findings: { type: 'array', items: { type: 'string' } } }, required: ['file', 'key_findings'] }
const lanes = []
A.groups.filter((g) => g.kind === 'borrowed').forEach((g, i) => lanes.push({
  key: `source-${g.key}`,
  file: `${TASK}/research/0${i + 1}-source-${g.key.toLowerCase()}.md`,
  rows: [['Lane', `source family "${g.label}"`], ['Source', g.source], ['Directions in this family', g.want], ['Guidance', g.guidance], ['Screenshots to', `${TASK}/research/source-${g.key.toLowerCase()}-shots/`]],
}))
lanes.push({ key: 'product', file: `${TASK}/research/0${lanes.length + 1}-product-and-content.md`, rows: [['Lane', 'product and content']] })
lanes.push({ key: 'category', file: `${TASK}/research/0${lanes.length + 1}-category.md`, rows: [['Lane', 'category']] })

let notes = []
if (RESEARCH) {
  phase('Research')
  notes = (await parallel(lanes.map((l) => () => checkedAgent(
    `${block([...COMMON, ...l.rows, ['Write your note to', l.file]])}\n\nRead ${ROLES}, Researcher, and follow it. Return the note's path and its decision-relevant findings.`,
    { label: `research:${l.key}`, phase: 'Research', schema: NOTE, model: MODELS.researcher },
  )))).filter(Boolean)
  log(`Research: ${notes.length}/${lanes.length} notes`)
}
if (!DIRECTIONS) return { mode: MODE, stage: STAGE, notes: notes.map((n) => n.file), next: `Write ${FRAME} and ${TASK}/round-${R}/strings.json, then run again with stage "directions"` }

// ---- Directions ----------------------------------------------------------------------------------------------------
phase('Directions')
const CARDS = {
  type: 'object',
  properties: {
    cards: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, card: { type: 'string', description: 'The full card in the format of references/directions.md, The card' } }, required: ['name', 'card'] } },
  },
  required: ['cards'],
}
const jobs = A.groups.flatMap((g, gi) => Array.from({ length: alloc[gi] }, (_, i) => {
  const lenses = g.lenses || DEFAULT_LENSES[g.kind] || DEFAULT_LENSES.original
  return { g, lens: lenses[i % lenses.length], source: lanes.find((l) => l.key === `source-${g.key}`)?.file }
}))
jobs.forEach((j, i) => { j.n = i + 1 })
const noteList = (RESEARCH ? notes.map((n) => n.file) : A.notes || []).join(', ') || `the notes in ${TASK}/research/`
const proposals = await parallel(jobs.map((j) => () => checkedAgent(
  `${block([
    ...COMMON.filter(([k]) => ['Product', 'Round', 'Skill folder', 'ui-craft folder', 'Canvas'].includes(k)),
    ['Frame', FRAME],
    ['Group', `${j.g.key} · ${j.g.label}${j.g.kind === 'borrowed' ? ` (in the family of ${j.g.source})` : ''}`],
    ['Group guidance', j.g.guidance],
    ['Source note', j.source],
    ['Your lens', `${j.lens} (other proposers cover other lenses; stay inside yours)`],
  ])}\n\nRead ${ROLES}, Proposer, and follow it. Return your three cards.`,
  { label: `directions:propose-${j.n}`, phase: 'Directions', schema: CARDS, model: MODELS.proposer },
)))
const pool = jobs.map((j, i) => ({ group: j.g.key, lens: j.lens, cards: proposals[i]?.cards || [] }))
log(`Pool: ${pool.reduce((n, p) => n + p.cards.length, 0)} cards from ${pool.length} proposers`)

const SEL = {
  type: 'object',
  properties: {
    selected: { type: 'array', items: { type: 'object', properties: { vid: { type: 'string' }, name: { type: 'string' }, slot: { type: 'string', enum: SLOTS }, group: { type: 'string' }, first_line: { type: 'integer' }, last_line: { type: 'integer' } }, required: ['vid', 'name', 'slot', 'group'] } },
    cut: { type: 'array', items: { type: 'string' }, description: 'Each struck or unchosen card in one line, with the reason' },
    image_needs: { type: 'array', items: { type: 'object', properties: { file: { type: 'string' }, subject: { type: 'string' }, used_by: { type: 'array', items: { type: 'string' } } }, required: ['file', 'subject', 'used_by'] } },
  },
  required: ['selected', 'cut', 'image_needs'],
}
const final = await checkedAgent(
  `${block([
    ...COMMON,
    ['Frame', FRAME],
    ['Research notes', noteList],
    ['Candidates to select', `${CANDIDATES} (count ${count} + 2), numbered V01 onwards`],
    ['Ladder', LADDER_BINDS ? ladderText : `slots from ${SLOTS.join(', ')}, as PLAN.md declares for this round`],
    ['Group quotas', A.groups.map((g) => `${g.key} · ${g.label}: at least ${g.want}`).join('; ')],
    ['Write the brief to', BRIEF],
  ])}\n\nRead ${ROLES}, Selector, and follow it. Return every selected candidate with its id, name, slot, group and the first and last line of its "### VNN · Name" section in the brief (take them from grep -n), the cut cards, and the image needs.\nPOOL:\n${JSON.stringify(pool)}`,
  { label: 'directions:select', phase: 'Directions', schema: SEL, model: MODELS.selector },
)

validateSelection(final)
return { mode: MODE, stage: STAGE, frame: FRAME, brief: BRIEF, notes: notes.map((n) => n.file), selection: final }
