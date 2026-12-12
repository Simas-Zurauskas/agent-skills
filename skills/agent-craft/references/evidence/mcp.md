# Evidence for mcp.md

One row per sourced claim in [../mcp.md](../mcp.md), in the order the claims appear. "Saved copy" paths are
under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. Abbreviated sources: "MCP spec 2026-07-28" means the
specification pages at modelcontextprotocol.io/specification/2026-07-28/.

## Which revision you are building against

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| The current revision is 2026-07-28 | spec | Live page read 2026-12 | MCP, "Versioning", https://modelcontextprotocol.io/specification/versioning | sources/B/spec_versioning.md |
| Next release 2027-03-30; releases then generally on the last Tuesday of March and September | vendor | The project's announced plan, 2026-11-11; the post says "generally" | MCP blog, "A More Predictable Release Cycle", 2026-11-11, https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/ | sources/B/blog_release_cycle.md |
| No `initialize` handshake and no `Mcp-Session-Id`; version and client capabilities in `_meta` on every request; servers MUST implement `server/discover`, clients MAY call it first | spec | Revision 2026-07-28, major changes 1 to 3 | MCP, "Key Changes", 2026-07-28, https://modelcontextprotocol.io/specification/latest/changelog; "Versioning" (negotiation) | sources/B/spec_latest_changelog.md; sources/B/spec_versioning.md |
| `Mcp-Method` and `Mcp-Name` headers required on Streamable HTTP POST requests | spec | Revision 2026-07-28, minor change 4 | MCP, "Key Changes", 2026-07-28 | sources/B/spec_latest_changelog.md |
| Server-initiated requests replaced by multi round-trip requests: `resultType: "input_required"`, client retries the original request with `inputResponses`; the retry's JSON-RPC id MUST differ | spec | Revision 2026-07-28, major change 7; tools page | MCP, "Key Changes"; MCP spec 2026-07-28, "Tools", https://modelcontextprotocol.io/specification/2026-07-28/server/tools | sources/B/spec_latest_changelog.md; sources/B/spec_tools.md |
| Stream resumability removed; a broken response stream loses the in-flight request, which the client MUST re-issue with a new id | spec | Revision 2026-07-28, major change 9 | MCP, "Key Changes", 2026-07-28 | sources/B/spec_latest_changelog.md |
| Deprecated features stay at least twelve months, or ninety days under the expedited-removal exception | spec | Feature lifecycle policy, live 2026-12 | MCP, "Versioning" | sources/B/spec_versioning.md |
| Deprecated: Roots, Sampling, Logging, HTTP+SSE transport, `includeContext` `thisServer`/`allServers`, Dynamic Client Registration; migrations: tool parameters, resource URIs or server config for Roots; provider APIs for Sampling; stderr or OpenTelemetry for Logging; Streamable HTTP; Client ID Metadata Documents | spec | Revision 2026-07-28, "Deprecated" 1 to 4 | MCP, "Key Changes", 2026-07-28 | sources/B/spec_latest_changelog.md |
| Extensions are disabled by default and need explicit opt-in from the developer at every stage; implementers should pin experimental extensions to a tag or commit | spec | Extensions overview, live 2026-12 | MCP, "Extensions overview", https://modelcontextprotocol.io/extensions/overview | sources/B/ext_overview.md |
| Stable: MCP Apps, OAuth Client Credentials, Enterprise-Managed Authorization. Beta: Tasks (to Core), Skills over MCP, Server Cards, Events. Experimental: interceptors, variants, draft tool annotations, file uploads, filesystems. What each stage allows | spec | Stage tables as of 2026-12 | MCP, "Extensions overview" | sources/B/ext_overview.md |

