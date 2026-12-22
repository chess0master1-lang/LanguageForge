// Tatoeba sentence packs → courses. Packs are fetched on demand (and cached by the service worker
// for offline use), so the app stays small while every pack language is fully studiable.
import { wordForms } from '../core/forms.js';
import { dataFetch } from '../core/gunzip.js';
import { makeCourse } from './courses/_make.js';
import { COURSES, extend, loadCourse } from './courses/registry.js';
import { PAIRS } from './comparisons.js';
import { cultureUnits } from './culture.js';
import { talkUnits } from '../core/talk.js';
import { prosodyUnits } from './prosody.js';
import { packByCode } from './pack-index.js';
import { CATALOG, byId, EXTRA_PACKS } from './catalog.js';
import { wordKey } from '../core/forms.js';

export const BANDS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const BAND_TITLE = {
  A1: 'Short, high-frequency sentences', A2: 'Everyday sentences', B1: 'Longer sentences, wider vocabulary',
  B2: 'Complex sentences, less common words', C1: 'Long and demanding sentences',
};
const TEXTUAL = new Set(['lat', 'grc', 'hbo', 'ang', 'got', 'non', 'lzh', 'san', 'enm', 'orv', 'ota', 'chu', 'pli']);
const hueOf = code => [...code].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);

let fetcher = async path => { const r = await dataFetch(path); if (!r.ok) throw Object.assign(new Error(`Could not load ${path} (${r.status})`), { status: r.status }); return r.json(); };
/** Files that could not be reached (no connection), as opposed to files that do not exist. They are asked for again next time. */
export const unreachable = new Set();
function optional(cache, key, path) {
  if (!cache.has(key)) cache.set(key, fetcher(path).then(d => { unreachable.delete(path); return d; }, e => { if (e?.status !== 404) { cache.delete(key); unreachable.add(path); } return null; }));
  return cache.get(key);
}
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
/** Sentences of a band held back for examinations: a tenth (at least 20) of a large band, a fifth of a small one, none when the band is tiny. */
export const reserveCount = n => (n >= 80 ? Math.max(20, Math.floor(n * 0.1)) : n >= 20 ? Math.floor(n * 0.2) : 0);
/** Recorded sentences a band should hold back for the listening examination: max(4, a tenth of its recorded rows), never more than a quarter of them. */
export const listenReserveTarget = nAudio => Math.min(Math.max(4, Math.floor(nAudio * 0.1)), Math.floor(nAudio / 4));
/** Pack of native recordings without CEFR-graded text (FLEURS listening; OpenSLR and Common Voice dictation): 'fleurs', 'openslr', 'commonvoice' or null. */
export const nativeAudioSrc = pack => { const src = packByCode[pack.code]?.src; return src === 'fleurs' || src === 'openslr' || src === 'commonvoice' ? src : null; };
/** Recorded sentences a band holds back so that listening can be shown there: two papers of new recordings, twelve questions in all (js/core/proof.js).
 * B1 does with eleven or ten, since its papers add one or two questions on recorded passages. Only where that is at most 40 % of the band's recordings; otherwise nothing more is taken from the lessons. */
