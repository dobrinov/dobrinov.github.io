// Circle's film. The screens are Circle's own, saved by demos/circle/shots.mjs; the websites in them are made up.
import { film } from '../_landing/film.js';
import { css, shots } from './circle.shots.js';

const DOWNLOAD = { label: 'Download Circle', href: '#install' };
const TASK = 'Find a cabin for two, 12–14 Feb, under €120';
// The window: a sidebar of 252, and the page in its frame.
const PAGE = { x: 252, y: 8, w: 920, h: 674, radius: 8 };
// What a phone shows of it, where the whole window would be too small to read.
const LEFT = [0, 0, 452, 560], ONPAGE = [250, 0, 480, 560];
const PRICE = [500, 70, 420, 480], SAVE = [700, 200, 470, 380], ORDER = [724, 0, 456, 560];
const lights = '<div style="display:flex;gap:8px">' + ['#ff5f57', '#febc2e', '#28c840'].map((c) => `<i style="width:12px;height:12px;border-radius:50%;background:${c};box-shadow:inset 0 0 0 .5px rgb(0 0 0/.18)"></i>`).join('') + '</div>';

// One huge ring in the icon's colours, which closes as the film goes, and in the end is the icon.
function ring(ground) {
  const el = document.createElement('div');
  el.style.cssText = 'position:absolute;left:0;top:0;border-radius:50%;will-change:transform;background:conic-gradient(from 0deg, #4A6CFF, #2A9BA3 calc(var(--turn) * .33), #45C75B calc(var(--turn) * .66), #4A6CFF var(--turn), rgb(255 255 255 / .05) 0);-webkit-mask:radial-gradient(closest-side, transparent calc(var(--in) - .15%), #000 var(--in), #000 99.8%, transparent);mask:radial-gradient(closest-side, transparent calc(var(--in) - .15%), #000 var(--in), #000 99.8%, transparent)';
  ground.append(el);
  let was = '';
  return ({ part, end, W, H, icon }) => {
    const big = Math.max(W * .98, H * 1.5), r = end > 0 && icon ? icon.getBoundingClientRect() : null, g = r && ground.getBoundingClientRect();
    const small = r ? r.width * .67 : big, size = big * (small / big) ** end, x = r ? W / 2 + (r.x + r.width / 2 - g.x - W / 2) * end : W / 2, y = r ? H * .56 + (r.y + r.height / 2 - g.y - H * .56) * end : H * .56;
    const now = [big, (end ? 1 : Math.round((.04 + .96 * part) * 720) / 720).toFixed(4), (77 - 19 * end).toFixed(1)].join();
    if (now !== was) { const [b, turn, hole] = now.split(','); el.style.width = el.style.height = `${b}px`; el.style.setProperty('--turn', `${turn}turn`); el.style.setProperty('--in', `${hole}%`); was = now; }
    el.style.transform = `translate(${x - big / 2}px, ${y - big / 2}px) scale(${size / big})`;
  };
}

