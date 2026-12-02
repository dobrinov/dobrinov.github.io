// Circle's landing page: a tour of a fake Circle window, made with Landing.
// The screen copies the real browser (ui/sidebar.html and ui/palette.html in the circle repo):
// a frame in the space's colour, the sidebar with the address and the tabs, and rounded pages.
// The sites in it are made up.
import { tour, ui, h, svg, icon } from '../_landing/index.js';

const REPO = 'https://github.com/dobrinov/circle';
const RELEASES = REPO + '/releases/latest';

const I = (d, o = {}) => svg(`<svg class="cc-i" viewBox="0 0 16 16" width="${o.size || 16}" height="${o.size || 16}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`);
const ICON = {
  sidebar: '<rect x="2" y="3" width="12" height="10" rx="2"/><path d="M6 3v10"/>',
  back: '<path d="M10 3.5L5.5 8 10 12.5"/>',
  fwd: '<path d="M6 3.5L10.5 8 6 12.5"/>',
  reload: '<path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5V5h-2.5"/>',
  lock: '<rect x="4" y="7" width="8" height="6" rx="1.5"/><path d="M5.8 7V5.3a2.2 2.2 0 0 1 4.4 0V7"/>',
  folder: '<path d="M2.5 4.5h4l1.2 1.5h5.8v6.5h-11z"/>',
  caret: '<path d="M4.5 6.5L8 10l3.5-3.5"/>',
  plus: '<path d="M8 3v10M3 8h10"/>',
  download: '<path d="M8 2.5v8M4.5 7.5L8 11l3.5-3.5M3 13.5h10"/>',
  search: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/>',
  globe: '<circle cx="8" cy="8" r="5.5"/><path d="M2.5 8h11M8 2.5c2 2 2 9 0 11M8 2.5c-2 2-2 9 0 11"/>',
  history: '<path d="M2.5 8a5.5 5.5 0 1 0 1.7-4M2.5 2.5v2.5H5M8 5v3l2 1.5"/>',
  dots: '<circle cx="4" cy="8" r=".8" fill="currentColor"/><circle cx="8" cy="8" r=".8" fill="currentColor"/><circle cx="12" cy="8" r=".8" fill="currentColor"/>',
};

// a site's icon: a letter on a colour, the way Circle draws sites without a favicon
const fav = (letter, hue) => h('span', { class: 'cc-fav', style: { '--letter-hue': hue } }, letter);
const tab = (title, letter, hue, o = {}) => h('div', { class: ['cc-tab', o.on && 'is-on', o.cls].filter(Boolean).join(' '), id: o.id },
  fav(letter, hue), h('span', { class: 'cc-tab-title' }, title), o.dev ? h('span', { class: 'cc-dev' }, 'DEV') : null, o.count ? h('span', { class: 'cc-count' }, o.count) : null);

// ——— The sidebar ———

