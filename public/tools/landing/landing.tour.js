// Landing's own landing page, made with Landing.
// The fake screen is a browser showing the page you are looking at, laid out at full size
// and scaled down. The first slide turns an ordinary landing page into that tour; every
// slide after it presents one feature of Landing by doing it to the page. The code behind
// it only comes in near the end, on the Code slide.
import { tour, ui, h, svg, icon, LANDING_MARK } from '../_landing/index.js';

const REPO = 'https://github.com/dobrinov/landing';

const mark = (size) => LANDING_MARK.replace('width="18" height="18"', `width="${size}" height="${size}"`);
const MOON = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
const CARET = '<svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M2 3.5L5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PLAY = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';

// The made-up product the page in the preview belongs to, so the demo is never Landing itself.
const EXAMPLE = {
  name: 'Example Inc.',
  logo: '<svg viewBox="0 0 26 26" width="26" height="26" aria-hidden="true"><rect width="26" height="26" rx="7" fill="#4a6cff"/><path d="M8 9h10M8 13h6M8 17h9" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
  badge: 'Example Inc. · project planning',
  title: 'Plan every project on one timeline.',
  body: 'Example Inc. puts your team’s projects, dates and people on one shared timeline, so everyone knows what ships when.',
};
// Example Inc.'s own product, a gantt chart: on the old page's video thumbnail, behind the new page's headline,
// and, once "Show me around" opens it, the screen every slide after the first works in.
// ids: only the copy the slides act on gets them; labelWidth: narrower on the phone
function exampleApp(ids, labelWidth) {
  const id = (name) => (ids ? 'pv-' + name : undefined);
  const launchDay = ui.bar('Launch day', { at: 3.2, len: 1.3, tone: 'red', id: id('launch-day') });
  if (ids) launchDay.hidden = true; // the Code slide's new line shows it
  return ui.timeline({
    columns: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'], today: 1.4, labelWidth,
    rows: [
      ui.track('Billing', [ui.bar('Build', { at: 0, len: 3, tone: 'blue' }), ui.bar('Launch', { at: 3, len: 1, tone: 'green', id: id('launch') })]),
      ui.track('Mobile', [ui.bar('Design', { at: 0.5, len: 1.5, tone: 'purple' }), ui.bar('Beta', { at: 2, len: 2, tone: 'amber', id: id('beta') })], { id: id('t-mobile') }),
      ui.track('Reports', [ui.bar('Research', { at: 1, len: 2, tone: 'teal', id: id('research') }), ui.bar('Build', { at: 3, len: 2.5, tone: 'blue' })]),
      ui.track('Search', [ui.bar('Prototype', { at: 0, len: 2, tone: 'red' }), ui.bar('Ship', { at: 4, len: 1.5, tone: 'green' })]),
      ui.track('Payments', [ui.bar('Plan', { at: 0.5, len: 1, tone: 'gray' }), ui.bar('Build', { at: 1.5, len: 2.5, tone: 'blue' })]),
      ui.track('Onboarding', [ui.bar('Interviews', { at: 2.5, len: 1.5, tone: 'purple' }), ui.bar('Redesign', { at: 4, len: 2, tone: 'amber' })]),
      ui.track('Website', [ui.bar('Copy', { at: 0.6, len: 1.2, tone: 'teal' }), ids ? launchDay : null, ui.bar('Launch', { at: 5, len: 1, tone: 'green' })]),
    ],
  });
}

const INTRO = {
  badge: 'A library for product tours · no dependencies',
  title: 'Turn your landing page into a product tour.',
  body: 'Landing turns a fake, scriptable copy of your product into a full-screen guided tour. One idea per slide, nothing forced, and every path ends on the one thing you want people to do.',
};

// The slides of this very tour, as the phone on the Phones slide labels them.
const MINI = ['Intro', 'Feel the difference', 'Features', 'Navigation', 'Themes', 'Phones and tablets', 'Code', 'One page too', 'Install', 'At a glance'];
const labelFor = (k) => String(k + 1).padStart(2, '0') + ' · ' + MINI[k].toUpperCase();
// the phone shows the tour paused on Features
const PHONE_AT = MINI.indexOf('Features');

