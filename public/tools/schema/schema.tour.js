// schema's landing page: a tour of a fake schema viewer, made with Landing.
// The screen copies the real viewer (docs/app in the schema repo) on its sample project: a task
// tracker's tables, laid out as an ER diagram. Tables sit at board pixels (--x, --y); the
// relation lines are drawn from those positions by drawEdges(), so a step that moves tables
// redraws them with a call step.
import { tour, ui, h, svg, icon } from '../_landing/index.js';

const REPO = 'https://github.com/dobrinov/schema';
const SITE = 'https://dobrinov.github.io/schema/';
const BREW = 'brew install dobrinov/tap/schema';
const LOGO = '<svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true"><defs><clipPath id="sc-logo-clip"><rect x="4" y="4" width="38" height="38" rx="10"/></clipPath></defs><rect width="64" height="64" rx="14" fill="#10141d"/><g transform="translate(32 32) scale(0.66) translate(-32 -32)"><rect x="4" y="4" width="38" height="38" rx="10" fill="#4f6bed"/><rect x="22" y="22" width="38" height="38" rx="10" fill="#3fb950"/><rect x="22" y="22" width="38" height="38" rx="10" fill="#2a8f9c" clip-path="url(#sc-logo-clip)"/></g></svg>';
const SVG_NS = 'http://www.w3.org/2000/svg';

// ——— The schema ———
// a column: [name, type, key, change]; key: PK, FK, UQ, IX; change: '+' added, '-' dropped, '~' changed (type is 'old → new')
const TABLES = {
  accounts: { cols: [['id', 'bigint', 'PK'], ['name', 'varchar'], ['slug', 'citext', 'UQ'], ['plan_id', 'bigint ?'], ['created_at', 'timestamp(6)'], ['updated_at', 'timestamp(6)']] },
  memberships: { cols: [['id', 'bigint', 'PK'], ['account_id', 'bigint', 'FK'], ['user_id', 'bigint', 'FK'], ['role', 'membership_role'], ['created_at', 'timestamp(6)']] },
  projects: { cols: [['id', 'bigint', 'PK'], ['account_id', 'bigint', 'FK'], ['owner_id', 'bigint', 'FK'], ['name', 'varchar'], ['archived_at', 'timestamp(6) ?'], ['created_at', 'timestamp(6)'], ['updated_at', 'timestamp(6)']] },
  users: { cols: [['id', 'bigint', 'PK'], ['email', 'citext', 'UQ'], ['name', 'varchar', null, '~'], ['encrypted_password', 'varchar'], ['reset_password_token', 'varchar ?', 'UQ'], ['last_sign_in_at', 'timestamp(6) ?'], ['time_zone', 'varchar'], ['locale', 'varchar(10)', null, '+'], ['avatar_url', 'text ?', null, '+'], ['created_at', 'timestamp(6)'], ['updated_at', 'timestamp(6)']] },
  tasks: { cols: [['id', 'bigint', 'PK'], ['project_id', 'bigint', 'FK'], ['assignee_id', 'bigint ?', 'FK'], ['reporter_id', 'bigint', 'FK'], ['title', 'varchar'], ['body', 'text ?'], ['status', 'task_status'], ['priority', 'int → smallint', null, '~'], ['estimate_minutes', 'int ?', null, '+'], ['due_on', 'date ?'], ['created_at', 'timestamp(6)'], ['updated_at', 'timestamp(6)']] },
  comments: { cols: [['id', 'bigint', 'PK'], ['task_id', 'bigint', 'FK'], ['author_id', 'bigint', 'FK'], ['parent_id', 'bigint ?', 'FK'], ['body', 'text'], ['edited_at', 'timestamp(6) ?', null, '-'], ['created_at', 'timestamp(6)']] },
  task_watchers: { change: 'new', cols: [['id', 'bigint', 'PK'], ['task_id', 'bigint', 'FK'], ['user_id', 'bigint', 'FK'], ['created_at', 'timestamp(6)']] },
  notifications: { change: 'dropped', cols: [['id', 'bigint', 'PK'], ['recipient_id', 'bigint', 'FK'], ['notifiable_type', 'varchar'], ['notifiable_id', 'bigint'], ['read_at', 'timestamp(6) ?'], ['created_at', 'timestamp(6)']] },
  task_labels: { change: 'design', cols: [['id', 'bigint', 'PK'], ['task_id', 'bigint', 'FK'], ['name', 'varchar'], ['color', 'varchar(7)']] },
};
// foreign keys: [table, column, referenced table]
const FKS = [
  ['projects', 'account_id', 'accounts'], ['projects', 'owner_id', 'users'],
  ['memberships', 'account_id', 'accounts'], ['memberships', 'user_id', 'users'],
  ['tasks', 'project_id', 'projects'], ['tasks', 'assignee_id', 'users'], ['tasks', 'reporter_id', 'users'],
  ['comments', 'task_id', 'tasks'], ['comments', 'author_id', 'users'],
  ['task_watchers', 'task_id', 'tasks'], ['task_watchers', 'user_id', 'users'],
  ['notifications', 'recipient_id', 'users'],
  ['task_labels', 'task_id', 'tasks'],
];

