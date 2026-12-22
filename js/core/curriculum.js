// Personalised curriculum planning. Estimates are deliberately conservative and always reported
// with their assumptions. Nothing here guarantees a level by a date.
import { levelLabel } from '../data/courses/registry.js';

// Cumulative guided-learning hours to reach each level (index 0..6 = Pre-A1..C2), using midpoints of
// Cambridge English guidance for a Category-I language with instruction.
export const CUM_HOURS = [0, 90, 190, 375, 550, 750, 1100];
// Approximate receptive vocabulary (lemmas) per level from Milton (2010) ranges.
export const VOCAB_TARGET = [0, 750, 2000, 3000, 3500, 4100, 4750];

const CAT = {
  1.0: ['es', 'fr', 'it', 'pt', 'nl', 'ro', 'ca', 'sv', 'nb', 'da'],
  1.25: ['de', 'id', 'ms', 'sw'],
  1.6: ['ru', 'uk', 'pl', 'cs', 'el', 'he', 'tr', 'fa', 'hi', 'ur', 'bn', 'vi', 'th', 'fi', 'hu', 'hy', 'ka', 'am', 'tl'],
  2.9: ['arb', 'arz', 'apc', 'acm', 'ary', 'aeb', 'afb', 'acw', 'ars', 'apd', 'zh', 'yue', 'ja', 'ko'],
};
export function difficulty(courseId) {
  for (const [f, ids] of Object.entries(CAT)) if (ids.includes(courseId)) return { factor: Number(f), basis: 'FSI category (English-speaking learner)' };
  if (['cop-boh', 'cop-sah', 'syc', 'grc', 'hbo'].includes(courseId)) return { factor: 1.6, basis: 'Internal estimate — no published benchmark exists for this language' };
  return { factor: 1.6, basis: 'Internal default estimate' };
}

const FAMILIES = [
  { ids: ['es', 'fr', 'it', 'pt', 'ro', 'ca'], factor: 0.7, why: 'shared Romance vocabulary and grammar' },
  { ids: ['arz', 'arb', 'apc', 'acm', 'ary', 'aeb', 'afb', 'acw', 'ars', 'apd'], factor: 0.6, why: 'shared Arabic roots, morphology and script' },
  { ids: ['cop-boh', 'cop-sah'], factor: 0.5, why: 'dialects of one language with parallel grammar' },
  { ids: ['arb', 'arz', 'apc', 'acm', 'ary', 'aeb', 'afb', 'acw', 'ars', 'apd', 'hbo', 'syc'], factor: 0.85, why: 'Semitic root-and-pattern morphology' },
  { ids: ['grc', 'cop-boh', 'cop-sah'], factor: 0.9, why: 'Coptic’s Greek-derived alphabet and many Greek loanwords' },
];

/** Transfer from languages the learner already knows (level index ≥ 3 ≈ B1 counts fully). */
export function transfer(courseId, known = []) {
  let best = { factor: 1, why: null, from: null };
  for (const k of known) {
    if (k.id === courseId) continue;
    for (const fam of FAMILIES) {
      if (fam.ids.includes(courseId) && fam.ids.includes(k.id)) {
        const strength = Math.min(1, (k.level ?? 3) / 3);
        const f = 1 - (1 - fam.factor) * strength;
        if (f < best.factor) best = { factor: f, why: fam.why, from: k.id };
      }
    }
  }
  return best;
}

// How much of a language's difficulty factor applies at each level. Category-IV languages are not
// three times harder at A1 (the script is a one-off cost); the gap widens toward professional levels,
// which is where the FSI totals are measured.
const DIFF_WEIGHT = [0, 0.45, 0.6, 0.75, 0.9, 1, 1];

export function hoursBetween(from, to, factor) {
  from = Math.max(0, Math.min(6, from)); to = Math.max(0, Math.min(6, to));
  if (to <= from) return 0;
  let h = 0;
  for (let i = Math.floor(from); i < Math.ceil(to); i++) {
    const a = Math.max(from, i), b = Math.min(to, i + 1);
    const seg = (CUM_HOURS[i + 1] - CUM_HOURS[i]) * (b - a);
    h += seg * (1 + (factor - 1) * DIFF_WEIGHT[i + 1]);
  }
  return h;
}

