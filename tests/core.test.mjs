// Run: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import * as F from '../js/core/fsrs.js';
import { grade, normalize, translitFold, compareTranscript, toRating, levenshtein } from '../js/core/grading.js';
import { generatePlan, hoursBetween, projectLevel, allocateMinutes, transfer, strandMix } from '../js/core/curriculum.js';
import { createStore, defaultState, migrate } from '../js/core/store.js';
import { computeStreak, updateSkill, recordAnswer, ensureCourse, retentionStats, pSuccess } from '../js/core/learner.js';
import { buildDailyLesson, practiceGenerator, exerciseForCard, dueCards } from '../js/core/session.js';
import { createDiagnostic } from '../js/core/diagnostic.js';
import { COURSES, levelIndex } from '../js/data/courses/index.js';
import { rng, dayKey } from '../js/lib/dom.js';

const DAY = 864e5;

test('FSRS: R(S,S)=0.9 and interval equals stability at 90% retention', () => {
  assert.ok(Math.abs(F.retrievability(10, 10) - 0.9) < 1e-9);
  assert.equal(F.nextInterval(10, 0.9), 10);
  assert.ok(F.nextInterval(10, 0.8) > 10, 'lower target retention → longer interval');
});

test('FSRS: new card → learning steps → review; Again lapses shrink stability', () => {
  const t0 = Date.UTC(2026, 0, 1);
  let c = F.review(F.newCard(t0), F.Rating.Good, t0);
  assert.equal(c.state, 'learning');
  assert.equal(c.due - t0, 10 * 60000);
  c = F.review(c, F.Rating.Good, c.due);
  assert.equal(c.state, 'review');
  const s1 = c.s;
  const later = c.due + 1000;
  const good = F.review(c, F.Rating.Good, later);
  assert.ok(good.s > s1, 'successful review increases stability');
  const again = F.review(c, F.Rating.Again, later);
  assert.equal(again.state, 'relearning');
  assert.equal(again.lapses, 1);
  assert.ok(again.s <= s1, 'lapse does not increase stability');
  const easy = F.review(c, F.Rating.Easy, later), hard = F.review(c, F.Rating.Hard, later);
  assert.ok(easy.s > good.s && good.s > hard.s, 'Easy > Good > Hard stability');
});

test('FSRS: difficulty stays within 1..10 under repeated ratings', () => {
  let c = F.review(F.newCard(0), 1, 0);
  for (let i = 0; i < 50; i++) c = F.review(c, 1, c.due);
  assert.ok(c.d <= 10 && c.d >= 1);
  for (let i = 0; i < 50; i++) c = F.review(c, 4, c.due);
  assert.ok(c.d <= 10 && c.d >= 1);
});

test('grading: Latin accents, articles, typos, glosses', () => {
  assert.equal(grade('Hablo', ['hablo']).verdict, 'correct');
  assert.equal(grade('esta', ['está']).verdict, 'accent');
  assert.equal(grade('daya', ['ɗaya']).verdict, 'accent');   // hooked letters typed on a plain keyboard
  assert.equal(grade('zloty', ['złoty']).verdict, 'accent');
  assert.equal(grade('libro', ['el libro'], { articles: ['el', 'la'] }).verdict, 'close');
  assert.equal(grade('trabajamso', ['trabajamos']).verdict, 'close');
  assert.equal(grade('perro', ['pero']).verdict, 'wrong', 'single-letter minimal pair in a short word is not a typo');
  assert.equal(grade('to eat', ['to eat'], { mode: 'gloss' }).verdict, 'correct');
  assert.equal(grade('eat', ['to eat'], { mode: 'gloss' }).verdict, 'correct', 'leading "to" optional');
  assert.equal(grade('home', ['house; home'], { mode: 'gloss' }).verdict, 'correct', 'alternatives split on ;');
  assert.equal(grade('', ['x']).verdict, 'wrong');
});

test('grading: Arabic folding and transliteration acceptance', () => {
  assert.equal(normalize('أَهْلاً', 'arabic'), normalize('اهلا', 'arabic'));
  assert.equal(grade('إنت', ['انت'], { script: 'arabic' }).verdict, 'correct');
  assert.equal(grade('kwayis', ['كويس', 'kwayyis'], { script: 'arabic' }).verdict, 'correct', 'doubled letters collapsed');
  assert.equal(grade('3ala tul', ['على طول', 'ʿala ṭūl'], { script: 'arabic' }).verdict, 'correct', 'Arabizi numerals');
  assert.equal(translitFold('ḥarām'), translitFold('haram'));
});

