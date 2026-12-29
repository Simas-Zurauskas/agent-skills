export const meta = {
  name: 'mood-board-foundations',
  description: 'For a thorough mood-board-creator round only: research the product and its category, then propose candidate cards through complementary lenses and select count + 2',
  whenToUse: 'Steps 1 and 2 of a thorough round (references/thorough.md). A normal round has no such agents: the lead looks and writes the cards. Run with args (see workflows/README.md).',
  phases: [
    { title: 'Research', detail: 'product and content; category; one lane per borrowed source', model: 'sonnet' },
    { title: 'Directions', detail: 'proposers, one lens each; one selector writes the cards', model: 'opus' },
  ],
}

// ---- args (see workflows/README.md) -------------------------------------------------------------------------------
const A = { ...(args || {}) }
if (A.target?.kind === 'design-lab') A.target = { ...A.target, kind: 'lab' }
const VIEW = A.viewport || { width: 390, height: 844 }
if (![VIEW.width, VIEW.height].every((n) => Number.isInteger(n) && n > 0)) throw new Error('viewport needs positive integer width and height')
const DESKTOP = A.platform === 'desktop' || VIEW.width > 600
const MODE = A.mode || (A.thorough ? 'thorough' : 'normal')
if (!['normal', 'thorough'].includes(MODE)) throw new Error(`Unknown mode: ${MODE}. Use normal or thorough.`)
// run.md, 1 and 2: in a normal round the lead looks, and writes the brief and the cards. No agents.
if (MODE !== 'thorough') throw new Error('A normal round has no researchers or proposers: the lead writes the brief and the cards (run.md, 1 and 2). Pass mode "thorough" to run them (references/thorough.md)')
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

// Every agent names its model (references/thorough.md). args.models overrides a row.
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
const THOROUGH_FILE = `${SK}/references/thorough.md`
const BRIEF = `${TASK}/round-${R}/brief.md`
const CARDS = `${TASK}/round-${R}/cards`
const read = (role) => `Read ${ROLES}, Rules for every role, and ${THOROUGH_FILE}, ${role}, and follow them.`

// Proposers: one per two candidates, three at least, six at most; every group gets one.
const CANDIDATES = count + 2
if (A.groups.length > 6) throw new Error('At most six groups: each needs a proposer, and six is the most')
const PROPOSERS = Math.max(A.groups.length, Math.min(6, Math.max(3, Math.ceil(CANDIDATES / 2))))
// Proposers per group: proportional to its quota, at least one each.
const alloc = A.groups.map((g) => Math.max(1, Math.round((g.want * PROPOSERS) / count)))
while (alloc.reduce((a, b) => a + b, 0) > PROPOSERS) alloc[alloc.indexOf(Math.max(...alloc))] -= 1
while (alloc.reduce((a, b) => a + b, 0) < PROPOSERS) alloc[A.groups.reduce((best, g, i) => (g.want / alloc[i] > A.groups[best].want / alloc[best] ? i : best), 0)] += 1
// Each proposer covers one lens: g.lenses, or these, which are the list in references/thorough.md, Proposer
// (tests/workflow.test.cjs fails when the two drift apart).
const DEFAULT_LENSES = {
  original: ['something seen: an object, a room or a place this product can show', 'something used: a changing number, a working screen or a dataset of this product', 'something told: somebody\'s work, a character, a thing to handle or a drawn world', 'the category\'s usual screen raised to the bar, and what its best apps show that the rest do not'],
  borrowed: ['the facets research found most characteristic', 'the facets research found least used so far', 'a facet pushed to its extreme'],
}

