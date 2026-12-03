// Roadmap's landing page: a tour of a fake Roadmap window, made with Landing.
// The screen copies the real app (examples/shop.roadmap in the roadmap repo): one Gantt chart of
// Example Inc.'s shopping plan, with the Claude prompt at the bottom. Positions are in months
// from Oct 1 2026, so Dec 15 is 2.5.
import { tour, ui, h, svg, icon } from '../_landing/index.js';

const REPO = 'https://github.com/dobrinov/roadmap';
const LOGO = '<svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#10141d"/><rect x="12" y="17" width="25" height="8.5" rx="4.25" fill="#4a6cff"/><rect x="22" y="27.75" width="23" height="8.5" rx="4.25" fill="#2a9ba3"/><rect x="31" y="38.5" width="21" height="8.5" rx="4.25" fill="#45c75b"/></svg>';
const I = {
  layers: '<path d="M8 2.5L14 5.5 8 8.5 2 5.5z M2 8.5l6 3 6-3" stroke-linejoin="round"/>',
  sliders: '<path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" stroke-linecap="round"/><circle cx="5.5" cy="4.5" r="1.4" fill="currentColor"/><circle cx="10.5" cy="8" r="1.4" fill="currentColor"/><circle cx="6.5" cy="11.5" r="1.4" fill="currentColor"/>',
  present: '<rect x="2" y="2.5" width="12" height="8" rx="1"/><path d="M8 10.5V14M5.5 14h5" stroke-linecap="round"/>',
};
const ico = (name) => svg(`<svg class="lk-icon" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${I[name]}</svg>`);

// ——— The plan ———

// kinds: build (blue), discovery (blue, dashed), wait (indigo, hatched), beta (green), done (grey)
const KIND = { build: 'blue', discovery: 'blue', wait: 'purple', beta: 'green', done: 'gray' };
const phase = (label, at, len, kind, o = {}) => ui.bar(label, {
  at, len, tone: KIND[kind], lane: o.lane, id: o.id, badge: o.badge,
  class: ['rm-' + kind, o.class].filter(Boolean).join(' '),
});
// a launch: dashed while it is a goal, solid once everyone has agreed the date
const launch = (label, at, o = {}) => ui.milestone(label, { at, lane: o.lane, id: o.id, class: o.agreed ? 'rm-agreed' : 'rm-goal' });
// a dependency line, from the end of one phase to the start of the next
const link = (from, to, o = {}) => h('span', { class: 'rm-link', id: o.id, style: { '--at': from, '--len': Math.max(to - from, 0.04), '--lane': o.lane ?? 0 } });
const goal = (name, id) => ui.track(h('span', { class: 'rm-goal-name' }, ui.text('⌄', { class: 'rm-caret' }), name, h('i', { class: 'rm-dot' })), [], { group: true, id, height: 40 });
const item = (name, bars, o = {}) => ui.track(h('span', { class: 'rm-item-name' }, name, o.blocked ? ui.badge('BLOCKED', { tone: 'red', class: 'rm-blocked' }) : null, o.warn ? h('i', { class: 'rm-dot' }) : null), bars, { id: o.id, height: o.height || 50 });