test('grading: Coptic ignores jinkim and supralinear strokes', () => {
  assert.equal(grade('ⲛⲑⲟⲕ', ['ⲛ̀ⲑⲟⲕ'], { script: 'coptic' }).verdict, 'correct');
  assert.equal(grade('ϩⲛ', ['ϩⲛ̄'], { script: 'coptic' }).verdict, 'correct');
  assert.equal(grade('ⲡⲓⲣⲱⲙⲓ', ['ⲡⲓⲣⲱⲙⲓ'], { script: 'coptic' }).verdict, 'correct');
});

test('grading: transcript alignment and ratings', () => {
  const r = compareTranscript('un café por favor', 'Un café, por favor.');
  assert.equal(r.accuracy, 1);
  assert.ok(compareTranscript('un té por favor', 'un café por favor').accuracy < 1);
  assert.equal(toRating('wrong'), 1); assert.equal(toRating('close'), 2); assert.equal(toRating('correct'), 3); assert.equal(toRating('correct', { hinted: true }), 2);
  assert.equal(levenshtein('kitten', 'sitting'), 3);
});

test('curriculum: hours and projection are monotonic and consistent', () => {
  assert.ok(hoursBetween(0, 3, 1) > hoursBetween(0, 2, 1));
  assert.ok(hoursBetween(0, 3, 2.9) > hoursBetween(0, 3, 1), 'harder language needs more hours');
  const h = hoursBetween(1, 3, 1);
  assert.ok(Math.abs(projectLevel(1, h, 1) - 3) < 0.01);
});

test('curriculum: 6-month plan has weeks, months, honest notes', () => {
  const plan = generatePlan({ course: COURSES.es, startLevel: 0, targetLevel: 3, days: 182, dailyMinutes: 60, objectives: ['conversational'] });
  assert.equal(plan.weeks.length, 26);
  assert.ok(plan.months.length >= 6);
  assert.ok(plan.notes.some(n => /estimates, not guarantees/i.test(n)));
  assert.ok(plan.weeks.every(w => w.objectives.length > 0));
  const mixSum = Object.values(plan.mix).reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(mixSum - 1) < 1e-9);
});

test('curriculum: unrealistic timelines are flagged with required minutes', () => {
  const plan = generatePlan({ course: COURSES.arz, startLevel: 0, targetLevel: 4, days: 30, dailyMinutes: 10 });
  assert.equal(plan.feasible, false);
  assert.ok(plan.notes.some(n => /min\/day/.test(n) && /Realistically/.test(n)));
});

test('curriculum: transfer from a related known language reduces effort', () => {
  assert.ok(transfer('it', [{ id: 'es', level: 5 }]).factor < 1);
  assert.equal(transfer('ja', [{ id: 'es', level: 5 }]).factor, 1);
  const a = generatePlan({ course: COURSES.arb, startLevel: 0, targetLevel: 3, days: 365, dailyMinutes: 30 });
  const b = generatePlan({ course: COURSES.arb, startLevel: 0, targetLevel: 3, days: 365, dailyMinutes: 30, known: [{ id: 'arz', level: 5 }] });
  assert.ok(b.hoursNeeded < a.hoursNeeded);
});

test('curriculum: multi-language time allocation respects focus and maintenance minimum', () => {
  const a = allocateMinutes(60, [{ id: 'es', status: 'primary' }, { id: 'fr', status: 'secondary' }, { id: 'it', status: 'maintenance' }, { id: 'pt', status: 'paused' }]);
  assert.equal(a.pt, undefined);
  assert.ok(a.it >= 5);
  assert.ok(a.es > a.fr);
  assert.ok(Math.abs(a.es + a.fr + a.it - 60) <= 2);
  assert.ok(strandMix(['liturgical']).input > strandMix(['liturgical']).output);
});

test('learner: Elo skill update moves toward evidence; uncertainty shrinks', () => {
  let s = { est: 1, n: 0 };
  for (let i = 0; i < 20; i++) s = updateSkill(s, 2, 1);
  assert.ok(s.est > 1.8);
  let w = { est: 3, n: 0 };
  for (let i = 0; i < 20; i++) w = updateSkill(w, 1, 0);
  assert.ok(w.est < 1.5);
  assert.ok(pSuccess(3, 1) > pSuccess(1, 3));
});

