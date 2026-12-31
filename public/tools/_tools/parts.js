// The frames the tools' films show products in: a Mac window's buttons, a browser's bar, a terminal.
const dot = (c) => `<i style="background:${c}"></i>`;
const LIGHTS = `<span class="lights">${dot('#ff5f57')}${dot('#febc2e')}${dot('#28c840')}</span>`;
const LIGHTS_CSS = '.lights{display:flex;gap:8px}.lights i{width:12px;height:12px;border-radius:50%;box-shadow:inset 0 0 0 .5px rgb(0 0 0/.18)}';
const FONT = '-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,sans-serif', MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
export const WINDOW = '0 0 0 1px rgb(6 12 24 / .28), 0 28px 70px rgb(3 8 18 / .5)';

export const lights = { html: LIGHTS, css: LIGHTS_CSS };

// The whole window: put the page over it, 40 px down.
export const browser = (address) => ({
  html: `<div class="b"><div class="bar">${LIGHTS}<span class="at">${address}</span></div></div>`,
  css: `${LIGHTS_CSS}.b{height:100%;background:#fff}.bar{position:relative;display:flex;align-items:center;height:40px;box-sizing:border-box;padding:0 14px;background:#e9ebef;border-bottom:1px solid #d5d8de}.at{position:absolute;left:50%;top:7px;transform:translateX(-50%);min-width:38%;box-sizing:border-box;padding:0 16px;border-radius:7px;background:#fff;color:#4a5160;font:13px/26px ${FONT};text-align:center;white-space:nowrap}`,
});

// Lines are { id, text, tone: 'you' | 'ok' | 'dim' | 'bad' | 'warn' }; a line with `prompt` starts with it. Lines with `off` wait to be shown.
export const terminal = (title, lines, { size = 17 } = {}) => ({
  html: `<div class="t"><div class="bar">${LIGHTS}<span class="at">${title}</span></div><div class="in">${lines.map((l) => `<p id="${l.id}" class="${l.tone || ''}"${l.off ? ' style="opacity:0"' : ''}>${l.prompt ? `<b>${l.prompt}</b> ` : ''}<span>${l.text ?? ''}</span></p>`).join('')}</div></div>`,
  css: `${LIGHTS_CSS}.t{height:100%;background:#10151f;color:#e8ecf3}.bar{position:relative;display:flex;align-items:center;height:40px;padding:0 14px;background:#1b2230}.at{position:absolute;left:0;right:0;text-align:center;color:#a9b3c4;font:13px ${FONT}}.in{padding:22px 26px}p{margin:0 0 9px;min-height:1.5em;font:${size}px/1.5 ${MONO};white-space:pre-wrap}b{color:#7fd1a8;font-weight:600}.ok{color:#7fd1a8}.dim{color:#a9b3c4}.bad{color:#ff9d94}.warn{color:#f3c969}`,
});