function sidebar() {
  return h('aside', { class: 'cc-side lk-region', id: 'cc-side' },
    h('div', { class: 'cc-chrome' },
      h('span', { class: 'cc-lights' }, h('i'), h('i'), h('i')),
      I(ICON.sidebar), h('span', { class: 'cc-grow' }), I(ICON.back), I(ICON.fwd), I(ICON.reload)),
    h('div', { class: 'cc-url', id: 'cc-url' }, I(ICON.lock, { size: 13 }),
      h('span', { class: 'cc-url-text', id: 'cc-url-text' }, 'docs.example.dev/guide/routing'),
      h('span', { class: 'cc-dev', id: 'cc-url-dev', hidden: true }, 'DEV')),
    h('div', { class: 'cc-space-head' }, h('i', { class: 'cc-space-dot' }), h('b', { id: 'cc-space-name' }, 'Personal'), h('span', { class: 'cc-grow' }), I(ICON.dots)),
    // Personal
    h('div', { class: 'cc-space', id: 'cc-personal' },
      h('span', { class: 'cc-label' }, 'PINNED'),
      h('div', { class: 'cc-tab cc-folder', id: 'cc-folder' }, I(ICON.caret, { size: 13 }), I(ICON.folder), h('span', { class: 'cc-tab-title' }, 'Reading'), h('span', { class: 'cc-count' }, '2')),
      tab('Routing · Example Docs', 'E', 200, { on: true, id: 'cc-tab-docs', cls: 'cc-in-folder' }),
      tab('Weekly notes', 'N', 30, { cls: 'cc-in-folder' }),
      tab('Mail', 'M', 350),
      h('span', { class: 'cc-label' }, 'TODAY', h('em', null, 'Clear')),
      tab('Acme · dev', 'A', 140, { dev: true, id: 'cc-tab-dev' }),
      tab('Field notes on calm software', 'F', 262, { id: 'cc-tab-read' }),
      tab('Weather in Sofia', 'W', 210),
      h('div', { class: 'cc-tab cc-new' }, I(ICON.plus), h('span', { class: 'cc-tab-title' }, 'New tab'), h('kbd', null, '⌘T'))),
    // Work
    h('div', { class: 'cc-space', id: 'cc-work', hidden: true },
      h('span', { class: 'cc-label' }, 'PINNED'),
      tab('Team board', 'T', 160, { on: true }),
      tab('Calendar', 'C', 10),
      tab('Pull requests · acme/web', 'P', 280),
      h('span', { class: 'cc-label' }, 'TODAY', h('em', null, 'Clear')),
      tab('Incident review: checkout', 'I', 0),
      tab('Design system · Buttons', 'D', 300),
      h('div', { class: 'cc-tab cc-new' }, I(ICON.plus), h('span', { class: 'cc-tab-title' }, 'New tab'), h('kbd', null, '⌘T'))),
    h('div', { class: 'cc-grow' }),
    // recording controls (⌥⌘R)
    h('div', { class: 'cc-rec', id: 'cc-rec', hidden: true },
      h('b', null, 'Record this tab'),
      h('span', { class: 'cc-seg', id: 'cc-rec-kind' }, h('span', { class: 'is-on' }, 'Video'), h('span', { id: 'cc-rec-gif' }, 'GIF')),
      h('span', { class: 'cc-rec-btn', id: 'cc-rec-start' }, h('i'), h('span', { id: 'cc-rec-label' }, 'Start recording'))),
    // an agent is driving the browser
    h('div', { class: 'cc-agent', id: 'cc-agent', hidden: true }, h('i', { class: 'cc-pulse' }), h('b', null, 'Agent in control'), h('span', { class: 'cc-agent-stop', id: 'cc-agent-stop' }, 'Stop')),
    h('div', { class: 'cc-foot' }, I(ICON.download),
      h('span', { class: 'cc-dots', id: 'cc-dots' }, h('i', { class: 'is-on', id: 'cc-dot-1' }), h('i', { id: 'cc-dot-2' }), h('i')),
      I(ICON.plus)));
}

// ——— The pages ———

function docsPage() {
  return h('div', { class: 'cc-site cc-docs' },
    h('div', { class: 'cc-site-bar' }, fav('E', 200), h('b', null, 'Example Docs'), h('span', null, 'Guide'), h('span', null, 'API'), h('span', null, 'Examples'), h('span', { class: 'cc-grow' }), h('span', { class: 'cc-search' }, I(ICON.search, { size: 13 }), 'Search docs')),
    h('div', { class: 'cc-docs-body' },
      h('nav', { class: 'cc-docs-nav' }, ['Introduction', 'Installation', 'Routing', 'Data loading', 'Forms', 'Deploying'].map((t) => h('span', { class: t === 'Routing' ? 'is-on' : null }, t))),
      h('article', { class: 'cc-article', id: 'cc-article' },
        h('span', { class: 'cc-eyebrow' }, 'GUIDE'),
        h('h1', null, 'Routing'),
        h('p', null, 'Every file in the routes folder becomes a page. Nested folders become nested URLs, and a file named after a parameter in brackets matches any value in that part of the address.'),
        h('pre', null, 'routes/\n  index.js          →  /\n  orders/\n    index.js        →  /orders\n    [id].js         →  /orders/:id'),
        h('h2', null, 'Loading data'),
        h('p', null, 'Export a load function next to the page. It runs before the page renders, on the server for the first visit and in the browser after that.'))));
}

