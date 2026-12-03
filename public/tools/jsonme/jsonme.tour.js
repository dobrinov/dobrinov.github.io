// {me}'s landing page: a tour of a fake {me} CV, made with Landing.
// The screen copies the CV the builder renders (jsonme/me/src/render.mjs and theme.css): Geist, a white
// page, a big headline, four facts, the career line, LLM patterns and three stories. The person is
// John Doe, the made-up example CV at /jsonme/example/. The page is laid out at 1280 × 800 and scaled to fit.
import { tour, ui, h, svg } from '../_landing/index.js';

const REPO = 'https://github.com/dobrinov/jsonme';
const SITE = 'https://dobrinov.github.io/jsonme/';
const LOGO = '<svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#10141d"/><path d="M24.65 13.1C19.4 13.1 19.4 16.25 19.4 20.45L19.4 26.75C19.4 30.11 17.3 32 13.94 32C17.3 32 19.4 33.89 19.4 37.25L19.4 43.55C19.4 47.75 19.4 50.9 24.65 50.9" fill="none" stroke="#45c75b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M39.35 13.1C44.6 13.1 44.6 16.25 44.6 20.45L44.6 26.75C44.6 30.11 46.7 32 50.06 32C46.7 32 44.6 33.89 44.6 37.25L44.6 43.55C44.6 47.75 44.6 50.9 39.35 50.9" fill="none" stroke="#45c75b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="32" r="6.5" fill="#4a6cff"/></svg>';

const ICONS = {
  monitor: '<rect x="2.5" y="3" width="11" height="8" rx="1.2"/><path d="M6 13.5h4M8 11v2.5" stroke-linecap="round"/>',
  sun: '<circle cx="8" cy="8" r="2.6"/><path d="M8 1.8v1.4M8 12.8v1.4M1.8 8h1.4M12.8 8h1.4M3.6 3.6l1 1M11.4 11.4l1 1M3.6 12.4l1-1M11.4 4.6l1-1" stroke-linecap="round"/>',
  moon: '<path d="M12.8 9.6A5 5 0 0 1 6.4 3.2a5 5 0 1 0 6.4 6.4z" stroke-linejoin="round"/>',
  chat: '<path d="M3 12.8l.9-2.4A5 5 0 1 1 6 12.4z" stroke-linejoin="round"/>',
  mail: '<rect x="2" y="3.5" width="12" height="9" rx="1.5"/><path d="M2.5 4.5L8 8.5l5.5-4" stroke-linejoin="round"/>',
  globe: '<circle cx="8" cy="8" r="5.8"/><path d="M2.2 8h11.6M8 2.2c1.8 1.6 2.6 3.6 2.6 5.8S9.8 12.2 8 13.8C6.2 12.2 5.4 10.2 5.4 8S6.2 3.8 8 2.2z"/>',
  github: '<path d="M6 13.5c-3 .9-3-1.5-4.2-1.8M10 15v-2.2c0-.7.1-1.2-.4-1.6 1.9-.2 3.9-1 3.9-4.2a3.3 3.3 0 0 0-.9-2.3 3 3 0 0 0-.1-2.3s-.7-.2-2.4.9a8.2 8.2 0 0 0-4.2 0C4.2 2.2 3.5 2.4 3.5 2.4a3 3 0 0 0-.1 2.3 3.3 3.3 0 0 0-.9 2.3c0 3.2 2 4 3.9 4.2-.4.4-.5.9-.4 1.6V15" stroke-linecap="round" stroke-linejoin="round"/>',
  linkedin: '<path d="M3.5 6.5v6M3.5 3.6v.1M7 12.5v-6M7 9c0-1.6 1-2.6 2.4-2.6S12 7.4 12 9v3.5" stroke-linecap="round"/>',
  copy: '<rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M11 5V3.8A1.3 1.3 0 0 0 9.7 2.5H3.8a1.3 1.3 0 0 0-1.3 1.3v5.9A1.3 1.3 0 0 0 3.8 11H5"/>',
  file: '<path d="M4 2h5l3 3v9H4z" stroke-linejoin="round"/><path d="M9 2v3h3" stroke-linejoin="round"/>',
  close: '<path d="M4 4l8 8M12 4l-8 8" stroke-linecap="round"/>',
};
const ico = (name) => svg(`<svg class="me-ico" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">${ICONS[name]}</svg>`);
const STAR = '<svg class="me-star" viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M8 0.5l1.6 5.9 5.9 1.6-5.9 1.6L8 15.5l-1.6-5.9L.5 8l5.9-1.6z" fill="currentColor"/></svg>';

