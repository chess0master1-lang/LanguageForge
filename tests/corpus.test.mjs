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

test('instruction precedes assessment: generated units open with an explanation lesson and follow a teaching order', async () => {
  const Ls = await import('../js/core/lessons.js');
  const { defaultState } = await import('../js/core/store.js');
  for (const id of ['es', 'sw', 'zh', 'kri']) {
    const c = await ensureCourse(id);
    const ordered = Ls.orderedUnits(c);
    const corpus = ordered.filter(u => u.corpus && !/^Scripture/.test(u.part || ''));
    if (corpus.some(u => u.part === 'Profile')) assert.equal(corpus[0]?.part, 'Profile', `${id}: pathway starts with the language profile`);
    const a1 = corpus.filter(u => u.section === 'A1').map(u => u.part);
    const present = ['Topics', 'Everyday', 'Patterns', 'Forms', 'Core words', 'Real sentences', 'Comprehension'].filter(k => a1.includes(k)).map(k => a1.indexOf(k));
    assert.deepEqual(present, [...present].sort((x, y) => x - y), `${id}: teaching order within A1: ${[...new Set(a1)].join(',')}`);
    assert.ok(present.length >= 2, `${id}: at least two generated kinds at A1`);
    const ids = new Set();
    for (const u of ordered.filter(x => x.generated)) {
      const ls = Ls.unitLessons(c, u);
      assert.ok(ls.length && ls[0].kind === 'grammar', `${id} unit ${u.n} (${u.part}) first lesson is an explanation, got ${ls[0]?.kind}`);
      for (const l of ls) { assert.ok(!ids.has(l.id), `${id}: duplicate lesson id ${l.id}`); ids.add(l.id); }
    }
    // the explanation lesson renders with a body built from the unit's own data and verified facts
    const topic = ordered.find(u => u.part === 'Topics' || u.part === 'Patterns');
    const g = c.grammar.find(x => x.u === topic.n && x.intro);
    assert.ok(g && g.body.length >= 2 && g.examples && g.drills.length >= 2, `${id}: topic intro has body, examples and drills`);
    const L = Ls.buildUnitLesson(defaultState(), c, Ls.unitLessons(c, topic)[0].id, { tts: true });
    assert.ok(L.blocks.some(b => b.intro?.g?.intro), `${id}: intro lesson carries its explanation`);
  }
});

test('whole stories: English page by page, questions with answers, author credited, read after the passages', async () => {
  const d = new URL('../data/stories/', import.meta.url), files = readdirSync(d);
  assert.ok(files.length >= 50, `${files.length} languages with stories`);
  for (const f of files) for (const t of JSON.parse(readFileSync(new URL(f, d), 'utf8')).texts) {
    assert.ok(t.paras.length >= 4 && t.paras.every(p => p[0] && p[1]) && t.qs.length >= 2 && t.qs.every(q => q.q && q.a[0]), `${f}/${t.id}`);
    assert.ok(/^CC BY \(/.test(t.license) && /Storybook.*: \S/.test(t.source), `${f}/${t.id}: licence and author`);
  }
  const de = await ensureCourse('de'), s = de.texts.filter(t => t.id.startsWith('story'));
  assert.ok(s.length >= 25 && s.every(t => de.units.some(u => u.n === t.u && u.level === t.level)), 'German stories join written units of their level');
});

test('Literature: whole works with narration, notes found in the text, choice questions and talking points', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  for (const f of readdirSync(new URL('../data/literature/', import.meta.url))) for (const t of JSON.parse(readFileSync(new URL(`../data/literature/${f}`, import.meta.url), 'utf8')).texts) {
    const all = t.paras.join(' ').toLowerCase();
    assert.ok(t.words >= 700 && t.audio.url.startsWith('https://') && t.page && t.text && t.license && t.talk.length >= 3, `${f} ${t.name}`);
    for (const [w] of t.notes) assert.ok(all.includes(w.toLowerCase()), `${f} ${t.name}: ${w}`);
    for (const q of t.qs) assert.ok(q.options.length === 4 && q.options[q.a], `${f} ${t.name}: ${q.q}`);
    assert.ok(!/=\S[^=]*=/.test(all), `${f} ${t.name}: markup`);
  }
});

