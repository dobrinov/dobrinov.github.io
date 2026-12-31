// Investor's film. The screens are Investor itself with its made-up example portfolio, saved by demos/investor/shots.mjs.
import { film } from '../_landing/film.js';
import { browser, WINDOW } from '../_tools/parts.js';
import { css, shots } from './investor.shots.js';

const APP = 'https://dobrinov.github.io/investor/app/';
const GET = { label: 'Get Investor', href: '#install' };
const GAP = 40; // the browser's bar, above the page
const at = ([x, y, w, h]) => [x, y + GAP, w, h];
const on = (app) => ({ frame: 'frame', app });

export default film({
  name: 'Investor',
  label: 'Investor, shown at work',
  colors: { ground: '#143a34', deep: '#08191a', lift: '#1f6153' },
  screen: { width: 1280, height: 820 + GAP, slots: { frame: { radius: 12, shadow: WINDOW }, app: { y: GAP, h: 820, radius: '0 0 12px 12px' } } },
  css,
  shots: { ...shots, frame: browser('dobrinov.github.io/investor/app') },
  open: {
    title: 'See what a trade does before you make it.',
    lede: 'Investor keeps everything you own in one encrypted file on your computer, and shows what a decision changes. The figures here are made up.',
    eyebrow: 'Free and open source',
    actions: [GET, { label: 'Try the example', href: `${APP}#example` }],
    show: on('overview'), narrow: at([240, 0, 700, 620]),
  },
  chapters: [
    { id: 'see', name: 'See', title: 'Everything you own, on one page', play: (s) => s
      .show(on('overview'), { how: 'cut' }).look('all', { dur: 0, narrow: at([240, 70, 660, 420]) })
      .say('Stocks, savings, gold, crypto and debts').wait(.8).look(at([250, 80, 1010, 440]), { narrow: at([260, 90, 460, 350]) }).rest(1.6)
      .say('It says what needs your attention').wait(.8).look(at([620, 90, 650, 380]), { narrow: at([930, 90, 340, 300]) }).move('app', '.attention button, main .small-btn').rest(1.4)
      .show(on('map'), { how: 'cut' }).look('all', { dur: 0, narrow: at([250, 80, 700, 700]) }).say('Each holding, as big as its value').rest(1.8) },

    { id: 'rehearse', name: 'Rehearse', title: 'Rehearse it first', play: (s) => s
      .show(on('trade'), { how: 'cut' }).look('all', { dur: 0, narrow: at([850, 130, 420, 560]) })
      .say('Thinking of buying more?').rest(.4).look(at([700, 130, 580, 560]), { narrow: at([850, 380, 420, 330]) }).click('app', 'input[list=known-symbols]').type('app', 'input[list=known-symbols]', 'VWCE', { cps: 8 }).rest(.2)
      .show({ app: 'symbol' }).look(at([700, 300, 580, 460]), { narrow: at([850, 480, 420, 260]) }).click('app', 'form .fields label:nth-of-type(1) input').type('app', 'form .fields label:nth-of-type(1) input', '20', { cps: 6 }).say('Nothing is recorded yet').rest(.4)
      .show({ app: 'buying' }).rest(.2)
      .show({ app: 'effect' }, { fade: .4 }).look('all', { narrow: at([250, 60, 540, 420]) }).say('Your cash, your costs, your holdings').rest(1.8)
      .look(at([250, 320, 620, 460]), { narrow: at([260, 330, 480, 440]) }).say('Before and after, side by side').rest(1.4)
      .show({ app: 'later' }, { fade: .4 }).look('all', { narrow: at([250, 0, 540, 460]) }).say('And what it changes in 20 years').rest(2) },

    { id: 'ahead', name: 'Ahead', title: 'Look 20 years ahead', play: (s) => s
      .show(on('goals'), { how: 'cut' }).look('all', { dur: 0, narrow: at([250, 70, 660, 420]) })
      .say('Goals, checked against your real numbers').rest(1.6)
      .show(on('ahead'), { how: 'cut' }).look('all', { narrow: at([250, 110, 620, 640]) }).say('A range, not one hopeful line').rest(1.6)
      .say('What if markets are weak?').wait(.6).click('app', '.segmented button:nth-of-type(1)').show({ app: 'weak' }, { fade: .5 }).rest(1.6)
      .show({ app: 'lump' }, { how: 'cut' }).look('all', { narrow: at([250, 0, 620, 520]) }).say('Or if you invest a bonus?').rest(1.6) },

    { id: 'tax', name: 'Tax', title: 'Know what to declare', play: (s) => s
      .show(on('tax'), { how: 'cut' }).look('all', { dur: 0, narrow: at([250, 0, 620, 480]) })
      .say('Draft rules for 13 countries').rest(1.6)
      .show({ app: 'sales' }, { fade: .4 }).look('all', { narrow: at([250, 0, 660, 460]) }).say('Every sale, with its gain and treatment').rest(2) },

    { id: 'yours', name: 'Yours', title: 'It stays yours', play: (s) => s
      .show(on('create'), { how: 'cut' }).look('all', { dur: 0, narrow: at([620, 180, 540, 520]) })
      .say('One file, and only your password opens it').rest(1.6)
      .look(at([110, 160, 640, 460]), { narrow: at([110, 170, 540, 440]) }).say('No account, no server, no tracking').rest(1.8) },
  ],
  end: {
    icon: './favicon.svg', title: 'Investor', lede: 'Free, on your computer or in the browser. Not financial or tax advice.', actions: [GET],
    scroll: { label: 'Scroll to see everything it does', href: '#everything' },
    show: on('overview'),
  },
  cta: { label: 'Get Investor', href: '#install' },
});
