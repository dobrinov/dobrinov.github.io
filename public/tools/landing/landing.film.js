// Landing's own film: a boring page becomes a nice one. Supper, the product in it, is made up; its screens are saved by demos/landing/supper/.
import { film } from '../_landing/film.js';
import * as before from './supper.before.js';
import * as now from './supper.shots.js';
import * as later from './supper.later.js';
import { supper } from './supper.film.js';

const GET = { label: 'Get Landing', href: '#install' };
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const LIGHTS = '<i></i><i></i><i></i>';
const dots = 'i{display:block;width:12px;height:12px;border-radius:50%;background:#ff5f57}i+i{background:#febc2e}i+i+i{background:#28c840}';

// ---------- the windows around the screens ----------
const browser = { html: `<div class="b">${LIGHTS}<span>supper.example</span></div>`, css: `.b{height:44px;display:flex;align-items:center;gap:8px;padding:0 16px;background:#e3e6ec;box-sizing:border-box}${dots}span{position:absolute;left:50%;transform:translateX(-50%);width:380px;padding:5px 0;border-radius:7px;background:#fff;color:#4a505c;font:500 14px/18px Geist,system-ui,sans-serif;text-align:center}` };
const DARK = `.w{height:100%;background:#10141d;color:#e9ecf3;font:19px/1.7 'Geist Mono',ui-monospace,Menlo,monospace}.t{height:42px;display:flex;align-items:center;gap:8px;padding:0 16px;color:#9aa3b5;font:500 14px Geist,system-ui,sans-serif}${dots}.t b{flex:1;margin-right:52px;text-align:center;font-weight:500}.x{padding:14px 26px}.l{white-space:pre-wrap;min-height:1.7em;padding-left:26px;text-indent:-26px}.ok{color:#5bdc75}.no{color:#ffb86b}.dim{color:#9aa3b5}.gone{opacity:0}`;
const terminal = (title, lines) => ({ css: DARK, html: `<div class="w"><div class="t">${LIGHTS}<b>${title}</b></div><div class="x">${lines.map(([id, mark, text, tone = '', hidden = true]) => `<div class="l ${tone}${hidden ? ' gone' : ''}" id="${id}">${mark ? `${esc(mark)} ` : ''}<span>${esc(text)}</span></div>`).join('')}</div></div>` });

const PROMPT = 'Make a film of Supper with Landing';
const ask = terminal('Claude Code · ~/supper', [
  ['ask', '>', '', '', false],
  ['a', '⏺', 'Found 3 things to show: plan, table, shop'],
  ['b', '⏺', 'Saved 4 screens of the app'],
  ['c', '⏺', 'Wrote 3 chapters in film.js'],
  ['d', '⏺', 'Checked it on a desktop and a phone', 'ok'],
]);
const check = terminal('~/supper', [
  ['one', '$', '', '', false],
  ['r1', '', 'index.html: 1 to fix', 'no'],
  ['r2', ' ', 'plan: "and the list fills itself" is there for only 1.6 s, too short to read it and look: use rest()'],
  ['two', '$', ''],
  ['r3', '', 'index.html: fine', 'ok'],
]);
const save = terminal('~/supper', [['one', '$', '', '', false], ['r1', '', '4 shots in supper.shots.js', 'ok']]);

// The chapter in the editor is the one that plays beside it: the lines light up when they happen.
const LINES = [
  ["{ id: 'people', name: 'Set the table',"], ['  play: (s) => s'],
  ["    .show({ app: 'planned' })", 'show', 0], ["    .say('One more for dinner?')", 'say', 0], ['    .rest()', 'wait', 0],
  ["    .click('app', '.more')", 'move', 0], ["    .show({ app: 'three' })", 'show', 1], ['    .look([520, 0, 440, 330])', 'look', 1], ['    .wait(2.4) },', 'wait', 1],
];
const paint = (t) => esc(t).replace(/'[^']*'/g, '<u>$&</u>').replace(/\.(\w+)(?=\()/g, '.<s>$1</s>');
const code = { css: `${DARK}.w{font-size:16px}.x{padding:14px 0}.c{height:32px;padding:0 24px;line-height:32px;white-space:pre;opacity:.62}.c.on{opacity:1;background:#26304a}u{color:#7fe39a;text-decoration:none}s{color:#8fa6ff;text-decoration:none}`,
  html: `<div class="w"><div class="t">${LIGHTS}<b>film.js</b></div><div class="x">${LINES.map(([t], i) => `<div class="c" id="c${i}">${paint(t)}</div>`).join('')}</div></div>` };

const bar = { css: '.v{position:absolute;left:21px;top:0;bottom:0;width:4px;background:#10141d}.k{position:absolute;left:0;top:50%;width:46px;height:46px;margin-top:-23px;border-radius:50%;background:#10141d;color:#fff;display:grid;place-items:center}', html: '<div class="v"></div><div class="k"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/></svg></div>' };

