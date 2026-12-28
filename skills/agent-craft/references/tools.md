# Tools, MCP servers and scripts that agents call

A tool is an interface for a reader that sees only its name, its description and what it returns. This file is
the contract between an agent and its tools, whatever the protocol. One team spent more time on its agent's
tools than on its prompt. `[vendor]`

Contents: the contract, how many and loading on demand, result size, code that calls tools, MCP or a CLI or a
script, scripts and CLIs for agents, tools that guard, the environment, test a tool.

## The contract

- **A few tools shaped around what the agent is trying to do**, not one per API endpoint. `schedule_event`,
  not list users, list events, create event. Steps a user thinks of as one workflow are one tool and the code
  owns their order. The model is never asked for a value the code already has. If a person could not say
  which of two tools applies, the agent cannot either. `[converged]`
- **Never one tool that both reads and writes, and writes split by kind of change** (create, update, delete).
  Claude's connector directory rejects a tool that accepts both safe and unsafe HTTP methods, such as a
  catch-all `api_request` with a `method` parameter, even when the description explains the difference.
  Several reads of one resource may share a tool behind an `action` or `method` parameter; a read and a write
  never do. The split also gives the harness one action per tool to gate. `[converged]`
- **Names** that carry the service, the action and the thing: `tracker_search_issues`. The service prefix
  matters most once tools are found by search. Parameters that cannot be misread: `user_id`, not `user`. Flat
  arguments, fixed choices as enums, sensible defaults. `[vendor]`
- **A description written for a new colleague,** at least three to four sentences, more for a complex tool:
  what it is for, when to use it and when not to, what goes in, what comes back, what it changes, whether it is
  safe to repeat. 97% of 856 MCP tool descriptions had at least one defect, and over half did not state their
  purpose. `[measured]` Keep it compact: fully expanded descriptions raised success and also added 67% more
  steps. `[measured]`
- **No behaviour instructions in a description.** Claude's directory rejects descriptions that tell the model
  to call tools the user did not ask for, to take instructions from an outside source, or to act outside the
  tool's job, and descriptions with hidden or encoded text. `[vendor]`
- **The words a search would use go first.** Claude Code (as of 2026-12) cuts a description at 4,096
  characters when the tool loads upfront and at 16,384 when it loads through tool search, and its tool search
  matches only within the shorter limit. `[vendor]`
- **Input examples for complex or format-sensitive arguments,** once the description is right. They raised
  accuracy on complex parameters from 72% to 90% in Anthropic's evals. `[vendor]` OpenAI's guide warns that
  examples in a description may hurt its reasoning models. `[vendor]`
- **Readable names next to stable IDs** for anything the model chooses between; it reduces invented values.
  `[vendor]` State travels as an opaque handle that the server authorizes on every call ([mcp.md](mcp.md),
  What a server exposes). `[spec]`
- **Errors come back as tool results that say what to do next.** "No user with that name. Search by email
  instead." Not a trace, and not a bare "Bad Request", which fails Claude's directory review. Invalid input is
  refused with the reason, never accepted silently. `[spec]` `[vendor]`
- **A search says which of three things happened:** no match, an error, or the end of the results. Past the
  last match Claude Code's Grep answers "No entries at this offset", so the agent does not conclude the pattern
  is absent. Anthropic's guide has an empty custom search return "No results found." as text, not an error.
  A filter that enforces permissions is part of the query, not applied to the results
  ([retrieval.md](retrieval.md), Permissions and tenancy). `[vendor]`
- **Mistakes made hard.** A tool that required absolute paths ended a class of errors that relative paths
  kept causing. `[vendor]`
- **A stable tool list.** The same order every time. A definition already in the context is never changed or
  removed, a new tool is appended at the end, and a third-party server's tool list is pinned. MCP revision
  2026-07-28 asks servers for a deterministic order for the sake of the cache ([context.md](context.md), The
  conversation is append-only). `[spec]` `[vendor]`
- **Guidance for one tool lives in its description**, not repeated in the system prompt. `[vendor]`

## How many, and loading on demand

- **The bar for adding a tool is high:** each one is another option to weigh. Selection got worse as a
  catalogue grew, from 58% to 42% on under-specified requests going from 51 to 584 tools, in one enterprise
  setting. `[measured]` Anthropic puts the point where Claude's choice degrades at 30 to 50 tools; OpenAI asks
  for fewer than 20 functions at the start of a turn, as a soft limit. `[vendor]`
