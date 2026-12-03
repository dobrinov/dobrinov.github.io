// Wireframe's landing page: a tour of a fake Wireframe prototype, made with Landing.
// The screen is the prototype Claude builds from one brief in the old tour (wireframe repo,
// site/page.dc.html): Northbound Airways' seat picker, with the wf toolbar at the bottom, the user
// switcher, comments, the agent at work, threads, the host site it can sit inside, the component
// library and WIREFRAME.md.
import { tour, ui, h, svg } from '../_landing/index.js';

const REPO = 'https://github.com/dobrinov/wireframe';
const LIBRARY = 'https://dobrinov.github.io/wireframe/library/';
const LOGO = '<svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#10141d"/><rect x="12" y="13" width="40" height="9" rx="4.5" fill="#4a6cff"/><rect x="12" y="26" width="13" height="25" rx="4.5" fill="#2a9ba3"/><rect x="29" y="26" width="23" height="25" rx="4.5" fill="#45c75b"/></svg>';
const MARK = '<svg viewBox="12 12 40 40" width="16" height="16" aria-hidden="true"><rect x="12" y="13" width="40" height="9" rx="4.5" fill="#4a6cff"/><rect x="12" y="26" width="13" height="25" rx="4.5" fill="#2a9ba3"/><rect x="29" y="26" width="23" height="25" rx="4.5" fill="#45c75b"/></svg>';
const SPIN = () => h('span', { class: 'wf-spin', 'aria-hidden': 'true' });
const CHECK = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
const BUBBLE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" stroke-linejoin="round"/></svg>';

// ——— The prototype: Northbound's seat picker ———

const ROWS = [10, 11, 12, 13, 14, 15, 16, 17];
const COLS = ['A', 'B', 'C', 'D', 'E', 'F'];
const TAKEN = new Set(['10C', '10D', '11A', '11F', '12F', '13B', '13C', '13E', '14C', '14D', '15A', '15D', '15E', '16B', '16F', '17A', '17C', '17D']);

// ids: only the copy the slides act on gets them (the host page on the Embedded slide has its own copy)
function seatMap(ids) {
  const id = (s) => (ids ? 'wf-s-' + s : undefined);
  const seat = (r, c) => {
    const s = r + c;
    const cls = ['wf-seat', TAKEN.has(s) ? 'is-taken' : r === 12 ? 'is-exit' : r <= 11 ? 'is-leg' : null];
    return h('span', { class: cls.filter(Boolean).join(' '), id: id(s) });
  };
  return h('div', { class: 'wf-map lk-region', id: ids ? 'wf-map' : undefined },
    h('div', { class: 'wf-map-row wf-map-head' }, h('i'), COLS.slice(0, 3).map((c) => h('b', null, c)), h('i'), COLS.slice(3).map((c) => h('b', null, c))),
    ROWS.map((r) => h('div', { class: 'wf-map-row', id: ids && r === 12 ? 'wf-row12' : undefined },
      h('i', null, String(r)), COLS.slice(0, 3).map((c) => seat(r, c)), h('i', null, r === 12 ? 'EXIT' : ''), COLS.slice(3).map((c) => seat(r, c)))),
    h('div', { class: 'wf-legend' },
      h('span', null, h('i', { class: 'wf-seat' }), 'Standard €9'), h('span', null, h('i', { class: 'wf-seat is-leg' }), 'Legroom €24'),
      h('span', null, h('i', { class: 'wf-seat is-exit' }), 'Exit row €30'), h('span', null, h('i', { class: 'wf-seat is-taken' }), 'Taken')));
}

function seatsPage(ids) {
  const id = (n) => (ids ? 'wf-' + n : undefined);
  return h('div', { class: 'wf-page', id: id('seats') },
    h('div', { class: 'wf-head' },
      h('span', { class: 'wf-h1' }, 'Choose your seats'),
      h('span', { class: 'wf-steps' }, h('i', { class: 'is-done' }, svg(CHECK)), 'Flight', h('em'), h('i', { class: 'is-cur' }, '2'), h('b', null, 'Seats'), h('em'), h('i', null, '3'), 'Bags', h('em'), h('i', null, '4'), 'Pay')),
    h('div', { class: 'wf-flight' }, h('b', null, 'LHR → LIS'), h('span', null, 'Thu 14 Mar · 08:40 – 11:15'), h('span', { class: 'wf-dim' }, 'NB 214 · Economy · 2 passengers')),
    h('div', { class: 'wf-cols' },
      h('div', { class: 'wf-card wf-pax lk-region', id: id('pax') },
        h('b', { class: 'wf-card-h' }, 'Passengers'),
        h('div', { class: 'wf-px' }, h('span', { class: 'wf-av' }, 'AR'), h('span', null, 'Alex Reyes'), h('span', { class: 'wf-px-seat', id: id('seat-ar') }, 'Choose a seat')),
        h('div', { class: 'wf-px' }, h('span', { class: 'wf-av' }, 'SO'), h('span', null, 'Sam Okafor'), h('span', { class: 'wf-px-seat', id: id('seat-so') }, 'Choose a seat')),
        h('label', { class: 'wf-safety', id: id('safety'), hidden: ids ? true : null }, h('i', { class: 'wf-box' }), h('span', null, h('b', null, 'Exit row. '), 'I’m over 16 and able to help the crew open the door in an emergency.')),
        h('div', { class: 'wf-total' }, h('span', null, 'Seats total'), h('b', { id: id('total') }, '€0')),
        h('span', { class: 'wf-btn wf-btn-block is-off', id: id('book') }, 'Pick a seat to book')),
      seatMap(ids)));
}

