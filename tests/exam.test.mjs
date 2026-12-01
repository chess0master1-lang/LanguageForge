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