test('streaks: consecutive days, rest days and freezes', () => {
  const today = new Date(2026, 5, 10, 12); // Wed
  const days = {};
  const mark = off => { const d = new Date(today); d.setDate(d.getDate() - off); days[dayKey(d)] = { minutes: 10, items: 5, courses: { es: 10 } }; };
  [0, 1, 2, 4, 5].forEach(mark); // gap at 3 days ago (Sunday)
  assert.equal(computeStreak(days, {}, today).current, 3);
  assert.equal(computeStreak(days, { restDays: [0] }, today).current, 5, 'Sunday rest day bridges the gap (rest days themselves are not counted)');
  const gap = new Date(today); gap.setDate(gap.getDate() - 3);
  assert.equal(computeStreak(days, { usedFreezes: [dayKey(gap)] }, today).current, 5, 'freeze bridges the gap');
  assert.equal(computeStreak(days, { restDays: [0] }, today).longest, 5);
  assert.equal(computeStreak(days, { courseId: 'fr' }, today).current, 0, 'per-language streaks are separate');
  // not yet studied today: streak counts from yesterday
  const d2 = { ...days }; delete d2[dayKey(today)];
  assert.equal(computeStreak(d2, {}, today).current, 2);
});

test('store: persistence round trip, migration and API-key exclusion from backups', () => {
  const mem = new Map(); const backing = { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v), removeItem: k => mem.delete(k) };
  const st = createStore(backing);
  st.update(s => { s.profile.name = 'Test'; s.ai.apiKey = 'sk-secret'; s.cards['es|v|hola'] = { state: 'review', s: 3 }; });
  st.saveNow();
  const again = createStore(backing);
  assert.equal(again.get().profile.name, 'Test');
  const exported = again.exportJSON();
  assert.ok(!exported.includes('sk-secret'), 'backup must not contain the API key');
  const other = createStore({ getItem: () => null, setItem() {}, removeItem() {} });
  other.importJSON(exported);
  assert.equal(other.get().cards['es|v|hola'].s, 3);
  assert.throws(() => other.importJSON('{"hello":1}'), /not a LanguageForge backup/);
  const m = migrate({ profile: { name: 'x' }, courses: [] });
  assert.deepEqual(m.courses, {}); assert.equal(m.profile.dailyGoal, 30);
  const r = migrate({ courses: { slk: { level: 2 } }, tracked: { slv: 20 }, cards: { 'slk|v|dom': { s: 4, courseId: 'slk' } }, log: [{ c: 'slk', card: 'slk|v|dom' }], custom: { 'slk:words': [1] } });
  assert.deepEqual(r.courses, { sk: { level: 2, unitScheme: 2 } }); assert.deepEqual(r.tracked, { sl: 20 });
  assert.equal(r.cards['sk|v|dom'].s, 4); assert.equal(r.cards['sk|v|dom'].courseId, 'sk'); assert.equal(r.cards['slk|v|dom'], undefined);
  assert.equal(r.log[0].c, 'sk'); assert.equal(r.log[0].card, 'sk|v|dom'); assert.deepEqual(r.custom, { 'sk:words': [1] });
});

test('content: every course is internally consistent', () => {
  for (const c of Object.values(COURSES)) {
    const ids = new Set();
    for (const v of c.vocab) { assert.ok(v.t && v.g, `${c.id}: vocab needs term and gloss`); assert.ok(!ids.has(v.id), `${c.id}: duplicate id ${v.id}`); ids.add(v.id); assert.ok(c.units.some(u => u.n === v.u), `${c.id}: ${v.t} in unknown unit ${v.u}`); }
    for (const g of c.grammar) { for (const d of g.drills || []) assert.ok(d.p && d.a?.length, `${c.id}/${g.id}: drill needs prompt+answer`); for (const v of g.verbTable || []) assert.ok(c.verbs.find(x => x.inf === v)?.tenses[g.tense], `${c.id}/${g.id}: verb table ${v} ${g.tense} missing`); }
    for (const v of c.verbs) for (const [t, forms] of Object.entries(v.tenses)) assert.equal(forms.length, c.persons.length || forms.length, `${c.id}: ${v.inf} ${t} person count`);
    for (const d of [...c.dialogues, ...c.texts]) for (const q of d.qs || []) assert.ok(q.q && q.a.length, `${c.id}: question needs answers`);
    for (const s of c.sounds) for (const p of s.pairs || []) assert.equal(p.length, 4, `${c.id}/${s.id}: pair needs a,b,glossA,glossB`);
    assert.ok(c.review && c.sources.length, `${c.id}: must declare review status and sources`);
  }
});

test('content: drill answers grade as correct against themselves (validated answers)', () => {
  for (const c of Object.values(COURSES)) for (const g of c.grammar) for (const d of g.drills || [])
    for (const a of d.a) assert.equal(['correct'].includes(grade(a, d.a, { script: c.script, articles: c.articles }).verdict), true, `${c.id}/${g.id}: "${a}"`);
});

