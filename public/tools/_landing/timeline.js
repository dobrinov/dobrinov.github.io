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

// How long a caption takes to notice and read: about three words a second.
export const reading = (text) => 1.5 + text.trim().split(/\s+/).length * .35;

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
  // Waits until the last caption could be read, however long it is in this language, and `more` seconds after that.
  rest(more = 0) { const last = this.steps.findLast((s) => s.kind === 'say' && s.args.text); return this.wait(Math.max(0, last ? last.at + reading(last.args.text) - this.time : 0) + more); }
  // What the next steps are about: a small name over the captions, and a piece of the chapter's line.
  part(name) { return this.step('part', { name }, .3, 0); }
  show(shots, { fade = .22, how = 'fade' } = {}) { return this.step('show', { shots, how }, how === 'cut' ? 0 : fade, 0); }
  say(text, { keys } = {}) { return this.step('say', { text, keys }, .3, 0); }
  press({ dur = .45 } = {}) { return this.step('press', {}, dur); }
  look(target = 'all', { dur = .9, max, narrow } = {}) { return this.step('look', { target, max, narrow }, dur, 0); }
  place(slot, rect, { dur = 0 } = {}) { return this.step('place', { slot, rect }, dur, 0); }
  set(slot, sel, props) { return this.step('set', { slot, sel, props }); }
  tween(slot, sel, props, dur = .4, { wait = true, by = 'out' } = {}) { return this.step('tween', { slot, sel, props, by }, dur, wait ? dur : 0); }
  scroll(slot, sel, by, dur = .8, { wait = true } = {}) { return this.step('scroll', { slot, sel, by }, dur, wait ? dur : 0); }
  run(dur, fn, { wait = true } = {}) { return this.step('run', { fn }, dur, wait ? dur : 0); }
  film(slot, from = 0, dur = 3, { rate = 1, wait = true } = {}) { return this.step('film', { slot, from, rate }, dur, wait ? dur : 0); }
  hand(name) { return this.step('hand', { name }); }
  move(slot, to, { dur = .6, ...o } = {}) { return this.step('move', { slot, to, shape: 'move', ...o }, dur); }
  read(slot, to, dur = .8, { move = .5, ...o } = {}) { this.move(slot, to, { dur: move, ...o }); return this.step('hold', { shape: 'read' }, dur); }
  click(slot, to, { dur = .6, ...o } = {}) { if (dur) this.move(slot, to, { dur, ...o }); return this.step('click', {}, .34); }
  drag(slot, to, by, dur = .7, { fn, carry, move = .6 } = {}) { this.move(slot, to, { dur: move }); return this.step('drag', { slot, by, fn, carry }, dur); }
  type(slot, sel, text, { cps = 20, from = 0 } = {}) { return this.step('type', { slot, sel, text, from }, (text.length - from) / cps); }
}

// A chapter with a `title` starts with it alone on the stage, long enough to be read: seconds before its script begins.
export const lead = (c) => (c.title ? c.lead ?? Math.max(2.4, 1.4 + `${c.title} ${c.lede || ''}`.trim().split(/\s+/).length * .28) : 0);
// Every chapter with its steps, where it starts and how long it takes.
export function compile(chapters) {
  let start = 0;
  const seen = new Set();
  return chapters.map((c) => {
    if (!c.id || seen.has(c.id)) throw new Error(`film: a chapter needs an id of its own (${c.id || 'missing'})`);
    seen.add(c.id);
    const s = new Script();
    s.time = lead(c);
    c.play(s);
    const dur = Math.max(s.time, ...s.steps.map((x) => x.at + x.dur));
    const parts = s.steps.filter((x) => x.kind === 'part').map((x, i, all) => ({ name: x.args.name, at: i ? x.at : 0, end: all[i + 1]?.at ?? dur }));
    const out = { ...c, steps: s.steps, start, dur, lead: lead(c), parts };
    start += dur;
    return out;
  });
}
export const chapterAt = (chapters, time) => { let i = chapters.length - 1; while (i > 0 && time < chapters[i].start) i--; return i; };
// The moments a viewer can step to: where each chapter starts and where each caption comes. `shown` is how long it takes
// to be there, for someone who steps to it while the film stands still.
export function moments(chapters) {
  return chapters.flatMap((c) => [{ at: c.start, shown: c.lead ? 1 : .35, text: c.title || c.name },
    ...c.steps.filter((s) => s.kind === 'say' && s.args.text).map((s) => ({ at: c.start + s.at, shown: .35, text: s.args.text }))])
    // A chapter that starts with a caption is one moment, not two.
    .filter((m, i, all) => !(all[i + 1] && all[i + 1].at - m.at < .5));
}
export const momentAt = (all, time) => { let i = all.length - 1; while (i > 0 && time < all[i].at - 1e-6) i--; return i; };
// Where one step back or forward leads. Back is the start of this moment first, and the one before it when that has only just begun.
export function stepTo(all, time, by, just = 1.5) {
  const i = momentAt(all, time);
  return all[Math.max(0, Math.min(all.length - 1, by < 0 && time - all[i].at > just ? i : i + by))];
}
// Captions that go before they can be read.
export function hurried(chapters) {
  return chapters.flatMap((c) => {
    const said = c.steps.filter((s) => s.kind === 'say');
    return said.map((s, i) => ({ chapter: c.id, text: s.args.text, dur: (said[i + 1]?.at ?? c.dur) - s.at })).filter((x) => x.text && x.dur < reading(x.text) - .001);
  });
}