// This tour's own source, as the editor on the Code slide shows it.
const CODE = `
import { tour, ui } from './landing/src/index.js';

const screen = () => ui.browser({ url: 'example.com' },
  [ui.scaled(page(), { width: 1180 })]);

tour('#tour', { product: { name: 'Landing' }, screen })
  .slide({ name: 'Feel the difference' },
    (s) => s.scroll('#pv-before', 620).hide('#pv-before'))
  .slide({ name: 'Features', focus: '#pv-stage' },
    (s) => s.drag('#pv-beta', { vars: { at: 3 } }).key('Mod+S'))

  .start();
`;
const TYPED_LINE = 11;
const TYPED = "  .slide({ name: 'Launch day' }, (s) => s.show('#pv-launch-day'))";

// ——— The ordinary landing page the first slide starts from ———

function before() {
  const features = [
    ['Timelines', 'Every project and its dates on one shared chart.', 'blue'],
    ['Boards', 'Move work from idea to done with a drag.', 'green'],
    ['Reports', 'See what is late before anyone asks.', 'amber'],
    ['Comments', 'Talk about the work right where it is.', 'purple'],
    ['Integrations', 'Connect the tools your team already uses.', 'teal'],
    ['Mobile apps', 'Check the plan from anywhere.', 'red'],
  ];
  return h('div', { class: 'ldb', id: 'pv-before' },
    h('div', { class: 'ldb-head' },
      h('span', { class: 'ld-name' }, svg(EXAMPLE.logo), EXAMPLE.name),
      h('span', { class: 'ldb-links' }, h('span', null, 'Features'), h('span', null, 'Docs'), h('span', null, 'Pricing'), h('span', null, 'Blog')),
      h('span', { class: 'ldb-btn ldb-btn-dark' }, 'Get started')),
    h('div', { class: 'ldb-hero ldb-fade' },
      h('span', { class: 'ldb-eyebrow' }, 'Project planning, made simple'),
      h('span', { class: 'ldb-title' }, 'A boring website landing page'),
      h('span', { class: 'ldb-sub' }, 'Example Inc. helps teams plan their projects. Fast to set up, easy to maintain, loved by project managers.'),
      h('span', { class: 'ldb-ctas' }, h('span', { class: 'ldb-btn ldb-btn-dark' }, 'Get started for free'), h('span', { class: 'ldb-btn' }, svg(PLAY), 'Watch the demo'))),
    h('div', { class: 'ldb-shot', id: 'pv-shot' },
      h('div', { class: 'ldb-shot-img' }, exampleApp()),
      h('span', { class: 'ldb-play' }, svg(PLAY)),
      h('span', { class: 'ldb-time' }, '2:41')),
    h('div', { class: 'ldb-section ldb-fade' },
      h('span', { class: 'ldb-h2' }, 'Everything you need'),
      h('span', { class: 'ldb-sub' }, 'Six features to keep your projects on track.')),
    h('div', { class: 'ldb-grid' },
      features.map(([t, b, tone], k) => h('div', { class: 'ldb-feature', style: { '--k': k } },
        h('span', { class: 'ldb-icon lk-tone-' + tone }, icon(['spark', 'search', 'send', 'history', 'check', 'download'][k])),
        h('b', null, t), h('span', null, b)))),
    h('div', { class: 'ldb-band ldb-fade' },
      h('span', { class: 'ldb-h2' }, 'Ready to get started?'),
      h('span', { class: 'ldb-btn ldb-btn-light' }, 'Get started for free')),
    h('div', { class: 'ldb-foot ldb-fade' }, '© 2026 Example Inc. · Privacy · Terms'));
}

// ——— The page in the preview, at full size ———

// Example Inc.'s page, made with Landing: its headline over its own product, blurred
function hero(ids = true) {
  return h('div', { class: 'ld-hero' },
    h('div', { class: 'ld-hero-app', 'aria-hidden': 'true' }, exampleApp(ids)),
    h('span', { class: 'ld-hero-badge' }, EXAMPLE.badge),
    h('span', { class: 'ld-hero-title' }, EXAMPLE.title),
    h('span', { class: 'ld-hero-body' }, EXAMPLE.body),
    h('span', { class: 'ld-hero-actions' }, h('b', null, 'Show me around'), h('span', null, 'Start free')));
}