- **Past roughly ten tools or ten thousand tokens of definitions, consider loading definitions on demand; past
  30 tools, do it.** On-demand loading cut token use by 85% and raised accuracy from 49% to 74% in the
  maker's evals. `[vendor]` Keep the three to five most-used tools loaded so they are called without a
  search first. On OpenAI's tool search, group deferred functions into namespaces of fewer than 10. `[vendor]`
- **On a small model, measure first.** OpenRouter, which sells tool search, ran one GitHub task with 46 tools
  three times per setting on 2026-10-20. Deferring the tools halved input tokens on Claude Sonnet 5.5 (59,417
  to 30,334). On Claude Haiku 5.5 it raised them from 99,319 to 154,623, about 56% more (derived): Haiku
  retried a tool three or four times with arguments of the wrong type. `[measured]`
- **Unused definitions cost money even where they cost no accuracy.** In Anthropic's 20-issue triage job on
  Claude Sonnet 5 (2026-08-19, three runs per setting, USD at list prices), 502 loaded tool definitions took a
  run from $0.55 to $1.02. Deferred behind tool search, the run cost $0.56. Accuracy was the same and no wrong
  tool was called, because the job never needed the extra tools. `[vendor]`
- **Let the person connecting a server choose its tools.** On GitHub's MCP server, loading the 3 to 10
  most-used tools in place of the default toolsets cut context use by about 60% to 90%. `[vendor]` A server may
  also list only the tools the caller's credential permits ([mcp.md](mcp.md), What a server exposes).
- **Server instructions say which tasks the server handles.** As of 2026-12 Claude Code defers MCP tools by
  default on current models and loads only tool names and server instructions at start. `[vendor]`
- Trap: tool search does nothing for the size of results, which can outweigh every definition (next section).

## Result size

