import test from 'node:test';
import assert from 'node:assert/strict';
const { SCRIPTS } = await import('../js/data/scripts.js');
const X = await import('../js/core/exercises.js');

test('han module: Unihan-sourced characters with tone-marked, tone-numbered and bare pinyin, radical notes', () => {
  const h = SCRIPTS.han;
  assert.ok(h.letters.length >= 40 && h.letters.length <= 80, 'a beginner-sized module');
  for (const l of h.letters) {
    assert.match(l.g, /^\p{Script=Han}$/u);
    const [marked, num, bare] = l.t.split(' / ');
    assert.match(num, /^[a-zv]+[1-5]$/); assert.match(bare, /^[a-z]+$/); assert.ok(marked && l.n);
    assert.match(l.note, /^radical \S+ \(Kangxi \d+\)/);
  }
  assert.match(h.intro, /Unihan/);
  const ex = X.letterExercise({ id: 'zh', script: 'han' }, h.letters.findIndex(l => l.g === '我'), 'letter');
  for (const a of ['wǒ', 'wo3', 'wo']) assert.ok(ex.answer.includes(a), a);
});
