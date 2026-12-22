// Explanations for a wrong answer, built only from the course's own data (verb tables, genders, glosses, grammar
// topics) and the learner's history. Nothing is guessed: when the data cannot explain an error, nothing is said.
import { normalize, answerTokens } from './grading.js';
import { sentTokens, sentencePool, sentenceExercise, grammarExercises, errorFixExercises, vocabExercise } from './exercises.js';
import { lookupWord } from '../data/courses/_make.js';

const LABEL = { inflection: 'word-ending', article: 'article and gender', order: 'word-order', missing: 'missing-word', extra: 'extra-word', word: 'word-choice', typo: 'spelling', accent: 'accent', negation: 'negation', meaning: 'meaning' };
const TIP = {
  inflection: 'Same word, wrong form: endings show who does it, when, and agreement in gender and number.',
  article: 'Articles agree with the noun’s gender and number, so learn each noun with its article.',
  order: 'All the words were right; only their order differs. Read the model aloud once to hear the pattern.',
  accent: 'Accents and other marks are part of the spelling and can change the sound or the meaning.',
  typo: 'A spelling slip: the word is right but one or two letters differ.',
  negation: 'One version is negative and the other is not.',
};

const formCache = new WeakMap();
/** Map normalised verb form → [{ inf, gloss, tense, p }] from the course's verb tables. */
function verbForms(course) {
  let m = formCache.get(course);
  if (m) return m;
  m = new Map();
  for (const verb of course.verbs || []) for (const [tense, forms] of Object.entries(verb.tenses || {})) {
    (forms || []).forEach((f, p) => String(f || '').split('/').forEach(x => {
      const k = normalize(x, course.script);
      if (!k) return;
      if (!m.has(k)) m.set(k, []);
      m.get(k).push({ inf: verb.inf, gloss: verb.gloss, tense, p });
    }));
  }
  formCache.set(course, m);
  return m;
}
const person = (course, p) => course.persons?.[p] ?? `person ${p + 1}`;
const meaningOf = v => (v ? String(v.en?.[0] ?? v.g ?? '').split(';')[0].trim() : '');

/** Explain a verb-form substitution from the verb tables, e.g. “hablo” is the yo form; this needs nosotros. */
function explainForm(course, e, g) {
  const fm = verbForms(course);
  const E = fm.get(normalize(e, course.script)) || [], G = fm.get(normalize(g, course.script)) || [];
  for (const a of E) for (const b of G) {
    if (a.inf !== b.inf) continue;
    if (a.tense === b.tense && a.p !== b.p) return `“${g}” is the ${person(course, b.p)} form of ${a.inf} (${a.tense}); here the subject is ${person(course, a.p)}, so it is “${e}”.`;
    if (a.tense !== b.tense && a.p === b.p) return `“${g}” is ${a.inf} in the ${b.tense}; this sentence needs the ${a.tense}: “${e}”.`;
    if (a.tense !== b.tense) return `“${g}” is ${a.inf} (${b.tense}, ${person(course, b.p)}); the answer uses the ${a.tense}, ${person(course, a.p)} form “${e}”.`;
  }
  if (E.length && !G.length) return `“${e}” is a form of ${E[0].inf} (${E[0].tense}, ${person(course, E[0].p)}).`;
  return null;
}

