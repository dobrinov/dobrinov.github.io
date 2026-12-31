// What the film on /tools/tweak/ shows: Tweak over its practice app. build.mjs makes the pages and says how to run this.
// Every state is saved twice: the page, and (name + "-ui") what Tweak draws over it.
import { steps } from '../steps.mjs';

const before = (d) => {
  const listeners = [], project = d.away ? null : { name: 'fieldnotes', branch: 'spring', folder: '/work/fieldnotes', worktree: false };
  const event = { addListener() {} };
  window.chrome = {
    runtime: {
      id: 'tweak', onMessage: { addListener: (f) => listeners.push(f) },
      sendMessage: async (m) => ({
        getState: () => ({ connected: true, project, noProject: false, comments: (d.comments || []).map((c) => ({ page: location.origin + location.pathname + location.search, ...c })) }),
        pendingAfter: () => [], capture: () => ({ ok: true }), addDraft: () => null,
        captureViewport: async () => ({ ok: true, data: await fetch('../page.png').then((r) => r.blob()).then((b) => new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); })) }),
        saveShot: () => ({ ok: true, folder: 'Desktop', path: '/x', name: m.name.replace(/-\d{4}.*/, '.png') }),
        retouch: () => ({ ok: true, summary: 'New headline.', ops: d.ops || [] }),
      })[m.type]?.() ?? { ok: true },
    },
    storage: { local: { get: async () => ({ sendNow: true, frame: true }), set: async () => {} }, onChanged: event },
  };
  addEventListener('load', () => { const s = document.createElement('script'); s.src = 'tweak.js'; s.onload = () => { if (!d.closed) listeners.forEach((f) => f({ type: 'toggle' })); }; document.body.append(s); });
};
const ui = 'tweak-root >>> ', GRID = '#shop';
const task = (x) => ({ id: 'c_1', text: 'Show the price on every notebook', mode: 'edit', selector: GRID, createdAt: 1, ...x });
const question = (x) => ({ id: 'c_2', text: 'Where does the price come from?', mode: 'ask', selector: '#shop > article:nth-of-type(1)', createdAt: 2, ...x });
const hover = (sel) => ['js', `const el = document.querySelector('${sel}'), b = el.getBoundingClientRect(); el.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX: b.x + ${sel === GRID ? 'b.width / 3 - 1' : '2'}, clientY: b.y + 8 }));`];
const pick = (sel) => ['js', `const el = document.querySelector('${sel}'), b = el.getBoundingClientRect(); const at = { bubbles: true, cancelable: true, clientX: ${sel === GRID ? 'b.x + b.width / 3 - 1' : 'b.x + 20'}, clientY: b.y + 20 }; for (const t of ['mousedown', 'mouseup', 'click']) document.elementFromPoint(at.clientX, at.clientY).dispatchEvent(new MouseEvent(t, at));`];
const bubble = ['click', `${ui}.tb-btn.comment`];
const HEAD = '.hero h1', OPS = [{ action: 'setText', selector: ':scope', value: 'New for spring: three papers.' }];
const SHOOT = [['key', 'r', 'body'], pick(HEAD), ['type', `${ui}.c-text`, 'Say it’s new for spring'], ['click', `${ui}.c-add`], ['wait', 300], ['key', 's', 'body'], ['js', "const c = document.querySelector('tweak-root').shadowRoot.querySelector('.catcher'), b = document.querySelector('main').getBoundingClientRect(); c.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX: b.x + 6, clientY: b.y + 6 }));"]];
// The picture in the card is small: save it small.
const small = ['js', "const i = document.querySelector('tweak-root').shadowRoot.querySelector('.saved img'), c = document.createElement('canvas'); c.width = 640; c.height = Math.round(640 * i.naturalHeight / i.naturalWidth); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); i.src = c.toDataURL('image/webp', .85);"];
const states = {
  plain: { page: 'before/', closed: true },
  shown: { page: 'before/' },
  opening: { page: 'before/', do: [bubble, pick(HEAD), ['type', `${ui}.c-text`, 'Make this about our spring papers']] },
  picking: { page: 'before/', do: [bubble, hover('#shop')] },
  writing: { page: 'before/', do: [bubble, pick(GRID)] },
  working: { page: 'before/', comments: [task({ status: 'working', progress: { text: 'Editing ProductCard.js', step: 3, elapsed: 9 } })], do: [['js', 'window.pin = 1'], ['click', `${ui}.pin`]] },
  done: { page: 'after/', comments: [task({ status: 'done', summary: 'Each card now shows its price from products.json.', files: ['components/ProductCard.js', 'styles.css'] })], do: [['click', `${ui}.pin`]] },
  finished: { page: 'after/', comments: [task({ status: 'done', summary: 'Each card now shows its price from products.json.', files: ['components/ProductCard.js', 'styles.css'] })] },
  asking: { page: 'after/', do: [bubble, pick('#shop > article:nth-of-type(1) h2'), ['click', `${ui}.seg`, 'Ask']] },
  thinking: { page: 'after/', comments: [question({ status: 'working', progress: { text: 'Reading ProductCard.js', step: 2, elapsed: 5 } })], do: [['click', `${ui}.pin`]] },
  answered: { page: 'after/', comments: [question({ status: 'answered', answer: 'From `price` in `data/products.json`, in pence.\n\n`ProductCard.js` divides it by 100 and adds the £.' })], do: [['click', `${ui}.pin`]] },
  after: { page: 'after/' },
  retouching: { page: 'after/', do: [['key', 'r', 'body'], pick(HEAD)] },
  retouched: { page: 'after/', ops: OPS, do: [['key', 'r', 'body'], pick(HEAD), ['type', `${ui}.c-text`, 'Say it’s new for spring'], ['click', `${ui}.c-add`], ['wait', 300]] },
  shooting: { page: 'after/', ops: OPS, do: SHOOT },
  saved: { page: 'after/', ops: OPS, do: [...SHOOT, ['js', "document.querySelector('tweak-root').shadowRoot.querySelector('.catcher').click()"], ['wait', 1200], small] },
};
const wrap = ['js', "const r = document.querySelector('tweak-root').shadowRoot, box = document.createElement('div'); box.id = 'all'; box.append(...[...r.children].filter((n) => n.tagName !== 'STYLE')); r.append(box);"];
const shot = ({ page, do: list = [], ...data }, more = []) => ({ page: `${page}index.html`, data: { ...data, do: [['wait', 500], ...list, ['wait', 200], ...more] } });

export default {
  serve: './_site', out: '../../public/tools/tweak/tweak.shots.js',
  defaults: { size: [1120, 680], before, after: steps, wait: 200 },
  shots: Object.fromEntries(Object.entries(states).flatMap(([name, s]) => [[name, { ...shot(s), drop: ['script'] }], ...(s.closed ? [] : [[`${name}-ui`, { ...shot(s, [wrap]), root: 'tweak-root >>> #all' }]])])),
};
