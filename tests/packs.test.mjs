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

test('FLORES-200 reading packs: aligned, attributed, banded and attached to a catalogue language', async () => {
  const { FLORES_PACKS } = await import('../js/data/pack-index.js');
  const { EXTRA_PACKS } = await import('../js/data/catalog.js');
  assert.ok(FLORES_PACKS.filter(p => p.src === 'flores' || p.src === 'seed').length >= 100, `${FLORES_PACKS.length} FLORES packs`);
  for (const meta of FLORES_PACKS.filter(p => p.src === 'flores' || p.src === 'seed')) {
    const pack = await loadPackData(meta.code);
    assert.equal(pack.license, 'CC BY-SA 4.0', `${meta.code}: licence recorded`);
    assert.ok(pack.s.length >= 1500, `${meta.code}: ${pack.s.length} sentences`);
    for (const [id, t, en, band, , , , src] of pack.s) {
      assert.ok(Number.isInteger(id) && id >= 960000000 && t && en.length === 1 && en[0], `${meta.code}/${id}: text + English`);
      assert.ok(['B1', 'B2', 'C1'].includes(band), `${meta.code}/${id}: band`);
      assert.ok((src.startsWith('FLORES-200 ') || src.startsWith('NLLB-Seed ')) && src.includes('CC BY-SA 4.0'), `${meta.code}/${id}: source line`);
    }
    const l = CATALOG.find(x => x.id === meta.id);
    assert.ok(l && (l.pack === meta.code || (EXTRA_PACKS[l.id] || []).includes(meta.code)), `${meta.code}: attached to ${meta.id}`);
  }
  const zu = await ensureCourse('zu');
  assert.ok(zu.units.filter(u => u.part === 'Reading').length >= 70, 'Zulu gains FLORES reading units');
});

