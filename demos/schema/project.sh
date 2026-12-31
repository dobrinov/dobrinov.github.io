#!/bin/sh
# Makes the sample project the schema film is shown on (schema's own example database, with a branch that changes it)
# and opens schema's viewer for it on port 5491.
#   sh demos/schema/project.sh [path to the schema command] && node ../landingpage/bin/landing.mjs capture demos/schema/shots.mjs
set -e
here=$(cd "$(dirname "$0")" && pwd); schema=${1:-schema}; from="$here/../../../schema/examples"; to="$here/_site/tasks"
[ -d "$to" ] && (cd "$to" && "$schema" stop --all >/dev/null 2>&1 || true)
rm -rf "$to"; mkdir -p "$to/db"; cd "$to"
export GIT_AUTHOR_NAME="Maya Chen" GIT_AUTHOR_EMAIL=maya@example.com GIT_COMMITTER_NAME="Maya Chen" GIT_COMMITTER_EMAIL=maya@example.com
git init -q -b main; cp "$from/structure.sql" db/; git add -A; git commit -qm "Schema so far"
git checkout -qb task-watchers; cp "$from/structure.next.sql" db/structure.sql; git commit -qam "Let people watch tasks"
"$schema" -d --no-open --port 5491
