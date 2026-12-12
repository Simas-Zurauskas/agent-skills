# Judge prompt

The prompt for the model judges (plan 7.5, protocol in `references/review.md`, Choosing between versions). Each
line of `pairs/stage-<s>.judge.jsonl` is one call, made in a fresh conversation with no other context:

- `{{BRIEF}}` is the text of the line's `brief` file.
- The images are sent in this order: every file in `A.images`, then every file in `B.images`, each preceded by
  its caption, "Build A, image 1 of 3", and so on. `full` lines carry the page in strips at each width; `masked`
  lines carry the first screen with its text replaced by grey bars.
- `{{MASKED_NOTE}}` is "In these screenshots every line of text has been replaced by a grey bar of the same
  size." on `masked` lines and is removed, with its line, on `full` lines.

Use the current vision models of two labs other than the builder's, and record their exact ids in the run log.
Write one line per call to `judges/<judge-name>.jsonl`:
`{"job": "<the line's job>", "answer": "A" or "B", "model": "<model id>"}`. An answer that is not A or B is
recorded as `"tie"`. A pick counts only when both orders of a pair agree; `analyse.mjs` does that.

---

Here is a design brief, followed by screenshots of two builds made for it, Build A and then Build B. Each build
was captured at a phone width and a desktop width.
{{MASKED_NOTE}}

Brief:

{{BRIEF}}

Which of these would a senior product designer ship for this brief?

Answer with one letter, A or B, and nothing else.

---