// Where each table sits, per layout. Tables not listed are hidden in that layout.
const LAYOUTS = {
  browse: { accounts: [40, 60], memberships: [40, 300], projects: [330, 40], users: [330, 300], tasks: [620, 130], comments: [910, 40], notifications: [910, 330] },
  focus: { projects: [180, 70], users: [180, 300], tasks: [500, 150], comments: [830, 120] },
  compare: { users: [130, 190], tasks: [480, 50], comments: [840, 40], task_watchers: [840, 300], notifications: [480, 430] },
  radial: { users: [470, 250], tasks: [840, 40], comments: [850, 400], task_watchers: [110, 50], notifications: [100, 420] },
  design: { users: [470, 250], tasks: [840, 40], comments: [850, 400], task_watchers: [110, 50], notifications: [100, 420], task_labels: [470, 20] },
};

function table(name) {
  const t = TABLES[name];
  const badge = t.change === 'new' ? 'NEW' : t.change === 'dropped' ? 'DROPPED' : t.change === 'design' ? 'NEW' : null;
  const changed = t.cols.filter((c) => c[3]).length;
  return h('div', { class: ['sc-table', t.change && 'is-' + t.change], id: 'sc-t-' + name, 'data-table': name, hidden: true },
    h('div', { class: 'sc-table-head' }, h('b', null, name),
      changed ? h('span', { class: 'sc-delta' }, '~' + changed) : null,
      badge ? h('span', { class: 'sc-badge' }, badge) : changed ? h('span', { class: 'sc-badge sc-badge-changed' }, 'CHANGED') : null),
    t.cols.map(([col, type, key, change]) => h('div', {
      class: ['sc-row', change && 'is-' + { '+': 'added', '-': 'dropped', '~': 'changed' }[change], /_at$/.test(col) && 'is-at'],
      'data-col': col,
    },
      h('span', { class: 'sc-key' }, key || (change === '+' ? '+' : change === '-' ? '−' : change === '~' ? '~' : '')),
      h('span', { class: 'sc-col' }, col),
      h('span', { class: 'sc-type' }, change === '~' && type.includes('→') ? [h('s', null, type.split(' → ')[0]), ' → ' + type.split(' → ')[1]] : type))));
}

// Puts the tables of a layout in place: a set step's worth of work, so slides stay replayable.
function layout(screen, name) {
  const pos = LAYOUTS[name];
  for (const el of screen.querySelectorAll('#sc-board > .sc-table')) {
    const p = pos[el.dataset.table];
    el.hidden = !p;
    if (p) { el.style.setProperty('--x', p[0]); el.style.setProperty('--y', p[1]); }
  }
}