// Alex's booking, done
const bookedPage = () => h('div', { class: 'wf-page wf-done', id: 'wf-booked', hidden: true },
  h('span', { class: 'wf-tag' }, 'BOOKED · REF K7Q2XP'),
  h('span', { class: 'wf-h1' }, 'You’re going to Lisbon.'),
  h('span', { class: 'wf-dim' }, '14A Alex Reyes · 14B Sam Okafor · seats €18'),
  h('span', { class: 'wf-note-line' }, 'Sam gets the trip in his account straight away.'),
  h('span', { class: 'wf-btn' }, 'Change seats'));

// Sam's trips, with the one Alex booked
const trip = (route, when, status, seat, o = {}) => h('div', { class: 'wf-trip' + (o.cls ? ' ' + o.cls : ''), id: o.id },
  h('b', null, route), h('span', null, when), h('span', { class: 'wf-badge' + (o.dash ? ' is-dash' : '') }, status), h('span', { class: 'wf-dim' }, seat));
const tripsPage = () => h('div', { class: 'wf-page', id: 'wf-trips', hidden: true },
  h('div', { class: 'wf-head' }, h('span', { class: 'wf-h1' }, 'My trips')),
  h('div', { class: 'wf-card wf-trips' },
    trip('LHR → LIS', 'Thu 14 Mar · NB 214', 'Booked by Alex', 'Seat 14B', { id: 'wf-trip-new', cls: 'is-new' }),
    trip('LHR → EDI', 'Fri 22 Mar · NB 88', 'Upcoming', 'Seat 4C'),
    trip('LIS → LHR', 'Sat 3 Feb · NB 215', 'Flown', 'Seat 17F'),
    trip('LHR → BCN', 'Mon 15 Jan · NB 402', 'Cancelled · refunded', '', { dash: true })));

// The prototype's frame: Northbound's sidebar and top bar
function proto(ids) {
  const id = (n) => (ids ? 'wf-' + n : undefined);
  return h('div', { class: 'wf-proto', id: id('proto') },
    h('nav', { class: 'wf-side' },
      h('b', { class: 'wf-brand' }, h('i'), 'Northbound'),
      h('span', null, 'Search flights'), h('span', { id: id('nav-trips') }, 'My trips'), h('span', { class: 'is-on', id: id('nav-book') }, 'Booking'), h('span', null, 'Check in')),
    h('div', { class: 'wf-main' },
      h('div', { class: 'wf-top' }, h('span', { class: 'wf-search' }, 'Search bookings'), h('span', { class: 'wf-av', id: id('me') }, 'AR')),
      seatsPage(ids), ids ? bookedPage() : null, ids ? tripsPage() : null));
}

// ——— The wf harness: toolbar, switcher, comments, threads ———

const USERS = [
  ['EN', 'Elif Novak', 'Brand-new account, no trips', 'empty'],
  ['SO', 'Sam Okafor', 'Past and upcoming trips, one cancelled', 'traveller'],
  ['AR', 'Alex Reyes', 'Booking LHR → LIS for himself and Sam', 'booker'],
  ['PW', 'Priya Walsh', 'Every perk on, legroom included', 'gold'],
  ['VR', 'Vik Rao', 'Sees bookings, cannot buy', 'support'],
  ['TM', 'Tomás Meyer', 'Held fare expired, prices changed', 'fare-expired'],
];
const switcher = () => h('div', { class: 'wf-users lk-region', id: 'wf-users', hidden: true },
  h('div', { class: 'wf-users-h' }, h('b', null, 'Sign in as'), h('span', null, '6 seeded users')),
  USERS.map(([ini, name, line, chip]) => h('div', { class: 'wf-u' + (ini === 'AR' ? ' is-cur' : ''), id: 'wf-u-' + ini },
    h('span', { class: 'wf-av' }, ini), h('span', { class: 'wf-u-t' }, h('b', null, name), h('span', null, line)),
    ini === 'AR' ? h('em', { class: 'wf-cur' }, 'current') : null, h('span', { class: 'wf-chip' }, chip))),
  h('div', { class: 'wf-why', id: 'wf-why-tm', hidden: true },
    h('span', { class: 'wf-k' }, 'Booker · fare expired · tomas@demo.wf'),
    h('span', null, 'Added in v3, when fare holds arrived: his held fare expired, so the seats lock until he searches again.'),
    h('span', { class: 'wf-k' }, 'GOOD FOR TESTING'), h('span', null, 'Expired fare alert · Locked seat map')),
  h('div', { class: 'wf-users-f' }, '↑↓ move · ↵ sign in · esc close'));

