// Investor's landing page: a tour of a fake Investor app, made with Landing.
// The screen copies the real web app (investor/web/src/screens): the dark sidebar, the grey ground,
// white cards, IBM Plex. The numbers are made up, like the app's own example portfolio.
import { tour, ui, h, svg, icon } from '../_landing/index.js';

const REPO = 'https://github.com/dobrinov/investor';
const APP = 'https://dobrinov.github.io/investor/app/';
const LOGO = '<svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#10141d"/><g stroke="#10141d" stroke-width="2.6"><rect x="29.01" y="13.82" width="22.99" height="22.99" rx="6.9" fill="#45c75b"/><rect x="19.09" y="28.19" width="16.42" height="16.42" rx="4.93" fill="#2a9ba3"/><rect x="12" y="38.45" width="11.73" height="11.73" rx="3.52" fill="#4a6cff"/></g></svg>';
const MARK = '<svg viewBox="10 10 44 44" width="22" height="22" aria-hidden="true"><g stroke="#111821" stroke-width="2.6"><rect x="29.01" y="13.82" width="22.99" height="22.99" rx="6.9" fill="#45c75b"/><rect x="19.09" y="28.19" width="16.42" height="16.42" rx="4.93" fill="#2a9ba3"/><rect x="12" y="38.45" width="11.73" height="11.73" rx="3.52" fill="#4a6cff"/></g></svg>';

const PATHS = {
  overview: '<rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1"/><rect x="9" y="9" width="4.5" height="4.5" rx="1"/>',
  trade: '<path d="M5 13V3M2.5 5.5L5 3l2.5 2.5M11 3v10M8.5 10.5L11 13l2.5-2.5" stroke-linecap="round" stroke-linejoin="round"/>',
  goals: '<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2.5"/>',
  chart: '<path d="M2.5 13.5h11M3.5 11l3-3.5 2.5 2 4-5" stroke-linecap="round" stroke-linejoin="round"/>',
  tax: '<path d="M4 2h5l3 3v9H4z M6 8h4M6 10.5h4" stroke-linejoin="round" stroke-linecap="round"/>',
  ledger: '<rect x="2.5" y="3" width="11" height="10" rx="1.5"/><path d="M5 6.5h6M5 9.5h4" stroke-linecap="round"/>',
  import: '<path d="M8 2.5v8M4.5 7.5L8 11l3.5-3.5M3 13.5h10" stroke-linecap="round" stroke-linejoin="round"/>',
  guide: '<path d="M2.5 3.5h4a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 0-1.5-1.5h-4zM13.5 3.5h-4A1.5 1.5 0 0 0 8 5v8.5A1.5 1.5 0 0 1 9.5 12h4z" stroke-linejoin="round"/>',
  cfo: '<path d="M8 2l1.6 3.6L13.5 6l-2.9 2.6.8 3.9L8 10.6 4.6 12.5l.8-3.9L2.5 6l3.9-.4z" stroke-linejoin="round"/>',
  settings: '<circle cx="8" cy="8" r="2"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" stroke-linecap="round"/>',
  spark: '<path d="M8 1.5l1.4 4.1 4.1 1.4-4.1 1.4L8 12.5 6.6 8.4 2.5 7l4.1-1.4z M13 11l.6 1.4 1.4.6-1.4.6L13 15l-.6-1.4-1.4-.6 1.4-.6z" stroke-linejoin="round"/>',
  file: '<path d="M4 2h5l3 3v9H4z" stroke-linejoin="round"/><path d="M9 2v3h3" stroke-linejoin="round"/>',
};
const ico = (name) => svg(`<svg class="iv-ico" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">${PATHS[name]}</svg>`);

// ——— Pieces ———

const card = (o, children) => h('section', { class: ['iv-card lk-region', o.class].filter(Boolean).join(' '), id: o.id }, o.title ? h('h3', null, o.title) : null, children);
const figure = (label, value, sub, o = {}) => h('div', { class: 'iv-fig', id: o.id }, h('span', { class: 'iv-fig-label' }, label), h('b', { class: 'iv-num', id: o.valueId }, value), sub ? h('span', { class: 'iv-fig-sub', id: o.subId }, sub) : null);
const page = (id, title, sub, children) => h('div', { class: 'iv-view', id, hidden: id !== 'iv-v-overview' }, h('h1', null, title), sub ? h('p', { class: 'iv-sub' }, sub) : null, children);
const btn = (label, o = {}) => h('span', { class: ['iv-btn', o.primary && 'is-primary', o.class].filter(Boolean).join(' '), id: o.id }, label);
const input = (value, o = {}) => h('span', { class: ['iv-input', o.class].filter(Boolean).join(' '), id: o.id }, value);
const field = (label, value, o = {}) => h('label', { class: 'iv-field' }, h('span', null, label), input(value, o), o.hint ? h('em', null, o.hint) : null);

