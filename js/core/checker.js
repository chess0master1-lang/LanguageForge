// Smart answer checking: diagnoses *what* is wrong instead of just right/wrong.
//  - Target-language answers: token alignment → typo, accent, wrong form (inflection), article/gender,
//    missing word, extra word, word order, wrong word. Optional subject pronouns are accepted.
//  - English answers: contractions, spelling variants, light synonyms, articles ignored; a meaning
//    match (token F1) is accepted unless negation or key words differ.
import { gradeLetters } from './cyrillic.js';
import { normalize, stripMarks, levenshtein, alternatives, grade, isLatin, answerTokens } from './grading.js';

// ——— English normalisation for meaning answers ———
const CONTRACTIONS = {
  "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is',
  "there's": 'there is', "what's": 'what is', "where's": 'where is', "who's": 'who is', "let's": 'let us', "i've": 'i have', "you've": 'you have', "we've": 'we have',
  "they've": 'they have', "i'd": 'i would', "you'd": 'you would', "he'd": 'he would', "she'd": 'she would', "we'd": 'we would', "they'd": 'they would', "i'll": 'i will',
  "you'll": 'you will', "he'll": 'he will', "she'll": 'she will', "we'll": 'we will', "they'll": 'they will', "it'll": 'it will', "don't": 'do not', "doesn't": 'does not',
  "didn't": 'did not', "can't": 'can not', 'cannot': 'can not', "won't": 'will not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
  "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not', "couldn't": 'could not', "wouldn't": 'would not', "shouldn't": 'should not', "mustn't": 'must not',
  'gonna': 'going to', 'wanna': 'want to', "ain't": 'is not',
};
const SYNONYMS = {
  kids: 'children', kid: 'child', mom: 'mother', mum: 'mother', mommy: 'mother', dad: 'father', daddy: 'father', okay: 'ok', hi: 'hello', bye: 'goodbye',
  movie: 'film', movies: 'films', purchase: 'buy', begin: 'start', begins: 'starts', home: 'house', automobile: 'car', couch: 'sofa', store: 'shop', stores: 'shops',
  fall: 'autumn', vacation: 'holiday', vacations: 'holidays', colour: 'color', favourite: 'favorite', centre: 'center', theatre: 'theater', travelling: 'traveling',
  realise: 'realize', organise: 'organize', grey: 'gray', large: 'big', huge: 'big', tiny: 'small', little: 'small', quickly: 'fast', rapidly: 'fast',
  perhaps: 'maybe', glad: 'happy', speak: 'talk', speaks: 'talks', spoke: 'talked', till: 'until', near: 'close', beside: 'next', yeah: 'yes', yep: 'yes', yup: 'yes',
  thanks: 'thank', friend: 'friend', guys: 'people', persons: 'people', cellphone: 'phone', telephone: 'phone', mobile: 'phone', rubbish: 'trash', garbage: 'trash',
};
const STOP = new Set(['a', 'an', 'the', 'some', 'any', 'to', 'of', 'that', 'just', 'really', 'very', 'so', 'please', 'well', 'oh', 'then']);
const NEG = new Set(['not', 'no', 'never', 'nothing', 'nobody', 'none', 'nor', 'neither']);

