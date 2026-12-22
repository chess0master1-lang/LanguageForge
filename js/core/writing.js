// What can be said about a free text without AI and without guessing: its length, its sentences, and words that look misspelled.
// A word is only questioned when no source knows it and a common word of the course is one letter (or only its marks) away. It is a question, never a verdict:
// grammar, word choice and style are not judged here.
import { explainWord, pieces, wordSources } from './own.js';
import { loadGenerated, unreachable } from '../data/packs.js';
import { latinOf, small, wordKey } from './forms.js';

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
  const n = new Map(), abc = new Map(), twice = new Set(), add = t => { let last = null; for (const p of pieces(course, String(t || ''))) if (!p.word) { if (/\S/.test(p.s)) last = null; } else { const w = low(course.id, p.s); if (w === last) twice.add(w); last = w; n.set(w, (n.get(w) || 0) + 1); } };
  for (const v of course.vocab) add(v.t);
  for (const t of course.texts || []) for (const x of t.paras || t.lines || t.body || []) add(Array.isArray(x) ? x[0] : x.t || x);
  const plain = new Map();
  for (const [w, k] of n) if (k >= 2) { for (const c of w) abc.set(c, (abc.get(c) || 0) + k); const b = bare(w); if (b !== w && k > (n.get(plain.get(b)) || 0)) plain.set(b, w); }
  const out = { size: course.vocab.length, n, plain, twice, abc: [...abc].filter(x => x[1] >= 20 && /[\p{L}\p{M}]/u.test(x[0])).map(x => x[0]) };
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
/** Words that may be misspelled: [{ word, to, marks }], `marks` when only accents or other marks differ. `sources` as for explainWord. */
export function spelling(course, text, sources, { least = 5, min = 5 } = {}) {
  if (!spellable(course) || !sources.words) return [];
  const lex = lexicon(course), out = new Map(), ps = pieces(course, text); let start = true;
  for (const p of ps) {
    if (!p.word) { if (/[.!?…:"“”«»„\n–—-]/.test(p.s)) start = true; continue; }
    const first = start; start = false; if (/\p{N}/u.test(p.s) || out.has(p.s)) continue;
    // a capital inside a sentence is mostly a name, except where nouns take one
    if (/^\p{Lu}/u.test(p.s) && !first && !['de', 'lb', 'nds', 'gsw', 'bar'].includes(course.id)) continue;
    const w = low(course.id, p.s); if (lex.n.has(w) || inWords(sources.words, w)) continue;
    if (w.includes("'") && w.split("'").every(x => x.length < 3 || lex.n.has(x) || inWords(sources.words, x))) continue;   // l'homme, d'ona
    const near = (lex.plain.get(bare(w)) && bare(w) === w && lex.plain.get(w)) || ([...w].length >= min ? nearest(lex, w, least) : null);
    if (!near || explainWord(course, p.s, sources)) continue;
    out.set(p.s, { word: p.s, to: /^\p{Lu}/u.test(p.s) ? near.replace(/^./u, c => c.toLocaleUpperCase(course.bcp47 || undefined)) : near, marks: bare(near) === bare(w) });
  }
  return [...out.values()];
}
export const spellable = course => !(course.charTokens || ['han', 'japanese', 'thai', 'khmer', 'lao', 'myanmar'].includes(course.script));
/** The dictionary, the form tables and the word list of a course; without the list (data/words) no spelling is questioned. */
export const writingSources = async course => { const [s, words] = await Promise.all([wordSources(course), loadGenerated('words', course.id)]); return { ...s, words, offline: s.offline || unreachable.has(`data/words/${course.id}.json`) }; };

const CASED = ['latin', 'cyrillic', 'greek', 'armenian'], letters = s => [...s.matchAll(/\p{L}/gu)].length;
/** What can be counted in a text: { words, sentences, small, doubled }. `small`: words that open a sentence without a capital; `doubled`: words written twice in a row
 * that the course never writes so. An abbreviation and a number (5. augusta) can end in a full stop, so after a short word or a number nothing is said. */
export function mechanics(course, text) {
  const ps = pieces(course, text), small = [], doubled = [], lex = lexicon(course); let words = 0, sentences = 0, open = true, sure = true, ended = false, prev = null, gap = '';
  for (const p of ps) {
    if (!p.word) {
      gap += p.s; if (/\p{N}/u.test(p.s)) { if (ended) sentences++; prev = null; open = ended = false; }
      if (/[.!?…。！？।؟۔։]/.test(p.s) || /\n/.test(p.s)) { if (!open) ended = true; open = true; sure = /[!?…]|\n/.test(p.s) ? !/[!?…]["”»’)]/.test(p.s) : !!prev && letters(prev) >= 5; }
      continue;
    }
    const w = wordForm(course.id, p.s), cased = CASED.includes(course.script), lower = cased && /^\p{Ll}/u.test(p.s); words++;
    if (ended && (sure || !lower)) sentences++;   // usw. und: the full stop ended an abbreviation, not a sentence
    ended = false;
    if (open && sure && lower && !/['’]$/.test(gap)) small.push(p.s);
    if (prev && /^\s+$/.test(gap) && wordForm(course.id, prev) === w && spellable(course) && !lex.twice.has(w)) doubled.push(p.s);
    open = false; prev = p.s; gap = '';
  }
  return { words, sentences: sentences + (ended || !open ? 1 : 0), small, doubled };
}
