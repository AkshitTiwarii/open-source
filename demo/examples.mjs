import { world } from '../.local/worlds.mjs';
import { presence } from 'presence-room';
import { blinkkin } from 'blinkkin';
import { render } from '@akshittiwari/doodlekit';
import { rocket } from '@akshittiwari/doodlekit/stickers/rocket';
import { foil } from 'holofoil';
import { render as display } from 'partenza';
import { pen } from 'penned';
import { chart } from 'chartcoal';
import keyart from '@akshittiwari/keyart';
import { svg } from 'lunetta';
import 'decoupage';
import { play } from '@akshittiwari/toran';

function card(title, domain, markup = '') {
  const article = document.createElement('article');
  article.innerHTML = `<h2>${title}<a href="https://${domain}.akshittiwari.cv" target="_blank" rel="noopener noreferrer">Playground ↗</a></h2><div class="stage">${markup}</div>`;
  document.querySelector('#grid').append(article);
  return article.querySelector('.stage');
}

const view = world(card('Pocket Worlds', 'pocketworlds'), { scene: 'coast' });
card('Blinkkin', 'blinkkin', blinkkin('Akshit', 'Idle', { size: 132 }));
card('Doodlekit', 'doodlekit', render(rocket, { pen: 'ink', draw: true, idle: 'float' }));
card('Holofoil', 'holofoil', '<div id="foil">Northern lights</div>');
const finish = foil('#foil', { finish: 'galaxy' });
card('Partenza', 'partenza', display('flap', { value: 'DELHI', skin: 'airport' }));
card('Penned', 'penned', '<span id="note">Ship it today</span>');
const mark = pen('#note', 'underline brush');
card('Chartcoal', 'chartcoal', chart({ type: 'bar', data: { Mon: 3, Tue: 5, Wed: 4, Thu: 7 } }));
const cover = keyart('Midnight train', { size: 'og' });
card('Keyart', 'keyart', cover);
card('Lunetta', 'lunetta', svg('laptop', { src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(cover), alt: 'Midnight train' }));
card('Decoupage', 'decoupage', '<dc-note color="lemon">Remember the tickets</dc-note>');
if (!customElements.get('dc-note')) throw Error('dc-note registration failed');
const scene = card('Toran', 'toran', '<button>Throw confetti</button>');
let layer;
scene.querySelector('button').onclick = () => {
  layer?.stop(true);
  layer = play([['confetti', { count: 90 }]], { target: scene });
};
const room = card('Presence', 'presence', '<div id="room"><button>Join hosted demo</button><p>Shares activity in a public room.</p></div>');
const join = room.querySelector('button');
let disconnect;
join.onclick = () => {
  if (disconnect) {
    disconnect();
    disconnect = undefined;
  } else {
    disconnect = presence({ room: 'akshit-library-demo', chat: false });
  }
  join.textContent = disconnect ? 'Leave demo' : 'Join hosted demo';
};
window.addEventListener('pagehide', event => {
  if (event.persisted) return;
  view.destroy();
  finish.destroy();
  mark.remove();
  layer?.stop(true);
  disconnect?.();
});
document.querySelector('#result').textContent = '12 libraries ready';
