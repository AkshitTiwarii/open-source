import { createServer } from 'node:http';
import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { relative, sep } from 'node:path';
import { web } from './data.mjs';

const names = web.filter(p => p.npm).map(p => p.npm);
const modules = [...names, '@akshittiwari/doodlekit/stickers/rocket'];
const imports = Object.fromEntries(modules.map(name =>
  [name, '/' + relative('.', fileURLToPath(import.meta.resolve(name))).split(sep).join('/')]));
const html = readFileSync('demo/index.html', 'utf8').replace('<!-- imports -->',
  '<script type="importmap">' + JSON.stringify({ imports }) + '</script>');
const assets = new Map([
  ['/demo/gallery.css', 'text/css'],
  ['/catalog.json', 'application/json'],
  ['/assets/tour.mp4', 'video/mp4'],
  ...['geist','geist-mono','instrument-serif-italic'].map(f => ['/demo/fonts/' + f + '.woff2', 'font/woff2'])
]);
const roots = ['demo', '.local', ...names.map(n => 'node_modules/' + n)].map(d => realpathSync(d) + sep);
const server = createServer((req, res) => {
  try {
    const path = new URL(req.url, 'http://127.0.0.1').pathname;
    if (path === '/') {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.end(html);
    }
    if (assets.has(path)) {
      const body = readFileSync('.' + path);
      res.setHeader('Content-Type', assets.get(path));
      return res.end(body);
    }
    if (!/^[\w@./-]+\.m?js$/.test(path) || path.includes('..')) throw Error();
    const file = realpathSync('.' + path);
    if (!roots.some(root => file.startsWith(root))) throw Error();
    const body = readFileSync(file);
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
server.listen(4173, '127.0.0.1', () => console.log('Open http://127.0.0.1:4173/ · Ctrl+C to stop'));
