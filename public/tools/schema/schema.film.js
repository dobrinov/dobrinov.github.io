// schema's film. The screens are schema's own viewer on its example database, saved by demos/schema/shots.mjs.
import { film } from '../_landing/film.js';
import { browser, terminal, WINDOW } from '../_tools/parts.js';
import { css, shots } from './schema.shots.js';

const INSTALL = { label: 'Install schema', href: '#install' };
const GAP = 40; // the browser's bar, above the page
const run = (id, cmd, ...out) => terminal('tasks', [{ id, prompt: '$', text: '' }, ...out.map((text, i) => ({ id: `${id}${i}`, text, tone: i ? 'dim' : 'ok', off: true }))], { size: 19 });
const at = ([x, y, w, h]) => [x, y + GAP, w, h];
const ALL = at([255, 90, 760, 560]), SIDE = at([0, 30, 600, 500]);

export default film({
  name: 'schema',
  label: 'schema, shown at work',
  colors: { ground: '#1a2740', deep: '#0d1422', lift: '#2c4a72' },
  screen: {
    width: 1280, height: 720 + GAP,
    slots: {
      frame: { radius: 12, shadow: WINDOW }, app: { y: GAP, h: 720, radius: '0 0 12px 12px' },
      term: { x: 270, y: 200, w: 740, h: 300, radius: 12, shadow: WINDOW },
    },
  },
  css,
  shots: {
    ...shots, frame: browser('127.0.0.1:5491'),
    open: run('o', 'schema', 'schema 0.7.3 → http://127.0.0.1:5491', '  tables   23 (2 views, 3 enums)'),
    compare: run('c', 'schema main...HEAD', 'schema 0.7.3 → http://127.0.0.1:5491', '  tables   23 (2 views, 3 enums)'),
  },
  open: {
    title: 'See what a migration changes',
    lede: 'schema draws your database as a diagram, and any two versions of it as a visual diff. Straight from the schema file in your repository.',
    eyebrow: 'Free and open source',
    actions: [INSTALL, { label: 'Try it in your browser', href: 'https://dobrinov.github.io/schema/app/' }],
    show: { frame: 'frame', app: 'diff' }, narrow: at([255, 60, 640, 600]),
  },
  chapters: [
    { id: 'look', name: 'Look', title: 'Find your way around a database', play: (s) => s
      .show({ frame: null, app: null, term: 'open' }, { how: 'cut' }).look([200, 130, 880, 440], { dur: 0, narrow: [270, 180, 500, 340] })
      .say('Run it in your project').wait(.5).type('term', '#o span', 'schema', { cps: 10 }).wait(.4)
      .tween('term', '#o0', { opacity: [0, 1] }, .2).wait(.3).tween('term', '#o1', { opacity: [0, 1] }, .2).rest()
      .show({ frame: 'frame', app: 'all', term: null }, { fade: .5 }).look('all', { narrow: ALL }).say('Your schema file, as a diagram').rest(1)
      .look('all', { narrow: at([255, 30, 560, 460]) }).say('Type a table to see what touches it').wait(.5)
      .click('app', '#fb-input', { ax: .15 }).type('app', '#fb-input', 'tasks', { cps: 9 }).press('↵')
      .show({ app: 'focus' }, { fade: .5 }).look([280, 80, 1000, 640], { narrow: ALL }).rest(2) },

    { id: 'compare', name: 'Compare', title: 'Review a migration', play: (s) => s
      .show({ frame: null, app: null, term: 'compare' }, { how: 'cut' }).look([200, 130, 880, 440], { dur: 0, narrow: [270, 180, 500, 340] })
      .say('Compare your branch with main').wait(.5).type('term', '#c span', 'schema main...HEAD', { cps: 14 }).wait(.4)
      .tween('term', '#c0', { opacity: [0, 1] }, .2).wait(.3).tween('term', '#c1', { opacity: [0, 1] }, .2).rest()
      .show({ frame: 'frame', app: 'diff', term: null }, { fade: .5 }).look('all', { narrow: ALL }).say('Only the tables that changed').rest(1)
      .look([780, 300, 470, 260], { dur: 1.2, narrow: at([850, 200, 400, 330]) }).say('Green is new').rest(.8)
      .look([540, 420, 470, 280], { dur: 1.2, narrow: at([560, 380, 400, 300]) }).say('Red is dropped').rest(.8)
      .look([560, 170, 470, 280], { dur: 1.2, narrow: at([560, 110, 400, 330]) }).say('Amber is changed, old type to new').rest(1.2)
      .look('all', { narrow: ALL }).say('Add the tables around them').wait(.4)
      .look('all', { narrow: at([255, 30, 560, 460]) }).click('app', '[data-lens-inc]').show({ app: 'near' }, { fade: .5 }).look('all', { narrow: ALL }).rest(1.4) },

    { id: 'ask', name: 'Comment', title: 'Ask about a column', play: (s) => s
      .show({ frame: 'frame', app: 'diff', term: null }, { how: 'cut' }).look('all', { dur: 0, narrow: at([500, 330, 520, 390]) })
      .say('Pick the comment tool', { keys: ['C'] }).rest(.4).click('app', '#tool-comment').wait(.2)
      .look([440, 170, 740, 440], { narrow: at([600, 170, 500, 360]) }).move('app', '[data-spot=priority]').press()
      .show({ app: 'comment' }).say('Leave a note right where you mean it').wait(.4).type('app', '#comment-text', 'Is smallint enough here?', { cps: 18 }).rest(.3)
      .click('app', '[data-cact=save]').show({ app: 'commented' }).say('Copy it for Claude, with the table’s definition').rest(.4).move('app', '[data-cact=copy]').rest(1.4) },

    { id: 'design', name: 'Design', title: 'Sketch the next change', play: (s) => s
      .show({ frame: 'frame', app: 'design', term: null }, { how: 'cut' }).look('all', { dur: 0, narrow: SIDE })
      .say('Start from your real database').rest(1).click('app', '#design-new-table')
      .show({ app: 'new-table' }).look([640, 40, 640, 420], { narrow: at([780, 0, 500, 480]) }).say('Add a table, its columns and what it points to').rest(1.8)
      .look([640, 380, 640, 380], { narrow: at([780, 330, 500, 390]) }).wait(.2).click('app', '#table-editor [data-act=save]')
      .show({ app: 'made' }, { fade: .5 }).look('all', { narrow: ALL }).say('It shows as a diff before anyone writes SQL').rest(1.4)
      .look('all', { narrow: SIDE }).look([0, 400, 640, 360], { narrow: at([0, 440, 360, 280]) }).say('Hand it to an agent to write the migration').wait(.4)
      .click('app', '[data-dexp=prompt]').show({ app: 'handed' }).rest(1.6) },

    { id: 'share', name: 'Share', title: 'Put it in the pull request', play: (s) => s
      .show({ frame: 'frame', app: 'diff', term: null }, { how: 'cut' }).look('all', { dur: 0, narrow: at([780, 0, 500, 420]) }).wait(.5)
      .click('app', '#export-btn').show({ app: 'exporting' }).look([700, 20, 560, 380], { narrow: at([860, 0, 400, 340]) })
      .say('A picture, or a page people can explore').rest(1.4).say('Or the changes as text').move('app', '[data-export=markdown]').rest(1.4) },
  ],
  end: {
    icon: './favicon.svg', title: 'schema', lede: 'For Postgres, MySQL, SQLite and Rails. It all runs on your computer.', actions: [INSTALL],
    scroll: { label: 'Scroll to see everything it does', href: '#everything' },
    show: { frame: 'frame', app: 'diff', term: null },
  },
  cta: { label: 'Install', href: '#install' },
});
