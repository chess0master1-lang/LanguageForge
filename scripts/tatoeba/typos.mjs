// Likely typing errors in a language's community sentences, for a person or author to judge: words that occur once, that no
// word list knows, and that are one letter away from a common word.   node scripts/tatoeba/typos.mjs <ids…>
import { readFileSync } from 'node:fs';
import { wiktForms } from '../curriculum/wiktforms.mjs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url), P = await import(new URL('js/data/packs.js', root)); P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
for (const id of process.argv.slice(2)) {
  const c = await P.ensureCourse(id), forms = wiktForms(id), n = new Map(), where = new Map(), sents = c.vocab.filter(v => v.sentence);
  for (const v of sents) for (const w of new Set(v.t.match(/[\p{L}\p{M}]+/gu) || [])) if (!/^\p{Lu}/u.test(w)) { n.set(w, (n.get(w) || 0) + 1); where.set(w, v); }
  const common = new Map([...n].filter(x => x[1] >= 5)), abc = [...new Set([...common.keys()].join(''))], out = [];
  for (const [w, k] of n) {
    if (k > 1 || w.length < 5 || forms.has(w)) continue;
    const a = [...w], near = [];
    for (let i = 0; i <= a.length; i++) {
      const t = [a.slice(0, i), a.slice(i)]; if (i < a.length) near.push([...t[0], ...t[1].slice(1)].join('')); if (i < a.length - 1) near.push([...t[0], a[i + 1], a[i], ...t[1].slice(2)].join(''));
      for (const l of abc) { near.push([...t[0], l, ...t[1]].join('')); if (i < a.length) near.push([...t[0], l, ...t[1].slice(1)].join('')); }
    }
    const best = near.filter(x => common.has(x)).sort((x, y) => common.get(y) - common.get(x))[0];
    if (best) out.push([w, best, common.get(best), where.get(w)]);
  }
  console.log('##', id, 'sentences', sents.length, 'suspects', out.length);
  for (const [w, b, k, v] of out.sort((x, y) => y[2] - x[2])) console.log(`${v.id}\t${w} → ${b} (${k})\t${v.t}\t${v.en}`);
}
