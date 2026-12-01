// Corpus-built course material: graded reading passages (data/texts) and, later, pattern units (data/patterns).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { setPackFetcher, ensureCourse, loadTexts } from '../js/data/packs.js';
import { CATALOG } from '../js/data/catalog.js';

setPackFetcher(async path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8')));
const dir = new URL('../data/texts/', import.meta.url);

test('reading passages: consecutive FLORES sentences with English, licence kept, comprehension checks, attached to written units', async () => {
  const files = existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.json')) : [];
  assert.ok(files.length >= 140, `${files.length} languages with passages`);
  for (const f of files) {
    const d = JSON.parse(readFileSync(new URL(f, dir), 'utf8'));
    assert.equal(d.license, 'CC BY-SA 4.0', `${f}: licence`);
    assert.ok(d.texts.length >= 20, `${f}: ${d.texts.length} passages`);
    for (const t of d.texts) {
      assert.ok(t.title && ['B1', 'B2', 'C1'].includes(t.level) && t.url.startsWith('https://'), `${f}/${t.id}: title, level, source URL`);
      assert.ok(t.paras.length >= 3 && t.paras.length <= 8 && t.paras.every(p => p[0] && p[1]), `${f}/${t.id}: 3–8 translated sentences`);
      assert.ok(t.qs.length === 2 && t.qs.every(q => q.q && q.a[0]), `${f}/${t.id}: two comprehension checks`);
    }
  }
  const zu = await ensureCourse('zu');
  const flo = zu.texts.filter(t => t.id.startsWith('flo'));
  assert.ok(flo.length >= 20 && flo.every(t => t.u && zu.units.some(u => u.n === t.u && u.level === t.level)), 'Zulu passages join written units of their level');
  assert.ok(zu.sources.some(s => /FLORES/.test(s.title)), 'source credited on the course');
  assert.equal(await loadTexts('no-such-language'), null);
});

test('pattern units: real sentences selected by English cues, levelled, attached as Patterns units with sentence exercises', async () => {
  const { loadPatterns, patternUnits } = await import('../js/data/packs.js');
  const { vocabExercise } = await import('../js/core/exercises.js');
  const pdir = new URL('../data/patterns/', import.meta.url);
  const files = readdirSync(pdir).filter(f => f.endsWith('.json'));
  assert.ok(files.length >= 150, `${files.length} languages with pattern units`);
  for (const f of files.slice(0, 40)) {
    const d = JSON.parse(readFileSync(new URL(f, pdir), 'utf8'));
    for (const p of d.patterns) {
      assert.ok(['A1', 'A2', 'B1', 'B2', 'C1'].includes(p.level) && p.rows.length >= 8 && p.rows.length <= 30, `${f}/${p.id}: level and size`);
      const cue = new RegExp(p.cue, 'i');
      assert.ok(p.rows.every(r => r[1] && r[2][0] && cue.test(r[2][0])), `${f}/${p.id}: every English side matches the cue`);
    }
  }
  const sw = await ensureCourse('sw');
  const units = sw.units.filter(u => u.part === 'Patterns');
  assert.ok(units.length >= 20 && units.every(u => u.corpus && u.pattern), 'Swahili pattern units');
  const v = sw.vocab.find(x => x.u === units[0].n);
  const ex = vocabExercise(sw, v, null, { forceType: 'choose' });
  assert.ok(ex && ex.answer[0] === v.en[0], 'sentence exercise on a pattern sentence');
  assert.equal(patternUnits(null, 400).units.length, 0);
});