test('FLEURS listening packs: native audio on disk, English, CC BY 4.0, attached to their course', async () => {
  const { FLORES_PACKS } = await import('../js/data/pack-index.js');
  const { EXTRA_PACKS } = await import('../js/data/catalog.js');
  const { existsSync } = await import('node:fs');
  const listen = FLORES_PACKS.filter(p => p.src === 'fleurs');
  for (const meta of listen) {
    const pack = await loadPackData(meta.code);
    assert.equal(pack.license, 'CC BY 4.0', `${meta.code}: licence`);
    assert.ok(pack.s.length >= 20, `${meta.code}: ${pack.s.length} clips`);
    for (const [id, t, en, band, audio] of pack.s) {
      assert.ok(Number.isInteger(id) && t && en[0], `${meta.code}/${id}: text + English`);
      assert.ok(['B1', 'B2', 'C1'].includes(band), `${meta.code}/${id}: band`);
      assert.ok(audio && audio[0].startsWith('data/audio/fleurs/') && audio[2] === 'CC BY 4.0', `${meta.code}/${id}: audio + licence`);
      assert.ok(existsSync(new URL('../' + audio[0], import.meta.url)), `${meta.code}/${id}: audio file exists`);
    }
    const l = CATALOG.find(x => x.id === meta.id);
    assert.ok(l && (EXTRA_PACKS[l.id] || []).includes(meta.code), `${meta.code}: attached to ${meta.id}`);
  }
  if (listen.some(p => p.id === 'hi')) {
    const hi = await ensureCourse('hi');
    const clip = hi.vocab.find(v => v.sentence && v.audio?.[0]?.startsWith('data/audio/'));
    assert.ok(clip, 'Hindi gains native listening clips');
    const { audioUrlOf } = await import('../js/core/exercises.js');
    assert.equal(audioUrlOf(clip), clip.audio[0]);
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

test('zero to C1: from the first authored unit, lessons also bring in real sentences at the learner’s level', async () => {
  for (const id of ['de', 'zh', 'es', 'ja']) {
    const c = await ensureCourse(id);
    const s = defaultState(); ensureStudy(s, c.id);
    // finish any script-only start by marking letters as known, then build day 1
    const L = buildDailyLesson(s, c, 30, { rnd: rng(3) });
    const nb = L.blocks.find(b => b.id === 'new');
    if (!nb) continue; // script-first languages begin with letters
    const items = nb.intro.items;
    if (c.vocab.some(v => v.u === L.unit.n)) assert.ok(items.some(v => !v.sentence), `${id}: authored unit items present`);
    if (L.unit.n < 100 && c.vocab.some(v => v.u === L.unit.n && !v.sentence) && c.vocab.some(v => v.sentence)) assert.ok(items.some(v => v.sentence && ['A1', 'A2'].includes(v.lvl)), `${id}: real A1/A2 sentences mixed in on day 1`);
  }
});

test('UD spoken-corpus packs: real sentences with the treebank English, CC BY-SA 4.0, A1–C1, attached', async () => {
  const { FLORES_PACKS } = await import('../js/data/pack-index.js');
  const { EXTRA_PACKS } = await import('../js/data/catalog.js');
  const ud = FLORES_PACKS.filter(p => p.src === 'ud');
  assert.ok(ud.some(p => p.code === 'ud_pcm'), 'Nigerian Pidgin spoken corpus indexed');
  for (const meta of ud) {
    const pack = await loadPackData(meta.code);
    assert.equal(pack.license, 'CC BY-SA 4.0', `${meta.code}: licence`);
    assert.ok(pack.s.length >= 500, `${meta.code}: ${pack.s.length} sentences`);
    for (const [id, t, en, band, , , , src] of pack.s) {
      assert.ok(Number.isInteger(id) && id >= 985000000 && t && en[0], `${meta.code}/${id}: text + English`);
      assert.ok(['A1', 'A2', 'B1', 'B2', 'C1'].includes(band), `${meta.code}/${id}: band`);
      assert.ok(src.includes('CC BY-SA 4.0'), `${meta.code}/${id}: source line`);
    }
    const l = CATALOG.find(x => x.id === meta.id);
    assert.ok(l && (l.pack === meta.code || (EXTRA_PACKS[l.id] || []).includes(meta.code)), `${meta.code}: attached to ${meta.id}`);
  }
  const pcm = await ensureCourse('pcm');
  assert.ok(pcm.units.filter(u => u.part === 'Spoken Naija').length >= 50, 'Nigerian Pidgin gains spoken-corpus units');
});

test('OpenSLR dictation packs: native recordings on disk, transcript only, open licence (CC BY-SA 4.0, CC BY 4.0, CC BY 3.0, Apache 2.0, CC0, or public domain for US Government courses), listening exercises only', async () => {
  const { FLORES_PACKS } = await import('../js/data/pack-index.js');
  const { EXTRA_PACKS } = await import('../js/data/catalog.js');
  const { vocabExercise } = await import('../js/core/exercises.js');
  const { existsSync } = await import('node:fs');
  const dict = FLORES_PACKS.filter(p => p.src === 'openslr');
  assert.ok(dict.length >= 1, 'at least one dictation pack');
  for (const meta of dict) {
    const pack = await loadPackData(meta.code);
    // a pack may hold clips from two sources: the pack declares every licence, and each clip carries and names its own
    const licences = pack.license.split('; ');
    assert.ok(licences.every(l => ['CC BY-SA 4.0', 'CC BY 4.0', 'CC BY 3.0', 'Apache-2.0', 'CC0', 'Public domain'].includes(l)), `${meta.code}: open licence`);
    for (const [id, t, en, , audio, , , src] of pack.s) {
      assert.ok(Number.isInteger(id) && t && en.length === 0, `${meta.code}/${id}: transcript, no invented English`);
      assert.ok(existsSync(new URL('../' + audio[0], import.meta.url)) && licences.includes(audio[2]) && src.includes(audio[2]), `${meta.code}/${id}: audio file + licence`);
      assert.ok(/OpenSLR|Zenodo|Mendeley Data|data\.public\.lu|SADiLaR|WAXAL|Living Audio Dataset|OHF-Voice|Vilnius University|Uzbek Speech Corpus|Lleisiau ARFOR|ReVoc Corpus|AI-SPEAK|ID2 Indonesian Dataset|Peace Corps language lessons|Foreign Service Institute|Defense Language Institute|FLEURS|SYSPIN|CLARIN.SI|National Library of Norway|Nasjonalbiblioteket/.test(src), `${meta.code}/${id}: source line`);
    }
    const l = CATALOG.find(x => x.id === meta.id);
    assert.ok(l && (l.pack === meta.code || (EXTRA_PACKS[l.id] || []).includes(meta.code)), `${meta.code}: attached to ${meta.id}`);
    const course = await ensureCourse(meta.id);
    const items = course.vocab.filter(v => v.sentence && !v.en?.[0]);
    assert.ok(items.length >= 20, `${meta.id}: dictation items in the course`);
    for (const type of [undefined, 'choose', 'recall', 'order']) {
      const ex = vocabExercise(course, items[0], { state: 'review', s: 20 }, { forceType: type });
      assert.equal(ex.type, 'listen', `${meta.id}: ${type || 'default'} becomes dictation`);
      assert.ok(ex.audioUrl && !ex.reveal, `${meta.id}: plays native audio, reveals no translation`);
    }
  }
});

test('listening reserve: every band with recordings holds back max(4, a tenth) of them for examinations (at most a quarter), without moving units', async () => {
  const { sentenceEntries, chunkPack, reserveCount, listenReserveTarget, nativeAudioSrc, UNIT_SIZE } = await import('../js/data/packs.js');
  const oldUnits = n => { const rows = n - reserveCount(n); const k = Math.ceil(rows / UNIT_SIZE); return k > 1 && rows - (k - 1) * UNIT_SIZE < 10 ? k - 1 : k; };   // the unit count before this reserve existed
  let checked = 0;
  for (const meta of PACKS.filter(m => m.audio > 0)) {
    const pack = await loadPackData(meta.code);
    if (nativeAudioSrc(pack)) continue;
    const entries = sentenceEntries(pack, 0), chunks = chunkPack(pack);
    for (const band of ['A1', 'A2', 'B1', 'B2', 'C1']) {
      const all = pack.s.filter(r => r[3] === band), nAudio = all.filter(r => r[4]).length;
      const cut = all.length + (pack.gone || []).filter(g => g[2] === band).length;   // units and reserves are cut with placeholders for removed rows
      const res = entries.filter(v => v.reserved && v.lvl === band);
      const resAudio = res.filter(v => v.audio).length;
      const held = res.length + chunks.goneReserved[band];   // with the removed rows that had been reserved
      assert.ok(held >= reserveCount(cut), `${meta.code} ${band}: the original reserve is kept`);
      if (nAudio >= 16) assert.ok(resAudio >= listenReserveTarget(nAudio) && resAudio >= 4, `${meta.code} ${band}: ${resAudio}/${nAudio} recorded reserved`);
      const extra = held - reserveCount(cut);
      assert.ok(extra <= Math.floor(nAudio / 4), `${meta.code} ${band}: at most a quarter of the recordings added (${extra}/${nAudio})`);
      assert.equal(chunks.filter(c => c.band === band).length, oldUnits(cut), `${meta.code} ${band}: unit count unchanged`);
      assert.ok(!entries.some(v => v.reserved && v.u !== -1), `${meta.code}: reserved rows belong to no unit`);
      assert.equal(new Set(entries.map(v => v.id)).size, entries.length, `${meta.code}: every sentence once`);
    }
    checked++;
  }
  assert.ok(checked >= 20, `${checked} packs with recordings checked`);
});

test('FLEURS and OpenSLR clips: a deterministic sixth reserved for examinations, never in lessons; FLEURS exam clips at B2/C1 by length', async () => {
  const { FLORES_PACKS } = await import('../js/data/pack-index.js');
  const { sentenceEntries, chunkPack, reserveCount, UNIT_SIZE } = await import('../js/data/packs.js');
  const oldUnits = n => { const rows = n - reserveCount(n); if (rows <= 0) return 0; const k = Math.ceil(rows / UNIT_SIZE); return k > 1 && rows - (k - 1) * UNIT_SIZE < 10 ? k - 1 : k; };
  const native = FLORES_PACKS.filter(p => p.src === 'fleurs' || p.src === 'openslr');
  assert.ok(native.length >= 50, `${native.length} native-recording packs`);
  for (const meta of native) {
    const pack = await loadPackData(meta.code);
    const entries = sentenceEntries(pack, 0), res = entries.filter(v => v.reserved);
    assert.ok(res.length >= Math.floor(pack.s.length / 6), `${meta.code}: ${res.length} of ${pack.s.length} reserved`);
    assert.ok(res.every(v => v.u === -1 && v.audio), `${meta.code}: reserved clips are recordings in no unit`);
    assert.equal(entries.length, pack.s.length, `${meta.code}: every clip once`);
    assert.deepEqual(sentenceEntries(pack, 0).filter(v => v.reserved).map(v => v.id), res.map(v => v.id), `${meta.code}: deterministic`);
    for (const band of ['A1', 'A2', 'B1', 'B2', 'C1']) assert.equal(chunkPack(pack).filter(c => c.band === band).length, oldUnits(pack.s.filter(r => r[3] === band).length), `${meta.code} ${band}: unit count unchanged`);
    if (meta.src === 'fleurs') {
      assert.equal(res.length, Math.floor(pack.s.length / 6), `${meta.code}: exactly a sixth`);
      assert.ok(res.every(v => (v.lvl === 'B2' || v.lvl === 'C1') && v.bandBy === 'length'), `${meta.code}: B2/C1 by length`);
      const len = v => [...v.t].length;
      const b2 = res.filter(v => v.lvl === 'B2'), c1 = res.filter(v => v.lvl === 'C1');
      assert.ok(Math.abs(b2.length - c1.length) <= 1 && (res.length < 8 || (b2.length >= 4 && c1.length >= 4)), `${meta.code}: ${b2.length} B2 and ${c1.length} C1 clips`);   // a sixth of 48+ clips assesses both levels
      assert.ok(Math.max(...b2.map(len)) <= Math.min(...c1.map(len)), `${meta.code}: B2 clips are the shorter ones`);
    } else assert.ok(['A1', 'A2', 'B1', 'B2', 'C1'].some(L => res.filter(v => v.lvl === L).length >= 4), `${meta.code}: at least one level with four reserved recordings`);
  }
});

test('storybook packs: every pair read, openly licensed (never non-commercial), credited, recordings on disk', async () => {
  const { FLORES_PACKS } = await import('../js/data/pack-index.js');
  const { EXTRA_PACKS } = await import('../js/data/catalog.js');
  const { existsSync, readFileSync } = await import('node:fs');
  const stories = FLORES_PACKS.filter(p => p.src === 'stories');
  assert.ok(stories.length >= 1, 'storybook packs indexed');
  const OPEN = /^(CC BY 4\.0|CC BY \(3\.0 or 4\.0\)|CC0|public domain)$/;
  for (const meta of stories) {
    const pack = await loadPackData(meta.code);
    const judged = new Map(readFileSync(new URL(`../scripts/corpus/stories/${meta.id}.tsv`, import.meta.url), 'utf8').trim().split(/\r?\n/).map(l => l.split('\t')));
    assert.ok(pack.s.length >= 60 && !/NC/.test(pack.license), `${meta.code}: ${pack.s.length} rows, ${pack.license}`);
    assert.equal(new Set(pack.s.map(r => r[0])).size, pack.s.length, `${meta.code}: ids are unique`);
    for (const [id, t, en, band, audio, , , src] of pack.s) {
      assert.ok(id >= 940000000 && id < 950000000 && t && en[0], `${meta.code}/${id}: text + English`);
      assert.equal(judged.get(String(id)), band, `${meta.code}/${id}: the band given by the reader`);
      assert.match(src.split(' · ').pop(), OPEN, `${meta.code}/${id}: licence`);
      assert.ok(/ by /.test(src), `${meta.code}/${id}: author credited`);
      if (audio) assert.ok(audio[1] && OPEN.test(audio[2]) && existsSync(new URL('../' + audio[0], import.meta.url)), `${meta.code}/${id}: recording, reader and licence`);
    }
    const l = CATALOG.find(x => x.id === meta.id);
    assert.ok(l && (l.pack === meta.code || (EXTRA_PACKS[l.id] || []).includes(meta.code)), `${meta.code}: attached to ${meta.id}`);
  }
});

test('short-sentence packs: credited, openly licensed, never a dictation clip of the same course', async () => {
  const { FLORES_PACKS } = await import('../js/data/pack-index.js');
  const short = FLORES_PACKS.filter(p => p.src === 'short');
  assert.ok(short.length >= 1);
  const key = t => t.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, '');
  for (const meta of short) {
    const pack = await loadPackData(meta.code), dict = FLORES_PACKS.find(p => p.id === meta.id && p.src === 'openslr');
    const heard = new Set(dict ? (await loadPackData(dict.code)).s.map(r => key(r[1])) : []);
    assert.equal(new Set(pack.s.map(r => key(r[1]))).size, pack.s.length, `${meta.code}: no repeats`);
    for (const [id, t, en, , , , , src] of pack.s) {
      assert.ok(id >= 955000000 && id < 956000000 && t && en[0], `${meta.code}/${id}: text + English`);
      assert.match(src, / · (Public domain|CC BY \(3\.0 or 4\.0\)|CC BY-SA 4\.0)$/, `${meta.code}/${id}: licence`);
      assert.ok(!heard.has(key(t)), `${meta.code}/${id}: also a dictation clip`);
    }
  }
});