test('daily lesson: composed from real content with review first, for every course', () => {
  for (const c of Object.values(COURSES)) {
    const s = defaultState();
    ensureCourse(s, c.id);
    const L = buildDailyLesson(s, c, 30, { rnd: rng(7) });
    assert.ok(L.blocks.length >= 1, `${c.id}: lesson has blocks`);
    for (const b of L.blocks) for (const ex of b.items) { assert.ok(ex, `${c.id}/${b.id}: null exercise`); assert.ok(ex.mode === 'open' || ex.answer.length, `${c.id}/${b.id}/${ex.type}: needs answer`); }
  }
});

test('daily lesson adapts: due items appear in review; larger budgets yield more items', () => {
  const c = COURSES.es; const s = defaultState(); ensureCourse(s, 'es');
  const small = buildDailyLesson(s, c, 10, { rnd: rng(1) }), big = buildDailyLesson(s, c, 60, { rnd: rng(1) });
  const count = l => l.blocks.reduce((a, b) => a + b.items.length, 0);
  assert.ok(count(big) > count(small));
  // answer the new items, then advance time: they must come back as review
  const t0 = Date.now();
  for (const ex of small.blocks.find(b => b.id === 'new').items) { recordAnswer(s, ex, { verdict: 'correct' }, t0); recordAnswer(s, ex, { verdict: 'correct' }, t0 + 11 * 60000); }
  const later = buildDailyLesson(s, c, 30, { now: t0 + 30 * DAY, rnd: rng(2) });
  assert.equal(later.blocks[0].id, 'review');
  assert.ok(dueCards(s, 'es', t0 + 30 * DAY).length > 0);
  assert.ok(retentionStats(s, 'es', t0 + 30 * DAY).now < 0.95);
});

test('stored cards can always be rebuilt into exercises', () => {
  for (const c of Object.values(COURSES)) {
    const s = defaultState(); ensureCourse(s, c.id);
    const L = buildDailyLesson(s, c, 60, { rnd: rng(3) });
    for (const b of L.blocks) for (const ex of b.items) if (ex.cardId) { recordAnswer(s, ex, { verdict: 'correct' }); }
    for (const [id, card] of Object.entries(s.cards)) assert.ok(exerciseForCard(c, id, card, { tts: false }) || id.includes('|m|'), `${c.id}: cannot rebuild ${id}`);
  }
});

test('practice generator: unlimited, varied, and respects type', () => {
  const c = COURSES.fr; const gen = practiceGenerator(defaultState(), c, { type: 'mixed', rnd: rng(11) });
  const xs = Array.from({ length: 200 }, gen);
  assert.ok(xs.every(Boolean));
  assert.ok(new Set(xs.map(x => x.type)).size >= 5, 'mixed practice covers several exercise types');
  const conj = practiceGenerator(defaultState(), c, { type: 'conj', rnd: rng(4) });
  assert.ok(Array.from({ length: 30 }, conj).every(x => x.type === 'conj'));
});

test('diagnostic: adapts difficulty and separates skills', () => {
  const c = COURSES.arz;
  const strong = createDiagnostic(c, { perSkill: 5, rnd: rng(5) });
  for (let it = strong.next(); it; it = strong.next()) strong.answer(it, true);
  const weak = createDiagnostic(c, { perSkill: 5, rnd: rng(5) });
  for (let it = weak.next(); it; it = weak.next()) weak.answer(it, false);
  const rs = strong.result(), rw = weak.result();
  for (const k of Object.keys(rs)) assert.ok(rs[k].est > rw[k].est, `${k}: correct answers → higher estimate`);
  assert.ok(rs.script, 'Arabic-script course measures script separately');
  // mixed: good at vocabulary, bad at script → profile reflects it
  const mix = createDiagnostic(c, { perSkill: 5, rnd: rng(9) });
  for (let it = mix.next(); it; it = mix.next()) mix.answer(it, it.skill !== 'script');
  const rm = mix.result();
  assert.ok(rm.vocabulary.est > rm.script.est);
});

import { currentUnit } from '../js/core/session.js';
test('script-first courses start on the alphabet unit until letters are learned', () => {
  const s = defaultState(); ensureCourse(s, 'cop-boh');
  assert.equal(currentUnit(s, COURSES['cop-boh']).n, 1);
  assert.equal(currentUnit(s, COURSES.es).n, 1);
});

test('lessons: i+1 ordering prefers sentences with exactly one unknown word', async () => {
  const { iPlusOne } = await import('../js/core/session.js');
  const mk = (id, t) => ({ id, t, en: ['x'], sentence: true, alts: [] });
  const course = { id: 'zz', script: 'latin', charTokens: false, vocab: [mk('a', 'el perro come'), mk('b', 'el gato come carne rápido'), mk('c', 'el perro duerme'), mk('d', 'el perro come')], words: [] };
  const state = { cards: { 'zz|v|a': { state: 'review' } } };
  const { list, newWords } = iPlusOne(state, course, course.vocab.slice(1));
  assert.equal(list[0].id, 'c');
  assert.deepEqual(newWords.c, ['duerme']);
  assert.equal(list.at(-1).id, 'b');
});