test('Stored melodies: every one has a usable curve', async () => {
  const { readdirSync, readFileSync } = await import('node:fs'), { measured } = await import('../js/core/voice.js');
  for (const f of readdirSync(new URL('../data/melody/', import.meta.url))) { const m = Object.values(JSON.parse(readFileSync(new URL(`../data/melody/${f}`, import.meta.url), 'utf8')).m).map(measured); for (const x of m) assert.ok(x.seconds >= 0.3 && x.curve.filter(v => v != null).length >= 5 && x.curve.every(v => v == null || Math.abs(v) <= 14), f); }
});

test('On-device models: the languages each is said to have passed are exactly the measured ones', async () => {
  const { readFileSync } = await import('node:fs'), { LOCAL_MODELS } = await import('../js/core/localai.js');
  const sup = JSON.parse(readFileSync(new URL('../data/speech-support.json', import.meta.url), 'utf8')).languages;
  for (const m of LOCAL_MODELS.filter(m => m.tested)) assert.deepEqual([...m.passed].sort(), Object.keys(sup).filter(id => sup[id].partners?.[m.tested]?.pass).sort(), m.tested);
});

test('topic words: no undecided conflict with the course’s own meaning, and cards keep their numbers', async () => {
  const { topicUnits } = await import('../js/data/packs.js'), dec = JSON.parse(readFileSync(new URL('../data/topic-decisions.json', import.meta.url), 'utf8'));
  const u = topicUnits({ units: [{ id: 'a', level: 'A1', title: 'A', words: [{ t: 'x', g: 'x' }, { t: 'y', g: 'y', x: 1 }, { t: 'z', g: 'z', r: 1 }, { t: 'w', g: 'w' }] }] }, 0);
  assert.deepEqual(u.vocab.map(v => v.id), ['tpa0', 'tpa2r', 'tpa3']); assert.equal(u.units[0].size, 3);
  const es = JSON.parse(readFileSync(new URL('../data/topics/es.json', import.meta.url), 'utf8')).units.flatMap(x => x.words).filter(w => !w.x); assert.ok(!es.some(w => w.t === 'ir' && w.g === 'head')); assert.ok(Object.keys(dec).length >= 60);
});

test('a word taken out of a topic unit leaves the introduction, moves no other word to another lesson, and its old mistakes are closed', async () => {
  const { mistakeStats, noteOutcome } = await import('../js/core/mistakes.js'), { cardId } = await import('../js/core/learner.js'), J = p => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'));
  const de = await ensureCourse('de'), topics = J('data/topics/de.json').units; let gone = null;
  for (const t of topics) {
    const u = de.units.find(x => x.topic === t.id), g = de.grammar.find(x => x.u === u.n && x.intro), out = t.words.filter(w => w.x), left = t.words.filter(w => !w.x);
    assert.ok(g.body[0].startsWith(`${left.length} words`)); if (out.length) gone ||= [t, out[0]];
    for (const d of g.drills) assert.ok(left.some(w => w.t === d.a[0] && d.p.startsWith(w.g)), d.p);
    for (const v of de.vocab.filter(x => x.u === u.n)) assert.equal(t.words[v.at].t, v.t);
  }
  assert.ok(gone); const cs = { mistakes: {} }, st = { cards: {}, courses: { de: cs } }, id = `tp${gone[0].id}${topics.slice(0, topics.indexOf(gone[0])).reduce((a, t) => a + t.words.length, 0) + gone[0].words.indexOf(gone[1])}`; assert.ok(!de.byVocabId[id]);
  noteOutcome(cs, { cardId: cardId('de', 'v', id), cardKind: 'v', cardRef: id, type: 'recall', answer: ['x'] }, { verdict: 'wrong', given: 'y' }); assert.equal(Object.keys(cs.mistakes).length, 1); assert.equal(mistakeStats(st, 'de').due, 0);
});
