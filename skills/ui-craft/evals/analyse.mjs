// node evals/analyse.mjs <trial-dir> [--decide stage1|final] [--revised] [--resamples 2000] [--seed WORD] [--json]
// node evals/analyse.mjs --self-test
// Unblinds the owner's answers and applies the decision rule fixed before any build (plan 7.6):
//   - exact one-sided binomial thresholds at 0.05, recomputed for the actual number of non-tied pairs
//     (wins needed to call v5 better; wins at or below which v4 is significantly better), with the power they have;
//   - a by-brief bootstrap (pairs on one brief share builds): briefs resampled with replacement, the v5 share of
//     non-tied pairs against v4 each time; the lower bound is the 5th percentile (one-sided 95%, 08 M7 step 8);
//   - the gate: builds with a floor FAIL, "looks AI-made" marks, invented facts; the groups (expressive, working);
//   - the mechanical layer, distinctness, cost, and each model judge's agreement, tie and flip rates against the owner.
// --decide stage1 applies the stop rule to stage 1; final (the default once stage 2 has a key) applies the release
// rule to stages 1 and 2, or with --revised to stage 2 alone (v5 was revised after stage 1). Stage 3 pairs join the
// confirming set when present. Writes report/report.md and report/report.json in the trial folder.
// --self-test checks the arithmetic against the plan's numbers and runs the analysis on synthetic answers.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { isMain } from '../scripts/cdp.mjs';
import { seeded } from '../scripts/lib/seeded.mjs';
import { loadTrial } from '../scripts/lib/trial.mjs';

// ---- exact binomial ----
const lf = [0]; const logFact = (n) => { for (let i = lf.length; i <= n; i++) lf[i] = lf[i - 1] + Math.log(i); return lf[n]; };
export const pmf = (n, k, p) => (p === 0 ? +(k === 0) : p === 1 ? +(k === n) : Math.exp(logFact(n) - logFact(k) - logFact(n - k) + k * Math.log(p) + (n - k) * Math.log(1 - p)));
export const upper = (n, k, p = 0.5) => { let s = 0; for (let i = Math.max(0, k); i <= n; i++) s += pmf(n, i, p); return Math.min(1, s); };
export const lower = (n, k, p = 0.5) => { let s = 0; for (let i = 0; i <= Math.min(n, k); i++) s += pmf(n, i, p); return Math.min(1, s); };
/** Smallest number of wins out of n that is significant at alpha (one-sided); null when no count is. */
export const winsNeeded = (n, alpha = 0.05) => { for (let k = 0; k <= n; k++) if (upper(n, k) <= alpha + 1e-12) return k; return null; };
/** Largest number of wins out of n at or below which the other arm is significantly better; null when none. */
export const lossAtMost = (n, alpha = 0.05) => { let r = null; for (let k = 0; k <= n; k++) if (lower(n, k) <= alpha + 1e-12) r = k; return r; };
export const power = (n, k, p) => (k === null ? 0 : upper(n, k, p));