const section = (label, aside) => h('div', { class: 'me-sec' }, h('h2', null, label), aside ? h('p', null, aside) : null);
const view = (id, children) => h('div', { class: 'me-view', id, hidden: id !== 'me-v-top' }, children);

// ——— The top of the CV: who, the headline, four facts ———

function top() {
  return view('me-v-top', [
    h('header', { class: 'me-hero lk-region', id: 'me-hero' },
      h('div', { class: 'me-who' },
        h('img', { class: 'me-avatar', src: new URL('./avatar.jpg', import.meta.url).href, alt: '' }),
        h('div', null, h('b', { class: 'me-name' }, 'John Doe'), h('span', { class: 'me-label' }, 'Staff engineer at Northwind Payments · Amsterdam, Netherlands')),
        h('div', { class: 'me-contact' }, h('span', { class: 'me-pill' }, ico('mail'), 'Email'), h('span', { class: 'me-pill is-round' }, ico('globe')), h('span', { class: 'me-pill is-round' }, ico('github')), h('span', { class: 'me-pill is-round' }, ico('linkedin')))),
      h('h1', { class: 'me-headline', id: 'me-headline' }, 'I move money-critical systems off legacy code without anyone noticing.')),
    h('div', { class: 'me-facts lk-region', id: 'me-facts' },
      [['14 yrs', 'shipping software, since 2012. 10 of them before AI coding tools.'], ['2.3M', 'card payments a day on the platform my group runs.'], ['Team of 11', 'the platform group I lead, across three teams.'], ['0', 'failed authorizations in the cutover off the monolith.']]
        .map(([v, l], k) => h('div', { class: 'me-fact', id: 'me-fact-' + k }, h('b', null, v), h('span', null, l)))),
  ]);
}

// ——— Expertise: one line of proof per area, engineering next to AI-native ———

const area = (name, proof, o = {}) => h('div', { class: 'me-area', id: o.id }, h('b', null, name), h('span', { class: 'me-proof' }, proof), o.more || null);
function expertise() {
  return view('me-v-expertise', [
    section('Expertise', 'Engineering depth from before AI, next to how I work with it now.'),
    h('div', { class: 'me-cols' },
      h('div', { class: 'me-card lk-region', id: 'me-eng' },
        h('h3', null, 'Engineering'), h('p', { class: 'me-card-sub' }, '14 years, 10 of them before AI tools'),
        area('Strangling legacy systems', 'Moved card authorization off a 9-year-old monolith with zero downtime', { id: 'me-a-legacy' }),
        area('Latency and reliability', 'Authorization p99 from 900ms to 120ms; on-call pages down 70% in a year'),
        area('Payments and ledgers', 'Wrote Ledgerline, a double-entry library used in production at two companies'),
        area('Growing engineers', 'Four engineers I mentored were promoted to senior; two now lead teams')),
      h('div', { class: 'me-card lk-region', id: 'me-ai' },
        h('h3', null, 'AI-native'), h('p', { class: 'me-card-sub' }, 'Since 2023: steering, verifying, shipping'),
        area('Migrations with coding agents', 'Moved 1,400 tests to a new framework in 3 weeks with Claude Code, every diff reviewed', {
          id: 'me-a-migr',
          more: h('div', { class: 'me-practice', id: 'me-practice', hidden: true },
            h('div', null, h('em', null, 'Hands to AI'), h('span', null, 'Mechanical rewrites, test scaffolding, first drafts of migration scripts')),
            h('div', null, h('em', null, 'Keeps'), h('span', null, 'The migration plan, money-moving code paths, anything touching card data')),
            h('div', { id: 'me-verify' }, h('em', null, 'Checks it by'), h('span', null, 'Coverage diff per batch · Code review · Shadow traffic in staging'))),
        }),
        area('Shipping products with AI', 'Built Quayside and Trailmap with AI from the first commit; revived Ledgerline after six years'),
        area('AI in the review loop', 'Added an AI pre-review to the group’s PRs; median review time from 26h to 9h'))),
  ]);
}