const toolbar = () => h('div', { class: 'wf-bar lk-region', id: 'wf-bar' },
  h('span', { class: 'wf-bar-mark' }, svg(MARK)),
  h('span', { class: 'wf-bar-user', id: 'wf-bar-user' }, h('span', { class: 'wf-av is-ink', id: 'wf-bar-av' }, 'AR'), h('span', { id: 'wf-bar-who' }, 'Alex · Booker · trip for two'), ' ▾'),
  h('span', { class: 'wf-bar-opt is-on', id: 'wf-browse' }, 'Browse'),
  h('span', { class: 'wf-bar-opt', id: 'wf-comment-btn' }, svg(BUBBLE), 'Comment', h('kbd', null, 'C')),
  h('span', { class: 'wf-bar-opt', id: 'wf-threads-btn' }, 'Threads', h('span', { class: 'wf-count', id: 'wf-threads-count' }, '2'), h('kbd', null, 'T')),
  h('span', { class: 'wf-bar-agent', id: 'wf-agent' }, h('i'), h('span', { id: 'wf-agent-text' }, 'Agent listening')));

const composer = () => h('div', { class: 'wf-pop wf-composer', id: 'wf-composer', hidden: true },
  h('div', { class: 'wf-pop-h' }, h('span', { class: 'wf-chip is-path' }, '/seats.html'), h('span', { class: 'wf-chip is-path' }, 'div.seat-row'), h('span', { class: 'wf-chip is-as' }, 'as Alex · Booker')),
  h('b', null, 'Comment on “12 EXIT”'),
  h('div', { class: 'wf-field', id: 'wf-cmt-text', 'data-placeholder': 'What should change?' }),
  h('label', { class: 'wf-send' }, h('i', { class: 'wf-box is-on' }, svg(CHECK)), h('span', null, h('b', null, 'Send to coding agent'), h('span', null, 'Claude Code on this computer picks it up now'))),
  h('div', { class: 'wf-pop-f' }, h('span', { class: 'wf-dim' }, '⌘↵ to post'), h('span', { class: 'wf-btn' }, 'Cancel'), h('span', { class: 'wf-btn is-ink', id: 'wf-post' }, 'Post and send')));

const PROGRESS = [['10:42:03', 'Reading screens/seats.html'], ['10:42:09', 'Adding an exit-row safety check to row 12'], ['10:42:31', 'Saved screens/seats.html']];
const COMMENT = 'Let me pick an exit row seat after a safety check, instead of blocking the whole row.';
const thread = () => h('div', { class: 'wf-pop wf-thread', id: 'wf-thread', hidden: true },
  h('div', { class: 'wf-pop-h' }, h('b', null, '#3'), h('span', { class: 'wf-status', id: 'wf-th-status' }, 'Waiting for the agent'), h('span', { class: 'wf-chip is-as' }, 'as Alex Reyes · Booker'), h('span', { class: 'wf-chip is-path' }, 'div “12 EXIT”')),
  h('p', null, COMMENT),
  h('div', { class: 'wf-act', id: 'wf-act' },
    h('div', { class: 'wf-act-h' }, SPIN(), h('b', { id: 'wf-act-title' }, 'Claude Code is working on this'), h('span', { class: 'wf-act-t', id: 'wf-act-clock' }, '0:12')),
    h('div', { class: 'wf-act-where' }, h('b', null, 'Claude Code'), ' · /sketch session in ~/Wireframes/airline-booking'),
    h('ol', null, PROGRESS.map(([at, t], k) => h('li', { id: 'wf-p' + k, hidden: true }, h('span', null, at), t)))),
  h('div', { class: 'wf-reply', id: 'wf-reply', hidden: true }, h('b', null, 'Agent'), h('span', null, 'Exit row seats can now be picked. The summary asks for the safety check before you can book.')),
  h('div', { class: 'wf-pop-f' }, h('span', { class: 'wf-btn' }, 'Delete'), h('span', { class: 'wf-btn', id: 'wf-resolve' }, 'Resolve'), h('span', { class: 'wf-btn is-ink' }, 'Reply')));

const th = (n, screen, who, when, text, reply, o = {}) => h('div', { class: 'wf-th', id: o.id },
  h('div', { class: 'wf-th-h' }, h('b', null, '#' + n), h('span', { class: 'wf-dim' }, screen), h('span', { class: 'wf-badge' + (o.open ? ' is-dash' : '') }, o.open ? 'Open' : 'Resolved')),
  h('b', null, who, h('span', { class: 'wf-dim' }, ' · ' + when)), h('span', null, text),
  reply ? h('div', { class: 'wf-th-reply' }, h('b', null, 'Agent'), h('span', null, reply)) : null,
  h('span', { class: 'wf-th-log' }, '▸ Handled by Claude Code · took ' + (o.took || '41s')),
  h('span', { class: 'wf-th-links' }, h('u', { id: o.showId }, 'Show on screen'), h('u', null, 'Reopen')));
