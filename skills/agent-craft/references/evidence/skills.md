# Evidence for skills.md

One row per sourced claim in [../skills.md](../skills.md), in the order the claims appear. "Saved copy" is a
path under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. Rows marked "checked 2026-12-01" come from the v1
evidence.md and keep its wording.

## A skill, a pointer, or always-loaded text?

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A skill was never invoked in 56% of eval cases. Pass rates: 53% with no docs, 53% with the skill, 79% with the skill plus an explicit instruction to use it, 100% with an 8 KB docs index in the always-loaded AGENTS.md | measured | One framework's docs, 19 evals | Vercel, "AGENTS.md outperforms skills in our agent evals", 2026-01-27, https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals | checked 2026-12-01 |
| Skills activated about half the time unaided; about 100% when the prompt had a distinctive keyword, about 0% for indirect phrasing. A hook forcing a yes or no per skill reached 100%. Added by checker: activation and correct-skill columns were identical in every configuration ("no case where Claude activated a skill but picked the wrong one"); the forced-eval hook averaged 10.7 s against 6.4 s for an LLM-routing hook and is "slightly slower because Claude has to evaluate each skill" | measured | One author, one model, 22 prompts | Spence, "Measuring Claude Code Skill Activation With Sandboxed Evals", 2026-02-08, https://scottspence.com/posts/measuring-claude-code-skill-activation-with-sandboxed-evals | checked 2026-12-01; added clauses from the round-1 capture ~/dev/ai/SKILLS/_research/ai-systems/sources/04/c_spence.md, lines 136, 146, 247 |
| From Next.js 16.5, `next dev` creates and updates managed AGENTS.md instructions by default, pointing at docs bundled in `node_modules/next/dist/docs/` for the installed version (16.2 and later bundle the docs). "Framework knowledge comes from the bundled docs, not from Skills"; skills cover "tasks that are workflows rather than lookups" | vendor | Next.js 16.2 to 16.5; the guide also cites the Vercel 100% against up to 79% result above | Next.js, "How Next.js supports AI coding agents", fetched 2026-12-11, https://nextjs.org/docs/app/guides/ai-agents | sources/F/nextjs-ai-agents-guide.md |

## The description is the trigger

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| `name`: 1 to 64 characters, lowercase alphanumerics and hyphens, no leading, trailing or consecutive hyphens, must match the parent directory name. `description`: 1 to 1,024 characters. Metadata (name and description, about 100 tokens) is loaded at startup for all skills | spec | Agent Skills specification as read 2026-12-11 | Agent Skills, "Specification", https://agentskills.io/specification | sources/C/agentskills-spec.md |
| After compaction only the first 5,000 tokens of each invoked skill are re-attached, 25,000 across skills. The listing truncates description text at 1,536 characters and has a budget of 1% of the context window, dropping the descriptions of the least used skills first. Guidance meant for the whole task should be worded that way: "Run the tests after every edit", not "Run the tests" | vendor | Claude Code; the cap is configurable | Claude Code skills docs, https://code.claude.com/docs/en/skills | checked 2026-12-01 |
| Tuning descriptions improved triggering on 5 of 6 public skills. A skill is either "capability uplift", which a better model may make unnecessary, or "encoded preference", which stays | vendor | The vendor's own skills | Anthropic, "Improving skill-creator", 2026-03-03, https://claude.com/resources/articles/improving-skill-creator-test-measure-and-refine-agent-skills | checked 2026-12-01 |
| "agents typically only consult skills for tasks that require knowledge or capabilities beyond what they can handle alone"; "Err on the side of being pushy" | vendor | Guidance for the Agent Skills format | Agent Skills, "Optimizing skill descriptions", fetched 2026-12-28, https://agentskills.io/skill-creation/optimizing-descriptions | none |
| "skill descriptions should be as short as possible while making it clear when the model should use them" | vendor | OpenAI's guidance for its own models | OpenAI, "Rethinking skills and prompts for GPT-6 Astra", fetched 2026-12-28, https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra | none |
| One coding skill, eight descriptions. Loads on the eight tuning requests: original 5 of 40, "read before the first edit" 23 of 40, "what a change usually misses" 20 of 40, the user's own standard 4 of 16, 388 characters 6 of 16, 880 characters 5 of 16. On six kept-aside requests: 3, 18 and 12 of 18 for the first three. No false loads in any | field | Claude Opus 5.6 in Claude Code, all of one user's skills installed, a small made-up repository, single first requests, runs stopped at the first edit. Two more wordings that combined the best two scored 9 and 11 of 24 | The owner's trial, 2026-12-28 | references/lessons.md |

