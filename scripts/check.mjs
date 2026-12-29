import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { projects, web, pocket, sha256 } from './data.mjs';

const read = path => readFileSync(path, 'utf8');
const readme = read('README.md');
const expanded = read('docs/EXPANDED.md');
const agentMap = read('llms.txt');
const animations = JSON.parse(read('animations.json'));
const directory = read('docs/ANIMATIONS.md');
assert.ok(animations.length && readme.includes(animations.length + ' website animations'));
assert.equal(new Set(animations.map(x => x.slug)).size, animations.length);
for (const x of animations) {
  assert.ok(x.files.length && x.files.every(Boolean), x.slug);
  assert.ok([x.page, x.registry, x.install].every(value => directory.includes(value)), x.slug);
  assert.equal(x.page, 'https://akshittiwari.cv/animations/' + x.slug);
  assert.equal(x.registry, 'https://akshittiwari.cv/r/' + x.slug + '.json');
  assert.equal(x.install, 'npx shadcn@latest add ' + x.registry);
  assert.match(x.sha256, /^[a-f0-9]{64}$/);
}
console.log(animations.length + ' animation records checked offline.');
const prompt = read('SETUP-PROMPT.md').split('```text')[1].split('```')[0].trim();
assert.ok(readme.includes(prompt), 'Keep the two copies of the setup prompt in sync');
const manifest = JSON.parse(read('package.json'));
const packages = projects.flatMap(p => [p, ...p.companions ?? []]).filter(p => p.npm);
assert.equal(new Set(packages.map(p => p.npm)).size, packages.length);
assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
assert.equal(Object.keys(manifest.dependencies).length, web.length - 1);

for (const p of packages) {
  assert.ok((readme.includes(p.npm) || expanded.includes(p.npm)) && agentMap.includes(p.npm), p.npm);
}
for (const item of projects) {
  if (item.sourceStatus === 'private') assert(!readme.includes(item.live) && !readme.includes(item.repository), item.name);
  for (const doc of [item.sourceStatus === 'private' ? expanded : readme, agentMap]) {
    assert.ok(doc.includes(item.live) && doc.includes(item.repository), item.name);
  }
  assert.equal(new URL(item.live).protocol, 'https:');
  assert.equal(new URL(item.repository).host, 'github.com');
  assert.ok(['public', 'private'].includes(item.sourceStatus));
}
for (const mod of pocket.modules) {
  const file = '.local/' + mod.file;
  assert.equal(sha256(readFileSync(file)), mod.sha256, file);
  await import('../' + file);
}
for (const p of web.filter(p => p.npm)) {
  const dir = 'node_modules/' + p.npm + '/';
  const pkg = JSON.parse(read(dir + 'package.json'));
  assert.equal(pkg.version, p.version, p.npm);
  assert.equal(manifest.dependencies[p.npm], p.version);
  assert.equal(Object.keys(pkg.dependencies ?? {}).length, 0, p.npm);
  assert.ok(read(dir + 'llms.txt').includes(p.npm));
  assert.ok(import.meta.resolve(p.npm).startsWith('file:'));
  // Custom elements need a DOM. The browser demo checks registration.
  if (p.entry !== 'side-effect') {
    const api = await import(p.npm);
    assert.equal(typeof api[p.entry], 'function', p.npm + ' / ' + p.entry);
  }
}
const { chart } = await import('chartcoal');
assert.match(chart({ type: 'bar', data: { Mon: 3, Tue: 5 } }), /<svg/);
console.log(web.length + ' libraries checked. Run npm run demo for the browser examples.');
