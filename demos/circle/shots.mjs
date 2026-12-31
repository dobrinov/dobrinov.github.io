// What the film on /tools/circle/ shows: Circle's own pages (from a checkout of the circle repository
// next to this one) in the states the film needs, plus the made-up websites from pages.mjs.
//   node ../landingpage/bin/landing.mjs capture demos/circle/shots.mjs
// Run it again when Circle's look changes.
import { pages } from './pages.mjs';

const svg = (s) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${s}</svg>`);
const tile = (c, s) => svg(`<rect width="32" height="32" rx="8" fill="${c}"/>${s}`);
const I = {
  cabin: tile('#2F5D4A', '<path d="M6 17 16 8l10 9v8H6z" fill="#F3E3C6"/><path d="M13 25v-6h6v6z" fill="#C4622D"/>'),
  trail: tile('#E9A23B', '<path d="M4 25 13 10l5 8 3-4 7 11z" fill="#fff"/>'),
  book: tile('#7A4FC2', '<path d="M8 9h7v14H8zM17 9h7v14h-7z" fill="#fff"/>'),
  pot: tile('#C8483C', '<path d="M8 14h16v6a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4z" fill="#fff"/><path d="M7 11h18" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'),
  note: tile('#1F8FB3', '<path d="M9 11h14M9 16h14M9 21h8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'),
  sun: tile('#3B7DD8', '<circle cx="16" cy="16" r="6.5" fill="#FFD766"/>'),
  board: tile('#14593A', '<rect x="7" y="8" width="5" height="16" rx="1.5" fill="#fff"/><rect x="13.5" y="8" width="5" height="11" rx="1.5" fill="#fff"/><rect x="20" y="8" width="5" height="7" rx="1.5" fill="#fff"/>'),
  acme: tile('#1B1F2A', '<path d="M16 7l9 18h-5l-4-9-4 9H7z" fill="#fff"/>'),
  harbor: tile('#2338B5', '<path d="M16 7v15M10 13h12M8 18c0 8 16 8 16 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>'),
  lantern: tile('#5B3E8F', '<path d="M12 9h8l2 14H10z" fill="#F4D58D"/>'),
  boat: tile('#2B6E78', '<path d="M6 19h20l-4 6H10zM16 7l8 10H16z" fill="#fff"/>'),
  code: tile('#454C5E', '<path d="M12 11l-5 5 5 5M20 11l5 5-5 5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'),
  chirp: tile('#C22F6D', '<circle cx="16" cy="16" r="7" fill="#fff"/>'),
};
const tab = (id, title, url, favicon, x = {}) => ({ id, title, url, favicon, live: true, agent: null, ...x });
const T = {
  cabins: tab(1, 'Cabins in Fernhill', 'https://fernhill.example/cabins', I.cabin),
  trails: tab(2, 'Winter trails', 'https://trails.example/winter', I.trail),
  recipes: tab(21, 'Recipes', 'https://recipes.example', I.pot),
  gifts: tab(22, 'Little Lantern', 'https://lantern.example/gifts', I.lantern),
  board: tab(31, 'Team board', 'https://board.acme.example/sprint-48', I.board),
  docs: tab(32, 'Routing · Harbor', 'https://harbor.example/guide/routing', I.harbor),
  incident: tab(33, 'Checkout errors after the deploy', 'https://notes.acme.example/checkout', I.note),
  orders: tab(34, 'Orders · Acme', 'http://localhost:5173/orders', I.acme),
  review: tab(35, 'Review: Refund emails', 'circle://review', I.code),
  data: tab(36, 'products.json', 'https://api.acme.example/products.json', I.code),
  readme: tab(38, 'README.md', 'https://code.acme.example/shop/README.md', I.code),
  stats: tab(39, 'Stats & Focus', 'circle://stats', I.sun),
  social: tab(40, 'chirper', 'https://chirper.example', I.chirp),
  ext: tab(42, 'Extensions', 'circle://extensions', I.boat),
  signin: tab(37, 'Paperboat', 'https://paperboat.example/signin', I.boat),
};
const TASK = 'Find a cabin for two, 12–14 Feb, under €120';
const WEEKEND = 0, WORK = 1;
const state = (x = {}) => ({
  platform: 'macos', sidebar_width: 252, sidebar_visible: true, active: 1, active_space: WEEKEND, split: null, nav: { url: '', back: true, forward: false },
  agent: { enabled: true, active: false, state: 'here', pointer: true }, task: null, recording: null, bug_report: null, update: null, undo: null, toast: null, extensions: [], downloads: [], closed: [], archive: [], palette: {},
  favorites: [tab(11, 'Mail', 'https://post.example', I.note), tab(12, 'Weather', 'https://weather.example', I.sun), tab(13, 'Library', 'https://library.example', I.book)],
  spaces: [
    { id: 1, name: 'Weekend', hue: 226, folders: [], splits: [], pinned: [T.recipes, T.gifts], tabs: [T.cabins, T.trails] },
    { id: 2, name: 'Work', hue: 160, folders: [{ id: 41, name: 'Reading', open: false, collapsed: true, folders: [], tabs: [] }], splits: [], pinned: [T.board, T.docs], tabs: [T.incident, T.orders] },
  ],
  ...x,
});
const on = (t, x = {}) => state({ active: t.id, active_space: [T.cabins, T.trails, T.recipes, T.gifts].includes(t) ? WEEKEND : WORK, nav: { url: t.url, back: true, forward: false }, ...x });
const withTab = (s, t) => ({ ...s, spaces: s.spaces.map((sp, i) => (i === s.active_space ? { ...sp, tabs: [...sp.tabs, t] } : sp)) });
const byAgent = (s) => ({ ...s, spaces: s.spaces.map((sp) => ({ ...sp, tabs: sp.tabs.map((t) => (t.id === 1 ? { ...t, agent: true } : t)) })) });

// Before a page's own scripts: a fixed afternoon, no dice, and answers for what Circle would be asked.
const before = (data) => {
  const now = new Date(2027, 1, 4, 14, 20).getTime(), Real = Date;
  window.Date = class extends Real { constructor(...a) { super(...(a.length ? a : [now])); } static now() { return now; } };
  Math.random = () => 0;
  window.fetch = async (url, options) => {
    const key = Object.keys(data?.answers || {}).find((k) => String(url).includes(k));
    if (!key) return /^(data|blob|http)/.test(url) && !/circle/.test(url) ? Promise.reject(new Error('offline')) : new Response('{}');
    return new Response(JSON.stringify(data.answers[key]));
  };
};
const sidebar = (s, x = {}) => ({ page: 'sidebar.html', size: [252, 690], data: { state: s }, before, after: (d) => { circle.render(d.state); }, drop: ['#library', '#menu', '#picker', '#fav-card', '#edge', '#toast', 'script'], ...x });
const bar = (s, open, x = {}) => ({ page: 'palette.html', size: [1180, 690], data: { state: s, open, history: x.history }, answers: x.history,
  before: (d) => { const now = new Date(2027, 1, 4, 14, 20).getTime(); Date.now = () => now; window.fetch = async (url) => new Response(JSON.stringify(/history/.test(url) ? d.history || { visits: [], best: [] } : {})); },
  after: (d) => { circle.render(d.state); circle.open({ backdrop: true, frame: 'transparent', top: 104, ...d.open }); return new Promise((ok) => setTimeout(ok, 250)); }, ...x });

// ----- Stats & Focus -----
const usage = () => {
  const day = (seed) => {
    const r = ((s) => () => ((s = (s * 16807) % 2147483647) / 2147483647))(seed), sites = {};
    for (const [host, from, to, most] of [['board.acme.example', 9, 17, 1500], ['localhost', 9, 14, 2300], ['harbor.example', 10, 14, 900], ['notes.acme.example', 9, 13, 700], ['post.example', 8, 14, 400], ['chirper.example', 7, 9, 900], ['news.example', 8, 9, 800]]) {
      sites[host] = {};
      for (let h = from; h < to; h++) if (r() > .25) sites[host][h] = Math.round(most * (.3 + r() * .7));
    }
    return { sites, focus: 9600, turned_away: 6, breaks: 0 };
  };
  const days = {};
  for (let i = 0; i < 9; i++) { const d = new Date(2027, 1, 4 - i); days[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`] = day(97 + i * 31); }
  return { today: '2027-02-04', collect: true, running: [1], days, periods: [{ id: 1, enabled: true, name: 'Work', emoji: '💼', days: [0, 1, 2, 3, 4], from: 540, to: 1050, sites: ['chirper.example', 'news.example'], allowance: 0 }] };
};

