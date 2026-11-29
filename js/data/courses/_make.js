// Normalises a course definition: assigns stable ids, unit levels and a word→entry lookup.
import { normalize } from '../../core/grading.js';

export const LEVELS = ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const TEXT_LEVELS = ['Pre-reading', 'Foundations', 'Guided reading', 'Independent reading', 'Standard texts', 'Advanced texts', 'Specialist'];
export const levelIndex = l => Math.max(0, LEVELS.indexOf(l));

const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 40);

/** Vocab row helper: V(term, gloss, pos, cat, unit, extra) */
export const V = (t, g, pos, cat, u, x = {}) => ({ t, g, pos, cat, u, ...x });

export function makeCourse(def) {
  const unitLevel = Object.fromEntries(def.units.map(u => [u.n, u.level]));
  const seen = new Set();
  const vocab = def.vocab.map(v => {
    let id = v.id || slug(v.tr || v.t) || 'w';
    while (seen.has(id)) id += '_';
    seen.add(id);
    return { ...v, id, lvl: v.lvl || unitLevel[v.u] || 'A1' };
  });
  const grammar = (def.grammar || []).map((g, i) => ({ ...g, id: g.id || `g${i + 1}`, level: g.level || unitLevel[g.u] || 'A1' }));
  const dialogues = (def.dialogues || []).map((d, i) => ({ ...d, id: d.id || `d${i + 1}`, level: d.level || unitLevel[d.u] || 'A1' }));
  const texts = (def.texts || []).map((t, i) => ({ ...t, id: t.id || `t${i + 1}` }));
  const scenarios = (def.scenarios || []).map((s, i) => ({ ...s, id: s.id || `s${i + 1}` }));
  const course = { framework: 'cefr', sounds: [], verbs: [], persons: [], articles: [], ui: {}, ...def, vocab, grammar, dialogues, texts, scenarios };

  // Lookup index for tap-to-define: lemma, listed inflected forms, and transliteration.
  const index = new Map();
  const add = (k, v) => { const n = normalize(k, course.script); if (n && !index.has(n)) index.set(n, v); };
  for (const v of vocab) {
    add(v.t, v);
    if (course.articles.length) add(v.t.replace(new RegExp(`^(${course.articles.join('|')})\\s+`), ''), v);
    (v.forms || []).forEach(f => add(f, v));
  }
  for (const verb of course.verbs) {
    const entry = vocab.find(v => v.t === verb.inf || v.t === verb.lemma);
    if (!entry) continue;
    for (const forms of Object.values(verb.tenses)) forms.forEach(f => f.split('/').forEach(x => add(x, entry)));
  }
  course.index = index;
  course.byVocabId = Object.fromEntries(vocab.map(v => [v.id, v]));
  return course;
}

export function lookupWord(course, word) {
  const n = normalize(word, course.script);
  if (!n) return null;
  return course.index.get(n) || null;
}