// ——— The sidebar ———

const NAV = [
  ['overview', 'Overview', 'overview'], ['trade', 'Plan a trade', 'trade'], ['goals', 'Goals', 'goals'],
  ['projections', 'Projections', 'chart'], ['tax', 'Tax & reporting', 'tax'], ['cfo', 'Your CFO', 'cfo'],
];
const RECORDS = [['ledger', 'General ledger', 'ledger'], ['import', 'Import statements', 'import'], ['guide', 'Guide', 'guide'], ['settings', 'Settings', 'settings']];
const navItem = ([key, label, i]) => h('span', { class: ['iv-nav-item', key === 'overview' && 'is-on'].filter(Boolean).join(' '), id: 'iv-n-' + key }, ico(i), label);

function sidebar() {
  return h('aside', { class: 'iv-side' },
    h('div', { class: 'iv-brand' }, svg(MARK), h('b', null, 'Investor'), h('span', { class: 'iv-exit' }, 'Lock')),
    h('div', { class: 'iv-file', id: 'iv-file' }, ico('file'), h('span', null, h('b', null, 'household.invest'), h('em', null, 'Saved · encrypted'))),
    h('nav', { class: 'iv-nav' }, NAV.map(navItem), h('span', { class: 'iv-nav-h' }, 'RECORDS'), RECORDS.map(navItem)));
}

// ——— Open: the encrypted file ———

function openScreen() {
  return h('div', { class: 'iv-open', id: 'iv-open' },
    h('div', { class: 'iv-open-box lk-region', id: 'iv-open-box' },
      h('div', { class: 'iv-open-brand' }, svg(MARK), h('b', null, 'Investor')),
      h('h2', null, 'Open your file'),
      h('div', { class: 'iv-open-file' }, ico('file'), h('span', null, h('b', null, 'household.invest'), h('em', null, '214 KB · on this computer'))),
      field('Password', '', { id: 'iv-pass', class: 'iv-pass' }),
      btn('Unlock', { primary: true, id: 'iv-unlock', class: 'iv-wide' }),
      h('p', { class: 'iv-open-note' }, 'Encrypted in your browser with AES-256-GCM; the key is derived from your password with Argon2id and never stored.')),
    h('div', { class: 'iv-promises', id: 'iv-promises' },
      [['No account', 'Nobody to sign up with. We don’t know who you are.'], ['No database', 'This website stores nothing. There is no server copy of your data.'], ['No tracking', 'No analytics, no cookies, no ads.']]
        .map(([t, b]) => h('div', null, h('b', null, t), h('span', null, b)))));
}

// ——— Overview ———

const HOLDINGS = [
  ['VWCE', 'Vanguard FTSE All-World', '45', '131.40', '5,913', '+18.2%'],
  ['BTC', 'Bitcoin', '0.05', '88,400', '4,420', '+41.0%'],
  ['EUNL', 'iShares Core MSCI World', '30', '104.60', '3,138', '+12.7%'],
  ['4GLD', 'Xetra-Gold', '25', '118.20', '2,955', '+22.4%'],
  ['MSFT', 'Microsoft', '7', '377.40', '2,642', '+9.1%'],
  ['ASML', 'ASML Holding', '3', '718.00', '2,154', '−3.8%'],
];
function overview() {
  return page('iv-v-overview', 'Overview', 'Amounts in EUR', [
    h('div', { class: 'iv-grid2' },
      card({ id: 'iv-networth', class: 'iv-nw' }, [
        h('span', { class: 'iv-fig-label' }, 'Net worth'),
        h('b', { class: 'iv-num iv-big', id: 'iv-nw-value' }, '€57,200'),
        h('div', { class: 'iv-alloc' }, h('i', { class: 'p1', style: { flex: 28663 } }), h('i', { class: 'p2', style: { flex: 19420 } }), h('i', { class: 'p3', style: { flex: 6040 } }), h('i', { class: 'p4', style: { flex: 3077 } })),
        h('div', { class: 'iv-legend' },
          [['p1', 'Stocks & funds', '€28,663'], ['p2', 'Cash & banks', '€19,420'], ['p3', 'Gold & silver', '€6,040'], ['p4', 'Private', '€3,077']]
            .map(([c, l, v]) => h('span', null, h('i', { class: c }), l, h('b', { class: 'iv-num' }, v)))),
      ]),
      card({ title: 'Key figures', id: 'iv-keys' }, h('div', { class: 'iv-figs' },
        figure('Money you put in', '€44,100', null),
        figure('Unrealised gain', '€6,312', 'on €22,351 paid'),
        figure('Dividends', '€486', 'Fees €92 · tax withheld €71')))),
    card({ title: 'Stocks & funds', id: 'iv-holdings' }, h('div', { class: 'iv-table' },
      h('div', { class: 'iv-tr iv-th' }, ['Symbol', 'Name', 'Units', 'Price', 'Value (EUR)', 'Gain'].map((c) => h('span', null, c))),
      HOLDINGS.map(([s, n, u, p, v, g]) => h('div', { class: 'iv-tr', id: 'iv-h-' + s.toLowerCase() },
        h('span', { class: 'iv-sym' }, s), h('span', null, n), h('span', { class: 'iv-num' }, u), h('span', { class: 'iv-num' }, p),
        h('span', { class: 'iv-num' }, v), h('span', { class: ['iv-num', g.startsWith('−') ? 'is-down' : 'is-up'].join(' ') }, g))))),
  ]);
}

