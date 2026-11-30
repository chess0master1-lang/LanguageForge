// Daily lesson composer and unlimited practice generator.
import { shuffle } from '../lib/dom.js';
import { masteryStage, currentR } from './fsrs.js';
import { ensureCourse, cardId, weakest, overall } from './learner.js';
import { strandMix } from './curriculum.js';
import { SCRIPTS } from '../data/scripts.js';
import { levelIndex } from '../data/courses/_make.js';
import * as X from './exercises.js';

const ITEMS_PER_MIN = 2.2;

export function currentUnit(state, course) {
  const cs = state.courses[course.id] || {};
  for (const u of course.units) {
    if (cs.skipUnits && u.n <= cs.skipUnits) continue;
    if (cs.placed != null && levelIndex(u.level) < Math.floor(cs.placed)) continue;
    const words = course.vocab.filter(v => v.u === u.n);
    if (!words.length) {
      // A unit without vocabulary (e.g. “Alphabet”) stays current until the script letters are learned.
      const letters = SCRIPTS[course.script]?.letters || [];
      if (course.script !== 'latin' && letters.length && u === course.units[0] && letters.some((_, i) => masteryStage(state.cards[cardId(course.id, 'l', `${course.script}:${i}`)]) < 2)) return u;
      continue;
    }
    const seen = words.filter(v => state.cards[cardId(course.id, 'v', v.id)]).length;
    if (seen < words.length) return u;
  }
  return course.units[course.units.length - 1];
}

export function dueCards(state, courseId, now = Date.now()) {
  return Object.entries(state.cards)
    .filter(([, c]) => c.courseId === courseId && c.state !== 'new' && c.due <= now)
    .sort((a, b) => (currentR(a[1], now) ?? 1) - (currentR(b[1], now) ?? 1));
}

/** Rebuild an exercise from a stored card. */
export function exerciseForCard(course, id, card, opts) {
  const parts = id.split('|');
  const kind = parts[1], ref = parts.slice(2).join('|');
  if (kind === 'v') { const v = course.byVocabId[ref]; return v ? X.vocabExercise(course, v, card, opts) : null; }
  if (kind === 'g' || kind === 'e') {
    const [gid, i] = ref.split('#'); const g = course.grammar.find(x => x.id === gid);
    if (!g) return null;
    return (kind === 'g' ? X.grammarExercises(course, g) : X.errorFixExercises(course, g))[Number(i)] || null;
  }
  if (kind === 'c') { const [inf, tense, p] = ref.split('|'); const verb = course.verbs.find(v => v.inf === inf); return verb && verb.tenses[tense] ? X.conjugationExercise(course, verb, tense, Number(p)) : null; }
  if (kind === 'l') { const idx = Number(ref.split(':')[1]); return X.letterExercise(course, idx, Math.random() < 0.5 ? 'letter' : 'letterpick'); }
  if (kind === 's') { const s = X.sentencePool(course).find(x => x.t === card.ref || X.hash(x.t) === ref); return s ? X.sentenceExercise(course, s, 'translate') : null; }
  if (kind === 'm') { const [sid, i] = ref.split('#'); const s = course.sounds.find(x => x.id === sid); return s && opts.tts ? X.minimalPairExercise(course, s, Number(i)) : null; }
  return null;
}

/**
 * Compose today's lesson for one course.
 * Returns { blocks: [{ id, title, strand, objective, items }], unit, mix, estMinutes }
 */
