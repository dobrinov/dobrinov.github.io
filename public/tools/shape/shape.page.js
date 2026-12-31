import { moreTools, SITE, PROBLEMS } from '../_tools/tools.js';
import film from './shape.film.js';

const REPO = 'https://github.com/dobrinov/shape';
const HOME = 'https://dobrinov.github.io/shape/';

export default {
  site: SITE,
  updated: true,
  problem: PROBLEMS.shape,
  name: 'Shape',
  icon: './icon.svg',
  accent: 'green',
  repo: REPO,
  footer: 'Shape · MIT licensed · free, with no paid tier',
  film,
  everything: {
    title: 'Everything it does',
    lede: 'The film shows most of it.',
    groups: [
      { title: 'On the board', items: [
        { title: 'Mindmaps', keys: '⇥', at: 'think', body: 'Tab for a branch, Enter for the next one. Paste an outline and it becomes a map.' },
        { title: 'Plans', at: 'plan', body: 'Gantt charts that forecast from what is done, kanban boards, to-do lists and timelines.' },
        { title: 'Screens', body: 'Phone, tablet and web wireframes, with arrows from a button to the next screen.' },
        { title: 'Decisions and risks', body: 'Decision records with their status, and risks placed by likelihood and impact.' },
        { title: 'Systems', body: 'Flows, sequence diagrams, tables, and your own database schema read from its file.' },
        { title: 'Boards in boards', body: 'A box can open a canvas of its own, as deep as you need.' },
      ] },
      { title: 'With your AI', items: [
        { title: 'Add what you know', keys: '⌘K', at: 'think', body: 'Notes, a thread or a screenshot. You look over the changes before you keep them.' },
        { title: 'Ask', at: 'ask', body: 'Answers link to the place on the board they come from.' },
        { title: 'Rethink', body: 'Acts on the comments and brings the board up to date.' },
        { title: 'Plan the delivery', body: 'It asks about the team and the dates, then drafts the plan.' },
        { title: 'The AI you already pay for', body: 'Claude Code, Codex or Gemini, through its own command. No keys to paste.' },
      ] },
      { title: 'With other people', items: [
        { title: 'Perspectives', at: 'share', body: 'Product, Delivery, Legal, Marketing and more: each opens on a summary of what matters to them.' },
        { title: 'Comments', keys: 'C', body: 'On a block or anywhere on the canvas, kept in the file.' },
        { title: 'Presentations', body: 'Show the board as slides, with notes.' },
        { title: 'Share', at: 'share', body: 'A link that carries the board, a picture, or a page.' },
      ] },
      { title: 'For the build', items: [
        { title: 'Copy as a prompt', keys: '⌘⇧C', at: 'share', body: 'The whole board, or the part you select, as a spec for your coding agent.' },
        { title: 'A text file', body: 'One statement a line, so it diffs and merges in git like code.' },
        { title: 'On the command line', body: 'Draw, check, compare and export boards from a script or an agent.' },
        { title: 'In your own app', body: 'Put the editor or a picture of a board in any web page.' },
      ] },
    ],
  },
  install: {
    cta: 'Get Shape',
    title: 'Your next kick-off, on one board.',
    body: 'Try it in your browser with nothing to install, or get the app. No account, no server: your board is a text file in your repo.',
    links: [
      { label: 'Try it now, no sign-up', href: HOME + 'app/', icon: 'arrow' },
      { label: 'Explore a finished board', href: HOME + 'examples/' },
      { label: 'Source on GitHub', href: REPO, icon: 'github' },
    ],
    note: 'MIT licensed · no account · Mac, Windows and Linux',
    platforms: [
      { label: 'macOS', match: 'mac', steps: [
        { title: 'Install with Homebrew', cmd: 'brew install dobrinov/tap/shape' },
        { title: 'Or download the app', body: 'Download Shape.dmg and drag it to Applications.', link: { label: 'Download for Mac (.dmg)', href: REPO + '/releases/latest/download/Shape.dmg' } },
        { title: 'Open Shape', body: 'It starts a new board in its own window.' },
      ] },
      { label: 'Windows', match: 'windows', steps: [
        { title: 'In PowerShell', cmd: 'irm ' + HOME + 'install.ps1 | iex', body: 'It adds Shape to the Start menu.' },
        { title: 'Open Shape', body: 'It starts a new board in its own window.' },
      ] },
      { label: 'Linux', match: 'linux', steps: [
        { title: 'In a terminal', cmd: 'curl -fsSL ' + HOME + 'install.sh | sh', body: 'Run it again to upgrade.' },
        { title: 'Open Shape', body: 'It starts a new board in its own window.' },
      ] },
    ],
  },
  more: moreTools('shape'),
};
