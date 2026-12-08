// Speaking engine (js/core/speaking.js) and voice measurements (js/core/voice.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const { COURSES } = await import('../js/data/courses/index.js');
const P = await import('../js/data/packs.js');
const K = await import('../js/core/speaking.js');
const V = await import('../js/core/voice.js');
const { rng } = await import('../js/lib/dom.js');
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')));

test('questions: addressed to the learner, answerable without a scene, not hostile', () => {
  for (const q of ['What do you usually eat for breakfast?', 'Have you ever eaten oysters?', 'Do you like French?', 'Where did you go to elementary school?']) assert.ok(K.isAnswerable(q), q);
  for (const q of ['What did you buy for her?', 'Do you know Tom?', 'Is it raining?', 'Are you stupid?', 'You are late.', 'When did you buy that phone?', 'Did you kill anyone?']) assert.ok(!K.isAnswerable(q), q);
});

test('interviews: real unreserved questions near the level, and a full set in every living course', async () => {
  const ru = await P.ensureCourse('ru'), held = new Set(ru.vocab.filter(v => v.reserved).map(v => v.t));
  for (const L of K.SPEAK_LEVELS) {
    const qs = K.interviewQuestions(ru, L, { rnd: rng(3) });
    assert.equal(qs.length, K.INTERVIEW_SIZE);
    assert.ok(qs.every(q => q.level === L && !held.has(q.t)), `${L}: own level, nothing reserved for examinations`);
  }
  for (const c of Object.values(COURSES).filter(x => x.framework !== 'textual')) {
    assert.equal(K.interview(c, 'B1', { rnd: rng(1) }).length, K.INTERVIEW_SIZE, c.id);
    assert.ok(K.partnerSession(c, 'C1', { rnd: rng(1) }).talk.prompt, c.id);
  }
});

test('speaking lessons and the daily lesson ask a question the learner answers freely', async () => {
  const { unitLessons, buildUnitLesson } = await import('../js/core/lessons.js');
  const X = await import('../js/core/exercises.js');
  const ru = COURSES.ru, l = unitLessons(ru, ru.units.find(u => u.n === 5)).find(x => x.kind === 'speak');
  const { defaultState } = await import('../js/core/store.js');
  const items = buildUnitLesson(defaultState(), ru, l.id, { rnd: rng(2) }).blocks.flatMap(b => b.items), q = items.filter(x => x.type === 'question');
  assert.ok(q.length >= 1 && q.every(x => x.input === 'speak' && x.speakMode === 'talk' && x.promptTl && X.TYPES[x.type]));
  assert.equal(items.at(-1).type, 'talk');
  const { buildDailyLesson } = await import('../js/core/session.js');
  assert.ok(buildDailyLesson(defaultState(), ru, 15, { rnd: rng(4) }).blocks.flatMap(b => b.items).some(x => x.type === 'question'), 'daily lesson');
});

test('fluency rounds shrink; a dialogue can be played from either side', () => {
  for (const L of K.SPEAK_LEVELS) { const [a, b, c] = K.fluencyRounds(L); assert.ok(a > b && b > c && c >= 20, L); }
  const d = K.liveDialogues(COURSES.ru, 'A2')[0], x = K.dialogueTurns(d, 1), y = K.dialogueTurns(d, 2);
  assert.notEqual(x.me, y.me);
  assert.ok(x.turns.some(t => t.mine) && x.turns.some(t => !t.mine));
});

test('voice: pitch range, length and pauses are measured from the signal; silence gives nothing', () => {
  const R = 16000;
  const tone = (secs, hz) => { const x = new Float32Array(secs * R); let p = 0; for (let i = 0; i < x.length; i++) { p += 2 * Math.PI * hz(i / R) / R; x[i] = 0.3 * (Math.sin(p) + 0.5 * Math.sin(2 * p) + 0.3 * Math.sin(3 * p)); } return x; };
  const rising = V.analyse(tone(1.5, t => 120 * 2 ** (t / 1.5))), flat = V.analyse(tone(1.5, () => 210));
  assert.ok(Math.abs(rising.range - 11) < 1.5, `one octave: ${rising.range}`);
  assert.ok(flat.range < 0.5 && Math.abs(flat.seconds - 1.5) < 0.1);
  const a = tone(1, () => 150), gap = new Float32Array(3 * R); gap.set(a, 0); gap.set(a, 2 * R);
  const paused = V.analyse(gap);
  assert.equal(paused.pauses, 1);
  assert.ok(Math.abs(paused.pauseSeconds - 1) < 0.1);
  assert.equal(V.analyse(new Float32Array(R)), null);
  assert.ok(V.observations(paused, rising).some(s => /paused 1 time/.test(s)) && V.observations(flat, rising).some(s => /flatter/.test(s)));
});