const threadsPanel = () => h('div', { class: 'wf-panel lk-region', id: 'wf-threads', hidden: true },
  h('div', { class: 'wf-panel-h' }, h('b', null, 'Threads'), h('span', { class: 'wf-dim' }, '4 total · 1 open')),
  h('div', { class: 'wf-field is-search', id: 'wf-th-search', 'data-placeholder': 'Search comments and replies' }),
  h('div', { class: 'wf-filters' }, h('span', { class: 'is-on' }, 'All · 4'), h('span', null, 'Open · 1'), h('span', null, 'With agent · 0'), h('span', null, 'Resolved · 3'), h('span', null, 'This screen')),
  th(3, '/seats.html', 'Alex Reyes', 'just now', COMMENT, 'Exit row seats can now be picked. The summary asks for the safety check before you can book.', { id: 'wf-th3', showId: 'wf-show3', took: '28s' }),
  th(2, '/seats.html', 'Alex Reyes', '1d ago', 'Show what each seat costs in the summary, not only on hover.', 'The summary now shows each passenger’s seat and the seats total.', { took: '52s' }),
  th(1, '/trips.html', 'Elif Novak', '2d ago', 'Make the empty trips page say what to do first.', 'The empty state now leads with “Search flights”.'),
  th(4, '/seats.html', 'Priya Walsh', '2h ago', '“Included” or “€0” for gold members’ legroom seats?', null, { open: true }));

// ——— Other screens the tour visits ———

// Brief: Claude Code in a terminal
const BUILD = [['◇', 'Planning 6 screens · 4 collections · 6 users'], ['◇', 'Seeding: empty, traveller, booker, gold, support, fare-expired'], ['◇', 'Writing WIREFRAME.md: brief, assumptions, screens'], ['◇', 'Building with the wf library · lint passed'], ['✓', 'Running at http://localhost:4321', 'ok'], ['◇', 'Listening for comments…']];
// The terminal is its own window on the desk, not a page in the browser, so it covers the whole screen.
const terminal = () => h('div', { class: 'wf-term-wrap', id: 'wf-term-wrap', hidden: true },
  ui.terminal({ title: 'Claude Code · ~/Wireframes', id: 'wf-term', class: 'wf-term' }, [
    ui.termInput('', { prompt: '›', id: 'wf-brief' }),
    BUILD.map(([mark, t, tone], k) => ui.termLine(t, { mark, tone: tone || 'muted', id: 'wf-b' + k, hidden: true })),
  ]));

// Embedded: the airline's existing site, mocked, with the new seat picker in an iframe
const hostPage = () => h('div', { class: 'wf-host', id: 'wf-host', hidden: true },
  h('div', { class: 'wf-host-top' }, h('b', null, 'Northbound Airways'), h('span', { class: 'is-on' }, 'Book'), h('span', null, 'Manage booking'), h('span', null, 'Check in'), h('span', null, 'Miles'), h('em', null, 'existing website · mocked')),
  h('div', { class: 'wf-frame lk-region', id: 'wf-frame' }, h('span', { class: 'wf-frame-tag' }, 'iframe · seats.html (the new seat picker)'), h('div', { class: 'wf-frame-in' }, proto(false))),
  h('div', { class: 'wf-log lk-region', id: 'wf-log' },
    h('b', null, 'POSTMESSAGE LOG · HOST ⇄ SEATS.HTML'),
    h('div', null, h('span', null, 'host → app'), 'session { booking: "K7Q2XP", passengers: 2 }'),
    h('div', null, h('span', null, 'app → host'), 'ready { height: 640 }'),
    h('div', { id: 'wf-log-new', hidden: true }, h('span', null, 'app → host'), 'seat:selected { passenger: "AR", seat: "15C", price: 9 }')));

