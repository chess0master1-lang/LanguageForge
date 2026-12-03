// Every maintenance script parses (node --check): a syntax error in a report or factory script must not reach a commit
// unnoticed just because no other test imports it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const files = dir => readdirSync(dir).flatMap(f => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : /\.m?js$/.test(f) ? [p] : []; });

test('scripts: every .mjs/.js under scripts/ passes node --check', () => {
  const bad = [];
  for (const f of files('scripts')) { const r = spawnSync(process.execPath, ['--check', f], { encoding: 'utf8' }); if (r.status !== 0) bad.push(`${f}: ${(r.stderr || '').split('\n').find(l => /Error/.test(l)) || r.status}`); }
  assert.deepEqual(bad, []);
});
