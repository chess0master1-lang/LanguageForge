// Examination sentences stay unseen even for a learner who has done every lesson (data/holdback, scripts/curriculum/build_holdback.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
await import('../js/data/courses/index.js');
const P = await import('../js/data/packs.js'), E = await import('../js/core/exam.js'), { ensureCourse, cardId } = await import('../js/core/learner.js'), { defaultState } = await import('../js/core/store.js');
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL('../' + p, import.meta.url), 'utf8')));
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'], everything = c => {
  const st = defaultState(); ensureCourse(st, c.id, { extra: { addedAt: E.HELD_SINCE } }); const cs = st.courses[c.id]; cs.lessonsDone = {};
  for (const v of c.vocab) if (!v.reserved) st.cards[cardId(c.id, 'v', v.id)] = { state: 'review' }; for (const u of c.units) cs.lessonsDone[`${u.n}.learn.1`] = { t: 1, best: 1, n: 1 }; return st;
};

test('after every lesson the protected sentences and recordings are still unseen, and no unit was emptied', async () => {
  for (const id of ['sw', 'uz', 'vi', 'my', 'zu', 'ca', 'zh', 'es', 'de']) {
    const c = await P.ensureCourse(id), st = everything(c), d = JSON.parse(readFileSync(new URL(`../data/holdback/${id}.json`, import.meta.url), 'utf8'));
    for (const L of LEVELS) {
      const [rec, text] = d.protected[L]; assert.ok(E.recordedReserved(c, L, st).length >= rec, `${id} ${L}: ${rec} recordings`); assert.ok(E.unseenSentences(c, st, L).length >= text, `${id} ${L}: ${text} sentences`);
      assert.ok(rec + text >= 12, `${id} ${L}: enough for a paper`);
    }
    for (const x of d.twins) assert.ok(c.byVocabId[x]?.twin && c.byVocabId[x].u === -1, `${id}: ${x} left its unit`); for (const x of d.examples) assert.equal(c.byVocabId[x].ex, null, `${id}: ${x}`);
    const inUnit = new Set(c.vocab.map(v => v.u)); for (const x of d.twins) assert.ok(!E.unseenSentences(c, defaultState(), c.byVocabId[x].lvl).some(v => v.id === x), `${id}: a twin is not asked itself`);
    for (const u of c.units.filter(u => u.part === 'Comprehension')) assert.ok(c.comprehension.some(t => t.u === u.n), `${id}: unit ${u.n} has a passage`); assert.ok(c.units.filter(u => /^Real sentences/.test(u.title)).every(u => inUnit.has(u.n)), `${id}: sentence units keep sentences`);
  }
});

test('a sentence read as the example of a word, in a grammar topic or in a passage counts as met', async () => {
  const c = await P.ensureCourse('sw'), st = defaultState(); ensureCourse(st, 'sw'); const w = c.vocab.find(v => v.ex && !v.sentence), g = c.grammar.find(x => x.examples?.length && x.u != null), t = c.comprehension.find(x => !x.reserved);
  assert.ok(!E.metTexts(c, st)(w.ex[0])); st.cards[cardId('sw', 'v', w.id)] = { state: 'learning' }; assert.ok(E.metTexts(c, st)(w.ex[0].toUpperCase()), 'word example');
  st.courses.sw.lessonsDone = { [`${g.u}.learn.1`]: { t: 1 } }; assert.ok(E.metTexts(c, st)(g.examples[0][0]), 'grammar example');
  st.courses.sw.lessonsDone[`${t.u}.read.1`] = { t: 1 }; assert.ok(E.metTexts(c, st)(t.text.split(/(?<=[.!?])\s+/)[0]), 'part of a passage');
});

const X = await import('../js/core/exercises.js'), LE = await import('../js/core/lessons.js'), SE = await import('../js/core/session.js');
const sentenceEx = e => e.item?.sentence;

test('a sentence answered in a daily lesson, a graded text and what was read before this release count as met', async () => {
  const c = await P.ensureCourse('sw'), st = defaultState(), own = c.vocab.find(v => v.sentence && !v.reserved && v.lvl === 'B1'); ensureCourse(st, 'sw', { extra: { addedAt: E.HELD_SINCE } });
  const ex = X.sentenceExercise(c, { t: own.t, en: own.en[0], lvl: 3 }, 'translate'); st.cards[ex.cardId] = { state: 'review', kind: 's', ref: ex.cardRef, courseId: 'sw' };
  assert.ok(!E.unseenSentences(c, st, 'B1').some(v => v.t === own.t), 'translated in a daily lesson');
  const texts = LE.materialByUnit(c).texts, [u, [t]] = [...texts][0]; assert.ok(!E.metTexts(c, st)(t.paras[0][0]));
  st.courses.sw.lessonsDone = { [`${u}.read.1`]: { t: 1 } }; assert.ok(E.metTexts(c, st)(t.paras[0][0]), 'graded text');
  const w = c.vocab.find(v => v.exHeld); st.cards[cardId('sw', 'v', w.id)] = { state: 'review', courseId: 'sw' }; assert.ok(!E.metTexts(c, st)(w.exHeld[0]), 'new learners never saw the removed example');
  st.courses.sw.lessonsDone[`${c.withheld[0].u}.read.1`] = { t: 1 }; const part = c.withheld[0].text; assert.ok(!E.metTexts(c, st)(part));
  st.courses.sw.addedAt = 1; assert.ok(E.metTexts(c, st)(w.exHeld[0]), 'earlier learners did'); assert.ok(E.metTexts(c, st)(part), 'and read the passage');
  const clip = c.vocab.find(v => v.reserved && /^s97/.test(v.id)); st.cards[`sw|v|prB1${clip.id.slice(1)}`] = { state: 'review', courseId: 'sw' }; assert.ok(E.metTexts(c, st)(clip.t), 'a recording shadowed earlier');
});

