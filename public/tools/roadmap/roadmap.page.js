import { moreTools, SITE, PROBLEMS } from '../_tools/tools.js';
import film from './roadmap.film.js';

const REPO = 'https://github.com/dobrinov/roadmap';
const RELEASES = REPO + '/releases/latest';

export default {
  site: SITE,
  updated: true,
  problem: PROBLEMS.roadmap,
  name: 'Roadmap',
  icon: './icon.svg',
  accent: 'blue',
  repo: REPO,
  footer: 'Roadmap · Gantt chart software for Mac and Windows',
  film,
  everything: {
    title: 'Everything it does',
    lede: 'The film shows most of it.',
    groups: [
      { title: 'Plan', items: [
        { title: 'Start from a sentence', at: 'start', body: 'Describe what you’re planning and Claude Code drafts it. Or start blank.' },
        { title: 'One line per initiative', body: 'Its spike, build, waits, beta and launch side by side. Work that runs in parallel gets a line of its own.' },
        { title: 'Your process', body: 'Pick the phases your team works in, or define your own, required or optional.' },
        { title: 'Goals and agreed dates', body: 'A dashed diamond can still move. A solid one is agreed, and Claude never moves it unless you ask.' },
        { title: 'Work that takes a range', body: 'Say 6 to 8 weeks: the bar shows the likely end and a faint tail to the latest.' },
        { title: 'Undecided ideas', body: 'Kept in the plan, with or without a rough window, until you decide.' },
      ] },
      { title: 'Change', items: [
        { title: 'Drag to move', at: 'change', body: 'A bar, its end, or the seam between two. Double-click a name to rename it.' },
        { title: 'Say what changed', keys: '/', at: 'change', body: 'Claude shows what would move on the chart. You apply it or discard it.' },
        { title: 'Date log', at: 'change', body: 'What moved, when and why. Copy a day of it as text or a picture.' },
        { title: 'History', body: 'Every change is a revision with who and why. Go back to any of them.' },
      ] },
      { title: 'Problems', items: [
        { title: 'Plan health', at: 'problems', body: 'Late work, dates that clash and broken rules, the most serious first.' },
        { title: 'Ways to fix it', at: 'problems', body: 'Claude suggests two or three. Look at each on the chart before you apply it.' },
        { title: 'Snooze', body: 'Put a problem aside until a day, with the reason, when nothing can be done yet.' },
        { title: 'Release freezes', body: 'Mark the days nothing ships. A launch inside them is flagged.' },
      ] },
      { title: 'Tell people', items: [
        { title: 'Weekly report', at: 'show', body: 'A traffic light for each goal, what was done and what’s in the way. Review it, post it, share it to Slack.' },
        { title: 'Slides', keys: 'P', at: 'show', body: 'Made for the team, R&D, leadership or customers, with your logo and colours.' },
        { title: 'Views for each audience', body: 'Every phase by week for the team, or what shipped and what’s next for everyone else.' },
        { title: 'Company view', at: 'teams', body: 'Several team plans on one chart, with the links between teams checked.' },
        { title: 'Export', body: 'Interactive HTML, a chart to embed, SVG or PNG.' },
        { title: 'Plain files', body: 'One line for each piece of work. Keep plans in a shared folder or in git.' },
      ] },
    ],
  },
  install: {
    cta: 'Download',
    title: 'Your next plan is two clicks away.',
    body: 'A normal installer for Mac and Windows. No terminal, no setup.',
    links: [{ label: 'Source on GitHub', href: REPO, icon: 'github' }, { label: 'More tools', href: '../' }],
    note: 'Plans are ordinary files. Keep them in a shared drive or a git repository and everyone sees the same thing.',
    platforms: [
      { label: 'Mac', match: 'mac', steps: [
        { title: 'Download Roadmap', body: 'The .dmg for Mac, from the latest release.', link: { label: 'Download for Mac', href: RELEASES } },
        { title: 'Open the installer', body: 'Drag Roadmap to Applications. It isn’t signed yet: open it once, then choose Open Anyway in System Settings › Privacy & Security.' },
        { title: 'Start a plan', body: 'Choose New plan and describe it in a sentence, or double-click any .roadmap file.' },
        { title: 'Turn on Claude', body: 'Install Claude Code and sign in with your Claude account. Roadmap uses it to draft and update your plans.' },
      ] },
      { label: 'Windows', match: 'windows', steps: [
        { title: 'Download Roadmap', body: 'The .exe for Windows, from the latest release.', link: { label: 'Download for Windows', href: RELEASES } },
        { title: 'Run the installer', body: 'Run the .exe. It isn’t signed yet: choose More info › Run anyway.' },
        { title: 'Start a plan', body: 'Choose New plan and describe it in a sentence, or double-click any .roadmap file.' },
        { title: 'Turn on Claude', body: 'Install Claude Code and sign in with your Claude account. Roadmap uses it to draft and update your plans.' },
      ] },
    ],
  },
  more: moreTools('roadmap'),
};
