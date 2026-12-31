// Supper's own screens, for the film on Supper's new page.
//   node ../landingpage/bin/landing.mjs capture demos/landing/supper/shots.mjs
const hold = () => { const d = document.querySelector('[data-dish=tacos]'), r = d.getBoundingClientRect(); d.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: r.x + 30, clientY: r.y + 30 })); };

export default {
  serve: '.',
  out: '../../../public/tools/landing/supper.shots.js',
  defaults: { page: 'app.html', size: [960, 570] },
  shots: {
    week: {},
    held: { after: hold },
    planned: { after: () => supper.put('Thu', 'tacos') },
    three: { after: () => { supper.put('Thu', 'tacos'); supper.feed(3); } },
  },
};