// ——— Import ———

function importScreen() {
  return page('iv-v-import', 'Import statements', 'Statements are read here, in your browser. Nothing is uploaded.', [
    h('div', { class: 'iv-drop lk-region', id: 'iv-drop' }, ico('import'), h('b', null, 'Drop statement files here, or click to choose'), h('span', null, 'Recognised formats: IBKR Flex query · Revolut trading account')),
    card({ id: 'iv-files', class: 'iv-files' }, [
      h('div', { class: 'iv-card-head' }, h('h3', null, 'Files to import'), btn('Import all', { primary: true, id: 'iv-import-all' })),
      h('div', { class: 'iv-file-row', id: 'iv-f1', hidden: true }, ico('file'), h('b', null, 'ibkr-2026.csv'), h('span', { class: 'iv-format' }, 'IBKR Flex query'), h('em', { class: 'iv-ok', id: 'iv-f1-res' }, '')),
      h('div', { class: 'iv-file-row', id: 'iv-f2', hidden: true }, ico('file'), h('b', null, 'revolut-trading.csv'), h('span', { class: 'iv-format' }, 'Revolut trading account'), h('em', { class: 'iv-ok', id: 'iv-f2-res' }, '')),
    ]),
    card({ title: 'Exporting statements and adding brokers', class: 'iv-muted-card' }, h('p', null, 'Each broker is described by a small config file, so new brokers and exchanges can be added without changing the app. Rows a config does not recognise are listed, never silently dropped.')),
  ]);
}

// ——— Plan a trade ———

const BARS = [['VWCE', 5913, 8541], ['BTC', 4420, 4420], ['EUNL', 3138, 3138], ['4GLD', 2955, 2955], ['MSFT', 2642, 2642]];
function trade() {
  return page('iv-v-trade', 'Plan a trade', 'See what it does before you record it.', [
    h('div', { class: 'iv-trade' },
      card({ id: 'iv-trade-form', class: 'iv-form' }, [
        h('div', { class: 'iv-seg' }, h('span', { class: 'is-on' }, 'Buy'), h('span', null, 'Sell')),
        field('Instrument', 'VWCE · Vanguard FTSE All-World', { id: 'iv-t-sym' }),
        h('div', { class: 'iv-pair' }, field('Units', '', { id: 'iv-t-units', hint: 'You hold 45' }), field('Price per unit', '', { id: 'iv-t-price', hint: 'Last price: €131.40' })),
        h('div', { class: 'iv-pair' }, field('Broker', 'IBKR'), field('Commission (EUR)', '', { id: 'iv-t-fee' })),
        h('div', { class: 'iv-total', id: 'iv-t-total' }, h('span', null, 'Total'), h('b', { class: 'iv-num' }, '€2,629.25')),
        h('div', { class: 'iv-row' }, btn('Record trade', { primary: true, id: 'iv-record' }), btn('Start over')),
      ]),
      h('div', { class: 'iv-col', id: 'iv-trade-out' },
        card({ title: 'Your investments', id: 'iv-t-bars' }, [
          h('div', { class: 'iv-bars' }, BARS.map(([s, a, b]) => h('div', { class: 'iv-bar-row' },
            h('span', { class: 'iv-sym' }, s),
            h('span', { class: 'iv-bar-pair' }, h('i', { class: 'before', style: { width: (a / 9000) * 100 + '%' } }), h('i', { class: 'after', style: { width: (b / 9000) * 100 + '%' } })),
            h('span', { class: 'iv-num' }, '€' + a.toLocaleString('en') + ' → €' + b.toLocaleString('en'))))),
          h('div', { class: 'iv-legend' }, h('span', null, h('i', { class: 'before' }), 'Before'), h('span', null, h('i', { class: 'after' }), 'After')),
        ]),
        card({ title: 'Emergency fund', id: 'iv-t-fund' }, h('p', null, 'Your cash goes from €19,420 to €16,791, still above your emergency fund of €15,000.')),
        card({ title: 'In 20 years', id: 'iv-t-20' }, h('p', null, 'Middle outcome for all your money, with your plan: €271,278 without this trade, €273,867 with it. ', h('b', { class: 'iv-accent' }, '(+€2,589)'))))),
  ]);
}

