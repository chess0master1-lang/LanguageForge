// One long check, run in parts at the same time: tests/languages-1.test.mjs … each take every n-th language, together all of them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setPackFetcher, ensureCourse } from '../../js/data/packs.js';
import { CATALOG } from '../../js/data/catalog.js';
import { COURSES } from '../../js/data/courses/index.js';
import { defaultState } from '../../js/core/store.js';
import { ensureCourse as ensureStudy, recordAnswer } from '../../js/core/learner.js';
import { buildDailyLesson, practiceGenerator, exerciseForCard } from '../../js/core/session.js';
import { createDiagnostic } from '../../js/core/diagnostic.js';
import { rng } from '../../js/lib/dom.js';

setPackFetcher(async p => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8')));

export const everyLanguage = (k, n) => test(`every studiable language builds a course with lessons, practice and a placement test (${k + 1} of ${n})`, async () => {
  const ids = CATALOG.filter(l => l.pack && !l.alias && !l.parent).map(l => l.id);
  assert.ok(ids.length >= 200, `${ids.length} pack languages`);
  for (const id of ids.filter((_, i) => i % n === k)) {
    const c = await ensureCourse(id);
    assert.ok(c && c.vocab.length >= 30, `${id}: course built`);
    const s = defaultState(); ensureStudy(s, c.id);
    const L = buildDailyLesson(s, c, 30, { rnd: rng(3) });
    const items = L.blocks.flatMap(b => b.items);
    assert.ok(items.length >= 3, `${id}: daily lesson has items`);
    for (const ex of items) { assert.ok(ex.mode === 'open' || ex.answer.length, `${id}/${ex.type}`); recordAnswer(s, ex, { verdict: 'correct' }); }
    for (const [cid, card] of Object.entries(s.cards)) assert.ok(exerciseForCard(c, cid, card, {}) || cid.includes('|m|'), `${id}: rebuild ${cid}`);
    const gen = practiceGenerator(s, c, { type: 'mixed', rnd: rng(5) });
    for (let i = 0; i < 25; i++) assert.ok(gen(), `${id}: practice item ${i}`);
    const d = createDiagnostic(c, { perSkill: 3, rnd: rng(1) });
    let n = 0; for (let it = d.next(); it && n < 40; it = d.next(), n++) d.answer(it, true);
    assert.ok(n >= 3, `${id}: placement test has items`);
  }
});
