// After sentences were corrected in packs: keep the ease each one had in the committed pack (git HEAD) in pack.ease, so that a
// corrected spelling moves no sentence between lessons and examinations (js/data/packs.js chunkPack). Run it after mark_gone.mjs.
// Usage: node scripts/tatoeba/pin_ease.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { rowEase, chunkPack } from '../../js/data/packs.js';
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 29 });
let pinned = 0, moved = 0;
for (const f of git('diff', '--name-only', 'HEAD', '--', 'data/packs').split('\n').filter(x => x.endsWith('.json'))) {
  const old = JSON.parse(git('show', `HEAD:${f}`)), now = JSON.parse(readFileSync(f, 'utf8'));
  if (!Array.isArray(old.s) || !Array.isArray(now.s)) continue;
  const rank = p => new Map((p.words || []).map((w, i) => [w[0], i])), ro = rank(old), rn = rank(now), before = new Map(old.s.map(r => [r[0], r]));
  const ease = {};
  for (const r of now.s) {
    const b = before.get(r[0]); if (!b) continue;
    const was = old.ease?.[r[0]] ?? rowEase(b, ro, old.charTokens);
    if (was !== rowEase(r, rn, now.charTokens)) ease[r[0]] = was;
  }
  const { s, words, gone, ease: _, ...head } = now;
  const out = { ...head, ...(gone ? { gone } : {}), ...(Object.keys(ease).length ? { ease } : {}), s, ...(words ? { words } : {}) };
  if (JSON.stringify(out) !== JSON.stringify(now)) writeFileSync(f, JSON.stringify(out));
  pinned += Object.keys(ease).length;
  const have = new Set(s.map(r => r[0])), ids = p => chunkPack(p).reserved.map(([r]) => r[0]).filter(id => have.has(id)).join();
  if (ids(old) !== ids(out)) { moved++; console.log('reserve still moved', f); }
}
console.log(`${pinned} sentences pinned, ${moved} packs whose reserve moved`);
