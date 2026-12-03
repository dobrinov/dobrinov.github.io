// Tweak's landing page: a tour of a fake Tweak, made with Landing.
// The screen copies the simulated demo in the tweak repo (extension/demo.js): a made-up shop
// ("Fieldnotes") running on localhost, with Tweak's toolbar, pins, composer and answer cards
// on top. The page is laid out at 1040 × 640, like the demo, and scaled to fit whole, so the
// product grid and Tweak's toolbar are always on screen and clear of the tour's side arrows.
import { tour, ui, h, svg } from '../_landing/index.js';

const REPO = 'https://github.com/dobrinov/tweak';
const DEMO = 'https://dobrinov.github.io/tweak/demo/';
const LOGO = '<svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#10141d"/><path d="M32 15a17 17 0 0 1 0 34H19.5a4.5 4.5 0 0 1-4.5-4.5V32a17 17 0 0 1 17-17z" fill="#3fb950"/></svg>';

const CART = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>';
const LIST = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 9h8M8 13h5"/><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v10a1.5 1.5 0 0 1-1.5 1.5H10l-4 3.5V17h-.5A1.5 1.5 0 0 1 4 15.5z"/></svg>';
const CAMERA = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2.3l1.4-2.2h7.6L17.2 7h2.3A1.5 1.5 0 0 1 21 8.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z"/><circle cx="12" cy="13" r="3.8"/></svg>';
const CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';

// ——— Fieldnotes, the made-up app on localhost ———

const PRODUCTS = [['Pocket ruled', '£12', '#E7EFE3'], ['Dot grid A5', '£18', '#F6E3D3'], ['Sketch, hardcover', '£24', '#DEE4F1']];

function shop() {
  return h('div', { class: 'tw-site', id: 'tw-site' },
    h('div', { class: 'tw-nav' },
      h('span', { class: 'tw-logo' }, 'Fieldnotes'),
      h('span', { class: 'tw-links' }, h('span', null, 'Shop'), h('span', null, 'Journal'), h('span', null, 'Stockists'),
        h('span', { class: 'tw-cart lk-region', id: 'tw-cart' }, svg(CART), h('b', { class: 'tw-cart-badge', id: 'tw-cart-badge', hidden: true }, '1')))),
    h('h1', { class: 'tw-h1 lk-region', id: 'tw-h1' }, 'Paper that keeps up with your ideas.'),
    h('p', { class: 'tw-sub lk-region', id: 'tw-sub' }, 'Notebooks made in small batches, with paper that takes fountain pens, pencils and second thoughts.'),
    h('span', { class: 'tw-btn lk-region', id: 'tw-btn' }, h('span', { class: 'tw-old' }, 'Shop notebooks'), h('span', { class: 'tw-new' }, 'Add to cart')),
    h('div', { class: 'tw-art lk-region', id: 'tw-art' }, h('i', { class: 'tw-sun' }), h('i', { class: 'tw-book dark' }), h('i', { class: 'tw-book light' })),
    h('div', { class: 'tw-grid lk-region', id: 'tw-cards' }, PRODUCTS.map(([name, price, swatch]) => h('div', { class: 'tw-card' },
      h('i', { class: 'tw-swatch', style: { background: swatch } }),
      h('span', { class: 'tw-card-row' }, h('b', null, name), h('span', { class: 'tw-price' }, price))))),
    h('span', { class: 'tw-was', id: 'tw-was-btn' }, 'Before'),
    h('span', { class: 'tw-was', id: 'tw-was-cards' }, 'Before'));
}

