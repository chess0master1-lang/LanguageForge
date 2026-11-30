// Validate authored courses: every drill answer grades as correct, glosses split cleanly, readiness verdict.
// Usage: node scripts/check_course.mjs <id> [<id> ...]
const root = new URL('../', import.meta.url).href;
const { COURSES } = await import(root + 'js/data/courses/index.js');
const { smartGrade } = await import(root + 'js/core/checker.js');
const { c1Readiness } = await import(root + 'js/app.js');
const { byId } = await import(root + 'js/data/catalog.js');
let failed = 0;
for (const id of process.argv.slice(2)) {
  const c = COURSES[id];
  if (!c) { console.log(id, 'MISSING COURSE'); failed++; continue; }
  let bad = 0;
  for (const g of c.grammar) for (const d of g.drills || []) for (const a of d.a) { const r = smartGrade(a, { mode: 'target', answer: d.a }, c); if (r.verdict !== 'correct') { bad++; console.log('  drill', id, g.id, a, r.verdict); } }
  for (const d of [...c.dialogues, ...c.texts]) for (const l of d.lines || d.paras || []) { const g = l[l.length - 1]; if (String(g).split(' — ').length > 2) { bad++; console.log('  gloss', id, String(g).slice(0, 60)); } }
  const r = c1Readiness(byId[id]);
  const levels = [...new Set([...c.dialogues, ...c.scenarios].map(d => d.level))].sort().join(',');
  console.log(id, `${c.units.filter(u => u.n < 100).length} units`, `${c.grammar.length} grammar`, `${c.vocab.filter(v => !v.sentence).length} words`, `roleplay ${levels}`, `ready=${r?.verdict}`, r?.checks.filter(x => x.ok !== 'yes').map(x => x.k).join('/') || '', bad ? `FAIL ${bad}` : 'ok');
  failed += bad;
}
process.exit(failed ? 1 : 0);
