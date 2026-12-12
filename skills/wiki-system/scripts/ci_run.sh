#!/usr/bin/env bash
# Unattended map refresh: prepare, run Claude Code only when needed, conclude.
# Never commits or pushes. Always leaves <work>/status.json; exits 1 only when the run failed.
#
# Required env: WIKI_MAP (map's AGENTS dir), WIKI_ROOT (workspace root), WIKI_WORK (scratch dir
# outside every repo), ANTHROPIC_API_KEY (only when the model runs).
# Optional env: WIKI_FULL=true, WIKI_MODEL, WIKI_MAX_TURNS, WIKI_MAX_BUDGET_USD,
# WIKI_CLAUDE_VERSION (installs that CLI version into a temporary folder when `claude` is missing).
set -uo pipefail

SKILL="$(cd "$(dirname "$0")/.." && pwd)"
MAP="$(cd "$WIKI_MAP" && pwd)"
ROOT="$(cd "$WIKI_ROOT" && pwd)"
mkdir -p "$WIKI_WORK"
WORK="$(cd "$WIKI_WORK" && pwd)"
MODEL="${WIKI_MODEL:-claude-sonnet-5-5}"
TURNS="${WIKI_MAX_TURNS:-150}"
BUDGET="${WIKI_MAX_BUDGET_USD:-2}"
CI_PY=(python3 -B "$SKILL/scripts/ci.py")

full=()
[ "${WIKI_FULL:-false}" = "true" ] && full=(--full)
rm -f "$WORK/result.json" "$WORK"/claude*.json "$WORK/claude.stderr" "$WORK/status.json"

if ! "${CI_PY[@]}" prepare "$MAP" --root "$ROOT" --work "$WORK" ${full[@]+"${full[@]}"}; then
  exit 1  # prepare wrote status.json with the reason
fi

stop() {  # $1 reason: leave a failed status.json, with the plan's ranges, and end the run
  python3 -c 'import json, sys
work, reason = sys.argv[1], sys.argv[2]
try:
    plan = json.load(open(work + "/prepare.json"))
except (OSError, ValueError):
    plan = {}
json.dump({"status": "failed", "reason": reason, "summary": "", "pages": [], "limitations": [],
           "ranges": plan.get("ranges", {}), "mode": plan.get("mode", "")}, open(work + "/status.json", "w"))' "$WORK" "$1"
  echo "status=failed reason=$1"
  exit 1
}

CLI_DIR=""
decision="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["decision"])' "$WORK/prepare.json")"
if [ "$decision" = "update" ]; then
  [ -n "${ANTHROPIC_API_KEY:-}" ] || stop "ANTHROPIC_API_KEY is not set"
  if ! command -v claude >/dev/null 2>&1; then
    if [ -z "${WIKI_CLAUDE_VERSION:-}" ]; then
      stop "claude is not installed and WIKI_CLAUDE_VERSION is unset"
    else
      # Into a temporary folder. Not globally: a self-hosted runner's job user cannot write npm's
      # global folder, and a failed global install used to go unnoticed. Not into the work
      # directory: callers upload it as the run log, and the CLI is hundreds of megabytes.
      CLI_DIR="$(mktemp -d)"
      npm install --silent --prefix "$CLI_DIR" "@anthropic-ai/claude-code@${WIKI_CLAUDE_VERSION}" >/dev/null 2>> "$WORK/claude.stderr"
      export PATH="$CLI_DIR/node_modules/.bin:$PATH"
      command -v claude >/dev/null 2>&1 || { rm -rf "$CLI_DIR"; stop "could not install Claude Code ${WIKI_CLAUDE_VERSION} (see claude.stderr)"; }
    fi
  fi
  prompt="You are running unattended in CI. Read ${SKILL}/ci.md and follow it exactly.
