// Course structure: sections (difficulty bands) → units → lessons, for every course.
//
// Authored units get lessons for each block of new words, each grammar topic, the dialogues, role-plays, readings
// and writing tasks at their level, plus speaking, review and a unit test. Units built from real sentence packs get
// “learn” lessons of five sentences each, then words in context, listening, speaking, writing, reading, review and a
// unit test. Every lesson is a fixed set of exercises (seeded by its id), so it can be repeated and completed.
import * as X from './exercises.js';
import { cardId, ensureCourse } from './learner.js';
import { questionExercise } from './speaking.js';
import { masteryStage } from './fsrs.js';
import { levelIndex } from '../data/courses/_make.js';
import { scriptOf } from '../data/scripts.js';
import { mistakeItems } from './mistakes.js';
import { cultureChecks } from '../data/culture.js';

export const LEARN_SENTENCES = 5;
export const LEARN_WORDS = 6;
const LETTERS_PER_LESSON = 6;

// ---- seeded randomness: the same lesson id always gives the same lesson -----------------------------------------
function seeded(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const shuffled = (arr, rnd) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---- indexes -----------------------------------------------------------------------------------------------------
const indexCache = new WeakMap();
function index(course) {
  let ix = indexCache.get(course);
  if (ix) return ix;
  const byUnit = new Map();
  for (const v of course.vocab) { if (!byUnit.has(v.u)) byUnit.set(v.u, []); byUnit.get(v.u).push(v); }
  // Level-based material (dialogues, role-plays, texts, writing tasks) is shared out over the units of that level.
  const unitsAt = lvl => course.units.filter(u => u.level === lvl && !u.corpus);
  const share = (list, kind) => {
    const out = new Map();
    const byLevel = {};
    for (const x of list || []) {
      // Material tied to a unit (dialogues with u:) goes to that unit; the rest is shared over the units of its level.
      if (x.u != null && course.units.some(u => u.n === x.u && !u.corpus)) { if (!out.has(x.u)) out.set(x.u, []); out.get(x.u).push(x); continue; }
      (byLevel[x.level] = byLevel[x.level] || []).push(x);
    }
    for (const [lvl, xs] of Object.entries(byLevel)) {
      const us = unitsAt(lvl);
      if (!us.length) continue;
      xs.forEach((x, i) => { const u = us[i % us.length].n; if (!out.has(u)) out.set(u, []); out.get(u).push(x); });
    }
    return out;
  };
  // Sound pairs, one contrast a unit from the second unit on; reacting conversations over the units of their level.
  const teach = course.units.filter(u => !u.corpus && byUnit.get(u.n)?.some(v => !v.sentence)), core = course.units.filter(u => u.part === 'Core words');
  const host = teach.length ? teach.slice(1) : core, sounds = new Map();
  if (course.framework !== 'textual') X.pairSounds(course).slice(0, host.length).forEach((s, i) => sounds.set(host[i].n, s));
  const talks = new Map();
  for (const [L, d] of Object.entries(course.talk?.levels || {})) {
    const at = teach.filter(u => u.level === L), us = at.length ? at : course.units.filter(u => u.talk && u.level === L);
    if (us.length) (d.talks || []).forEach((t, i) => { const n = us[Math.floor(i * us.length / d.talks.length)].n; if (!talks.has(n)) talks.set(n, []); talks.get(n).push(t); });
  }
  ix = { byUnit, sounds, talks, dialogues: share(course.dialogues, 'd'), scenarios: share(course.scenarios, 's'), texts: share(course.texts, 't'), writing: share(course.writing, 'w') };
  indexCache.set(course, ix);
  return ix;
}
/** Dialogues, role-plays and texts by the unit that teaches them. */
export const materialByUnit = course => { const { dialogues, scenarios, texts } = index(course); return { dialogues, scenarios, texts }; };
// A sentence keeps its place in the unit (`at`) when others are held back later, so a lesson already done never stands for sentences not yet met.
const learnPart = (v, i) => Math.floor((v.at ?? i) / LEARN_SENTENCES) + 1, wordPart = (v, i) => Math.floor((v.at ?? i) / LEARN_WORDS) + 1;
/** The reacting conversation behind a unit lesson id like “3.talk.1”, or null. */
export function talkOf(course, lessonId) {
  const m = /^(\d+)\.talk\.(\d+)$/.exec(lessonId || ''), t = m && index(course).talks.get(Number(m[1]))?.[m[2] - 1];
  if (!t) return null;
  const at = Object.entries(course.talk.levels).find(([, d]) => d.talks?.includes(t));
  return { talk: t, level: at[0] };
}
/** The words a finished block introduced. Letter, grammar and sound blocks introduce none. */
export const wordsMet = b => (b.id === 'new' && b.intro?.kind === 'vocab' ? b.intro.items : []);
/** The lesson after this one: in the same unit, else the first of the next unit. */
export function lessonAfter(course, lessonId) {
  const all = orderedUnits(course), i = all.findIndex(u => u.n === Number(String(lessonId).split('.')[0])); if (i < 0) return null;
  const ls = unitLessons(course, all[i]), k = ls.findIndex(l => l.id === lessonId);
  if (ls[k + 1]) return ls[k + 1];
  for (const u of all.slice(i + 1)) { const x = unitLessons(course, u); if (x.length) return x[0]; }
  return null;
}
/** Vocabulary (words or sentences) introduced in unit n. */
export function unitItems(course, n) { return index(course).byUnit.get(n) || []; }

// ---- unit order ---------------------------------------------------------------------------------------------------
// Authored units are taught level by level (extension units written later for a lower level slot in at that level),
// then the real-sentence units (already in band order), then scripture readings.
const partOf = u => (!u.corpus ? 0 : /^Scripture/.test(u.part || '') ? 2 : 1);
// Within a level, generated and corpus units follow a teaching order: orientation → vocabulary → spoken requests →
// patterns → forms → sounds → frequency words → real sentences → reading → comprehension → listening.
const KIND_ORDER = ['Profile', 'Topics', 'Everyday', 'Patterns', 'Forms', 'Sounds', 'Pronunciation', 'Culture', 'Register', 'Core words', 'Real sentences', 'Reading', 'Wikipedia reading', 'Spoken corpus', 'Spoken Naija', 'Breton treebank', 'Comprehension', 'Listening', 'Dictation'];
const kindRank = u => { const i = KIND_ORDER.indexOf(u.part || ''); return i < 0 ? 50 : i; };
const corpusLevel = u => (u.part === 'Profile' ? -1 : levelIndex(u.section || u.level));
const orderCache = new WeakMap();
export function orderedUnits(course) {
  let list = orderCache.get(course);
  if (!list) {
    list = course.units.map((u, i) => [u, i]).sort((a, b) => partOf(a[0]) - partOf(b[0]) || (a[0].corpus ? corpusLevel(a[0]) - corpusLevel(b[0]) || kindRank(a[0]) - kindRank(b[0]) : levelIndex(a[0].level) - levelIndex(b[0].level)) || a[1] - b[1]).map(x => x[0]);
    orderCache.set(course, list);
  }
  return list;
}

/**
 * Units the learner has skipped (placement, "I already know this", accelerate). `cs.skipUnits` names the last skipped
 * unit in course order. `cs.legacySkip` keeps a value saved before units were split into many small ones (see
 * store.js), when sentence courses had one unit per band (1-5, or 101-105 after authored units).
 */
export function skippedUnits(state, course) {
  const cs = state.courses[course.id] || {};
  const out = new Set();
  const order = orderedUnits(course);
  if (cs.skipUnits) {
    const i = order.findIndex(u => u.n === cs.skipUnits);
    if (i >= 0) order.slice(0, i + 1).forEach(u => out.add(u.n));
  }
  const L = cs.legacySkip;
  if (L) {
    const bandIx = u => ['A1', 'A2', 'B1', 'B2', 'C1'].indexOf(u.section || u.level);
    for (const u of order) {
      if (u.corpus && /^Scripture/.test(u.part || '')) continue;
      if (course.corpus ? (u.corpus && bandIx(u) >= 0 && bandIx(u) < L)
        : L < 100 ? (!u.corpus && u.n <= L)
          : (!u.corpus || (bandIx(u) >= 0 && bandIx(u) < L - 100))) out.add(u.n);
    }
  }
  return out;
}

// ---- lesson outlines ---------------------------------------------------------------------------------------------
const KIND_TITLE = { learn: 'Learn', words: 'Words in context', listen: 'Listening', speak: 'Speaking', write: 'Writing', read: 'Reading', sounds: 'Hear the difference', talk: 'Conversation', review: 'Review', test: 'Unit test', grammar: 'Grammar', dialogue: 'Dialogue', roleplay: 'Role-play', letters: 'Letters', audio: 'Audio lesson (hands-free)' };
export const KIND_SKILL = { learn: 'vocabulary', words: 'vocabulary', listen: 'listening', speak: 'speaking', talk: 'speaking', sounds: 'pronunciation', write: 'writing', read: 'reading', review: 'mixed', test: 'mixed', grammar: 'grammar', dialogue: 'listening', roleplay: 'speaking', letters: 'script', audio: 'listening' };

// A hands-free audio lesson needs native recordings or a language the device can be asked to speak.
const hasAudio = (course, items) => !!(course.tts?.length || items.some(v => v.audio));

/** The lessons of one unit, as descriptors { id, unit, kind, k, title }. */
export function unitLessons(course, unit) {
  const ix = index(course);
  const items = unitItems(course, unit.n);
  const L = [];
  const add = (kind, k, title, extra = false) => L.push({ id: `${unit.n}.${kind}${k ? `.${k}` : ''}`, unit: unit.n, kind, k: k || 0, title: title || KIND_TITLE[kind], ...(extra ? { extra } : {}) });
  const sentences = items.filter(v => v.sentence), words = items.filter(v => !v.sentence);
  if (!items.length) {
    if (unit.part === 'Comprehension') { course.grammar.filter(g => g.u === unit.n && g.intro).forEach((g, i) => add('grammar', i + 1, g.title)); (course.comprehension || []).filter(t => t.u === unit.n).forEach((t, i) => add('read', t.nth ?? i + 1, `${t.audio ? 'Listen' : 'Passage'}: ${t.title}`)); if (L.length) { add('test'); return L; } }
    // a unit that is only grammar (the generated “How <language> works” profile): its topics are its lessons
    const gs = course.grammar.filter(g => g.u === unit.n);
    if (gs.length) { gs.forEach((g, i) => add('grammar', i + 1, g.title)); return L; }
    const letters = scriptOf(course)?.letters || [];
    if (course.script !== 'latin' && letters.length && unit === course.units[0]) {
      for (let k = 1; k <= Math.ceil(letters.length / LETTERS_PER_LESSON); k++) add('letters', k, `${course.script === 'han' ? 'Characters' : 'Letters'} ${k}: ${letters.slice((k - 1) * LETTERS_PER_LESSON, k * LETTERS_PER_LESSON).map(l => l.g).join(' ')}`);
      add('review', 0, 'Letters review');
    }
    return L;
  }
  // generated units carry an explanation (a grammar entry on the unit): it is taught before anything is practised
  const intro = course.grammar.filter(g => g.u === unit.n && g.intro);
  intro.forEach((g, i) => add('grammar', i + 1, g.title));
  if (sentences.length && !words.length) {
    const parts = [...new Set(sentences.map(learnPart))], n = Math.max(...parts);
    for (const k of parts) add('learn', k, `Learn ${k} of ${n}`);
    // Dictation-only units (native recordings without English): listening lessons only.
    if (sentences.every(v => !v.en?.[0])) { add('listen'); if (hasAudio(course, items)) add('audio'); add('review'); add('test'); return L; }
    add('words'); add('listen'); add('speak'); if (hasAudio(course, items)) add('audio'); add('write'); add('read'); add('review'); add('test');
    return L;
  }
  const parts = new Map(); words.forEach((v, i) => parts.set(wordPart(v, i), [...(parts.get(wordPart(v, i)) || []), v])); const n = Math.max(0, ...parts.keys());
  // Titles name the first words: in the language for Latin-script courses, by meaning otherwise (mixed-direction titles read badly).
  const name = v => (course.script === 'latin' ? v.t : String(v.g || v.t).split(/[;(]/)[0].trim());
  for (const [k, ws] of parts) add('learn', k, `New words ${k} of ${n}: ${ws.slice(0, 3).map(name).join(', ')}…`);
  course.grammar.filter(g => g.u === unit.n && !g.intro).forEach((g, i) => add('grammar', intro.length + i + 1, `Grammar: ${g.title}`));
  (ix.dialogues.get(unit.n) || []).forEach((d, i) => add('dialogue', i + 1, `Dialogue: ${d.title}`));
  (ix.scenarios.get(unit.n) || []).forEach((sc, i) => add('roleplay', i + 1, `Role-play: ${sc.title}`));
  (ix.texts.get(unit.n) || []).forEach((t, i) => add('read', i + 1, `Reading: ${t.title}`));
  // `extra`: added after learners had finished units, so a finished unit stays finished without them
  if (ix.sounds.has(unit.n)) add('sounds', 0, `Hear the difference: ${ix.sounds.get(unit.n).name}`, true);
  add('speak');
  (ix.talks.get(unit.n) || []).forEach((t, i) => add('talk', i + 1, `Conversation: ${t.title}`, true));
  if (hasAudio(course, items)) add('audio');
  add('write', 0, (ix.writing.get(unit.n) || []).length ? `Writing: ${(ix.writing.get(unit.n))[0].prompt.slice(0, 60)}…` : 'Writing');
  add('review'); add('test');
  return L;
}

/** Sections → units → lessons for a whole course, with totals. Cached per course. */
const outlineCache = new WeakMap();
export function courseOutline(course) {
  if (outlineCache.has(course)) return outlineCache.get(course);
  const sections = [];
  let units = 0, lessons = 0;
  for (const u of orderedUnits(course)) {
    const ls = unitLessons(course, u);
    if (!ls.length) continue;
    const name = u.corpus ? `${u.part || 'Sentences'} ${u.section || u.level}` : `${course.framework === 'textual' ? 'Stage' : 'Level'} ${u.level}`;
    let sec = sections[sections.length - 1];
    if (!sec || sec.name !== name) sections.push(sec = { name, level: u.level, units: [], part: partOf(u) });
    sec.units.push({ unit: u, lessons: ls });
    units++; lessons += ls.length;
  }
  const out = { sections, units, lessons };
  outlineCache.set(course, out);
  return out;
}

// ---- completion ---------------------------------------------------------------------------------------------------
export function lessonsDone(state, courseId) { return state.courses[courseId]?.lessonsDone || {}; }
export function markLessonDone(state, courseId, lessonId, score, now = Date.now()) {
  const cs = ensureCourse(state, courseId);
  cs.lessonsDone = cs.lessonsDone || {};
  const prev = cs.lessonsDone[lessonId];
  cs.lessonsDone[lessonId] = { t: now, score: Math.round((score || 0) * 100) / 100, best: Math.max(prev?.best || 0, score || 0), n: (prev?.n || 0) + 1 };
  return cs.lessonsDone[lessonId];
}
/** A unit is complete when its test is passed (80%+) or all its lessons are done. */
export function unitComplete(state, course, unit) {
  const done = lessonsDone(state, course.id);
  const ls = unitLessons(course, unit);
  const test = ls.find(l => l.kind === 'test');
  return !!ls.length && ((test && (done[test.id]?.best || 0) >= 0.8) || ls.every(l => l.extra || done[l.id]));
}
/** Is this unit below the learner's placement, or skipped? */
export function unitBelowLearner(state, course, u, skipped = skippedUnits(state, course)) {
  const cs = state.courses[course.id] || {};
  return skipped.has(u.n) || (cs.placed != null && levelIndex(u.level) < Math.floor(cs.placed));
}
/** The next lesson to do: the first unfinished lesson in the first unfinished unit the learner has not skipped. */
export function nextLesson(state, course, fromUnit = null) {
  const done = lessonsDone(state, course.id);
  const skipped = skippedUnits(state, course);
  const order = orderedUnits(course);
  const from = fromUnit == null ? 0 : Math.max(0, order.findIndex(u => u.n === fromUnit));
  for (const u of order.slice(from)) {
    if (fromUnit == null && unitBelowLearner(state, course, u, skipped)) continue;
    if (fromUnit == null && unitComplete(state, course, u)) continue;
    const l = unitLessons(course, u).find(x => !done[x.id]);
    if (l) return l;
  }
  return null;
}

/** Progress through the course structure, for the course map and progress report. */
export function courseProgress(state, course) {
  const outline = courseOutline(course);
  const done = lessonsDone(state, course.id);
  const skipped = skippedUnits(state, course);
  let lessonsDoneN = 0, unitsDone = 0, unitsSkipped = 0;
  const sections = outline.sections.map(sec => {
    let sd = 0, sl = 0, su = 0;
    for (const { unit, lessons } of sec.units) {
      const d = lessons.filter(l => done[l.id]).length;
      sd += d; sl += lessons.length; lessonsDoneN += d;
      if (skipped.has(unit.n)) unitsSkipped++;
      else if (d && unitComplete(state, course, unit)) { unitsDone++; su++; }
    }
    return { name: sec.name, level: sec.level, units: sec.units.length, unitsDone: su, lessons: sl, lessonsDone: sd };
  });
  return { units: outline.units, lessons: outline.lessons, unitsDone, unitsSkipped, lessonsDone: lessonsDoneN, sections, next: nextLesson(state, course) };
}
export function lessonById(course, id) {
  const n = Number(String(id).split('.')[0]);
  const unit = course.units.find(u => u.n === n);
  return unit ? unitLessons(course, unit).find(l => l.id === id) || null : null;
}

// ---- building a lesson --------------------------------------------------------------------------------------------
const noCard = e => e && ({ ...e, cardId: e.cardId });
function forced(course, state, v, type, opts) {
  const card = state.cards[cardId(course.id, 'v', v.id)];
  return X.vocabExercise(course, v, card, { ...opts, forceType: type });
}
const asSentence = v => ({ t: v.t, en: v.en?.[0] ?? v.g, alts: v.alts, audio: v.audio, tr: v.tr, lvl: levelIndex(v.lvl || 'A1') });

/**
 * Build the exercises for a lesson. Returns { blocks, lesson, unit, next } in the same shape as the daily lesson, so
 * the lesson screen can run it.
 */
export function buildUnitLesson(state, course, lessonId, opts = {}) {
  const lesson = lessonById(course, lessonId);
  if (!lesson) return { blocks: [], lesson: null };
  const unit = course.units.find(u => u.n === lesson.unit);
  const rnd = seeded(`${course.id}|${lessonId}|${(lessonsDone(state, course.id)[lessonId]?.n || 0)}`);
  const o = { ...opts, rnd };
  const items = unitItems(course, unit.n);
  const sentences = items.filter(v => v.sentence), words = items.filter(v => !v.sentence);
  const ix = index(course);
  const blocks = [];
  const block = (id, title, strand, objective, its, extra = {}) => { const list = its.filter(Boolean); if (list.length) blocks.push({ id, title, strand, objective, items: list, ...extra }); };
  const isCorpus = sentences.length && !words.length;
  const pool = isCorpus ? sentences : words;
  const examples = words.filter(v => v.ex).map(v => ({ t: v.ex[0], en: v.ex[1], tr: null, lvl: levelIndex(v.lvl || 'A1') }));
  const fromGloss = (t, e) => ({ t, en: X.splitGloss(e).en, tr: X.splitGloss(e).tr, lvl: levelIndex(unit.level) });
  // Speaking material: the unit's example sentences, grammar examples and dialogue lines; the words themselves if
  // nothing longer exists.
  let speakable = isCorpus ? sentences.filter(v => v.en?.[0]).map(asSentence) : [...examples, ...course.grammar.filter(g => g.u === unit.n).flatMap(g => (g.examples || []).map(([t, e]) => fromGloss(t, e))),
    ...(ix.dialogues.get(unit.n) || []).flatMap(d => d.lines.map(([, t, e]) => fromGloss(t, e)))];
  if (!speakable.length) speakable = words.map(v => ({ t: v.t, en: String(v.g).split(';')[0], tr: v.tr || null, lvl: levelIndex(v.lvl || unit.level) }));

  switch (lesson.kind) {
    case 'audio': break; // played by the audio view (js/views/audio.js), not as exercises
    case 'talk': break;  // held in the conversation view (js/views/talk.js)
    case 'sounds': {
      const usable = x => x.pairs.some((_, i) => X.minimalPairExercise(course, x, i, rnd, !!opts.tts));
      // Without a voice, a contrast that needs one gives way to a contrast with transcriptions.
      const mine = ix.sounds.get(unit.n), s = usable(mine) ? mine : (course.soundPairs || [])[Math.max(0, [...ix.sounds.values()].indexOf(mine)) % (course.soundPairs?.length || 1)];
      if (!s) break;
      const pr = s.pairs.map((p, i) => i), hear = k => shuffled(pr, rnd).slice(0, 6).map(i => X.minimalPairExercise(course, s, i, rnd, !!opts.tts)).map(e => e && k ? { ...e, cardId: null } : e);
      block('sounds', s === mine ? lesson.title : `Hear the difference: ${s.name}`, 'language', opts.tts ? 'The two words differ in one sound. First tell them apart by ear.' : 'The two words differ in one sound. No voice is available here, so you work from the transcription.', [...hear(0), ...hear(1)], { intro: { kind: 'pairs', s } });
      if (opts.tts) block('say', 'Now say both', 'output', 'Say one word, then the other, and make the difference clear.', shuffled(pr, rnd).slice(0, 3).flatMap(i => { const [a, b, ga, gb, , , ra, rb] = s.pairs[i]; return [[a, ga, ra], [b, gb, rb]].map(([t, en, tr]) => { const e = X.speakingExercise(course, { t, en, tr: tr || null, lvl: 1 }, 'shadow', o); return e && { ...e, cardId: null, cardKind: null, cardRef: null }; }); }));
      break;
    }
    case 'letters': {
      const letters = scriptOf(course)?.letters || [];
      const idx = [...Array(letters.length).keys()].slice((lesson.k - 1) * LETTERS_PER_LESSON, lesson.k * LETTERS_PER_LESSON);
      block('new', lesson.title, 'language', 'Meet each letter, then recognise and write it.', idx.flatMap(i => [X.letterExercise(course, i, 'letter', o), X.letterExercise(course, i, 'letterpick', o)]), { intro: { kind: 'letters', idx } });
      if (course.script !== 'han') block('trace', 'Write the letters', 'language', 'Trace each letter once. The app measures how well your line covers the shape; stroke order is not checked.', idx.map(i => X.traceExercise(course, i)));
      const met = new Set([...Array(lesson.k * LETTERS_PER_LESSON).keys()]), now = new Set(idx), withNew = X.wordsFrom(course, met, 7, now), has = new Set(withNew);
      const src = [...shuffled(withNew.slice(0, 18), rnd), ...(withNew.length < 6 ? shuffled(X.wordsFrom(course, met).filter(v => !has.has(v)).slice(0, 18), rnd) : [])].slice(0, 6);   // the course's own words come first, then the most frequent
      block('letterwords', 'Real words from these letters', 'language', 'Every letter in these words is one you have met.', [...(opts.tts ? src.slice(0, 4).map(v => X.firstLetterExercise(course, v, rnd)) : []), ...src.map(v => X.spellExercise(course, v, rnd))]);
      break;
    }
    case 'learn': {
      const slice = pool.filter((v, i) => (isCorpus ? learnPart : wordPart)(v, i) === lesson.k);
      const types = isCorpus ? ['choose', 'order', 'listen', 'recall'] : ['choose', 'recognize', 'listen', 'recall'];
      const ex = types.flatMap(t => slice.map(v => forced(course, state, v, t === 'listen' && !opts.tts && !v.audio ? (isCorpus ? 'cloze' : 'recall') : t, o)));
      block('new', lesson.title, 'language', isCorpus ? 'Meet five real sentences, then understand, rebuild, hear and recall each one.' : 'Meet the new words, then recognise, hear and recall each one.', ex, { intro: { kind: 'vocab', items: slice, newWords: Object.fromEntries(slice.filter(v => v.nw).map(v => [v.id, v.nw])), lookup: true } });
      // From memory, out loud (or typed when speaking is paused): the words just learned, one after another. A miss returns at the end.
      if (!isCorpus && course.framework !== 'textual') block('say', 'Say it from memory', 'output', 'See the meaning, say the word. What does not come yet returns at the end of the stack.',
        shuffled(slice, rnd).slice(0, 5).map(v => ({ ...X.speakingExercise(course, { t: v.t, en: String(v.g).split(';')[0], tr: v.tr || null, lvl: levelIndex(v.lvl || unit.level) }, 'produce', o), stack: 1, facetOf: cardId(course.id, 'v', v.id) })));
      break;
    }
    case 'words': {
      const ex = shuffled(pool, rnd).slice(0, 12).map(v => forced(course, state, v, isCorpus || v.ex ? 'cloze' : 'recognize', o));
      block('words', 'Words in context', 'language', 'Fill each gap with the missing word, using the whole sentence as your clue.', ex);
      break;
    }
    case 'listen': {
      const src = isCorpus ? shuffled(sentences, rnd).slice(0, 10) : [];
      const ex = isCorpus ? src.map((v, i) => forced(course, state, v, opts.tts || v.audio ? (i % 2 ? 'listen' : 'hear') : 'choose', o))
        : shuffled(examples, rnd).slice(0, 10).map((s, i) => (opts.tts && i % 2 === 0 && X.sentenceExercise(course, s, 'hear', { ...o, pool: examples })) || X.sentenceExercise(course, s, opts.tts ? 'dictation' : 'translate', o));
      block('listen', 'Listening', 'input', opts.tts ? 'Understand by ear first, then write what you hear.' : 'No voice is available for this language on this device, so this lesson trains reading for meaning instead.', ex);
      break;
    }
    case 'speak': {
      const src = shuffled(speakable, rnd).slice(0, 10);
      const ex = src.map((s, i) => X.speakingExercise(course, s, i % 2 ? 'produce' : 'shadow', o));
      // Two real questions to answer freely, where the course has them (js/core/speaking.js).
      if (course.framework !== 'textual') { const a = questionExercise(course, levelIndex(unit.level), { rnd }), b = questionExercise(course, levelIndex(unit.level), { rnd }); if (a) ex.push(a); if (b && b.prompt !== a.prompt) ex.push(b); }
      // Every speaking lesson ends with a timed talk from the shared A1–C1 speaking path at the unit's level.
      if (course.framework !== 'textual') ex.push(X.talkExercise(course, levelIndex(unit.level), { rnd }));
      block('speaking', 'Speaking', 'output', 'Shadow the model voice, say sentences from English, answer real questions in your own words, then talk freely on a set task.', ex);
      break;
    }
    case 'write': {
      const src = shuffled(isCorpus ? sentences.filter(v => v.en?.[0]).map(asSentence) : speakable, rnd).slice(0, 8);
      const ex = src.map(s => X.sentenceExercise(course, s, 'translate', o));
      const lvl = levelIndex(unit.level);
      const fw = X.freeWriteExercise(course, lvl, rnd);
      const task = (ix.writing.get(unit.n) || [])[0];
      const targets = isCorpus ? sentences.slice(0, 40).flatMap(v => v.t.split(/\s+/)).filter(w => w.length > 3).slice(0, 4).map(t => ({ t: t.replace(/[.,!?;:¿¡"“”«»]/g, ''), g: '' })) : words.slice(0, 5);
      const free = task ? { ...fw, prompt: task.prompt, sub: task.sub, model: task.model, rubric: (fw.rubric || []).filter(r => !r.endsWith(': done.')), targets: (task.use || []).map(t => course.vocab.find(v => v.t === t) || { t, g: '' }) } : { ...fw, targets };
      block('writing', lesson.title, 'output', 'Write each sentence from English, then write freely using this unit’s words.', [...ex, free]);
      break;
    }
    case 'read': {
      if (unit.part === 'Comprehension') {
        const t = (course.comprehension || []).filter(x => x.u === unit.n).find((x, i) => (x.nth ?? i + 1) === lesson.k);
        if (t) block(t.audio ? 'listening' : 'reading', `${t.audio ? 'Listen' : 'Read'}: ${t.title}`, 'input', t.audio ? 'Listen to the recorded passage and answer the questions in the language; the transcript follows each answer.' : 'Read the passage in the language and answer the questions in the language.', X.mcqComprehension(course, t, rnd));
        break;
      }
      if (isCorpus) {
        const src = shuffled(sentences, rnd).slice(0, 12);
        block('reading', 'Reading', 'input', 'Read each sentence and choose what it means, then pick the right sentence for an English meaning.', [...src.slice(0, 8).map(v => forced(course, state, v, 'choose', o)), ...src.slice(8).map(v => forced(course, state, v, 'choosetl', o))]);
      } else {
        const t = (ix.texts.get(unit.n) || [])[lesson.k - 1];
        if (t) block('input', `Read: ${t.title}`, 'input', 'Read the text, then answer the questions.', X.comprehensionExercises(course, t, 'text'), { context: { d: t, k: 'text' } });
      }
      break;
    }
    case 'dialogue': {
      const d = (ix.dialogues.get(unit.n) || [])[lesson.k - 1];
      if (d) {
        block('input', `Listen: ${d.title}`, 'input', 'Follow the conversation, then answer the questions.', X.comprehensionExercises(course, d, 'dialogue'), { context: { d, k: 'dialogue' } });
        block('speaking', `Your turn: ${d.title}`, 'output', 'Take one part and reply out loud.', X.dialogueResponses(course, d));
      }
      break;
    }
    case 'roleplay': {
      const sc = (ix.scenarios.get(unit.n) || [])[lesson.k - 1];
      if (sc) block('speaking', `Role-play: ${sc.title}`, 'output', sc.goal || 'Reply out loud to each turn.', X.scenarioResponses(course, sc));
      break;
    }
    case 'grammar': {
      const g = course.grammar.filter(x => x.u === unit.n)[lesson.k - 1];
      if (g) {
        const verb = course.verbs.find(v => g.verbTable?.includes(v.inf));
        const conj = verb ? [0, 1, 2].map(p => verb.tenses[g.tense]?.[p] != null ? X.conjugationExercise(course, verb, g.tense, p) : null) : [];
        const items = [...X.grammarExercises(course, g), ...X.errorFixExercises(course, g), ...conj, ...(g.checks?.length ? cultureChecks(course, g, rnd) : [])];
        // a reading-strategy explanation (Comprehension units) is followed by two guided questions on its first passage
        if (!items.length && g.intro && unit.part === 'Comprehension') { const t = (course.comprehension || []).find(x => x.u === unit.n); if (t) items.push(...X.mcqComprehension(course, t, rnd).slice(0, 2).map(e => ({ ...e, hint: 'Find the sentence the question refers to before choosing.' }))); }
        block('grammar', g.intro ? g.title : `Grammar: ${g.title}`, 'language', g.summary, items, { grammarId: g.id, intro: { kind: 'grammar', g } });
      }
      break;
    }
    case 'review': {
      const now = Date.now();
      const earlier = course.vocab.filter(v => v.u < unit.n || v.u === unit.n);
      const due = earlier.filter(v => { const c = state.cards[cardId(course.id, 'v', v.id)]; return c && c.state !== 'new' && c.due <= now; });
      const weak = earlier.filter(v => { const c = state.cards[cardId(course.id, 'v', v.id)]; return c && masteryStage(c) <= 1; });
      const fill = shuffled(items, rnd);
      const chosen = [...new Set([...shuffled(due, rnd).slice(0, 8), ...shuffled(weak, rnd).slice(0, 4), ...fill])].slice(0, 12);
      const mist = mistakeItems(state, course, 6, now);
      const lettersReview = !items.length ? (scriptOf(course)?.letters || []).map((_, i) => X.letterExercise(course, i, rnd() < 0.5 ? 'letter' : 'letterpick', o)) : [];
      if (mist.length) block('mistakes', 'Your mistakes', 'language', 'Things you got wrong before. Each comes back until you get it right on separate days.', mist);
      block('review', lesson.title, 'language', 'Retrieve what you learned earlier, the weakest and most overdue first.', [...chosen.map(v => X.vocabExercise(course, v, state.cards[cardId(course.id, 'v', v.id)], o)), ...shuffled(lettersReview, rnd).slice(0, 15)]);
      break;
    }
    case 'test': {
      if (unit.part === 'Comprehension') {   // the unit test: ten questions across its passages, no hints
        const ps = (course.comprehension || []).filter(x => x.u === unit.n);
        block('test', `Unit test: ${unit.title}`, 'language', 'Ten questions from this unit’s passages. Score 80% or more to complete the unit.', shuffled(ps.flatMap(t => X.mcqComprehension(course, t, rnd)), rnd).slice(0, 10).map(e => ({ ...e, hint: null, test: true })));
        break;
      }
      const types = isCorpus ? ['recall', 'listen', 'cloze', 'choosetl', 'order'] : ['recall', 'choose', 'listen', 'recall', 'recognize'];
      const src = shuffled(pool, rnd).slice(0, 15);
      const ex = src.map((v, i) => { const t = types[i % types.length]; return forced(course, state, v, t === 'listen' && !opts.tts && !v.audio ? 'recall' : t, o); });
      const gram = course.grammar.filter(g => g.u === unit.n).flatMap(g => X.grammarExercises(course, g)).slice(0, 4);
      block('test', `Unit test: ${unit.title}`, 'language', 'No hints. Score 80% or more to complete the unit.', [...ex, ...gram].map(e => e && { ...e, hint: null, test: true }));
      break;
    }
  }
  const all = courseOutline(course);
  let next = null;
  for (const sec of all.sections) for (const u of sec.units) { const i = u.lessons.findIndex(l => l.id === lessonId); if (i >= 0) next = u.lessons[i + 1] || null; }
  if (!next) { const order = orderedUnits(course); const ui = order.findIndex(u => u.n === unit.n); for (const u of order.slice(ui + 1)) { const ls = unitLessons(course, u); if (ls.length) { next = ls[0]; break; } } }
  return { blocks, lesson, unit, next };
}

/**
 * “Jump here” test for section i: 20 questions without hints, 12 from the section just before it and 8 from all
 * earlier ones, plus up to 4 grammar items from earlier written units. Scoring 80% or more skips everything before
 * the section (see markJump).
 */
export const JUMP_PASS = 0.8;
export function buildJumpTest(state, course, sectionIndex, opts = {}) {
  const outline = courseOutline(course);
  const sec = outline.sections[sectionIndex];
  if (!sec || sectionIndex < 1) return { blocks: [], jump: null };
  const before = outline.sections.slice(0, sectionIndex);
  const prev = before[before.length - 1];
  const rnd = seeded(`${course.id}|jump|${sectionIndex}|${Math.floor((opts.now ?? Date.now()) / 864e5)}`);
  const o = { ...opts, rnd };
  const pool = secs => shuffled(secs.flatMap(s => s.units.flatMap(u => unitItems(course, u.unit.n))), rnd);
  const older = before.slice(0, -1);
  const seen = new Set();
  const picked = [...pool([prev]).slice(0, 12), ...pool(older.length ? older : [prev])].filter(v => !seen.has(v.id) && seen.add(v.id)).slice(0, 20);
  const typesS = ['recall', 'cloze', 'choosetl', 'order', 'listen'], typesW = ['recall', 'choose', 'recognize', 'recall', 'listen'];
  const ex = picked.map((v, i) => { const t = (v.sentence ? typesS : typesW)[i % 5]; return forced(course, state, v, t === 'listen' && !opts.tts && !v.audio ? 'recall' : t, o); });
  const unitNs = new Set(before.flatMap(s => s.units.map(u => u.unit.n)));
  const gram = shuffled(course.grammar.filter(g => unitNs.has(g.u)), rnd).slice(0, 4).map(g => shuffled(X.grammarExercises(course, g), rnd)[0]);
  const items = [...ex, ...gram].filter(Boolean).map(e => ({ ...e, hint: null, test: true }));
  const lastUnit = prev.units[prev.units.length - 1].unit.n;
  return {
    blocks: items.length ? [{ id: 'test', title: `Jump to ${sec.name}`, strand: 'language', objective: `${items.length} questions on everything before ${sec.name}, without hints. Score ${Math.round(JUMP_PASS * 100)}% or more to start there.`, items }] : [],
    jump: { sectionIndex, name: sec.name, lastUnit },
  };
}
/** Record a jump test; on a pass, skip everything before the section. Returns true when passed. */
export function markJump(state, course, jump, score, now = Date.now()) {
  const cs = ensureCourse(state, course.id);
  cs.jumps = cs.jumps || {};
  cs.jumps[jump.sectionIndex] = { t: now, score: Math.round(score * 100) / 100 };
  if (score < JUMP_PASS) return false;
  const order = orderedUnits(course);
  const cur = cs.skipUnits ? order.findIndex(u => u.n === cs.skipUnits) : -1;
  if (order.findIndex(u => u.n === jump.lastUnit) > cur) cs.skipUnits = jump.lastUnit;
  cs.unitScheme = 2;
  return true;
}