const chapters = [
  { id: 'spaces', name: 'Spaces', play: (s) => s
    .show({ frame: 'frame-weekend', side: 'side-cabins', page: 'cabins', lights: 'lights' }, { how: 'cut' })
    .say('Your tabs live in a sidebar').wait(1)
    .look([0, 0, 660, 520], { narrow: LEFT }).wait(.7)
    .click('side', '#today .tab:last-of-type', { ax: .4 }).show({ side: 'side-trails', page: 'trails' }).wait(.4).rest(1)
    .look('all').hand('you').say('Work and weekend each get a space', { keys: ['⌃', '2'] }).wait(1.6)
    .press().show({ side: 'side-board' }, { how: 'left', fade: .45 }).show({ frame: 'frame-work', page: 'board' }, { fade: .45 }).rest(1.4) },

  { id: 'spotlight', name: 'Spotlight', play: (s) => s
    .show({ frame: 'frame-work', side: 'side-board', page: 'board', lights: 'lights' }, { how: 'cut' })
    .say('One key finds any tab, site or page', { keys: ['⌘', 'K'] }).wait(1.6)
    .press().show({ over: 'bar-spotlight' }, { how: 'pop' }).look([236, 64, 708, 440], { narrow: [236, 60, 480, 520] }).wait(1.3)
    .type('over', 'input', 'checkout', { cps: 9 }).show({ over: 'bar-checkout' }, { how: 'cut' }).wait(1.6)
    .look('all', { dur: .7 }).show({ over: null, side: 'side-incident', page: 'incident' }).say('Enter, and you’re there').rest(1) },

  { id: 'split', name: 'Split view', play: (s) => s
    .show({ frame: 'frame-work', side: 'side-docs', page: 'docs', lights: 'lights' }, { how: 'cut' })
    .say('Read here, build there', { keys: ['⌘', '⇧', '='] }).wait(1.6)
    .press().look('all', { narrow: [470, 0, 520, 600] }).show({ side: 'side-split' }).place('page', [252, 8, 456, 674], { dur: .4 }).show({ page2: 'orders' }, { fade: .4 }).wait(.4).rest(1.4)
    .say('Drag the gap to give one side more room').wait(1.2).drag('page2', [-4, 330], [-110, 0], .8, { fn: (k, at) => { at.slots.page.rect[2] = 456 - 110 * k; at.slots.page2.rect[0] = 716 - 110 * k; at.slots.page2.rect[2] = 456 + 110 * k; at.box(at.slots.page); at.box(at.slots.page2); } }).rest(1.2) },

  { id: 'agent', name: 'AI agent', play: (s) => s
    .show({ frame: 'frame-weekend', side: 'side-cabins', page: 'cabins', lights: 'lights' }, { how: 'cut' })
    .say('Give an agent a task on any page', { keys: ['⌘', 'J'] }).rest()
    .press().show({ over: 'bar-task' }, { how: 'pop' }).set('over', 'input', { value: '' }).look([236, 64, 708, 400], { narrow: [236, 60, 480, 420] }).wait(.7)
    .type('over', 'input', TASK, { cps: 20 }).wait(1.3)
    .say('Claude Code does it in that tab').show({ over: null, side: 'side-task' }).look('all').hand('agent').wait(1)
    .read('page', [430, 330], .5).set('side', '#agent small', { text: 'Clicking' })
    .look([236, 30, 930, 470], { dur: 1, narrow: [262, 70, 400, 480] })
    .click('page', '.pg-dates', { dx: 40 }).set('page', '.pg-dates', { attrs: { 'data-on': '1' } }).tween('page', '.pg-cal', { opacity: [0, 1], transform: ['scale(.94)', 'scale(1)'] }, .2)
    .click('page', '.pg-d12', { dur: .5 }).set('page', '.pg-d12', { attrs: { 'data-on': '1' } }).set('page', '.pg-dates .v0', { style: { opacity: 0 } }).set('page', '.pg-dates .v1', { style: { opacity: 1 } })
    .click('page', '.pg-d14', { dur: .4 }).set('page', '.pg-d14', { attrs: { 'data-on': '1' } }).set('page', '.pg-dates .v1', { style: { opacity: 0 } }).set('page', '.pg-dates .v2', { style: { opacity: 1 } }).tween('page', '.pg-rng', { transform: ['scaleX(0)', 'scaleX(1)'] }, .25)
    .tween('page', '.pg-cal', { opacity: [1, 0] }, .15).set('page', '.pg-dates', { attrs: { 'data-on': '0' } })
    .tween('page', ['.pg-card:nth-child(3)', '.pg-card:nth-child(6)'], { opacity: [1, 0] }, .3, { wait: false }).set('page', '.pg-n', { text: '4 cabins' })
    .wait(.5).look([236, 30, 930, 470], { dur: .7, narrow: PRICE }).wait(.3).click('page', '.pg-price', { dur: .7, dx: -40 }).set('page', '.pg-price', { attrs: { 'data-on': '1' } }).set('page', '.pg-price .v0', { style: { opacity: 0 } }).set('side', '#agent small', { text: 'Typing' })
    .type('page', '.pg-typed', '120', { cps: 7 })
    .tween('page', ['.pg-card:nth-child(1)', '.pg-card:nth-child(5)'], { opacity: [1, 0] }, .3, { wait: false }).tween('page', '.pg-card:nth-child(2)', { transform: ['translate(290px,0px)', 'translate(0px,0px)'] }, .5, { wait: false }).tween('page', '.pg-card:nth-child(4)', { transform: ['translate(0px,232px)', 'translate(290px,0px)'] }, .5).set('page', '.pg-n', { text: '2 cabins' })
    .look('all').wait(1.1).say('Keep browsing while it works').hand('you').wait(1)
    .click('side', '#today .tab:last-of-type', { ax: .4 }).show({ side: 'side-away', page: 'trails' }).rest(.4)
    .tween('page', '.pg-roll', { transform: ['translateY(0px)', 'translateY(-210px)'] }, 1.2, { by: 'inOut' })
    .wait(.6).show({ side: 'side-done' }).say('The answer comes to you').look([0, 440, 460, 250], { narrow: [0, 420, 270, 270] }).rest(2.2) },

  { id: 'review', name: 'Code review', play: (s) => s
    .show({ frame: 'frame-work', side: 'side-review', page: 'review-new', lights: 'lights' }, { how: 'cut' })
    .say('An agent changed your code? Review it here').rest(.6)
    .look([452, 60, 720, 440], { narrow: [500, 200, 470, 380] })
    .show({ page: 'review-write' }).say('Comment on any line').wait(1.6)
    .type('page', '.thread textarea', 'What if there is no copy for a language? Fall back to English.', { cps: 34 }).set('page', '.thread [data-do=save]', { attrs: { disabled: null } }).wait(.5)
    .look([452, 60, 720, 440], { dur: .6, narrow: SAVE }).wait(.4)
    .click('page', '.thread [data-do=save]', { dur: .5 }).show({ page: 'review-said' }, { how: 'cut' }).wait(1.2)
    .look('all', { narrow: [690, 0, 490, 560] }).say('Your comments go straight back to the agent').wait(1.8)
    .click('page', '#open-finish').show({ page: 'review-send' }, { how: 'cut' }).wait(1)
    .click('page', '[data-send=changes_requested]', { dur: .5 }).show({ page: 'review-sent', side: 'side-reviewed' }).rest(1.8) },

  { id: 'build', name: 'Dev tools', play: (s) => s
    .show({ frame: 'frame-dev', side: 'side-orders', page: 'orders', lights: 'lights' }, { how: 'cut' })
    .say('Local sites are clearly marked').wait(.8)
    .look([0, 0, 620, 420], { narrow: LEFT }).rest(1.2)
    .look('all').say('A Network tool that speaks GraphQL', { keys: ['⌥', '⌘', 'E'] }).wait(1.6)
    .press().look('all', { narrow: [724, 0, 456, 560] }).place('page2', [732, 8, 440, 674]).place('page', [252, 8, 472, 674], { dur: .4 }).show({ page2: 'network' }, { fade: .4 }).wait(.7)
    .look([640, 8, 540, 420], { narrow: [732, 8, 440, 520] }).rest(2.6) },

  { id: 'files', name: 'Files', play: (s) => s
    .show({ frame: 'frame-work', side: 'side-data', page: 'json-tree', lights: 'lights' }, { how: 'cut' })
    .look('all', { dur: 0, narrow: ONPAGE }).say('JSON opens as a tree').rest(1)
    .look('all', { narrow: [560, 0, 480, 560] }).say('or as a table you can sort').wait(1).click('page', '.views button:nth-child(2)').show({ page: 'json-table' }).rest(1.4)
    .say('and Markdown as a page').hand('you').look('all', { narrow: [440, 0, 500, 560] }).show({ side: 'side-readme', page: 'markdown' }).rest(1.4) },

  { id: 'record', name: 'Recording', play: (s) => s
    .show({ frame: 'frame-dev', side: 'side-orders', page: 'orders', lights: 'lights' }, { how: 'cut' })
    .say('Record a tab as a video or GIF', { keys: ['⌥', '⌘', 'R'] }).wait(1.6)
    .press().show({ side: 'side-rec-ask' }).wait(1.2)
    .click('side', '[data-record-start]').show({ side: 'side-rec' })
    .look('all', { dur: .6, narrow: ORDER }).wait(.6)
    .click('page', '.orders button', { dur: .8 }).tween('page', '.row.new', { height: ['0px', '44px'] }, .35).set('side', '#recording time', { text: '0:01' }).wait(1).look('all', { dur: .6, narrow: LEFT })
    .move('side', '[data-record-stop]').set('side', '#recording time', { text: '0:02' }).click('side', '[data-record-stop]', { dur: 0 }).show({ side: 'side-rec-done' }).say('It’s in your Downloads when you stop').rest(1.2) },

  { id: 'focus', name: 'Focus', play: (s) => s
    .show({ frame: 'frame-weekend', side: 'side-stats', page: 'stats', lights: 'lights' }, { how: 'cut' })
    .look('all', { dur: 0, narrow: [262, 30, 460, 520] }).say('See where your time goes. Only you can').rest(1.4)
    .look('all', { narrow: [470, 90, 490, 520] }).say('Pick hours when some sites are off limits').show({ side: 'side-social', page: 'social' }).wait(1.8).show({ page: 'guard' }).rest(1.8) },

  { id: 'yours', name: 'Privacy', play: (s) => s
    .show({ frame: 'frame-weekend', side: 'side-signin', page: 'signin', lights: 'lights' }, { how: 'cut' })
    .look('all', { dur: 0, narrow: [470, 60, 490, 520] }).say('Passwords, encrypted on your computer').wait(1.4)
    .click('page', '.f1').place('pop', [524, 338, 300, 165]).show({ pop: 'fill-pick' }, { how: 'up' }).wait(.9)
    .click('pop', '.account', { dur: .4 }).show({ pop: null }).set('page', '.f1', { text: 'eva@novak.example' }).set('page', '.f2', { text: '••••••••••' }).rest(1)
    .look('all', { narrow: ONPAGE }).say('Extensions from the Chrome Web Store').hand('you').show({ side: 'side-ext', page: 'extensions' }).rest(1)
    .look('all').say('Dark, when you want it').show({ frame: 'frame-dark', side: 'side-dark', page: 'gift' }, { fade: .4 }).rest(1)
    .say('And a private space that forgets everything').show({ frame: 'frame-private', side: 'side-private' }, { fade: .4 }).rest(1.4) },
];