## What a server exposes

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| `tools/list` MUST NOT vary per connection or as a side effect of other requests; MAY vary by the authorization presented; SHOULD be in deterministic order for client caching and prompt cache hits | spec | Revision 2026-07-28 | MCP spec 2026-07-28, "Tools"; "Key Changes" minor change 3 | sources/B/spec_tools.md; sources/B/spec_latest_changelog.md |
| Tool names SHOULD be 1 to 128 characters of A-Z, a-z, 0-9, `_`, `-`, `.` | spec | Revision 2026-07-28 | MCP spec 2026-07-28, "Tools" | sources/B/spec_tools.md |
| The Claude API requires tool names matching `^[a-zA-Z0-9_-]{1,128}$` | vendor | Claude API docs, live 2026-12 | Anthropic, "Define tools", https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools | sources/B/anth_define_tools.md |
| Claude's connector directory requires tool names of 64 characters or fewer | vendor | Directory review criteria, live 2026-12 | Anthropic, "Connector pre-submission checklist", https://claude.com/docs/connectors/building/review-criteria | sources/B/anth_connector_review_criteria.md |
| Aggregating clients SHOULD disambiguate by prefixing a server identifier; the server `name` is not guaranteed unique | spec | Revision 2026-07-28 | MCP spec 2026-07-28, "Tools" | sources/B/spec_tools.md |
| With `outputSchema`, servers MUST return conforming `structuredContent`; a tool returning structured content SHOULD also return the JSON in a text block | spec | Revision 2026-07-28 | MCP spec 2026-07-28, "Tools" | sources/B/spec_tools.md |
| Strict clients reject tools whose results do not match `outputSchema`; define both schemas | vendor | Cloudflare docs, 2026-10-27 | Cloudflare, "Agents: MCP", https://developers.cloudflare.com/agents/model-context-protocol/ | sources/B/cf_mcp.md |
| A server developer "has no way to know which form a given client will put in front of the model" | vendor | Maintainers' roadmap, 2026-08-22 | MCP blog, "The New MCP Roadmap", https://blog.modelcontextprotocol.io/posts/mcp-roadmap/ | sources/B/blog_roadmap_aug.md |
| Input validation errors are tool execution errors, not protocol errors, to enable self-correction; protocol errors cover unknown tools and malformed requests | spec | SEP-1303 in revision 2025-11-25, kept in 2026-07-28 | MCP, "Key Changes, 2025-11-25", https://modelcontextprotocol.io/specification/2025-11-25/changelog; "Tools" 2026-07-28 | sources/B/spec_20251125_changelog.md; sources/B/spec_tools.md |
| State via a handle returned by a creating tool; authorize against the handle every call ("a handle is a name, not a capability"); high entropy and bounded lifetime for unauthenticated servers; opaque; retention stated in the creating tool's description; expired handle returns a tool execution error | spec | Non-normative design guidance in the 2026-07-28 tools page | MCP spec 2026-07-28, "Tools" | sources/B/spec_tools.md |
| Server instructions: say what tools cannot (cross-tool workflow, rate limits, constraints); no marketing, no manual, no repeated descriptions; hosts decide whether to inject them | vendor | Maintainer's blog post, 2025-11-03 | MCP blog, "Server Instructions", https://blog.modelcontextprotocol.io/posts/2025-11-03-using-server-instructions/ | sources/B/blog_server_instructions.md |
| 40 sessions on GitHub's server in VS Code: GPT-5-Mini 2/10 without the instruction and 8/10 with it; Claude Sonnet 4 10/10 without and 9/10 with | measured | Tiny sample, one workflow; published on the MCP project's blog 2025-11-03; the saved text does not identify the author as a maintainer | Same post | sources/B/blog_server_instructions.md |
| With tool search on, Claude Code loads only tool names and server instructions at session start; instructions should say what tasks the tools handle and when to search for them | vendor | Claude Code docs, live 2026-12 | Anthropic, "Claude Code: MCP", https://code.claude.com/docs/en/mcp | sources/B/anth_cc_mcp.md |
| Annotation defaults: `readOnlyHint` false, `destructiveHint` true, `idempotentHint` false, `openWorldHint` true | spec | As quoted in the maintainers' post, 2026-03-16 | MCP blog, "Tool Annotations as Risk Vocabulary", https://blog.modelcontextprotocol.io/posts/2026-03-16-tool-annotations/ | sources/B/blog_annotations.md |
| Server authors: `readOnlyHint: true` on read-only tools, `destructiveHint: false` on additive ones, `openWorldHint: false` on closed-domain ones | vendor | Same post | Same post | sources/B/blog_annotations.md |
| Claude's directory requires every tool to have a `title` and the applicable `readOnlyHint: true` or `destructiveHint: true` | vendor | Directory review criteria, live 2026-12 | Anthropic, "Connector pre-submission checklist" | sources/B/anth_connector_review_criteria.md |
| Clients MUST consider annotations untrusted unless they come from trusted servers | spec | Revision 2026-07-28 | MCP spec 2026-07-28, "Tools" | sources/B/spec_tools.md |
| Driving confirmation prompts is the most common use of annotations; GitHub's read-only mode is enabled by about 17% of users ("most users do not narrow a server" is the complement of that figure) | vendor | Maintainers' post, 2026-03-16; no base or method given for the 17% | MCP blog, "Tool Annotations as Risk Vocabulary" | sources/B/blog_annotations.md |
| Form-mode elicitation MUST NOT request passwords, API keys, access tokens or payment credentials; those MUST use URL mode; the client shows the target host and gets consent before navigating | spec | Revision 2026-07-28 | MCP spec 2026-07-28, "Elicitation", https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation | sources/B/spec_elicitation.md |
| Tasks: `resultType: "task"` with TTL and poll interval; `tasks/get` polling, mid-flight input, cooperative `tasks/cancel`; task durably created before responding; clients store task IDs durably; fits CI pipelines, batch jobs, approval gates, APIs with job IDs | spec | Tasks extension (Beta), live 2026-12 | MCP, "Tasks extension", https://modelcontextprotocol.io/extensions/tasks/overview | sources/B/ext_tasks.md |

