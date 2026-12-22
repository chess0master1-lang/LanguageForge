// Daily lesson composer and unlimited practice generator.
import { shuffle } from '../lib/dom.js';
import { masteryStage, currentR } from './fsrs.js';
import { ensureCourse, cardId, weakest, overall } from './learner.js';
import { strandMix } from './curriculum.js';
import { goalsOf, goalNames, goalFirst, fitsGoal } from './goals.js';
import { scriptOf, letterRef, letterIndex } from '../data/scripts.js';
import { levelIndex } from '../data/courses/_make.js';
import * as X from './exercises.js';
import { COURSES } from '../data/courses/registry.js';
import { questionExercise } from './speaking.js';
import { normalize, stripMarks } from './grading.js';
import { orderedUnits, skippedUnits, unitBelowLearner, unitItems } from './lessons.js';
import { mistakeItems } from './mistakes.js';
import { paceFactor } from './report.js';

const ITEMS_PER_MIN = 2.2;

export function currentUnit(state, course) {
  const skipped = skippedUnits(state, course);
  for (const u of orderedUnits(course)) {
    if (unitBelowLearner(state, course, u, skipped)) continue;
    const words = unitItems(course, u.n);
    if (!words.length) {
      // A unit without vocabulary (e.g. “Alphabet”) stays current until the script letters are learned.
      const letters = scriptOf(course)?.letters || [];
      // a learner who already studies this course's words is not sent back to the script unit (it stays in the path)
      const started = course.vocab.some(v => state.cards[cardId(course.id, 'v', v.id)]);
      if (course.script !== 'latin' && letters.length && u === course.units[0] && !started && letters.some((_, i) => masteryStage(state.cards[cardId(course.id, 'l', letterRef(course, i))]) < 2)) return u;
      continue;
    }
    const seen = words.filter(v => state.cards[cardId(course.id, 'v', v.id)]).length;
    if (seen < words.length) return u;
  }
  const order = orderedUnits(course);
  return order[order.length - 1];
}