// ——— The career line ———

const Y0 = 2010, Y1 = 2027;
const x = (y) => ((y - Y0) / (Y1 - Y0)) * 100 + '%';
const w = (a, b) => ((b - a) / (Y1 - Y0)) * 100 + '%';
const bar = (a, b, label, o = {}) => h('span', { class: ['me-bar', o.class].filter(Boolean).join(' '), id: o.id, style: { left: x(a), width: w(a, b) } }, label || '');
const star = (at, o = {}) => h('span', { class: 'me-starpin', id: o.id, style: { left: x(at) } }, svg(STAR));
const tlRow = (name, sub, bars, o = {}) => h('div', { class: 'me-tl-row', id: o.id },
  h('div', { class: 'me-tl-name' }, h('b', null, name), h('span', null, sub)),
  h('div', { class: 'me-tl-lane' }, bars));

function career() {
  return view('me-v-career', [
    h('div', { class: 'me-sec' }, h('h2', null, 'Career'),
      h('div', { class: 'me-legend' },
        h('span', null, h('i', { class: 'k-emp' }), 'Employers'), h('span', null, h('i', { class: 'k-prod' }), 'Own products'),
        h('span', null, h('i', { class: 'k-pause' }), 'Paused'), h('span', null, svg(STAR), 'Vibe-coded or revived with AI'),
        h('span', null, h('i', { class: 'k-edu' }), 'Education'), h('span', null, h('i', { class: 'k-era' }), 'AI era'))),
    h('h3', { class: 'me-tl-title' }, '14 years shipping software · 3 employers · 5 own products'),
    h('div', { class: 'me-tl lk-region', id: 'me-tl' },
      h('div', { class: 'me-tl-era', id: 'me-era', style: { left: `calc(240px + (100% - 240px) * ${(2023 - Y0) / (Y1 - Y0)})` } }, h('span', null, 'AI era')),
      h('div', { class: 'me-tl-group' }, 'Work'),
      tlRow('Fabrikam', 'Junior developer · 3y 1m', bar(2012.5, 2015.6, 'Junior developer', { class: 'is-emp1' })),
      tlRow('Contoso Retail', 'Software engineer · 3y 6m', bar(2015.7, 2019.2, 'Software engineer', { class: 'is-emp1' })),
      tlRow('Northwind Payments', 'Software engineer → Staff engineer', [
        bar(2019.25, 2020.62, 'SE', { class: 'is-emp1' }), bar(2020.67, 2023.2, 'Senior engineer', { class: 'is-emp2' }),
        bar(2023.25, 2026.92, 'Staff engineer', { class: 'is-emp3', id: 'me-bar-staff' }),
        h('span', { class: 'me-tip', id: 'me-tip', hidden: true }, h('b', null, 'Staff engineer'), 'Apr 2023 – now · 3y 8m'),
      ], { id: 'me-row-nw' }),
      h('div', { class: 'me-tl-group' }, 'Own products'),
      tlRow('Ledgerline', 'By hand 2017 · revived with AI 2025', [
        bar(2017.2, 2018.4, '', { class: 'is-prod' }), bar(2018.4, 2025.6, '', { class: 'is-pause' }),
        bar(2025.6, 2026.92, '1y 2m', { class: 'is-prod is-ai' }), star(2025.6, { id: 'me-star-ledger' }),
      ], { id: 'me-row-ledger' }),
      tlRow('Quayside', 'Vibe-coded · 8m', [bar(2026.1, 2026.92, '8m', { class: 'is-prod is-ai' }), star(2026.1)]),
      tlRow('Trailmap', 'Vibe-coded · 1m', [star(2026.75), h('span', { class: 'me-bar-after', style: { left: x(2026.75) } }, '1m')]),
      h('div', { class: 'me-tl-group' }, 'Education'),
      tlRow('Delft University of Technology', 'MSc, Computer Science', bar(2010.7, 2012.5, 'MSc', { class: 'is-edu' })),
      h('div', { class: 'me-tl-axis' }, h('span'), h('div', null, [2010, 2012, 2014, 2016, 2018, 2020, 2022, 2024, 2026].map((y) => h('i', { style: { left: x(y) } }, String(y)))))),
  ]);
}

