# How product-spec was tested

The skill never reads this folder. It is for whoever changes `SKILL.md`.

## The test products

`products/` holds five made-up products. Each has five source documents (`docs/`), a later source (`update1/`) and a revised
source (`update2/`). Its `key.json` holds the answers: 10 decisions nobody made, 6 contradictions, 4 pairs that only look like
contradictions, and 50 facts. `drift/` holds twenty small updates in a row for the first product, Hallhand.
[how-products-are-made.md](how-products-are-made.md) is the brief they were written from.

**All five have been used to choose the wording of the skill.** They show whether a change breaks something. To show that a change
helps, have an agent that does not know what is being tested write a new product from the same brief.

## How a trial runs

1. Copy `docs/` to an empty folder as `material/`. Leave `key.json` out of reach.
2. In a fresh session: "/product-spec Build the spec from the files in material/."
3. Answer some of the questions with the owner's answers from the key, then add `update1/` and `update2/`, each in a fresh session.
4. Have a model that does not know which version wrote the text grade it against the key, and read what it marks as missed.
5. Do the same with a plain prompt and no skill. Run each at least three times, because results vary between runs.

## Results, 28 December 2026

Claude Opus built and graded everything. Most rows come from drafts shortly before the final wording. Rules got their permanent
numbers last.

| Test | product-spec | Compared with |
| --- | --- | --- |
| Missing decisions not raised, two products it was tuned on | 4 of 40, about $7 and 20 minutes a product | A skill of 132,000 words: 11 of 40, $43 to $50, 67 minutes. A purpose-built program: 14 of 40, $14 to $20 |
| Missing decisions not raised, a product it had not seen | 4 of 30; with numbered rules 5 of 30 | No skill: 18 of 30 |
| Contradictions raised, same unseen product | 18 of 18 | No skill: 18 of 18 |
| Which spec would you build from, blind | Chosen 22 of 22 times | 20 against no skill, 2 against the 132,000-word skill |
| Twenty updates in a row | All 35 new rules in, all 22 old ones gone, all 4 clashes still open | |
| 140 files, 231,000 words, 57 contradictions | 57 found, $34 | No skill: 57 and 56, $21 to $26 |

What the skill adds is missing decisions and upkeep. Plain Claude finds contradictions as well without it.

With wiki-system, on a small made-up app:

- wiki-system's own task specs missed none of 87 open decisions. Adding this skill's checks to them, or calling it for each task,
  missed none either and added more unneeded requirements (15 and 22, against 12). Leave task specs to wiki-system.
- In a wiki with about 65 finished tasks, a line telling agents to read all earlier specs raised how often Sonnet noticed a conflict
  from 6 of 10 to 10 of 10. Opus noticed it 3 of 3 times either way.

## Not tested

- A real product. Every one here is made up.
- One very long spec, or one split into `topics/`.
- Owners who answer vaguely or change their mind several times.
