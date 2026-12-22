// What the learner has shown, kept apart from what the app estimates (docs/MISSION.md: a level only from unseen, delayed,
// per-skill assessment). The estimate moves with every answer; this changes only through examination papers and oral
// examinations. A skill holds a level after two passes on fresh material at least a week apart, with no fail since.
import { unseenSentences, recordedReserved, usedInExams, askedBefore, onceEach, voidPaper, EXAM_PASS, EXAM_MIN, LISTEN_MIN } from './exam.js';
import { ORAL_MINUTES } from '../data/oral.js';

const DAY = 86400000;
export const PROOF_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const PROOF_GAP = 7;     // days between the first and the last pass
export const PROOF_ITEMS = 12;  // fresh questions the passes must add up to
export const PROOF_SKILLS = { reading: ['reading', 'comprehension'], listening: ['listening', 'listening comprehension'], writing: ['writing'], speaking: null };
/** What each line rests on, so that nobody reads more into it. */
export const PROOF_BASIS = { reading: 'unseen sentences and passages', listening: 'recordings kept for examinations', writing: 'single sentences written from their meaning', speaking: 'an oral examination held by a person' };

/** Every usable result for a skill at a level, oldest first: [{ t, ok, n }]. n counts only questions never used in an earlier paper. */
function evidence(cs, skill, level) {
  if (skill === 'speaking') return (cs?.orals || []).filter(o => o.level === level).map(o => ({ t: o.t, ok: !!o.passed, n: PROOF_ITEMS })).sort((a, b) => a.t - b.t);
  return (cs?.exams || []).filter(e => e.level === level && !voidPaper(e)).map(e => {
    if (PROOF_SKILLS[skill].some(k => e.bySkill?.[k]?.incomplete)) return { n: 0 };   // left out, not failed
    const parts = PROOF_SKILLS[skill].map(k => e.bySkill?.[k]).filter(x => x && x.total && x.independent !== false && !x.selfScored);
    const n = parts.reduce((a, x) => a + (x.fresh ? x.fresh.total : x.total), 0), k = parts.reduce((a, x) => a + (x.fresh ? x.fresh.correct : x.correct), 0);
    return { t: e.when, n, ok: n > 0 && k / n >= EXAM_PASS && parts.every(x => x.pass) };
  }).filter(x => x.n > 0).sort((a, b) => a.t - b.t);
}

/** { state: 'held' | 'once' | 'failed' | 'none', first?, last? } for one skill at one level. */
export function proofAt(state, courseId, skill, level) {
  const ev = evidence(state.courses[courseId], skill, level); if (!ev.length) return { state: 'none' };
  const run = ev.slice(ev.findLastIndex(x => !x.ok) + 1); if (!run.length) return { state: 'failed', last: ev.at(-1).t };
  const first = run[0].t, last = run.at(-1).t, held = last - first >= PROOF_GAP * DAY && run.reduce((a, x) => a + x.n, 0) >= PROOF_ITEMS;
  return { state: held ? 'held' : 'once', first, last, n: run.reduce((a, x) => a + x.n, 0) };
}

/** Per skill the highest level held and the highest level passed so far without being held; `overall` is the lowest of the four, or null. */
export function proven(state, course) {
  const skills = {};
  for (const k of Object.keys(PROOF_SKILLS)) {
    const at = PROOF_LEVELS.map(L => [L, proofAt(state, course.id, k, L)]), held = at.findLast(([, p]) => p.state === 'held'), once = at.findLast(([, p]) => p.state === 'once');
    const ahead = once && (!held || PROOF_LEVELS.indexOf(once[0]) > PROOF_LEVELS.indexOf(held[0])) ? once : null;
    skills[k] = { held: held?.[0] || null, once: ahead?.[0] || null, since: held?.[1].last || null, again: ahead ? ahead[1].first + PROOF_GAP * DAY : null, stuck: !!ahead && !confirmable(state, course, k, ahead[0]) };
  }
  const lv = Object.values(skills).map(x => PROOF_LEVELS.indexOf(x.held));
  return { skills, overall: lv.every(i => i >= 0) ? PROOF_LEVELS[Math.min(...lv)] : null, any: Object.values(skills).some(x => x.held || x.once) };
}