// ---- outcomes ----
/** pairs: key entries; answers: { pid: { ship, ai } }. Returns one outcome per answered pair, from v5's side. */
export function unblind(pairs, answers) {
  return pairs.map((p) => {
    const a = answers[p.pid], v5 = p.left.arm === 'v5' ? 'left' : p.right.arm === 'v5' ? 'right' : null, other = v5 === 'left' ? 'right' : 'left';
    if (!a || !v5) return { ...p, missing: true };
    const result = !a.ship ? null : a.ship === 'none' ? 'tie' : a.ship === v5 ? 'win' : 'loss';
    const marked = (side) => (a.ai === 'both' || a.ai === side ? 1 : 0);
    return { ...p, result, ai: a.ai ? { v5: marked(v5), other: marked(other) } : null, note: a.note || '' };
  });
}
export function tally(outcomes) {
  const o = outcomes.filter((x) => x.result), wins = o.filter((x) => x.result === 'win').length, losses = o.filter((x) => x.result === 'loss').length;
  const n = wins + losses;
  return { pairs: outcomes.length, answered: o.length, wins, losses, ties: o.length - n, nonTied: n, share: n ? wins / n : null };
}
/** Resample briefs with replacement; returns percentiles of the pooled v5 share of non-tied pairs. */
export function bootstrapByBrief(outcomes, { resamples = 2000, seed = 'analyse' } = {}) {
  const by = new Map();
  for (const x of outcomes.filter((x) => x.result && x.result !== 'tie')) { const t = by.get(x.brief) || { wins: 0, n: 0 }; t.n++; if (x.result === 'win') t.wins++; by.set(x.brief, t); }
  const briefs = [...by.values()];
  if (!briefs.length) return null;
  const { int } = seeded(seed), shares = [];
  for (let r = 0; r < resamples; r++) {
    let w = 0, n = 0;
    for (let i = 0; i < briefs.length; i++) { const b = briefs[int(briefs.length)]; w += b.wins; n += b.n; }
    if (n) shares.push(w / n);
  }
  shares.sort((a, b) => a - b);
  const q = (p) => shares[Math.min(shares.length - 1, Math.max(0, Math.floor(p * (shares.length - 1))))];
  return { briefs: briefs.length, resamples: shares.length, lower95: q(0.05), p025: q(0.025), median: q(0.5), p975: q(0.975) };
}
const aiCounts = (outcomes) => { const o = outcomes.filter((x) => x.ai); return { pairs: o.length, v5: o.reduce((s, x) => s + x.ai.v5, 0), other: o.reduce((s, x) => s + x.ai.other, 0) }; };

// ---- judges ----
/** jobs: judge jobs (pid, mode, order); lines: { job, judge, answer: 'A'|'B'|'tie' }. Verdict per judge, pid, mode. */
export function judgeVerdicts(jobs, lines) {
  const job = new Map(jobs.map((j) => [j.job, j])), cell = new Map();
  for (const l of lines) {
    const j = job.get(l.job); if (!j) continue;
    const side = l.answer === 'A' ? (j.order === 'LR' ? 'left' : 'right') : l.answer === 'B' ? (j.order === 'LR' ? 'right' : 'left') : 'tie';
    const k = `${l.judge}|${j.pid}|${j.mode}`, c = cell.get(k) || { judge: l.judge, pid: j.pid, mode: j.mode, orders: {} };
    c.orders[j.order] = side; cell.set(k, c);
  }
  return [...cell.values()].filter((c) => c.orders.LR && c.orders.RL).map((c) => ({ ...c, verdict: c.orders.LR === c.orders.RL && c.orders.LR !== 'tie' ? c.orders.LR : 'tie', flip: c.orders.LR !== c.orders.RL }));
}
export function judgeStats(verdicts, ownerSide) {
  const out = {};
  for (const judge of [...new Set(verdicts.map((v) => v.judge))]) {
    const full = verdicts.filter((v) => v.judge === judge && v.mode === 'full'), masked = new Map(verdicts.filter((v) => v.judge === judge && v.mode === 'masked').map((v) => [v.pid, v.verdict]));
    const withOwner = full.filter((v) => ownerSide[v.pid] && ownerSide[v.pid] !== 'none');
    const both = withOwner.filter((v) => v.verdict !== 'tie');
    const m = full.filter((v) => masked.has(v.pid));
    out[judge] = { pairs: full.length, tieRate: full.length ? full.filter((v) => v.verdict === 'tie').length / full.length : null,
      flipRate: full.length ? full.filter((v) => v.flip).length / full.length : null,
      agreement: both.length ? both.filter((v) => v.verdict === ownerSide[v.pid]).length / both.length : null, agreementPairs: both.length,
      agreementCountingTies: withOwner.length ? withOwner.filter((v) => v.verdict === ownerSide[v.pid]).length / withOwner.length : null,
      maskedDiffers: m.length ? m.filter((v) => masked.get(v.pid) !== v.verdict).length / m.length : null, maskedPairs: m.length };
  }
  return out;
}