export function buildDailyLesson(state, course, minutes, { tts = false, sr = false, now = Date.now(), rnd = Math.random } = {}) {
  const cs = ensureCourse(state, course.id);
  const total = Math.max(6, Math.round(minutes * ITEMS_PER_MIN));
  const weak = [...new Set([...weakest(cs.skills), ...(cs.focus || [])])];
  const mix = strandMix(cs.path?.objectives, weak, overall(cs.skills, course.framework).est);
  const unit = currentUnit(state, course);
  const opts = { tts, rnd };
  const textual = course.framework === 'textual';
  const hasScript = SCRIPTS[course.script]?.letters?.length && course.script !== 'latin';
  const blocks = [];

  // 1. Review — retrieval of due items (language-focused).
  const due = dueCards(state, course.id, now);
  const reviewN = Math.min(due.length, Math.round(total * 0.35));
  const reviewItems = due.slice(0, reviewN).map(([id, c]) => exerciseForCard(course, id, c, opts)).filter(Boolean);
  if (reviewItems.length) blocks.push({ id: 'review', title: 'Spaced review', strand: 'language', objective: `Retrieve ${reviewItems.length} items that are due before they fade.`, items: shuffle(reviewItems, rnd) });

  // 2. Script (for non-Latin scripts until every letter is solid).
  if (hasScript) {
    const letters = SCRIPTS[course.script].letters;
    const weakLetters = letters.map((_, i) => i).filter(i => masteryStage(state.cards[cardId(course.id, 'l', `${course.script}:${i}`)]) < 3);
    if (weakLetters.length) {
      const n = Math.min(weakLetters.length, Math.max(4, Math.round(total * 0.15)));
      const pick = weakLetters.slice(0, n);
      blocks.push({ id: 'script', title: `${SCRIPTS[course.script].name}`, strand: 'language', objective: `Recognise ${pick.length} letters by name and sound.`, intro: { kind: 'letters', idx: pick },
        items: shuffle(pick.flatMap(i => [X.letterExercise(course, i, 'letterpick', opts), X.letterExercise(course, i, 'letter', opts)]), rnd) });
    }
  }

  // 3. New vocabulary from the current unit (introduce → choose).
  const isUnseen = v => { const c = state.cards[cardId(course.id, 'v', v.id)]; return !c || c.state === 'new'; };
  const unseen = course.vocab.filter(isUnseen);
  const saved = unseen.filter(v => state.cards[cardId(course.id, 'v', v.id)]?.saved); // words saved from Immersion come first
  const inUnit = unseen.filter(v => v.u === unit.n && !saved.includes(v));
  const newN = Math.max(3, Math.min(20, Math.round(minutes / 3)));
  const fresh = [...saved, ...(inUnit.length ? inUnit : unseen.filter(v => !saved.includes(v)))].slice(0, newN);
  if (fresh.length) blocks.push({ id: 'new', title: `New: ${unit.title}`, strand: 'language', objective: unit.goal, intro: { kind: 'vocab', items: fresh },
    items: fresh.map(v => X.vocabExercise(course, v, null, { ...opts, forceType: 'choose' })) });

  // 4. Grammar — the current unit's topic.
  const g = course.grammar.find(x => x.u === unit.n && (x.drills || []).length) || course.grammar.find(x => (x.drills || []).length && levelIndex(x.level) <= levelIndex(unit.level));
  if (g && mix.language > 0.15) {
    const drills = X.grammarExercises(course, g).filter(e => !state.cards[e.cardId] || state.cards[e.cardId].due <= now);
    const fix = X.errorFixExercises(course, g).slice(0, 1);
    const verb = course.verbs.find(v => g.verbTable?.includes(v.inf));
    const conj = verb ? shuffle([...Array(verb.tenses[g.tense]?.length || 0).keys()], rnd).slice(0, 2).map(p => X.conjugationExercise(course, verb, g.tense, p)) : [];
    const items = [...drills.slice(0, Math.max(2, Math.round(total * mix.language * 0.4))), ...fix, ...conj];
    if (items.length) blocks.push({ id: 'grammar', title: `Grammar: ${g.title}`, strand: 'language', objective: g.summary, grammarId: g.id, items });
  }

  // 5. Meaning-focused input — a dialogue or text near the current level.
  const input = [...course.dialogues.map(d => ({ d, k: 'dialogue' })), ...course.texts.map(d => ({ d, k: 'text' }))]
    .filter(({ d }) => levelIndex(d.level) <= levelIndex(unit.level) + 1)
    .sort((a, b) => (cs.seen[a.d.id] || 0) - (cs.seen[b.d.id] || 0))[0];
  if (!input && mix.input > 0.1) {
    // Sentence courses: meaning-focused input from real sentences you have already met (native audio first).
    const met = course.vocab.filter(v => v.sentence && state.cards[cardId(course.id, 'v', v.id)] && state.cards[cardId(course.id, 'v', v.id)].state !== 'new');
    const src = (met.length >= 4 ? met : course.vocab.filter(v => v.sentence && v.u === unit.n)).sort((a, b) => (b.audio ? 1 : 0) - (a.audio ? 1 : 0));
    const pickIn = shuffle(src.slice(0, 40), rnd).slice(0, Math.max(3, Math.round(total * mix.input * 0.4)));
    if (pickIn.length) blocks.push({ id: 'input', title: 'Listen & understand', strand: 'input', objective: 'Understand real sentences by ear and on the page.', items: pickIn.map(v => ({ ...X.vocabExercise(course, v, state.cards[cardId(course.id, 'v', v.id)], { ...opts, forceType: (v.audio || tts) ? 'listen' : 'choose' }), cardId: null })) });
  }
  if (input && mix.input > 0.1) blocks.push({ id: 'input', title: input.k === 'dialogue' ? `Listen: ${input.d.title}` : `Read: ${input.d.title}`, strand: 'input', objective: 'Understand connected language in context, then answer questions.', context: input,
    items: X.comprehensionExercises(course, input.d, input.k) });

  // 6. Meaning-focused output — translate, order, speak, write.
  const pool = X.sentencePool(course).filter(s => s.t.split(/\s+/).length <= 9);
  const outN = Math.max(2, Math.round(total * mix.output * 0.6));
  const outItems = [];
  const sents = shuffle(pool, rnd).slice(0, outN);
  sents.forEach((s, i) => {
    const t = textual ? 'order' : sr && i % 3 === 0 ? 'speak' : i % 2 ? 'order' : 'translate';
    const e = X.sentenceExercise(course, s, t, opts) || X.sentenceExercise(course, s, 'translate', opts);
    if (e) outItems.push(e);
  });
  if (!textual && minutes >= 30) outItems.push(X.freeWriteExercise(course, cs.skills.writing.est || 1, rnd));
  if (outItems.length) blocks.push({ id: 'output', title: textual ? 'Construction' : 'Speak & write', strand: 'output', objective: textual ? 'Build correct sentences from their parts.' : 'Produce your own sentences — the strand most apps skip.', items: outItems });

  // 7. Fluency — fast recognition of well-known items.
  const known = Object.entries(state.cards).filter(([, c]) => c.courseId === course.id && c.kind === 'v' && masteryStage(c) >= 2 && c.due > now);
  if (known.length >= 4 && mix.fluency > 0.1) {
    const items = shuffle(known, rnd).slice(0, Math.max(3, Math.round(total * mix.fluency * 0.5)))
      .map(([id, c]) => { const v = course.byVocabId[c.ref]; return v ? { ...X.vocabExercise(course, v, c, { ...opts, forceType: tts && rnd() < 0.4 ? 'listen' : 'recognize' }), fluency: true, cardId: null } : null; }).filter(Boolean);
    if (items.length) blocks.push({ id: 'fluency', title: 'Fluency sprint', strand: 'fluency', objective: 'Answer known items quickly to build automaticity (not scheduled — no penalty).', timed: true, items });
  }

  const count = blocks.reduce((a, b) => a + b.items.length, 0);
  return { blocks, unit, mix, estMinutes: Math.round(count / ITEMS_PER_MIN), courseId: course.id };
}

