// Builds a course from EVERY Tatoeba pack and checks that lessons, practice and placement all work.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setPackFetcher, ensureCourse, loadPackData } from '../js/data/packs.js';
import { CATALOG } from '../js/data/catalog.js';
import { COURSES } from '../js/data/courses/index.js';
import { PACKS } from '../js/data/pack-index.js';
import { defaultState } from '../js/core/store.js';
import { ensureCourse as ensureStudy, recordAnswer } from '../js/core/learner.js';
import { buildDailyLesson, practiceGenerator, exerciseForCard } from '../js/core/session.js';
import { createDiagnostic } from '../js/core/diagnostic.js';
import { grade } from '../js/core/grading.js';
import { rng } from '../js/lib/dom.js';

setPackFetcher(async p => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')));

test('every pack has real, translated sentences with valid bands and audio licences', async () => {
  for (const meta of PACKS) {
    const pack = await loadPackData(meta.code);
    assert.ok(pack.s.length >= 30, `${meta.code}: at least 30 sentences`);
    for (const [id, t, en, band, audio] of pack.s) {
      assert.ok(Number.isInteger(id) && t && en.length && en.every(Boolean), `${meta.code}/${id}: text + English`);
      assert.ok(['A1', 'A2', 'B1', 'B2', 'C1'].includes(band));
      if (audio) assert.ok(audio[2] && audio[1], `${meta.code}/${id}: audio needs licence + contributor`);
    }
  }
});

test('every studiable language builds a course with lessons, practice and a placement test', async () => {
  const ids = CATALOG.filter(l => l.pack && !l.alias && !l.parent).map(l => l.id);
  assert.ok(ids.length >= 200, `${ids.length} pack languages`);
  for (const id of ids) {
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

test('sentence answers: the original and every alternative grade as correct', async () => {
  const c = await ensureCourse('es');
  const s = c.vocab.filter(v => v.sentence && v.alts.length).slice(0, 50);
  assert.ok(s.length > 10);
  for (const v of s) for (const a of [v.t, ...v.alts]) assert.equal(grade(a, [v.t, ...v.alts], { script: c.script }).verdict, 'correct');
  assert.ok(COURSES.es.units.some(u => u.n > 100), 'authored Spanish continues into real-sentence bands');
});