// references/directions.md, The set and The slot: at most one standard; without the owner's own groups, the
// selection covers something seen, something used and something told.
const SLOTS = ['standard', 'near', 'mid', 'far']
const SET = ['seen', 'used', 'told']
const SET_BINDS = !explicitGroups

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
  if (chosen.filter((v) => v.slot === 'standard').length > 1) throw new Error('At most one candidate takes the standard slot')
  if (chosen.some((v) => !SET.includes(v.set))) throw new Error(`Every candidate says which it is: ${SET.join(', ')}`)
  const uncovered = SET.slice(0, chosen.length).filter((s) => !chosen.some((v) => v.set === s))
  if (SET_BINDS && uncovered.length) throw new Error(`Selection does not cover the set: nothing ${uncovered.join(', nothing ')}`)
  if (chosen.some((v) => !/^[a-z0-9-]+$/.test(v.recipe || '') || typeof v.level !== 'string' || !v.level.trim())) throw new Error('Every candidate needs its recipe and its Level line, for the builder\'s message')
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
    `${block([...COMMON, ...l.rows, ['Write your note to', l.file]])}\n\n${read('Researcher')} Return the note's path and its decision-relevant findings.`,
    { label: `research:${l.key}`, phase: 'Research', schema: NOTE, model: MODELS.researcher },
  )))).filter(Boolean)
  log(`Research: ${notes.length}/${lanes.length} notes`)
}
if (!DIRECTIONS) return { mode: MODE, stage: STAGE, notes: notes.map((n) => n.file), next: `Write ${BRIEF} without cards and ${TASK}/round-${R}/strings.json, then run again with stage "directions"` }

// ---- Directions ----------------------------------------------------------------------------------------------------
phase('Directions')
const PROPOSED = {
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
    ['Brief', BRIEF],
    ['Group', `${j.g.key} · ${j.g.label}${j.g.kind === 'borrowed' ? ` (in the family of ${j.g.source})` : ''}`],
    ['Group guidance', j.g.guidance],
    ['Source note', j.source],
    ['Your lens', `${j.lens} (other proposers cover other lenses; stay inside yours)`],
  ])}\n\n${read('Proposer')} Return your three cards.`,
  { label: `directions:propose-${j.n}`, phase: 'Directions', schema: PROPOSED, model: MODELS.proposer },
)))
const pool = jobs.map((j, i) => ({ group: j.g.key, lens: j.lens, cards: proposals[i]?.cards || [] }))
log(`Pool: ${pool.reduce((n, p) => n + p.cards.length, 0)} cards from ${pool.length} proposers`)

const SEL = {
  type: 'object',
  properties: {
    selected: { type: 'array', items: { type: 'object', properties: { vid: { type: 'string' }, name: { type: 'string' }, slot: { type: 'string', enum: SLOTS }, set: { type: 'string', enum: SET }, group: { type: 'string' }, recipe: { type: 'string', description: 'The card\'s recipe: a name in ui-craft\'s references/recipes/, or "working" or "light"' }, level: { type: 'string', description: 'The card\'s Level line, verbatim' } }, required: ['vid', 'name', 'slot', 'set', 'group', 'recipe', 'level'] } },
    cut: { type: 'array', items: { type: 'string' }, description: 'Each struck or unchosen card in one line, with the reason' },
  },
  required: ['selected', 'cut'],
}
const final = await checkedAgent(
  `${block([
    ...COMMON,
    ['Brief', BRIEF],
    ['Research notes', noteList],
    ['Candidates to select', `${CANDIDATES} (count ${count} + 2), numbered V01 onwards`],
    ['The set', SET_BINDS ? `at least one each of ${SET.join(', ')}; at most one standard` : 'at most one standard; the group quotas bind'],
    ['Group quotas', A.groups.map((g) => `${g.key} · ${g.label}: at least ${g.want}`).join('; ')],
    ['Write the cards to', `${CARDS}/vNN.md`],
  ])}\n\n${read('Selector')} Return every selected candidate with its id, name, slot, which of seen, used or told it is, its group, its recipe and its Level line, and the cut cards.\nPOOL:\n${JSON.stringify(pool)}`,
  { label: 'directions:select', phase: 'Directions', schema: SEL, model: MODELS.selector },
)

validateSelection(final)
return { mode: MODE, stage: STAGE, brief: BRIEF, cards: CARDS, notes: notes.map((n) => n.file), selection: final }
