// Weekly progress report and personal recommendations, computed only from what the learner actually did on this
// device (answer log, study days, lessons, cards, mistake notebook). No comparisons with other people.
import { proofDue } from './proof.js';
import { dayKey } from '../lib/dom.js';
import { retentionStats, overall, weakest, SKILL_LABEL } from './learner.js';
import { masteryStage } from './fsrs.js';
import { courseProgress, lessonsDone, nextLesson, orderedUnits, unitLessons, skippedUnits } from './lessons.js';
import { mistakeStats } from './mistakes.js';

const DAY = 864e5;
const LEVELS = ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const KIND_FOR_SKILL = { listening: 'listen', speaking: 'speak', writing: 'write', reading: 'read', vocabulary: 'words', grammar: 'grammar', pronunciation: 'speak' };

function span(state, courseId, from, to) {
  const log = state.log.filter(e => e.c === courseId && e.t >= from && e.t < to);
  let minutes = 0, days = 0;
  for (let t = from; t < to; t += DAY) { const d = state.days[dayKey(new Date(t))]; const m = d?.courses?.[courseId] || 0; minutes += m; if (m > 0 || log.some(e => dayKey(new Date(e.t)) === dayKey(new Date(t)))) days++; }
  const bySkill = {};
  for (const e of log) { if (!e.skill) continue; const s = bySkill[e.skill] || (bySkill[e.skill] = { n: 0, ok: 0 }); s.n++; s.ok += e.ok; }
  const cats = {};
  for (const e of log) if (!e.ok && e.cat) cats[e.cat] = (cats[e.cat] || 0) + 1;
  return { items: log.length, correct: log.filter(e => e.ok).length, accuracy: log.length ? log.filter(e => e.ok).length / log.length : null, minutes, days, bySkill, cats };
}

/** This week (last 7 days) against the week before, plus totals and the next milestone. */
export function weeklyReport(state, course, now = Date.now()) {
  const id = course.id;
  const cs = state.courses[id] || {};
  const thisW = span(state, id, now - 7 * DAY, now + 1), lastW = span(state, id, now - 14 * DAY, now - 7 * DAY);
  const done = lessonsDone(state, id);
  const lessonsThisWeek = Object.values(done).filter(x => x.t >= now - 7 * DAY).length;
  const cards = Object.values(state.cards).filter(c => c.courseId === id);
  const learned = cards.filter(c => c.state === 'review').length;
  const strong = cards.filter(c => masteryStage(c) >= 3).length;
  const firstSeen = new Map();
  for (const e of state.log) if (e.c === id && e.card && !firstSeen.has(e.card)) firstSeen.set(e.card, e.t);
  const newThisWeek = [...firstSeen.values()].filter(t => t >= now - 7 * DAY).length;
  const prog = courseProgress(state, course);
  const ms = mistakeStats(state, id, now);
  const fixedThisWeek = (cs.mistakesFixed?.recent || []).filter(x => x.t >= now - 7 * DAY).length;
  const o = cs.skills ? overall(cs.skills, course.framework) : null;
  // Next milestone: the end of the current section, and how long it takes at this week's pace.
  const next = prog.next;
  let milestone = null;
  if (next) {
    const sec = prog.sections.find(s => s.lessonsDone < s.lessons && s.name);
    if (sec) {
      const left = sec.lessons - sec.lessonsDone;
      const pace = lessonsThisWeek / 7;
      milestone = { name: sec.name, lessonsLeft: left, days: pace > 0 ? Math.ceil(left / pace) : null };
    }
  }
  const trend = (a, b) => (a == null || b == null ? null : Math.round((a - b) * 100));
  return {
    week: thisW, lastWeek: lastW,
    accuracyChange: trend(thisW.accuracy, lastW.accuracy),
    minutesChange: Math.round(thisW.minutes - lastW.minutes),
    lessonsThisWeek, lessonsDone: prog.lessonsDone, lessons: prog.lessons, unitsDone: prog.unitsDone, units: prog.units,
    learned, strong, newThisWeek, retention: retentionStats(state, id, now),
    mistakes: { open: ms.open, due: ms.due, fixedThisWeek, fixed: ms.fixed, top: ms.byCategory.slice(0, 3) },
    level: o ? { est: o.est, label: LEVELS[Math.max(0, Math.min(6, Math.round(o.est)))] } : null,
    weakest: cs.skills ? weakest(cs.skills).map(k => ({ skill: k, label: SKILL_LABEL[k] })) : [],
    milestone,
  };
}