// ---- the rule ----
export function decide({ vsV4, vsNone, floor, invented, groups, boot, stage }) {
  const t4 = tally(vsV4), tn = tally(vsNone), ai4 = aiCounts(vsV4), ain = aiCounts(vsNone);
  const need = winsNeeded(t4.nonTied), lossLine = lossAtMost(t4.nonTied), needNone = winsNeeded(tn.nonTied);
  const half = (t) => t.nonTied > 0 && t.wins / t.nonTied >= 0.5;
  if (stage === 'stage1') {
    const stops = [
      floor.v5 > floor.v4 && `v5 has more builds with a floor FAIL (${floor.v5}) than v4 (${floor.v4})`,
      lossLine !== null && t4.wins <= lossLine && `v5 won ${t4.wins} of ${t4.nonTied} non-tied pairs against v4; ${lossLine} or fewer means v4 is significantly better`,
      !half(tn) && `v5 won ${tn.wins} of ${tn.nonTied} non-tied pairs against no skill, under half`,
      ai4.v5 > ai4.other && `v5 builds were marked AI-made ${ai4.v5} times against v4's ${ai4.other} in the same pairs`,
    ].filter(Boolean);
    return { stage, outcome: stops.length ? 'stop and revise v5' : 'run stage 2', reasons: stops, t4, tn, need, lossLine, needNone, ai4, ain };
  }
  const gate = {
    floor: { ok: floor.v5 <= floor.v4, text: `builds with a floor FAIL: v5 ${floor.v5}, v4 ${floor.v4}, none ${floor.none}` },
    aiVsNone: { ok: ain.v5 < ain.other, text: `marked AI-made against no skill: v5 ${ain.v5}, none ${ain.other} (${ain.pairs} pairs)` },
    aiVsV4: { ok: ai4.v5 <= ai4.other, text: `marked AI-made against v4: v5 ${ai4.v5}, v4 ${ai4.other} (${ai4.pairs} pairs)` },
    invented: { ok: invented.v5 <= invented.v4, text: `invented facts: v5 ${invented.v5}, v4 ${invented.v4}, none ${invented.none}` },
  };
  const gateOk = Object.values(gate).every((g) => g.ok);
  const primary = {
    wins: { ok: need !== null && t4.wins >= need, text: `${t4.wins} of ${t4.nonTied} non-tied pairs against v4; ${need ?? 'no count'} needed` },
    interval: { ok: !!boot && boot.lower95 > 0.5, text: boot ? `by-brief lower bound ${(boot.lower95 * 100).toFixed(1)}% (${boot.briefs} briefs, ${boot.resamples} resamples)` : 'no by-brief interval' },
    groups: { ok: Object.values(groups).every(half), text: Object.entries(groups).map(([g, t]) => `${g} ${t.wins} of ${t.nonTied}`).join(', ') },
  };
  const secondary = { ok: needNone !== null && tn.wins >= needNone, text: `${tn.wins} of ${tn.nonTied} against no skill; ${needNone ?? 'no count'} needed` };
  const primaryOk = Object.values(primary).every((p) => p.ok);
  const loses = !gateOk || !half(t4) || !half(tn);
  const outcome = loses ? 'v5 loses: no release' : primaryOk && secondary.ok ? 'v5 ships' : 'inconclusive: the owner chooses stage 3, or release on coverage alone';
  return { stage, outcome, gate, primary, secondary, t4, tn, need, lossLine, needNone, ai4, ain, boot,
    power: Object.fromEntries([0.6, 0.65, 0.7].map((p) => [p, power(t4.nonTied, need, p)])) };
}