/** Unlimited practice: returns a next() generator over the chosen exercise type/topic. */
export function practiceGenerator(state, course, { type = 'mixed', cat = '', grammarId = '', level = null, reg = '', tts = false, sr = false, rnd = Math.random, pair = null } = {}) {
  const opts = { tts, rnd };
  let vocab = course.vocab.filter(v => (!cat || v.cat === cat) && (!reg || v.reg === reg || (reg === 'idiom' && v.cat === 'idiom') || (reg === 'slang' && v.cat === 'slang')) && (level == null || levelIndex(v.lvl) <= level + 0.5));
  if (!vocab.length) vocab = course.vocab;
  const pool = X.sentencePool(course).filter(s => level == null || true);
  const grammars = course.grammar.filter(g => !grammarId || g.id === grammarId);
  const letters = SCRIPTS[course.script]?.letters || [];
  const verbs = course.verbs;
  let last = null;
  const pick = a => a[Math.floor(rnd() * a.length)];
  const gens = {
    vocab: () => { const v = pick(vocab); return X.vocabExercise(course, v, state.cards[cardId(course.id, 'v', v.id)], opts); },
    recall: () => X.vocabExercise(course, pick(vocab), null, { ...opts, forceType: 'recall' }),
    recognize: () => X.vocabExercise(course, pick(vocab), null, { ...opts, forceType: 'recognize' }),
    listen: () => { const c = tts ? vocab : vocab.filter(v => v.audio); return c.length ? X.vocabExercise(course, pick(c), null, { ...opts, forceType: 'listen' }) : null; },
    cloze: () => { const c = vocab.filter(v => v.ex && v.ex[0].includes(v.t.replace(/^(el|la|le|l'|un|una|il|lo|o|a) /, ''))); return c.length ? X.vocabExercise(course, pick(c), null, { ...opts, forceType: 'cloze' }) : null; },
    translate: () => pool.length ? X.sentenceExercise(course, pick(pool), 'translate', opts) : null,
    order: () => { const p = pool.filter(s => s.t.split(/\s+/).length >= 3); return p.length ? X.sentenceExercise(course, pick(p), 'order', opts) : null; },
    dictation: () => { const c = tts ? pool : pool.filter(s => s.audio); return c.length ? X.sentenceExercise(course, pick(c), 'dictation', opts) : null; },
    speak: () => pool.length ? X.sentenceExercise(course, pick(pool), 'speak', opts) : null,
    grammar: () => { const all = grammars.flatMap(g => X.grammarExercises(course, g)); return all.length ? pick(all) : null; },
    errorfix: () => { const all = grammars.flatMap(g => X.errorFixExercises(course, g)); return all.length ? pick(all) : null; },
    conj: () => { if (!verbs.length) return null; const v = pick(verbs); const t = pick(Object.keys(v.tenses)); return X.conjugationExercise(course, v, t, Math.floor(rnd() * v.tenses[t].length)); },
    letter: () => letters.length && course.script !== 'latin' ? X.letterExercise(course, Math.floor(rnd() * letters.length), rnd() < 0.5 ? 'letter' : 'letterpick', opts) : null,
    minimal: () => { const s = course.sounds.filter(x => x.pairs?.length); if (!tts || !s.length) return null; const so = pick(s); return X.minimalPairExercise(course, so, Math.floor(rnd() * so.pairs.length), rnd); },
    comprehension: () => { const items = [...course.dialogues.map(d => [d, 'dialogue']), ...course.texts.map(t => [t, 'text'])].filter(([d]) => d.qs?.length); if (!items.length) return null; const [d, k] = pick(items); return pick(X.comprehensionExercises(course, d, k)); },
    freewrite: () => X.freeWriteExercise(course, level ?? 1, rnd),
    picture: () => X.pictureExercise(course, rnd),
    dialect: () => { if (!pair) return null; const rows = pair.vocab(); if (!rows.length) return null; return X.dialectExercise(pair, pick(rows), pair.aName, pair.bName, rnd); },
  };
  const mixed = ['vocab', 'vocab', 'recall', 'translate', 'order', 'grammar', 'conj', 'cloze', 'comprehension', 'errorfix', ...(tts ? ['listen', 'dictation'] : []), ...(letters.length && course.script !== 'latin' ? ['letter'] : [])];
  return function next() {
    for (let tries = 0; tries < 30; tries++) {
      const key = type === 'mixed' ? pick(mixed) : type;
      const ex = gens[key]?.();
      if (ex && ex.prompt !== last?.prompt) { last = ex; return ex; }
      if (type !== 'mixed' && tries > 10 && ex) return ex;
    }
    return null;
  };
}
