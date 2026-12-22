// Independent level examinations (docs/MISSION.md §5): material the learner has NOT studied, drawn fresh from the
// course's real sentences and pattern units, one section per skill, scored per skill. The result is an internal
// estimate, clearly labelled: LanguageForge issues no accredited certificate.
import { cardId } from './learner.js';
import * as X from './exercises.js';
import { hash } from './exercises.js';
import { heldBackSituations } from '../data/culture.js';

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
/** Everything earlier papers of the course asked, at any level, papers left half-way included: asked again only when nothing else is left. */
export const usedInExams = (state, courseId) => new Set([...(state.courses?.[courseId]?.exams || []).flatMap(e => e.used || []), ...(state.courses?.[courseId]?.examSeen || [])]);
/** An answered question is used at once: the solution has been on screen, whether or not the paper is finished. */
export function noteExamAnswer(state, courseId, ex) { const cs = (state.courses[courseId] ||= {}); if (ex.examKey != null && !(cs.examSeen ||= []).includes(ex.examKey)) cs.examSeen.push(ex.examKey); }
/** Papers of 22 December 2026 (0.10.1231 and 0.10.1232) were all scored 0 by a fault of the app; they say nothing about the learner. */
export const voidPaper = e => !e.used && Object.values(e.bySkill || {}).every(x => !x.correct);
/** Reserved sentences per level (examination material no lesson shows). */
export const reservedByLevel = course => Object.fromEntries(LEVELS.map(L => [L, course.vocab.filter(v => v.reserved && v.lvl === L).length]));
export const EXAM_MIN = 12;   // a paper needs at least this many unseen sentences; under 20 it is a short paper, labelled as such
/** Recorded reserved sentences a level needs for an independent listening section (scripts/report/registry.mjs counts the same). */
export const LISTEN_MIN = 4;
export const LISTEN_LABEL = { recorded: 'recorded native audio', practice: 'synthesised speech — practice estimate, not an independent listening assessment', unreserved: 'native recordings of sentences not reserved for examinations — practice estimate, not an independent listening assessment' };
/** Reserved sentences of the level with a real recording (Tatoeba audio, FLEURS or OpenSLR clips): never shown in a lesson. */
export const recordedReserved = (course, level) => course.vocab.filter(v => v.sentence && v.reserved && v.lvl === level && !!X.audioUrlOf(v));

/**
 * Build a level exam. `attempt` changes the random draw so a retake never repeats the previous paper.
 * Returns { level, sections: [{ skill, items }], note } or null when the course lacks unseen material for that level.
 */
