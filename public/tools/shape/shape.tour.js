// Shape's landing page: a tour of a fake Shape editor, made with Landing.
// The board on screen is Shape's own board (site/hero.shape and site/tour/*.shape in the shape repo):
// a mindmap, a kanban, a timeline, a gantt chart, a decision record, a risk matrix and two phone
// screens, laid out on one canvas at full size (1440 wide) and scaled to fit.
import { tour, ui, h, svg } from '../_landing/index.js';

const REPO = 'https://github.com/dobrinov/shape';
const SITE = 'https://dobrinov.github.io/shape/';
const LOGO = '<svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#10141d"/><g transform="translate(14.5 10.5) scale(0.41)"><g stroke-linejoin="round" stroke-width="9"><polygon points="0.8,54 51.6,36 84.6,46 32.2,67.7" fill="#2a9ba3" stroke="#2a9ba3"/><polygon points="0,29.8 76.6,0 79.8,21.8 0.8,54" fill="#4a6cff" stroke="#4a6cff"/><polygon points="5.6,78.2 84.6,46 85.4,70.1 8.9,100" fill="#45c75b" stroke="#45c75b"/></g></g></svg>';

const ICONS = {
  undo: '<path d="M5 4L2 7l3 3M2 7h7a4 4 0 0 1 0 8H7" stroke-linecap="round" stroke-linejoin="round"/>',
  redo: '<path d="M11 4l3 3-3 3M14 7H7a4 4 0 0 0 0 8h2" stroke-linecap="round" stroke-linejoin="round"/>',
  board: '<path d="M3 4h10M3 8h7M3 12h9" stroke-linecap="round"/>',
  present: '<rect x="2" y="3" width="12" height="8" rx="1.2"/><path d="M8 11v3M5.5 14h5" stroke-linecap="round"/>',
  contrast: '<circle cx="8" cy="8" r="5.5"/><path d="M8 2.5a5.5 5.5 0 0 1 0 11z" fill="currentColor"/>',
  pointer: '<path d="M4 2.5l8 5.2-3.6.8L10.5 13l-1.8.8-2-4.4L4 12z" fill="currentColor" stroke-linejoin="round"/>',
  hand: '<path d="M5.5 8V4a1 1 0 0 1 2 0v3.5M7.5 7V3a1 1 0 0 1 2 0v4M9.5 7V4a1 1 0 0 1 2 0v5.5a4 4 0 0 1-4 4H7a3.5 3.5 0 0 1-3-1.7L2.6 9.4a1 1 0 0 1 1.6-1.2L5.5 10" stroke-linecap="round" stroke-linejoin="round"/>',
  rect: '<rect x="2.5" y="4" width="11" height="8" rx="1.5"/>',
  sticky: '<path d="M3 3h10v6l-4 4H3z M9 13V9h4" stroke-linejoin="round"/>',
  arrow: '<path d="M3 13L13 3M7 3h6v6" stroke-linecap="round" stroke-linejoin="round"/>',
  blocks: '<rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1"/><rect x="9" y="9" width="4.5" height="4.5" rx="1"/>',
  comment: '<path d="M2.5 3.5h11v7.5H7l-3 2.5V11H2.5z" stroke-linejoin="round"/>',
  spark: '<path d="M8 1.5l1.6 4.9L14.5 8l-4.9 1.6L8 14.5l-1.6-4.9L1.5 8l4.9-1.6z" fill="currentColor" stroke="none"/>',
  caret: '<path d="M4.5 6.5L8 10l3.5-3.5" stroke-linecap="round" stroke-linejoin="round"/>',
  copy: '<rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M3 10.5V3.5A1 1 0 0 1 4 2.5h7" stroke-linecap="round"/>',
};
const ic = (name, size = 16) => svg(`<svg class="sh-ic" viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${ICONS[name]}</svg>`);

// A block on the board: a box with its title on a tab, at board coordinates.
const block = (id, title, box, children, o = {}) => h('div', {
  class: ['sh-block', o.class].filter(Boolean).join(' '), id,
  style: { left: box[0] + 'px', top: box[1] + 'px', width: box[2] + 'px', height: box[3] + 'px' },
}, h('span', { class: 'sh-tab' }, title), children);

// ——— Mindmap: a task, branched into what an agent needs ———