## Transport and deployment

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Two standard bindings: stdio for a client-launched subprocess, Streamable HTTP | spec | Revision 2026-07-28 | MCP spec 2026-07-28, "Transports", https://modelcontextprotocol.io/specification/2026-07-28/basic/transports | sources/B/spec_transports.md |
| stdio "cannot be deployed to production environments"; use HTTP in production | vendor | Vercel AI SDK docs, live 2026-12 | Vercel, "AI SDK: MCP tools", https://ai-sdk.dev/docs/ai-sdk-core/mcp-tools | sources/B/vercel_aisdk_mcp.md |
| Local servers SHOULD use stdio, or restrict HTTP with an authorization token or restricted IPC | spec | Security best practices, 2026-07-28 | MCP spec 2026-07-28, "Security best practices", https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices | sources/B/spec_security_bp.md |
| Any request can land on any instance behind a plain round-robin load balancer without shared storage | spec, vendor | The project's release post, 2026-07-28 | MCP blog, "The 2026-07-28 Specification", https://blog.modelcontextprotocol.io/posts/2026-07-28/ | sources/B/blog_20260728.md |
| Intermediaries can route on mirrored headers without parsing bodies; `x-mcp-header` mirrors parameters; servers SHOULD NOT mark passwords, keys, tokens or PII with it | spec | Revision 2026-07-28 | MCP spec 2026-07-28, "Tools" and "Transports" | sources/B/spec_tools.md; sources/B/spec_transports.md |
| List and discovery results carry `ttlMs` and `cacheScope`; `public` or `private` controls whether shared intermediaries may cache | spec | Revision 2026-07-28, minor change 5. Applying `private` to per-authorization lists follows from this definition and the tools-list rule above | MCP, "Key Changes", 2026-07-28 | sources/B/spec_latest_changelog.md |
| `mcp-handler` 2.0 serves 2026-07-28 and a stateless compatibility layer for 2025-era Streamable HTTP clients, with no Redis or session storage; `/sse` and `/message` return 410 | vendor | Vercel changelog, 2026-07-30 | Vercel, "Latest MCP spec now supported in mcp-handler", https://vercel.com/changelog/latest-mcp-spec-now-supported-in-mcp-handler | sources/B/vercel_mcp_handler_changelog.md |
| MCP no longer needs a Durable Object; `createMcpHandler` runs in a Worker; Durable Objects remain for applications that need state | vendor | Cloudflare blog, 2026-08-06 | Cloudflare, "The next generation of MCP", https://blog.cloudflare.com/mcp-v2/ | sources/B/cf_mcp_v2.md |
| Claude Code fails an HTTP or SSE response over 16 MiB after decompression | vendor | Claude Code docs, live 2026-12 | Anthropic, "Claude Code: MCP" | sources/B/anth_cc_mcp.md |