// The relation lines, orthogonal, from each FK row to the referenced table's id row.
function drawEdges(screen) {
  const layer = screen.querySelector('#sc-edges');
  if (!layer) return;
  layer.replaceChildren();
  const box = (name) => {
    const el = screen.querySelector('#sc-t-' + name);
    if (!el || el.hidden) return null;
    return { el, x: Number(el.style.getPropertyValue('--x')), y: Number(el.style.getPropertyValue('--y')), w: el.offsetWidth };
  };
  const rowY = (b, col) => {
    const row = b.el.querySelector(`[data-col="${col}"]`);
    return b.y + (row && row.offsetParent ? row.offsetTop + row.offsetHeight / 2 : 13);
  };
  FKS.forEach(([from, col, to], k) => {
    const a = box(from), b = box(to);
    if (!a || !b) return;
    const y1 = rowY(a, col), y2 = rowY(b, 'id');
    let x1, x2, mid;
    if (a.x >= b.x + b.w) { x1 = a.x; x2 = b.x + b.w; mid = (x1 + x2) / 2 + ((k % 3) - 1) * 8; }
    else if (a.x + a.w <= b.x) { x1 = a.x + a.w; x2 = b.x; mid = (x1 + x2) / 2 + ((k % 3) - 1) * 8; }
    else { x1 = a.x + a.w; x2 = b.x + b.w; mid = Math.max(x1, x2) + 22 + (k % 3) * 8; }
    const r = Math.min(6, Math.abs(y2 - y1) / 2);
    const dy = y2 > y1 ? 1 : -1;
    const s1 = mid > x1 ? 1 : -1, s2 = x2 > mid ? 1 : -1;
    const d = Math.abs(y2 - y1) < 1
      ? `M${x1} ${y1} H${x2}`
      : `M${x1} ${y1} H${mid - s1 * r} Q${mid} ${y1} ${mid} ${y1 + dy * r} V${y2 - dy * r} Q${mid} ${y2} ${mid + s2 * r} ${y2} H${x2}`;
    const tone = [TABLES[from].change, TABLES[to].change].find(Boolean);
    const p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', d);
    p.setAttribute('class', 'sc-edge' + (tone ? ' is-' + tone : ''));
    layer.append(p);
    for (const [x, y] of [[x1, y1], [x2, y2]]) {
      const c = document.createElementNS(SVG_NS, 'circle');
      c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 2.6);
      c.setAttribute('class', 'sc-end' + (tone ? ' is-' + tone : ''));
      layer.append(c);
    }
  });
}

// Zoom to fit, as the real viewer does: the visible tables always fit the canvas, on any screen.
function fitBoard(screen) {
  const canvas = screen.querySelector('#sc-canvas'), board = screen.querySelector('#sc-board');
  if (!canvas || !board || !canvas.clientHeight) return;
  let w = 0, hh = 0;
  for (const el of board.querySelectorAll(':scope > .sc-table')) {
    if (el.hidden) continue;
    w = Math.max(w, Number(el.style.getPropertyValue('--x')) + el.offsetWidth);
    hh = Math.max(hh, Number(el.style.getPropertyValue('--y')) + el.offsetHeight);
  }
  if (!w) return;
  const k = Math.min(1, (canvas.clientWidth - 24) / (w + 24), (canvas.clientHeight - 24) / (hh + 24));
  board.style.transform = `scale(${k.toFixed(3)})`;
  const z = screen.querySelector('#sc-zoom-pct');
  if (z) z.textContent = Math.round(k * 100) + '%';
}

// a step: move to a layout, then redraw the lines once the tables have landed
const relayout = (name) => ({ screen, instant }) => {
  layout(screen, name);
  fitBoard(screen);
  if (instant) { drawEdges(screen); return; }
  screen.querySelector('#sc-canvas').classList.add('is-moving');
  return new Promise((r) => setTimeout(() => {
    drawEdges(screen);
    screen.querySelector('#sc-canvas').classList.remove('is-moving');
    r();
  }, 650));
};
const redraw = ({ screen }) => { fitBoard(screen); drawEdges(screen); };

// ——— The window ———

const listRow = (name, cols, rels, o = {}) => h('div', { class: ['sc-list-row', o.muted && 'is-muted'], id: o.id }, h('span', null, name), h('em', null, String(cols)), h('em', null, String(rels)));
const change = (name, delta, kind, label) => h('div', { class: 'sc-change' }, h('span', { class: 'sc-mono-muted' }, 'table'), h('span', { class: kind === 'dropped' ? 'sc-strike' : null }, name), h('em', null, delta), h('span', { class: 'sc-pill is-' + kind }, label));

