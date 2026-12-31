// {me}'s film. The screens are {me}'s own write page and the CV it builds for John Doe, who is made up, saved by demos/jsonme/shots.mjs.
import { film } from '../_landing/film.js';
import { browser, terminal, WINDOW } from '../_tools/parts.js';
import { css, shots } from './jsonme.shots.js';

const HOME = 'https://dobrinov.github.io/jsonme/';
const GET = { label: 'Get started', href: '#install' };
const GAP = 40; // the browser's bar, above the page
const at = ([x, y, w, h]) => [x, y + GAP, w, h];
const cv = (app) => ({ cvbar: 'johndoe', app, term: null });
const write = (app) => ({ cvbar: 'writing', app, term: null });
const CV = at([110, 40, 1020, 570]);

export default film({
  name: '{me}',
  label: '{me}, shown at work',
  colors: { ground: '#232a55', deep: '#0c0f24', lift: '#3a4690' },
  screen: {
    width: 1240, height: 760 + GAP,
    slots: { cvbar: { radius: 12, shadow: WINDOW }, app: { y: GAP, h: 760, radius: '0 0 12px 12px' }, term: { x: 170, y: 160, w: 900, h: 430, radius: 12, shadow: WINDOW } },
  },
  css,
  shots: {
    ...shots,
    writing: browser('dobrinov.github.io/jsonme/write'),
    johndoe: browser('johndoe.github.io'),
    push: terminal('johndoe.github.io', [
      { id: 'cmd', prompt: '$', text: '' },
      { id: 'push', text: 'main → github.com/johndoe/johndoe.github.io', tone: 'dim', off: true },
      { id: 'built', text: '✓ Built CV, 3 tools, 2 posts, cv.md, llms.txt, feed.xml', tone: 'ok', off: true },
      { id: 'live', text: '✓ Live at https://johndoe.github.io', tone: 'ok', off: true },
    ], { size: 19 }),
  },
  open: {
    title: 'A CV that shows proof, not keywords.',
    lede: 'Your AI drafts it from your LinkedIn PDF. You add what it can’t know, push, and it’s live from your own repo.',
    eyebrow: 'Free and open source, for software developers',
    actions: [GET, { label: 'See an example', href: `${HOME}example/` }],
    show: cv('cv'), narrow: at([140, 100, 760, 480]),
  },
  chapters: [
    { id: 'write', name: 'Write', title: 'Your AI writes the first draft', play: (s) => s
      .show(write('write'), { how: 'cut' }).look('all', { dur: 0, narrow: at([100, 100, 800, 660]) })
      .say('One prompt, and your LinkedIn PDF').wait(.8).look(at([100, 440, 900, 320]), { narrow: at([110, 460, 620, 300]) }).click('app', '.step-card .btn.primary').show({ app: 'copied' }).rest(1)
      .say('It asks for the numbers it can’t know').rest(1)
      .show({ app: 'paste' }, { how: 'cut' }).look(at([80, 0, 1080, 460]), { narrow: at([90, 0, 640, 460]) }).say('Paste its answer').wait(.8).click('app', '#json').show({ app: 'pasted' }).rest(1)
      .move('app', '#report', { ax: .2 }).say('It’s checked before you publish').rest(1.8) },

    { id: 'publish', name: 'Publish', title: 'Publish it with a push', play: (s) => s
      .show({ cvbar: null, app: null, term: 'push' }, { how: 'cut' }).look('all', { dur: 0, narrow: [170, 160, 640, 300] })
      .say('Your CV is a file in your own repo').wait(.6).type('term', '#cmd span', 'git commit -am "New role" && git push', { cps: 20 }).rest(.2)
      .tween('term', '#push', { opacity: [0, 1] }, .3).wait(.5).say('A GitHub Action builds the site').tween('term', '#built', { opacity: [0, 1] }, .3).rest(.6)
      .tween('term', '#live', { opacity: [0, 1] }, .3).say('No server, and nothing to pay').rest(1.4) },

    { id: 'read', name: 'Read', title: 'Readers see what matters first', play: (s) => s
      .part('Overview').show(cv('cv'), { how: 'cut' }).look('all', { dur: 0, narrow: at([140, 100, 740, 480]) }).say('One line, four facts').rest(1.8)
      .part('Expertise').show(cv('expertise'), { how: 'cut' }).look(CV, { narrow: at([640, 20, 500, 500]) }).say('Each skill comes with its proof').wait(1).click('app', '.columns .col:nth-of-type(2) details:nth-of-type(1) summary').show({ app: 'proof' }, { fade: .3 }).rest(.4)
      .say('And how you check what AI did').rest(1.8)
      .part('Stories').show(cv('stories'), { how: 'cut' }).look(at([110, 0, 1020, 420]), { narrow: at([120, 0, 440, 320]) }).say('Up to three stories').rest(.2).click('app', 'a.card').show(cv('story'), { fade: .3 }).look(at([110, 0, 1020, 480]), { narrow: at([120, 20, 620, 420]) }).say('The problem, what you did, the outcome').rest(1.8)
      .part('Career').show(cv('career'), { how: 'cut' }).look('all', { narrow: at([110, 0, 680, 520]) }).say('And your whole career on one line').rest(1.8) },

    { id: 'more', name: 'More', title: 'More than a CV', play: (s) => s
      .show(cv('tools'), { how: 'cut' }).look('all', { dur: 0, narrow: at([260, 120, 720, 480]) }).say('A page for the things you built').rest(1.6)
      .show(cv('blog'), { how: 'cut' }).look('all', { narrow: at([260, 80, 720, 480]) }).say('A blog, from Markdown files').rest(1.6)
      .show(cv('cv'), { how: 'cut' }).look(at([440, 0, 800, 460]), { narrow: at([740, 0, 480, 330]) }).say('Recruiters ask AI about you anyway').rest(.2).click('app', 'button.ask').show({ app: 'ask' }).say('Give theirs the right prompt').rest(1.8) },
  ],
  end: {
    icon: './icon.svg', title: '{me}', lede: 'Free. Your CV stays a file in your own repo.', actions: [GET],
    scroll: { label: 'Scroll to see everything it does', href: '#everything' },
    show: cv('cv'),
  },
  cta: { label: 'Get started', href: '#install' },
});
