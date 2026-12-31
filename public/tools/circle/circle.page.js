import { moreTools, SITE, PROBLEMS } from '../_tools/tools.js';
import film from './circle.film.js';

const REPO = 'https://github.com/dobrinov/circle';
const RELEASES = REPO + '/releases/latest';
const MCP_MAC = 'claude mcp add circle -- /Applications/Circle.app/Contents/MacOS/circle-mcp';

export default {
  site: SITE,
  updated: true,
  problem: PROBLEMS.circle,
  name: 'Circle',
  icon: './icon.png',
  accent: 'blue',
  repo: REPO,
  footer: 'Circle · open source · a browser for macOS, Windows and Linux',
  film,
  everything: {
    title: 'Everything it does',
    lede: 'The film shows most of it. Shortcuts are the Mac ones: use Ctrl in place of ⌘ on Windows and Linux.',
    groups: [
      { title: 'Tabs and spaces', items: [
        { title: 'Spaces', keys: '⌃1 to 9', at: 'spaces', body: 'Separate sets of tabs, each with its own colour. Swipe the sidebar to move between them.' },
        { title: 'Favorites, pinned and today', body: 'Favorites show in every space. Today’s tabs archive themselves after 12 idle hours. Pinned ones stay, in folders if you like.' },
        { title: 'Spotlight', keys: '⌘K', at: 'spotlight', body: 'Find an open tab in any space, a page from your history, a command, or search the web.' },
        { title: 'Split view', keys: '⌘⇧=', at: 'split', body: 'Two pages side by side or stacked. Two pinned tabs can stay a pair.' },
        { title: 'Unread mail, next meeting', body: 'Gmail and Google Calendar favorites show both. Point at them for more.' },
      ] },
      { title: 'AI agents', items: [
        { title: 'Give a task', keys: '⌘J', at: 'agent', body: 'Claude Code on your computer does it in that tab. It only has the browser, unless you choose a folder it may change.' },
        { title: 'Work side by side', body: 'It keeps to its own tab while you use the others. Click on its page and it waits until you’re done.' },
        { title: 'Review its code', at: 'review', body: 'Its changes open in a tab. Comment on lines, then approve or ask for changes.' },
        { title: 'Bring your own agent', body: 'An MCP server lets agents drive Circle. It’s off until you allow it.' },
        { title: 'Tweak, built in', keys: '⌥⇧C', body: 'Point at anything on a page and ask Claude Code about it, or have it changed. Needs the Tweak app.' },
      ] },
      { title: 'For building', items: [
        { title: 'Local sites stand out', at: 'build', body: 'A DEV badge and the port, plus a striped frame on macOS.' },
        { title: 'Network', keys: '⌥⌘E', at: 'build', body: 'GraphQL operations, REST calls and live connections, each shown the way you work with it.' },
        { title: 'Developer tools', keys: '⌥⌘I', body: 'Chrome’s own, docked right, at the bottom or in a window.' },
        { title: 'JSON and Markdown', at: 'files', body: 'Formatted when you open them, with search. The file as it is stays one click away.' },
        { title: 'Recording', keys: '⌥⌘R', at: 'record', body: 'Save a tab as an MP4 or a GIF, with clicks and keys if you want them.' },
        { title: 'Bug reports', body: 'Reproduce the problem while Circle takes notes, then edit the text for a GitHub issue.' },
      ] },
      { title: 'Private and yours', items: [
        { title: 'Stats and Focus', at: 'focus', body: 'Where your time goes, kept on your computer, and hours when the sites you pick are off limits.' },
        { title: 'Passwords', at: 'yours', body: 'Saved encrypted on your computer and filled in for you. Import them from Chrome, Apple Passwords and others.' },
        { title: 'A private space', keys: '⇧⌘N', at: 'yours', body: 'No history, nothing saved, invisible to agents. On macOS it’s hidden from screen sharing too.' },
        { title: 'Extensions', at: 'yours', body: 'Add them from the Chrome Web Store.' },
        { title: 'History you control', keys: '⌘Y', body: 'Search it, remove single pages, or clear a stretch of time.' },
        { title: 'Light, dark, up to date', at: 'yours', body: 'Follows your system or stays as you set it. Updates install when you quit.' },
      ] },
    ],
  },
  install: {
    cta: 'Download',
    title: 'Free, open source, for every platform.',
    body: 'The latest release for macOS 12 or later, Windows 10 or later (64-bit) and Linux (x86_64 and arm64). It updates itself in the background.',
    links: [
      { label: 'Download the latest release', href: RELEASES, icon: 'down' },
      { label: 'Source on GitHub', href: REPO, icon: 'github' },
      { label: 'Report a bug', href: REPO + '/issues' },
    ],
    note: 'Prefer to build it yourself? See Building in the README.',
    platforms: [
      { label: 'macOS', match: 'mac', steps: [
        { title: 'Download for macOS', body: 'Apple Silicon and Intel.', link: { label: 'Download', href: RELEASES } },
        { title: 'Install it', body: 'Open the .dmg and drag Circle into Applications.' },
        { title: 'Let your agent in', cmd: MCP_MAC, body: 'Then choose “Allow Agent Control” in the command bar.' },
      ] },
      { label: 'Windows', match: 'windows', steps: [
        { title: 'Download for Windows', body: '.exe or .zip, Windows 10 or later (64-bit).', link: { label: 'Download', href: RELEASES } },
        { title: 'Press Ctrl+K', body: 'Spotlight opens any tab, site or page from your history.' },
      ] },
      { label: 'Linux', match: 'linux', steps: [
        { title: 'Download for Linux', body: '.deb or .tar.gz, x86_64 and arm64.', link: { label: 'Download', href: RELEASES } },
        { title: 'Press Ctrl+K', body: 'Spotlight opens any tab, site or page from your history.' },
      ] },
    ],
  },
  more: moreTools('circle'),
};
