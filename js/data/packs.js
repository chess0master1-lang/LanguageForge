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

/** Convert pack rows into vocabulary-like “sentence entries” the whole engine understands. */
export function sentenceEntries(pack, unitBase = 0) {
  // Within each band, introduce shorter (simpler) sentences first for a gentle ramp.
  const order = pack.s.map((r, i) => [r, i]).sort((a, b) => BANDS.indexOf(a[0][3]) - BANDS.indexOf(b[0][3]) || a[0][1].length - b[0][1].length || a[1] - b[1]).map(x => x[0]);
  return order.map(([sid, t, en, band, audio, alts, morph, src]) => ({
    id: `s${sid}`, t, g: en.join('; '), pos: 'sentence', cat: `sentences ${band}`, u: unitBase + BANDS.indexOf(band) + 1, lvl: band,
    sentence: true, en, audio: audio || null, alts: alts || [], tatoeba: src ? null : sid, morph: morph || null, src: src || null,
  }));
}

function unitsFor(pack, base, prefix) {
  return BANDS.filter(b => pack.bands[b] > 0).map((b, i) => ({
    n: base + BANDS.indexOf(b) + 1, level: b, title: `${prefix}${b}: ${BAND_TITLE[b]}`,
    goal: `Understand and produce ${pack.bands[b]} real sentences at about ${b} difficulty (automatic estimate).`,
    can: ['Recognise the meaning', 'Rebuild the sentence', 'Recall it from English'], corpus: true,
  }));
}

export function buildCorpusCourse(cat, pack, meta = packByCode[pack.code] || {}) {
  const textual = pack.textual || TEXTUAL.has(pack.code) || ['historical', 'liturgical'].includes(cat?.kind);
  const p1 = pack.code.startsWith('bib_') ? '' : (meta.p1 || '');
  const first = pack.s.find(r => r[3] === 'A1')?.[1] || pack.s[0]?.[1] || cat.name;
  const emblem = pack.script === 'latin' ? cat.name[0] : ([...first].find(ch => /\p{L}/u.test(ch)) || cat.name[0]);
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

/** Which pack (if any) belongs to a course or catalogue id. */
export function packFor(id) {
  const cat = byId[id] || CATALOG.find(l => l.course === id);
  return cat?.pack || EXTRA_PACKS[cat?.id] ? { cat, code: cat.pack || null } : null;
}

const loaded = new Set();
/** Make sure the course for `id` (catalogue or course id) exists, loading its pack if needed. */
export async function ensureCourse(id) {
  const pf = packFor(id);
  if (!pf || loaded.has(pf.cat.id)) return COURSES[pf?.cat.course || id] || null;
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
      COURSES[courseId] = extend(COURSES[courseId], { units: unitsFor(xp, 200, 'Scripture readings '), vocab: sentenceEntries(xp, 200), sources: [{ title: xp.source, use: `${xp.s.length.toLocaleString()} verses (${xp.license}), aligned with English.` }] });
    } catch (e) { console.warn('extra pack failed', extra, e); }
  }
  loaded.add(pf.cat.id);
  return COURSES[courseId];
}

export async function ensureCourses(ids) {
  await Promise.all([...new Set(ids)].filter(Boolean).map(id => ensureCourse(id).catch(e => console.warn('pack load failed', id, e))));
}
