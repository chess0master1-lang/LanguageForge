// The one thing to do next, with its reason; and the memory check: words not seen for 7, 30 or 90 days, tested without help.
import * as X from './exercises.js';
import { mistakeStats } from './mistakes.js';
import { nextLesson } from './lessons.js';
import { dueCards } from './session.js';
import { SKILL_LABEL } from './learner.js';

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

/** { title, why, href }: what helps most now. Memory first, then what is broken, then what lags behind, then the course. */
export function nextStep(state, course, now = Date.now()) {
  const id = course.id, cs = state.courses[id] || {}, due = dueCards(state, id).length, wrong = mistakeStats(state, id).due;
  if (due >= 20) return { title: `Review ${due} words and sentences`, why: 'They are about to fade. Reviewing them now costs less than learning them again.', href: `#/lesson/${id}/review` };
  const days = memoryCheckDue(state, course, now);
  if (days) return { title: `Memory check: ${days} days later`, why: `These are words you have not seen for at least ${days} days. The result shows what has really stayed.`, href: `#/lesson/${id}/memory` };
  if (wrong >= 5) return { title: `Fix ${wrong} mistakes`, why: 'You missed these before. They stay on your list until you get each one right three times.', href: `#/lesson/${id}/mistakes` };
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