const TOP = 44, W = 1200, H = 656;
const page = supper(), dark = supper(later, { ground: '#24352d', deep: '#18231e' });
// How the divider stands: the old page left of x, the new one right of it.
const split = (at, x) => { at.slots.old.rect[2] = Math.max(0, x); at.slots.bar.rect[0] = x - 23; at.box(at.slots.old); at.box(at.slots.bar); };
const both = { frame: 'browser', fresh: 'fresh', old: 'old', bar: 'bar' };
const type = (s, slot, id, text, cps = 22) => s.type(slot, `#${id} span`, text, { cps });
const line = (s, slot, id, wait = .9) => s.tween(slot, `#${id}`, { opacity: [0, 1] }, .3).wait(wait);
// The people chapter again, with its line of code lit.
const together = (s) => {
  const people = page.chapters.find((c) => c.id === 'people'), at = LINES.map(([, kind, n], i) => (kind ? { i, at: people.steps.filter((x) => x.kind === kind)[n].at } : null)).filter(Boolean);
  return s.film('demo', ['people', 0], people.dur - .1, { wait: false }).run(people.dur - .1, (k, { t, find }) => { const on = at.findLast((x) => x.at <= t + .01); LINES.forEach((_, i) => find('code', `#c${i}`).classList.toggle('on', i === on?.i)); });
};