const poolCache = new WeakMap();
/** A card whose sentence has left the course (replaced or held back for examinations) can no longer be asked: it is not due. Only a fully loaded course can tell. */
export function outOfCourse(course, id) {
  const [, kind, ...rest] = id.split('|'), ref = rest.join('|');
  if (kind === 'v') return !course.byVocabId[ref];
  if (kind !== 's') return false;
  if (!poolCache.has(course)) poolCache.set(course, new Set(X.sentencePool(course).map(x => X.hash(x.t))));
  return !poolCache.get(course).has(ref);
}
export function dueCards(state, courseId, now = Date.now()) {
  const course = COURSES[courseId]?.complete ? COURSES[courseId] : null;
  return Object.entries(state.cards)
    .filter(([id, c]) => c.courseId === courseId && c.state !== 'new' && c.due <= now && !(course && outOfCourse(course, id)))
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
  if (kind === 'l') { const idx = letterIndex(course, ref); return idx < 0 ? null : X.letterExercise(course, idx, Math.random() < 0.5 ? 'letter' : 'letterpick'); }
  if (kind === 's') { const s = X.sentencePool(course).find(x => x.t === card.ref || X.hash(x.t) === ref); return s ? X.sentenceExercise(course, s, 'translate') : null; }
  if (kind === 'p') {
    if (!card?.p) return null;
    const st = masteryStage(card);
    const type = st <= 1 ? 'choose' : card.p.ctx && opts.rnd?.() < 0.5 ? 'cloze' : (card.p.ctx ? 'cloze' : 'recall');
    return X.personalExercise(course, card.p, st >= 3 && opts.rnd?.() < 0.5 ? 'recall' : type, course.vocab.filter(v => !v.sentence), opts.rnd);
  }
  if (kind === 'm') { const [sid, i] = ref.split('#'); const s = X.pairSounds(course).find(x => x.id === sid); return s ? X.minimalPairExercise(course, s, Number(i), opts.rnd || Math.random, !!opts.tts) : null; }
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
  const goals = goalsOf(cs), wants = x => fitsGoal(goals, x), forGoal = goals.length ? ` Chosen for your goal: ${goalNames(goals)}.` : '';
  const mix = strandMix(goals, weak, overall(cs.skills, course.framework).est);
  const unit = currentUnit(state, course);
  const opts = { tts, sr, rnd };
  const textual = course.framework === 'textual';
  const hasScript = scriptOf(course)?.letters?.length && course.script !== 'latin';
  const blocks = [];

  // 1. Review — retrieval of due items (language-focused).
  const due = dueCards(state, course.id, now);
  const reviewN = Math.min(due.length, Math.round(total * 0.35));
  const reviewItems = due.slice(0, reviewN).map(([id, c]) => exerciseForCard(course, id, c, opts)).filter(Boolean);
  if (reviewItems.length) blocks.push({ id: 'review', title: 'Spaced review', strand: 'language', objective: `Retrieve ${reviewItems.length} items that are due before they fade.`, items: shuffle(reviewItems, rnd) });

  // 1. Mistake notebook — everything answered wrongly comes back until it is right on separate days.
  const inReview = new Set(reviewItems.map(e => e.cardId));
  const mist = mistakeItems(state, course, Math.max(4, Math.round(total * 0.15)) + inReview.size, now, opts).filter(e => !inReview.has(e.cardId)).slice(0, Math.max(4, Math.round(total * 0.15)));
  if (mist.length) blocks.push({ id: 'mistakes', title: 'Fix your mistakes', strand: 'language', objective: `${mist.length} item${mist.length > 1 ? 's' : ''} you got wrong before. Each comes back until you get it right three times in a row, on at least two days.`, items: mist });

  // 1a. Words you saved from authentic reading enter spaced review (first meeting: meaning, then the gap in their own sentence).
  const personal = state.custom?.[`${course.id}:words`] || [];
  const freshP = personal.filter(p => p?.t && p.g && !state.cards[cardId(course.id, 'p', X.hash(p.t))]).slice(0, Math.max(2, Math.round(total * 0.1)));
  if (freshP.length) {
    const pool = [...personal, ...course.vocab.filter(v => !v.sentence)];
    const items = freshP.flatMap(p => [X.personalExercise(course, p, 'choose', pool, rnd), p.ctx ? X.personalExercise(course, p, 'cloze', pool, rnd) : null]).filter(Boolean);
    blocks.push({ id: 'personal', title: 'Your saved words', strand: 'language', objective: `${freshP.length} words you saved while reading now enter spaced review.`, items });
  }

  // 1b. Targeted remediation: the learner's most frequent recent error type gets its own short block.
  const remedial = remediationItems(state, course, opts, rnd, now);
  if (remedial.items.length) blocks.push({ id: 'remedial', title: `Targeted practice: ${remedial.label}`, strand: 'language', objective: `Your recent answers show ${remedial.count} errors with ${remedial.label}. These items aim straight at that.`, items: remedial.items });

  // 2. Script (for non-Latin scripts until every letter is solid). Learners placed at A2 or above, or who skipped
  // units, already read the script (the placement test is written in it), so lesson time goes to the level instead.
  const readsScript = (cs.placed != null && Math.floor(cs.placed) >= 2) || (cs.skipUnits || 0) > 0 || (cs.legacySkip || 0) > 0;
  if (hasScript && !readsScript) {
    const letters = scriptOf(course).letters;
    const weakLetters = letters.map((_, i) => i).filter(i => masteryStage(state.cards[cardId(course.id, 'l', letterRef(course, i))]) < 3);
    if (weakLetters.length) {
      const n = Math.min(weakLetters.length, Math.max(4, Math.round(total * 0.15)));
      const pick = weakLetters.slice(0, n);
      blocks.push({ id: 'script', title: `${scriptOf(course).name}`, strand: 'language', objective: `Recognise ${pick.length} letters by name and sound.`, intro: { kind: 'letters', idx: pick },
        items: shuffle(pick.flatMap(i => [X.letterExercise(course, i, 'letterpick', opts), X.letterExercise(course, i, 'letter', opts)]), rnd) });
    }
  }

  // 3. New vocabulary from the current unit (introduce → choose).
  const isUnseen = v => { const c = state.cards[cardId(course.id, 'v', v.id)]; return !c || c.state === 'new'; };
  const unseen = course.vocab.filter(isUnseen);
  const saved = unseen.filter(v => state.cards[cardId(course.id, 'v', v.id)]?.saved); // words saved from Immersion come first
  const inUnit = unseen.filter(v => v.u === unit.n && !saved.includes(v));
  // Load balancing: when reviews pile up, introduce fewer new items so the backlog cannot snowball.
  let newN = Math.max(3, Math.min(20, Math.round(minutes / 3)));
  if (due.length > newN * 4) newN = Math.max(2, Math.round(newN / 2));
  // Personal pace: fewer new items while recent accuracy is low, a few more while it is very high.
  newN = Math.max(2, Math.round(newN * paceFactor(state, course.id, now)));
  let candidates = goalFirst(goals, inUnit.length ? inUnit : unseen.filter(v => !saved.includes(v)));
  let newWords = {};
  if (candidates.some(v => v.sentence)) ({ list: candidates, newWords } = iPlusOne(state, course, candidates));
  // From zero to C1: while working through authored units, also bring in real graded sentences at or below
  // the current unit's level (about 40% of new items), so vocabulary grows into the thousands along the way
  // instead of waiting until every authored unit is finished.
  let mixed = [];
  if (unit.n < 100 && !unit.corpus && inUnit.length) { // not during script-only units
    const ul = levelIndex(unit.level);
    const pool = unseen.filter(v => v.sentence && v.u >= 100 && levelIndex(v.lvl) <= Math.max(ul, levelIndex('A1')) && !saved.includes(v));
    if (pool.length) {
      const r = iPlusOne(state, course, pool.slice(0, 400));
      const k = Math.max(1, Math.round(newN * 0.4));
      mixed = r.list.slice(0, k); Object.assign(newWords, r.newWords);
    }
  }
  // Words for the learner's goal come forward from later units of the same level or below (about a quarter of the new items);
  // at least one new item is always the current unit's own.
  const early = unit.n < 100 && !unit.corpus && inUnit.length && goals.length
    ? unseen.filter(v => !v.sentence && !v.reserved && v.u !== unit.n && v.u < 100 && levelIndex(v.lvl || 'A1') <= levelIndex(unit.level) && fitsGoal(goals, { cat: v.cat }) && !saved.includes(v)).slice(0, Math.max(0, Math.min(Math.round(newN * 0.25), newN - mixed.length - 1))) : [];
  const authoredN = Math.max(0, newN - mixed.length - early.length);
  const fresh = [...saved, ...candidates.slice(0, authoredN), ...early, ...mixed].slice(0, newN);
  if (fresh.length) blocks.push({ id: 'new', title: `New: ${unit.title}`, strand: 'language', objective: unit.goal + (fresh.some(v => wants({ cat: v.cat })) ? forGoal : ''), intro: { kind: 'vocab', items: fresh, newWords },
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

  // 5. Meaning-focused input — a dialogue or text near the current level: within one level of the unit when there is
  //    one (so a learner placed at C2 does not read A1 dialogues first), the least-read first, then the closest in level.
  const ul = levelIndex(unit.level);
  const allInput = [...course.dialogues.map(d => ({ d, k: 'dialogue' })), ...course.texts.map(d => ({ d, k: 'text' }))].filter(({ d }) => levelIndex(d.level) <= ul + 1);
  const nearInput = allInput.filter(({ d }) => levelIndex(d.level) >= ul - 1);
  const input = (nearInput.length ? nearInput : allInput)
    .sort((a, b) => (cs.seen[a.d.id] || 0) - (cs.seen[b.d.id] || 0) || (levelIndex(a.d.level) > ul) - (levelIndex(b.d.level) > ul) || wants(b.d) - wants(a.d) || Math.abs(levelIndex(a.d.level) - ul) - Math.abs(levelIndex(b.d.level) - ul))[0];
  if (!input && mix.input > 0.1) {
    // Sentence courses: meaning-focused input from real sentences you have already met (native audio first).
    const met = course.vocab.filter(v => v.sentence && state.cards[cardId(course.id, 'v', v.id)] && state.cards[cardId(course.id, 'v', v.id)].state !== 'new');
    const src = (met.length >= 4 ? met : course.vocab.filter(v => v.sentence && v.u === unit.n)).sort((a, b) => (b.audio ? 1 : 0) - (a.audio ? 1 : 0));
    const pickIn = shuffle(src.slice(0, 40), rnd).slice(0, Math.max(3, Math.round(total * mix.input * 0.4)));
    if (pickIn.length) blocks.push({ id: 'input', title: 'Listen & understand', strand: 'input', objective: 'Understand real sentences by ear and on the page.', items: pickIn.map(v => ({ ...X.vocabExercise(course, v, state.cards[cardId(course.id, 'v', v.id)], { ...opts, forceType: (v.audio || tts) ? 'listen' : 'choose' }), cardId: null })) });
  }
  if (input && mix.input > 0.1) blocks.push({ id: 'input', title: input.k === 'dialogue' ? `Listen: ${input.d.title}` : `Read: ${input.d.title}`, strand: 'input', objective: `Understand connected language in context, then answer questions.${wants(input.d) ? forGoal : ''}`, context: input,
    items: X.comprehensionExercises(course, input.d, input.k) });

  // 6. Meaning-focused output — translate, order, speak, write. Sentences from two levels below the unit to one above,
  //    when there are enough of them (this keeps “Estoy en casa.” out of a C2 lesson and C2 idioms out of an A2 one),
  //    and a little longer at C1+.
  const nearLevel = arr => { const near = arr.filter(s => s.lvl == null || (s.lvl >= ul - 2 && s.lvl <= ul + 1)); return near.length >= 6 ? near : arr; };
  // A beginner is only asked to produce what was taught: sentences made of words already met or new in this lesson. Where
  // there are none yet, the new words themselves are practised instead.
  const beginner = overall(cs.skills, course.framework).est < 1 && ul <= 1;
  const taught = new Set(beginner ? course.vocab.filter(v => state.cards[cardId(course.id, 'v', v.id)]?.reps || fresh.includes(v)).flatMap(v => [v.t, ...(v.alts || [])]).flatMap(t => tokenKey(course, t)) : []);
  const teachable = arr => (beginner ? arr.filter(s => tokenKey(course, s.t).every(w => taught.has(w))) : arr);
  const pool = nearLevel(teachable(X.sentencePool(course)).filter(s => s.t.split(/\s+/).length <= (ul >= 5 ? 14 : 9)));
  const outN = Math.max(2, Math.round(total * mix.output * 0.6));
  const outItems = [];
  const sents = shuffle(pool, rnd).slice(0, outN);
  sents.forEach((s, i) => {
    const t = textual ? 'order' : sr && i % 3 === 0 ? 'speak' : i % 2 ? 'order' : 'translate';
    const e = X.sentenceExercise(course, s, t, opts) || X.sentenceExercise(course, s, 'translate', opts);
    if (e) outItems.push(e);
  });
  if (beginner && sents.length < outN) outItems.push(...shuffle(fresh, rnd).slice(0, outN - sents.length).map(v => X.vocabExercise(course, v, null, { ...opts, forceType: 'recall' })).filter(Boolean));
  const writeLevel = Math.max(cs.skills.writing.est || 1, levelIndex(unit.level) - 0.5);
  if (!textual && minutes >= 15) outItems.push(X.freeWriteExercise(course, writeLevel, rnd, cs.production || null));
  if (outItems.length) blocks.push({ id: 'output', title: textual ? 'Construction' : 'Speak & write', strand: 'output', objective: textual ? 'Build correct sentences from their parts.' : 'Produce your own sentences — the strand most apps skip.', items: outItems });

  // 6b. Speaking — every lesson: shadow native audio, say known sentences from English, reply out loud in role-plays,
  //     and a timed talk from the shared A1–C1 speaking path. Graded on the browser's recogniser where available; otherwise record + compare + self-rate.
  if (!textual) {
    const lvl = overall(cs.skills, course.framework).est;
    const sp = [];
    const metSents = course.vocab.filter(v => v.sentence && v.en?.[0] && state.cards[cardId(course.id, 'v', v.id)] && state.cards[cardId(course.id, 'v', v.id)].state !== 'new');
    const poolS = nearLevel(teachable(X.sentencePool(course)).filter(s => s.t.split(/\s+/).length <= (lvl >= 3 ? 16 : 9)));
    const asS = v => ({ t: v.t, en: v.en?.[0] ?? v.g, alts: v.alts, audio: v.audio, tr: v.tr, lvl: v.lvl });
    const words = beginner && metSents.length < 3 && !poolS.length;   // single words have their own cards: no sentence card for them
    const known = shuffle(metSents.length >= 3 ? metSents.map(asS) : words ? fresh.map(asS) : poolS, rnd);
    const nSay = Math.max(2, Math.round(total * 0.08)), nShadow = Math.max(1, Math.round(total * 0.05));
    known.slice(0, nShadow).forEach(s => { const e = X.speakingExercise(course, s, 'shadow', opts); if (e) sp.push(words ? { ...e, cardId: null, cardKind: null, cardRef: null } : e); });
    known.slice(nShadow, nShadow + nSay).forEach(s => { const e = X.speakingExercise(course, s, 'produce', opts); if (e) sp.push(e); });
    // Role-play at the learner's level: the higher of the current unit and the speaking estimate.
    const spLevel = Math.max(levelIndex(unit.level), Math.round(cs.skills.speaking?.est ?? 0));
    const near = x => levelIndex(x.level || 'A1') <= spLevel + 1;
    const rp = [...course.dialogues.filter(near).map(d => ({ d, k: 'd' })), ...course.scenarios.filter(near).map(d => ({ d, k: 's' }))]
      .sort((a, b) => (cs.seen[`sp:${a.d.id}`] || 0) - (cs.seen[`sp:${b.d.id}`] || 0) || wants(b.d) - wants(a.d) || levelIndex(b.d.level || 'A1') - levelIndex(a.d.level || 'A1'))[0];
    if (rp) sp.push(...(rp.k === 'd' ? X.dialogueResponses(course, rp.d) : X.scenarioResponses(course, rp.d)).slice(0, 3).map(x => ({ ...x, seenKey: `sp:${rp.d.id}` })));
    const ask = questionExercise(course, Math.max(1, lvl), opts); if (ask) sp.push(ask);
    if (minutes >= 15) sp.push(X.talkExercise(course, Math.max(1, lvl), { ...opts, done: cs.production || null }));
    // C2: recite a line of the course's own C2 reading (a classic where there is one) after the model voice, for
    // rhythm and prosody. It is practice, not vocabulary, so it creates no review card.
    if (lvl >= 5.5) {
      const sep = /arab/i.test(course.script || '') ? '، ' : ', ';
      const spoken = t => t.replace(/([,،;:.!?])?\s*\/\s*/g, (m, p) => (p ? p + ' ' : sep));
      const lines = (course.texts || []).filter(t => t.level === 'C2')
        .flatMap(t => t.paras.map(p => ({ title: t.title, t: spoken(p[0]), g: p[p.length - 1], pd: /public domain/i.test(t.license || '') })))
        .filter(x => x.t.length <= 160 && x.t.split(/\s+/).length <= 26);
      const pool = lines.some(x => x.pd) ? lines.filter(x => x.pd) : lines;
      if (pool.length) {
        const x = pool[Math.floor(rnd() * pool.length)], { tr, en } = X.splitGloss(x.g);
        const e = X.speakingExercise(course, { t: x.t, en, tr: tr || undefined }, 'shadow', opts);
        if (e) sp.push({ ...e, cardId: null, cardKind: null, cardRef: null, recite: x.title, instruction: `Listen, then read it aloud: a line from “${x.title}”` });
      }
    }
    if (sp.length) blocks.push({ id: 'speaking', title: 'Speaking', strand: 'output', objective: 'Say things out loud from memory, reply in conversation and build fluency. Speaking is trained every day, not left for later.', items: sp });
  }

  // 6c. Sounds: a few new pairs of words that differ in one sound; more of them, and first in the queue, for a pronunciation goal.
  if (!textual && minutes >= 10) {
    const accent = goals.includes('pronunciation'), n = accent ? 8 : overall(cs.skills, course.framework).est < 3 ? 3 : 0;
    const fresh2 = X.pairSounds(course).filter(s => tts || s.wiktionary).flatMap(s => s.pairs.map((_, i) => [s, i])).filter(([s, i]) => !state.cards[cardId(course.id, 'm', `${s.id}#${i}`)]).slice(0, n);
    const items = fresh2.map(([s, i]) => X.minimalPairExercise(course, s, i, rnd, tts)).filter(Boolean);
    if (items.length) blocks.push({ id: 'sounds', title: 'Hear the difference', strand: 'language', objective: `Words that differ in one sound. ${tts ? 'Training your ear comes before training your mouth.' : 'No voice is available here, so you read the transcription instead.'}${accent ? forGoal : ''}`, items });
  }

  // 7. Fluency — fast recognition of well-known items.
  const known = Object.entries(state.cards).filter(([, c]) => c.courseId === course.id && c.kind === 'v' && masteryStage(c) >= 2 && c.due > now);
  if (known.length >= 4 && mix.fluency > 0.1) {
    const items = shuffle(known, rnd).slice(0, Math.max(3, Math.round(total * mix.fluency * 0.5)))
      .map(([id, c]) => { const v = course.byVocabId[c.ref]; return v ? { ...X.vocabExercise(course, v, c, { ...opts, forceType: tts && rnd() < 0.4 ? 'listen' : 'recognize' }), fluency: true, cardId: null } : null; }).filter(Boolean);
    if (items.length) blocks.push({ id: 'fluency', title: 'Fluency sprint', strand: 'fluency', objective: 'Answer known items quickly to build automaticity (not scheduled — no penalty).', timed: true, items });
  }

  // 8. Consolidation: a second, harder retrieval of today's new items after a delay (spacing within the session).
  if (fresh.length >= 2) {
    const items = fresh.slice(0, Math.max(3, Math.round(total * 0.15))).map(v => {
      const toks = v.sentence ? X.sentTokens(course, v.t).length : 0;
      const forceType = v.sentence ? (toks >= 3 ? (toks <= 12 ? 'order' : 'cloze') : 'choosetl') : 'recall';
      return X.vocabExercise(course, v, null, { ...opts, forceType });
    }).filter(Boolean).map(x => ({ ...x, consolidate: true }));
    if (items.length) blocks.push({ id: 'consolidate', title: 'Consolidate today’s new material', strand: 'language', objective: 'Retrieve what you met earlier, harder this time and from memory.', items });
  }

  const count = blocks.reduce((a, b) => a + b.items.length, 0);
  return { blocks, unit, mix, estMinutes: Math.round(count / ITEMS_PER_MIN), courseId: course.id };
}

// ——— helpers ———
const tokenKey = (course, t) => X.sentTokens(course, t).map(w => normalize(w.replace(/[\p{P}\p{S}]/gu, ''), course.script)).filter(w => w && /\p{L}/u.test(w));

/**
 * i+1 sequencing for real sentences: prefer sentences that add exactly ONE word you have not met yet,
 * choosing high-frequency new words first (comprehensible input with minimal new load).
 */
/** Normalised word forms the learner has met (from course items and saved words). */
export function knownTokens(state, course) {
  const known = new Set();
  for (const v of course.vocab) {
    const c = state.cards[cardId(course.id, 'v', v.id)];
    if (c && c.state !== 'new') tokenKey(course, v.t).forEach(w => known.add(w));
  }
  for (const c of Object.values(state.cards)) if (c.courseId === course.id && c.kind === 'p' && c.p) tokenKey(course, c.p.form || c.p.t).forEach(w => known.add(w));
  return known;
}
export const normWord = (course, w) => normalize(w.replace(/[\p{P}\p{S}]/gu, ''), course.script);

export function iPlusOne(state, course, candidates) {
  const known = knownTokens(state, course);
  const rank = new Map((course.words || course.meta?.words || []).map((w, i) => [normalize(Array.isArray(w) ? w[0] : w, course.script), i]));
  const scored = candidates.map(v => {
    if (!v.sentence) return { v, score: 0, unknown: [] };
    const unknown = [...new Set(tokenKey(course, v.t).filter(w => !known.has(w)))];
    const n = unknown.length;
    const base = n === 1 ? 0 : n === 0 ? 1 : n === 2 ? 2 : 3 + n;
    const freq = unknown.reduce((a, w) => a + Math.min(5000, rank.get(w) ?? 5000), 0) / Math.max(1, n);
    return { v, score: base * 10000 + freq + v.t.length, unknown };
  }).sort((a, b) => a.score - b.score);
  return { list: scored.map(x => x.v), newWords: Object.fromEntries(scored.slice(0, 30).map(x => [x.v.id, x.unknown])) };
}

const REMEDY = {
  inflection: 'word endings', article: 'articles and gender', order: 'word order', missing: 'complete sentences', extra: 'complete sentences',
  word: 'word choice', accent: 'accents', typo: 'spelling', negation: 'negation', meaning: 'meaning',
};
/** Build a short block aimed at the learner's most frequent recent error category. */
export function remediationItems(state, course, opts, rnd = Math.random, now = Date.now()) {
  const cs = state.courses[course.id];
  const recent = (cs?.errors || []).filter(e => now - e.t < 21 * 864e5);
  const counts = {};
  recent.forEach(e => { if (e.cat) counts[e.cat] = (counts[e.cat] || 0) + 1; });
  const [cat, count] = Object.entries(counts).filter(([c]) => c !== 'paraphrase').sort((a, b) => b[1] - a[1])[0] || [];
  if (!cat || count < 3) return { items: [] };
  const items = [];
  // 1) the very items that went wrong, retried in a production format
  recent.filter(e => e.cat === cat).slice(-3).forEach(e => {
    const v = e.ref && course.byVocabId[e.ref];
    if (v) { const x = X.vocabExercise(course, v, state.cards[cardId(course.id, 'v', v.id)], { ...opts, forceType: v.sentence ? 'order' : 'recall' }); if (x) items.push({ ...x, cardId: null }); }
  });
  // 2) targeted generators
  const words = s => s.t.split(/\s+/).length;
  const pool = X.sentencePool(course).filter(s => words(s) >= 3 && words(s) <= 10);
  if (cat === 'inflection' && course.verbs.length) {
    for (let i = 0; i < 4; i++) {
      const v = course.verbs[Math.floor(rnd() * course.verbs.length)];
      const tenses = Object.keys(v.tenses || {}); if (!tenses.length) continue;
      const t = tenses[Math.floor(rnd() * tenses.length)];
      items.push(X.conjugationExercise(course, v, t, Math.floor(rnd() * v.tenses[t].length)));
    }
  } else if (cat === 'article') {
    const g = course.grammar.find(x => /gender|article/i.test(`${x.id} ${x.title}`) && (x.drills || []).length);
    if (g) items.push(...X.grammarExercises(course, g).slice(0, 4));
  } else if (cat === 'order' || cat === 'missing' || cat === 'extra' || cat === 'inflection') {
    items.push(...shuffle(pool, rnd).slice(0, 4).map(s => X.sentenceExercise(course, s, cat === 'order' ? 'order' : 'translate', opts)).filter(Boolean));
  } else if (cat === 'accent' || cat === 'typo') {
    items.push(...shuffle(course.vocab.filter(v => !v.sentence && (cat === 'typo' || stripMarks(v.t) !== v.t)), rnd).slice(0, 4).map(v => X.vocabExercise(course, v, null, { ...opts, forceType: 'recall' })));
  } else {
    items.push(...shuffle(course.vocab.filter(v => !v.reserved), rnd).slice(0, 4).map(v => X.vocabExercise(course, v, state.cards[cardId(course.id, 'v', v.id)], { ...opts, forceType: 'choose' })));
  }
  return { items: items.filter(Boolean).slice(0, 6).map(x => ({ ...x, remedial: true })), label: REMEDY[cat] || cat, count, cat };
}

/** Unlimited practice: returns a next() generator over the chosen exercise type/topic. */
export function practiceGenerator(state, course, { type = 'mixed', cat = '', grammarId = '', level = null, reg = '', tts = false, sr = false, rnd = Math.random, pair = null } = {}) {
  const opts = { tts, sr, rnd };
  const open = course.vocab.filter(v => !v.reserved);   // reserved sentences stay unseen for examinations
  let vocab = open.filter(v => (!cat || v.cat === cat) && (!reg || v.reg === reg || (reg === 'idiom' && v.cat === 'idiom') || (reg === 'slang' && v.cat === 'slang')) && (level == null || levelIndex(v.lvl) <= level + 0.5));
  if (!vocab.length) vocab = open;
  // A chosen maximum level applies to sentences and readings as well as words (falling back to everything if too few).
  const upTo = (arr, lv) => { if (level == null) return arr; const f = arr.filter(x => { const l = lv(x); return l == null || l <= level + 0.5; }); return f.length >= 5 ? f : arr; };
  const pool = upTo(X.sentencePool(course), s => s.lvl);
  const readings = upTo([...course.dialogues.map(d => [d, 'dialogue']), ...course.texts.map(t => [t, 'text'])].filter(([d]) => d.qs?.length), ([d]) => levelIndex(d.level));
  const grammars = course.grammar.filter(g => !grammarId || g.id === grammarId);
  const letters = scriptOf(course)?.letters || [];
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
    minimal: () => { const s = X.pairSounds(course).filter(x => tts || x.wiktionary); if (!s.length) return null; const so = pick(s); return X.minimalPairExercise(course, so, Math.floor(rnd() * so.pairs.length), rnd, tts); },
    comprehension: () => { if (!readings.length) return null; const [d, k] = pick(readings); return pick(X.comprehensionExercises(course, d, k)); },
    // Free writing and timed talks default to the learner's measured level and prefer path tasks not done yet.
    freewrite: () => X.freeWriteExercise(course, level ?? Math.max(1, Math.round(state.courses[course.id]?.skills?.writing?.est || 1)), rnd, state.courses[course.id]?.production || null),
    talk: () => X.talkExercise(course, level ?? Math.max(1, Math.round(state.courses[course.id]?.skills?.speaking?.est || 1)), { ...opts, done: state.courses[course.id]?.production || null }),
    picture: () => X.pictureExercise(course, rnd),
    mistakes: () => { const m = mistakeItems(state, course, 8, Date.now(), opts); return m.length ? pick(m) : null; },
    dialect: () => { if (!pair) return null; const rows = pair.vocab(); if (!rows.length) return null; return X.dialectExercise(pair, pick(rows), pair.aName, pair.bName, rnd); },
  };
  const mixed = ['vocab', 'vocab', 'recall', 'translate', 'order', 'grammar', 'conj', 'cloze', 'comprehension', 'errorfix', ...(tts ? ['listen', 'dictation'] : []), ...(letters.length && course.script !== 'latin' ? ['letter'] : []), ...(Object.keys(state.courses[course.id]?.mistakes || {}).length ? ['mistakes', 'mistakes'] : [])];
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
