// Course structure (sections → units → lessons), unit lessons, the mistake notebook and the skip migration.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { COURSES } from '../js/data/courses/index.js';
import { recordAnswer, ensureCourse } from '../js/core/learner.js';
import { migrate } from '../js/core/store.js';
import { buildDailyLesson, currentUnit, practiceGenerator } from '../js/core/session.js';
import * as Ls from '../js/core/lessons.js';
import * as M from '../js/core/mistakes.js';
import { setPackFetcher, ensureCourse as loadCourse, chunkPack, UNIT_SIZE } from '../js/data/packs.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
setPackFetcher(async p => JSON.parse(readFileSync(join(root, p), 'utf8')));
const fresh = () => ({ cards: {}, courses: {}, log: [], days: {} });
const DAY = 864e5;

test('lessons: every authored unit has learn, speaking, writing, review and test lessons', () => {
  for (const id of ['es', 'fr', 'ru', 'arb', 'arz', 'ja']) {
    const c = COURSES[id];
    const o = Ls.courseOutline(c);
    assert.ok(o.units >= c.units.length - 1, id);
    for (const sec of o.sections) for (const { unit, lessons } of sec.units) {
      if (!Ls.unitItems(c, unit.n).length) continue;
      const kinds = new Set(lessons.map(l => l.kind));
      for (const k of ['learn', 'speak', 'write', 'review', 'test']) assert.ok(kinds.has(k), `${id} unit ${unit.n} lacks ${k}`);
      assert.equal(new Set(lessons.map(l => l.id)).size, lessons.length, 'lesson ids are unique');
    }
  }
});

test('lessons: every lesson of a Spanish unit builds non-empty, null-free exercises, and the same id gives the same lesson', () => {
  const c = COURSES.es;
  const st = fresh();
  const unit = Ls.orderedUnits(c)[0];
  for (const l of Ls.unitLessons(c, unit).filter(x => x.kind !== 'audio' && x.kind !== 'talk')) {
    const b = Ls.buildUnitLesson(st, c, l.id, { tts: true });
    const items = b.blocks.flatMap(x => x.items);
    assert.ok(items.length > 0, l.id);
    assert.ok(items.every(Boolean), `${l.id} has null items`);
    const again = Ls.buildUnitLesson(st, c, l.id, { tts: true });
    assert.deepEqual(again.blocks.flatMap(x => x.items).map(e => e.prompt), items.map(e => e.prompt), `${l.id} is not deterministic`);
  }
});

test('lessons: completion, unit tests and next lesson', () => {
  const c = COURSES.es;
  const st = fresh(); ensureCourse(st, 'es');
  const first = Ls.nextLesson(st, c);
  assert.equal(first.kind, 'learn');
  Ls.markLessonDone(st, 'es', first.id, 0.9);
  assert.notEqual(Ls.nextLesson(st, c).id, first.id);
  const unit = c.units.find(u => u.n === first.unit);
  const test1 = Ls.unitLessons(c, unit).find(l => l.kind === 'test');
  Ls.markLessonDone(st, 'es', test1.id, 0.6);
  assert.equal(Ls.unitComplete(st, c, unit), false, 'a failed test does not complete the unit');
  Ls.markLessonDone(st, 'es', test1.id, 0.85);
  assert.equal(Ls.unitComplete(st, c, unit), true);
  assert.notEqual(Ls.nextLesson(st, c).unit, unit.n, 'the next lesson moves past a completed unit');
  const p = Ls.courseProgress(st, c);
  assert.equal(p.unitsDone, 1); assert.equal(p.lessonsDone, 2);
});