// ——— Goals ———

const goal = (o) => card({ id: o.id, class: 'iv-goal' }, [
  h('div', { class: 'iv-goal-top' }, h('b', null, o.name), h('span', { class: ['iv-pill', o.ok ? 'is-ok' : 'is-behind'].join(' '), id: o.id + '-pill' }, o.ok ? 'On track' : 'Below plan')),
  h('span', { class: 'iv-goal-when' }, o.when),
  h('div', { class: 'iv-progress' }, h('i', { style: { width: o.pct + '%' } })),
  h('div', { class: 'iv-goal-figs' },
    figure('Reached', o.pct + '%', o.of),
    figure('Chance of reaching it', o.chance, null, { valueId: o.id + '-chance' }),
    figure('You put in per month', o.putIn, 'needed ' + o.needed, { valueId: o.id + '-putin' })),
]);
function goals() {
  return page('iv-v-goals', 'Goals', 'Who you are and what you are saving for. Checked against your books every time they change.', [
    h('div', { class: 'iv-goals' },
      goal({ id: 'iv-g-emergency', name: 'Emergency fund', when: '6 months of spending, kept in cash', pct: 100, of: 'of €15,000', chance: '100%', putIn: '€0', needed: '€0', ok: true }),
      goal({ id: 'iv-g-house', name: 'House deposit', when: 'Needed by 2030 · €40,000 in today’s money', pct: 38, of: 'of €40,000', chance: '64%', putIn: '€400', needed: '€520', ok: false }),
      goal({ id: 'iv-g-retire', name: 'Retire at 60', when: '€2,400 a month from 2049, with a state pension from 67', pct: 21, of: 'of €310,000', chance: '81%', putIn: '€400', needed: '€380', ok: true })),
    h('p', { class: 'iv-method' }, 'Chances come from 2,000 simulated futures with average market returns.'),
  ]);
}

// ——— Projections ———

// a fan of outcomes over 20 years: the band holds 8 in 10 of them, the line is the middle one
function fan(id, top, mid, bottom, hidden) {
  const W = 1000, H = 260;
  const pts = (end) => Array.from({ length: 21 }, (_, k) => [k * (W / 20), H - 20 - (end * Math.pow(k / 20, 1.5))]);
  const line = (p) => p.map(([x, y], k) => (k ? 'L' : 'M') + x.toFixed(0) + ' ' + y.toFixed(0)).join(' ');
  const hi = pts(top), lo = pts(bottom);
  const band = line(hi) + ' ' + lo.reverse().map(([x, y]) => 'L' + x.toFixed(0) + ' ' + y.toFixed(0)).join(' ') + ' Z';
  return `<g class="iv-fan" id="${id}"${hidden ? ' opacity="0"' : ''}><path class="iv-band" d="${band}"/><path class="iv-mid" d="${line(pts(mid))}"/></g>`;
}
function projections() {
  return page('iv-v-projections', 'Projections', 'Where your money could be in the future — a range, not a promise. In today’s money, after inflation and fund costs.', [
    card({ id: 'iv-p-controls', class: 'iv-pcontrols' }, [
      h('div', null, h('span', { class: 'iv-fig-label' }, 'Markets'),
        h('div', { class: 'iv-seg', id: 'iv-markets' }, h('span', null, 'Weak markets'), h('span', { class: 'is-on' }, 'Average'), h('span', { id: 'iv-strong' }, 'Strong markets'))),
      field('Years ahead', '20'),
      h('p', { class: 'iv-sub', id: 'iv-p-note' }, 'Average: 3.5% a year above inflation, close to the long-run history of a balanced portfolio.'),
    ]),
    card({ title: 'Your portfolio over 20 years', id: 'iv-p-chart' }, [
      h('div', { class: 'iv-figs iv-figs-4' },
        figure('Middle outcome in 2046', '€271,278', null, { valueId: 'iv-p-mid' }),
        figure('Bad case in 2046', '€189,675', null, { valueId: 'iv-p-bad' }),
        figure('Good case in 2046', '€401,346', null, { valueId: 'iv-p-good' }),
        figure('New money put in', '€192,000', null)),
      svg(`<svg class="iv-chart" viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
        <path class="iv-grid-line" d="M0 60H1000M0 120H1000M0 180H1000M0 240H1000"/>
        ${fan('iv-fan-avg', 190, 120, 75, false)}${fan('iv-fan-strong', 235, 165, 105, true)}</svg>`),
      h('div', { class: 'iv-legend' }, h('span', null, h('i', { class: 'mid' }), 'Middle outcome'), h('span', null, h('i', { class: 'band' }), '8 in 10 outcomes')),
    ]),
  ]);
}

