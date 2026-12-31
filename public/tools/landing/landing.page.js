import { moreTools, SITE } from '../_tools/tools.js';
import film from './landing.film.js';

const REPO = 'https://github.com/dobrinov/landing';

export default {
  site: SITE,
  updated: true,
  problem: {
    problem: 'Landing pages describe a product with a headline, a stock picture and six boxes, so visitors leave without seeing what it does.',
    solution: 'Opens your app, saves its real screens and moves them along a timeline. Your page starts with the product at work, and the film is made again when the product changes.',
  },
  name: 'Landing',
  icon: './icon.svg',
  accent: 'blue',
  repo: REPO,
  footer: 'Landing · a JavaScript library with no dependencies',
  film,
  everything: {
    title: 'Everything it does',
    groups: [
      { title: 'Make a film', items: [
        { title: 'Real screens', at: 'screens', body: 'Chrome opens your app, puts it in the state you ask for, and saves its HTML and CSS.' },
        { title: 'Chapters in a few lines', at: 'write', body: 'Say what to show, click, type, drag and zoom into. The pointer, the camera and the captions follow.' },
        { title: 'Ask for it', at: 'ask', body: 'A Claude Code skill learns your product, makes the page, and checks and fixes it until it’s ready to show you.' },
        { title: 'It finds the features', body: 'landing study reads your README, changelog and interface, and says what a film could show.' },
        { title: 'A film to start from', body: 'landing new gives you a small one that already plays. Change it into yours.' },
      ] },
      { title: 'Easy to follow', items: [
        { title: 'Time to read', body: 'Captions stay as long as their words need, in any language.' },
        { title: 'Titles between subjects', body: 'Each new subject says its name first. Phases such as Buy, Own and Sell can sit on a road.' },
        { title: 'Check', at: 'check', body: 'Finds captions that go too soon, clicks on things out of sight and zooms too small for a phone.' },
        { title: 'Pictures of any moment', body: 'landing frames puts the whole film on one picture, at any size.' },
      ] },
      { title: 'On your page', items: [
        { title: 'The first thing people see', at: 'page', body: 'The film fills the window, plays by itself, and points down when it ends.' },
        { title: 'Jump to a part', body: 'Buttons on the first screen, the bar and the text below can each start a chapter.' },
        { title: 'Phones', at: 'page', body: 'Give the camera a closer view for small screens, and it uses it there.' },
        { title: 'Languages', body: 'One script, a file of words for each language, and a menu to switch.' },
        { title: 'Share picture', body: 'landing card makes the picture a shared link shows, from the first screen.' },
        { title: 'Published when you say yes', body: 'landing ship finds how your site is deployed. After you approve, it commits the page’s files, no others, and pushes.' },
        { title: 'Your app changes', at: 'later', body: 'Save the screens again with one command, and the film has the new look.' },
      ] },
      { title: 'Also in the box', items: [
        { title: 'The page around the film', body: 'This page: a list of what the product does, install steps to copy, light and dark.' },
        { title: 'Guided tour', body: 'Full-screen slides with fake screens you write in code, for a product that has nothing to film yet.' },
      ] },
    ],
  },
  facts: [
    { value: '34 KB', label: 'The film and the page around it, gzipped, without your screens.' },
    { value: '0', label: 'Dependencies. Plain JavaScript and CSS, with no build step.' },
    { value: 'HTML', label: 'Not a video: text stays sharp, and any moment can be opened.' },
  ],
  install: {
    cta: 'Get Landing',
    title: 'Your product, at work, today.',
    body: 'You need Node 20 or later and Chrome.',
    links: [{ label: 'View on GitHub', href: REPO, icon: 'github' }, { label: 'Read the guide', href: REPO + '#readme' }],
    note: 'Made for the tools on dobrinov.github.io/tools, and for yours.',
    steps: [
      { title: 'Get the command', cmd: 'git clone https://github.com/dobrinov/landing && cd landing && npm link', body: 'Gives you landing in the terminal.' },
      { title: 'Start with a film that plays', cmd: 'landing new demo --name="Your product"', body: 'Or link skills/film into ~/.claude/skills and ask Claude Code for a film of your product.' },
      { title: 'Save your own screens', cmd: 'landing capture demo/shots.mjs', body: 'Point it at your app first. Then write the chapters in film.js.' },
    ],
  },
  more: moreTools('landing'),
};