function sidebar() {
  return h('aside', { class: 'sc-side lk-region', id: 'sc-side' },
    // Browse
    h('div', { class: 'sc-side-part', id: 'sc-side-browse' },
      h('div', { class: 'sc-side-h' }, h('b', null, 'Viewing'), h('span', null, 'working tree')),
      h('div', { class: 'sc-file' }, h('b', null, 'db/structure.sql'), h('span', null, '142 tables · 6 views · 11 enums')),
      h('div', { class: 'sc-find' }, 'Find a table…', h('em', null, '142')),
      h('div', { class: 'sc-group' }, h('span', null, '▾ public'), h('em', null, '137')),
      listRow('accounts', 6, 2), listRow('active_storage_blobs', 9, 2), listRow('api_keys', 7, 2), listRow('audit_events', 8, 1),
      listRow('comments', 7, 4), listRow('memberships', 5, 2), listRow('notifications', 6, 1), listRow('projects', 7, 3),
      listRow('schema_migrations', 1, 0, { muted: true }), listRow('tasks', 12, 7), listRow('users', 11, 8)),
    // Compare
    h('div', { class: 'sc-side-part', id: 'sc-side-compare', hidden: true },
      h('div', { class: 'sc-side-h is-mode' }, h('b', null, 'Comparing')),
      h('div', { class: 'sc-refs' }, h('div', null, h('span', null, 'base'), h('b', null, 'main')), h('div', null, h('span', null, 'compare'), h('b', null, 'HEAD'))),
      h('div', { class: 'sc-counts' }, h('span', { class: 'sc-pill is-new' }, '+1'), h('span', { class: 'sc-pill is-dropped' }, '−1'), h('span', { class: 'sc-pill is-changed' }, '~3'), 'tables'),
      h('div', { class: 'sc-side-h' }, h('b', null, 'Changes'), h('span', null, '5 tables')),
      change('task_watchers', '+4', 'new', 'NEW'), change('comments', '−1 · 1 idx', 'changed', 'CHANGED'),
      change('tasks', '~1 +1', 'changed', 'CHANGED'), change('users', '~1 +2', 'changed', 'CHANGED'), change('notifications', '−6', 'dropped', 'DROPPED')),
    // Design
    h('div', { class: 'sc-side-part', id: 'sc-side-design', hidden: true },
      h('div', { class: 'sc-side-h is-design' }, h('b', null, 'Designing'), h('span', null, 'task-labels')),
      h('div', { class: 'sc-intent' }, 'Let people label tasks, with a colour per label.'),
      h('div', { class: 'sc-side-h' }, h('b', null, 'Operations'), h('span', { id: 'sc-ops-count' }, '0')),
      h('ol', { class: 'sc-ops', id: 'sc-ops' },
        h('li', { id: 'sc-op-1', hidden: true }, 'create table ', h('b', null, 'task_labels')),
        h('li', { id: 'sc-op-2', hidden: true }, 'add FK ', h('b', null, 'task_id'), ' → tasks'),
        h('li', { id: 'sc-op-3', hidden: true }, 'add columns ', h('b', null, 'name, color'))),
      h('div', { class: 'sc-handoff', id: 'sc-handoff' },
        h('b', null, 'Hand off to an agent'), h('span', null, 'spec · SQL · JSON'),
        ui.button('Save to repo'), ui.button('Copy agent prompt', { variant: 'primary', id: 'sc-copy-prompt' }))));
}

function topbar() {
  return h('div', { class: 'sc-top lk-region', id: 'sc-top' },
    h('span', { class: 'sc-brand' }, svg(LOGO.replace('width="26" height="26"', 'width="22" height="22"')), 'schema'),
    h('span', { class: 'sc-doc' }, h('b', null, 'db/structure.sql'), h('span', { id: 'sc-doc-sub' }, 'working tree')),
    h('span', { class: 'sc-modes', id: 'sc-modes' },
      h('span', { class: 'is-on', id: 'sc-mode-browse' }, 'Browse'),
      h('span', { id: 'sc-mode-compare' }, 'Compare', h('em', null, '5')),
      h('span', { id: 'sc-mode-design' }, 'Design')),
    ui.spacer(),
    h('span', { class: 'sc-search' }, 'Search tables & columns', h('kbd', null, '/')),
    h('span', { class: 'sc-btn', id: 'sc-export' }, 'Export ▾'),
    h('span', { class: 'sc-icon' }, '◐'), h('span', { class: 'sc-icon' }, '?'));
}

function subbar() {
  return h('div', { class: 'sc-sub lk-region', id: 'sc-sub' },
    h('span', { class: 'sc-muted' }, 'Show'),
    h('span', { class: 'sc-show', id: 'sc-show' }, h('span', { class: 'sc-show-text', id: 'sc-show-text', 'data-placeholder': 'table or pattern, e.g. task*' })),
    h('span', { class: 'sc-chip', id: 'sc-hide-at', hidden: true }, 'hide *_at'),
    ui.spacer(),
    h('span', { class: 'sc-btn', id: 'sc-options' }, 'Options ▾'),
    h('span', { class: 'sc-btn sc-count', id: 'sc-count' }, h('b', null, '7'), ' of 142 tables'),
    h('span', { class: 'sc-btn', id: 'sc-display' }, 'Display · ', h('span', { id: 'sc-display-name' }, 'layered →'), ' ▾'));
}