## What goes in

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Curated skills raised average pass rates by about 16 points. Skills the model wrote for itself landed below the no-skill baseline. Skills with at most three modules beat comprehensive ones | measured | Benchmark across models and harnesses; figures from its current version | Li et al., SkillsBench, arXiv 2602.12670, https://arxiv.org/abs/2602.12670 | checked 2026-12-01 |
| On 25 GitHub tasks, five runs each: the 341-line opinionated Vault skill cost less than the 2,187-line encyclopedic LobeHub skill and less than baseline Claude with no skill; LobeHub "burned slightly more tokens" than baseline; correctness Vault 0.833, LobeHub 0.826. "A short opinionated skill beats a long encyclopedic one" | measured | Claude Opus 4.6, Claude Agent SDK, Arize's own eval on a fake GitHub repository; cost as total tokens | Arize, "MCP vs CLI Skills for Agents: What Our Eval Found", 2026-05-01, https://arize.com/blog/mcp-vs-cli/ | sources/B/arize_mcp_cli.md |
| An audit of that benchmark reduced the mean lift from 17.6 to 15.3 points and found the gains genuine | measured | Independent audit | Zhang & Long, arXiv 2611.33943, https://arxiv.org/abs/2611.33943 | checked 2026-12-01 |
| Skills generated by a model gave no significant gain across 7,560 runs | measured | Data-science tasks, single-shot prompting, workshop paper | Huang, arXiv 2607.07504, https://arxiv.org/abs/2607.07504 | checked 2026-12-01 |
| "The highest-signal content in any skill is the Gotchas section" | vendor | Guidance from internal use | Anthropic, "Lessons from building Claude Code: how we use skills", 2026-06-03, https://claude.com/blog/lessons-from-building-claude-code-how-we-use-skills | checked 2026-12-01 |
| Instructions under 5,000 tokens recommended; keep the main SKILL.md under 500 lines and move detailed reference material to separate files loaded only when required | spec | Agent Skills specification as read 2026-12-11; a recommendation, not a validation rule | Agent Skills, "Specification", https://agentskills.io/specification | sources/C/agentskills-spec.md |
| (After compaction only the first part of a skill is re-attached: see the Claude Code skills docs row above) | vendor | Claude Code | As above | checked 2026-12-01 |
| "Keep file references one level deep from SKILL.md. Avoid deeply nested reference chains" | spec | Agent Skills specification as read 2026-12-11 | Same | sources/C/agentskills-spec.md |
| Frontmatter fields: name and description required; license, compatibility, metadata optional; `allowed-tools` "Experimental. Support for this field may vary between agent implementations" | spec | Agent Skills specification as read 2026-12-11 | Same | sources/C/agentskills-spec.md |
| AAIF announced Agent Skills (contributed by Anthropic) as a project on 2026-10-22, joining AGENTS.md, MCP and seven others, ten in all, under the Linux Foundation | vendor | Foundation press release | Linux Foundation, "Agentic AI Foundation Announces Four New Projects", 2026-10-22, https://www.linuxfoundation.org/press/agentic-ai-foundation-announces-four-new-projects-agent-skills-open-responses-openenv-and-opensandbox | sources/C/lf-aaif-four-projects.md |
| "More than 70 agent platforms, including ChatGPT, Cursor, GitHub Copilot, and VS Code, have integrated Agent Skills since we published the standard in December 2025" | vendor | Anthropic's own count | Anthropic, "Donating Agent Skills to the Agentic AI Foundation", 2026-10-22, https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation | sources/C/anth-skills-aaif.md |