// ——— Tax ———

function taxScreen() {
  return page('iv-v-tax', 'Tax & reporting', 'Realised gains for your tax return, classified by your country’s rules.', [
    h('div', { class: 'iv-row iv-taxbar' }, field('Tax year', '2026'), field('Country', 'Bulgaria · NRA', { id: 'iv-country' }),
      h('div', { class: 'iv-menu', id: 'iv-countries', hidden: true },
        ['Austria', 'Bulgaria', 'Canada', 'France', 'Germany', 'Ireland', 'Italy', 'Poland', 'Portugal', 'Romania', 'Spain', 'United Kingdom', 'United States']
          .map((c) => h('span', { id: c === 'Germany' ? 'iv-c-de' : null, class: c === 'Bulgaria' ? 'is-on' : null }, c)))),
    h('div', { class: 'iv-warn', id: 'iv-draft' }, 'These rules are a draft and have not been checked by a tax professional. Confirm the figures before you file.'),
    h('div', { class: 'iv-figs iv-figs-3', id: 'iv-tax-figs' },
      card({}, figure('Taxable result', '€239.00', null, { valueId: 'iv-tx-taxable' })),
      card({}, figure('Estimated tax', '€23.90', '10% flat · Appendix 5', { valueId: 'iv-tx-tax', subId: 'iv-tx-tax-sub' })),
      card({}, figure('Exempt gains', '€300.00', 'sales on EU regulated markets', { valueId: 'iv-tx-exempt', subId: 'iv-tx-exempt-sub' }))),
    card({ title: 'Sales in 2026', id: 'iv-sales' }, h('div', { class: 'iv-table iv-sales' },
      h('div', { class: 'iv-tr iv-th' }, ['Date', 'Instrument', 'Proceeds', 'Cost', 'Gain', 'Venue', 'Treatment'].map((c) => h('span', null, c))),
      h('div', { class: 'iv-tr' }, h('span', null, 'Jun 26, 2026'), h('span', { class: 'iv-sym' }, 'AAPL'), h('span', { class: 'iv-num' }, '1,044.00'), h('span', { class: 'iv-num' }, '805.00'), h('span', { class: 'iv-num' }, '239.00'), h('span', null, 'NASDAQ'), h('span', null, h('i', { class: 'iv-tag' }, 'Taxable'))),
      h('div', { class: 'iv-tr', id: 'iv-sale-vwce' }, h('span', null, 'Jul 26, 2026'), h('span', { class: 'iv-sym' }, 'VWCE'), h('span', { class: 'iv-num' }, '1,280.00'), h('span', { class: 'iv-num' }, '980.00'), h('span', { class: 'iv-num' }, '300.00'), h('span', null, 'XETR'), h('span', null, h('i', { class: 'iv-tag is-exempt', id: 'iv-vwce-tag' }, 'Exempt'))))),
  ]);
}

// ——— Your CFO ———

function cfo() {
  return page('iv-v-cfo', 'Your CFO', 'It reads your whole picture and tells you what to do first, and why. It runs on a model on your own computer.', [
    card({ id: 'iv-brief', class: 'iv-brief' }, [
      h('span', { class: 'iv-fig-label' }, 'Briefing · December 2026'),
      h('p', { class: 'iv-headline', id: 'iv-brief-head' }, ''),
      h('div', { class: 'iv-act', id: 'iv-act-1', hidden: true }, h('i', { class: 'iv-tag is-now' }, 'Now'), h('b', null, 'Pay down the car loan'), h('span', null, 'It costs 6.9% a year: paying it off is a sure 6.9% return.')),
      h('div', { class: 'iv-act', id: 'iv-act-2', hidden: true }, h('i', { class: 'iv-tag is-soon' }, 'Soon'), h('b', null, 'Invest the cash above your emergency fund'), h('span', null, 'Cash beyond what you need loses value to inflation.')),
      h('div', { class: 'iv-act', id: 'iv-act-3', hidden: true }, h('i', { class: 'iv-tag' }, 'Later'), h('b', null, 'Raise the house deposit by €120 a month'), h('span', null, 'At €400 a month the deposit has a 64% chance of being there by 2030.')),
    ]),
    card({ title: 'What it reads', id: 'iv-reads', class: 'iv-reads' }, h('div', { class: 'iv-chips' },
      ['Net worth', 'Debts', 'Cash', 'Your plan', 'Concentration', 'Costs', 'Tax', 'Goals'].map((t) => h('span', null, t)))),
    h('p', { class: 'iv-method' }, 'The app does the maths; the model explains the figures and puts them in order. You can see exactly what it reads.'),
  ]);
}

// ——— The assistant, beside any screen ———