export function buildExam(course, state, level, { attempt = 1, tts = false } = {}) {
  if (!LEVELS.includes(level)) return null;
  const rnd = seeded(`${course.id}|exam|${level}|${attempt}`);
  const reservedFirst = unseenSentences(course, state, level), used = usedInExams(state, course.id);
  const newFirst = (list, was = v => used.has(v.id)) => [...list.filter(v => !was(v)), ...list.filter(was)], usedPassage = t => t.qs.some((_, i) => used.has(`${t.id}.${i}`));
  const pool = newFirst([...shuffle(reservedFirst.filter(v => v.reserved), rnd), ...shuffle(reservedFirst.filter(v => !v.reserved), rnd)]);
  if (pool.length < EXAM_MIN) return null;
  const short = pool.length < 20;
  const SZ = short ? { reading: 4, listening: 3, writing: 3, speaking: 2, grammar: 3 } : EXAM_SIZE;
  const card = { state: 'review', s: 30, d: 5, reps: 5, lapses: 0 };   // treat as known so the engine offers the full exercise range
  const audioOk = v => !!X.audioUrlOf(v) || tts;
  // Listening first, so that no sentence heard in the listening section is shown as text elsewhere in the paper.
  // Independent listening uses ONLY real recordings reserved for examinations (never in a lesson): choice items
  // (“which sentence did you hear?”) at every level, alternating with dictation from B1. Without enough of them the
  // section falls back to unseen sentences (device voice if needed) and is labelled a practice estimate.
  let listening = null;
  const recorded = newFirst(shuffle(recordedReserved(course, level), rnd));
  if (recorded.length >= LISTEN_MIN) {
    const sentences = course.vocab.filter(x => x.sentence && x.t);
    const listen = v => X.vocabExercise(course, v, card, { forceType: 'listen', rnd });
    const dictation = v => { const d = listen(v); return d && { ...d, type: 'dictation', instruction: 'Dictation: type exactly what you hear' }; };
    const choice = v => {
      const d = listen(v); if (!d) return null;
      const others = X.pickDistractors(sentences, v, rnd, 3, { text: x => x.t, tiers: [x => x.lvl === v.lvl && !!x.audio, x => x.lvl === v.lvl] });
      if (others.length < 3) return dictation(v);
      return { ...d, type: 'listenchoice', input: 'choice', instruction: 'Listen: which sentence did you hear?', choices: shuffle([v.t, ...others.map(x => x.t)], rnd), choicesTl: true, answer: [v.t], mode: 'target', hint: null };
    };
    const upper = LEVELS.indexOf(level) >= LEVELS.indexOf('B1');
    const vs = recorded.slice(0, Math.max(SZ.listening, LISTEN_MIN));
    listening = { skill: 'listening', source: 'recorded', independent: true, label: LISTEN_LABEL.recorded, vs, items: vs.map((v, i) => (upper && i % 2 ? dictation(v) : choice(v))) };
  } else {
    const vs = pool.filter(audioOk).slice(0, SZ.listening);
    const native = vs.every(v => !!X.audioUrlOf(v));
    if (vs.length >= (short ? 2 : 4)) listening = { skill: 'listening', source: native ? 'unreserved' : 'tts', independent: false, label: native ? LISTEN_LABEL.unreserved : LISTEN_LABEL.practice, vs, items: vs.map(v => X.vocabExercise(course, v, card, { forceType: 'listen', tts, rnd })) };
  }
  const heard = new Set(listening?.vs || []);
  const rest = pool.filter(v => !heard.has(v));
  const take = (n, off) => rest.slice(off, off + n);
  const sections = [];
  const reading = take(SZ.reading, 0).map((v, i) => X.vocabExercise(course, v, card, { forceType: i % 2 ? 'recognize' : 'choose', rnd }));
  sections.push({ skill: 'reading', items: reading });
  if (listening) { const { vs, ...s } = listening; sections.push(s); }
  sections.push({ skill: 'writing', items: take(SZ.writing, SZ.reading).map(v => X.vocabExercise(course, v, card, { forceType: 'recall', rnd })) });
  sections.push({ skill: 'speaking', items: take(SZ.speaking, SZ.reading + SZ.writing).map(v => { const e = X.speakingExercise(course, { t: v.t, en: v.en[0], alts: v.alts, audio: v.audio, tr: v.tr }, 'produce', { rnd }); return e && { ...e, examKey: v.id }; }).filter(Boolean) });
  // reading comprehension in the language (Belebele passages not yet opened: the lesson-done record names them)
  const done = new Set(Object.keys(state.courses?.[course.id]?.lessonsDone || {}));
  const cpsAll = (course.comprehension || []).filter(t => t.level === level && (t.reserved || !done.has(`${t.u}.read.${t.id}`)));
  const cps = cpsAll.filter(t => !t.audio);
  // listening comprehension: recorded passages held back for the examination first (native readers, never in a lesson)
  const lps = cpsAll.filter(t => t.audio), heardPs = newFirst([...shuffle(lps.filter(t => t.reserved), rnd), ...shuffle(lps.filter(t => !t.reserved), rnd)], usedPassage).slice(0, 2);
  if (heardPs.length) sections.push({ skill: 'listening comprehension', ...(heardPs.every(t => t.reserved) ? {} : { independent: false, label: 'recorded passages not all reserved for examinations' }), items: heardPs.flatMap(t => X.mcqComprehension(course, t, rnd)).slice(0, 6) });
  const unseenPassages = newFirst([...shuffle(cps.filter(t => t.reserved), rnd), ...shuffle(cps.filter(t => !t.reserved), rnd)], usedPassage).slice(0, 2);
  if (unseenPassages.length) sections.push({ skill: 'comprehension', items: unseenPassages.flatMap(t => X.mcqComprehension(course, t, rnd)).slice(0, 8) });
  // grammar: cloze on unseen pattern-unit sentences of the level (the learner must supply a word the pattern depends on)
  const patt = rest.filter(v => String(v.cat || '').startsWith('patterns')).slice(0, SZ.grammar);
  const grammar = patt.map(v => X.vocabExercise(course, v, card, { forceType: 'cloze', rnd })).filter(e => e && e.type === 'cloze');
  if (grammar.length >= 3) sections.push({ skill: 'grammar', items: grammar });
  // pronunciation: held-back stress-placement items of the level's Pronunciation unit (js/data/prosody.js; never in lessons)
  const stress = course.units.filter(u => u.level === level && Array.isArray(u.assess)).flatMap(u => u.assess).slice(0, 6);
  if (stress.length >= 3) sections.push({ skill: 'pronunciation', items: stress.map(d => ({ courseId: course.id, type: 'grammar', skill: 'pronunciation', level: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(level) + 1,
    input: 'text', prompt: d.p, promptTl: true, instruction: 'Word stress', answer: d.a, mode: 'target', explain: d.x })) });
  // culture and register: held-back situation tasks (js/data/culture.js), answered in the language and self-scored against
  // the task's observable criteria, with the source quoted afterwards: production, not multiple choice
  for (const kind of ['culture', 'register']) {
    const sits = heldBackSituations(course, level).filter(w => w.culture === kind);
    if (sits.length) sections.push({ skill: kind, selfScored: true, items: sits.map(w => ({ courseId: course.id, type: 'freewrite', skill: kind, level: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(level) + 1, input: 'long',
      prompt: w.prompt, sub: 'Answer as you would in the situation (in the language), then explain your choice in a sentence.', instruction: `Write in ${course.name}`, targets: [], mode: 'open', answer: [],
      rubric: w.criteria, rubricLabel: `${level} situation checklist`, model: w.model || null, explain: w.quote ? `Source: “${w.quote}”` : w.explain, situation: w.id })) });
  }
  let examNo = 0;
  for (const s of sections) s.items = s.items.filter(Boolean).map(e => { const examKey = e.examKey ?? e.item?.id ?? e.belebele ?? null; return { ...e, exam: level, cardId: null, examNo: ++examNo, examKey, again: used.has(examKey) }; });   // exam answers never feed the review scheduler
  const reserved = pool.filter(v => v.reserved).length;
  const ls = sections.find(s => s.skill === 'listening');
  const fleurs = ls?.items.some(e => e.item?.bandBy === 'length' || String(e.item?.audio?.[0] || '').startsWith('data/audio/fleurs/'));
  const listenNote = !ls ? ' No listening section: the course has too few recordings at this level.'
    : ` Listening: ${ls.label}.${fleurs ? ' Some clips are FLEURS recordings (CC BY 4.0) of FLORES-200 sentences from Wikinews, Wikijunior and Wikivoyage; that source is not graded, so its examination clips are placed at B2 or C1 by sentence length, an estimate.' : ''}`;
  return { level, sections, short, reserved, listening: ls ? { source: ls.source, independent: ls.independent, label: ls.label } : null, items: sections.flatMap(s => s.items), note: `Independent ${level} check on ${course.name} material you have not studied${reserved ? ` (${reserved} sentences reserved for examinations, never shown in lessons)` : ''}.${short ? ` Short paper: the course has only ${pool.length} unseen sentences at this level.` : ''}${listenNote} Pass mark ${Math.round(EXAM_PASS * 100)}% in every section. This is LanguageForge’s internal estimate, not an accredited certificate.` };
}

