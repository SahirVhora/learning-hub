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

cp index.html suite-pack.html styles.css suite-shell.css app.js suite-shell.js manifest.json sw.js favicon.svg icon.svg apple-touch-icon.png icon-192.png icon-512.png "$output/"
cp -R data lib "$output/"

mkdir -p "$output/word-workout" "$output/worksheets" "$output/year4"
cp word-workout/index.html word-workout/styles.css word-workout/app.js word-workout/favicon.svg "$output/word-workout/"
cp -R word-workout/data word-workout/lib "$output/word-workout/"

cp worksheets/index.html worksheets/quiz.html worksheets/manifest.json worksheets/preview.svg worksheets/sw.js "$output/worksheets/"
cp -R worksheets/data "$output/worksheets/"

cp year4/index.html year4/favicon.png year4/favicon.svg year4/social-preview.png "$output/year4/"
cp -R year4/data "$output/year4/"

printf '' > "$output/.nojekyll"

for forbidden in tests scripts .github README.md LICENSE package.json playwright.config.js test-results playwright-report; do
  if [ -e "$output/$forbidden" ]; then
    echo "Forbidden path in Pages artifact: $forbidden" >&2
    exit 1
  fi
done

for sub in word-workout worksheets year4; do
  for forbidden in .venv README.md scripts scrape_papers.py package.json package-lock.json LICENSE CLAUDE.md CONTRIBUTING.md SECURITY.md __pycache__; do
    if [ -e "$output/$sub/$forbidden" ]; then
      echo "Forbidden path in Pages artifact: $sub/$forbidden" >&2
      exit 1
    fi
  done
done