test('mistakes: a miss is noted and comes back until right three times on two different days', () => {
  const c = COURSES.es;
  const st = fresh(); ensureCourse(st, 'es');
  const ex = Ls.buildUnitLesson(st, c, Ls.nextLesson(st, c).id, {}).blocks[0].items[0];
  const t0 = Date.parse('2026-11-30T10:00:00');
  recordAnswer(st, ex, { verdict: 'wrong', given: 'nope', category: 'word' }, t0);
  assert.equal(M.mistakeStats(st, 'es', t0).open, 1);
  const items = M.mistakeItems(st, c, 5, t0);
  assert.equal(items.length, 1); assert.equal(items[0].cardId, ex.cardId); assert.match(items[0].explain, /nope/);
  recordAnswer(st, items[0], { verdict: 'correct' }, t0 + 60e3);
  assert.equal(M.mistakeItems(st, c, 5, t0 + 120e3).length, 0, 'right once today: back tomorrow, not again today');
  const d2 = M.mistakeItems(st, c, 5, t0 + DAY);
  assert.equal(d2.length, 1); assert.equal(d2[0].type, 'recall', 'second attempt asks for production');
  recordAnswer(st, d2[0], { verdict: 'correct' }, t0 + DAY);
  recordAnswer(st, d2[0], { verdict: 'wrong', given: 'x' }, t0 + 2 * DAY);
  assert.equal(st.courses.es.mistakes[ex.cardId].streak, 0, 'a new miss resets progress');
  for (const k of [2, 3, 4]) recordAnswer(st, ex, { verdict: 'correct' }, t0 + k * DAY + 3600e3);
  assert.equal(M.mistakeStats(st, 'es', t0 + 5 * DAY).open, 0);
  assert.equal(M.mistakeStats(st, 'es', t0 + 5 * DAY).fixed, 1);
  recordAnswer(st, ex, { verdict: 'correct', hinted: true }, t0);
  assert.equal(M.mistakeStats(st, 'es', t0).open, 0, 'correct answers alone never create entries');
});

test('mistakes: the daily lesson and practice include a "fix your mistakes" part', () => {
  const c = COURSES.es;
  const st = fresh(); ensureCourse(st, 'es');
  const ex = Ls.buildUnitLesson(st, c, Ls.nextLesson(st, c).id, {}).blocks[0].items[2];
  recordAnswer(st, ex, { verdict: 'wrong', given: 'zz' });
  const plan = buildDailyLesson(st, c, 15, {});
  assert.ok(plan.blocks.some(b => b.id === 'mistakes' && b.items.some(e => e.cardId === ex.cardId)));
  const next = practiceGenerator(st, c, { type: 'mistakes' });
  assert.equal(next().cardId, ex.cardId);
});

test('packs: big sentence packs become many units in band order, and unit lessons cover every skill', async () => {
  const c = await loadCourse('es');
  const sentenceUnits = c.units.filter(u => u.corpus && !u.generated);   // sentence-pack units; generated units are checked in corpus.test.mjs
  assert.ok(sentenceUnits.length >= 1000, `Spanish has ${sentenceUnits.length} sentence units`);
  assert.ok(sentenceUnits.every(u => u.size >= 10 && u.size < 2 * UNIT_SIZE));
  const o = Ls.courseOutline(c);
  assert.ok(o.lessons > 10000, `Spanish has ${o.lessons} lessons`);
  const u = sentenceUnits[5];
  const kinds = Ls.unitLessons(c, u).map(l => l.kind);
  for (const k of ['learn', 'words', 'listen', 'speak', 'audio', 'write', 'read', 'review', 'test']) assert.ok(kinds.includes(k), k);
  const st = fresh();
  for (const l of Ls.unitLessons(c, u).filter(x => x.kind !== 'audio' && x.kind !== 'talk')) {
    const items = Ls.buildUnitLesson(st, c, l.id, {}).blocks.flatMap(b => b.items);
    assert.ok(items.length && items.every(Boolean), l.id);
  }
  // Order: authored levels first, then real sentences A1 → C1.
  const order = Ls.orderedUnits(c);
  const firstSentence = order.findIndex(x => x.corpus);
  assert.ok(order.slice(0, firstSentence).every(x => !x.corpus));
  const bands = order.filter(x => x.corpus && x.part === 'Real sentences').map(x => x.section);
  assert.deepEqual([...new Set(bands)], ['A1', 'A2', 'B1', 'B2', 'C1']);
});

test('packs: every sentence lands in exactly one unit, and chunking is stable', async () => {
  const pack = JSON.parse(readFileSync(join(root, 'data/packs/tok.json'), 'utf8'));
  const chunks = chunkPack(pack);
  // every sentence is either in exactly one unit or held back for examinations (chunks.reserved), never both
  assert.equal(chunks.reduce((a, ch) => a + ch.rows.length, 0) + chunks.reserved.length, pack.s.length);
  assert.equal(new Set([...chunks.flatMap(ch => ch.rows.map(r => r[0])), ...chunks.reserved.map(([r]) => r[0])]).size, pack.s.length);
  assert.ok(chunks.reserved.length >= 20, 'a tenth of each band is reserved');
  const again = chunkPack(JSON.parse(readFileSync(join(root, 'data/packs/tok.json'), 'utf8')));
  assert.deepEqual(again.map(ch => ch.rows.map(r => r[0])), chunks.map(ch => ch.rows.map(r => r[0])));
});

