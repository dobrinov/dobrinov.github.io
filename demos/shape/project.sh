#!/bin/sh
# Opens the boards of the film on /tools/shape/ in Shape's own editor, on port 5541.
#   sh demos/shape/project.sh && node ../landingpage/bin/landing.mjs capture demos/shape/shots.mjs; sh demos/shape/project.sh stop
set -e
here=$(cd "$(dirname "$0")" && pwd); site="$here/_site"
[ -f "$site/pid" ] && kill "$(cat "$site/pid")" 2>/dev/null || true
[ "$1" = stop ] && exit 0
rm -rf "$site"; mkdir -p "$site/boards"; cp "$here"/boards/*.shape "$site/boards/"; cd "$site/boards"
git init -q -b main; git config user.name "Maya Chen"; git config user.email maya@example.com; git add -A; git commit -qm "The tool library's board"
SHAPE_NO_LOG=1 "${SHAPE:-shape}" board.shape --no-open --port 5541 --ai "sh $here/ai.sh" > "$site/log" 2>&1 & echo $! > "$site/pid"
sleep 1; cat "$site/log"
