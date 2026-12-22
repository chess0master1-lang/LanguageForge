// Procedural exercise generators. Every exercise is built from verified course entries, so the
// expected answer and explanation always come from content — never invented at runtime.
import { pickType } from './facets.js';
import { shuffle } from '../lib/dom.js';
import { masteryStage } from './fsrs.js';
import { cardId } from './learner.js';
import { scriptOf, letterRef, drillGlyph } from '../data/scripts.js';
import { levelIndex } from '../data/courses/_make.js';
import { alternatives, unspaced } from './grading.js';
import { latinOf } from './forms.js';
import { LEVELS, WRITING_PATH, SPEAKING_PATH, TALK_SECONDS, writingRubric, speakingRubric, WRITING_CHECKLIST } from '../data/skill-path.js';

export const TYPES = {
  intro: { label: 'New word', skill: 'vocabulary' },
  sayit: { label: 'Speaking: say it from English', skill: 'speaking' },
  respond: { label: 'Speaking: reply out loud', skill: 'speaking' },
  talk: { label: 'Speaking: talk for a minute', skill: 'speaking' },
  question: { label: 'Speaking: answer a question', skill: 'speaking' },
  recall: { label: 'Recall (English → target)', skill: 'vocabulary' },
  recognize: { label: 'Recognition (target → English)', skill: 'vocabulary' },
  choose: { label: 'Meaning choice', skill: 'vocabulary' },
  hear: { label: 'Listening: choose the meaning', skill: 'listening' },
  listen: { label: 'Listening: type what you hear', skill: 'listening' },
  cloze: { label: 'Fill in the blank', skill: 'vocabulary' },
  translate: { label: 'Translation into target', skill: 'writing' },
  order: { label: 'Word order', skill: 'grammar' },
  dictation: { label: 'Dictation', skill: 'listening' },
  grammar: { label: 'Grammar drill', skill: 'grammar' },
  conj: { label: 'Verb conjugation', skill: 'grammar' },
  letter: { label: 'Script: name the letter', skill: 'script' },
  letterpick: { label: 'Script: find the letter', skill: 'script' },
  errorfix: { label: 'Error correction', skill: 'grammar' },
  dialect: { label: 'Dialect identification', skill: 'vocabulary' },
  minimal: { label: 'Minimal pairs', skill: 'pronunciation' },
  speak: { label: 'Speaking', skill: 'speaking' },
  comprehension: { label: 'Comprehension', skill: 'reading' },
  freewrite: { label: 'Free writing', skill: 'writing' },
  picture: { label: 'Picture description', skill: 'writing' },
  trace: { label: 'Handwriting', skill: 'script' },
  cyrillic: { label: 'Reading Cyrillic', skill: 'script' },
  letterhear: { label: 'Script: hear and find', skill: 'script' },
  spell: { label: 'Spelling', skill: 'script' },
};

const lvl = l => typeof l === 'number' ? l : levelIndex(l);
/** Split "ʿarabiyyitak fēn? — Where is your car?" into { tr, en }. */
export function splitGloss(g) {
  const i = String(g).indexOf(' — ');
  return i >= 0 ? { tr: g.slice(0, i).trim(), en: g.slice(i + 3).trim() } : { tr: null, en: g };
}
const targetAnswers = v => [v.t, ...(v.tr ? [v.tr] : [])];

/** A source line: Coptic SCRIPTORIUM ids get their project name; full attributions (FLORES, NLLB-Seed, Wiktionary…) are shown as they are. */
export const srcLine = src => (/·|CC BY|CC0|Wiktionary|PanLex/.test(src) ? src : `${src} · Coptic SCRIPTORIUM`);

// Sentence audio: Tatoeba recordings by id, or bundled files (FLEURS native-speaker readings, data/audio/…).
const localAudio = v => typeof v?.audio?.[0] === 'string' && v.audio[0].startsWith('data/');
export const audioUrlOf = v => (v?.audio ? (localAudio(v) ? v.audio[0] : `https://tatoeba.org/audio/download/${v.audio[0]}`) : null);
const audioCredit = v => (v?.audio ? (localAudio(v) ? `Native audio: ${v.audio[1]} · ${v.audio[2]} · ${v.audio[3] || 'FLEURS (Google)'}` : `Native audio: ${v.audio[1]} · ${v.audio[2]} · via Tatoeba`) : null);