/** Score a finished exam from the runner's results [{ ex, ok, verdict }]. Questions are matched by number, because the runner may hold copies.
 * A section with questions left out (listening or speaking paused) is `incomplete`: neither passed nor failed. */
export function scoreExam(exam, results) {
  const good = r => r.ok ?? (r.verdict === 'correct' || r.verdict === 'close' || r.verdict === 'accent');
  const bySkill = {};
  for (const s of exam.sections) {
    const nos = new Set(s.items.map(e => e.examNo)), rs = results.filter(r => nos.has((r.ex || r.item).examNo));
    const n = s.items.length, c = rs.filter(good).length, fresh = s.items.filter(e => !e.again), freshNos = new Set(fresh.map(e => e.examNo)), incomplete = rs.length < n;
    bySkill[s.skill] = { correct: c, total: n, score: n ? c / n : 0, pass: n && !incomplete ? c / n >= EXAM_PASS : false, ...(incomplete ? { incomplete: true } : {}), fresh: { total: fresh.length, correct: rs.filter(r => good(r) && freshNos.has((r.ex || r.item).examNo)).length }, ...(s.independent === false ? { independent: false, label: s.label } : {}), ...(s.selfScored ? { selfScored: true } : {}) };
  }
  const passed = Object.values(bySkill).length > 0 && Object.values(bySkill).every(x => x.pass);
  return { level: exam.level, bySkill, passed, when: Date.now(), used: [...new Set(exam.items.map(e => e.examKey).filter(k => k != null))] };
}

/** Record an exam result on the learner's course state. */
export function recordExam(state, courseId, result) {
  const cs = (state.courses[courseId] ||= {});
  (cs.exams ||= []).push(result);
  if (cs.examSeen) { const used = new Set(result.used); cs.examSeen = cs.examSeen.filter(k => !used.has(k)); }   // now kept with the paper
  return cs.exams;
}