// Example Inc.'s page as it is once Landing has turned it into a tour.
function after() {
  return h('div', { class: 'ld-after ld-part', id: 'pv-inner' }, hero());
}

// Only the page's content: the tour's own top bar is the one header on screen.
function page() {
  const stage = h('div', { class: 'ld-stage ld-part lk-region', id: 'pv-stage' }, after());
  return h('div', { class: 'ld-page', id: 'pv' }, stage, before());
}

// The same page on a phone, as the Phones slide shows it.
function phonePage() {
  return h('div', { class: 'ld-page ld-page-phone' },
    h('div', { class: 'ld-nav' },
      h('span', { class: 'ld-name' }, svg(EXAMPLE.logo)),
      h('span', { class: 'ld-label' }, labelFor(PHONE_AT), svg(CARET)),
      // on a tablet the progress bar gives way to the dots again
      h('span', { class: 'ld-dots ld-tablet-only' }, MINI.map((m, k) => h('span', { class: k === PHONE_AT ? 'is-on' : k < PHONE_AT ? 'is-seen' : null }))),
      h('span', { class: 'ld-actions' }, h('span', { class: 'ld-theme' }, svg(MOON)), h('span', { class: 'ld-cta' }, 'Start free'))),
    h('div', { class: 'ld-stage' },
      h('span', { class: 'ld-progress' }, h('i', { style: { width: (PHONE_AT / (MINI.length - 1)) * 100 + '%' } })),
      h('div', { class: 'ld-phone-app' }, exampleApp(false, 76))));
}

// ——— The page version, beside the tour, for the One page too slide ———

// Example Inc.'s page as Landing writes it out for readers: a plain page that scrolls
function plainPage() {
  const section = (no, title, body) => h('div', { class: 'ldp-sec' },
    h('span', { class: 'ldp-no' }, no), h('span', { class: 'ldp-h2' }, title), h('span', { class: 'ldp-body' }, body));
  return h('div', { class: 'ldp' },
    h('div', { class: 'ldp-nav' },
      h('span', { class: 'ld-name' }, svg(EXAMPLE.logo), EXAMPLE.name),
      h('span', { class: 'ldp-actions' }, h('span', { class: 'ldp-btn' }, svg(PLAY), 'Take the tour'), h('span', { class: 'ldp-btn ldp-dark' }, 'Start free'))),
    h('div', { class: 'ldp-hero' },
      h('span', { class: 'ld-hero-badge' }, EXAMPLE.badge),
      h('span', { class: 'ldp-title' }, EXAMPLE.title),
      h('span', { class: 'ldp-body' }, EXAMPLE.body)),
    h('div', { class: 'ldp-shot' }, exampleApp()),
    section('01 · Timeline', 'Every project, on one timeline', 'Each project gets a row and each phase a bar, so the whole quarter fits on one screen.'),
    h('div', { class: 'ldp-shot' }, exampleApp()));
}

// the same page as a tour: its headline over its own product
const tourPage = () => h('div', { class: 'ld-page' }, h('div', { class: 'ld-stage' }, h('div', { class: 'ld-after' }, hero(false))));

// ——— The screen: the browser, and the code that comes in on the Code slide ———

function screen() {
  // narrower on tablets and phones, so the page stays readable when it is scaled down
  const vw = typeof innerWidth === 'number' ? innerWidth : 1440;
  const width = vw < 600 ? 640 : vw < 900 ? 900 : 1180;
  const browser = ui.browser({ url: 'example.com', id: 'pv-browser' }, [ui.scaled(page(), { width })]);
  const device = h('div', { class: 'ld-device', id: 'pv-phone', hidden: true }, ui.phone(phonePage()));
  const twin = ui.browser({ url: 'example.com/?page', id: 'pv-twin' }, [ui.compare(
    ui.scaled(plainPage(), { width }), ui.scaled(tourPage(), { width }),
    { id: 'pv-cmp', labels: ['One page', 'Tour'], label: 'Slide between the page and the tour' })]);
  twin.hidden = true;
  return ui.window({ class: 'ld-editor ld-nocode', id: 'editor' }, [
    ui.toolbar([
      ui.title('landing.tour.js', { icon: 'file' }),
      ui.badge('saved', { tone: 'green' }),
      ui.spacer(),
      h('span', { class: 'ld-cmd' }, '$ npm run dev'),
    ], { id: 'toolbar' }),
    ui.split(
      ui.pane({ id: 'code-pane' }, [ui.code(CODE, { id: 'code' })]),
      ui.pane({ id: 'preview', class: 'ld-preview lk-region' }, [browser, device, twin]),
      { ratio: '44%' },
    ),
  ]);
}

