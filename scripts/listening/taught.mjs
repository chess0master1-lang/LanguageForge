// Words each course itself teaches, with their level, for grading recordings (bands.py): the core-word lists leave these out.
//   node scripts/listening/taught.mjs sv nb da … > taught.json      then run a builder with LF_TAUGHT=taught.json
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { COURSES } = await import('../../js/data/courses/index.js');
const { CATALOG } = await import('../../js/data/catalog.js');
const L = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], out = {};
for (const id of process.argv.slice(2)) {
  const c = COURSES[CATALOG.find(l => l.id === id)?.course || id], lv = out[id] = {};
  const level = v => c.units.find(u => u.n === v.u)?.level || v.lvl || 'C1';
  const add = (text, l) => { for (const w of text.toLowerCase().match(/[\p{L}\p{M}]+/gu) || []) if (!lv[w] || L.indexOf(l) < L.indexOf(lv[w])) lv[w] = l; };
  for (const v of c.vocab) if (!v.sentence && v.t) add(v.t, level(v));
  // and the words of the course's own A1–A2 examples and dialogues: function words are taught there, not as vocabulary items
  for (const g of c.grammar || []) { const l = g.level || c.units.find(u => u.n === g.u)?.level; if (l === 'A1' || l === 'A2') for (const e of g.examples || []) add(String(Array.isArray(e) ? e[0] : e.t || ''), l); }
  for (const d of c.dialogues || []) if (d.level === 'A1' || d.level === 'A2') for (const x of d.lines || []) add(String(Array.isArray(x) ? x[1] : x.t || ''), d.level);
}
console.log(JSON.stringify(out));