test('lessons: remediation block targets the most frequent recent error and consolidation follows new items', () => {
  const c = COURSES.es; const s = defaultState(); ensureCourse(s, 'es');
  const now = Date.now();
  s.courses.es.errors = Array.from({ length: 5 }, (_, i) => ({ t: now - i * 1000, cat: 'inflection', ref: null }));
  const L = buildDailyLesson(s, c, 30, { rnd: rng(3), now });
  const rem = L.blocks.find(b => b.id === 'remedial');
  assert.ok(rem && rem.items.length >= 2, 'remedial block present');
  assert.match(rem.title, /word endings/);
  const cons = L.blocks.find(b => b.id === 'consolidate');
  assert.ok(cons && cons.items.every(x => x.type === 'recall' || x.type === 'order' || x.type === 'cloze' || x.type === 'choosetl'));
  assert.ok(L.blocks.findIndex(b => b.id === 'consolidate') > L.blocks.findIndex(b => b.id === 'new'));
  s.courses.es.errors = [{ t: now, cat: 'inflection' }];
  assert.ok(!buildDailyLesson(s, c, 30, { rnd: rng(3), now }).blocks.some(b => b.id === 'remedial'));
});

test('saved reading words: introduced in lessons, stored with context, rebuilt for review', () => {
  const c = COURSES.es; const s = defaultState(); ensureCourse(s, 'es');
  s.custom['es:words'] = [{ t: 'desarrollo', g: 'development', ctx: 'El desarrollo económico fue rápido.', src: 'Wiktionary' }, { t: 'ley', g: 'law', form: 'leyes', ctx: 'Las leyes cambiaron en 1990.' }];
  const L = buildDailyLesson(s, c, 30, { rnd: rng(5) });
  const b = L.blocks.find(x => x.id === 'personal');
  assert.ok(b, 'personal block');
  const cloze = b.items.find(x => x.type === 'cloze' && x.cardRef === 'ley');
  assert.ok(cloze && cloze.prompt.includes('_____') && cloze.answer.includes('leyes'));
  recordAnswer(s, cloze, { verdict: 'correct', ms: 3000 });
  const card = s.cards[cloze.cardId];
  assert.equal(card.p.ctx, 'Las leyes cambiaron en 1990.');
  card.due = 0; card.state = 'review';
  const ex = exerciseForCard(c, cloze.cardId, card, { rnd: rng(1) });
  assert.ok(ex && ex.cardKind === 'p');
  assert.ok(!buildDailyLesson(s, c, 30, { rnd: rng(5) }).blocks.find(x => x.id === 'personal')?.items.some(x => x.cardRef === 'ley'));
});

test('speaking: every lesson has a speaking block; produce, respond and (B1+) talk items', async () => {
  const c = COURSES.es; const s = defaultState(); ensureCourse(s, 'es');
  const L = buildDailyLesson(s, c, 30, { rnd: rng(4) });
  const sp = L.blocks.find(b => b.id === 'speaking');
  assert.ok(sp, 'speaking block');
  assert.ok(sp.items.some(x => x.speakMode === 'produce'));
  assert.ok(sp.items.some(x => x.speakMode === 'respond'));
  assert.ok(sp.items.every(x => x.input === 'speak'));
  for (const k of Object.keys(s.courses.es.skills)) s.courses.es.skills[k].est = 4;
  const L2 = buildDailyLesson(s, c, 30, { rnd: rng(4) });
  assert.ok(L2.blocks.find(b => b.id === 'speaking').items.some(x => x.speakMode === 'talk'));
});

