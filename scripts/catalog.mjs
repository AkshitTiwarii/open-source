import { projects, owner } from './data.mjs';
import { readFileSync } from 'node:fs';
const releases = JSON.parse(readFileSync(new URL('../npm.json', import.meta.url)));

const query = process.argv.slice(2).join(' ').toLowerCase();
if (!query) {
  for (const project of projects) console.log(project.id, '·', project.name, '·', project.summary);
  const listed = new Set(projects.flatMap(p => [p.npm, ...(p.companions ?? []).map(c => c.npm)]));
  for (const pkg of releases.filter(x => !listed.has(x.name))) console.log(pkg.name, '·', pkg.description ?? '');
} else {
  const project = projects.find(p =>
    [p.id, p.name, p.npm, ...p.companions?.map(c => c.npm) ?? []]
      .some(name => name?.toLowerCase() === query));
  const latestRelease = releases.find(p => p.name === query) ??
    releases.find(p => p.name === project?.npm);
  if (!project && !latestRelease) {
    console.error('Unknown project. Run npm run catalog to list project IDs.');
    process.exitCode = 1;
  } else {
    console.log(JSON.stringify({ owner, project, latestRelease }, null, 2));
  }
}
