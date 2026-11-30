// Habit and social features that work without a server or an account:
// - XP derived from real activity (nothing to farm separately: it is recomputed from the log),
// - three daily quests chosen per day, a weekly XP goal,
// - friend codes: a short text you send by any messenger; a friend pastes it to see you on their private
//   leaderboard. Codes are self-reported snapshots, not verified, and only update when shared again.
import { dayKey } from '../lib/dom.js';
import { streakState } from './streak.js';
import { overall } from './learner.js';

const DAY = 864e5;
export const XP = { correct: 1, lesson: 5, testPassed: 10, mistakeFixed: 2 };

function weekStart(now = new Date()) { const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); }
export function weekKey(now = new Date()) { const d = new Date(weekStart(now)); return dayKey(d); }

/** XP earned between two times, from the answer log, finished lessons and fixed mistakes. */
export function xpBetween(state, from, to) {
  let xp = 0;
  for (const e of state.log) if (e.t >= from && e.t < to && e.ok) xp += XP.correct;
  for (const cs of Object.values(state.courses)) {
    for (const [id, l] of Object.entries(cs.lessonsDone || {})) if (l.t >= from && l.t < to) xp += XP.lesson + (/\.test$/.test(id) && (l.score || 0) >= 0.8 ? XP.testPassed : 0);
    for (const f of cs.mistakesFixed?.recent || []) if (f.t >= from && f.t < to) xp += XP.mistakeFixed;
  }
  return xp;
}
export function xpToday(state, now = new Date()) { const d = new Date(now); d.setHours(0, 0, 0, 0); return xpBetween(state, d.getTime(), d.getTime() + DAY); }
export function xpThisWeek(state, now = new Date()) { const w = weekStart(now); return xpBetween(state, w, w + 7 * DAY); }
export function xpByDay(state, days = 7, now = new Date()) {
  const d = new Date(now); d.setHours(0, 0, 0, 0);
  return Array.from({ length: days }, (_, i) => { const t = d.getTime() - (days - 1 - i) * DAY; return { k: dayKey(new Date(t)), xp: xpBetween(state, t, t + DAY) }; });
}

// ---- daily quests ---------------------------------------------------------------------------------------------
function todayStats(state, now) {
  const d = new Date(now); d.setHours(0, 0, 0, 0); const from = d.getTime(), to = from + DAY;
  const log = state.log.filter(e => e.t >= from && e.t < to);
  const lessons = Object.values(state.courses).flatMap(cs => Object.entries(cs.lessonsDone || {})).filter(([, l]) => l.t >= from && l.t < to);
  const fixed = Object.values(state.courses).flatMap(cs => cs.mistakesFixed?.recent || []).filter(f => f.t >= from && f.t < to).length;
  const day = state.days[dayKey(d)] || {};
  return {
    correct: log.filter(e => e.ok).length, answers: log.length, minutes: day.minutes || 0, lessons: lessons.length,
    speaking: log.filter(e => e.skill === 'speaking' || e.skill === 'pronunciation').length,
    listening: log.filter(e => e.skill === 'listening').length, writing: log.filter(e => e.skill === 'writing').length,
    fixed, streakCorrect: (() => { let best = 0, run = 0; for (const e of log) { run = e.ok ? run + 1 : 0; best = Math.max(best, run); } return best; })(),
    xp: xpBetween(state, from, to),
  };
}
const QUESTS = [
  { id: 'xp30', title: 'Earn 30 XP', of: s => s.xp, goal: 30 },
  { id: 'xp60', title: 'Earn 60 XP', of: s => s.xp, goal: 60 },
  { id: 'lessons2', title: 'Finish 2 lessons', of: s => s.lessons, goal: 2 },
  { id: 'lessons3', title: 'Finish 3 lessons', of: s => s.lessons, goal: 3 },
  { id: 'min15', title: 'Study for 15 minutes', of: s => Math.floor(s.minutes), goal: 15 },
  { id: 'correct20', title: 'Get 20 answers right', of: s => s.correct, goal: 20 },
  { id: 'run10', title: 'Get 10 right in a row', of: s => s.streakCorrect, goal: 10 },
  { id: 'speak8', title: 'Answer 8 speaking items out loud', of: s => s.speaking, goal: 8 },
  { id: 'listen10', title: 'Answer 10 listening items', of: s => s.listening, goal: 10 },
  { id: 'write8', title: 'Answer 8 writing items', of: s => s.writing, goal: 8 },
  { id: 'fix3', title: 'Fix 3 mistakes for good', of: s => s.fixed, goal: 3 },
];
function seededPick(key, n) {
  let h = 2166136261; for (const ch of key) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const pool = QUESTS.slice(); const out = [];
  while (out.length < n && pool.length) { h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; const q = pool.splice(h % pool.length, 1)[0]; if (!out.some(o => o.of === q.of)) out.push(q); }
  return out;
}
/** Today's three quests with progress. The same day always gives the same quests. */
export function dailyQuests(state, now = new Date()) {
  const s = todayStats(state, now);
  return seededPick(dayKey(now), 3).map(q => { const v = q.of(s); return { id: q.id, title: q.title, value: Math.min(v, q.goal), goal: q.goal, done: v >= q.goal }; });
}

