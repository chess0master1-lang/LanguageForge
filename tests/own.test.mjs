// The learner's own texts and subtitles.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseOwn, pieces, coverage } from '../js/core/own.js';
import { cardId } from '../js/core/learner.js';
import { defaultState } from '../js/core/store.js';
import { loadCourse } from '../js/data/courses/registry.js';

test('subtitles keep their times, lose their markup, and rolling repeats appear once', () => {
  const srt = '\uFEFF1\r\n00:00:01,500 --> 00:00:03,000\r\n<i>Hola,</i>\r\n¿qué tal?\r\n\r\n2\r\n00:00:03,000 --> 00:00:04,000\r\nHola, ¿qué tal?\r\n\r\n3\r\n01:00:04,250 --> 01:00:05,000\r\n{\\an8}Bien.\r\n';
  assert.deepEqual(parseOwn(srt), [{ t: 'Hola, ¿qué tal?', start: 1.5, end: 3 }, { t: 'Bien.', start: 3604.25, end: 3605 }]);
  assert.deepEqual(parseOwn('WEBVTT\n\n00:01.000 --> 00:02.500 align:start\nUno\n'), [{ t: 'Uno', start: 1, end: 2.5 }]);
});

test('plain text becomes paragraphs; nothing is lost from a very long one', () => {
  assert.deepEqual(parseOwn('Uno\ndos\n\nTres'), [{ t: 'Uno dos' }, { t: 'Tres' }]);
  assert.deepEqual(parseOwn('Uno\nDos').map(x => x.t), ['Uno', 'Dos']); assert.deepEqual(parseOwn(' \n '), []);
  for (const long of ['Una frase corta. '.repeat(400).trim(), 'a'.repeat(5000)]) { const p = parseOwn(long); assert.ok(p.every(x => x.t.length <= 1200)); assert.equal(p.map(x => x.t).join('').replace(/\s/g, ''), long.replace(/\s/g, '')); }
});

test('words are split without losing a character, also where no spaces are written', async () => {
  for (const [id, t] of [['es', '—¡Hola!, dijo: «vamos» 3 veces.'], ['fr', 'L’homme d’aujourd’hui'], ['ja', '私は学生です。'], ['zh', '我是学生。'], ['arb', 'أنا طالبٌ، شكرًا.'], ['hi', 'मैं छात्र हूँ।']]) {
    const p = pieces(await loadCourse(id), t); assert.equal(p.map(x => x.s).join(''), t, id); assert.ok(p.filter(x => x.word).length >= 2, id);
  }
});

test('the share of learned words counts only what was learned', async () => {
  const es = await loadCourse('es'), s = defaultState(), cues = [{ t: 'Hola. Hola, xyzzyq.' }];
  assert.deepEqual(coverage(s, es, cues), { words: 3, known: 0, explained: 2 });
  const v = es.vocab.find(x => x.t === 'hola'); s.cards[cardId('es', 'v', v.id)] = { state: 'review', s: 30, reps: 5, d: 5 };
  assert.equal(coverage(s, es, cues).known, 2);
});
