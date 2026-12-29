import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const entries = JSON.parse(readFileSync(new URL('../animations.json', import.meta.url)));
const [action = 'search', ...args] = process.argv.slice(2);
const query = args.join(' ').trim().replace(/[?#].*$/, '').replace(/\/$/, '');
const normalize = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const words = normalize(query).split(' ');
const base = 'https://akshittiwari.cv';
const seen = new Set();
for (const item of entries) {
  assert.match(item.slug, /^[a-z0-9-]+$/);
  assert(!seen.has(item.slug));
  seen.add(item.slug);
  assert.equal(item.page, base + '/animations/' + item.slug);
  assert.equal(item.registry, base + '/r/' + item.slug + '.json');
  assert.equal(item.install, 'npx shadcn@latest add ' + item.registry);
  assert.match(item.sha256, /^[a-f0-9]{64}$/);
}

async function main() {
  if (action === 'search') {
    const matches = entries.filter(x => {
      const text = normalize([x.title, x.slug, x.category, x.description].join(' '));
      return words.every(word => text.includes(word));
    });
    if (!matches.length) throw Error('No matches. Browse ' + base + '/animations');
    for (const x of matches) console.log(x.title, '·', x.category, '·', x.page);
    return;
  }
  if (!['show', 'source', 'offline'].includes(action) || !query)
    throw Error('Use search <words>, show <name or URL>, source <name or URL>, or offline <slug>.');
  const hits = entries.filter(x => x.page === query || x.registry === query ||
    [x.slug, x.title].some(name => normalize(name) === normalize(query)));
  if (hits.length !== 1) throw Error('Use search to find an exact animation URL.');
  const item = hits[0];
  if (action === 'show') return console.log(JSON.stringify(item, null, 2));
  let bytes;
  if (action === 'offline') {
    bytes = readFileSync(new URL('../registry/' + item.slug + '.json', import.meta.url));
  } else {
    const response = await fetch(item.registry, { redirect: 'error', signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw Error('Registry HTTP ' + response.status);
    bytes = Buffer.from(await response.arrayBuffer());
  }
  if (createHash('sha256').update(bytes).digest('hex') !== item.sha256)
    throw Error('Registry changed. Review ' + item.registry + ' before updating the digest.');
  const data = JSON.parse(bytes);
  assert.equal(data.name, item.slug);
  assert(data.files?.length && data.files.every(f => typeof f.content === 'string' && f.content));
  console.log(JSON.stringify(data, null, 2));
}
main().catch(error => {
  console.error(error.message, error.cause?.message ?? '');
  process.exitCode = 1;
});