// Library: the wf component gallery
const comp = (name, tag, demo, o = {}) => h('div', { class: 'wf-comp' + (o.on ? ' is-on' : ''), id: o.id }, h('div', { class: 'wf-comp-demo' }, demo), h('div', { class: 'wf-comp-f' }, h('span', null, h('b', null, name), h('span', { class: 'wf-dim' }, tag)), h('span', { class: 'wf-btn is-sm' }, 'Details')));
const libraryPage = () => h('div', { class: 'wf-lib', id: 'wf-lib', hidden: true },
  h('div', { class: 'wf-lib-top' }, svg(MARK), h('b', null, 'Component library'), h('span', { class: 'wf-dim' }, '80 of 80 components'), h('span', { class: 'wf-search is-wide' }, 'Search: table, modal, empty…'), h('u', null, '← Wireframe home')),
  h('div', { class: 'wf-lib-body' },
    h('nav', { class: 'wf-lib-cats' }, h('span', { class: 'wf-k' }, 'CATEGORIES'),
      [['All', 80], ['Layout', 11], ['Content', 6], ['Inputs', 16], ['Navigation', 8], ['Data display', 16], ['Feedback & overlays', 17], ['Prototype overlay', 6]].map(([l, n], k) => h('span', { class: k ? null : 'is-on' }, l, h('em', null, String(n))))),
    h('div', { class: 'wf-lib-grid', id: 'wf-lib-grid' },
      h('b', { class: 'wf-lib-h' }, 'Used in this prototype'),
      comp('Card', 'wf-card', h('div', { class: 'wf-demo-row' }, h('span', { class: 'wf-mini' }, 'Default'), h('span', { class: 'wf-mini is-soft' }, 'Soft'), h('span', { class: 'wf-mini is-flat' }, 'Flat'))),
      comp('Button', 'button · a.wf-btn', h('div', { class: 'wf-demo-row is-wrap' }, h('span', { class: 'wf-btn is-ink is-sm' }, 'Save changes'), h('span', { class: 'wf-btn is-sm' }, 'Cancel'), h('u', null, 'Learn more'), h('span', { class: 'wf-btn is-sm is-off' }, 'Disabled'), h('span', { class: 'wf-btn is-sm is-dash' }, 'Delete ×')), { id: 'wf-comp-btn' }),
      comp('Field', 'wf-field', h('div', { class: 'wf-demo-col' }, h('span', { class: 'wf-k' }, 'Passport number'), h('span', { class: 'wf-field is-err' }, 'X12'), h('span', { class: 'wf-err' }, '× Must be 9 characters'))),
      comp('Steps', 'wf-steps', h('span', { class: 'wf-steps' }, h('i', { class: 'is-done' }, svg(CHECK)), h('em'), h('i', { class: 'is-cur' }, '2'), h('em'), h('i', null, '3'), h('em'), h('i', null, '4'))),
      comp('Badge', 'wf-badge', h('div', { class: 'wf-demo-row is-wrap' }, h('span', { class: 'wf-badge is-ink' }, 'Booked'), h('span', { class: 'wf-badge' }, 'Upcoming'), h('span', { class: 'wf-badge is-dash' }, 'Needs attention'), h('span', { class: 'wf-badge' }, 'Flown'))),
      comp('List', 'wf-list · wf-list-item', h('div', { class: 'wf-demo-col' }, h('span', { class: 'wf-mini is-line' }, 'London → Lisbon · Thu 14 Mar ›'), h('span', { class: 'wf-mini is-line' }, 'Berlin → London · Sun 24 Mar ›')))),
    h('div', { class: 'wf-lib-detail lk-region', id: 'wf-lib-detail' },
      h('span', { class: 'wf-k' }, 'INPUTS'), h('b', { class: 'wf-lib-name' }, 'Button'), h('span', { class: 'wf-chip is-path' }, 'button · a.wf-btn'),
      h('span', null, 'Native buttons styled by variant and size. Use a.wf-btn for links that look like buttons.'),
      h('span', { class: 'wf-k' }, 'LIVE EXAMPLE'),
      h('div', { class: 'wf-demo-row is-wrap wf-live' }, h('span', { class: 'wf-btn is-ink is-sm', id: 'wf-live-btn' }, 'Save changes'), h('span', { class: 'wf-btn is-sm' }, 'Cancel'), h('span', { class: 'wf-btn is-sm is-dash' }, 'Delete ×')),
      h('span', { class: 'wf-k' }, 'ATTRIBUTES & API'),
      h('div', { class: 'wf-attr' }, h('b', null, 'data-variant'), h('span', null, 'primary · ghost · danger (dashed + ×)')),
      h('div', { class: 'wf-attr' }, h('b', null, 'data-size'), h('span', null, 'sm (28) · lg (44); default 36')),
      h('div', { class: 'wf-attr' }, h('b', null, 'disabled'), h('span', null, 'Soft line; pair with data-tip to explain')))));

// Hand-off: WIREFRAME.md
const MD = {
  Rules: ['- **R-1** One seat per passenger.', '- **R-2** Gold members pay nothing for legroom seats.', '- **R-3** Exit row seats need the safety check ticked before booking.', '- **R-4** Support staff and expired fares cannot buy.'],
  Decisions: ['- **D-1** The empty trips page leads with “Search flights”. (comment #1)', '- **D-2** The summary shows each passenger’s seat and the total. (comment #2)', '- **D-3** Exit row seats need a safety check instead of a block. (comment #3)'],
};
const SECTIONS = ['Brief', 'Assumptions', 'Screens', 'Rules', 'Flows', 'Permissions', 'Decisions', 'Data model', 'Seeded users', 'Open questions', 'Changelog'];
const mdLines = (name, hidden) => h('div', { class: 'wf-md-sec', id: 'wf-md-' + name.toLowerCase(), hidden: hidden || null },
  h('b', null, '## ' + name), MD[name].map((l) => h('span', null, l.replace(/\*\*(.+?)\*\*/, '$1'))));
const mdPanel = () => h('div', { class: 'wf-md lk-region', id: 'wf-md', hidden: true },
  h('div', { class: 'wf-md-top' }, h('span', { class: 'wf-dim' }, '~/Wireframes/airline-booking/'), h('b', null, 'WIREFRAME.md')),
  h('div', { class: 'wf-md-body' },
    h('nav', null, SECTIONS.map((s) => h('span', { id: 'wf-mdnav-' + s.toLowerCase().replace(/ /g, '-'), class: s === 'Rules' ? 'is-on' : null }, s))),
    h('div', { class: 'wf-md-text' }, mdLines('Rules'), mdLines('Decisions', true))),
  h('div', { class: 'wf-md-foot', id: 'wf-md-foot' }, h('b', null, 'wf export'), ' turns every screen × user into INVENTORY.md. Then write the spec your way: a plain document, Spec Kit, OpenSpec or your team’s template.'));

