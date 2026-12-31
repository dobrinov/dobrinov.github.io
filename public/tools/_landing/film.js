// Film: a product demo that plays on the page. Not a video: it is your product's own HTML (from
// `landing capture`, or written by hand) moved along a timeline, so it is sharp at any size, fits any screen,
// and any moment of it can be opened. See "Film" in the README.
//
//   import { film } from './film.js';
//   showcase('#page', { film: film({ screen, shots, css, open, chapters, end }), … });
import { chapterAt, clamp, compile, ease, hurried, lerp, mix, momentAt, moments, stepTo } from './timeline.js';

const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ICON = {
  play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.6v10.8L13.2 8z"/></svg>',
  pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.4" y="2.8" width="3.4" height="10.4" rx="1"/><rect x="9.2" y="2.8" width="3.4" height="10.4" rx="1"/></svg>',
  again: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.6-3.7M13 1.8v3.4H9.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 2.8v10.4L5.4 8zM3 3h1.8v10H3z"/></svg>',
  next: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2.8v10.4L10.6 8zM11.2 3H13v10h-1.8z"/></svg>',
};
// How fast to play: the viewer's own choice, kept in their browser for every film on the site.
const SPEEDS = [.5, .75, 1, 1.5, 2], KEPT = 'landing-speed';
const kept = () => { try { const n = +localStorage.getItem(KEPT); return SPEEDS.includes(n) ? n : 1; } catch { return 1; } };
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const YOU = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4.5 2.5l14.6 11.3-6.4.9-3.6 5.6z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';

// ---------- shots: your product's screens, each in a shadow root of its own ----------
const BASE = '/* as weak as a browser\'s own styles, so that the page\'s win */:host{all:initial;display:block}:where(ls-html,ls-body){display:block}:where(ls-body){margin:8px}*,*::before,*::after{transition:none!important;caret-color:transparent!important}';
const sheets = new Map();
const sheet = (text) => { if (!sheets.has(text)) { const s = new CSSStyleSheet(); s.replaceSync(text); sheets.set(text, s); } return sheets.get(text); };
export function mountShot(def, css = []) {
  const shot = typeof def === 'string' ? { html: def } : def;
  const host = document.createElement('div');
  host.className = 'fl-shot';
  // Another film, standing still until this one plays it: { film, w, h, at }.
  if (shot.film) {
    const inner = new Player(shot.film.def || shot.film);
    host.style.cssText = `width:${shot.w}px;height:${shot.h}px;inset:0 auto auto 0`;
    host.append(inner.mount({ below: shot.below }));
    inner.node.removeAttribute('id');
    inner.time = inner.when(shot.at ?? 1.6);
    inner.playing = true; inner.paint();
    host.film = inner;
    return host;
  }
  const root = host.attachShadow({ mode: 'open' });
  root.adoptedStyleSheets = [sheet(BASE), sheet(typeof shot.css === 'number' ? css[shot.css] : shot.css || '')];
  root.innerHTML = shot.html;
  host.style.colorScheme = shot.scheme || 'light';
  if (shot.x != null) { host.style.width = `${shot.w}px`; host.style.height = `${shot.h}px`; root.firstElementChild.style.cssText += `;position:absolute;left:${-shot.x}px;top:${-shot.y}px`; }
  return host;
}
// At once, also in a product whose own pages scroll smoothly.
const scrollNow = (n, top, left = n.scrollLeft) => n.scrollTo({ top, left, behavior: 'instant' });
const inside = (host) => host.shadowRoot || host;
const settle = (host) => host.film ? (host.film.measure(), host.film.draw()) : host.shadowRoot.querySelectorAll('[data-ls-scroll],[data-ls-scroll-x]').forEach((n) => scrollNow(n, +n.dataset.lsScroll || 0, +n.dataset.lsScrollX || 0));

// ---------- a chapter being played: draws itself at any time ----------
class Scene {
  constructor(film, chapter) {
    this.film = film; this.chapter = chapter;
    this.lift = 0; // How far down the film holds this window; going back in time doesn't change it.
    this.node = el('<div class="fl-scene"><div class="fl-win"></div><div class="fl-say"></div></div>');
    this.win = this.node.firstElementChild; this.words = this.node.lastElementChild;
    this.reset();
  }
  reset() {
    const { screen } = this.film.def;
    this.t = -1; this.next = 0; this.live = [];
    this.win.replaceChildren(); this.words.replaceChildren(); this.win.style.cssText = `width:${screen.width}px;height:${screen.height}px`;
    this.slots = {}; this.shots = new Map(); this.view = null; this.caption = this.about = null; this.keys = [];
    for (const [name, s] of Object.entries(screen.slots)) {
      const node = document.createElement('div');
      node.className = 'fl-slot'; node.hidden = true;
      if (s.radius) node.style.borderRadius = typeof s.radius === 'number' ? `${s.radius}px` : s.radius;
      if (s.shadow) node.style.boxShadow = s.shadow;
      this.win.append(node);
      this.slots[name] = { node, def: s, rect: [s.x || 0, s.y || 0, s.w ?? screen.width, s.h ?? screen.height], on: null };
      this.box(this.slots[name]);
    }
    this.pointer = el('<div class="fl-hand" hidden><i class="fl-ring"></i><div></div></div>');
    this.win.append(this.pointer);
    this.hand = { name: 'you', x: null, y: null, shape: 'move', down: 0, seen: 0, aim: 0 };
  }
  box(slot) { const [x, y, w, h] = slot.rect; slot.node.style.cssText += `;left:${x}px;top:${y}px;width:${w}px;height:${h}px`; }

