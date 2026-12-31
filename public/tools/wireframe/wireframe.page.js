import { moreTools, SITE, PROBLEMS } from '../_tools/tools.js';
import film from './wireframe.film.js';

const REPO = 'https://github.com/dobrinov/wireframe';

export default {
  site: SITE,
  updated: true,
  problem: PROBLEMS.wireframe,
  name: 'Wireframe',
  icon: './icon.svg',
  accent: 'blue',
  repo: REPO,
  footer: 'Wireframe · MIT licensed · a plugin for Claude Code',
  film,
  everything: {
    title: 'Everything it does',
    lede: 'The film shows most of it.',
    groups: [
      { title: 'Build', items: [
        { title: 'One sentence is enough', at: 'brief', body: 'Claude plans the screens, the data and the test users. If the idea isn’t clear, it asks a few short questions first.' },
        { title: 'It really works', at: 'brief', body: 'Pages link, forms save, and the rules apply.' },
        { title: 'Inside an app you already have', body: 'Run it in your repository and Claude reads the app first, then sketches the change on top of it.' },
        { title: 'Plain files', body: 'HTML in a folder. Nothing to build or install, and it runs on your computer.' },
        { title: 'Themes and dark mode', body: 'Change how the sketch looks from the toolbar.' },
      ] },
      { title: 'Try', items: [
        { title: 'People to sign in as', keys: 'U', at: 'people', body: 'Someone new, someone with a lot of data, one for each role, and the odd cases.' },
        { title: 'Why each one is there', at: 'people', body: 'Every test user says what they are good for testing.' },
        { title: 'Data for each person', body: 'Add, edit and delete as much as you like. Reset it from the menu.' },
        { title: 'Out of the way', keys: 'H', body: 'Shrink the toolbar, or drag it to another corner.' },
      ] },
      { title: 'Comment', items: [
        { title: 'On anything', keys: 'C', at: 'comment', body: 'Claude gets the screen, the exact element and who you were signed in as.' },
        { title: 'Watch it change', at: 'comment', body: 'Each step shows on the comment, and the page reloads when it’s done.' },
        { title: 'Paste a screenshot', body: 'Into a comment or a reply.' },
        { title: 'Threads', keys: 'T', at: 'agree', body: 'Every comment with its answer. Search them, or jump to the place on screen.' },
      ] },
      { title: 'Hand over', items: [
        { title: 'Rules and decisions', at: 'agree', body: 'Written down as you go, each with a number that never changes.' },
        { title: 'Checked', body: 'It finds rules no screen shows, and data that doesn’t fit.' },
        { title: 'Every screen, as every person', body: 'An export lists what each one sees and can do.' },
        { title: 'A spec in your format', at: 'agree', body: 'A plain document, Spec Kit, OpenSpec or your team’s template.' },
      ] },
    ],
  },
  install: {
    cta: 'Install',
    title: 'Three lines in Claude Code.',
    body: 'No npm installs, build tools or databases. If your computer is missing anything, Claude explains it in one sentence and sets it up after you say yes.',
    links: [{ label: 'Source on GitHub', href: REPO, icon: 'github' }, { label: 'Browse the components', href: 'https://dobrinov.github.io/wireframe/library/' }],
    note: 'MIT licensed · Mac, Linux and Windows · a plugin for Claude Code',
    steps: [
      { title: 'Add the plugin source', cmd: '/plugin marketplace add dobrinov/wireframe' },
      { title: 'Install it', cmd: '/plugin install wireframe@dobrinov' },
      { title: 'Let Claude set up the rest', cmd: '/sketch setup' },
    ],
  },
  more: moreTools('wireframe'),
};