export function sentTokens(course, text) {
  if (course.charTokens) {
    // One tile per character, but keep Latin words/numbers whole and attach punctuation to the previous tile.
    const out = [];
    for (const m of text.matchAll(/[A-Za-z0-9'’]+|\p{L}\p{M}*|[^\s]/gu)) {
      const t = m[0];
      if (/^[\p{P}\p{S}]+$/u.test(t) && out.length) out[out.length - 1] += t; else out.push(t);
    }
    return out;
  }
  if (unspaced(course) && typeof Intl.Segmenter === 'function') {
    // No spaces between words: cut into words with the browser's own word list, punctuation stays on the word before it.
    const out = [];
    for (const { segment, isWordLike } of new Intl.Segmenter(course.bcp47 || course.id, { granularity: 'word' }).segment(text)) {
      if (!segment.trim()) continue;
      if (!isWordLike && out.length) out[out.length - 1] += segment; else out.push(segment);
    }
    return out;
  }
  return text.split(/\s+/).filter(Boolean);
}
const joinerOf = course => (unspaced(course) ? '' : ' ');

/** Exercises for real sentences (Tatoeba). Meaning first, then rebuilding, listening, gap-fill and recall. */
/** “ⲁⲥⲕⲁⲁϥ = ⲁ (AUX) + ⲥ (PRON, ⲛⲧⲟⲥ) + ⲕⲁⲁ (VERB, ⲕⲱ) + ϥ (PRON, ⲛⲧⲟϥ)” from Coptic SCRIPTORIUM annotations. */
export function fmtMorph(morph, max = 6) {
  if (!morph) return '';
  return morph.filter(w => w[1].length > 1 || w[1][0]?.[1]).slice(0, max).map(([surf, parts]) => `${surf} = ${parts.map(([f, lem, pos]) => `${f} (${pos}${lem ? `, ${lem}` : ''})`).join(' + ')}`).join('; ');
}

// Distractors that look like the answer: same kind (word vs sentence), same part of speech when possible,
// and a similar length, so the right option cannot be spotted by its shape alone.
/**
 * Accepted English answers for a word's meaning: the full gloss first (the reference), then each sense cleaned of what a
 * learner would not type: “third-person … of être — être: to be; also east” → “to be”, “be”, “east”;
 * “wind (movement of air)” → “wind”.
 */
export function meaningAnswers(g) {
  const out = [String(g || '')];
  for (let a of String(g || '').split(/\s*[;/|]\s*/)) {
    a = a.replace(/^also\s+/i, '');
    if (a.includes(' — ')) a = a.split(' — ').pop();
    const m = a.match(/^[^\s:]+:\s*(.+)$/);
    if (m) a = m[1];
    a = a.replace(/\s*\([^)]*\)/g, '').replace(/[.…]+$/, '').trim();
    if (a && a.split(/\s+/).length <= 8) { out.push(a); if (/^to\s+\S/.test(a)) out.push(a.slice(3)); }
  }
  return [...new Set(out.filter(Boolean))];
}

/** First sense of a dictionary gloss, for multiple-choice options: “a form of — être: to be; also east” → “être: to be”. */
export function briefGloss(g) {
  let x = String(g || '').split(/; also |; /)[0];
  if (x.includes(' — ')) x = x.split(' — ').pop();
  return x.length > 70 ? x.slice(0, 67).trimEnd() + '…' : x;
}

// Cached per item: distractor picking calls these for every word of the course (28,000 in large courses) per exercise.
const briefCache = new WeakMap(), keyCache = new WeakMap();
function briefOf(x) {
  let b = briefCache.get(x);
  if (b === undefined) { b = String(x.cat || '').startsWith('core words') ? briefGloss(x.g) : x.g; briefCache.set(x, b); }
  return b;
}
function meaningKeyOf(x) {
  let k = keyCache.get(x);
  if (k === undefined) { k = String(briefOf(x) ?? '').replace(/^[^\s:]+:\s*/, '').toLowerCase(); keyCache.set(x, k); }
  return k;
}

export function pickDistractors(items, target, rnd = Math.random, n = 3, { text = x => x.g, tiers = [], not = null } = {}) {
  const goal = (text(target) || '').length;
  const seen = new Set([text(target)]);
  const out = [];
  for (const ok of [...tiers, () => true]) {
    if (out.length >= n) break;
    // the ten items closest in length, ties broken at random, in one pass: large courses have 28,000 items
    const near = [];
    for (const x of items) {
      if (x === target || x.id === target.id || !ok(x) || not?.(x)) continue;
      const s = text(x), d = Math.abs((s || '').length - goal);
      if (near.length === 10 && d > near[9].d || seen.has(s)) continue;
      const r = rnd();
      if (near.length === 10) { if (d === near[9].d && r >= near[9].r) continue; near.pop(); }
      let k = near.length; while (k && (near[k - 1].d > d || near[k - 1].d === d && near[k - 1].r > r)) k--;
      near.splice(k, 0, { x, d, r });
    }
    for (const { x } of shuffle(near, rnd)) { if (out.length >= n) break; if (seen.has(text(x))) continue; seen.add(text(x)); out.push(x); }
  }
  return out;
}

function sentenceExercise2(course, v, card, stage, { rnd = Math.random, tts = false, forceType = null }) {
  const morph = fmtMorph(v.morph);
  const base = { courseId: course.id, level: lvl(v.lvl), cardId: cardId(course.id, 'v', v.id), cardKind: 'v', cardRef: v.id, item: v, audioUrl: audioUrlOf(v), credit: audioCredit(v) || (v.src ? `Source: ${srcLine(v.src)}` : null), explain: `Translation${v.en.length > 1 ? 's' : ''}: ${v.en.join(' · ')}${v.alts?.length ? ` — also accepted: ${v.alts.join(' / ')}` : ''}${morph ? ` · Word structure: ${morph}` : ''}` };
  const hasAudio = !!base.audioUrl || tts;
  // Dictation-only sentences (native recordings whose source has no English translation): listening practice only.
  if (!v.en?.[0]) return base.audioUrl ? { ...base, explain: 'The source has no English translation for this recording: listen and write what you hear.', type: 'listen', skill: 'listening', input: 'text', prompt: null, audio: v.t, autoplay: true, instruction: 'Type what you hear', answer: [v.t, ...(v.alts || [])], mode: 'target' } : null;
  const toks = sentTokens(course, v.t);
  const distract = () => pickDistractors(course.vocab, v, rnd, 3, { text: x => x.en?.[0] ?? x.g, tiers: [x => x.sentence && x.en?.[0] && x.lvl === v.lvl, x => x.sentence && x.en?.[0]], not: x => x.reserved });   // a held-back sentence is never shown, not even as a wrong option
  let type = forceType;
  if (!type || ['recognize', 'cloze'].includes(type) && toks.length < 3) {
    const opts = stage === 0 ? ['choose'] : stage === 1 ? [toks.length >= 3 && toks.length <= 12 ? 'order' : 'choosetl', 'choosetl']
      : stage === 2 ? [hasAudio ? 'listen' : 'order', toks.length >= 3 ? 'cloze' : 'choosetl', toks.length <= 12 && toks.length >= 3 ? 'order' : 'choosetl']
      : ['recall', 'recall', hasAudio ? 'listen' : 'cloze'];
    type = forceType && !['recognize', 'cloze'].includes(forceType) ? forceType : opts[Math.floor(rnd() * opts.length)];
  }
  if (type === 'recognize') type = 'choose';
  switch (type) {
    case 'choose':
      return { ...base, type: 'choose', skill: 'reading', skill2: 'vocabulary', input: 'choice', prompt: v.t, promptTl: true, choices: shuffle([v, ...distract()], rnd).map(x => x.en?.[0] ?? x.g), answer: [v.en[0]], mode: 'gloss', audio: v.t, instruction: 'What does this sentence mean?' };
    case 'choosetl':
      return { ...base, type: 'choosetl', skill: 'grammar', skill2: 'vocabulary', input: 'choice', prompt: v.en[0], choices: shuffle([v, ...distract()], rnd).map(x => x.t), choicesTl: true, answer: [v.t], mode: 'target', instruction: `Which is the ${course.name} sentence?` };
    case 'order': {
      if (toks.length < 3) return sentenceExercise2(course, v, card, 0, { rnd, tts, forceType: 'choose' });
      let sh = shuffle(toks, rnd); let n = 0; while (sh.join('') === toks.join('') && n++ < 5) sh = shuffle(toks, rnd);
      return { ...base, type: 'order', skill: 'grammar', input: 'order', prompt: v.en[0], instruction: 'Put the words in order', tokens: sh, joiner: joinerOf(course), answer: [v.t, ...v.alts], mode: 'target', audioAfter: v.t };
    }
    case 'hear':   // understand by ear: no text until the answer
      if (!hasAudio) return sentenceExercise2(course, v, card, stage, { rnd, tts, forceType: 'choose' });
      return { ...base, type: 'hear', skill: 'listening', input: 'choice', prompt: null, audio: v.t, audioAfter: v.t, autoplay: true, choices: shuffle([v, ...distract()], rnd).map(x => x.en?.[0] ?? x.g), answer: [v.en[0]], mode: 'gloss', instruction: 'Listen: what does it mean?', reveal: v.t };
    case 'listen': case 'dictation':
      if (!hasAudio) return sentenceExercise2(course, v, card, stage, { rnd, tts, forceType: 'order' });
      return { ...base, type: 'listen', skill: 'listening', input: 'text', prompt: null, audio: v.t, autoplay: true, instruction: 'Type what you hear', answer: [v.t, ...v.alts], mode: 'target', reveal: v.en[0] };
    case 'cloze': {
      const words = course.words || [];
      const rankOf = w => { const i = words.findIndex(x => x[0] === w.toLowerCase()); return i < 0 ? 1e6 : i; };
      const cand = toks.map((w, i) => ({ w: w.replace(/[.,!?;:¡¿"“”«»。、！？]/gu, ''), i })).filter(x => x.w.length > (unspaced(course) ? 0 : 2));
      if (!cand.length) return sentenceExercise2(course, v, card, stage, { rnd, tts, forceType: 'choose' });
      cand.sort((a, b) => Math.abs(rankOf(a.w) - 400) - Math.abs(rankOf(b.w) - 400));
      const pick = cand[Math.floor(rnd() * Math.min(2, cand.length))];
      const shown = toks.map((w, i) => (i === pick.i ? w.replace(pick.w, '_____') : w)).join(joinerOf(course));
      return { ...base, type: 'cloze', skill: 'vocabulary', skill2: 'grammar', input: 'text', prompt: shown, promptTl: true, sub: v.en[0], instruction: 'Fill in the missing word', answer: [pick.w], mode: 'target', audioAfter: v.t };
    }
    default: // recall
      return { ...base, type: 'recall', skill: 'writing', skill2: 'grammar', input: 'text', prompt: v.en[0], instruction: `Write it in ${course.name}`, hint: stage <= 3 ? hintFor(v.t) : null, answer: [v.t, ...v.alts], mode: 'target', audioAfter: v.t };
  }
}

export function vocabExercise(course, v, card, { rnd = Math.random, tts = false, sr = false, forceType = null } = {}) {
  const stage = masteryStage(card);
  if (v.sentence) return sentenceExercise2(course, v, card, stage, { rnd, tts, forceType });
  const base = { courseId: course.id, level: lvl(v.lvl), cardId: cardId(course.id, 'v', v.id), cardKind: 'v', cardRef: v.id, item: v, explain: v.note || '' };
  // Core words carry long dictionary glosses (“third-person singular … of être — être: to be; also east”): multiple-choice
  // options show just the first sense, the same way for the answer and the distractors; the word card keeps the full gloss.
  const brief = briefOf;
  // options must differ in meaning, not just in a “lemma:” prefix (Turkish mu vs mı: both “Used to form interrogatives”)
  const meaningKey = meaningKeyOf;
  const distract = pickDistractors(course.vocab, v, rnd, 3, { text: meaningKey, tiers: [x => !x.sentence && x.pos === v.pos, x => !x.sentence] });
  const exHas = v.ex && v.ex[0] && v.ex[0].includes(v.t.replace(/^(el|la|los|las|le|l'|un|una|il|lo|o|a) /, ''));
  const native = localAudio(v) ? audioUrlOf(v) : null;   // e.g. Lingua Libre word recordings (core words)
  const heard = native ? { audioUrl: native, credit: audioCredit(v) } : {};   // only where hearing the word does not give the answer away
  // “a form of — être: to be” names no single form, so writing the word from it would be guesswork (sommes? suis? est?)
  const vague = /^a form of\b/.test(String(v.g || ''));
  let type = forceType;
  if (!type) {
    if (stage === 0) type = 'choose';
    else if (stage === 1) type = rnd() < 0.5 && !vague ? 'recall' : 'recognize';
    else {
      const opts = vague ? ['recognize'] : ['recall', 'recognize'];
      if (tts || native) opts.push('listen');
      if (exHas) opts.push('cloze');
      if (sr && !vague && course.framework !== 'textual') opts.push('say');
      type = pickType(opts, card?.f, rnd);
    }
  }
  if (type === 'recall' && vague) type = 'recognize';   // also when a lesson asks for recall explicitly
  switch (type) {
    case 'choose': {
      const choices = shuffle([v, ...distract], rnd).map(brief);
      return { ...base, type, skill: 'vocabulary', input: 'choice', prompt: v.t, promptTl: true, sub: v.tr, choices, answer: [brief(v)], mode: 'gloss', audio: v.t, instruction: 'What does this mean?', ...(brief(v) !== v.g ? { explain: `Meaning: ${v.g}` } : {}), ...heard };
    }
    case 'recall': {
      const hint = stage <= 1 ? hintFor(v.t) : null;
      return { ...base, type, skill: 'vocabulary', skill2: 'writing', input: 'text', prompt: v.g, instruction: `Write in ${course.name}`, hint, answer: targetAnswers(v), mode: 'target', audioAfter: v.t };
    }
    case 'say':
      return { ...speakingExercise(course, { t: v.t, en: String(v.g).split(';')[0], tr: v.tr || null, lvl: base.level }, 'produce', { rnd }), cardId: base.cardId, cardKind: 'v', cardRef: v.id, item: v };
    case 'recognize':
      return { ...base, type, skill: 'vocabulary', skill2: 'reading', input: 'text', prompt: v.t, promptTl: true, sub: stage <= 1 ? v.tr : null, instruction: 'Type the meaning in English', answer: meaningAnswers(v.g), mode: 'gloss', audio: v.t, ...heard };
    case 'listen':
      return { ...base, type, skill: 'listening', input: 'text', prompt: null, audio: v.t, autoplay: true, instruction: 'Type what you hear', answer: targetAnswers(v), mode: 'target', reveal: v.g, ...heard };
    case 'cloze': {
      const word = v.t.replace(/^(el|la|los|las|le|l'|un|una|il|lo|o|a) /, '');
      return { ...base, type, skill: 'vocabulary', skill2: 'grammar', input: 'text', prompt: v.ex[0].replace(word, '_____'), promptTl: true, sub: v.ex[1], instruction: 'Fill in the blank', answer: [word], mode: 'target' };
    }
  }
  return null;
}

/**
 * Exercises for words the learner saved while reading authentic text (Wikipedia, Immersion).
 * p = { t: dictionary form, g: gloss, form?: form seen in the text, ctx?: the sentence it came from, src? }
 */
export function personalExercise(course, p, type, pool = [], rnd = Math.random) {
  const g = String(p.g || '').slice(0, 140);
  const form = p.form || p.t, spelled = (...ws) => [...new Set([...ws.map(w => latinOf(course.id, w)), ...ws])];   // a word from a Cyrillic text of a course taught in Latin letters: both are right
  const base = { courseId: course.id, level: 4, cardId: cardId(course.id, 'p', hash(p.t)), cardKind: 'p', cardRef: p.t,
    cardExtra: { p: { t: p.t, g: p.g, form: p.form || null, ctx: p.ctx || null, src: p.src || null } }, explain: p.ctx ? `From your reading: ${p.ctx}` : (p.src ? `Source: ${p.src}` : '') };
  // the word itself, not the same letters inside another one
  const whole = !p.ctx || course.charTokens || unspaced(course) ? null : new RegExp(`(^|[^\\p{L}\\p{M}])${form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{M}])`, 'u').exec(p.ctx), spot = whole ? whole.index + whole[1].length : p.ctx && (course.charTokens || unspaced(course)) ? p.ctx.indexOf(form) : -1;
  const blankable = p.ctx && spot >= 0;
  if (type === 'cloze' && blankable) return { ...base, type: 'cloze', skill: 'vocabulary', skill2: 'reading', input: 'text', prompt: `${p.ctx.slice(0, spot)}_____${p.ctx.slice(spot + form.length)}`, promptTl: true, sub: g, instruction: 'Fill the gap: a sentence from your own reading', answer: spelled(form, p.t), mode: 'target', audioAfter: p.ctx };
  const others = shuffle(pool.filter(x => x && x.t !== p.t && x.g && String(x.g).slice(0, 140) !== g), rnd).slice(0, 3).map(x => String(x.g).slice(0, 140));
  if (type === 'recall' || others.length < 2) return { ...base, type: 'recall', skill: 'vocabulary', skill2: 'writing', input: 'text', prompt: g, instruction: `Write the ${course.name} word`, hint: hintFor(latinOf(course.id, p.t)), answer: spelled(p.t, form), mode: 'target', audioAfter: p.t };
  return { ...base, type: 'choose', skill: 'vocabulary', input: 'choice', prompt: form, promptTl: true, choices: shuffle([g, ...others], rnd), answer: [g], mode: 'gloss', audio: form, instruction: 'What does this mean?' };
}

function hintFor(t) {
  const chars = [...t];
  return chars[0] + chars.slice(1).map(c => (c === ' ' ? ' ' : '·')).join('');
}

/** Pool of verified example sentences: [target, english, translit?, source]. */
export function sentencePool(course) {
  const out = [];
  // Each sentence carries the level of the material it comes from (lvl), so lessons can stay near the learner's level.
  const L = l => (l ? lvl(l) : null);
  const push = (t, g, src, level) => { if (!t || !g) return; const { tr, en } = splitGloss(g); out.push({ t, en, tr, src, lvl: L(level) }); };
  course.vocab.forEach(v => v.ex && push(v.ex[0], v.ex[1], 'vocab', v.lvl));
  course.vocab.forEach(v => v.sentence && !v.reserved && v.en?.[0] && out.push({ t: v.t, en: v.en[0], tr: null, src: 'tatoeba', alts: v.alts, audio: v.audio, lvl: L(v.lvl) }));
  course.grammar.forEach(g => (g.examples || []).forEach(([t, e]) => push(t, e, 'grammar', g.level)));
  course.dialogues.forEach(d => d.lines.forEach(([, t, e]) => push(t, e, 'dialogue', d.level)));
  course.texts.forEach(x => x.paras.forEach(([t, e]) => push(t, e, 'text', x.level)));
  const seen = new Set();
  return out.filter(s => !seen.has(s.t) && seen.add(s.t));
}

export function sentenceExercise(course, s, type, { rnd = Math.random, pool = null } = {}) {
  const base = { courseId: course.id, level: s.lvl ?? 1.5, cardId: cardId(course.id, 's', hash(s.t)), cardKind: 's', cardRef: s.t, explain: s.tr ? `Transliteration: ${s.tr}` : '', audioUrl: audioUrlOf(s), credit: audioCredit(s) };
  const alts = s.alts || [];
  if (type === 'translate') return { ...base, type, skill: 'writing', skill2: 'grammar', input: 'text', prompt: s.en, instruction: `Translate into ${course.name}`, answer: [s.t, ...alts, ...(s.tr ? [s.tr] : [])], mode: 'target', audioAfter: s.t };
  if (type === 'hear') {
    const others = shuffle((pool || sentencePool(course)).filter(x => x.en && x.en !== s.en && x.t !== s.t), rnd).slice(0, 3);
    return others.length < 2 ? null : { ...base, type, skill: 'listening', input: 'choice', prompt: null, audio: s.t, audioAfter: s.t, autoplay: true, choices: shuffle([s, ...others], rnd).map(x => x.en), answer: [s.en], mode: 'gloss', instruction: 'Listen: what does it mean?', reveal: s.t };
  }
  if (type === 'dictation') return { ...base, type, skill: 'listening', input: 'text', audio: s.t, autoplay: true, instruction: 'Write the sentence you hear', answer: [s.t], mode: 'target', reveal: s.en };
  if (type === 'order') {
    const tokens = sentTokens(course, s.t);
    if (tokens.length > 14) return null;
    if (tokens.length < 3) return null;
    let sh = shuffle(tokens, rnd); let tries = 0;
    while (sh.join(' ') === tokens.join(' ') && tries++ < 5) sh = shuffle(tokens, rnd);
    return { ...base, type, skill: 'grammar', input: 'order', prompt: s.en, instruction: 'Put the words in order', tokens: sh, joiner: joinerOf(course), answer: [s.t, ...alts], mode: 'target', audioAfter: s.t };
  }
  if (type === 'speak') return { ...base, type, skill: 'speaking', skill2: 'pronunciation', input: 'speak', prompt: s.t, promptTl: true, sub: s.tr || s.en, instruction: 'Listen, then say it aloud', audio: s.t, answer: [s.t], mode: 'target' };
  return null;
}

/**
 * Speaking exercises.
 *  shadow  – listen to a native/synthetic model and repeat it (pronunciation, rhythm)
 *  produce – see English, say the sentence in the target language from memory (graded on the recogniser transcript)
 */
export function speakingExercise(course, s, mode, { rnd = Math.random } = {}) {
  if (mode === 'shadow') { const e = sentenceExercise(course, s, 'speak', { rnd }); return e && { ...e, speakMode: 'shadow', instruction: 'Listen, then say it aloud (shadowing)', autoplay: true }; }
  const base = { courseId: course.id, level: s.lvl ?? 2, cardId: null, explain: s.tr ? `Transliteration: ${s.tr}` : '', audioUrl: null, credit: audioCredit(s) };
  return { ...base, type: 'sayit', speakMode: 'produce', skill: 'speaking', skill2: 'grammar', input: 'speak', prompt: splitGloss(s.en).en, instruction: `Say it in ${course.name}, out loud`, answer: [s.t, ...(s.alts || [])], mode: 'target', audioAfter: s.t, nativeUrl: audioUrlOf(s) };
}

/** Role-play turns from an authored dialogue: the app speaks one part, the learner replies out loud as the other. */
export function dialogueResponses(course, d, { role = null } = {}) {
  const lines = d.lines || [];
  const speakers = [...new Set(lines.map(l => l[0]))];
  const me = role || speakers[1] || speakers[0];
  const out = [];
  for (let i = 1; i < lines.length; i++) {
    const [sp, t, en] = lines[i]; const [psp, pt, pen] = lines[i - 1];
    if (sp !== me || psp === me) continue;
    out.push({ courseId: course.id, level: 2, cardId: null, type: 'respond', speakMode: 'respond', skill: 'speaking', skill2: 'listening', input: 'speak',
      prompt: pt, promptTl: true, sub: pen, audio: pt, autoplay: true, instruction: `Reply out loud as ${me}: ${splitGloss(en).en}`, answer: [t], mode: 'target', audioAfter: t, explain: `Dialogue: ${d.title}` });
  }
  return out;
}

/** Role-play turns from a guided scenario: the app says its line, the learner answers out loud; graded against the model reply. */
export function scenarioResponses(course, sc) {
  return (sc.turns || []).map(t => ({ courseId: course.id, level: 2, cardId: null, type: 'respond', speakMode: 'respond', skill: 'speaking', skill2: 'listening', input: 'speak',
    prompt: t.bot[0], promptTl: true, sub: splitGloss(t.bot[1]).en, audio: t.bot[0], autoplay: true, instruction: `Reply out loud. Goal: ${sc.goal}`, answer: [t.model[0]], mode: 'target', audioAfter: t.model[0], explain: `Scenario: ${sc.title}` }));
}

/** A timed monologue task for B1+ (prompts are in English; the learner speaks in the target language). */
export const TALK_TOPICS = {
  2: ['Describe your typical day.', 'Talk about your family and friends.', 'Describe the town where you live.', 'Talk about a recent trip.'],
  3: ['Describe a film or book you liked and why.', 'Talk about your plans for the next year.', 'Compare life in the city and the countryside.', 'Describe a problem you solved.'],
  4: ['Give your opinion on remote work, with arguments for and against.', 'Explain how technology has changed the way people learn.', 'Argue whether cities should ban cars from their centres.', 'Describe a cultural difference you have noticed and explain it.'],
  6: ['Without preparation, defend a position you actually disagree with, then explain where its argument breaks down.', 'Explain an idiom or joke from this language and the culture behind it, as you would to a curious friend.', 'Summarise a long article or podcast you know, then question one of its assumptions.', 'Talk about a turning point in your life, moving from a light, humorous tone to a serious one.'],
  5: ['Present a balanced argument on a social issue in your country, then conclude.', 'Explain a complex process from your work or studies to a non-specialist.', 'Discuss the advantages and risks of artificial intelligence in education.', 'Tell a story with suspense, using varied tenses and connectors.'],
};
export function talkExercise(course, level, { rnd = Math.random, done = null } = {}) {
  const band = Math.max(1, Math.min(6, Math.round(level)));
  // A1–C1: the shared speaking path (a task, a plan and a CEFR self-check), so every course has a graded speaking
  // syllabus from the first unit. C2 keeps its own topics and mediation tasks below.
  if (band <= 5) {
    const L = LEVELS[band - 1];
    const all = SPEAKING_PATH.filter(t => t.level === L);
    const fresh = done ? all.filter(t => !done[t.id]) : all;
    const pool = fresh.length ? fresh : all;
    const t = pool[Math.floor(rnd() * pool.length)];
    const connectors = band >= 3 ? course.vocab.filter(v => !v.sentence && ['academic', 'opinion'].includes(v.cat) && levelIndex(v.lvl) <= band + 1).map(v => v.t).slice(0, 12) : [];
    return { courseId: course.id, level: band, cardId: null, type: 'talk', skill: 'speaking', skill2: 'pronunciation', input: 'speak', speakMode: 'talk', prompt: t.prompt,
      sub: `Plan: ${t.plan.join(' → ')}`, instruction: `Speak for ${TALK_SECONDS[L]} seconds in ${course.name}`, answer: [], mode: 'open', seconds: TALK_SECONDS[L], connectors,
      rubric: speakingRubric(t), rubricLabel: `${L} checklist`, taskId: t.id, basedOn: null };
  }
  const list = TALK_TOPICS[band];
  const cats = band >= 6 ? ['academic', 'opinion', 'idiom'] : ['academic', 'opinion'];
  const pool = course.vocab.filter(v => !v.sentence && cats.includes(v.cat) && levelIndex(v.lvl) >= Math.min(4, band));
  const connectors = (band >= 6 ? [...pool.filter(v => levelIndex(v.lvl) >= 6), ...pool.filter(v => levelIndex(v.lvl) < 6)] : pool).map(v => v.t).slice(0, 14);
  const seconds = band >= 6 ? 150 : band >= 4 ? 90 : 60;
  // At C2, half the talks are mediation tasks built on the course's own C2 reading: retell a story from another
  // point of view, explain a poem or classical text and say whether it still speaks to us, or summarise a column and
  // argue against it. Reading feeds speaking, as C2 descriptors expect.
  const c2Texts = band >= 6 ? (course.texts || []).filter(t => t.level === 'C2') : [];
  let prompt = list[Math.floor(rnd() * list.length)], basedOn = null;
  if (c2Texts.length && rnd() < 0.5) {
    const t = c2Texts[Math.floor(rnd() * c2Texts.length)], kind = t.kind || '';
    basedOn = t.title;
    prompt = /fiction|story|novel/i.test(kind)
      ? `Retell the story “${t.title}” in your own words from another character’s point of view, then say what it made you think about.`
      : /poem|verse|letter|song|classic/i.test(kind)
        ? `Explain in your own words what “${t.title}” says and how it says it (images, figures of speech, word order), then say whether it still speaks to people today.`
        : `Summarise “${t.title}” for a friend who has not read it, then argue against its main point.`;
  }
  return { courseId: course.id, level: band, cardId: null, type: 'talk', skill: 'speaking', skill2: 'pronunciation', input: 'speak', speakMode: 'talk', prompt,
    instruction: `Speak for ${seconds} seconds in ${course.name}`, answer: [], mode: 'open', seconds, connectors, rubric: band >= 6 ? C2_TALK_RUBRIC : null, basedOn };
}

export function grammarExercises(course, g) {
  return (g.drills || []).map((d, i) => ({
    courseId: course.id, type: 'grammar', skill: 'grammar', level: lvl(g.level), input: 'text', prompt: d.p, promptTl: true, instruction: g.title,
    hint: d.h || null, answer: d.a, mode: 'target', explain: d.x || g.summary, cardId: cardId(course.id, 'g', `${g.id}#${i}`), cardKind: 'g', cardRef: `${g.id}#${i}`, grammarId: g.id,
  }));
}

export function errorFixExercises(course, g) {
  return (g.mistakes || []).map((m, i) => ({
    courseId: course.id, type: 'errorfix', skill: 'grammar', skill2: 'writing', level: lvl(g.level) + 0.3, input: 'text', prompt: m.wrong, promptTl: true, instruction: 'Correct the sentence', answer: [m.right], mode: 'target', explain: m.why, grammarId: g.id,
    cardId: cardId(course.id, 'e', `${g.id}#${i}`), cardKind: 'e', cardRef: `${g.id}#${i}`, prefill: m.wrong,
  }));
}

export function conjugationExercise(course, verb, tense, p) {
  const forms = verb.tenses[tense];
  const form = forms[p];
  const answers = form.split('/');
  return {
    courseId: course.id, type: 'conj', skill: 'grammar', level: tense === 'present' || tense.startsWith('present') || tense === 'Present I' ? 1 : 2, input: 'text',
    prompt: `${verb.inf} — ${tense}`, promptTl: true, sub: `${verb.gloss} · ${course.persons[p] || `person ${p + 1}`}`, instruction: 'Conjugate', answer: answers, mode: 'target',
    explain: `${tense}: ${forms.map((f, i) => `${course.persons[i] || i + 1} ${f.split('/')[0]}`).join(' · ')}`,
    cardId: cardId(course.id, 'c', `${verb.inf}|${tense}|${p}`), cardKind: 'c', cardRef: `${verb.inf}|${tense}|${p}`,
  };
}

// A letter's value typed on an ordinary keyboard: ka for kā, t for ṭ, b for ɓ, ' for ʿ
const PLAIN = { ɓ: 'b', ɗ: 'd', ʄ: 'j', ɠ: 'g', æ: 'ae', ə: 'e', ɛ: 'e', œ: 'oe', ʰ: 'h', ʷ: 'w', ʾ: "'", ʿ: "'", ʔ: "'", '’': "'" };
const plainValue = t => [...t.normalize('NFD').replace(/\p{M}/gu, '')].map(c => PLAIN[c] ?? c).join('');
function letterAnswers(L) {
  const parts = L.t.split(/\s*\/\s*/).flatMap(x => [x, x.replace(/[()]/g, ''), x.replace(/\s*\([^)]*\)/g, '')]);
  const full = [L.n, ...parts].filter(Boolean);
  return [...new Set([...full, ...full.map(plainValue), ...full.map(x => plainValue(x).replace(/'/g, '')), L.n.replace(/\s*\([^)]*\)/g, '')])].filter(x => x.trim());
}

export function letterExercise(course, idx, type = 'letter', { rnd = Math.random } = {}) {
  const sc = scriptOf(course);
  if (!sc || !sc.letters.length) return null;
  const L = sc.letters[idx];
  const glyph = drillGlyph(L);
  const base = { courseId: course.id, level: 0.5, skill: 'script', cardId: cardId(course.id, 'l', letterRef(course, idx)), cardKind: 'l', cardRef: letterRef(course, idx), explain: [L.n, L.t, L.ipa && `[${L.ipa}]`, L.note].filter(Boolean).join(' · ') };
  if (type === 'letterpick') {
    const others = shuffle(sc.letters.filter((x, i) => i !== idx && x.t !== L.t && x.n !== L.n), rnd).slice(0, 3).map(drillGlyph);
    return { ...base, type, input: 'choice', instruction: String(L.n).toLowerCase() === glyph.toLowerCase() || [...L.g].includes(L.n) ? `Which letter is written “${L.t}” in Latin letters?` : `Which letter is “${L.n}” (${L.t})?`, prompt: null, choices: shuffle([glyph, ...others], rnd), choicesTl: true, answer: [glyph], mode: 'target' };
  }
  return { ...base, type: 'letter', input: 'text', prompt: glyph, promptTl: true, big: true, instruction: 'Name or transliterate this letter', answer: letterAnswers(L), mode: 'gloss' };
}

/** Letters at work: hear a word and find its first letter, build a word from its letters, write the letter by hand. */
const LETTER_WORDS = new Set(['arabic', 'hebrew', 'cyrillic', 'greek', 'georgian', 'armenian', 'coptic', 'syriac']);   // one sign per sound, read in writing order
const lettersOf = sc => {
  // A sign belongs to its own entry; entries for combinations (μπ, שׂ, a vowel sign on a carrier) only add the signs that have none.
  const own = L => { const cs = [...L.g.normalize('NFC')]; return cs.length === 1 || new Set(cs.map(c => c.toLowerCase().replace('ς', 'σ'))).size === 1; };
  const at = new Map();
  for (const first of [true, false]) sc.letters.forEach((L, i) => { if (own(L) === first) for (const c of L.g.normalize('NFC')) if (!at.has(c)) at.set(c, i); });
  // Greek accents and the final ς are the letter already taught, with a mark or in another place
  if (sc.id === 'greek') { for (const c of 'άέήίόύώϊϋΐΰΆΈΉΊΌΎΏ') { const i = at.get(c.normalize('NFD')[0]); if (i != null) at.set(c, i); } if (at.has('σ')) at.set('ς', at.get('σ')); }
  return at;
};
export function wordsFrom(course, known, max = 7, fresh = null) {   // `fresh`: letters of which each word must have at least one
  const sc = scriptOf(course); if (!sc || !LETTER_WORDS.has(sc.id)) return [];
  const at = lettersOf(sc), seen = new Set();
  return course.vocab.filter(v => { if (v.sentence || v.reserved || !v.g || seen.has(v.t) || /\b(form|plural|singular|spelling|participle) of\b/i.test(v.g)) return false; const cs = [...v.t]; seen.add(v.t); return cs.length >= 2 && cs.length <= max && cs.every(c => known.has(at.get(c))) && (!fresh || cs.some(c => fresh.has(at.get(c)))); });
}
export function firstLetterExercise(course, v, rnd = Math.random) {
  const sc = scriptOf(course), i = lettersOf(sc).get([...v.t][0]); if (i == null) return null;
  const L = sc.letters[i], mine = new Set(L.g), others = shuffle(sc.letters.filter((x, j) => j !== i && x.t !== L.t && ![...x.g].some(c => mine.has(c))), rnd).slice(0, 3).map(drillGlyph);
  return { courseId: course.id, type: 'letterhear', skill: 'script', skill2: 'listening', level: 0.7, input: 'choice', audio: v.t, audioUrl: v.audio ? audioUrlOf(v) : undefined, autoplay: true, instruction: 'Listen. Which letter is this word written with first?',
    choices: shuffle([drillGlyph(L), ...others], rnd), choicesTl: true, answer: [drillGlyph(L)], mode: 'target', cardId: null, explain: `${v.t} = ${String(v.g).split(';')[0]}${v.tr ? ` (${v.tr})` : ''}` };
}
export function spellExercise(course, v, rnd = Math.random) {
  const cs = [...v.t]; let sh = shuffle(cs, rnd); if (sh.join('') === v.t) sh = [...cs.slice(1), cs[0]];
  if (sh.join('') === v.t) return null;   // one letter repeated
  return { courseId: course.id, type: 'spell', skill: 'script', skill2: 'writing', level: 0.8, input: 'order', prompt: String(v.g).split(';')[0], sub: v.tr || null, instruction: 'Build the word from its letters', tokens: sh, joiner: '', answer: [v.t], mode: 'target', audioAfter: v.t, cardId: null, facetOf: cardId(course.id, 'v', v.id) };
}
export function traceExercise(course, idx) {
  const L = scriptOf(course)?.letters[idx]; if (!L) return null;
  return { courseId: course.id, type: 'trace', skill: 'script', level: 0.6, input: 'trace', glyph: drillGlyph(L), sub: `${L.n} · ${L.t}`, instruction: 'Write this letter with your finger, pen or mouse', answer: [drillGlyph(L)], mode: 'target', cardId: null, explain: L.note || '' };
}

/** Multiple-choice comprehension in the language itself (Belebele passages): question and four options are in the language. */
export function mcqComprehension(course, passage, rnd = Math.random) {
  // A recorded passage (data/belebele-audio): the learner hears native readers (FLEURS) and answers without the text;
  // the transcript is shown only after answering.
  if (passage.audio) return passage.qs.map((q, i) => ({
    courseId: course.id, type: 'choose', skill: 'listening', level: lvl(passage.level), input: 'choice', prompt: q.q, promptTl: true, instruction: 'Listen to the passage, then choose the answer',
    audioUrl: passage.audio, credit: 'Recording: FLEURS native readers (Google) · CC BY 4.0. Passage and questions: ' + (passage.own ? 'FLORES-200 and Belebele (Meta AI), questions translated for this course, awaiting native-speaker review · CC BY-SA 4.0.' : 'Belebele (Meta AI) · CC BY-SA 4.0.'),
    choices: shuffle(q.choices, rnd), choicesTl: true, answer: [q.a], mode: 'target', cardId: null, explain: `Transcript: ${passage.text}`, belebele: `${passage.id}.${i}`, listenPassage: true,
  }));
  const ctx = { title: passage.title, level: passage.level, kind: 'Passage', paras: [[passage.text, '']], source: passage.own ? 'FLORES-200 and Belebele (Meta AI); questions translated for this course, awaiting native-speaker review · CC BY-SA 4.0' : 'Belebele (Meta AI) · CC BY-SA 4.0', license: 'CC BY-SA 4.0' };
  return passage.qs.map((q, i) => ({
    courseId: course.id, type: 'choose', skill: 'reading', level: lvl(passage.level), input: 'choice', prompt: q.q, promptTl: true, instruction: 'Read the passage, then choose the answer',
    choices: shuffle(q.choices, rnd), choicesTl: true, answer: [q.a], mode: 'target', context: ctx, contextKind: 'text', cardId: null, explain: `Passage: ${passage.title}`, belebele: `${passage.id}.${i}`,
  }));
}

export function comprehensionExercises(course, item, kind) {
  return (item.qs || []).map((q, i) => ({
    courseId: course.id, type: 'comprehension', skill: kind === 'dialogue' ? 'listening' : 'reading', level: lvl(item.level), input: 'text', prompt: q.q, instruction: item.title,
    answer: q.a, mode: 'gloss', context: item, contextKind: kind, explain: `Accepted: ${q.a.join(' / ')}`,
  }));
}

/** Everything with sound pairs: the course's own sounds, then the pairs found in Wiktionary transcriptions (data/pairs). */
export const pairSounds = course => [...course.sounds.filter(s => s.pairs?.length), ...(course.soundPairs || [])];
const spokenBy = new WeakMap();
function recordingOf(course, word) {   // a native recording of the word, where the course has one
  if (!spokenBy.has(course)) spokenBy.set(course, new Map(course.vocab.filter(v => v.audio && !v.sentence).map(v => [v.t, v])));
  return spokenBy.get(course).get(word) || null;
}
/** Which of two words that differ in one sound? By ear; from its transcription (`tts: false`) where nothing can say it. */
export function minimalPairExercise(course, sound, pairIdx, rnd = Math.random, tts = true) {
  if (!sound?.pairs?.[pairIdx]) return null;
  const [a, b, ga, gb, ia, ib, ra, rb] = sound.pairs[pairIdx];
  const target = rnd() < 0.5 ? a : b, va = recordingOf(course, a), vb = recordingOf(course, b), rec = va && vb && (target === a ? va : vb);   // one recording alone would give the answer away
  if (sound.wiktionary) {
    const said = (w, i) => (i ? `${w} ${i}` : w), ear = tts || rec;
    return { courseId: course.id, type: 'minimal', skill: 'pronunciation', skill2: ear ? 'listening' : null, level: 1, input: 'choice', ...(ear ? { audio: target, autoplay: true } : { prompt: target === a ? ia : ib }), ...(rec ? { audioUrl: audioUrlOf(rec), credit: `Recording: ${rec.audio[1]} · ${rec.audio[2]}` } : {}),
      instruction: ear ? 'Which word do you hear?' : 'Which word is pronounced like this?', sub: sound.name, choices: [a, b], choicesTl: true, choiceSubs: [ra ? `${ra} · ${ga}` : ga, rb ? `${rb} · ${gb}` : gb], answer: [target], mode: 'target',
      explain: `${said(a, ia)} = ${ga} · ${said(b, ib)} = ${gb}. Transcriptions: Wiktionary (CC BY-SA).`, cardId: cardId(course.id, 'm', `${sound.id}#${pairIdx}`), cardKind: 'm', cardRef: `${sound.id}#${pairIdx}` };
  }
  if (!tts && !rec) return null;   // no transcription to work from, and nothing can say it
  return { courseId: course.id, type: 'minimal', skill: 'pronunciation', skill2: 'listening', level: 1, input: 'choice', audio: target, autoplay: true, ...(rec ? { audioUrl: audioUrlOf(rec), credit: `Recording: ${rec.audio[1]} · ${rec.audio[2]}` } : {}), instruction: `Which word do you hear? (${sound.name})`, choices: [a, b], choicesTl: true, choiceSubs: [ga, gb], answer: [target], mode: 'target', explain: `${a} = ${ga} · ${b} = ${gb}. ${sound.tip || ''}`, cardId: cardId(course.id, 'm', `${sound.id}#${pairIdx}`), cardKind: 'm', cardRef: `${sound.id}#${pairIdx}` };
}

export function dialectExercise(pair, row, aName, bName, rnd = Math.random) {
  const pickA = rnd() < 0.5;
  const word = pickA ? row.a : String(row.b).split(' ')[0];
  return { courseId: pair.a, type: 'dialect', skill: 'vocabulary', level: 1.5, input: 'choice', prompt: word, promptTl: true, instruction: `Which variety is this word for “${row.gloss}” from?`, choices: [aName, bName], answer: [pickA ? aName : bName], mode: 'gloss', explain: `${aName}: ${row.a}${row.aTr ? ` (${row.aTr})` : ''} · ${bName}: ${row.b}` };
}

const WRITE_PROMPTS = {
  1: ['Introduce yourself: your name, where you are from, and one thing you like.', 'Describe your family in three sentences.', 'Write what you eat for breakfast.'],
  2: ['Describe your daily routine from morning to night.', 'Write about your last weekend.', 'Give directions from your home to a nearby shop.'],
  3: ['Give your opinion on learning languages with apps, with two reasons.', 'Describe a memorable trip and what you learned from it.', 'Write a short message inviting a friend to dinner and suggesting two dates.'],
  4: ['Write a formal email complaining about a delayed order and asking for a specific solution (120–180 words).', 'Argue for or against a four-day working week, with advantages, disadvantages and a conclusion (150–200 words).', 'Review a film, book or series you know well: plot in two sentences, then your evaluation (150 words).'],
  5: ['Write a balanced essay on whether social media does more harm than good. Use concession (although…, admittedly…) and a clear conclusion (200–250 words).', 'Summarise a long article you read recently for a colleague, then give your critical view (200 words).', 'Write a cover letter for a job you would like, matching your experience to the requirements (200–250 words).'],
  6: ['Write an opinion column for a quality newspaper on a controversial local issue. Use irony or a rhetorical question at least once and end with a memorable sentence (300–400 words).', 'Rewrite the same short story twice, first in a colloquial register and then in a formal literary one (2 × 120 words).', 'Write a critical review of an essay, film or policy that summarises its argument fairly before taking it apart point by point (300–400 words).'],
};
// What C2 writing and speaking look like (CEFR 2020 descriptors, paraphrased), shown as self-assessment rubrics.
export const C2_WRITING_RUBRIC = ['The text is clear, smoothly flowing and well structured, with a logical order that helps the reader find the main points.', 'Register and tone suit the reader and purpose, and stay consistent.', 'Nuance is precise: hedging, emphasis, concession and irony are used deliberately.', 'Idiomatic and colloquial expressions appear where they fit, with awareness of connotation.', 'Errors are rare and do not distract.'];
export const C2_TALK_RUBRIC = ['I spoke spontaneously and at length with natural flow, hardly ever searching for words.', 'I conveyed finer shades of meaning precisely (hedging, emphasis, concession, irony).', 'I used idiomatic and colloquial expressions naturally and changed register where needed.', 'When I made a slip I reformulated so smoothly that a listener would hardly notice.'];
export const PICTURES = [
  { scene: '☕️🥐🧑‍🍳🪑', prompt: 'A café scene: a cook, coffee, a croissant and a chair.', vocab: ['café', 'pan', 'coffee'] },
  { scene: '🏠👨‍👩‍👧🐕🌳', prompt: 'A family outside their house with a dog and a tree.', vocab: ['family', 'house'] },
  { scene: '🚉🚆🧳⏰', prompt: 'A train station: a train, luggage and a clock.', vocab: ['station', 'train'] },
  { scene: '🛒🍎🥖🧀💶', prompt: 'Shopping at a market: apples, bread, cheese and money.', vocab: ['bread', 'cheese', 'money'] },
];

export function freeWriteExercise(course, levelIdx, rnd = Math.random, done = null) {
  const band = Math.max(1, Math.min(6, Math.round(levelIdx || 1)));
  // Authored tasks for this course at the learner's level (or the closest below) come first: they carry
  // their own requirements, words to use and a model answer.
  const tasks = (course.writing || []).filter(w => !w.reserved && levelIndex(w.level) <= band && levelIndex(w.level) >= band - 1);   // held-back tasks belong to the exams
  const r = rnd();
  // At C2, a quarter of writing tasks are mediation tasks built on the course's own C2 reading, as in the talks:
  // review a story, comment on a poem or classical text, or answer a column by arguing the opposite case.
  const c2Texts = band >= 6 ? (course.texts || []).filter(t => t.level === 'C2') : [];
  if (c2Texts.length && r >= 0.6 && r < 0.85) {
    const t = c2Texts[Math.floor(rnd() * c2Texts.length)], kind = t.kind || '';
    const prompt = /fiction|story|novel/i.test(kind)
      ? `Write a short review of “${t.title}” for a literary magazine (150–200 words): summarise it without giving the ending away, then say what makes it work and who should read it.`
      : /poem|verse|letter|song|classic|couplet/i.test(kind)
        ? `Write a commentary on “${t.title}” (150–200 words): what it says, how it says it (images, figures of speech, word order), and whether it still speaks to readers today.`
        : `Write a reply to the column “${t.title}” for the same newspaper (150–200 words): summarise its argument fairly, then argue the opposite case.`;
    const targets = shuffle(course.vocab.filter(v => !v.sentence && v.lvl === 'C2' && v.cat === 'academic'), rnd).slice(0, 4);
    return { courseId: course.id, type: 'freewrite', skill: 'writing', level: 6, input: 'long', prompt, sub: 'Re-read the text in Immersion first. Quote it once, exactly; put everything else in your own words.',
      instruction: `Write in ${course.name}`, targets, mode: 'open', answer: [], rubric: C2_WRITING_RUBRIC, basedOn: t.title };
  }
  if (tasks.length && (band >= 6 && c2Texts.length ? r < 0.6 : r < 0.75)) {
    const top = Math.max(...tasks.map(w => levelIndex(w.level)));
    const pool = tasks.filter(w => levelIndex(w.level) === top);
    const w = pool[Math.floor(rnd() * pool.length)];
    const targets = (w.use || []).map(t => course.vocab.find(v => v.t === t) || { t, g: '' });
    const wl = levelIndex(w.level);
    return { courseId: course.id, type: 'freewrite', skill: 'writing', level: wl, input: 'long', prompt: w.prompt, sub: w.sub, instruction: `Write in ${course.name}`, targets, mode: 'open', answer: [],
      model: w.model, rubric: wl >= 6 ? C2_WRITING_RUBRIC : WRITING_CHECKLIST[LEVELS[Math.max(1, wl) - 1]] || null, rubricLabel: `${wl >= 6 ? 'C2' : LEVELS[Math.max(1, wl) - 1]} checklist`, writingId: w.id || null };
  }
  // A1–C1: the shared writing path (a genre, a word range, a plan and a CEFR self-check) for every course.
  if (band <= 5) {
    const L = LEVELS[band - 1];
    const all = WRITING_PATH.filter(t => t.level === L);
    const fresh = done ? all.filter(t => !done[t.id]) : all;
    const pool = fresh.length ? fresh : all;
    const t = pool[Math.floor(rnd() * pool.length)];
    const targets = shuffle(course.vocab.filter(v => !v.sentence && lvl(v.lvl) <= band + 1 && lvl(v.lvl) >= band - 2 && v.pos !== 'phrase'), rnd).slice(0, band >= 4 ? 6 : 5);
    return { courseId: course.id, type: 'freewrite', skill: 'writing', level: band, input: 'long', prompt: `${t.genre}: ${t.prompt} (${t.words[0]}–${t.words[1]} words)`,
      sub: `Plan: ${t.plan.join(' → ')}`, instruction: `Write in ${course.name}`, targets, mode: 'open', answer: [], rubric: writingRubric(t), rubricLabel: `${L} checklist`, writingId: t.id, words: t.words };
  }
  const list = WRITE_PROMPTS[band];
  const p = list[Math.floor(rnd() * list.length)];
  const targets = shuffle(course.vocab.filter(v => !v.sentence && lvl(v.lvl) <= band + 1 && lvl(v.lvl) >= band - 2 && v.pos !== 'phrase'), rnd).slice(0, band >= 5 ? 6 : 5);
  return { courseId: course.id, type: 'freewrite', skill: 'writing', level: band, input: 'long', prompt: p, instruction: `Write in ${course.name}`, targets, mode: 'open', answer: [], rubric: band >= 6 ? C2_WRITING_RUBRIC : null };
}

export function pictureExercise(course, rnd = Math.random) {
  const pic = PICTURES[Math.floor(rnd() * PICTURES.length)];
  return { courseId: course.id, type: 'picture', skill: 'writing', skill2: 'vocabulary', level: 1.5, input: 'long', prompt: pic.prompt, scene: pic.scene, instruction: `Describe the picture in ${course.name}`, targets: [], mode: 'open', answer: [] };
}

export function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }

/** Check which target words a free-writing answer actually used (real, not simulated, feedback). */
// Did the learner use each target word or phrase? Exact matches count, and so do inflected forms:
//  • in order: every word may take a different ending (daban abasto for no dar abasto), with at most two words in
//    between (me tomó el pelo); in a phrase, one- and two-letter words only need their first letter (a prol do);
//  • in any order within a short window, for fronted or separable verbs (mache kein Hehl daraus): every content word
//    must appear, but one may change its stem (pūš miglu acīs for pūst miglu acīs, hutia chumvi for kutia chumvi)
//    and, in phrases with three or more content words, one may instead be missing (šla rakom žvižgat, στον κόσμο μου);
//  • a single long word may carry a prefix (نگردیده for گردیدن).
// Scripts written without spaces use substring matching; Korean grammar patterns may change their ending (-기 마련이고).
const NO_SPACES = /[฀-໿က-႟ក-៿぀-ヿ㐀-鿿가-힯]/;
const PLACEHOLDERS = new Set(['etwas', 'jemand', 'jemandem', 'jemanden', 'iets', 'iemand', 'något', 'någon', 'noe', 'noen', 'noget', 'nogen', 'qualcosa', 'qualcuno', 'algo', 'alguien', 'quelque', 'chose', 'coś', 'ktoś', 'něco', 'někoho', 'niečo', 'niekoho', 'что-то', 'кого-то', 'щось', 'когось', 'someone', 'something']);
const stemOf = w => w.length <= 4 ? w.slice(0, Math.max(2, w.length - 1)) : w.slice(0, Math.ceil(w.length * 0.6));
export function usedTargets(text, targets, normalizeFn) {
  const n = normalizeFn(text);
  const toks = n.split(/[^\p{L}\p{M}\p{N}'’-]+/u).filter(Boolean);
  // A "bent" form keeps the start of the word (з'їла for з'їсти) or, for a Bantu ku- infinitive, its root (hufa for kufa).
  const kuRoot = (t, w) => w.startsWith('ku') && w.length >= 4 && t.endsWith(w.slice(2));
  const ordered = words => {
    const exact = (t, w) => t.startsWith(words.length > 1 && w.length <= 2 ? w[0] : stemOf(w));
    const canBend = words.length > 1 && words.some(w => w.length >= 4);
    const bendable = (t, w) => w.length >= 3 && (t[0] === w[0] || kuRoot(t, w));
    for (let i = 0; i < toks.length; i++) {
      let bent = false, anchor = 0;
      const take = (t, w, allowBend) => {
        if (exact(t, w)) { anchor += w.length; return true; }
        if (allowBend && canBend && !bent && bendable(t, w)) { bent = true; return true; }
        return false;
      };
      if (!take(toks[i], words[0], true)) continue;
      let pos = i, ok = true;
      for (let k = 1; k < words.length && ok; k++) {
        let found = -1;
        for (let j = pos + 1; j <= pos + 3 && j < toks.length; j++) if (take(toks[j], words[k], false)) { found = j; break; }
        if (found < 0) for (let j = pos + 1; j <= pos + 3 && j < toks.length; j++) if (take(toks[j], words[k], true)) { found = j; break; }
        if (found < 0) ok = false; else pos = found;
      }
      if (ok && (!bent || anchor >= 4)) return true;
    }
    return false;
  };
  // Three-letter words must appear whole; longer ones by stem. The matched words must include one of four letters or
  // more and add up to six letters, so a pair of short function words (per … tal) never counts on its own.
  const scattered = words => {
    const content = words.filter(w => w.length >= 3 && !PLACEHOLDERS.has(w));
    if (content.length < 2) return false;
    const hit = (t, w) => w.length === 3 ? t === w : t.startsWith(stemOf(w));
    const bentForm = (t, w) => w.length >= 4 && (t.startsWith(w.slice(0, 2)) || (w.length >= 5 && t.includes(w.slice(2))) || kuRoot(t, w));
    for (let i = 0; i < toks.length; i++) {
      const win = toks.slice(i, i + words.length + 5);
      let miss = 0, bent = 0, letters = 0, long = false;
      for (const w of content) {
        if (win.some(t => hit(t, w))) { letters += w.length; long ||= w.length >= 4; continue; }
        if (!bent && win.some(t => bentForm(t, w))) bent++; else miss++;
      }
      if (letters >= 6 && long && (content.length >= 3 ? miss + bent <= 1 : miss === 0 && bent <= 1)) return true;
    }
    return false;
  };
  const prefixed = w => stemOf(w).length >= 4 && toks.some(t => t.includes(stemOf(w)));
  // Without spaces: a Korean pattern may change its ending (-기 마련이고), and a verb–object idiom may take an
  // object of one or two characters in the middle (放佢飛機 for 放飛機).
  const noSpaceForms = core => {
    const strip = s => s.replace(/(이다|다)$/, '');
    if ([strip(core), strip(core.split(/\s+/).at(-1))].some(x => x !== core && x.length >= 2 && n.includes(x))) return true;
    if (core.length < 3 || /\s/.test(core)) return false;
    const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(esc(core[0]) + '[^\\s，。、！？「」]{1,2}' + esc(core.slice(1))).test(n);
  };
  return targets.map(v => {
    const core = normalizeFn(String(v.t).replace(/^-/, '').replace(/^(el|la|los|las|le|l'|un|une|una|il|lo|o|a|å|at|to) /, ''));
    if (!core) return { v, used: false };
    if (n.includes(core)) return { v, used: true };
    if (NO_SPACES.test(core)) return { v, used: noSpaceForms(core) };
    const words = core.split(/\s+/).filter(Boolean);
    return { v, used: ordered(words) || scattered(words) || (words.length === 1 && prefixed(words[0])) };
  });
}

export { alternatives };
