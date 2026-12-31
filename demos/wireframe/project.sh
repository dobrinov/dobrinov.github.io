#!/bin/sh
# Runs two copies of Wireframe's own example prototype, on ports 5521 and 5522: as it is, and with the change the
# film's comment asks for (a "Waiting" column). They need the wireframe repository next to this one.
#   sh demos/wireframe/project.sh && node ../landingpage/bin/landing.mjs capture demos/wireframe/shots.mjs; sh demos/wireframe/project.sh stop
set -e
here=$(cd "$(dirname "$0")" && pwd); kit="$here/../../../wireframe"; site="$here/_site"
[ -f "$site/pids" ] && kill $(cat "$site/pids") 2>/dev/null || true
[ "$1" = stop ] && exit 0
rm -rf "$site"; mkdir -p "$site/before" "$site/after"
for v in before after; do cp -R "$kit/examples/expense-approvals" "$site/$v/"; echo '{"headless": false, "telemetry": false, "updateCheck": false}' > "$site/$v/expense-approvals/.wireframe/config.json"; done
node - "$site/after/expense-approvals/screens/approvals.html" <<'JS'
const fs = require('fs'), file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
const swap = (a, b) => { if (!s.includes(a)) throw new Error(`approvals.html has no ${a}`); s = s.replace(a, b); };
swap('<th>Date</th>', '<th>Date</th><th>Waiting</th>');
swap('${wf.format.shortDate(e.date)}</td>', '${wf.format.shortDate(e.date)}</td><td data-sort="${e.date}">${waiting(e)}</td>');
swap("const ui = { tab: 'Waiting' };", "const ui = { tab: 'Waiting' };\nconst waiting = (e) => { const n = Math.max(0, Math.round((Date.now() - new Date(e.date)) / 864e5)); return n === 1 ? '1 day' : `${n} days`; };");
fs.writeFileSync(file, s);
JS
export WF_NO_TELEMETRY=1 WF_NO_UPDATE_CHECK=1
: > "$site/pids"; port=5521
for v in before after; do node "$kit/bin/wf.js" serve "$site/$v/expense-approvals" --port "$port" > "$site/$v.log" 2>&1 & echo $! >> "$site/pids"; port=$((port + 1)); done
sleep 1; cat "$site"/*.log
