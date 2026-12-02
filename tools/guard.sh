#!/usr/bin/env bash
# Deterministic scope and test-integrity check.
# Usage:
#   tools/guard.sh [--baseline <file>] <workspace> <base-branch> <ticket.md>
#   tools/guard.sh --snapshot <workspace> <out-file>
#
# Fails (exit 1) on:
# - a file outside the ticket "## Allow" globs (* stays in one directory; ** crosses directories)
# - an empty "## Allow" list when files changed
# - a pre-existing baseline file outside "## Allow" that was modified or reverted (Direct Execution)
# - deleted test files matching TEST_PATH_RE
# - skip/only/todo markers added in modified or newly created (untracked) test files
# - fewer assertion lines than the base across test files
# - any commit on the branch above the base (subagents must not commit; run guard before the router commits)
# Patterns come from tools/workflow.conf.
set -f
. "$(cd "$(dirname "$0")" && pwd)/workflow.conf"

declare -A cur_hash=()

# Batch-hash paths in one `git hash-object --stdin-paths` call (avoids per-file forks on Windows).
compute_hashes() {
  local exist_list=""
  local f
  for f in "$@"; do
    [ -z "$f" ] && continue
    [ "${cur_hash[$f]+set}" = "set" ] && continue
    if [ -e "$f" ] || [ -L "$f" ]; then
      exist_list="${exist_list}${f}"$'\n'
    else
      cur_hash["$f"]="DELETED"
    fi
  done
  if [ -n "$exist_list" ]; then
    local -a files_arr=()
    local -a hashes_arr=()
    while IFS= read -r f; do
      [ -z "$f" ] && continue
      files_arr+=("$f")
    done <<< "$exist_list"
    while IFS= read -r h; do
      hashes_arr+=("${h%$'\r'}")
    done < <(printf '%s' "$exist_list" | git hash-object --stdin-paths 2>/dev/null || true)
    local i
    for ((i=0; i<${#files_arr[@]}; i++)); do
      cur_hash["${files_arr[$i]}"]="${hashes_arr[$i]:-UNHASHABLE}"
    done
  fi
}

abs_path() {
  local p="$1"
  local dir
  dir="$(dirname "$p")"
  mkdir -p "$dir"
  printf '%s/%s\n' "$(cd "$dir" && pwd)" "$(basename "$p")"
}

# Snapshot mode: record current dirty (tracked + untracked) files and their hashes for Direct Execution.
if [ "${1:-}" = "--snapshot" ]; then
  WS="${2:?workspace required for --snapshot}"
  OUT="${3:?output file required for --snapshot}"
  OUT="$(abs_path "$OUT")"
  cd "$WS"
  : > "$OUT"
  snap_files=()
  while IFS= read -r f; do
    [ -z "$f" ] && continue
    snap_files+=("$f")
  done < <({
    git diff --name-only HEAD 2>/dev/null || true
    git ls-files --others --exclude-standard 2>/dev/null || true
  } | sort -u)
  if [ "${#snap_files[@]}" -gt 0 ]; then
    compute_hashes "${snap_files[@]}"
    for f in "${snap_files[@]}"; do
      printf '%s\t%s\n' "${cur_hash[$f]}" "$f" >> "$OUT"
    done
  fi
  echo "guard snapshot: ${#snap_files[@]} dirty file(s) recorded -> $OUT"
  exit 0
fi

BASELINE=""
if [ "${1:-}" = "--baseline" ]; then
  BASELINE="${2:?baseline file required after --baseline}"
  if [ ! -f "$BASELINE" ]; then
    echo "guard.sh: baseline file not found: $BASELINE" >&2
    exit 2
  fi
  BASELINE="$(cd "$(dirname "$BASELINE")" && pwd)/$(basename "$BASELINE")"
  shift 2
fi

if [ "$#" -lt 3 ]; then
  echo "usage: guard.sh [--baseline <file>] <workspace> <base-branch> <ticket.md>" >&2
  echo "       guard.sh --snapshot <workspace> <out-file>" >&2
  exit 2
fi

WT="$1"; BASE="$2"; T="$3"
T="$(cd "$(dirname "$T")" && pwd)/$(basename "$T")"   # absolute: we cd into the workspace below
cd "$WT"
MB="$(git merge-base "$BASE" HEAD)"
allow="$(tr -d '\r' < "$T" | awk '/^## Allow/{f=1;next} /^## /{f=0} f && /^- `/{sub(/^- `/,"");sub(/`.*$/,"");print}')"

# Convert each Allow glob to a POSIX ERE (* = non-slash, **/ = optional subdirs, ** = any, ? = single non-slash).
allow_res="$(printf '%s\n' "$allow" | awk '
  NF == 0 { next }
  {
    g = $0
    sub(/^\.\//, "", g)
    n = length(g)
    out = "^"
    i = 1
    while (i <= n) {
      c = substr(g, i, 1)
      if (c == "*") {
        if (substr(g, i + 1, 1) == "*") {
          if (substr(g, i + 2, 1) == "/") {
            out = out "(.*/)?"
            i += 3
          } else {
            out = out ".*"
            i += 2
          }
        } else {
          out = out "[^/]*"
          i += 1
        }
      } else if (c == "?") {
        out = out "[^/]"
        i += 1
      } else if (index(".+^$()|[]{}\\", c) > 0) {
        out = out "\\" c
        i += 1
      } else {
        out = out c
        i += 1
      }
    }
    print out "$"
  }
')"

is_allowed() {
  local f="$1"
  local re
  while IFS= read -r re; do
    [ -z "$re" ] && continue
    if printf '%s\n' "$f" | grep -Eq "$re"; then return 0; fi
  done <<< "$allow_res"
  return 1
}

# Load baseline hashes when --baseline is provided (Direct Execution on a dirty working tree).
declare -A base_hash=()
base_files=()
if [ -n "$BASELINE" ]; then
  while IFS=$'\t' read -r h f; do
    [ -z "$f" ] && continue
    f="${f%$'\r'}"
    h="${h%$'\r'}"
    base_hash["$f"]="$h"
    base_files+=("$f")
  done < "$BASELINE"
  if [ "${#base_files[@]}" -gt 0 ]; then
    compute_hashes "${base_files[@]}"
  fi
fi

is_untouched_baseline() {
  local f="$1"
  [ -n "$BASELINE" ] || return 1
  [ "${base_hash[$f]+set}" = "set" ] || return 1
  [ "${cur_hash[$f]:-}" = "${base_hash[$f]}" ]
}

fail=0
raw_untracked="$(git ls-files --others --exclude-standard)"
raw_tracked="$(git diff --name-only "$MB")"

# Filter out pre-existing baseline files whose content hash did not change during this ticket.
untracked=""
while IFS= read -r f; do
  [ -z "$f" ] && continue
  if is_untouched_baseline "$f"; then continue; fi
  untracked="${untracked}${f}"$'\n'
done <<< "$raw_untracked"

tracked_changed=""
while IFS= read -r f; do
  [ -z "$f" ] && continue
  if is_untouched_baseline "$f"; then continue; fi
  tracked_changed="${tracked_changed}${f}"$'\n'
done <<< "$raw_tracked"

# Detect if a pre-existing baseline file outside Allow was reverted or modified.
if [ -n "$BASELINE" ]; then
  for f in "${base_files[@]}"; do
    h="${base_hash[$f]}"
    if [ "${cur_hash[$f]:-}" != "$h" ] && ! is_allowed "$f"; then
      echo "BASELINE-MODIFIED: $f (pre-existing dirty file altered or reverted outside Allow)"
      fail=1
    fi
  done
fi

changed="$( { printf '%s' "$tracked_changed"; printf '%s' "$untracked"; } | sort -u)"

if [ -n "$changed" ] && [ -z "$allow_res" ]; then
  echo "NO-ALLOW-LIST: ticket has no ## Allow globs"
  fail=1
fi

while IFS= read -r f; do
  [ -z "$f" ] && continue
  if ! is_allowed "$f"; then echo "OUT-OF-SCOPE: $f"; fail=1; fi
done <<< "$changed"

while IFS= read -r f; do
  [ -z "$f" ] && continue
  if is_untouched_baseline "$f"; then continue; fi
  printf '%s\n' "$f" | grep -Eq "$TEST_PATH_RE" && { echo "TEST-DELETED: $f"; fail=1; }
done <<< "$(git diff --diff-filter=D --name-only "$MB")"

# Inspect only files matching TEST_PATH_RE for SKIP_RE and ASSERT_RE.
test_diff_files=()
while IFS= read -r f; do
  [ -z "$f" ] && continue
  if printf '%s\n' "$f" | grep -Eq "$TEST_PATH_RE"; then
    test_diff_files+=("$f")
  fi
done <<< "$tracked_changed"

d=""
if [ "${#test_diff_files[@]}" -gt 0 ]; then
  d="$(git diff -U0 "$MB" -- "${test_diff_files[@]}")"
fi

skip_hit=0
if [ -n "$d" ] && printf '%s\n' "$d" | grep -E '^\+' | grep -Ev '^\+\+\+ ' | sed 's/^+//' | grep -Eq "$SKIP_RE"; then
  skip_hit=1
fi

# Also scan newly created (untracked) test files for skip markers and assertion additions.
add_untracked=0
while IFS= read -r f; do
  [ -z "$f" ] && continue
  if printf '%s\n' "$f" | grep -Eq "$TEST_PATH_RE" && [ -f "$f" ]; then
    if grep -Eq "$SKIP_RE" "$f"; then
      skip_hit=1
    fi
    c="$(grep -Ec "$ASSERT_RE" "$f" || true)"
    add_untracked=$((add_untracked + c))
  fi
done <<< "$untracked"

if [ "$skip_hit" = 1 ]; then
  echo "TEST-WEAKENED: skip/only/todo marker added"
  fail=1
fi

rem=0
add_diff=0
if [ -n "$d" ]; then
  rem="$(printf '%s\n' "$d" | grep -E '^-' | grep -Ev '^--- ' | sed 's/^-//' | grep -Ec "$ASSERT_RE" || true)"
  add_diff="$(printf '%s\n' "$d" | grep -E '^\+' | grep -Ev '^\+\+\+ ' | sed 's/^+//' | grep -Ec "$ASSERT_RE" || true)"
fi
add=$((add_diff + add_untracked))
if [ "$rem" -gt "$add" ]; then
  echo "ASSERTIONS-REDUCED: removed $rem assertion lines, added $add"
  fail=1
fi

n="$(git rev-list --count "$MB"..HEAD)"
if [ "$n" -gt 0 ]; then echo "COMMITTED: $n commit(s) above base; subagents must not commit"; fail=1; fi
[ "$fail" = 0 ] && echo "guard: OK"
exit "$fail"