// ——— The screen ———

function app() {
  return ui.browser({ url: 'localhost:4321/seats.html', id: 'wf-app', class: 'wf-app' }, [
    h('div', { class: 'wf-stage', id: 'wf-stage' },
      proto(true),
      h('span', { class: 'wf-cmode', id: 'wf-cmode', hidden: true }, 'Click anything to comment · Esc to stop'),
      h('span', { class: 'wf-pin', id: 'wf-pin', hidden: true }, '3'),
      composer(), thread(), threadsPanel(), switcher(), toolbar(),
      hostPage(), libraryPage(), mdPanel()),
  ]);
}
const desk = () => h('div', { class: 'wf-desk' }, app(), terminal());

// The prototype needs about 640px of height (seat map plus the wf toolbar). On a short, wide stage
// (a laptop window) it is laid out wider, so it gets that height when it is scaled to fit.
function screen() {
  const vw = typeof innerWidth === 'number' ? innerWidth : 1440;
  const vh = typeof innerHeight === 'number' ? innerHeight : 900;
  if (vw < 700) return ui.scaled(desk(), { width: 1100 });
  const stageW = vw - 34, stageH = Math.max(vh - 84, 300);
  return ui.scaled(desk(), { width: Math.max(1360, Math.ceil(660 * stageW / stageH)) });
}

// switches the signed-in user everywhere it shows
const asUser = (ini, who) => ({ $ }) => { $('#wf-bar-av').textContent = ini; $('#wf-me').textContent = ini; $('#wf-bar-who').textContent = who; };

// ——— The tour ———

