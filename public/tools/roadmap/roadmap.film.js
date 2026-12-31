// Roadmap's film. The screens are Roadmap's own, saved by demos/roadmap/shots.mjs; the company and its plans are made up.
import { film } from '../_landing/film.js';
import { css, shots } from './roadmap.shots.js';

const DOWNLOAD = { label: 'Download Roadmap', href: '#install' };
const NOTE = 'Faster checkout: Apple Pay in January after Apple’s review, one-tap reorder, then family accounts in April. Loyalty points, maybe';
const lights = '<div style="display:flex;gap:8px">' + ['#ff5f57', '#febc2e', '#28c840'].map((c) => `<i style="width:12px;height:12px;border-radius:50%;background:${c};box-shadow:inset 0 0 0 .5px rgb(0 0 0/.18)"></i>`).join('') + '</div>';
// What a phone shows of the window, where all of it would be too small to read.
const PLAN = [0, 50, 560, 640], BARS = [300, 90, 520, 560], ASK = [270, 350, 640, 340], SIDE = [820, 0, 360, 480];

export default film({
  name: 'Roadmap',
  label: 'Roadmap, shown at work',
  colors: { ground: '#17324d', deep: '#0c1a2b', lift: '#28618a' },
  screen: {
    width: 1180, height: 690,
    slots: { app: { radius: 12, shadow: '0 0 0 1px rgb(6 16 30 / .3), 0 28px 70px rgb(3 10 20 / .5)' }, lights: { x: 20, y: 20, w: 60, h: 14 } },
  },
  css,
  shots: { ...shots, lights },
  open: {
    title: 'Plans change. See what moves.',
    lede: 'Roadmap puts your team’s work on one Gantt chart. Say what changed, and see what it does to every date before you agree to it.',
    eyebrow: 'Free, for Mac and Windows',
    actions: [DOWNLOAD, { label: 'See everything it does', href: '#everything' }],
    show: { app: 'now', lights: 'lights' }, narrow: [0, 0, 560, 690],
  },
  chapters: [
    { id: 'start', name: 'Start', title: 'Start with a sentence', play: (s) => s
      .show({ app: 'welcome', lights: 'lights' }, { how: 'cut' }).look('all', { dur: 0, narrow: [0, 50, 600, 420] })
      .say('Say what you’re planning').wait(1)
      .click('app', '.composer textarea', { ax: .3, ay: .3 }).type('app', '.composer textarea', NOTE, { cps: 30 }).show({ app: 'noted' }, { how: 'cut' }).wait(.8)
      .look('all', { narrow: [700, 200, 480, 360] }).wait(.6).click('app', '.composer .primary').show({ app: 'setup' }).look('all', { narrow: [300, 40, 580, 460] })
      .say('The usual answers are already picked').rest()
      .click('app', '.modal-foot .primary').show({ app: 'drafting' }, { how: 'cut' }).say('Claude Code drafts the plan').rest()
      .show({ app: 'drafted' }, { fade: .5 }).look('all', { narrow: [260, 60, 560, 600] }).say('Every phase, wait and launch on one chart').rest(1.6)
      .look('all', { narrow: [700, 0, 480, 400] }).wait(.6).click('app', '.primary').wait(.3) },

    { id: 'change', name: 'Change', title: 'When a date moves', play: (s) => s
      .show({ app: 'now', lights: 'lights' }, { how: 'cut' }).look('all', { dur: 0, narrow: [600, 90, 560, 600] })
      .part('By hand').say('Drag a bar to move it').rest()
      .drag('app', '[data-drag=family-beta]', [35, 0], 1, { carry: '[data-drag=family-beta]' }).wait(.3)
      .show({ app: 'dragged' }, { how: 'cut' }).look('all', { narrow: [760, 300, 420, 390] }).say('Note why, while you remember').wait(1.2)
      .type('app', '.log-ask-reason', 'Testing needs one more week', { cps: 18 }).wait(.5).rest()
      .click('app', '.log-ask .primary').show({ app: 'logged' }, { how: 'cut' }).wait(1.2)
      .part('With Claude').show({ app: 'moved' }, { fade: .4 }).look('all', { narrow: ASK }).say('Or say it the way you’d tell a colleague').rest()
      .click('app', '#ask-input', { ax: .3 }).type('app', '#ask-input', 'Apple needs two more weeks', { cps: 16 }).wait(.5).click('app', '.askbar .send')
      .show({ app: 'asking' }, { how: 'cut' }).wait(1.4).show({ app: 'asked' }).look('all', { narrow: ASK })
      .say('See what would move before it does').rest(2)
      .click('app', '.proposal .primary').show({ app: 'late' }, { fade: .4 }).look('all', { narrow: BARS }).say('Nothing changes until you apply it').rest(.6) },

    { id: 'problems', name: 'Problems', title: 'Problems come with a way out', play: (s) => s
      .show({ app: 'late', lights: 'lights' }, { how: 'cut' }).look('all', { dur: 0, narrow: BARS })
      .say('The beta now ends too close to the launch').rest(.6)
      .look('all', { narrow: SIDE }).wait(.5).click('app', '.issues-pill', { dur: .8 })
      .show({ app: 'health' }).look([520, 0, 660, 490], { narrow: SIDE })
      .say('Your own rules are checked for you').rest(1)
      .click('app', '.issue-card button:last-of-type').show({ app: 'options' }).say('Ask Claude for ways to fix it').rest(1.6)
      .click('app', '.opt').show({ app: 'chosen' }).look('all', { narrow: [60, 420, 680, 270] }).say('Try one on the chart').rest(1.6)
      .click('app', '.proposal .primary').show({ app: 'fixed' }, { fade: .4 }).look('all', { narrow: BARS }).say('The launch keeps its date').rest(1) },

    { id: 'show', name: 'Tell people', title: 'Keep everyone informed', play: (s) => s
      .show({ app: 'report', lights: 'lights' }, { how: 'cut' }).look('all', { dur: 0, narrow: [200, 60, 640, 500] })
      .part('Weekly report').say('A report written from your log').rest(1)
      .look([190, 120, 800, 460], { narrow: [205, 180, 500, 380] }).say('One traffic light for each goal').rest(1.6)
      .look('all').part('Slides').show({ app: 'presenting' }, { fade: .4 }).look('all', { narrow: [280, 40, 620, 430] })
      .say('Pick who’s in the room').rest(1).click('app', '.modal-foot .primary')
      .show({ app: 'slide-one', lights: null }, { fade: .4 }).look('all', { narrow: [90, 200, 720, 420] }).say('and present it, without making slides').rest(.4)
      .show({ app: 'slide-two' }, { how: 'left', fade: .5 }).look('all', { narrow: [90, 130, 560, 520] }).wait(2.6) },

    { id: 'teams', name: 'Teams', title: 'Every team on one chart', play: (s) => s
      .show({ app: 'company', lights: 'lights' }, { how: 'cut' }).look('all', { dur: 0, narrow: PLAN })
      .say('Each team keeps its own plan').rest(1)
      .say('One team slips').show({ app: 'slipped' }, { fade: .6 }).rest(1)
      .look('all', { narrow: SIDE }).click('app', '.issues-pill', { dur: .8 }).show({ app: 'clash' }).look([520, 0, 660, 490], { narrow: SIDE }).say('and the team that waits on it knows').rest(2) },
  ],
  end: {
    icon: './icon.svg', title: 'Roadmap', lede: 'Free, for Mac and Windows. Your plans are plain files you keep.', actions: [DOWNLOAD],
    scroll: { label: 'Scroll to see everything it does', href: '#everything' },
    show: { app: 'fixed', lights: 'lights' },
  },
  cta: { label: 'Download', href: '#install' },
});
