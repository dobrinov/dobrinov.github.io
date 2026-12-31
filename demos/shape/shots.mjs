// What the film on /tools/shape/ shows: Shape's editor on the made-up boards in boards/. project.sh opens it and says how to run this.
import { steps } from '../steps.mjs';

// Nothing is saved to the boards, so every screen starts from the same one.
const HOLD = ['js', "const f = window.fetch; window.fetch = (u, o) => o?.method === 'PUT' ? new Promise(() => {}) : f(u, o);"];
const at = (file, list = [], data = {}) => ({ page: `http://127.0.0.1:5541/?file=${file}.shape`, data: { ...data, do: [HOLD, ['wait', 900], ...(list[0]?.[2] === 'Full board' || list[0]?.[2] === 'Delivery' ? [list[0], ['click', '.dge-minimap-btn'], ...list.slice(1)] : [['click', '.dge-minimap-btn'], ...list])] } });
const FULL = [['click', 'button', 'Full board'], ['wait', 500]];
const TAB = [['js', "const t = [...document.querySelectorAll('.dge-canvas svg text')].find((x) => x.textContent.includes('Tool library')), b = t.getBoundingClientRect(); for (const k of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) t.dispatchEvent(new (k[0] === 'p' ? PointerEvent : MouseEvent)(k, { bubbles: true, clientX: b.x + 20, clientY: b.y + 8, button: 0, pointerId: 1 }));"], ['key', 'Tab', '.dge-canvas'], ['wait', 300]];
const ADD = [['click', '.dge-ai-fab'], ['click', 'button', 'Add what you know'], ['wait', 300]];
const NOTES = 'Neighbours only, with a small deposit by card. Free to join. Lenders add a photo and say when it’s free.';
const ASK = [['click', '.dge-ai-fab'], ['click', 'button', 'Ask'], ['wait', 300]];
const SEND = [['type', '.dge-ask-box textarea', 'When can we open to everyone?'], ['click', '.dge-ask-box button.primary'], ['wait', 300]];
export default {
  out: '../../public/tools/shape/shape.shots.js',
  defaults: { size: [1240, 740], after: steps, wait: 500 },
  shots: {
    start: at('start'), typed: at('typed'), grown: at('grown'),
    menu: at('board', [...FULL, ['click', '.dge-ai-fab']]),
    adding: at('typed', ADD),
    filled: at('typed', [...ADD, ['type', '.dge-modal textarea', NOTES], ['js', "const f = window.fetch; window.fetch = (u, o) => String(u).startsWith('api/ai') && o ? new Promise(() => {}) : f(u, o);"], ['click', '.dge-modal button.primary'], ['wait', 500], ['js', "document.querySelector('.dge-busy').style.backdropFilter = 'none'"]]), // Chrome mirrors the board in it once the window is scaled.
    added: at('typed', [...ADD, ['type', '.dge-modal textarea', NOTES], ['click', '.dge-modal button.primary'], ['wait', 1800], ['key', 'f', '.dge-canvas'], ['wait', 400]]),
    picked: at('start', TAB.slice(0, 1)), topic: at('start', TAB),
    blocks: at('grown', [['click', 'button', 'Blocks']]),
    board: at('board', FULL), moved: at('moved', FULL),
    asking: at('board', [...FULL, ...ASK]),
    thinking: at('board', [...FULL, ['js', "const f = window.fetch; window.fetch = (u, o) => String(u).startsWith('api/ai') && o ? new Promise(() => {}) : f(u, o);"], ...ASK, ...SEND]),
    answered: at('board', [...FULL, ...ASK, ...SEND, ['wait', 1200]]),
    choose: at('board'),
    delivery: at('board', [['click', 'button', 'Delivery'], ['wait', 900]]),
    late: at('moved', [['click', 'button', 'Delivery'], ['wait', 900]]),
    share: at('board', [...FULL, ['click', '.dge-share']]),
  },
};
