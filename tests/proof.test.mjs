// The level a learner has shown: only through unseen papers, twice, a week apart; kept apart from the estimate.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
await import('../js/data/courses/index.js');
const P = await import('../js/data/packs.js'), E = await import('../js/core/exam.js'), R = await import('../js/core/proof.js');
const { ensureCourse } = await import('../js/core/learner.js'), { defaultState } = await import('../js/core/store.js');
const { recommendations } = await import('../js/core/report.js'), { learnerFacts } = await import('../js/core/next.js');
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL('../' + p, import.meta.url), 'utf8')));
const DAY = 86400000, T0 = Date.UTC(2026, 0, 1);
const sit = (st, c, level, t, ok = () => true) => { const ex = E.buildExam(c, st, level, { attempt: (st.courses[c.id].exams || []).length + 1 }); const r = { ...E.scoreExam(ex, ex.items.map(e => ({ ex: { ...e, hint: null }, ok: ok(e) }))), when: t }; E.recordExam(st, c.id, r); return ex; };
const fresh = async id => { const c = await P.ensureCourse(id), st = defaultState(); ensureCourse(st, id); return [c, st]; };

test('one pass is not proof; a second a week later is; a fail afterwards takes it back', async () => {
  const [c, st] = await fresh('es');
  assert.equal(R.proven(st, c).any, false); assert.match(R.provenText(st, c), /Nothing shown yet/);
  sit(st, c, 'A1', T0); assert.equal(R.proofAt(st, 'es', 'reading', 'A1').state, 'once'); assert.equal(R.proven(st, c).skills.reading.held, null);
  sit(st, c, 'A1', T0 + 2 * DAY); assert.equal(R.proofAt(st, 'es', 'reading', 'A1').state, 'once', 'two days are not a week');
  sit(st, c, 'A1', T0 + 8 * DAY); for (const k of ['reading', 'listening', 'writing']) assert.equal(R.proven(st, c).skills[k].held, 'A1', k);
  assert.equal(R.proven(st, c).overall, null, 'nothing about speaking yet');
  st.courses.es.orals = [{ t: T0, level: 'A1', passed: true }, { t: T0 + 9 * DAY, level: 'A2', passed: true }]; assert.equal(R.proven(st, c).skills.speaking.held, null, 'two different levels do not confirm each other');
  st.courses.es.orals.push({ t: T0 + 9 * DAY, level: 'A1', passed: true }); assert.equal(R.proven(st, c).overall, 'A1');
  sit(st, c, 'A1', T0 + 20 * DAY, e => e.skill !== 'writing'); assert.equal(R.proofAt(st, 'es', 'writing', 'A1').state, 'failed'); assert.equal(R.proven(st, c).skills.reading.held, 'A1');
  assert.equal(R.proven(st, c).overall, null);
});

test('a retake asks other questions while there are any, and repeated ones prove nothing', async () => {
  const [c, st] = await fresh('es'), a = sit(st, c, 'A2', T0), b = E.buildExam(c, st, 'A2', { attempt: 2 }), keys = new Set(a.items.map(e => e.examKey).filter(Boolean));
  assert.ok(keys.size > 20); assert.equal(b.items.filter(e => e.examKey && keys.has(e.examKey) && ['reading', 'writing', 'speaking'].includes(b.sections.find(s => s.items.includes(e)).skill)).length, 0);
  assert.ok(b.items.every(e => !!e.again === keys.has(e.examKey)));
  const all = E.scoreExam({ ...b, sections: b.sections.map(s => ({ ...s, items: s.items.map(e => ({ ...e, again: true })) })) }, []); assert.ok(Object.values(all.bySkill).every(x => x.fresh.total === 0));
  st.courses.es.exams.push({ ...all, bySkill: Object.fromEntries(Object.entries(all.bySkill).map(([k, x]) => [k, { ...x, correct: x.total, score: 1, pass: true }])), when: T0 + 9 * DAY });
  assert.equal(R.proofAt(st, 'es', 'reading', 'A2').state, 'once');
});

test('listening without recordings kept for examinations never counts', () => {
  const x = { correct: 8, total: 8, score: 1, pass: true }, paper = (when, o) => ({ level: 'B1', when, bySkill: { listening: { ...x, ...o } } });
  const st = o => ({ courses: { xx: { exams: [paper(T0, o), paper(T0 + 9 * DAY, o)] } } });
  assert.equal(R.proofAt(st({}), 'xx', 'listening', 'B1').state, 'held', 'papers from before 0.10.1233 count in full'); assert.equal(R.proofAt(st({ independent: false }), 'xx', 'listening', 'B1').state, 'none');
});

