// The learner's own material: articles, books, subtitles, with an optional sound file. It stays in this browser
// (IndexedDB, apart from the progress store so a long book can never crowd it out) and is never uploaded.
import { lookupWord } from '../data/courses/_make.js';
import { masteryStage } from './fsrs.js';
import { cardId } from './learner.js';
import { baseOf, insideOf, latinOf, small, wordKey } from './forms.js';
import { lookupReverse, loadDict, loadGenerated, unreachable } from '../data/packs.js';

const clock = t => { const m = /(?:(\d+):)?(\d{1,2}):(\d{1,2})[.,](\d{1,3})/.exec(t); return m ? (+(m[1] || 0)) * 3600 + +m[2] * 60 + +m[3] + +m[4].padEnd(3, '0') / 1000 : null; };
const clean = s => s.replace(/[\u00AD\u200B\u2060\uFEFF]/g, '').replace(/<[^>]{1,60}>|\{\\[^}]{1,60}\}/g, '').replace(/\s+/g, ' ').trim();

/** Plain text, SubRip or WebVTT → [{ t, start?, end? }]: one entry a paragraph, or one a subtitle. */
export function parseOwn(raw) {
  const text = String(raw || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  if (/\d{1,2}:\d{1,2}[.,]\d{1,3}\s*-->/.test(text)) {
    const out = [];
    for (const block of text.split(/\n\s*\n/)) {
      const ls = block.split('\n'), i = ls.findIndex(l => l.includes('-->')); if (i < 0) continue;
      const [a, b] = ls[i].split('-->').map(clock), t = clean(ls.slice(i + 1).join(' '));
      if (t && a != null && t !== out.at(-1)?.t) out.push({ t, start: a, end: b ?? a + 3 });   // rolling captions repeat a line
    }
    return out;
  }
  // a blank line ends a paragraph; without any, every line is one
  const parts = /\n\s*\n/.test(text) ? text.split(/\n\s*\n/) : text.split('\n');
  return parts.map(clean).filter(Boolean).flatMap(p => (p.length <= 1200 ? [p] : p.match(/[\s\S]{1,900}(?:[.!?。！？…]["”»’)]*\s*|\s|$)|[\s\S]{1,900}/g).map(x => x.trim()).filter(Boolean))).map(t => ({ t }));
}

const WORD = /[\p{L}\p{M}]/u, segmenters = new Map();
/** Text in pieces, words apart from spaces and punctuation; languages written without spaces use the browser's word splitter. */
export function pieces(course, text) {
  if (course.charTokens || ['han', 'japanese', 'thai', 'khmer', 'lao', 'myanmar'].includes(course.script)) {
    if (typeof Intl.Segmenter !== 'function') return [...text].map(s => ({ s, word: WORD.test(s) }));
    if (!segmenters.has(course.bcp47)) segmenters.set(course.bcp47, new Intl.Segmenter(course.bcp47 || undefined, { granularity: 'word' }));
    return [...segmenters.get(course.bcp47).segment(text)].map(x => ({ s: x.segment, word: WORD.test(x.segment) }));
  }
  return (text.match(/[\p{L}\p{M}\p{N}]+(?:['’ʼ‘ʻ·\u200C\u200D-][\p{L}\p{M}\p{N}]+)*|[^\p{L}\p{M}\p{N}]+/gu) || []).map(s => ({ s, word: WORD.test(s) }));
}

const KINDS = { n: 'noun', name: 'noun', v: 'verb', adjective: 'adj', adverb: 'adv', pronoun: 'pron', numeral: 'num', det: 'pron', article: 'pron' }, kindOf = p => { const x = String(p || '').toLowerCase().split(/[\s.,/(]/)[0]; return KINDS[x] || x; };
/** The course's own entry for a word as it stands in a text, or null. */
export const entryOf = (course, w) => lookupWord(course, w) || lookupWord(course, small(course.id, latinOf(course.id, w)));
export const meaningOf = x => (x.v ? String(x.v.g) : [...new Set(x.hits.map(h => h.en))].slice(0, 3).join('; '));
/** What the app knows about a word met in a text: { v } a course entry, { hits } dictionary lines, or { bases: [{ base, v or hits, part }] }, the words it can be
 * a form of or, with `part`, can contain. Several bases are possibilities, frequent words first; so is a single one with `guess`. Null when nothing is known. `sources`: { dict, forms }. */
export function explainWord(course, word, { dict = null, forms = null } = {}) {
  const w = String(word).replace(/^(\p{L}[\p{L}\p{M}'’]*)\p{N}+$/u, '$1'), v = entryOf(course, w); if (v) return { v };   // a footnote number can stick to a word
  const hits = lookupReverse(dict, w); if (hits.length) return { hits };
  const bases = [], add = x => { if (!bases.some(b => (b.v ? b.v === x.v : wordKey(course.id, b.base) === wordKey(course.id, x.base) && !x.v))) bases.push(x); };
  const { sure, parts } = insideOf(course.id, w);
  if (sure && parts.length) { const x = explainWord(course, parts[0], { dict, forms }); if (x) return x.bases ? x : { bases: [{ base: parts[0], part: true, ...x }] }; }
  // piacquero is a form of the verb piacere, not of the noun: an entry of another part of speech would explain it wrongly
  for (const b of baseOf(forms, w)) {
    const same = x => !x.pos || !b.pos || kindOf(x.pos) === kindOf(b.pos), bv = entryOf(course, b.base);
    if (bv && same(bv)) add({ base: b.base, v: bv }); else { const bh = lookupReverse(dict, b.base).filter(same); if (bh.length) add({ base: b.base, hits: bh }); }
  }
  if (!sure) for (const p of parts) { const pv = entryOf(course, p), ph = pv ? [] : lookupReverse(dict, p); if (pv) add({ base: p, part: true, guess: true, v: pv }); else if (ph.length) add({ base: p, part: true, guess: true, hits: ph }); }
  return bases.length ? { bases: bases.slice(0, 4) } : null;
}
/** The dictionary and the word-form tables of a course, for explainWord: each is loaded once, when a word is first looked up. */
export const wordSources = async course => { const id = course.dictId || course.catalogId || course.id, [dict, forms] = await Promise.all([loadDict(id), loadGenerated('forms', id)]); return { dict, forms, offline: unreachable.has(`data/dict/${id}.json`) || unreachable.has(`data/forms/${id}.json`) }; };
const sentencesOf = t => t.match(/[^.!?。！？…]+(?:[.!?。！？…]+["”»’)]*|$)/g)?.map(x => x.trim()).filter(Boolean) || [t];
/** The words of a passage the learner does not have yet, most frequent first, each once under its base word, with the sentence it stands in:
 * { words: [{ t, form, g, v?, n, ctx }], unknown: how many different words nothing is known about, unsure: how many can come from several words }. */
export function newWords(state, course, cues, sources, max = 20) {
  const mine = new Set((state.custom?.[`${course.id}:words`] || []).flatMap(p => [p.t, p.form]).filter(Boolean).map(w => wordKey(course.id, w))), at = new Map(), done = new Map(); let unknown = 0, unsure = 0;
  for (const c of cues) for (const s of sentencesOf(c.t)) for (const p of pieces(course, s)) {
    const k = wordKey(course.id, p.s); if (!p.word || !k || /^\p{N}+$/u.test(k)) continue;
    if (!done.has(k)) {
      const all = explainWord(course, p.s, sources), x = all?.bases ? all.bases[0] : all; let to = null;
      if (!x) unknown++; else if (all.bases?.length > 1 || x.guess) unsure++;   // which word it is depends on the sentence: the learner decides on tap
      else {
        const t = x.v ? x.v.t : latinOf(course.id, x.base || p.s), key = x.v ? `v${x.v.id}` : wordKey(course.id, t), g = meaningOf(x);
        if (at.has(key)) to = at.get(key);
        else if (g && !(x.v ? state.cards[cardId(course.id, 'v', x.v.id)] : mine.has(k) || mine.has(key))) at.set(key, to = { t, form: p.s, g, ...(x.v ? { v: x.v } : {}), n: 0, ctx: s.length <= 240 ? s : null });
      }
      done.set(k, to);
    }
    const e = done.get(k); if (e) e.n++;
  }
  return { words: [...at.values()].sort((a, b) => b.n - a.n).slice(0, max), more: Math.max(0, at.size - max), unknown, unsure };
}

/** Of the running words: how many the learner has learned, and how many the course can explain. */
export function coverage(state, course, cues) {
  const seen = new Map(); let n = 0, known = 0, explained = 0;
  for (const c of cues) for (const p of pieces(course, c.t)) {
    if (!p.word) continue;
    const k = p.s.toLowerCase();
    if (!seen.has(k)) { const v = entryOf(course, p.s), card = v && state.cards[cardId(course.id, 'v', v.id)]; seen.set(k, [!!v, !!card && masteryStage(card) >= 2]); }
    const [e, l] = seen.get(k); n++; explained += e; known += l;
  }
  return { words: n, known, explained };
}

function db() {
  return new Promise((ok, no) => {
    const r = indexedDB.open('lf-own', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('items', { keyPath: 'id' });
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  });
}
async function tx(mode, f) {
  const d = await db();
  try { return await new Promise((ok, no) => { const t = d.transaction('items', mode), q = f(t.objectStore('items')); t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => no(t.error || new Error('not saved')); }); } finally { d.close(); }
}
export const saveOwn = item => tx('readwrite', s => s.put(item));
export const getOwn = id => tx('readonly', s => s.get(id));
export const deleteOwn = id => tx('readwrite', s => s.delete(id));
export const listOwn = async courseId => (await tx('readonly', s => s.getAll())).filter(x => x.courseId === courseId).sort((a, b) => b.added - a.added);