/**
 * Plain-language time to each next level, e.g. A1 → A2 ≈ 30 days at 30 min/day.
 * Returns [{ from, to, hours, days }] from the learner's current level up to C2.
 */
export function levelTimeline(courseId, from = 0, minutes = 30, known = []) {
  const factor = difficulty(courseId).factor * transfer(courseId, known).factor;
  const out = [];
  let cur = Math.max(0, from);
  for (let lv = Math.floor(cur) + 1; lv <= 6; lv++) {
    const hours = hoursBetween(cur, lv, factor);
    out.push({ from: lv - 1, to: lv, partial: cur > lv - 1, hours, days: Math.max(1, Math.ceil((hours * 60) / minutes)) });
    cur = lv;
  }
  return out;
}

export function fmtDays(days) {
  if (days < 60) return `${days} days`;
  if (days < 730) return `${Math.round(days / 30.4)} months`;
  return `${(days / 365).toFixed(1)} years`;
}

/** Highest level reachable with `hours` from `from`. */
export function projectLevel(from, hours, factor) {
  let lo = from, hi = 6;
  for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (hoursBetween(from, mid, factor) <= hours) lo = mid; else hi = mid; }
  return lo;
}

export const OBJECTIVES = {
  conversational: { label: 'Conversational fluency', strands: { input: 1, output: 1.4, language: 0.8, fluency: 1.2 } },
  comprehensive: { label: 'Comprehensive fluency', strands: { input: 1, output: 1, language: 1, fluency: 1 } },
  pronunciation: { label: 'Native-like pronunciation', strands: { input: 1.1, output: 1.3, language: 0.9, fluency: 1 } },
  academic: { label: 'Academic proficiency', strands: { input: 1.2, output: 1.1, language: 1.2, fluency: 0.7 } },
  professional: { label: 'Professional proficiency', strands: { input: 1.1, output: 1.2, language: 1, fluency: 0.9 } },
  literacy: { label: 'Reading & writing', strands: { input: 1.4, output: 1, language: 1.2, fluency: 0.6 } },
  family: { label: 'Family & friends', strands: { input: 1, output: 1.4, language: 0.8, fluency: 1.1 } },
  literature: { label: 'Books & literature', strands: { input: 1.5, output: 0.8, language: 1.1, fluency: 0.7 } },
  travel: { label: 'Travel', strands: { input: 1, output: 1.3, language: 0.7, fluency: 1.2 } },
  culture: { label: 'Cultural understanding', strands: { input: 1.4, output: 0.8, language: 0.8, fluency: 0.8 } },
  liturgical: { label: 'Religious & liturgical understanding', strands: { input: 1.5, output: 0.5, language: 1.4, fluency: 0.8 } },
  historical: { label: 'Historical text comprehension', strands: { input: 1.5, output: 0.4, language: 1.5, fluency: 0.6 } },
  heritage: { label: 'Heritage language improvement', strands: { input: 1, output: 1.2, language: 1.1, fluency: 1 } },
};

export const TIMELINES = [
  { id: '30d', label: '30-day introduction', days: 30 }, { id: '3m', label: '3-month accelerated', days: 91 }, { id: '6m', label: '6-month intensive', days: 182 },
  { id: '9m', label: '9-month', days: 273 }, { id: '12m', label: '12-month comprehensive', days: 365 }, { id: '18m', label: '18-month', days: 547 },
  { id: '24m', label: '24-month mastery', days: 730 }, { id: 'custom', label: 'Custom timeline', days: null }, { id: 'self', label: 'Self-paced', days: null },
];
export const DAILY = [10, 15, 30, 45, 60, 90, 120];