// ----- An agent's changes to review -----
const patch = `diff --git a/src/emails/copy/index.js b/src/emails/copy/index.js
new file mode 100644
--- /dev/null
+++ b/src/emails/copy/index.js
@@ -0,0 +1,9 @@
+import en from "./en.js";
+import bg from "./bg.js";
+import fr from "./fr.js";
+
+const COPY = { en, bg, fr };
+
+export function copyFor(locale) {
+  return COPY[locale];
+}
diff --git a/src/emails/refund.js b/src/emails/refund.js
--- a/src/emails/refund.js
+++ b/src/emails/refund.js
@@ -1,10 +1,12 @@
 import { render } from "./render.js";
-import { refund } from "./copy/en.js";
+import { copyFor } from "./copy/index.js";
 
 export async function sendRefund(order, mailer) {
+  const { refund, currency } = copyFor(order.customer.locale);
+
   await mailer.send({
     to: order.customer.email,
-    subject: "Your refund is on its way",
-    body: render(refund, { order }),
+    subject: refund.subject,
+    body: render(refund.body, { order, currency }),
   });
 }
diff --git a/db/migrations/0048_customer_locale.sql b/db/migrations/0048_customer_locale.sql
new file mode 100644
--- /dev/null
+++ b/db/migrations/0048_customer_locale.sql
@@ -0,0 +1,2 @@
+ALTER TABLE customers
+  ADD COLUMN locale text NOT NULL DEFAULT 'en';
`;
const SAID = 'What if there is no copy for a language? Fall back to English.';
const talk = { id: 1, file: 'src/emails/copy/index.js', side: 'new', lines: [8, 8], round: 1, code: '  return COPY[locale];', resolved: false, messages: [{ agent: false, text: SAID, sent: false }] };
const reviewOf = (x = {}) => ({ id: 'r', title: 'Refund emails in the customer’s language', note: '', folder: 'acme/shop', round: 1, patch, threads: [], viewed: [], verdict: null, listening: true, heard: true, ...x });
const review = (r, x = {}) => ({ page: 'review.html?id=r', size: [920, 674], data: { answers: { 'review-filters': [], 'api/review': r }, hue: 160 }, before, after: (d) => { circle.setHue(d.hue); return circle.refresh?.(); }, wait: 400, ...x });

