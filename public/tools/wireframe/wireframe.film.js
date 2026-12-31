// Wireframe's film. The screens are its own example prototype and toolbar, saved by demos/wireframe/shots.mjs.
import { film } from '../_landing/film.js';
import { browser, terminal, WINDOW } from '../_tools/parts.js';
import { css, shots } from './wireframe.shots.js';

const INSTALL = { label: 'Install Wireframe', href: '#install' };
const GAP = 40; // the browser's bar, above the page
const at = ([x, y, w, h]) => [x, y + GAP, w, h];
const on = (name, more) => ({ frame: 'frame', app: name, ui: `${name}-ui`, ...more });
const WAY = at([225, 30, 560, 640]), BAR = at([250, 230, 640, 480]), TERM = [160, 110, 860, 420];

// The part of the example's WIREFRAME.md the film reads.
const doc = {
  html: `<div class="d"><h1>Ledgerline · Expense approvals</h1><h2>Rules</h2>
<p id="r1"><b>R-1</b> Lodging over €150 is flagged “Over policy”. It is not blocked.</p><p><b>R-3</b> Nobody approves their own expense, even with the approve permission.</p><p><b>R-4</b> Rejecting needs a reason, and the submitter sees it on the expense.</p>
<h2>Decisions</h2><p><b>D-1</b> Policy breaches are flagged, not blocked: small teams prefer a nudge to a hard stop.</p>
<h2>Open questions</h2><p><b>Q-1</b> Should approvers be able to edit an amount before approving?</p></div>`,
  css: `.d{height:100%;box-sizing:border-box;padding:34px 44px;background:#fff;color:#1c1c1a;font:17px/1.5 Inter,sans-serif}h1{margin:0 0 18px;font:700 26px/1.2 "Space Grotesk",Inter,sans-serif}h2{margin:22px 0 8px;font:600 18px/1.3 "Space Grotesk",Inter,sans-serif}p{margin:0 0 8px}b{display:inline-block;min-width:44px;margin-right:6px;padding:0 7px;border-radius:5px;background:#eceaf9;color:#3b33a6;font:600 13px/24px "JetBrains Mono",ui-monospace,monospace;text-align:center;box-sizing:border-box}`,
};

