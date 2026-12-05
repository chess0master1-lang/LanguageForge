// Usage: node scripts/listening/reindex.mjs
// Rebuild data/packs/dictation-index.json from the slr_*.json packs on disk (concurrent builds can clobber each other's entry).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const root = new URL('../../data/packs/', import.meta.url);
const packs = readdirSync(root).filter(f => /^slr_[a-z]+\.json$/.test(f)).map(f => JSON.parse(readFileSync(new URL(f, root), 'utf8')));
const idx = { source: 'OpenSLR crowdsourced speech corpora (Google), CC BY-SA 4.0',
  packs: packs.map(p => ({ code: p.code, id: p.code.slice(4), name: p.name, script: p.script, dir: p.dir, bcp47: p.bcp47, n: p.s.length, bands: p.bands, audio: p.audioCount })) };
writeFileSync(new URL('dictation-index.json', root), JSON.stringify(idx, null, 0));
console.log(idx.packs.map(p => `${p.id}:${p.n}`).join(' '));
