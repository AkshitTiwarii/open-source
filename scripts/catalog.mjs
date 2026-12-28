import { projects, owner } from './data.mjs';

const query = process.argv.slice(2).join(' ').toLowerCase();
if (!query) {
  for (const project of projects) console.log(project.id, '·', project.name, '·', project.summary);
} else {
  const project = projects.find(p =>
    [p.id, p.name, p.npm, ...p.companions?.map(c => c.npm) ?? []]
      .some(name => name?.toLowerCase() === query));
  if (!project) {
    console.error('Unknown project. Run npm run catalog to list project IDs.');
    process.exitCode = 1;
  } else {
    console.log(JSON.stringify({ owner, project }, null, 2));
  }
}