export function strandMix(objectives = ['comprehensive'], weakSkills = [], level = 2) {
  const m = { input: 0, output: 0, language: 0, fluency: 0 };
  const objs = objectives?.length ? objectives : ['comprehensive'];
  // Each goal pushes in its own direction, so goals that agree add up instead of being averaged back towards the middle.
  for (const k in m) m[k] = Math.max(0.4, Math.min(1.8, objs.reduce((a, o) => a + (OBJECTIVES[o] || OBJECTIVES.comprehensive).strands[k] - 1, 1)));
  // Absolute beginners need more deliberate study (script, core words); fluency work needs known material.
  if (level < 1.5) { m.language *= 1.6; m.fluency *= 0.6; }
  for (const s of weakSkills) {
    if (s === 'listening' || s === 'reading') m.input += 0.25;
    if (s === 'speaking' || s === 'writing' || s === 'pronunciation') m.output += 0.25;
    if (s === 'grammar' || s === 'vocabulary' || s === 'script') m.language += 0.25;
  }
  const sum = Object.values(m).reduce((a, b) => a + b, 0);
  for (const k in m) m[k] = m[k] / sum;
  return m;
}

/**
 * Build a personalised plan.
 * @returns {object} { hoursNeeded, hoursAvailable, projected, feasible, notes[], weeks[], months[], mix }
 */
export function generatePlan({ course, startLevel = 0, targetLevel = 3, days = null, dailyMinutes = 30, objectives = ['comprehensive'], known = [], startDate = Date.now(), adherence = 0.85, weakSkills = [] }) {
  const diff = difficulty(course.id);
  const tr = transfer(course.id, known);
  const factor = diff.factor * tr.factor;
  const hoursNeeded = hoursBetween(startLevel, targetLevel, factor);
  const totalDays = days || Math.ceil((hoursNeeded * 60) / (dailyMinutes * adherence)) || 30;
  const hoursAvailable = (totalDays * dailyMinutes * adherence) / 60;
  const projected = projectLevel(startLevel, hoursAvailable, factor);
  const feasible = projected + 1e-6 >= targetLevel;
  const notes = [];
  const L = i => levelLabel(course, i);
  const LP = x => { const f = x - Math.floor(x); return f > 0.12 && Math.floor(x) < 6 ? `${levelLabel(course, Math.floor(x))} (≈${Math.round(f * 100)}% of the way to ${levelLabel(course, Math.floor(x) + 1)})` : levelLabel(course, Math.round(x)); };

  const daysAt = Math.ceil((hoursNeeded * 60) / dailyMinutes);
  notes.push(`${L(startLevel)} → ${L(targetLevel)}: about ${daysAt} days at ${dailyMinutes} min/day if you study every day (≈${Math.round(hoursNeeded)} hours).${tr.why ? ` Shortened because you already know a related language (${tr.why}).` : ''}`);
  if (days) {
    notes.push(`At ${dailyMinutes} min/day over ${totalDays} days (assuming ~${Math.round(adherence * 100)}% of days studied) you have ≈${Math.round(hoursAvailable)} hours.`);
    if (!feasible) {
      const needMin = Math.ceil((hoursNeeded * 60) / (totalDays * adherence));
      notes.push(`Realistically this reaches about ${LP(projected)}, not ${L(targetLevel)}. To reach ${L(targetLevel)} in this timeframe you would need ≈${needMin} min/day, or a longer timeline.`);
    } else notes.push(`${L(targetLevel)} is a realistic target for this timeline if you keep the pace.`);
  } else {
    notes.push(`Self-paced: at ${dailyMinutes} min/day, ${L(targetLevel)} is roughly ${Math.round(totalDays / 30)} months away.`);
  }
  if (targetLevel >= 3 && course.framework !== 'textual') notes.push('From B1 upward, app study alone is rarely enough: plan regular conversation with real speakers and extensive listening/reading outside the app.');
  if (course.framework === 'textual') notes.push('For this language the plan targets reading and translation competence; there is no speaking community benchmark.');
  notes.push('These are estimates, not guarantees. The plan re-calibrates as your measured performance changes.');

  // Map authored units onto the timeline.
  const usable = course.units.filter(u => levelIdx(u.level) > startLevel - 0.25 && levelIdx(u.level) <= Math.ceil(targetLevel));
  const nWeeks = Math.max(1, Math.ceil(totalDays / 7));
  const weekHours = (7 * dailyMinutes * adherence) / 60;
  const lvlAtWeek = w => projectLevel(startLevel, weekHours * w, factor);
  const weeks = [];
  const lastAuthored = Math.max(...course.units.map(u => levelIdx(u.level)));
  // Weeks during which projected level is still within authored content get units in order.
  const authoredWeeks = Math.max(1, [...Array(nWeeks)].findIndex((_, i) => lvlAtWeek(i + 1) > lastAuthored + 0.5) + 1 || nWeeks);
  for (let w = 1; w <= nWeeks; w++) {
    const lv = Math.min(targetLevel, lvlAtWeek(w));
    const beyond = !usable.length || (w > authoredWeeks && lv > lastAuthored + 0.5);
    const unit = usable.length ? usable[Math.min(usable.length - 1, Math.floor(((w - 1) / authoredWeeks) * usable.length))] : null;
    const focus = unit ? [unit] : [];
    weeks.push({
      week: w, start: startDate + (w - 1) * 7 * 864e5, level: lv,
      unit: beyond ? null : unit?.n,
      objectives: beyond
        ? [`Authored units for ${course.name} end at ${L(lastAuthored)}. Continue with the real-sentence bands (Practice, Immersion) and the Advanced Lab — authentic reading, C-tests and summary writing — plus conversation with real speakers.`]
        : [unit ? `Unit ${unit.n}: ${unit.title} — ${unit.goal}` : 'Consolidate and review', ...(unit?.can?.slice(0, 2) || [])],
      targets: { vocab: Math.round(interpolate(VOCAB_TARGET, lv)), minutes: Math.round(7 * dailyMinutes) },
      focusUnits: focus.map(u => u.n),
    });
  }
  const months = [];
  for (let m = 1; m <= Math.ceil(nWeeks / 4.345); m++) {
    const w = Math.min(nWeeks, Math.round(m * 4.345));
    const lv = Math.min(targetLevel, lvlAtWeek(w));
    months.push({ month: m, level: lv, label: L(lv), vocab: Math.round(interpolate(VOCAB_TARGET, lv)), assessment: true,
      milestone: `By the end of month ${m}: about ${L(lv)}${lv < targetLevel ? ' (on the way)' : ''}; monthly assessment with unseen items.` });
  }
  return { hoursNeeded, hoursAvailable, projected, feasible, totalDays, factor, notes, weeks, months, mix: strandMix(objectives, weakSkills, startLevel), difficulty: diff, transfer: tr };
}

