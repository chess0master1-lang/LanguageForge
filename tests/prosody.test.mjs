// Pronunciation A2–C1 (data/prosody, js/data/prosody.js): every language-specific statement is computed from shipped
// data, assessment items are never shown in lessons, and recordings held back for examinations stay held back.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { analyseIpa, sentenceKind, PITCH } from '../scripts/curriculum/build_prosody.mjs';
import { prosodyUnits, stressDrill } from '../js/data/prosody.js';
import { setPackFetcher, ensureCourse, chunkPack } from '../js/data/packs.js';
import { unitLessons, buildUnitLesson } from '../js/core/lessons.js';
import { defaultState } from '../js/core/store.js';
import { CATALOG } from '../js/data/catalog.js';

const DIR = 'data/prosody';
const files = existsSync(DIR) ? readdirSync(DIR).filter(f => f.endsWith('.json')) : [];
const load = f => JSON.parse(readFileSync(`${DIR}/${f}`, 'utf8'));
setPackFetcher(async p => JSON.parse(readFileSync(p, 'utf8')));

test('IPA analysis: syllables and stress position, ambiguous words refused', () => {
  assert.deepEqual([analyseIpa('/ˈkoi̯rɑ/').n, analyseIpa('/ˈkoi̯rɑ/').stress], [2, 1]);        // ̯ glide is not a syllable
  assert.deepEqual([analyseIpa('/pɾepaˈɾado/').n, analyseIpa('/pɾepaˈɾado/').stress], [4, 3]);
  assert.equal(analyseIpa('/ka.ˈsa/').shown, 'ka.sa');                                           // fully divided: dots kept
  assert.equal(analyseIpa('/beˈʝeθa/').shown, 'beʝeθa');                                        // one dot would give the answer away
  assert.equal(analyseIpa('/ˈrɑdio/').bad, 'ambiguous vowel sequence');                         // diphthong or two syllables?
  assert.equal(analyseIpa('/ˈt͡ʃa.o/').n, 2);
  assert.equal(analyseIpa('/kasa/').bad, 'no stress mark');
  assert.equal(analyseIpa('/ˈhe(ː)/').bad, 'optional segments');
  assert.deepEqual([analyseIpa('/ˈbʊtn̩/').n, analyseIpa('/ˈbʊtn̩/').stress], [2, 1]);           // syllabic consonant
});

test('question/statement split needs the writing and the translation to agree', () => {
  assert.equal(sentenceKind('¿Llamaste a la policía?', 'Did you call the police?'), 'question');
  assert.equal(sentenceKind('Koira on kuollut.', 'The dog is dead.'), 'statement');
  assert.equal(sentenceKind('هل أنت جائع؟', 'Are you hungry?'), 'question');
  assert.equal(sentenceKind('Tule tänne!', 'Come here!'), null);
  assert.equal(sentenceKind('Tiedätkö?', 'You know.'), null);
});

test('prosody data: answers match the IPA, reserved words are disjoint, sources recorded', () => {
  assert.ok(files.length >= 100, `${files.length} prosody files`);
  for (const f of files) {
    const d = load(f);
    assert.ok(d.attribution && d.sources.length, f);
    assert.ok(Object.keys(d.levels).every(L => ['A2', 'B1', 'B2', 'C1'].includes(L)), f);
    for (const [L, lv] of Object.entries(d.levels)) {
      const seen = new Set((lv.stress || []).map(r => r[0]));
      for (const r of [...(lv.stress || []), ...(lv.reserved || [])]) {
        const [w, shown, n, s, full] = r;
        const a = analyseIpa(`/${full}/`, PITCH.has(f.replace('.json', '')));   // hr sr bos: accent marked on the vowel
        assert.deepEqual([a.n, a.stress], [n, s], `${f} ${L} ${w}`);
        assert.ok(n >= 2 && s >= 1 && s <= n && !/[ˈˌ]/.test(shown), `${f} ${w}`);
      }
      for (const r of lv.reserved || []) assert.ok(!seen.has(r[0]), `${f} ${L}: reserved ${r[0]} also practised`);
      for (const r of lv.questions || []) assert.equal(sentenceKind(r[1], r[2][0]), 'question', `${f} ${r[1]}`);
      for (const r of [...(lv.statements || []), ...(lv.questions || [])]) assert.ok(r[3], `${f}: ${r[1]} has no recording`);
      assert.ok((lv.stress || []).length || d.facts.length, `${f} ${L}: nothing to teach`);
    }
    if (d.stress) {
      const st = d.stress;
      assert.equal(Object.values(st.byStart).reduce((x, y) => x + y, 0), st.analysed, f);
      assert.equal(Object.values(st.byEnd).reduce((x, y) => x + y, 0), st.analysed, f);
      assert.ok(d.sources.some(s => /Wiktionary/.test(s.title)), f);
    }
    for (const x of d.facts) assert.ok(x.src && x.feature && x.value, f);
  }
});

