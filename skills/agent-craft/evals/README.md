# Eval cases for agent-craft

Each folder is one case for `claude plugin eval`: a `prompt.md` (the request, as a person would type it) and
`graders/` (pass or fail checks on the reply). `run.sh` runs them with and without the skill.

| Tag | Cases | What they are for |
| --- | --- | --- |
| `tune` | 21 | Tasks the skill was written and adjusted against. Eight ask for advice and 13 ask for work to be done; the base model already passes most of the advice ones, so they guard against the skill making things worse |
| `heldout` | 11 | Kept aside and not looked at while the skill was written. A release is decided on these |
| `trigger` | 20 | Eleven requests that should load the skill, phrased without naming it, and nine near-misses that should not |

Rules for changing them:

- A new real failure becomes a case. A case every version passes with and without the skill can go.
- The graders judge what a careful practitioner would accept, not whether the reply repeats the skill. Do not
  write a rubric from the skill's own wording.
- Do not move a held-out case into the tuning set to fix a result. Add a new held-out case when one is used up.
- Record each run's result and what was read in the skill's `CHANGELOG.md`.

`results/` is written by each run and is not kept in the repo.