function interpolate(arr, x) { const i = Math.floor(x), f = x - i; return i >= arr.length - 1 ? arr[arr.length - 1] : arr[i] + f * (arr[i + 1] - arr[i]); }
function levelIdx(l) { return ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(l); }

/**
 * Split a daily budget across active languages by status. Maintenance languages always get a
 * minimum session so skills don't decay.
 */
export const STATUS = {
  primary: { label: 'Primary focus', weight: 4 }, secondary: { label: 'Secondary focus', weight: 2 }, casual: { label: 'Casual learning', weight: 1 },
  maintenance: { label: 'Maintenance', weight: 0.6, min: 5 }, paused: { label: 'Temporarily paused', weight: 0 }, mastered: { label: 'Previously mastered', weight: 0.4, min: 5 },
};
export function allocateMinutes(total, courses) {
  const active = courses.filter(c => (STATUS[c.status]?.weight ?? 1) > 0);
  if (!active.length) return {};
  const out = {};
  let rem = total;
  for (const c of active) { const min = STATUS[c.status]?.min || 0; if (min) { out[c.id] = Math.min(min, rem); rem -= out[c.id]; } }
  const flex = active.filter(c => !STATUS[c.status]?.min);
  const wsum = flex.reduce((a, c) => a + STATUS[c.status].weight, 0);
  for (const c of flex) out[c.id] = (out[c.id] || 0) + (wsum ? Math.round(rem * STATUS[c.status].weight / wsum) : 0);
  if (!flex.length && active.length) { const share = Math.round(rem / active.length); for (const c of active) out[c.id] += share; }
  return out;
}
