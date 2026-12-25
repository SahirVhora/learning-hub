#!/usr/bin/env bash
set -euo pipefail

output="${1:-_site}"
case "$output" in
  ""|/|.)
    echo "Refusing unsafe artifact path: $output" >&2
    exit 1
    ;;
esac

rm -rf "$output"
mkdir -p "$output"

cp index.html styles.css app.js manifest.json sw.js favicon.svg icon.svg apple-touch-icon.png icon-192.png icon-512.png "$output/"
cp -R data lib "$output/"
printf '' > "$output/.nojekyll"

for forbidden in tests scripts .github README.md LICENSE package.json playwright.config.js test-results playwright-report; do
  if [ -e "$output/$forbidden" ]; then
    echo "Forbidden path in Pages artifact: $forbidden" >&2
    exit 1
  fi
done
