// Lists the 175 courses that pass the C1 material check, with their sentence packs and authored words (input to build_vocab.py).
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { c1Readiness } = await import('../../js/app.js');
const { CATALOG, EXTRA_PACKS } = await import('../../js/data/catalog.js');
const { COURSES } = await import('../../js/data/courses/index.js');
const { FLORES_PACKS } = await import('../../js/data/pack-index.js');
const out = []; const seen = new Set();
for (const l of CATALOG) { if (l.alias || l.parent || l.via) continue; const r = c1Readiness(l); if (!r || (r.authored !== 'C1' && r.authored !== 'C2')) continue;
  const c = COURSES[l.course || l.id]; if (!c || seen.has(c.id)) continue; seen.add(c.id);
  const packs = [...new Set([l.pack, ...(EXTRA_PACKS[l.id] || []), ...FLORES_PACKS.filter(p => p.id === l.id).map(p => p.code)].filter(Boolean))];
  out.push({ id: l.id, course: c.id, name: l.name, iso: l.iso, packs, chars: !!c.charTokens, translit: !!c.translit, known: c.vocab.filter(v => !v.sentence).map(v => v.t) }); }
console.log(JSON.stringify(out));