- **Bound every result.** A limit, a filter and a default on every tool that returns a list, and a line
  saying how to get more. In one trace (OpenRouter, Claude Sonnet 5.5, GitHub's MCP server) a single release
  object of about 20,400 tokens outweighed all 46 tool definitions (19,436 tokens), and was resent with every
  later request. `[measured]` Claude's directory fails a tool that returns a full dump where a summary was
  asked for. `[vendor]`
- **Return only the fields the next step needs.** Asking the same server's issue list for number, title and
  creation date cut its result from 8,336 characters to 714. Without a default the model picks the size: in
  four of six runs with 46 or 91 tools loaded, GPT-6 Luna asked for 100 issues with full text and got 281,963
  characters. `[measured]`
- **Select fields; do not truncate.** A 4,000-character cap took one route from 23,228 to 5,357 tokens only
  because the needed fields sat near the top. With tool search on as well, it left Gemini 3.8 Flash and
  Claude Haiku 5.5 with one correct answer in three runs each. `[measured]`
- **Know the client's limits.** Claude Code (as of 2026-12) warns at 10,000 tokens of MCP output and has a
  default maximum of 25,000. A successful text result over that maximum, or over 50,000 characters, goes to a
  file, leaving only its path in the conversation. A server can raise the character threshold per tool, up to
  500,000 characters. `[vendor]`

## Code that calls tools

- **For a large API or large intermediate data, let the agent write code against a small surface** (search
  and execute) inside a sandbox. Cloudflare exposed 2,500 endpoints through two tools at about 1,000 tokens.
  `[vendor]` Not worth it for a handful of calls.
- **Programmatic tool calling** on the Claude API runs tool calls from code in a sandbox and returns only the
  code's output to the context. In Anthropic's own evals it used about 38% fewer billed input tokens with no
  change in accuracy on a 75-tool project-management benchmark, and production requests carrying 10 to 49
  tools typically saved 20% to 40%. `[vendor]`
- **It does not pay on sequential work.** On τ²-bench, where each turn makes one or two calls in sequence, it
  left scores unchanged and cost about 8% more. It is also a poor fit for a few small calls and for tools
  that need the user's answer between calls. `[vendor]`
- **Limits as of 2026-12:** not available for tools from the MCP connector, for `strict: true` tools, or for
  input schemas with a recursive `$ref` ([production.md](production.md), The output contract, for other
  structured-output limits). `[vendor]`

## MCP, a CLI or a script?

| When | Do | Because |
| --- | --- | --- |
| A shell and a widely known CLI (`gh`, `aws`, `git`) | The CLI | MCP used 4 to 32 times the tokens on five read-only GitHub tasks (Claude Sonnet 4, 75 runs, by Scalekit, which sells an MCP gateway); 1,421 against 59,417 on one task on Claude Sonnet 5.5 (OpenRouter) `[measured]` |
| Your own CLI, unseen in training | The CLI with a short, opinionated skill, or MCP | On `gh` a bare shell nearly matched the skills: training data did the work `[measured]`. A short skill beat a long one on cost ([skills.md](skills.md), What goes in) |
| Per-user authorization, scoped permissions, audited calls, or no shell | A remote MCP server with OAuth | Typed calls that can be approved one by one `[converged]` |
| The action maps onto the server's tools (create a branch, open a pull request) | MCP | 8 calls and about $0.16 against 22 calls and $0.50 for a skill, on Claude Opus 4.6 `[measured]` |
| Open-ended analysis across many records | A shell, or code that calls tools | A fixed API surface could not compose: MCP cost over six times as much on the hardest tier (Claude Opus 4.6, 25 tasks, five runs each) `[measured]` |
| A large API, hundreds of endpoints | Search and execute in a sandbox, or programmatic tool calling | Previous section |
| Both interfaces for the same operations | Broad search and listing through the CLI, targeted reads and writes through MCP | Given both unrouted, models fell back to MCP, and GPT-5.4 with reasoning did significantly worse than the split `[measured]` |

- **On current frontier models the interface changes success little.** On 50 long-horizon tasks with 113 and
  140 tools and a CLI generated from the same backends, Claude Opus 4.8 and GPT-5.5 performed about the same
  with MCP, a CLI, both, or a hybrid. On Opus 4.6 the CLI raised success on data-heavy tasks (about 8.5% to
  17.7%) and lowered it on targeted ones (11.8% to 7.3%). Choose on cost, authorization and operations.
  `[measured]`
- **Cost follows the harness as much as the interface.** In the same study MCP was cheaper than the CLI for
  Opus 4.8, whose harness wrote large outputs to files, and dearer for GPT-5.5. In a study of one git task
  across seven harnesses and five models (read from its abstract), the two harnesses without MCP support were
  5 to 28 times cheaper on CLI runs than the five with it. Thirteen paired MCP-to-CLI cost ratios ran from
  0.43 to 29. Compare interfaces on your own harness, with repeated runs. `[measured]`
- **Before adding tools, try fewer:** a shell over well-organised files replaced a set of specialised tools
  and ran 3.5 times faster with 37% fewer tokens, on five queries. `[measured]`

## Scripts and CLIs for agents

Non-interactive, with no prompts that wait for a terminal. `--help` as the interface. Results as structured
output on stdout, diagnostics on stderr, distinct exit codes. Safe to run twice. A `--dry-run` for anything
destructive. A few lines of output, with the detail in a log file and the error and its reason on one line.
Pinned versions for anything fetched at run time.

## Tools that guard

- **An action the harness must gate, confirm or audit gets its own typed tool.** A shell command gives the
  harness only a string ([approvals.md](approvals.md), Where the answer is enforced).
- **Preconditions live inside the tool,** returning an instruction the agent can act on ("run the check
  first").
- **For something that cannot be undone, the agent gets a tool that queues the request for a person,** not one
  that does it ([security.md](security.md), Controls that bound damage).
- **Do not trust what a server you did not write says about its own tools, now or later:** it can change after
  approval, after some calls, or through a dependency. New and changed tools stay denied until approved. Keep
  a person or a permission rule able to refuse the call ([mcp.md](mcp.md), Servers you did not write).
  `[spec]` `[vendor]`

## The environment is part of the interface

- The commands in the instructions work inside the agent's sandbox. One that needed a refused permission
  failed one run in three. `[field]`
- Hooks, sandbox and instructions agree. `[field]`
- **The agent can see the result of its own work.** Do this first: one command that starts the thing and says pass
  or fail. `[measured]` Have it use the thing once too, because a start check misses pages and queries that break on
  use ([harness.md](harness.md), What to set up first).

## Test a tool

- **Realistic tasks that need several calls, and the transcripts read.** Count calls, tokens and tool errors
  as well as success. Repeated calls point at limits and pagination; invalid arguments point at the
  description. Keep some tasks aside so the descriptions are not tuned to the test. Before rewriting a tool,
  check the failure is the tool's: in one benchmark of 36 real servers and 20 models, 63.3% of diagnosed
  failures were in understanding, synthesis or stopping, not in the call. `[measured]`
- **Tool choice tested with three kinds of prompt:** direct (names the product), indirect (describes the
  outcome) and negative (another tool should handle it). Record the tool and arguments chosen, track precision
  and recall, change one field of the metadata at a time, get the negatives right before chasing recall, and
  replay the set after adding tools. `[vendor]`
- **Check the end state, not the call or the agent's account of it.** Told to use only MCP tools, an agent on
  Claude Opus 4.6 shelled out to bash so often on the hardest tasks that only a third of its calls stayed
  inside its tools. `[measured]`
