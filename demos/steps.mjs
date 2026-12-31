// `after` for a capture file: runs the shot's `data.do` steps in the page, by real events.
//   ['click', selector, text?] ['dbl', selector, text?] ['type', selector, text] ['key', key, selector?] ['drag', selector, [dx, dy]] ['wait', ms] ['js', source] ['blur'] ['pick', select, value or its text]
//   ['scroll', selector, px?]   (px from the top of what scrolls; without it, the element comes to the top). ['js'] needs a page that allows eval.
// A selector may look inside a web component: 'its-tag >>> .button'.
export const steps = async ({ do: list = [] } = {}) => {
  const nap = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const seen = (el) => el.getClientRects().length > 0;
  const find = async (sel, text) => {
    for (let i = 0; i < 60; i++) {
      const [inner, host] = sel.split('>>>').reverse(), el = [...(host ? document.querySelector(host)?.shadowRoot : document)?.querySelectorAll(inner) || []].find((e) => seen(e) && (!text || e.textContent.trim().includes(text)));
      if (el) return el;
      await nap(50);
    }
    throw new Error(`nothing matches ${sel} ${text || ''}`);
  };
  const fire = (el, type, x, y, more = {}) => el.dispatchEvent(new (type.startsWith('pointer') ? PointerEvent : MouseEvent)(type, { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, button: 0, buttons: /up|click/.test(type) ? 0 : 1, pointerId: 1, pointerType: 'mouse', isPrimary: true, view: window, ...more }));
  const middle = (el) => { const b = el.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; };
  const press = (el, detail = 1) => { const [x, y] = middle(el); for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) fire(el, t, x, y, { detail }); };
  for (const [what, a, b] of list) {
    if (what === 'wait') await nap(a);
    if (what === 'js') await (0, eval)(`(async()=>{${a}})()`);
    if (what === 'blur') document.activeElement?.blur();
    if (what === 'click') press(await find(a, b));
    if (what === 'dbl') { const el = await find(a, b), [x, y] = middle(el); press(el); press(el, 2); fire(el, 'dblclick', x, y, { detail: 2 }); }
    if (what === 'type') {
      const el = await find(a); el.focus();
      const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement : HTMLInputElement;
      Object.getOwnPropertyDescriptor(proto.prototype, 'value').set.call(el, b);
      el.dispatchEvent(new InputEvent('input', { bubbles: true, data: b })); el.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (what === 'key') { const el = b ? await find(b) : document.activeElement || document.body; for (const t of ['keydown', 'keyup']) el.dispatchEvent(new KeyboardEvent(t, { key: a, bubbles: true, cancelable: true })); }
    if (what === 'pick') { const el = await find(a), o = [...el.options].find((x) => x.value === b || x.text.trim() === b); el.value = o.value; for (const t of ['input', 'change']) el.dispatchEvent(new Event(t, { bubbles: true })); }
    if (what === 'scroll') { const el = await find(a); if (b === undefined) el.scrollIntoView({ block: 'start', behavior: 'instant' }); else el.scrollTo({ top: b, behavior: 'instant' }); }
    if (what === 'drag') { const el = await find(a), [x, y] = middle(el); fire(el, 'pointerdown', x, y); for (let i = 1; i <= 8; i++) { fire(el, 'pointermove', x + b[0] * i / 8, y + b[1] * i / 8); await nap(16); } fire(el, 'pointerup', x + b[0], y + b[1]); }
    await nap(180);
  }
};
