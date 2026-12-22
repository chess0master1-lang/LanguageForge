// Each word's reading, recall, spelling, listening and saying are kept apart and steer the next exercise.
import test from 'node:test';
import assert from 'node:assert/strict';
import { facetEvidence, updateFacets, pickType } from '../js/core/facets.js';
import { recordAnswer, cardId } from '../js/core/learner.js';
import { vocabExercise } from '../js/core/exercises.js';
import { defaultState } from '../js/core/store.js';
import { loadCourse } from '../js/data/courses/registry.js';
import { rng } from '../js/lib/dom.js';

test('one answer counts only for what it shows', () => {
  assert.deepEqual(facetEvidence({ type: 'recall', input: 'text', mode: 'target' }, { verdict: 'close' }), { recall: 1, spell: 0 });
  assert.deepEqual(facetEvidence({ type: 'recall', input: 'text', mode: 'target' }, { verdict: 'wrong' }), { recall: 0 });
  assert.deepEqual(facetEvidence({ type: 'choose', input: 'choice', mode: 'gloss' }, { verdict: 'correct' }), { read: 0.8 });
  assert.deepEqual(facetEvidence({ type: 'sayit', input: 'speak', mode: 'target' }, { verdict: 'correct' }), { say: 1 });
  assert.deepEqual(facetEvidence({ type: 'grammar' }, { verdict: 'correct' }), {});
});

test('strengths follow recent answers', () => {
  let f = {}; for (let i = 0; i < 6; i++) f = updateFacets(f, { read: 1, hear: 0 });
  assert.ok(f.read[1] > 0.9 && f.hear[1] < 0.1 && f.read[0] === 6 && !f.say);
});

test('a word read well but heard badly is reviewed mostly by ear; nothing is dropped', () => {
  const rnd = rng(4), n = {}, f = { read: [8, 1], recall: [8, 1], hear: [8, 0.1] };
  for (let i = 0; i < 2000; i++) { const t = pickType(['recall', 'recognize', 'listen'], f, rnd); n[t] = (n[t] || 0) + 1; }
  assert.ok(n.listen > 1300, JSON.stringify(n)); assert.ok(n.recall > 100 && n.recognize > 100, JSON.stringify(n));
});

test('answers reach the word’s card, spoken ones too, and never create a schedule', async () => {
  const es = await loadCourse('es'), v = es.vocab.find(x => !x.sentence && x.lvl === 'A1'), id = cardId('es', 'v', v.id), s = defaultState();
  recordAnswer(s, vocabExercise(es, v, null, { forceType: 'choose', rnd: rng(1) }), { verdict: 'correct' });
  assert.equal(s.cards[id].f.read[0], 1);
  const due = s.cards[id].due;
  recordAnswer(s, { courseId: 'es', type: 'sayit', input: 'speak', mode: 'target', facetOf: id, skill: 'speaking', answer: [v.t] }, { verdict: 'wrong' });
  assert.ok(s.cards[id].f.say[1] < 0.3); assert.equal(s.cards[id].due, due);
  const other = cardId('es', 'v', 'none'); recordAnswer(s, { courseId: 'es', type: 'sayit', facetOf: other, answer: ['x'] }, { verdict: 'correct' });
  assert.ok(!s.cards[other]);
  const kinds = new Set(), rnd = rng(9); for (let i = 0; i < 200; i++) kinds.add(vocabExercise(es, v, { state: 'review', s: 30, reps: 9 }, { rnd, tts: true, sr: true }).type);
  assert.ok(['recall', 'recognize', 'listen', 'sayit'].every(k => kinds.has(k)), [...kinds].join());
});
