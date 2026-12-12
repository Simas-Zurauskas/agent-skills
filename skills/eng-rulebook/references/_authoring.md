# Authoring engineering guidance

One library serves development and both audits. Each guide has an Applicability section and checks
headed like `### SEC1 — …`; the index in README.md is the only topic catalog and routing authority.

- A check states the obligation, when it applies, the failure it prevents and, where one exists,
  the command, search or setting that checks it, in plain prescriptive sentences ("Use X for Y
  because Z") without conditional policies or capitals for emphasis. Reserve absolute rules for
  real invariants; design preferences state their tradeoffs and do not universalize one incident.
- The library does not grow. A new rule replaces or shortens existing text; `meta/check.mjs` fails
  when SKILL.md passes 80 lines or the Markdown files pass 13,000 words.
- A rule a linter, type checker or test can enforce goes in `checks/` as a setting, and the guide
  names that setting.
- Preserve user scope and existing project authority. No mandatory profiles, ledgers, receipts,
  compliance maps, arbitrary coverage targets or missing-tool findings.
- Prefer one owner for a rule and a link to it from related guides. Keep runtime-specific traps;
  remove copied manuals and repeated examples. SKILL.md dates the guides' version facts; re-check
  or delete them at each revision.
- Read original material before consolidating it. Give the evidence for a material rule
  relaxation in its commit message. Published reports keep their historical meaning.
- Check IDs are stable: append new IDs and never reuse a retired one. Reports cite guide, ID and
  library version; a migration names old IDs and never marks a finding fixed by a rule change.
- Link authoritative sources where a rule relies on external behavior, and verify changing APIs
  and tool options against current primary docs. Do not invent incidents, guarantees or settings.
- Validate with `node meta/check.mjs`, exercise changed helpers on meaningful cases, and test
  substantial workflow changes with small realistic forward trials, not formatting checks alone.
- Preserve Claude and Codex compatibility: one frontmatter and one command set serve both.
- Inspect consumers of a `checks/` fragment before changing its exported interface or removing it.