/** For an article error, find the noun that follows it in the expected answer and state its gender. */
function explainArticle(course, e, expected) {
  const toks = String(expected || '').split(/\s+/);
  const i = toks.findIndex(t => normalize(t, course.script) === normalize(e, course.script));
  if (i < 0 || !toks[i + 1]) return null;
  const noun = toks[i + 1].replace(/[.,!?;:¿¡"“”«»]/g, '');
  const v = lookupWord(course, noun);
  if (!v?.gen) return null;
  const g = { m: 'masculine', f: 'feminine', n: 'neuter', c: 'common gender' }[v.gen] || v.gen;
  return `“${noun}” is ${g}${v.t && v.t !== noun ? ` (${v.t})` : ''}, so it takes “${e}”.`;
}

/** A grammar topic of this course whose examples or drills use the expected form. */
function grammarFor(course, form, cat) {
  const n = normalize(form, course.script);
  if (!n) return null;
  const has = s => String(s || '').split(/[\s.,!?;:¿¡"“”«»]+/).some(w => normalize(w, course.script) === n);
  const g = (course.grammar || []).find(x => (x.examples || []).some(([t]) => has(t)) || (x.drills || []).some(d => has(d.a?.[0] ?? d.a)))
    || (cat === 'order' ? (course.grammar || []).find(x => /order/i.test(`${x.title} ${x.summary}`)) : null);
  return g ? { id: g.id, title: g.title } : null;
}

/**
 * Lines of explanation for a wrong (or nearly right) answer.
 * r: { verdict, given, errors?, category?, expected? } as produced by the checker or a choice.
 * state (optional): learner state after the answer was recorded, for history notes.
 */
export function explainMistake(course, ex, r, state = null) {
  const lines = [];
  let grammar = null;
  const given = String(r.given ?? '').trim();
  if (!given || r.verdict === 'correct') return { lines, grammar };
  // 1. Multiple choice: say what the chosen option actually means.
  if (ex.input === 'choice' && ex.type !== 'minimal') {
    if (ex.mode === 'gloss') {
      const v = course.vocab.find(x => meaningOf(x) === given || x.g === given || x.en?.[0] === given);
      if (v && v.t !== ex.prompt) lines.push(`You chose “${given}”: that would be “${v.t}”.`);
    } else if (ex.choicesTl) {
      const v = course.vocab.find(x => x.t === given);
      if (v) lines.push(`“${given}” means “${meaningOf(v)}”.`);
    }
  }
  // 2. Typed answers: explain each diagnosed error from the course's own data.
  for (const err of (r.errors || []).slice(0, 2)) {
    let line = null;
    if ((err.type === 'inflection' || err.type === 'word') && err.e && err.g) line = explainForm(course, err.e, err.g);
    if (!line && err.type === 'article' && err.e) line = explainArticle(course, err.e, r.expected || ex.answer?.[0]);
    if (!line && (err.type === 'word' || err.type === 'accent') && err.g) {
      const v = lookupWord(course, err.g), w = err.e && lookupWord(course, err.e);
      if (v && w && v !== w) line = `“${err.g}” is a different word (${meaningOf(v)}); the answer needs “${err.e}” (${meaningOf(w)}).`;
    }
    if (!line && err.type === 'missing' && err.e) { const w = lookupWord(course, err.e); if (w) line = `Missing “${err.e}” (${meaningOf(w)}).`; }
    if (!line && err.type === 'extra' && err.g) { const w = lookupWord(course, err.g); if (w) line = `“${err.g}” (${meaningOf(w)}) is not needed here.`; }
    if (line) lines.push(line);
    if (!grammar && ['inflection', 'article', 'order'].includes(err.type)) grammar = grammarFor(course, err.e || '', err.type);
  }
  const cat = r.category || r.errors?.[0]?.type;
  if (cat && TIP[cat] && !lines.length) lines.push(TIP[cat]);
  if (!grammar && cat === 'order') grammar = grammarFor(course, '', 'order');
  if (grammar) lines.push(`Grammar to review: ${grammar.title}.`);
  // 3. History: the mistake notebook and recent patterns.
  const cs = state?.courses?.[ex.courseId];
  const m = ex.cardId && cs?.mistakes?.[ex.cardId];
  if (m) lines.push(m.misses > 1 ? `Missed ${m.misses} times so far. It stays in your mistake notebook until you get it right three times in a row, on at least two days.` : 'Added to your mistake notebook: it will come back until you have it.');
  if (cat && LABEL[cat] && cs?.errors) {
    const week = cs.errors.filter(e => e.cat === cat && Date.now() - e.t < 7 * 864e5).length;
    if (week >= 3) lines.push(`${week} ${LABEL[cat]} mistakes this week: your daily lesson adds targeted practice for them.`);
  }
  return { lines, grammar };
}

const bare = w => w.replace(/^[\p{P}\p{S}]+|[\p{P}\p{S}]+$/gu, '');
/**
 * Everything the course can say about one answered exercise, for the “Explain” panel: other accepted answers, the words
 * of the answer with their meanings, further examples of the point missed, the grammar topic, and one similar exercise.
 * Built from the course's own data; a part it has nothing for is left empty.
 */
export function explainParts(course, ex, r = {}, { rnd = Math.random } = {}) {
  const want = String(r.expected || ex.answer?.[0] || ''), open = ex.mode === 'open';
  const target = open ? '' : ex.mode === 'gloss' ? String(ex.item?.t || ex.audio || (ex.promptTl ? ex.prompt : '') || '') : want;
  const same = (a, b) => normalize(a, course.script) === normalize(b, course.script);
  const also = open ? [] : [...new Set(ex.answer || [])].filter(a => a && !same(a, want)).slice(0, 3);
  const words = [], seen = new Set();
  for (const w of target ? sentTokens(course, target).map(bare).filter(Boolean) : []) {
    const v = lookupWord(course, w);
    if (v && !seen.has(v.id)) { seen.add(v.id); words.push({ w, base: v.t, g: meaningOf(v) }); }
  }
  const missed = (r.errors || []).find(e => e.e)?.e;
  const focus = missed || (ex.item && !ex.item.sentence ? ex.item.t : [...sentTokens(course, target)].map(bare).sort((a, b) => b.length - a.length)[0] || '');
  const key = answerTokens(focus, course).join(' '), level = ex.level ?? 1;
  const near = !key ? [] : sentencePool(course)
    .filter(s => s.en && !same(s.t, target) && (s.lvl == null || s.lvl <= level + 1) && ` ${answerTokens(s.t, course).join(' ')} `.includes(` ${key} `))
    .sort((a, b) => a.t.length - b.t.length).slice(0, 12);
  const examples = near.slice(0, 2).map(s => ({ t: s.t, en: s.en }));
  const topic = (course.grammar || []).find(g => g.id === ex.grammarId) || null;
  const grammar = topic ? { id: topic.id, title: topic.title, summary: topic.summary } : (() => { const e = (r.errors || []).find(x => ['inflection', 'article', 'order'].includes(x.type)); const g = e && grammarFor(course, e.e || '', e.type), full = g && course.grammar.find(x => x.id === g.id); return full ? { id: full.id, title: full.title, summary: full.summary } : null; })();
  let follow = null;
  if (topic) { const more = [...grammarExercises(course, topic), ...errorFixExercises(course, topic)].filter(e => e.prompt !== ex.prompt); follow = more[Math.floor(rnd() * more.length)] || null; }
  if (!follow && near[2]) follow = sentenceExercise(course, near[2], 'order', { rnd }) || sentenceExercise(course, near[2], 'translate', { rnd });
  if (!follow && ex.item && ex.type !== 'recall') follow = vocabExercise(course, ex.item, null, { rnd, forceType: 'recall' });
  if (follow) follow = { ...follow, cardId: null, cardKind: null, cardRef: null, hint: null, retry: true, follow: true };
  return { want, also, words: words.slice(0, 12), examples, grammar, follow };
}