function appPage() {
  return h('div', { class: 'cc-site cc-app' },
    h('div', { class: 'cc-site-bar' }, fav('A', 140), h('b', null, 'Acme'), h('span', null, 'Orders'), h('span', null, 'Customers'), h('span', null, 'Reports'), h('span', { class: 'cc-grow' }), ui.avatar('Maya Chen', { size: 26 })),
    h('div', { class: 'cc-app-body', id: 'cc-app-body' },
      h('h1', null, 'Orders', h('span', { class: 'cc-new-btn', id: 'cc-new-order' }, '+ New order')),
      h('div', { class: 'cc-stats' },
        ui.stat('Orders today', '1,284', { delta: '+12%', trend: [8, 9, 7, 11, 12, 10, 14] }),
        ui.stat('Revenue', '€48.2k', { delta: '+6%', trend: [5, 6, 6, 7, 6, 8, 9] }),
        ui.stat('Refunds', '23', { delta: '-4', trend: [9, 7, 8, 6, 5, 6, 4] })),
      ui.table({ id: 'cc-orders', columns: ['Order', 'Customer', 'Total', 'Status'], rows: [
        { id: 'cc-order-1', cells: ['#10482', 'Lena Ivanova', '€84.00', 'Paid'] },
        ['#10481', 'Tom Becker', '€12.50', 'Paid'],
        ['#10480', 'Aiko Tanaka', '€230.10', 'Refunded'],
        ['#10479', 'Sam Okafor', '€41.90', 'Paid'],
      ] })));
}

const readPage = () => h('div', { class: 'cc-site cc-read' },
  h('article', null,
    h('span', { class: 'cc-eyebrow' }, 'ESSAY · 8 MIN'),
    h('h1', null, 'Field notes on calm software'),
    h('p', null, 'Calm software stays out of the way until you need it. It does not count your unread anything, it does not make the next thing louder than the last, and it puts what you are doing in the middle of the screen.'),
    h('p', null, 'A browser is the hardest place to get this right: it is a window onto every other piece of software, most of which wants your attention.')));

// DevTools, docked to the right or the bottom
const devtools = () => h('div', { class: 'cc-devtools', id: 'cc-devtools', hidden: true },
  h('div', { class: 'cc-dt-tabs' }, ['Elements', 'Console', 'Sources', 'Network', 'Performance'].map((t, k) => h('span', { class: k === 0 ? 'is-on' : null }, t)), h('span', { class: 'cc-grow' }), h('span', { class: 'cc-dt-dock', id: 'cc-dt-dock' }, '⊟')),
  h('div', { class: 'cc-dt-body' },
    ui.code(`<main class="orders">
  <h1>Orders
    <button class="new">+ New order</button>
  </h1>
  <section class="stats">…</section>
  <table id="orders">
    <tr data-id="10482">…</tr>`, { id: 'cc-dt-code' }),
    h('div', { class: 'cc-dt-styles' }, h('b', null, 'Styles'), h('code', null, '.new {\n  padding: 6px 12px;\n  border-radius: 8px;\n  background: #2f7d4f;\n}'))));