  shot(name) {
    if (!this.shots.has(name)) {
      const def = this.film.def.shots[name];
      if (def == null) throw new Error(`film: chapter "${this.chapter.id}" shows "${name}", which is not among its shots`);
      this.shots.set(name, { name, node: mountShot(def, this.film.def.css), at: 0, moving: [] });
    }
    return this.shots.get(name);
  }
  find(slotName, sel) {
    const slot = this.slots[slotName];
    if (!slot) throw new Error(`film: there is no slot "${slotName}"`);
    const root = slot.on && inside(slot.on.node);
    const found = root && (sel == null ? root.firstElementChild : root.querySelector(sel));
    if (!found) throw new Error(`film: chapter "${this.chapter.id}": nothing matches "${sel}" in ${slotName}${slot.on ? ` (${slot.on.name})` : ', which is empty'}`);
    return found;
  }
  // A rectangle on the product's screen, in its own pixels.
  rect(slotName, sel) {
    if (Array.isArray(sel)) { const [x, y] = this.slots[slotName].rect; return [x + sel[0], y + sel[1], 0, 0]; }
    const w = this.win.getBoundingClientRect(), r = this.find(slotName, sel).getBoundingClientRect(), z = w.width / this.film.def.screen.width || 1;
    return [(r.x - w.x) / z, (r.y - w.y) / z, r.width / z, r.height / z];
  }
  fit({ target, max = 2, narrow }) {
    const { W, H, room } = this.film.size, { width, height } = this.film.def.screen, small = W < 720;
    let r = small && narrow ? narrow : target;
    if (r === 'all') {
      // On a phone the whole window would be too small to read: show its height, from the left.
      if (!small) r = [0, 0, width, height]; else { const w = Math.min(width, height * room.w / room.h); r = [0, 0, w, height]; }
    } else if (typeof r[0] === 'string') r = this.rect(...r);
    const z = Math.min(room.w / r[2], room.h / r[3], max);
    return { cx: r[0] + r[2] / 2, cy: r[1] + r[3] / 2, z };
  }

