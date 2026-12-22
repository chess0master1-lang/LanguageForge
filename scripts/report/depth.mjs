// Instructional-depth audit, per language and level, counted from shipped data → docs/DEPTH.md, data/depth.json.
// Usage: node scripts/report/depth.mjs [ids,comma,separated|complete|all]
// The matrix in scripts/report/registry.mjs asks whether a cell has *any* instruction, practice and assessment. This
// report asks how much, against the project's internal depth standard (DEPTH below) — a quantity standard the owner set
// for "comprehensive" courses, not a CEFR claim and not evidence that a learner reaches a level (see docs/MISSION.md:
// curriculum completeness, technical validation, linguistic review, assessment validity and human outcomes are separate).
// Listening rows say what the level's recordings are: "recorded" sentence packs (band from the pack) or "dictation"
// clips whose band is an estimate from sentence length and word frequency (never a CEFR measurement).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { modelLength } from '../curriculum/model_length.mjs';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url);
const { CATALOG, EXTRA_PACKS } = await import(new URL('js/data/catalog.js', root));
const { packByCode } = await import(new URL('js/data/pack-index.js', root));
const P = await import(new URL('js/data/packs.js', root));
const E = await import(new URL('js/core/exam.js', root));
const { defaultState } = await import(new URL('js/core/store.js', root));
const { ensureCourse: ensureStudy } = await import(new URL('js/core/learner.js', root));
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
// Internal depth standard per level (owner, 4 December 2026: "sufficient instructional depth across speaking, listening,
// reading, writing, grammar, vocabulary, pronunciation, culture, and register"). Quantities, stated so they can be audited.
export const DEPTH = {
  units: 6,                                   // authored units at the level
  grammar: 8, drills: 24,                     // explanation topics at the level; practice drills across them
  dialogues: 3,                               // dialogues or role-play scenarios at the level
  texts: { A1: 2, A2: 3, B1: 8, B2: 8, C1: 8 }, // reading texts or comprehension passages at the level
  writing: 2,                                 // writing tasks with a model answer (situation tasks counted apart)
  words: { A1: 150, A2: 150, B1: 120, B2: 120, C1: 120 }, // words the course itself teaches at the level
  listening: 20,                              // recorded sentences or clips at the level
  passages: { B1: 3, B2: 3, C1: 3 },          // recorded passages with comprehension questions (listening beyond dictation)
  cultureTasks: 2, registerTasks: 2,          // situation tasks shown in lessons (+ held-back ones for assessment)
  examSections: { A1: 5, A2: 6, B1: 6, B2: 6, C1: 6 }, // skill sections the level's examination can build from reserved material
};
const RX = {
  pronunciation: /pronunciation|intonation|stress|rhythm|tones?\b|accent|sounds?\b/i,
  culture: /cultur|custom|etiquette|tradition|festival|holiday|polite|manners|society|history/i,
  register: /formal|informal|polite|honorific|register|respect|academic|professional|business|official/i,
};

const CHARS = new Set(['zh', 'yue', 'ja', 'th', 'my', 'km', 'lo']);   // written without spaces between words
const registry = JSON.parse(readFileSync(new URL('data/registry.json', root), 'utf8'));
const arg = process.argv[2] || 'complete';
const ids = arg === 'all' ? CATALOG.filter(l => !l.via && !l.parent && (l.course || l.pack)).map(l => l.id)
  : arg === 'complete' ? registry.languages.filter(l => l.matrix?.complete).map(l => l.id) : arg.split(',');
const unknown = ids.filter(id => !registry.languages.some(l => l.id === id));
if (unknown.length) { console.error(`unknown course: ${unknown.join(', ')}; usage: depth.mjs [complete|all|id,id]`); process.exit(1); }   // before anything is written