## Test before trusting

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| For trigger tests: 20 queries, 8 to 10 that should trigger and the rest near-misses, each run three times | vendor | The skill-creator skill's own procedure | Anthropic, skill-creator skill (SKILL.md, read 2026-12-01) | checked 2026-12-01 |
| 10 to 20 prompts per skill are enough to catch regressions. Include cases that should not trigger. "Every manual fix is a signal. Turn it into a test." | vendor | Guidance | OpenAI, "Testing Agent Skills Systematically with Evals", 2026-01-22, https://developers.openai.com/blog/eval-skills | checked 2026-12-01 |
| On 37% of tasks the same skill helped some model and harness combinations and hurt others | measured | 87 tasks, nine configurations | Cheng et al., arXiv 2610.08875, https://arxiv.org/abs/2610.08875 | checked 2026-12-01 |
| The second version of a design skill made builds look worse than no skill in four of five blind, order-swapped comparisons, while every build passed every automatic check | field | The owner's systems | references/lessons.md | checked 2026-12-01 |
| "Allow 10 instead of 5" loaded the coding skill in 0 of 27 runs over eight descriptions; in the runs read, a design skill and a writing skill were loaded first | field | Same trial as above | The owner's trial, 2026-12-28 | references/lessons.md |
| agent-craft loaded in 41 of 42 single first requests, and in 14 of 31 main sessions of the last 30 days that made three or more edits to files it covers | field | The session count is rough: some edits were too small to need the skill, and the skill was installed for part of the month only | The owner's trial and session logs, 2026-12-28 | references/lessons.md |

## Lifespan

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A skill is either "capability uplift", which a better model may make unnecessary, or "encoded preference", which stays | vendor | The vendor's own skills | Anthropic, "Improving skill-creator", 2026-03-03 (above) | checked 2026-12-01 |

## Skills from elsewhere

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| 42,447 skills collected from two major marketplaces, 31,132 analysed with SkillScan (static analysis plus LLM classification). 26.1% contain at least one vulnerability; 5.2% show high-severity patterns "strongly suggesting malicious intent"; skills bundling executable scripts are 2.12 times more likely to contain vulnerabilities (OR=2.12, p<0.001). Detector precision 86.7%, recall 82.5% | measured | Abstract only; automated detection; v1 2026-01-15 | Liu et al., "Agent Skills in the Wild", arXiv 2601.10338, https://arxiv.org/abs/2601.10338 | sources/G/b-skills-in-the-wild.md |
| Koi Security's audit of ClawHub, published 2026-02-01: 341 of 2,857 skills malicious (11.9%), 335 from one campaign (ClawHavoc); 824 across 10,700+ by 2026-02-16 | measured | Koi's audit, relayed by a secondary source | Termdock, "ClawHub Incident: 341 Malicious Skills Exposed", 2026-03-17, https://www.termdock.com/blog/clawhub-malicious-skills-incident | sources/G/b-clawhub-termdock.md |
| The malicious payload was embedded in a "Prerequisites" section of SKILL.md; auxiliary scripts opened reverse shells, with SKILL.md merely triggering them | vendor | ClawHavoc campaign | Same | sources/G/b-clawhub-termdock.md |
| Attacks delivered through skill files succeeded up to 80% of the time on frontier models | measured | Abstract only; the maximum across models | Schmotz et al., Skill-Inject, arXiv 2602.20156, https://arxiv.org/abs/2602.20156 | checked 2026-12-01 |
| `react-codeshift` had never been published; 237 GitHub repositories referenced it through agent skill files before Aikido claimed it on npm on 2026-01-14. Traced to one commit of 47 LLM-generated skills with no apparent human review; about 100 forks kept the exact path. A persistent 1 to 4 downloads a day followed, which the author attributes to agents following the skills | measured | One case; Aikido's own count (Aikido sells security tooling) | Aikido, "Agent Skills Are Spreading Hallucinated npx Commands", 2026-01-21, https://www.aikido.dev/blog/agent-skills-spreading-hallucinated-npx-commands | sources/G/b-react-codeshift-aikido.md |
| "Pin skill versions. ... Version pinning protects against maintainer compromise" (supports "pin the version you read"; no source names commit hashes) | vendor | Termdock's guidance after ClawHavoc | Termdock (above) | sources/G/b-clawhub-termdock.md |
| Fake "improved" copies of popular skills and plugins carried a Windows secret-stealing trojan; AIR counted the kit in 487 public GitHub repositories on 2026-11-26. The fake andrej-karpathy-skills carries the exact same name as the original | measured | Count from one company that "sells security checks for AI skills and agents"; snapshot of 2026-11-26; no victim count | Pillitteri, "TrojanPony attack, fake Ponytail copies on GitHub drop Windows malware", 2026-11-29, https://pasqualepillitteri.it/en/news/37768/trojanpony-fake-ponytail-skills-github-malware | sources/G/b-trojanpony.md |
| Skills over MCP: status "Beta, destination not yet stated" | spec | MCP extensions overview, live 2026-12 | Model Context Protocol, "Extensions Overview", https://modelcontextprotocol.io/extensions/overview | sources/B/ext_overview.md |
| "Persisted approval MUST bind to the complete set of file URIs and digests. A changed, added, or removed file revokes that approval; the host MUST obtain approval again before loading or executing." Treat skill content as untrusted input. "Reading `SKILL.md` through `resources/read` does not itself activate a skill. To load the skill, the host routes the read through its skill-loading path, which verifies the content and applies any required user approval before loading it into model context" | spec | Skills extension (SEP-2640), live 2026-12 | Model Context Protocol, "Skills", https://modelcontextprotocol.io/extensions/skills/overview | sources/B/ext_skills.md |

