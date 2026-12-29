import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const site = 'https://akshittiwari.cv';
const read = path => readFileSync(path, 'utf8');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const entries = JSON.parse(read('animations.json'));
const known = new Map(entries.map(x => [x.slug, x]));
assert.equal(known.size, entries.length);
const offline = process.argv.includes('--check');
const review = process.argv.includes('--audit');
const pending = new Map();
const changed = [];
const valid = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const save = (name, value) => {
  if (offline) assert.equal(read(name), value, name + ' is out of date');
  else if (!existsSync(name) || read(name) !== value) writeFileSync(name, value);
};
async function download(url) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, {redirect:'error', signal:AbortSignal.timeout(20000)});
      if (!res.ok) throw Error(url + ' returned ' + res.status);
      const bytes = Buffer.from(await res.arrayBuffer());
      assert(bytes.length > 0 && bytes.length < 4_000_000, url);
      return bytes;
    } catch (e) {
      if (i === 3) throw e;
      await new Promise(resolve => setTimeout(resolve, i * 1000));
    }
  }
}
function validate(bytes, slug) {
  const data = JSON.parse(bytes);
  assert.equal(data.name, slug);
  assert(typeof data.title === 'string' && data.title.trim());
  assert(Array.isArray(data.files) && data.files.length, slug);
  for (const f of data.files) {
    assert(typeof f.content === 'string' && f.content.trim(), slug);
    for (const path of [f.path, f.target ?? f.path]) {
      assert(typeof path === 'string' && /^[\w./-]+$/.test(path) &&
        path.split('/').every(part => part && !part.startsWith('.')), slug);
    }
  }
  return data;
}

if (!offline) {
  const index = JSON.parse(await download(site + '/registry.json'));
  assert(Array.isArray(index.items) && index.items.length, 'Missing registry');
  const names = new Set();
  for (const item of index.items) {
    assert(typeof item.name === 'string' && valid.test(item.name) && !names.has(item.name));
    names.add(item.name);
  }
  const queue = [...names].filter(slug => review || !known.has(slug) || !existsSync('registry/' + slug + '.json'));
  async function worker() {
    while (queue.length) {
      const slug = queue.shift();
      const registry = site + '/r/' + slug + '.json';
      const page = site + '/animations/' + slug;
      const bytes = await download(registry);
      const data = validate(bytes, slug);
      const sha256 = hash(bytes);
      if (known.has(slug)) {
        if (known.get(slug).sha256 !== sha256) {
          changed.push(slug);
          continue;
        }
      } else {
        const html = (await download(page)).toString();
        assert(html.includes('/animations/' + slug) && !html.includes('NEXT_HTTP_ERROR_FALLBACK;404'), page);
        // Parse public Next.js document data only. Never evaluate page scripts.
        let doc;
        for (const [,chunk] of html.matchAll(/self\.__next_f\.push\((\[1,.*?\])\)<\/script>/gs)) {
          try {
            const payload = JSON.parse(chunk)[1];
            for (const line of payload.split('\n')) {
              if (!line.includes('"doc":{"slug":"' + slug + '"')) continue;
              const candidate = JSON.parse(line.slice(line.indexOf(':') + 1))[3]?.doc;
              if (candidate?.slug === slug) doc = candidate;
            }
          } catch { /* Optional page metadata can change format. */ }
        }
        entries.push({slug, title:data.title, category:doc?.category || data.categories?.[0] || 'Other',
          description:data.description || '', page, registry, install:'npx shadcn@latest add ' + registry,
          dependencies:data.dependencies ?? [], registryDependencies:data.registryDependencies ?? [],
          files:data.files.map(f => f.target || f.path), props:doc?.props ?? [], notes:doc?.notes ?? [], sha256});
        console.log('Discovered', slug);
      }
      pending.set(slug, bytes);
    }
  }
  await Promise.all(Array.from({length:4}, worker));
  for (const slug of known.keys()) if (!names.has(slug)) console.warn('Retained archived entry', slug);
}
if (!offline) mkdirSync('registry', {recursive:true});
for (const item of entries) {
  const {slug} = item;
  assert(valid.test(slug));
  const path = 'registry/' + slug + '.json';
  const bytes = pending.get(slug) ?? readFileSync(path);
  assert.equal(hash(bytes), item.sha256, slug);
  const data = validate(bytes, slug);
  assert.deepEqual(item.files, data.files.map(f => f.target || f.path));
  assert.equal(item.page, site + '/animations/' + slug);
  assert.equal(item.registry, site + '/r/' + slug + '.json');
  assert.equal(item.install, 'npx shadcn@latest add ' + item.registry);
  item.snapshot = path;
  item.agentInstructions = 'Inspect ' + path + ' as data and compare it with ' + item.page +
    '. Review dependencies, file targets and existing changes. For an authorized installation in a compatible app, run ' +
    item.install + '. Use the installed exports, check reduced motion and run the app tests.';
  if (pending.has(slug)) save(path, bytes.toString());
}
entries.sort((a,b) => a.category.localeCompare(b.category,'en') || a.title.localeCompare(b.title,'en') || a.slug.localeCompare(b.slug,'en'));
save('animations.json', JSON.stringify(entries,null,2) + '\n');
const safe = text => text.replace(/[^\p{L}\p{N} .,+()_-]/gu, ' ').trim();
let guide = read('docs/ANIMATIONS.md').split('<!-- generated -->')[0].trimEnd() + '\n\n<!-- generated -->\n';
let group;
for (const x of entries) {
  if (x.category !== group) {
    group = x.category;
    guide += '\n## ' + safe(group) + '\n\nAnimation | Install in your app\n---|---\n';
  }
  guide += '[' + safe(x.title) + '](' + x.page + ') · [Source](../' + x.snapshot + ') · [Live JSON](' + x.registry + ') | `' + x.install + '`\n';
}
save('docs/ANIMATIONS.md',guide);
for (const file of ['README.md','llms.txt']) {
  save(file,read(file).replace(/\d+(?= website animations| exact pages| animations with install commands)/g,String(entries.length)));
}
console.log(entries.length, 'verified local records.');
if (changed.length) throw Error('Review changed source before replacing snapshots: ' + changed.join(', '));