// ---- reading a trial ----
function analyse(dir, opt) {
  const trial = loadTrial(dir);
  const keys = Object.fromEntries(['1', '2', '3'].map((s) => [s, trial.readJson(trial.path('pairs', `stage-${s}.key.json`))]).filter(([, k]) => k));
  if (!keys['1'] && !keys['2']) throw new Error('no pairs/stage-<s>.key.json: run evals/pairs.mjs');
  const answers = {};
  for (const f of existsSync(trial.path('answers')) ? readdirSync(trial.path('answers')).filter((f) => f.endsWith('.json')) : []) for (const a of trial.readJson(trial.path('answers', f))?.answers || []) answers[a.pid] = a;
  const decideAs = opt.decide || (keys['2'] ? 'final' : 'stage1');
  const stages = (decideAs === 'stage1' ? ['1'] : opt.revised ? ['2', '3'] : ['1', '2', '3']).filter((s) => keys[s]);
  if (decideAs === 'final' && !keys['2']) throw new Error('the release rule needs stage 2: run evals/pairs.mjs --stage 2 first, or use --decide stage1');
  const pairs = stages.flatMap((s) => keys[s]?.pairs || []);
  const outcomes = unblind(pairs, answers), missing = outcomes.filter((x) => x.missing || !x.result).length;
  const vsV4 = outcomes.filter((x) => x.kind === 'v5-v4'), vsNone = outcomes.filter((x) => x.kind === 'v5-none');
  const briefIds = [...new Set(pairs.map((p) => p.brief))];
  // builds in the set: mechanical layer, truth audits, logs
  const builds = briefIds.flatMap((b) => trial.builds(b).map((x) => ({ ...x, mech: trial.readJson(trial.path('render', b, x.id, 'mechanical.json')), truth: trial.readJson(trial.path('truth', b, `${x.id}.json`)), group: trial.brief(b).group })));
  const arms = ['v5', 'v4', 'none'], of = (arm) => builds.filter((b) => b.arm === arm);
  const failed = (b) => !b.mech?.rendered || (b.mech.v5?.fail?.length || 0) > 0 || (b.mech.email?.fail?.length || 0) > 0;
  const floor = Object.fromEntries(arms.map((a) => [a, of(a).filter(failed).length]));
  const invented = Object.fromEntries(arms.map((a) => [a, of(a).reduce((s, b) => s + (b.truth?.count ?? b.truth?.invented?.length ?? 0), 0)]));
  const groups = Object.fromEntries(['expressive', 'working'].map((g) => [g, tally(vsV4.filter((x) => x.group === g))]));
  const boot = bootstrapByBrief(vsV4, { resamples: opt.resamples, seed: opt.seed });
  const rule = decide({ vsV4, vsNone, floor, invented, groups, boot, stage: decideAs });
  const mean = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : null);
  const mech = Object.fromEntries(arms.map((a) => {
    const bs = of(a), m = bs.map((b) => b.mech).filter(Boolean), n = (k, src = 'v5') => m.map((x) => x[src]?.[k]?.length || 0);
    return [a, { builds: bs.length, failedBuilds: bs.filter((b) => !b.mech?.rendered).length, withFail: floor[a], failMean: mean(n('fail')), warnMean: mean(n('warn')), tellMean: mean(n('tells')),
      v4CheckWithFail: m.filter((x) => x.v4?.fail?.length).length, v4CheckFailMean: mean(n('fail', 'v4')), sweep: m.filter((x) => x.v5?.sweep?.length).length,
      forced: m.filter((x) => x.v5?.forced?.some((f) => f.startsWith('fail'))).length, reduced: m.filter((x) => x.v5?.reduced?.some((f) => f.startsWith('fail'))).length,
      glyph: m.filter((x) => x.v5?.glyph?.length).length, layoutShift: m.filter((x) => x.v5?.layoutShift?.length).length, email: m.filter((x) => x.email?.fail?.length).length,
      invented: invented[a], audited: bs.filter((b) => b.truth).length,
      headingFamilies: new Set(m.map((x) => x.headingFamily).filter(Boolean)).size, grounds: new Set(m.map((x) => x.ground).filter(Boolean)).size,
      tokens: mean(bs.map((b) => b.mech?.log?.tokens).filter(Number.isFinite)), seconds: mean(bs.map((b) => b.mech?.log?.seconds).filter(Number.isFinite)),
      tokensWorking: mean(bs.filter((b) => b.group === 'working').map((b) => b.mech?.log?.tokens).filter(Number.isFinite)) }];
  }));
  const sameness = briefIds.map((b) => ({ brief: b, ...Object.fromEntries(arms.map((a) => {
    const m = trial.builds(b).filter((x) => x.arm === a).map((x) => trial.readJson(trial.path('render', b, x.id, 'mechanical.json'))).filter((x) => x?.rendered);
    const same = (k) => (m.length >= 2 ? new Set(m.map((x) => x[k])).size === 1 : null);
    return [a, { family: same('headingFamily'), ground: same('ground'), arrangement: same('arrangement') }];
  })) }));
  const workingCost = mech.v5.tokensWorking && mech.v4.tokensWorking ? mech.v5.tokensWorking / mech.v4.tokensWorking : null;
  const trigger = workingCost !== null && workingCost > 2 && (groups.working.share ?? 0) < 0.5;
  const ownerSide = Object.fromEntries(outcomes.filter((x) => x.result).map((x) => [x.pid, answers[x.pid].ship]));
  const jobs = stages.flatMap((s) => { const f = trial.path('pairs', `stage-${s}.judge.jsonl`); return existsSync(f) ? readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []; });
  const lines = existsSync(trial.path('judges')) ? readdirSync(trial.path('judges')).filter((f) => f.endsWith('.jsonl')).flatMap((f) => readFileSync(trial.path('judges', f), 'utf8').split('\n').filter(Boolean).map((l) => ({ judge: f.replace(/\.jsonl$/, ''), ...JSON.parse(l) }))) : [];
  const judges = judgeStats(judgeVerdicts(jobs, lines), ownerSide);
  return { trial: trial.conf.name, decided: decideAs, stages, revised: !!opt.revised, missing, rule, groups, mech, sameness, cost: { workingTokenRatio: workingCost, trigger }, judges,
    notes: outcomes.filter((x) => x.note).map((x) => ({ pid: x.pid, brief: x.brief, kind: x.kind, result: x.result, note: x.note })) };
}

