// Learner model: per-skill proficiency estimates (Elo-style, with uncertainty), review recording,
// study-time tracking, streaks, retention and achievements. All derived from real logged events.
import { facetEvidence, updateFacets } from './facets.js';
import { review, newCard, currentR, masteryStage } from './fsrs.js';
import { toRating } from './grading.js';
import { dayKey } from '../lib/dom.js';
import { noteOutcome } from './mistakes.js';

export const SKILLS = ['vocabulary', 'grammar', 'reading', 'listening', 'writing', 'speaking', 'pronunciation', 'script'];
export const SKILL_LABEL = { vocabulary: 'Vocabulary', grammar: 'Grammar', reading: 'Reading', listening: 'Listening', writing: 'Writing', speaking: 'Speaking', pronunciation: 'Pronunciation', script: 'Script' };

export function blankSkills(start = 0) { return Object.fromEntries(SKILLS.map(s => [s, { est: start, n: 0 }])); }

/** Expected probability of success on an item of difficulty `level` for ability `est` (both 0..6). */
export const pSuccess = (est, level) => 1 / (1 + Math.exp(-1.7 * (est - level + 0.6)));

export function updateSkill(skill, level, outcome) {
  const p = pSuccess(skill.est, level);
  const k = Math.max(0.06, 0.7 / Math.sqrt(1 + skill.n / 4));
  return { est: Math.min(6, Math.max(0, skill.est + k * (outcome - p))), n: skill.n + 1 };
}

/** ±range on the 0..6 scale; wide when evidence is thin. */
export function uncertainty(skill) { return 2.4 / Math.sqrt(1 + skill.n / 3); }
export function evidenceLabel(skill) { return skill.n < 8 ? 'insufficient evidence' : skill.n < 30 ? 'low confidence' : skill.n < 100 ? 'moderate confidence' : 'good confidence'; }

export function ensureCourse(state, courseId, opts = {}) {
  if (!state.courses[courseId]) {
    state.courses[courseId] = { status: 'primary', addedAt: Date.now(), start: 'scratch', path: null, skills: blankSkills(opts.level ?? 0), minutes: 0, seen: {}, focus: [], lessons: 0, unitScheme: 2, ...opts.extra };
  }
  return state.courses[courseId];
}

export function cardId(courseId, kind, ref) { return `${courseId}|${kind}|${ref}`; }
export function getCard(state, id) { return state.cards[id] || null; }

/**
 * Record an answer: updates FSRS card, skill estimate, logs and daily stats.
 * result: { verdict, hinted, ms }
 */
export function recordAnswer(state, ex, result, now = Date.now()) {
  const course = ensureCourse(state, ex.courseId);
  const correct = result.verdict === 'correct' || result.verdict === 'accent' || result.verdict === 'close';
  const outcome = result.verdict === 'correct' ? 1 : correct ? 0.7 : 0;
  if (ex.cardId) {
    const prev = state.cards[ex.cardId] || { ...newCard(now), courseId: ex.courseId, kind: ex.cardKind, ref: ex.cardRef, ...(ex.cardExtra || {}) };
    const fast = result.ms && result.ms < 3500 && prev.state === 'review' && ex.input !== 'choice';   // a quick click can be a guess
    const g = result.self ?? toRating(result.verdict, { hinted: result.hinted, fast });
    state.cards[ex.cardId] = { ...review(prev, g, now), courseId: ex.courseId, kind: ex.cardKind, ref: ex.cardRef };
  }
  // Reading, recall, spelling, listening and saying of a word are kept apart (facets.js); an exercise outside the schedule names its word in facetOf.
  const word = state.cards[ex.cardId || ex.facetOf];
  if (word?.kind === 'v') { const ev = facetEvidence(ex, result); if (Object.keys(ev).length) word.f = updateFacets(word.f, ev); }
  if (ex.skill && course.skills[ex.skill] && !result.noSkill) course.skills[ex.skill] = updateSkill(course.skills[ex.skill], ex.level ?? 1, outcome);
  if (ex.skill2 && course.skills[ex.skill2] && !result.noSkill) course.skills[ex.skill2] = updateSkill(course.skills[ex.skill2], ex.level ?? 1, outcome);
  // Writing and speaking path: remember which A1–C1 tasks were done (and the best self-rating) so lessons offer new ones.
  const pid = ex.writingId || ex.taskId;
  if (pid && /^(wp|sp)-/.test(pid)) {
    course.production = course.production || {};
    const prev = course.production[pid];
    course.production[pid] = { t: now, n: (prev?.n || 0) + 1, best: Math.max(prev?.best ?? 0, outcome) };
  }
  state.log.push({ t: now, c: ex.courseId, type: ex.type, skill: ex.skill, ok: correct ? 1 : 0, v: result.verdict, card: ex.cardId || null, ms: result.ms || 0, cat: result.category || null });
  // Error-pattern memory (last 150 diagnosed errors) used for targeted remediation.
  if (result.category && result.verdict !== 'correct') {
    course.errors = course.errors || [];
    course.errors.push({ t: now, cat: result.category, ref: ex.cardRef || null, grammarId: ex.grammarId || null, given: String(result.given || '').slice(0, 80) });
    if (course.errors.length > 150) course.errors = course.errors.slice(-150);
  }
  // Mistake notebook: misses are written down and come back until fixed (see mistakes.js).
  if (!ex.diag) noteOutcome(course, ex, result, now);
  const d = dayKey(now);
  const day = state.days[d] || (state.days[d] = { minutes: 0, items: 0, correct: 0, courses: {}, lessons: 0 });
  day.items++; if (correct) day.correct++;
  day.courses[ex.courseId] = day.courses[ex.courseId] || 0;
  return correct;
}

