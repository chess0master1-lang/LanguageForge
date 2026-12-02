// Independent level examinations: unseen material only, one section per skill, pass mark per section, no scheduler effects.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setPackFetcher, ensureCourse } from '../js/data/packs.js';
import { defaultState } from '../js/core/store.js';
import { ensureCourse as ensureStudy, cardId } from '../js/core/learner.js';
import { buildExam, scoreExam, recordExam, unseenSentences, EXAM_PASS } from '../js/core/exam.js';

setPackFetcher(async path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8')));

test('exam: built from unstudied sentences of the level, per-skill sections, retake draws a different paper', async () => {
  const course = await ensureCourse('es');
  const state = defaultState(); ensureStudy(state, 'es');
  const ex = buildExam(course, state, 'B1', { attempt: 1 });
  assert.ok(ex && ex.sections.length >= 3, 'sections');
  const skills = ex.sections.map(s => s.skill);
  for (const k of ['reading', 'writing', 'speaking']) assert.ok(skills.includes(k), k);
  for (const e of ex.items) { assert.equal(e.exam, 'B1'); assert.equal(e.cardId, null, 'exam items never feed the scheduler'); }
  const ex2 = buildExam(course, state, 'B1', { attempt: 2 });
  assert.notDeepEqual(ex.items.map(e => e.prompt), ex2.items.map(e => e.prompt), 'a new paper on retake');
  // studied sentences are excluded
  const v = course.vocab.find(x => x.sentence && x.lvl === 'B1' && x.en?.[0]);
  state.cards[cardId('es', 'v', v.id)] = { state: 'review' };
  assert.ok(!unseenSentences(course, state, 'B1').includes(v), 'studied sentence excluded');
});

test('exam: scoring per skill with the pass mark, recorded on the course without touching cards', async () => {
  const course = await ensureCourse('es');
  const state = defaultState(); ensureStudy(state, 'es');
  const ex = buildExam(course, state, 'A2');
  const results = ex.items.map((e, i) => ({ ex: e, ok: i !== 0, verdict: i ? 'correct' : 'wrong' }));   // one reading item wrong: every section stays above the pass mark
  const r = scoreExam(ex, results);
  for (const [k, v] of Object.entries(r.bySkill)) assert.ok(v.total === ex.sections.find(s => s.skill === k).items.length && v.score >= EXAM_PASS, k);
  assert.ok(r.passed);
  const fail = scoreExam(ex, ex.items.map(e => ({ ex: e, ok: false, verdict: 'wrong' })));
  assert.ok(!fail.passed && Object.values(fail.bySkill).every(x => !x.pass));
  recordExam(state, 'es', r);
  assert.equal(state.courses.es.exams.length, 1);
  assert.equal(Object.keys(state.cards).length, 0, 'no cards created');
});

test('exam: reserved sentences and passages are never in a lesson and keep a paper available after everything is studied', async () => {
  const Ls = await import('../js/core/lessons.js');
  const { reservedByLevel } = await import('../js/core/exam.js');
  for (const id of ['es', 'sw']) {
    const course = await ensureCourse(id);
    const reserved = course.vocab.filter(v => v.reserved);
    assert.ok(reserved.length >= 60, `${id}: ${reserved.length} reserved sentences`);
    assert.ok(reserved.every(v => v.u === -1 && v.sentence && v.en?.[0]), `${id}: reserved entries belong to no unit`);
    for (const u of course.units) assert.ok(!Ls.unitItems(course, u.n).some(v => v.reserved), `${id}: unit ${u.n} shows reserved material`);
    const by = reservedByLevel(course);
    for (const L of ['A1', 'A2', 'B1', 'B2']) assert.ok(by[L] >= 12, `${id}: ${L} has ${by[L]} reserved sentences`);
    // a learner who has studied every unit sentence of the level still gets a paper, drawn from the reserve
    const state = defaultState(); ensureStudy(state, id);
    for (const v of course.vocab) if (v.sentence && !v.reserved && v.lvl === 'A2') state.cards[cardId(id, 'v', v.id)] = { state: 'review' };
    const ex = buildExam(course, state, 'A2');
    assert.ok(ex && ex.reserved >= 12, `${id}: paper from reserved material`);
    assert.ok(ex.items.every(e => !e.item || e.item.reserved || !state.cards[cardId(id, 'v', e.item.id)]), `${id}: no studied sentence in the paper`);
    const rp = (course.comprehension || []).filter(t => t.reserved);
    if (course.comprehension?.length) { assert.ok(rp.length >= 2 && rp.every(t => t.u === -1), `${id}: reserved passages`); assert.ok(!course.units.some(u => (course.comprehension || []).some(t => t.u === u.n && t.reserved)), `${id}: reserved passage in a unit`); }
  }
});
