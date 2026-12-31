import { moreTools, SITE, PROBLEMS } from '../_tools/tools.js';
import film from './jsonme.film.js';

const REPO = 'https://github.com/dobrinov/jsonme';
const HOME = 'https://dobrinov.github.io/jsonme/';

export default {
  site: SITE,
  updated: true,
  problem: PROBLEMS.jsonme,
  name: '{me}',
  icon: './icon.svg',
  accent: 'green',
  repo: REPO + '/tree/main/me',
  footer: '{me} · free and open source · a CV and blog in your own repo',
  film,
  everything: {
    title: 'Everything it does',
    lede: 'The film shows most of it.',
    groups: [
      { title: 'On your CV', items: [
        { title: 'Overview first', at: 'read', body: 'A headline and up to four facts on one screen. Readers open the rest if they want it.' },
        { title: 'Expertise, with proof', at: 'read', body: 'Every area needs one line of proof. Engineering sits next to how you work with AI.' },
        { title: 'Signature work', at: 'read', body: 'Up to three stories: the problem, what you did, the outcome and links to the evidence.' },
        { title: 'Career line', at: 'read', body: 'A row for each employer, product and school. Several roles at one employer show as growth.' },
        { title: 'How you use LLMs', body: 'Your own agent finds your habits in the prompts you wrote. They never leave your computer.' },
      ] },
      { title: 'Around it', items: [
        { title: 'Tools', at: 'more', body: 'A page for what you built: the problem and what it does, one at a time.' },
        { title: 'Blog', at: 'more', body: 'Posts are Markdown files. There’s an RSS feed too.' },
        { title: 'Ask your AI about me', at: 'more', body: 'Gives a reader’s AI the right prompt, and a version of your CV written for it.' },
        { title: 'Light and dark', body: 'Follows the reader’s system, or their choice.' },
      ] },
      { title: 'How you make it', items: [
        { title: 'Write it with your AI', at: 'write', body: 'One prompt and your LinkedIn PDF. It asks for the proof and numbers it can’t know.' },
        { title: 'Check it', at: 'write', body: 'The write page says what would make it stronger and shows the CV before you publish.' },
        { title: 'Edit by hand', body: 'me.json builds on JSON Resume, and your editor completes it from the schema.' },
        { title: 'Publish with a push', at: 'publish', body: 'A GitHub Action builds and publishes it. A GitLab CI file is in the template.' },
      ] },
    ],
  },
  install: {
    cta: 'Get started',
    title: 'Your CV, live in about ten minutes.',
    body: 'You need a GitHub account. Your AI writes me.json from your LinkedIn PDF, the write page checks it and previews it, and a push publishes it to your-name.github.io/my-cv.',
    links: [
      { label: 'Write your CV with AI', href: HOME + 'write/', icon: 'arrow' },
      { label: 'See an example CV', href: HOME + 'example/' },
      { label: 'GitHub', href: REPO + '/tree/main/me', icon: 'github' },
    ],
    note: 'On GitLab, the template’s .gitlab-ci.yml publishes to GitLab Pages instead.',
    steps: [
      { title: 'Copy the template', cmd: 'git clone --depth 1 https://github.com/dobrinov/jsonme && cp -R jsonme/me/template my-cv && cd my-cv', body: 'A new folder with a starter me.json, a sample post and the publish workflow.', link: { label: 'The template', href: REPO + '/tree/main/me/template' } },
      { title: 'Write your me.json', body: 'With the prompt on the write page, or by hand: your editor autocompletes it from the schema. Save it over the starter me.json.', link: { label: 'The format', href: REPO + '/tree/main/me#format' } },
      { title: 'Push it to GitHub', cmd: 'git init -b main && git add -A && git commit -m "My CV" && gh repo create my-cv --public --source . --push', body: 'Creates a public repo with your CV in it.' },
      { title: 'Turn on GitHub Pages', cmd: "gh api -X POST 'repos/{owner}/{repo}/pages' -f build_type=workflow", body: 'Or choose GitHub Actions under Settings → Pages. Your CV is live about a minute later. Name the repo your-name.github.io to have it at that address.' },
    ],
  },
  more: moreTools('jsonme'),
};
