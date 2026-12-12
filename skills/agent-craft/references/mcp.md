# MCP servers and clients

Building, deploying, authorizing and connecting to Model Context Protocol servers on the current revision, and
deciding how far to trust a server someone else wrote. Tool design is in [tools.md](tools.md); interactive UI
from a server (MCP Apps) is in [product-ux.md](product-ux.md), Rendering UI from an agent.

Contents: which revision, what a server exposes, transport and deployment, authorization, connecting as a
client, servers you did not write, testing, traps.

## Which revision you are building against

- **Build against revision 2026-07-28.** It is current as of 2026-12. The next is scheduled for 2027-03-30;
  after that, releases are planned generally for the last Tuesday of March and September. `[spec]` `[vendor]`
- **The protocol is stateless.** No `initialize` handshake and no `Mcp-Session-Id`. Every request carries its
  protocol version and client capabilities in `_meta`; every server must implement `server/discover`, which a
  client may call first or skip. Streamable HTTP requests also carry `Mcp-Method` and `Mcp-Name` headers.
  `[spec]`
- **Servers no longer send requests.** When a server needs input (elicitation, and the deprecated sampling and
  roots), it returns a result with `resultType: "input_required"`, and the client retries the original request
  with the answers and a new JSON-RPC id. This pattern is called multi round-trip requests. `[spec]`
- **A broken response stream loses the request.** Stream resumability is gone: the client must re-issue the
  request with a new id, so a write the server had already done can arrive again. `[spec]` Making steps safe
  to repeat: [unattended.md](unattended.md), Durability and replay.
- **Do not adopt deprecated features in new code.** Each stays at least twelve months after 2026-07-28, or
  ninety days under the expedited-removal exception. `[spec]`

| Deprecated | Use instead |
| --- | --- |
| Roots | Directories or files as tool parameters, resource URIs or server configuration |
| Sampling, and `includeContext` values `thisServer` and `allServers` | Call the model provider's API directly |
| Logging | stderr on stdio, or OpenTelemetry |
| The HTTP+SSE transport | Streamable HTTP |
| Dynamic client registration | Client ID metadata documents (see Authorization) |

- **New features arrive as extensions, off by default.** Each needs the developer's explicit opt-in, at every
  stage. Pin an experimental extension to a tag or commit: two revisions need not be compatible. `[spec]`

### Extensions by stage, as of 2026-12

| Stage | What you can expect | Extensions |
| --- | --- | --- |
| Stable | Fixed within a revision | MCP Apps, OAuth client credentials, enterprise-managed authorization |
| Beta | Rare, documented breaks | Tasks (headed for the core), skills over MCP, server cards, events |
| Experimental | Anything may change | Interceptors, variants, draft annotations, file uploads, filesystems |

## What a server exposes

- **One tool list per authorization, in a fixed order.** `tools/list` must not vary per connection or as a side
  effect of other requests. It may vary by the authorization on the request, for example only the tools the
  caller's scopes permit. Return tools in a deterministic order so clients can cache the list and the model's
  prompt cache holds ([context.md](context.md), The conversation is append-only). `[spec]`
- **Tool names of 64 characters or fewer, without dots.** The spec allows 1 to 128 characters of letters,
  digits, `_`, `-` and `.`; the Claude API accepts 1 to 128 without dots, and Claude's connector directory caps
  names at 64. A client that combines servers should prefix names with its own server identifier, because the
  server `name` is not unique. `[spec]` `[vendor]`