export const proofReserveTarget = (nAudio, band) => { const most = Math.floor(nAudio * 0.4); return band === 'B1' ? (most >= 10 ? Math.min(most, 11) : 0) : most >= 12 ? 12 : 0; };
/** FLEURS clips are examined at B2 and C1 only: ten for each, beside the recorded passages, at most 35 % of the pack. */
export const fleursReserveTarget = n => Math.max(Math.floor(n / 6), Math.min(20, Math.floor(n * 0.35)));
const sample = (arr, k) => { const out = []; if (k <= 0 || !arr.length) return out; const step = arr.length / k; for (let i = 0; i < k && i < arr.length; i++) out.push(arr[Math.floor(i * step + step / 2)]); return out; };   // systematic sample across the (difficulty-ordered) list
/** Difficulty of a row inside its band: the rarest word decides, with a small penalty for length. */
export const rowEase = (r, rank, charTokens) => { const ts = tokensOf(r[1], charTokens); const mx = ts.reduce((m, t) => Math.max(m, rank.get(t) ?? 1e5), 0); return Math.log(1 + mx) + 0.15 * ts.length; };
export function chunkPack(pack) {
  if (chunkCache.has(pack)) return chunkCache.get(pack);
  const rank = new Map((pack.words || []).map((w, i) => [w[0], i]));
  // Within a band, sentences made only of frequent words come first (the rarest word decides), with a small
  // penalty for length, so learners meet the most useful words early and few new words per sentence.
  // Rows removed from a pack (scripts/tatoeba/clean_abusive.py) leave a placeholder [index, id, band, ease, recorded?]: units
  // and reserves are cut as if the row were there, then it is left out, so no other sentence moves between lessons and exams.
  const gone = new Map((pack.gone || []).map(([i, id, band, e, audio]) => [i, [[id, '', [], band, audio ? [] : null], e]])), ghosts = new Map([...gone.values()]);
  const live = [...pack.s]; for (const i of [...gone.keys()].sort((a, b) => a - b)) live.splice(i, 0, gone.get(i)[0]);
  // A sentence corrected later keeps the ease it had before (pack.ease, scripts/tatoeba/pin_ease.mjs), for the same reason.
  const order = live.map((r, i) => [r, i, ghosts.get(r) ?? pack.ease?.[r[0]] ?? rowEase(r, rank, pack.charTokens)]).sort((a, b) => BANDS.indexOf(a[0][3]) - BANDS.indexOf(b[0][3]) || a[2] - b[2] || a[1] - b[1]).map(x => x[0]);
  const seen = new Set();
  const chunks = [];
  chunks.goneReserved = {};
  chunks.reserved = [];   // held back from every lesson: the examinations draw from these first (docs/MISSION.md)
  const native = nativeAudioSrc(pack);
  // Pass 1: the original reserve per band (unchanged, so existing reserved sentences and units stay as they were).
  const bands = BANDS.map(band => {
    const all = order.filter(r => r[3] === band);
    const nres = reserveCount(all.length);
    const step = nres ? all.length / nres : 0;
    const keep = new Set(); for (let i = 0; i < nres; i++) keep.add(Math.floor(i * step + step / 2));   // systematic sample across the difficulty range
    return { band, all, kept: all.filter((r, i) => keep.has(i)), rows: all.filter((r, i) => !keep.has(i)), extra: new Set() };
  });
  // Pass 2: listening examinations need real recordings. Rows added here leave their unit (the unit keeps its number).
  if (!native) {
    for (const b of bands) {
      const nAudio = b.all.filter(r => r[4]).length;
      const have = b.kept.filter(r => r[4]).length, want = listenReserveTarget(nAudio);
      if (have < want) for (const r of sample(b.rows.filter(r => r[4]), want - have)) b.extra.add(r);
    }
  } else {
    // FLEURS and OpenSLR clips: a deterministic sixth of the pack is reserved for examinations, never shown in lessons.
    let quota = Math.floor(live.length / 6) - bands.reduce((s, b) => s + b.kept.length, 0);
    // Bands of 20 or more clips keep a fifth in pass 1; a FLEURS pack returns what exceeds its sixth to the lessons, largest band first.
    for (; native === 'fleurs' && quota < 0; quota++) {
      const b = [...bands].sort((x, y) => y.kept.length - x.kept.length)[0], back = b.kept.pop();
      b.rows = b.all.filter(r => r === back || b.rows.includes(r));
    }
    if (native === 'openslr' || native === 'commonvoice') {
      // Dictation clips keep their estimated band; give as many bands as possible the four recordings a paper needs
      // (largest bands first, at most a quarter of a band) before spreading the rest.
      for (const b of [...bands].sort((x, y) => y.all.length - x.all.length || BANDS.indexOf(y.band) - BANDS.indexOf(x.band))) {
        const add = Math.max(0, Math.min(4 - b.kept.length, quota, Math.floor(b.all.length / 4) - b.kept.length));
        for (const r of sample(b.rows, add)) b.extra.add(r);
        quota -= add;
      }
    }
    const rest = bands.flatMap(b => b.rows.filter(r => !b.extra.has(r)).map(r => [r, b]));
    for (const [r, b] of sample(rest, Math.max(0, quota))) b.extra.add(r);
  }
  for (const b of bands) b.early = new Set(b.extra);
  // Pass 3: enough recordings for a second paper on new questions. It only adds, so nothing held back before returns to a lesson.
  if (native === 'fleurs') {
    const rest = bands.flatMap(b => b.rows.filter(r => !b.extra.has(r)).map(r => [r, b]));
    for (const [r, b] of sample(rest, fleursReserveTarget(live.length) - (live.length - rest.length))) b.extra.add(r);
  } else for (const b of bands) {
    const open = r => r[4] && !ghosts.has(r), held = [...b.kept, ...b.extra].filter(open).length, want = proofReserveTarget(b.all.filter(open).length, b.band);
    for (const r of sample(b.rows.filter(r => open(r) && !b.extra.has(r)), want - held)) b.extra.add(r);
  }
  // FLEURS sentences are FLORES-200 sentences from English Wikinews, Wikijunior and Wikivoyage read aloud by native
  // speakers: encyclopaedic, not graded learner material. Their reserved clips are therefore placed only at B2 or C1,
  // split by length (the shorter half B2, the longer half C1); exam.js says so in its note. An estimate, not a grading.
  const fleursBand = new Map();
  if (native === 'fleurs') {
    const res = bands.flatMap(b => [...b.kept, ...b.extra]).sort((x, y) => [...x[1]].length - [...y[1]].length || x[0] - y[0]);
    res.forEach((r, i) => fleursBand.set(r, i < Math.floor(res.length / 2) ? 'B2' : 'C1'));
  }
  for (const { band, kept, rows, extra, early } of bands) {
    chunks.reserved.push(...[...kept, ...rows.filter(r => extra.has(r))].filter(r => !ghosts.has(r)).map(r => [r, fleursBand.get(r) || band]));
    chunks.goneReserved[band] = [...kept, ...extra].filter(r => ghosts.has(r)).length;   // removed rows that had been held back
    const parts = [];
    for (let i = 0; i < rows.length; i += UNIT_SIZE) parts.push(rows.slice(i, i + UNIT_SIZE));
    if (parts.length > 1 && parts[parts.length - 1].length < MIN_UNIT) parts[parts.length - 2].push(...parts.pop());
    // units are cut as before and then lose their newly reserved rows, so unit numbers and contents stay stable
    const place = new Map();   // rows of pass 3 left units that learners already had: the others keep their place, and so their lesson
    for (let k = 0; k < parts.length; k++) {
      const had = parts[k].filter(r => !early.has(r) && !ghosts.has(r));
      parts[k] = had.filter(r => !extra.has(r)); if (parts[k].length < had.length) had.forEach((r, i) => place.set(r, i));
    }
    for (let k = parts.length - 1; k >= 0; k--) if (!parts[k].length) parts.splice(k, 1);
    parts.forEach((part, k) => {
      const toks = new Set(part.flatMap(r => tokensOf(r[1], pack.charTokens)));
      const fresh = [...toks].filter(t => !seen.has(t) && rank.has(t) && t.length > (pack.charTokens ? 0 : 1)).sort((a, b) => rank.get(a) - rank.get(b)).slice(0, 3);
      // Words each sentence brings in for the first time in the course (shown as “New” when it is introduced).
      const newIn = part.map(r => { const out = []; for (const t of tokensOf(r[1], pack.charTokens)) if (!seen.has(t) && !out.includes(t)) { out.push(t); seen.add(t); } return out.filter(t => t.length > (pack.charTokens ? 0 : 1)).slice(0, 6); });
      chunks.push({ band, k: k + 1, rows: part, keywords: fresh, newIn, at: part.map(r => place.get(r)) });
    });
  }
  chunkCache.set(pack, chunks);
  return chunks;
}

