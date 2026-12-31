import { moreTools, SITE, PROBLEMS } from '../_tools/tools.js';
import film from './tweak.film.js';

const REPO = 'https://github.com/dobrinov/tweak';
const APP = REPO + '/releases/latest';
const DEMO = 'https://dobrinov.github.io/tweak/demo/';

export default {
  site: SITE,
  updated: true,
  problem: PROBLEMS.tweak,
  name: 'Tweak',
  icon: './favicon.svg',
  accent: 'green',
  repo: REPO,
  footer: 'Tweak · a Mac app and Chrome extension for Claude Code',
  film,
  everything: {
    title: 'Everything it does',
    lede: 'The film shows it in the browser. The Mac app does most of this in any app, and more.',
    groups: [
      { title: 'On a page', items: [
        { title: 'Edit', keys: 'C', at: 'change', body: 'Click an element or drag a box, and say what should change. Tweak finds the project and the branch behind the page.' },
        { title: 'Ask', keys: '⇥', at: 'ask', body: 'Questions work on any website, not only your own.' },
        { title: 'Before and after', keys: 'B', at: 'change', body: 'Hold the key to see the page as it was, or open a finished comment to compare.' },
        { title: 'Every comment', keys: 'L', body: 'The list for this page, with drafts first. Send each one as you write it, or all together.' },
        { title: 'Build it', body: 'Saw something good on another site? Turn the answer into a change in your own app.' },
      ] },
      { title: 'Pictures', items: [
        { title: 'Retouch', keys: 'R', at: 'picture', body: 'Change the words and numbers in this tab only. Your code stays as it is.' },
        { title: 'Screenshots', keys: 'S', at: 'picture', body: 'An area, one element, or the whole page, in a browser frame if you like.' },
      ] },
      { title: 'In any Mac app', items: [
        { title: 'Point at anything', keys: '⌥⇧C', body: 'Comment or ask about whatever is on your screen, not only web pages.' },
        { title: 'Screenshots', keys: '⌥⇧S', body: 'Pick a window, a part of it or an area. ⌥⇧R takes the last area again.' },
        { title: 'GIFs', keys: '⌥⇧G', body: 'Record an area. Keys and clicks can show in the picture.' },
        { title: 'Demos', keys: '⌥⇧D', body: 'Click through your app once and get a demo people can play. Claude can do the clicking too.' },
      ] },
      { title: 'How it works', items: [
        { title: 'The Claude Code you have', body: 'It runs on your computer, in the project your page comes from.' },
        { title: 'Your code only when you ask', body: 'Questions and retouches never change it.' },
        { title: 'Inside Circle', body: 'The Circle browser comes with Tweak switched on.' },
      ] },
    ],
  },
  install: {
    cta: 'Install',
    title: 'Set up in a few minutes.',
    body: 'Get the Mac app to point at anything on your screen, or the extension for Chrome. The Circle browser comes with Tweak: the app connects it. You need Node 20+ and Claude Code, signed in.',
    links: [{ label: 'Download for Mac', href: APP, icon: 'down' }, { label: 'View on GitHub', href: REPO, icon: 'github' }, { label: 'Try the demo', href: DEMO }, { label: 'Docs', href: REPO + '#readme' }],
    note: 'Works with Claude Code.',
    platforms: [
      { label: 'Mac app', match: 'mac', steps: [
        { title: 'Download Tweak', body: 'macOS 14 or later, Apple Silicon and Intel. Drag it to Applications and open it.', link: { label: 'Download', href: APP } },
        { title: 'Allow it to look', body: 'In System Settings → Privacy & Security, turn on Accessibility (what you point at) and Screen Recording (pictures).' },
        { title: 'Press ⌥⇧A', body: 'Click anything on your screen and ask about it. ⌥⇧C comments, and in a localhost page has the code changed.' },
      ] },
      { label: 'Chrome', steps: [
        { title: 'Get the code', cmd: 'git clone https://github.com/dobrinov/tweak' },
        { title: 'Start the bridge', cmd: 'cd tweak && npm install && npm run bridge', body: 'Not needed while the Mac app is open.' },
        { title: 'Load the extension', body: 'In chrome://extensions turn on Developer mode, click Load unpacked and pick the extension folder. The welcome page takes it from there.' },
      ] },
    ],
  },
  more: moreTools('tweak'),
};
