// End-to-end learner simulation (docs/MISSION.md): a software learner starts each course from zero and walks the whole
// pathway in course order — every authored unit, plus the first K generated/corpus units of each level — building
// every lesson, answering every exercise correctly and marking lessons done; after finishing a level it sits that
// level's independent examination (drawn from reserved material). It proves the pathway is complete, ordered and
// runnable, measures practice per skill and per level, and reports where a paper cannot be built. It does NOT show that
// a human learns anything. Usage: node scripts/report/simulate.mjs [ids,comma,separated|all] [generated units per level]
import { readFileSync, writeFileSync } from 'node:fs';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url);
const P = await import(new URL('js/data/packs.js', root));
const Ls = await import(new URL('js/core/lessons.js', root));
const E = await import(new URL('js/core/exam.js', root));
const { defaultState } = await import(new URL('js/core/store.js', root));
const { ensureCourse: ensureStudy, recordAnswer } = await import(new URL('js/core/learner.js', root));
const { CATALOG } = await import(new URL('js/data/catalog.js', root));
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));

const arg = process.argv[2] || 'es,fr,de,zh,ja,ko,arz,ru,tr,hi,cop-sah,syc,sw';
const ids = arg === 'all' ? CATALOG.filter(l => !l.via && !l.parent && (l.course || l.pack)).map(l => l.id) : arg.split(',');
const K = Number(process.argv[3] || 3);
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const PRODUCTIVE = new Set(['recall', 'listen', 'cloze', 'order', 'sayit', 'freewrite', 'talk', 'grammar', 'dictation', 'translate', 'respond', 'produce', 'conjugate']);
const SKILL = { speak: 'speaking', audio: 'listening', listen: 'listening', write: 'writing', read: 'reading', dialogue: 'speaking', roleplay: 'speaking', talk: 'speaking', sounds: 'pronunciation', grammar: 'grammar', learn: 'vocabulary', words: 'vocabulary', review: 'review', test: 'test', letters: 'script' };
const report = [];
for (const id of ids) {
  let course;
  try { course = await P.ensureCourse(id); } catch (e) { report.push({ id, error: e.message.slice(0, 80) }); continue; }
  if (!course) { report.push({ id, error: 'no course' }); continue; }
  const state = defaultState(); ensureStudy(state, course.id);
  const all = Ls.orderedUnits(course);
  const order = [];
  for (const L of LEVELS) {
    const authored = all.filter(u => !u.corpus && u.level === L);
    const gen = all.filter(u => u.corpus && !/^Scripture/.test(u.part || '') && (u.section || u.level) === L).slice(0, K);
    if (authored.length + gen.length) order.push([L, [...authored, ...gen]]);
  }
  const types = {}; let lessons = 0, items = 0, empty = 0, teachFirst = 0, unitsWalked = 0;
  const exams = {}; const skills = {}; const lengths = {};
  for (const [L, units] of order) {
    const sk = (skills[L] = {}); const len = (lengths[L] = []);
    for (const u of units) {
      const ls = Ls.unitLessons(course, u);
      if (!ls.length) continue;
      unitsWalked++;
      if (['learn', 'grammar', 'letters'].includes(ls[0].kind)) teachFirst++;
      for (const l of ls) {
        sk[SKILL[l.kind] || l.kind] = (sk[SKILL[l.kind] || l.kind] || 0) + 1;
        if (l.kind === 'audio' || l.kind === 'talk') continue;
        const built = Ls.buildUnitLesson(state, course, l.id, { tts: true });
        const its = (built.blocks || []).flatMap(b => b.items || []).filter(Boolean);
        lessons++;
        if (!its.length) { empty++; continue; }
        for (const e of its) {
          items++; types[e.type] = (types[e.type] || 0) + 1;
          if (e.prompt && l.kind === 'learn') len.push(String(e.answer?.[0] || e.prompt).length);
          try { recordAnswer(state, e, { verdict: 'correct', given: e.answer?.[0] ?? '' }); } catch { /* self-assessed items */ }
        }
        Ls.markLessonDone(state, course.id, l.id, 1);
      }
    }
    if (L === 'C2') continue;
    const ex = E.buildExam(course, state, L);
    if (!ex) { exams[L] = `none (${E.unseenSentences(course, state, L).length} unseen)`; continue; }
    const r = E.scoreExam(ex, ex.items.map(e => ({ ex: e, ok: true, verdict: 'correct' })));
    exams[L] = `${r.passed ? 'pass' : 'fail'}${ex.short ? ' (short)' : ''} ${Object.keys(r.bySkill).map(k => k[0]).join('')}`;
  }
  const productive = Object.entries(types).reduce((s, [t, n]) => s + (PRODUCTIVE.has(t) ? n : 0), 0);
  const meanLen = Object.fromEntries(Object.entries(lengths).map(([L, a]) => [L, a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : null]));
  const progressive = (() => { const v = ['A1', 'A2', 'B1', 'B2', 'C1'].map(L => meanLen[L]).filter(x => x != null); return v.length >= 3 && v.every((x, i) => i === 0 || x >= v[i - 1] * 0.9); })();
  const fourSkills = Object.fromEntries(Object.entries(skills).map(([L, s]) => [L, ['speaking', 'listening', 'reading', 'writing'].filter(k => s[k]).length]));
  const row = { id, name: course.name, levels: order.map(x => x[0]).join(''), unitsWalked, teachFirst, lessons, items, empty, productiveShare: items ? +(productive / items).toFixed(2) : 0, fourSkills, meanLen, progressive, exams, reserved: E.reservedByLevel(course), cards: Object.keys(state.cards).length };
  report.push(row);
  console.log(JSON.stringify(row));
}
const md = `# Learner simulation (software only)

Generated by \`scripts/report/simulate.mjs\` on ${new Date().toISOString().slice(0, 10)}: a simulated learner walks every authored unit and the first ${K} generated units of each level, in course order, builds every lesson, answers everything correctly, and sits each level's independent examination after finishing that level. This shows the pathway is complete, ordered and runnable, how much practice each skill gets per level, whether difficulty rises, and whether a paper can be built from reserved material. **It is not evidence that a person learns**; that needs human trials (docs/BLOCKERS.md).

| Course | Levels | Units | Teach-first | Lessons | Exercises | Productive | Skills/level (of 4) | Mean item length A1→C1 | Rising | Exams A1–C1 (sections: r reading, l listening, w writing, s speaking, c comprehension, g grammar) | Reserved A1–C1 |
|---|---|---:|---:|---:|---:|---:|---|---|---|---|---|
${report.map(r => r.error ? `| ${r.id} | ${r.error} | | | | | | | | | | |` : `| ${r.name} (\`${r.id}\`) | ${r.levels} | ${r.unitsWalked} | ${r.teachFirst}/${r.unitsWalked} | ${r.lessons} | ${r.items} | ${Math.round(r.productiveShare * 100)}% | ${Object.entries(r.fourSkills).map(([L, n]) => `${L} ${n}`).join(', ')} | ${['A1', 'A2', 'B1', 'B2', 'C1'].map(L => r.meanLen[L] ?? '–').join(' → ')} | ${r.progressive ? 'yes' : 'no'} | ${Object.entries(r.exams).map(([L, v]) => `${L}: ${v}`).join('; ')} | ${['A1', 'A2', 'B1', 'B2', 'C1'].map(L => r.reserved[L]).join('/')} |`).join('\n')}
`;
writeFileSync(new URL(arg === 'all' ? 'docs/SIMULATION-ALL.md' : 'docs/SIMULATION.md', root), md);
console.log(`written docs/${arg === 'all' ? 'SIMULATION-ALL' : 'SIMULATION'}.md`);