// ----- The Network tool -----
const calls = (() => {
  const at = 1000, out = [], H = { 'content-type': 'application/json' };
  const add = (id, t, ms, method, url, type, status, body, post) => out.push(
    { method: 'Network.requestWillBeSent', params: { requestId: id, loaderId: 'l', frameId: 'f', type, timestamp: at + t, wallTime: 1801750800 + t, request: { url, method, headers: H, postData: post }, initiator: { type: 'script' } } },
    { method: 'Network.responseReceived', params: { requestId: id, type, timestamp: at + t + ms * .9 / 1000, response: { url, status, statusText: status < 400 ? 'OK' : 'Unprocessable', headers: H, mimeType: 'application/json', protocol: 'h2' } } },
    { method: 'Network.loadingFinished', params: { requestId: id, timestamp: at + t + ms / 1000, encodedDataLength: body } });
  const G = 'http://localhost:5173/graphql', gql = (n, q, v) => JSON.stringify({ operationName: n, query: q, variables: v });
  add('1', .1, 84, 'POST', G, 'Fetch', 200, 4210, gql('Orders', 'query Orders($day: Date!) { orders(day: $day) { id customer total state } }', { day: '2027-02-04' }));
  add('2', .16, 31, 'GET', 'http://localhost:5173/api/customers/c_19', 'Fetch', 200, 812);
  add('3', 1.2, 126, 'POST', G, 'Fetch', 200, 390, gql('AddOrder', 'mutation AddOrder($customer: ID!, $items: [ItemInput!]!) { addOrder(customer: $customer, items: $items) { id total } }', { customer: 'c_19', items: [{ product: 'p_7', count: 2 }] }));
  add('4', 1.4, 58, 'GET', 'http://localhost:5173/api/orders/10483/receipt', 'Fetch', 200, 1630);
  add('5', 1.6, 22, 'POST', 'http://localhost:5173/api/addresses/check', 'Fetch', 422, 96, '{"postcode":"1000"}');
  return out;
})();
const bodies = { 1: { data: { orders: [{ id: '10482', customer: 'Lena Ivanova', total: 84, state: 'PAID' }] } }, 2: { id: 'c_19', name: 'Eva Novak' }, 3: { data: { addOrder: { id: '10483', total: 96 } } }, 4: { url: '/receipts/10483.pdf' }, 5: { error: 'postcode is too short' } };

