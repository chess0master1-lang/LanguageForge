// Answer normalisation and grading. Script-aware: Arabic diacritics/alef forms, Coptic
// supralinear strokes and jinkim, Latin accents (accent errors are flagged, not ignored).

const COMBINING = /[̀-ͯ҃-҉᪰-᫿᷀-᷿⃐-⃿︠-︯]/g;
const ARABIC_MARKS = /[ؐ-ًؚ-ٰٟۖ-ۭـ]/g; // harakat, shadda, tatweel
const SYRIAC_MARKS = /[ܰ-݊]/g;
const HEBREW_MARKS = /[֑-ׇ]/g;
const PUNCT = /[.,!?;:¡¿"“”«»()\[\]{}…·،؛؟۔।॥၊။។፣።།։՝。、！？\-–—'’‘`´⸗:]/g;

export function baseNormalize(s) {
  return String(s ?? '')
    .normalize('NFC')
    .replace(/‍|‌|‏|‎/g, '')
    .toLowerCase()
    .replace(/[՛՜՞]/g, '')   // Armenian stress, exclamation and question marks stand inside the word
    .replace(PUNCT, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function arabicFold(s) {
  return s.replace(ARABIC_MARKS, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي');
}

// hooked, stroked and special letters that do not decompose: a learner on a plain keyboard types the base letter (daya for ɗaya)
const LETTER_BASE = { ɓ: 'b', ɗ: 'd', ɖ: 'd', đ: 'd', ƙ: 'k', ƴ: 'y', ŋ: 'n', ɲ: 'n', ɛ: 'e', ɔ: 'o', ł: 'l', ø: 'o', ħ: 'h', ŧ: 't', ı: 'i' };
const LETTERS = new RegExp(`[${Object.keys(LETTER_BASE).join('')}]`, 'g');

/** Strip diacritics entirely (used to detect "accent-only" errors). */
export function stripMarks(s) {
  return s.normalize('NFD').replace(COMBINING, '').replace(SYRIAC_MARKS, '').replace(HEBREW_MARKS, '').normalize('NFC').replace(LETTERS, c => LETTER_BASE[c]);
}

/** Normalise by script. strictMarks=false removes marks that learners commonly omit. */
export function normalize(s, script = 'latin') {
  let x = baseNormalize(s);
  if (/[а-яіїє]/u.test(x)) x = x.normalize('NFD').replace(/([аеиоуыэюяіїє]̈?)́/gu, '$1').normalize('NFC');   // dictionary stress marks: nobody types them
  if (script === 'arabic') x = arabicFold(x);
  if (script === 'coptic' || script === 'syriac' || script === 'hebrew') x = stripMarks(x);
  if (script === 'coptic') x = x.replace(/[ⲋ]/g, 'ⲋ');
  return x;
}

/** Loose comparison for romanised answers (ḥ→h, ʿ/ʾ/3/2 dropped, doubled letters collapsed). */
export function translitFold(s) {
  return baseNormalize(String(s).replace(/[ʿʾ'’`]/g, ''))
    .replace(/7/g, 'h').replace(/5/g, 'kh').replace(/[23]/g, '')
    .normalize('NFD').replace(COMBINING, '').normalize('NFC')
    .replace(/ə/g, 'e').replace(/-/g, '').replace(/\s+/g, ' ')
    .replace(/([a-z])\1+/g, '$1').trim();
}
export const isLatin = s => /^[\p{Script=Latin}\p{N}\s\p{P}ʿʾ'’]+$/u.test(String(s).trim());

const EN_FILLER = /^(to|a|an|the)\s+/;
/** Normalise an answer given in the learner's own language (English glosses). */
export function normalizeGloss(s) {
  return baseNormalize(String(s).replace(/\([^)]*\)/g, ' ')).replace(EN_FILLER, '').trim();
}

/** Edit distance with adjacent transpositions (optimal string alignment) — typos like “hte”. */
export function levenshtein(a, b) {
  a = [...a]; b = [...b];
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** Split "house; home / dwelling" into alternatives. */
export function alternatives(gloss) {
  return String(gloss).split(/\s*[;/|]\s*/).map(s => s.trim()).filter(Boolean);
}

/**
 * Grade free-text input against accepted answers.
 * mode: 'target' (answer is in the target language) | 'gloss' (answer is in English)
 * Returns { verdict: 'correct'|'close'|'accent'|'wrong', expected, note, distance }
 */
export function grade(input, accepted, { mode = 'target', script = 'latin', articles = [] } = {}) {
  const list = (Array.isArray(accepted) ? accepted : [accepted]).flatMap(a => mode === 'gloss' ? alternatives(a) : [a]);
  const norm = mode === 'gloss' ? normalizeGloss : (s => normalize(s, script));
  const given = norm(input);
  const expected = list[0] ?? '';
  if (!given) return { verdict: 'wrong', expected, note: 'No answer given.', distance: Infinity };

  let best = { verdict: 'wrong', expected, distance: Infinity, note: '' };
  const latinInput = mode === 'target' && script !== 'latin' && isLatin(input);
  for (const a of list) {
    if (latinInput && isLatin(a)) {
      // Romanised answer for a non-Latin-script language.
      const fa = translitFold(a), fg = translitFold(input);
      if (fa === fg) return { verdict: 'correct', expected: a, distance: 0, note: 'Accepted in transliteration — practise the script too.' };
      if (fa.length >= 5 && levenshtein(fa, fg) <= 1) best = { verdict: 'close', expected: a, distance: 1, note: 'Almost — small slip in transliteration.' };
      continue;
    }
    const target = norm(a);
    if (given === target) return { verdict: 'correct', expected: a, distance: 0, note: '' };

    // Accent-only difference (Latin scripts): close, but tell the learner precisely.
    if (script === 'latin' && mode === 'target' && stripMarks(given) === stripMarks(target)) {
      best = { verdict: 'accent', expected: a, distance: 0, note: 'Right word — check the accents/diacritics.' };
      continue;
    }
    // Missing article (e.g. "libro" for "el libro"): close.
    if (mode === 'target' && articles.length) {
      const stripArt = t => t.replace(new RegExp(`^(${articles.join('|')})\\s+`), '');
      if (stripArt(given) === stripArt(target) && given !== target) {
        if (best.verdict !== 'accent') best = { verdict: 'close', expected: a, distance: 1, note: 'Include the article — it carries the gender.' };
        continue;
      }
    }
    const d = levenshtein(given, target);
    const len = [...target].length;
    const tol = len >= 12 ? Math.max(2, Math.floor(len * 0.08)) : len >= 5 ? 1 : 0;
    if (d <= tol && d < best.distance && best.verdict === 'wrong') {
      best = { verdict: 'close', expected: a, distance: d, note: 'Almost — small spelling slip.' };
    }
  }
  return best;
}

/** Map a grade verdict (+ hint usage) to an FSRS rating. */
export function toRating(verdict, { hinted = false, fast = false } = {}) {
  if (verdict === 'wrong') return 1;
  if (verdict === 'close' || verdict === 'accent' || hinted) return 2;
  return fast ? 4 : 3;
}

// Languages written without spaces between words. Their answers are compared sign by sign: split on spaces, a whole
// sentence would count as one word, so one misheard sign would fail it and one wrong particle would pass as a typo.
const UNSPACED = new Set(['ja', 'zh', 'yue', 'cmn', 'wuu', 'nan', 'lzh', 'th', 'lo', 'km', 'my']);
export const unspaced = course => !!course?.charTokens || UNSPACED.has(course?.id);
/** The units an answer is compared by: words, or letters with their vowel signs where words are not separated. */
export function answerTokens(s, course) {
  const n = normalize(s, course?.script);
  return unspaced(course) ? n.match(/[a-z0-9]+|[^\s]\p{M}*/gu) || [] : n.split(' ').filter(Boolean);
}

/** Compare a speech-recognition transcript with the target: word-level alignment (sign by sign without spaces). */
export function compareTranscript(transcript, target, course = {}) {
  const t = answerTokens(target, course), h = answerTokens(transcript, course);
  // LCS for word alignment
  const dp = Array.from({ length: t.length + 1 }, () => new Array(h.length + 1).fill(0));
  for (let i = t.length - 1; i >= 0; i--)
    for (let j = h.length - 1; j >= 0; j--)
      dp[i][j] = t[i] === h[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const words = [];
  let i = 0, j = 0;
  while (i < t.length) {
    if (j < h.length && t[i] === h[j]) { words.push({ w: t[i], ok: true }); i++; j++; }
    else if (j < h.length && dp[i][j + 1] >= dp[i + 1][j]) { j++; }
    else { words.push({ w: t[i], ok: false }); i++; }
  }
  const matched = words.filter(w => w.ok).length;
  return { words, accuracy: t.length ? matched / t.length : 0, heard: h.join(unspaced(course) ? '' : ' ') };
}
