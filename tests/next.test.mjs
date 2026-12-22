// The one next step and the memory check after 7, 30 and 90 days.
import test from 'node:test';
import assert from 'node:assert/strict';
import { nextStep, memoryCheck, memoryCheckDue, saveMemoryCheck, CHECK } from '../js/core/next.js';
import { ensureCourse, cardId } from '../js/core/learner.js';
import { defaultState } from '../js/core/store.js';
import { loadCourse } from '../js/data/courses/registry.js';
import { rng } from '../js/lib/dom.js';

const DAY = 864e5, now = Date.now(), es = await loadCourse('es');
function learned(daysAgo, n, due = now + 9 * DAY) {
  const s = defaultState(); ensureCourse(s, 'es');
  for (const v of es.vocab.filter(v => !v.sentence && v.lvl === 'A1' && !v.reserved).slice(0, n)) s.cards[cardId('es', 'v', v.id)] = { state: 'review', s: 20, d: 5, reps: 3, lapses: 0, last: now - daysAgo * DAY, due, courseId: 'es', kind: 'v', ref: v.id };
  return s;
}

test('the memory check uses only words left alone long enough, without help', () => {
  assert.equal(memoryCheckDue(learned(6, 30), es, now), null);
  assert.equal(memoryCheckDue(learned(8, CHECK.min - 1), es, now), null);
  const s = learned(31, 30), m = memoryCheck(s, es, { now, rnd: rng(2), tts: true });
  assert.equal(m.days, 30); assert.equal(m.items.length, CHECK.max);
  assert.ok(m.items.every(e => e.test && !e.hint && e.input !== 'choice' && now - s.cards[e.cardId].last >= 30 * DAY));
  assert.equal(new Set(m.items.map(e => e.cardId)).size, m.items.length);
});

test('a result is kept and the same gap is not checked again at once', () => {
  const s = learned(31, 30); saveMemoryCheck(s, 'es', 30, 11, 15, now);
  assert.deepEqual(s.courses.es.retention, [{ t: now, days: 30, k: 11, n: 15 }]);
  assert.equal(memoryCheckDue(s, es, now), 7);
  assert.equal(memoryCheckDue(s, es, now + 31 * DAY), 30);
});

test('one next step, always with a reason and somewhere to go', () => {
  const fresh = defaultState(); ensureCourse(fresh, 'es');
  assert.match(nextStep(fresh, es, now).href, /^#\/lesson\/es\/U/);
  assert.match(nextStep(learned(1, 25, now - DAY), es, now).href, /review$/);
  assert.match(nextStep(learned(8, 15), es, now).href, /memory$/);
  const weak = defaultState(); ensureCourse(weak, 'es');
  for (const k of ['vocabulary', 'reading', 'grammar']) weak.courses.es.skills[k] = { est: 2.5, n: 40 };
  weak.courses.es.skills.listening = { est: 0.8, n: 20 };
  const step = nextStep(weak, es, now); assert.match(step.href, /practice\/es\/dictation/); assert.ok(step.why.includes('20 answers'));
  weak.log.push({ t: now - 1000, c: 'es', skill: 'listening' }); assert.match(nextStep(weak, es, now).href, /lesson\/es\/U/);
});