const pct = (x) => (x === null || x === undefined ? 'n/a' : `${(x * 100).toFixed(0)}%`), num = (x, d = 1) => (x === null || x === undefined ? 'n/a' : Number(x).toFixed(d));
function markdown(r) {
  const R = r.rule, L = [];
  L.push(`# Trial report: ${r.trial}`, '', `Decision: **${R.outcome}** (${r.decided === 'stage1' ? 'stage 1 stop rule' : `release rule on stages ${r.stages.join(', ')}${r.revised ? ', v5 revised after stage 1' : ''}`}).`);
  if (r.missing) L.push('', `${r.missing} pairs have no answer to question 1 yet; they are left out.`);
  if (R.reasons) L.push('', R.reasons.length ? R.reasons.map((x) => `- ${x}`).join('\n') : 'None of the four stop conditions holds.');
  if (R.gate) {
    L.push('', '| Part | Condition | Met |', '| --- | --- | --- |');
    for (const [k, g] of Object.entries(R.gate)) L.push(`| Gate: ${k} | ${g.text} | ${g.ok ? 'yes' : 'no'} |`);
    for (const [k, p] of Object.entries(R.primary)) L.push(`| Primary: ${k} | ${p.text} | ${p.ok ? 'yes' : 'no'} |`);
    L.push(`| Secondary | ${R.secondary.text} | ${R.secondary.ok ? 'yes' : 'no'} |`);
    L.push('', `Power of this test at ${R.t4.nonTied} non-tied pairs: a true 60% preference is found ${pct(R.power[0.6])} of the time, 65% ${pct(R.power[0.65])}, 70% ${pct(R.power[0.7])}.`);
  }
  L.push('', '## Preference (the owner)', '', '| Against | Pairs | Wins | Losses | Ties | Win share | Wins needed | v4 better at or below |', '| --- | --- | --- | --- | --- | --- | --- | --- |');
  L.push(`| v4 | ${R.t4.pairs} | ${R.t4.wins} | ${R.t4.losses} | ${R.t4.ties} | ${pct(R.t4.share)} | ${R.need ?? 'none'} | ${R.lossLine ?? 'none'} |`);
  L.push(`| no skill | ${R.tn.pairs} | ${R.tn.wins} | ${R.tn.losses} | ${R.tn.ties} | ${pct(R.tn.share)} | ${R.needNone ?? 'none'} | |`);
  const boot = R.boot || r.rule.boot;
  if (boot) L.push('', `By-brief bootstrap against v4: one-sided 95% lower bound ${pct(boot.lower95)}, 95% interval ${pct(boot.p025)} to ${pct(boot.p975)}, median ${pct(boot.median)} (${boot.briefs} briefs, ${boot.resamples} resamples).`);
  L.push('', `By group against v4: ${Object.entries(r.groups).map(([g, t]) => `${g} ${t.wins} of ${t.nonTied} (${pct(t.share)})`).join('; ')}.`);
  L.push(`Marked AI-made: against v4, v5 ${R.ai4.v5} and v4 ${R.ai4.other} in ${R.ai4.pairs} pairs; against no skill, v5 ${R.ain.v5} and none ${R.ain.other} in ${R.ain.pairs} pairs.`);
  L.push('', '## Mechanical layer, truth, distinctness and cost', '', '| | v5 | v4 | none |', '| --- | --- | --- | --- |');
  const row = (label, f) => L.push(`| ${label} | ${['v5', 'v4', 'none'].map((a) => f(r.mech[a])).join(' | ')} |`);
  row('Builds (failed to finish or render)', (m) => `${m.builds} (${m.failedBuilds})`);
  row('Builds with a floor FAIL (v5 check)', (m) => m.withFail); row('FAIL / warn / tell per build (v5 check)', (m) => `${num(m.failMean)} / ${num(m.warnMean)} / ${num(m.tellMean)}`);
  row('Builds with a FAIL (v4 check)', (m) => `${m.v4CheckWithFail} (${num(m.v4CheckFailMean)} per build)`);
  row('Sweep / forced / reduced / glyph / layout shift', (m) => `${m.sweep} / ${m.forced} / ${m.reduced} / ${m.glyph} / ${m.layoutShift}`);
  row('Email builds with a FAIL', (m) => m.email); row('Invented facts (builds audited)', (m) => `${m.invented} (${m.audited})`);
  row('Distinct heading families / grounds', (m) => `${m.headingFamilies} / ${m.grounds}`); row('Tokens / seconds per build', (m) => `${num(m.tokens, 0)} / ${num(m.seconds, 0)}`);
  L.push('', 'v5 builds had check.mjs during the build and v4 builds did not; that is the point of v5 and is stated with the result.');
  if (r.cost.workingTokenRatio !== null) L.push('', `Working briefs: v5 used ${num(r.cost.workingTokenRatio, 2)} times v4's tokens.${r.cost.trigger ? ' Review trigger met: over twice the cost and under half the working pairs won, so the low-screen loop is cut back before release.' : ''}`);
  const same = r.sameness.filter((s) => ['v5', 'v4', 'none'].some((a) => s[a].family !== null));
  if (same.length) { L.push('', 'Two builds of one brief sharing heading family / ground / first-screen arrangement (arrangement is a coarse reading):', ''); for (const s of same) L.push(`- ${s.brief}: ${['v5', 'v4', 'none'].map((a) => `${a} ${['family', 'ground', 'arrangement'].map((k) => (s[a][k] === null ? '-' : s[a][k] ? 'same' : 'differs')).join('/')}`).join('; ')}`); }
  if (Object.keys(r.judges).length) {
    L.push('', '## Model judges (secondary; measured against the owner)', '', '| Judge | Pairs | Agreement with owner | Counting ties | Tie rate | Flip rate | Masked verdict differs |', '| --- | --- | --- | --- | --- | --- | --- |');
    for (const [j, s] of Object.entries(r.judges)) L.push(`| ${j} | ${s.pairs} | ${pct(s.agreement)} of ${s.agreementPairs} | ${pct(s.agreementCountingTies)} | ${pct(s.tieRate)} | ${pct(s.flipRate)} | ${pct(s.maskedDiffers)} of ${s.maskedPairs} |`);
  }
  if (r.notes.length) { L.push('', '## The owner\'s notes', ''); for (const n of r.notes) L.push(`- ${n.pid} (${n.brief}, ${n.kind}, v5 ${n.result ?? 'unanswered'}): ${n.note}`); }
  return L.join('\n') + '\n';
}