function audit(course, l) {
  const unitLevel = n => course.units.find(u => u.n === n)?.level;
  const lv = x => x.level || unitLevel(x.u);
  const authored = course.units.filter(u => u.n < 100 && !u.corpus);
  const bandAudio = {}, bandN = {}, dict = {};
  for (const code of [...new Set([l.pack, ...(EXTRA_PACKS[l.id] || [])].filter(Boolean))]) {
    const path = `data/packs/${code}.json`;
    if (!existsSync(new URL(path, root))) continue;
    const meta = packByCode[code] || {}, p = JSON.parse(readFileSync(new URL(path, root), 'utf8'));
    if (meta.src === 'fleurs') { for (const s of p.s) if (s[4]) dict[s[3]] = (dict[s[3]] || 0) + 1; continue; }   // FLEURS: translations, bands from the pack
    if (meta.src === 'openslr' || meta.src === 'commonvoice') { for (const s of p.s) dict[`${s[3]}*`] = (dict[`${s[3]}*`] || 0) + 1; continue; }   // *: estimated band
    for (const s of p.s) { if (!s[2]?.[0]) continue; bandN[s[3]] = (bandN[s[3]] || 0) + 1; if (s[4]) bandAudio[s[3]] = (bandAudio[s[3]] || 0) + 1; }
  }
  const state = defaultState(); ensureStudy(state, course.id);
  const titled = (L, rx) => course.units.filter(u => u.level === L && rx.test(`${u.title} ${(u.can || []).join(' ')}`)).length
    + course.grammar.filter(g => lv(g) === L && rx.test(g.title || '')).length;
  const out = {};
  for (const L of LEVELS) {
    const g = course.grammar.filter(x => !x.intro && lv(x) === L);
    const d = {
      units: authored.filter(u => u.level === L).length,
      grammar: g.length, drills: g.reduce((n, x) => n + (x.drills || []).length, 0), grammarWithDrills: g.filter(x => (x.drills || []).length).length,
      dialogues: [...(course.dialogues || []), ...(course.scenarios || [])].filter(x => x.level === L).length,
      texts: (course.texts || []).filter(t => lv(t) === L).length + (course.comprehension || []).filter(t => !t.reserved && !t.audio && t.level === L).length,
      passages: (course.comprehension || []).filter(t => !t.reserved && t.audio && t.level === L).length,
      passagesHeld: (course.comprehension || []).filter(t => t.reserved && t.audio && t.level === L).length,
      writing: (course.writing || []).filter(w => lv(w) === L && w.model && !w.culture).length,
      fullModels: (course.writing || []).filter(w => lv(w) === L && w.model && !w.culture).filter(w => modelLength(w, L, course.charTokens || CHARS.has(course.id)).full).length,   // reported apart, not yet part of the standard
      words: course.vocab.filter(v => !v.sentence && !v.reserved && !String(v.cat || '').startsWith('core words') && (v.lvl === L || unitLevel(v.u) === L)).length,
      coreWords: 0,
      recorded: bandAudio[L] || 0, fleurs: dict[L] || 0, dictationEstimated: dict[`${L}*`] || 0,
      pronunciation: titled(L, RX.pronunciation) + (L === 'A1' && (course.sounds?.length ? 1 : 0)),
      culture: titled(L, RX.culture), cultureTasks: (course.writing || []).filter(w => w.culture === 'culture' && w.level === L && !w.reserved).length,
      register: titled(L, RX.register), registerTasks: (course.writing || []).filter(w => w.culture === 'register' && w.level === L && !w.reserved).length,
      reserved: course.vocab.filter(v => v.reserved && !v.twin && v.en?.[0] && v.lvl === L).length,
    };
    let ex = null; try { ex = E.buildExam(course, state, L); } catch { ex = null; }
    d.examSections = ex ? ex.sections.map(s => s.skill) : [];
    d.listening = d.recorded + d.fleurs + d.dictationEstimated;
    d.listeningBasis = d.recorded >= DEPTH.listening ? 'recorded' : d.fleurs >= DEPTH.listening ? 'fleurs' : d.dictationEstimated ? 'dictation (estimated bands)' : d.recorded + d.fleurs ? 'few recordings' : 'none';
    const thin = [];
    if (d.units < DEPTH.units) thin.push(`units ${d.units}/${DEPTH.units}`);
    if (d.grammar < DEPTH.grammar) thin.push(`grammar topics ${d.grammar}/${DEPTH.grammar}`);
    if (d.drills < DEPTH.drills) thin.push(`grammar drills ${d.drills}/${DEPTH.drills}`);
    if (d.dialogues < DEPTH.dialogues) thin.push(`dialogues ${d.dialogues}/${DEPTH.dialogues}`);
    if (d.texts < DEPTH.texts[L]) thin.push(`texts ${d.texts}/${DEPTH.texts[L]}`);
    if (d.writing < DEPTH.writing) thin.push(`writing models ${d.writing}/${DEPTH.writing}`);
    if (d.words < DEPTH.words[L]) thin.push(`taught words ${d.words}/${DEPTH.words[L]}`);
    if (d.listening < DEPTH.listening) thin.push(`recordings ${d.listening}/${DEPTH.listening}`);
    if (DEPTH.passages[L] && d.passages < DEPTH.passages[L]) thin.push(`listening passages ${d.passages}/${DEPTH.passages[L]}`);
    if (!d.pronunciation) thin.push('no pronunciation unit');
    if (!d.culture) thin.push('no culture unit');
    if (d.cultureTasks < DEPTH.cultureTasks) thin.push(`culture tasks ${d.cultureTasks}/${DEPTH.cultureTasks}`);
    if (L !== 'A1') { if (!d.register) thin.push('no register unit'); if (d.registerTasks < DEPTH.registerTasks) thin.push(`register tasks ${d.registerTasks}/${DEPTH.registerTasks}`); }
    if (d.examSections.length < DEPTH.examSections[L]) thin.push(`exam sections ${d.examSections.map(s => s[0]).join('') || '—'} (${d.examSections.length}/${DEPTH.examSections[L]})`);
    d.thin = thin;
    out[L] = d;
  }
  // core-word list bands (frequency-derived, from data/vocab/<id>.json) — separate from course-taught words
  const vf = new URL(`data/vocab/${l.id}.json`, root);
  if (existsSync(vf)) for (const w of JSON.parse(readFileSync(vf, 'utf8')).words) if (out[w[3]]) out[w[3]].coreWords++;
  return out;
}

