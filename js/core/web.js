// Authentic material from Wikimedia (read live in the browser; CC BY-SA 4.0):
//  - Wikipedia articles for C1–C2 extensive reading
//  - Wiktionary definitions for tap-to-define in any language
// Plus a C-test generator (Klein-Braley & Raatz, 1984) for advanced proficiency evidence.
import { byId, CATALOG } from '../data/catalog.js';
import { packByCode } from '../data/pack-index.js';
import { WIKI_ARTICLES } from '../data/wiki-stats.js';

const WIKI = { cmn: 'zh', lzh: 'zh-classical', yue: 'zh-yue', wuu: 'wuu', nan: 'zh-min-nan', nob: 'no', nno: 'nn', lvs: 'lv', zsm: 'ms', zlm: 'ms', swh: 'sw', pes: 'fa', ara: 'ar', arb: 'ar', ekk: 'et', khk: 'mn', uzn: 'uz', azj: 'az', npi: 'ne', pbt: 'ps', gug: 'gn', quz: 'qu', ydd: 'yi', plt: 'mg', kmr: 'ku', ckb: 'ckb', cop: null, syc: null, hbo: null, egy: null, akk: null, sux: null, epo: 'eo' };

/** Wikipedia language code for a course/catalogue id, or null when there is no Wikipedia. */
export function wikiCode(course) {
  const cat = byId[course?.catalogId] || byId[course?.id] || CATALOG.find(l => l.course === course?.id);
  const iso = cat?.pack || cat?.iso || course?.packCode;
  if (!iso) return null;
  if (iso in WIKI) return WIKI[iso] && WIKI[iso] in WIKI_ARTICLES ? WIKI[iso] : null;
  if (course?.id?.startsWith('cop')) return null;
  const code = packByCode[iso]?.p1 || iso;
  return code in WIKI_ARTICLES ? code : null; // only Wikipedias that actually exist
}
export const wikiArticles = code => (code && WIKI_ARTICLES[code]) || 0;

