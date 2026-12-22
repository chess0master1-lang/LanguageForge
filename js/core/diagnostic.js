// Adaptive placement / monthly assessment. Each skill is measured separately with a staircase:
// difficulty rises after a correct answer and falls after an error. The estimate is reported with
// its uncertainty and with a ceiling flag when the learner exceeds the hardest authored items.
import { shuffle } from '../lib/dom.js';
import { levelIndex } from '../data/courses/_make.js';
import { scriptOf } from '../data/scripts.js';
import * as X from './exercises.js';
import { pSuccess } from './learner.js';

// Up to `n` items per level, spread evenly (courses can hold tens of thousands of sentences; the test needs a
// balanced sample from every level, not all of them).
function perLevel(list, levelOf, n, rnd) {
  const by = new Map();
  for (const x of list) { const l = levelOf(x); if (!by.has(l)) by.set(l, []); by.get(l).push(x); }
  return [...by.values()].flatMap(xs => (xs.length <= n ? xs : shuffle(xs, rnd).slice(0, n)));
}

export function itemBank(course, { tts = false, rnd = Math.random, skip = () => false } = {}) {   // `skip`: words and sentences already met, left out before the sample is drawn
  const bank = [];
  const add = (skill, ex) => ex && bank.push({ ...ex, skill, diag: true, card: ex.cardId, cardId: null });
  // Sentence entries are measured with typed gap-fills (no 25% guessing as with multiple choice).
  const words = course.vocab.filter(v => !v.sentence && !skip(v)), sents = course.vocab.filter(v => v.sentence && !v.reserved && v.en?.[0] && !skip(v));
  [...perLevel(words, v => v.lvl, 60, rnd), ...perLevel(sents, v => v.lvl, 30, rnd)].forEach(v => add('vocabulary', X.vocabExercise(course, v, { state: 'review', s: 20 }, { forceType: v.sentence ? 'cloze' : 'recognize', rnd })));
  // Real sentences also measure reading (meaning of a whole sentence) and listening (dictation) at every band.
  perLevel(sents, v => v.lvl, 12, rnd).forEach(v => add('reading', X.vocabExercise(course, v, { state: 'review', s: 20 }, { forceType: 'choose', rnd })));
  if (tts) perLevel(sents, v => v.lvl, 8, rnd).forEach(v => add('listening', X.vocabExercise(course, v, { state: 'review', s: 20 }, { forceType: 'listen', tts, rnd })));
  perLevel(course.grammar.flatMap(g => X.grammarExercises(course, g)), e => e.level ?? 1, 80, rnd).forEach(e => add('grammar', e));
  perLevel(course.grammar.flatMap(g => X.errorFixExercises(course, g)), e => e.level ?? 1, 40, rnd).forEach(e => add('writing', e));
  course.dialogues.forEach(d => X.comprehensionExercises(course, d, 'dialogue').forEach(e => add(tts ? 'listening' : 'reading', { ...e, listen: tts })));
  course.texts.forEach(t => X.comprehensionExercises(course, t, 'text').forEach(e => add('reading', e)));
  const pool = X.sentencePool(course).filter(s => !skip(s));
  // Translation items carry the level of the material they come from (sentence bands, unit levels).
  perLevel(pool, s => s.lvl ?? 0, 25, rnd).forEach(s => add('writing', { ...X.sentenceExercise(course, s, 'translate', { rnd }), level: s.lvl ?? (s.src === 'text' ? 2 : 1.5) }));
  if (tts) perLevel(pool.filter(s => !s.lvl || s.lvl <= 2), s => s.lvl ?? 0, 15, rnd).forEach(s => add('listening', { ...X.sentenceExercise(course, s, 'dictation', { rnd }), level: s.lvl ?? 1.8 }));
  const sc = scriptOf(course);
  if (sc?.letters?.length && course.script !== 'latin') sc.letters.forEach((_, i) => add('script', X.letterExercise(course, i, 'letter')));
  return bank;
}

export function skillsIn(bank) { return [...new Set(bank.map(b => b.skill))]; }

// Bayesian adaptive testing: each skill keeps a posterior over ability (0–6) on a grid. Every answer multiplies it by
// the item's response curve (the same curve the learner model uses, with a 25% guessing floor for multiple choice),
// the estimate is the posterior mean, and the next item is the one most informative at that estimate.
const GRID = Array.from({ length: 121 }, (_, i) => i * 0.05);
function prior(mu, sd = 1.6) { const w = GRID.map(t => Math.exp(-0.5 * ((t - mu) / sd) ** 2)); const z = w.reduce((a, b) => a + b, 0); return w.map(x => x / z); }
const pItem = (theta, item) => { const p = pSuccess(theta, item.level ?? 1); return item.input === 'choice' ? 0.25 + 0.75 * p : p; };
function moments(post) { const m = post.reduce((a, w, i) => a + w * GRID[i], 0); const v = post.reduce((a, w, i) => a + w * (GRID[i] - m) ** 2, 0); return { mean: m, sd: Math.sqrt(v) }; }