// ----- Files -----
const json = JSON.stringify([['p_1', 'Paper star lamp', 38, 'home', 14], ['p_2', 'Reading blanket', 64, 'home', 6], ['p_3', 'Tea for two', 27, 'kitchen', 31], ['p_4', 'Star map print', 45, 'paper', 9], ['p_5', 'Hand-dipped candles', 19, 'home', 52], ['p_6', 'Pocket telescope', 52, 'outdoors', 3], ['p_7', 'Enamel mug', 14, 'kitchen', 77], ['p_8', 'Field notebook', 12, 'paper', 120], ['p_9', 'Wool socks', 18, 'outdoors', 41], ['p_10', 'Bird feeder', 33, 'outdoors', 8]].map(([id, name, price, category, stock]) => ({ id, name, price, category, stock })), null, 2);
const markdown = `# Acme shop\n\nThe shop, its admin and the emails it sends.\n\n## Start it\n\n\`\`\`sh\nnpm install\nnpm run dev\n\`\`\`\n\nThen open <http://localhost:5173>.\n\n## What is where\n\n| Folder | What it has |\n| --- | --- |\n| \`src/pages\` | One file for each page |\n| \`src/emails\` | Receipts, refunds and their copy |\n| \`db/migrations\` | Changes to the database |\n\n## Before you push\n\n- [x] Tests pass\n- [ ] New copy is in every language\n`;
const file = (as, kind, text, table) => ({ as, size: [920, 674], content: `<pre>${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</pre>`, data: { kind, table }, wait: 300,
  after: async (d) => {
    const run = async (path) => (0, eval)(await (await fetch(path)).text());
    if (d.kind === 'md') await run('/vendor/marked.js');
    (await run('/viewer.js'))(d.kind, 160);
    if (d.table) [...document.documentElement.lastElementChild.shadowRoot.querySelectorAll('.views button')].find((b) => b.textContent === 'Table').click();
    else if (d.kind === 'json') { const row = document.documentElement.lastElementChild.shadowRoot.querySelectorAll('.row')[1]; row.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); row.click(); }
  }, root: 'html > :last-child >>> .v' });

const EXT = [['Tweak', '0.9.0', 'Comment on any web page and send the comments to the coding agent on your machine.', true], ['Darkroom', '2.4.1', 'Adjust the brightness and contrast of any page.', false], ['Citation Helper', '1.8.0', 'Save sources as you read and copy them in the style you need.', false], ['Price History', '5.0.2', 'See how the price of a product changed over time.', false]];
const extIcon = [tile('#4A6CFF', '<path d="M10 8l12 8-6 1-3 6z" fill="#fff"/>'), tile('#1B1F2A', '<circle cx="16" cy="16" r="8" fill="#FFD766"/><path d="M16 8a8 8 0 0 1 0 16z" fill="#8A6A3F"/>'), tile('#2F5D4A', '<path d="M9 12h5v8H9zM18 12h5v8h-5z" fill="#fff"/>'), tile('#C22F6D', '<path d="M8 21l6-7 4 4 6-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>')];