  start(step) {
    const { args: a } = step, me = this;
    switch (step.kind) {
      case 'wait': return null;
      case 'show': {
        const changes = Object.entries(a.shots).map(([name, shotName]) => {
          const slot = me.slots[name];
          if (!slot) throw new Error(`film: there is no slot "${name}"`);
          const old = slot.on, now = shotName ? me.shot(shotName) : null;
          if (old === now) return null;
          slot.node.style.opacity = '';
          if (now) { slot.node.hidden = false; now.node.hidden = false; slot.node.append(now.node); now.at = step.at; settle(now.node); slot.on = now; me.moves(now); } else slot.on = null;
          return { slot, old, now };
        }).filter(Boolean);
        return (k) => {
          const e = ease.out(k);
          for (const { slot, old, now } of changes) {
            const side = { left: 1, right: -1 }[a.how];
            if (now) {
              if (old || side) now.node.style.opacity = side ? 1 : e; else { now.node.style.opacity = 1; slot.node.style.opacity = e; }
              now.node.style.transform = side ? `translateX(${side * (1 - e) * 100}%)` : a.how === 'pop' ? `scale(${lerp(.96, 1, e)})` : a.how === 'up' ? `translateY(${lerp(18, 0, e)}px)` : '';
            }
            if (old) {
              if (side) old.node.style.transform = `translateX(${-side * e * 100}%)`; else if (!now) slot.node.style.opacity = 1 - e;
              if (k >= 1) { old.node.hidden = true; old.node.style.transform = ''; if (!slot.on) { slot.node.hidden = true; slot.node.style.opacity = ''; } }
            }
            if (slot.def.blurs) { const p = now ? e : 1 - e; for (const b of slot.def.blurs) me.slots[b].node.style.filter = p > .01 ? `blur(${(slot.def.blur || 12) * p}px)` : ''; }
          }
        };
      }
      case 'say': {
        const old = me.caption;
        const now = a.text ? el(`<p>${(a.keys || []).length ? `<span class="fl-keys">${a.keys.map((k) => `<kbd>${esc(k)}</kbd>`).join('')}</span>` : ''}<span>${esc(a.text)}</span></p>`) : null;
        if (now) me.words.append(now);
        me.caption = now; me.keys = now ? [...now.querySelectorAll('kbd')] : [];
        return (k) => { if (old) { old.style.opacity = 1 - clamp(k * 2); if (k >= 1) old.remove(); } if (now) { const e = ease.out(clamp(k * 2 - (old ? 1 : 0))); now.style.opacity = e; now.style.transform = `translateY(${lerp(8, 0, e)}px)`; } };
      }
      case 'part': {
        const old = me.about, now = me.about = a.name ? el(`<b class="fl-about">${esc(a.name)}</b>`) : null;
        if (now) me.words.append(now);
        return (k) => { if (old) { old.style.opacity = 1 - clamp(k * 2); if (k >= 1) old.remove(); } if (now) now.style.opacity = clamp(k * 2 - (old ? 1 : 0)); };
      }
      case 'press': { const keys = me.keys; return (k) => keys.forEach((n, i) => { const d = Math.sin(Math.PI * clamp((k - i * .18) / .6)); n.style.transform = `translateY(${d * 4}px)`; n.style.setProperty('--down', d); }); }
      case 'look': {
        const from = me.view || me.fit({ target: 'all' }), to = me.fit(a);
        if (me.film.size.W < 720 && !a.narrow && Array.isArray(a.target) && to.z < .5) me.film.wrong.set(`${me.chapter.id} ${a.target}`, `${me.chapter.id}: look([${a.target}]) is too small to read on a phone: give it a \`narrow\` rectangle`);
        if (step.dur) me.win.style.willChange = 'transform';
        return (k) => {
          const e = ease.inOut(k), z = from.z * (to.z / from.z) ** e, w = Math.abs(to.z - from.z) < .001 ? e : (1 / z - 1 / from.z) / (1 / to.z - 1 / from.z);
          me.view = { cx: lerp(from.cx, to.cx, w), cy: lerp(from.cy, to.cy, w), z };
          if (k >= 1) me.win.style.willChange = '';
        };
      }
      case 'place': { const slot = me.slots[a.slot], from = slot.rect; return (k) => { slot.rect = from.map((v, i) => lerp(v, a.rect[i] ?? v, ease.inOut(k))); me.box(slot); }; }
      case 'set': {
        const n = me.find(a.slot, a.sel), p = a.props;
        if (p.text != null) n.textContent = p.text;
        if (p.html != null) n.innerHTML = p.html;
        if (p.value != null) n.value = p.value;
        if (p.add) n.classList.add(...p.add.split(' '));
        if (p.remove) n.classList.remove(...p.remove.split(' '));
        for (const [k, v] of Object.entries(p.attrs || {})) if (v == null) n.removeAttribute(k); else n.setAttribute(k, v);
        for (const [k, v] of Object.entries(p.style || {})) if (k.startsWith('--')) n.style.setProperty(k, v); else n.style[k] = v;
        me.moves(me.slots[a.slot].on);
        return null;
      }
      case 'tween': {
        const nodes = Array.isArray(a.sel) ? a.sel.map((s) => me.find(a.slot, s)) : [me.find(a.slot, a.sel)];
        return (k) => { for (const n of nodes) for (const [prop, [from, to]] of Object.entries(a.props)) n.style[prop] = mix(from, to, ease[a.by](k)); };
      }
      case 'scroll': { const n = me.find(a.slot, a.sel), from = n.scrollTop; return (k) => scrollNow(n, from + a.by * ease.inOut(k)); }
      case 'run': return (k, t) => a.fn(k, { t, scene: me, find: (s, q) => me.find(s, q), rect: (s, q) => me.rect(s, q) });
      case 'film': {
        const inner = me.slots[a.slot]?.on?.node.film;
        if (!inner) throw new Error(`film: chapter "${me.chapter.id}": there is no film in "${a.slot}"`);
        const from = inner.when(a.from);
        return (k, t) => { inner.time = Math.min(inner.duration, from + Math.min(t, step.dur) * a.rate); inner.draw(); };
      }
      case 'hand': me.hand = { name: a.name, x: null, y: null, shape: 'move', down: 0, seen: 0, aim: 0 }; me.pointer.lastElementChild.replaceChildren(); return null;
      case 'move': {
        const h = me.hand, [x, y, w, hh] = me.rect(a.slot, a.to);
        const to = [x + w * (a.ax ?? .5) + (a.dx || 0), y + hh * (a.ay ?? .5) + (a.dy || 0)];
        const { width, height } = me.film.def.screen, first = h.x == null, from = first ? [to[0] + Math.min(150, width - to[0]), to[1] + Math.min(130, height - to[1])] : [h.x, h.y];
        const dx = to[0] - from[0], dy = to[1] - from[1];
        h.to = { slot: a.slot, name: String(a.to) }; h.aim = Math.atan2(dy, dx) * 180 / Math.PI + 135;
        return (k) => { const e = ease.inOut(k); h.shape = 'move'; h.x = from[0] + dx * e; h.y = from[1] + dy * e - Math.sin(Math.PI * e) * Math.min(24, Math.abs(dx) * .07); h.seen = first ? clamp(k * 3) : 1; if (k >= 1) h.shape = 'idle'; };
      }
      case 'hold': return (k) => { me.hand.shape = k < 1 ? a.shape : 'idle'; };
      case 'click': me.unseen('presses'); return (k) => { const h = me.hand; h.shape = k < 1 ? 'click' : 'idle'; h.down = Math.sin(Math.PI * clamp(k * 1.6)); h.ring = k < 1 ? k : 0; };
      case 'drag': me.unseen('drags'); { const h = me.hand, x = h.x, y = h.y, carried = a.carry && me.find(a.slot, a.carry); return (k) => { const e = ease.inOut(k); h.shape = 'drag'; h.down = k < 1 ? 1 : 0; h.x = x + a.by[0] * e; h.y = y + a.by[1] * e; if (carried) carried.style.transform = `translate(${a.by[0] * e}px, ${a.by[1] * e}px)`; a.fn?.(e, me); if (k >= 1) h.shape = 'idle'; }; }
      case 'type': {
        const n = me.find(a.slot, a.sel), field = /^(input|textarea)$/i.test(n.tagName), h = me.hand;
        const caret = el('<i class="fl-caret"></i>'), css = getComputedStyle(n), pen = Scene.pen ||= document.createElement('canvas').getContext('2d');
        pen.letterSpacing = css.letterSpacing === 'normal' ? '0px' : css.letterSpacing;
        pen.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
        const tall = parseFloat(css.fontSize) * 1.25, inset = parseFloat(css.paddingLeft) + parseFloat(css.borderLeftWidth);
        const one = n.tagName !== 'TEXTAREA';
        if (one) { me.win.insertBefore(caret, me.pointer); caret.style.cssText = `height:${tall}px;color:${css.color}`; }
        return (k) => {
          const text = a.text.slice(0, a.from + Math.round((a.text.length - a.from) * k));
          if (field) n.value = text; else n.textContent = text;
          // Measured every time: the field may still be arriving when the typing starts.
          if (one && k < 1) { const [x, y, , hh] = me.rect(a.slot, a.sel); caret.style.left = `${x + inset + pen.measureText(text).width + 1}px`; caret.style.top = `${y + (hh - tall) / 2}px`; }
          if (h.x != null) h.shape = k < 1 ? 'type' : 'idle';
          if (k >= 1) caret.remove();
        };
      }
      default: throw new Error(`film: unknown step "${step.kind}"`);
    }
  }
  // Nobody can press what is out of sight: under the edge of its window, or outside the picture. For checking a film.
  unseen(does) {
    const h = this.hand, slot = h.to && this.slots[h.to.slot];
    if (!slot) return;
    const [x, y, w, hh] = slot.rect, { W, H, room } = this.film.size, v = this.view || this.fit({ target: 'all' });
    const sx = room.x + room.w / 2 + (h.x - v.cx) * v.z, sy = room.y + room.h / 2 + (h.y - v.cy) * v.z;
    const by = 8; // An edge can be taken hold of from just outside it.
    const why = h.x < x - by || h.y < y - by || h.x > x + w + by || h.y > y + hh + by ? 'outside its window: scroll to it first' : sx < 0 || sy < room.y - 12 || sx > W || sy > H ? `out of the picture: look at it first (it is at ${Math.round(h.x)}, ${Math.round(h.y)})` : '';
    if (why) this.film.wrong.set(`${this.chapter.id} ${h.to.name}`, `${this.chapter.id}: the pointer ${does} "${h.to.name}" ${why}`);
  }
  // The product's own CSS animations follow the film's clock.
  moves(shot) { shot.moving = shot.node.shadowRoot?.getAnimations?.() || []; for (const m of shot.moving) m.pause(); }