function assistant() {
  return h('aside', { class: 'iv-assist lk-region', id: 'iv-assist', hidden: true },
    h('div', { class: 'iv-assist-head' }, ico('spark'), h('b', null, 'Assistant'), h('span', { class: 'iv-model' }, 'Claude · your own key')),
    h('div', { class: 'iv-chat' },
      h('p', { class: 'iv-msg is-me', id: 'iv-ask', hidden: true }, 'I bought 20 more VWCE at 131.40 today, €1.25 in fees. Can you record it?'),
      h('div', { class: 'iv-approve', id: 'iv-approve', hidden: true },
        h('b', null, 'Record a trade'), h('span', null, 'Buy 20 VWCE at IBKR · €131.40 · fee €1.25'),
        h('div', { class: 'iv-row' }, btn('Approve', { primary: true, id: 'iv-approve-btn' }), btn('Decline'))),
      h('p', { class: 'iv-msg', id: 'iv-done', hidden: true }, 'Recorded. VWCE is now 65 units, €8,541. Your cash stays above the emergency fund.')),
    h('div', { class: 'iv-assist-input', id: 'iv-assist-input' }, h('span', { class: 'iv-assist-text', id: 'iv-assist-text', data: { placeholder: 'Ask about your portfolio…' } }), h('span', { class: 'iv-send' }, icon('send'))));
}

function app() {
  return h('div', { class: 'lk-window iv-app', id: 'iv-app' },
    sidebar(),
    h('main', { class: 'iv-main', id: 'iv-main' }, overview(), importScreen(), trade(), goals(), projections(), taxScreen(), cfo()),
    h('span', { class: 'iv-fab', id: 'iv-fab' }, ico('spark')),
    assistant(),
    openScreen());
}

function screen() {
  const vw = typeof innerWidth === 'number' ? innerWidth : 1440;
  return ui.scaled(app(), { width: vw < 700 ? 1000 : 1280 });
}

// shows a screen of the app, its sidebar item lit: a slide's opening set-up, before anything moves
const at = (s, key) => s
  .set('.iv-nav-item', { remove: 'is-on' }).set('#iv-n-' + key, { add: 'is-on' })
  .hide('.iv-view').show('#iv-v-' + key);

// ——— The tour ———