export function addStudyTime(state, courseId, minutes, now = Date.now()) {
  if (!(minutes > 0)) return;
  const d = dayKey(now);
  const day = state.days[d] || (state.days[d] = { minutes: 0, items: 0, correct: 0, courses: {}, lessons: 0 });
  day.minutes += minutes;
  day.courses[courseId] = (day.courses[courseId] || 0) + minutes;
  ensureCourse(state, courseId).minutes += minutes;
}

/** Streak counting with configurable rest days (0=Sun..6=Sat) and earned streak freezes. */
export function computeStreak(days, { restDays = [], usedFreezes = [], courseId = null } = {}, today = new Date()) {
  const studied = k => { const d = days[k]; if (!d) return false; return courseId ? (d.courses?.[courseId] || 0) > 0 : d.minutes > 0 || d.items > 0; };
  const keys = Object.keys(days).filter(studied).sort();
  const protectedDay = (date) => restDays.includes(date.getDay()) || usedFreezes.includes(dayKey(date));
  // current streak: walk back from today (today counts if studied; if not yet studied, start from yesterday)
  let cur = 0; const d = new Date(today);
  if (!studied(dayKey(d))) d.setDate(d.getDate() - 1);
  for (let i = 0; i < 3650; i++) {
    const k = dayKey(d);
    if (studied(k)) cur++;
    else if (!protectedDay(d)) break;
    d.setDate(d.getDate() - 1);
  }
  // longest streak across history
  let longest = 0, run = 0, prev = null;
  for (const k of keys) {
    const date = new Date(k + 'T12:00:00');
    if (prev) {
      const gap = new Date(prev); gap.setDate(gap.getDate() + 1);
      let ok = true;
      while (dayKey(gap) !== k) { if (!protectedDay(gap)) { ok = false; break; } gap.setDate(gap.getDate() + 1); }
      run = ok ? run + 1 : 1;
    } else run = 1;
    longest = Math.max(longest, run); prev = date;
  }
  return { current: cur, longest: Math.max(longest, cur), studiedToday: studied(dayKey(today)) };
}

export function retentionStats(state, courseId, now = Date.now()) {
  const cards = Object.values(state.cards).filter(c => (!courseId || c.courseId === courseId) && c.state !== 'new');
  if (!cards.length) return { n: 0, now: null, in30: null, due: 0, stages: [0, 0, 0, 0, 0] };
  const rs = cards.map(c => currentR(c, now)).filter(r => r != null);
  // Predicted recall 30 days from now if no further review happens.
  const r30 = cards.map(c => currentR(c, now + 30 * 864e5)).filter(r => r != null);
  const stages = [0, 0, 0, 0, 0];
  cards.forEach(c => stages[masteryStage(c)]++);
  return { n: cards.length, now: avg(rs), in30: avg(r30), due: cards.filter(c => c.due <= now).length, stages };
}
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;

export function overall(skills, framework = 'cefr') {
  const keys = framework === 'textual' ? ['vocabulary', 'grammar', 'reading', 'script'] : ['vocabulary', 'grammar', 'reading', 'listening', 'writing', 'speaking'];
  const xs = keys.map(k => skills[k]).filter(Boolean);
  const n = xs.reduce((a, s) => a + s.n, 0);
  const est = xs.reduce((a, s) => a + s.est * (s.n + 1), 0) / xs.reduce((a, s) => a + s.n + 1, 0);
  return { est, n, range: 2.4 / Math.sqrt(1 + n / 12) };
}

export function weakest(skills, keys = SKILLS, k = 2) {
  return keys.filter(s => skills[s] && skills[s].n >= 3).sort((a, b) => skills[a].est - skills[b].est).slice(0, k);
}
export function strongest(skills, keys = SKILLS, k = 2) {
  return keys.filter(s => skills[s] && skills[s].n >= 3).sort((a, b) => skills[b].est - skills[a].est).slice(0, k);
}

export function weeklyMinutes(state, courseId = null, weeks = 8, now = new Date()) {
  const out = [];
  for (let w = weeks - 1; w >= 0; w--) {
    let m = 0;
    for (let d = 0; d < 7; d++) {
      const dt = new Date(now); dt.setDate(dt.getDate() - (w * 7 + d));
      const day = state.days[dayKey(dt)];
      if (day) m += courseId ? (day.courses?.[courseId] || 0) : day.minutes;
    }
    out.push(Math.round(m));
  }
  return out;
}

