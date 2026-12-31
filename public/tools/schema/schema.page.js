import { moreTools, SITE, PROBLEMS } from '../_tools/tools.js';
import film from './schema.film.js';

const REPO = 'https://github.com/dobrinov/schema';
const HOME = 'https://dobrinov.github.io/schema/';
const BREW = 'brew install dobrinov/tap/schema';

export default {
  site: SITE,
  updated: true,
  problem: PROBLEMS.schema,
  name: 'schema',
  icon: './favicon.svg',
  accent: 'teal',
  repo: REPO,
  footer: 'schema · MIT licensed · Rust and WebAssembly',
  film,
  everything: {
    title: 'Everything it does',
    lede: 'The film shows most of it.',
    groups: [
      { title: 'Look', items: [
        { title: 'Any schema file', body: 'Postgres structure.sql, MySQL dumps, SQLite schemas and Rails schema.rb.' },
        { title: 'Just the tables you need', at: 'look', body: 'Type a name to see a table and its neighbours, one or more steps away.' },
        { title: 'Less noise', body: 'Hide columns such as *_at everywhere, or show keys only.' },
        { title: 'Five layouts', keys: '1 2 3 4 5', body: 'Layered, force, grid, circle and radial. Drag any table where you want it.' },
        { title: 'Groups', body: 'By schema, by name, or picked by hand and given a colour.' },
        { title: 'Search', keys: '/', body: 'Every table and column.' },
      ] },
      { title: 'Compare', items: [
        { title: 'Any two versions', at: 'compare', body: 'Branches, commits, tags, what is staged, or two files without git.' },
        { title: 'History of the file', body: 'Click a commit to see what it changed.' },
        { title: 'Neighbours of the changes', keys: '[ ]', at: 'compare', body: 'Add or remove the tables around what changed.' },
        { title: 'Enums', body: 'Values added and removed, linked to every column that uses them.' },
        { title: 'It keeps up', body: 'The diagram updates when the file, the staged changes or the branch does.' },
      ] },
      { title: 'Plan', items: [
        { title: 'Comments', keys: 'C', at: 'ask', body: 'Pin a note to a table or a column, and copy it for Claude with the definition.' },
        { title: 'Design on top of what you have', at: 'design', body: 'Sketch tables, columns, keys and indexes, and see them as a diff.' },
        { title: 'Hand it to an agent', at: 'design', body: 'One button copies the whole spec. schema design check says whether the migration matches it.' },
        { title: 'Skills for Claude Code', body: 'It can open diagrams, review migrations and answer questions about your tables.' },
      ] },
      { title: 'Share', items: [
        { title: 'Pictures and pages', at: 'share', body: 'SVG, PNG, or one HTML file that opens anywhere.' },
        { title: 'Text for a pull request', at: 'share', body: 'The changes as Markdown, from the viewer or with schema diff.' },
        { title: 'In your own docs', body: 'One script tag puts a live diagram on any page.' },
        { title: 'Saved views', body: 'Keep the ones you use in .schema.json, for everyone on the project.' },
        { title: 'Nothing is uploaded', body: 'It all runs on your computer.' },
      ] },
    ],
  },
  install: {
    cta: 'Install',
    title: 'One command, and your schema is a picture.',
    body: 'Install it with Homebrew on macOS or Linux, grab a binary for Windows, or try it in your browser first. Nothing is uploaded: the files never leave your machine.',
    links: [
      { label: 'Open the playground', href: HOME + 'app/', icon: 'arrow' },
      { label: 'Source on GitHub', href: REPO, icon: 'github' },
      { label: 'Examples', href: HOME + 'examples/' },
    ],
    note: 'Everything git-related needs git on your PATH.',
    steps: [
      { title: 'Install', cmd: BREW, body: 'On macOS or Linux. Later, schema update. On Windows, put a release binary on your PATH.', link: { label: 'Binaries · macOS · Linux · Windows', href: REPO + '/releases/latest' } },
      { title: 'Run it in your app', cmd: 'schema', body: 'In a repository with a structure.sql or schema.rb. Your browser opens on the diagram.' },
      { title: 'Teach your agent', cmd: 'schema skills install', body: 'Adds /schema-view, /schema-diff, /schema-inspect, /schema-embed and /schema-design for Claude Code.' },
    ],
  },
  more: moreTools('schema'),
};