// Spotlight (⌘K): the command bar over the blurred page
const result = (ico, title, meta, o = {}) => h('div', { class: ['cc-res', o.on && 'is-on'].filter(Boolean).join(' '), id: o.id }, ico, h('span', { class: 'cc-res-title' }, title), h('span', { class: 'cc-res-meta' }, meta));
const spotlight = () => h('div', { class: 'cc-spot', id: 'cc-spot', hidden: true },
  h('div', { class: 'cc-palette', id: 'cc-palette' },
    h('div', { class: 'cc-pal-input' }, I(ICON.search), h('span', { class: 'cc-pal-text', id: 'cc-pal-text', 'data-placeholder': 'Search tabs, history or the web' }), h('kbd', null, 'esc')),
    h('div', { class: 'cc-pal-list', id: 'cc-pal-list', hidden: true },
      h('span', { class: 'cc-pal-label' }, 'Open tabs'),
      result(fav('I', 0), 'Incident review: checkout', 'Switch to tab · Work', { on: true, id: 'cc-res-tab' }),
      h('span', { class: 'cc-pal-label' }, 'History'),
      result(I(ICON.history), 'Checkout errors after the deploy · notes', 'Yesterday', { id: 'cc-res-hist' }),
      h('span', { class: 'cc-pal-label' }, 'Search'),
      result(I(ICON.globe), 'checkout', 'Search the web', { id: 'cc-res-web' }))));

// Agent: Claude Code in a terminal, talking to Circle's MCP server
const terminal = () => h('div', { class: 'cc-term', id: 'cc-term', hidden: true },
  h('div', { class: 'cc-term-bar' }, h('span', { class: 'cc-lights' }, h('i'), h('i'), h('i')), h('span', null, 'claude — ~/acme')),
  h('div', { class: 'cc-term-body' },
    h('div', { class: 'cc-term-you' }, '> Open the orders page, add a test order and tell me if the total is right'),
    h('div', { id: 'cc-term-1', hidden: true }, h('b', null, '● circle'), ' open_tab localhost:5173/orders'),
    h('div', { id: 'cc-term-2', hidden: true }, h('b', null, '● circle'), ' click "+ New order"'),
    h('div', { id: 'cc-term-3', hidden: true }, h('b', null, '● circle'), ' read_page'),
    h('div', { id: 'cc-term-4', class: 'cc-term-ans', hidden: true }, 'The new order shows €84.00, which matches the cart. ✓')));

// ——— The window ———

function app(wide) {
  return h('div', { class: wide ? 'cc-window has-gutters' : 'cc-window', id: 'cc-window', style: { '--hue': 262 } },
    sidebar(),
    h('div', { class: 'cc-main', id: 'cc-main' },
      h('div', { class: 'cc-pages', id: 'cc-pages' },
        h('div', { class: 'cc-page lk-region', id: 'cc-page-1' }, h('div', { class: 'cc-view', id: 'cc-view-docs' }, docsPage()), h('div', { class: 'cc-view', id: 'cc-view-read', hidden: true }, readPage()), h('div', { class: 'cc-view', id: 'cc-view-work', hidden: true }, workPage())),
        h('div', { class: 'cc-page lk-region', id: 'cc-page-2', hidden: true }, appPage())),
      devtools(),
      h('i', { class: 'cc-stripe-anchor', id: 'cc-stripe-anchor' })),
    spotlight(),
    terminal(),
    h('div', { class: 'cc-toast-rec', id: 'cc-saved', hidden: true }, I(ICON.download), h('span', null, h('b', null, 'acme-orders.gif'), ' saved to Downloads')));
}

// The Work space's first pinned tab
function workPage() {
  const col = (name, cards) => h('div', { class: 'cc-col' }, h('b', null, name), cards.map((c) => h('span', null, c)));
  return h('div', { class: 'cc-site cc-board' },
    h('div', { class: 'cc-site-bar' }, fav('T', 160), h('b', null, 'Team board'), h('span', null, 'Sprint 48'), h('span', { class: 'cc-grow' }), ui.avatars(['Maya Chen', 'Tom Becker', 'Aiko Tanaka', 'Sam Okafor'], { size: 24 })),
    h('div', { class: 'cc-cols' },
      col('To do', ['Refund emails in Bulgarian', 'Saved carts on mobile']),
      col('In progress', ['Checkout error after deploy', 'New order dialog']),
      col('Done', ['Faster search', 'Dark mode for receipts', 'Orders export'])));
}

