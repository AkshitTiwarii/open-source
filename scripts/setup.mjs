import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { pocket, sha256 } from './data.mjs';

await mkdir('.local', { recursive: true });
for (const { file, url, sha256: expected } of pocket.modules) {
  const path = '.local/' + file;
  const cached = await readFile(path).catch(error => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (cached) {
    if (sha256(cached) !== expected) throw Error('Inspect or move the modified file before retrying: ' + path);
    continue;
  }
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw Error(url + ' returned ' + response.status);
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (sha256(bytes) !== expected) throw Error('Unexpected download for ' + file);
  await writeFile(path, bytes, { flag: 'wx' });
}
await import('./check.mjs');
