// Film: a product demo that plays on the page. Not a video: it is your product's own HTML (from
// `landing capture`, or written by hand) moved along a timeline, so it is sharp at any size, fits any screen,
// and any moment of it can be opened. See "Film" in the README.
//
//   import { film } from './film.js';
//   showcase('#page', { film: film({ screen, shots, css, open, chapters, end }), … });
import { chapterAt, clamp, compile, ease, lerp, mix } from './timeline.js';

const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ICON = {
  play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.6v10.8L13.2 8z"/></svg>',
  pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.4" y="2.8" width="3.4" height="10.4" rx="1"/><rect x="9.2" y="2.8" width="3.4" height="10.4" rx="1"/></svg>',
  again: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.6-3.7M13 1.8v3.4H9.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const YOU = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4.5 2.5l14.6 11.3-6.4.9-3.6 5.6z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';

// ---------- shots: your product's screens, each in a shadow root of its own ----------
const BASE = ':host{all:initial;display:block}ls-html,ls-body{display:block}ls-body{margin:8px}*,*::before,*::after{transition:none!important;caret-color:transparent!important}';
const sheets = new Map();
const sheet = (text) => { if (!sheets.has(text)) { const s = new CSSStyleSheet(); s.replaceSync(text); sheets.set(text, s); } return sheets.get(text); };
export function mountShot(def, css = []) {
  const shot = typeof def === 'string' ? { html: def } : def;
  const host = document.createElement('div');
  host.className = 'fl-shot';
  const root = host.attachShadow({ mode: 'open' });
  root.adoptedStyleSheets = [sheet(BASE), sheet(typeof shot.css === 'number' ? css[shot.css] : shot.css || '')];
  root.innerHTML = shot.html;
  host.style.colorScheme = shot.scheme || 'light';
  if (shot.x != null) { host.style.width = `${shot.w}px`; host.style.height = `${shot.h}px`; root.firstElementChild.style.cssText += `;position:absolute;left:${-shot.x}px;top:${-shot.y}px`; }
  return host;
}
const settle = (host) => host.shadowRoot.querySelectorAll('[data-ls-scroll]').forEach((n) => { n.scrollTop = +n.dataset.lsScroll; });

// ---------- a chapter being played: draws itself at any time ----------
class Scene {
  constructor(film, chapter) {
    this.film = film; this.chapter = chapter;
    this.node = el('<div class="fl-scene"><div class="fl-win"></div><div class="fl-say"></div></div>');
    this.win = this.node.firstElementChild; this.words = this.node.lastElementChild;
    this.reset();
  }
  reset() {
    const { screen } = this.film.def;
    this.t = -1; this.next = 0; this.live = [];
    this.win.replaceChildren(); this.words.replaceChildren(); this.win.style.cssText = `width:${screen.width}px;height:${screen.height}px`;
    this.slots = {}; this.shots = new Map(); this.view = null; this.lift = 0; this.caption = null; this.keys = [];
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
    const root = slot.on?.node.shadowRoot;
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
      case 'press': { const keys = me.keys; return (k) => keys.forEach((n, i) => { const d = Math.sin(Math.PI * clamp((k - i * .18) / .6)); n.style.transform = `translateY(${d * 4}px)`; n.style.setProperty('--down', d); }); }
      case 'look': {
        const from = me.view || me.fit({ target: 'all' }), to = me.fit(a);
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
      case 'scroll': { const n = me.find(a.slot, a.sel), from = n.scrollTop; return (k) => { n.scrollTop = from + a.by * ease.inOut(k); }; }
      case 'run': return (k, t) => a.fn(k, { t, scene: me, find: (s, q) => me.find(s, q), rect: (s, q) => me.rect(s, q) });
      case 'hand': me.hand = { name: a.name, x: null, y: null, shape: 'move', down: 0, seen: 0, aim: 0 }; me.pointer.lastElementChild.replaceChildren(); return null;
      case 'move': {
        const h = me.hand, [x, y, w, hh] = me.rect(a.slot, a.to);
        const to = [x + w * (a.ax ?? .5) + (a.dx || 0), y + hh * (a.ay ?? .5) + (a.dy || 0)];
        const { width, height } = me.film.def.screen, first = h.x == null, from = first ? [to[0] + Math.min(150, width - to[0]), to[1] + Math.min(130, height - to[1])] : [h.x, h.y];
        const dx = to[0] - from[0], dy = to[1] - from[1];
        h.aim = Math.atan2(dy, dx) * 180 / Math.PI + 135;
        return (k) => { const e = ease.inOut(k); h.shape = 'move'; h.x = from[0] + dx * e; h.y = from[1] + dy * e - Math.sin(Math.PI * e) * Math.min(24, Math.abs(dx) * .07); h.seen = first ? clamp(k * 3) : 1; if (k >= 1) h.shape = 'idle'; };
      }
      case 'hold': return (k) => { me.hand.shape = k < 1 ? a.shape : 'idle'; };
      case 'click': return (k) => { const h = me.hand; h.shape = k < 1 ? 'click' : 'idle'; h.down = Math.sin(Math.PI * clamp(k * 1.6)); h.ring = k < 1 ? k : 0; };
      case 'drag': { const h = me.hand, x = h.x, y = h.y; return (k) => { const e = ease.inOut(k); h.shape = 'drag'; h.down = k < 1 ? 1 : 0; h.x = x + a.by[0] * e; h.y = y + a.by[1] * e; a.fn?.(e, me); if (k >= 1) h.shape = 'idle'; }; }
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
  // The product's own CSS animations follow the film's clock.
  moves(shot) { shot.moving = shot.node.shadowRoot.getAnimations?.() || []; for (const m of shot.moving) m.pause(); }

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
    const under = room.y + room.h / 2 + (this.film.def.screen.height - v.cy) * v.z + this.lift - (room.y + room.h);
    this.words.style.setProperty('--shade', clamp(under / 80).toFixed(2));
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
    const open = { id: 'open', name: def.name || 'Start', play: (s) => { s.show(def.open.show, { how: 'cut' }); s.wait(def.open.hold ?? 3.6); s.run(1, () => {}); } };
    const end = { id: 'end', name: 'End', play: (s) => { s.show(def.end.show || def.open.show, { how: 'cut' }); s.wait(def.end.hold ?? 3.4); } };
    this.chapters = compile([open, ...def.chapters, end]);
    const last = this.chapters.at(-1);
    this.duration = last.start + last.dur;
    this.time = 0; this.playing = false; this.wanted = false; this.seen = false; this.index = -1;
  }

  mount(page = {}) {
    const { def } = this, { open, end } = def;
    const act = (list = []) => list.map((a, i) => `<a class="fl-btn${i ? ' is-quiet' : ''}" href="${esc(a.href)}">${esc(a.label)}</a>`).join('');
    // What is under the film: said once it has ended. `end.scroll` is { label, href }, or false.
    const more = end.scroll === false ? null : end.scroll || (page.below ? {} : null);
    const node = this.node = el(`<section class="fl" id="film" aria-label="${esc(def.label || `${def.name}, the film`)}">
      <div class="fl-stage"><div class="fl-ground" aria-hidden="true"></div><div class="fl-scenes" aria-hidden="true"></div>
        <div class="fl-open"><div>${open.eyebrow ? `<p class="fl-eyebrow">${esc(open.eyebrow)}</p>` : ''}<h1>${esc(open.title)}</h1>${open.lede ? `<p class="fl-lede">${esc(open.lede)}</p>` : ''}<div class="fl-acts">${act(open.actions)}</div></div></div>
        <div class="fl-end"><div>${end.icon ? `<img src="${esc(end.icon)}" alt="" width="160" height="160">` : ''}<p class="fl-name">${esc(end.title || def.name)}</p>${end.lede ? `<p class="fl-lede">${esc(end.lede)}</p>` : ''}<div class="fl-acts">${act(end.actions)}</div></div>${more ? `<a class="fl-scroll" href="${esc(more.href || '#')}"><span>${esc(more.label || 'Scroll for more')}</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a>` : ''}</div>
      </div>
      <div class="fl-bar"><button type="button" class="fl-play"></button><b class="fl-now" aria-hidden="true"></b><div class="fl-chapters" role="group" aria-label="Chapters">${this.chapters.slice(1, -1).map((c) => `<button type="button" data-id="${esc(c.id)}"><span>${esc(c.name)}</span><i><b></b></i></button>`).join('')}</div>${def.cta ? `<a class="fl-btn is-small" href="${esc(def.cta.href)}">${esc(def.cta.label)}</a>` : ''}</div>
    </section>`);
    const q = (s) => node.querySelector(s);
    this.ui = { stage: q('.fl-stage'), ground: q('.fl-ground'), scenes: q('.fl-scenes'), open: q('.fl-open'), end: q('.fl-end'), play: q('.fl-play'), now: q('.fl-now'), cta: q('.fl-bar .fl-btn'), marks: [...node.querySelectorAll('.fl-chapters button')] };
    for (const [k, v] of Object.entries(def.colors || {})) node.style.setProperty(`--fl-${k}`, v);
    this.ground = def.ground?.(this.ui.ground);
    this.scenes = new Map();

    if (more && !more.href) q('.fl-scroll').addEventListener('click', (e) => { e.preventDefault(); node.nextElementSibling?.scrollIntoView({ block: 'start' }); });
    this.ui.play.addEventListener('click', () => this.toggle());
    this.ui.stage.addEventListener('click', (e) => { if (!e.target.closest('a, button') && !getSelection()?.toString()) this.toggle(); });
    this.ui.marks.forEach((b) => b.addEventListener('click', () => this.watch(b.dataset.id)));
    node.addEventListener('keydown', (e) => {
      const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!by || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      const to = this.chapters[Math.max(0, Math.min(this.chapters.length - 1, this.index + by))];
      this.watch(to.id);
      if (this.ui.marks.includes(document.activeElement)) this.ui.marks.find((b) => b.dataset.id === to.id)?.focus();
    });
    node.film = this;
    return node;
  }

  // Once it is on the page.
  begin() {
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
    const small = W < 720, side = small ? 14 : Math.max(28, W * .04), top = small ? 20 : 28, foot = small ? 104 : Math.max(96, H * .14);
    this.size = { W, H, room: { x: side, y: top, w: W - 2 * side, h: H - top - foot } };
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
  seek(time) { this.time = Math.max(0, Math.min(this.duration, time)); this.leaving?.node.remove(); this.leaving = null; this.jumped = true; this.draw(); }
  // Stands still at a moment: for checking a film.
  hold(time) { this.wanted = this.playing = false; this.seek(time); this.paint(); }

  tick() {
    const run = this.wanted && this.seen && this.time < this.duration;
    if (run === this.playing) return;
    this.playing = run; this.paint();
    if (!run) return;
    let last = performance.now();
    const frame = (now) => {
      if (!this.playing) return;
      this.time = Math.min(this.duration, this.time + Math.max(0, Math.min(.1, (now - last) / 1000)));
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
      ui.marks.forEach((b, n) => { b.toggleAttribute('aria-current', n === i - 1); b.classList.toggle('is-done', n < i - 1); b.querySelector('b').style.transform = `scaleX(${n < i - 1 ? 1 : 0})`; });
    }
    this.jumped = false;
    const scene = this.scene(i), first = i === 0, last = i === this.chapters.length - 1;
    const go = first ? ease.inOut(clamp((t - (c.dur - 1)) / .9)) : 1, bye = last ? ease.inOut(clamp(t / 1.1)) : 0;
    if (first) scene.lift = (1 - go) * this.rest(scene) + (1 - ease.out(clamp(t / 1))) * 90;
    if (last) { scene.lift = bye * size.H * .25; scene.node.style.opacity = 1 - clamp(bye * 1.6); }
    scene.draw(t);
    if (this.leaving) { const k = clamp(t / .35); this.leaving.node.style.opacity = 1 - k; if (k >= 1) { this.leaving.node.remove(); this.leaving = null; } }
    const mark = ui.marks[i - 1];
    if (mark) mark.querySelector('b').style.transform = `scaleX(${t / c.dur})`;
    const layer = (n, k) => { n.style.opacity = k; n.inert = k < .5; n.style.visibility = k <= 0 ? 'hidden' : ''; };
    layer(ui.open, first ? 1 - clamp(go * 2.2) : 0); ui.open.firstElementChild.style.transform = `translateY(${-go * 40}px)`;
    const land = last ? ease.out(clamp((t - 1) / .8)) : 0;
    layer(ui.end, land);
    this.node.classList.toggle('is-over', last && t > c.dur - 1);
    if (ui.cta) layer(ui.cta, first ? clamp(go * 3 - 2) : last ? 1 - clamp(land * 2) : 1);
    this.ground?.({ time: this.time, part: this.time / this.duration, end: bye, land, ...size, icon: ui.end.querySelector('img') });
  }
  // How far down the window waits, so that it starts under the first words.
  rest(scene) {
    const box = this.ui.open.firstElementChild, { room } = this.size, z = (scene.view ||= scene.fit({ target: 'all' })).z;
    return Math.max(0, box.offsetTop + box.offsetHeight + 34 - (room.y + (room.h - this.def.screen.height * z) / 2));
  }
  paint() {
    const done = this.time >= this.duration, { play } = this.ui, on = this.playing;
    play.innerHTML = on ? ICON.pause : done ? ICON.again : ICON.play;
    play.setAttribute('aria-label', on ? 'Pause' : done ? 'Watch again' : 'Play');
    this.node.classList.toggle('is-playing', on);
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
