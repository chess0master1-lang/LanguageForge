// What can be said about a free text without AI and without guessing: its length, its sentences, and words that look misspelled.
// A word is only questioned when no source knows it and a common word of the course is one letter (or only its marks) away. It is a question, never a verdict:
// grammar, word choice and style are not judged here.
import { explainWord, pieces, wordSources } from './own.js';
import { loadGenerated, unreachable } from '../data/packs.js';
import { latinOf, small } from './forms.js';
import { cyrillicOf } from './cyrillic.js';

const lexicons = new WeakMap(), bare = s => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/[ıł]/g, c => (c === 'ı' ? 'i' : 'l'));
/** One spelling of a word for counting and looking up: small letters, straight apostrophes, everything else as written. */
export const wordForm = (id, s) => small(id, latinOf(id, String(s))).normalize('NFC').replace(/[’ʼ‘ʻ]/g, "'");
const low = wordForm;
/** The places of a word in a Bloom filter of m bits. */
export function bloomBits(w, m, k) {
  let a = 2166136261, b = 5381; for (let i = 0; i < w.length; i++) { const c = w.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = (Math.imul(b, 33) + c) >>> 0; }
  b = (Math.imul(b ^ (b >>> 15), 2246822519) | 1) >>> 0; return Array.from({ length: k }, (_, i) => (a + i * b) % m);
}
const filters = new WeakMap();
/** Is this spelling in the word list of the language (data/words/<id>.json)? */
export function inWords(data, w) {
  if (!filters.has(data)) filters.set(data, Uint8Array.from(atob(data.bits), c => c.charCodeAt(0)));
  const b = filters.get(data); return bloomBits(w, b.length * 8, data.k).every(i => b[i >> 3] & (1 << (i & 7)));
}
/** Every word of the course's sentences, glossary and texts with how often it stands there. */
export function lexicon(course) {
  const kept = lexicons.get(course); if (kept && kept.size === course.vocab.length) return kept;
  const n = new Map(), abc = new Map(), twice = new Set(), caps = new Map(), abbr = new Set(), add = t => { let last = null, inside = false, dot = null, prior = null; for (const p of pieces(course, String(t || ''))) if (!p.word) { dot = /^\.\s/.test(p.s) ? prior : null; if (/\S/.test(p.s)) last = null; if (/[^\s,;]/.test(p.s)) inside = false; } else { if (inside) { const w = low(course.id, p.s), c = caps.get(w) || [0, 0]; c[/^\p{Lu}/u.test(p.s) ? 1 : 0]++; caps.set(w, c); } inside = true; const w = low(course.id, p.s); if (dot && /^\p{Ll}/u.test(p.s)) abbr.add(dot); dot = null; prior = w; if (w === last) twice.add(w); last = w; n.set(w, (n.get(w) || 0) + 1); } };
  for (const v of course.vocab) add(v.t);
  for (const t of course.texts || []) for (const x of t.paras || t.lines || t.body || []) add(Array.isArray(x) ? x[0] : x.t || x);
  const plain = new Map();
  for (const [w, k] of n) if (k >= 2) { for (const c of w) abc.set(c, (abc.get(c) || 0) + k); const b = bare(w); if (b !== w && k > (n.get(plain.get(b)) || 0)) plain.set(b, w); }
  const out = { size: course.vocab.length, n, plain, twice, caps, abbr, common: new Set([...n].filter(x => [...x[0]].length <= 5).sort((a, b) => b[1] - a[1]).slice(0, 40).map(x => x[0])), abc: [...abc].filter(x => x[1] >= 20 && /[\p{L}\p{M}]/u.test(x[0])).map(x => x[0]) };
  lexicons.set(course, out); return out;
}
/** The most frequent word one slip away: a letter missing, added, exchanged or swapped with its neighbour. */
function nearest(lex, w, least) {
  const a = [...w], best = { w: null, k: least - 1 }, tryIt = x => { const k = lex.n.get(x); if (k > best.k) { best.w = x; best.k = k; } };
  for (let i = 0; i <= a.length; i++) {
    const l = a.slice(0, i).join(''), r = a.slice(i).join(''), r1 = a.slice(i + 1).join('');
    if (i < a.length) tryIt(l + r1);
    if (i < a.length - 1) tryIt(l + a[i + 1] + a[i] + a.slice(i + 2).join(''));
    for (const c of lex.abc) { tryIt(l + c + r); if (i < a.length) tryIt(l + c + r1); }
  }
  return best.w;
}
/** The words of a text as the check splits them. */
export const wordsOf = (course, text) => new Set(pieces(course, text).filter(p => p.word).map(p => p.s));
/** Words that may be misspelled: { slips: [{ word, to, marks, known }], unknown: [word] }. `marks`: only accents or other marks differ; `known`: the word stands in a list, but
 * the other spelling is far more common. `unknown`: in no source, and nothing close
 * either, so nothing can be said about them. `sources` as for explainWord, with `words`. */
