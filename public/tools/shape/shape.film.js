// Shape's film. The screens are Shape's own editor on made-up boards, saved by demos/shape/shots.mjs.
import { film } from '../_landing/film.js';
import { lights, WINDOW } from '../_tools/parts.js';
import { css, shots } from './shape.shots.js';

const GET = { label: 'Get Shape', href: '#install' };
const GAP = 32; // the window's title bar
const at = ([x, y, w, h]) => [x, y + GAP, w, h];
const on = (app) => ({ frame: 'frame', app });
const NOTES = 'Neighbours only, with a small deposit by card. Free to join. Lenders add a photo and say when it’s free.';
const PLAN = at([420, 60, 820, 470]);

export default film({
  name: 'Shape',
  label: 'Shape, shown at work',
  colors: { ground: '#1b2756', deep: '#0b1026', lift: '#2f4596' },
  screen: { width: 1240, height: 740 + GAP, slots: { frame: { radius: 12, shadow: WINDOW }, app: { y: GAP, h: 740, radius: '0 0 12px 12px' } } },
  css,
  shots: {
    ...shots,
    frame: { html: `<div class="w"><div class="bar">${lights.html}<span>tool-library.shape</span></div></div>`, css: `${lights.css}.w{height:100%;background:#fff}.bar{position:relative;display:flex;align-items:center;height:32px;box-sizing:border-box;padding:0 12px;background:#e9ebef;border-bottom:1px solid #d5d8de}.bar>span:last-child{position:absolute;left:0;right:0;text-align:center;color:#4a5160;font:600 13px -apple-system,sans-serif}` },
  },
  open: {
    title: 'From a rough idea to a plan you can build.',
    lede: 'Shape puts your notes, screens, plan and decisions on one board. Your own AI fills it in and answers from it.',
    eyebrow: 'Free, for Mac, Windows and Linux',
    actions: [GET, { label: 'Try it in the browser', href: 'https://dobrinov.github.io/shape/app/' }],
    show: on('board'), narrow: at([430, 40, 640, 470]),
  },
  chapters: [
    { id: 'think', name: 'Think', title: 'Start with what’s in your head', play: (s) => s
      .show(on('picked'), { how: 'cut' }).look('all', { dur: 0, narrow: at([460, 200, 520, 300]) })
      .say('Tab for a branch', { keys: ['⇥'] }).rest(.2).show({ app: 'topic' }).wait(.3).type('app', '.dge-inline', 'Borrow', { cps: 9 }).rest(.3)
      .show({ app: 'typed' }, { fade: .3 }).look('all', { narrow: at([330, 200, 580, 300]) }).say('Or tell it everything at once', { keys: ['⌘', 'K'] }).rest(.8)
      .show({ app: 'adding' }).wait(.3).look([170, 130, 900, 420], { narrow: at([180, 160, 620, 380]) }).type('app', '.dge-modal textarea', NOTES, { cps: 34 }).say('Rough notes are fine').rest(.6)
      .look('all', { narrow: at([500, 180, 580, 380]) }).click('app', '.dge-modal button.primary').show({ app: 'filled' }).look('all', { narrow: at([330, 160, 580, 400]) }).say('Your own AI sorts them').rest(1)
      .show({ app: 'added' }, { fade: .5 }).look('all', { narrow: at([120, 40, 800, 520]) }).say('Look it over, then keep it').rest(1.6).click('app', '.dge-ai-card-actions .primary').show({ app: 'grown' }, { fade: .4 }).rest(.4) },

    { id: 'plan', name: 'Plan', title: 'Plan it on the same board', play: (s) => s
      .show(on('board'), { how: 'cut' }).look('all', { dur: 0, narrow: at([40, 40, 620, 640]) })
      .say('The idea, a screen, the plan, a decision').rest(1.8)
      .look(PLAN, { narrow: at([420, 280, 620, 260]) }).say('Deposits will take a week longer').rest(.6)
      .look(PLAN, { narrow: at([740, 280, 460, 260]) }).move('app', '[data-id=deposits]', { ax: .98 }).press().move('app', '[data-id=trial]', { ax: .5, ay: -.6, dur: .8 }).show({ app: 'moved' }, { fade: .35 }).say('Drag its end, and the rest moves along').rest(2) },

    { id: 'ask', name: 'Ask', title: 'Ask the board', play: (s) => s
      .show(on('board'), { how: 'cut' }).look('all', { dur: 0, narrow: at([720, 300, 520, 440]) })
      .say('Ask what the plan means').wait(.6).click('app', '.dge-ai-fab').show({ app: 'menu' }).rest(.8).click('app', '.dge-ai-menu .dge-ai-item')
      .show({ app: 'asking' }).look([640, 320, 600, 420], { narrow: at([800, 330, 440, 380]) }).wait(.3).type('app', '.dge-ask-box textarea', 'When can we open to everyone?', { cps: 20 }).rest(.3).click('app', '.dge-ask-box button.primary')
      .show({ app: 'thinking' }).rest(.8).show({ app: 'answered' }).say('It answers from the board, with links').rest(2.4) },

    { id: 'share', name: 'Share', title: 'Show each person their part', play: (s) => s
      .show(on('choose'), { how: 'cut' }).look('all', { dur: 0, narrow: at([180, 140, 880, 460]) })
      .say('Everyone picks how to look at it').rest(1.6).click('app', '.dge-persp-cards button:nth-of-type(3)')
      .show({ app: 'delivery' }, { fade: .4 }).look('all', { narrow: at([180, 80, 620, 330]) }).say('Delivery sees what’s next, and if it’s on track').rest(2)
      .show({ app: 'board' }, { how: 'cut' }).look('all', { narrow: at([820, 0, 420, 400]) }).say('Ready to build?').wait(.8).click('app', '.dge-share').show({ app: 'share' }).look([760, 0, 480, 400], { narrow: at([860, 0, 380, 380]) }).rest(.3)
      .move('app', '.dge-menu button:nth-of-type(8)').say('Copy the board as a prompt for your coding agent').rest(1.8) },
  ],
  end: {
    icon: './icon.svg', title: 'Shape', lede: 'Free, with no account. Every board is a file you keep.', actions: [GET],
    scroll: { label: 'Scroll to see everything it does', href: '#everything' },
    show: on('board'),
  },
  cta: { label: 'Get Shape', href: '#install' },
});