// ——— How I use LLMs ———

const GOALS = [
  ['Planning', ['Plan before code']],
  ['Building', ['Batch and prove', 'Fence the money paths']],
  ['Reviewing', ['Argue with me', 'Review like a senior']],
  ['Debugging', ['Reproduce first', 'Read the stack trace with me']],
  ['Learning', ['Explain the legacy code']],
  ['Writing', ['Write the runbook']],
];
function llms() {
  return view('me-v-llms', [
    h('div', { class: 'me-sec' }, h('h2', null, 'How I use LLMs'), h('p', { id: 'me-llm-source' }, 'Patterns an LLM found in 1,180 of my prompts to Claude Code, Aug–Oct 2026. ', h('u', null, 'The prompt it used'))),
    h('div', { class: 'me-goals lk-region', id: 'me-goals' },
      GOALS.map(([goal, names]) => h('div', { class: 'me-goal' }, h('span', { class: 'me-goal-name' }, goal),
        h('div', null, names.map((n) => h('span', { class: 'me-chip', id: n === 'Batch and prove' ? 'me-p-batch' : null }, n))))),
      h('div', { class: 'me-pop', id: 'me-pop', hidden: true },
        h('div', { class: 'me-pop-head' }, h('b', null, 'Batch and prove'), ico('close')),
        h('span', { class: 'me-pop-goal' }, 'Building · in 9% of prompts'),
        h('p', null, 'I split big changes into batches, and each batch ends with a check the agent must pass before the next one.'),
        h('blockquote', { id: 'me-pop-quote' }, 'Migrate the next 50 tests. Run the coverage diff and stop if any test name disappears.'),
        h('div', { class: 'me-pop-box', id: 'me-pop-achieves' }, h('b', null, 'What it achieves'), h('span', null, 'A 1,400-test migration I could review line by line.')))),
    h('p', { class: 'me-gap', id: 'me-gap' }, h('b', null, 'A gap it found: '), 'I rarely ask the agent to write the tests first; those sessions take about twice as many turns.'),
  ]);
}

// ——— Signature work: three stories ———

const STORIES = [
  ['me-s-auth', [['Depth', 'blue'], ['Leadership', 'green']], 'Card authorization off the monolith, with zero downtime', 'Moved the busiest path in the company to a new service while it handled 2M payments a day.'],
  ['me-s-tests', [['AI era', 'dark'], ['Leadership', 'green']], '1,400 tests to a new framework in 3 weeks, with an agent', 'A migration the team had postponed for two years, done with Claude Code and a coverage diff.'],
  ['me-s-ledger', [['Product', 'amber'], ['AI era', 'dark']], 'Ledgerline: a double-entry library, built twice', 'Written by hand in 2017, paused for six years, and revived with AI in 2025.'],
];
function stories() {
  return view('me-v-stories', [
    section('Signature work', 'Three stories I’d want you to ask me about'),
    h('div', { class: 'me-stories-wrap lk-region', id: 'me-stories-wrap' },
    h('div', { class: 'me-stories' }, STORIES.map(([id, tags, title, hook]) => h('article', { class: 'me-story lk-region', id },
      h('div', { class: 'me-tags' }, tags.map(([t, c]) => h('span', { class: 'me-tag t-' + c }, t))),
      h('h3', null, title), h('p', null, hook), h('span', { class: 'me-more' }, 'Read the story →')))),
    h('div', { class: 'me-detail', id: 'me-detail', hidden: true },
      h('div', { class: 'me-pop-head' }, h('b', null, 'Card authorization off the monolith, with zero downtime'), ico('close')),
      h('span', { class: 'me-pop-goal' }, 'Northwind Payments · Senior engineer · Go, Kafka, PostgreSQL'),
      h('div', { class: 'me-pd' },
        h('div', { id: 'me-d-problem' }, h('em', null, 'Problem'), h('p', null, 'Card authorization lived in a 9-year-old Rails monolith. p99 was 900ms and every deploy was a risk.')),
        h('div', null, h('em', null, 'What I did'), h('p', null, 'A strangler plan: a Go service fed by shadow traffic, compared response by response for six weeks, then 1% of merchants at a time.')),
        h('div', { id: 'me-d-outcome' }, h('em', null, 'Outcome'), h('p', null, 'p99 from 900ms to 120ms. No authorization failed during the cutover.'))),
      h('div', { class: 'me-evidence', id: 'me-evidence' }, h('span', null, '↗ Engineering blog post'), h('span', null, '↗ Conference talk')))),
  ]);
}

