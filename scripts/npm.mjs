import { readFileSync } from 'node:fs';

const records = JSON.parse(readFileSync(new URL('../npm.json', import.meta.url)));
const query = process.argv.slice(2).join(' ').trim().toLowerCase();
if (!query) {
  for (const pkg of records) console.log(pkg.install, '·', pkg.description ?? '');
} else {
  const pkg = records.find(x => x.name === query);
  if (!pkg) {
    console.error('Unknown package. Run node scripts/npm.mjs to see published names.');
    process.exitCode = 1;
  } else {
    console.log(JSON.stringify(pkg, null, 2));
  }
}
