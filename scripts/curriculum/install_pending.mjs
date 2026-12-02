// Install every factory block that passed the gate and is not yet in the app.
// Usage: node scripts/curriculum/install_pending.mjs <factory dir>
import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const dir = process.argv[2];
let installed = 0, skipped = 0, failed = 0;
const present = (id, block) => block > 1 ? existsSync(`js/data/courses/ext-adv-${id}-${block}.js`) : existsSync(`js/data/courses/ext-adv-${id}.js`) || (existsSync(`js/data/courses/${id}.js`) && /advBlock\(/.test(readFileSync(`js/data/courses/${id}.js`, 'utf8')));
for (const name of readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name)) {
  // <id>-depth: the depth block of a course built in foundation mode (block 1); <id>-low: a later block for gaps below B1 (block 2)
  const id = name.replace(/-(depth|low)$/, ''), block = /-low$/.test(name) ? 2 : 1;
  const sec = `${dir}/${name}/sections.json`;
  if (!existsSync(sec)) continue;
  if (present(id, block)) { skipped++; continue; }
  const r = spawnSync('node', ['scripts/curriculum/attest.mjs', id, sec, '--install', '--block', String(block)], { encoding: 'utf8' });
  const line = r.stdout.split('\n').find(l => l.startsWith(`${id}:`)) || r.stderr.slice(-200);
  console.log(line.trim());
  if (r.status === 0) installed++; else failed++;
}
console.log(`installed ${installed}, already present ${skipped}, failed ${failed}`);