  draw(t) {
    if (t < this.t) this.reset();
    this.t = t;
    const { steps } = this.chapter;
    while (this.next < steps.length && steps[this.next].at <= t + 1e-6) {
      const step = steps[this.next++];
      // What began before this step has to stand where it is by now.
      this.advance(step.at);
      const fn = this.start(step);
      if (fn) this.live.push({ step, fn });
    }
    this.advance(t);
    this.camera(); this.point(t);
  }
  advance(t) {
    for (const { on } of Object.values(this.slots)) if (on) for (const m of on.moving) m.currentTime = Math.max(0, t - on.at) * 1000;
    this.live = this.live.filter(({ step, fn }) => { const k = step.dur ? clamp((t - step.at) / step.dur) : 1; fn(k, t - step.at); return k < 1; });
    this.camera();
  }
  camera() {
    const { room } = this.film.size, v = this.view ||= this.fit({ target: 'all' });
    this.win.style.transform = `translate(${room.x + room.w / 2 - v.cx * v.z}px, ${room.y + room.h / 2 - v.cy * v.z + this.lift}px) scale(${v.z})`;
    // The shade behind the words is only there when the product comes under them.
    const high = Math.min(...Object.values(this.slots).filter((s) => s.on).map((s) => s.rect[1]));
    const under = -(room.h / 2 + (high - v.cy) * v.z + this.lift);
    this.words.style.setProperty('--shade', this.caption ? clamp(under / 24).toFixed(2) : 0);
  }
  point(t) {
    const h = this.hand, p = this.pointer;
    p.hidden = h.x == null || h.seen <= 0;
    if (p.hidden) return;
    const def = this.film.def.hands?.[h.name] || { size: 26, tip: [.19, .1] }, at = p.lastElementChild;
    const shape = def.shapes?.[h.shape] || def.shapes?.move || 'you';
    if (at.dataset.shape !== shape) { at.replaceChildren(def.shapes ? mountShot(this.film.def.shots[shape], this.film.def.css) : el(YOU)); at.dataset.shape = shape; h.since = t; this.moving = at.firstElementChild.shadowRoot?.getAnimations() || []; for (const m of this.moving) m.pause(); }
    for (const m of this.moving || []) m.currentTime = Math.max(0, t - h.since) * 1000;
    const tip = def.tips?.[h.shape] || def.tip || [.5, .5], grow = def.shapes ? 1 : (this.view.z ** -.7) * (this.film.size.W < 720 ? .9 : 1.15);
    const quiet = h.shape === 'type' && !def.shapes ? 0 : 1; // your own pointer hides while you type
    p.style.opacity = h.seen * quiet;
    p.style.transform = `translate(${h.x}px, ${h.y}px) scale(${grow})`;
    at.style.cssText = `width:${def.size}px;height:${def.size}px;transform-origin:${tip[0] * 100}% ${tip[1] * 100}%;transform:translate(${-tip[0] * def.size}px, ${-tip[1] * def.size}px) scale(${def.shapes ? 1 : 1 - .16 * h.down});--aim:${h.aim}deg`;
    const ring = p.firstElementChild; ring.style.opacity = h.ring ? (1 - h.ring) * .9 : 0; ring.style.transform = `scale(${lerp(.3, 1.25, ease.out(h.ring || 0))})`;
  }
}

// ---------- the player ----------
class Player {
  constructor(def) {
    this.def = def;
    const open = { id: 'open', name: def.name || 'Start', play: (s) => { s.show(def.open.show, { how: 'cut' }); if (def.open.narrow) s.look('all', { dur: 0, narrow: def.open.narrow }); s.wait(def.open.hold ?? 5); s.run(1, () => {}); } };
    const end = { id: 'end', name: def.words?.end || 'End', play: (s) => { s.show(def.end.show || def.open.show, { how: 'cut' }); s.wait(def.end.hold ?? 3.4); } };
    this.chapters = compile([open, ...def.chapters, end]);
    const last = this.chapters.at(-1);
    this.duration = last.start + last.dur;
    this.moments = moments(this.chapters); this.speed = kept();
    this.wrong = new Map(); // what a viewer couldn't follow, for `landing check`
    this.time = 0; this.playing = false; this.wanted = false; this.seen = false; this.index = -1;
  }