function mindmap() {
  const node = (cls, text, x, y, o = {}) => h('span', { class: 'sh-mm ' + cls, id: o.id, hidden: o.hidden, style: { left: x + 'px', top: y + 'px' } }, text);
  // root right edge (222, 108); branches at x 262; leaves at x 372
  const curve = (x1, y1, x2, y2, tone, o = {}) => `<path ${o.id ? `id="${o.id}"` : ''} class="sh-mm-line sh-c-${tone}${o.hidden ? ' sh-mm-new' : ''}" d="M${x1} ${y1} C${x1 + 24} ${y1} ${x2 - 24} ${y2} ${x2} ${y2}"/>`;
  const under = (x, y, w, tone, o = {}) => `<path class="sh-mm-line sh-c-${tone}${o.hidden ? ' sh-mm-new' : ''}" d="M${x} ${y} h${w}"/>`;
  const lines = svg(`<svg class="sh-mm-svg" viewBox="0 0 580 220" width="580" height="220" aria-hidden="true">
    ${curve(222, 108, 262, 34, 'blue')}${curve(222, 108, 262, 108, 'green')}${curve(222, 108, 262, 182, 'green')}
    ${curve(332, 34, 372, 34, 'blue')}${under(372, 34, 180, 'blue')}
    ${curve(342, 108, 372, 80, 'green')}${under(372, 80, 130, 'green')}
    ${curve(342, 108, 372, 108, 'green')}${under(372, 108, 150, 'green')}
    ${curve(342, 108, 372, 136, 'green', { hidden: true })}${under(372, 136, 170, 'green', { hidden: true })}
    ${curve(362, 182, 382, 182, 'green')}${under(382, 182, 170, 'green')}
  </svg>`);
  return block('sh-mind', 'Bring ../schema onto the board', [40, 40, 580, 220], [
    lines,
    node('sh-mm-root', 'Bring ../schema onto the board', 20, 90, { id: 'sh-mm-root' }),
    node('sh-mm-branch sh-c-blue', 'Why', 262, 20),
    node('sh-mm-branch sh-c-green', 'Steps', 262, 94, { id: 'sh-mm-steps' }),
    node('sh-mm-branch sh-c-green', 'Done when', 262, 168),
    node('sh-mm-leaf', 'Data models live in ../schema', 374, 16),
    node('sh-mm-leaf', 'Wrap schema-core', 374, 62),
    node('sh-mm-leaf', 'Draw it like ../schema', 374, 90),
    node('sh-mm-leaf sh-mm-typed', '', 374, 118, { id: 'sh-mm-new', hidden: true }),
    node('sh-mm-leaf', 'A schema diffs by column', 384, 164),
  ], { class: 'sh-bare' });
}

// ——— Kanban ———

const card = (id, text, col, row, o = {}) => h('span', {
  class: ['sh-card', o.tone && 'sh-card-' + o.tone, o.class].filter(Boolean).join(' '), id, hidden: o.hidden,
  style: { '--col': col, '--row': row },
}, h('b', null, text), o.owner ? h('i', null, o.owner) : null);
function kanban() {
  return block('sh-kanban', 'This week', [40, 290, 580, 222], [
    h('div', { class: 'sh-cols' }, ['To do', 'Doing', 'Done'].map((c, k) => h('span', { class: 'sh-col', id: 'sh-col-' + k }, c, h('em', null, [3, 1, 1][k])))),
    card('sh-card-schema', 'Schema block', 0, 0, { owner: 'deyan' }),
    card('sh-card-linux', 'Linux window', 0, 1),
    card('sh-card-pdf', 'Export to PDF', 0, 2, { hidden: true, class: 'is-added' }),
    card('sh-card-site', 'Landing page', 1, 0, { tone: 'blue', owner: 'claude' }),
    card('sh-card-todos', 'To-do lists', 2, 0, { tone: 'green' }),
  ]);
}

// ——— Timeline ———

function timeline() {
  const ev = (x, date, text, o = {}) => h('span', { class: ['sh-ev', o.up ? 'is-up' : '', o.star ? 'is-star' : '', o.tone ? 'sh-c-' + o.tone : '', o.class].filter(Boolean).join(' '), id: o.id, hidden: o.hidden, style: { left: x + 'px' } },
    h('i'), h('b', null, date), h('span', null, text));
  return block('sh-timeline', 'Shape, so far', [40, 540, 580, 140], [
    h('span', { class: 'sh-tl-line' }),
    ev(30, 'Oct 7', 'First release', { up: true }),
    ev(130, 'Oct 11', 'Mindmaps first', { star: true }),
    ev(230, 'Oct 15', 'Binaries for every OS', { up: true }),
    ev(330, 'Oct 18', 'Renamed to Shape', { star: true, tone: 'green' }),
    ev(430, 'Oct 19', 'Beta testers’ notes', { up: true }),
    ev(520, 'Oct 24', 'First outside user', { id: 'sh-ev-new', hidden: true, class: 'is-added' }),
  ]);
}

// ——— Gantt that forecasts: positions in days from Oct 17, 9.6px a day ———

