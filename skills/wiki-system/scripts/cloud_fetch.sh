#!/usr/bin/env bash
# Download wiki-system at a release into DEST, for a cloud session that cannot clone the agent-skills repo.
# Only raw.githubusercontent.com is needed. Usage: cloud_fetch.sh <dest> [stable|vN]
#
# The release number is read from the moving tag (stable), then every file is fetched from the fixed tag
# wiki-system/vN, so a release made during the download cannot mix two versions.
set -euo pipefail
# Everything runs inside main, so a download cut short never runs half a script.
main() {
dest="${1:?usage: cloud_fetch.sh <dest> [stable|vN]}"
want="${2:-stable}"
repo="https://raw.githubusercontent.com/Simas-Zurauskas/agent-skills"
get() { curl -fsSL --retry 3 --retry-delay 2 --max-time 60 "$1"; }

case "$want" in
  stable) n="$(get "$repo/refs/tags/wiki-system/stable/skills/wiki-system/VERSION" | tr -d '[:space:]')" ;;
  v[0-9]*) n="${want#v}" ;;
  *) echo "release must be stable or vN" >&2; exit 2 ;;
esac
case "$n" in ''|*[!0-9]*) echo "could not read the release number" >&2; exit 1 ;; esac
base="$repo/refs/tags/wiki-system/v$n/skills/wiki-system"

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
get "$base/MANIFEST" > "$tmp/MANIFEST"
count=0
while IFS= read -r file; do
  [ -n "$file" ] || continue
  case "$file" in /*|*..*|*[!A-Za-z0-9._/-]*) echo "refusing manifest entry: $file" >&2; exit 1 ;; esac
  mkdir -p "$tmp/$(dirname "$file")"
  get "$base/$file" > "$tmp/$file"
  count=$((count + 1))
done < "$tmp/MANIFEST"
[ "$(tr -d '[:space:]' < "$tmp/VERSION")" = "$n" ] || { echo "VERSION in the download is not $n" >&2; exit 1; }
chmod +x "$tmp"/scripts/*.sh "$tmp"/scripts/*.py

rm -rf "$dest"
mkdir -p "$(dirname "$dest")"
cp -R "$tmp" "$dest"
echo "wiki-system v$n: $count files in $dest"
}
main "$@"
