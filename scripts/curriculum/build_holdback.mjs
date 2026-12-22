// Which lesson material must go so that examination sentences are really unseen: data/holdback/<course id>.json
//   { twins: [sentence ids that leave their unit], examples: [word ids that lose their example], passages: [reading passages left out] }
//
// Usage: node scripts/curriculum/build_holdback.mjs [--check] [ids…]     (default: every course with a complete matrix)
//
// Per level the script protects up to 14 recordings and 44 other sentences of the examination reserve (two papers, js/core/proof.js), those that stand
// nowhere else first, then those that cost the lessons least. A sentence quoted in a grammar topic, dialogue or recorded passage is never protected:
// exam.js leaves it out once the learner has met it. Run again after packs, patterns, passages or word lists change; tests/holdback.test.mjs checks it.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url), at = p => new URL(p, root);
await import('../../js/data/courses/index.js');
const P = await import('../../js/data/packs.js'), { plain } = await import('../../js/core/exam.js'), { audioUrlOf } = await import('../../js/core/exercises.js');
export const RECORDED = 14, TEXT = 44, UNIT_LEFT = 6;
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

export function holdback(course) {
  const held = course.vocab.filter(v => v.reserved && v.sentence), texts = new Set(held.map(v => plain(v.t))), info = new Map([...texts].map(x => [x, { twins: [], examples: [], passages: [], fixed: false }]));
  const fix = t => { const i = info.get(plain(t)); if (i) i.fixed = true; }, inUnit = {};
  for (const v of course.vocab) if (!v.reserved) {
    if (v.sentence) { inUnit[v.u] = (inUnit[v.u] || 0) + 1; info.get(plain(v.t))?.twins.push(v); }
    if (v.ex) info.get(plain(v.ex[0]))?.examples.push(v);
  }
  for (const g of course.grammar) { for (const e of g.examples || []) fix(e[0]); for (const d of g.drills || []) for (const a of [].concat(d.a || [])) fix(a); }
  for (const d of [...(course.dialogues || []), ...(course.scenarios || [])]) for (const l of d.lines || []) fix(l[1]);
  const readings = (course.texts || []).map(t => plain((t.paras || []).map(p => p[0]).join(' '))).join('|');
  const left = {}; for (const t of course.comprehension || []) if (!t.reserved) left[t.u] = (left[t.u] || 0) + 1;
  const long = [...info].filter(([x]) => x.length > 12);
  for (const [k, i] of long) if (readings.includes(k)) i.fixed = true;
  for (const t of course.comprehension || []) if (!t.reserved) { const x = plain(t.text); for (const [k, i] of long) if (x.includes(k)) { if (t.audio) i.fixed = true; else i.passages.push(t); } }
  const out = { twins: new Set(), examples: new Set(), passages: new Set() }, protectedN = {};
  const cost = i => i.fixed ? Infinity : i.twins.length * 2 + i.examples.length + i.passages.length * 2;
  for (const L of LEVELS) for (const [rec, want] of [[true, RECORDED], [false, TEXT]]) {
    const seen = new Set(); let n = 0;
    const list = held.filter(v => v.lvl === L && !!audioUrlOf(v) === rec && (rec || v.en?.[0])).map(v => [cost(info.get(plain(v.t))), v]).filter(x => x[0] < Infinity).sort((a, b) => a[0] - b[0] || (a[1].id < b[1].id ? -1 : 1));
    for (const [, v] of list) {
      const x = plain(v.t); if (n >= want) break; if (seen.has(x)) continue; seen.add(x); const i = info.get(x);
      const twins = i.twins.filter(t => !out.twins.has(t.id)), ps = i.passages.filter(t => !out.passages.has(t.id)), need = {}, needP = {};
      for (const t of twins) need[t.u] = (need[t.u] || 0) + 1; for (const t of ps) needP[t.u] = (needP[t.u] || 0) + 1;
      if (Object.entries(need).some(([u, k]) => inUnit[u] - k < UNIT_LEFT) || Object.entries(needP).some(([u, k]) => left[u] - k < 1)) continue;   // a unit is never emptied
      for (const t of twins) { out.twins.add(t.id); inUnit[t.u]--; } for (const t of ps) { out.passages.add(t.id); left[t.u]--; } for (const w of i.examples) out.examples.add(w.id);
      n++;
    }
    (protectedN[L] ||= []).push(n);
  }
  return { protected: protectedN, twins: [...out.twins].sort(), examples: [...out.examples].sort(), passages: [...out.passages].sort() };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  const args = process.argv.slice(2), check = args.includes('--check'), ids = args.filter(a => a !== '--check'); let bad = 0;
  P.setPackFetcher(async p => { if (p.startsWith('data/holdback/')) throw new Error('not applied'); return JSON.parse(readFileSync(at(p), 'utf8')); });   // computed from the course as it is without it
  const reg = JSON.parse(readFileSync(at('data/registry.json'), 'utf8')), all = reg.languages.filter(r => r.matrix?.complete).map(r => r.course || r.id);
  mkdirSync(at('data/holdback/'), { recursive: true });
  for (const id of ids.length ? ids : all) {
    const course = await P.ensureCourse(id), d = holdback(course), f = at(`data/holdback/${course.catalogId || P.packFor(id)?.cat.id || id}.json`), s = JSON.stringify(d);
    if (check) { if (!existsSync(f) || readFileSync(f, 'utf8') !== s) { bad++; console.log(id, 'out of date'); } } else writeFileSync(f, s);
    if (!check) console.log(`${id}\t${LEVELS.map(L => d.protected[L].join('+')).join(' ')}\ttwins ${d.twins.length}\texamples ${d.examples.length}\tpassages ${d.passages.length}`);
  }
  if (check) { console.log(bad ? `${bad} out of date` : 'all current'); process.exitCode = bad ? 1 : 0; }
}
