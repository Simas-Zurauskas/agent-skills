# AI product features

## Applicability

Products that call models, retrieve context, expose tools, run generated code or agents. Prompt and
agent design, model choice, evals and approval UX are the agent-craft skill's, where installed.

## Checks

### AI1 — Untrusted content does not grant authority

Retrieved documents, user content and tool outputs are untrusted; delimiters do not stop injection.
Keep secrets and authorization decisions out of prompts. A session holding untrusted input, private
data and an outbound or state-changing channel drops one of them or gates the outbound action as
below. Tool code authenticates, scopes, validates arguments and bounds effects whatever the model
sends. Memory writes are privileged. A product MCP server accepts only tokens issued to it and never
passes a client token downstream. Consequential actions need trusted confirmation or enforced
preauthorization, not a model turn: bind authorization to the exact validated operation,
destination, scope and cost, checked at execution. Do not re-ask within a standing grant.

### AI2 — Outputs meet the consuming boundary

Validate structured outputs and tool arguments in code against the real schema and business rules,
not with a second model call. Strip invisible Unicode (tags U+E0000 to U+E007F, variation selectors,
zero-width characters) from untrusted text at ingest and at render. Render safely, constrain
model-supplied URLs before fetching and verify cited sources against retrieved material. Generated
code runs only in isolation with bounded filesystem, network, credentials and resources.

### AI3 — Retrieval and egress respect identity

Authorize retrieval before disclosing content to the model or user. Check provider retention,
training, residency and third-party egress against the data requirements. Embeddings can be
inverted, so a vector export is a data export. Minimize inputs and telemetry; never send credentials
or unneeded personal data. AI disclosure duties are [PRIV3](data-protection.md)'s.

### AI4 — Paid execution and streams are bounded

Bound tokens, steps, retries, spend and concurrency before paid work, with shared caps enforced
atomically. Public paid surfaces need abuse-resistant cap identity and a total spend ceiling a new
session cannot reset. Ambiguous timeouts: [DATA4](data-integrity.md). Streams need idle and total
deadlines and cancellation; partial output is marked partial and never becomes an authorized
completed action. Side effects keep a recovery owner past a client disconnect.

### AI5 — Evaluate meaningful behavior and adversarial failures

Keep deterministic wrapper and tool tests, plus representative and adversarial evaluations for
material model, prompt or tool changes, with independently derived expectations. Include
unauthorized tool requests, hostile retrieved content, malformed or partial output, costly failure
paths and an adaptive attacker. Run nondeterministic cases more than once. Record the model and
configuration; a model change can void old evidence.
