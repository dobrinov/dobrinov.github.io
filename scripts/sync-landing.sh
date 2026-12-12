#!/bin/sh
# Copies the Landing library (https://github.com/dobrinov/landing) into public/tools/_landing/,
# where every tool's page under /tools/<tool>/ loads it from (showcase.js and showcase.css).
# Usage: scripts/sync-landing.sh [path to a checkout of landing]   (default: ../landingpage)
set -e
cd "$(dirname "$0")/.."
src="${1:-../landingpage}"
[ -f "$src/src/player.js" ] || { echo "No Landing checkout at $src" >&2; exit 1; }
rm -rf public/tools/_landing
mkdir -p public/tools/_landing
cp "$src"/src/*.js "$src"/src/*.css public/tools/_landing/
rev="$(git -C "$src" rev-parse --short HEAD 2>/dev/null || echo unknown)"
echo "Landing $rev, copied by scripts/sync-landing.sh. Do not edit here: change it in the landing repository and sync again." > public/tools/_landing/VERSION
echo "Synced Landing $rev into public/tools/_landing/"
