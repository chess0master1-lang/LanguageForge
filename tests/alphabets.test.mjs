// Writing-system modules (js/data/scripts.js scriptOf, js/data/alphabets.js): each language is taught its own letters.
import test from 'node:test';
import assert from 'node:assert/strict';
import { SCRIPTS, scriptOf, letterRef, letterIndex, drillGlyph } from '../js/data/scripts.js';
import { COURSES } from '../js/data/courses/index.js';
import * as X from '../js/core/exercises.js';
import { grade } from '../js/core/grading.js';
import { exerciseForCard } from '../js/core/session.js';

const withLetters = Object.values(COURSES).filter(c => c.script !== 'latin' && scriptOf(c)?.letters.length);

test('every letter in a course’s own words is taught in its alphabet', () => {
  for (const c of withLetters) {
    if (['han', 'japanese', 'hangul', 'ethiopic', 'greek'].includes(c.script)) continue;   // characters, syllables; Greek accents are explained once
    const taught = new Set(scriptOf(c).letters.flatMap(l => [...(l.g + (l.final || '')).normalize('NFC').toLowerCase()]));
    const used = {};
    for (const v of c.vocab) for (const ch of v.t.normalize('NFC').toLowerCase()) if (/[\p{L}]/u.test(ch) && ch !== 'ـ' && !/\p{Script=Latin}/u.test(ch)) used[ch] = (used[ch] || 0) + 1;
    assert.deepEqual(Object.entries(used).filter(([ch, n]) => n > 3 && !taught.has(ch)), [], `${c.id}: letters never taught`);
  }
  assert.ok(!scriptOf(COURSES.uk).letters.some(l => /[ыэёъ]/.test(l.g)), 'Ukrainian is not taught Russian letters');
  assert.ok(scriptOf(COURSES.ja).letters.some(l => l.g === 'ア') && scriptOf(COURSES.hi).letters.some(l => l.g === 'कि'));
});

test('letters are drill-safe, keep their review cards, and can be answered on an ordinary keyboard', () => {
  for (const c of withLetters) scriptOf(c).letters.forEach((l, i) => {
    assert.ok(l.g && l.n && l.t && !/undefined/.test(l.n + l.t + l.ipa) && !/^\p{M}/u.test(drillGlyph(l)), `${c.id} ${l.g}`);
    assert.equal(letterIndex(c, letterRef(c, i)), i, `${c.id} ${l.g}: card reference`);
    const pick = X.letterExercise(c, i, 'letterpick');
    assert.equal(new Set(pick.choices).size, 4, `${c.id} ${l.g}`);
    if (c.script !== 'han') assert.equal(scriptOf(c).letters.filter(x => pick.choices.includes(drillGlyph(x)) && x.t === l.t).length, 1, `${c.id} ${l.g}: two right choices`);
  });
  // a card made before languages had their own alphabets still belongs to the same letter; one for a dropped letter is skipped
  const old = SCRIPTS.cyrillic.letters.findIndex(l => l.g === 'Жж'), gone = SCRIPTS.cyrillic.letters.findIndex(l => l.g === 'Ыы');
  assert.equal(scriptOf(COURSES.uk).letters[letterIndex(COURSES.uk, `cyrillic:${old}`)].g, 'Жж');
  assert.equal(exerciseForCard(COURSES.uk, `uk|l|cyrillic:${gone}`, {}, {}), null);
  const at = (id, g) => X.letterExercise(COURSES[id], scriptOf(COURSES[id]).letters.findIndex(l => l.g === g), 'letter').answer;
  for (const [id, g, typed] of [['hi', 'की', 'ki'], ['ur', 'ٹ', 't'], ['sd', 'ٻ', 'b'], ['th', 'กา', 'ka'], ['ko', 'ㄱ', 'g']]) assert.notEqual(grade(typed, at(id, g), { mode: 'gloss' }).verdict, 'wrong', `${id} ${g}`);
  assert.equal(grade('m', at('hi', 'की'), { mode: 'gloss' }).verdict, 'wrong');
});