// ——— The CV's top bar, with “Ask your AI about me” ———

function bar0() {
  return h('div', { class: 'me-top' },
    h('span', { class: 'me-url' }, 'johndoe.github.io/cv'),
    h('div', { class: 'me-top-r' },
      h('span', { class: 'me-seg', id: 'me-seg' }, h('span', { class: 'is-on', id: 'me-th-auto' }, ico('monitor'), 'Auto'), h('span', { id: 'me-th-light' }, ico('sun'), 'Light'), h('span', { id: 'me-th-dark' }, ico('moon'), 'Dark')),
      h('span', { class: 'me-ask', id: 'me-ask' }, ico('chat'), 'Ask your AI about me')),
    h('div', { class: 'me-menu lk-region', id: 'me-menu', hidden: true },
      h('div', { class: 'me-menu-item', id: 'me-m-prompt' }, ico('copy'), h('span', null, h('b', null, 'Copy a prompt for your AI'), h('em', null, 'Paste it into ChatGPT, Claude or Gemini'))),
      h('div', { class: 'me-menu-item', id: 'me-m-md' }, ico('file'), h('span', null, h('b', null, 'cv.md'), h('em', null, 'The whole CV as Markdown, for an AI to read'))),
      h('div', { class: 'me-menu-item', id: 'me-m-llms' }, ico('file'), h('span', null, h('b', null, 'llms.txt'), h('em', null, 'Tells AI agents where everything is'))),
      h('div', { class: 'me-menu-item', id: 'me-m-json' }, ico('file'), h('span', null, h('b', null, 'me.json'), h('em', null, 'The source data, with a JSON Schema')))),
    h('div', { class: 'me-copied', id: 'me-copied', hidden: true }, 'Prompt copied. Paste it into your AI.'));
}

// ——— /jsonme/write/: paste what your AI wrote, check it, preview it ———

