// Independent level examinations: unseen material only, one section per skill, pass mark per section, no scheduler effects.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setPackFetcher, ensureCourse } from '../js/data/packs.js';
import { defaultState } from '../js/core/store.js';
import { ensureCourse as ensureStudy, cardId } from '../js/core/learner.js';
import { buildExam, scoreExam, recordExam, unseenSentences, EXAM_PASS } from '../js/core/exam.js';

setPackFetcher(async path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8')));

test('exam: built from unstudied sentences of the level, per-skill sections, retake draws a different paper', async () => {
  const course = await ensureCourse('es');
  const state = defaultState(); ensureStudy(state, 'es');
  const ex = buildExam(course, state, 'B1', { attempt: 1 });
  assert.ok(ex && ex.sections.length >= 3, 'sections');
  const skills = ex.sections.map(s => s.skill);
  for (const k of ['reading', 'writing', 'speaking']) assert.ok(skills.includes(k), k);
  for (const e of ex.items) { assert.equal(e.exam, 'B1'); assert.equal(e.cardId, null, 'exam items never feed the scheduler'); }
  const ex2 = buildExam(course, state, 'B1', { attempt: 2 });
  assert.notDeepEqual(ex.items.map(e => e.prompt), ex2.items.map(e => e.prompt), 'a new paper on retake');
  // studied sentences are excluded
  const v = course.vocab.find(x => x.sentence && x.lvl === 'B1' && x.en?.[0]);
  state.cards[cardId('es', 'v', v.id)] = { state: 'review' };
  assert.ok(!unseenSentences(course, state, 'B1').includes(v), 'studied sentence excluded');
});

test('exam: scoring per skill with the pass mark, recorded on the course without touching cards', async () => {
  const course = await ensureCourse('es');
  const state = defaultState(); ensureStudy(state, 'es');
  const ex = buildExam(course, state, 'A2');
  const results = ex.items.map((e, i) => ({ ex: e, ok: i !== 0, verdict: i ? 'correct' : 'wrong' }));   // one reading item wrong: every section stays above the pass mark
  const r = scoreExam(ex, results);
  for (const [k, v] of Object.entries(r.bySkill)) assert.ok(v.total === ex.sections.find(s => s.skill === k).items.length && v.score >= EXAM_PASS, k);
  assert.ok(r.passed);
  const fail = scoreExam(ex, ex.items.map(e => ({ ex: e, ok: false, verdict: 'wrong' })));
  assert.ok(!fail.passed && Object.values(fail.bySkill).every(x => !x.pass));
  recordExam(state, 'es', r);
  assert.equal(state.courses.es.exams.length, 1);
  assert.equal(Object.keys(state.cards).length, 0, 'no cards created');
});

test('exam: reserved sentences and passages are never in a lesson and keep a paper available after everything is studied', async () => {
  const Ls = await import('../js/core/lessons.js');
  const { reservedByLevel } = await import('../js/core/exam.js');
  for (const id of ['es', 'sw']) {
    const course = await ensureCourse(id);
    const reserved = course.vocab.filter(v => v.reserved);
    assert.ok(reserved.length >= 60, `${id}: ${reserved.length} reserved sentences`);
    // since 6 December 2026 Swahili also has dictation recordings (transcript only, like the other OpenSLR-type packs): these, and only these, may lack English
    assert.ok(reserved.every(v => v.u === -1 && v.sentence && (v.en?.[0] || v.audio)), `${id}: reserved entries belong to no unit`);
    for (const u of course.units) assert.ok(!Ls.unitItems(course, u.n).some(v => v.reserved), `${id}: unit ${u.n} shows reserved material`);
    const by = reservedByLevel({ vocab: course.vocab.filter(v => v.en?.[0]) });   // translated sentences only
    for (const L of ['A1', 'A2', 'B1', 'B2']) assert.ok(by[L] >= 12, `${id}: ${L} has ${by[L]} reserved sentences`);
    // a learner who has studied every unit sentence of the level still gets a paper, drawn from the reserve
    const state = defaultState(); ensureStudy(state, id);
    for (const v of course.vocab) if (v.sentence && !v.reserved && v.lvl === 'A2') state.cards[cardId(id, 'v', v.id)] = { state: 'review' };
    const ex = buildExam(course, state, 'A2');
    assert.ok(ex && ex.reserved >= 12, `${id}: paper from reserved material`);
    assert.ok(ex.items.every(e => !e.item || e.item.reserved || !state.cards[cardId(id, 'v', e.item.id)]), `${id}: no studied sentence in the paper`);
    const rp = (course.comprehension || []).filter(t => t.reserved);
    if (course.comprehension?.length) { assert.ok(rp.length >= 2 && rp.every(t => t.u === -1), `${id}: reserved passages`); assert.ok(!course.units.some(u => (course.comprehension || []).some(t => t.u === u.n && t.reserved)), `${id}: reserved passage in a unit`); }
  }
});

test('exam listening: only recorded reserved sentences when a level has enough, choice items plus dictation from B1, nothing heard is shown as text', async () => {
  const { audioUrlOf } = await import('../js/core/exercises.js');
  const { recordedReserved, LISTEN_MIN, LISTEN_LABEL } = await import('../js/core/exam.js');
  const course = await ensureCourse('es');
  for (const L of ['A1', 'A2', 'B1', 'B2', 'C1']) {
    assert.ok(recordedReserved(course, L).length >= LISTEN_MIN, `es ${L}: recorded reserve`);
    const ex = buildExam(course, defaultState(), L);
    const ls = ex.sections.find(s => s.skill === 'listening');
    assert.ok(ls && ls.independent && ls.source === 'recorded' && ls.label === LISTEN_LABEL.recorded, `es ${L}: independent recorded listening`);
    assert.ok(ex.listening.independent && ex.note.includes('recorded native audio'), `es ${L}: labelled`);
    assert.ok(ls.items.length >= LISTEN_MIN && ls.items.every(e => e.item.reserved && audioUrlOf(e.item) && e.audioUrl), `es ${L}: reserved recordings only`);
    const types = new Set(ls.items.map(e => e.type));
    assert.ok(types.has('listenchoice'), `es ${L}: choice items`);
    if (L === 'A1' || L === 'A2') assert.ok(!types.has('dictation'), `es ${L}: no dictation below B1`);
    else assert.ok(types.has('dictation'), `es ${L}: dictation from B1`);
    for (const e of ls.items) {
      if (e.type === 'listenchoice') { assert.equal(e.input, 'choice'); assert.equal(e.prompt, null); assert.ok(e.choices.includes(e.answer[0]) && new Set(e.choices).size === 4, 'four distinct choices with the answer'); }
      else { assert.equal(e.input, 'text'); assert.equal(e.prompt, null); assert.ok(e.answer.includes(e.item.t)); }
    }
    const heard = new Set(ls.items.map(e => e.item.id));
    assert.ok(ex.sections.filter(s => s.skill !== 'listening').every(s => s.items.every(e => !e.item || !heard.has(e.item.id))), `es ${L}: a heard sentence never appears elsewhere in the paper`);
  }
});

test('exam listening: FLEURS clips assess B2 and C1 with an honest band note; too few recordings falls back to a labelled practice estimate', async () => {
  const { LISTEN_LABEL } = await import('../js/core/exam.js');
  const hi = await ensureCourse('hi');
  for (const L of ['B2', 'C1']) {
    const ex = buildExam(hi, defaultState(), L);
    const ls = ex.sections.find(s => s.skill === 'listening');
    assert.ok(ls?.independent && ls.items.every(e => e.item.reserved && e.item.audio?.[0]?.startsWith('data/audio/')), `hi ${L}: reserved native clips`);
    assert.ok(ls.items.some(e => e.item.bandBy === 'length') && ex.note.includes('FLEURS') && ex.note.includes('by sentence length'), `hi ${L}: FLEURS band note`);
  }
  // a level without recorded reserved sentences: the device voice may give practice, never an independent assessment
  let found = 0;
  for (const id of ['hi', 'sw', 'zu', 'yo', 'ha']) {
    const c = await ensureCourse(id);
    if (!c) continue;
    for (const L of ['A1', 'A2', 'B1']) {
      if (c.vocab.some(v => v.reserved && v.lvl === L && v.audio)) continue;
      const ex = buildExam(c, defaultState(), L, { tts: true });
      const ls = ex?.sections.find(s => s.skill === 'listening');
      if (!ls) continue;
      found++;
      assert.equal(ls.independent, false, `${id} ${L}: not independent`);
      assert.ok([LISTEN_LABEL.practice, LISTEN_LABEL.unreserved].includes(ls.label) && ex.note.includes('practice estimate, not an independent listening assessment'), `${id} ${L}: labelled practice estimate`);
      const r = scoreExam(ex, ex.items.map(e => ({ ex: e, ok: true })));
      assert.equal(r.bySkill.listening.independent, false, `${id} ${L}: the score says so too`);
    }
  }
  assert.ok(found >= 1, 'a TTS fallback paper was checked');
});

test('exam listening: OpenSLR dictation clips (no English) give a recorded listening section at their band', async () => {
  const st = await ensureCourse('st');
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1'].filter(L => st.vocab.filter(v => v.reserved && v.lvl === L && v.audio && !v.en?.[0]).length >= 4);
  assert.ok(levels.length >= 1, 'Sesotho has reserved dictation clips');
  let built = 0;
  for (const L of levels) {
    const ex = buildExam(st, defaultState(), L);
    if (!ex) continue;   // the level lacks the twelve written sentences a paper needs
    built++;
    const ls = ex.sections.find(s => s.skill === 'listening');
    assert.ok(ls?.independent && ls.items.every(e => e.item.reserved && e.audioUrl), `st ${L}: recorded reserved listening`);
    assert.ok(ls.items.every(e => !e.reveal || e.item.en?.[0]), `st ${L}: no invented translation`);
  }
  assert.ok(built >= 1, 'a Sesotho paper with dictation clips');
});

test('the monthly assessment leaves out sentences and texts already met', async () => {
  const { createDiagnostic } = await import('../js/core/diagnostic.js'), { metTexts } = await import('../js/core/exam.js'), { loadCourse } = await import('../js/data/courses/registry.js'), { defaultState } = await import('../js/core/store.js');
  const c = await loadCourse('it'), s = defaultState(), text = c.texts.find(t => t.qs?.length), dlg = c.dialogues.find(d => d.qs?.length); s.courses.it = { addedAt: Date.now(), seen: { [text.id]: 1, [dlg.id]: 1 } };
  const run = met => { const d = createDiagnostic(c, { perSkill: 400, met }), out = []; for (let x; (x = d.next());) out.push(x); return out; };
  const all = run(null), left = run(metTexts(c, s)), has = (l, it) => l.some(x => x.context?.id === it.id);
  assert.ok(has(all, text) && has(all, dlg)); assert.ok(!has(left, text) && !has(left, dlg)); assert.ok(left.length > all.length / 2);
});

test('a question answered twice counts once, with its first answer', async () => {
  const { scoreExam } = await import('../js/core/exam.js'), items = [{ examNo: 1, examKey: 'a' }, { examNo: 2, examKey: 'b' }], a = (n, ok) => ({ ex: items[n], ok });
  const s = rs => scoreExam({ level: 'A1', items, sections: [{ skill: 'writing', items }] }, rs).bySkill.writing;
  assert.equal(s([a(0, true), a(0, true), a(1, false)]).pass, false); assert.equal(s([a(0, false), a(0, true), a(1, true)]).correct, 1); assert.equal(s([a(0, true), a(0, true)]).incomplete, true);
});

test('with nearly everything met, the monthly assessment still finds the sentences that are new', async () => {
  const { createDiagnostic } = await import('../js/core/diagnostic.js'), { ensureCourse } = await import('../js/data/packs.js'), c = await ensureCourse('sr');
  const sents = c.vocab.filter(v => v.sentence && !v.reserved), fresh = new Set(sents.filter((_, i) => i % 25 === 0).map(v => v.t)); assert.ok(fresh.size > 50);
  const d = createDiagnostic(c, { perSkill: 6, met: t => !fresh.has(t) }), n = {}; for (let x; (x = d.next());) { n[x.skill] = (n[x.skill] || 0) + 1; d.answer(x, true); }
  assert.ok(n.reading >= 5, JSON.stringify(n));
});