test('lessons: reading and listening input stays near the learner’s level (no A1 dialogues for a learner placed at C2)', async () => {
  for (const [id, placed, min] of [['es', 6, 5], ['fr', 6, 5], ['hi', 6, 5], ['es', 3, 2]]) {
    const s = defaultState(); ensureCourse(s, id); const cs = s.courses[id]; cs.placed = placed;
    for (const k of Object.keys(cs.skills)) cs.skills[k].est = placed - 0.2;
    const b = buildDailyLesson(s, COURSES[id], 30, { rnd: rng(3) }).blocks.find(x => x.id === 'input');
    assert.ok(b && levelIndex(b.context.d.level) >= min, `${id} placed ${placed}: input at ${b?.context?.d?.level}`);
  }
  // Output and speaking sentences: from two levels below the unit to one above.
  const X = await import('../js/core/exercises.js');
  const lvOf = new Map(X.sentencePool(COURSES.es).map(x => [x.t, x.lvl]));
  for (const [placed, lo, hi] of [[6, 4, 6], [2, 1, 3]]) {
    const s = defaultState(); ensureCourse(s, 'es'); const cs = s.courses.es; cs.placed = placed;
    for (const k of Object.keys(cs.skills)) cs.skills[k].est = placed - 0.2;
    const items = buildDailyLesson(s, COURSES.es, 30, { rnd: rng(5) }).blocks.flatMap(b => b.items).filter(x => ['translate', 'order', 'sayit', 'speak'].includes(x.type) && !x.recite);
    for (const x of items) { const l = lvOf.get(String(x.answer?.[0])); if (l != null) assert.ok(l >= lo && l <= hi, `placed ${placed}: “${x.answer[0]}” is level ${l}`); }
  }
});

test('practice: a chosen maximum level applies to sentences and readings, not only words', async () => {
  const X = await import('../js/core/exercises.js');
  const lvOf = new Map(X.sentencePool(COURSES.es).map(x => [x.t, x.lvl]));
  const g = practiceGenerator(defaultState(), COURSES.es, { type: 'translate', level: 1, rnd: rng(9) });
  for (let i = 0; i < 25; i++) { const l = lvOf.get(g().answer[0]); assert.ok(l == null || l <= 1, `sentence level ${l} above A1`); }
  const c = practiceGenerator(defaultState(), COURSES.es, { type: 'comprehension', level: 2, rnd: rng(9) });
  for (let i = 0; i < 10; i++) assert.ok(c(), 'comprehension items still come');
});

test('speaking at C2: one line of the course’s C2 reading to recite, without a review card', async () => {
  for (const id of ['es', 'ja', 'arb']) {
    const c = COURSES[id]; const s = defaultState(); ensureCourse(s, id);
    const cs = s.courses[id]; cs.placed = 6; for (const k of Object.keys(cs.skills)) cs.skills[k].est = 5.8;
    const sp = buildDailyLesson(s, c, 30, { rnd: rng(7) }).blocks.find(b => b.id === 'speaking');
    const r = sp.items.filter(x => x.recite);
    assert.equal(r.length, 1, `${id}: one recitation item`);
    assert.ok(c.texts.some(t => t.title === r[0].recite && t.level === 'C2'), `${id}: from a C2 reading`);
    assert.equal(r[0].cardId, null, `${id}: no review card`);
    assert.ok(!r[0].prompt.includes(' / '), `${id}: verse line breaks are read as pauses`);
  }
  const c = COURSES.es; const s = defaultState(); ensureCourse(s, 'es');
  for (const k of Object.keys(s.courses.es.skills)) s.courses.es.skills[k].est = 3;
  assert.ok(!buildDailyLesson(s, c, 30, { rnd: rng(7) }).blocks.find(b => b.id === 'speaking').items.some(x => x.recite), 'not below C2');
});

test('streak: state, milestones, automatic freeze and calendar reminder', async () => {
  const { streakState, autoFreeze, earnFreezes, reminderICS } = await import('../js/core/streak.js');
  const s = defaultState();
  const now = new Date('2026-06-10T20:00:00');
  for (let i = 2; i <= 9; i++) { const d = new Date(now); d.setDate(d.getDate() - i); s.days[dayKey(d)] = { minutes: 10, items: 5, courses: {} }; }
  // yesterday missed: at risk / broken without a freeze
  assert.equal(streakState(s, now).current, 0);
  s.streak.freezes = 1;
  assert.equal(autoFreeze(s, now), true);
  const st = streakState(s, now);
  assert.equal(st.current, 8); assert.equal(st.atRisk, true); assert.equal(st.urgent, true); assert.equal(st.next, 14);
  assert.equal(s.streak.freezes, 0);
  assert.equal(autoFreeze(s, now), false, 'not twice');
  s.days[dayKey(now)] = { minutes: 5, items: 3, courses: {} };
  assert.equal(earnFreezes(s, now), 1);
  assert.match(reminderICS({ hour: 7, minute: 30 }), /DTSTART:\d{8}T073000[\s\S]*RRULE:FREQ=DAILY/);
});

test('store: every renamed course id points at a real catalog entry', async () => {
  const { RENAMED_COURSES } = await import('../js/core/store.js');
  const { byId } = await import('../js/data/catalog.js');
  for (const [from, to] of Object.entries(RENAMED_COURSES)) assert.ok(byId[to] && byId[to].tier === 'structured', `${from} → ${to} has no structured course`);
});

