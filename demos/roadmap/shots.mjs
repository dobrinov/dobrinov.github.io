// What the film on /tools/roadmap/ shows: Roadmap's own app (build.mjs makes it from a checkout of roadmap next to
// this repository) with a made-up plan, in the states the film needs.
//   node demos/roadmap/build.mjs && node ../landingpage/bin/landing.mjs capture demos/roadmap/shots.mjs
// Run it again when Roadmap's look changes.

// ----- The plan: Example Inc., an online grocer -----
const HEAD = `plan "Faster checkout"
range Nov 2026 .. Apr 2027
brand name "Example Inc."
rule buffer 2w before ga

process "Spike → Build → Beta → GA"
phase spike     "Spike"          blue    dashed   optional
phase build     "Build"          blue    solid    required
phase wait      "External wait"  indigo  hatched  optional anywhere
phase beta      "Beta"           green   solid    optional
phase ga        "GA"             green   milestone required
`;
const DRAFT = `${HEAD}
# Pay in one tap
## Apple Pay
> Pay with a glance, without typing a card number.
build     Nov 2 .. Nov 27     pay-build
wait      Nov 30 .. Dec 18    apple-review   "Apple’s review"  by Apple  after pay-build
beta      Dec 21 .. Jan 8     pay-beta       after apple-review
ga        Jan 25              pay-ga         after pay-beta

## One-tap reorder
> Last week’s basket again, in one tap.
spike     Nov 9 .. Nov 27     reorder-spike
build     Nov 30 .. Jan 22    reorder-build  after reorder-spike
ga        Feb 8               reorder-ga     after reorder-build

# Grow the weekly shop
## Family accounts
> One basket the whole family fills.
spike     Nov 16 .. Dec 4     family-spike
build     Dec 7 .. Feb 12     family-build   after family-spike
beta      Feb 15 .. Mar 5     family-beta    after family-build
ga        Apr 5               family-ga      after family-beta

# Undecided
## Loyalty points  maybe Mar .. Apr 2027
`;
// Five weeks later: some of it is done, and the launch of Apple Pay is agreed.
const swap = (text, pairs) => pairs.reduce((t, [from, to]) => { if (!t.includes(from)) throw new Error(`the plan has no "${from}"`); return t.replace(from, to); }, text);
const NOW = swap(DRAFT, [['pay-build\n', 'pay-build  done\n'], ['pay-ga         after pay-beta', 'pay-ga         after pay-beta  fixed'], ['reorder-spike\nbuild', 'reorder-spike  done\nbuild'], ['family-spike\nbuild', 'family-spike  done\nbuild']]);
const APPLE = [['wait      Nov 30 .. Dec 18 ', 'wait      Nov 30 .. Jan 1 '], ['beta      Dec 21 .. Jan 8 ', 'beta      Jan 4 .. Jan 22 ']];
// The beta of Family accounts was dragged a week later, so it stays there from then on.
const MOVED = swap(NOW, [['beta      Feb 15 .. Mar 5 ', 'beta      Feb 22 .. Mar 12 ']]);
const LATE = swap(MOVED, APPLE);
const SHORTER = [['beta      Jan 4 .. Jan 22 ', 'beta      Jan 4 .. Jan 11 ']];
const FIXED = swap(LATE, SHORTER);
const OPTIONS = [
  { title: 'Shorten the beta to one week', outcome: 'GA stays on Jan 25', summary: 'The beta runs Jan 4 to Jan 11, which leaves the two weeks your rule asks for', change: SHORTER, recommended: true },
  { title: 'Move GA to Feb 8', outcome: 'The full beta stays', summary: 'Jan 25 is agreed with stakeholders, so they would have to agree again', change: [['ga        Jan 25 ', 'ga        Feb 8 ']] },
];
const REPORTED = `${FIXED}
// Work log. Delete a line to take it out.
note delivered on Dec 9 2026 about one-tap-reorder as "One-tap reorder" "Reorder works end to end in the test shop"
note delivered on Dec 10 2026 about family-accounts as "Family accounts" "Invites by link are built"
note waiting on Dec 8 2026 about apple-pay as "Apple Pay" "Apple’s review takes two more weeks" doing "The beta is one week instead of three, so GA stays on Jan 25"
note decided on Dec 11 2026 about family-accounts as "Family accounts" "Up to six people in a family"
posted on Dec 14 2026 week Dec 7 2026 "Apple Pay still launches on Jan 25" area pay-in-one-tap watch "Apple’s review ends Jan 1; the beta is shorter" area grow-the-weekly-shop on-track
`;
// The other teams, for the company view: Accounts is late, and Family accounts waits on it.
const TEAM = (title, body) => HEAD.replace('Faster checkout', title) + body;
const NEEDS = swap(REPORTED, [['family-beta    after family-build', 'family-beta    after family-build accounts:login-ga']]);
const ACCOUNTS = TEAM('Accounts', `
# One login everywhere
## Shared sign-in
spike     Nov 2 .. Nov 20     login-spike   done
build     Nov 23 .. Jan 15    login-build   after login-spike
ga        Feb 1               login-ga      after login-build
`);
const DELIVERY = TEAM('Delivery', `
# Every slot on time
## Slot planner
spike     Nov 2 .. Nov 27     slot-spike    done
build     Nov 30 .. Feb 5     slot-build    after slot-spike
beta      Feb 8 .. Feb 26     slot-beta     after slot-build
ga        Mar 15              slot-ga       after slot-beta
`);
const SLIPPED = swap(ACCOUNTS, [['build     Nov 23 .. Jan 15 ', 'build     Nov 23 .. Feb 12 '], ['ga        Feb 1 ', 'ga        Mar 1 ']]);
const COMPANY = `space "Example Inc."
range Nov 2026 .. Apr 2027

team accounts  accounts.roadmap  "Accounts"
team checkout  checkout.roadmap  "Checkout"
team delivery  delivery.roadmap  "Delivery"
`;
const TOLD = 'Apple needs two more weeks';
const NOTE = 'Faster checkout: Apple Pay in January after Apple’s review, one-tap reorder, then family accounts in April. Loyalty points, maybe';