/** Convert pack rows into vocabulary-like “sentence entries” the whole engine understands. */
export function sentenceEntries(pack, unitBase = 0) {
  const chunks = chunkPack(pack);
  const entry = ([sid, t, en, band, audio, alts, morph, src]) => ({ id: `s${sid}`, t, g: en.join('; '), pos: 'sentence', cat: `sentences ${band}`, lvl: band, sentence: true, en, audio: audio || null, alts: alts || [], tatoeba: src ? null : sid, morph: morph || null, src: src || null });
  return [
    ...chunks.flatMap((c, i) => c.rows.map((r, j) => ({ ...entry(r), u: unitBase + i + 1, ...(c.at[j] != null ? { at: c.at[j] } : {}), nw: c.newIn[j]?.length ? c.newIn[j] : null }))),
    // reserved sentences belong to no unit (u: -1): never shown in a lesson, drawn by the level examinations
    // (a FLEURS clip carries the examination band chunkPack gave it, B2 or C1 by length, and says so in `bandBy`)
    ...chunks.reserved.map(([r, band]) => ({ ...entry(r), ...(band !== r[3] ? { lvl: band, cat: `sentences ${band}` } : {}), ...(nativeAudioSrc(pack) === 'fleurs' ? { bandBy: 'length' } : {}), u: -1, reserved: true })),
  ];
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
  return optional(dictCache, id, `data/dict/${id}.json`);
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
/** Word in the language → [{ en, pos, sense, rom }] from the same dictionary, by exact spelling (capitals and dictionary marks aside). */
const reverseCache = new WeakMap();
export function lookupReverse(dict, word, max = 8) {
  if (!dict?.en || !word) return [];
  const key = s => wordKey(dict.id, s);
  let m = reverseCache.get(dict);
  if (!m) {
    m = new Map();
    for (const [en, rows] of Object.entries(dict.en)) for (const [w, pos, sense, rom] of rows) { const k = key(w); if (!m.has(k)) m.set(k, []); m.get(k).push({ en, pos: pos || '', sense: sense || '', rom: rom || '' }); }
    reverseCache.set(dict, m);
  }
  return (m.get(key(word)) || []).slice(0, max);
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
  // whole stories (data/stories/<id>.json, scripts/corpus/build_readers.py) follow the passages, so earlier reading lessons keep their place
  const [flo, tales] = await Promise.all([loadTexts(catId), loadGenerated('stories', catId)]);
  const data = { ...flo, texts: [...(flo?.texts || []), ...(tales?.texts || [])] };
  if (!data.texts.length) return;
  const have = new Set(course.texts.map(t => t.id));
  const byLevel = {};
  for (const u of course.units.filter(u => u.n < 100 && !u.corpus)) (byLevel[u.level] ||= []).push(u.n);
  const counter = {};
  const texts = data.texts.filter(t => !have.has(t.id)).map(t => {
    const units = byLevel[t.level] || [];
    const u = units.length ? units[(counter[t.level] = (counter[t.level] || 0) + 1) % units.length] : undefined;
    return { ...t, ...(u ? { u } : {}) };
  });
  COURSES[courseId] = extend(course, { texts, sources: [...(flo?.texts?.length ? [{ title: flo.source, use: `${flo.texts.length} short passages (${flo.license}) with English, as reading lessons and in Immersion.` }] : []), ...(tales ? [{ title: 'African Storybook and Global African Storybook Project', use: `${tales.n} whole stories (CC BY) with English page by page; author and translator named on each.` }] : [])], meta: { corpusTexts: texts.length } });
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
// Instructional layer for generated units: an explanation lesson built from the unit's own data and the language's
// verified typological facts (WALS/Grambank profile), taught before the practice lessons.
const FACTS_FOR = { neg: ['Negation', 'Negative and verb'], yesno: ['Yes/no questions'], wh: ['Question words'], have: ['Having', 'Possessor and noun'], past: ['Past tense', 'Tense/aspect affixes'], future: ['Future tense'], passive: ['Passive'], relative: ['Relative clause and noun'], place: ['Prepositions or postpositions'], please: ['Imperative', 'Prohibitive'], want: ['Basic word order'], habit: ['Basic word order'], compare: ['Adjective and noun'], perfect: ['Past tense', 'Perfective / imperfective'], time: ['Basic word order'], report: ['Basic word order'], cond: ['Basic word order'] };
const factLines = (facts, labels) => (facts || []).filter(f => f.src === 'WALS' && labels.includes(f.feature)).map(f => `**${f.feature}** in this language (WALS): ${f.value}. ${f.why || ''}`.trim());
export function patternIntro(course, p, n, facts, part = 'Patterns') {
  const rows = p.rows.slice(0, 3);
  const body = [p.about, ...factLines(facts, FACTS_FOR[p.id] || ['Basic word order']),
    part === 'Everyday' ? 'These are things people actually say; learn them as whole phrases first, then notice which words change (times, places, things).' : 'Read each example against its English and find the word, ending or word order that carries the pattern; then practise the whole set in the lessons that follow.'];
  return { id: `${part.toLowerCase()}-intro-${p.id}-${n}`, u: n, level: p.level, intro: true, title: `${part === 'Everyday' ? 'Situation' : 'Pattern'}: ${p.name}`, summary: p.about.split('. ')[0] + '.', body, examples: rows.map(r => [r[1], r[2][0]]),
    drills: rows.slice(0, 2).map(r => ({ p: `Say it in ${course.name}: ${r[2][0]}`, a: [r[1], ...(r[5] || [])], x: r[1] })) };
}
export function topicIntro(course, topic, n, facts) {
  const t = { ...topic, words: topic.words.filter(w => !w.x) };
  const nouns = t.words.filter(w => /noun/.test(w.pos || '')).length, verbs = t.words.filter(w => /verb/.test(w.pos || '')).length;
  const labels = verbs > nouns ? ['Person marking on the verb', 'Pronoun subjects', 'Tense/aspect affixes'] : ['Grammatical genders', 'Plural marking', 'Definite article', 'Indefinite article'];
  const ex = t.words.filter(w => w.ex).slice(0, 3);
  const body = [`${t.words.length} words for ${t.title.toLowerCase()}: ${t.words.slice(0, 8).map(w => `${w.t} (${w.g})`).join(', ')}…`, ...factLines(facts, labels),
    ex.length ? 'The examples below are real sentences that use these words; find the word in each before you practise.' : 'Learn the words first; the sentence units of this level show them in use.'];
  return { id: `topics-intro-${t.id}-${n}`, u: n, level: t.level, intro: true, title: `Words: ${t.title}`, summary: `${t.words.length} words for ${t.title.toLowerCase()}, with how this language treats ${verbs > nouns ? 'verbs' : 'nouns'}.`, body, examples: ex.map(w => [w.ex[0], w.ex[1]]),
    drills: t.words.slice(0, 3).map(w => ({ p: `${w.g} → ${course.name}?`, a: [w.t], x: `${w.t}: ${w.g}` })) };
}
// Languages Belebele does not cover (scripts/listening/flores_passages.py, own: true): the same FLORES passages, with the questions translated for the course.
const qsBy = own => own ? 'Belebele questions, Meta AI, translated for this course with model assistance and awaiting native-speaker review' : 'Belebele questions';
export function comprehensionIntro(course, level, chunk, n) {
  const first = chunk[0].text.split(/(?<=[.!?。！？])\s+/)[0] || chunk[0].text.slice(0, 120);
  const body = [`${chunk.length} passages at about ${level} (${chunk.map(t => t.title).join('; ')}), each followed by questions written in ${course.name} with four options.`,
    'Read the whole passage once without stopping; then read the question and find the sentence it refers to; reject options that contradict the passage before choosing. Nothing is translated: this is how a reading examination works.',
    chunk[0].own ? `Source: FLORES-200 passages from Wikinews, Wikijunior and Wikivoyage (CC BY-SA 4.0); ${qsBy(true)} (CC BY-SA 4.0).` : 'Source: Belebele (Meta AI, CC BY-SA 4.0), built on FLORES-200 passages from Wikinews, Wikijunior and Wikivoyage.'];
  return { id: `comprehension-intro-${n}`, u: n, level, intro: true, title: `Reading strategy: ${chunk[0].title}`, summary: `How to work through ${chunk.length} ${level} passages and their questions.`, body, examples: [[first, '']], drills: [] };
}
export function listeningIntro(course, level, chunk, n) {
  const body = [`${chunk.length} recorded passages at about ${level} (${chunk.map(t => t.title).join('; ')}), each read sentence by sentence by native speakers of ${course.name}, followed by questions written in ${course.name} with four options.`,
    'Listen to the whole passage once for the gist: who or what it is about and what happens. Then read the question and listen again for the part it refers to; use “Slower” if you need it. Some questions ask what the passage implies rather than what it states.',
    'The transcript is shown only after you answer, so you can check what you missed. Readers change between sentences, as in the recordings themselves.',
    chunk[0].own ? `Sources: FLEURS recordings (Google, CC BY 4.0) of FLORES-200 passages; ${qsBy(true)} (CC BY-SA 4.0).` : 'Sources: FLEURS recordings (Google, CC BY 4.0) of Belebele passages and questions (Meta AI, CC BY-SA 4.0).'];
  return { id: `listening-intro-${n}`, u: n, level, intro: true, title: `Listening strategy: ${chunk[0].title}`, summary: `How to work through ${chunk.length} ${level} recorded passages and their questions.`, body, examples: [], drills: [] };
}
export function patternUnits(data, base, part = 'Patterns') {
  const units = [], vocab = [];
  (data?.patterns || []).forEach((p, i) => {
    const n = base + i + 1;
    units.push({ n, level: p.level, section: p.level, part, k: i + 1, size: p.rows.length, corpus: true, generated: true, pattern: p.id,
      title: `${part} ${p.level} · ${p.name}`,
      goal: `${p.about} Then practise the ${p.rows.length} sentences. (Pattern units are built from the course’s real sentences by their English cue words; the guidance is inductive, not a grammar explanation.)`,
      can: ['Notice how the pattern is marked', 'Understand each sentence', 'Rebuild, say and write it'] });
    for (const [sid, t, en, band, audio, alts, morph, src] of p.rows) {
      vocab.push({ id: `p${p.id}${sid}`, t, g: en.join('; '), pos: 'sentence', cat: `${part.toLowerCase()} ${p.level}`, u: n, lvl: p.level, sentence: true, en, audio: audio || null, alts: alts || [], tatoeba: src ? null : sid, morph: morph || null, src: src || null });
    }
  });
  return { units, vocab };
}
async function addPatterns(courseId, catId) {
  const course = COURSES[courseId];
  if (!course || course.patternUnits != null) return;
  const [data, profile] = await Promise.all([loadPatterns(catId), loadGenerated('profile', catId)]);
  if (!data?.patterns?.length) return;
  const base = Math.max(400, Math.ceil((Math.max(0, ...course.units.map(u => u.n)) + 1) / 100) * 100);
  const { units, vocab } = patternUnits(data, base);
  const grammar = data.patterns.map((p, i) => patternIntro(course, p, units[i].n, profile?.facts));
  COURSES[courseId] = extend(course, { units, vocab, grammar, sources: [{ title: 'Pattern units — built from the course’s own sentence packs', use: `${units.length} units of real sentences grouped by grammatical pattern (${data.method}).` }], meta: { patternUnits: units.length } });
  COURSES[courseId].patternUnits = units.length;
}
// Generated units built from verified data by scripts/curriculum/* (docs/MISSION.md §1): topic vocabulary
// (data/topics/<id>.json, from the course dictionary) and a “How <language> works” profile unit (data/profile/<id>.json,
// WALS + Grambank, CC BY 4.0). Labelled as generated; the registry counts them apart from authored lessons.
const genCache = new Map();
export async function loadGenerated(kind, id) {
  return optional(genCache, `${kind}/${id}`, `data/${kind}/${id}.json`);
}
export function topicUnits(data, base) {
  const units = [], vocab = []; let at = 0;   // `x`: a wrong word taken out, `r`: replaced (scripts/curriculum/fix_topics.mjs); the others keep their numbers
  (data?.units || []).forEach((t, i) => {
    let place = 0;   // the lesson a word belongs to must not change when another word is taken out
    const n = base + i + 1;
    units.push({ n, level: t.level, section: t.level, part: 'Topics', k: i + 1, size: t.words.filter(w => !w.x).length, corpus: true, generated: true, topic: t.id,
      title: `Topics ${t.level} · ${t.title}`, goal: `Learn ${t.words.filter(w => !w.x).length} words for “${t.title.toLowerCase()}”. (Built from the course dictionary — Wiktionary translation tables and core-word meanings — with real example sentences where the sentence packs have one.)`,
      can: ['Recognise each word', 'Recall and write it', 'Use it in a sentence'] });
    for (const w of t.words) if (w.x) { at++; place++; } else vocab.push({ at: place++, id: `tp${t.id}${at++}${w.r ? 'r' : ''}`, t: w.t, g: w.g, pos: w.pos || 'word', cat: `topics ${t.level}`, u: n, lvl: t.level, ex: w.ex || null, src: 'Wiktionary (CC BY-SA)', ...(w.tr ? { tr: w.tr } : {}) });
  });
  return { units, vocab };
}
export function profileUnit(data, course, n) {
  if (!data?.facts?.length) return null;
  const sample = course.vocab.find(v => v.sentence && v.en?.[0] && v.t.length < 60);
  const body = data.facts.filter(f => f.src === 'WALS').map(f => `**${f.feature}**: ${f.value}. ${f.why}`);
  const gb = data.facts.filter(f => f.src === 'Grambank').map(f => `${f.feature} — ${f.value}`);
  if (gb.length) body.push('Grambank also records: ' + gb.join('; ') + '.');
  body.push(`Source: ${data.source} (${data.license}); values are quoted as the databases code them for ${data.name}, which may describe one variety.`);
  const unit = { n, level: 'A1', section: 'A1', part: 'Profile', k: 1, size: data.facts.length, corpus: true, generated: true, profile: true,
    title: `How ${course.name} works`, goal: `Before the first lesson: the ${data.facts.length} facts about ${course.name}’s word order, nouns, verbs and sounds that linguists have recorded, so that nothing in the course comes as a surprise.`,
    can: ['Say what the basic word order is', 'Know whether nouns have gender, case and plural marking', 'Know how tense, negation and questions are marked'] };
  const grammar = { id: `${course.id}-profile`, u: n, level: 'A1', title: `How ${course.name} works`, summary: `${data.facts.length} typological facts from WALS and Grambank (CC BY 4.0).`, body,
    examples: sample ? [[sample.t, sample.en[0]]] : [], drills: [...data.facts.filter(f => f.src === 'WALS'), ...data.facts.filter(f => f.src === 'Grambank')].slice(0, 6).map(f => ({ p: f.src === 'WALS' ? `${course.name}: ${f.feature.toLowerCase()}?` : `${course.name}: ${f.feature} (yes/no)`, a: [f.value], x: f.why || f.ref })) };
  return { unit, grammar };
}
export function paradigmUnits(data, base, course = data?.id) {
  const units = [], grammar = [];
  (data?.units || []).forEach((p, i) => {
    const n = base + i + 1;
    const posName = { verb: 'verbs', noun: 'nouns', adj: 'adjectives', pron: 'pronouns', det: 'determiners' }[p.pos] || p.pos;
    units.push({ n, level: p.level, section: p.level, part: 'Forms', k: i + 1, size: p.words.length, corpus: true, generated: true, paradigm: p.id,
      title: `Forms ${p.level} · ${posName} ${p.id.replace(/\D/g, '')}: ${p.words.slice(0, 3).map(w => w.w).join(' · ')}`,
      goal: `The inflection tables of ${p.words.length} frequent ${posName}, as English Wiktionary records them, with drills that ask for a form from its description.`,
      can: ['Read an inflection table', 'Produce a form from its description', 'Recognise forms in real sentences'] });
    for (const w of p.words) {
      const f = wordForms(course, p.pos, w); if (!f?.forms.length) continue;
      grammar.push({ id: `forms-${p.id}-${w.w}`, u: n, level: p.level, title: `${w.w}${w.ipa ? ` /${w.ipa.replace(/^\/|\/$/g, '')}/` : ''} — forms`, summary: `${f.forms.length} recorded forms of ${w.w} (${p.pos}).`,
        body: [f.forms.map(([lab, fs]) => `**${lab}**: ${fs.join(' / ')}`).join('; ') + '.', 'Source: English Wiktionary (CC BY-SA 4.0 / GFDL), via kaikki.org. Variants are separated by “/”; stress marks that only dictionaries print are not needed in your answers.'],
        examples: [], drills: f.drills });
    }
  });
  return { units, grammar };
}
export function soundUnits(data, base) {
  const units = [], grammar = [];
  (data?.units || []).forEach((p, i) => {
    const n = base + i + 1;
    units.push({ n, level: p.level, section: p.level, part: 'Sounds', k: i + 1, size: p.words.length, corpus: true, generated: true, sounds: p.id,
      title: `Sounds ${p.level} · ${p.words.slice(0, 3).map(w => w.w).join(' · ')}`,
      goal: `How ${p.words.length} of the most frequent words are pronounced, in IPA as English Wiktionary records them; read a transcription and give the word.`,
      can: ['Read an IPA transcription', 'Hear the difference between similar sounds', 'Say frequent words accurately'] });
    grammar.push({ id: `sounds-${p.id}`, u: n, level: p.level, title: `Pronunciation: ${p.words.slice(0, 3).map(w => w.w).join(', ')} …`, summary: `IPA for ${p.words.length} frequent words (English Wiktionary, CC BY-SA 4.0 / GFDL).`,
      body: [p.words.map(w => `**${w.w}** ${w.ipa.map(([i, t]) => `${i}${t.length ? ` (${t.join(', ')})` : ''}`).join(', ')} — ${w.g}`).join('; '), 'Transcriptions are shown as recorded; where two are given they are regional or standard/colloquial variants.'],
      examples: [], drills: p.words.slice(0, 8).map(w => ({ p: `${w.ipa[0][0]} → which word?`, a: [w.w], x: `${w.w}: ${w.g}` })) });
  });
  return { units, grammar };
}
async function addGenerated(courseId, catId) {
  const course = COURSES[courseId];
  if (!course || course.generated) return;
  const [topics, profile, paradigms, sounds, belebele, everyday] = await Promise.all([loadGenerated('topics', catId), loadGenerated('profile', catId), loadGenerated('paradigms', catId), loadGenerated('pronunciation', catId), loadGenerated('belebele', catId), loadGenerated('everyday', catId)]);
  let base = Math.max(500, Math.ceil((Math.max(0, ...course.units.map(u => u.n)) + 1) / 100) * 100);
  const add = { units: [], vocab: [], grammar: [], sources: [] };
  if (everyday?.patterns?.length) {   // MASSIVE (CC BY 4.0): everyday requests by situation, with English
    const { units, vocab } = patternUnits(everyday, base, 'Everyday');
    add.units.push(...units); add.vocab.push(...vocab); add.grammar.push(...everyday.patterns.map((p, i) => patternIntro(course, p, units[i].n, profile?.facts, 'Everyday'))); base += units.length;
    add.sources.push({ title: 'Everyday requests — MASSIVE (Amazon, 2022)', use: `${units.length} situations, ${vocab.length} localised utterances with English (${everyday.license}).` });
  }
  if (topics?.units?.length) {
    const { units, vocab } = topicUnits(topics, base);
    add.units.push(...units); add.vocab.push(...vocab); add.grammar.push(...topics.units.map((t, i) => topicIntro(course, t, units[i].n, profile?.facts))); base += units.length;
    add.sources.push({ title: 'Topic vocabulary — built from the course dictionary', use: `${units.length} topic units, ${vocab.length} words. ${topics.source}.` });
  }
  if (paradigms?.units?.length) {
    const { units, grammar } = paradigmUnits(paradigms, base);
    add.units.push(...units); add.grammar.push(...grammar); base += units.length;
    add.sources.push({ title: 'Inflection tables — English Wiktionary via kaikki.org', use: `${units.length} “Forms” units, ${grammar.length} words with their recorded forms and drills (${paradigms.license}).` });
  }
  if (sounds?.units?.length) {
    const { units, grammar } = soundUnits(sounds, base);
    add.units.push(...units); add.grammar.push(...grammar); base += units.length;
    add.sources.push({ title: 'Pronunciation — English Wiktionary IPA via kaikki.org', use: `${units.length} “Sounds” units (${sounds.license}).` });
  }
  { const pr = prosodyUnits(await loadGenerated('prosody', catId), base, course); if (pr.units.length) { add.units.push(...pr.units); add.grammar.push(...pr.grammar); add.vocab.push(...pr.vocab); base += pr.units.length; add.sources.push({ title: 'Pronunciation A2–C1 — stress, intonation, shadowing (data/prosody)', use: `${pr.units.length} “Pronunciation” units: stress computed from English Wiktionary IPA (CC BY-SA 4.0 / GFDL), WALS (CC BY 4.0), Tatoeba recordings.` }); } }
  const withheld = new Set((await loadGenerated('holdback', catId))?.passages || []);   // reading passages that contain an examination sentence
  const comp = [], left = [];
  let cn = 0;   // comprehension units numbered after the units added above
  // recorded passages (scripts/listening/build_passages.py) are taken from the end of each level's list and become
  // listening comprehension; the reading units, cut from the start, keep their numbers and contents
  const heard = belebele?.passages?.length ? (await loadGenerated('belebele-audio', catId))?.passages || {} : {};
  if (belebele?.passages?.length) {
    const byLevel = {}, byLevelL = {};
    for (const t of belebele.passages) (heard[t.id] ? (byLevelL[t.level] ||= []) : (byLevel[t.level] ||= [])).push(heard[t.id] ? { ...t, audio: heard[t.id].audio, secs: heard[t.id].secs } : t);
    for (const level of ['B1', 'B2', 'C1']) {
      const all = byLevel[level] || [];
      // every sixth passage (at least two when there are six or more) is reserved for the level examination
      const nres = all.length >= 6 ? Math.max(2, Math.floor(all.length / 6)) : 0;
      const ps = []; let taken = 0;
      all.forEach((t, i) => { if (taken < nres && i % 6 === 5) { comp.push({ ...t, u: -1, reserved: true }); taken++; } else ps.push(t); });
      for (let k = 0; k < ps.length; k += 3) {
        const n = base + (++cn);
        const three = ps.slice(k, k + 3).map((t, i) => ({ ...t, nth: i + 1 })), chunk = three.filter(t => !withheld.has(t.id));   // a passage keeps its lesson number
        for (const t of three) if (withheld.has(t.id)) left.push({ u: n, text: t.text });
        if (!chunk.length) continue;
        add.units.push({ n, level, section: level, part: 'Comprehension', k: k / 3 + 1, size: chunk.reduce((s, t) => s + t.qs.length, 0), corpus: true, generated: true,
          title: `Comprehension ${level} · ${chunk[0].title}`, goal: `Read ${chunk.length} passages in ${course.name} and answer ${chunk.reduce((s, t) => s + t.qs.length, 0)} multiple-choice questions written in ${course.name} (${chunk[0].own ? qsBy(true) : 'Belebele'}, CC BY-SA 4.0).`,
          can: ['Understand a short passage without translation', 'Find the detail a question asks for', 'Reject distractors'] });
        for (const t of chunk) comp.push({ ...t, u: n });
        add.grammar.push(comprehensionIntro(course, level, chunk, n));
      }
    }
    for (const level of ['B1', 'B2', 'C1']) {
      const all = byLevelL[level] || [];
      const nres = all.length >= 6 ? Math.max(2, Math.floor(all.length / 6)) : 0;
      const ps = []; let taken = 0;
      all.forEach((t, i) => { if (taken < nres && i % 6 === 5) { comp.push({ ...t, u: -1, reserved: true }); taken++; } else ps.push(t); });
      for (let k = 0; k < ps.length; k += 3) {
        const n = base + (++cn);
        const chunk = ps.slice(k, k + 3), nq = chunk.reduce((s, t) => s + t.qs.length, 0);
        add.units.push({ n, level, section: level, part: 'Comprehension', listening: true, k: k / 3 + 1, size: nq, corpus: true, generated: true,
          title: `Listening ${level} · ${chunk[0].title}`, goal: `Listen to ${chunk.length} passages read by native speakers of ${course.name} and answer ${nq} multiple-choice questions written in ${course.name}; the transcript follows each answer (FLEURS recordings, CC BY 4.0; ${qsBy(chunk[0].own)}, CC BY-SA 4.0).`,
          can: ['Follow a recorded passage without the text', 'Catch the detail a question asks for', 'Infer what the speaker implies'] });
        for (const t of chunk) comp.push({ ...t, u: n });
        add.grammar.push(listeningIntro(course, level, chunk, n));
      }
    }
    base += cn;
    if (Object.keys(heard).length) add.sources.push({ title: 'FLEURS recordings of Belebele passages (Google, 2022; Meta AI, 2023)', use: `${Object.keys(heard).length} passages read sentence by sentence by native speakers (CC BY 4.0), with the ${qsBy(belebele.own)} (CC BY-SA 4.0).` });
    add.sources.push({ title: belebele.own ? belebele.source : 'Belebele reading comprehension (Meta AI, 2023)', use: `${belebele.n} FLORES passages with ${belebele.questions} questions in the language (${belebele.license}).` });
  }
  const culture = await loadGenerated('culture-units', catId);   // attested culture/register units (js/data/culture.js)
  if (culture?.units?.length) {
    const cu = cultureUnits(culture, base);
    add.units.push(...cu.units); add.grammar.push(...cu.grammar); add.vocab.push(...cu.vocab); (add.writing ||= []).push(...cu.writing); base += cu.units.length;
    add.sources.push(...(culture.sources || []).map(x => ({ title: x.title, use: `Culture and register notes, quoted (${culture.license}); ${x.url}` })));
  }
  const pu = profileUnit(profile, course, base + 1);
  if (pu) { add.units.push(pu.unit); add.grammar.push(pu.grammar); add.sources.push({ title: 'How the language works — WALS and Grambank', use: `${profile.facts.length} typological facts (${profile.license}).` }); }
  const pairs = course.framework === 'textual' ? null : await loadGenerated('pairs', catId);   // words that differ in one sound (scripts/curriculum/build_pairs.py)
  if (pairs?.contrasts) add.sources.push({ title: 'Sound pairs — English Wiktionary IPA via kaikki.org', use: `${pairs.contrasts.reduce((a, c) => a + c.pairs.length, 0)} pairs of words that differ in one sound (${pairs.license}).` });
  const talk = await loadGenerated('talk', catId);   // conversation phrases, questions and branching talks (js/core/talk.js)
  if (talk?.levels) { const tu = talkUnits(talk, base + 1, course.name); add.units.push(...tu.units); add.grammar.push(...tu.grammar); add.vocab.push(...tu.vocab); add.sources.push({ title: 'Conversation phrases and talks', use: `${talk.review}. Every word is attested in the course's licensed sources.` }); }
  // words beyond the 5,000 core words (scripts/vocab/add_words.py): last, so every earlier unit keeps its number
  const more = await loadGenerated('vocab-more', catId);
  if (more?.words?.length) {
    const taught = new Set(course.vocab.filter(v => !v.sentence).map(v => String(v.t).toLowerCase())), last = Math.max(base, 0, ...add.units.map(u => u.n));
    const mu = vocabUnits({ ...more, words: more.words.filter(r => !taught.has(r[0].toLowerCase())) }, last, 'cx');
    mu.units.forEach(u => { u.title = u.title.replace(/^Core words (\w\d)/, 'More $1 words'); u.goal = `Learn ${u.size} less common words that real texts and conversations use.`; });
    add.units.push(...mu.units); add.vocab.push(...mu.vocab);
  }
  const skills = await loadGenerated('skills', catId);   // model dialogues, graded texts and full writing models (scripts/curriculum/skills.mjs)
  if (skills?.levels) {
    const all = k => Object.entries(skills.levels).flatMap(([level, d]) => (d[k] || []).map((x, i) => ({ id: `sk-${k[0]}-${level}-${i + 1}`, level, source: 'Original (LanguageForge)', license: `Original work. ${skills.review}`, ...x })));
    (add.dialogues ||= []).push(...all('dialogues')); (add.texts ||= []).push(...all('texts')); (add.writing ||= []).push(...all('writing'));
  }
  const soundPairs = pairs?.contrasts?.map(c => ({ id: `wp-${c.key.replace(/ /g, '-')}`, name: c.name, pairs: c.pairs, wiktionary: true }));
  if (soundPairs) course.soundPairs = soundPairs;
  if (!add.units.length) return;
  COURSES[courseId] = extend(course, { ...add, meta: { generated: add.units.length } });
  COURSES[courseId].generated = add.units.length;
  if (soundPairs) COURSES[courseId].soundPairs = soundPairs;
  if (talk?.levels) COURSES[courseId].talk = talk;
  if (left.length) COURSES[courseId].withheld = left;   // for learners who read them before (exam.js)
  if (comp.length) COURSES[courseId].comprehension = [...(course.comprehension || []), ...comp];
}
export function vocabUnits(data, base, key = 'cw') {
  const units = [], vocab = [];
  const rows = data?.words || [];
  for (const band of BANDS) {
    const inBand = rows.map((r, i) => [r, i]).filter(([r]) => r[3] === band);
    // a short tail (fewer than 10 words, e.g. once a course teaches more of the band itself) joins the previous unit
    const chunks = Math.max(1, Math.ceil(inBand.length / VOCAB_UNIT) - (inBand.length > VOCAB_UNIT && inBand.length % VOCAB_UNIT > 0 && inBand.length % VOCAB_UNIT < 10 ? 1 : 0));
    for (let k = 0; k < chunks && inBand.length; k++) {
      const part = inBand.slice(k * VOCAB_UNIT, k === chunks - 1 ? inBand.length : (k + 1) * VOCAB_UNIT);
      const n = base + units.length + 1;
      units.push({ n, level: band, section: band, part: 'Core words', k: k + 1, size: part.length, corpus: true,
        title: `Core words ${band} · ${k + 1}: ${part.slice(0, 3).map(([r]) => r[0]).join(' · ')}`,
        goal: `Learn ${part.length} of the most frequent words in real ${band}-level text (frequency band is an automatic estimate).`,
        can: ['Recognise each word and its meaning', 'Understand it in a real sentence', 'Recall and write it'] });
      for (const [[w, g, pos, b, freq, ex, exEn, lemma, tr, au], i] of part) {
        vocab.push({ id: `${key}${i}`, t: w, g, pos: pos || 'word', cat: `core words ${b}`, u: n, lvl: b, freq,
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

/**
 * Keep the sentences chosen for examinations out of the lessons (data/holdback/<id>.json, scripts/curriculum/build_holdback.mjs): the same sentence
 * can stand in a second pack or be the example of a word. A twin leaves its unit; cards a learner already has for it stay.
 */
async function holdBack(courseId, catId) {
  const course = COURSES[courseId], d = course && await loadGenerated('holdback', catId); if (!d) return;
  const twins = d.twins.map(id => course.byVocabId[id]).filter(Boolean), from = new Set(twins.map(v => v.u)), rows = {};
  for (const v of course.vocab) if (v.sentence && from.has(v.u)) (rows[v.u] ||= []).push(v);
  for (const n in rows) rows[n].forEach((v, i) => { v.at ??= i; });   // the others keep their place, and so their lesson
  for (const v of twins) Object.assign(v, { u: -1, reserved: true, twin: true });
  for (const u of course.units) if (from.has(u.n)) { const size = rows[u.n].filter(v => !v.twin).length; u.goal = String(u.goal).replace(new RegExp(`\\b${u.size}(?= (real )?sentences)`), size); u.size = size; }
  for (const id of d.examples) { const v = course.byVocabId[id]; if (v?.ex) { v.exHeld = v.ex; v.ex = null; } }
}

const loaded = new Set();
const inFlight = new Map();
/** Make sure the course for `id` (catalogue or course id) is complete: its written units, then its packs. Calls made meanwhile share the work. */
export function ensureCourse(id) {
  const known = byId[id] || CATALOG.find(l => l.course === id), written = known?.course || known?.alias || known?.id || id;
  if (!inFlight.has(written)) inFlight.set(written, completeCourse(id, written).finally(() => inFlight.delete(written)));
  return inFlight.get(written);
}
async function completeCourse(id, written) {
  // a comparison takes its words from the other dialect’s course (PAIRS), so that one is loaded too
  await Promise.all([written, ...PAIRS.filter(p => p.b === written).map(p => p.a)].map(x => loadCourse(x)));
  const pf = packFor(id);
  if (!pf) {
    const cat = byId[id] || CATALOG.find(l => l.course === id);
    const courseId = cat?.course || cat?.id || id;
    if (cat && !loaded.has(cat.id) && COURSES[courseId]) { loaded.add(cat.id); await addCoreWords(courseId, cat.id); await addTexts(courseId, cat.id); await addPatterns(courseId, cat.id); await addGenerated(courseId, cat.id); await holdBack(courseId, cat.id); COURSES[courseId].complete = true; }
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
  await addGenerated(courseId, pf.cat.id);
  await holdBack(courseId, pf.cat.id);
  COURSES[courseId].complete = true;
  loaded.add(pf.cat.id);
  return COURSES[courseId];
}

export async function ensureCourses(ids) {
  await Promise.all([...new Set(ids)].filter(Boolean).map(id => ensureCourse(id).catch(e => console.warn('pack load failed', id, e))));
}