/** One sentence for the course map and the tutor. */
export function provenText(state, course) {
  const p = proven(state, course).skills, say = f => Object.entries(p).filter(([, x]) => x[f] && !(f === 'once' && x.stuck)).map(([k, x]) => `${k} ${x[f]}`).join(', '), held = say('held'), once = say('once'), stuck = Object.entries(p).filter(([, x]) => x.stuck).map(([k, x]) => `${k} ${x.once}`).join(', ');
  return [held && `Shown on unseen material, twice at least a week apart: ${held}.`, once && `Passed so far, still to be confirmed: ${once}.`, stuck && `Passed once, but this course has too few questions left to confirm it: ${stuck}.`].filter(Boolean).join(' ') || 'Nothing shown yet: levels elsewhere in the app are estimates from your exercises.';
}

/** Has the course enough questions left, never asked in a paper, for this skill to be held at this level? Speaking needs a person instead. */
export function confirmable(state, course, skill, level) {
  if (skill === 'speaking') return !!ORAL_MINUTES[level];
  const used = usedInExams(state, course.id);
  const fresh = list => onceEach(list).filter(v => !asked(v)).length, asked = askedBefore(course, used);
  if (skill !== 'listening') return fresh(unseenSentences(course, state, level)) >= EXAM_MIN;
  const all = recordedReserved(course, level, state), clips = all.length >= LISTEN_MIN ? fresh(all) : 0;
  const passages = (course.comprehension || []).filter(t => t.level === level && t.audio && t.reserved).flatMap(t => t.qs.map((_, i) => `${t.id}.${i}`)).filter(k => !used.has(k)).length;
  return clips + passages > 0 && (proofAt(state, course.id, skill, level).n || 0) + clips + passages >= PROOF_ITEMS;
}

/** The paper worth taking now, or null: { title, why, href, level }. First the confirmation of a pass, then a level the estimate already claims. */
export function proofDue(state, course, now = Date.now()) {
  const cs = state.courses[course.id]; if (!cs || course.framework === 'textual') return null;
  const lastPaper = L => Math.max(0, ...(cs.exams || []).filter(e => e.level === L && !voidPaper(e)).map(e => e.when)), href = L => `#/exam/${course.id}/${L}`;
  const room = L => confirmable(state, course, 'reading', L);
  const paper = Object.keys(PROOF_SKILLS).filter(k => k !== 'speaking');
  const now0 = proven(state, course).skills, and = xs => xs.join(', ').replace(/, ([^,]*)$/, ' and $1');
  for (const L of [...PROOF_LEVELS].reverse()) {
    if (now - lastPaper(L) < PROOF_GAP * DAY) continue;
    const open = paper.filter(k => now0[k].once === L && !now0[k].stuck);
    if (open.length && room(L)) return { level: L, href: href(L), title: `Second ${L} paper`, why: `You passed ${and(open)} at ${L} once. Passing again on other questions, a week or more later, shows that it stayed.` };
  }
  const sk = paper.map(k => cs.skills?.[k]); if (sk.some(x => !x || x.n < 20)) return null;
  const L = PROOF_LEVELS[Math.min(4, Math.floor(Math.min(...sk.map(x => x.est))) - 1)]; if (!L || now - lastPaper(L) < 14 * DAY || !room(L)) return null;
  const p = now0, at = x => PROOF_LEVELS.indexOf(x);
  if (paper.every(k => Math.max(at(p[k].held), at(p[k].once)) >= at(L) || !confirmable(state, course, k, L))) return null;
  return { level: L, href: href(L), title: `${L} examination paper`, why: `Your exercises suggest about ${L}. That is an estimate; this paper checks it with sentences you have never seen.` };
}