// ---- weekly goal ---------------------------------------------------------------------------------------------
export function weeklyGoal(state, now = new Date()) {
  const goal = state.profile?.weeklyXP || 250;
  const xp = xpThisWeek(state, now);
  return { goal, xp, pct: Math.min(1, xp / goal), done: xp >= goal };
}

// ---- friend codes --------------------------------------------------------------------------------------------
const PREFIX = 'LF1.';
const b64 = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64 = s => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
const LEVELS = ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

/** A shareable snapshot: display name, this week's XP, streak and up to five languages with level estimates. */
export function friendCode(state, courseNames = {}, now = new Date()) {
  const name = String(state.profile?.name || 'Learner').slice(0, 24);
  const st = streakState(state, now);
  const langs = Object.entries(state.courses).filter(([, cs]) => cs.status !== 'paused').slice(0, 5)
    .map(([id, cs]) => [String(courseNames[id] || id).slice(0, 30), LEVELS[Math.max(0, Math.min(6, Math.round(cs.skills ? overall(cs.skills).est || 0 : 0)))]]);
  const data = { v: 1, n: name, w: weekKey(now), x: xpThisWeek(state, now), s: st.current, l: langs, t: Date.now() };
  return PREFIX + b64(JSON.stringify(data));
}

/** Parse a friend code; throws on anything that is not a valid LanguageForge code. */
export function parseFriendCode(code) {
  const c = String(code || '').trim();
  if (!c.startsWith(PREFIX) || c.length > 1200) throw new Error('Not a LanguageForge friend code.');
  let d;
  try { d = JSON.parse(unb64(c.slice(PREFIX.length))); } catch { throw new Error('This friend code is damaged.'); }
  if (d?.v !== 1 || typeof d.n !== 'string' || typeof d.w !== 'string' || !Number.isFinite(d.x) || !Number.isFinite(d.s) || !Array.isArray(d.l)) throw new Error('This friend code is damaged.');
  return { name: d.n.slice(0, 24), week: d.w.slice(0, 10), xp: Math.max(0, Math.min(1e6, Math.round(d.x))), streak: Math.max(0, Math.min(1e5, Math.round(d.s))), langs: d.l.slice(0, 5).map(x => [String(x?.[0] ?? '').slice(0, 30), String(x?.[1] ?? '').slice(0, 6)]), t: Number(d.t) || 0 };
}

/** Add or update a friend from a code. Friends are keyed by name. */
export function addFriend(state, code, now = Date.now()) {
  const f = parseFriendCode(code);
  state.friends = state.friends || {};
  const key = f.name.toLowerCase();
  const prev = state.friends[key];
  if (prev && prev.t > f.t) return prev; // an older code never replaces a newer one
  state.friends[key] = { ...f, added: prev?.added || now, updated: now };
  return state.friends[key];
}
export function removeFriend(state, name) { if (state.friends) delete state.friends[String(name).toLowerCase()]; }

/** This week's private leaderboard: you plus friends whose latest code is from this week. */
export function leaderboard(state, now = new Date()) {
  const wk = weekKey(now);
  const me = { name: state.profile?.name || 'You', xp: xpThisWeek(state, now), streak: streakState(state, now).current, me: true, current: true };
  const others = Object.values(state.friends || {}).map(f => ({ name: f.name, xp: f.week === wk ? f.xp : 0, streak: f.streak, current: f.week === wk, langs: f.langs, updated: f.updated }));
  return [me, ...others].sort((a, b) => b.xp - a.xp || b.streak - a.streak).map((r, i) => ({ ...r, rank: i + 1 }));
}

/** Plain text for sharing progress in any app. */
export function shareText(state, courseNames = {}, now = new Date()) {
  const st = streakState(state, now);
  const langs = Object.keys(state.courses).filter(id => state.courses[id].status !== 'paused').map(id => courseNames[id] || id);
  return `My LanguageForge week: ${xpThisWeek(state, now)} XP, ${st.current}-day streak${langs.length ? `, learning ${langs.slice(0, 5).join(', ')}` : ''}. Add me with this friend code: ${friendCode(state, courseNames, now)}`;
}