const rows = [];
for (const id of ids) {
  const l = CATALOG.find(x => x.id === id); if (!l) { rows.push({ id, error: 'not in catalogue' }); continue; }
  let course; try { course = await P.ensureCourse(l.course || id); } catch (e) { rows.push({ id, error: e.message.slice(0, 80) }); continue; }
  if (!course) { rows.push({ id, error: 'no course' }); continue; }
  const levels = audit(course, l);
  const thinCells = Object.values(levels).reduce((n, d) => n + d.thin.length, 0);
  rows.push({ id, name: l.name, complete: !!registry.languages.find(x => x.id === id)?.matrix?.complete, levels, thinCells, deep: thinCells === 0 });
}
writeFileSync(new URL('data/depth.json', root), JSON.stringify({ generated: new Date().toISOString().slice(0, 10), standard: DEPTH, languages: rows }, null, 0));

const models = k => rows.filter(r => !r.error).reduce((n, r) => n + Object.values(r.levels).reduce((m, d) => m + d[k], 0), 0);
const cellCount = ok => rows.filter(r => !r.error).reduce((n, r) => n + Object.values(r.levels).filter(d => ok(d)).length, 0);
const md = [`# Instructional depth (counted from shipped data)`, '',
  `Generated by \`scripts/report/depth.mjs\` on ${new Date().toISOString().slice(0, 10)} for ${rows.length} course${rows.length === 1 ? '' : 's'} (${arg}). The strict matrix (docs/REGISTRY.md) asks whether each level × skill cell has any instruction, practice and assessment; this report asks how much, against the project's internal depth standard: per level ≥${DEPTH.units} authored units, ≥${DEPTH.grammar} grammar topics with ≥${DEPTH.drills} drills, ≥${DEPTH.dialogues} dialogues, texts A1 ${DEPTH.texts.A1} · A2 ${DEPTH.texts.A2} · B1–C1 ${DEPTH.texts.B1}, ≥${DEPTH.writing} writing models, taught words A1–A2 ${DEPTH.words.A1} · B1–C1 ${DEPTH.words.B1}, ≥${DEPTH.listening} recordings, from B1 ≥${DEPTH.passages.B1} recorded listening passages with comprehension questions (FLEURS readings of Belebele passages), a pronunciation and a culture unit with ≥${DEPTH.cultureTasks} situation tasks, from A2 a register unit with ≥${DEPTH.registerTasks} tasks, and an examination that builds ≥${DEPTH.examSections.A2} skill sections (A1: ${DEPTH.examSections.A1}).`, '',
  `**What this is not.** A quantity standard, not a CEFR measurement: meeting it is curriculum completeness, not evidence that a learner reaches a level (docs/MISSION.md keeps curriculum completeness, technical validation, linguistic review, assessment validity and human outcomes separate). Model-assisted units are marked “awaiting native-speaker review” in the app. Dictation clips (OpenSLR, Common Voice) carry **estimated** bands from sentence length and word frequency, marked * here; they count as recordings for practice, never as a CEFR placement of the clip.`, '',
  `Levels meeting every quantity: ${cellCount(d => !d.thin.length)} of ${cellCount(() => true)}. Courses with no thin level: ${rows.filter(r => r.deep).map(r => r.id).join(', ') || 'none'}.`, '',
  `**Known weakness.** ${models('fullModels')} of ${models('writing')} writing models are full answers of the length their task asks for (scripts/curriculum/model_length.mjs); the others are shorter excerpts. The count is in the Writing models column in brackets and is not yet part of the standard.`, '',
  '| Course | Complete matrix | Level | Units | Grammar topics (drills) | Dialogues | Texts | Writing models | Taught words (core list) | Recordings (basis) | Pron. | Culture (tasks) | Register (tasks) | Exam sections | Below standard |', '|---|---|---|---:|---:|---:|---:|---:|---:|---|---:|---|---|---|---|'];