export function spelling(course, text, sources, { least = 5, min = 5 } = {}) {
  if (!spellable(course) || !sources.words) return { slips: [], unknown: [] };
  const lex = lexicon(course), out = new Map(), unknown = new Set(), ps = pieces(course, text), upper = c => c.toLocaleUpperCase(course.bcp47 || undefined); let start = true, gap = '';
  for (const [i, p] of ps.entries()) {
    if (!p.word) { gap = p.s; if (/[.!?…:"“”«»„\n–—-]/.test(p.s)) start = true; continue; }
    const first = start, sep = gap, after = ps[i + 1]?.s || ''; start = false; gap = ''; if (/\p{N}/u.test(p.s) || out.has(p.s) || unknown.has(p.s)) continue;
    if (/[@/_]/.test(sep + after) || /^\.$/.test(sep) || (after === '.' && ps[i + 2]?.word)) continue;   // an address
    // a capital inside a sentence is mostly a name, except where nouns take one
    if (/^\p{Lu}/u.test(p.s) && !first && !['de', 'lb', 'nds', 'gsw', 'bar'].includes(course.id)) continue;
    const w = low(course.id, p.s), here = lex.n.get(w) || 0, shout = /^\p{Lu}{2,}$/u.test(p.s), marked = bare(w) === w ? lex.plain.get(w) : null, often = marked ? lex.n.get(marked) : 0;
    const known = here || inWords(sources.words, w);
    // citta stands in subtitle lists, but the course writes only città: the plain spelling is questioned when the marked one is far more common
    const bareSlip = !shout && often >= least && (known ? course.script !== 'cyrillic' && here * 200 < often && often >= 20 && !explained(course, p.s, sources) : true) ? marked : null;
    if (known && !bareSlip) continue;
    if (w.includes("'") && w.split("'").every(x => x.length < 3 || lex.n.has(x) || inWords(sources.words, x))) continue;   // l'homme, d'ona
    if (course.script === 'greek' && twoAccents(w).some(x => lex.n.has(x) || inWords(sources.words, x))) continue;   // ο άνθρωπός μου
    const near = bareSlip || ([...w].length >= min ? nearest(lex, w, least) : null);
    if (shout && near && bare(near) === bare(w)) continue;   // capitals are often written without accents
    if (!bareSlip && explained(course, p.s, sources, true)) continue;
    if (!near) { if ([...w].length >= 3) unknown.add(p.s); continue; }
    const c = lex.caps.get(near) || [0, 0], shown = /[\u0400-\u04FF]/.test(p.s) && course.id === 'sr' ? cyrillicOf(near) : near;
    out.set(p.s, { word: p.s, to: /^\p{Lu}/u.test(p.s) || c[1] > 2 * c[0] ? shown.replace(/^./u, upper) : shown, marks: bare(near) === bare(w), known: !!known });
  }
  return { slips: [...out.values()], unknown: [...unknown] };
}
/** Is the spelling itself an entry, or a form in the tables? A base that differs only by its marks (aqui: aquí) shows a slip, not a form. */
const explained = (course, s, sources, guesses = false) => {
  const x = explainWord(course, s, sources), w = low(course.id, s); if (!x?.bases) return !!x;
  return x.bases.some(b => (guesses || !b.guess) && !(low(course.id, b.base) !== w && bare(low(course.id, b.base)) === bare(w)));
};
/** Greek: a word with two accents, without the second. */
function twoAccents(w) { const d = [...w.normalize('NFD')], at = d.flatMap((c, i) => (c === '\u0301' ? [i] : [])); return at.length === 2 ? [d.filter((_, i) => i !== at[1]).join('').normalize('NFC')] : []; }
export const spellable = course => !(course.charTokens || ['han', 'japanese', 'thai', 'khmer', 'lao', 'myanmar'].includes(course.script));
/** The dictionary, the form tables and the word list of a course; without the list (data/words) no spelling is questioned. */
export const writingSources = async course => { const [s, words] = await Promise.all([wordSources(course), loadGenerated('words', course.id)]); return { ...s, words, offline: s.offline || unreachable.has(`data/words/${course.id}.json`) }; };

const CASED = ['latin', 'cyrillic', 'greek', 'armenian'], letters = s => [...s.matchAll(/\p{L}/gu)].length;
const STRONG = /[!?。！？।॥؟۔։።፧။།។᱾]/, QUOTE = /["“”„»«’‘‹›)\]—–,]|(?:^|\s)-/, TITLES = /^(?:dr|mr|mrs|ms|prof|hr|fr|st|sr|sra|srta|dott|sig|ing|др|проф|г|д)$/iu;
// languages that double words to say "very", "every" or "slowly"
const DOUBLES = new Set(['vi', 'tl', 'id', 'ms', 'jv', 'su', 'ko', 'tr', 'az', 'ky', 'kk', 'uz', 'hu', 'sw', 'ha', 'zu', 'xh', 'af', 'hy', 'ka']);
// languages that write "the 5th" as 5.
const ORDINAL = new Set(['de', 'lb', 'da', 'nb', 'nn', 'is', 'fo', 'fi', 'et', 'lv', 'lt', 'cs', 'sk', 'sl', 'hr', 'sr', 'bs', 'pl', 'hu', 'tr', 'az', 'eu']);
// short words with a full stop that end no sentence; the ones the course writes so are found in its sentences (lexicon().abbr)
const ABBR = new Set('usw bzw etc ca evtl inkl ggf vgl str nr tel bsp aprox pág av núm ej tzn np itd itp tj ul tzv např atd apod č jl bv enz dl kap osv ex bl mm kr eks vb örn bkz dz kb stb pl resp min max vol art ecc es pag т е др стр см ул напр гг руб тыс млн'.split(' '));
/** What stands between two words: does a sentence end there, and must the next word have a capital? `prev` is null after a number; `common`: the next word is usually written small. */
function seam(course, gap, prev, lower, common) {
  const no = { end: false, small: false }, at = Math.max(gap.search(STRONG), course.script === 'greek' ? gap.search(/[;\u037E]/) : -1);
  if (at >= 0) return !lower ? { end: true } : QUOTE.test(gap.slice(at + 1)) || /…|\.\./.test(gap) ? no : { end: true, small: true };   // „Komm!“ rief er
  if (/…|\.\./.test(gap)) return { end: !lower };
  if (/\.(?=[\s"“”»’)\]])/.test(gap)) {   // not the dots of an address
    if (prev === null) return { end: !lower && (common || !ORDINAL.has(course.id)) };   // Tengo 20. Vivo …, but am 5. August
    const w = wordForm(course.id, prev), n = letters(prev), lex = lexicon(course);
    if (!lower) return { end: !(TITLES.test(prev) || (n <= 1 && /^\p{Lu}/u.test(prev))) };   // Dr. Weiß, A. Müller; but um 7 h. Je mange
    if (QUOTE.test(gap) || ABBR.has(w) || lex.abbr.has(w) || TITLES.test(prev) || n <= 1 || (n < 5 && (lex.n.get(w) || 0) < 3)) return no;   // usw. und
    return { end: true, small: true };
  }
  return { end: /\n[^\S\n]*\n/.test(gap) && !/,\s*\n/.test(gap) };   // a blank line ends one, but Liebe Anna, does not
}
/** What can be counted in a text: { words, sentences, small, doubled }. `small`: words that open a sentence without a capital; `doubled`: small everyday words written
 * twice in a row that the course never writes so. `sentences` is null where the language writes no sentence marks. Whatever is not certain is not reported. */
export function mechanics(course, text) {
  const small = [], doubled = [], lex = lexicon(course), cased = CASED.includes(course.script); let words = 0, sentences = 0, open = 0, prev, gap = '', first = true;
  for (const p of pieces(course, text)) {
    if (!p.word) { gap += p.s; continue; }
    const w = wordForm(course.id, p.s), lower = cased && /^\p{Ll}/u.test(p.s), clipped = /['’ʼ‘]$/.test(gap), c = lex.caps.get(w) || [0, 0]; words++;   // 's Avonds, 'n Man
    if (first) { if (lower && !clipped && !/\p{N}|[-–—•*]/u.test(gap)) small.push(p.s); }
    else {
      const parts = gap.split(/\p{N}+/u); let last = {};   // a number between two words is no word, but a sentence can end before it
      parts.forEach((g, i) => { last = seam(course, g, i ? null : prev, i === parts.length - 1 && lower && !clipped, c[0] > c[1]); if (last.end && open) { sentences++; open = 0; } if (i < parts.length - 1) open++; });
      if (last.small) small.push(p.s);
      if (/^\s+$/.test(gap) && prev && wordForm(course.id, prev) === w && spellable(course) && !DOUBLES.has(course.id) && lex.common.has(w) && !lex.twice.has(w)) doubled.push(p.s);
    }
    first = false; open++; prev = p.s; gap = '';
  }
  return { words, sentences: ['thai', 'lao'].includes(course.script) ? null : sentences + (open ? 1 : 0), small, doubled };
}