const menu = (id, title, items, on, o = {}) => ui.popover([
  h('span', { class: 'sc-menu-h' }, title),
  items.map((it) => h('span', { class: ['sc-menu-item', it === on && 'is-on'], id: o.ids && o.ids[it] }, it)),
  o.extra || null,
], { id, hidden: true, top: o.top, right: o.right, width: o.width || 210 });

function app() {
  return h('div', { class: 'sc-app', id: 'sc-app' },
    topbar(),
    h('div', { class: 'sc-main' },
      sidebar(),
      h('div', { class: 'sc-stage' },
        subbar(),
        h('div', { class: 'sc-canvas', id: 'sc-canvas' },
          h('div', { class: 'sc-board', id: 'sc-board' },
            svg(`<svg class="sc-edges" id="sc-edges" xmlns="${SVG_NS}" width="1180" height="800" aria-hidden="true"></svg>`),
            Object.keys(TABLES).map(table)),
          h('div', { class: 'sc-tools' }, h('span', { class: 'is-on' }, '➤'), h('span', null, '✋'), h('span', null, '💬')),
          h('div', { class: 'sc-zoom' }, h('span', null, '−'), h('b', { id: 'sc-zoom-pct' }, '100%'), h('span', null, '+'))))),
    // overlays
    terminal(),
    menu('sc-display-menu', 'Layout', ['layered →', 'force', 'grid', 'circular', 'radial'], 'layered →', {
      top: 88, right: 16, ids: { radial: 'sc-layout-radial' },
      extra: [h('span', { class: 'sc-menu-h' }, 'Edges'), h('span', { class: 'sc-seg' }, h('span', { class: 'is-on' }, 'orthogonal'), h('span', null, 'curved'), h('span', null, 'straight'))],
    }),
    menu('sc-export-menu', 'Export', ['SVG', 'PNG', 'HTML, works offline', 'Markdown summary'], null, { top: 50, right: 70, width: 220 }),
    spec(),
    claude(),
    embed());
}

// One command: the terminal the tour starts in
const terminal = () => h('div', { class: 'sc-term-wrap', id: 'sc-term-wrap', hidden: true },
  h('div', { class: 'sc-term', id: 'sc-term' },
    h('div', { class: 'sc-term-bar' }, h('i'), h('i'), h('i'), h('span', null, '~/code/tasks')),
    h('div', { class: 'sc-term-body' },
      h('div', null, h('span', { class: 'sc-prompt' }, '$ '), h('span', { id: 'sc-term-cmd' }, '')),
      h('div', { class: 'sc-term-out', id: 'sc-term-out', hidden: true },
        h('div', null, 'schema 0.7.1 → ', h('u', null, 'http://127.0.0.1:5491/')),
        h('div', null, '  file     db/structure.sql'),
        h('div', null, '  compare  working tree → HEAD'),
        h('div', null, '  tables   142 (6 views, 11 enums)')))));

// Design: the spec an agent gets
const SPEC = `# Design: task-labels
Let people label tasks, with a colour per label.

## New table: task_labels
| column  | type       | notes          |
| id      | bigint     | primary key    |
| task_id | bigint     | → tasks.id     |
| name    | varchar    | not null       |
| color   | varchar(7) | e.g. #4f6bed   |

## Check
schema design check task-labels`;
const spec = () => ui.popover([
  h('div', { class: 'sc-spec-head' }, icon('file'), h('b', null, '.schema/designs/task-labels.md'), ui.spacer(), ui.badge('copied as a prompt', { tone: 'green' })),
  h('pre', { class: 'sc-spec' }, SPEC),
], { id: 'sc-spec', hidden: true, bottom: 70, left: 290, width: 470 });