// Inkwell, someone else's site, for Build it
function otherSite() {
  return h('div', { class: 'tw-other', id: 'tw-other', hidden: true },
    h('div', { class: 'tw-o-nav' }, h('b', null, 'Inkwell'), h('span', null, 'Pens · Inks · Paper'), h('span', { class: 'tw-o-bag' }, svg(CART), 'Bag (2)')),
    h('div', { class: 'tw-o-ship lk-region', id: 'tw-o-ship' },
      h('span', null, 'You’re ', h('b', null, '£14'), ' away from free shipping'),
      h('i', { class: 'tw-o-bar' }, h('i'))),
    h('div', { class: 'tw-o-row' },
      h('div', { class: 'tw-o-item' }, h('i', { style: { background: '#1e3a5f' } }), h('b', null, 'Blue-black ink, 50 ml'), h('span', null, '£16')),
      h('div', { class: 'tw-o-item' }, h('i', { style: { background: '#7a2e2e' } }), h('b', null, 'Oxblood ink, 50 ml'), h('span', null, '£16')),
      h('div', { class: 'tw-o-item' }, h('i', { style: { background: '#d9c9a8' } }), h('b', null, 'Cotton paper, A5'), h('span', null, '£9'))));
}

// ——— Tweak on top of the page ———

const toolbar = () => h('div', { class: 'tw-toolbar', id: 'tw-toolbar', hidden: true },
  h('span', { class: 'tw-tb-btn tw-tb-comment', id: 'tw-tb-comment' }, h('i', { class: 'tw-bubble' })),
  h('span', { class: 'tw-tb-btn', id: 'tw-tb-list' }, svg(LIST), h('b', { class: 'tw-tb-badge', id: 'tw-tb-count', hidden: true }, '1')),
  h('span', { class: 'tw-tb-btn', id: 'tw-tb-cam' }, svg(CAMERA)),
  h('span', { class: 'tw-tb-label tw-mono', id: 'tw-tb-branch' }, 'fieldnotes-web / feature/cart'),
  h('span', { class: 'tw-tb-text', id: 'tw-tb-drafts', hidden: true }, '1 draft'),
  h('span', { class: 'tw-tb-send', id: 'tw-tb-send', hidden: true }, 'Send'),
  h('span', { class: 'tw-tb-label tw-now', id: 'tw-tb-now' }, 'Sends right away'),
  h('span', { class: 'tw-tb-btn tw-tb-close' }, '×'));

// the composer that opens on a picked element; `kind` names what it is
const composer = (id, name, tag, o = {}) => h('div', { class: 'tw-pop tw-composer' + (o.retouch ? ' is-retouch' : ''), id, hidden: true, style: { left: o.x + 'px', top: o.y + 'px' } },
  h('span', { class: 'tw-c-head' }, o.retouch ? h('b', { class: 'tw-c-mode' }, 'Retouch') : null, h('b', null, name), h('code', null, tag)),
  h('span', { class: 'tw-c-text' }, h('span', { class: 'tw-typed', id: id + '-text' }), h('i', { class: 'tw-caret' })),
  h('span', { class: 'tw-c-foot' },
    o.retouch ? h('span', { class: 'tw-kbd' }, 'This tab only') : h('span', { class: 'tw-seg' }, h('span', { class: 'is-on tw-seg-edit' }, 'Edit'), h('span', { class: 'tw-seg-ask' }, 'Ask')),
    o.retouch ? null : h('span', { class: 'tw-kbd' }, 'Tab'),
    h('span', { class: 'tw-c-send' }, 'Send ↵')));

// an answer, pinned where it was asked
const answer = (id, q, body, files, o) => h('div', { class: 'tw-pop tw-answer', id, hidden: true, style: { left: o.x + 'px', top: o.y + 'px' } },
  h('span', { class: 'tw-k-head' }, svg(CHECK), 'Answered'),
  h('span', { class: 'tw-k-asked' }, q),
  h('span', { class: 'tw-k-body' }, body),
  h('span', { class: 'tw-k-files' }, files.map((f) => h('code', null, f))),
  o.build ? h('span', { class: 'tw-k-foot' }, h('span', { class: 'tw-c-send', id: id + '-build' }, '↗ Build it'), h('span', { class: 'tw-k-reply' }, 'Reply'), h('span', { class: 'tw-k-reply' }, 'Resolve')) : null);