/** Create a diagnostic run. selfLevels: { skill: 0..6 } starting guesses. */
export function createDiagnostic(course, { selfLevels = {}, perSkill = 5, tts = false, skills = null, exclude = new Set(), met = null, rnd = Math.random } = {}) {
  // `met` (metTexts of exam.js): sentences and texts of lessons already done, read in Immersion or asked in an examination; grammar questions are not covered by it
  const texts = b => (b.context ? (b.context.paras || b.context.lines || []).slice(0, 3).map(l => (b.contextKind === 'dialogue' ? l[1] : l[0])) : [b.audio, b.mode === 'gloss' ? b.prompt : b.answer?.[0], course.byVocabId?.[b.cardRef]?.sentence ? course.byVocabId[b.cardRef].t : null]);
  const skip = v => exclude.has(v.t) || exclude.has(v.id) || ((v.sentence || !v.id) && !!met?.(v.t));   // single words count as met only by their card
  const bank = shuffle(itemBank(course, { tts, rnd, skip }).filter(b => ![b.prompt, b.audio, b.card, b.answer?.[0]].some(x => x && exclude.has(x)) && !(met && b.skill !== 'grammar' && texts(b).some(t => t && met(t)))), rnd);
  const list = (skills || skillsIn(bank)).filter(s => bank.some(b => b.skill === s));
  const state = Object.fromEntries(list.map(s => [s, { est: selfLevels[s] ?? 1.5, sd: 1.6, post: prior(selfLevels[s] ?? 1.5), asked: 0, correct: 0, history: [] }]));
  const used = new Set();
  const maxLevel = Math.max(...bank.map(b => b.level ?? 1), 1);
  let i = 0;
  return {
    skills: list, state, maxLevel,
    total: list.length * perSkill,
    done: () => list.every(s => state[s].asked >= Math.min(perSkill, bank.filter(b => b.skill === s).length)),
    next() {
      for (let k = 0; k < list.length; k++) {
        const s = list[(i + k) % list.length];
        const st = state[s];
        const avail = bank.filter(b => b.skill === s && !used.has(b));
        if (st.asked >= perSkill || !avail.length) continue;
        // Most informative item: success probability closest to one half at the current estimate.
        const info = b => Math.abs(pItem(st.est, b) - (b.input === 'choice' ? 0.625 : 0.5));
        avail.sort((a, b) => info(a) - info(b));
        const item = avail[0];
        used.add(item);
        i = (i + k + 1) % list.length;
        return item;
      }
      return null;
    },
    answer(item, correct) {
      const st = state[item.skill];
      const lv = item.level ?? 1;
      const like = GRID.map(t => { const p = pItem(t, item); return correct ? p : 1 - p; });
      const post = st.post.map((w, i) => w * like[i]);
      const z = post.reduce((a, b) => a + b, 0) || 1;
      st.post = post.map(w => w / z);
      const m = moments(st.post);
      st.est = m.mean; st.sd = m.sd;
      st.asked++; if (correct) st.correct++;
      st.history.push({ lv, correct });
    },
    result() {
      return Object.fromEntries(list.map(s => {
        const st = state[s];
        const topCorrect = st.history.filter(h => h.correct && h.lv >= maxLevel - 0.01).length;
        return [s, { est: st.est, sd: st.sd, n: st.asked, accuracy: st.asked ? st.correct / st.asked : 0, ceiling: topCorrect >= 2 && st.correct === st.asked }];
      }));
    },
  };
}

/** Turn diagnostic results into strengths/weaknesses and priorities. */
export function profileFrom(result) {
  const entries = Object.entries(result).filter(([, r]) => r.n > 0);
  const sorted = entries.sort((a, b) => a[1].est - b[1].est);
  const weak = sorted.filter(([, r]) => r.accuracy < 0.75).slice(0, 2).map(([s]) => s);
  const strong = sorted.filter(([, r]) => r.accuracy >= 0.6).slice(-2).reverse().map(([s]) => s);
  const priorities = [];
  if (result.script && result.script.est < 1.5) priorities.push('Literacy first: learn to read the script fluently before heavy reading/writing work.');
  if (result.listening && result.reading && result.listening.est - result.reading.est > 1) priorities.push('You understand more by ear than on the page — prioritise reading and writing.');
  if (result.reading && result.listening && result.reading.est - result.listening.est > 1) priorities.push('Your reading outpaces your listening — add daily listening and dictation.');
  if (result.grammar && result.vocabulary && result.vocabulary.est - result.grammar.est > 1) priorities.push('Vocabulary is ahead of grammar — schedule Grammar Academy sessions.');
  if (!priorities.length) priorities.push('Balanced profile — follow the default four-strand plan.');
  return { weak, strong, priorities };
}
