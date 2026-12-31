// The film on Supper's new page. Supper is made up; its screens are its own, saved by demos/landing/supper/shots.mjs.
import { film } from '../_landing/film.js';
import * as now from './supper.shots.js';

const GET = { label: 'Start planning', href: '#install' };
const cloth = (ground) => { ground.style.background = 'repeating-linear-gradient(90deg, rgb(120 20 8 / .3) 0 44px, transparent 44px 88px), repeating-linear-gradient(rgb(120 20 8 / .3) 0 44px, transparent 44px 88px), var(--fl-ground)'; };
const LIST = { narrow: [560, 40, 400, 420] };

export const supper = ({ css, shots } = now, colors = { ground: '#c43d28', deep: '#a32c19' }) => film({
  name: 'Supper', css, shots,
  colors: { soft: 'rgb(255 255 255 / .9)', ...colors },
  ground: cloth,
  screen: { width: 960, height: 570, slots: { app: { radius: 14, shadow: '0 24px 60px rgb(20 8 4 / .4)' } } },
  open: { title: 'Dinner, decided.', lede: 'Plan the week, and the shopping list writes itself.', actions: [GET], show: { app: 'week' } },
  chapters: [
    { id: 'plan', name: 'Plan the week', play: (s) => s
      .show({ app: 'held' }, { how: 'cut' })
      .look('all', { dur: 0, narrow: [0, 40, 500, 530] })
      .say('Drag a dish onto a day').wait(1.2)
      .drag('app', '.held', [250, 58], 1.3, { carry: '.held', fn: (k, at) => at.find('app', '[data-day=Thu]').classList.toggle('over', k > .55) })
      .show({ app: 'planned' }).wait(1)
      .say('and the list fills itself')
      .look([520, 50, 440, 330], LIST).rest(1) },

    { id: 'people', name: 'Set the table', play: (s) => s
      .show({ app: 'planned' }, { how: 'cut' })
      .look('all', { dur: 0, ...LIST, narrow: [560, 0, 400, 460] })
      .say('One more for dinner?').rest()
      .click('app', '.more').show({ app: 'three' })
      .look([520, 0, 440, 330], { narrow: [560, 0, 400, 460] }).wait(2.4) },

    { id: 'shop', name: 'Shop', play: (s) => s
      .show({ app: 'three' }, { how: 'cut' })
      .say('Tick it off in the shop').look([520, 50, 440, 330], { dur: .7, ...LIST }).wait(1.4)
      .click('app', '.list li:nth-child(1)', { ax: .1 }).set('app', '.list li:nth-child(1)', { add: 'got' }).wait(.3)
      .click('app', '.list li:nth-child(2)', { ax: .1, dur: .5 }).set('app', '.list li:nth-child(2)', { add: 'got' }).rest(1) },
  ],
  end: { title: 'Supper', lede: 'Plan the week, and the shopping list writes itself.', actions: [GET], show: { app: 'three' } },
  cta: GET,
});
export default supper();