// ——— Achievements: tied to real learning evidence, not XP grinding ———
export const ACHIEVEMENTS = [
  { id: 'first-lesson', title: 'First lesson', desc: 'Completed your first daily lesson.', test: s => Object.values(s.days).some(d => d.lessons > 0) },
  { id: 'words-50', title: '50 words in long-term memory', desc: '50 items reached review state with ≥ 2 days stability.', test: s => Object.values(s.cards).filter(c => c.state === 'review' && c.s >= 2).length >= 50 },
  { id: 'words-250', title: '250 retained items', desc: '250 items with ≥ 10 days stability.', test: s => Object.values(s.cards).filter(c => c.state === 'review' && c.s >= 10).length >= 250 },
  { id: 'streak-7', title: 'A week of consistency', desc: '7-day study streak (rest days count).', test: (s, x) => x.streak.longest >= 7 },
  { id: 'streak-30', title: 'A month of consistency', desc: '30-day streak.', test: (s, x) => x.streak.longest >= 30 },
  { id: 'hours-10', title: '10 hours of study', desc: 'Ten hours of logged study time.', test: s => Object.values(s.days).reduce((a, d) => a + d.minutes, 0) >= 600 },
  { id: 'hours-100', title: '100 hours of study', desc: 'A serious milestone.', test: s => Object.values(s.days).reduce((a, d) => a + d.minutes, 0) >= 6000 },
  { id: 'script', title: 'Script reader', desc: 'Reviewed every letter of a writing system at least once.', test: (s, x) => x.scriptComplete },
  { id: 'reader', title: 'First full text', desc: 'Read a full text and answered its questions correctly.', test: s => s.log.some(l => l.type === 'reading-done' && l.ok) },
  { id: 'talker', title: 'First conversation', desc: 'Completed a conversation scenario.', test: s => s.conversations.length > 0 },
  { id: 'polyglot', title: 'Multilingual', desc: 'Actively studying three or more languages.', test: s => Object.values(s.courses).filter(c => c.status !== 'paused').length >= 3 },
  { id: 'assessed', title: 'Measured, not guessed', desc: 'Completed a placement or monthly assessment.', test: s => s.assessments.length > 0 },
  { id: 'read-10k', title: '10,000 authentic words', desc: 'Read 10,000 words of authentic text in the Advanced Lab.', test: s => Object.values(s.reading || {}).reduce((a, r) => a + (r.words || 0), 0) >= 10000 },
  { id: 'read-100k', title: '100,000 authentic words', desc: 'A serious extensive-reading milestone on the road to C1–C2.', test: s => Object.values(s.reading || {}).reduce((a, r) => a + (r.words || 0), 0) >= 100000 },
  { id: 'ctest', title: 'First C-test', desc: 'Took a C-test built from authentic text.', test: s => s.assessments.some(a => a.kind === 'c-test') },
  { id: 'ctest-80', title: 'C-test 80%+', desc: 'Scored at least 80% on a C-test — strong advanced evidence.', test: s => s.assessments.some(a => a.kind === 'c-test' && a.score >= 0.8) },
  { id: 'sentences-500', title: '500 real sentences', desc: '500 Tatoeba sentences have reached long-term review.', test: s => Object.values(s.cards).filter(c => /^s\d+$/.test(String(c.ref || '')) && c.state === 'review').length >= 500 },
  { id: 'five-langs', title: 'Five languages', desc: 'Studying five or more languages at once.', test: s => Object.values(s.courses).filter(c => c.status !== 'paused').length >= 5 },
  { id: 'accuracy', title: 'Accurate under pressure', desc: '90%+ accuracy over 100 consecutive answers.', test: s => { const l = s.log.slice(-100); return l.length === 100 && l.filter(x => x.ok).length >= 90; } },
];

export function checkAchievements(state, extra) {
  const fresh = [];
  for (const a of ACHIEVEMENTS) if (!state.achievements[a.id] && a.test(state, extra)) { state.achievements[a.id] = Date.now(); fresh.push(a); }
  return fresh;
}

/** Most frequent recent error categories (last 30 days), e.g. [['inflection', 7], ['article', 3]]. */
export function errorProfile(course, now = Date.now()) {
  const counts = {};
  for (const e of course?.errors || []) if (now - e.t < 30 * 864e5) counts[e.cat] = (counts[e.cat] || 0) + 1;
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}
export const ERROR_LABEL = { inflection: 'word endings (verb/adjective forms)', article: 'articles and gender', order: 'word order', missing: 'missing words', extra: 'extra words', word: 'word choice', typo: 'spelling', accent: 'accents and diacritics', negation: 'negation', meaning: 'meaning', paraphrase: 'close paraphrases' };

/** Progress through the shared A1–C1 writing and speaking path for one course's learner state. */
export function productionProgress(cs, WRITING_PATH, SPEAKING_PATH, LEVELS) {
  const done = cs?.production || {};
  return LEVELS.map(L => {
    const w = WRITING_PATH.filter(t => t.level === L), sp = SPEAKING_PATH.filter(t => t.level === L);
    return { level: L, writing: { done: w.filter(t => done[t.id]).length, total: w.length }, speaking: { done: sp.filter(t => done[t.id]).length, total: sp.length } };
  });
}
