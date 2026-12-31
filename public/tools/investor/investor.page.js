import { moreTools, SITE, PROBLEMS } from '../_tools/tools.js';
import film from './investor.film.js';

const REPO = 'https://github.com/dobrinov/investor';
const APP = 'https://dobrinov.github.io/investor/app/';
const RELEASES = REPO + '/releases/latest';

export default {
  site: SITE,
  updated: true,
  problem: PROBLEMS.investor,
  name: 'Investor',
  icon: './favicon.svg',
  accent: 'green',
  repo: REPO,
  footer: 'Investor · Apache 2.0 licensed · Not financial or tax advice.',
  film,
  everything: {
    title: 'Everything it does',
    lede: 'The film shows most of it, with a made-up portfolio.',
    groups: [
      { title: 'What you own', items: [
        { title: 'Overview', at: 'see', body: 'Stocks and funds, bank accounts, gold and silver, crypto, private stakes and debts, in five currencies.' },
        { title: 'Portfolio map', at: 'see', body: 'Every holding as a tile the size of its value, coloured by gain, by kind or by how it fits today.' },
        { title: 'Import statements', body: 'From Interactive Brokers and Revolut. Rows it doesn’t recognise are listed, never dropped.' },
        { title: 'General ledger', body: 'Double-entry books: every trade, dividend, fee and tax is an entry that balances.' },
      ] },
      { title: 'What you plan', items: [
        { title: 'Plan an investment', at: 'rehearse', body: 'A series of trades to tick off as you place them.' },
        { title: 'Rehearse a trade', at: 'rehearse', body: 'Cash, costs, holdings, your emergency fund and your next 20 years, before you record anything.' },
        { title: 'Goals', at: 'ahead', body: 'An emergency fund, a house deposit, retirement: each with its chance of being reached.' },
        { title: 'Projections', at: 'ahead', body: 'A range of outcomes, in today’s money. Try weaker markets, a lump sum or a monthly amount.' },
      ] },
      { title: 'What it’s worth doing', items: [
        { title: 'Positioning', body: 'How your mix sits against today’s economy, and simulations of changes to it.' },
        { title: 'Outlook with Claude', body: 'In the desktop app, Claude Code writes an outlook with scenarios and how likely each is.' },
        { title: 'Tax by country', at: 'tax', body: 'What to declare, sale by sale, for 13 countries. The rules are drafts: check the figures before you file.' },
      ] },
      { title: 'How it’s kept', items: [
        { title: 'One encrypted file', at: 'yours', body: 'No account, no server, no tracking. Only your password opens it, and nobody can reset it.' },
        { title: 'An AI assistant, if you want one', body: 'A model on your own computer, or your own key. Every change waits for your approval.' },
        { title: 'From Claude Code and others', body: 'The desktop app lets your AI tool read the open file, over MCP.' },
        { title: '12 languages', body: 'From Bulgarian to Ukrainian.' },
      ] },
    ],
  },
  install: {
    cta: 'Get Investor',
    title: 'On your computer, or in the browser.',
    body: 'Open it in the browser with nothing to install, or download the desktop app. It updates itself when a new version is out.',
    links: [
      { label: 'Open the app', href: APP, icon: 'arrow' },
      { label: 'Try the example', href: APP + '#example' },
      { label: 'Source on GitHub', href: REPO, icon: 'github' },
    ],
    note: 'Apache 2.0 licensed · Not financial or tax advice.',
    platforms: [
      { label: 'Browser', steps: [
        { title: 'Open the app', body: 'Nothing to install. It works offline too.', link: { label: 'Open the app', href: APP } },
        { title: 'Create your file', body: 'Pick a password. It never leaves your computer, and nobody can reset it for you.' },
        { title: 'Import a statement', body: 'From IBKR or Revolut. Or try the example portfolio first.' },
      ] },
      { label: 'macOS', match: 'mac', steps: [
        { title: 'Download Investor', body: 'Signed by Apple.', link: { label: 'Download', href: RELEASES } },
        { title: 'Create your file', body: 'Pick a password. It never leaves your computer, and nobody can reset it for you.' },
        { title: 'Import a statement', body: 'From IBKR or Revolut. Or try the example portfolio first.' },
      ] },
      { label: 'Windows', match: 'windows', steps: [
        { title: 'Download Investor', body: 'The first start asks: choose More info, then Run anyway.', link: { label: 'Download', href: RELEASES } },
        { title: 'Create your file', body: 'Pick a password. It never leaves your computer, and nobody can reset it for you.' },
        { title: 'Import a statement', body: 'From IBKR or Revolut. Or try the example portfolio first.' },
      ] },
      { label: 'Linux', match: 'linux', steps: [
        { title: 'Download Investor', link: { label: 'Download', href: RELEASES } },
        { title: 'Create your file', body: 'Pick a password. It never leaves your computer, and nobody can reset it for you.' },
        { title: 'Import a statement', body: 'From IBKR or Revolut. Or try the example portfolio first.' },
      ] },
    ],
  },
  more: moreTools('investor'),
};
