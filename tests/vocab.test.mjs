// Core vocabulary: frequency-ranked words with Wiktionary meanings and real example sentences (data/vocab/*.json).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { setPackFetcher, ensureCourse, vocabUnits } from '../js/data/packs.js';
import { COURSES } from '../js/data/courses/index.js';
import { defaultState } from '../js/core/store.js';
import { ensureCourse as ensureStudy } from '../js/core/learner.js';
import { buildDailyLesson } from '../js/core/session.js';

setPackFetcher(async path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8')));
const INDEX = existsSync(new URL('../data/vocab/index.json', import.meta.url))
  ? JSON.parse(readFileSync(new URL('../data/vocab/index.json', import.meta.url), 'utf8')) : [];

test('vocabUnits groups words into banded units with examples', () => {
  const data = { words: [['casa', 'house', 'noun', 'A1', 9, 'Mi casa es tuya.', 'My house is yours.', ''], ['perro', 'dog', 'noun', 'A1', 5, '', '', ''], ['empero', 'however', 'adv', 'C1', 2, '', '', '']] };
  const { units, vocab } = vocabUnits(data, 300);
  assert.equal(units.length, 2);
  assert.deepEqual(units.map(u => u.level), ['A1', 'C1']);
  assert.equal(vocab[0].u, 301);
  assert.deepEqual(vocab[0].ex, ['Mi casa es tuya.', 'My house is yours.']);
  assert.equal(vocab[1].ex, null);
});

test('every built word list has glossed words with valid bands and adds Core words units to its course', async () => {
  assert.ok(INDEX.length >= 150, `expected word lists for most courses, found ${INDEX.length}`);
  for (const { id } of INDEX) {
    const data = JSON.parse(readFileSync(new URL(`../data/vocab/${id}.json`, import.meta.url), 'utf8'));
    for (const r of data.words.slice(0, 50)) {
      assert.ok(r[0] && r[1], `${id}: word and gloss`);
      assert.ok(['A1', 'A2', 'B1', 'B2', 'C1'].includes(r[3]), `${id}: band ${r[3]}`);
    }
  }
  for (const id of ['es', 'hi', 'sw', 'zh'].filter(id => INDEX.some(x => x.id === id))) {
    const course = await ensureCourse(id);
    assert.ok(course.units.some(u => u.part === 'Core words'), `${id}: core word units`);
    const state = defaultState();
    ensureStudy(state, course.id, { level: 'A1' });
    state.profile.active = course.id;
    const lesson = buildDailyLesson(state, course, 10);
    assert.ok(lesson, `${id}: a lesson builds`);
  }
});

test('native word recordings play where they do not give the answer away', async () => {
  const { vocabExercise } = await import('../js/core/exercises.js');
  const data = { credit: 'Wiktionary (CC BY-SA 4.0)', words: [
    ['etxe', 'house', 'noun', 'A1', 10, '', '', '', '', ['data/audio/ll/eu/0.mp3', 'Speaker', 'CC BY-SA 4.0', 'Lingua Libre (Wikimedia Commons)']],
    ['ur', 'water', 'noun', 'A1', 9, '', '', '', ''], ['su', 'fire', 'noun', 'A1', 8, '', '', '', ''], ['lur', 'earth', 'noun', 'A1', 7, '', '', '', '']] };
  const { vocab } = vocabUnits(data, 300);
  const v = vocab[0];
  assert.deepEqual(v.audio?.[0], 'data/audio/ll/eu/0.mp3', 'audio carried onto the word');
  assert.ok(!vocab[1].audio, 'no audio field without a recording');
  const course = { id: 'eu', name: 'Basque', vocab };
  for (const type of ['choose', 'recognize', 'listen']) {
    const ex = vocabExercise(course, v, null, { forceType: type });
    assert.equal(ex.audioUrl, 'data/audio/ll/eu/0.mp3', `${type}: native recording`);
    assert.match(ex.credit, /Lingua Libre/, `${type}: credited`);
  }
  assert.ok(!vocabExercise(course, v, null, { forceType: 'recall' }).audioUrl, 'recall: no play button that would give the answer away');
});

test('every native word recording referenced by a core-word list exists, with speaker and licence', () => {
  const ids = INDEX ? JSON.parse(readFileSync(new URL('../data/vocab/index.json', import.meta.url), 'utf8')).map(x => x.id) : [];
  let n = 0;
  for (const id of ids) {
    const data = JSON.parse(readFileSync(new URL(`../data/vocab/${id}.json`, import.meta.url), 'utf8'));
    for (const r of data.words) {
      const au = r[9];
      if (!au) continue;
      n++;
      assert.ok(existsSync(new URL('../' + au[0], import.meta.url)), `${id}/${r[0]}: ${au[0]} exists`);
      assert.ok(au[1] && /^(CC0|CC BY|Public domain)/i.test(au[2]), `${id}/${r[0]}: speaker and open licence`);
    }
  }
  assert.ok(n >= 50, `${n} word recordings`);
});

test('core-word multiple choice shows short first senses, consistently for answer and options', async () => {
  const { vocabExercise, briefGloss } = await import('../js/core/exercises.js');
  assert.equal(briefGloss('third-person singular present indicative of être — être: to be; also east'), 'être: to be');
  assert.equal(briefGloss('house; home'), 'house');
  const data = { words: [
    ['est', 'third-person singular present indicative of être — être: to be; also east', 'verb', 'A1', 9, '', '', '', ''],
    ['chat', 'cat; chat (online)', 'noun', 'A1', 8, '', '', '', ''], ['eau', 'water', 'noun', 'A1', 7, '', '', '', ''],
    ['pain', 'bread; also loaf', 'noun', 'A1', 6, '', '', '', ''], ['lait', 'milk', 'noun', 'A1', 5, '', '', '', '']] };
  const { vocab } = vocabUnits(data, 300);
  const ex = vocabExercise({ id: 'fr', name: 'French', vocab }, vocab[0], null, { forceType: 'choose' });
  assert.deepEqual(ex.answer, ['être: to be']);
  assert.ok(ex.choices.includes('être: to be') && ex.choices.every(c => c.length <= 70), 'short options');
  assert.match(ex.explain, /also east/, 'full gloss still shown after answering');
});

test('typing a word’s meaning accepts the senses a learner would type, not only the full dictionary gloss', async () => {
  const { meaningAnswers } = await import('../js/core/exercises.js');
  const { checkMeaning } = await import('../js/core/checker.js');
  const est = meaningAnswers('third-person singular present indicative of être — être: to be; also east');
  for (const t of ['to be', 'be', 'east']) assert.equal(checkMeaning(t, est).verdict, 'correct', t);
  assert.equal(checkMeaning('blue', est).verdict, 'wrong');
  assert.equal(checkMeaning('wind', meaningAnswers('wind (movement of air)')).verdict, 'correct');
});

test('every course has an English → language dictionary, and both lookup directions work', async () => {
  const { loadDict, lookupEnglish, lookupTarget } = await import('../js/data/packs.js');
  const ids = JSON.parse(readFileSync(new URL('../data/vocab/index.json', import.meta.url), 'utf8')).map(x => x.id);
  for (const id of ids) assert.ok(existsSync(new URL(`../data/dict/${id}.json`, import.meta.url)), `${id}: dictionary file`);
  const es = await loadDict('es');
  assert.ok(es.n >= 5000 && /CC BY-SA/.test(es.license), 'Spanish dictionary size and licence');
  assert.equal(lookupEnglish(es, 'water')[0].rows[0][0], 'agua');
  assert.equal(lookupEnglish(es, 'to eat')[0].rows[0][0], 'comer');
  const hi = await loadDict('hi');
  assert.equal(lookupEnglish(hi, 'water')[0].rows[0][0], 'पानी', 'taught word first');
  const course = await ensureCourse('es');
  assert.equal(lookupTarget(course, 'casa')[0].t, 'casa');
  assert.ok(lookupTarget(course, 'cancion').some(v => v.t === 'canción'), 'accent-insensitive');
});

test('native-speaker media: YouTube searches written in the language, English fallback when no word is known', async () => {
  const { loadDict, lookupEnglish } = await import('../js/data/packs.js');
  const { nativeMediaLinks } = await import('../js/core/web.js');
  const sw = nativeMediaLinks({ name: 'Swahili' }, await loadDict('sw'), lookupEnglish);
  assert.ok(sw.length >= 6 && sw.every(m => m.url.startsWith('https://www.youtube.com/results?search_query=')));
  assert.equal(sw.find(m => m.label === 'News').word, 'habari');
  const none = nativeMediaLinks({ name: 'Krio' }, null, lookupEnglish);
  assert.match(decodeURIComponent(none[0].url), /Krio language news/);
});