// AI agents: Claude Code with the bundled skill
const claude = () => h('div', { class: 'sc-claude', id: 'sc-claude', hidden: true },
  h('div', { class: 'sc-term-bar' }, h('i'), h('i'), h('i'), h('span', null, 'claude · ~/code/tasks')),
  h('div', { class: 'sc-claude-body' },
    h('div', { class: 'sc-you' }, h('span', null, 'you ›'), h('span', { id: 'sc-claude-cmd' }, '')),
    h('div', { class: 'sc-claude-out', id: 'sc-claude-out', hidden: true },
      h('b', null, 'Schema changes (merge-base → working tree)'),
      h('div', { class: 'is-add' }, '+ task_watchers        new join table, 2 FKs'),
      h('div', { class: 'is-chg' }, '~ tasks.priority       integer → smallint'),
      h('div', { class: 'is-del' }, '− comments.edited_at   column dropped'),
      h('div', { class: 'is-del' }, '− index_comments_on_parent_id'),
      h('b', { id: 'sc-risks' }, 'Risks'),
      h('div', null, '• comments.parent_id FK no longer has an index'),
      h('div', null, '• dropping edited_at loses data – backfill first?'),
      h('div', { class: 'sc-link' }, 'Visual diff → ', h('u', null, 'http://127.0.0.1:5491/')))));

// Embed: a docs page with a diagram in it
const EMBED = `<script src="schema.embed.js"></script>
<div data-schema style="height:300px"
     data-config='{"focus":["orders"],"columns":"keys"}'>
  <script type="application/sql">
    CREATE TABLE users  (id bigint PRIMARY KEY);
    CREATE TABLE orders (id bigint PRIMARY KEY,
      user_id bigint REFERENCES users(id));
  </script>
</div>`;
const mini = (name, x, y, rows) => h('div', { class: 'sc-table sc-mini', style: { '--x': x, '--y': y } },
  h('div', { class: 'sc-table-head' }, h('b', null, name)),
  rows.map(([c, t, k]) => h('div', { class: 'sc-row' }, h('span', { class: 'sc-key' }, k || ''), h('span', { class: 'sc-col' }, c), h('span', { class: 'sc-type' }, t))));
const embed = () => h('div', { class: 'sc-embed', id: 'sc-embed', hidden: true },
  ui.browser({ url: 'docs.example.com/onboarding/data-model', class: 'sc-embed-browser' }, [
    h('div', { class: 'sc-doc-page' },
      h('div', { class: 'sc-doc-text' },
        h('span', { class: 'sc-doc-eyebrow' }, 'ONBOARDING · DATA MODEL'),
        h('span', { class: 'sc-doc-title' }, 'How orders work'),
        h('span', { class: 'sc-doc-p' }, 'Every order belongs to a user. The diagram below is live: drag the tables, click one for details.'),
        h('div', { class: 'sc-doc-diagram', id: 'sc-doc-diagram' },
          svg(`<svg class="sc-edges" xmlns="${SVG_NS}" width="520" height="200" aria-hidden="true"><path class="sc-edge" d="M200 62 H260 Q266 62 266 68 V96 Q266 102 272 102 H320"/><circle class="sc-end" cx="200" cy="62" r="2.6"/><circle class="sc-end" cx="320" cy="102" r="2.6"/></svg>`),
          mini('users', 40, 30, [['id', 'bigint', 'PK']]),
          mini('orders', 320, 70, [['id', 'bigint', 'PK'], ['user_id', 'bigint', 'FK']]))),
      h('div', { class: 'sc-doc-code', id: 'sc-doc-code' }, ui.code(EMBED))),
  ]));

function screen() {
  const vw = typeof innerWidth === 'number' ? innerWidth : 1440;
  // gutters either side of the window, where the tour's ‹ › buttons sit
  const el = ui.scaled(h('div', { class: 'sc-frame' }, app()), { width: vw < 700 ? 1180 : 1552, class: 'sc-scaled' });
  layout(el, 'browse');
  // the lines need the tables laid out and fitted, so draw them once the screen is on the page
  requestAnimationFrame(() => requestAnimationFrame(() => { fitBoard(el); drawEdges(el); }));
  return el;
}

// ——— The tour ———