export function englishTokens(s) {
  let t = String(s).toLowerCase().replace(/[’`]/g, "'").replace(/\([^)]*\)/g, ' ');
  t = t.replace(/[a-z]+'[a-z]+|cannot|gonna|wanna/g, w => CONTRACTIONS[w] || w.replace(/'s$/, ''));
  return t.replace(/[^\p{L}\p{N}' ]+/gu, ' ').split(/\s+/).filter(Boolean).map(w => SYNONYMS[w] || w);
}
const stem = w => (w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '') : w);

function f1(a, b) {
  const ca = new Map(); a.forEach(w => ca.set(w, (ca.get(w) || 0) + 1));
  let hit = 0; for (const w of b) { const n = ca.get(w); if (n) { hit++; ca.set(w, n - 1); } }
  if (!a.length || !b.length) return 0;
  const p = hit / b.length, r = hit / a.length;
  return p + r ? (2 * p * r) / (p + r) : 0;
}

/** Meaning check for English answers. Returns { verdict, expected, note, score }. */
export function checkMeaning(input, accepted) {
  const alts = (Array.isArray(accepted) ? accepted : [accepted]).flatMap(alternatives);
  const g = englishTokens(input);
  if (!g.length) return { verdict: 'wrong', expected: alts[0], note: 'No answer given.', score: 0 };
  let best = { verdict: 'wrong', expected: alts[0], note: '', score: 0, category: 'meaning' };
  for (const a of alts) {
    const e = englishTokens(a);
    if (e.join(' ') === g.join(' ')) return { verdict: 'correct', expected: a, note: '', score: 1 };
    const ec = e.filter(w => !STOP.has(w)).map(stem), gc = g.filter(w => !STOP.has(w)).map(stem);
    const negE = e.some(w => NEG.has(w)), negG = g.some(w => NEG.has(w));
    let score = f1(ec.length ? ec : e.map(stem), gc.length ? gc : g.map(stem));
    if (negE !== negG) score = Math.min(score, 0.4);
    // typo tolerance on content words
    if (score < 1 && ec.length && gc.length) {
      const fuzzy = gc.map(w => ec.find(x => x === w || (x.length >= 5 && levenshtein(x, w) <= 1)) || w);
      score = Math.max(score, negE !== negG ? 0 : f1(ec, fuzzy) - 0.02);
    }
    if (score > best.score) {
      best = score >= 0.97 ? { verdict: 'correct', expected: a, note: '', score }
        : score >= 0.78 ? { verdict: 'close', expected: a, note: 'Accepted — the meaning matches. Reference translation shown below.', score, category: 'paraphrase' }
        : { verdict: 'wrong', expected: a, note: negE !== negG ? 'Check the negation — one version says “not”, the other doesn’t.' : score >= 0.5 ? 'Partly right — some key words differ.' : '', score, category: negE !== negG ? 'negation' : 'meaning' };
    }
  }
  return best;
}

// ——— Target-language analysis ———
const PRO_DROP = {
  es: ['yo', 'tú', 'tu', 'él', 'el', 'ella', 'usted', 'nosotros', 'nosotras', 'vosotros', 'vosotras', 'ellos', 'ellas', 'ustedes'],
  it: ['io', 'tu', 'lui', 'lei', 'noi', 'voi', 'loro'], pt: ['eu', 'nós'],
  arb: ['أنا', 'أنت', 'هو', 'هي', 'نحن', 'ana', 'anta', 'anti', 'huwa', 'hiya', 'nahnu'],
  ru: [], ja: ['わたしは', 'わたし'], ko: ['저는', '나는'],
};

function tokensOf(s, course) {
  return answerTokens(s, course);
}

/** LCS alignment producing ops: {op:'eq'|'sub'|'del'|'ins', e, g}. del = missing from answer, ins = extra in answer. */
export function alignTokens(exp, giv) {
  const n = exp.length, m = giv.length;
  // words that differ only in accents are lined up with each other, so the note says “esta should be está”, not two errors
  const bare = exp.map(stripMarks), bareG = giv.map(stripMarks), same = exp.map((e, i) => giv.map((g, j) => e === g || (bare[i] === bareG[j] && bare[i] !== '')));
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = same[i][j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const raw = []; let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && same[i][j]) { raw.push({ op: exp[i] === giv[j] ? 'eq' : 'sub', e: exp[i], g: giv[j] }); i++; j++; }
    else if (j < m && (i >= n || dp[i][j + 1] >= dp[i + 1][j])) { raw.push({ op: 'ins', g: giv[j] }); j++; }
    else { raw.push({ op: 'del', e: exp[i] }); i++; }
  }
  // merge adjacent del+ins (either order) into substitutions
  const ops = [];
  for (let k = 0; k < raw.length; k++) {
    const a = raw[k], b = raw[k + 1];
    if (b && ((a.op === 'del' && b.op === 'ins') || (a.op === 'ins' && b.op === 'del'))) { ops.push({ op: 'sub', e: a.e ?? b.e, g: a.g ?? b.g }); k++; }
    else ops.push(a);
  }
  return ops;
}

const SUFFIXING = new Set(['tr', 'fi', 'hu', 'et', 'ko', 'ja', 'az', 'uz', 'kk', 'tt', 'ba', 'eu', 'ta', 'te', 'kn', 'ml', 'mn', 'qu']);

function classifySub(e, g, course) {
  if (stripMarks(e) === stripMarks(g)) return 'accent';
  const articles = (course?.articles || []).map(a => normalize(a, course.script));
  if (articles.includes(e) && articles.includes(g)) return 'article';
  const d = levenshtein(e, g), len = Math.max([...e].length, [...g].length);
  // A “typo” that produces another real word (pero → perro) is a genuine error, not a slip.
  const realWord = course?.index?.has?.(g) || (course?.words || course?.meta?.words || []).some(w => (Array.isArray(w) ? w[0] : w) === g);
  const elen = [...e].length;
  let common = 0; while (common < e.length && common < g.length && e[common] === g[common]) common++;
  // Suffixing languages: same stem, different ending (okula → okulda) is a wrong case/person ending, not a slip.
  if (SUFFIXING.has(course?.id) && common >= 3 && common >= Math.max(e.length, g.length) - 4 && e.length !== g.length) return 'inflection';
  if (elen >= 5 && d <= (elen >= 9 ? 2 : 1) && !realWord) return 'typo';
  if (common >= 3 && common >= Math.min(e.length, g.length) - 4) return 'inflection';
  return 'word';
}

const MSG = {
  accent: (e, g) => `Accent/diacritic: “${g}” → “${e}”.`,
  article: (e, g) => `Article/gender: “${g}” → “${e}”.`,
  typo: (e, g) => `Spelling slip: “${g}” → “${e}”.`,
  inflection: (e, g) => `Right word, wrong form: “${g}” → “${e}” — check the ending (person, tense, gender or number).`,
  word: (e, g) => `“${g}” should be “${e}”.`,
  missing: e => `Missing word: “${e}”.`,
  extra: g => `Extra word: “${g}”.`,
};

/**
 * Analyse a target-language answer against one expected string.
 * Returns { verdict, errors:[{type,e,g}], diff:[{t,kind}], note, category, cost }.
 */
export function analyseTarget(input, expected, course) {
  const exp = tokensOf(expected, course), giv = tokensOf(input, course);
  if (!giv.length) return { verdict: 'wrong', errors: [{ type: 'empty' }], diff: [], note: 'No answer given.', cost: 99 };
  if (exp.join(' ') === giv.join(' ')) return { verdict: 'correct', errors: [], diff: giv.map(t => ({ t, kind: 'ok' })), note: '', cost: 0 };
  // Optional subject pronouns (pro-drop languages)
  const opt = new Set((PRO_DROP[course?.id] || []).map(w => normalize(w, course.script)));
  const strip = t => t.filter((w, i) => !(i === 0 && opt.has(w)));
  if (opt.size && strip(exp).join(' ') === strip(giv).join(' ')) return { verdict: 'correct', errors: [], diff: giv.map(t => ({ t, kind: 'ok' })), note: 'Subject pronoun is optional here — both versions are correct.', cost: 0 };
  // Word order: same words, different order
  const sortJ = a => [...a].sort().join(' ');
  if (exp.length > 1 && sortJ(exp) === sortJ(giv)) return { verdict: 'wrong', errors: [{ type: 'order' }], diff: giv.map((t, i) => ({ t, kind: t === exp[i] ? 'ok' : 'order' })), note: 'All the right words — but the word order is different.', category: 'order', cost: 3 };
  const ops = alignTokens(exp, giv);
  const errors = [], diff = [];
  let cost = 0;
  for (const o of ops) {
    if (o.op === 'eq') diff.push({ t: o.g, kind: 'ok' });
    else if (o.op === 'sub') { const type = classifySub(o.e, o.g, course); errors.push({ type, e: o.e, g: o.g }); diff.push({ t: o.g, kind: type, fix: o.e }); cost += { accent: 0.3, typo: 0.4, article: 1, inflection: 1, word: 2 }[type]; }
    else if (o.op === 'del') { errors.push({ type: 'missing', e: o.e }); diff.push({ t: o.e, kind: 'missing' }); cost += 1.5; }
    else { errors.push({ type: 'extra', g: o.g }); diff.push({ t: o.g, kind: 'extra' }); cost += 1.2; }
  }
  const minorOnly = errors.every(x => x.type === 'accent' || x.type === 'typo');
  const tolerance = Math.max(1, Math.floor(exp.length / 6));
  let verdict = 'wrong';
  if (errors.every(x => x.type === 'accent')) verdict = 'accent';
  else if (minorOnly && errors.length <= tolerance) verdict = 'close';
  const order = ['inflection', 'article', 'missing', 'extra', 'word', 'typo', 'accent'];
  const main = [...errors].sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type))[0];
  const note = errors.slice(0, 3).map(x => (x.type === 'missing' ? MSG.missing(x.e) : x.type === 'extra' ? MSG.extra(x.g) : MSG[x.type](x.e, x.g))).join(' ');
  return { verdict, errors, diff, note, category: main?.type, cost };
}

/**
 * Grade a spoken/typed *reply* in a conversation, where many answers are possible.
 * Scores word overlap (F1) with the closest model reply; never claims more precision than that.
 */
export function checkResponse(input, models, course) {
  const toks = s => answerTokens(s, course);
  const giv = toks(input);
  if (!giv.length) return { verdict: 'wrong', note: 'Nothing was recognised.', score: 0 };
  let best = { score: 0, expected: models[0] };
  for (const m of models) {
    const exp = toks(m); if (!exp.length) continue;
    const pool = [...exp]; let hit = 0;
    for (const w of giv) { const i = pool.indexOf(w); if (i >= 0) { hit++; pool.splice(i, 1); } }
    const p = hit / giv.length, r = hit / exp.length, f1 = p + r ? (2 * p * r) / (p + r) : 0;
    if (f1 > best.score) best = { score: f1, expected: m };
  }
  const verdict = best.score >= 0.6 ? 'correct' : best.score >= 0.35 ? 'close' : 'wrong';
  const note = verdict === 'correct' ? 'A good reply: close to a model answer.' : verdict === 'close' ? 'Understandable reply. Compare it with the model to make it more complete.' : 'Your reply is quite different from the model. Other replies can be valid; check that yours answers the question.';
  return { verdict, note: `${note} (Overlap with the closest model reply: ${Math.round(best.score * 100)}%. Many replies are possible.)`, expected: best.expected, score: best.score };
}

/** Best analysis over all accepted answers. */
export function checkTarget(input, accepted, course) {
  let best = null;
  for (const a of accepted) {
    const r = { ...analyseTarget(input, a, course), expected: a };
    if (!best || r.cost < best.cost) best = r;
    if (r.cost === 0) break;
  }
  return best;
}

/**
 * Single entry point used by the exercise runner.
 * Combines the established checks (transliteration, missing article, accents) with the diagnosis above.
 */
export function smartGrade(input, ex, course) {
  if (ex.strict === 'letters') return gradeLetters(input, ex.answer);
  if (ex.mode === 'gloss') {
    if (ex.type === 'letter') return grade(input, ex.answer, { mode: 'gloss', script: course.script });
    const m = checkMeaning(input, ex.answer);
    return m;
  }
  const base = grade(input, ex.answer, { mode: 'target', script: course.script, articles: course.articles });
  if (base.verdict === 'correct') return base;
  if (course.script !== 'latin' && isLatin(input)) return base; // transliteration path already handled
  const t = checkTarget(input, ex.answer, course);
  if (!t) return base;
  if (t.verdict === 'correct') return { ...base, verdict: 'correct', expected: t.expected, note: t.note, diff: t.diff };
  const rank = { correct: 0, accent: 1, close: 2, wrong: 3 };
  // Two words or more: the word-by-word analysis decides. Counting letters over the whole sentence would accept “yo” for
  // “no” or “tu” for “mi”, which change the meaning. Single words, and an article left out, keep the lenient reading.
  const words = tokensOf(t.expected, course).length, onlyArticle = t.errors.length === 1 && t.errors[0].type === 'missing' && (course.articles || []).some(a => normalize(a, course.script) === t.errors[0].e);
  let verdict = words > 1 && !onlyArticle ? t.verdict : rank[base.verdict] <= rank[t.verdict] ? base.verdict : t.verdict;
  // A wrong article/case form (ein → einen, el → la) or ending (okula → okulda) is a grammar error, not a near miss.
  // (Leaving an article out of a single vocabulary answer stays lenient via grade().)
  if (verdict === 'close' && t.errors?.some(e => e.type === 'article' || e.type === 'inflection')) verdict = 'wrong';
  return { verdict, expected: t.expected || base.expected, note: t.note || base.note, diff: t.diff, category: verdict === 'wrong' ? t.category || 'word' : t.category, errors: t.errors };
}