function chart() {
  return ui.timeline({
    id: 'rm-chart', columns: ['October', 'November', 'December', 'January ’27', 'February', 'March', 'April'], today: 1.87, labelWidth: 330,
    rows: [
      h('span', { class: 'rm-freeze', id: 'rm-freeze', hidden: true, style: { '--at': 2.57, '--len': 0.57 } }, h('b', null, 'Holiday freeze')),
      goal('Checkout that never gets in the way', 'rm-g1'),
      item('Apple Pay and Google Pay', [
        phase('Build', 0, 0.52, 'done'),
        phase('Apple Pay merchant review', 0.6, 0.83, 'wait', { id: 'rm-apple' }),
        h('span', { class: 'rm-late', id: 'rm-apple-late', hidden: true, style: { '--at': 1.87 } }, '+14d'),
        phase('Google Pay review', 0.6, 0.6, 'done', { lane: 1, id: 'rm-google' }),
        link(1.43, 1.97, { id: 'rm-link-apple' }),
        link(1.2, 1.97, { lane: 1, id: 'rm-link-google' }),
        phase('Beta', 1.97, 1.27, 'beta', { id: 'rm-wbeta' }),
        h('span', { class: 'lk-bar lk-tone-green rm-ghost', id: 'rm-wbeta-ghost', hidden: true, style: { '--at': 2.45, '--len': 1, '--lane': 0 } }, 'Beta · Dec 14 – Jan 14'),
        launch('Jan 14', 3.45, { id: 'rm-wlaunch' }),
      ], { id: 'rm-wallets', height: 80, warn: true }),
      item('Substitutions you approve', [
        phase('Discovery', 0.15, 0.83, 'discovery'),
        phase('Design', 1.05, 1.08, 'build'),
        phase('Build', 2.22, 2.18, 'build', { id: 'rm-subs-build' }),
        phase('Beta', 4.5, 1.1, 'beta', { id: 'rm-subs-beta' }),
        launch('Apr 6?', 6.2, { id: 'rm-subs-launch' }),
      ], { id: 'rm-subs' }),
      goal('Grow the weekly shop', 'rm-g2'),
      item('Family accounts', [
        phase('Design', 0.37, 1.28, 'done'),
        phase('Build', 2.5, 2.35, 'build'),
        phase('Security review', 4, 0.85, 'wait', { lane: 1 }),
        phase('Beta', 5, 1.05, 'beta'),
        launch('Apr 19', 6.6),
      ], { id: 'rm-family', height: 80 }),
      item('Loyalty points', [
        phase('Discovery', 1.3, 0.83, 'discovery'),
        phase('Build', 3.1, 2.3, 'build'),
      ], { id: 'rm-loyalty', blocked: true, warn: true }),
      goal('Delivery promises customers can trust', 'rm-g3'),
      item('Live order tracking', [
        phase('Maps licence renewal', 2, 1.7, 'wait'),
        phase('Build', 2.05, 1.45, 'build', { lane: 1 }),
        phase('Beta', 3.8, 0.85, 'beta'),
        launch('Mar 8', 5.25, { agreed: true }),
      ], { id: 'rm-tracking', height: 80 }),
      item('Delivery slot picker', [
        phase('Design', 3.1, 1.3, 'build'),
        phase('Build', 4.5, 1.1, 'build'),
        launch('Apr 5', 6.15),
      ], { id: 'rm-slots' }),
    ],
  });
}

// ——— Panels that open over the chart ———

// Agreed dates: the card a launch opens
const dateCard = () => ui.popover([
  h('span', { class: 'rm-pop-eyebrow' }, 'APPLE PAY AND GOOGLE PAY · LAUNCH'),
  h('span', { class: 'rm-pop-title' }, 'Jan 14, 2027'),
  h('span', { class: 'rm-pop-row' }, h('span', { class: 'rm-check', id: 'rm-agree' }), 'Agreed with stakeholders'),
  h('span', { class: 'rm-pop-hint' }, 'Claude never moves an agreed date.'),
], { id: 'rm-date-card', hidden: true, top: 170, left: 640, width: 270 });

// Drag: asked once a bar has moved
const logCard = () => ui.popover([
  h('span', { class: 'rm-pop-title' }, 'Log this change?'),
  h('span', { class: 'rm-pop-hint' }, 'Substitutions · Beta: Feb 15 → Mar 1'),
  ui.row([ui.button('Log it', { variant: 'primary', id: 'rm-log-it' }), ui.button('Not now')], { gap: 8 }),
], { id: 'rm-log-card', hidden: true, top: 280, left: 860, width: 260 });

// Ask Claude: the preview of what would move
const claudeCard = () => ui.popover([
  h('span', { class: 'rm-pop-eyebrow' }, 'CLAUDE'),
  h('span', { class: 'rm-pop-title' }, '2 phases would move.'),
  h('span', { class: 'rm-pop-hint' }, 'Apple Pay merchant review now ends Nov 27. Beta moves to Dec 14 – Jan 14.'),
  h('span', { class: 'rm-pop-warn', id: 'rm-claude-warn' }, 'Beta would end on launch day. Your rule needs 2 weeks before launch.'),
  ui.row([ui.button('Apply', { variant: 'primary', id: 'rm-apply' }), ui.button('Discard')], { gap: 8 }),
], { id: 'rm-claude-card', hidden: true, bottom: 92, left: 330, width: 420 });