const home = on(T.cabins), dark = { scheme: 'dark' };
const frame = (hue, darkMode, local) => ({
  html: '<div class="w"><i></i><i></i><i></i></div>',
  css: `.w { position:absolute; inset:0; border-radius:12px; background:${darkMode ? `hsl(${hue} 20% 16%)` : `hsl(${hue} 50% 82%)`}${local ? `; background-image:repeating-linear-gradient(135deg, hsl(${hue} 47% 66%) 0 6px, transparent 6px 12px)` : ''} }`,
});

export default {
  serve: '../../../circle/ui',
  out: '../../public/tools/circle/circle.shots.js',
  shots: {
    'side-cabins': sidebar(home),
    'side-trails': sidebar(on(T.trails)),
    'side-board': sidebar(on(T.board)),
    'side-incident': sidebar(on(T.incident)),
    'side-docs': sidebar(on(T.docs)),
    'side-split': sidebar(on(T.docs, { split: [T.docs.id, T.orders.id] })),
    'side-orders': sidebar(on(T.orders)),
    'side-task': sidebar(byAgent(on(T.cabins, { agent: { enabled: true, active: true, state: 'here', pointer: true, task: { title: TASK, step: 'Reading the page' } } }))),
    'side-away': sidebar(byAgent(on(T.trails, { agent: { enabled: true, active: true, state: 'elsewhere', tab: 'Cabins in Fernhill', pointer: true, task: { title: TASK, step: 'Typing' } } }))),
    'side-done': sidebar(on(T.trails, { task: { title: TASK, ok: true, reply: true, text: 'Birch Cabin is free: €104 a night, €208 for both nights.' } })),
    'side-review': sidebar(withTab(on(T.review, { agent: { enabled: true, active: true, state: 'review', review: 'Refund emails', pointer: true } }), T.review)),
    'side-reviewed': sidebar(withTab(on(T.review), T.review)),
    'side-data': sidebar(withTab(on(T.data), T.data)),
    'side-readme': sidebar(withTab(on(T.readme), T.readme)),
    'side-stats': sidebar(withTab(on(T.stats, { active_space: WEEKEND }), T.stats)),
    'side-social': sidebar(withTab(on(T.social, { active_space: WEEKEND }), T.social)),
    'side-ext': sidebar(withTab(withTab(on(T.ext, { active_space: WEEKEND }), T.signin), T.ext)),
    'side-rec-ask': sidebar(on(T.orders, { record_prompt: { format: 'gif', clicks: true, keys: false, tab: 'Orders · Acme' } })),
    'side-rec': sidebar(on(T.orders, { recording: { format: 'gif', since: new Date(2027, 1, 4, 14, 20).getTime() } })),
    'side-rec-done': sidebar(on(T.orders, { downloads: [{ id: 1, name: 'orders.gif', path: '/Downloads/orders.gif', percent: 100, complete: true, failed: false, at: new Date(2027, 1, 4, 14, 20).getTime() / 1000 }] }),
      { after: (d) => { circle.render({ ...d.state, downloads: [{ ...d.state.downloads[0], complete: false, percent: 90 }] }); circle.render(d.state); } }),
    'side-dark': sidebar(on(T.gifts), dark),
    'side-signin': sidebar(withTab(on(T.trails, { active: 37, nav: { url: T.signin.url, back: true } }), T.signin)),
    'side-private': sidebar((() => { const g = { ...T.gifts, id: 51 }, s = state({ active: 51, active_space: 2, nav: { url: g.url, back: true }, favorites: [] }); s.spaces.push({ id: 9, name: 'Fap', hue: 268, private: true, folders: [], splits: [], pinned: [], tabs: [g] }); return s; })(), dark),

    'bar-spotlight': bar(on(T.board), { mode: 'spotlight', text: '' }),
    'bar-checkout': bar(on(T.board), { mode: 'spotlight', text: 'checkout' }),
    'bar-task': bar(home, { mode: 'task', task: { tab: 'Cabins in Fernhill' }, text: TASK }),

    'review-new': review(reviewOf()),
    'review-write': review(reviewOf(), { after: (d) => { circle.setHue(d.hue); return new Promise((ok) => setTimeout(() => { const f = document.querySelector('section.file'); f.querySelectorAll('td.code .plusone')[7].click(); ok(); }, 300)); } }),
    'review-said': review(reviewOf({ threads: [talk] })),
    'review-send': review(reviewOf({ threads: [talk] }), { after: (d) => { circle.setHue(d.hue); return new Promise((ok) => setTimeout(() => { document.getElementById('open-finish').click(); ok(); }, 300)); } }),
    'review-sent': review(reviewOf({ threads: [{ ...talk, messages: [{ ...talk.messages[0], sent: true }] }], verdict: 'changes_requested' })),

    network: { page: 'network.html', size: [440, 674], data: { calls, bodies }, scheme: 'light',
      before: (d) => { window.fetch = async (url, o) => {
        const m = o?.body ? JSON.parse(o.body) : {};
        if (m.cmd === 'net_connect') setTimeout(() => { circle.cdpState(m.tab, true); setTimeout(() => circle.cdp(m.tab, d.calls), 30); }, 10);
        if (m.cmd === 'net_send') { const q = JSON.parse(m.message); setTimeout(() => circle.cdp(m.tab, [{ id: q.id, result: q.method === 'Page.getFrameTree' ? { frameTree: { frame: { id: 'f' } } } : q.method === 'Network.getResponseBody' ? { body: JSON.stringify(d.bodies[q.params.requestId]) } : {} }]), 5); }
        return new Response('{}'); }; },
      after: () => { circle.setHue?.(160); circle.render({ tab: 34, title: 'Orders · Acme', url: 'http://localhost:5173/orders', live: true, hue: 160, dark: false, dock: 'right' }); return new Promise((ok) => setTimeout(ok, 700)); } },

    'json-tree': file('products.json', 'json', json),
    'json-table': file('products.json', 'json', json, true),
    markdown: file('README.md', 'md', markdown),

    stats: { page: 'stats.html', size: [920, 674], data: { answers: { 'api/usage': usage() } }, before, after: () => circle.setHue(226), wait: 300 },
    guard: { page: 'guard.html?1', size: [920, 674], data: {}, before, after: () => circle.render({ hue: 226, host: 'chirper.example', tab: 1, break_minutes: 5, period: { name: 'Work', emoji: '💼', until: 1050, allowance: 0 }, today: { focus: 9600, turned_away: 6, breaks: 0 } }) },
    extensions: { page: 'extensions.html', size: [920, 674], data: { list: EXT.map(([name, version, description, own], i) => ({ id: 'e' + i, name, version, description, built_in: own, from_store: !own, enabled: i !== 1, running: true, warnings: [] })), icons: extIcon }, before,
      after: (d) => { circle.render({ hue: 226, available: true, list: d.list }); document.querySelectorAll('img.ext-icon').forEach((img, i) => { img.src = d.icons[i]; }); return new Promise((ok) => setTimeout(ok, 100)); } },
    'fill-pick': { page: 'autofill.html', size: [320, 260], crop: '#card', before, after: () => circle.render({ hue: 226, mode: 'suggest', host: 'paperboat.example', accounts: [{ id: 1, username: 'eva@novak.example' }, { id: 2, username: 'studio@novak.example' }] }) },

    ...Object.fromEntries(['fly', 'tap', 'type', 'read', 'think', 'done'].map((clip) => [`hand-${clip}`, { page: 'sidebar.html', size: [72, 72], root: '#fig', data: { clip }, before,
      after: (d) => { document.body.innerHTML = `<div id="fig">${agentFigure.svg(d.clip)}</div>`; document.body.className = ''; document.body.removeAttribute('style'); const s = document.createElement('style'); s.textContent = `${agentFigure.css} html, body { background:none !important; margin:0; padding:0; } .figure { width:72px; height:72px; }`; document.head.append(s); } }])),

    ...pages,
    'frame-weekend': frame(226), 'frame-work': frame(160), 'frame-dev': frame(160, false, true), 'frame-dark': frame(226, true), 'frame-private': frame(268, true),
  },
};
