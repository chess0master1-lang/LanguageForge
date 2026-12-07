// Guarded commit (CLAUDE.md): runs the full test suite quietly and commits the given paths only when nothing fails.
// Usage: node scripts/dev/ship.mjs "<message>" <path> [path...]
// Never stages anything but the listed paths (no `git add -A`); appends the co-author line.
import { spawnSync } from 'node:child_process';
const [msg, ...paths] = process.argv.slice(2);
if (!msg || !paths.length) { console.error('usage: node scripts/dev/ship.mjs "<message>" <path> [path...]'); process.exit(2); }
const t = spawnSync(process.execPath, ['scripts/dev/check.mjs'], { encoding: 'utf8', maxBuffer: 1 << 28 });
process.stdout.write(t.stdout);
if (t.status !== 0 || !/ℹ fail 0/.test(t.stdout)) { console.log('NOT COMMITTED: tests failing'); process.exit(1); }
const git = (...a) => spawnSync('git', a, { encoding: 'utf8' });
// a virus scanner can hold a freshly written object for a moment (“Permission denied”): try again, objects already written stay
let add = git('add', '--', ...paths);
for (let i = 0; i < 5 && add.status !== 0 && /Permission denied/.test(add.stderr); i++) add = git('add', '--', ...paths);
if (add.status !== 0) { console.log(add.stderr.trim()); process.exit(1); }
const c = git('commit', '-q', '-m', `${msg}\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`);
if (c.status !== 0) { console.log((c.stdout + c.stderr).trim().slice(-600)); process.exit(1); }
console.log(git('log', '--oneline', '-1').stdout.trim());