const gbar = (id, label, at, len, tone, o = {}) => h('span', {
  class: ['sh-gbar', 'sh-g-' + tone, o.class].filter(Boolean).join(' '), id,
  style: { '--at': at, '--len': len, '--done': o.done ?? 0 },
}, h('span', null, label));
function gantt() {
  const row = (name, bar, o = {}) => h('div', { class: 'sh-grow', id: o.id }, h('span', { class: 'sh-gname' }, name, o.owner ? h('i', null, o.owner) : null), h('div', { class: 'sh-glane' }, bar));
  return block('sh-gantt', 'What’s next', [650, 40, 470, 272], [
    h('div', { class: 'sh-ghead' }, h('span'), h('div', { class: 'sh-glane' }, ['Oct 20', 'Oct 27', 'Nov 3', 'Nov 10', 'Nov 17'].map((d, k) => h('span', { style: { '--at': 3 + k * 7 } }, d)))),
    h('div', { class: 'sh-gbody' },
      h('span', { class: 'sh-gtoday', style: { '--at': 10 } }),
      row('To-do lists', gbar('sh-g-todo', '2d', 0, 2, 'done'), { owner: 'deyan' }),
      row('Beta notes', gbar('sh-g-beta', '1d', 2, 1, 'done')),
      row('Schema block', [gbar('sh-g-schema', '2w · 40%', 3, 14, 'blue', { done: 0.4 }), h('span', { class: 'sh-slip', id: 'sh-slip-schema', style: { '--at': 21 } }, '+4d')], { id: 'sh-gr-schema' }),
      row('Linux window', gbar('sh-g-linux', '1w', 3, 7, 'purple'), { id: 'sh-gr-linux' }),
      row('npm package', [gbar('sh-g-npm', '3d', 17, 3, 'orange'), h('span', { class: 'sh-slip', id: 'sh-slip-npm', style: { '--at': 24 } }, '+4d')], { id: 'sh-gr-npm' }),
      row('Shape 1.0', [h('span', { class: 'sh-gms', id: 'sh-g-ms', style: { '--at': 20 } }), h('span', { class: 'sh-gms-date', id: 'sh-g-ms-date', style: { '--at': 20 } }, 'Nov 6')], { id: 'sh-gr-ms' })),
  ]);
}

// ——— Decision record and risk matrix ———

function adr() {
  return block('sh-adr', 'Decision', [650, 340, 232, 230], [
    h('div', { class: 'sh-adr-head' }, h('b', null, 'Git is the database'), h('span', { class: 'sh-pill sh-pill-green' }, 'accepted')),
    h('dl', { class: 'sh-adr-body' },
      h('dt', null, 'Context'), h('dd', null, 'Boards should diff, review and merge like code.'),
      h('dt', null, 'Decision'), h('dd', null, 'A board is one text file; collaboration is commits and pull requests.'),
      h('dt', null, 'Consequences'), h('dd', null, 'No server to host; the format must round-trip exactly.')),
  ]);
}
function risks() {
  const dot = (n, p, i, id) => h('span', { class: 'sh-rdot', id, style: { '--p': p, '--i': i } }, String(n));
  return block('sh-risks', 'Risks to Shape', [898, 340, 222, 230], [
    h('div', { class: 'sh-matrix' },
      Array.from({ length: 25 }, (_, k) => { const p = k % 5 + 1, i = 5 - Math.floor(k / 5); return h('i', { class: 'sh-sev-' + (p * i >= 15 ? 3 : p * i >= 8 ? 2 : 1) }); }),
      dot(1, 3, 4, 'sh-r1'), dot(2, 3, 5, 'sh-r2'), dot(3, 3, 3, 'sh-r3'), dot(4, 2, 3, 'sh-r4')),
    h('ol', { class: 'sh-rlist' }, h('li', null, 'AI CLIs change their flags'), h('li', { id: 'sh-rl2' }, 'Scope creep, again'), h('li', null, 'Big boards get slow')),
  ]);
}

// ——— Wireframes: two phone screens and the flow between them ———

function screens() {
  const phone = (id, title, parts, o = {}) => h('div', { class: 'sh-phone', id, hidden: o.hidden }, h('span', { class: 'sh-phone-label' }, title), h('div', { class: 'sh-phone-screen' }, parts));
  const wf = (cls, text, o = {}) => h('span', { class: 'sh-wf sh-wf-' + cls, id: o.id }, text);
  return h('div', { class: 'sh-screens', id: 'sh-screens' },
    phone('sh-ph-inbox', 'Comments', [
      wf('header', 'shape'),
      wf('alert', '2 comments wait for you'),
      wf('row', 'Local server'), wf('row', 'Schema block', { id: 'sh-wf-row' }), wf('row', 'Landing page'),
      h('span', { class: 'sh-wf-buttons' }, wf('btn', 'Resolved'), wf('btn sh-wf-blue', 'Open')),
      h('span', { class: 'sh-wf sh-wf-tabbar' }, h('i', null, 'Boards'), h('i', { class: 'is-on' }, 'Comments'), h('i', null, 'Me')),
    ]),
    phone('sh-ph-thread', 'Thread', [
      wf('header', 'On “Schema block”'),
      h('span', { class: 'sh-wf sh-wf-person' }, h('i'), h('b', null, 'Deyan'), h('em', null, 'Owner')),
      wf('card', 'Should schemas get their own perspective?'),
      wf('area', 'Reply'),
      h('span', { class: 'sh-wf sh-wf-toggle' }, 'Resolve when sent', h('i')),
      wf('btn sh-wf-blue sh-wf-wide', 'Send'),
    ], { hidden: true }),
    h('span', { class: 'sh-wf-handle', id: 'sh-wf-handle' }),
    h('span', { class: 'sh-flow', id: 'sh-flow' }),
    h('span', { class: 'sh-flow-label', id: 'sh-flow-label' }, 'opens'));
}

// ——— Boards inside this board ———

const inside = () => block('sh-inside', 'Boards inside this board', [1150, 400, 260, 170], [
  h('div', { class: 'sh-inside' },
    h('span', { class: 'sh-sub sh-sub-pill' }, 'Roadmap'),
    h('span', { class: 'sh-sub' }, h('b', null, 'Data model'), h('i', null, 'ER · crow’s feet')),
    h('span', { class: 'sh-sub sh-sub-purple' }, 'How AI edits a board'),
    h('span', { class: 'sh-sub sh-sub-text' }, 'Releases')),
]);

