// Tweak's film. The screens are Tweak itself over its practice app, saved by demos/tweak/shots.mjs.
import { film } from '../_landing/film.js';
import { browser, WINDOW } from '../_tools/parts.js';
import { css, shots } from './tweak.shots.js';

const GET = { label: 'Get Tweak', href: '#install' };
const GAP = 40; // the browser's bar, above the page
const at = ([x, y, w, h]) => [x, y + GAP, w, h];
const on = (name) => ({ frame: 'frame', app: name, ui: `${name}-ui` });
const CARDS = [300, 330, 820, 390], TOP = [60, 90, 720, 430];

export default film({
  name: 'Tweak',
  label: 'Tweak, shown at work',
  colors: { ground: '#17392c', deep: '#0b1c17', lift: '#256048' },
  screen: {
    width: 1120, height: 680 + GAP,
    slots: { frame: { radius: 12, shadow: WINDOW }, app: { y: GAP, h: 680, radius: '0 0 12px 12px' }, ui: { y: GAP, h: 680, radius: '0 0 12px 12px' } },
  },
  css,
  shots: { ...shots, frame: browser('localhost:3000') },
  open: {
    title: 'Point at your app. Say what to change.',
    lede: 'Tweak sends what you clicked to Claude Code, which finds the code, changes it, and shows you the result on the page.',
    eyebrow: 'Free, for Mac and Chrome',
    actions: [GET, { label: 'Try the demo', href: 'https://dobrinov.github.io/tweak/demo/' }],
    show: on('opening'), narrow: [60, 0, 640, 640],
  },
  chapters: [
    { id: 'change', name: 'Change', title: 'Change it where you see it', play: (s) => s
      .show({ frame: 'frame', app: 'plain', ui: null }, { how: 'cut' }).look('all', { dur: 0, narrow: at([300, 280, 560, 400]) })
      .say('Open Tweak on your app', { keys: ['⌥', '⇧', 'C'] }).rest(.4).show(on('shown'), { fade: .3 }).rest(.4)
      .say('Point at what should change').click('ui', '.tb-btn.comment').move('app', '#shop', { ax: .331, ay: .3 }).show(on('picking')).wait(.6).press()
      .show(on('writing')).look(CARDS, { narrow: at([640, 330, 480, 300]) }).wait(.3).type('ui', '.c-text', 'Show the price on every notebook', { cps: 20 }).say('Say it in your own words').rest(.4)
      .click('ui', '.c-add').show(on('working')).say('Claude Code finds the code and edits it').rest(1.6)
      .show(on('finished'), { fade: .4 }).look('all', { narrow: at([110, 370, 700, 270]) }).say('The page reloads, and there it is').rest(1.6)
      .say('Hold B to see how it was', { keys: ['B'] }).wait(.6).show({ app: 'plain' }, { how: 'cut' }).wait(1.3).show({ app: 'finished' }, { how: 'cut' }).rest(.6) },

    { id: 'ask', name: 'Ask', title: 'Ask how it works', play: (s) => s
      .show(on('after'), { how: 'cut' }).look('all', { dur: 0, narrow: at([110, 340, 560, 330]) })
      .say('Click anything you wonder about').wait(.4).click('ui', '.tb-btn.comment').click('app', '#shop > article:nth-of-type(1) h2')
      .show(on('asking')).look([20, 330, 780, 380], { narrow: at([50, 350, 480, 300]) }).wait(.3).type('ui', '.c-text', 'Where does the price come from?', { cps: 20 }).rest(.3).click('ui', '.c-add')
      .show(on('thinking')).say('It reads your code').rest(1).show(on('answered')).look([60, 330, 780, 380], { narrow: at([360, 350, 490, 300]) }).say('and answers where you asked').rest(2) },

    { id: 'picture', name: 'Picture', title: 'Take a better screenshot', play: (s) => s
      .part('Retouch').show(on('after'), { how: 'cut' }).look('all', { dur: 0, narrow: at([90, 50, 600, 380]) })
      .say('Change this tab, not your code', { keys: ['R'] }).rest(.2).click('app', '.hero h1', { ax: .3 }).show(on('retouching')).look(TOP, { narrow: at([240, 80, 440, 300]) }).wait(.3)
      .type('ui', '.c-text', 'Say it’s new for spring', { cps: 18 }).rest(.3).click('ui', '.c-add').show(on('retouched'), { fade: .3 }).look('all', { narrow: at([90, 50, 600, 380]) }).say('A reload puts it back').rest(1)
      .part('Screenshot').say('Then pick what to capture', { keys: ['S'] }).show(on('shooting')).look('all', { narrow: at([0, 0, 760, 680]) }).move('app', 'main', { ax: .5, ay: .06 }).rest(1).press()
      .show(on('saved'), { fade: .3 }).look([600, 330, 520, 390], { narrow: at([740, 330, 380, 350]) }).say('It lands on your Desktop, already framed').rest(1.8) },
  ],
  end: {
    icon: './favicon.svg', title: 'Tweak', lede: 'Free. It works with the Claude Code you already have.', actions: [GET],
    scroll: { label: 'Scroll to see everything it does', href: '#everything' },
    show: on('finished'),
  },
  cta: { label: 'Get Tweak', href: '#install' },
});
