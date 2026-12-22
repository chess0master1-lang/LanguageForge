// The learner's own material: articles, books, subtitles, with an optional sound file. It stays in this browser
// (IndexedDB, apart from the progress store so a long book can never crowd it out) and is never uploaded.
import { lookupWord } from '../data/courses/_make.js';
import { masteryStage } from './fsrs.js';
import { cardId } from './learner.js';

const clock = t => { const m = /(?:(\d+):)?(\d{1,2}):(\d{1,2})[.,](\d{1,3})/.exec(t); return m ? (+(m[1] || 0)) * 3600 + +m[2] * 60 + +m[3] + +m[4].padEnd(3, '0') / 1000 : null; };
const clean = s => s.replace(/<[^>]{1,60}>|\{\\[^}]{1,60}\}/g, '').replace(/\s+/g, ' ').trim();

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
  return (text.match(/[\p{L}\p{M}\p{N}]+(?:['’ʼ-][\p{L}\p{M}\p{N}]+)*|[^\p{L}\p{M}\p{N}]+/gu) || []).map(s => ({ s, word: WORD.test(s) }));
}

/** Of the running words: how many the learner has learned, and how many the course can explain. */
export function coverage(state, course, cues) {
  const seen = new Map(); let n = 0, known = 0, explained = 0;
  for (const c of cues) for (const p of pieces(course, c.t)) {
    if (!p.word) continue;
    const k = p.s.toLowerCase();
    if (!seen.has(k)) { const v = lookupWord(course, p.s), card = v && state.cards[cardId(course.id, 'v', v.id)]; seen.set(k, [!!v, !!card && masteryStage(card) >= 2]); }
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
