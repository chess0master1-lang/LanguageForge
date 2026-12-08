// After rows were removed from sentence packs: record a placeholder for each in pack.gone, by comparison with the committed
// pack (git HEAD), so units and examination reserves keep their contents (js/data/packs.js chunkPack).
// Usage: node scripts/tatoeba/mark_gone.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { rowEase, chunkPack } from '../../js/data/packs.js';
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 29 });
let files = 0, rows = 0, moved = 0;
for (const f of git('diff', '--name-only', 'HEAD', '--', 'data/packs').split('\n').filter(x => x.endsWith('.json'))) {
  const old = JSON.parse(git('show', `HEAD:${f}`)), now = JSON.parse(readFileSync(f, 'utf8'));
  if (!Array.isArray(old.s) || !Array.isArray(now.s) || now.s.length >= old.s.length) continue;
  const have = new Set(now.s.map(r => r[0])), bandNow = new Map(now.s.map(r => [r[0], r[3]])), rank = new Map((old.words || []).map((w, i) => [w[0], i]));
  const gone = new Map((old.gone || []).map(g => [g[1], g])), all = [...old.s];
  for (const g of [...gone.values()].sort((a, b) => a[0] - b[0])) all.splice(g[0], 0, [g[1], '', [], g[2]]);
  now.gone = all.flatMap((r, i) => (have.has(r[0]) && bandNow.get(r[0]) === r[3] ? [] : [gone.get(r[0]) || [i, r[0], r[3], old.ease?.[r[0]] ?? rowEase(r, rank, old.charTokens), r[4] ? 1 : 0]]));
  const { s, words, gone: g, ...head } = now;
  const out = { ...head, gone: g, s, ...(words ? { words } : {}) };
  writeFileSync(f, JSON.stringify(out));
  files++; rows += g.length;
  const ids = p => chunkPack(p).reserved.map(([r]) => r[0]).filter(id => have.has(id)).join();
  if (ids(old) !== ids(out)) { moved++; console.log('reserve moved', f); }
}
console.log(`${files} packs, ${rows} placeholders, ${moved} packs whose reserve moved`);
