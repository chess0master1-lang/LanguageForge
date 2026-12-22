// Mistake notebook. Every item answered wrongly is written down with what the learner gave and what was expected.
// It keeps coming back — in every daily lesson, every unit review and the “Your mistakes” practice — until it has
// been answered correctly MASTER_STREAK times in a row on at least MASTER_DAYS different days. A new miss resets it.
import { dayKey } from '../lib/dom.js';
import { exerciseForCard, outOfCourse } from './session.js';
import { COURSES } from '../data/courses/registry.js';
import * as X from './exercises.js';

export const MASTER_STREAK = 3;
export const MASTER_DAYS = 2;
const KEEP = 400;
export const ERROR_LABEL = { inflection: 'word ending', article: 'article or gender', order: 'word order', missing: 'missing word', extra: 'extra word', word: 'wrong word', typo: 'spelling', accent: 'accent or diacritic', negation: 'negation', meaning: 'meaning', paraphrase: 'close paraphrase' };

const short = (x, n = 120) => (x == null ? null : String(Array.isArray(x) ? x[0] : x).slice(0, n));

/**
 * Called by recordAnswer for every answer to an exercise that has a card. `ok` is a fully correct answer without a
 * hint. Returns the notebook entry (or null).
 */
export function noteOutcome(cs, ex, result, now = Date.now()) {
  if (!ex?.cardId || result?.noSkill && result.verdict == null) return null;
  cs.mistakes = cs.mistakes || {};
  const id = ex.cardId;
  const day = dayKey(new Date(now));
  const verdict = result.verdict;
  const clean = verdict === 'correct' && !result.hinted;
  let m = cs.mistakes[id];
  if (verdict === 'close' && ex.mode === 'gloss') return cs.mistakes[id] || null;   // another way to say it in English is no mistake
  if (!clean && verdict !== 'correct') {
    // A miss (wrong, skipped, or only nearly right): write it down or reset its progress.
    const prompt = short(ex.prompt) || short(ex.audio) || null;
    m = cs.mistakes[id] = {
      id, kind: ex.cardKind || null, ref: ex.cardRef ?? null, type: ex.type,
      first: m?.first || now, last: now, misses: (m?.misses || 0) + 1, streak: 0, okDays: [],
      given: short(result.given, 80), want: short(ex.answer), prompt, cat: result.category || m?.cat || null,
      history: [...(m?.history || []), { t: now, type: ex.type, given: short(result.given, 80), cat: result.category || null }].slice(-6),
    };
    const ids = Object.keys(cs.mistakes);
    if (ids.length > KEEP) ids.sort((a, b) => cs.mistakes[a].last - cs.mistakes[b].last).slice(0, ids.length - KEEP).forEach(k => delete cs.mistakes[k]);
    return m;
  }
  if (!m) return null;
  m.last = now;
  if (!clean) return m; // a hinted right answer neither resets nor advances
  m.streak++;
  if (!m.okDays.includes(day)) m.okDays.push(day);
  if (m.streak >= MASTER_STREAK && m.okDays.length >= MASTER_DAYS) {
    delete cs.mistakes[id];
    cs.mistakesFixed = cs.mistakesFixed || { n: 0, recent: [] };
    cs.mistakesFixed.n++;
    cs.mistakesFixed.recent = [{ id, t: now, misses: m.misses, prompt: m.prompt, want: m.want }, ...cs.mistakesFixed.recent].slice(0, 30);
    return { ...m, mastered: true };
  }
  return m;
}

/** Is this notebook entry due now? Still-wrong items are always due; partly fixed ones once per day. */
export function mistakeDue(m, now = Date.now()) {
  if (!m) return false;
  if (m.streak === 0) return true;
  return !m.okDays.includes(dayKey(new Date(now)));
}

export function mistakeList(state, courseId, now = Date.now()) {
  const course = COURSES[courseId]?.complete ? COURSES[courseId] : null;   // a word taken out of the course can no longer be asked
  const all = Object.values(state.courses[courseId]?.mistakes || {}).filter(m => !(course && outOfCourse(course, m.id)));
  return all.sort((a, b) => (mistakeDue(b, now) - mistakeDue(a, now)) || a.streak - b.streak || b.misses - a.misses || a.last - b.last);
}

