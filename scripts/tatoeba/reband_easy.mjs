// Sentences the frequency estimate placed too high, read one by one and moved to A1: in agglutinating languages a word such as
// "വിദ്യാർത്ഥിയാണ്" is rare as a form although the sentence is a first-week one. Model-assisted, awaiting native-speaker review.
// Each leaves a placeholder in its old band (pack.gone, js/data/packs.js), so that band's lessons and reserves stay as they were.
// Usage: node scripts/tatoeba/reband_easy.mjs, then python -I scripts/tatoeba/make_index.py. Running it twice changes nothing.
import { readFileSync, writeFileSync } from 'node:fs';
import { rowEase } from '../../js/data/packs.js';
const A1 = {
  mal: [2187405, 766344, 2187350, 770384, 759869, 924864, 780412, 817304, 679362, 674303, 665315, 2296506, 6402551, 766343, 5494139, 653488, 772212, 652319, 1776842,
    789565, 2730713, 670455, 2296454, 1778138, 2730711, 790023, 651275, 765300, 5494550, 780453, 660531, 655868, 2073515, 759824, 2730720, 781624, 950161, 2730712, 654483,
    780455, 7902066, 711691, 766139, 653465, 2730719, 2193223],
  tel: [1098676, 3939570, 1098720, 3534751, 1098745, 7217010, 7217039, 7217008, 3939569, 1098701, 1098680, 1098684, 7207803, 7217073, 7217020, 7210865, 1098692, 7210901, 7233094, 4642416, 3543074, 1098753, 13348848, 10775023, 1098743, 1098694, 7210873, 7207645],
  guj: [3268834, 3242672, 3242671, 3242680, 3268836, 3242683, 3268750, 3242679, 3242684, 3268767, 3936565, 6171281, 3242681, 3185636, 3238180, 3238181, 3242688, 3268755, 3570659, 3774254],
};
const JOBS = [...Object.entries(A1).map(([c, ids]) => [c, ids, 'A1']), ['tel', [13348801], 'B1']];   // the last one was placed too low ("The middle class is struggling.")
for (const [code, ids, to] of JOBS) {
  const f = `data/packs/${code}.json`, p = JSON.parse(readFileSync(f, 'utf8')), rank = new Map((p.words || []).map((w, i) => [w[0], i]));
  const gone = [...(p.gone || [])], full = [...p.s];
  for (const g of [...gone].sort((a, b) => a[0] - b[0])) full.splice(g[0], 0, null);
  const move = full.flatMap((r, i) => (r && ids.includes(r[0]) && r[3] !== to ? [[r, i]] : []));
  if (!move.length) { console.log(code, 'nothing to move'); continue; }
  for (const [r, i] of move) { gone.push([i, r[0], r[3], rowEase(r, rank, p.charTokens), r[4] ? 1 : 0]); }
  const moving = new Set(move.map(m => m[0]));
  const s = [...p.s.filter(r => !moving.has(r)), ...move.map(([r]) => r.with(3, to))];
  p.bands = Object.fromEntries(['A1', 'A2', 'B1', 'B2', 'C1'].map(b => [b, s.filter(r => r[3] === b).length]));
  const { words, s: _, gone: __, ...head } = p;
  writeFileSync(f, JSON.stringify({ ...head, gone: gone.sort((a, b) => a[0] - b[0]), s, ...(words ? { words } : {}) }));
  console.log(code, 'moved', move.length, p.bands);
}