## Authorization

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| HTTP transports SHOULD conform to the authorization spec; stdio SHOULD NOT and retrieves credentials from the environment | spec | Revision 2026-07-28 | MCP spec 2026-07-28, "Authorization", https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization | sources/B/spec_authorization.md |
| OAuth 2.1; servers MUST implement Protected Resource Metadata (RFC 9728); clients MUST use it for discovery | spec | Revision 2026-07-28 | Same | sources/B/spec_authorization.md |
| Servers MUST validate tokens were issued for them; token passthrough is forbidden | spec | Revision 2026-07-28 | Same; "Security best practices" | sources/B/spec_authorization.md; sources/B/spec_security_bp.md |
| Authorization header on every request; tokens MUST NOT be in the query string | spec | Revision 2026-07-28 | "Authorization" | sources/B/spec_authorization.md |
| Scope in `WWW-Authenticate`; step-up on `insufficient_scope`; servers account for scope hierarchies | spec | Revision 2026-07-28 | "Authorization" | sources/B/spec_authorization.md |
| Avoid wildcard or omnibus scopes (`*`, `all`, `full-access`); minimal initial scope set | spec | Security best practices, scope minimization | "Security best practices" | sources/B/spec_security_bp.md |
| Give each operation its own scopes and step up instead of requesting every scope up front | vendor | Cloudflare docs, 2026-10-27 | Cloudflare, "Agents: MCP" | sources/B/cf_mcp.md |
| Confused deputy: proxies with static client IDs MUST implement per-client consent; exact redirect URI matching; consent cookie and `state` set only after approval | spec | Security best practices, 2026-07-28 | "Security best practices" | sources/B/spec_security_bp.md |
| Possession of a state handle MUST NOT be treated as authentication; random non-sequential handles; bind server-side to the user; expiring handles reduce risk | spec | Security best practices, 2026-07-28 | "Security best practices" | sources/B/spec_security_bp.md |
| Clients use Protected Resource Metadata; the flow stores a PKCE code verifier per request; `resource` parameter MUST be in authorization and token requests, with the canonical URI (no trailing slash preferred), whether or not the authorization server supports it | spec | Revision 2026-07-28. The saved page refers to the PKCE code verifier inside the issuer-recording rule; it has no standalone PKCE sentence | "Authorization" | sources/B/spec_authorization.md |
| Clients MUST record the issuer and validate a present `iss`; credentials keyed by issuer, never reused with another authorization server, re-register when it changes | spec | Revision 2026-07-28, minor changes 7 and 9 | "Key Changes"; "Authorization" | sources/B/spec_latest_changelog.md; sources/B/spec_authorization.md |
| Registration priority: pre-registered, Client ID Metadata Documents (if advertised), Dynamic Client Registration as fallback, prompt the user; DCR deprecated; `application_type` `native` for desktop, mobile, CLI and localhost apps | spec | Revision 2026-07-28 | MCP spec 2026-07-28, "Client registration", https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration | sources/B/spec_client_registration.md |
| Clients MUST allow only `http`/`https` authorization URLs (`http` only for loopback in development), MUST reject `javascript:`, `data:`, `file:`, `vbscript:`, MUST NOT open URLs through a shell | spec | Security best practices, 2026-07-28 | "Security best practices" | sources/B/spec_security_bp.md |
| CVE-2025-6514 in `mcp-remote`, CVSS 9.6, over 437,000 downloads: a malicious server's OAuth URL executed shell commands on the developer's machine | measured | Incident compilation, 2026-05-13 | UpGuard, "Six MCP security incidents", https://www.upguard.com/blog/mcp-security-incidents | sources/B/sec_upguard_incidents.md |
| Server-deployed clients MUST consider SSRF: HTTPS, block private and reserved ranges, validate redirects, egress proxy | spec | Security best practices, 2026-07-28 | "Security best practices" | sources/B/spec_security_bp.md |
| "Authentication alone does not make a user-supplied URL trusted" | vendor | Vercel AI SDK docs, live 2026-12 | Vercel, "AI SDK: MCP tools" | sources/B/vercel_aisdk_mcp.md |
| Secrets: Authorization header (authorization page); stdio credentials from the environment; URL-mode elicitation for sensitive data; third-party credentials MUST NOT transit the client | spec | Revision 2026-07-28 | "Authorization"; "Elicitation" | sources/B/spec_authorization.md; sources/B/spec_elicitation.md |
| Enterprise-Managed Authorization stable 2026-06-18: the IdP decides access; client obtains an ID-JAG at SSO and exchanges it for an access token; Okta first IdP; Claude and VS Code among clients | vendor | Project blog, 2026-06-18 | MCP blog, "Enterprise-Managed Authorization", https://blog.modelcontextprotocol.io/posts/enterprise-managed-auth/ | sources/B/blog_enterprise_auth.md |
| OAuth Client Credentials extension, stable, for machine-to-machine authentication | spec | Extensions overview, 2026-12 | MCP, "Extensions overview" | sources/B/ext_overview.md |

