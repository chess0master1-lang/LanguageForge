// The Explain panel and the connection to a model on the learner's own computer.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { explainParts } from '../js/core/feedback.js';
import { smartGrade } from '../js/core/checker.js';
import * as X from '../js/core/exercises.js';
import { loadCourse } from '../js/data/courses/registry.js';
import { askPC, pcModels, pcBase, aiReady } from '../js/core/tutor.js';
import { buildUnitLesson, orderedUnits, unitLessons } from '../js/core/lessons.js';
import { ensureCourse } from '../js/core/learner.js';
import { defaultState } from '../js/core/store.js';

const ids = ['es', 'de', 'ja', 'zh', 'arb', 'sw'];
const courses = await Promise.all(ids.map(loadCourse));

test('Explain has something true to say in every course tried, and a similar exercise that is not scored', () => {
  for (const c of courses) {
    const list = X.sentencePool(c).slice(0, 25); let full = 0;
    for (const s of list) {
      const ex = X.sentenceExercise(c, s, 'translate'); const r = { given: 'x', ...smartGrade('x', ex, c) };
      const p = explainParts(c, ex, r, { rnd: () => 0.3 });
      for (const e of p.examples) assert.notEqual(e.t, s.t);
      for (const w of p.words) assert.ok(w.g, `${c.id}: ${w.w}`);
      if (p.follow) { assert.equal(p.follow.cardId, null); assert.ok(p.follow.retry && p.follow.follow && p.follow.answer.length); }
      if (p.words.length || p.examples.length) full++;
    }
    assert.ok(full >= 15, `${c.id}: only ${full} of ${list.length} explained`);
  }
});

test('examples show the word that was missed', () => {
  const [es] = courses, ex = { mode: 'target', type: 'translate', answer: ['Tengo una casa.'], level: 2 };
  const p = explainParts(es, ex, { given: 'Tengo una', ...smartGrade('Tengo una', ex, es) });
  assert.ok(p.examples.length && p.examples.every(e => /\bcasa\b/i.test(e.t)), JSON.stringify(p.examples));
});

test('a new-words lesson ends by saying the words from memory', () => {
  const [es] = courses, st = defaultState(); ensureCourse(st, 'es');
  const first = unitLessons(es, orderedUnits(es)[0]).find(l => l.kind === 'learn');
  const plan = buildUnitLesson(st, es, first.id, { tts: true, sr: true }), say = plan.blocks.at(-1);
  assert.equal(say.id, 'say'); assert.ok(say.items.length >= 3 && say.items.every(i => i.type === 'sayit' && i.stack === 1));
});

test('a model on the learner’s computer: lists models, answers, hides reasoning, explains failures', async () => {
  const seen = [];
  const srv = createServer((q, a) => { let b = ''; q.on('data', d => b += d); q.on('end', () => { seen.push([q.url, b && JSON.parse(b)]); a.setHeader('Content-Type', 'application/json');
    if (q.url === '/v1/models') return a.end(JSON.stringify({ data: [{ id: 'b' }, { id: 'nomic-embed-text' }, { id: 'a' }] }));
    if (JSON.parse(b).model === 'old' && JSON.parse(b).reasoning_effort) { a.statusCode = 400; return a.end(JSON.stringify({ error: { message: 'unknown field' } })); }
    if (JSON.parse(b).model === 'gone') { a.statusCode = 404; return a.end(JSON.stringify({ error: { message: 'model not found' } })); }
    a.end(JSON.stringify({ choices: [{ message: { content: '<think>hm</think>Hola' }, finish_reason: 'stop' }] })); }); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const url = `http://127.0.0.1:${srv.address().port}/v1/`;
  try {
    assert.deepEqual(await pcModels(url), ['a', 'b']);
    assert.equal((await askPC({ url, model: 'a', system: 'S', messages: [{ role: 'user', content: 'x' }] })).text, 'Hola');
    assert.equal(seen.at(-1)[1].messages[0].role, 'system');
    assert.equal(seen.at(-1)[1].reasoning_effort, 'none');
    assert.equal((await askPC({ url, model: 'old', messages: [] })).text, 'Hola');   // a server that refuses the option still answers
    await assert.rejects(askPC({ url, model: 'gone', messages: [] }), /model not found/);
  } finally { srv.close(); srv.closeAllConnections(); }
  await assert.rejects(pcModels(url), /No answer from the model server/);
  assert.equal(pcBase('http://x:1/v1/'), 'http://x:1');
  assert.ok(!aiReady({ enabled: true, provider: 'pc', pcUrl: 'http://x' }) && aiReady({ enabled: true, provider: 'pc', pcUrl: 'http://x', pcModel: 'm' }));
});

test('the dictionary is read backwards for words the course lacks, by exact spelling only', async () => {
  const { lookupReverse } = await import('../js/data/packs.js'), { readFileSync } = await import('node:fs');
  const small = { en: { house: [['Haus', 'noun', 'building', '']], home: [['Haus', 'noun', '', '']], out: [['aus', 'adv', '', '']] } };
  assert.deepEqual(lookupReverse(small, 'haus').map(x => x.en), ['house', 'home']);
  assert.deepEqual(lookupReverse(small, 'Häus'), []); assert.deepEqual(lookupReverse(null, 'x'), []);
  const de = JSON.parse(readFileSync(new URL('../data/dict/de.json', import.meta.url), 'utf8')), t0 = performance.now();
  assert.ok(lookupReverse(de, 'Spiegel').some(x => /^mirror$/i.test(x.en)));
  assert.ok(performance.now() - t0 < 1500, 'the index is built fast enough for a tap');
});