export default film({
  name: 'Circle',
  label: 'Circle, shown at work',
  colors: { ground: '#1D2F8F', deep: '#10194F', lift: '#3F5BE0' },
  ground: ring,
  screen: {
    width: 1180, height: 690,
    slots: {
      frame: { radius: 12, shadow: '0 0 0 1px rgb(10 20 60 / .28), 0 28px 70px rgb(8 14 52 / .5)' },
      side: { w: 252, radius: '12px 0 0 12px' }, page: PAGE, page2: { ...PAGE, x: 716, w: 456 }, pop: { w: 300, h: 165, radius: 12, shadow: '0 12px 40px rgb(20 28 60 / .3)' },
      over: { radius: 12, blurs: ['side', 'page', 'page2'], blur: 13 }, lights: { x: 13, y: 14, w: 60, h: 14 },
    },
  },
  css,
  shots: { ...shots, lights },
  hands: {
    agent: { size: 64, shapes: { move: 'hand-fly', click: 'hand-tap', type: 'hand-type', read: 'hand-read', idle: 'hand-think' }, tips: { click: [.5, .05], read: [.42, .42], type: [.5, .5] } },
  },
  open: {
    title: 'The arc, completed.',
    lede: 'Circle is a calm browser with your tabs in a sidebar, a keystroke for everything, and an agent that can work beside you.',
    eyebrow: 'Free and open source, for macOS, Windows and Linux',
    actions: [DOWNLOAD, { label: 'See everything it does', href: '#everything' }],
    show: { frame: 'frame-weekend', side: 'side-cabins', page: 'cabins', lights: 'lights' },
  },
  // Ten features, ten subjects: each says its name first.
  chapters: chapters.map((c) => ({ ...c, title: c.name, lead: 1.9 })),
  end: {
    icon: './icon.png', title: 'Circle', lede: 'Free and open source, for macOS, Windows and Linux.', actions: [DOWNLOAD],
    scroll: { label: 'Scroll to see everything it does', href: '#everything' },
    show: { frame: 'frame-private', side: 'side-private', page: 'gift', lights: 'lights' },
  },
  cta: { label: 'Download', href: '#install' },
});