test('a paper is scored although the runner holds copies of the questions; the zero papers of 22 December count for nothing', async () => {
  const [c, st] = await fresh('es'), ex = E.buildExam(c, st, 'A1'), r = E.scoreExam(ex, ex.items.map(e => ({ ex: { ...e, hint: null }, ok: true })));
  assert.ok(r.passed); for (const [k, x] of Object.entries(r.bySkill)) assert.equal(x.correct, x.total, k);
  const zero = { level: 'A1', when: T0 + 30 * DAY, passed: false, bySkill: { reading: { correct: 0, total: 10, score: 0, pass: false } } };
  sit(st, c, 'A1', T0); sit(st, c, 'A1', T0 + 8 * DAY); E.recordExam(st, 'es', zero); assert.equal(R.proofAt(st, 'es', 'reading', 'A1').state, 'held');
  E.recordExam(st, 'es', { ...zero, used: ['x'] }); assert.equal(R.proofAt(st, 'es', 'reading', 'A1').state, 'failed', 'a real zero counts');
});

test('leaving a paper half-way: its answered questions are not asked again as unseen', async () => {
  const [c, st] = await fresh('es'), a = E.buildExam(c, st, 'A1'), read = a.sections[0].items; for (const e of read) E.noteExamAnswer(st, 'es', { ...e });
  const b = E.buildExam(c, st, 'A1'), keys = new Set(read.map(e => e.examKey)); assert.equal(b.items.filter(e => keys.has(e.examKey) && !e.again).length, 0); assert.ok(b.sections[0].items.every(e => !e.again));
  assert.equal(st.courses.es.exams, undefined, 'no result was made up'); E.recordExam(st, 'es', E.scoreExam(a, [])); assert.deepEqual(st.courses.es.examSeen, []);
});

test('listening left out is neither passed nor failed', async () => {
  const [c, st] = await fresh('es'); sit(st, c, 'A1', T0); sit(st, c, 'A1', T0 + 8 * DAY);
  const ex = E.buildExam(c, st, 'A1', { attempt: 3 }), out = ex.sections.find(s => s.skill === 'listening').items, r = E.scoreExam(ex, ex.items.filter(e => !out.includes(e)).map(e => ({ ex: e, ok: true })));
  assert.ok(r.bySkill.listening.incomplete && !r.bySkill.listening.pass && !r.passed); E.recordExam(st, 'es', { ...r, when: T0 + 20 * DAY });
  assert.equal(R.proofAt(st, 'es', 'listening', 'A1').state, 'held'); assert.equal(R.proofAt(st, 'es', 'reading', 'A1').last, T0 + 20 * DAY);
});

test('small pools of recordings are shared by two papers, and a clip met in a lesson is not unseen', async () => {
  const [c, st] = await fresh('vi'), clips = E.recordedReserved(c, 'A1'); assert.ok(clips.length >= 12 && clips.length < 16);
  const a = sit(st, c, 'A1', T0), b = sit(st, c, 'A1', T0 + 8 * DAY), hear = x => x.sections.find(s => s.skill === 'listening').items; assert.ok(hear(b).every(e => !e.again)); assert.ok(hear(a).length + hear(b).length >= 12);
  assert.equal(R.proven(st, c).skills.listening.held, 'A1');
  const { cardId } = await import('../js/core/learner.js'); st.cards[cardId('vi', 'v', clips[0].id)] = { state: 'review' }; assert.equal(E.recordedReserved(c, 'A1', st).length, clips.length - 1);
});

test('a course with too few recordings says so and does not suggest a paper that can prove nothing', async () => {
  const [c, st] = await fresh('sw'); sit(st, c, 'A1', T0); assert.equal(R.proven(st, c).skills.listening.stuck, true); assert.match(R.provenText(st, c), /too few questions left to confirm it: listening A1/);
  assert.match(R.proofDue(st, c, T0 + 8 * DAY).why, /passed reading and writing at A1/); sit(st, c, 'A1', T0 + 8 * DAY); assert.equal(R.proven(st, c).skills.reading.held, 'A1');
  assert.equal(R.proofDue(st, c, T0 + 40 * DAY), null);
});

test('the estimate alone shows nothing; it only suggests a paper, and not again straight after one', async () => {
  const [c, st] = await fresh('es'), cs = st.courses.es; for (const k of Object.keys(cs.skills)) cs.skills[k] = { est: 3.4, n: 60 };
  assert.equal(R.proven(st, c).any, false); assert.equal(R.proofDue(st, c, T0).level, 'B1');
  assert.ok(recommendations(st, c, T0).some(r => r.href === '#/exam/es/B1')); assert.ok(learnerFacts(st, c, T0).some(f => /Nothing shown yet/.test(f.text)));
  sit(st, c, 'B1', T0, () => false); assert.equal(R.proofDue(st, c, T0 + 5 * DAY), null); assert.equal(R.proofDue(st, c, T0 + 15 * DAY).level, 'B1');
  sit(st, c, 'B1', T0 + 15 * DAY); assert.equal(R.proofDue(st, c, T0 + 18 * DAY), null); assert.match(R.proofDue(st, c, T0 + 23 * DAY).title, /Second B1/);
  sit(st, c, 'B1', T0 + 23 * DAY); assert.equal(R.proofDue(st, c, T0 + 60 * DAY), null, 'shown: nothing more to ask');
});