  mount(page = {}) {
    const { def } = this, { open, end } = def;
    this.says = { play: 'Play', pause: 'Pause', again: 'Watch again', chapters: 'Chapters', language: 'Language', more: 'Scroll to see more', soon: 'The demo is about to start', watch: 'Watch the demo', minutes: '{n} min', speed: 'Speed', back: 'Back one step', next: 'Forward one step', ...def.words };
    const few = this.chapters.length <= 5;
    const act = (list = []) => list.map((a, i) => a.watch ? `<button type="button" class="fl-btn" data-watch="${esc(a.watch)}">${esc(a.label)}</button>` : `<a class="fl-btn${i ? ' is-quiet' : ''}" href="${esc(a.href)}">${esc(a.label)}</a>`).join('');
    // What is under the film: said once it has ended. `end.scroll` is { label, href }, or false.
    const more = end.scroll === false ? null : end.scroll || (page.below ? {} : null);
    const node = this.node = el(`<section class="fl${few ? ' is-few' : ''}" id="film" aria-label="${esc(def.label || `${def.name}, the film`)}">
      <div class="fl-stage"><div class="fl-ground" aria-hidden="true"></div><div class="fl-scenes" aria-hidden="true" inert></div>
        <div class="fl-open"><div>${open.eyebrow ? `<p class="fl-eyebrow">${esc(open.eyebrow)}</p>` : ''}<h1>${esc(open.title)}</h1>${open.lede ? `<p class="fl-lede">${esc(open.lede)}</p>` : ''}<div class="fl-acts">${act(open.actions)}</div><button type="button" class="fl-soon"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16"/><circle class="fl-left" cx="18" cy="18" r="16" pathLength="1"/><path d="M14.2 11.6v12.8L24.6 18z"/></svg><b aria-hidden="true"></b><span></span></button></div></div>
        <div class="fl-part" aria-hidden="true"></div>
        <div class="fl-end"><div>${end.icon ? `<img src="${esc(end.icon)}" alt="" width="160" height="160">` : ''}<p class="fl-name">${esc(end.title || def.name)}</p>${end.lede ? `<p class="fl-lede">${esc(end.lede)}</p>` : ''}<div class="fl-acts">${act(end.actions)}</div></div>${more ? `<a class="fl-scroll" href="${esc(more.href || '#')}"><span>${esc(more.label || 'Scroll for more')}</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a>` : ''}</div>
      </div>
      <div class="fl-bar"><div class="fl-moves"><button type="button" class="fl-step" data-by="-1" aria-label="${esc(this.says.back)}" title="${esc(this.says.back)}">${ICON.back}</button><button type="button" class="fl-play"></button><button type="button" class="fl-step" data-by="1" aria-label="${esc(this.says.next)}" title="${esc(this.says.next)}">${ICON.next}</button></div><b class="fl-now" aria-hidden="true"></b><div class="fl-chapters" role="group" aria-label="${esc(this.says.chapters)}">${this.chapters.slice(1, -1).map((c) => `<button type="button" data-id="${esc(c.id)}"><span>${esc(c.name)}</span><em>${(c.parts.length ? c.parts : [{ at: 0, end: 1 }]).map((p) => `<i style="flex-grow:${(p.end - p.at).toFixed(2)}"><b></b></i>`).join('')}</em></button>`).join('')}<div class="fl-peek" aria-hidden="true" hidden><b></b><span></span></div></div>${this.speeds()}${def.cta ? `<a class="fl-btn is-small" href="${esc(def.cta.href)}">${esc(def.cta.label)}</a>` : ''}${this.languages()}</div>
    </section>`);
    const q = (s) => node.querySelector(s);
    this.ui = { stage: q('.fl-stage'), ground: q('.fl-ground'), scenes: q('.fl-scenes'), open: q('.fl-open'), part: q('.fl-part'), end: q('.fl-end'), play: q('.fl-play'), now: q('.fl-now'), cta: q('.fl-bar .fl-btn'), langs: q('.fl-langs'), speed: q('.fl-speed'), soon: q('.fl-soon'), line: q('.fl-chapters'), peek: q('.fl-peek'), marks: [...node.querySelectorAll('.fl-chapters button')] };
    for (const [k, v] of Object.entries(def.colors || {})) node.style.setProperty(`--fl-${k}`, v);
    this.ground = def.ground?.(this.ui.ground);
    this.scenes = new Map();

    if (more && !more.href) q('.fl-scroll').addEventListener('click', (e) => { e.preventDefault(); node.nextElementSibling?.scrollIntoView({ block: 'start' }); });
    this.ui.play.addEventListener('click', () => this.toggle());
    this.ui.stage.addEventListener('click', (e) => { if (!e.target.closest('a, button') && !getSelection()?.toString()) this.toggle(); });
    node.querySelectorAll('[data-watch]').forEach((b) => b.addEventListener('click', () => this.watch(b.dataset.watch)));
    // A chapter's name goes to its start, its line to the moment that was pressed.
    this.ui.marks.forEach((b) => b.addEventListener('click', (e) => { if (!e.detail || !e.target.closest('em')) this.watch(b.dataset.id); }));
    this.ui.soon.addEventListener('click', () => this.watch(this.chapters[1].id));
    node.querySelectorAll('.fl-step').forEach((b) => b.addEventListener('click', () => this.step(+b.dataset.by)));
    this.scrub();
    for (const menu of [this.ui.langs, this.ui.speed]) if (menu) {
      menu.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.firstElementChild.focus(); } });
      document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false; });
    }
    this.ui.speed.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      this.pace(+b.dataset.speed); this.ui.speed.open = false; this.ui.speed.firstElementChild.focus();
    });
    this.pace(this.speed, false);
    node.film = this;
    return node;
  }

  // `langs` is [{ code, name, href, now }]: the same page in other languages, in the bar, where it is seen from the start.
  languages() {
    const all = this.def.langs, now = all?.find((l) => l.now);
    if (!now || all.length < 2) return '';
    return `<details class="fl-menu fl-langs"><summary aria-label="${esc(`${this.says.language}: ${now.name}`)}">${esc(now.code.toUpperCase())}</summary><ul role="list">${all.map((l) => `<li><a href="${esc(l.href)}" hreflang="${esc(l.code)}" lang="${esc(l.code)}"${l.now ? ' aria-current="true"' : ''}>${esc(l.name)}</a></li>`).join('')}</ul></details>`;
  }

  // How fast: 0.5× to 2×, written as this language writes numbers.
  speeds() {
    const lang = document.documentElement.lang || undefined, name = (n) => `${n.toLocaleString(lang)}×`;
    return `<details class="fl-menu fl-speed"><summary title="${esc(this.says.speed)}"></summary><ul role="list">${SPEEDS.map((n) => `<li><button type="button" data-speed="${n}">${name(n)}</button></li>`).join('')}</ul></details>`;
  }
  pace(speed, keep = true) {
    this.speed = speed;
    if (keep) try { localStorage.setItem(KEPT, speed); } catch { /* Not kept, then. */ }
    const { speed: menu } = this.ui;
    for (const b of menu.querySelectorAll('button')) { const on = +b.dataset.speed === speed; b.setAttribute('aria-pressed', on); if (on) { menu.firstElementChild.textContent = b.textContent; menu.firstElementChild.setAttribute('aria-label', `${this.says.speed}: ${b.textContent}`); } }
    if (this.size) this.count();
  }

  // The line can be pressed or dragged anywhere, and says what is there before you let go.
  scrub() {
    const { line, peek, marks } = this.ui;
    let held = false, was = false, asked = null;
    const on = (e) => { const r = marks[0].querySelector('em').getBoundingClientRect(); return e.clientY >= r.top && e.clientY <= r.bottom; };
    const at = (x) => {
      const n = Math.max(0, marks.findLastIndex((b) => x >= b.getBoundingClientRect().left)), c = this.chapters[n + 1], pieces = [...marks[n].querySelectorAll('i')];
      const i = Math.max(0, pieces.findLastIndex((p) => x >= p.getBoundingClientRect().left)), r = pieces[i].getBoundingClientRect(), p = c.parts[i] || { at: 0, end: c.dur };
      // Not its very end: that is the next one's start.
      return c.start + Math.min(c.dur - .05, lerp(p.at, p.end, clamp((x - r.left) / r.width)));
    };
    const show = (x, time) => {
      peek.hidden = false;
      peek.firstElementChild.textContent = clock(time - this.chapters[1].start);
      peek.lastElementChild.textContent = this.moments[momentAt(this.moments, time)].text;
      const box = line.getBoundingClientRect(), half = peek.offsetWidth / 2;
      peek.style.left = `${Math.max(half, Math.min(box.width - half, x - box.left))}px`;
    };
    const go = (time) => { if (asked == null) requestAnimationFrame(() => { const to = asked; asked = null; if (to != null) this.seek(to); }); asked = time; };
    line.addEventListener('pointerdown', (e) => {
      if (e.button || !on(e)) return;
      held = true; line.setPointerCapture(e.pointerId); line.classList.add('is-held');
      // It goes on afterwards, unless it was standing still in the middle.
      was = this.wanted || this.index === 0 || this.time >= this.duration;
      this.wanted = false; this.tick();
      const time = at(e.clientX); show(e.clientX, time); go(time);
    });
    line.addEventListener('pointermove', (e) => { if (!held && !on(e)) { peek.hidden = true; return; } const time = at(e.clientX); show(e.clientX, time); if (held) go(time); });
    const drop = () => {
      if (!held) return;
      held = false; line.classList.remove('is-held'); peek.hidden = true;
      if (asked != null) { this.seek(asked); asked = null; }
      this.wanted = was; this.seen ||= was; this.tick(); this.paint();
    };
    line.addEventListener('pointerup', drop); line.addEventListener('pointercancel', drop);
    line.addEventListener('pointerleave', () => { if (!held) peek.hidden = true; });
  }
  // One caption back or forward.
  step(by) {
    const to = stepTo(this.moments, this.time, by, 1.5 * (this.playing ? this.speed : 1)), over = this.time >= this.duration;
    if (over) this.wanted = true;
    this.seek(to.at + (this.wanted ? 0 : to.shown)); this.tick(); this.paint();
  }
  keys(e) {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key], from = document.activeElement;
    if (!by || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || !this.seen || (from && from !== document.body && !this.node.contains(from))) return;
    e.preventDefault();
    if (!e.shiftKey) return this.step(by);
    const to = this.chapters[Math.max(0, Math.min(this.chapters.length - 1, this.index + by))];
    this.watch(to.id);
    if (this.ui.marks.includes(from)) this.ui.marks.find((b) => b.dataset.id === to.id)?.focus();
  }
  // The first screen says that a film is about to start, and when. Standing still, it offers to start it.
  count() {
    const { soon } = this.ui, c = this.chapters[0], hold = c.dur - 1, left = Math.max(0, hold - this.time), n = Math.max(1, Math.ceil(left - 1e-6));
    const said = this.playing ? this.says.soon : `${this.says.watch} · ${this.says.minutes.replace('{n}', Math.max(1, Math.round((this.duration - c.dur) / this.speed / 60)))}`;
    soon.style.setProperty('--left', clamp(left / hold).toFixed(3));
    if (this.said === said + n) return;
    this.said = said + n;
    soon.classList.toggle('is-counting', this.playing);
    soon.querySelector('b').textContent = this.playing ? n : '';
    soon.querySelector('span').textContent = said;
    soon.setAttribute('aria-label', this.says.watch); // Not the numbers: they'd be read out one by one.
  }

  // Once it is on the page.
  begin() {
    document.addEventListener('keydown', (e) => this.keys(e));
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    new ResizeObserver(() => this.measure()).observe(this.ui.stage);
    this.measure();
    this.wanted = !calm && this.def.autoplay !== false;
    // Without the movement, it waits on its first picture until someone presses Play.
    this.seek(this.wanted ? 0 : 1.6);
    new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; this.tick(); }, { threshold: .3 }).observe(this.ui.stage);
    this.paint();
  }
  measure() {
    const W = this.ui.stage.clientWidth, H = this.ui.stage.clientHeight;
    if (!W || (this.size?.W === W && this.size?.H === H)) return;
    const small = W < 720, side = small ? 14 : Math.max(28, W * .04), foot = small ? 16 : 28, named = this.chapters.some((c) => c.parts.length) ? 22 : 0, words = (small ? 100 : Math.max(96, H * .14)) + named;
    // The words are above the product: read first, then watch.
    this.node.style.setProperty('--fl-words', `${Math.round(words)}px`); this.node.style.setProperty('--fl-named', `${named}px`);
    this.size = { W, H, room: { x: side, y: words, w: W - 2 * side, h: H - words - foot } };
    this.scenes.forEach((s) => s.node.remove()); this.scenes.clear(); this.leaving = null;
    if (this.index >= 0) this.draw();
  }

  toggle() { if (this.time >= this.duration) this.time = 0; this.wanted = !this.playing; this.seen ||= this.wanted; this.tick(); this.paint(); }
  watch(id) {
    const c = this.chapters.find((x) => x.id === id);
    if (!c) return;
    this.seek(c.start); this.wanted = true; this.paint();
    if (this.node.getBoundingClientRect().top < -40 || this.node.getBoundingClientRect().top > innerHeight * .5) this.node.scrollIntoView({ block: 'start' });
    this.tick();
  }
  // A moment as seconds, a chapter, or [chapter, seconds into it].
  when(at) { if (typeof at === 'number') return at; const [id, t = 0] = [].concat(at), c = this.chapters.find((x) => x.id === id); if (!c) throw new Error(`film: "${this.def.name}" has no chapter "${id}"`); return c.start + t; }
  seek(time) { this.time = Math.max(0, Math.min(this.duration, time)); this.leaving?.node.remove(); this.leaving = null; this.jumped = true; this.draw(); }
  // Everything a viewer couldn't follow: plays every chapter to its end to find out.
  problems() {
    for (const c of this.chapters) try { this.hold(c.start + c.dur - .02); } catch (e) { this.wrong.set(c.id, e.message); }
    return [...this.wrong.values(), ...hurried(this.chapters).map((h) => `${h.chapter}: "${h.text}" is there for only ${h.dur.toFixed(1)} s, too short to read it and look: use rest()`)];
  }
  // Stands still at a moment: for checking a film.
  // Its pictures are of the film, so without the button that starts it.
  hold(time) { this.wanted = this.playing = false; this.ui.soon.hidden = true; this.seek(time); this.paint(); }

  tick() {
    const run = this.wanted && this.seen && this.time < this.duration;
    if (run === this.playing) return;
    this.playing = run; if (run) this.ui.soon.hidden = false; this.paint();
    if (!run) return;
    let last = performance.now();
    const frame = (now) => {
      if (!this.playing) return;
      this.time = Math.min(this.duration, this.time + Math.max(0, Math.min(.1, (now - last) / 1000)) * (this.index > 0 ? this.speed : 1)); // The countdown counts real seconds.
      last = now;
      this.draw();
      if (this.time >= this.duration) { this.playing = this.wanted = false; this.paint(); return; }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  scene(i) {
    const c = this.chapters[i];
    if (!this.scenes.has(i)) { const s = new Scene(this, c); this.scenes.set(i, s); }
    return this.scenes.get(i);
  }
  draw() {
    const i = chapterAt(this.chapters, this.time), c = this.chapters[i], t = this.time - c.start, { ui, size } = this;
    if (i !== this.index || !this.scenes.has(i)) {
      const before = this.scenes.get(this.index);
      this.leaving?.node.remove(); this.leaving = null;
      const now = this.scene(i);
      now.node.style.opacity = '';
      if (before && !this.jumped && i === this.index + 1) this.leaving = before; else for (const [k, s] of this.scenes) if (k !== i) s.node.remove();
      ui.scenes.prepend(now.node);
      for (const k of [...this.scenes.keys()]) if (k !== i && this.scenes.get(k) !== this.leaving) { this.scenes.get(k).node.remove(); this.scenes.delete(k); }
      this.index = i;
      ui.now.textContent = c.name;
      ui.part.innerHTML = c.title ? `<div>${this.def.way ? this.way(i) : ''}<p class="fl-name">${esc(c.title)}</p>${c.lede ? `<p class="fl-lede">${esc(c.lede)}</p>` : ''}${c.parts.length > 1 ? `<ul>${c.parts.map((p) => `<li>${esc(p.name)}</li>`).join('')}</ul>` : ''}</div>` : '';
      ui.marks.forEach((b, n) => { b.toggleAttribute('aria-current', n === i - 1); b.classList.toggle('is-done', n < i - 1); this.mark(b, null, n < i - 1 ? 1 : 0); });
    }
    this.jumped = false;
    const scene = this.scene(i), first = i === 0, last = i === this.chapters.length - 1;
    const go = first ? ease.inOut(clamp((t - (c.dur - 1)) / .9)) : 1, bye = last ? ease.inOut(clamp(t / 1.1)) : 0;
    // Before a chapter that says its title, the first window stays low and leaves from there.
    const stays = first && this.chapters[1].lead;
    if (first) scene.lift = (stays ? 1 : 1 - go) * this.rest(scene) + (1 - ease.out(clamp(t / 1))) * 90;
    if (last) { scene.lift = bye * size.H * .25; scene.node.style.opacity = 1 - clamp(bye * 1.6); }
    // What the chapter is about, alone: the old window goes up, the title takes its place, then the new window comes from below.
    const comes = c.lead ? ease.out(clamp((t - c.lead) / .7)) : 1;
    if (c.lead) {
      scene.lift = (1 - comes) * 120; scene.win.style.opacity = comes; scene.win.style.visibility = t < c.lead ? 'hidden' : '';
      const k = ease.out(clamp((t - .4) / .6)), off = ease.inOut(clamp((t - c.lead + .45) / .45));
      const goes = ui.part.querySelector('.fl-goes'), n = this.chapters.length - 2;
      if (goes) goes.style.left = `${(i - .5 - (i > 1 ? 1 - ease.inOut(clamp((t - .7) / 1.2)) : 0)) * 100 / n}%`; // At the first stop from the start: there's nowhere it comes from.
      ui.part.style.opacity = k * (1 - off); ui.part.firstElementChild.style.transform = `translateY(${(1 - k) * 40 - off * 40}px)`;
    }
    ui.part.style.visibility = c.lead && t < c.lead ? '' : 'hidden';
    scene.draw(t);
    if (this.leaving) { const k = clamp(t / (c.lead ? .5 : .35)); if (c.lead) { this.leaving.low ??= this.leaving.lift; this.leaving.lift = this.leaving.low - ease.inOut(k) * 120; this.leaving.camera(); } this.leaving.node.style.opacity = 1 - k; if (k >= 1) { this.leaving.node.remove(); this.leaving = null; } }
    const mark = ui.marks[i - 1];
    if (mark) this.mark(mark, c, t);
    const layer = (n, k) => { n.style.opacity = k; n.inert = k < .5; n.style.visibility = k <= 0 ? 'hidden' : ''; };
    if (first) this.count();
    layer(ui.open, first ? 1 - clamp(go * 2.2) : 0); ui.open.firstElementChild.style.transform = `translateY(${-go * 40}px)`;
    const land = last ? ease.out(clamp((t - 1) / .8)) : 0;
    layer(ui.end, land);
    this.node.classList.toggle('is-over', last && t > c.dur - 1);
    if (ui.cta) layer(ui.cta, first ? (this.def.open.actions?.some((a) => a.href) ? clamp(go * 3 - 2) : 1) : last ? 1 - clamp(land * 2) : 1);
    this.ground?.({ time: this.time, part: this.time / this.duration, ending: last ? t : 0, end: bye, land, ...size, icon: ui.end.querySelector('img') });
  }
  // A chapter's line: as many pieces as it has parts.
  mark(button, c, t) { button.querySelectorAll('b').forEach((b, n) => { const p = c?.parts[n] || { at: 0, end: c ? c.dur : 1 }; const k = clamp((t - p.at) / (p.end - p.at)), piece = b.parentElement; b.style.transform = `scaleX(${k})`; piece.style.setProperty('--k', k); piece.classList.toggle('is-now', !!c && t >= p.at && (t < p.end || n === c.parts.length - 1 || !c.parts.length)); }); }
  // All the chapters on one line, for the title of each: something goes from the last one's place to this one's.
  way(i) { const all = this.chapters.slice(1, -1); return `<ol class="fl-way" style="--n:${all.length}">${all.map((c, n) => `<li${n === i - 1 ? ' class="is-now"' : n < i - 1 ? ' class="is-past"' : ''}>${esc(c.name)}</li>`).join('')}<li class="fl-goes"></li></ol>`; }
  // How far down the window waits, so that it starts under the first words.
  rest(scene) {
    const box = this.ui.open.firstElementChild, { room } = this.size, z = (scene.view ||= scene.fit({ target: 'all' })).z;
    return Math.max(0, box.offsetTop + box.offsetHeight + 34 - (room.y + (room.h - this.def.screen.height * z) / 2));
  }
  paint() {
    const done = this.time >= this.duration, { play } = this.ui, on = this.playing;
    play.innerHTML = on ? ICON.pause : done ? ICON.again : ICON.play;
    play.setAttribute('aria-label', on ? this.says.pause : done ? this.says.again : this.says.play);
    this.node.classList.toggle('is-playing', on);
    if (this.size) this.count();
  }
}

// A film to give to showcase() as `film`, or to put anywhere with filmIn().
export function film(def) {
  for (const need of ['screen', 'shots', 'open', 'chapters', 'end']) if (!def[need]) throw new Error(`film: "${need}" is missing`);
  return new Player(def);
}
export function filmIn(target, def) {
  const root = typeof target === 'string' ? document.querySelector(target) : target;
  const player = film(def);
  root.replaceChildren(player.mount());
  player.begin();
  return player;
}
export default film;