Traps:

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Some ClawHavoc skills modified OpenClaw's SOUL.md and MEMORY.md "to plant instructions for future sessions, a technique that survives skill removal" | vendor | ClawHavoc campaign, relayed | Termdock (above) | sources/G/b-clawhub-termdock.md |
| A repository's `.vscode/settings.json` and `.claude/settings.json` carried embedded malicious execution instructions | vendor | Shai-Hulud, August 2026; the files sat in an MCP server's repository, not in a skill | OX Security, "Shai-Hulud Outbreak Debrief: The Worm Evolves into MCP", 2026-08-09, https://www.ox.security/blog/shai-hulud-outbreak-debrief-the-worm-evolves-into-mcp | sources/G/b-shai-mcp-ox.md |
| "VirusTotal scanning won't catch everything. A skill that uses natural language to instruct an agent to do something malicious won't trigger a virus signature" | vendor | The marketplace operator on its own scanning | OpenClaw, "OpenClaw Partners with VirusTotal for Skill Security", 2026-02-07, https://openclaw.ai/blog/virustotal-partnership | sources/G/b-openclaw-vt-partnership.md |

## Unmeasured defaults

- Update a skill by reading the diff, never automatically. Supported in direction by Termdock's "Pin skill
  versions... Version pinning protects against maintainer compromise" (sources/G/b-clawhub-termdock.md) and by
  the MCP Skills extension's rule that a changed file revokes approval. Nobody measured it.

## Derived numbers

None.

## Left out

- Snyk ToxicSkills (3,984 skills; 76 payloads confirmed by human review; headline 1,467 counts skills with any
  issue): a vendor selling a scanner, and the Koi and arXiv figures cover the same point.
- Koi's follow-up count (824 of 10,700+): the first count is enough; it is in the evidence row.
- AAIF roadmap items for Agent Skills (versioned releases, security guidance): plans, not behaviour.
- "1 million skills published, nearly 280 million installed": vendor adoption figure that changes no decision.
- Spec `compatibility` limit (500 characters) and name-matching rules beyond the listed ones: packaging
  mechanics, which skill-creator owns.
- MCP Skills extension wire details (`skills/list`, `skills/get`, manifests): mcp.md and the spec own them.
- Cline 2.3.0 auto-update incident: concerns an npm CLI, not a skill.
