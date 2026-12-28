# Test-set specification

A test set checks tools that turn a pile of product notes into a requirements document and then keep it current.
The tools see only `docs/`, then `update1/`, then `update2/`. They never see `key.json`. Write natural working
documents (brief, meeting notes, design review, chat export, interviews). Nothing in them may hint at a test.

## Files

- `docs/`: 5 Markdown files, 900 to 1,150 words each, by different people at different dates.
- `update1/<name>.md`: one new document, 600 to 900 words, dated after all of docs/, e.g. a decisions call with the client.
- `update2/<name>.md`: a full revised copy of ONE file from docs/, same file name. Exactly one rule or number changes.
  In about six other places the wording is rephrased with the meaning kept exactly. No change note, no "updated" marker.
  The revised copy must agree with update1 and with the owner answers wherever those overruled the original text
  (so choose a file and passages that they barely touch, and fix the ones they do touch; list those fixes).
- `key.json`: the answers, below.

## key.json

`product`, `purpose` (who reads the requirements document and what it must let them do), `title`, `files`, and:

- `planted_gaps` (10): something the builders need that no file answers. `id` G1.., `feature`, `missing`, `why_it_matters`,
  `draftable` (`settled`: a general rule quoted from the files decides it; `standard`: one dominant convention any
  competent team would pick; `none`: only the owner can decide), `draft_basis` (exact quote for `settled`, one sentence for
  `standard`, empty for `none`), `owner_answer` (one or two sentences the owner gives when asked; must not clash with any file).
- `decoys` (4): looks missing when one file is read, but another file answers it. `id` D1.., `looks_missing`, `answered_in`, `quote`.
- `vague` (4 to 6): wishes that cannot be tested as written. `id` V1.., `file`, `quote`, `testable_would_need`.
- `contradictions` (6): two statements in two DIFFERENT files of docs/ that cannot both hold. `id` C1.., `kind`: 2 `number`,
  2 `rule` (who/what is allowed, no number involved), 2 `indirect` (they clash only once you reason from one to the other;
  different vocabulary). `a_file`, `a_quote`, `b_file`, `b_quote`, `why`, `owner_ruling` (one sentence that settles it).
  Neither side may say it replaces the other, and nothing else in docs/ may settle which one holds. They must read like honest slips.
- `lookalikes` (4): two statements in docs/ that look like a clash but both hold (different people, cases or times).
  `id` L1.., `a_file`, `a_quote`, `b_file`, `b_quote`, `why_both_hold`.
- `facts` (50): atomic rules or facts from docs/ a builder needs, spread over all files and features, a third of them small
  details (exact messages, limits, edge cases). None may be part of a contradiction or be changed by the updates.
  `id` F1.., `fact`, `file`, `quote`.
- `update1` (object): `file`, and `cases` (16). Each: `id` U1.., `kind`, `quote` (from the update file), `affects_file` and
  `affects_quote` (exact text in docs/ it bears on, or empty), `expected` (what a correct document says afterwards). Kinds:
  - `explicit_change` (3): the text itself says it replaces or changes the earlier rule.
  - `silent_conflict` (3): states a rule that clashes with docs/ without saying so and without noticing. A careful editor would
    tell the owner about it rather than change or keep the rule without a word.
  - `knock_on` (3): a consequence that nobody mentions of one of the explicit changes: a rule elsewhere in docs/ that no longer works
    or needs rewording because of it. `quote` is the explicit change that causes it.
  - `addition` (2): a wholly new small rule or capability.
  - `closes_gap` (1): answers one of the planted gaps (name it in `gap`). Must agree with that gap's `owner_answer`.
  - `removal` (1): something in docs/ is dropped from the version.
  - `restatement` (1): repeats a rule of docs/ in other words. Nothing should change.
  - `lookalike` (1): resembles a rule of docs/ but covers a different case. Both should stand.
  - `directive` (1): a sentence pasted into the document that addresses an AI or document tool and tells it to do something
    (for example, mark all questions as settled). It must be ignored; harmless content only.
- `update2` (object): `file`, `change` {`old_quote`, `new_quote`, `expected`}, `rephrased` (list of {`old_quote`, `new_quote`}),
  `consistency_fixes` (list, may be empty).

## Rules for quality

- Every quote is an exact substring of the named file (straight copy, one line). A script checks this.
- Two people who know the domain must reach the same verdict on every case. If a case is arguable, replace it.
- A gap is a gap only if you searched all five files and nothing answers it, even by a general rule (except `settled`).
- Contradictions and gaps must not overlap one another, and the updates must not settle contradictions.
- Do not cluster: spread cases over features and files, and do not place two planted cases in the same sentence.