for (const r of rows) {
  if (r.error) { md.push(`| ${r.id} | | ${r.error} | | | | | | | | | | | | |`); continue; }
  for (const L of LEVELS) {
    const d = r.levels[L];
    md.push(`| ${r.name} (\`${r.id}\`) | ${r.complete ? 'yes' : 'no'} | ${L} | ${d.units} | ${d.grammar} (${d.drills}) | ${d.dialogues} | ${d.texts} | ${d.writing} (${d.fullModels} full) | ${d.words} (${d.coreWords}) | ${d.recorded}${d.fleurs ? ` + ${d.fleurs} FLEURS` : ''}${d.dictationEstimated ? ` + ${d.dictationEstimated}*` : ''} (${d.listeningBasis})${d.passages + d.passagesHeld ? `; ${d.passages} passages (+${d.passagesHeld} held)` : ''} | ${d.pronunciation} | ${d.culture} (${d.cultureTasks}) | ${L === 'A1' ? 'neutral' : `${d.register} (${d.registerTasks})`} | ${d.examSections.map(s => s[0]).join('') || '—'} | ${d.thin.join('; ') || '—'} |`);
  }
}
writeFileSync(new URL('docs/DEPTH.md', root), md.join('\n') + '\n');
console.log(`writing models of full length: ${models('fullModels')}/${models('writing')}`);
const thinBy = {};
for (const r of rows) if (!r.error) for (const [L, d] of Object.entries(r.levels)) for (const t of d.thin) { const k = t.replace(/ [\d—a-z]+\/\d+.*$| \(.*$/, ''); thinBy[k] = (thinBy[k] || 0) + 1; }
console.log(`${rows.length} courses; levels meeting every quantity ${cellCount(d => !d.thin.length)}/${cellCount(() => true)}; most frequent shortfalls: ${Object.entries(thinBy).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(', ')}`);