// Klingon stands in for a sentence-only course (Toki Pona got a written course on 30 November, Lingua Franca Nova a
// factory foundation course on 2 December).
test('migration: a skip saved under the old one-unit-per-band numbering keeps its meaning', async () => {
  const s = migrate({ courses: { tlh: { skipUnits: 2 }, es: { skipUnits: 102 }, fr: { skipUnits: 5 } } });
  assert.equal(s.courses.tlh.legacySkip, 2); assert.equal(s.courses.tlh.skipUnits, undefined); assert.equal(s.courses.tlh.unitScheme, 2);
  assert.equal(migrate(s).courses.tlh.legacySkip, 2, 'migration runs once');
  const tlh = await loadCourse('tlh');
  const cu = currentUnit(s, tlh);
  assert.equal(cu.section, 'B1', 'old skip of two bands now starts at B1');
  const es = await loadCourse('es');
  const cue = currentUnit(s, es);
  assert.ok(cue.corpus && cue.section === 'B1', 'authored course: old 102 skips authored units and two sentence bands');
  const fr = COURSES.fr;
  const sk = Ls.skippedUnits(s, fr);
  assert.ok([...sk].every(n => n <= 5) && sk.size >= 4, 'authored-unit skips keep their unit numbers');
  const st2 = fresh(); ensureCourse(st2, 'tlh');
  assert.equal(st2.courses.tlh.unitScheme, 2, 'new courses use the new numbering');
});

test('feedback: wrong answers are explained from verb tables, genders and glosses, never invented', async () => {
  const { smartGrade } = await import('../js/core/checker.js');
  const { explainMistake } = await import('../js/core/feedback.js');
  const c = COURSES.es;
  const why = (exp, giv) => { const ex = { courseId: 'es', input: 'text', mode: 'target', answer: [exp], type: 'recall' }; const r = smartGrade(giv, ex, c); return explainMistake(c, ex, { ...r, given: giv, expected: exp }).lines.join(' '); };
  assert.match(why('Nosotros hablamos español.', 'Nosotros hablo español.'), /yo form of hablar.*nosotros.*hablamos/);
  assert.match(why('Ayer hablé con ella.', 'Ayer hablo con ella.'), /present.*preterite.*hablé/);
  assert.match(why('La casa es grande.', 'El casa es grande.'), /feminine.*“la”/);
  const v = c.vocab.find(x => x.t === 'la madre'), w = c.vocab.find(x => x.t === 'el padre');
  assert.deepEqual(explainMistake(c, { courseId: 'es', input: 'choice', mode: 'gloss', prompt: v.t, type: 'choose' }, { verdict: 'wrong', given: w.g }).lines, [`You chose “${w.g}”: that would be “el padre”.`]);
  assert.deepEqual(explainMistake(c, { courseId: 'es', input: 'text', mode: 'target', answer: ['x'] }, { verdict: 'correct', given: 'x' }).lines, []);
});

test('placement: simulated learners are placed within a level of their true ability, quickly, on a 28,000-sentence course', async () => {
  const { createDiagnostic, itemBank } = await import('../js/core/diagnostic.js');
  const c = await loadCourse('es');
  const t = Date.now();
  const bank = itemBank(c, { tts: true });
  assert.ok(Date.now() - t < 3000, 'item bank builds in under 3 s');
  assert.ok(bank.length < 2000, `bank is a sample (${bank.length} items), not every sentence`);
  for (const lvl of [1, 2, 3, 4, 5]) assert.ok(bank.some(b => b.skill === 'vocabulary' && Math.round(b.level) === lvl), `vocabulary items at level ${lvl}`);
  for (const ability of [1, 2, 3, 4]) {
    const d = createDiagnostic(c, { perSkill: 6, tts: true });
    let it; while ((it = d.next())) d.answer(it, (it.level ?? 1) <= ability + 0.3);
    for (const [skill, r] of Object.entries(d.result())) assert.ok(Math.abs(r.est - ability) <= 1, `${skill}: true ${ability}, estimated ${r.est.toFixed(2)}`);
  }
});