const pin = (id, x, y) => h('span', { class: 'tw-pin', id, hidden: true, style: { left: x + 'px', top: y + 'px' } });

// Tweak's own progress toast, beside the toolbar
const toast = () => h('div', { class: 'tw-toast', id: 'tw-toast', hidden: true },
  h('i', { class: 'tw-toast-dot' }),
  h('span', { class: 'tw-toast-body' }, h('span', { class: 'tw-toast-head', id: 'tw-toast-head' }, 'Working'), h('span', { class: 'tw-toast-text', id: 'tw-toast-text' }, '')));

const buildIt = () => h('div', { class: 'tw-pop tw-build', id: 'tw-build', hidden: true },
  h('span', { class: 'tw-k-head tw-dark' }, '↗ Build it in one of your projects'),
  h('span', { class: 'tw-proj is-on' }, h('i'), h('b', null, 'fieldnotes-web'), h('code', null, 'localhost:5173 · feature/cart')),
  h('span', { class: 'tw-proj' }, h('i'), h('b', null, 'admin'), h('code', null, 'localhost:4000 · main')),
  h('span', { class: 'tw-k-asked' }, 'Add a free-shipping progress bar like this one above the cart'),
  h('span', { class: 'tw-k-files' }, h('code', null, 'inkwell.example/cart'), h('code', null, '<div.ship-progress>')),
  h('span', { class: 'tw-c-foot' }, h('span', { class: 'tw-kbd' }, 'The reference goes with it'), h('span', { class: 'tw-c-send', id: 'tw-build-add' }, 'Add draft')));

const shotBar = () => h('div', { class: 'tw-shotbar', id: 'tw-shotbar', hidden: true },
  h('span', { class: 'tw-shot-opt' }, 'Area'), h('span', { class: 'tw-shot-opt', id: 'tw-shot-el' }, 'Element'), h('span', { class: 'tw-shot-opt' }, 'Page'),
  h('span', { class: 'tw-shot-sep' }),
  h('span', { class: 'tw-shot-opt is-on', id: 'tw-shot-frame' }, 'Frame'),
  h('span', { class: 'tw-shot-opt' }, 'Retouch R'));
const saved = () => h('div', { class: 'tw-pop tw-saved', id: 'tw-saved', hidden: true },
  h('div', { class: 'tw-saved-img' }, h('div', { class: 'tw-saved-frame' }, h('i'), h('i'), h('i')), h('div', { class: 'tw-saved-shot' })),
  h('span', null, h('b', null, 'Saved to Desktop'), h('code', null, 'fieldnotes – product grid.png')),
  h('span', { class: 'tw-c-foot' }, h('span', { class: 'tw-k-reply' }, 'Copy'), h('span', { class: 'tw-k-reply' }, 'Show in Finder')));

// Runs on your machine: the bridge, in its own terminal window over the whole screen
const LOG = [
  ['✓', 'Listening on 127.0.0.1:47321 · accepts Chrome extensions only', 'ok'],
  ['◇', 'Comment from Tweak · localhost:5173 · <a.button>'],
  ['◇', 'Port 5173 → ~/code/fieldnotes-web, branch feature/cart'],
  ['◇', 'claude -p · Task mode: read and edit code'],
  ['✓', 'Done · edited CartContext.js, Nav.js, ProductCard.js', 'ok'],
  ['◇', 'Ask and Retouch never write code. Other sites run in an empty scratch folder.'],
];
const bridge = () => h('div', { class: 'tw-term-wrap', id: 'tw-term-wrap', hidden: true },
  ui.terminal({ title: 'zsh · ~/tweak', id: 'tw-term', class: 'tw-term' }, [
    ui.termInput('', { id: 'tw-term-cmd' }),
    LOG.map(([mark, text, tone], k) => ui.termLine(text, { mark, tone: tone || 'muted', id: 'tw-log-' + k, hidden: true })),
  ]));

