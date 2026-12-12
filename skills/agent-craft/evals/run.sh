#!/usr/bin/env bash
# Run this skill's eval cases with `claude plugin eval`, with and without the skill.
#
#   evals/run.sh tune               the cases the skill was tuned on
#   evals/run.sh heldout            the cases kept aside to decide on
#   evals/run.sh trigger            does the skill load when it should, and stay out when it should not
#   evals/run.sh trigger pointer    the same, with the always-loaded pointer line added to each run
#   evals/run.sh all
#
# Extra arguments after the first two go to `claude plugin eval` (for example --runs 1 --case 'typo-*').
# It builds a throwaway plugin in a temp folder, because the eval command needs a plugin root and the
# cases must not sit inside the skill folder the agent can read. Results land in evals/results/.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
skill="$(dirname "$here")"
tag="${1:-tune}"; shift || true
pointer=""
if [ "${1:-}" = pointer ]; then
  pointer="Before designing, changing or reviewing an agent, a prompt or instruction file, a skill, a tool or MCP server, a multi-agent workflow, an eval, or how a product uses a model (retrieval, memory, model and cost, approvals, security, voice, computer use), load the agent-craft skill and follow it."
  shift
fi
wrap="$(mktemp -d)"
mkdir -p "$wrap/.claude-plugin" "$wrap/skills/agent-craft" "$wrap/evals"
printf '{ "name": "agent-craft", "version": "0.0.0", "description": "agent-craft under test" }\n' > "$wrap/.claude-plugin/plugin.json"
rsync -a --exclude evals "$skill/" "$wrap/skills/agent-craft/"
for d in "$here"/*/; do
  [ -f "$d/prompt.md" ] || continue
  if [ "$tag" = all ] || grep -q "tags: \[$tag\]" "$d/prompt.md"; then cp -R "${d%/}" "$wrap/evals/"; fi
done
if [ -n "$pointer" ]; then
  for p in "$wrap"/evals/*/prompt.md; do
    awk -v line="append_system_prompt: \"$pointer\"" 'NR>1 && /^---$/ && !done {print line; done=1} {print}' "$p" > "$p.tmp" && mv "$p.tmp" "$p"
  done
fi
arms=""
[ "$tag" = trigger ] && arms="--ablation none"
out="$here/results/$(date +%Y-%m-%dT%H-%M-%S)-$tag${pointer:+-pointer}"
cd "$wrap"
# shellcheck disable=SC2086
claude plugin eval . --trust-plugin --no-publish --output-dir "$out" $arms "$@"
echo "Results: $out"
