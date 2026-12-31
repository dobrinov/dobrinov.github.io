// What the film on /tools/investor/ shows: Investor itself with its own made-up example portfolio. Nothing here is anybody's money.
//   cd ../investor/web && pnpm build && cd - && node ../landingpage/bin/landing.mjs capture demos/investor/shots.mjs
import { steps } from '../steps.mjs';

const go = (list = [], hash = '#example') => ({ page: `app/index.html${hash}`, data: { do: [['wait', 1500], ...list] } });
const open = (name) => [['click', 'nav button', name], ['wait', 900]];
// The example lives in Bulgaria; the UK's rules are in English.
const settled = [['click', 'button', 'Settings'], ['pick', '#residency', 'United Kingdom'], ['wait', 500]];
const FORM = 'main form ', symbol = `${FORM}input[list=known-symbols]`;
const buy = [...settled, ...open('Plan an investment'), ['type', symbol, 'VWCE'], ['wait', 300]];
const units = [['type', `${FORM}label:nth-of-type(1) input[inputmode=decimal]`, '20']];
export default {
  serve: '../../../investor/web/dist',
  out: '../../public/tools/investor/investor.shots.js',
  defaults: { size: [1280, 820], drop: ['.file.example', 'aside button.save'], after: steps, wait: 400 },
  shots: {
    create: go([['click', 'button', 'Create a new file'], ['wait', 500]], ''),
    overview: go(),
    map: go(open('Portfolio map')),
    later: go([...buy, ...units, ['wait', 900], ['scroll', '.preview .card:nth-of-type(6)'], ['wait', 300]]),
    trade: go([...settled, ...open('Plan an investment')]),
    symbol: go(buy), buying: go([...buy, ...units, ['wait', 900]]), effect: go([...buy, ...units, ['wait', 900], ['scroll', 'section.preview'], ['wait', 300]]),
    goals: go(open('Goals')),
    ahead: go(open('Projections')),
    weak: go([...open('Projections'), ['click', 'button', 'Weak markets'], ['wait', 900]]),
    lump: go([...open('Projections'), ['click', 'button', 'Invest a lump sum'], ['wait', 700], ['scroll', '.whatif']]),
    tax: go([...settled, ...open('Tax & reporting')]),
    sales: go([...settled, ...open('Tax & reporting'), ['scroll', 'section.summary']]),
  },
};
