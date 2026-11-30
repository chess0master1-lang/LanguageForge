// Adaptive placement / monthly assessment. Each skill is measured separately with a staircase:
// difficulty rises after a correct answer and falls after an error. The estimate is reported with
// its uncertainty and with a ceiling flag when the learner exceeds the hardest authored items.
import { shuffle } from '../lib/dom.js';
import { levelIndex } from '../data/courses/_make.js';
import { SCRIPTS } from '../data/scripts.js';
import * as X from './exercises.js';
import { pSuccess } from './learner.js';

export function itemBank(course, { tts = false } = {}) {
  const bank = [];
  const add = (skill, ex) => ex && bank.push({ ...ex, skill, diag: true, cardId: null });
  // Sentence entries are measured with typed gap-fills (no 25% guessing as with multiple choice).
  course.vocab.forEach(v => add('vocabulary', X.vocabExercise(course, v, { state: 'review', s: 20 }, { forceType: v.sentence ? 'cloze' : 'recognize' })));
  course.grammar.forEach(g => X.grammarExercises(course, g).forEach(e => add('grammar', e)));
  course.grammar.forEach(g => X.errorFixExercises(course, g).forEach(e => add('writing', e)));
  course.dialogues.forEach(d => X.comprehensionExercises(course, d, 'dialogue').forEach(e => add(tts ? 'listening' : 'reading', { ...e, listen: tts })));
  course.texts.forEach(t => X.comprehensionExercises(course, t, 'text').forEach(e => add('reading', e)));
  X.sentencePool(course).forEach(s => add('writing', { ...X.sentenceExercise(course, s, 'translate'), level: s.src === 'text' ? 2 : 1.5 }));
  if (tts) X.sentencePool(course).slice(0, 30).forEach(s => add('listening', { ...X.sentenceExercise(course, s, 'dictation'), level: 1.8 }));
  const sc = SCRIPTS[course.script];
  if (sc?.letters?.length && course.script !== 'latin') sc.letters.forEach((_, i) => add('script', X.letterExercise(course, i, 'letter')));
  return bank;
}

export function skillsIn(bank) { return [...new Set(bank.map(b => b.skill))]; }

/** Create a diagnostic run. selfLevels: { skill: 0..6 } starting guesses. */
export function createDiagnostic(course, { selfLevels = {}, perSkill = 5, tts = false, skills = null, exclude = new Set(), rnd = Math.random } = {}) {
  const bank = shuffle(itemBank(course, { tts }).filter(b => !exclude.has(b.prompt)), rnd);
  const list = (skills || skillsIn(bank)).filter(s => bank.some(b => b.skill === s));
  const state = Object.fromEntries(list.map(s => [s, { est: selfLevels[s] ?? 1, asked: 0, correct: 0, history: [] }]));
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
        avail.sort((a, b) => Math.abs((a.level ?? 1) - st.est) - Math.abs((b.level ?? 1) - st.est));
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
      const p = pSuccess(st.est, lv);
      const k = 1.1 / Math.sqrt(1 + st.asked / 2);
      st.est = Math.max(0, Math.min(6, st.est + k * ((correct ? 1 : 0) - p)));
      st.asked++; if (correct) st.correct++;
      st.history.push({ lv, correct });
    },
    result() {
      return Object.fromEntries(list.map(s => {
        const st = state[s];
        const topCorrect = st.history.filter(h => h.correct && h.lv >= maxLevel - 0.01).length;
        return [s, { est: st.est, n: st.asked, accuracy: st.asked ? st.correct / st.asked : 0, ceiling: topCorrect >= 2 && st.correct === st.asked }];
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
