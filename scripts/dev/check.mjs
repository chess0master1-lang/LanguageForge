// Quiet test runner (token efficiency, CLAUDE.md): runs node --test and prints only failures and the summary.
// Usage: node scripts/dev/check.mjs [test files...]   (default: every tests/*.test.mjs)
// Exit code is node --test's own, so a failure is never hidden.
import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
const files = process.argv.slice(2);
const targets = files.length ? files : readdirSync('tests').filter(f => f.endsWith('.test.mjs')).map(f => `tests/${f}`);
const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', ...targets], { encoding: 'utf8', maxBuffer: 1 << 28 });
const lines = (r.stdout + r.stderr).split(/\r?\n/);
const out = [];
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (/^\s*✖/.test(l) && !/^✖ failing tests:/.test(l)) {          // a failing test and its first lines of cause
    out.push(l);
    for (let j = i + 1; j < Math.min(i + 12, lines.length) && !/^\s*[✔✖]/.test(lines[j]); j++) if (lines[j].trim()) out.push(lines[j]);
  } else if (/^ℹ (tests|pass|fail|cancelled|duration_ms)/.test(l)) out.push(l);
}
console.log([...new Set(out)].join('\n') || (r.stdout + r.stderr).slice(-2000));
process.exit(r.status ?? 1);
