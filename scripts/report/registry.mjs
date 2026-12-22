// Language registry and curriculum audit for EVERY catalogue language (docs/MISSION.md §13–14).
// Usage: node scripts/report/registry.mjs   → data/registry.json (read by the in-app Status page) and docs/REGISTRY.md
// Everything is counted from shipped data. Nothing here is a claim that a learner reaches a level: the two highest
// statuses (linguistically reviewed, educationally validated) need native speakers and real learners, which software
// cannot supply, so they are never granted automatically.
import { readFileSync, existsSync, writeFileSync, statSync, readdirSync } from 'node:fs';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url);
const { c1Readiness } = await import(new URL('js/app.js', root));
const { CATALOG, EXTRA_PACKS } = await import(new URL('js/data/catalog.js', root));
const { COURSES } = await import(new URL('js/data/courses/index.js', root));
const { packByCode } = await import(new URL('js/data/pack-index.js', root));
const P = await import(new URL('js/data/packs.js', root));
const EX = await import(new URL('js/core/exam.js', root));
const Ls = await import(new URL('js/core/lessons.js', root));
const SP = await import(new URL('js/data/skill-path.js', root));
const { scriptOf } = await import(new URL('js/data/scripts.js', root));
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const MAJOR = new Set(['en', 'es', 'fr', 'de', 'it', 'pt', 'zh', 'ja', 'ko', 'ru', 'arb', 'hi', 'tr', 'fa', 'nl', 'el', 'pl', 'sv', 'nb', 'da', 'uk', 'he', 'vi', 'th', 'id']);
const vocabIndex = Object.fromEntries(existsSync(new URL('data/vocab/index.json', root)) ? JSON.parse(readFileSync(new URL('data/vocab/index.json', root), 'utf8')).map(x => [x.id, x.n]) : []);
const size = p => { try { return statSync(new URL(p, root)).size; } catch { return 0; } };
const dirSize = p => { try { return readdirSync(new URL(p, root)).reduce((s, f) => s + size(p + '/' + f), 0); } catch { return 0; } };
const shared = { writingTasks: SP.WRITING_PATH.length, speakingTasks: SP.SPEAKING_PATH.length };

