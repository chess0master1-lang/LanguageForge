// The one thing to do next, with its reason; and the memory check: words not seen for 7, 30 or 90 days, tested without help.
import { proofDue, provenText } from './proof.js';
import * as X from './exercises.js';
import { mistakeStats, ERROR_LABEL } from './mistakes.js';
import { nextLesson } from './lessons.js';
import { dueCards } from './session.js';
import { SKILL_LABEL } from './learner.js';
import { goalsOf, goalNames, goalFirst, fitsGoal } from './goals.js';
import { TALK_LEVELS } from './talk.js';

const DAY = 864e5;
export const GAPS = [90, 30, 7];
export const CHECK = { min: 10, max: 15 };

/** Words answered before and left alone for at least `days` days. Seeing a word again would make the check meaningless. */
const resting = (state, course, days, now) => Object.entries(state.cards)
  .filter(([, c]) => c.courseId === course.id && c.kind === 'v' && c.reps > 0 && c.last && now - c.last >= days * DAY)
  .map(([id, c]) => ({ id, c, v: course.byVocabId[c.ref] })).filter(x => x.v && !x.v.reserved);

/** The longest gap that can be checked now, or null. One gap is checked again only after that many days. */
export function memoryCheckDue(state, course, now = Date.now()) {
  const past = state.courses[course.id]?.retention || [];
  return GAPS.find(d => !past.some(r => r.days === d && now - r.t < d * DAY) && resting(state, course, d, now).length >= CHECK.min) || null;
}

export function memoryCheck(state, course, { now = Date.now(), rnd = Math.random, tts = false } = {}) {
  const days = memoryCheckDue(state, course, now); if (!days) return null;
  const items = resting(state, course, days, now).map(x => [rnd(), x]).sort((a, b) => a[0] - b[0]).slice(0, CHECK.max)
    .map(([, x], i) => X.vocabExercise(course, x.v, x.c, { rnd, tts, forceType: x.v.sentence ? 'order' : (tts || x.v.audio) && i % 3 === 2 ? 'listen' : 'recall' }))
    .filter(Boolean).map(e => ({ ...e, hint: null, test: true }));
  return items.length < CHECK.min ? null : { days, items };
}

export function saveMemoryCheck(state, courseId, days, correct, n, now = Date.now()) {
  const cs = state.courses[courseId]; (cs.retention = cs.retention || []).push({ t: now, days, k: correct, n });
}

const PRACTICE = { listening: 'dictation', grammar: 'grammar', vocabulary: 'recall', writing: 'translate', reading: 'comprehension', script: 'letter' };

/** A conversation to hold now: none for three days, at least three lessons done, at or just below the level of the course; the learner's goals first. */
export function talkDue(state, course, now = Date.now()) {
  const id = course.id, held = (state.conversations || []).filter(c => c.courseId === id), nl = nextLesson(state, course);
  if (!course.talk?.levels || !nl || Object.keys(state.courses[id]?.lessonsDone || {}).length < 3 || held.some(c => now - c.t < 3 * DAY)) return null;
  const done = new Set(held.map(c => c.scenario)), goals = goalsOf(state.courses[id]), top = Math.max(0, TALK_LEVELS.indexOf(course.units.find(u => u.n === nl.unit)?.level));
  const all = TALK_LEVELS.slice(0, top + 1).reverse().flatMap(L => (course.talk.levels[L]?.talks || []).map((t, i) => ({ t, L, i }))).filter(x => !done.has(x.t.title));
  const x = goalFirst(goals, all, y => y.t)[0]; if (!x) return null;
  const last = held.length ? Math.floor((now - Math.max(...held.map(c => c.t))) / DAY) : 0;
  return { title: `Conversation: ${x.t.title}`, why: `${last ? `You have not had a conversation for ${last} days.` : 'You know enough for a first conversation.'}${fitsGoal(goals, x.t) ? ` This one fits your goal: ${goalNames(goals)}.` : ' Your partner reacts to what you say.'}`, href: `#/talk/${id}/${x.L}-${x.i}` };
}