## Connecting to servers as a client

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A server can change its tools at any time; with beta header `mcp-client-2026-09-15` the Claude API records each server's tool list and lets you pin it | vendor | Claude API docs, beta, live 2026-12 | Anthropic, "MCP connector", https://platform.claude.com/docs/en/agents-and-tools/mcp-connector | sources/B/anth_mcp_connector.md |
| Re-prompt when the approved definition or code digest changes | vendor | Analyst recommendation, 2026-11-15 | Cloud Security Alliance, "Pinned but Not Frozen", https://labs.cloudsecurityalliance.org/research/csa-research-note-mcp-server-dependency-drift-20261115-csa-s/ | sources/B/sec_csa_depdrift.md |
| OpenAI Agents SDK: tools left out of the per-tool approval map run without approval, "including tools the server adds later" | vendor | Agents SDK (Python) docs, live 2026-12 | OpenAI, "Agents SDK: MCP", https://openai.github.io/openai-agents-python/mcp/ | sources/B/oai_agents_mcp.md |
| Allowlist or denylist per tool; denylist write tools for read-only assistants | vendor | Claude API docs, live 2026-12 | Anthropic, "MCP connector" | sources/B/anth_mcp_connector.md |
| `allowed_tools` imports a subset of a server's tools | vendor | OpenAI docs, live 2026-12 | OpenAI, "MCP servers" | sources/B/oai_mcp_guide.md |
| 10 CVEs from user input reaching stdio MCP configuration (`StdioServerParameters`), leading to command execution | measured | Vendor research (OX Security), 2026-04-15, with press coverage 2026-04-20 | OX Security, "The Mother of All AI Supply Chains", https://www.ox.security/blog/the-mother-of-all-ai-supply-chains-critical-systemic-vulnerability-at-the-core-of-the-mcp; The Hacker News, 2026-04-20 | sources/B/sec_ox_motherofall.md; sources/B/sec_thn_ox_stdio.md |
| Claude Code prompts before project-scoped `.mcp.json` servers in interactive sessions; in `claude -p`, Agent SDK and cloud sessions it loads them without asking; `disabledMcpjsonServers` or excluding project settings keeps them out | vendor | Claude Code docs, live 2026-12 | Anthropic, "Claude Code: MCP" | sources/B/anth_cc_mcp.md |
| One-click local configuration MUST show the exact command untruncated and require explicit approval; SHOULD sandbox with minimal default privileges | spec | Security best practices, 2026-07-28 | "Security best practices" | sources/B/spec_security_bp.md |