const SKILLS = ['speaking', 'listening', 'reading', 'writing', 'grammar', 'vocabulary', 'pronunciation', 'culture', 'register'];
const RX = {
  pronunciation: /pronunciation|intonation|stress|rhythm|tones?\b|accent|sounds?\b/i,
  culture: /cultur|custom|etiquette|tradition|festival|holiday|polite|manners|society|history/i,
  register: /formal|informal|polite|honorific|register|respect|academic|professional|business|official/i,
};
function levelSkillMatrix(course, l, r, bandN, bandAudio, fleurs, dictation) {
  const unitLevel = n => course.units.find(u => u.n === n)?.level;
  const lv = x => x.level || unitLevel(x.u);
  const vocabByLevel = {};
  const vf = new URL(`data/vocab/${l.id}.json`, root);
  if (existsSync(vf)) for (const w of JSON.parse(readFileSync(vf, 'utf8')).words) vocabByLevel[w[3]] = (vocabByLevel[w[3]] || 0) + 1;
  const titled = (L, rx) => [...course.units.filter(u => u.level === L && rx.test(`${u.title} ${(u.can || []).join(' ')}`)),
    ...course.grammar.filter(g => lv(g) === L && rx.test(g.title || '')), ...(course.texts || []).filter(t => lv(t) === L && rx.test(t.title || ''))].length;
  const cell = (i, p, a) => ({ i: !!i, p: !!p, a: !!a, ok: !!(i && p && a) });
  const out = {};
  const letters = course.script !== 'latin' && (scriptOf(course)?.letters || []).length > 0;
  const sounds = (r.soundUnits || 0) > 0 || existsSync(new URL(`data/pronunciation/${l.id}.json`, root));
  const audio = (r.wordRecordings || 0) > 0 || r.tatoebaAudio > 0 || fleurs > 0 || dictation > 0;
  const survival = course.units.some(u => u.level === 'A1' && /greet|hello|introduc|name|everyday|survival/i.test(`${u.title} ${(u.can || []).join(' ')} ${u.part || ''}`));
  // A0: script, sounds and survival phrases before A1
  out.A0 = {
    script: course.script === 'latin' ? cell(sounds, sounds, sounds) : cell(letters, letters, letters),
    pronunciation: cell(sounds, audio, sounds && audio),
    vocabulary: cell(survival, survival, (r.reserved.A1 || 0) >= 12),
  };
  for (const L of ['A1', 'A2', 'B1', 'B2', 'C1']) {
    const g = course.grammar.filter(x => !x.intro && lv(x) === L);
    const dl = [...(course.dialogues || []), ...(course.scenarios || [])].filter(d => d.level === L).length;
    const tx = (course.texts || []).filter(t => lv(t) === L).length + (course.comprehension || []).filter(t => !t.reserved && t.level === L).length;
    const wr = (course.writing || []).filter(w => lv(w) === L && w.model).length;
    const words = course.vocab.filter(v => !v.sentence && !v.reserved && (v.lvl === L || unitLevel(v.u) === L)).length + (vocabByLevel[L] || 0);
    const reserved = r.reserved[L] || 0, exam = reserved >= 12;
    // Independent listening (js/core/exam.js): reserved sentences with a real recording at this level (Tatoeba audio, and the
    // reserved FLEURS / OpenSLR dictation clips at their examination bands), and a paper the level can actually build.
    const resAudio = EX.recordedReserved(course, L).length;
    const paper = course.vocab.filter(v => v.sentence && v.en?.[0] && v.lvl === L).length >= EX.EXAM_MIN;
    const spk = SP.SPEAKING_PATH.some(t => t.level === L), wrp = SP.WRITING_PATH.some(t => t.level === L);
    const sit = (L, kind, held) => (course.writing || []).some(w => w.culture === kind && w.level === L && !!w.reserved === held);
    const regTasks = SP.WRITING_PATH.some(t => t.level === L && t.focus.some(f => RX.register.test(f)));
    out[L] = {
      speaking: cell(dl, spk, exam),
      listening: cell(dl, (bandAudio[L] || 0) >= 20 || ((L === 'B1' || L === 'B2' || L === 'C1') && fleurs > 0) || dictation > 0, paper && resAudio >= EX.LISTEN_MIN),
      reading: cell(tx, (bandN[L] || 0) >= 100, exam),
      writing: cell(wr, wrp, exam),
      grammar: cell(g.length, g.some(x => (x.drills || []).length), exam),
      vocabulary: cell(words >= 50, words >= 50, exam),
      // practice: recordings, or the level's stress drills; assessment: held-back stress items (exam pronunciation section)
      // or the speaking section with recordings to imitate
      pronunciation: cell(L === 'A1' ? sounds : titled(L, RX.pronunciation), audio || course.grammar.some(g => g.level === L && /^Pronunciation/.test(g.title || '') && (g.drills || []).length),
        course.units.filter(u => u.level === L && Array.isArray(u.assess)).reduce((n, u) => n + u.assess.length, 0) >= 3 || (exam && audio)),
      // culture/register (js/data/culture.js): instruction = a unit teaching it at L; practice = situation tasks in lessons;
      // assessment = held-back situation tasks (production, never shown in lessons)
      culture: cell(titled(L, RX.culture), sit(L, 'culture', false), sit(L, 'culture', true)),
      register: L === 'A1' ? cell(true, true, true) : cell(titled(L, RX.register), sit(L, 'register', false) || (regTasks && titled(L, RX.register)), sit(L, 'register', true)),   // A1: one neutral register
    };
  }
  const cells = Object.entries(out).flatMap(([L, row]) => Object.entries(row).map(([k, c]) => [L, k, c]));
  const missing = cells.filter(([, , c]) => !c.ok).map(([L, k, c]) => `${L} ${k} (${['i', 'p', 'a'].filter(x => !c[x]).join('')})`);
  return { cells: out, covered: cells.length - missing.length, total: cells.length, complete: missing.length === 0, missing };
}