test('exercises: distractors match the answer in kind and length', async () => {
  const { pickDistractors } = await import('../js/core/exercises.js');
  const target = { id: 'w1', g: 'hello', pos: 'interj' };
  const items = [target, { id: 'w2', g: 'thank you', pos: 'interj' }, { id: 's1', g: 'He is leaving for Leningrad tonight.', sentence: true }, { id: 's2', g: 'Don’t talk to me about that, please.', sentence: true },
    { id: 'w3', g: 'house', pos: 'n' }, { id: 'w4', g: 'book', pos: 'n' }, { id: 'w5', g: 'water', pos: 'n' }];
  for (let i = 0; i < 20; i++) {
    const d = pickDistractors(items, target, Math.random, 3, { tiers: [x => !x.sentence && x.pos === target.pos, x => !x.sentence] });
    assert.equal(d.length, 3);
    assert.ok(d.every(x => !x.sentence), 'no sentence distractors for a word while words are available');
    assert.equal(new Set(d.map(x => x.g)).size, 3);
  }
});

test('C2: authored writing tasks are well formed and reach learners with a model answer and rubric', async () => {
  const X = await import('../js/core/exercises.js');
  const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  for (const c of Object.values(COURSES)) for (const w of c.writing || []) {
    assert.ok(LV.includes(w.level), `${c.id}: writing task level ${w.level}`);
    assert.ok(w.prompt && w.prompt.length > 20, `${c.id}: writing prompt`);
    if (w.culture) assert.ok(Array.isArray(w.model) && w.model[0] && w.model[1] && Array.isArray(w.criteria) && w.criteria.length >= 2 && w.explain, `${c.id}: situation task ${w.id} needs model [target, gloss], ≥2 criteria and its evidence`);   // short situational answers, scored by criteria
    else assert.ok(Array.isArray(w.model) && w.model[0] && w.model[0].length > 80, `${c.id}: writing model answer`);
    assert.ok(Array.isArray(w.use), `${c.id}: writing use list`);
  }
  const withC2 = Object.values(COURSES).find(c => (c.writing || []).some(w => w.level === 'C2'));
  if (withC2) {
    let got = null;
    for (let i = 0; i < 40 && !got; i++) { const ex = X.freeWriteExercise(withC2, 6); if (ex.model) got = ex; }
    assert.ok(got, 'a C2 learner gets an authored task');
    assert.equal(got.level, 6);
    assert.ok(got.rubric && got.rubric.length >= 4);
  }
  const talk = X.talkExercise(Object.values(COURSES)[0], 6);
  assert.equal(talk.seconds, 150);
  assert.ok(talk.rubric && talk.rubric.length >= 4);
});

test('C2 writing: some tasks are mediation tasks built on the course’s own C2 reading', async () => {
  const X = await import('../js/core/exercises.js');
  const es = COURSES.es;
  let based = 0, authored = 0, kinds = new Set();
  for (let i = 0; i < 200; i++) {
    const w = X.freeWriteExercise(es, 6);
    if (w.basedOn) {
      based++;
      assert.ok(es.texts.some(t => t.title === w.basedOn && t.level === 'C2'), 'based on a C2 reading');
      assert.ok(w.prompt.includes(w.basedOn) && w.rubric && w.rubric.length >= 4);
      kinds.add(w.prompt.split(' ')[2]);
    }
    if (w.model) authored++;
  }
  assert.ok(based > 20 && based < 90, `mediation writing tasks: ${based}/200`);
  assert.ok(authored > 80, `authored tasks still come first: ${authored}/200`);
  assert.ok(kinds.size >= 2, 'reviews, commentaries and replies');
  for (let i = 0; i < 40; i++) assert.equal(X.freeWriteExercise(es, 5).basedOn, undefined, 'no mediation writing below C2');
});

test('writing: target phrases count when inflected, but unrelated words do not', async () => {
  const { usedTargets } = await import('../js/core/exercises.js');
  const { normalize } = await import('../js/core/grading.js');
  const norm = s => normalize(s, 'latin');
  const t = ['no dar abasto', 'echar balones fuera', 'tomar el pelo', 'paliar', 'verosímil'].map(x => ({ t: x }));
  const r = usedTargets('En taquilla no daban abasto y la chica estaba echando balones fuera. Me tomó un poco el pelo.', t, norm);
  const used = Object.fromEntries(r.map(x => [x.v.t, x.used]));
  assert.equal(used['no dar abasto'], true);
  assert.equal(used['echar balones fuera'], true);
  assert.equal(used['tomar el pelo'], true);
  assert.equal(used.paliar, false);
  assert.equal(used['verosímil'], false);
  assert.equal(usedTargets('我觉得这个观点不无道理。', [{ t: '不无' }], s => s)[0].used, true);
});

