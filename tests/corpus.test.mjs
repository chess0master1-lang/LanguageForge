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

test('generated units: topic vocabulary from the dictionary and a WALS/Grambank profile, labelled and attached', async () => {
  const { loadGenerated, topicUnits, profileUnit } = await import('../js/data/packs.js');
  const tdir = new URL('../data/topics/', import.meta.url), pdir = new URL('../data/profile/', import.meta.url);
  assert.ok(readdirSync(tdir).length >= 150, 'topic files'); assert.ok(readdirSync(pdir).length >= 200, 'profile files');
  for (const f of readdirSync(tdir).slice(0, 40)) {
    const d = JSON.parse(readFileSync(new URL(f, tdir), 'utf8'));
    for (const u of d.units) assert.ok(u.words.length >= 8 && u.words.every(w => w.t && w.g), `${f}/${u.id}`);
  }
  for (const f of readdirSync(pdir).slice(0, 60)) {
    const d = JSON.parse(readFileSync(new URL(f, pdir), 'utf8'));
    assert.equal(d.license, 'CC BY 4.0', f); assert.ok(d.facts.length >= 4 && d.facts.every(x => x.src && x.feature && x.value && x.ref), f);
  }
  const sw = await ensureCourse('sw');
  assert.ok(sw.units.filter(u => u.part === 'Topics').length >= 15, 'Swahili topic units');
  const prof = sw.units.find(u => u.part === 'Profile');
  assert.ok(prof && sw.grammar.some(g => g.u === prof.n && /WALS/.test(g.summary)), 'profile unit with its grammar topic');
  assert.equal(topicUnits(null, 500).units.length, 0); assert.equal(profileUnit(null, sw, 1), null);
});

test('Forms units: Wiktionary paradigms of frequent words, part of speech consistent with the course word, drills answerable', async () => {
  const { paradigmUnits } = await import('../js/data/packs.js');
  const pdir = new URL('../data/paradigms/', import.meta.url);
  const files = readdirSync(pdir).filter(f => f.endsWith('.json'));
  assert.ok(files.length >= 120, `${files.length} languages with paradigms`);
  for (const f of files.slice(0, 50)) {
    const d = JSON.parse(readFileSync(new URL(f, pdir), 'utf8'));
    assert.match(d.license, /CC BY-SA/, f);
    for (const u of d.units) for (const w of u.words) {
      assert.ok(w.forms.length >= 3 && w.forms.every(([lab, fs]) => lab && fs.length && fs.every(x => x && x !== '-')), `${f}/${u.id}/${w.w}`);
      assert.equal(w.pos, u.pos, `${f}/${u.id}/${w.w}: unit part of speech`);
    }
  }
  const es = await ensureCourse('es');
  const forms = es.units.filter(u => u.part === 'Forms');
  assert.ok(forms.length >= 8, 'Spanish Forms units');
  const g = es.grammar.find(x => x.u === forms[0].n);
  assert.ok(g && g.drills.length >= 3 && g.drills.every(d => d.a.length), 'drills with recorded answers');
  assert.equal(paradigmUnits(null, 600).units.length, 0);
});

test('Sounds units: IPA of frequent words as Wiktionary records it, read-the-transcription drills', async () => {
  const { soundUnits } = await import('../js/data/packs.js');
  const sdir = new URL('../data/pronunciation/', import.meta.url);
  const files = readdirSync(sdir).filter(f => f.endsWith('.json'));
  assert.ok(files.length >= 120, `${files.length} languages with Sounds units`);
  for (const f of files.slice(0, 50)) {
    const d = JSON.parse(readFileSync(new URL(f, sdir), 'utf8'));
    assert.match(d.license, /CC BY-SA/, f);
    for (const u of d.units) assert.ok(u.words.length >= 1 && u.words.every(w => w.w && w.ipa[0]?.[0]), `${f}/${u.id}`);
  }
  const es = await ensureCourse('es');
  const su = es.units.filter(u => u.part === 'Sounds');
  assert.ok(su.length >= 2 && su.every(u => u.generated), 'Spanish Sounds units');
  const g = es.grammar.find(x => x.u === su[0].n);
  assert.ok(g && g.drills.length >= 4 && g.drills.every(d => d.a[0]), 'IPA drills answered by the word');
  assert.equal(soundUnits(null, 700).units.length, 0);
});

test('Comprehension units: Belebele passages with four-option questions in the language, as lessons and in exams', async () => {
  const { mcqComprehension } = await import('../js/core/exercises.js');
  const { buildExam } = await import('../js/core/exam.js');
  const { defaultState } = await import('../js/core/store.js');
  const { ensureCourse: ensureStudy } = await import('../js/core/learner.js');
  const bdir = new URL('../data/belebele/', import.meta.url);
  const files = readdirSync(bdir).filter(f => f.endsWith('.json'));
  assert.ok(files.length >= 100, `${files.length} languages with Belebele`);
  for (const f of files.slice(0, 40)) {
    const d = JSON.parse(readFileSync(new URL(f, bdir), 'utf8'));
    assert.equal(d.license, 'CC BY-SA 4.0', f);
    for (const p of d.passages.slice(0, 50)) for (const q of p.qs) assert.ok(q.q && q.choices.length === 4 && q.choices.includes(q.a), `${f}/${p.id}`);
  }
  const sw = await ensureCourse('sw');
  const cu = sw.units.filter(u => u.part === 'Comprehension');
  assert.ok(cu.length >= 50 && sw.comprehension.length >= 150, 'Swahili comprehension units and passages');
  const items = mcqComprehension(sw, sw.comprehension[0]);
  assert.ok(items.length && items.every(e => e.type === 'choose' && e.choicesTl && e.context?.paras?.[0]?.[0] && e.cardId === null));
  const st = defaultState(); ensureStudy(st, 'sw');
  const ex = buildExam(sw, st, 'B2');
  assert.ok(ex.sections.some(s => s.skill === 'comprehension' && s.items.length >= 2), 'exam has a comprehension section');
});

test('Everyday units: MASSIVE utterances by situation with their English, grammatical ones only, A1–A2', async () => {
  const edir = new URL('../data/everyday/', import.meta.url);
  const files = readdirSync(edir).filter(f => f.endsWith('.json'));
  assert.ok(files.length >= 45, `${files.length} languages with Everyday units`);
  for (const f of files) {
    const d = JSON.parse(readFileSync(new URL(f, edir), 'utf8'));
    assert.equal(d.license, 'CC BY 4.0', f);
    for (const p of d.patterns) assert.ok(['A1', 'A2'].includes(p.level) && p.rows.length >= 8 && p.rows.every(r => r[1] && r[2][0] && /MASSIVE/.test(r[7])), `${f}/${p.id}`);
  }
  const sw = await ensureCourse('sw');
  const eu = sw.units.filter(u => u.part === 'Everyday');
  assert.ok(eu.length >= 15 && eu.every(u => u.generated && u.corpus), 'Swahili Everyday units');
  assert.ok(sw.vocab.some(v => String(v.cat).startsWith('everyday') && v.sentence && v.en?.[0]), 'utterances are sentence entries with English');
});

test('every course keeps unit numbers unique after all generated units are attached', async () => {
  for (const id of ['sw', 'zu', 'es', 'ja', 'arb', 'kri']) {
    const c = await ensureCourse(id);
    const ns = c.units.map(u => u.n);
    assert.equal(new Set(ns).size, ns.length, `${id}: duplicate unit numbers`);
  }
});