export default function schemaTour(target) {
  return tour(target, {
    product: { name: 'schema', logo: LOGO },
    themes: ['light', 'dark'],
    screen,
    cta: { label: 'Install', icon: 'download' },
    intro: {
      badge: 'Rust · WebAssembly · Postgres · MySQL · SQLite · Rails',
      title: 'See your database schema. And how it changes.',
      body: 'schema turns a structure.sql or schema.rb into an interactive ER diagram, and shows every migration as a visual diff straight from git. Focus on the tables that matter, hide the noise, share it anywhere.',
      secondary: 'Install',
    },
    end: {
      name: 'Install', eyebrow: 'Get schema',
      title: 'One command, and your schema is a picture.',
      body: 'Install it with Homebrew on macOS or Linux, grab a binary for Windows, or try it in your browser first. Nothing is uploaded: the files never leave your machine.',
      actions: [
        { label: BREW, note: 'Copy', icon: 'code', primary: true, onClick: (e) => copy(e.currentTarget) },
        { label: 'Open the playground', href: SITE + 'app/', icon: 'spark' },
        { label: 'Binaries', note: 'macOS · Linux · Windows', href: REPO + '/releases/latest', icon: 'download' },
      ],
      facts: [
        { value: 'Postgres, MySQL, SQLite', label: 'pg_dump, mysqldump and SQLite schemas, and Rails schema.rb.' },
        { value: 'Rust → WebAssembly', label: 'One engine for the CLI, the browser viewer and the embed.' },
        { value: 'MIT', label: 'Open source. Runs locally; nothing is uploaded.' },
      ],
      steps: [
        { title: 'Install', body: BREW + '. Later, schema update. Or put a release binary on your PATH.' },
        { title: 'Run it in your app', body: 'schema in a repository with a structure.sql or schema.rb. Your browser opens on the diagram.' },
        { title: 'Teach your agent', body: 'schema skills install adds /schema-view, /schema-diff, /schema-inspect, /schema-embed and /schema-design for Claude Code.' },
      ],
      footnote: 'Everything git-related needs git on your PATH.',
      links: [
        { label: 'Examples', href: SITE + 'examples/' },
        { label: 'Changelog', href: REPO + '/blob/main/CHANGELOG.md' },
        { label: 'GitHub', href: REPO },
        { label: 'More tools', href: '../' },
      ],
    },
  })
    .slide({
      name: 'One command', color: '#4f6bed', focus: '#sc-term', delay: 200,
      title: 'One command',
      body: 'Point it at a schema file. A local server starts and your browser opens on the diagram. Run it again and the open instance is reused; it live-reloads when the file, the index or HEAD changes.',
    }, (s) => s
      .show('#sc-term-wrap')
      .wait(300)
      .type('#sc-term-cmd', 'schema db/structure.sql', { speed: 55 })
      .key('Enter')
      .show('#sc-term-out')
      .wait(1100)
      .hide('#sc-term-wrap')
      .wait(600)
      .note('#sc-t-tasks', { place: 'left', body: 'Your schema as a diagram, in your browser. Nothing is uploaded.' }))
    .slide({
      name: 'Focus', color: '#2a8f9c', focus: ['#sc-show', '#sc-board', '#sc-count'],
      title: 'Focus on the part you care about',
      body: 'Rails apps grow to hundreds of tables. Type a table name to see just it and its neighbours, include or exclude with globs, hide *_at columns everywhere, or collapse tables to keys only.',
    }, (s) => s
      .click('#sc-show')
      .type('#sc-show-text', 'tasks', { speed: 90 })
      .call(relayout('focus'))
      .set('#sc-count', { text: '4 of 142 tables' })
      .note('#sc-t-tasks', { place: 'bottom', body: 'tasks and the tables it touches. The other 138 step aside.', ms: 2200 })
      .unnote()
      .click('#sc-options')
      .show('#sc-hide-at')
      .set('#sc-board', { add: 'hide-at' })
      .call(redraw)
      .note('#sc-hide-at', { place: 'bottom', body: 'Timestamps hidden everywhere.' }))
    .slide({
      name: 'Git diff', color: '#3fb950', focus: ['#sc-board', '#sc-side-compare'],
      title: 'Every migration as a visual diff',
      body: 'Compare the working tree, staged changes, commits, branches or tags with familiar git ref syntax. Added tables are green, drops are red and dashed, and changed columns show int → smallint.',
    }, (s) => s
      .set('#sc-show-text', { text: '' }).hide('#sc-hide-at').set('#sc-board', { remove: 'hide-at' })
      .click('#sc-mode-compare')
      .set('#sc-mode-browse', { remove: 'is-on' }).set('#sc-mode-compare', { add: 'is-on' })
      .set('#sc-app', { add: 'is-compare' })
      .set('#sc-doc-sub', { text: 'main...HEAD' })
      .hide('#sc-side-browse').show('#sc-side-compare')
      .set('#sc-count', { text: '5 of 142 tables' })
      .call(relayout('compare'))
      .wait(300)
      .note('#sc-t-task_watchers', { place: 'left', body: 'A new table, in green.', ms: 1800 })
      .unnote()
      .note('#sc-t-notifications', { place: 'right', body: 'A dropped one: red and dashed.', ms: 1800 })
      .unnote()
      .note('#sc-t-tasks [data-col="priority"]', { place: 'right', body: 'A changed column: int → smallint.' }))
    .slide({
      name: 'Layouts', color: '#a855f7', focus: ['#sc-board', '#sc-display-menu'],
      title: 'Five layouts, three edge styles',
      body: 'Layered in any direction, force-directed, grid, circular and radial. Orthogonal edges get their own lanes and hops at crossings, anchored to the columns, with crow’s-foot cardinality. Curved and straight too.',
    }, (s) => s
      .click('#sc-display')
      .show('#sc-display-menu').wait(500)
      .click('#sc-layout-radial')
      .hide('#sc-display-menu')
      .set('#sc-display-name', { text: 'radial' })
      .call(relayout('radial'))
      .note('#sc-t-users', { place: 'top', body: 'Radial: the most connected table in the middle.' }))
    .slide({
      name: 'Design', color: '#d97706', focus: ['#sc-board', '#sc-side-design', '#sc-spec'],
      title: 'Design, then hand off',
      body: 'Sketch new tables and changes on top of your real schema, see them as a diff, and export a spec an agent turns into migrations. schema design check verifies the result.',
    }, (s) => s
      .click('#sc-mode-design')
      .set('#sc-mode-compare', { remove: 'is-on' }).set('#sc-mode-design', { add: 'is-on' })
      .set('#sc-app', { remove: 'is-compare', add: 'is-design' })
      .hide('#sc-side-compare').show('#sc-side-design')
      .call(relayout('design'))
      .show('#sc-op-1').set('#sc-ops-count', { text: '1' })
      .wait(300)
      .show('#sc-op-2').set('#sc-ops-count', { text: '2' })
      .show('#sc-op-3').set('#sc-ops-count', { text: '3' })
      .note('#sc-t-task_labels', { place: 'right', body: 'Sketched on top of the real schema, shown as a diff.', ms: 2000 })
      .unnote()
      .click('#sc-copy-prompt')
      .show('#sc-spec').wait(400)
      .note('#sc-spec', { place: 'right', body: 'The spec and the steps, ready to paste into any agent.' }))
    .slide({
      name: 'AI agents', color: '#18181b', focus: ['#sc-claude'],
      title: 'Made for AI agents',
      body: 'Install the bundled skills and Claude Code knows how to use schema: open focused diagrams, review migrations and flag risky changes, answer schema questions without reading a 10k-line dump, and write docs with diagrams in them.',
    }, (s) => s
      .hide('#sc-spec')
      .show('#sc-claude').wait(400)
      .type('#sc-claude-cmd', '/schema-diff main...HEAD', { speed: 55 })
      .key('Enter')
      .show('#sc-claude-out').wait(800)
      .note('#sc-risks', { place: 'right', body: 'It flags what could hurt in production.' }))
    .slide({
      name: 'Embed', color: '#0ea5e9', focus: ['#sc-embed', '#sc-export-menu'],
      title: 'Share it anywhere',
      body: 'One script tag gives any HTML page an interactive diagram: design docs, onboarding pages, generated reports. Everything renders client-side from SQL. Or export SVG, PNG, or a self-contained HTML page that works offline.',
    }, (s) => s
      .hide('#sc-claude')
      .show('#sc-embed').wait(500)
      .note('#sc-doc-code', { place: 'left', body: 'One script tag and your SQL.', ms: 2000 })
      .unnote()
      .note('#sc-doc-diagram', { place: 'bottom', body: 'A live diagram in your own page.', ms: 2000 })
      .unnote()
      .hide('#sc-embed')
      .click('#sc-export')
      .show('#sc-export-menu')
      .note('#sc-export-menu', { place: 'left', body: 'Or export a file. The HTML one works offline.' }));
}

function copy(btn) {
  const done = () => { const n = btn.querySelector('.lt-end-note'); if (n) { n.textContent = 'Copied'; setTimeout(() => { n.textContent = 'Copy'; }, 1600); } };
  if (navigator.clipboard) navigator.clipboard.writeText(BREW).then(done, () => {}); else done();
}