// ——— Comments ———

const pin = (id, who, x, y) => h('span', { class: 'sh-pin', id, style: { left: x + 'px', top: y + 'px' } }, who);

// ——— Panels over the canvas ———

const addPanel = () => h('div', { class: 'sh-panel sh-add lk-region', id: 'sh-add', hidden: true },
  h('div', { class: 'sh-panel-head' }, ic('spark', 14), h('b', null, 'Add what you know'), ui.spacer(), h('kbd', null, '⌘K')),
  h('div', { class: 'sh-add-text', id: 'sh-add-text', 'data-placeholder': 'Notes, a Slack thread, a screenshot…' }),
  h('div', { class: 'sh-diff', id: 'sh-add-diff', hidden: true },
    h('span', { class: 'sh-diff-sum' }, ic('spark', 13), '3 changes: 2 added, 1 moved'),
    h('span', { class: 'sh-diff-add' }, '+ kanban This week: Export to PDF, in To do'),
    h('span', { class: 'sh-diff-add' }, '+ timeline: Oct 24, First outside user'),
    h('span', { class: 'sh-diff-chg' }, '~ gantt: Linux window, owner sam'),
    h('span', { class: 'sh-diff-actions' }, h('span', { class: 'sh-btn sh-btn-primary', id: 'sh-keep' }, 'Keep'), h('span', { class: 'sh-btn' }, 'Discard'))));

const askPanel = () => h('div', { class: 'sh-panel sh-side lk-region', id: 'sh-ask', hidden: true },
  h('div', { class: 'sh-panel-head' }, ic('spark', 14), h('b', null, 'Ask'), ui.spacer(), h('span', { class: 'sh-muted' }, 'Claude Code')),
  h('div', { class: 'sh-q', id: 'sh-q' }),
  h('div', { class: 'sh-answer', id: 'sh-answer', hidden: true },
    h('p', null, 'Shape 1.0 waits on the ', h('a', null, 'npm package'), ', which waits on the ', h('a', null, 'Schema block'), ', 40% done and 4 days behind.'),
    h('div', { class: 'sh-mini' },
      h('span', { class: 'sh-mini-node is-bad' }, 'Schema block'), h('i', null, '→'),
      h('span', { class: 'sh-mini-node' }, 'npm package'), h('i', null, '→'),
      h('span', { class: 'sh-mini-node is-goal' }, 'Shape 1.0')),
    h('span', { class: 'sh-muted' }, 'From: What’s next · This week · Risks to Shape')));

const threadCard = () => h('div', { class: 'sh-panel sh-thread lk-region', id: 'sh-thread', hidden: true },
  h('div', { class: 'sh-msg' }, h('span', { class: 'sh-av sh-av-de' }, 'DE'), h('div', null, h('b', null, 'deyan'), h('p', null, 'Should schemas get their own perspective?'))),
  h('div', { class: 'sh-msg sh-msg-reply' }, h('span', { class: 'sh-av sh-av-mi' }, 'MI'), h('div', null, h('b', null, 'mia'), h('p', null, 'Start in Delivery; see the decision in Roadmap.'))),
  h('span', { class: 'sh-reply' }, 'Reply…'));

const rethinkBar = () => h('div', { class: 'sh-rethink lk-region', id: 'sh-rethink', hidden: true },
  h('span', null, '2 open comments on this board. Rethink acts on them, merges duplicates and keeps every perspective filled.'),
  h('span', { class: 'sh-btn sh-btn-primary', id: 'sh-rethink-btn' }, ic('spark', 13), 'Rethink'));

const perspMenu = () => h('div', { class: 'sh-menu lk-region', id: 'sh-persp-menu', hidden: true },
  ['Full board', 'Delivery', 'Product', 'Marketing', 'Business', 'Design'].map((p, k) => h('span', { class: k === 0 ? 'is-on' : null, id: 'sh-p-' + p.toLowerCase().replace(' ', '-') }, p)));