// ---- self-test ----
function selfTest() {
  // the plan's numbers (7.6) and note 08's table (section 2.8)
  assert.equal(lossAtMost(24), 7); assert.equal(lossAtMost(18), 5); assert.equal(lossAtMost(12), 2);
  assert.equal(winsNeeded(48), 31); assert.equal(winsNeeded(24), 17); assert.equal(winsNeeded(72), 44); assert.equal(winsNeeded(36), 24);
  for (const [n, k] of [[5, 5], [10, 9], [20, 15], [40, 26], [60, 37], [100, 59]]) assert.equal(winsNeeded(n), k, `wins needed for ${n}`);
  assert.equal(winsNeeded(4), null);
  const r2 = (x) => Math.round(x * 100) / 100;
  assert.equal(r2(power(48, 31, 0.7)), 0.84); assert.equal(r2(power(48, 31, 0.65)), 0.59); assert.equal(r2(power(48, 31, 0.6)), 0.31);
  assert.equal(r2(power(72, 44, 0.65)), 0.79); assert.equal(r2(power(36, 24, 0.7)), 0.74);
  assert.equal(r2(power(40, 26, 0.7)), 0.81); assert.equal(r2(power(20, 15, 0.8)), 0.80);
  assert.ok(Math.abs(upper(5, 3) - 0.5) < 1e-12 && Math.abs(upper(5, 5) - 0.03125) < 1e-12);
  // unblinding: sides flipped at random must not change who won
  const { rnd, int } = seeded('self-test');
  const synth = (briefs, pWin, pTie = 0.1) => {
    const pairs = [], answers = {}, truth = [];
    for (let b = 0; b < briefs; b++) for (let i = 0; i < 6; i++) {
      const kind = i < 4 ? 'v5-v4' : 'v5-none', other = kind === 'v5-v4' ? 'v4' : 'none', flip = int(2) === 1, pid = `p${b}-${i}`;
      const v5 = { build: `v5-${(i % 2) + 1}`, arm: 'v5' }, o = { build: `${other}-${(i >> 1) % 2 + 1}`, arm: other };
      pairs.push({ pid, brief: `B${b}`, group: b % 2 ? 'working' : 'expressive', kind, left: flip ? o : v5, right: flip ? v5 : o });
      const u = rnd(), res = u < pTie ? 'tie' : u < pTie + (1 - pTie) * (typeof pWin === 'function' ? pWin(b) : pWin) ? 'win' : 'loss';
      const v5side = flip ? 'right' : 'left';
      answers[pid] = { ship: res === 'tie' ? 'none' : res === 'win' ? v5side : flip ? 'left' : 'right', ai: res === 'loss' ? v5side : res === 'win' ? (flip ? 'left' : 'right') : 'neither' };
      truth.push({ pid, res });
    }
    return { pairs, answers, truth };
  };
  const s = synth(12, 0.8), out = unblind(s.pairs, s.answers);
  for (const t of s.truth) assert.equal(out.find((x) => x.pid === t.pid).result, t.res);
  const t = tally(out.filter((x) => x.kind === 'v5-v4'));
  assert.equal(t.wins + t.losses + t.ties, 48);
  // bootstrap: repeatable from its seed; all wins gives 100%; a strong effect clears 50%, no effect does not
  const b1 = bootstrapByBrief(out.filter((x) => x.kind === 'v5-v4'), { seed: 'x' }), b2 = bootstrapByBrief(out.filter((x) => x.kind === 'v5-v4'), { seed: 'x' });
  assert.deepEqual(b1, b2); assert.ok(b1.lower95 > 0.5, `strong effect lower bound ${b1.lower95}`);
  assert.equal(bootstrapByBrief([{ brief: 'a', result: 'win' }, { brief: 'b', result: 'win' }]).lower95, 1);
  assert.equal(bootstrapByBrief([{ brief: 'a', result: 'tie' }]), null);
  let below = 0; for (let k = 0; k < 20; k++) { const z = synth(12, 0.5); if (bootstrapByBrief(unblind(z.pairs, z.answers).filter((x) => x.kind === 'v5-v4'), { seed: `n${k}` }).lower95 > 0.5) below++; }
  assert.ok(below <= 3, `no effect cleared 50% in ${below} of 20 synthetic trials`);
  // clustering: v5 wins every pair on 3 briefs and loses every pair on 9; the interval must be wide and low
  const c = synth(12, (b) => (b < 3 ? 1 : 0), 0), cb = bootstrapByBrief(unblind(c.pairs, c.answers).filter((x) => x.kind === 'v5-v4'), { seed: 'c' });
  assert.ok(cb.lower95 < 0.1 && cb.p975 > 0.4, `clustered interval ${cb.lower95}..${cb.p975}`);
  // the rule end to end on synthetic outcomes
  const S = synth(12, 0.85, 0.05), so = unblind(S.pairs, S.answers), v4s = so.filter((x) => x.kind === 'v5-v4'), ns = so.filter((x) => x.kind === 'v5-none');
  const groups = Object.fromEntries(['expressive', 'working'].map((g) => [g, tally(v4s.filter((x) => x.group === g))]));
  const ok = decide({ vsV4: v4s, vsNone: ns, floor: { v5: 1, v4: 2, none: 4 }, invented: { v5: 0, v4: 1, none: 3 }, groups, boot: bootstrapByBrief(v4s), stage: 'final' });
  assert.equal(ok.outcome, 'v5 ships', JSON.stringify(ok.primary));
  const gateFail = decide({ vsV4: v4s, vsNone: ns, floor: { v5: 3, v4: 2, none: 4 }, invented: { v5: 0, v4: 1, none: 3 }, groups, boot: bootstrapByBrief(v4s), stage: 'final' });
  assert.match(gateFail.outcome, /loses/);
  const W = synth(6, 0.15, 0), wo = unblind(W.pairs, W.answers);
  const stop = decide({ vsV4: wo.filter((x) => x.kind === 'v5-v4'), vsNone: wo.filter((x) => x.kind === 'v5-none'), floor: { v5: 0, v4: 0, none: 0 }, invented: {}, groups: {}, boot: null, stage: 'stage1' });
  assert.equal(stop.outcome, 'stop and revise v5'); assert.ok(stop.reasons.some((x) => /significantly better/.test(x)));
  // judges: a pick counts only when both orders agree; a disagreement is a tie and a flip
  const jobs = ['LR', 'RL'].flatMap((order) => ['p1', 'p2'].map((pid) => ({ job: `${pid}-full-${order}`, pid, mode: 'full', order })));
  const lines = [{ job: 'p1-full-LR', judge: 'j', answer: 'A' }, { job: 'p1-full-RL', judge: 'j', answer: 'B' }, { job: 'p2-full-LR', judge: 'j', answer: 'A' }, { job: 'p2-full-RL', judge: 'j', answer: 'A' }];
  const v = judgeVerdicts(jobs, lines);
  assert.equal(v.find((x) => x.pid === 'p1').verdict, 'left'); assert.equal(v.find((x) => x.pid === 'p2').verdict, 'tie'); assert.ok(v.find((x) => x.pid === 'p2').flip);
  const js = judgeStats(v, { p1: 'left', p2: 'right' }).j;
  assert.equal(js.agreement, 1); assert.equal(js.flipRate, 0.5); assert.equal(js.tieRate, 0.5);
  console.log('self-test passed: thresholds 7/24, 5/18, 2/12, 31/48, 17/24, 44/72, 24/36 and note 08 section 2.8; power 0.84/0.59/0.31 at 48, 0.79 at 72, 0.74 at 36; unblinding, by-brief bootstrap, the decision rule and judge consistency on synthetic answers');
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) { selfTest(); process.exit(0); }
  const opt = { resamples: 2000, seed: 'ui-craft-trial', json: args.includes('--json'), revised: args.includes('--revised') };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--decide') opt.decide = args[++i]; else if (args[i] === '--resamples') opt.resamples = Number(args[++i]);
    else if (args[i] === '--seed') opt.seed = args[++i]; else if (!args[i].startsWith('--')) opt.dir = args[i];
  }
  if (!opt.dir || (opt.decide && !['stage1', 'final'].includes(opt.decide)) || !(opt.resamples >= 100)) { console.error('usage: node evals/analyse.mjs <trial-dir> [--decide stage1|final] [--revised] [--resamples 2000] [--seed WORD] [--json] | --self-test'); process.exit(2); }
  let r; try { r = analyse(opt.dir, opt); } catch (e) { console.error(e.message); process.exit(2); }
  const dir = join(opt.dir, 'report'); mkdirSync(dir, { recursive: true });
  const md = markdown(r);
  writeFileSync(join(dir, 'report.json'), JSON.stringify(r, null, 2)); writeFileSync(join(dir, 'report.md'), md);
  if (opt.json) console.log(JSON.stringify(r, null, 2)); else console.log(md + `\nWritten to ${dir}`);
}
