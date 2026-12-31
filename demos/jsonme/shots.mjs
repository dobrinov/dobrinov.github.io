// What the film on /tools/jsonme/ shows: {me}'s own pages, built by build.sh with its made-up John Doe.
import { steps } from '../steps.mjs';

const on = (page, list = []) => ({ page: `${page}index.html`, data: { do: [['wait', 700], ...list] } });
export default {
  serve: './_site',
  out: '../../public/tools/jsonme/jsonme.shots.js',
  defaults: { size: [1240, 760], after: steps, wait: 400, before: () => { Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} } }); }, drop: ['script[src*="d.js"]'] },
  shots: {
    write: on('write/'),
    copied: on('write/', [['click', '.step-card button', 'Copy the prompt']]),
    paste: on('write/', [['scroll', '.step-card:nth-of-type(2)']]),
    pasted: on('write/', [['click', 'button', 'Load an example'], ['wait', 900], ['scroll', '.step-card:nth-of-type(2)']]),
    cv: on('cv/'),
    expertise: on('cv/', [['scroll', '#expertise']]),
    proof: on('cv/', [['click', 'details.skill summary', 'Strangling'], ['click', 'details.skill summary', 'Migrations with'], ['scroll', '#expertise']]),
    stories: on('cv/', [['scroll', '#signature']]),
    story: on('cv/', [['click', 'a.card'], ['wait', 700]]),
    career: on('cv/', [['scroll', '#career']]),
    ask: on('cv/', [['click', 'button.ask'], ['wait', 300]]),
    tools: on('cv/tools/'),
    blog: on('cv/blog/'),
  },
};