function delivery() {
  const bar = (name, at, len, tone, slip) => h('div', { class: 'sh-grow' }, h('span', { class: 'sh-gname' }, name),
    h('div', { class: 'sh-glane' }, h('span', { class: 'sh-gbar sh-g-' + tone, style: { '--at': at, '--len': len } }, h('span')), slip ? h('span', { class: 'sh-slip is-shown', style: { '--at': at + len } }, '+4d') : null));
  return h('div', { class: 'sh-persp', id: 'sh-delivery', hidden: true },
    h('div', { class: 'sh-now', id: 'sh-now' }, h('b', null, 'Now delivering: Shape 1.0'), h('span', null, 'At risk · due Nov 6 · forecast Nov 10, 4 days late · Schema block is behind · 2 high risks')),
    h('div', { class: 'sh-persp-grid' },
      h('div', { class: 'sh-block sh-static', id: 'sh-pd-plan' }, h('span', { class: 'sh-tab' }, 'Next releases'),
        h('div', { class: 'sh-gbody' }, bar('Schema block', 3, 14, 'blue', true), bar('Linux window', 3, 7, 'purple'), bar('npm package', 17, 3, 'orange', true))),
      h('div', { class: 'sh-block sh-static', id: 'sh-pd-burn' }, h('span', { class: 'sh-tab' }, 'Work left before 1.0'),
        svg('<svg class="sh-burn" viewBox="0 0 300 120" width="300" height="120" aria-hidden="true"><path class="sh-burn-grid" d="M0 20h300M0 60h300M0 100h300"/><path class="sh-burn-plan" d="M10 22 L60 34 L110 50 L160 70 L210 92 L260 104"/><path class="sh-burn-fc" d="M110 46 L160 58 L210 76 L260 92 L290 104"/></svg>'),
        h('span', { class: 'sh-legend' }, h('i', { class: 'sh-lg-plan' }), 'Planned', h('i', { class: 'sh-lg-fc' }), 'Forecast')),
      h('div', { class: 'sh-block sh-static', id: 'sh-pd-risks' }, h('span', { class: 'sh-tab' }, 'Risks'),
        h('div', { class: 'sh-plist' }, h('span', null, h('i', { class: 'sh-sev-3' }), 'Scope creep, again'), h('span', null, h('i', { class: 'sh-sev-3' }), 'AI CLIs change their flags'), h('span', null, h('i', { class: 'sh-sev-2' }), 'Big boards get slow'))),
      h('div', { class: 'sh-block sh-static', id: 'sh-pd-kanban' }, h('span', { class: 'sh-tab' }, 'This week'),
        h('div', { class: 'sh-plist' }, h('span', null, '3 to do · 1 doing · 1 done'), h('span', { class: 'sh-muted' }, 'Schema block: deyan, since Oct 20')))));
}

const PROMPT = `
# Build: Shape on a phone
The board below describes what to build…

## Screens
### Comments (wireframe screen, mobile)
- header: shape
- alert: 2 comments wait for you
- list threads: Local server | Schema block | …
### Connections
- Comments.threads → Thread: opens

## Plan
- Schema block: 2w, after Beta notes, 40% done
- Shape 1.0: milestone, after npm package

## Decisions
- Git is the database (accepted)

## Open questions
- On Schema block: Its own perspective?
`;
const promptPanel = () => h('div', { class: 'sh-panel sh-side sh-prompt lk-region', id: 'sh-prompt', hidden: true },
  h('div', { class: 'sh-panel-head' }, ic('copy', 14), h('b', null, 'Copied as a prompt'), ui.spacer(), h('span', { class: 'sh-muted' }, 'Markdown · 1.2k tokens')),
  ui.code(PROMPT, { id: 'sh-prompt-code' }),
  h('span', { class: 'sh-muted' }, 'Paste into Claude, ChatGPT, Cursor or your coding agent.'));

const TEXT = `
title: Shape, built in Shape
theme: midnight

kanban week: This week {
  column todo: To do {
    schema: Schema block [owner: deyan]
    linux: Linux window
    pdf: Export to PDF
  }
  column doing: Doing {
    site: Landing page [blue, owner: claude]
  }
}

timeline shape: Shape, so far {
  2026-10-18: Renamed to Shape [important]
  2026-10-24: First outside user
}

comment on goal by deyan: Its own perspective?
`;
const textPanel = () => h('div', { class: 'sh-text', id: 'sh-text', hidden: true },
  h('div', { class: 'sh-text-head' }, h('b', null, 'board.shape'), h('span', { class: 'sh-branch' }, 'main ← add-pdf'), ui.spacer(), h('span', { class: 'sh-diff-add' }, '+2'), h('span', { class: 'sh-diff-del' }, '−0')),
  ui.code(TEXT, { id: 'sh-text-code' }));

// Plain text: an agent reads what a branch changed in the board file
const agentTerminal = () => ui.terminal({ title: 'Claude Code · ~/code/shape', id: 'sh-term', class: 'sh-term', hidden: true }, [
  ui.termInput('', { prompt: '›', id: 'sh-term-ask' }),
  ui.termLine('git diff main -- board.shape', { mark: '●', id: 'sh-term-1', hidden: true, class: 'sh-term-call' }),
  h('div', { class: 'sh-term-diff', id: 'sh-term-2', hidden: true },
    ui.termLine(' 8 +    pdf: Export to PDF', { tone: 'ok' }),
    ui.termLine('17 +  2026-10-24: First outside user', { tone: 'ok' })),
  ui.termLine('Two additions: Export to PDF in this week’s to-dos, and Oct 24 on the timeline.', { mark: '✓', id: 'sh-term-3', hidden: true }),
]);

// ——— The editor ———