Skill directory: ${SKILL}
Workspace root (your working directory): ${ROOT}
Map directory: ${MAP}
Work directory: ${WORK} (read brief.md there; write result.json there)
Your tools are Read, Glob, Grep, Edit and Write. You can read only these four directories.
result.json does not exist yet: create it with Write."
  # A scrubbed environment and an empty home: no user settings, inherited session or other
  # secret reaches the model, so the permission rules below are the whole policy. The model has no
  # shell: prepare hands it the diff as a file and this script runs the structure check for it.
  # Paths in permission rules: a leading // is absolute. A Read rule also covers Glob and Grep, so
  # the model reads the workspace, the map, the skill and the work directory, and nothing else on
  # the runner. An Edit rule also covers Write.
  # --setting-sources user and --strict-mcp-config: the working directory is the workspace, and
  # without them a .claude/settings.json or .mcp.json found there would run its hooks and start its
  # servers with no prompt. That happens where the workspace root is itself a repo.
  CLEAN_HOME="$(mktemp -d)"
  CLAUDE_BIN="$(command -v claude)"
  share() { python3 -c 'import sys; print(round(float(sys.argv[1]) * float(sys.argv[2]), 2))' "$BUDGET" "$1"; }
  run_claude() {  # $1 prompt, $2 budget, $3 output file
    # No --bare: it sets CLAUDE_CODE_SIMPLE=1, which leaves only Bash, Read and Edit, so Glob, Grep and
    # Write would be missing. The empty home and these variables keep what --bare kept out.
    (cd "$ROOT" && env -i HOME="$CLEAN_HOME" PATH="$PATH" LANG="${LANG:-C.UTF-8}" TMPDIR="${TMPDIR:-/tmp}" \
      CLAUDE_CODE_DISABLE_CLAUDE_MDS=1 CLAUDE_CODE_DISABLE_AUTO_MEMORY=1 \
      ANTHROPIC_API_KEY="$ANTHROPIC_API_KEY" "$CLAUDE_BIN" -p "$1" \
      --model "$MODEL" --max-turns "$TURNS" --max-budget-usd "$2" \
      --output-format json --no-session-persistence --permission-mode dontAsk \
      --setting-sources user --strict-mcp-config \
      --add-dir "$SKILL" --add-dir "$WORK" \
      --tools "Read,Glob,Grep,Edit,Write" \
      --allowedTools "Read(/${ROOT}/**)" "Read(/${MAP}/**)" "Read(/${SKILL}/**)" "Read(/${WORK}/**)" \
        "Edit(/${MAP}/**)" "Edit(/${WORK}/result.json)" \
      --disallowedTools "Bash" "Agent" "WebFetch" "WebSearch" "Edit(//**/.git/**)" \
      < /dev/null > "$3" 2>> "$WORK/claude.stderr")
    echo "claude exit=$?"
  }
  # The spend cap covers the whole run: three quarters for the update, the rest for repairs.
  run_claude "$prompt" "$(share 0.75)" "$WORK/claude.json"

  # Up to two repair passes: structure errors left by the edits get a short, targeted follow-up.
  for pass in 1 2; do
    [ -f "$WORK/result.json" ] || break
    python3 -B "$SKILL/scripts/check.py" "$MAP" --root "$ROOT" --structure-only > "$WORK/check-after.txt" 2>&1 || true
    # Also an over-budget page the edit made longer: the model cannot count its own words.
    "${CI_PY[@]}" grown "$MAP" --root "$ROOT" --work "$WORK" >> "$WORK/check-after.txt" 2>&1 || true
    errors="$(grep '^ERROR' "$WORK/check-after.txt" | head -20)"
    [ -n "$errors" ] || break
    echo "structure or size check failed after the model run; repair pass $pass"
    repair="You are running unattended in CI and already updated the map in ${MAP} following ${SKILL}/ci.md.
The checks, which you cannot run yourself, now report:
${errors}
Fix only these inside the map, following the structure rules and the size rule in ci.md. Keep ${WORK}/result.json,
updating its pages and limitations if needed. Same rules as ci.md."
    run_claude "$repair" "$(share 0.125)" "$WORK/claude-repair-$pass.json"
  done
  rm -rf "$CLEAN_HOME" ${CLI_DIR:+"$CLI_DIR"}
fi

"${CI_PY[@]}" conclude "$MAP" --root "$ROOT" --work "$WORK"