export default film({
  name: 'Wireframe',
  label: 'Wireframe, shown at work',
  colors: { ground: '#23264f', deep: '#111330', lift: '#3b4390' },
  screen: {
    width: 1180, height: 720 + GAP,
    slots: {
      frame: { radius: 12, shadow: WINDOW }, app: { y: GAP, h: 720, radius: '0 0 12px 12px' }, ui: { y: GAP, h: 720, radius: '0 0 12px 12px' },
      term: { x: 210, y: 190, w: 760, h: 320, radius: 12, shadow: WINDOW }, doc: { x: 190, y: 110, w: 800, h: 470, radius: 12, shadow: WINDOW },
    },
  },
  css,
  shots: {
    ...shots, doc, frame: browser('localhost:4321'),
    brief: terminal('Claude Code', [
      { id: 'ask', prompt: '&gt;', text: '' },
      { id: 'a', text: 'Planning the screens, the data and the test users', tone: 'dim', off: true },
      { id: 'b', text: '6 screens, 6 people to sign in as', tone: 'dim', off: true },
      { id: 'c', text: 'Ready: http://localhost:4321', tone: 'ok', off: true },
    ], { size: 18 }),
    spec: terminal('Claude Code', [{ id: 'ask', prompt: '&gt;', text: '' }, { id: 'a', text: 'Checking every screen as every person', tone: 'dim', off: true }, { id: 'b', text: 'Writing the spec', tone: 'dim', off: true }], { size: 18 }),
  },
  open: {
    title: 'Don’t write the spec. Click through it.',
    lede: 'Describe an app in one sentence. Claude Code builds a rough version that works, and changes it when you comment on it.',
    eyebrow: 'A free plugin for Claude Code',
    actions: [INSTALL, { label: 'See everything it does', href: '#everything' }],
    show: on('dash'), narrow: at([0, 0, 620, 640]),
  },
  chapters: [
    { id: 'brief', name: 'Describe', title: 'Start with one sentence', play: (s) => s
      .show({ frame: null, app: null, ui: null, doc: null, term: 'brief' }, { how: 'cut' }).look(TERM, { dur: 0, narrow: [210, 170, 580, 360] })
      .say('Say what you want to try').wait(.4).type('term', '#ask span', '/sketch an expense approval tool for small teams', { cps: 22 }).wait(.5)
      .tween('term', '#a', { opacity: [0, 1] }, .2).wait(.9).tween('term', '#b', { opacity: [0, 1] }, .2).wait(.9).tween('term', '#c', { opacity: [0, 1] }, .2).rest(.4)
      .show(on('dash', { term: null }), { fade: .5 }).look('all', { narrow: WAY }).say('It’s rough on purpose, and it works').rest(1)
      .show(on('mine'), { fade: .4 }).say('Buttons do what they say').wait(.5).look('all', { narrow: at([600, 20, 580, 480]) }).click('app', '#new').show(on('form')).look('all', { narrow: at([300, 30, 580, 640]) }).wait(.8)
      .click('app', '.wf-x-opt:nth-of-type(5)').show(on('filled')).rest(.4).click('app', '#submit').show(on('sent')).look('all', { narrow: WAY }).say('and what you add stays there').rest(1.4) },

    { id: 'people', name: 'Try it as', title: 'See it as each person', play: (s) => s
      .show(on('dash', { term: null, doc: null }), { how: 'cut' }).look('all', { dur: 0, narrow: BAR })
      .say('Sign in as someone else', { keys: ['U'] }).rest(.4).click('ui', '.user').show(on('users')).look('all', { narrow: at([330, 210, 560, 500]) }).rest(1.6)
      .click('ui', '.um[aria-label*=Elif]').show(on('empty'), { fade: .4 }).look('all', { narrow: at([225, 30, 640, 520]) }).say('Elif joined today: nothing here yet').rest(1.2)
      .look('all', { narrow: BAR }).click('ui', '.user').show(on('users-two')).look('all', { narrow: at([330, 210, 560, 500]) }).wait(.5).click('ui', '.um[aria-label*=Tom]')
      .show(on('ended'), { fade: .4 }).look('all', { narrow: at([225, 0, 640, 520]) }).say('Tomás’s trial ended: everything is read-only').rest(1.4) },

    { id: 'comment', name: 'Comment', title: 'Point at what should change', play: (s) => s
      .show(on('queue', { term: null, doc: null }), { how: 'cut' }).look('all', { dur: 0, narrow: BAR })
      .say('Pick the comment tool', { keys: ['C'] }).rest(.4).click('ui', '[data-a=comment]').show(on('pick')).look('all', { narrow: at([500, 170, 600, 480]) }).say('Click the thing you mean').wait(.5)
      .click('app', '#table thead th:nth-of-type(4)').show(on('note')).look([560, 150, 620, 420], { narrow: at([600, 190, 510, 380]) }).wait(.3)
      .type('ui', '#wf-c-text', 'Show how long each one has been waiting', { cps: 22 }).say('Send it to Claude Code').rest(.3).click('ui', '[data-post]')
      .show(on('working'), { fade: .3 }).look([560, 160, 620, 460], { narrow: at([640, 170, 500, 420]) }).say('It says what it’s doing').rest(1.8)
      .show(on('done'), { fade: .4 }).look([420, 170, 760, 440], { narrow: at([480, 170, 460, 480]) }).say('and the screen changes in front of you').rest(1.8) },

    { id: 'agree', name: 'Hand over', title: 'When everyone agrees', play: (s) => s
      .show(on('done', { term: null, doc: null }), { how: 'cut' }).look('all', { dur: 0, narrow: BAR })
      .say('Every comment and answer is kept', { keys: ['T'] }).rest(.4).click('ui', '[data-a=panel]').show(on('threads')).look('all', { narrow: at([440, 200, 520, 510]) }).rest(1.4)
      .show({ frame: null, app: null, ui: null, doc: 'doc' }, { fade: .5 }).look('all', { narrow: [190, 100, 560, 480] }).say('So are the rules you settled on').rest(1.8)
      .show({ doc: null, term: 'spec' }, { fade: .5 }).look(TERM, { narrow: [210, 170, 500, 340] }).say('Then ask for the spec, in your format').wait(.4).type('term', '#ask span', '/sketch spec', { cps: 14 }).wait(.4)
      .tween('term', '#a', { opacity: [0, 1] }, .2).wait(.8).tween('term', '#b', { opacity: [0, 1] }, .2).rest(.8) },
  ],
  end: {
    icon: './icon.svg', title: 'Wireframe', lede: 'Free, for Claude Code on Mac, Linux and Windows.', actions: [INSTALL],
    scroll: { label: 'Scroll to see everything it does', href: '#everything' },
    show: on('done', { term: null, doc: null }),
  },
  cta: { label: 'Install', href: '#install' },
});