function page() {
  return h('div', { class: 'tw-page', id: 'tw-page' },
    shop(), otherSite(),
    h('span', { class: 'tw-hover', id: 'tw-hover', hidden: true }),
    pin('tw-pin-cards', 952, 336), pin('tw-pin-cards2', 924, 336), pin('tw-pin-btn', 52, 280), pin('tw-pin-h1', 30, 64), pin('tw-pin-ship', 14, 96),
    composer('tw-comp-cards', 'Product card', '<article.card>', { x: 664, y: 120 }),
    composer('tw-comp-btn', 'Button', '<a.button>', { x: 240, y: 230 }),
    composer('tw-comp-h1', 'Headline', '<h1>', { x: 380, y: 150, retouch: true }),
    composer('tw-comp-ship', 'Free shipping bar', '<div.ship-progress>', { x: 560, y: 128 }),
    answer('tw-ans-cards', 'Which component renders this?',
      'ProductCard() renders it. ProductGrid() maps data/products.json to it and passes each product. Every product has a price, but the card never renders it.',
      ['components/ProductCard.js', 'components/ProductGrid.js:14'], { x: 620, y: 40 }),
    answer('tw-ans-ship', 'How does this progress bar work?',
      'A <div> whose inner bar’s width is the bag total over £50, set inline when the bag changes. The message is the same number, counted down.',
      ['inkwell.example/cart', 'bag.js (served)'], { x: 560, y: 128, build: true }),
    buildIt(), saved(), toolbar(), shotBar(), toast());
}

function screen() {
  return h('div', { class: 'tw-desk' },
    ui.browser({ url: 'localhost:5173', id: 'tw-browser', class: 'tw-browser' }, [ui.scaled(page(), { width: 1040, height: 640 })]),
    bridge());
}

// Tweak's toast: which line it shows, and what kind (work, ask, done)
const say = (s, text, kind = 'work', head = 'Working') => s
  .show('#tw-toast')
  .set('#tw-toast', { attrs: { 'data-kind': kind } })
  .set('#tw-toast-head', { text: head })
  .set('#tw-toast-text', { text });
// set() adds before it removes, so the old state goes in its own step
const pinAs = (s, sel, state) => s.show(sel).set(sel, { remove: ['is-working', 'is-answered', 'is-done', 'is-retouch'] }).set(sel, { add: state });
const hoverOn = (s, box) => s.set('#tw-hover', { style: { left: box[0] + 'px', top: box[1] + 'px', width: box[2] + 'px', height: box[3] + 'px' }, attrs: { hidden: null } });

// element boxes on the 1040-wide page
const BOX = { cards: [64, 352, 912, 140], btn: [64, 292, 178, 46], h1: [64, 76, 560, 116], ship: [40, 92, 960, 58] };