test('report: weekly report, recommendations and personal pace come from the learner’s own activity', async () => {
  const { weeklyReport, reportLines, recommendations, paceFactor } = await import('../js/core/report.js');
  const c = COURSES.es;
  const st = fresh(); ensureCourse(st, 'es');
  const now = Date.parse('2026-11-30T18:00:00');
  assert.match(reportLines(weeklyReport(st, c, now))[0], /No practice/);
  const lesson = Ls.buildUnitLesson(st, c, Ls.nextLesson(st, c).id, {});
  const items = lesson.blocks[0].items;
  items.forEach((ex, i) => recordAnswer(st, ex, { verdict: i % 4 === 0 ? 'wrong' : 'correct', given: 'x' }, now - 3600e3 + i * 1000));
  Ls.markLessonDone(st, 'es', lesson.lesson.id, 0.75, now - 1000);
  const r = weeklyReport(st, c, now);
  assert.equal(r.week.items, items.length); assert.equal(r.lessonsThisWeek, 1);
  assert.ok(r.mistakes.open > 0 && r.newThisWeek > 0);
  const lines = reportLines(r).join(' ');
  assert.match(lines, /answers/); assert.match(lines, /Mistake notebook/);
  const recs = recommendations(st, c, now);
  assert.ok(recs.some(x => /mistake/i.test(x.label)) && recs[0].href.startsWith('#/lesson/es/U'));
  assert.equal(paceFactor(fresh(), 'es', now), 1, 'no evidence: normal pace');
  const slow = fresh(); for (let i = 0; i < 40; i++) slow.log.push({ t: now - i * 1000, c: 'es', ok: i % 2 });
  assert.equal(paceFactor(slow, 'es', now), 0.5, 'struggling: half the new material');
});

test('social: XP, daily quests, weekly goal and friend codes work offline and reject bad codes', async () => {
  const S = await import('../js/core/social.js');
  const st = migrate({ profile: { name: 'Ana' } }); ensureCourse(st, 'es');
  const now = new Date('2026-11-30T15:00:00');
  assert.equal(S.xpToday(st, now), 0);
  const q1 = S.dailyQuests(st, now), q2 = S.dailyQuests(st, now);
  assert.equal(q1.length, 3); assert.deepEqual(q1.map(q => q.id), q2.map(q => q.id), 'same quests all day');
  const lesson = Ls.buildUnitLesson(st, COURSES.es, Ls.nextLesson(st, COURSES.es).id, {});
  lesson.blocks[0].items.slice(0, 10).forEach((ex, i) => recordAnswer(st, ex, { verdict: 'correct' }, now.getTime() - 60e3 + i));
  Ls.markLessonDone(st, 'es', lesson.lesson.id, 1, now.getTime());
  assert.equal(S.xpToday(st, now), 10 * S.XP.correct + S.XP.lesson);
  assert.equal(S.weeklyGoal(st, now).xp, 15);
  const code = S.friendCode(st, { es: 'Spanish' }, now);
  assert.match(code, /^LF1\./);
  const f = S.parseFriendCode(code);
  assert.equal(f.name, 'Ana'); assert.equal(f.xp, 15); assert.equal(f.langs[0][0], 'Spanish'); assert.match(f.langs[0][1], /^(Pre-A1|A1|A2)$/);
  const other = migrate({ profile: { name: 'Ben' } });
  S.addFriend(other, code);
  const board = S.leaderboard(other, now);
  assert.equal(board[0].name, 'Ana'); assert.equal(board[0].xp, 15); assert.equal(board[1].me, true);
  assert.throws(() => S.parseFriendCode('hello'), /Not a LanguageForge/);
  assert.throws(() => S.parseFriendCode('LF1.@@@'), /damaged/);
  assert.equal(S.leaderboard(other, new Date('2026-12-14T12:00:00'))[1].xp, 0, 'an old code counts 0 in a later week');
});

test('jump test: 20 hint-free questions from earlier sections; 80% moves the learner to the section', async () => {
  const c = await loadCourse('es');
  const st = fresh(); ensureCourse(st, 'es');
  const outline = Ls.courseOutline(c);
  const i = outline.sections.findIndex(s => s.part === 1 && s.level === 'A2');
  const t = Ls.buildJumpTest(st, c, i, { tts: true });
  const items = t.blocks[0].items;
  assert.ok(items.length >= 20 && items.every(e => e && e.test && !e.hint));
  const earlier = new Set(outline.sections.slice(0, i).flatMap(s => s.units.flatMap(u => Ls.unitItems(c, u.unit.n).map(v => v.id))));
  assert.ok(items.filter(e => e.cardRef && e.cardKind === 'v').every(e => earlier.has(e.cardRef)), 'only material from before the section');
  assert.equal(Ls.markJump(st, c, t.jump, 0.7), false);
  assert.notEqual(Ls.nextLesson(st, c).unit, outline.sections[i].units[0].unit.n);
  assert.equal(Ls.markJump(st, c, t.jump, 0.85), true);
  assert.equal(Ls.nextLesson(st, c).unit, outline.sections[i].units[0].unit.n, 'after passing, the next lesson is the first of the section');
  assert.equal(Ls.buildJumpTest(st, c, 0).jump, null, 'no test for the first section');
});