const JSON_SRC = `{
  "basics": { "name": "John Doe", "label": "Staff engineer at Northwind Payments" },
  "headline": "I move money-critical systems off legacy code without anyone noticing.",
  "facts": [{ "value": "14 yrs", "label": "shipping software, since 2012." }],
  "expertise": {
    "engineering": [{ "name": "Strangling legacy systems", "proof": "Card authorization off a 9-year-old monolith" }],
    "ai": [{ "name": "Migrations with coding agents", "proof": "1,400 tests in 3 weeks with Claude Code" }]
  },
  "highlights": [{ "title": "Card authorization off the monolith", "problem": "…", "did": "…", "outcome": "…" }],
  "work": [{ "name": "Northwind Payments", "position": "Staff engineer", "startDate": "2023-04" }]
}`;
function write() {
  return h('div', { class: 'me-write', id: 'me-write', hidden: true },
    h('div', { class: 'me-w-top' }, h('span', { class: 'me-w-mark' }, h('b', null, '{'), 'me', h('b', null, '}')), h('span', null, 'Write your me.json')),
    h('div', { class: 'me-w-cols' },
      h('div', { class: 'me-w-step lk-region', id: 'me-w-paste' },
        h('div', { class: 'me-w-head' }, h('span', { class: 'me-w-n' }, '2'), h('b', null, 'Paste what your AI gives you')),
        h('div', { class: 'me-w-area', id: 'me-w-area' }, h('span', { class: 'me-w-ph', id: 'me-w-ph' }, '{ "basics": { "name": "Your Name" }, … }'), h('div', { id: 'me-w-json', hidden: true }, ui.code(JSON_SRC))),
        h('ul', { class: 'me-report', id: 'me-report', hidden: true },
          h('li', { class: 'is-ok' }, h('b', null, '✓ Valid me.json'), h('span', null, 'Your CV is ready to publish.')),
          h('li', { class: 'is-warn', id: 'me-warn' }, h('b', null, '! highlights[0] has no evidence link'), h('span', null, 'A link to a PR, post, talk or live product makes the story credible.')))),
      h('div', { class: 'me-w-step lk-region', id: 'me-w-preview' },
        h('div', { class: 'me-w-head' }, h('span', { class: 'me-w-n' }, '4'), h('b', null, 'Check the preview, then save the file'), h('span', { class: 'me-w-dl', id: 'me-w-dl' }, 'Download me.json')),
        h('div', { class: 'me-w-frame', id: 'me-w-frame' },
          h('p', { class: 'me-w-empty', id: 'me-w-empty' }, 'Your CV shows here once you paste a file.'),
          h('div', { class: 'me-mini', id: 'me-mini', hidden: true },
            h('div', { class: 'me-who' }, h('img', { class: 'me-avatar', src: new URL('./avatar.jpg', import.meta.url).href, alt: '' }), h('div', null, h('b', { class: 'me-name' }, 'John Doe'), h('span', { class: 'me-label' }, 'Staff engineer at Northwind Payments'))),
            h('h1', { class: 'me-headline' }, 'I move money-critical systems off legacy code without anyone noticing.'),
            h('div', { class: 'me-facts' }, h('div', { class: 'me-fact' }, h('b', null, '14 yrs'), h('span', null, 'shipping software, since 2012.')), h('div', { class: 'me-fact' }, h('b', null, '2.3M'), h('span', null, 'card payments a day.'))))))),
    h('p', { class: 'me-w-note', id: 'me-w-note' }, 'Nothing you paste leaves your browser.'));
}

// ——— Publishing: git push, and the Action builds the site ———

const LOG = [
  ['✓', 'main → github.com/johndoe/cv', 'ok'],
  ['◇', 'Action “Publish CV” · dobrinov/jsonme/me/action@v1'],
  ['◇', 'Built index.html · cv.md · llms.txt · me.json · blog/ · feed.xml'],
  ['✓', 'Live at https://johndoe.github.io/cv/', 'accent'],
];
const publish = () => h('div', { class: 'me-term-wrap', id: 'me-term-wrap', hidden: true },
  ui.terminal({ title: 'zsh · ~/cv', id: 'me-term', class: 'me-term' }, [
    ui.termInput('', { id: 'me-cmd' }),
    LOG.map(([mark, text, tone], k) => ui.termLine(text, { mark, tone: tone || 'muted', id: 'me-log-' + k, hidden: true })),
  ]));

function page() {
  return h('div', { class: 'me-page', id: 'me-page' },
    h('div', { class: 'me-cv', id: 'me-cv' }, bar0(), top(), expertise(), career(), llms(), stories()),
    write());
}

// on a phone the page is laid out narrower and taller, so its text stays readable
function screen() {
  const narrow = typeof innerWidth === 'number' && innerWidth < 700;
  return h('div', { class: 'me-desk' },
    ui.browser({ url: 'johndoe.github.io/cv', id: 'me-browser', class: ['me-browser', narrow && 'is-narrow'].filter(Boolean).join(' ') },
      [ui.scaled(page(), narrow ? { width: 960, height: 1400 } : { width: 1280, height: 800 })]),
    publish());
}

// shows one part of the CV: a slide's opening set-up, before anything moves
const at = (s, part) => s
  .hide('#me-term-wrap').hide('#me-write').show('#me-cv')
  .set('#me-browser .lk-browser-url-text', { text: 'johndoe.github.io/cv' })
  .hide('.me-view').show('#me-v-' + part);

// ——— The tour ———