function app() {
  return h('div', { class: 'sh-app', id: 'sh-app' },
    h('div', { class: 'sh-top', id: 'sh-top' },
      h('span', { class: 'sh-brand' }, svg(LOGO.replace('width="26" height="26"', 'width="22" height="22"')), h('b', null, 'shape')),
      h('span', { class: 'sh-select', id: 'sh-persp' }, h('span', { id: 'sh-persp-label' }, 'Full board'), ic('caret', 14)),
      ui.spacer(),
      h('span', { class: 'sh-icon' }, ic('undo')), h('span', { class: 'sh-icon' }, ic('redo')),
      h('span', { class: 'sh-btn' }, ic('board', 14), 'Board'),
      h('span', { class: 'sh-icon', id: 'sh-present-btn' }, ic('present')),
      h('span', { class: 'sh-icon' }, ic('contrast')),
      h('span', { class: 'sh-btn sh-btn-ink' }, 'Share')),
    h('div', { class: 'sh-canvas', id: 'sh-canvas' },
      h('div', { class: 'sh-board', id: 'sh-board' },
        mindmap(), kanban(), timeline(), gantt(), adr(), risks(), screens(), inside(),
        pin('sh-pin-goal', 'DE', 228, 84), pin('sh-pin-site', 'MI', 362, 352)),
      delivery(), textPanel(),
      h('div', { class: 'sh-dock', id: 'sh-dock' },
        h('span', { class: 'sh-tool is-on' }, ic('pointer')), h('span', { class: 'sh-tool' }, ic('hand')), h('i'),
        h('span', { class: 'sh-tool' }, ic('rect')), h('span', { class: 'sh-tool' }, ic('sticky')), h('span', { class: 'sh-tool' }, ic('arrow')), h('i'),
        h('span', { class: 'sh-tool sh-tool-wide' }, ic('blocks'), 'Blocks'), h('i'),
        h('span', { class: 'sh-tool', id: 'sh-comment-tool' }, ic('comment'))),
      h('div', { class: 'sh-zoom' }, h('span', null, '−'), h('b', null, '63%'), h('span', null, '+')),
      h('span', { class: 'sh-ai', id: 'sh-ai' }, ic('spark', 22)),
      addPanel(), askPanel(), threadCard(), rethinkBar(), promptPanel()),
    perspMenu(), agentTerminal());
}

// The board is laid out 1540 wide: 1440 of board plus 50 on each side, where the tour's ‹ › arrows sit.
// On a short window the whole board is fitted in (letterboxed) instead of losing its bottom row.
const W = 1540, H = 812;
function screen() {
  const vw = typeof innerWidth === 'number' ? innerWidth : 1440;
  const vh = typeof innerHeight === 'number' ? innerHeight : 900;
  if (vw < 700) return ui.scaled(app(), { width: 1180, class: 'sh-scaled' });
  const stageW = vw - 32, stageH = vh - 80; // the stage, inside the tour's top bar and margins
  const short = stageH * (W / stageW) < H;
  return ui.scaled(app(), { width: W, height: short ? H : undefined, class: 'sh-scaled' });
}

// ——— The tour ———

