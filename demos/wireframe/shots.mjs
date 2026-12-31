// What the film on /tools/wireframe/ shows: Wireframe's own example prototype and its toolbar. project.sh runs them and says
// how to run this. Every state is saved twice: the prototype, and (name + "-ui") what Wireframe draws over it.
import { steps } from '../steps.mjs';

const before = (d) => {
  const at = new Date(2026, 10, 21, 10, 20).getTime(), Real = Date;
  window.Date = class extends Real { constructor(...a) { super(...(a.length ? a : [at])); } static now() { return at; } };
  if (window.top !== window) return;
  if (!sessionStorage.getItem('begun')) { sessionStorage.setItem('begun', '1'); localStorage.setItem('wf:expense-approvals:user', d.as); }
  const real = window.fetch, answer = (v) => Promise.resolve(new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } }));
  const agent = { watching: true, headless: false, queued: 0, working: 0, run: null, lastRun: null, headlessAt: null, listener: { label: 'Claude Code' }, ...d.agent };
  window.fetch = (url, o) => {
    const path = new URL(url, location.href).pathname;
    if (path === '/_wf/api/comments') return answer(d.comments || []);
    if (path === '/_wf/api/agent') return answer(agent);
    if (path === '/_wf/api/update') return answer({ current: '0.5.8', available: false, changelog: [] });
    return real(url, o);
  };
  window.EventSource = class extends EventTarget { constructor() { super(); setTimeout(() => this.dispatchEvent(new MessageEvent('agent', { data: JSON.stringify(agent) })), 150); } close() {} };
};
const T = (m, s = 0) => new Date(2026, 10, 21, 10, m, s).toISOString();
const ASK = 'Show how long each one has been waiting';
const ALEX = { id: 'approver', name: 'Alex Reyes', role: 'Manager · Sales' };
const SPOT = { selector: '#table thead tr > th:nth-of-type(4)', text: 'Date', tag: 'th', x: .4, y: .5 };
const comment = (x) => ({ id: 1, body: ASK, screen: '/approvals.html', title: 'Approvals · Ledgerline', anchor: SPOT, viewport: '1180x720', as: ALEX, sendToAgent: true, replies: [], createdAt: T(18), updatedAt: T(18), ...x });
const run = { kind: 'session', ids: [1], startedAt: T(19, 40), where: { label: 'Claude Code' }, steps: [{ at: T(19, 40), text: 'Handed to Claude Code' }, { at: T(19, 46), text: 'Reading approvals.html' }, { at: T(19, 55), text: 'Adding a Waiting column' }] };
const ui = 'wf-harness >>> ';
const OLD = 'http://localhost:5521', NEW = 'http://localhost:5522';
const FILL = [['click', '.wf-x-opt', 'Cab Co.'], ['wait', 200], ['type', '[name=amount]', '24.50'], ['blur']];
const states = {
  dash: { page: `${OLD}/`, as: 'power' },
  mine: { page: `${OLD}/expenses.html`, as: 'submitter' },
  form: { page: `${OLD}/expenses.html`, as: 'submitter', do: [['click', 'button', 'New expense']] },
  filled: { page: `${OLD}/expenses.html`, as: 'submitter', do: [['click', 'button', 'New expense'], ...FILL] },
  sent: { page: `${OLD}/expenses.html`, as: 'submitter', do: [['click', 'button', 'New expense'], ...FILL, ['click', 'button', 'Submit for approval'], ['wait', 300]] },
  users: { page: `${OLD}/`, as: 'power', do: [['click', `${ui}.user`]] },
  empty: { page: `${OLD}/`, as: 'empty' },
  'users-two': { page: `${OLD}/`, as: 'empty', do: [['click', `${ui}.user`]] },
  ended: { page: `${OLD}/`, as: 'trial-expired' },
  queue: { page: `${OLD}/approvals.html`, as: 'approver' },
  pick: { page: `${OLD}/approvals.html`, as: 'approver', do: [['click', `${ui}[data-a=comment]`]] },
  note: { page: `${OLD}/approvals.html`, as: 'approver', do: [['click', `${ui}[data-a=comment]`], ['click', '#table thead th', 'Date']] },
  working: { page: `${OLD}/approvals.html`, as: 'approver', comments: [comment({ status: 'working' })], agent: { working: 1, run }, do: [['click', `${ui}.pin`]] },
  done: { page: `${NEW}/approvals.html`, as: 'approver', comments: [comment({ status: 'resolved', replies: [{ by: 'agent', name: 'Agent', body: 'Added a Waiting column. The oldest come first.', at: T(20) }], agentRuns: [{ ...run, endedAt: T(20, 8), label: 'Claude Code' }] })] },
  threads: { page: `${NEW}/approvals.html`, as: 'approver', comments: [comment({ status: 'resolved', replies: [{ by: 'agent', name: 'Agent', body: 'Added a Waiting column. The oldest come first.', at: T(20) }], agentRuns: [{ ...run, endedAt: T(20, 8), label: 'Claude Code' }] })], do: [['click', `${ui}[data-a=panel]`]] },
};
// Everything Wireframe draws, in one box, so it can be saved as one screen.
const wrap = ['js', "const r = document.querySelector('wf-harness').shadowRoot, box = document.createElement('div'); box.id = 'all'; box.append(...[...r.children].filter((n) => n.tagName !== 'STYLE')); r.append(box);"];
const shot = ({ page, do: list = [], ...data }, more = []) => ({ page, data: { ...data, do: [['wait', 700], ...list, ['wait', 400], ...more] } });

export default {
  out: '../../public/tools/wireframe/wireframe.shots.js',
  defaults: { size: [1180, 720], before, after: steps, wait: 300 },
  shots: Object.fromEntries(Object.entries(states).flatMap(([name, s]) => [[name, shot(s)], [`${name}-ui`, { ...shot(s, [wrap]), root: 'wf-harness >>> #all' }]])),
};
