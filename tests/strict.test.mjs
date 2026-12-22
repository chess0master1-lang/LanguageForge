// Answers that change the meaning must not pass, and real slips must not fail (audit of 22 December 2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { smartGrade } from '../js/core/checker.js';
import { compareTranscript } from '../js/core/grading.js';
import * as X from '../js/core/exercises.js';
import { loadCourse, COURSES } from '../js/data/courses/registry.js';
import { buildDailyLesson } from '../js/core/session.js';
import { ensureCourse, recordAnswer } from '../js/core/learner.js';
import { defaultState } from '../js/core/store.js';

const [es, de, zh, ja] = await Promise.all(['es', 'de', 'zh', 'ja'].map(loadCourse));
const v = (c, want, given) => smartGrade(given, { mode: 'target', answer: [want], type: 'translate' }, c).verdict;

test('a wrong word in a sentence is wrong, however short the word', () => {
  assert.equal(v(es, 'No tengo hambre.', 'Yo tengo hambre'), 'wrong');
  assert.equal(v(es, 'Mi casa es grande.', 'Tu casa es grande'), 'wrong');
  assert.equal(v(de, 'Ich gehe in die Schule.', 'Ich gehe zu die Schule'), 'wrong');
  assert.equal(v(zh, '我想买一本书。', '我想卖一本书'), 'wrong');
  assert.equal(v(zh, '我想买一本书。', '我想买本一书'), 'wrong');
  assert.equal(v(ja, '学校に行きます。', '学校を行きます'), 'wrong');
});

test('accents and real typing slips are still accepted', () => {
  assert.equal(v(es, 'No tengo hambre.', 'no tengo hambre'), 'correct');
  const r = smartGrade('donde esta la estacion', { mode: 'target', answer: ['¿Dónde está la estación?'], type: 'translate' }, es);
  assert.equal(r.verdict, 'accent');
  assert.ok(!/Extra|Missing/.test(r.note), r.note);
  assert.equal(v(es, 'Mañana vamos al restaurante.', 'Mañana vamos al restaurnate'), 'close');
  assert.equal(v(es, 'la mesa', 'mesa'), 'close');
});

test('every single swap of a short word in 300 Spanish sentences is caught', () => {
  const list = X.sentencePool(es).filter(s => /\bno\b/i.test(s.t) && s.t.split(' ').length > 2).slice(0, 300);
  assert.ok(list.length > 100);
  const passed = list.filter(s => v(es, s.t, s.t.replace(/\bno\b/i, 'mi')) !== 'wrong');
  assert.equal(passed.length, 0, passed.slice(0, 3).map(s => s.t).join(' | '));
});

test('scripts without spaces: speech is compared sign by sign and sentences split into words', () => {
  const r = compareTranscript('我想卖一本书', '我想买一本书。', zh);
  assert.ok(r.accuracy > 0.8 && r.accuracy < 1, String(r.accuracy));
  const e = X.sentenceExercise(ja, { t: '私は毎日日本語を勉強します。', en: 'I study Japanese every day.' }, 'order');
  assert.ok(e && e.tokens.length >= 5 && e.joiner === '');
  assert.equal(smartGrade(X.sentTokens(ja, '私は毎日日本語を勉強します。').join(''), e, ja).verdict, 'correct');
});

test('hearing a sentence and choosing its meaning shows no text before the answer', () => {
  const s = X.sentencePool(es)[0], e = X.sentenceExercise(es, s, 'hear');
  assert.equal(e.prompt, null); assert.equal(e.input, 'choice'); assert.equal(e.audio, s.t);
  assert.ok(e.choices.includes(s.en) && e.choices.length >= 3 && new Set(e.choices).size === e.choices.length);
});

test('a complete beginner is asked to produce only what was taught', () => {
  for (const c of [es, zh, de]) {
    const st = defaultState(); ensureCourse(st, c.id);
    const plan = buildDailyLesson(st, COURSES[c.id], 30, { tts: true, sr: true });
    const fresh = plan.blocks.find(b => b.id === 'new').intro.items, words = new Set(fresh.flatMap(x => X.sentTokens(c, x.t)).map(w => w.replace(/[\p{P}\p{S}]/gu, '').toLowerCase()));
    const said = plan.blocks.filter(b => ['output', 'speaking'].includes(b.id)).flatMap(b => b.items).filter(i => ['translate', 'order', 'sayit', 'speak'].includes(i.type));
    for (const i of said) for (const w of X.sentTokens(c, i.answer[0]).map(x => x.replace(/[\p{P}\p{S}]/gu, '').toLowerCase()).filter(Boolean)) assert.ok(words.has(w), `${c.id}: “${w}” in “${i.answer[0]}” was not taught`);
  }
});

test('an English paraphrase is not written down as a mistake', () => {
  const st = defaultState(); ensureCourse(st, 'es');
  recordAnswer(st, { courseId: 'es', cardId: 'es|v|x', cardKind: 'v', cardRef: 'x', mode: 'gloss', type: 'recognize', answer: ['big'], prompt: 'grande' }, { verdict: 'close', given: 'large' });
  assert.equal(Object.keys(st.courses.es.mistakes || {}).length, 0);
});