test('recordings chosen for shadowing are never sentences held back for examinations', () => {
  for (const f of files.slice(0, 40)) {
    const d = load(f), cat = CATALOG.find(l => l.id === d.id);
    if (!cat?.pack || !existsSync(`data/packs/${cat.pack}.json`)) continue;
    const held = new Set(chunkPack(JSON.parse(readFileSync(`data/packs/${cat.pack}.json`, 'utf8'))).reserved.map(([r]) => r[0]));
    for (const lv of Object.values(d.levels)) for (const r of [...(lv.statements || []), ...(lv.questions || [])]) assert.ok(!held.has(r[0]), `${f}: ${r[0]} is exam-reserved`);
  }
});

test('prosodyUnits: Pronunciation units with an explanation first, drills, assessment held back', () => {
  const d = load('fi.json');
  const { units, grammar, vocab } = prosodyUnits(d, 900);
  assert.ok(units.length >= 3);
  for (const u of units) {
    assert.match(u.title, /^Pronunciation (A2|B1|B2|C1) · /);
    assert.equal(u.part, 'Pronunciation');
    const g = grammar.find(x => x.u === u.n);
    assert.ok(g?.intro && g.drills.length, u.title);
    assert.ok(g.body.some(p => /General phonetics/.test(p)) && g.body.some(p => /Wiktionary/.test(p)), u.title);
    assert.ok(g.body.some(p => p.includes(`of ${d.stress.analysed} frequent Finnish words`)), 'stress figures come from the data');
    for (const a of u.assess) {
      assert.ok(a.reserved && a.u === -1);
      assert.ok(!grammar.some(x => x.drills.some(dr => dr.p === a.p)), `assessment item practised: ${a.p}`);
    }
  }
  assert.ok(units.some(u => u.assess.length), 'some assessment items');
  assert.ok(vocab.every(v => v.sentence && v.audio && units.some(u => u.n === v.u)));
  assert.ok(vocab.some(v => v.prosody === 'question') && vocab.some(v => v.prosody === 'statement'));
  const dr = stressDrill(['koira', 'koi̯rɑ', 2, 1, 'ˈkoi̯rɑ', 'dog']);
  assert.deepEqual(dr.a, ['1', '1st', 'first']);
  assert.equal(prosodyUnits(null, 0).units.length, 0);
});

test('prosodyUnits drops a recording the course reserves for examinations', () => {
  const d = load('fi.json');
  const L = Object.keys(d.levels).find(k => d.levels[k].statements?.length);
  const sid = d.levels[L].statements[0][0];
  const { vocab } = prosodyUnits(d, 900, { vocab: [{ id: `s${sid}`, reserved: true }] });
  assert.ok(!vocab.some(v => v.tatoeba === sid));
});

test('loaded course: Pronunciation units are taught explanation-first and lessons build', async () => {
  const c = await ensureCourse('fi');
  const us = c.units.filter(u => u.part === 'Pronunciation');
  assert.ok(us.length >= 3);
  const state = defaultState();
  for (const u of us) {
    const ls = unitLessons(c, u);
    assert.equal(ls[0].kind, 'grammar', u.title);
    const lesson = buildUnitLesson(state, c, ls[0].id);
    const items = (lesson?.blocks || []).flatMap(b => b.items);
    assert.ok(items.length, `${u.title}: explanation lesson has drills`);
    const held = new Set(u.assess.map(a => a.p));
    for (const l of ls) for (const b of buildUnitLesson(state, c, l.id).blocks || []) for (const it of b.items) assert.ok(!held.has(it.prompt), `${u.title}: assessment item in ${l.kind}`);
  }
});
