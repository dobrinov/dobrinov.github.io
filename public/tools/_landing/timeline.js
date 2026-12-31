// The film's timeline: what a chapter's script writes down, and when each part of it happens.
// Nothing here touches the page, so a film's length and chapters are known before it is drawn.
export const clamp = (x) => Math.max(0, Math.min(1, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = {
  linear: (x) => x,
  out: (x) => 1 - (1 - x) ** 3,
  inOut: (x) => (x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2),
};
// Mixes two values that have the same shape, such as '0px 4px' and '10px 8px'.
export function mix(a, b, k) {
  if (typeof a === 'number') return lerp(a, b, k);
  const to = String(b).match(/-?[\d.]+/g) || [];
  let i = 0;
  return String(a).replace(/-?[\d.]+/g, (n) => +lerp(+n, +(to[i++] ?? n), k).toFixed(3));
}

// `s` in a chapter's script. Steps by the hand (move, click, type, drag, read), press, tween and wait take time:
// the next step starts when they end. The others (show, say, look, set, place) start and let the script go on.
export class Script {
  constructor() { this.steps = []; this.time = 0; }
  step(kind, args, dur = 0, takes = dur) {
    if (!(dur >= 0) || !(takes >= 0)) throw new Error(`film: "${kind}" needs a length in seconds, got ${dur}`);
    this.steps.push({ kind, args, at: this.time, dur });
    this.time += takes;
    return this;
  }
  wait(seconds) { return this.step('wait', {}, 0, seconds); }
  show(shots, { fade = .22, how = 'fade' } = {}) { return this.step('show', { shots, how }, how === 'cut' ? 0 : fade, 0); }
  say(text, { keys } = {}) { return this.step('say', { text, keys }, .3, 0); }
  press({ dur = .45 } = {}) { return this.step('press', {}, dur); }
  look(target = 'all', { dur = .9, max, narrow } = {}) { return this.step('look', { target, max, narrow }, dur, 0); }
  place(slot, rect, { dur = 0 } = {}) { return this.step('place', { slot, rect }, dur, 0); }
  set(slot, sel, props) { return this.step('set', { slot, sel, props }); }
  tween(slot, sel, props, dur = .4, { wait = true, by = 'out' } = {}) { return this.step('tween', { slot, sel, props, by }, dur, wait ? dur : 0); }
  scroll(slot, sel, by, dur = .8, { wait = true } = {}) { return this.step('scroll', { slot, sel, by }, dur, wait ? dur : 0); }
  run(dur, fn, { wait = true } = {}) { return this.step('run', { fn }, dur, wait ? dur : 0); }
  hand(name) { return this.step('hand', { name }); }
  move(slot, to, { dur = .6, ...o } = {}) { return this.step('move', { slot, to, shape: 'move', ...o }, dur); }
  read(slot, to, dur = .8, { move = .5, ...o } = {}) { this.move(slot, to, { dur: move, ...o }); return this.step('hold', { shape: 'read' }, dur); }
  click(slot, to, { dur = .6, ...o } = {}) { if (dur) this.move(slot, to, { dur, ...o }); return this.step('click', {}, .34); }
  drag(slot, to, by, dur = .7, { fn, move = .6 } = {}) { this.move(slot, to, { dur: move }); return this.step('drag', { by, fn }, dur); }
  type(slot, sel, text, { cps = 20, from = 0 } = {}) { return this.step('type', { slot, sel, text, from }, (text.length - from) / cps); }
}

// Every chapter with its steps, where it starts and how long it takes.
export function compile(chapters) {
  let start = 0;
  const seen = new Set();
  return chapters.map((c) => {
    if (!c.id || seen.has(c.id)) throw new Error(`film: a chapter needs an id of its own (${c.id || 'missing'})`);
    seen.add(c.id);
    const s = new Script();
    c.play(s);
    const dur = Math.max(s.time, ...s.steps.map((x) => x.at + x.dur));
    const out = { ...c, steps: s.steps, start, dur };
    start += dur;
    return out;
  });
}
export const chapterAt = (chapters, time) => { let i = chapters.length - 1; while (i > 0 && time < chapters[i].start) i--; return i; };