test('writing: stem changes, fronted verbs, missing small words and separable idioms still count', async () => {
  const { usedTargets } = await import('../js/core/exercises.js');
  const { normalize } = await import('../js/core/grading.js');
  const one = (text, t, script = 'latin') => usedTargets(text, [{ t }], s => normalize(s, script))[0].used;
  assert.equal(one('Viņi mums vienkārši pūš miglu acīs.', 'pūst miglu acīs'), true, 'stem change');
  assert.equal(one('Ich mache kein Hehl daraus: ich liebe Kuchen.', 'kein Hehl aus etwas machen'), true, 'fronted verb, placeholder');
  assert.equal(one('Sindsdien kijk ik in het buitenland eerst de kat uit de boom.', 'de kat uit de boom kijken'), true, 'separated verb');
  assert.equal(one('Na pola poti je najina samozavest šla rakom žvižgat.', 'iti rakom žvižgat'), true, 'suppletive verb');
  assert.equal(one('Mama na vyshyvtsi sobaku z’yila.', 'sobaku z’yisty'), true, 'apostrophe and stem change');
  assert.equal(one('Wengi hufa moyo wanapogundua ukweli.', 'kufa moyo'), true, 'Bantu habitual for ku- infinitive');
  assert.equal(usedTargets('我朋友話我成日放佢飛機。', [{ t: '放飛機' }], s => s)[0].used, true, 'separable verb–object');
  assert.equal(usedTargets('갈등이 생기기 마련이고', [{ t: '-기 마련이다' }], s => s)[0].used, true, 'Korean ending');
  assert.equal(one('Ho faig per tu, tal com et vaig dir.', 'per tal de'), false, 'scattered small words do not count');
  assert.equal(one('Hi ha massa sal a la sopa.', 'posar sal'), false, 'one shared word is not enough');
});

test('glosses: Latin-script courses never use the “transliteration — English” separator', () => {
  // splitGloss() reads the part before “ — ” as a transliteration, so an English gloss like “How are you? — Fine”
  // would show its question as if it were a romanisation.
  for (const c of Object.values(COURSES)) {
    if (c.script && c.script !== 'latin') continue;
    const glosses = [...c.dialogues.flatMap(d => d.lines.map(l => l[l.length - 1])), ...(c.texts || []).flatMap(t => t.paras.map(p => p[p.length - 1])),
      ...c.grammar.flatMap(g => (g.examples || []).map(e => e[1])), ...(c.scenarios || []).flatMap(s => s.turns.flatMap(t => [t.bot[1], t.model[1]]))];
    for (const g of glosses) assert.ok(!String(g).includes(' — '), `${c.id}: “${String(g).slice(0, 60)}” would be split as a transliteration`);
  }
});

test('C2 writing tasks: every target is taught in the course and used in the model answer', async () => {
  const { usedTargets } = await import('../js/core/exercises.js');
  const { normalize } = await import('../js/core/grading.js');
  for (const c of Object.values(COURSES)) for (const w of c.writing || []) {
    const vocab = new Map(c.vocab.map(v => [v.t, v]));
    for (const t of w.use) assert.ok(vocab.has(t), `${c.id} ${w.id}: “${t}” is not in the vocabulary`);
    for (const r of usedTargets(w.model[0], w.use.map(t => vocab.get(t)), s => normalize(s, c.script))) assert.ok(r.used, `${c.id} ${w.id}: the model does not use “${r.v.t}”`);
  }
});

test('C2 talks sometimes ask the learner to retell or rebut the course’s own C2 reading', async () => {
  const X = await import('../js/core/exercises.js');
  const es = COURSES.es;
  const prompts = new Set();
  let based = 0;
  for (let i = 0; i < 60; i++) { const t = X.talkExercise(es, 6); prompts.add(t.prompt); if (t.basedOn) { based++; assert.ok(es.texts.some(x => x.title === t.basedOn && x.level === 'C2')); assert.ok(t.prompt.includes(t.basedOn)); } }
  assert.ok(based > 5 && based < 55, `mediation talks: ${based}/60`);
  assert.ok(X.talkExercise(es, 4).basedOn === null, 'no mediation talks below C2');
  const lat = COURSES.lat, poemTalks = new Set();
  for (let i = 0; i < 80; i++) { const t = X.talkExercise(lat, 6); if (t.basedOn) poemTalks.add(t.prompt.split('”')[1]); }
  assert.ok([...poemTalks].every(p => p.includes('says and how it says it')), 'poems and classical letters are explained, not rebutted');
});
