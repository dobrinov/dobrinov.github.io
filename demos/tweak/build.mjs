// Puts Tweak's own overlay (extension/content.js, from a checkout next to this repository) over its practice shop app, as the app is
// and with the change the film's comment asks for. Tweak talks to a stand-in for the extension, so no agent runs.
//   node demos/tweak/build.mjs && node ../landingpage/bin/landing.mjs capture demos/tweak/shots.mjs
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { launch, serve } from '../../../landingpage/bin/chrome.mjs';

const here = fileURLToPath(new URL('.', import.meta.url)), tweak = `${here}../../../tweak/`, out = `${here}_site/`;
const swap = (file, from, to) => { const s = readFileSync(file, 'utf8'); if (!s.includes(from)) throw new Error(`${file} has no ${from}`); writeFileSync(file, s.replace(from, to)); };
rmSync(out, { recursive: true, force: true });
for (const v of ['before', 'after']) {
  cpSync(`${tweak}bridge/playground`, `${out}${v}`, { recursive: true });
  cpSync(`${tweak}extension/content.js`, `${out}${v}/tweak.js`);
}
swap(`${out}after/components/ProductCard.js`, '{ name, swatch }', '{ name, swatch, price }');
swap(`${out}after/components/ProductCard.js`, '<h2>${name}</h2>', '<h2>${name}</h2>\n      <p class="price">£${price / 100}</p>');
writeFileSync(`${out}after/styles.css`, readFileSync(`${out}after/styles.css`, 'utf8') + '\n.price { margin: -6px 0 0; font-size: 14px; color: #57534E; }\n');

// What the browser hands Tweak when it takes a picture: the page with the film's retouched headline.
const site = await serve(out), chrome = await launch(), page = await chrome.page({ width: 1120, height: 680 });
await page.open(`${site.url}/after/index.html`);
await page.run("new Promise((ok) => setTimeout(ok, 400)).then(() => { document.querySelector('.hero h1').textContent = 'New for spring: three papers.'; })");
writeFileSync(`${out}page.png`, await page.picture());
await chrome.close(); await site.close();