const before = (d) => {
  const now = new Date(...d.today, 10, 20).getTime(), Real = Date;
  window.Date = class extends Real { constructor(...a) { super(...(a.length ? a : [now])); } static now() { return now; } };
  window.demo = d;
  localStorage.clear();
  localStorage.setItem('gantt:files', JSON.stringify(d.files || {})); localStorage.setItem('gantt:seeded', '{}');
  for (const k of ['gantt:calm-colours', 'gantt:work-release-colours']) localStorage.setItem(k, '1');
  if (d.open) { localStorage.setItem('gantt:last', d.open); localStorage.setItem('roadmap.view:' + d.open, JSON.stringify({ zoom: 'month', collapsed: {}, collapseByDefault: false, ...d.view })); }
};
// What a person does in the page, in words: click a button by its text, type into a field, wait.
const after = async (d) => {
  document.body.classList.add('desktop', 'mac');
  const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  await wait(450);
  for (const [what, a, b] of d.do || []) {
    if (what === 'click') { const el = [...document.querySelectorAll(a)].find((n) => !b || n.textContent.trim().includes(b)); if (!el) throw new Error(`nothing to click: ${a} ${b || ''}`); el.click(); }
    if (what === 'type') { const el = document.querySelector(a); Object.getOwnPropertyDescriptor(el.constructor.prototype, 'value').set.call(el, b); el.dispatchEvent(new Event('input', { bubbles: true })); }
    if (what === 'blur') document.activeElement?.blur();
    if (what === 'left') for (const n of document.querySelectorAll('*')) if (n.scrollLeft) n.scrollLeft = 0;
    if (what === 'key') (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keydown', { key: a, bubbles: true }));
    if (what === 'drag') {
      const el = [...document.querySelectorAll(a)][b[0]], r = el.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
      const fire = (on, type, dx) => on.dispatchEvent(new PointerEvent(type, { bubbles: true, clientX: x + dx, clientY: y, button: 0, buttons: 1, pointerId: 1 }));
      fire(el, 'pointerdown', 0); for (let i = 1; i <= 6; i++) { fire(window, 'pointermove', b[1] * i / 6); await wait(20); }
      if (b[2] !== 'hold') fire(window, 'pointerup', b[1]);
    }
    await wait(what === 'wait' ? a : 250);
  }
};
const START = [2026, 10, 2], TODAY = [2026, 11, 8], MONDAY = [2026, 11, 14];
const plan = (text, todo = [], x = {}) => ({ data: { files: { 'checkout.roadmap': text }, open: 'checkout.roadmap', today: TODAY, do: todo, ...x } });
const company = (accounts, todo = []) => ({ data: { files: { 'checkout.roadmap': NEEDS, 'accounts.roadmap': accounts, 'delivery.roadmap': DELIVERY, 'company.planspace': COMPANY }, open: 'company.planspace', today: MONDAY, do: todo } });
const PRESENT = [['click', '[aria-label=More]'], ['click', 'button', 'Present']];
const WHY = 'Testing needs one more week';
const ask = [['type', '#ask-input', TOLD], ['click', '.askbar .send']];

export default {
  serve: './_site', out: '../../public/tools/roadmap/roadmap.shots.js',
  defaults: { page: 'index.html', size: [1180, 690], before, after, wait: 400 },
  shots: {
    welcome: { data: { today: START } },
    noted: { data: { today: START, do: [['type', '.composer textarea', NOTE]] } },
    setup: { data: { today: START, do: [['type', '.composer textarea', NOTE], ['click', '.composer button', 'Draft']] } },
    drafting: { data: { today: START, claude: { saying: 'Adding Apple’s review before the beta…' }, do: [['type', '.composer textarea', NOTE], ['click', '.composer button', 'Draft'], ['click', '.modal-foot .primary']] } },
    drafted: { data: { today: START, claude: { text: DRAFT }, do: [['type', '.composer textarea', NOTE], ['click', '.composer button', 'Draft'], ['click', '.modal-foot .primary'], ['wait', 600], ['click', 'button', 'Expand all']] } },
    now: plan(NOW),
    moved: plan(MOVED),
    asking: plan(MOVED, ask, { claude: { saying: 'Moving what waits on Apple…' } }),
    asked: plan(MOVED, ask, { claude: { summary: 'Apple’s review ends Jan 1, and the beta moves with it', change: APPLE } }),
    late: plan(LATE),
    health: plan(LATE, [['click', '.topbar button', 'to look at']]),
    options: plan(LATE, [['click', '.topbar button', 'to look at'], ['click', '.issue-card button', 'Find options']], { claude: { options: OPTIONS } }),
    chosen: plan(LATE, [['click', '.topbar button', 'to look at'], ['click', '.issue-card button', 'Find options'], ['click', '.opt']], { claude: { options: OPTIONS } }),
    fixed: plan(FIXED),
    management: plan(FIXED, [['click', 'button', 'Management']]),
    reports: plan(REPORTED, [['click', '.topbar button', 'Reports']], { today: MONDAY }),
    report: plan(REPORTED, [['click', '.topbar button', 'Reports'], ['wait', 300], ['click', '.page button', 'Latest'], ['wait', 300], ['blur']], { today: MONDAY }),
    dragged: plan(NOW, [['drag', '[data-drag=family-beta]', [0, 35]], ['click', '.phase-card .close-btn'], ['wait', 200], ['left']]),
    logged: plan(NOW, [['drag', '[data-drag=family-beta]', [0, 35]], ['click', '.phase-card .close-btn'], ['type', '.log-ask-reason', WHY], ['click', '.log-ask .primary'], ['wait', 200], ['left']]),
    presenting: plan(REPORTED, [...PRESENT, ['click', 'button', 'Leadership']], { today: MONDAY }),
    'slide-one': plan(REPORTED, [...PRESENT, ['click', 'button', 'Leadership'], ['click', 'button', 'Start presenting'], ['wait', 400]], { today: MONDAY }),
    'slide-two': plan(REPORTED, [...PRESENT, ['click', 'button', 'Leadership'], ['click', 'button', 'Start presenting'], ['wait', 400], ['key', 'ArrowRight'], ['wait', 400]], { today: MONDAY }),
    'slide-chart': plan(REPORTED, [...PRESENT, ['click', 'button', 'Start presenting'], ['wait', 400], ['key', 'ArrowRight'], ['key', 'ArrowRight'], ['wait', 500]], { today: MONDAY }),
    company: company(ACCOUNTS),
    slipped: company(SLIPPED),
    clash: company(SLIPPED, [['click', '.topbar button', 'to look at'], ['wait', 300]]),
  },
};