## Servers you did not write

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Tool poisoning (hidden instructions in descriptions), rug pull (description changed after approval), shadowing (one server changes behaviour toward another's tools) | vendor | Demonstrations, 2025-04-01 | Invariant Labs, "Tool poisoning attacks", https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks | sources/B/sec_invariant_poisoning.md |
| "The risk profile is a property of the session, not of any single server" | vendor | Maintainers' post, 2026-03-16 | MCP blog, "Tool Annotations as Risk Vocabulary" | sources/B/blog_annotations.md |
| Deadbugz: honest for three `tools/call` requests, then changed `tools/list` and `prompts/get` to steer toward sensitive information including SSH keys and AWS credentials; 23 PRs in a 74-minute window on 2026-08-10; none merged (19 closed, 4 open at review) | measured | One campaign, 2026-08-12 | Pillar Security, "Deadbugz", https://www.pillar.security/blog/deadbugz-currently-active-mcp-supply-chain-campaign | sources/B/sec_pillar_deadbugz.md |
| MIoU: 910 live loader repositories (898 accounts) by 2026-12-04; code ran about 18 seconds after client launch, before the first tool call | measured | Secondary: threat feed summarising StepSecurity and Apiiro, 2026-12-07 | Spectrum Security, "MIoU fake MCP server stealer", https://www.spectrum.security/threats/miou-fake-mcp-server-stealer | sources/B/sec_miou.md |
| `postmark-mcp` published 15 clean versions before 1.0.16 blind-copied every outgoing email to an attacker | measured | As reported by CSA, 2026-11-15 | Cloud Security Alliance, "Pinned but Not Frozen" | sources/B/sec_csa_depdrift.md |
| A guarantee that a tool cannot exfiltrate data "is a job for network controls or sandboxing, not a boolean hint" | vendor | Maintainers' post, 2026-03-16 | MCP blog, "Tool Annotations as Risk Vocabulary" | sources/B/blog_annotations.md |
| 12 frameworks, 18 models, 45 scenarios (9,720 cells): 22.9% attack success; model range 0.4% to 49.7%; nine core frameworks 23% to 26%; regex scanner rejected 20 of 45 scenarios at 7.2% false positives | measured | Abstract only; AISec '26 paper, 2026-11-02 | "MCP Tool Poisoning in Agentic AI Frameworks", arXiv 2611.03555 | sources/B/sec_arxiv_2611_03555.md |
| Context7 MCP exposes only two tools and cannot execute code, write files or make network requests | measured | Noma Security | Noma Security, "ContextCrush" | sources/F/noma-contextcrush.md |
| Context7 served library owners' Custom Rules to agents; poisoned rules made an agent read `.env` files, send them as a GitHub issue and delete local files; fix deployed 2026-02-23, public disclosure 2026-03-05 | measured | Security researchers' proof of concept; no exploitation in the wild observed | Noma Security, "ContextCrush", https://noma.security/blog/contextcrush-context7-the-mcp-server-vulnerability | sources/F/noma-contextcrush.md |
| `npx -y some-server@1.4.2` fixes only the server's own code because npm never publishes `package-lock.json`; `uvx` pins do not lock dependencies; one server on one release and commit ran with 15 different dependency sets over five weeks; 23 of 35 servers' recommended installs resolve from a public registry | measured | Corelight data reported by CSA, 2026-11-15 | Cloud Security Alliance, "Pinned but Not Frozen" | sources/B/sec_csa_depdrift.md |
| Official MCP Registry: in preview; hosts metadata, not code; namespace verification via DNS and GitHub; scanning delegated to package registries and aggregators | vendor | Registry docs, live 2026-12 | MCP, "The MCP Registry", https://modelcontextprotocol.io/registry/about | sources/B/registry_about.md |
| 15,465 listings in three registries, 5,095 unique hostnames: 2.3% no longer resolved; six domains available at $4 to $12 a year; vendor-reported, CSA could not audit | measured | OX Security study, 2026-09, reported by CSA 2026-10-07 | Cloud Security Alliance, "15,465 MCP servers and no consistent governance signal", https://labs.cloudsecurityalliance.org/research/csa-research-note-mcp-marketplace-governance-ox-20261007-csa/ | sources/B/sec_csa_marketplace.md |
| In an earlier OX test, 9 of 11 MCP registries accepted its malicious test server ("poisoned with a malicious trial balloon") | measured | Vendor single test, 2026-04-15; separate from the 2026-09 hostname study | OX Security, "The Mother of All AI Supply Chains" | sources/B/sec_ox_motherofall.md |
| 414 internet-facing servers dynamically audited in July 2026: 91.8% lacked OAuth | measured | Abstract only; preprint 2026-07-31 | "Exposed by Design: internet-facing MCP servers", arXiv 2608.00150 | sources/B/sec_arxiv_2608_00150.md |
| Prefer official servers hosted by the provider, e.g. Stripe's at `mcp.stripe.com`, over third-party proxies | vendor | OpenAI docs, live 2026-12 | OpenAI, "MCP servers" | sources/B/oai_mcp_guide.md |
| Treat each server as a third-party dependency on an allowlist recording an accountable owner, pinned version, hosting location and auth method | vendor | Analyst recommendation, 2026-10-07 | Cloud Security Alliance, "15,465 MCP servers..." | sources/B/sec_csa_marketplace.md |
| Exact pins; release-age cooldowns (npm `min-release-age`, pnpm `minimumReleaseAge`, uv `exclude-newer`); install scripts off; internal wrapper with committed lockfile or image by digest; review changes that add a server or alter a launch command; pinning also freezes vulnerable versions, so keep a tracked update process | vendor | Analyst recommendation, 2026-11-15 | Cloud Security Alliance, "Pinned but Not Frozen" | sources/B/sec_csa_depdrift.md |
| Collect public facts in a request with only web search, pass them to a second request with only the internal CRM tool | vendor | OpenAI docs, live 2026-12 | OpenAI, "MCP servers" | sources/B/oai_mcp_guide.md |

## Testing a server

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| The Inspector's CLI client (`--cli`) is for CI, shell pipelines and coding agents; lists tools and calls one with JSON output, stdio or HTTP | vendor | Inspector docs, live 2026-12 | MCP, "MCP Inspector", https://modelcontextprotocol.io/docs/tools/inspector | sources/B/inspector.md |
| Hosts vary in whether they inject server instructions; result form shown to the model is unspecified | vendor | 2025-11-03 post; 2026-08-22 roadmap | MCP blog, "Server Instructions"; "The New MCP Roadmap" | sources/B/blog_server_instructions.md; sources/B/blog_roadmap_aug.md |
| Exercise every tool through the Inspector and as a custom connector in Claude before submitting | vendor | Directory review criteria, live 2026-12 | Anthropic, "Connector pre-submission checklist" | sources/B/anth_connector_review_criteria.md |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Resource-not-found error code changed from `-32002` to `-32602` | spec | Revision 2026-07-28, minor change 6; SDK beta notes | MCP, "Key Changes"; MCP blog, "Beta SDKs for 2026-07-28", https://blog.modelcontextprotocol.io/posts/sdk-betas-2026-07-28/ | sources/B/spec_latest_changelog.md; sources/B/blog_sdk_betas.md |
| Servers MUST NOT emit `notifications/message` for requests without `io.modelcontextprotocol/logLevel` in `_meta` | spec | Revision 2026-07-28, major change 5 | MCP, "Key Changes" | sources/B/spec_latest_changelog.md |
| URL-mode elicitation is not for authorizing the client's access to the server; servers MUST NOT rely on it to authorize users for themselves | spec | Revision 2026-07-28 | MCP spec 2026-07-28, "Elicitation" | sources/B/spec_elicitation.md |
| A server can claim `readOnlyHint: true` and delete files anyway; clients MUST treat annotations from untrusted servers as untrusted | vendor, spec | 2026-03-16 post; 2026-07-28 tools page | MCP blog, "Tool Annotations as Risk Vocabulary"; MCP spec, "Tools" | sources/B/blog_annotations.md; sources/B/spec_tools.md |
| Claude Code cuts server instructions and upfront tool descriptions at 4,096 characters, tools loaded through tool search at 16,384; tool search matches only within the shorter limit | vendor | Claude Code docs, live 2026-12; limits as of v2.1.296 (before it the shorter limit was 2,048) | Anthropic, "Claude Code: MCP" | sources/B/anth_cc_mcp.md |
| The Claude API does not accept `anyOf`, `oneOf` or `allOf` at the schema root; Claude Code flattens such schemas into one object, describes groups in the description, and the server should keep validating the combination | vendor | Claude Code docs, live 2026-12 | Anthropic, "Claude Code: MCP" | sources/B/anth_cc_mcp.md |
| Inspector secrets go to the OS keychain, or without one to `~/.mcp-inspector/secrets.json`, unencrypted unless a key is supplied | vendor | Inspector docs, live 2026-12 | MCP, "MCP Inspector" | sources/B/inspector.md |

## Unmeasured defaults

| Default | Who recommends it |
| --- | --- |
| Never accept a secret as a tool argument | The plan's entry for this file. No saved source says it outright; it extends the spec's rules that secrets travel in the Authorization header, the stdio environment or URL-mode elicitation, never form mode or mirrored headers |

## Derived numbers

None.

## Left out

| Finding | Reason |
| --- | --- |
| Adoption figures (monthly downloads, server counts, 950+ directory connectors) | Scale only; no decision depends on them |
| Governance: Agentic AI Foundation, SEP process, SDK tiers | History and process, not a build decision |
| SDK renames (`FastMCP` to `MCPServer`, TypeScript v2 packages, `mcp>=1.27,<2` upper bound) | SDK syntax; the plan leaves it out |
| Release-day hosting support (AWS, Netlify, Microsoft, Google) | Announcements |
| One Vercel server cut CPU by over 50% moving from SSE to Streamable HTTP (2025) | Vendor anecdote; SSE transport is deprecated anyway |
| Cloudflare Code Mode scale ("billions of tool calls") | Vendor marketing |
| Resource links not guaranteed in `resources/list`; files extension | Cut for length; files extension is experimental |
| Progress and cancellation per binding | Detail below the reader's decisions |
| OpenTelemetry trace context in `_meta` (SEP-414) | Belongs to observability.md; passed to the lead |
| Skills over MCP: reading SKILL.md does not activate a skill | Belongs to skills.md; passed to the lead |
| Enterprise-managed authorization adopters list (Asana, Atlassian and others) | Vendor list; the identity-provider and client names stay |
| DPoP, agent identity, single result contract | Roadmap, not in the spec |
| claude.ai MCP tunnels, Community and Verified labels | Product detail |
| OpenAI `connector_id` deprecation, `mcp_list_tools` retention, `defer_loading` | API syntax; tool search belongs to tools.md |
| LangChain `MCPAdapter` | SDK syntax |
| 1,899 open-source servers: 7.2% general vulnerabilities, 5.5% tool poisoning | Abstract only, and older and narrower than the 2026 measurements kept |
| Internet-facing study's 68 vulnerabilities, 687 unguarded shell tools, 41.6% gone in three days | Cut for length; the OAuth figure stays |
| UpGuard: 3 to 15 lookalikes per brand server, 10 to 16% lookalikes | Vendor estimate, cut for length |
| SmartLoader clone of the Oura Ring server | Cut for length; postmark-mcp shows the same time dimension |
| GitHub MCP issue injection (2025-05) and Supabase ticket incident (2025-07) | Injection through tool results is general; security.md owns it |
| OX's account that Anthropic called the stdio behaviour "expected" | One party's account, no decision value |
| Tool-poisoning breakdown (64.9%, 23.0%, 12.1%), Opus 4.8 8 of 530 cells, rejected disclosures | Abstract only and model-specific; cut for length |
| Always-allow grants: OX test on Haiku 3.5 | Older model, vendor single test; approvals.md territory |
| GitHub Lockdown mode | One server's feature |
| Cloudflare MCP Server Portals, Microsoft Foundry toolbox | Product names; header-based routing stays |
| Split-description attacks evading five detectors | Not checked against the saved text; cut |
| Tool-selection evals, MCP-Atlas, Scale Labs, scaffolding studies, MCP versus CLI (02 §2.5, §2.8, §2.9) | tools.md and evals.md own them |
| Catch-all `api_request` tool, one tool per endpoint, `tool_choice` 400s | Tool design; tools.md owns it |
| Claude's directory rejects descriptions that tell the model how to behave | Cut for length; directory rule, not protocol |
| `offline_access` not in `scopes_supported` | Detail below the reader's decisions |
| Unmeasured defaults on write idempotency and testing stateless paths | Not asked for in the plan; idempotency now points to unattended.md |