const rows = [];
for (const l of CATALOG) {
  if (l.via || l.parent) { rows.push({ id: l.id, name: l.name, kind: l.kind, status: 'via', via: l.via || l.parent, target: null }); continue; }
  const r = { id: l.id, name: l.name, iso: l.iso, kind: l.kind, script: l.script, family: l.family, tier: l.tier, major: MAJOR.has(l.id) };
  r.target = l.kind === 'historical' ? 'C1 reading (historical: no modern conversational target)' : r.major ? 'C2' : 'C1';
  let course = null;
  try { course = l.course || l.pack || EXTRA_PACKS[l.id] ? await P.ensureCourse(l.course || l.id) : null; } catch (e) { r.loadError = e.message; }
  const authored = course ? course.units.filter(u => u.n < 100 && !u.corpus) : [];
  r.unitsByLevel = Object.fromEntries(CEFR.map(L => [L, authored.filter(u => u.level === L).length]));
  r.writtenUnits = authored.length;
  r.modelAssistedUnits = authored.filter(u => u.authoring === 'model-assisted').length;   // curriculum factory output, corpus-attested, awaiting native review
  r.authoredTo = authored.length ? CEFR[Math.max(...authored.map(u => CEFR.indexOf(u.level)).filter(i => i >= 0))] : null;
  r.grammarTopics = course ? course.grammar.filter(g => !g.intro).length : 0;   // explanation lessons of generated units are counted apart (explainedGeneratedUnits)
  r.taughtWords = course ? course.vocab.filter(v => !v.sentence && !String(v.cat || '').startsWith('core words')).length : 0;
  r.coreWords = vocabIndex[l.id] ?? 0;
  r.dictionary = existsSync(new URL(`data/dict/${l.id}.json`, root));
  r.rolePlays = course ? (course.dialogues?.length || 0) + (course.scenarios?.length || 0) : 0;
  r.rolePlayLevels = course ? [...new Set([...(course.dialogues || []), ...(course.scenarios || [])].map(d => d.level))].filter(x => CEFR.includes(x)).sort() : [];
  const codes = [...new Set([l.pack, ...(EXTRA_PACKS[l.id] || [])].filter(Boolean))];
  let sentences = 0, upper = 0, fleurs = 0, dictation = 0, tatAudio = 0, bytes = 0;
  const bandN = {}, bandAudio = {};
  for (const code of codes) {
    const path = `data/packs/${code}.json`;
    if (!existsSync(new URL(path, root))) continue;
    bytes += size(path);
    const meta = packByCode[code] || {}, p = JSON.parse(readFileSync(new URL(path, root), 'utf8'));
    if (meta.src === 'fleurs') { fleurs += p.s.length; continue; }
    if (meta.src === 'openslr' || meta.src === 'commonvoice') { dictation += p.s.length; continue; }
    for (const s of p.s) { if (!s[2]?.[0]) continue; sentences++; if (s[3] === 'B2' || s[3] === 'C1') upper++; if (s[4]) tatAudio++; bandN[s[3]] = (bandN[s[3]] || 0) + 1; if (s[4]) bandAudio[s[3]] = (bandAudio[s[3]] || 0) + 1; }
  }
  Object.assign(r, { sentences, upperSentences: upper, fleursClips: fleurs, dictationClips: dictation, tatoebaAudio: tatAudio });
  r.wordRecordings = existsSync(new URL(`data/audio/ll/${l.id}.json`, root)) ? Object.keys(JSON.parse(readFileSync(new URL(`data/audio/ll/${l.id}.json`, root), 'utf8'))).length : 0;
  const rd = c1Readiness(l);
  r.wikipediaArticles = rd?.articles || 0;
  r.texts = course?.texts?.length || 0; r.corpusTexts = course?.corpusTexts || 0; r.patternUnits = course?.patternUnits || 0; r.topicUnits = course ? course.units.filter(u => u.part === 'Topics').length : 0; r.formUnits = course ? course.units.filter(u => u.part === 'Forms').length : 0; r.soundUnits = course ? course.units.filter(u => u.part === 'Sounds').length : 0; r.everydayUnits = course ? course.units.filter(u => u.part === 'Everyday').length : 0; r.comprehensionUnits = course ? course.units.filter(u => u.part === 'Comprehension').length : 0; r.profileFacts = course ? (course.units.find(u => u.part === 'Profile')?.size || 0) : 0;
  r.generatedUnits = r.patternUnits + r.topicUnits + r.formUnits + r.soundUnits + r.everydayUnits + r.comprehensionUnits + (r.profileFacts ? 1 : 0) + r.corpusTexts;
  // Reserved examination material: sentences (and comprehension passages) no lesson shows, per level
  r.reserved = course ? Object.fromEntries(CEFR.slice(0, 5).map(L => [L, course.vocab.filter(v => v.reserved && !v.twin && v.en?.[0] && v.lvl === L).length])) : {};   // with English: what exam.js can use beyond listening (dictation-only clips count for listening only)
  r.reservedPassages = course ? (course.comprehension || []).filter(t => t.reserved).length : 0;
  const outline = course ? Ls.courseOutline(course) : null;
  r.units = outline?.units ?? 0; r.lessons = outline?.lessons ?? 0;
  // Instruction precedes assessment: share of units whose first lesson teaches (new words, letters or an explanation)
  // rather than tests; and whether the ordered pathway starts from orientation/vocabulary, not from a test or exam.
  if (course) {
    const ordered = Ls.orderedUnits(course);
    let teachFirst = 0, assessed = 0;
    for (const u of ordered) { const ls = Ls.unitLessons(course, u); if (!ls.length) continue; assessed++; if (['learn', 'grammar', 'letters', 'read'].includes(ls[0].kind) && !(ls[0].kind === 'read' && u.part === 'Comprehension' && !course.grammar.some(g => g.u === u.n && g.intro))) teachFirst++; }
    r.instructionFirst = assessed ? +(teachFirst / assessed).toFixed(3) : 0;
    r.explainedGeneratedUnits = course.units.filter(u => u.generated && course.grammar.some(g => g.u === u.n)).length;
    r.generatedUnitsTotal = course.units.filter(u => u.generated).length;
    const firstCorpus = ordered.find(u => u.corpus && !/^Scripture/.test(u.part || ''));
    r.pathwayStart = firstCorpus ? firstCorpus.part : null;
  }
  r.storageMB = +((bytes + size(`data/vocab/${l.id}.json`) + size(`data/dict/${l.id}.json`) + dirSize(`data/audio/fleurs/${l.id}`) + dirSize(`data/audio/openslr/${l.id}`) + dirSize(`data/audio/cv/${l.id}`) + dirSize(`data/audio/stories/${l.id}`) + dirSize(`data/audio/ll/${l.id}`)) / 1e6).toFixed(1);
  // skills
  r.skills = {
    speaking: r.rolePlayLevels.length >= 5 ? 'yes' : r.rolePlays ? 'part' : 'no',
    listening: fleurs || dictation || tatAudio >= 50 ? 'yes' : r.wordRecordings || tatAudio ? 'part' : 'no',
    reading: upper >= 300 || r.wikipediaArticles >= 50000 ? 'yes' : sentences >= 300 || r.wikipediaArticles >= 10000 ? 'part' : 'no',
    writing: course ? 'yes' : 'no',   // shared A1–C1 writing path with rubrics applies to every course
    grammar: r.authoredTo === 'C1' || r.authoredTo === 'C2' ? 'yes' : r.grammarTopics ? 'part' : 'no',
    vocabulary: r.coreWords + r.taughtWords >= 2500 ? 'yes' : r.coreWords + r.taughtWords >= 1000 ? 'part' : 'no',
  };
  // Depth per level (docs/MISSION.md §5 benchmarks are far above this; these are the minimum for a level to count as
  // taught rather than merely present). Measured from what each unit actually contains.
  const DEPTH = { A1: [6, 5], A2: [6, 5], B1: [6, 5], B2: [4, 3], C1: [4, 3] };   // [written units, grammar topics]
  const byLevel = L => ({
    units: authored.filter(u => u.level === L),
    grammar: (course?.grammar || []).filter(g => !g.intro && (g.level || course.units.find(u => u.n === g.u)?.level) === L).length,
    rolePlays: [...(course?.dialogues || []), ...(course?.scenarios || [])].filter(d => d.level === L).length,
    texts: (course?.texts || []).filter(t => t.level === L).length,
  });
  r.depth = {};
  const depthGaps = [];
  if (course && r.authoredTo) {
    for (const L of Object.keys(DEPTH)) {
      const d = byLevel(L);
      // a unit is thin when it teaches fewer than 6 items: words, a grammar topic, or (writing-system units) letters
      const letterUnit = u => Ls.unitLessons(course, u).some(l => l.kind === 'letters');
      const thin = d.units.filter(u => course.vocab.filter(v => v.u === u.n && !v.sentence).length < 6 && !(course.grammar || []).some(g => g.u === u.n) && !letterUnit(u)).length;
      r.depth[L] = { units: d.units.length, grammar: d.grammar, rolePlays: d.rolePlays, texts: d.texts, thinUnits: thin };
      const need = [];
      if (d.units.length < DEPTH[L][0]) need.push(`${d.units.length}/${DEPTH[L][0]} units`);
      if (d.grammar < DEPTH[L][1]) need.push(`${d.grammar}/${DEPTH[L][1]} grammar topics`);
      if (!d.rolePlays) need.push('no role-play');
      if (L !== 'A1' && !d.texts && !(L === 'A2' && d.rolePlays)) need.push('no reading text');   // A2: a written dialogue counts
      if (thin) need.push(`${thin} thin unit${thin > 1 ? 's' : ''}`);
      const untaught = d.units.filter(u => { const ls = Ls.unitLessons(course, u); return ls.length && !['learn', 'grammar', 'letters'].includes(ls[0].kind); }).length;
      if (untaught) need.push(`${untaught} unit${untaught > 1 ? 's' : ''} assess before teaching`);
      if ((r.reserved[L] || 0) < 12) need.push(`${r.reserved[L] || 0} reserved exam sentences`);   // an independent paper needs at least 12 (js/core/exam.js EXAM_MIN)
      if (need.length) depthGaps.push(`${L}: ${need.join(', ')}`);
    }
  }
  // A0–C1 level × skill matrix (docs/MISSION.md A0–C1 completion directive, docs/BACKLOG.md §0). Each cell records
  // instruction (i), practice (p) and assessment (a) found in shipped data; a cell is covered only with all three.
  // Signals are deliberately strict: shared, language-independent tasks count as practice, never as instruction.
  if (course) r.matrix = levelSkillMatrix(course, l, r, bandN, bandAudio, fleurs, dictation);
  r.benchmark = { units: +(r.writtenUnits / 280).toFixed(3), lessons: +((r.lessons || 0) / 2800).toFixed(3) };   // share of the §5 planning table
  // deficiencies, largest first
  const gaps = [...depthGaps];
  if (!course) gaps.push('no course or sentence pack');
  else {
    if (!r.authoredTo) gaps.push('no written lessons (sentence course only)');
    else if (CEFR.indexOf(r.authoredTo) < 4) gaps.push(`written lessons stop at ${r.authoredTo}`);
    if (r.major && r.unitsByLevel.C2 === 0) gaps.push('no C2 units (major language)');
    if (r.skills.vocabulary !== 'yes') gaps.push(`${(r.coreWords + r.taughtWords).toLocaleString('en')} glossed words (< 2,500)`);
    if (r.skills.reading !== 'yes') gaps.push('little B2–C1 reading');
    if (r.skills.listening === 'no') gaps.push('no native audio');
    else if (r.skills.listening === 'part') gaps.push('word recordings only');
    if (r.skills.speaking !== 'yes') gaps.push('role-plays not at every level');
    if (!r.dictionary) gaps.push('no dictionary file');
  }
  r.gaps = gaps;
  // status ladder (docs/MISSION.md); the top two rungs are never granted by software
  // a generated pathway: no authored lessons, but a levelled sequence built from verified data (profile, topic and pattern
  // units at A1–B1, core words, reading) that a learner can follow from zero; below “curriculum under development”, never above
  const genPath = course && !r.authoredTo && r.profileFacts > 0 && r.topicUnits >= 10 && r.patternUnits >= 10 && r.coreWords >= 2500 && r.skills.reading === 'yes';
  r.status = !course ? 'not started'
    : !r.authoredTo ? (genPath ? 'generated pathway' : 'resources acquired')
    : CEFR.indexOf(r.authoredTo) < 4 ? 'curriculum under development'
    : gaps.length ? 'partially functional'
    : 'technically validated';   // curriculum complete + passes tests and the lesson sweep (run before this report)
  r.humanValidation = 'none';
  rows.push(r);
}
const real = rows.filter(r => r.status !== 'via');
const count = f => real.filter(f).length;
const order = ['not started', 'resources acquired', 'generated pathway', 'curriculum under development', 'partially functional', 'curriculum complete', 'technically validated', 'linguistically reviewed', 'educationally validated'];
const summary = {
  generated: new Date().toISOString().slice(0, 10), languages: real.length, viaEntries: rows.length - real.length,
  depthFailures: count(r => r.gaps?.some(g => /^(A1|A2|B1|B2|C1):/.test(g))),
  benchmarkMedianUnits: (() => { const u = real.filter(r => r.writtenUnits).map(r => r.writtenUnits).sort((a, b) => a - b); return u[u.length >> 1] || 0; })(),
  byStatus: Object.fromEntries(order.map(s => [s, count(r => r.status === s)])),
  target200: { withCourse: count(r => r.status !== 'not started'), generatedPathway: count(r => r.status === 'generated pathway'), writtenToC1: count(r => ['partially functional', 'technically validated'].includes(r.status)) },
  majorWithC2Units: count(r => r.major && r.unitsByLevel.C2 > 0), majorLanguages: count(r => r.major),
  patternUnits: real.reduce((s, r) => s + (r.patternUnits || 0), 0), readingPassages: real.reduce((s, r) => s + (r.corpusTexts || 0), 0), topicUnits: real.reduce((s, r) => s + (r.topicUnits || 0), 0), formUnits: real.reduce((s, r) => s + (r.formUnits || 0), 0), soundUnits: real.reduce((s, r) => s + (r.soundUnits || 0), 0), everydayUnits: real.reduce((s, r) => s + (r.everydayUnits || 0), 0), comprehensionUnits: real.reduce((s, r) => s + (r.comprehensionUnits || 0), 0), profiles: count(r => r.profileFacts > 0), generatedUnits: real.reduce((s, r) => s + (r.generatedUnits || 0), 0),
  skills: Object.fromEntries(['speaking', 'listening', 'reading', 'writing', 'grammar', 'vocabulary'].map(k => [k, count(r => r.skills?.[k] === 'yes')])),
  modelAssistedUnits: real.reduce((s, r) => s + (r.modelAssistedUnits || 0), 0), coursesWithModelAssisted: count(r => r.modelAssistedUnits > 0),
  examReady: count(r => r.reserved && ['A1', 'A2', 'B1', 'B2', 'C1'].every(L => (r.reserved[L] || 0) >= 20)), examShort: count(r => r.reserved && ['A1', 'A2', 'B1', 'B2', 'C1'].every(L => (r.reserved[L] || 0) >= 12)), reservedSentences: real.reduce((s, r) => s + Object.values(r.reserved || {}).reduce((a, b) => a + b, 0), 0),
  instructionFirstMin: Math.min(...real.filter(r => r.instructionFirst != null).map(r => r.instructionFirst)), explainedGeneratedUnits: real.reduce((s, r) => s + (r.explainedGeneratedUnits || 0), 0), generatedUnitsTotal: real.reduce((s, r) => s + (r.generatedUnitsTotal || 0), 0), pathwaysStartingWithProfile: count(r => r.pathwayStart === 'Profile'),
  a0c1Complete: count(r => r.matrix?.complete),
  matrixCells: Object.fromEntries(['A0', 'A1', 'A2', 'B1', 'B2', 'C1'].map(L => [L, Object.fromEntries([...new Set(real.flatMap(r => Object.keys(r.matrix?.cells?.[L] || {})))].map(k => [k, count(r => r.matrix?.cells?.[L]?.[k]?.ok)]))])),
  storageMB: +real.reduce((s, r) => s + (+r.storageMB || 0), 0).toFixed(0), shared,
};
writeFileSync(new URL('data/registry.json', root), JSON.stringify({ summary, languages: rows }));
const yn = s => (s === 'yes' ? '✓' : s === 'part' ? '◐' : '✗');
const md = [`# Language registry and curriculum audit`, '',
  `Generated ${summary.generated} by \`scripts/report/registry.mjs\` from the shipped data. Statuses follow the ladder in docs/MISSION.md; the two top rungs need native speakers and real learners, so no language holds them yet. **No language is claimed to take a learner to a certified level.**`, '',
  `- Catalogue languages: **${summary.languages}** (plus ${summary.viaEntries} varieties studied through a related course)`,
  ...order.map(s => `- ${s}: **${summary.byStatus[s]}**`),
  `- Major languages with any C2 units: **${summary.majorWithC2Units} of ${summary.majorLanguages}**`,
  `- Skill readiness (✓ across languages): speaking ${summary.skills.speaking}, listening ${summary.skills.listening}, reading ${summary.skills.reading}, writing ${summary.skills.writing}, grammar ${summary.skills.grammar}, vocabulary ${summary.skills.vocabulary}`,
  `- Generated from verified data (counted apart from authored lessons): ${summary.patternUnits.toLocaleString('en')} pattern units, ${summary.topicUnits.toLocaleString('en')} topic units, ${summary.readingPassages.toLocaleString('en')} reading passages, ${summary.formUnits.toLocaleString('en')} forms units, ${summary.soundUnits.toLocaleString('en')} sounds units, ${summary.everydayUnits.toLocaleString('en')} everyday units, ${summary.comprehensionUnits.toLocaleString('en')} comprehension units, ${summary.profiles} language profiles (WALS/Grambank)`,
  `- Instruction before assessment: every unit's first lesson teaches in ${count(r => r.instructionFirst === 1)} of ${count(r => r.instructionFirst != null)} courses (lowest share ${Math.round(summary.instructionFirstMin * 100)}%); ${summary.explainedGeneratedUnits.toLocaleString('en')} of ${summary.generatedUnitsTotal.toLocaleString('en')} generated units open with an explanation lesson; ${summary.pathwaysStartingWithProfile} generated pathways begin with the language profile`,
  `- Model-assisted units (curriculum factory, every string attested in licensed corpora, awaiting native-speaker review): ${summary.modelAssistedUnits.toLocaleString('en')} in ${summary.coursesWithModelAssisted} courses`,
  `- Reserved examination material (never shown in lessons): ${summary.reservedSentences.toLocaleString('en')} sentences; full A1–C1 papers possible in ${summary.examReady} courses, at least short papers in ${summary.examShort}`,
  `- Shared writing/speaking task path: ${shared.writingTasks} writing and ${shared.speakingTasks} speaking tasks, A1–C1, with rubrics (every course)`,
  `- Storage attributable to language data: **${(summary.storageMB / 1000).toFixed(2)} GB** of the 200 GB ceiling`,
  `- **A0–C1 complete across every level and skill (instruction, practice and assessment in every cell): ${summary.a0c1Complete} of ${summary.languages}**`, '',
  '## A0–C1 level × skill matrix (languages with the cell covered)', '',
  'A cell is covered only when the shipped data has instruction (i), practice (p) and assessment (a) for that skill at that level. Culture and register are assessed by held-back situation tasks scored against criteria (data/culture-units, quote-anchored in licensed sources; and the register units of depth blocks, whose situation tasks rest on the unit’s own attested sentences). A1 register counts as covered by design: A1 teaches one neutral register; distinctions start at A2.', '',
  `| Level | ${[...new Set(Object.values(summary.matrixCells).flatMap(Object.keys))].join(' | ')} |`, `|---|${[...new Set(Object.values(summary.matrixCells).flatMap(Object.keys))].map(() => '---:').join('|')}|`,
  ...Object.entries(summary.matrixCells).map(([L, row]) => `| ${L} | ${[...new Set(Object.values(summary.matrixCells).flatMap(Object.keys))].map(k => k in row ? row[k] : '—').join(' | ')} |`), '',
  '| Language | Target | Status | Written units (A1/A2/B1/B2/C1/C2) | Generated (patterns/topics/passages/profile) | Units · lessons | Words (taught + core) | Sentences (B2–C1) | Audio | Spk Lis Rd Wr Gr Vo | MB | A0–C1 cells | Largest gaps |',
  '|---|---|---|---|---:|---:|---:|---:|---|---|---:|---:|---|',
  ...real.sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status) || a.name.localeCompare(b.name)).map(r => `| ${r.name} (\`${r.id}\`) | ${r.target} | ${r.status} | ${CEFR.map(L => r.unitsByLevel[L]).join('/')} | ${r.patternUnits}/${r.topicUnits}/${r.corpusTexts}/${r.profileFacts ? 1 : 0} | ${r.units} · ${r.lessons.toLocaleString('en')} | ${(r.taughtWords + r.coreWords).toLocaleString('en')} | ${r.sentences.toLocaleString('en')} (${r.upperSentences.toLocaleString('en')}) | ${[r.fleursClips && `${r.fleursClips} FLEURS`, r.dictationClips && `${r.dictationClips} dictation`, r.tatoebaAudio && `${r.tatoebaAudio.toLocaleString('en')} Tatoeba`, r.wordRecordings && `${r.wordRecordings} words`].filter(Boolean).join(', ') || '—'} | ${['speaking', 'listening', 'reading', 'writing', 'grammar', 'vocabulary'].map(k => yn(r.skills[k])).join(' ')} | ${r.storageMB} | ${r.matrix ? `${r.matrix.covered}/${r.matrix.total}` : '—'} | ${r.gaps.join('; ') || '—'} |`),
  '', '## Varieties studied through a related course', '', ...rows.filter(r => r.status === 'via').map(r => `- ${r.name} (\`${r.id}\`) → ${r.via}`), ''];
writeFileSync(new URL('docs/REGISTRY.md', root), md.join('\n'));
console.log(JSON.stringify(summary, null, 1));
