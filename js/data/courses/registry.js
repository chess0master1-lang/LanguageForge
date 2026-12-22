// The course registry the app uses. It starts with a light summary of every course (parts.js, generated) and loads the files
// of one course when it is needed, so opening the app does not fetch the material of every language.
// index.js fills the same COURSES object with everything at once, for scripts and tests.
import { makeCourse } from './_make.js';
import { STUBS, PARTS } from './parts.js';
export { LEVELS, TEXT_LEVELS, levelIndex, lookupWord } from './_make.js';

/** Course id → course. `stub: true` marks a summary: names, looks and the levels on offer, but no lessons, words or texts. */
export const COURSES = Object.fromEntries(Object.entries(STUBS).map(([id, s]) => [id, {
  id, framework: 'cefr', tts: [], ...s, stub: true, vocab: [], grammar: [], sounds: [], verbs: [], persons: [], articles: [], sources: [], writing: [], ui: {}, byVocabId: {}, index: new Map(),
  units: (s.units || []).map(level => ({ n: 1, level })), texts: (s.texts || []).map(level => ({ level })),
  dialogues: (s.talk || []).map(level => ({ level })), scenarios: [],
}]));

/** Merge an extension (more units, words, grammar, texts…) into a built course and rebuild its indexes. */
export function extend(course, x) {
  if (!x) return course;
  const verbs = course.verbs.map(v => {
    const more = (x.verbs || []).find(m => m.inf === v.inf);
    return more ? { ...v, tenses: { ...v.tenses, ...more.tenses } } : v;
  });
  for (const m of x.verbs || []) if (!verbs.some(v => v.inf === m.inf)) verbs.push(m);
  const cat = k => [...(course[k] || []), ...(x[k] || [])];
  return makeCourse({
    ...course, ...(x.meta || {}),
    units: cat('units'), vocab: cat('vocab'), grammar: cat('grammar'), dialogues: cat('dialogues'), texts: cat('texts'),
    sounds: cat('sounds'), scenarios: cat('scenarios'), sources: cat('sources'), writing: cat('writing'), verbs,
    ui: { ...(course.ui || {}), ...(x.ui || {}) },
  });
}

const pending = new Map();
/** Load the written material of one course (its base file and extensions, in their fixed order). Resolves to the course, or null. */
export function loadCourse(id) {
  if (!COURSES[id]?.stub) return Promise.resolve(COURSES[id] || null);
  if (!pending.has(id)) {
    const [base, ...more] = PARTS[id];
    pending.set(id, Promise.all([base, ...more].map(([file]) => import(`./${file}.js`))).then(mods => {
      if (COURSES[id].stub) COURSES[id] = more.reduce((c, [, name], i) => extend(c, mods[i + 1][name][id]), mods[0][base[1]]);
      return COURSES[id];
    }).catch(e => { pending.delete(id); throw e; }));   // a failed download can be tried again
  }
  return pending.get(id);
}

export function levelLabel(course, idx) {
  const L = course?.framework === 'textual'
    ? ['Pre-reading', 'Foundations', 'Guided reading', 'Independent reading', 'Standard texts', 'Advanced texts', 'Specialist']
    : ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  return L[Math.max(0, Math.min(6, Math.round(idx)))];
}