function screen() {
  const vw = typeof innerWidth === 'number' ? innerWidth : 1440;
  return ui.scaled(app(vw >= 700), { width: vw < 700 ? 1000 : 1280 });
}

// ——— The Themes slide switches the whole tour, then puts the visitor's theme back ———

let visitorTheme = null, shownTheme = null;
function flipTheme({ tour: t, replay }) {
  if (replay) return;
  if (visitorTheme == null) {
    visitorTheme = t.theme;
    t.root.addEventListener('landing:slide', () => restoreTheme({ tour: t }), { once: true });
  }
  shownTheme = t.theme === 'dark' ? 'light' : 'dark';
  t.setTheme(shownTheme, { store: false });
}
function restoreTheme({ tour: t }) {
  if (visitorTheme == null) return;
  if (t.theme === shownTheme && t.theme !== visitorTheme) t.setTheme(visitorTheme, { store: false });
  visitorTheme = shownTheme = null;
}

// ——— The tour ———

export default function circleTour(target) {
  return tour(target, {
    product: { name: 'Circle', logo: './icon.png' },
    themes: ['light', 'dark'],
    screen,
    cta: { label: 'Download' },
    intro: {
      badge: 'A browser for macOS, Windows and Linux · open source',
      title: 'The arc, completed.',
      body: 'Circle is a calm, sidebar-first browser built on Chromium and written in Rust. Your tabs live in a sidebar, organised into spaces, with everything else one keystroke away.',
      secondary: 'Download Circle',
    },
    end: {
      name: 'Download', eyebrow: 'Get Circle',
      title: 'Free, open source, for every platform.',
      body: 'The latest release for macOS 12 or later, Windows 10 or later (64-bit) and Linux (x86_64 and arm64). It updates itself in the background.',
      actions: [
        { label: 'Download for macOS', note: 'Apple Silicon and Intel', href: RELEASES, icon: 'download', primary: true },
        { label: 'Windows', note: '.exe or .zip', href: RELEASES, icon: 'download' },
        { label: 'Linux', note: '.deb or .tar.gz', href: RELEASES, icon: 'download' },
      ],
      facts: [
        { value: 'Rust on Chromium', label: 'Built on the Chromium Embedded Framework, so every site works.' },
        { value: 'MCP server', label: 'Agents like Claude Code can drive it, once you allow them.' },
        { value: 'More inside', label: 'Folders, renamed tabs, history you control, downloads, bug reports, a private space.' },
      ],
      steps: [
        { title: 'Install it', body: 'macOS isn’t notarized yet: if it says it “could not verify” Circle, choose Done, then System Settings → Privacy & Security → Open Anyway.' },
        { title: 'Press ⌘K', body: 'Spotlight opens any tab, site or page from your history. On Windows and Linux, use Ctrl in place of ⌘.' },
        { title: 'Let your agent in', body: 'claude mcp add circle -- /Applications/Circle.app/Contents/MacOS/circle-mcp, then “Allow Agent Control” in the command bar.' },
      ],
      footnote: 'Prefer to build it yourself? See Building in the README.',
      links: [{ label: 'GitHub', href: REPO }, { label: 'Report a bug', href: REPO + '/issues' }, { label: 'More tools', href: '../' }],
    },
  })
    .slide({
      name: 'Sidebar and spaces', color: '#7c5cff', focus: '#cc-side',
      title: 'Your tabs, in a sidebar, in spaces',
      body: 'Tabs live in a sidebar instead of a strip across the top. Keep work, side projects and reading apart in spaces, each with its own pinned tabs and its own colour.',
    }, (s) => s
      .wait(300)
      .note('#cc-folder', { place: 'right', body: 'Pinned tabs, grouped into folders.', ms: 1800 })
      .unnote()
      .key('Ctrl+2', { label: 'Switch space' })
      .set('#cc-window', { vars: { hue: 180 } })
      .set('#cc-space-name', { text: 'Work' })
      .hide('#cc-personal').show('#cc-work')
      .hide('#cc-view-docs').show('#cc-view-work')
      .set('#cc-url-text', { text: 'board.acme.app/sprint-48' })
      .set('#cc-dot-1', { remove: 'is-on' }).set('#cc-dot-2', { add: 'is-on' })
      .wait(500)
      .note('#cc-space-name', { place: 'right', body: 'Work: its own tabs, its own colour.', ms: 2000 })
      .unnote()
      .key('Ctrl+1', { label: 'Back to Personal' })
      .set('#cc-window', { vars: { hue: 262 } })
      .set('#cc-space-name', { text: 'Personal' })
      .hide('#cc-work').show('#cc-personal')
      .hide('#cc-view-work').show('#cc-view-docs')
      .set('#cc-url-text', { text: 'docs.example.dev/guide/routing' })
      .set('#cc-dot-2', { remove: 'is-on' }).set('#cc-dot-1', { add: 'is-on' }))
    .slide({
      name: 'Spotlight', color: '#2a9ba3', focus: '#cc-palette',
      title: 'Spotlight, for tabs and the web',
      body: 'Press ⌘K and start typing. Jump to an open tab in any space, open a site in a new tab, search the web, or find that page from yesterday in your history.',
    }, (s) => s
      .key('Mod+K', { label: 'Spotlight' })
      .show('#cc-spot').wait(300)
      .type('#cc-pal-text', 'checkout', { speed: 70 })
      .show('#cc-pal-list').wait(400)
      .note('#cc-res-tab', { place: 'left', body: 'An open tab, in another space.', ms: 1700 })
      .unnote()
      .note('#cc-res-hist', { place: 'left', body: 'That page from yesterday.', ms: 1700 })
      .unnote()
      .key('Enter'))
    .slide({
      name: 'Split view', color: '#4a6cff', focus: '#cc-pages',
      title: 'Split view, side by side or stacked',
      body: 'Read the docs next to the thing you’re building. Split with ⌘⇧= or a tab’s right-click menu, and stack the pages with ⌘⇧-.',
    }, (s) => s
      .hide('#cc-spot')
      .key('Mod+Shift+=', { label: 'Split view' })
      .show('#cc-page-2')
      .set('#cc-pages', { add: 'is-split' })
      .wait(1600)
      .key('Mod+Shift+-', { label: 'Stack them' })
      .set('#cc-pages', { add: 'is-stacked' })
      .wait(1600)
      .set('#cc-pages', { remove: 'is-stacked' }))
    .slide({
      name: 'Light and dark', color: '#52525b', focus: '#cc-window',
      title: 'Light, dark, or your system’s',
      body: 'Circle follows your system or stays light or dark, and websites that support dark mode switch with it. This page does too: try it.',
      action: { label: 'Switch the theme', repeat: true, run: (s) => s.call(({ tour: t, replay }) => { if (!replay) t.toggleTheme(); }) },
    }, (s) => s
      .set('#cc-pages', { remove: 'is-split' }).hide('#cc-page-2')
      .wait(500)
      .call(flipTheme)
      .note('#cc-article h1', { place: 'right', body: 'The sites switch with it.', ms: 2400 })
      .unnote()
      .call(restoreTheme)
      .wait(800))
    .slide({
      name: 'DevTools', color: '#e11d48', focus: ['#cc-devtools', '#cc-page-2'],
      title: 'DevTools, docked where you want them',
      body: 'Chrome’s developer tools, docked to the right, the bottom or in their own window. Drag the edge to resize. ⌥⌘I or right-click › Inspect Element.',
    }, (s) => s
      .click('#cc-tab-dev')
      .hide('#cc-page-1').show('#cc-page-2')
      .set('#cc-tab-docs', { remove: 'is-on' }).set('#cc-tab-dev', { add: 'is-on' })
      .set('#cc-url-text', { text: 'localhost', attrs: { 'data-port': ':5173/orders' } }).show('#cc-url-dev')
      .set('#cc-main', { add: 'is-dev' })
      .key('Alt+Mod+I', { label: 'Developer tools' })
      .show('#cc-devtools').set('#cc-main', { add: 'has-dt' })
      .wait(1600)
      .click('#cc-dt-dock')
      .set('#cc-main', { add: 'dt-bottom' })
      .wait(600)
      .note('#cc-dt-dock', { place: 'left', body: 'Right, bottom, or a window of their own.', ms: 2000 })
      .unnote())
    .slide({
      name: 'Dev server', color: '#d97706', focus: ['#cc-url', '#cc-tab-dev', '#cc-page-2'],
      title: 'Your dev server, clearly marked',
      body: 'Tabs on localhost get a DEV badge and the address bar shows the port, so you never confuse your local build with production. On macOS the page frame picks up soft stripes too.',
    }, (s) => s
      .hide('#cc-devtools').set('#cc-main', { remove: ['has-dt', 'dt-bottom'] })
      .wait(400)
      .note('#cc-url', { place: 'right', body: 'DEV, and the port, in the address bar.', ms: 2000 })
      .unnote()
      .note('#cc-tab-dev', { place: 'right', body: 'And on the tab.', ms: 1600 })
      .unnote()
      .note('#cc-stripe-anchor', { place: 'left', body: 'On macOS, soft stripes frame the page.' }))
    .slide({
      name: 'Record', color: '#dc2626', focus: ['#cc-rec', '#cc-page-2', '#cc-saved'],
      title: 'Record the page as a video or GIF',
      body: 'Press ⌥⌘R, pick Video or GIF and press Start. Show the bug or the feature, press Stop, and the file lands in your Downloads.',
    }, (s) => s
      .key('Alt+Mod+R', { label: 'Record the tab' })
      .show('#cc-rec').wait(500)
      .click('#cc-rec-gif')
      .set('#cc-rec-kind span', { remove: 'is-on' }).set('#cc-rec-gif', { add: 'is-on' })
      .click('#cc-rec-start')
      .set('#cc-rec', { add: 'is-recording' }).set('#cc-rec-label', { text: 'Stop · 0:04' })
      .set('#cc-page-2', { add: 'is-recording' })
      .click('#cc-new-order', { props: { add: 'is-pressed' } })
      .set('#cc-order-1', { add: 'is-new' })
      .wait(900)
      .click('#cc-rec-start')
      .set('#cc-rec', { remove: 'is-recording' }).set('#cc-page-2', { remove: 'is-recording' }).set('#cc-rec-label', { text: 'Start recording' })
      .hide('#cc-rec')
      .show('#cc-saved').wait(2200))
    .slide({
      name: 'AI agents', color: '#18181b', focus: ['#cc-term', '#cc-agent', '#cc-page-2'],
      title: 'A browser your agent can drive',
      body: 'Circle ships an MCP server, so agents like Claude Code can open tabs, read pages, click and type in your real browser. It’s off until you allow it, the sidebar shows when an agent is in control, and one click stops it.',
    }, (s) => s
      .hide('#cc-saved')
      .set('#cc-order-1', { remove: 'is-new' }).set('#cc-new-order', { remove: 'is-pressed' })
      .show('#cc-term').wait(900)
      .show('#cc-agent').show('#cc-term-1')
      .note('#cc-agent', { place: 'right', body: 'You always see when an agent is driving.', ms: 2000 })
      .unnote()
      .show('#cc-term-2')
      .click('#cc-new-order', { props: { add: 'is-pressed' } })
      .set('#cc-order-1', { add: 'is-new' })
      .show('#cc-term-3').wait(700)
      .show('#cc-term-4').wait(600)
      .note('#cc-agent-stop', { place: 'right', body: 'One click takes control back.' }));
}