/** { title, why, href }: what helps most now. Memory first, then what is broken, then what lags behind, then the course. */
export function nextStep(state, course, now = Date.now()) {
  const id = course.id, cs = state.courses[id] || {}, due = dueCards(state, id).length, wrong = mistakeStats(state, id).due;
  if (due >= 20) return { title: `Review ${due} words and sentences`, why: 'They are about to fade. Reviewing them now costs less than learning them again.', href: `#/lesson/${id}/review` };
  const days = memoryCheckDue(state, course, now);
  if (days) return { title: `Memory check: ${days} days later`, why: `These are words you have not seen for at least ${days} days. The result shows what has really stayed.`, href: `#/lesson/${id}/memory` };
  if (wrong >= 5) return { title: `Fix ${wrong} mistakes`, why: 'You missed these before. They stay on your list until you get each one right three times.', href: `#/lesson/${id}/mistakes` };
  const talk = talkDue(state, course, now); if (talk) return talk;
  const sk = Object.entries(cs.skills || {}).filter(([, s]) => s.n >= 12);
  if (sk.length >= 3) {
    const mean = sk.reduce((a, [, s]) => a + s.est, 0) / sk.length, [k, low] = sk.sort((a, b) => a[1].est - b[1].est)[0];
    const today = state.log.some(l => l.c === id && l.skill === k && now - l.t < 0.75 * DAY);
    const href = k === 'speaking' ? `#/speaking/${id}` : k === 'pronunciation' ? `#/pronunciation/${id}` : PRACTICE[k] ? `#/practice/${id}/${PRACTICE[k]}` : null;
    if (href && !today && mean - low.est >= 0.6) return { title: `Practise ${SKILL_LABEL[k].toLowerCase()}`, why: `It is behind your other skills, judging by your last ${low.n} answers.`, href };
  }
  const nl = nextLesson(state, course);
  if (nl) return { title: nl.title, why: due ? `The next lesson of your course. ${due} due review${due === 1 ? '' : 's'} can wait until after it.` : 'The next lesson of your course. Nothing older needs attention first.', href: `#/lesson/${id}/U${nl.id}` };
  return { title: 'Today’s lesson', why: 'A mix of review, listening and speaking made from what you know.', href: `#/lesson/${id}` };
}

/** What the app knows about this learner, in plain sentences, for the tutor to answer without a model: [{ text, href? }]. */
export function learnerFacts(state, course, now = Date.now()) {
  const id = course.id, cs = state.courses[id]; if (!cs) return [];
  const out = [], step = nextStep(state, course, now), ms = mistakeStats(state, id), sk = Object.entries(cs.skills || {}).filter(([, s]) => s.n >= 8).sort((a, b) => a[1].est - b[1].est);
  out.push({ text: `Best next step: ${step.title}. ${step.why}`, href: step.href });
  if (sk.length >= 2) out.push({ text: `Weakest skill so far: ${SKILL_LABEL[sk[0][0]].toLowerCase()}. Strongest: ${SKILL_LABEL[sk.at(-1)[0]].toLowerCase()}.` });
  const kinds = {}; for (const m of Object.values(cs.mistakes || {})) if (m.cat && !m.fixed) kinds[m.cat] = (kinds[m.cat] || 0) + 1;
  const top = Object.entries(kinds).sort((a, b) => b[1] - a[1])[0];
  if (ms.open) out.push({ text: `${ms.open} open mistake${ms.open === 1 ? '' : 's'}${top && top[1] >= 2 ? `, most often: ${ERROR_LABEL[top[0]] || top[0]}` : ''}.`, href: `#/lesson/${id}/mistakes` });
  const due = dueCards(state, id, now).length; if (due) out.push({ text: `${due} review${due === 1 ? '' : 's'} due.`, href: `#/lesson/${id}/review` });
  if (course.framework !== 'textual') { out.push({ text: provenText(state, course), href: `#/analytics/${course.id}` }); const paper = proofDue(state, course, now); if (paper) out.push({ text: `${paper.title}: ${paper.why}`, href: paper.href }); }
  const checks = cs.retention || []; if (checks.length) { const r = checks.at(-1); out.push({ text: `Last memory check: ${r.k} of ${r.n} words stayed for ${r.days} days.` }); }
  return out;
}