// Plan health
const healthPanel = () => ui.popover([
  h('span', { class: 'rm-pop-title' }, 'Plan health'),
  h('div', { class: 'rm-issue is-bad', id: 'rm-issue-clash' }, h('b', null, 'Beta ends on launch day'), h('span', null, 'Apple Pay and Google Pay: the rule needs 2 weeks of buffer before Jan 14.')),
  h('div', { class: 'rm-issue' }, h('b', null, 'Loyalty points is blocked'), h('span', null, 'Finance hasn’t agreed how points are accounted for.')),
  h('span', { class: 'rm-pop-eyebrow' }, 'OPTIONS FROM CLAUDE'),
  h('div', { class: 'rm-option', id: 'rm-opt-a' }, h('b', null, 'Shorten Beta to Dec 14 – Dec 31'), h('span', null, 'Keeps the Jan 14 launch. Two weeks less testing.')),
  h('div', { class: 'rm-option is-off' }, h('b', null, 'Move the launch to Jan 28'), h('span', null, 'Not possible: Jan 14 is agreed with stakeholders.')),
  ui.button('Apply option', { variant: 'primary', id: 'rm-apply-opt' }),
], { id: 'rm-health', hidden: true, top: 62, right: 16, width: 340 });

// Detail: High level and External replace the chart with three columns
const card = (title, when, note) => h('div', { class: 'rm-hl-card' }, h('b', null, title), h('span', null, when), note ? h('i', null, note) : null);
const highLevel = () => h('div', { class: 'rm-hl', id: 'rm-hl', hidden: true },
  h('div', { class: 'rm-hl-col' }, h('span', { class: 'rm-hl-h', 'data-ext': 'Available now' }, 'Shipped · last 3 months'),
    card('One-tap reorder', 'Oct 13', null), card('Saved addresses', 'Nov 18', null)),
  h('div', { class: 'rm-hl-col', id: 'rm-hl-soon' }, h('span', { class: 'rm-hl-h', 'data-ext': 'Coming soon' }, 'Soon · next 3 months'),
    card('Apple Pay and Google Pay', 'Jan 14', 'Apple review running late'), card('Live order tracking', 'Mar 8', null)),
  h('div', { class: 'rm-hl-col' }, h('span', { class: 'rm-hl-h', 'data-ext': 'Later' }, 'Later'),
    card('Substitutions you approve', 'Apr 6?', null), card('Family accounts', 'Apr 19', null), card('Loyalty points', 'Blocked', 'Finance hasn’t agreed accounting')));

// History
const historyPanel = () => ui.popover([
  ui.segmented(['Date log', 'Revisions'], { selected: 'Revisions' }),
  h('div', { class: 'rm-rev is-now' }, h('b', null, 'Shortened Beta to Dec 14 – Dec 31'), h('span', null, 'You, with Claude · just now')),
  h('div', { class: 'rm-rev' }, h('b', null, 'Apple Pay review +2 weeks'), h('span', null, 'You, with Claude · 2 min ago')),
  h('div', { class: 'rm-rev', id: 'rm-rev-drag' }, h('b', null, 'Moved Substitutions Beta to Mar 1'), h('span', null, 'You · logged · 5 min ago'), h('em', { class: 'rm-revert' }, 'Revert to here')),
  h('div', { class: 'rm-rev' }, h('b', null, 'Marked Jan 14 as agreed'), h('span', null, 'Maya Chen · yesterday')),
  h('div', { class: 'rm-rev' }, h('b', null, 'git pull: Delivery slot picker added'), h('span', null, 'Sam Okafor · Nov 24')),
  ui.button('Copy the date log as a picture', { icon: 'download' }),
], { id: 'rm-history', hidden: true, top: 62, right: 16, width: 330 });