/** Summary for progress screens. */
export function mistakeStats(state, courseId, now = Date.now()) {
  const list = mistakeList(state, courseId, now);
  const cats = {};
  for (const m of list) if (m.cat) cats[m.cat] = (cats[m.cat] || 0) + 1;
  return {
    open: list.length, due: list.filter(m => mistakeDue(m, now)).length, fixing: list.filter(m => m.streak > 0).length,
    fixed: state.courses[courseId]?.mistakesFixed?.n || 0, recentFixed: state.courses[courseId]?.mistakesFixed?.recent || [],
    byCategory: Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([cat, n]) => ({ cat, label: ERROR_LABEL[cat] || cat, n })),
  };
}

// The exercise type for the next attempt: first the same kind of question that was missed, then production
// (writing it from English), then listening or rebuilding, so the item is known from every side.
function typeFor(m, v, tts) {
  const steps = v?.sentence ? [m.type, 'recall', tts || v.audio ? 'listen' : 'order'] : [m.type, 'recall', tts ? 'listen' : 'recall'];
  let t = steps[Math.min(m.streak, steps.length - 1)];
  const ok = v?.sentence ? ['choose', 'choosetl', 'order', 'listen', 'cloze', 'recall'] : ['choose', 'recognize', 'recall', ...(tts ? ['listen'] : []), ...(v?.ex ? ['cloze'] : [])];
  if (!ok.includes(t)) t = 'recall';
  return t;
}

/** A note shown after answering, reminding the learner of the earlier mistake. */
function reminder(m) {
  const left = Math.max(0, MASTER_STREAK - m.streak);
  const parts = [`Mistake notebook: missed ${m.misses}×${m.cat ? ` (${ERROR_LABEL[m.cat] || m.cat})` : ''}`];
  if (m.given) parts.push(`last time you answered “${m.given}”`);
  parts.push(m.streak ? `${m.streak} right so far, ${left} more on ${m.okDays.length >= MASTER_DAYS ? 'any day' : 'separate days'} to clear it` : `get it right ${MASTER_STREAK} times on separate days to clear it`);
  return parts.join(' · ');
}

/** Rebuild up to n due notebook entries as exercises. */
export function mistakeItems(state, course, n = 8, now = Date.now(), { tts = false, rnd = Math.random } = {}) {
  const out = [];
  for (const m of mistakeList(state, course.id, now)) {
    if (out.length >= n) break;
    if (!mistakeDue(m, now)) continue;
    const card = state.cards[m.id];
    let ex = null;
    if (m.kind === 'v') {
      const v = course.byVocabId?.[m.ref] || course.vocab.find(x => x.id === m.ref);
      if (v) ex = X.vocabExercise(course, v, card, { tts, rnd, forceType: typeFor(m, v, tts) });
    } else {
      try { ex = exerciseForCard(course, m.id, card || { ref: m.ref }, { tts, rnd }); } catch { ex = null; }
    }
    if (!ex) continue;
    const note = reminder(m);
    out.push({ ...ex, mistake: { misses: m.misses, streak: m.streak, given: m.given, cat: m.cat }, explain: [note, ex.explain].filter(Boolean).join(' — ') });
  }
  return out;
}

/** Items most often confused with each other in multiple choice (from what was picked instead). */
export function confusions(state, courseId, k = 10) {
  const pairs = {};
  for (const m of Object.values(state.courses[courseId]?.mistakes || {})) {
    for (const h of m.history || []) if (['choose', 'choosetl'].includes(h.type) && h.given && m.want && h.given !== m.want) {
      const key = `${m.want} ≠ ${h.given}`;
      pairs[key] = (pairs[key] || 0) + 1;
    }
  }
  return Object.entries(pairs).sort((a, b) => b[1] - a[1]).slice(0, k).map(([pair, n]) => ({ pair, n }));
}
