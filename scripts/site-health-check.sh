#!/usr/bin/env bash
set -Eeuo pipefail

MAIN_BASE="${ADRIATEC_MAIN_URL:-https://adriatec.me}"
WEB_BASE="${ADRIATEC_WEB_URL:-https://web.adriatec.me}"

checks=(
  "Main homepage|${MAIN_BASE%/}/"
  "Main catalogue|${MAIN_BASE%/}/catalog.html"
  "Main catalogue CSS|${MAIN_BASE%/}/catalogs.css?v=20261207-1"
  "Web Studio English|${WEB_BASE%/}/en/"
  "Web Studio Montenegrin|${WEB_BASE%/}/me/"
  "Web Studio Turkish|${WEB_BASE%/}/tr/"
  "Web Studio service page|${WEB_BASE%/}/en/services/website-design.html"
  "Web Studio service CSS|${WEB_BASE%/}/service-pages.css"
)

tmp_dir="$(mktemp -d)"
trap 'rm -rf "$tmp_dir"' EXIT
pids=()

check_one() {
  local index="$1"
  local item="${checks[$index]}"
  local name="${item%%|*}"
  local url="${item#*|}"
  local code
  code="$(curl --silent --show-error --location --connect-timeout 6 --max-time 15 --output /dev/null --write-out '%{http_code}' "$url" 2>/dev/null || true)"
  printf '%s|%s|%s\n' "$name" "${code:-ERR}" "$url" > "$tmp_dir/$index"
}

for i in "${!checks[@]}"; do
  check_one "$i" &
  pids+=("$!")
done

for pid in "${pids[@]}"; do
  wait "$pid" || true
done

failures=0
printf '%-32s %-6s %s\n' "CHECK" "HTTP" "URL"
printf '%-32s %-6s %s\n' "--------------------------------" "------" "----------------------------------------------"

for i in "${!checks[@]}"; do
  if [[ ! -f "$tmp_dir/$i" ]]; then
    printf '%-32s %-6s %s\n' "${checks[$i]%%|*}" "ERR" "${checks[$i]#*|}"
    failures=$((failures + 1))
    continue
  fi
  IFS='|' read -r name code url < "$tmp_dir/$i"
  printf '%-32s %-6s %s\n' "$name" "$code" "$url"
  [[ "$code" == "200" ]] || failures=$((failures + 1))
done

printf '\n'
if (( failures > 0 )); then
  printf 'Health check failed: %d of %d endpoint(s) did not return HTTP 200.\n' "$failures" "${#checks[@]}" >&2
  exit 1
fi
printf 'All %d endpoints returned HTTP 200.\n' "${#checks[@]}"