// Present: the dialog, then a slide
const pick = (opts, on) => h('span', { class: 'rm-pick' }, opts.map((o) => h('span', { class: o === on ? 'is-on' : null }, o)));
const presentDialog = () => h('div', { class: 'rm-modal', id: 'rm-present', hidden: true },
  h('div', { class: 'rm-dialog' },
    h('span', { class: 'rm-pop-title' }, 'Present Shopping roadmap'),
    h('span', { class: 'rm-lbl' }, 'Who’s in the room'), pick(['Team', 'R&D', 'Leadership', 'Customers'], 'Leadership'),
    h('span', { class: 'rm-lbl' }, 'Starting from'), pick(['Today', 'Last month', 'Last 3 months'], 'Last 3 months'),
    h('span', { class: 'rm-lbl' }, 'Looking ahead'), pick(['6 weeks', '3 months', '6 months', 'Everything'], '6 months'),
    ui.row([ui.spacer(), ui.button('Cancel'), ui.button('Start presenting', { variant: 'primary', id: 'rm-start' })], { gap: 8 })));
const slide = () => h('div', { class: 'rm-slide', id: 'rm-slide', hidden: true },
  h('div', { class: 'rm-slide-top' }, svg(LOGO), h('b', null, 'Example Inc.'), ui.spacer(), h('span', null, 'Shopping roadmap · Nov 27, 2026')),
  h('span', { class: 'rm-slide-title' }, 'At a glance'),
  h('div', { class: 'rm-stats' },
    h('div', null, h('b', null, '2'), 'shipped in the last 3 months'),
    h('div', null, h('b', null, '3'), 'visions'),
    h('div', null, h('b', null, '4'), 'key dates in the next 6 months'),
    h('div', { class: 'is-risk' }, h('b', null, '2'), 'risks')),
  h('div', { class: 'rm-slide-dots' }, [0, 1, 2, 3, 4].map((k) => h('i', { class: k === 1 ? 'is-on' : null }))));

// Plain text: the plan file beside the chart
const FILE = `
plan "Shopping roadmap"
freeze "Holiday freeze" Dec 18 .. Jan 4
rule buffer 2w before launch

# Checkout that never gets in the way
## Apple Pay and Google Pay
wait    Oct 19 .. Nov 13  apple-review  by Apple
wait    Oct 19 .. Nov 6   google-review by Google  done
beta    Nov 30 .. Jan 8   wallets-beta  after apple-review
launch  Jan 14            wallets-launch  fixed

## Substitutions you approve
design  Nov 2 .. Dec 4    subs-design
build   Dec 7 .. Feb 12   subs-build    after subs-design
beta    Feb 15 .. Mar 19  subs-beta     after subs-build
launch  Apr 6?            subs-launch
`;
const filePane = () => h('div', { class: 'rm-file', id: 'rm-file', hidden: true },
  h('div', { class: 'rm-file-head' }, icon('file'), h('b', null, 'shop.roadmap'), ui.spacer(), h('span', null, 'Click a line')),
  ui.code(FILE, { id: 'rm-code' }));

