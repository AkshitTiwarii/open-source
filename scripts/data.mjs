import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

export const { projects, owner } = JSON.parse(readFileSync(new URL('../catalog.json', import.meta.url)));
export const web = projects.filter(project => project.group === 'web');
export const pocket = web.find(project => project.id === 'pocket-worlds');
export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
