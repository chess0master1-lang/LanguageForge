// Tatoeba sentence packs → courses. Packs are fetched on demand (and cached by the service worker
// for offline use), so the app stays small while every pack language is fully studiable.
import { makeCourse } from './courses/_make.js';
import { COURSES, extend } from './courses/index.js';
import { packByCode } from './pack-index.js';
import { CATALOG, byId, EXTRA_PACKS } from './catalog.js';

export const BANDS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const BAND_TITLE = {
  A1: 'Short, high-frequency sentences', A2: 'Everyday sentences', B1: 'Longer sentences, wider vocabulary',
  B2: 'Complex sentences, less common words', C1: 'Long and demanding sentences',
};
const TEXTUAL = new Set(['lat', 'grc', 'hbo', 'ang', 'got', 'non', 'lzh', 'san', 'enm', 'orv', 'ota', 'chu', 'pli']);
const hueOf = code => [...code].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);

let fetcher = async path => { const r = await fetch(path); if (!r.ok) throw new Error(`Could not load ${path} (${r.status})`); return r.json(); };
export function setPackFetcher(fn) { fetcher = fn; }

const cache = new Map();
export async function loadPackData(code) {
  if (!cache.has(code)) cache.set(code, fetcher(`data/packs/${code}.json`).catch(e => { cache.delete(code); throw e; }));
  return cache.get(code);
}