// Company: every team's plan rolled into one
const team = (name, file, tone, id) => ui.track(h('span', { class: 'rm-goal-name' }, h('i', { class: 'rm-chip lk-tone-' + tone }), name, h('em', null, file)), [], { group: true, id, height: 40 });
const companyView = () => h('div', { class: 'rm-company', id: 'rm-company', hidden: true },
  ui.toolbar([ui.title('Example Inc. company roadmap', { icon: 'home' }), ui.spacer(), ui.badge('4 links between teams', { tone: 'gray', id: 'rm-co-links' })]),
  ui.timeline({
    columns: ['October', 'November', 'December', 'January ’27', 'February', 'March', 'April'], today: 1.87, labelWidth: 330,
    rows: [
      team('Shopping', 'shop.roadmap', 'blue', 'rm-co-shop'),
      item('Apple Pay and Google Pay', [ui.bar('Sep 7 – Dec 31', { at: 0, len: 3, tone: 'blue' }), launch('Jan 14', 3.45, { agreed: true })]),
      item('Substitutions you approve', [ui.bar('Oct 5 – Mar 19', { at: 0.15, len: 5.45, tone: 'blue', id: 'rm-co-subs' }), launch('Apr 6?', 6.2)], { id: 'rm-co-subs-row' }),
      team('Platform', 'platform.roadmap', 'purple', 'rm-co-platform'),
      item('Shared identity', [ui.bar('Sep 14 – Dec 11', { at: 0, len: 2.36, tone: 'purple', id: 'rm-co-identity' })], { id: 'rm-co-identity-row' }),
      item('Leave the old data centre', [ui.bar('Aug 3 – Mar 26', { at: 0, len: 5.85, tone: 'purple' })]),
      team('Delivery', 'delivery.roadmap', 'teal'),
      item('Route batching', [ui.bar('Feb 22 – Apr 9', { at: 4.7, len: 1.6, tone: 'teal' })]),
      team('Data and pricing', 'data.roadmap', 'amber'),
      item('Substitution model', [ui.bar('Oct 19 – Dec 4', { at: 0.6, len: 1.53, tone: 'amber' })]),
      item('Demand forecast', [ui.bar('Nov 30 – Feb 5', { at: 1.97, len: 2.17, tone: 'amber' })]),
    ],
  }));

// ——— The window ———

function app() {
  return ui.window({ id: 'rm-app', class: 'rm-app' }, [
    ui.toolbar([
      ui.title('Shopping roadmap', { icon: 'home' }),
      ui.spacer(),
      ui.segmented(['Weeks', 'Months', 'High level', 'External'], { selected: 'Months', id: 'rm-views' }),
      ui.badge('3 to look at', { tone: 'red', id: 'rm-health-badge', class: 'rm-health-badge' }),
      h('span', { class: 'rm-tools' },
        h('span', { class: 'rm-tool', id: 'rm-layers' }, ico('layers')),
        h('span', { class: 'rm-tool', id: 'rm-history-btn' }, icon('history')),
        h('span', { class: 'rm-tool', id: 'rm-file-btn' }, icon('code')),
        h('span', { class: 'rm-tool' }, ico('sliders'))),
      ui.button('Present', { id: 'rm-present-btn', class: 'rm-ghost-btn' }),
      ui.button('Share', { icon: 'share', variant: 'primary', id: 'rm-share' }),
    ], { id: 'rm-toolbar' }),
    h('div', { class: 'rm-body', id: 'rm-body' },
      h('div', { class: 'rm-main', id: 'rm-main' }, chart(), highLevel(),
        ui.prompt('', { id: 'rm-prompt', class: 'rm-prompt', placeholder: 'Tell Claude what changed, e.g. “Apple needs 3 more weeks”' })),
      filePane()),
    dateCard(), logCard(), claudeCard(), healthPanel(), historyPanel(), presentDialog(), slide(), companyView(),
  ]);
}

function screen() {
  const vw = typeof innerWidth === 'number' ? innerWidth : 1440;
  return ui.scaled(app(), { width: vw < 700 ? 980 : 1280, class: 'rm-scaled' });
}

// ——— The tour ———