const line = (n) => `#code [data-line="${n}"]`;

export default function landingTour(target) {
  return tour(target, {
    product: { name: 'Landing', logo: mark(26) },
    themes: ['light', 'dark'],
    screen,
    cta: { label: 'Get Landing' },
    intro: {
      ...INTRO,
      body: INTRO.body + ' This page is a Landing tour of Landing.',
      secondary: 'Get Landing',
    },
    install: {
      name: 'Install', eyebrow: 'Get Landing', aliases: ['get-landing'],
      title: 'Your next tour is a few slides away.',
      body: 'A few ES modules and one stylesheet. No build step, no framework, no dependencies.',
      actions: [
        { label: 'View on GitHub', href: REPO, icon: 'code', primary: true },
        { label: 'Read the guide', href: REPO + '#readme', icon: 'file' },
      ],
      steps: [
        { title: 'Build a fake screen', body: 'Put your product together from the kit: windows, toolbars, tables, timelines, charts, people, phones.' },
        { title: 'Write the slides', body: 'A few steps each: move, click, type, drag, press keys. Add a note where words help.' },
        { title: 'Point it at a page', body: 'tour(\'#app\', options).start(), or a <landing-tour> tag. That is the whole setup.' },
      ],
    },
    end: {
      name: 'At a glance',
      title: 'A tour, from a few lines of code.',
      // measured from src/: cat src/*.js | gzip -9, and gzip -9 of the stylesheet (2026-12-02)
      facts: [
        { value: '21 KB', label: 'JavaScript, gzipped' },
        { value: '9 KB', label: 'CSS, gzipped' },
        { value: '0', label: 'dependencies' },
        { value: 'ES modules', label: 'Plain JavaScript and CSS. No build step, no framework.' },
        { value: '<landing-tour>', label: 'A web component, or tour() from a script.' },
        { value: 'Any modern browser', label: 'Desktop and phone, light and dark.' },
      ],
      footnote: 'Made for the tools on dobrinov.github.io/tools, and for yours.',
      links: [{ label: 'More tools', href: 'https://dobrinov.github.io/tools/' }],
    },
    badge: false,
  })
    .slide({
      name: 'Feel the difference', color: '#4a6cff', focus: '#preview', delay: 0,
      title: 'Feel the difference',
      body: 'A boring landing page: a headline, a demo video few people play, six feature boxes, a button at the bottom. The same page built with Landing is a tour of your product, made from fake screens.',
    }, (s) => s
      .set('#pv .ld-part', { add: 'ld-off' })
      .wait(600)
      .scroll('#pv-before', 300, { ms: 600 })
      .note('#pv-before .ldb-shot', { body: 'A demo video few people play', ms: 1400 })
      .unnote()
      .scroll('#pv-before', 620, { ms: 600 })
      .note('#pv-before .ldb-grid', { body: 'Six feature boxes nobody reads', ms: 1600 })
      .unnote()
      .scroll('#pv-before', 0, { ms: 450 })
      .set('#pv-before', { add: 'is-morph' })
      .wait(700)
      .set('#pv-before', { add: 'is-gone' })
      .set('#pv-stage', { remove: 'ld-off' }).wait(150)
      .set('#pv-inner', { remove: 'ld-off' }).wait(200)
      .note('.lt-dots', { ring: true, title: 'The boxes became slides', body: 'One dot each, up here. Visitors watch them play, or skip to any of them.', ms: 2000 })
      .unnote()
      // the visitor's first click opens the product, and the rest of the tour happens in it
      .click('#pv-inner .ld-hero-actions b', { props: { add: 'is-pressed' } })
      .set('#pv-inner', { add: 'is-app' })
      .set('#pv-inner .is-pressed', { remove: 'is-pressed' }))
    .slide({
      name: 'Features', color: '#e11d48', focus: '#pv-stage',
      title: 'Spotlight, hover, click, drag, type, press keys',
      body: 'Inside your product, one thing at a time: what you explain stays lit while the rest steps back, and the ghost cursor and keyboard do what your visitors would do. Keys show on screen, large enough to read.',
    }, (s) => s
      .wait(300)
      // one feature at a time, each named once it has happened
      // spotlight: the Mobile row stays lit, the rest steps back
      .set('#pv-inner', { add: 'ld-spot' })
      .set('#pv-t-mobile', { add: 'is-lit' })
      .note('#pv-t-mobile', { place: 'bottom', title: 'Spotlight', body: 'What you explain stays lit. The rest steps back.', ms: 1800 })
      .unnote()
      .set('#pv-inner', { remove: 'ld-spot' }).set('#pv-t-mobile', { remove: 'is-lit' })
      .wait(400)
      .hover('#pv-launch', { add: 'is-hover' })
      .note('#pv-launch', { place: 'bottom', title: 'Hover', body: 'The ghost cursor moves and hovers.', ms: 1400 })
      .unnote()
      .set('#pv-launch', { remove: 'is-hover' })
      .click('#pv-launch', { props: { add: 'is-selected' } })
      .note('#pv-launch', { place: 'bottom', title: 'Click', body: 'Presses, and the screen reacts.', ms: 1400 })
      .unnote()
      .set('#pv-launch', { remove: 'is-selected' })
      // drag and drop: Beta moves a month later
      .drag('#pv-beta', { vars: { at: 3 } }, { ms: 750 })
      .note('#pv-beta', { place: 'bottom', title: 'Drag and drop', body: 'Beta moves a month later.', ms: 1600 })
      .unnote()
      // type: the Research phase gets a new name
      .click('#pv-research')
      .set('#pv-research', { text: '' })
      .type('#pv-research', 'User interviews', { speed: 60, keys: false })
      .note('#pv-research', { place: 'bottom', title: 'Type', body: 'Letter by letter, at a speed you set.', ms: 1400 })
      .unnote()
      .key('Mod+S', { label: 'Press keys: shown large enough to read' }))
    .slide({
      name: 'Navigation', color: '#d97706',
      title: 'Skip anything, jump anywhere',
      body: 'The dots and the slide menu jump straight to any slide. The side arrows, arrow keys, Space and the scroll wheel go one slide at a time, and every slide has its own link.',
    }, (s) => s
      // this slide is about the tour's own controls, around the page
      .wait(300)
      .note('.lt-dots', { ring: true, title: 'Dots', body: 'One per slide. Click any of them to jump straight there.', ms: 2400 })
      .unnote()
      .note('.lt-label', { ring: true, title: 'The slide menu', body: 'Every slide by name, behind the slide label.', ms: 2200 })
      .unnote()
      .note('.lt-arrow-next', { ring: true, place: 'left', title: 'Arrows', body: 'Back and next, at the sides of the stage.', ms: 2200 })
      .unnote()
      .key('ArrowRight', { label: 'Arrow keys, Space and the scroll wheel: one slide at a time', ms: 2200 }))
    .slide({
      name: 'Themes', color: '#a855f7', focus: '#preview',
      title: 'Light and dark, if your product has both',
      body: 'List the themes your product supports. The tour opens in the visitor’s system theme, and the toggle appears only when there is a choice. This page has both: try it.',
      action: { label: 'Switch the theme', repeat: true, run: (s) => s.call(({ tour: t, replay }) => { if (!replay) t.toggleTheme(); }) },
    }, (s) => s.wait(400)
      // the whole tour switches theme once and back, from whichever theme the visitor has
      .call(flipTheme)
      .note('.lt-theme', { ring: true, place: 'bottom', title: 'The theme toggle', body: 'Up here, only when your product has more than one theme.', ms: 2600 })
      .call(restoreTheme)
      .wait(900))
    .slide({
      name: 'Phones and tablets', color: '#71717a', focus: '#preview',
      title: 'Made for phones and tablets too',
      body: 'On a small screen the dots become a progress bar, notes dock to the bottom and a swipe moves between slides. Turn the phone, or open it on a tablet, and the tour lays itself out again. Nothing to configure.',
    }, (s) => s
      .hide('#pv-browser')
      .show('#pv-phone').wait(500)
      .note('#pv-phone .ld-progress', { place: 'right', body: 'The dots become a progress bar, and a swipe moves on.' })
      .wait(1600)
      .unnote()
      // turn the phone: the device rotates, then the page lays itself out for landscape
      .set('#pv-phone', { add: 'is-turning' }).wait(750)
      .set('#pv-phone', { remove: 'is-turning', add: 'is-landscape' })
      .set('#pv-phone .lk-scaled', { attrs: { 'data-w': '844' } })
      .wait(700)
      .note('#pv-phone .lk-phone', { place: 'top', body: 'Portrait or landscape: the tour fits either way.', ms: 1800 })
      .unnote()
      // the phone grows into a tablet, and the page lays itself out for the bigger screen
      .set('#pv-phone', { add: 'is-tablet' })
      .set('#pv-phone .lk-scaled', { attrs: { 'data-w': '1180' } })
      .wait(900)
      .note('#pv-phone .ld-tablet-only', { place: 'bottom', body: 'On a tablet the dots come back.' }))
    .slide({
      name: 'Code', color: '#2a9ba3', focus: ['#code-pane', '#preview', line(TYPED_LINE)],
      title: 'Write it as code',
      body: 'This whole page is one file: a fake screen, then a few steps per slide. Add a line and the page gets a slide. Go back and the steps replay, so every slide always looks right.',
    }, (s) => s
      .hide('#pv-phone')
      .show('#pv-browser')
      .call(({ screen }) => screen.classList.remove('ld-nocode')) // steps reach inside the screen; this is the screen itself
      .wait(700)
      .move(line(TYPED_LINE))
      .type(line(TYPED_LINE) + ' .lk-code-text', TYPED, { speed: 28, keys: false })
      .note(line(TYPED_LINE), 'Add a line…')
      .show('#pv-launch-day')
      .wait(300)
      .note('#pv-launch-day', { place: 'top', body: '…and the tour has a new slide' }))
    .slide({
      name: 'One page too', color: '#45c75b', focus: '#preview',
      title: 'A plain page too, from the same code',
      body: 'Some visitors would rather read. From the same tour, Landing writes a plain page that scrolls: the headline, each slide’s title and text over a still of its screen, then Install. The last slide links to it. Drag the handle to compare.',
    }, (s) => s
      .call(({ screen }) => screen.classList.add('ld-nocode'))
      .hide('#pv-browser')
      .show('#pv-twin')
      .wait(500)
      .drag('#pv-cmp .lk-compare-handle', { vars: { at: 84 } }, { on: '#pv-cmp', ms: 800 })
      .note('#pv-cmp .lk-compare-before .lk-compare-label', { place: 'right', body: 'The page: it scrolls, and nothing moves.', ms: 1800 })
      .unnote()
      .drag('#pv-cmp .lk-compare-handle', { vars: { at: 16 } }, { on: '#pv-cmp', ms: 900 })
      .note('#pv-cmp .lk-compare-after .lk-compare-label', { place: 'left', body: 'The tour: the same slides, played.', ms: 1800 })
      .unnote()
      .drag('#pv-cmp .lk-compare-handle', { vars: { at: 50 } }, { on: '#pv-cmp', ms: 700 })
      .note('#pv-cmp .lk-compare-handle i', { place: 'right', title: 'Try it', body: 'Drag the handle.' }));
}

// The Themes slide switches the whole tour, not only the page in it, then puts the visitor's theme back.
// Nothing is stored, and leaving the slide halfway also puts it back. If the visitor picks a theme
// themselves in the meantime, theirs stays.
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