export default film({
  name: 'Landing',
  label: 'Landing, shown at work',
  colors: { ground: 'var(--lg-ground)', deep: 'var(--lg-deep)', lift: 'var(--lg-lift)', ink: 'var(--lg-ink)', soft: 'var(--lg-soft)', line: 'var(--lg-line)', button: 'var(--lg-ink)', on: 'var(--lg-deep)' },
  screen: {
    width: W, height: 700,
    slots: {
      frame: { radius: 12, shadow: '0 0 0 1px rgb(16 20 29 / .14), 0 26px 64px rgb(16 20 29 / .22)' },
      fresh: { y: TOP, h: H, radius: '0 0 12px 12px' }, old: { y: TOP, w: W / 2, h: H, radius: '0 0 0 12px' }, bar: { x: W / 2 - 23, y: TOP, w: 46, h: H },
      // Four screens side by side, bigger than the picture: the camera goes back to see them all.
      a: { x: 0, y: 0, w: 960, h: 570, radius: 14, shadow: '0 0 0 1px rgb(16 20 29 / .16), 0 20px 50px rgb(16 20 29 / .2)' }, b: { x: 1010, y: 0, w: 960, h: 570, radius: 14, shadow: '0 0 0 1px rgb(16 20 29 / .16), 0 20px 50px rgb(16 20 29 / .2)' },
      c: { x: 0, y: 620, w: 960, h: 570, radius: 14, shadow: '0 0 0 1px rgb(16 20 29 / .16), 0 20px 50px rgb(16 20 29 / .2)' }, d: { x: 1010, y: 620, w: 960, h: 570, radius: 14, shadow: '0 0 0 1px rgb(16 20 29 / .16), 0 20px 50px rgb(16 20 29 / .2)' },
      code: { x: 0, y: 130, w: 470, h: 370, radius: 12, shadow: '0 0 0 1px rgb(255 255 255 / .16), 0 24px 60px rgb(16 20 29 / .3)' }, demo: { x: 500, y: 75, w: 760, h: 480, radius: 12, shadow: '0 24px 60px rgb(16 20 29 / .25)' },
      phone: { x: 425, y: 0, w: 350, h: 700, radius: 44, shadow: '0 0 0 9px #10141d, 0 26px 64px rgb(16 20 29 / .35)' },
      term: { x: 270, y: 110, w: 660, h: 370, radius: 12, shadow: '0 0 0 1px rgb(255 255 255 / .16), 0 24px 60px rgb(16 20 29 / .35)' },
    },
  },
  css: [],
  shots: {
    browser, bar, ask, check, save, code,
    old: { ...before.shots.old, css: before.css[before.shots.old.css] },
    ...Object.fromEntries(Object.entries(now.shots).map(([k, s]) => [k, { ...s, css: now.css[s.css] }])),
    fresh: { film: page, w: W, h: H, at: 1.9 }, dark: { film: dark, w: W, h: H, at: ['plan', 0] }, demo: { film: page, w: 760, h: 480, at: ['people', 0] }, phone: { film: page, w: 350, h: 700, at: 1.9 },
  },
  open: {
    title: 'Turn a boring landing page into a nice one.',
    lede: 'Landing films your product’s real screens and plays them at the top of your page.',
    actions: [GET, { label: 'See everything it does', href: '#everything' }],
    show: both, narrow: [350, 0, 500, 700],
  },
  chapters: [
    { id: 'before', name: 'Before', title: 'A boring page', play: (s) => s
      .show({ frame: 'browser', old: 'old' }, { how: 'cut' }).place('old', [0, TOP, W, H])
      .say('Supper plans your dinners. Its page only talks').rest(.6)
      .say('Six promises, and not one look at the app')
      .tween('old', 'ls-body', { transform: ['translateY(0px)', 'translateY(-560px)'] }, 2.2, { by: 'inOut' }).rest(1.4) },

    { id: 'ask', name: 'Ask', title: 'Ask for a film', play: (s) => {
      s.show({ term: 'ask' }, { how: 'cut' }).look([250, 90, 700, 410], { dur: 0, narrow: [264, 100, 672, 390] }).say('Ask your coding agent, or do it yourself').wait(1);
      type(s, 'term', 'ask', PROMPT).wait(.7);
      for (const id of ['a', 'b', 'c', 'd']) line(s, 'term', id, 1.2);
      s.rest(1); } },

    { id: 'screens', name: 'Screens', title: 'Your real screens', play: (s) => s
      .show({ a: 'week' }, { how: 'cut' }).look([-20, -20, 1000, 610], { dur: 0, narrow: [0, 0, 480, 570] })
      .say('Landing opens your app and saves its screens').wait(1.4)
      .look([-20, -20, 2010, 1230], { dur: 1.4, narrow: [-20, -20, 1000, 1230] }).wait(.5)
      .show({ b: 'held' }, { how: 'pop' }).wait(.5).show({ c: 'planned' }, { how: 'pop' }).wait(.5).show({ d: 'three' }, { how: 'pop' }).rest(1.4)
      .say('HTML, not pictures: sharp at any size').look([1010 + 690, 620, 270, 190], { dur: 1.8, max: 5, narrow: [700, 620, 260, 330] }).wait(.6).rest(1.4) },

    { id: 'write', name: 'Chapters', title: 'A few lines each', play: (s) => {
      s.show({ code: 'code', demo: 'demo' }, { how: 'cut' }).look([-10, 55, 1280, 520], { dur: 0, narrow: [-8, 110, 486, 410] })
        .say('You write what happens').rest(1).look([-10, 55, 1280, 520], { dur: .8, narrow: [490, 65, 780, 500] })
        .say('and it plays, on your own screens');
      together(s).rest(.8); } },

    { id: 'check', name: 'Check', title: 'Easy to follow', play: (s) => {
      s.show({ term: 'check' }, { how: 'cut' }).look([250, 90, 700, 410], { dur: 0, narrow: [264, 100, 672, 390] }).say('It watches your film as a visitor would').wait(1.2);
      type(s, 'term', 'one', 'landing check index.html').wait(.6); line(s, 'term', 'r1', .3); line(s, 'term', 'r2').rest(3);
      s.say('Fix it, and check again').set('term', '#two', { style: { opacity: 1 } }).wait(.6);
      type(s, 'term', 'two', 'landing check index.html').wait(.6); line(s, 'term', 'r3').rest(1); } },

    { id: 'page', name: 'After', title: 'A nice page', play: (s) => s
      .show(both, { how: 'cut' }).run(0, (k, { scene }) => split(scene, W - 40)).look('all', { dur: 0, narrow: [640, 0, 560, 700] })
      .say('The same product, at work').wait(1.2)
      .move('bar', '.k', { dur: .8 }).look('all', { dur: 2, narrow: [230, 0, 740, 700] }).drag('bar', '.k', [-(W - 40), 0], 2.6, { move: 0, fn: (k, at) => split(at, (W - 40) * (1 - k)) }).show({ old: null, bar: null }, { fade: .3 }).hand('you').rest(.6)
      .say('The film plays by itself, at the top').film('fresh', ['plan', 0], page.chapters[1].dur - .1)
      .say('and it fits a phone').show({ frame: null, fresh: null }, { fade: .3 }).show({ phone: 'phone' }, { how: 'up', fade: .5 }).look('all', { dur: 0, narrow: [400, -20, 400, 740] }).wait(1.6)
      .film('phone', ['plan', 0], page.chapters[1].dur - .1).rest(.5) },

    { id: 'later', name: 'Updates', title: 'When your app changes', play: (s) => {
      s.show({ frame: 'browser', fresh: 'fresh', term: 'save' }, { how: 'cut' }).place('term', [270, 250, 660, 160]).look('all', { dur: 0, narrow: [230, 0, 740, 700] })
        .say('Supper has a new look. Save the screens again').wait(1.8);
      type(s, 'term', 'one', 'landing capture shots.mjs').wait(.6); line(s, 'term', 'r1', .8).rest(.4);
      s.show({ term: null, fresh: 'dark' }, { fade: .5 }).say('and the film follows').wait(.5).film('fresh', ['plan', 0], page.chapters[1].dur - .1).rest(.6); } },
  ],
  end: {
    icon: './icon.svg', title: 'Landing', lede: 'Show your product at work.', actions: [GET],
    scroll: { label: 'Scroll to see everything it does', href: '#everything' }, show: { frame: 'browser', fresh: 'dark' },
  },
  cta: GET,
});