/** Plain-language summary lines for the report. */
export function reportLines(r) {
  const L = [];
  const w = r.week;
  L.push(w.items ? `This week: ${Math.round(w.minutes)} min on ${w.days} day${w.days === 1 ? '' : 's'}, ${w.items} answers, ${Math.round((w.accuracy || 0) * 100)}% correct${r.accuracyChange != null ? ` (${r.accuracyChange >= 0 ? '+' : ''}${r.accuracyChange} points on last week)` : ''}.` : 'No practice in the last 7 days yet.');
  if (r.lessonsThisWeek) L.push(`${r.lessonsThisWeek} lesson${r.lessonsThisWeek > 1 ? 's' : ''} done this week; ${r.lessonsDone.toLocaleString()} of ${r.lessons.toLocaleString()} in the course, ${r.unitsDone} unit${r.unitsDone === 1 ? '' : 's'} complete.`);
  L.push(`${r.learned.toLocaleString()} items in long-term review, ${r.strong.toLocaleString()} of them strong.${r.retention.n ? ` Predicted recall today: ${Math.round(r.retention.now * 100)}%.` : ''}`);
  if (r.mistakes.open || r.mistakes.fixedThisWeek) L.push(`Mistake notebook: ${r.mistakes.fixedThisWeek} fixed this week, ${r.mistakes.open} still open${r.mistakes.top.length ? ` (mostly ${r.mistakes.top.map(x => x.label).join(', ')})` : ''}.`);
  const weakSkills = Object.entries(w.bySkill).filter(([, s]) => s.n >= 8).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
  if (weakSkills.length) L.push(`Weakest this week: ${SKILL_LABEL[weakSkills[0][0]] || weakSkills[0][0]} (${Math.round((weakSkills[0][1].ok / weakSkills[0][1].n) * 100)}% correct).`);
  if (r.milestone) L.push(`Next milestone: finish ${r.milestone.name} (${r.milestone.lessonsLeft} lessons left${r.milestone.days ? `, about ${r.milestone.days} days at this week’s pace` : ''}).`);
  return L;
}

/**
 * Up to four suggestions for what to do next, each { href, label, why }: the next lesson on the path, a failed unit
 * test to retake, due mistakes, and a lesson aimed at the weakest skill in the current unit.
 */
/** Up to four things to do next, each with its reason. */
export function recommendations(state, course, now = Date.now()) {
  const id = course.id;
  const out = [];
  const done = lessonsDone(state, id);
  const next = nextLesson(state, course);
  if (next) out.push({ href: `#/lesson/${id}/U${next.id}`, label: next.title, why: 'Next lesson on your path.' });
  const paper = proofDue(state, course, now); if (paper) out.push({ href: paper.href, label: paper.title, why: paper.why });
  const failed = Object.entries(done).filter(([lid, x]) => /\.test$/.test(lid) && (x.best || 0) < 0.8).sort((a, b) => b[1].t - a[1].t)[0];
  if (failed) out.push({ href: `#/lesson/${id}/U${failed[0]}`, label: `Retake unit test (best ${Math.round((failed[1].best || 0) * 100)}%)`, why: 'Score 80% to complete the unit.' });
  const ms = mistakeStats(state, id, now);
  if (ms.due) out.push({ href: `#/lesson/${id}/mistakes`, label: `Fix ${ms.due} mistake${ms.due > 1 ? 's' : ''}`, why: 'Items you got wrong come back until they stick.' });
  const cs = state.courses[id];
  const weak = cs?.skills ? weakest(cs.skills) : [];
  const unitN = next?.unit;
  if (unitN != null && weak.length) {
    const order = orderedUnits(course);
    const i = order.findIndex(u => u.n === unitN);
    const skipped = skippedUnits(state, course);
    for (const u of order.slice(Math.max(0, i - 2), i + 1).reverse()) {
      if (skipped.has(u.n)) continue;
      const kind = KIND_FOR_SKILL[weak[0]];
      const l = kind && unitLessons(course, u).find(x => x.kind === kind && x.id !== next.id && (!done[x.id] || (done[x.id].best || 0) < 0.8));
      if (l) { out.push({ href: `#/lesson/${id}/U${l.id}`, label: `${l.title} · ${u.title}`, why: `Aimed at your weakest skill: ${SKILL_LABEL[weak[0]].toLowerCase()}.` }); break; }
    }
  }
  return out.slice(0, 4);
}

/**
 * Personal pace: how many new items a daily lesson should bring in, from recent accuracy. Struggling (under 70%
 * correct over the last 3 days) halves new material; doing very well (over 90%) adds a third.
 */
export function paceFactor(state, courseId, now = Date.now()) {
  const log = state.log.filter(e => e.c === courseId && e.t >= now - 3 * DAY);
  if (log.length < 30) return 1;
  const acc = log.filter(e => e.ok).length / log.length;
  return acc < 0.7 ? 0.5 : acc > 0.9 ? 1.33 : 1;
}
