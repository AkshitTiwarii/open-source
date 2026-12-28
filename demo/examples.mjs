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

const { projects } = await (await fetch('/catalog.json')).json();
const grid = document.querySelector('#grid');
const result = document.querySelector('#result');

function card(title, markup = '') {
  const project = projects.find(p => p.name === title);
  const article = document.createElement('article');
  article.innerHTML = `<h2>${title}<a href="${project.live}" target="_blank" rel="noopener noreferrer">Playground ↗</a></h2><div class="stage">${markup}</div>`;
  const description = document.createElement('p');
  description.textContent = project.summary;
  const actions = document.createElement('div');
  actions.className = 'actions';
  const copy = document.createElement('button');
  const label = project.npm ? 'Copy install' : 'Copy module URL';
  copy.textContent = label;
  copy.setAttribute('aria-label', label + ' for ' + title);
  const command = project.install ?? project.modules[0].url;
  let timer;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(command);
      copy.textContent = 'Copied ✓';
      clearTimeout(timer);
      timer = setTimeout(() => { copy.textContent = label; }, 1800);
    } catch {
      window.prompt('Copy manually', command);
    }
  };
  const source = document.createElement('a');
  source.href = project.sourceStatus === 'public' ? project.repository : 'https://www.npmjs.com/package/' + project.npm;
  source.textContent = project.sourceStatus === 'public' ? 'Source ↗' : 'Package ↗';
  source.target = '_blank';
  source.rel = 'noopener noreferrer';
  actions.append(copy, source);
  article.append(description, actions);
  article.dataset.search = [title, project.summary, project.npm].join(' ').toLowerCase();
  grid.append(article);
  return article.querySelector('.stage');
}

const view = world(card('Pocket Worlds'), { scene: 'coast' });
card('Blinkkin', blinkkin('Akshit', 'Idle', { size: 132 }));
card('Doodlekit', render(rocket, { pen: 'ink', draw: true, idle: 'float' }));
card('Holofoil', '<div id="foil">Northern lights</div>');
const finish = foil('#foil', { finish: 'galaxy' });
card('Partenza', display('flap', { value: 'DELHI', skin: 'airport' }));
card('Penned', '<span id="note">Ship it today</span>');
const mark = pen('#note', 'underline brush');
card('Chartcoal', chart({ type: 'bar', data: { Mon: 3, Tue: 5, Wed: 4, Thu: 7 } }));
const cover = keyart('Midnight train', { size: 'og' });
card('Keyart', cover);
card('Lunetta', svg('laptop', { src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(cover), alt: 'Midnight train' }));
card('Decoupage', '<dc-note color="lemon">Remember the tickets</dc-note>');
if (!customElements.get('dc-note')) throw Error('dc-note registration failed');
const scene = card('Toran', '<button>Throw confetti</button>');
let layer;
scene.querySelector('button').onclick = () => {
  layer?.stop(true);
  layer = play([['confetti', { count: 90 }]], { target: scene });
};
const room = card('Presence', '<div id="room"><button>Join hosted demo</button><p>Shares activity in a public room.</p></div>');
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
function filter() {
  const query = document.querySelector('#find').value.trim().toLowerCase();
  let count = 0;
  for (const card of grid.children) {
    card.hidden = !card.dataset.search.includes(query);
    if (!card.hidden) count++;
  }
  document.querySelector('#empty').hidden = count > 0;
  result.textContent = count + (count === 1 ? ' library' : ' libraries') + ' ready';
}
document.querySelector('#find').addEventListener('input', filter);
filter();
