// One command for the derived reports after content lands: registry → depth (complete) → journeys (complete) → dossiers
// → task queue. Usage: node scripts/dev/refresh.mjs   (several minutes; run detached and read the last lines)
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const run = (...a) => { const out = execFileSync('node', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 28 }); return out.trim().split('\n').pop(); };
console.log('registry:', run('scripts/report/registry.mjs').slice(0, 80));
const reg = JSON.parse(readFileSync('data/registry.json', 'utf8'));
const done = reg.languages.filter(l => l.matrix?.complete).map(l => l.id);
console.log(`complete ${done.length}: ${done.join(' ')}`);
console.log('depth:', run('scripts/report/depth.mjs', 'complete'));
console.log('journeys:', run('scripts/report/simulate.mjs', done.join(','), '3'));
console.log('dossiers:', run('scripts/report/dossier.mjs', 'complete'));
console.log('tasks:', execFileSync('node', ['scripts/dev/tasks.mjs'], { encoding: 'utf8' }).trim().split('\n').join(' | '));
console.log(run('scripts/report/progress.mjs'));