export default function investorTour(target) {
  return tour(target, {
    product: { name: 'Investor', logo: LOGO },
    themes: ['light', 'dark'],
    screen,
    cta: { label: 'Open the app', icon: 'send' },
    intro: {
      badge: 'Free and open source · Windows, macOS, Linux and the browser',
      title: 'Plan, track and rehearse your investing decisions.',
      body: 'Your portfolio, goals and taxes in one encrypted file on your computer. No account, no server, no tracking.',
      secondary: 'Get Investor',
    },
    install: {
      name: 'Install', eyebrow: 'Get Investor', aliases: ['get-investor'],
      title: 'On your computer, or in the browser.',
      body: 'Open it in the browser with nothing to install, or download the desktop app. It updates itself when a new version is out.',
      actions: [
        { label: 'Open the app', href: APP, icon: 'send', primary: true },
        { label: 'Try the example', note: 'made-up portfolio', href: APP + '#example', icon: 'spark' },
        { label: 'Download', note: 'macOS · Windows · Linux', href: REPO + '/releases/latest', icon: 'download' },
      ],
      steps: [
        { title: 'Open the app or install it', body: 'In the browser there is nothing to install. On Windows, the first start asks: choose More info, then Run anyway.' },
        { title: 'Create your file', body: 'Pick a password. It never leaves your computer, and nobody can reset it for you.' },
        { title: 'Import a statement', body: 'From IBKR or Revolut. Or try the example portfolio first.' },
      ],
    },
    end: {
      name: 'At a glance',
      title: 'Your portfolio, in one file only you can open.',
      facts: [
        { value: 'One .invest file', label: 'Encrypted with AES-256-GCM. You keep it; no server ever sees it.' },
        { value: '4 platforms', label: 'macOS (signed by Apple), Windows, Linux, and the browser, offline too.' },
        { value: '13 countries', label: 'Draft tax rules, sale by sale. Not tax advice.' },
        { value: '12 languages', label: 'Free and open source under the Apache 2.0 licence.' },
      ],
      footnote: 'Not financial or tax advice.',
      links: [{ label: 'GitHub', href: REPO }, { label: 'Changelog', href: REPO + '/releases' }, { label: 'More tools', href: '../' }],
    },
  })
    .slide({
      name: 'One file', color: '#45c75b', focus: ['#iv-open-box', '#iv-file'],
      title: 'Everything in one encrypted file',
      body: 'Your books, goals and plans live in one .invest file you keep. It is encrypted on your computer, and there is no account, no database and no tracking.',
    }, (s) => s
      .click('#iv-pass')
      .type('#iv-pass', '••••••••••••', { speed: 55, keys: false })
      .note('#iv-open-box .iv-open-note', { place: 'right', body: 'Encrypted on your computer. The password is never stored.', ms: 2200 })
      .unnote()
      .click('#iv-unlock', { props: { add: 'is-pressed' } })
      .set('#iv-open', { add: 'is-gone' })
      .wait(500)
      .hide('#iv-open')
      .note('#iv-file', { place: 'right', body: 'Your whole picture, in one file you keep.' }))
    .slide({
      name: 'Import', color: '#4a6cff', focus: ['#iv-drop', '#iv-files'],
      title: 'Import your broker statements',
      body: 'Drop in statements from IBKR and Revolut. Every trade, dividend, fee and tax becomes a balanced journal entry. They are read in your browser; nothing is uploaded.',
    }, (s) => at(s.hide('#iv-open'), 'import')
      .wait(300)
      .click('#iv-drop', { props: { add: 'is-over' } })
      .set('#iv-drop', { remove: 'is-over' })
      .show('#iv-f1').wait(250).show('#iv-f2').wait(400)
      .note('#iv-f1 .iv-format', { place: 'right', body: 'Each broker’s format is recognised by itself.', ms: 1800 })
      .unnote()
      .click('#iv-import-all')
      .set('#iv-f1-res', { text: '148 entries added' }).wait(300)
      .set('#iv-f2-res', { text: '37 entries added' })
      .note('#iv-f2-res', { place: 'bottom', body: 'Read here, in your browser. Nothing is uploaded.' }))
    .slide({
      name: 'Overview', color: '#1f5fbf', focus: ['#iv-networth', '#iv-holdings'],
      title: 'Your whole picture',
      body: 'Stocks and funds, bank accounts, gold and silver, crypto and private stakes, in five currencies, on one page. Each holding shows what you paid and what it is worth now.',
    }, (s) => at(s.hide('#iv-open'), 'overview')
      .wait(400)
      .note('#iv-networth .iv-alloc', { place: 'right', body: 'Everything you own, split by kind.', ms: 2000 })
      .unnote()
      .hover('#iv-h-vwce', { add: 'is-hover' })
      .note('#iv-h-vwce > :nth-child(5)', { place: 'top', body: 'Real books: what you paid, what it is worth, what it earned.' }))
    .slide({
      name: 'Rehearse a trade', color: '#2a9ba3', focus: ['#iv-trade-form', '#iv-trade-out'],
      title: 'Rehearse before you trade',
      body: 'See what a buy or sale does to your holdings, your cash, your goals and your next 20 years before you record it.',
    }, (s) => at(s.hide('#iv-open'), 'trade')
      .set('#iv-v-trade', { add: 'is-empty' })
      .click('#iv-t-units').type('#iv-t-units', '20', { speed: 120, keys: false })
      .click('#iv-t-price').type('#iv-t-price', '131.40', { speed: 80, keys: false })
      .click('#iv-t-fee').type('#iv-t-fee', '1.25', { speed: 80, keys: false })
      .set('#iv-v-trade', { remove: 'is-empty' })
      .wait(600)
      .note('#iv-t-bars h3', { place: 'right', body: 'VWCE grows from €5,913 to €8,541.', ms: 1800 })
      .unnote()
      .note('#iv-t-fund h3', { place: 'right', body: 'Cash stays above your emergency fund.', ms: 1800 })
      .unnote()
      .note('#iv-t-20 h3', { place: 'right', body: 'And 20 years from now: +€2,589.', ms: 1800 })
      .unnote()
      .note('#iv-record', { place: 'right', body: 'Nothing is recorded until you say so.' }))
    .slide({
      name: 'Goals', color: '#c08a1e', focus: '#iv-g-house',
      title: 'Goals that check themselves',
      body: 'An emergency fund, a house deposit, retirement. Each goal is checked against your books every time they change, with its chance of being reached.',
    }, (s) => at(s.hide('#iv-open'), 'goals')
      .wait(400)
      .note('#iv-g-house-pill', { place: 'right', body: 'Below plan: a 64% chance at €400 a month.', ms: 2200 })
      .unnote()
      .click('#iv-g-house-putin', { props: { add: 'is-editing' } })
      .set('#iv-g-house-putin', { text: '' })
      .type('#iv-g-house-putin', '€550', { speed: 120, keys: false })
      .set('#iv-g-house-putin', { remove: 'is-editing' })
      .set('#iv-g-house-chance', { text: '78%' })
      .set('#iv-g-house-pill', { text: 'On track', remove: 'is-behind', add: 'is-ok' })
      .note('#iv-g-house-chance', { place: 'right', body: 'Put in €550 a month and the chance rises to 78%.' }))
    .slide({
      name: 'Projections', color: '#7a4fc2', focus: ['#iv-p-controls', '#iv-p-chart'],
      title: 'Twenty years ahead, with the range',
      body: 'Where your money could be, as a range of outcomes, not one hopeful line. In today’s money, after inflation and fund costs. Try weaker or stronger markets, or a move on top of your plan.',
    }, (s) => at(s.hide('#iv-open'), 'projections')
      .wait(500)
      .note('#iv-p-chart h3', { place: 'right', body: 'The band holds 8 in 10 outcomes; the line is the middle one.', ms: 2200 })
      .unnote()
      .click('#iv-strong')
      .call(({ $$ }) => $$('#iv-markets span').forEach((e) => e.classList.toggle('is-on', e.id === 'iv-strong')))
      .set('#iv-fan-avg', { attrs: { opacity: '0' } }).set('#iv-fan-strong', { attrs: { opacity: '1' } })
      .set('#iv-p-mid', { text: '€352,910' }).set('#iv-p-bad', { text: '€241,300' }).set('#iv-p-good', { text: '€512,780' })
      .set('#iv-p-note', { text: 'Strong markets: 5% a year above inflation. Plan on the average; hope for this.' })
      .note('#iv-p-mid', { place: 'bottom', body: 'Strong markets: the whole range moves up.' }))
    .slide({
      name: 'Taxes', color: '#a04a06', focus: ['#iv-tax-figs', '#iv-sales', '#iv-countries', '#iv-draft'],
      title: 'Taxes by country',
      body: 'What to declare, sale by sale, under the rules of 13 countries: which sales are taxable, which are exempt, and the estimated tax. Draft rules, not tax advice.',
    }, (s) => at(s.hide('#iv-open'), 'tax')
      .wait(400)
      .note('#iv-vwce-tag', { place: 'top', body: 'Under Bulgarian rules, a sale on an EU market is exempt.', ms: 2200 })
      .unnote()
      .click('#iv-country')
      .show('#iv-countries').wait(500)
      .click('#iv-c-de')
      .hide('#iv-countries')
      .set('#iv-country', { text: 'Germany · Finanzamt' })
      .set('#iv-vwce-tag', { text: 'Taxable', remove: 'is-exempt' })
      .set('#iv-tx-taxable', { text: '€539.00' })
      .set('#iv-tx-tax', { text: '€0.00' }).set('#iv-tx-tax-sub', { text: 'under the €1,000 saver’s allowance' })
      .set('#iv-tx-exempt', { text: '€0.00' }).set('#iv-tx-exempt-sub', { text: 'Anlage KAP' })
      .note('#iv-tx-tax-sub', { place: 'bottom', body: 'Same sales, German rules: under the saver’s allowance.' }))
    .slide({
      name: 'Your CFO', color: '#18181b', focus: '#iv-brief',
      title: 'A finance chief for your household',
      body: 'It reads your whole picture and tells you what to do first, and why. The app does the maths, the model explains it, and it runs on a model on your own computer.',
    }, (s) => at(s.hide('#iv-open'), 'cfo')
      .wait(300)
      .type('#iv-brief-head', 'You are in good shape, but the car loan costs more than your investments earn.', { speed: 22, keys: false })
      .show('#iv-act-1').wait(500).show('#iv-act-2').wait(500).show('#iv-act-3').wait(400)
      .note('#iv-act-1 b', { place: 'right', body: 'What to do first, and why, with your own numbers.' }))
    .slide({
      name: 'AI assistant', color: '#7fa8e8', focus: ['#iv-assist', '#iv-h-vwce'],
      title: 'Talk to your portfolio, with the AI you choose',
      body: 'A model on your own computer, or Claude, ChatGPT and others with your own key. From Claude Code, Cursor or VS Code too, over MCP. Nothing changes until you approve it, and Investor works fully without one.',
    }, (s) => at(s.hide('#iv-open'), 'overview')
      .click('#iv-fab')
      .hide('#iv-fab')
      .show('#iv-assist').wait(400)
      .click('#iv-assist-input')
      .type('#iv-assist-text', 'I bought 20 more VWCE at 131.40 today, €1.25 in fees. Can you record it?', { speed: 22, keys: false })
      .set('#iv-assist-text', { text: '' })
      .show('#iv-ask').wait(700)
      .show('#iv-approve').wait(400)
      .note('#iv-approve', { place: 'left', body: 'Nothing changes until you approve it.', ms: 2200 })
      .unnote()
      .click('#iv-approve-btn')
      .set('#iv-approve', { add: 'is-done' })
      .show('#iv-done')
      .set('#iv-h-vwce span:nth-child(3)', { text: '65' })
      .set('#iv-h-vwce span:nth-child(5)', { text: '8,541' })
      .set('#iv-h-vwce', { add: 'is-new' })
      .note('#iv-h-vwce', { place: 'top', body: 'Recorded in your books.' }));
}