export default function roadmapTour(target) {
  return tour(target, {
    product: { name: 'Roadmap', logo: LOGO },
    themes: ['light'],
    screen,
    cta: { label: 'Install' },
    intro: {
      badge: 'Gantt chart software · Mac and Windows',
      title: 'Plan your team’s work on one Gantt chart.',
      body: 'Lay out goals, projects and their phases on a timeline. Link what depends on what, and move dates by dragging a bar or telling Claude what changed. Then present it to stakeholders or export it in one click.',
    },
    install: {
      name: 'Install', eyebrow: 'Get Roadmap',
      title: 'Your next plan is two clicks away.',
      body: 'A normal installer for Mac and Windows. No terminal, no setup.',
      actions: [
        { label: 'Download for Mac', note: '.dmg', href: REPO + '/releases/latest', icon: 'download', primary: true },
        { label: 'Download for Windows', note: '.exe', href: REPO + '/releases/latest', icon: 'download' },
      ],
      steps: [
        { title: 'Open the installer', body: 'Drag Roadmap to Applications on a Mac, or run the .exe on Windows. It isn’t signed yet: on a Mac, open it once, then choose Open Anyway in System Settings › Privacy & Security. On Windows, choose More info › Run anyway.' },
        { title: 'Start a plan', body: 'Choose New plan and describe it in a sentence, or double-click any .roadmap file.' },
        { title: 'Turn on Claude', body: 'Install Claude Code and sign in with your Claude account. Roadmap uses it to draft and update your plans.' },
      ],
    },
    end: {
      name: 'At a glance',
      title: 'One chart, in a file you own.',
      facts: [
        { value: 'Mac and Windows', label: 'A desktop app with a normal installer.' },
        { value: '.roadmap', label: 'Plans are plain-text files you can keep in git.' },
        { value: 'Claude Code', label: 'Drafts and updates plans with your own Claude account.' },
      ],
      footnote: 'Plans are ordinary files. Keep them in a shared drive or a git repository and everyone sees the same thing.',
      links: [{ label: 'GitHub', href: REPO }, { label: 'More tools', href: '../' }],
    },
  })
    .slide({
      name: 'One line', color: '#4a6cff', focus: '#rm-wallets',
      title: 'One line per initiative',
      body: 'Goals hold initiatives. Each initiative’s discovery, build, external waits, beta and launch share one row. Work that runs in parallel stacks into its own lane in the same row, like the Apple and Google reviews here.',
    }, (s) => s
      .wait(300)
      .note('#rm-wbeta', { place: 'bottom', body: 'Reviews, beta and launch: one row for the whole initiative.', ms: 2200 })
      .unnote()
      .note('#rm-google', { place: 'bottom', body: 'Parallel work gets its own lane, in the same row.' }))
    .slide({
      name: 'Dependencies', color: '#71717a', focus: '#rm-wallets',
      title: 'See what waits on what',
      body: 'Lines show dependencies. Beta can’t start until both payment reviews are done. If one runs late, everything after it is flagged.',
    }, (s) => s
      .set('#rm-chart', { add: 'rm-show-links' })
      .wait(500)
      .note('#rm-link-apple', { place: 'top', body: 'Beta waits on both reviews.', ms: 1800 })
      .unnote()
      // Apple's review runs two weeks late, and the line turns orange
      .set('#rm-apple', { vars: { len: 1.27 }, add: 'is-late' })
      .set('#rm-link-apple', { vars: { at: 1.87, len: 0.1 }, add: 'is-late' })
      .wait(700)
      .show('#rm-apple-late')
      .set('#rm-wbeta', { add: 'is-risk' })
      .wait(300)
      .note('#rm-wbeta', { place: 'bottom', body: 'Apple is 14 days late, so Beta is flagged straight away.' }))
    .slide({
      name: 'Agreed dates', color: '#45c75b', focus: ['#rm-wallets', '#rm-date-card'],
      title: 'Agreed dates and goals',
      body: 'A dashed diamond is a goal that can move. Mark a date as agreed by every stakeholder and it turns solid. Claude never moves an agreed date.',
    }, (s) => s
      .note('#rm-wlaunch', { place: 'top', body: 'A dashed diamond: a goal, free to move.', ms: 1800 })
      .unnote()
      .click('#rm-wlaunch')
      .show('#rm-date-card').wait(500)
      .click('#rm-agree', { props: { add: 'is-on' } })
      .set('#rm-wlaunch', { remove: 'rm-goal', add: 'rm-agreed' })
      .wait(400)
      .note('#rm-wlaunch', { place: 'top', body: 'Agreed: solid, and Claude won’t move it.', ms: 2000 })
      .unnote()
      .hide('#rm-date-card'))
    .slide({
      name: 'Freezes', color: '#94a3b8', focus: '#rm-chart',
      title: 'Release freezes',
      body: 'Mark the days nothing ships, like a holiday code freeze. Work carries on through it, but a launch planned inside it is flagged. A freeze can cover the whole plan or just one goal.',
    }, (s) => s
      .show('#rm-freeze').wait(600)
      .note('#rm-freeze b', { place: 'right', body: 'Dec 18 – Jan 4: nothing ships, work carries on.' }))
    .slide({
      name: 'Drag', color: '#2a9ba3', focus: ['#rm-subs', '#rm-log-card'],
      title: 'Drag a bar to change its dates',
      body: 'Drag a bar sideways and only that bar moves. Anything that now clashes is flagged, and you’re asked whether to log the change.',
    }, (s) => s
      .drag('#rm-subs-beta', { vars: { at: 5 } }, { ms: 800 })
      .show('#rm-log-card').wait(500)
      .note('#rm-subs-beta', { place: 'bottom', body: 'Only Beta moved, two weeks later.', ms: 1600 })
      .unnote()
      .click('#rm-log-it')
      .hide('#rm-log-card')
      .toast('Logged: Substitutions · Beta → Mar 1'))
    .slide({
      name: 'Ask Claude', color: '#18181b', focus: ['#rm-prompt', '#rm-wallets', '#rm-claude-card'],
      title: 'Or just say what changed',
      body: 'Type it the way you’d say it in Slack. Claude shows what would move on the chart. Nothing changes until you apply it.',
    }, (s) => s
      .click('#rm-prompt')
      .type('#rm-prompt .lk-prompt-text', 'Apple Pay review needs two more weeks', { speed: 40, keys: false })
      .click('#rm-prompt .lk-prompt-send')
      .set('#rm-prompt .lk-prompt-text', { text: '' })
      .set('#rm-wallets', { add: 'is-preview' })
      .show('#rm-wbeta-ghost')
      .show('#rm-claude-card').wait(1200)
      .note('#rm-wbeta-ghost', { place: 'top', body: 'A preview first: where Beta would go. Nothing has moved yet.', ms: 2200 })
      .unnote()
      .click('#rm-apply')
      .hide('#rm-claude-card')
      .set('#rm-wallets', { remove: 'is-preview' })
      .hide('#rm-wbeta-ghost')
      .set('#rm-wbeta', { vars: { at: 2.45, len: 1 }, add: 'is-clash' })
      .set('#rm-link-apple', { vars: { at: 1.87, len: 0.58 } })
      .wait(800)
      .note('#rm-wbeta', { place: 'bottom', body: 'Applied. Beta now ends on launch day, so it is flagged.' }))
    .slide({
      name: 'Plan health', color: '#dc2626', focus: ['#rm-health', '#rm-wallets', '#rm-health-badge'],
      title: 'Problems find you',
      body: 'Late blockers, clashing dependencies and broken rules are flagged. Claude suggests ways out, and each one is previewed on the chart before you apply it.',
    }, (s) => s
      .set('#rm-health-badge', { text: '4 to look at' })
      .click('#rm-health-badge')
      .show('#rm-health').wait(700)
      .click('#rm-opt-a', { props: { add: 'is-on' } })
      .set('#rm-wbeta', { vars: { len: 0.57 }, add: 'is-ghost' })
      .wait(900)
      .note('#rm-opt-a', { place: 'left', body: 'Each way out is previewed on the chart.', ms: 1800 })
      .unnote()
      .click('#rm-apply-opt')
      .set('#rm-wbeta', { remove: ['is-clash', 'is-ghost'] })
      .hide('#rm-health')
      .set('#rm-health-badge', { text: '3 to look at' })
      .toast('Beta shortened to Dec 14 – Dec 31. Launch stays on Jan 14.'))
    .slide({
      name: 'Detail', color: '#a855f7', focus: ['#rm-views', '#rm-main'],
      title: 'The right detail for whoever’s looking',
      body: 'Weeks puts every phase on its own row, for the team. Months shows one line per initiative, for R&D. High level shows what shipped, what’s coming soon and what’s later, with risks, for leadership. External is the same for customers, in words written for them, with nothing internal.',
    }, (s) => s
      .click('#rm-views span:nth-child(3)')
      .call(({ $, $$ }) => { $$('#rm-views span').forEach((e, k) => e.classList.toggle('is-on', k === 2)); })
      .hide('#rm-chart').show('#rm-hl').wait(400)
      .note('#rm-hl-soon .rm-hl-card', { place: 'bottom', body: 'High level: shipped, soon and later, with risks. For leadership.', ms: 2400 })
      .unnote()
      .click('#rm-views span:nth-child(4)')
      .call(({ $$ }) => { $$('#rm-views span').forEach((e, k) => e.classList.toggle('is-on', k === 3)); })
      .set('#rm-hl', { add: 'is-external' })
      .wait(300)
      .note('#rm-hl-soon .rm-hl-card', { place: 'bottom', body: 'External: for customers. Nothing internal.', ms: 2400 })
      .unnote()
      .call(({ $$ }) => { $$('#rm-views span').forEach((e, k) => e.classList.toggle('is-on', k === 1)); })
      .set('#rm-hl', { remove: 'is-external' })
      .hide('#rm-hl').show('#rm-chart'))
    .slide({
      name: 'History', color: '#22c55e', focus: ['#rm-history'],
      title: 'Every change, with who and why',
      body: 'Each change is a revision you can revert to. The date log groups the moves you chose to log, ready to copy for stakeholders as text or a picture.',
    }, (s) => s
      .click('#rm-history-btn')
      .show('#rm-history').wait(600)
      .hover('#rm-rev-drag', { add: 'is-hover' })
      .note('#rm-rev-drag .rm-revert', { place: 'left', body: 'Any revision, one click back.', ms: 2200 })
      .unnote()
      .set('#rm-rev-drag', { remove: 'is-hover' })
      .hide('#rm-history'))
    .slide({
      name: 'Present', color: '#0ea5e9', focus: ['#rm-present', '#rm-slide'],
      title: 'Presentation mode',
      body: 'Present the plan as slides with your logo and colours. Say who’s in the room, the team, R&D, leadership or customers, and the slides show the right detail. Or export it as interactive HTML, SVG or PNG.',
    }, (s) => s
      .click('#rm-present-btn')
      .show('#rm-present').wait(700)
      .note('#rm-present .rm-pick', { place: 'right', body: 'Who’s in the room decides the detail.', ms: 2000 })
      .unnote()
      .click('#rm-start')
      .hide('#rm-present')
      .show('#rm-slide').wait(500)
      .key('ArrowRight', { label: 'Next slide' }))
    .slide({
      name: 'Plain text', color: '#52525b', focus: ['#rm-file', '#rm-wallets'],
      title: 'Your plan is a text file',
      body: 'Every bar on the chart is one line in shop.roadmap. Edit it in the app, a text editor, a git pull or Claude Code. The chart updates straight away and keeps a history.',
    }, (s) => s
      .hide('#rm-slide')
      .show('#rm-file')
      .set('#rm-body', { add: 'has-file' })
      .wait(700)
      .click('#rm-code [data-line="10"]', { props: { add: 'is-sel' } })
      .set('#rm-wbeta', { add: 'is-found' })
      .note('#rm-wbeta', { place: 'bottom', body: 'Click a line to find its bar.', ms: 2200 })
      .unnote()
      .set('#rm-wbeta', { remove: 'is-found' }))
    .slide({
      name: 'Company', color: '#8b5cf6', focus: '#rm-company',
      title: 'Roll every team into one roadmap',
      body: 'A company view combines several team plans into one high-level chart. Links between teams are drawn and checked, so a slip in Platform shows up in Shopping straight away. Any initiative opens its team’s plan.',
    }, (s) => s
      .set('#rm-body', { remove: 'has-file' }).hide('#rm-file')
      .show('#rm-company').wait(700)
      .note('#rm-co-platform', { place: 'bottom', body: 'Platform’s plan, Delivery’s, Data’s: one chart.', ms: 1800 })
      .unnote()
      .drag('#rm-co-identity', { vars: { len: 3.06 } }, { ms: 700 })
      .set('#rm-co-identity', { text: 'Sep 14 – Jan 1' })
      .set('#rm-co-subs', { add: 'is-clash' })
      .set('#rm-co-links', { text: '1 link broken', remove: 'lk-tone-gray', add: 'lk-tone-red' })
      .note('#rm-co-subs', { place: 'bottom', body: 'Shared identity slips 3 weeks: Substitutions is flagged in Shopping.' }));
}