export default function jsonmeTour(target) {
  return tour(target, {
    product: { name: '{me}', logo: LOGO },
    themes: ['light', 'dark'],
    screen,
    cta: { label: 'Get started' },
    intro: {
      badge: 'Free and open source · CV and blog for software developers',
      title: 'Your CV, in your own repo.',
      body: '{me} turns a me.json file and a folder of Markdown posts into a CV and blog, published by a GitHub Action. No server, no account, nothing to pay. Built to show what an AI can’t write for you.',
      secondary: 'Write your CV',
    },
    install: {
      name: 'Install', eyebrow: 'Get started', aliases: ['start'],
      title: 'Your CV, live in about ten minutes.',
      body: 'You need a GitHub account. Your AI writes me.json from your LinkedIn PDF, the write page checks it and previews it, and a push publishes it to your-name.github.io.',
      actions: [
        { label: 'Write your CV with AI', note: 'LinkedIn PDF → me.json', href: SITE + 'write/', icon: 'spark', primary: true },
        { label: 'See an example CV', note: 'John Doe', href: SITE + 'example/', icon: 'file' },
      ],
      steps: [
        { title: 'Copy the template', body: 'Clone github.com/dobrinov/jsonme and copy me/template into a new folder: a starter me.json, a sample post and the publish workflow.' },
        { title: 'Write your me.json', body: 'With the prompt on the write page, or by hand: your editor autocompletes it from the schema.' },
        { title: 'Push it to GitHub', body: '$ gh repo create my-cv --public --source . --push. The workflow builds the site and turns on GitHub Pages.' },
      ],
      footnote: 'On GitLab, the template’s .gitlab-ci.yml publishes to GitLab Pages instead.',
    },
    end: {
      name: 'At a glance',
      title: 'A CV that shows proof, in a repo you own.',
      facts: [
        { value: 'No server', label: 'A GitHub Action or GitLab CI builds static pages. No account, nothing to pay.' },
        { value: '6 outputs', label: 'The CV, cv.md and llms.txt for AI, me.json, your blog and an RSS feed.' },
        { value: 'JSON Resume', label: 'Plus a few fields for proof and AI. Only your name is required.' },
      ],
      links: [{ label: 'GitHub', href: REPO + '/tree/main/me' }, { label: 'Template', href: REPO + '/tree/main/me/template' }, { label: 'The format', href: REPO + '/tree/main/me#format' }, { label: 'Example CV', href: SITE + 'example/' }, { label: 'More tools', href: '../' }],
    },
  })
    .slide({
      name: 'Overview first', color: '#2f4be0', focus: ['#me-hero', '#me-facts'],
      title: 'Overview first',
      body: 'A headline, four facts and a career line fit on one screen. Readers drill down into roles, stories and products only if they want to.',
    }, (s) => at(s, 'top')
      .wait(300)
      .note('#me-headline', { place: 'bottom', body: 'One sentence about what you do, shown large.', ms: 2200 })
      .unnote()
      .note('#me-fact-1', { place: 'bottom', body: 'Four facts, with numbers.' }))
    .slide({
      name: 'Proof', color: '#14593a', focus: ['#me-eng', '#me-ai'],
      title: 'Proof over keywords',
      body: 'Every area of expertise needs one line of proof. Engineering built before AI tools sits next to how you work with AI now: what you hand to it, what you keep, and how you check it.',
    }, (s) => at(s, 'expertise')
      .wait(300)
      .note('#me-a-legacy .me-proof', { place: 'bottom', body: 'Not a keyword: one line a reader can check.', ms: 2200 })
      .unnote()
      .click('#me-a-migr > b')
      .set('#me-a-migr', { add: 'is-open' })
      .show('#me-practice').wait(300)
      .note('#me-practice', { place: 'bottom', body: 'What you delegate, what you own, how you verify it.' }))
    .slide({
      name: 'Career line', color: '#c2560e', focus: '#me-tl',
      title: 'A career line that tells the story',
      body: 'One row per employer, product and school. Several roles at one employer show as a growth path, side products count, and a hatched band shows where the AI era begins.',
    }, (s) => at(s, 'career')
      .wait(300)
      .hover('#me-bar-staff', { add: 'is-hover' })
      .show('#me-tip').wait(1400)
      .hide('#me-tip').set('#me-bar-staff', { remove: 'is-hover' })
      .note('#me-star-ledger', { place: 'top', body: 'Built by hand in 2017, revived with AI in 2025.', ms: 2400 })
      .unnote()
      .note('#me-era span', { place: 'bottom', body: 'Readers see which work came before AI.' }))
    .slide({
      name: 'LLM patterns', color: '#6b21a8', focus: ['#me-goals', '#me-llm-source'],
      title: 'How you use LLMs, found in your own prompts',
      body: 'Your own agent reads the prompts you actually wrote and names your habits, one row per goal. Your prompts never leave your machine, and you choose what goes on the CV.',
    }, (s) => at(s, 'llms')
      .wait(300)
      .note('#me-llm-source', { place: 'bottom', body: 'Found, not claimed.', ms: 2000 })
      .unnote()
      .click('#me-p-batch', { props: { add: 'is-on' } })
      .show('#me-pop').wait(400)
      .note('#me-pop-achieves', { place: 'bottom', body: 'What you do, with a real prompt as the evidence.' }))
    .slide({
      name: 'Stories', color: '#18181b', focus: '#me-stories-wrap',
      title: 'Three stories, with proof',
      body: 'Three signature stories carry the problem, what you did and the outcome, with links to the evidence. They are what readers remember.',
    }, (s) => at(s, 'stories')
      .wait(300)
      .click('#me-s-auth .me-more')
      .show('#me-detail').wait(400)
      .note('#me-d-outcome', { place: 'top', body: 'Problem, what you did, the outcome.', ms: 2000 })
      .unnote()
      .note('#me-evidence span:last-child', { place: 'right', body: 'And links a reader can check.' }))
    .slide({
      name: 'Read by AI', color: '#2a9ba3', focus: ['#me-ask', '#me-menu'],
      title: 'Readable by people and by AI',
      body: 'Recruiters paste CVs into an AI anyway. {me} publishes a version made for that next to the page for people, and a button that hands a reader’s AI the right prompt.',
    }, (s) => at(s, 'top')
      .click('#me-ask', { props: { add: 'is-on' } })
      .show('#me-menu').wait(500)
      .note('#me-m-md', { place: 'left', body: 'cv.md and llms.txt, published next to the page.', ms: 2200 })
      .unnote()
      .click('#me-m-prompt')
      .hide('#me-menu').set('#me-ask', { remove: 'is-on' })
      .show('#me-copied'))
    .slide({
      name: 'Write it', color: '#4a6cff', focus: ['#me-w-paste', '#me-w-preview'],
      title: 'Write it with the AI you already use',
      body: 'Give your AI our prompt and your LinkedIn PDF. It asks you for the proof and numbers it can’t know. Paste the result to check it and see your CV before you publish.',
    }, (s) => s
      .hide('#me-term-wrap').hide('#me-cv').show('#me-write')
      .set('#me-browser .lk-browser-url-text', { text: 'dobrinov.github.io/jsonme/write' })
      .wait(300)
      .click('#me-w-area')
      .key('Mod+V', { label: 'Paste', ms: 500 })
      .hide('#me-w-ph').show('#me-w-json').wait(400)
      .show('#me-report').wait(300)
      .hide('#me-w-empty').show('#me-mini')
      .note('#me-warn', { place: 'top', body: 'It checks the file and says what would make it stronger.', ms: 2400 })
      .unnote()
      .note('#me-mini .me-headline', { place: 'left', body: 'Your CV, as it will look when published.' }))
    .slide({
      name: 'Publish', color: '#18181b', focus: '#me-term',
      title: 'Push, and it’s live',
      body: 'Your CV is a file in your own repo. A GitHub Action builds it on every push and publishes it with GitHub Pages: no server, no account, nothing to pay.',
    }, (s) => s
      .show('#me-term-wrap').wait(300)
      .type('#me-cmd', 'git commit -am "New role" && git push', { speed: 45 })
      .wait(300)
      .show('#me-log-0').wait(600).show('#me-log-1').wait(700).show('#me-log-2').wait(700).show('#me-log-3')
      .note('#me-log-2', { place: 'bottom', body: 'The CV, a blog, and versions for AI.', ms: 2200 })
      .unnote()
      .note('#me-log-3', { place: 'bottom', body: 'At your-name.github.io, from your own repo.' }));
}