export default function shapeTour(target) {
  return tour(target, {
    product: { name: 'Shape', logo: LOGO },
    themes: ['dark', 'light'],
    screen,
    cta: { label: 'Get Shape' },
    intro: {
      badge: 'Think it · Plan it · Present it · Prompt it',
      title: 'From a messy idea to a plan everyone gets.',
      body: 'Shape is one board for the whole project. Throw in what you know and the AI you already pay for sorts it into mindmaps, plans, timelines, screens and decisions. Then show it to every audience, present it as slides, or copy it as a prompt and let an LLM build it.',
    },
    install: {
      name: 'Install', eyebrow: 'Free and open source', aliases: ['get-shape'],
      title: 'Your next kick-off, on one board.',
      body: 'Try it in your browser with nothing to install, or get the app. No account, no server: your board is a text file in your repo.',
      actions: [
        { label: 'Try it now', note: 'no sign-up', href: SITE + 'app/', primary: true },
        { label: 'Download for Mac', note: '.dmg', href: REPO + '/releases/latest/download/Shape.dmg', icon: 'download' },
        { label: 'Explore a finished board', href: SITE + 'examples/' },
      ],
      steps: [
        { title: 'macOS', body: 'brew install dobrinov/tap/shape, or download Shape.dmg and drag it to Applications.' },
        { title: 'Windows', body: 'In PowerShell: irm ' + SITE + 'install.ps1 | iex. It adds Shape to the Start menu.' },
        { title: 'Linux', body: 'curl -fsSL ' + SITE + 'install.sh | sh. Run it again to upgrade.' },
      ],
      footnote: 'Then open Shape: it starts a new board in its own window.',
    },
    end: {
      name: 'At a glance',
      title: 'Think it, plan it, present it, prompt it.',
      facts: [
        { value: 'MIT', label: 'Free and open source, with no paid tier.' },
        { value: 'No API key', label: 'Runs on your Claude Code, Codex or Gemini CLI.' },
        { value: '.shape', label: 'A plain-text file that diffs and merges in git.' },
      ],
      links: [{ label: 'GitHub', href: REPO }, { label: 'Changelog', href: REPO + '/blob/main/CHANGELOG.md' }, { label: 'More tools', href: '../' }],
    },
  })
    .slide({
      name: 'Add what you know', color: '#4a6cff', focus: ['#sh-add', '#sh-kanban', '#sh-timeline'],
      title: 'Talk to your board',
      body: 'Paste what you learned: meeting notes, a Slack thread, a screenshot. The AI you already pay for puts every fact where it belongs, and shows the change before you keep it.',
    }, (s) => s
      .wait(300)
      .key('Mod+K')
      .show('#sh-add').wait(300)
      .type('#sh-add-text', 'Call with Ana: first outside user on Oct 24. She needs PDF export. Sam takes the Linux window.', { speed: 22, keys: false })
      .wait(300)
      .show('#sh-add-diff').wait(400)
      .note('#sh-add', { place: 'right', body: 'Every fact in its place, shown as a change. Nothing changes until you keep it.', ms: 2400 })
      .unnote()
      .click('#sh-keep')
      .hide('#sh-add')
      .show('#sh-card-pdf').show('#sh-ev-new')
      .wait(500)
      .note('#sh-card-pdf', { place: 'right', body: 'Added to This week…', ms: 1600 })
      .unnote()
      .note('#sh-ev-new', { place: 'top', body: '…and to the timeline.' }))
    .slide({
      name: 'Mindmaps', color: '#a855f7', focus: '#sh-mind',
      title: 'Mindmaps, and prompts as mindmaps',
      body: 'Type a map with Tab and Enter. Branch a task into context, steps and what done looks like, and it copies out as a spec for your coding agent.',
    }, (s) => s
      .click('#sh-mm-steps', { props: { add: 'is-sel' } })
      .key('Tab', { label: 'Tab adds a branch' })
      .set('#sh-mind', { add: 'is-growing' })
      .show('#sh-mm-new')
      .type('#sh-mm-new', 'Add a migration test', { speed: 45, keys: false })
      .set('#sh-mm-steps', { remove: 'is-sel' })
      .key('Enter', { label: 'Enter adds the next one' }))
    .slide({
      name: 'Plans', color: '#2a9ba3', focus: ['#sh-kanban', '#sh-gantt'],
      title: 'Kanban, and gantt charts that forecast',
      body: 'Drag a card to move it; the file just lists the cards in order. Gantt charts have durations, dependencies and milestones, and unfinished work pushes everything after it, with slips in red.',
    }, (s) => s
      .drag('#sh-card-schema', { vars: { col: 1, row: 1 } }, { ms: 800 })
      .set('#sh-col-0 em', { text: '2' }).set('#sh-col-1 em', { text: '2' })
      .note('#sh-card-schema', { place: 'bottom', body: 'Drag a card to move it.', ms: 1600 })
      .unnote()
      .wait(300)
      .drag('#sh-g-schema', { vars: { len: 18 } }, { ms: 800 })
      .set('#sh-g-npm', { vars: { at: 21 } })
      .set('#sh-slip-schema, #sh-slip-npm', { add: 'is-shown' })
      .set('#sh-g-ms', { vars: { at: 24 }, add: 'is-late' })
      .set('#sh-g-ms-date', { vars: { at: 24 }, text: 'Nov 10', add: 'is-late' })
      .wait(700)
      .note('#sh-g-ms', { place: 'bottom', body: 'Schema block runs 4 days over: npm package and 1.0 move with it.' }))
    .slide({
      name: 'Wireframes', color: '#71717a', focus: '#sh-screens',
      title: 'Wireframes and flows, in minutes',
      body: 'Phone, tablet and web screens from about 40 components. Drag from a button to a screen to draw where it goes; drop it on empty space and the next screen appears beside it.',
    }, (s) => s
      .wait(300)
      .set('#sh-wf-row', { add: 'is-linking' })
      .drag('#sh-wf-handle', { vars: { x: 1 } }, { ms: 900 })
      .set('#sh-wf-row', { remove: 'is-linking' })
      .hide('#sh-wf-handle')
      .show('#sh-ph-thread')
      .set('#sh-screens', { add: 'has-flow' })
      .wait(600)
      .note('#sh-screens', { place: 'left', body: 'Drop on empty space: the next screen, and the arrow for the flow.', ms: 2400 })
      .unnote()
      .note('#sh-screens', { place: 'bottom', body: 'A screen is a few lines of text: card q: Should the server sync?' }))
    .slide({
      name: 'Decisions and risks', color: '#45c75b', focus: ['#sh-adr', '#sh-risks'],
      title: 'Decision records and risks',
      body: 'Context, options, decision and consequences, with a status, so “why did we do this?” has an answer. Risks by probability and impact, worst first, with owners: drag a dot to re-rate it.',
    }, (s) => s
      .note('#sh-adr .sh-pill', { place: 'top', body: 'Why we did it, with a status.', ms: 1800 })
      .unnote()
      .drag('#sh-r2', { vars: { p: 2, i: 4 } }, { ms: 800 })
      .note('#sh-r2', { place: 'right', body: 'Scope creep, re-rated: less likely now.' }))
    .slide({
      name: 'Ask', color: '#18181b', focus: ['#sh-ask', '#sh-gantt'],
      title: 'Ask the board',
      body: 'Ask “what blocks the launch?” and get the answer in a few words, drawn when a picture says it better, with each piece linked back to the blocks it comes from.',
    }, (s) => s
      .click('#sh-ai')
      .show('#sh-ask').wait(300)
      .type('#sh-q', 'What blocks the launch?', { speed: 45, keys: false })
      .wait(500)
      .show('#sh-answer')
      .set('#sh-gr-schema, #sh-gr-npm, #sh-gr-ms', { add: 'is-cited' })
      .wait(400)
      .note('#sh-ask', { place: 'bottom', body: 'Answered in a picture, linked back to the plan.' }))
    .slide({
      name: 'Comments', color: '#ea8a0c', focus: ['#sh-thread', '#sh-rethink', '#sh-mind', '#sh-kanban'],
      title: 'Comments, then one click on Rethink',
      body: 'Comment on any box, arrow or spot, reply and resolve. After a week of comments, Rethink acts on the open ones, merges duplicates and brings the whole board up to date.',
    }, (s) => s
      .hide('#sh-ask')
      .set('.is-cited', { remove: 'is-cited' })
      .click('#sh-pin-goal')
      .show('#sh-thread').wait(500)
      .note('#sh-thread', { place: 'right', body: 'Comment on any box, then reply and resolve.', ms: 2000 })
      .unnote()
      .hide('#sh-thread')
      .show('#sh-rethink').wait(500)
      .click('#sh-rethink-btn')
      .set('#sh-pin-goal, #sh-pin-site', { add: 'is-resolved' })
      .hide('#sh-rethink')
      .toast('Rethink: 2 comments acted on, 1 duplicate merged. Keep or discard.'))
    .slide({
      name: 'Every audience', color: '#e11d48', focus: ['#sh-persp', '#sh-persp-menu', '#sh-delivery'],
      title: 'One board, every audience',
      body: 'Open the board through the eyes of Delivery, Product, Marketing, Business or Design. Delivery sees what is being delivered now, with a traffic light and why, the burndown, the plan and the risks. Nothing to keep up to date.',
    }, (s) => s
      .click('#sh-persp')
      .show('#sh-persp-menu').wait(400)
      .click('#sh-p-delivery')
      .hide('#sh-persp-menu')
      .set('#sh-persp-label', { text: 'Delivery' })
      .show('#sh-delivery').wait(600)
      .note('#sh-now', { place: 'bottom', body: 'Worked out from the board: on plan or not, and why.' }))
    .slide({
      name: 'Present', color: '#0ea5e9',
      title: 'Present it, without a deck',
      body: 'Pick the sections, add speaker notes, and present. The view glides across the board from slide to slide, so there is no deck to keep in sync.',
    }, (s) => s
      .hide('#sh-delivery')
      .set('#sh-persp-label', { text: 'Full board' })
      .click('#sh-present-btn')
      .set('#sh-app', { add: 'is-presenting' })
      .wait(300)
      .zoom('#sh-mind', { max: 1.6 }).wait(1700)
      .zoom('#sh-gantt', { max: 1.6 }).wait(1700)
      .zoom('#sh-adr', { max: 1.6 }).wait(600)
      .note('#sh-adr .sh-adr-head', { place: 'right', body: 'Slide 3 of 5. Your speaker notes stay with you.', ms: 1800 })
      .unnote()
      .key('ArrowRight', { label: 'Next slide' })
      .zoom('#sh-screens', { max: 1.6 }))
    .slide({
      name: 'Prompt it', color: '#7c3aed', focus: ['#sh-prompt', '#sh-board'],
      title: 'Draw the spec. Let the AI build it.',
      body: 'Press ⌘⇧C and the whole board, or the part you select, comes out as a clean Markdown spec: screens as their components, plans and dependencies, decisions, and open comments as questions to ask. Ready for Claude, ChatGPT, Cursor or your coding agent.',
    }, (s) => s
      .set('#sh-app', { remove: 'is-presenting' })
      .wait(300)
      .key('Mod+Shift+C')
      .show('#sh-prompt').wait(600)
      .note('#sh-prompt-code [data-line="5"]', { place: 'left', body: 'Screens come out as their components, and the flow between them.', ms: 2200 })
      .unnote()
      .note('#sh-prompt-code [data-line="20"]', { place: 'left', body: 'Open comments become questions, not guesses.' }))
    .slide({
      name: 'Plain text', color: '#52525b', focus: ['#sh-term', '#sh-text', '#sh-kanban', '#sh-timeline'],
      title: 'Your board is a text file in your repo',
      body: 'One statement per line: write it by hand, draw it in the editor, or let an agent change a few lines. It diffs and merges like code, so collaboration is commits and pull requests.',
    }, (s) => s
      .hide('#sh-prompt')
      .show('#sh-term').wait(300)
      .type('#sh-term-ask', 'What did the add-pdf branch change on the board?', { speed: 28 })
      .wait(300)
      .show('#sh-term-1').wait(500).show('#sh-term-2').wait(500).show('#sh-term-3').wait(1400)
      .hide('#sh-term')
      .set('#sh-canvas', { add: 'has-text' })
      .show('#sh-text')
      .set('#sh-text-code [data-line="8"], #sh-text-code [data-line="17"]', { add: 'is-added' })
      .set('#sh-card-pdf, #sh-ev-new', { add: 'is-branch' })
      .wait(700)
      .note('#sh-text-code [data-line="8"]', { place: 'right', body: 'What a branch changed: a line here…', ms: 1800 })
      .unnote()
      .note('#sh-card-pdf', { place: 'bottom', body: '…and the same change, in green, on the board.' }));
}