export default function tweakTour(target) {
  return tour(target, {
    product: { name: 'Tweak', logo: LOGO },
    themes: ['light'],
    screen,
    cta: { label: 'Install' },
    intro: {
      badge: 'A Chrome extension for Claude Code',
      title: 'Your coding agent, directly in the browser.',
      body: 'Point at any part of your running app. Ask which component renders it and how it works, or hand Claude Code a task. It finds the code, makes the change, and your page reloads.',
    },
    install: {
      name: 'Install', eyebrow: 'Get Tweak',
      title: 'Set up in a few minutes.',
      body: 'You need Chrome, Node 20+ and Claude Code, signed in. Tweak isn’t in the Chrome Web Store yet, so it installs from GitHub.',
      actions: [{ label: 'View on GitHub', href: REPO, icon: 'code', primary: true }],
      live: { label: 'Try the demo', href: DEMO },
      steps: [
        { title: 'Get the code', body: '$ git clone https://github.com/dobrinov/tweak' },
        { title: 'Start the bridge', body: '$ cd tweak && npm install && npm run bridge' },
        { title: 'Load the extension', body: 'In chrome://extensions turn on Developer mode, click Load unpacked and pick the extension folder. The welcome page takes it from there.' },
      ],
      footnote: 'Works with Claude Code.',
    },
    end: {
      name: 'At a glance',
      title: 'Comments on the page, changes in your code.',
      facts: [
        { value: '127.0.0.1', label: 'A small bridge on your computer. No cloud in the middle.' },
        { value: 'Claude Code', label: 'Drives the claude you already use, in your repo and branch.' },
        { value: 'Any site', label: 'Ask works anywhere. Edit needs an app served from your machine.' },
      ],
      links: [{ label: 'GitHub', href: REPO }, { label: 'Docs', href: REPO + '#readme' }, { label: 'More tools', href: '../' }],
    },
  })
    .slide({
      name: 'Point at it', color: '#c2410c', focus: '#tw-cards',
      title: 'Point at it',
      body: 'Press ⌥⇧C in your running app and click any element. Tweak captures its HTML, selector and a before picture, and finds the repo and branch serving the page.',
    }, (s) => {
      s.wait(300)
        .key('Alt+Shift+C', { label: 'Open Tweak', sel: '#tw-toolbar', props: { attrs: { hidden: null } }, ms: 900 })
        .note('#tw-tb-branch', { place: 'top', body: 'The repo and branch behind this page, found from its port.', ms: 2000 })
        .unnote()
        .key('C', { label: 'Comment', ms: 700 })
        .move('#tw-cards', { dy: -20 });
      hoverOn(s, BOX.cards);
      s.wait(500)
        .click('#tw-cards', { props: { add: 'is-picked' } })
        .set('#tw-hover', { add: 'is-picked' })
        .show('#tw-comp-cards')
        .wait(400)
        .note('#tw-comp-cards .tw-c-head', { place: 'left', body: 'Its HTML, selector and a before picture go with your comment.' });
      return s;
    })
    .slide({
      name: 'Ask', color: '#d97706', focus: ['#tw-cards'],
      title: 'Ask the questions you’d ask a teammate',
      body: 'Which component, which file, where the data comes from, why it breaks. Answers point to files and lines, and stay pinned where you asked.',
    }, (s) => {
      s.key('Tab', { label: 'Ask', sel: '#tw-comp-cards', props: { add: 'is-ask' }, ms: 700 })
        .type('#tw-comp-cards-text', 'Which component renders this?', { speed: 45, keys: false })
        .key('Enter', { ms: 500 })
        .hide('#tw-comp-cards').hide('#tw-hover');
      pinAs(s, '#tw-pin-cards', 'is-working');
      say(s, 'Searching the code').wait(1200);
      say(s, 'Reading ProductGrid.js').wait(1200);
      pinAs(s, '#tw-pin-cards', 'is-answered');
      return s.hide('#tw-toast')
        .show('#tw-ans-cards').wait(500)
        .note('#tw-ans-cards .tw-k-files', { place: 'bottom', body: 'Files and lines, and an amber pin for follow-ups.' });
    })
    .slide({
      name: 'Hand it tasks', color: '#2563eb', focus: ['#tw-btn', '#tw-cards'],
      title: 'Hand it tasks',
      body: 'Wire a button, add a loading state, fix the layout bug. It goes out as soon as you press ↵, and Claude Code edits the repo and branch serving the page.',
    }, (s) => {
      s.hide('#tw-ans-cards').set('#tw-hover', { remove: 'is-picked' });
      hoverOn(s, BOX.btn);
      s.click('#tw-btn')
        .set('#tw-hover', { add: 'is-picked' })
        .show('#tw-comp-btn')
        .type('#tw-comp-btn-text', 'Add to cart on click, and show the count in the nav', { speed: 32, keys: false })
        .key('Enter', { ms: 400 })
        .hide('#tw-comp-btn').set('#tw-hover', { remove: 'is-picked' });
      pinAs(s, '#tw-pin-btn', 'is-working');
      say(s, 'Finding the code that renders it');
      hoverOn(s, BOX.cards);
      s.click('#tw-cards')
        .set('#tw-hover', { add: 'is-picked' })
        .show('#tw-comp-cards').set('#tw-comp-cards', { remove: 'is-ask' }).set('#tw-comp-cards-text', { text: '' })
        .type('#tw-comp-cards-text', 'Show each notebook’s price from products.json', { speed: 32, keys: false })
        .key('Enter', { ms: 400 })
        .hide('#tw-comp-cards').hide('#tw-hover');
      pinAs(s, '#tw-pin-cards2', 'is-working');
      say(s, 'Editing CartContext.js').wait(900);
      say(s, 'Editing Nav.js').wait(900);
      say(s, 'Editing ProductCard.js').wait(400);
      return s.note('#tw-toast', { place: 'top', body: 'Claude Code edits the repo and branch serving this page. Blue pins: on it.' });
    })
    .slide({
      name: 'Keep building', color: '#15803d', focus: ['#tw-btn', '#tw-cards', '#tw-cart'],
      title: 'Keep building',
      body: 'Your dev server reloads the page, Tweak takes the after picture and the pins turn green. Try the change straight away.',
    }, (s) => {
      say(s, 'Waiting for the page to reload').wait(900);
      s.set('#tw-site', { add: 'is-reloading' }).wait(350)
        .set('#tw-site', { remove: 'is-reloading', add: 'is-changed' });
      pinAs(s, '#tw-pin-btn', 'is-done');
      pinAs(s, '#tw-pin-cards2', 'is-done');
      say(s, '4 files changed', 'done', 'Done').wait(700);
      return s.note('#tw-cards', { place: 'top', body: 'Prices from products.json, rendered by the card.', ms: 1800 })
        .unnote()
        .click('#tw-btn', { props: { add: 'is-pressed' } })
        .show('#tw-cart-badge')
        .set('#tw-btn', { remove: 'is-pressed' })
        .note('#tw-cart', { place: 'bottom', body: 'Add to cart works, and the count shows in the nav.' });
    })
    .slide({
      name: 'Before and after', color: '#71717a', focus: ['#tw-btn', '#tw-cards'],
      title: 'Before and after',
      body: 'Every Edit keeps a picture of how it was. Hold B on the page to lay the before pictures over it, or open a finished comment to flip between Before and After.',
    }, (s) => s
      .hide('#tw-toast')
      .wait(400)
      .key('B', { label: 'Hold B: how it was', sel: '#tw-site', props: { add: 'is-before' }, ms: 2600 })
      .set('#tw-site', { remove: 'is-before' })
      .wait(300)
      .note('#tw-btn', { place: 'right', body: 'Let go, and it’s after again.' }))
    .slide({
      name: 'Build it', color: '#7c3aed', focus: ['#tw-o-ship'],
      title: 'Like something on another site? Build it.',
      body: 'Ask works on any site. Turn the answer into an Edit for your own app: Tweak picks the project, and the page, the element’s HTML, your question and the answer go with it.',
    }, (s) => {
      s.hide('#tw-site').show('#tw-other').set('#tw-page', { add: 'is-away' })
        .set('#tw-browser .lk-browser-url-text', { text: 'inkwell.example/cart' })
        .set('#tw-tb-branch', { text: 'No project · scratch folder' })
        .wait(500);
      hoverOn(s, BOX.ship);
      s.click('#tw-o-ship')
        .set('#tw-hover', { add: 'is-picked' })
        .show('#tw-comp-ship').set('#tw-comp-ship', { add: 'is-ask' })
        .type('#tw-comp-ship-text', 'How does this progress bar work?', { speed: 40, keys: false })
        .key('Enter', { ms: 400 })
        .hide('#tw-comp-ship').hide('#tw-hover');
      pinAs(s, '#tw-pin-ship', 'is-working');
      say(s, 'Reading the page').wait(1000);
      pinAs(s, '#tw-pin-ship', 'is-answered');
      return s.hide('#tw-toast')
        .show('#tw-ans-ship').wait(800)
        .click('#tw-ans-ship-build')
        .hide('#tw-ans-ship')
        .show('#tw-build').wait(900)
        .note('#tw-build .tw-proj', { place: 'left', body: 'Any app on localhost Tweak has seen.', ms: 1800 })
        .unnote()
        .click('#tw-build-add')
        .hide('#tw-build')
        // your app opens with the draft ready to send
        .hide('#tw-other').show('#tw-site').hide('#tw-pin-ship').set('#tw-page', { remove: 'is-away' })
        .set('#tw-browser .lk-browser-url-text', { text: 'localhost:5173' })
        .set('#tw-tb-branch', { text: 'fieldnotes-web / feature/cart' })
        .show('#tw-tb-drafts').show('#tw-tb-send').hide('#tw-tb-now')
        .set('#tw-tb-send', { add: 'is-hot' })
        .wait(400)
        .note('#tw-tb-send', { place: 'top', body: 'Back in your app, with the draft ready to send.' });
    })
    .slide({
      name: 'Retouch', color: '#0f766e', focus: ['#tw-h1'],
      title: 'Retouch the page, not the code',
      body: 'Change this tab only. Rewrite copy or data, then take the screenshot you need. Retouch never touches your code, and a reload drops it.',
    }, (s) => {
      s.hide('#tw-tb-drafts').hide('#tw-tb-send').show('#tw-tb-now')
        .key('R', { label: 'Retouch', ms: 700 });
      hoverOn(s, BOX.h1);
      return s.click('#tw-h1')
        .set('#tw-hover', { add: ['is-picked', 'is-teal'] })
        .show('#tw-comp-h1')
        .type('#tw-comp-h1-text', 'Notebooks for the way you think.', { speed: 45, keys: false })
        .key('Enter', { ms: 400 })
        .hide('#tw-comp-h1').hide('#tw-hover')
        .set('#tw-h1', { text: 'Notebooks for the way you think.', add: 'is-retouched' })
        .show('#tw-pin-h1').set('#tw-pin-h1', { add: 'is-retouch' })
        .wait(300)
        .note('#tw-h1', { place: 'bottom', body: 'Only this tab changed. Undo it from the teal pin.' });
    })
    .slide({
      name: 'Screenshots', color: '#0891b2', focus: ['#tw-cards'],
      title: 'Screenshots, framed and saved',
      body: 'Area, element or whole page, optionally framed in a browser window, saved to your Desktop. The card that appears can copy it or show it in Finder.',
    }, (s) => {
      s.key('S', { label: 'Screenshot', sel: '#tw-shotbar', props: { attrs: { hidden: null } }, ms: 700 })
        .click('#tw-shot-el', { props: { add: 'is-on' } });
      hoverOn(s, BOX.cards);
      return s.click('#tw-cards')
        .set('#tw-page', { add: 'is-flash' }).wait(250).set('#tw-page', { remove: 'is-flash' })
        .hide('#tw-hover').hide('#tw-shotbar')
        .show('#tw-saved').wait(400)
        .note('#tw-saved', { place: 'left', body: 'In a browser frame, on your Desktop.' });
    })
    .slide({
      name: 'Runs locally', color: '#18181b', focus: ['#tw-term'],
      title: 'Runs on your machine. No cloud in the middle.',
      body: 'Tweak talks to a small bridge on your computer, and the bridge drives the Claude Code you already use, in the repo and branch your app runs from.',
    }, (s) => s
      .hide('#tw-saved')
      .show('#tw-term-wrap').wait(300)
      .type('#tw-term-cmd', 'npm run bridge', { speed: 60 })
      .wait(300)
      .show('#tw-log-0').wait(700)
      .note('#tw-log-0', { place: 'bottom', body: 'Only Chrome extensions can connect.', ms: 1800 })
      .unnote()
      .show('#tw-log-1').wait(600).show('#tw-log-2').wait(600).show('#tw-log-3').wait(900).show('#tw-log-4').wait(500).show('#tw-log-5')
      .note('#tw-log-2', { place: 'right', body: 'It finds the repo and branch from the port your app runs on.' }));
}