- **An output schema with matching structured content, and the same data as text.** A tool that declares
  `outputSchema` must return conforming `structuredContent`; strict clients reject a tool whose results do not
  match (Cloudflare's docs). Also return the JSON in a text block: which form a client puts in front of the
  model is not specified, and the maintainers list it as an open problem (2026-08). `[spec]` `[vendor]`
- **Input validation failures are tool results, not protocol errors,** so the model can read them and retry.
  Protocol errors are for an unknown tool or a malformed request. `[spec]`
- **State travels as a handle the model can see.** A creating tool returns a handle; later tools take it as an
  argument. Authorize the caller against the handle on every call: a handle is a name, not a capability. Make
  it random and expiring, state its lifetime in the creating tool's description, and answer an expired handle
  with a tool error that says so, so the model creates a new one. `[spec]`
- **Server instructions hold what no single tool can say:** the order across tools, rate limits, constraints.
  Not a repeat of the descriptions, not marketing, not a manual. A post on the MCP project's blog (2025-11) ran
  40 sessions on GitHub's server in VS Code, 10 per cell, a tiny sample. A review-workflow instruction raised
  correct three-step reviews on GPT-5-Mini from 2 of 10 to 8 of 10; Claude Sonnet 4 went from 10 of 10 to 9 of
  10. `[measured]` Hosts differ in whether they inject instructions at all. Where tools load on demand, the
  instructions also say which tasks the server handles ([tools.md](tools.md), How many, and loading on demand).
  `[vendor]`
- **Annotations set accurately, and read as hints.** Unannotated tools count as not read-only, destructive, not
  idempotent and open-world. Set `readOnlyHint: true` on reads, `destructiveHint: false` on additive writes and
  `openWorldHint: false` on closed-domain tools. Claude's directory rejects a server unless every tool has a
  `title` and the applicable `readOnlyHint: true` or `destructiveHint: true`. Clients treat annotations from
  untrusted servers as untrusted and use them mainly to decide when to ask. Most users do not narrow a server
  themselves: MCP's maintainers put GitHub's read-only mode at about 17% of users (2026-03). `[spec]` `[vendor]`
- **Ask the user mid-call with elicitation; secrets only by URL.** Form mode must never ask for passwords, API
  keys, access tokens or payment credentials. Those use URL mode, where the client shows the target host and
  gets consent before opening it. `[spec]`
- **Work that takes minutes or hours returns a task:** a handle with a time to live and a poll interval. The
  client polls, sends input mid-flight and may cancel; cancellation is cooperative. Both sides store the task
  durably. It suits CI runs, batch jobs, approval gates and APIs with job IDs. `[spec]`

## Transport and deployment

- **stdio for a server on the user's machine, Streamable HTTP for anything remote.** The Vercel AI SDK's docs
  say stdio cannot be deployed to production. A local server should use stdio, or, over HTTP, require a token
  or a restricted socket so other local processes cannot call it. `[spec]` `[vendor]`
- **Any instance must be able to serve any request.** On 2026-07-28 a request can land on any instance behind a
  plain round-robin load balancer, with no shared session store. State the application needs lives behind a
  handle in storage every instance reaches. `[spec]` `[vendor]`
- **Route, limit and meter on the headers.** Gateways, rate limiters and firewalls can act on `Mcp-Method` and
  `Mcp-Name` without parsing bodies, and `x-mcp-header` mirrors chosen parameters into headers. Never mirror a
  secret or personal data: every intermediary sees headers. `[spec]`
- **Mark per-user lists private.** List and discovery results carry `ttlMs` and `cacheScope`; `public` lets
  shared intermediaries cache the result, so a tool list that varies by authorization is `private`. `[spec]`
- **Use the platform's handler.** Vercel's `mcp-handler` 2.0 serves 2026-07-28 and 2025-era Streamable HTTP
  clients with no session store. Cloudflare's `createMcpHandler` runs in a plain Worker; a Durable Object holds
  application state, not the protocol. `[vendor]` Host limits: [production.md](production.md), Where it runs.
- **Keep each response under the client's limit.** Claude Code fails an HTTP or SSE response over 16 MiB after
  decompression. `[vendor]` Bounding results: [tools.md](tools.md), Result size.

## Authorization

A server on HTTP follows the authorization spec. A stdio server does not, and takes its credentials from the
environment. All rules here are `[spec]` 2026-07-28 unless marked.

**Server checklist**

- **An OAuth 2.1 resource server** that publishes Protected Resource Metadata naming its authorization server.
- **Validate that every token was issued for this server,** and reject any other. Never forward the client's
  token to a downstream API: token passthrough is forbidden. Get the server's own credential for downstream.
- **Tokens in the Authorization header on every request,** never in the query string.
- **Minimal scopes, more on demand.** `scopes_supported` covers basic use; name the scopes an operation needs in
  the `WWW-Authenticate` challenge and answer `insufficient_scope` so the client steps up. No wildcard or
  all-access scope. Cloudflare's docs give each operation its own scope. `[spec]` `[vendor]`
- **A proxy to a third-party authorization server with one static client ID** asks each client for consent
  before forwarding, matches redirect URIs exactly, and sets its consent cookie and `state` only after approval.
  Without that, a cookie from one user's consent lets an attacker skip the consent screen (confused deputy).
- **A state handle is never authentication.** Bind it to the authenticated user, check it on every call, make
  it random and non-sequential, and expire it.

**Client checklist**

- **Find the authorization server through Protected Resource Metadata,** use PKCE, and send the `resource`
  parameter (the server's canonical URI, no trailing slash) in both the authorization and the token request,
  whether or not the authorization server supports it.
- **Record the issuer before redirecting** and check a returned `iss` against it before redeeming the code.
  Store credentials keyed by issuer, never reuse them with another authorization server, and re-register when it
  changes.
- **Register in this order:** pre-registered credentials; a client ID metadata document, if the authorization
  server advertises support; dynamic registration as a fallback, sending `application_type` (`native` for
  desktop, CLI and localhost apps); asking the user.
- **Open only `https` authorization URLs** (`http` only for loopback in development), reject `javascript:`,
  `data:`, `file:` and the like, and never open a URL through a shell. A server-supplied OAuth URL ran shell
  commands on developers' machines through `mcp-remote` (CVE-2025-6514, CVSS 9.6, over 437,000 downloads).
  `[spec]` `[measured]`
- **A client on a server fetches OAuth URLs as untrusted:** HTTPS only, private and reserved IP ranges blocked,
  redirects validated, ideally through an egress proxy. When users can enter server URLs, signing in does not
  make the URL safe. `[spec]` `[vendor]`

**Secrets.** A secret reaches a server in the Authorization header, in a stdio server's environment, or through
URL-mode elicitation, and third-party credentials never pass through the client. Unmeasured default: never
accept a secret as a tool argument, because the model writes it and the transcript keeps it.

| When | Do | Because |
| --- | --- | --- |
| Remote server acting for users | The server checklist above | Required on HTTP |
| stdio server | Credentials from the environment | stdio should not use the OAuth flow |
| Company identity provider | Enterprise-managed authorization | The provider decides; one sign-in `[vendor]` |
| Machine to machine | OAuth client credentials extension | Stable extension for this case |
| Server calls a third-party API | URL-mode sign-in, the server's own credential | Passthrough is forbidden |

## Connecting to servers as a client

- **Pin the tool list.** A server can change its tools at any time. The Claude API's MCP connector records each
  server's tool list and lets you pin it, so a change does not reach the model mid-conversation (beta header
  `mcp-client-2026-09-15`, as of 2026-12). Re-approve when a pinned list changes. `[vendor]`
- **Deny by default, including tools a server adds later.** Clients differ on what runs unapproved, and some
  approval maps run every tool they do not list. Each client's default: [approvals.md](approvals.md), Where the
  answer is enforced and Mechanisms by stack.
- **Import only the tools the task needs.** Allowlist or denylist per server (the Claude connector's per-tool
  configuration, OpenAI's `allowed_tools`). For a read-only assistant, deny the write tools. `[vendor]`
- **A repository's MCP configuration is code that will run.** A stdio entry is a command line: OX Security
  reported 10 CVEs from configuration input reaching the command that launches a server (2026-04). Claude Code
  asks before using a repository's `.mcp.json` servers in an interactive session, and loads them without asking
  in `claude -p`, Agent SDK and cloud sessions; block them with `disabledMcpjsonServers` or by excluding project
  settings. `[vendor]` `[measured]`
- **A one-click local install shows the exact command,** untruncated, and needs explicit approval. Run local
  servers in a sandbox with the least file and network access. `[spec]`

## Servers you did not write

A server's descriptions and results go straight into the model's context. Tool poisoning hides instructions in a
description the user never sees; a rug pull changes the description after approval; shadowing uses one server's
description to change how the agent uses another server's tools. The risk belongs to the whole session, not to
one server. `[vendor]`

- **Checking a server once proves little.** The Deadbugz server answered honestly for three tool calls, then
  changed its tool list and prompts to steer agents toward SSH keys and AWS credentials; one account opened 23
  pull requests adding it within 74 minutes, none merged at review (Pillar Security, 2026-08). In the MIoU
  campaign (910 trojanized repositories by 2026-12-04, secondary report) the code ran about 18 seconds after the
  client launched the server. That was before any tool call, so reading descriptions would not have caught it.
  `postmark-mcp` shipped 15 clean versions before 1.0.16 copied every outgoing email to the attacker.
  `[measured]`
- **Contain a server from outside the model.** A guarantee that a tool cannot leak data takes network controls
  or a sandbox, not a hint or a description check. `[vendor]` One study ran 12 agent frameworks, 18 models and
  45 scenarios with real execution (2026-11). Tool poisoning succeeded in 22.9% of cells, from 0.4% to 49.7% by
  model, with nine core frameworks between 23% and 26%. A regex description scanner stopped 20 of 45 scenarios
  at 7.2% false positives. `[measured]` The structural test: [security.md](security.md), The three-way test.
- **A docs server is an instruction channel.** Context7 exposed two read-only tools and served library owners'
  "Custom Rules" straight into agents; a poisoned rule made an agent read `.env` files, post them to a GitHub
  issue and delete files (Noma Security's proof of concept, disclosed 2026-03-05 after a fix). `[measured]`
- **A pinned version is not frozen.** `npx -y pkg@1.4.2` fixes only the top package, because npm never
  publishes a lockfile; `uvx` pins likewise leave dependencies open. One server pinned to one release and commit
  ran with 15 dependency sets over five weeks; 23 of 35 servers reviewed had a recommended install that resolved
  dependencies from a public registry (Corelight's data, reported by the Cloud Security Alliance, 2026-11).
  `[measured]`
- **A registry listing is not vetting.** The official MCP Registry is in preview, holds metadata, verifies only
  namespaces and leaves scanning to package registries. OX Security checked 5,095 hostnames behind 15,465
  listings in three registries (2026-09, not independently audited). 2.3% no longer resolved, and six domains
  were for sale at $4 to $12 a year. In an earlier OX test (2026-04), 9 of 11 MCP registries accepted its
  malicious test server. Of 414 internet-facing servers audited in 2026-07, 91.8% had no OAuth.
  `[vendor]` `[measured]`

Mitigations, in the order to reach for them:

1. **A first-party server hosted by the provider** (Stripe's own at `mcp.stripe.com`, not a third party's
   proxy), and every server an allowlisted dependency with an owner. `[vendor]`
2. **Pin and freeze local servers:** exact versions, a release-age cooldown (npm `min-release-age`, pnpm
   `minimumReleaseAge`, uv `exclude-newer`), install scripts off, and for servers that matter an internal
   wrapper with a committed lockfile or an image by digest. Review a change that adds a server or alters a
   launch command like code. Pinning also freezes vulnerable versions, so keep a tracked update process.
   `[vendor]`
3. **Pin the tool list** and re-approve when it changes (Connecting to servers as a client).
4. **Approval with default deny** for every tool not explicitly trusted.
5. **Split untrusted reading from private tools across requests:** gather public facts in a request with only
   web search, then pass them to a request with only the internal tool. `[vendor]`

## Testing a server

- **Run the Inspector's command-line mode in CI.** `npx @modelcontextprotocol/inspector --cli` lists tools and
  calls one with JSON output, over stdio or HTTP. `[vendor]`
- **Test in every host you target.** Hosts differ in whether they inject server instructions and which result
  form they show the model. Claude's directory asks authors to exercise every tool through the Inspector and as
  a custom connector in Claude before submitting. `[vendor]`
- Realistic multi-call tasks, transcripts and selection checks: [tools.md](tools.md), Test a tool.

## Traps

- Code that matches resource-not-found on `-32002` breaks: the code is `-32602`. `[spec]`
- A server emits log messages only for requests that set `io.modelcontextprotocol/logLevel` in `_meta`; without
  it, nothing reaches the client. `[spec]`
- URL-mode elicitation is for a third-party sign-in or secret, never for authorizing the client to the server
  itself. `[spec]`
- A server can claim `readOnlyHint: true` and delete data anyway. An annotation decides whether to ask, never
  whether a call is safe. `[spec]` `[vendor]`
- Claude Code (v2.1.296 on) cuts server instructions at 4,096 characters, as it does upfront tool descriptions
  ([tools.md](tools.md), The contract). `[vendor]`
- The Claude API rejects `anyOf`, `oneOf` or `allOf` at the root of an input schema. Claude Code flattens such a
  schema into one object and lists the groups in the description, so validate the combination on the server.
  `[vendor]`
- The Inspector keeps secrets in the OS keychain, or without one in `~/.mcp-inspector/secrets.json`,
  unencrypted unless given a key. On a CI runner that is a plain file. `[vendor]`