// A pack is organised like a full course: each difficulty band is a section, each section is split into units of
// about UNIT_SIZE real sentences (shorter sentences first), and each unit is named after the most frequent words it
// introduces for the first time. Lessons inside a unit are built by js/core/lessons.js.
export const UNIT_SIZE = 25;
const MIN_UNIT = 10;
const chunkCache = new WeakMap();
const tokensOf = (text, chars) => chars ? [...text.toLowerCase()].filter(ch => /\p{L}/u.test(ch)) : (text.toLowerCase().match(/[\p{L}\p{M}'’-]+/gu) || []);
export function chunkPack(pack) {
  if (chunkCache.has(pack)) return chunkCache.get(pack);
  const rank = new Map((pack.words || []).map((w, i) => [w[0], i]));
  // Within a band, sentences made only of frequent words come first (the rarest word decides), with a small
  // penalty for length, so learners meet the most useful words early and few new words per sentence.
  const ease = r => { const ts = tokensOf(r[1], pack.charTokens); const mx = ts.reduce((m, t) => Math.max(m, rank.get(t) ?? 1e5), 0); return Math.log(1 + mx) + 0.15 * ts.length; };
  const order = pack.s.map((r, i) => [r, i, ease(r)]).sort((a, b) => BANDS.indexOf(a[0][3]) - BANDS.indexOf(b[0][3]) || a[2] - b[2] || a[1] - b[1]).map(x => x[0]);
  const seen = new Set();
  const chunks = [];
  for (const band of BANDS) {
    const rows = order.filter(r => r[3] === band);
    const parts = [];
    for (let i = 0; i < rows.length; i += UNIT_SIZE) parts.push(rows.slice(i, i + UNIT_SIZE));
    if (parts.length > 1 && parts[parts.length - 1].length < MIN_UNIT) parts[parts.length - 2].push(...parts.pop());
    parts.forEach((part, k) => {
      const toks = new Set(part.flatMap(r => tokensOf(r[1], pack.charTokens)));
      const fresh = [...toks].filter(t => !seen.has(t) && rank.has(t) && t.length > (pack.charTokens ? 0 : 1)).sort((a, b) => rank.get(a) - rank.get(b)).slice(0, 3);
      // Words each sentence brings in for the first time in the course (shown as “New” when it is introduced).
      const newIn = part.map(r => { const out = []; for (const t of tokensOf(r[1], pack.charTokens)) if (!seen.has(t) && !out.includes(t)) { out.push(t); seen.add(t); } return out.filter(t => t.length > (pack.charTokens ? 0 : 1)).slice(0, 6); });
      chunks.push({ band, k: k + 1, rows: part, keywords: fresh, newIn });
    });
  }
  chunkCache.set(pack, chunks);
  return chunks;
}

/** Convert pack rows into vocabulary-like “sentence entries” the whole engine understands. */
export function sentenceEntries(pack, unitBase = 0) {
  return chunkPack(pack).flatMap((c, i) => c.rows.map(([sid, t, en, band, audio, alts, morph, src], j) => ({
    id: `s${sid}`, t, g: en.join('; '), pos: 'sentence', cat: `sentences ${band}`, u: unitBase + i + 1, lvl: band,
    sentence: true, en, audio: audio || null, alts: alts || [], tatoeba: src ? null : sid, morph: morph || null, src: src || null,
    nw: c.newIn[j]?.length ? c.newIn[j] : null,
  })));
}

function unitsFor(pack, base, prefix) {
  return chunkPack(pack).map((c, i) => ({
    n: base + i + 1, level: c.band, section: c.band, part: prefix.trim(), k: c.k, size: c.rows.length,
    title: `${prefix}${c.band} · Unit ${c.k}${c.keywords.length ? `: ${c.keywords.join(' · ')}` : ''}`,
    goal: pack.part === 'Dictation' ? `Listen to ${c.rows.length} native-speaker recordings at about ${c.band} difficulty and write what you hear (the source has no English translations).`
      : `Understand, say and write ${c.rows.length} real sentences at about ${c.band} difficulty (${BAND_TITLE[c.band].toLowerCase()}; automatic estimate).`,
    can: ['Recognise the meaning', 'Rebuild and recall each sentence', 'Hear, say and write it', ...(c.keywords.length ? [`Use ${c.keywords.join(', ')} in context`] : [])], corpus: true,
  }));
}

export function buildCorpusCourse(cat, pack, meta = packByCode[pack.code] || {}) {
  const textual = pack.textual || TEXTUAL.has(pack.code) || ['historical', 'liturgical'].includes(cat?.kind);
  const p1 = pack.code.startsWith('bib_') ? '' : (meta.p1 || '');
  const first = pack.s.find(r => r[3] === 'A1')?.[1] || pack.s[0]?.[1] || cat.name;
  const emblem = pack.script === 'latin' ? cat.name[0] : ([...first].find(ch => /\p{L}/u.test(ch)) || cat.name[0]);
  if (pack.code.startsWith('flo_')) {
    // A reading course built only from FLORES-200: real professional translations, but news/encyclopaedia style
    // from about B1 upward, so it is labelled as such and gives no beginner lessons.
    const tag = pack.bcp47 || cat.iso;
    return makeCourse({
      id: cat.id, catalogId: cat.id, name: cat.name, variety: `${cat.name} — reading course from FLORES-200`, corpus: true,
      script: pack.script, dir: pack.dir, bcp47: tag, tts: [tag], sr: null,
      hue: hueOf(pack.code), emblem, framework: 'cefr', translit: false, charTokens: pack.charTokens,
      review: `Built from ${pack.s.length.toLocaleString()} sentences that professional translators rendered from English Wikinews, Wikijunior and Wikivoyage for the FLORES-200 benchmark (CC BY-SA 4.0). They are mostly news and encyclopaedia style (about B1–C1); difficulty bands are automatic estimates. No beginner lessons or authored grammar yet — use the tutor, Advanced Lab and reference grammars.`,
      sources: [{ title: 'FLORES-200 (NLLB Team, Meta AI, 2022)', use: `${pack.s.length.toLocaleString()} ${cat.name}–English sentence pairs. Licence CC BY-SA 4.0; the pack is shared under the same licence.` }],
      units: unitsFor(pack, 0, 'Reading '),
      vocab: sentenceEntries(pack, 0),
      grammar: [], dialogues: [], texts: [], scenarios: [], sounds: [], verbs: [], persons: [],
      words: pack.words, packCode: pack.code,
    });
  }
  return makeCourse({
    id: cat.id, catalogId: cat.id, name: cat.name, variety: `${cat.name} — sentences from Tatoeba`, corpus: true,
    script: pack.script, dir: pack.dir, bcp47: p1 || (pack.code.startsWith('bib_') ? cat.iso : pack.code), tts: [p1, pack.code].filter(Boolean), sr: textual ? null : (p1 || null),
    hue: hueOf(pack.code), emblem, framework: textual ? 'textual' : 'cefr', translit: false, charTokens: pack.charTokens,
    review: pack.code.startsWith('bib_') ? `Built from ${pack.s.length.toLocaleString()} verses of ${pack.source.split(' via')[0]} (${pack.license}), each aligned with the Berean Standard Bible (CC0). Difficulty bands are automatic estimates.` : `${pack.code === 'cmn' ? 'Note: Tatoeba Mandarin mixes Simplified and Traditional characters as contributors wrote them. ' : ''}Built from ${pack.s.length.toLocaleString()} human-translated sentences contributed to Tatoeba (CC BY 2.0 FR). Difficulty bands are automatic estimates from sentence length and word frequency. No authored grammar lessons yet — use the tutor, Advanced Lab and reference grammars.`,
    sources: [{ title: 'Tatoeba — collaborative sentence corpus (tatoeba.org)', use: `${pack.totalPairs.toLocaleString()} ${cat.name}–English pairs available; ${pack.s.length.toLocaleString()} selected. Licence CC BY 2.0 FR; audio licences per recording.` }],
    units: unitsFor(pack, 0, 'Band '),
    vocab: sentenceEntries(pack, 0),
    grammar: [], dialogues: [], texts: [], scenarios: [], sounds: [], verbs: [], persons: [],
    words: pack.words, packCode: pack.code,
  });
}

// Core vocabulary (data/vocab/<id>.json, built by scripts/vocab/build_vocab.py): the most frequent words in the
// course’s real sentences, each with a dictionary meaning (credited per file: Wiktionary, PanLex, …) and a real example sentence. Words the authored
// course already teaches are left out, so these units extend it towards the several thousand words C1 needs.
export const VOCAB_UNIT = 25;
const vocabCache = new Map();
export async function loadVocabData(id) {
  if (!vocabCache.has(id)) vocabCache.set(id, fetcher(`data/vocab/${id}.json`).catch(() => null));
  return vocabCache.get(id);
}
// English → language dictionary (data/dict/<id>.json, scripts/vocab/build_dict.py): Wiktionary translation tables plus the
// course's core-word meanings. Loaded only when the learner searches it.
const dictCache = new Map();
export async function loadDict(id) {
  if (!dictCache.has(id)) dictCache.set(id, fetcher(`data/dict/${id}.json`).catch(() => null));
  return dictCache.get(id);
}
const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').trim();
/** English query → [{ en, rows: [[word, pos, sense, romanisation], …] }]: the exact entry first, then entries starting with it. */
export function lookupEnglish(dict, q, max = 12) {
  const k = fold(q).replace(/^(to|a|an|the)\s+/, '');
  if (!dict?.en || !k) return [];
  const keys = Object.keys(dict.en);
  const hits = [k in dict.en ? k : null, ...keys.filter(x => x !== k && x.startsWith(k)).sort((a, b) => a.length - b.length)].filter(Boolean);
  return hits.slice(0, max).map(en => ({ en, rows: dict.en[en] }));
}
/** Word in the language → the course's own entries (authored and core words), exact and accent-insensitive first. */
export function lookupTarget(course, q, max = 20) {
  const k = fold(q);
  if (!k) return [];
  const words = course.vocab.filter(v => !v.sentence);
  const exact = words.filter(v => fold(v.t) === k || fold(v.tr) === k);
  const starts = words.filter(v => !exact.includes(v) && (fold(v.t).startsWith(k) || fold(v.tr).startsWith(k)));
  return [...exact, ...starts].slice(0, max);
}
// Graded reading passages (data/texts/<id>.json, scripts/corpus/build_texts.py): consecutive FLORES-200 sentences of one
// source article with English, as course texts. Each passage joins a written unit of its level, so it becomes a
// “Reading: …” lesson with comprehension checks; without written units it is still read from Immersion.
const textsCache = new Map();
export async function loadTexts(id) {
  if (!textsCache.has(id)) textsCache.set(id, fetcher(`data/texts/${id}.json`).catch(() => null));
  return textsCache.get(id);
}
async function addTexts(courseId, catId) {
  const course = COURSES[courseId];
  if (!course || course.corpusTexts) return;
  const data = await loadTexts(catId);
  if (!data?.texts?.length) return;
  const have = new Set(course.texts.map(t => t.id));
  const byLevel = {};
  for (const u of course.units.filter(u => u.n < 100 && !u.corpus)) (byLevel[u.level] ||= []).push(u.n);
  const counter = {};
  const texts = data.texts.filter(t => !have.has(t.id)).map(t => {
    const units = byLevel[t.level] || [];
    const u = units.length ? units[(counter[t.level] = (counter[t.level] || 0) + 1) % units.length] : undefined;
    return { ...t, ...(u ? { u } : {}) };
  });
  COURSES[courseId] = extend(course, { texts, sources: [{ title: data.source, use: `${texts.length} short passages (${data.license}) with English, as reading lessons and in Immersion.` }], meta: { corpusTexts: texts.length } });
  COURSES[courseId].corpusTexts = texts.length;
}
// Pattern units (data/patterns/<id>.json, scripts/corpus/build_patterns.py): real translated sentences grouped by a
// grammatical or functional pattern, with English guidance on what to notice. Inductive practice from comprehensible
// input, labelled as such; not authored grammar explanations (the registry counts them separately).
const patternsCache = new Map();
export async function loadPatterns(id) {
  if (!patternsCache.has(id)) patternsCache.set(id, fetcher(`data/patterns/${id}.json`).catch(() => null));
  return patternsCache.get(id);
}
export function patternUnits(data, base) {
  const units = [], vocab = [];
  (data?.patterns || []).forEach((p, i) => {
    const n = base + i + 1;
    units.push({ n, level: p.level, section: p.level, part: 'Patterns', k: i + 1, size: p.rows.length, corpus: true, pattern: p.id,
      title: `Patterns ${p.level} · ${p.name}`,
      goal: `${p.about} Then practise the ${p.rows.length} sentences. (Pattern units are built from the course’s real sentences by their English cue words; the guidance is inductive, not a grammar explanation.)`,
      can: ['Notice how the pattern is marked', 'Understand each sentence', 'Rebuild, say and write it'] });
    for (const [sid, t, en, band, audio, alts, morph, src] of p.rows) {
      vocab.push({ id: `p${p.id}${sid}`, t, g: en.join('; '), pos: 'sentence', cat: `patterns ${p.level}`, u: n, lvl: p.level, sentence: true, en, audio: audio || null, alts: alts || [], tatoeba: src ? null : sid, morph: morph || null, src: src || null });
    }
  });
  return { units, vocab };
}
async function addPatterns(courseId, catId) {
  const course = COURSES[courseId];
  if (!course || course.patternUnits != null) return;
  const data = await loadPatterns(catId);
  if (!data?.patterns?.length) return;
  const base = Math.max(400, Math.ceil((Math.max(0, ...course.units.map(u => u.n)) + 1) / 100) * 100);
  const { units, vocab } = patternUnits(data, base);
  COURSES[courseId] = extend(course, { units, vocab, sources: [{ title: 'Pattern units — built from the course’s own sentence packs', use: `${units.length} units of real sentences grouped by grammatical pattern (${data.method}).` }], meta: { patternUnits: units.length } });
  COURSES[courseId].patternUnits = units.length;
}
export function vocabUnits(data, base) {
  const units = [], vocab = [];
  const rows = data?.words || [];
  for (const band of BANDS) {
    const inBand = rows.map((r, i) => [r, i]).filter(([r]) => r[3] === band);
    for (let k = 0; k * VOCAB_UNIT < inBand.length; k++) {
      const part = inBand.slice(k * VOCAB_UNIT, (k + 1) * VOCAB_UNIT);
      const n = base + units.length + 1;
      units.push({ n, level: band, section: band, part: 'Core words', k: k + 1, size: part.length, corpus: true,
        title: `Core words ${band} · ${k + 1}: ${part.slice(0, 3).map(([r]) => r[0]).join(' · ')}`,
        goal: `Learn ${part.length} of the most frequent words in real ${band}-level text (frequency band is an automatic estimate).`,
        can: ['Recognise each word and its meaning', 'Understand it in a real sentence', 'Recall and write it'] });
      for (const [[w, g, pos, b, freq, ex, exEn, lemma, tr, au], i] of part) {
        vocab.push({ id: `cw${i}`, t: w, g, pos: pos || 'word', cat: `core words ${b}`, u: n, lvl: b, freq,
          ex: ex ? [ex, exEn] : null, lemma: lemma || null, src: data.credit || 'Wiktionary (CC BY-SA)', ...(tr ? { tr } : {}), ...(au ? { audio: au } : {}) });
      }
    }
  }
  return { units, vocab };
}
async function addCoreWords(courseId, catId) {
  const course = COURSES[courseId];
  if (!course || course.coreWords) return;
  const data = await loadVocabData(catId);
  if (!data?.words?.length) return;
  const have = new Set(course.vocab.filter(v => !v.sentence).map(v => String(v.t).toLowerCase()));
  data.words = data.words.filter(r => !have.has(String(r[0]).toLowerCase()));
  const base = Math.max(300, Math.ceil((Math.max(0, ...course.units.map(u => u.n)) + 1) / 100) * 100);
  const { units, vocab } = vocabUnits(data, base);
  COURSES[courseId] = extend(course, { units, vocab, sources: [{ title: `Core vocabulary — ${data.credit || 'English Wiktionary via kaikki.org'}`, use: `${vocab.length.toLocaleString()} frequent words. ${data.source || 'Meanings from English Wiktionary'}. Licences: ${data.license || 'CC BY-SA 4.0 / GFDL'}.` }], meta: { coreWords: vocab.length } });
  COURSES[courseId].coreWords = vocab.length;
  COURSES[courseId].dictId = catId;   // data/dict/<catId>.json: the English → language dictionary
}

/** Which pack (if any) belongs to a course or catalogue id. */
export function packFor(id) {
  const cat = byId[id] || CATALOG.find(l => l.course === id);
  return cat?.pack || EXTRA_PACKS[cat?.id] ? { cat, code: cat.pack || null } : null;
}

const loaded = new Set();
/** Make sure the course for `id` (catalogue or course id) exists, loading its pack if needed. */
export async function ensureCourse(id) {
  const pf = packFor(id);
  if (!pf) {
    const cat = byId[id] || CATALOG.find(l => l.course === id);
    const courseId = cat?.course || cat?.id || id;
    if (cat && !loaded.has(cat.id) && COURSES[courseId]) { loaded.add(cat.id); await addCoreWords(courseId, cat.id); await addTexts(courseId, cat.id); await addPatterns(courseId, cat.id); }
    return COURSES[courseId] || null;
  }
  if (loaded.has(pf.cat.id)) return COURSES[pf.cat.course || id] || null;
  const pack = pf.code ? await loadPackData(pf.code) : null;
  const courseId = pf.cat.course || pf.cat.id;
  if (!pack) { /* authored course with scripture packs only */ }
  else if (COURSES[courseId] && !COURSES[courseId].corpus) {
    // Authored course: continue into real-sentence bands after the authored units.
    COURSES[courseId] = extend(COURSES[courseId], { units: unitsFor(pack, 100, 'Real sentences '), vocab: sentenceEntries(pack, 100), sources: [{ title: pack.source || 'Tatoeba — collaborative sentence corpus (tatoeba.org)', use: `${pack.s.length.toLocaleString()} graded real sentences (${pack.license || 'CC BY 2.0 FR'}) continue the course after the authored units.` }], meta: { packCode: pack.code, words: pack.words } });
  } else {
    COURSES[courseId] = buildCorpusCourse(pf.cat, pack);
  }
  for (const extra of EXTRA_PACKS[pf.cat.id] || []) {
    try {
      const xp = await loadPackData(extra);
      const after = Math.max(200, Math.ceil((Math.max(...COURSES[courseId].units.map(u => u.n)) + 1) / 100) * 100);
      COURSES[courseId] = extend(COURSES[courseId], { units: unitsFor(xp, after, `${xp.part || 'Scripture readings'} `), vocab: sentenceEntries(xp, after), sources: [{ title: xp.source, use: xp.note || `${xp.s.length.toLocaleString()} verses (${xp.license}), aligned with English.` }] });
    } catch (e) { console.warn('extra pack failed', extra, e); }
  }
  await addCoreWords(courseId, pf.cat.id);
  await addTexts(courseId, pf.cat.id);
  await addPatterns(courseId, pf.cat.id);
  loaded.add(pf.cat.id);
  return COURSES[courseId];
}

export async function ensureCourses(ids) {
  await Promise.all([...new Set(ids)].filter(Boolean).map(id => ensureCourse(id).catch(e => console.warn('pack load failed', id, e))));
}