async function getJSON(url) {
  const r = await fetch(url, { headers: { 'Api-User-Agent': 'LanguageForge/0.3 (personal learning app)' } });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

/** Fetch an article as plain paragraphs. topic → search; otherwise a random article with substantial text. */
/**
 * Candidate articles (title + introduction) for choosing one at the learner's level.
 * With seed words (frequent words the learner knows), searches for substantial articles containing them:
 * this works even on Wikipedias dominated by short bot-made stubs. Falls back to random sampling.
 */
export async function fetchCandidates(wiki, n = 10, seeds = []) {
  if (!wiki) throw new Error('There is no Wikipedia in this language.');
  const api = `https://${wiki}.wikipedia.org/w/api.php?format=json&origin=*`;
  const titles = new Set();
  const pool = seeds.filter(Boolean);
  for (let round = 0; round < 3 && titles.size < n && pool.length; round++) {
    const q = [pool[Math.floor(Math.random() * pool.length)], pool[Math.floor(Math.random() * pool.length)]].join(' ');
    const r = await getJSON(`${api}&action=query&list=search&srlimit=30&srprop=wordcount&srsearch=${encodeURIComponent(q)}&sroffset=${Math.floor(Math.random() * 60)}`);
    for (const h of r.query?.search || []) if ((h.wordcount || 0) >= 400) titles.add(h.title);
  }
  if (titles.size < 3) {
    const r = await getJSON(`${api}&action=query&generator=random&grnnamespace=0&grnlimit=20&prop=info`);
    for (const p of Object.values(r.query?.pages || {})) if ((p.length || 0) > 4000) titles.add(p.title);
  }
  const list = [...titles].sort(() => Math.random() - 0.5).slice(0, Math.min(20, n * 2));
  if (!list.length) return [];
  const e = await getJSON(`${api}&action=query&prop=extracts&exintro=1&explaintext=1&exlimit=max&titles=${encodeURIComponent(list.join('|'))}`);
  return Object.values(e.query?.pages || {}).map(p => ({ title: p.title, intro: (p.extract || '').trim() })).filter(p => p.intro.length > 120).slice(0, n);
}

/** Share of word tokens in `text` that are in `known` (a Set of normalised words). */
export function textCoverage(text, known, { charTokens = false, norm = w => w.toLowerCase() } = {}) {
  const toks = charTokens ? [...text].filter(ch => /\p{L}/u.test(ch)) : (text.match(/[\p{L}\p{M}'’-]+/gu) || []);
  if (!toks.length) return 0;
  return toks.filter(w => known.has(norm(w))).length / toks.length;
}

export async function fetchArticle(wiki, { topic = '', title: fixedTitle = '', minChars = 1200 } = {}) {
  if (!wiki) throw new Error('There is no Wikipedia in this language.');
  const api = `https://${wiki}.wikipedia.org/w/api.php?format=json&origin=*`;
  for (let attempt = 0; attempt < 6; attempt++) {
    let title;
    if (fixedTitle) title = fixedTitle;
    else if (topic) {
      const s = await getJSON(`${api}&action=query&list=search&srlimit=10&srsearch=${encodeURIComponent(topic)}`);
      const hits = s.query?.search || [];
      if (!hits.length) throw new Error('No article found for that topic.');
      title = hits[Math.min(attempt, hits.length - 1)].title;
    } else {
      const r = await getJSON(`${api}&action=query&list=random&rnnamespace=0&rnlimit=1`);
      title = r.query.random[0].title;
    }
    const e = await getJSON(`${api}&action=query&prop=extracts&explaintext=1&exsectionformat=plain&redirects=1&titles=${encodeURIComponent(title)}`);
    const page = Object.values(e.query.pages)[0];
    const text = (page.extract || '').trim();
    if (text.length >= minChars || ((topic || fixedTitle) && text.length > 300)) {
      const paragraphs = text.split(/\n+/).map(p => p.trim()).filter(p => p.length > 40 && !/^=+/.test(p)).slice(0, 40);
      return { title: page.title, paragraphs, url: `https://${wiki}.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`, wiki };
    }
  }
  throw new Error('Could not find a long enough article — try a topic.');
}

const stripTags = h => String(h).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();

/** Wiktionary definitions for `word` in the language (any of `codes`). */
export async function wiktionary(word, codes) {
  const tries = [...new Set([word, word.toLowerCase()])];
  for (const w of tries) {
    try {
      const r = await fetch(`https://en.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(w)}?redirect=true`);
      if (!r.ok) continue;
      const data = await r.json();
      const key = codes.find(c => data[c]);
      if (!key) continue;
      return { word: w, lang: data[key][0]?.language, entries: data[key].map(e => ({ pos: e.partOfSpeech, defs: (e.definitions || []).map(d => stripTags(d.definition)).filter(Boolean).slice(0, 4) })).filter(e => e.defs.length), url: `https://en.wiktionary.org/wiki/${encodeURIComponent(w)}` };
    } catch { /* try next */ }
  }
  return null;
}

export function wiktionaryCodes(course) {
  const cat = byId[course?.catalogId] || byId[course?.id];
  const iso = cat?.pack || cat?.iso;
  return [wikiCode(course), packByCode[iso]?.p1, iso, cat?.iso, course?.bcp47?.split('-')[0]].filter(Boolean);
}

/**
 * C-test: keep the first sentence intact, then delete the second half of every second word.
 * Returns { parts: [{ text } | { keep, answer }], blanks }.
 */
export function makeCTest(text, { maxBlanks = 20, charTokens = false } = {}) {
  const sentences = text.match(/[^.!?。！？]+[.!?。！？]?/gu) || [text];
  const first = sentences.shift() || '';
  const rest = sentences.join('');
  const parts = [{ text: first }];
  let blanks = 0, i = 0;
  const tokens = charTokens ? [...rest] : rest.split(/(\s+)/);
  for (const tok of tokens) {
    const word = tok.match(/^([\p{L}\p{M}'’-]+)([^\p{L}\p{M}]*)$/u);
    if (!word || /^\s+$/.test(tok) || blanks >= maxBlanks) { parts.push({ text: tok }); continue; }
    i++;
    const w = word[1];
    if (i % 2 === 0 && [...w].length >= 2) {
      const chars = [...w]; const keep = Math.ceil(chars.length / 2);
      parts.push({ keep: chars.slice(0, keep).join(''), answer: chars.slice(keep).join('') });
      if (word[2]) parts.push({ text: word[2] });
      blanks++;
    } else parts.push({ text: tok });
  }
  return { parts, blanks };
}

export function scoreCTest(parts, answers) {
  let ok = 0, n = 0;
  parts.forEach((p, i) => { if (p.answer != null) { n++; if ((answers[i] || '').trim().toLowerCase() === p.answer.toLowerCase()) ok++; } });
  return { ok, n, pct: n ? ok / n : 0 };
}

/** English Wikipedia reference article on a language's grammar (e.g. "German grammar"), as sections. */
export async function grammarReference(languageName) {
  const api = 'https://en.wikipedia.org/w/api.php?format=json&origin=*';
  const base = languageName.replace(/\s*\(.*?\)\s*/g, '').replace(/ — .*$/, '').trim();
  const queries = [`${base} grammar`, `${base} language`];
  for (const q of queries) {
    const s = await getJSON(`${api}&action=query&list=search&srlimit=5&srsearch=${encodeURIComponent(q)}`);
    const hit = (s.query?.search || []).find(h => h.title.toLowerCase().includes(base.toLowerCase().split(' ')[0]) && (q.endsWith('grammar') ? /grammar|morphology|syntax/i.test(h.title) : true));
    if (!hit) continue;
    const e = await getJSON(`${api}&action=query&prop=extracts&explaintext=1&exsectionformat=wiki&redirects=1&titles=${encodeURIComponent(hit.title)}`);
    const page = Object.values(e.query.pages)[0];
    const sections = [];
    let cur = { title: 'Overview', paras: [] };
    for (const line of (page.extract || '').split(/\n/)) {
      const h = line.match(/^(=+)\s*(.+?)\s*=+$/);
      if (h) { if (cur.paras.length) sections.push(cur); cur = { title: h[2], level: h[1].length, paras: [] }; }
      else if (line.trim().length > 30) cur.paras.push(line.trim());
    }
    if (cur.paras.length) sections.push(cur);
    const drop = /^(See also|References|Notes|Further reading|External links|Bibliography|Sources|Citations)$/i;
    return { title: page.title, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`, sections: sections.filter(x => !drop.test(x.title)) };
  }
  return null;
}

// ——— Native-speaker media: YouTube searches written in the language itself ———
// No video is downloaded or embedded: each link opens a YouTube search, so the results are current, native and always
// available, and nothing about the learner is sent except the search words. Topic words come from the course's
// English → language dictionary (data/dict/<id>.json); without one, the searches fall back to the English language name.
const MEDIA_TOPICS = [
  ['news', 'News', 'Current events, read and spoken by native speakers (B1–C1)'],
  ['story', 'Stories', 'Stories and folk tales; easy ones first'],
  ['cartoon', 'Cartoons', 'Children’s programmes: slow, clear speech (A2–B1)'],
  ['song', 'Songs', 'Music with lyrics to read along'],
  ['interview', 'Interviews', 'Natural conversation at normal speed (B2–C1)'],
  ['cooking', 'Cooking', 'Everyday vocabulary with pictures to follow'],
];
export function nativeMediaLinks(course, dict, lookupEnglish) {
  const yt = q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
  const out = [];
  for (const [en, label, why] of MEDIA_TOPICS) {
    const w = dict && lookupEnglish ? lookupEnglish(dict, en).find(x => x.en === en)?.rows?.[0]?.[0] : null;
    const native = w && w.toLowerCase() !== en;
    out.push({ label, why, word: native ? w : null, url: yt(native ? `${w} ${course.name}` : `${course.name} language ${en}`) });
  }
  out.push({ label: 'Lessons in English', why: `Teachers explaining ${course.name} grammar and pronunciation`, word: null, url: yt(`learn ${course.name} lesson`) });
  return out;
}