test('papers: no sentence twice, no answer among the options, nothing asked again under another id, no passage of an opened unit', async () => {
  for (const id of ['th', 'vi', 'sw', 'my', 'zh', 'es']) {
    const c = await P.ensureCourse(id), held = new Set(c.vocab.filter(v => v.reserved).map(v => E.plain(v.t)));
    for (const st of [defaultState(), everything(c)]) for (const L of LEVELS) {
      ensureCourse(st, id); const cs = st.courses[id]; cs.exams = []; const asked = new Set();
      for (const u of c.units.filter(u => u.part === 'Comprehension')) if (cs.lessonsDone) for (const l of LE.unitLessons(c, u)) cs.lessonsDone[l.id] = { t: 1 };
      for (const attempt of [1, 2]) {
        const p = E.buildExam(c, st, L, { attempt }); if (!p) continue;
        const own = p.items.filter(sentenceEx).map(e => E.plain(e.item.t)), at = `${id} ${L} paper ${attempt}`; assert.equal(new Set(own).size, own.length, `${at}: a sentence twice`);
        for (const e of p.items.filter(e => e.type === 'listenchoice')) for (const o of e.choices) if (o !== e.answer[0]) assert.ok(!held.has(E.plain(o)) && !own.includes(E.plain(o)), `${at}: option ${o}`);
        for (const e of p.items.filter(e => sentenceEx(e) && !e.again)) assert.ok(!asked.has(E.plain(e.item.t)), `${at}: ${e.item.t} asked before`);
        for (const e of p.items.filter(e => e.belebele && cs.lessonsDone)) assert.ok(c.comprehension.find(t => t.id === e.belebele.split('.')[0]).reserved, `${at}: passage read in a lesson`);
        own.forEach(x => asked.add(x)); cs.exams.push(E.scoreExam(p, []));
      }
    }
  }
});

test('lessons never show a held-back sentence as a wrong option', async () => {
  const c = await P.ensureCourse('vi'), held = new Set(c.vocab.filter(v => v.reserved && v.sentence).map(v => v.t)), open = new Set(c.vocab.filter(v => !v.reserved).map(v => v.t));
  for (const v of c.vocab.filter(v => v.sentence && !v.reserved && v.en?.[0]).slice(0, 400)) for (const o of X.vocabExercise(c, v, null, { forceType: 'choosetl' }).choices || []) assert.ok(open.has(o) || !held.has(o), o);
});

test('learners keep their place: sentences and passages stay in the lesson they were in, and cards that left the course do not fill the review', async () => {
  const c = await P.ensureCourse('sw'), byUnit = {}; for (const v of c.vocab) if (v.at != null && !v.twin) (byUnit[v.u] ||= []).push(v);
  assert.ok(Object.keys(byUnit).length > 5);
  for (const [n, vs] of Object.entries(byUnit)) {
    const u = c.units.find(x => x.n === +n), ls = LE.unitLessons(c, u).filter(l => l.kind === 'learn'), st = defaultState(); ensureCourse(st, 'sw');
    assert.equal(u.size, c.vocab.filter(v => v.u === u.n).length, `unit ${n}: size`); assert.ok(!/\d+ (real )?sentences/.test(u.goal) || u.goal.includes(`${u.size} `), u.goal);
    const got = ls.flatMap(l => LE.buildUnitLesson(st, c, l.id, {}).blocks.find(b => b.id === 'new').intro.items.map(v => [l.k, v])); assert.equal(got.length, vs.length, `unit ${n}: every sentence and topic word has a lesson`);
    for (const [k, v] of got) assert.equal(k, Math.floor(v.at / (v.sentence ? 5 : LE.LEARN_WORDS)) + 1, `unit ${n}: ${v.id}`);
  }
  const t = c.comprehension.find(t => t.nth === 2 && !c.comprehension.some(x => x.u === t.u && x.nth === 1)); assert.ok(t, 'a unit that lost its first passage');
  const l = LE.unitLessons(c, c.units.find(u => u.n === t.u)).filter(l => l.kind === 'read'); assert.equal(l[0].id, `${t.u}.read.2`); assert.match(JSON.stringify(LE.buildUnitLesson(defaultState(), c, l[0].id, {}).blocks[0].title), new RegExp(t.title.slice(0, 8)));
  const st = defaultState(), now = Date.now(), old = { state: 'review', s: 1, d: 5, reps: 3, lapses: 0, courseId: 'sw', last: now - 30 * 864e5, due: now - 864e5 }; ensureCourse(st, 'sw');
  for (let i = 0; i < 20; i++) st.cards[`sw|v|prB19${i}`] = { ...old }; st.cards['sw|s|zzz'] = { ...old, kind: 's', ref: 'gone' };
  for (const v of c.vocab.filter(v => !v.sentence).slice(0, 30)) st.cards[cardId('sw', 'v', v.id)] = { ...old, last: now - 8 * 864e5 };
  assert.equal(SE.dueCards(st, 'sw', now).length, 30); assert.ok(SE.buildDailyLesson(st, c, 15, {}).blocks.find(b => b.id === 'review').items.length > 5);
});

test('data/holdback is current for a sample of courses', () => {
  const out = execFileSync(process.execPath, [new URL('../scripts/curriculum/build_holdback.mjs', import.meta.url).pathname.replace(/^\/(\w:)/, '$1'), '--check', 'sw', 'uz', 'my', 'zu', 'ca', 'zh'], { encoding: 'utf8', cwd: new URL('..', import.meta.url), stdio: ['ignore', 'pipe', 'ignore'] });
  assert.match(out, /all current/);
});