export default function wireframeTour(target) {
  return tour(target, {
    product: { name: 'Wireframe', logo: LOGO },
    themes: ['light'],
    screen,
    cta: { label: 'Install' },
    intro: {
      badge: 'LoFi prototyping · for Claude Code',
      title: 'Don’t write the spec. Wireframe it.',
      body: 'A clickable wireframe explains an idea better than pages of requirements, and changing it is cheap. Type /sketch and a brief: Claude builds a working LoFi prototype with test users you can sign in as. Iterate with comments until everyone agrees, then spec it your way.',
    },
    install: {
      name: 'Install', eyebrow: 'Install',
      title: 'Three lines in Claude Code.',
      body: 'No npm installs, build tools or databases. Prototypes are plain HTML files in a folder. If your computer is missing anything, Claude explains it in one sentence and sets it up after you say yes.',
      actions: [
        { label: 'Source on GitHub', href: REPO, icon: 'code', primary: true },
        { label: 'Browse the library', href: LIBRARY, icon: 'search' },
      ],
      steps: [
        { title: 'Add the plugin source', body: '/plugin marketplace add dobrinov/wireframe' },
        { title: 'Install it', body: '/plugin install wireframe@dobrinov' },
        { title: 'Let Claude set up the rest', body: '/sketch setup' },
      ],
    },
    end: {
      name: 'At a glance',
      title: 'Prototypes as plain HTML files.',
      facts: [
        { value: '/sketch <brief>', label: 'Start a new prototype in ~/Wireframes.' },
        { value: '/sketch spec', label: 'Hand it over: wf export, then the spec in your format.' },
        { value: 'U · C · T · H', label: 'In the prototype: switch user, comment, threads, hide the toolbar.' },
      ],
      footnote: 'MIT licensed · Mac, Linux and Windows · a plugin for Claude Code.',
      links: [{ label: 'GitHub', href: REPO }, { label: 'More tools', href: '../' }],
    },
  })
    .slide({
      name: 'Brief', color: '#1c1c1a', focus: '#wf-term',
      title: 'Start with one sentence',
      body: 'Type /sketch and say what you want. Claude plans the screens, the data and the test users, then builds them. If the brief is truly ambiguous it asks one round of short questions. Otherwise it decides and writes its assumptions down.',
    }, (s) => s
      .show('#wf-term-wrap')
      .wait(300)
      .type('#wf-brief', '/sketch an airline booking flow where travellers pick their seats', { speed: 30 })
      .wait(400)
      .show('#wf-b0').wait(500).show('#wf-b1').wait(500).show('#wf-b2').wait(500).show('#wf-b3').wait(600).show('#wf-b4').wait(300).show('#wf-b5')
      .note('#wf-b5', { place: 'bottom', body: 'Takes a few minutes for real: 6 screens and 6 users, ready to click.' }))
    .slide({
      name: 'Build', color: '#3f3f46', focus: ['#wf-pax', '#wf-map'],
      title: 'Working, not pictures',
      body: 'Pages link, forms save and the rules apply. Alex picks seats for himself and Sam, and the total adds up. The exit row is blocked for now. Remember that one.',
    }, (s) => s
      .hide('#wf-term-wrap')
      .wait(200)
      .click('#wf-s-14A', { props: { add: 'is-mine', attrs: { 'data-ini': 'AR' } } })
      .set('#wf-seat-ar', { text: '14A · €9' }).set('#wf-total', { text: '€9' })
      .click('#wf-s-14B', { props: { add: 'is-mine', attrs: { 'data-ini': 'SO' } } })
      .set('#wf-seat-so', { text: '14B · €9' }).set('#wf-total', { text: '€18' })
      .set('#wf-book', { remove: 'is-off', add: 'is-ink', text: 'Book 14A and 14B · €18' })
      .note('#wf-book', { place: 'bottom', body: 'Real rules: seat prices, the running total.', ms: 1800 })
      .unnote()
      .click('#wf-s-12B')
      .note('#wf-row12', { place: 'right', body: 'Blocked for now. Remember that one.' }))
    .slide({
      name: 'Seeded users', color: '#0f766e', focus: ['#wf-users', '#wf-bar'],
      title: 'The people who break it come included',
      body: 'Each prototype ships with a cast: someone with no trips, someone with every perk, one person per role and the edge cases. Each one says why it exists. Tomás joined in v3, when fare holds arrived. In the prototype, press U.',
    }, (s) => s
      .key('U', { label: 'Press U in the prototype' })
      .show('#wf-users').wait(700)
      .hover('#wf-u-TM', { add: 'is-hover' })
      .show('#wf-why-tm')
      .note('#wf-why-tm', { place: 'left', body: 'Every user says why it exists and what to test with it.', ms: 2600 })
      .unnote()
      .hide('#wf-why-tm').set('#wf-u-TM', { remove: 'is-hover' })
      .wait(300)
      .hide('#wf-users'))
    .slide({
      name: 'Shared world', color: '#0f766e', focus: ['#wf-proto', '#wf-bar', '#wf-users'],
      title: 'One world, many people',
      body: 'Users share the same data, so hand-offs really flow. Alex books seats for himself and Sam. Switch to Sam and the trip is already in his account.',
    }, (s) => s
      .click('#wf-book')
      .hide('#wf-seats').show('#wf-booked').wait(900)
      .click('#wf-bar-user')
      .show('#wf-users').wait(500)
      .click('#wf-u-SO')
      .hide('#wf-users')
      .call(asUser('SO', 'Sam · Traveller · frequent flyer'))
      .set('#wf-nav-book', { remove: 'is-on' }).set('#wf-nav-trips', { add: 'is-on' })
      .hide('#wf-booked').show('#wf-trips').wait(500)
      .note('#wf-trip-new .wf-badge', { place: 'top', body: 'Same record, another person: marked Booked by Alex.' }))
    .slide({
      name: 'Comment', color: '#5850ec', focus: ['#wf-map', '#wf-composer', '#wf-bar'],
      title: 'Point at the problem',
      body: 'Alex wants the extra legroom of the exit row, but it’s blocked. Press C, click row 12, say what you want and keep Send to coding agent ticked.',
    }, (s) => s
      // back to Alex's seat picker
      .call(asUser('AR', 'Alex · Booker · trip for two'))
      .set('#wf-nav-trips', { remove: 'is-on' }).set('#wf-nav-book', { add: 'is-on' })
      .hide('#wf-trips').show('#wf-seats')
      .wait(300)
      .key('C', { label: 'Comment mode' })
      .show('#wf-cmode').set('#wf-stage', { add: 'is-commenting' }).set('#wf-comment-btn', { add: 'is-cmt' }).set('#wf-browse', { remove: 'is-on' })
      .click('#wf-row12', { props: { add: 'is-target' } })
      .show('#wf-composer').wait(300)
      .type('#wf-cmt-text', COMMENT, { speed: 22, keys: false })
      .click('#wf-post')
      .hide('#wf-composer').hide('#wf-cmode').set('#wf-stage', { remove: 'is-commenting' })
      .show('#wf-pin').set('#wf-threads-count', { text: '3' })
      .note('#wf-pin', { place: 'right', body: 'An orange pin marks the spot.' }))
    .slide({
      name: 'Agent', color: '#0f766e', focus: ['#wf-thread', '#wf-map', '#wf-bar'],
      title: 'Watch it get fixed',
      body: 'The comment carries the screen, the exact element and the user you were signed in as. Your /sketch session picks it up and each step streams onto the comment. No session open? A short background run does it.',
    }, (s) => s
      .set('#wf-comment-btn', { remove: 'is-cmt' }).set('#wf-browse', { add: 'is-on' })
      .show('#wf-thread')
      .wait(700)
      .set('#wf-th-status', { text: 'Agent working', add: 'is-working' })
      .set('#wf-agent', { add: 'is-working' }).set('#wf-agent-text', { text: 'Agent working on #3' })
      .show('#wf-p0').wait(700).show('#wf-p1').wait(900)
      .note('#wf-agent', { place: 'top', body: 'The agent is at work, and each step streams onto the comment.', ms: 1800 })
      .unnote()
      .show('#wf-p2').wait(500)
      .set('#wf-act', { add: 'is-done' }).set('#wf-act-title', { text: 'Handled by Claude Code · took 28s' })
      .set('#wf-th-status', { text: 'Resolved', remove: 'is-working', add: 'is-resolved' })
      .set('#wf-agent', { remove: 'is-working' }).set('#wf-agent-text', { text: 'Agent listening' })
      .show('#wf-reply')
      .set('#wf-row12', { remove: 'is-target', add: 'is-open' }).hide('#wf-pin')
      .set('#wf-agent-text', { text: 'Reloaded · seats.html changed' })
      .wait(900)
      .hide('#wf-thread')
      .click('#wf-s-12A', { props: { add: 'is-mine', attrs: { 'data-ini': 'AR' } } })
      .set('#wf-s-14A', { remove: 'is-mine' })
      .set('#wf-seat-ar', { text: '12A · €30' }).set('#wf-total', { text: '€39' })
      .show('#wf-safety')
      .note('#wf-row12', { place: 'right', body: 'Fixed: the page reloads, and the exit row can be picked after the safety check.' }))
    .slide({
      name: 'Threads', color: '#52525b', focus: '#wf-threads',
      title: 'Every decision, kept',
      body: 'Each comment keeps its replies and the agent’s work log. Search them, filter them and jump to the spot on screen. In the prototype, press T.',
    }, (s) => s
      .key('T', { label: 'Threads' })
      .show('#wf-threads').set('#wf-threads-btn', { add: 'is-on' }).set('#wf-browse', { remove: 'is-on' })
      .wait(500)
      .note('#wf-th3', { place: 'left', body: 'The comment, the agent’s reply and its work log, kept.', ms: 2400 })
      .unnote()
      .hover('#wf-show3', { add: 'is-hover' })
      .note('#wf-show3', { place: 'left', body: 'Jump to the exact spot on screen.' }))
    .slide({
      name: 'Embedded', color: '#7c3aed', focus: ['#wf-frame', '#wf-log'],
      title: 'Prototype inside what you already have',
      body: 'Building a feature for an existing product? Claude mocks the host, here the airline’s current website, and loads the new seat picker in an iframe, with a visible boundary and a log of every message between them.',
    }, (s) => s
      .hide('#wf-threads').set('#wf-threads-btn', { remove: 'is-on' })
      .show('#wf-host').set('.lk-browser-url-text', { text: 'localhost:4321/host.html' })
      .wait(500)
      .note('#wf-frame .wf-frame-tag', { place: 'right', body: 'The new feature, inside the mocked site.', ms: 2000 })
      .unnote()
      .click('#wf-frame .wf-map-row:nth-child(7) .wf-seat:nth-child(4)', { props: { add: 'is-mine', attrs: { 'data-ini': 'AR' } } })
      .show('#wf-log-new')
      .note('#wf-log', { place: 'top', body: 'Every message between the two, logged.' }))
    .slide({
      name: 'Library', color: '#1c1c1a', focus: ['#wf-lib-grid', '#wf-lib-detail'],
      title: 'Deliberately plain',
      body: '74 greyscale components, usable from the keyboard, plus the 6 pieces of the prototype overlay. States are told apart by fill, stroke and dashes, never by colour, so feedback stays on the idea and not the look.',
    }, (s) => s
      .hide('#wf-host')
      .show('#wf-lib').set('.lk-browser-url-text', { text: 'localhost:4321/_wf/library' })
      .wait(500)
      .click('#wf-comp-btn', { props: { add: 'is-on' } })
      .note('#wf-lib-detail', { place: 'top', body: 'A live example and its attributes, for every component.', ms: 2200 })
      .unnote()
      .hover('#wf-live-btn', { add: 'is-hover' })
      .note('#wf-comp-btn', { place: 'top', body: 'Blue is kept for the agent and orange for comments, so feedback never blends in.' }))
    .slide({
      name: 'Hand-off', color: '#15803d', focus: '#wf-md',
      title: 'Then write the spec, your way',
      body: 'WIREFRAME.md keeps the brief, rules, flows, permissions, decisions, open questions and every change, with ids that never change. wf export adds what every user sees on every screen. Half the spec is already written.',
    }, (s) => s
      .hide('#wf-lib').set('.lk-browser-url-text', { text: 'localhost:4321/seats.html' })
      .show('#wf-md')
      .wait(600)
      .note('#wf-md-rules', { place: 'bottom', body: 'Rules with ids that never change. R-3 is the exit row fix.', ms: 2200 })
      .unnote()
      .click('#wf-mdnav-decisions', { props: { add: 'is-on' } })
      .set('#wf-mdnav-rules', { remove: 'is-on' })
      .hide('#wf-md-rules').show('#wf-md-decisions')
      .wait(300)
      .note('#wf-md-decisions', { place: 'bottom', body: 'Every comment that changed the wireframe, recorded.', ms: 2200 })
      .unnote()
      .note('#wf-md-foot', { place: 'top', body: 'Then spec it your way: a plain document, Spec Kit or OpenSpec.' }));
}
