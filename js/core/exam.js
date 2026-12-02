// Independent level examinations (docs/MISSION.md §5): material the learner has NOT studied, drawn fresh from the
// course's real sentences and pattern units, one section per skill, scored per skill. The result is an internal
// estimate, clearly labelled: LanguageForge issues no accredited certificate.
import { cardId } from './learner.js';
import * as X from './exercises.js';
import { hash } from './exercises.js';

export const EXAM_PASS = 0.8;          // every skill section must reach this
export const EXAM_SIZE = { reading: 10, listening: 8, writing: 8, speaking: 4, grammar: 6 };
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

function seeded(str) { let h = hash(str).split('').reduce((a, c) => a + c.charCodeAt(0), 7); return () => { h = (h * 1664525 + 1013904223) % 4294967296; return h / 4294967296; }; }
const shuffle = (a, rnd) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/** Sentences of the level the learner has never seen: the reserved examination share first (never shown in any lesson), then anything not yet studied. */
export function unseenSentences(course, state, level) {
  const cards = state.cards || {};
  const pool = course.vocab.filter(v => v.sentence && v.en?.[0] && v.lvl === level && (v.reserved || !cards[cardId(course.id, 'v', v.id)]));
  return pool.sort((a, b) => (b.reserved ? 1 : 0) - (a.reserved ? 1 : 0));
}
/** Reserved sentences per level (examination material no lesson shows). */
export const reservedByLevel = course => Object.fromEntries(LEVELS.map(L => [L, course.vocab.filter(v => v.reserved && v.lvl === L).length]));
export const EXAM_MIN = 12;   // a paper needs at least this many unseen sentences; under 20 it is a short paper, labelled as such

/**
 * Build a level exam. `attempt` changes the random draw so a retake never repeats the previous paper.
 * Returns { level, sections: [{ skill, items }], note } or null when the course lacks unseen material for that level.
 */
export function buildExam(course, state, level, { attempt = 1, tts = false } = {}) {
  if (!LEVELS.includes(level)) return null;
  const rnd = seeded(`${course.id}|exam|${level}|${attempt}`);
  const reservedFirst = unseenSentences(course, state, level);
  const pool = [...shuffle(reservedFirst.filter(v => v.reserved), rnd), ...shuffle(reservedFirst.filter(v => !v.reserved), rnd)];
  if (pool.length < EXAM_MIN) return null;
  const short = pool.length < 20;
  const SZ = short ? { reading: 4, listening: 3, writing: 3, speaking: 2, grammar: 3 } : EXAM_SIZE;
  const card = { state: 'review', s: 30, d: 5, reps: 5, lapses: 0 };   // treat as known so the engine offers the full exercise range
  const take = (n, off) => pool.slice(off, off + n);
  const audioOk = v => !!X.audioUrlOf(v) || tts;
  const sections = [];
  const reading = take(SZ.reading, 0).map((v, i) => X.vocabExercise(course, v, card, { forceType: i % 2 ? 'recognize' : 'choose', rnd }));
  sections.push({ skill: 'reading', items: reading });
  const listenPool = pool.filter(audioOk).slice(0, SZ.listening);
  if (listenPool.length >= (short ? 2 : 4)) sections.push({ skill: 'listening', items: listenPool.map(v => X.vocabExercise(course, v, card, { forceType: 'listen', tts, rnd })) });
  sections.push({ skill: 'writing', items: take(SZ.writing, SZ.reading).map(v => X.vocabExercise(course, v, card, { forceType: 'recall', rnd })) });
  sections.push({ skill: 'speaking', items: take(SZ.speaking, SZ.reading + SZ.writing).map(v => X.speakingExercise(course, { t: v.t, en: v.en[0], alts: v.alts, audio: v.audio, tr: v.tr }, 'produce', { rnd })).filter(Boolean) });
  // reading comprehension in the language (Belebele passages not yet opened: the lesson-done record names them)
  const done = new Set(Object.keys(state.courses?.[course.id]?.lessonsDone || {}));
  const cps = (course.comprehension || []).filter(t => t.level === level && (t.reserved || !done.has(`${t.u}.read.${t.id}`)));
  const unseenPassages = [...shuffle(cps.filter(t => t.reserved), rnd), ...shuffle(cps.filter(t => !t.reserved), rnd)].slice(0, 2);
  if (unseenPassages.length) sections.push({ skill: 'comprehension', items: unseenPassages.flatMap(t => X.mcqComprehension(course, t, rnd)).slice(0, 8) });
  // grammar: cloze on unseen pattern-unit sentences of the level (the learner must supply a word the pattern depends on)
  const patt = pool.filter(v => String(v.cat || '').startsWith('patterns')).slice(0, SZ.grammar);
  const grammar = patt.map(v => X.vocabExercise(course, v, card, { forceType: 'cloze', rnd })).filter(e => e && e.type === 'cloze');
  if (grammar.length >= 3) sections.push({ skill: 'grammar', items: grammar });
  for (const s of sections) s.items = s.items.filter(Boolean).map(e => ({ ...e, exam: level, cardId: null }));   // exam answers never feed the review scheduler
  const reserved = pool.filter(v => v.reserved).length;
  return { level, sections, short, reserved, items: sections.flatMap(s => s.items), note: `Independent ${level} check on ${course.name} material you have not studied${reserved ? ` (${reserved} sentences reserved for examinations, never shown in lessons)` : ''}.${short ? ` Short paper: the course has only ${pool.length} unseen sentences at this level.` : ''} Pass mark ${Math.round(EXAM_PASS * 100)}% in every section. This is LanguageForge’s internal estimate, not an accredited certificate.` };
}

/** Score a finished exam from the runner's results [{ ex, ok, verdict }]. */
export function scoreExam(exam, results) {
  const good = r => r.ok ?? (r.verdict === 'correct' || r.verdict === 'close' || r.verdict === 'accent');
  const bySkill = {};
  for (const s of exam.sections) {
    const rs = results.filter(r => s.items.includes(r.ex || r.item));
    const n = s.items.length, c = rs.filter(good).length;
    bySkill[s.skill] = { correct: c, total: n, score: n ? c / n : 0, pass: n ? c / n >= EXAM_PASS : false };
  }
  const passed = Object.values(bySkill).length > 0 && Object.values(bySkill).every(x => x.pass);
  return { level: exam.level, bySkill, passed, when: Date.now() };
}

/** Record an exam result on the learner's course state. */
export function recordExam(state, courseId, result) {
  const cs = (state.courses[courseId] ||= {});
  (cs.exams ||= []).push(result);
  return cs.exams;
}