test('lessons: every lesson of every written course builds real, null-free exercises', () => {
  const st = fresh();
  let n = 0;
  // Written units only: other tests load big sentence packs into COURSES, whose units are checked separately.
  for (const c of Object.values(COURSES)) for (const u of c.units.filter(x => !x.corpus)) for (const l of Ls.unitLessons(c, u)) {
    if (l.kind === 'audio' || l.kind === 'talk') continue;   // both open their own screen; talk steps are checked in goals.test.mjs
    const items = Ls.buildUnitLesson(st, c, l.id, { tts: true }).blocks.flatMap(b => b.items);
    assert.ok(items.length && items.every(Boolean), `${c.id} ${l.id} (${l.title})`);
    n++;
  }
  assert.ok(n > 9000, `${n} lessons`);
});

test('A1–C1 writing and speaking path: every modern course gets a planned task with a checklist at each level', async () => {
  const X = await import('../js/core/exercises.js');
  const { WRITING_PATH, SPEAKING_PATH, LEVELS } = await import('../js/data/skill-path.js');
  for (const L of LEVELS) {
    assert.ok(WRITING_PATH.filter(t => t.level === L).length >= 10, `${L}: writing tasks`);
    assert.ok(SPEAKING_PATH.filter(t => t.level === L).length >= 10, `${L}: speaking tasks`);
  }
  assert.equal(new Set([...WRITING_PATH, ...SPEAKING_PATH].map(t => t.id)).size, WRITING_PATH.length + SPEAKING_PATH.length, 'task ids unique');
  const modern = Object.values(COURSES).filter(c => c.framework !== 'textual');
  assert.ok(modern.length >= 150, `${modern.length} modern courses`);
  for (const c of modern) for (let band = 1; band <= 5; band++) {
    const rnd = (() => { let x = band; return () => (x = (x * 9301 + 49297) % 233280) / 233280; })();
    const w = X.freeWriteExercise(c, band, rnd);
    assert.ok(w.prompt && w.rubric?.length >= 3 && w.rubricLabel, `${c.id} ${LEVELS[band - 1]}: writing task with checklist`);
    const s = X.talkExercise(c, band, { rnd });
    assert.ok(s.prompt && s.seconds >= 30 && s.rubric?.length >= 3, `${c.id} ${LEVELS[band - 1]}: speaking task with checklist`);
  }
});

test('writing and speaking path: done tasks are recorded and the next task is a new one', async () => {
  const X = await import('../js/core/exercises.js');
  const { WRITING_PATH } = await import('../js/data/skill-path.js');
  const { defaultState } = await import('../js/core/store.js');
  const c = COURSES.es, s = defaultState(); ensureCourse(s, 'es');
  const first = X.freeWriteExercise(c, 3, () => 0.99);
  assert.match(first.writingId, /^wp-b1-/);
  recordAnswer(s, first, { verdict: 'correct', self: 3 });
  assert.ok(s.courses.es.production[first.writingId], 'task recorded');
  for (let i = 0; i < 20; i++) {
    const next = X.freeWriteExercise(c, 3, Math.random, s.courses.es.production);
    if (next.writingId?.startsWith('wp-')) assert.notEqual(next.writingId, first.writingId, 'a done task is not offered again while others remain');
  }
  assert.ok(WRITING_PATH.some(t => t.id === first.writingId));
});

test('AI routing: on-device or own key, and a clear error without WebGPU', async () => {
  const { aiReady, askAI } = await import('../js/core/tutor.js');
  assert.equal(aiReady({ enabled: true, provider: 'local', localModel: 'Qwen2.5-7B-Instruct-q4f16_1-MLC' }), true);
  assert.equal(aiReady({ enabled: true, provider: 'claude', apiKey: '' }), false);
  assert.equal(aiReady({ enabled: false, provider: 'local', localModel: 'x' }), false);
  await assert.rejects(askAI({ enabled: true, provider: 'local', localModel: 'Qwen2.5-7B-Instruct-q4f16_1-MLC' }, { system: 's', messages: [{ role: 'user', content: 'hi' }] }), /WebGPU/);
});
