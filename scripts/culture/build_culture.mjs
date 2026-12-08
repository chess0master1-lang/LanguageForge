#!/usr/bin/env node
// Builds data/culture/<catalogId>.json: country etiquette ("Respect", "Talk") and phrasebook
// pronunciation / register notes / phrase lists, taken verbatim (markup stripped) from English
// Wikivoyage (CC BY-SA 4.0). Language -> territory mapping from Unicode CLDR territoryInfo
// (Unicode License v3), saved raw in data/culture/_src/. Nothing is authored here: when a source
// has nothing, the field stays empty or null.
//
// Usage: node scripts/culture/build_culture.mjs [ids...] [--force]
// Every API response is cached in data/culture/_cache/ (reruns make no requests); ≤1 request/s.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = path.join(ROOT, 'data', 'culture');
const SRC = path.join(OUT, '_src');
const CACHE = path.join(OUT, '_cache');
const API = 'https://en.wikivoyage.org/w/api.php';
const UA = 'LanguageForge-data-builder/1.0 (open-source educational project)';
const LICENSE = 'CC BY-SA 4.0 (Wikivoyage contributors)';
const COUNTRY_KINDS = new Set(['living', 'dialect', 'endangered']);
const OFFICIAL = new Set(['official', 'de_facto_official', 'official_regional']);
const NONLATIN = /(?=\p{L})(?!\p{Script=Latin})/u;
const REGISTER_RE = /\b(formal|informal|formality|polite|politely|politeness|impolite|honorifics?|T[-–]V|familiar (?:form|pronoun|you|address))\b/i;
// Wikivoyage article titles where the CLDR English name does not resolve to the country article.
const TITLE_OVERRIDE = {
  GE: 'Georgia (country)', CD: 'Democratic Republic of the Congo', CG: 'Republic of the Congo',
  MM: 'Myanmar', FM: 'Federated States of Micronesia', TL: 'East Timor', CI: "Côte d'Ivoire",
  PS: 'Palestinian territories', MO: 'Macau', HK: 'Hong Kong', VA: 'Vatican City', IE: 'Ireland',
  KR: 'South Korea', KP: 'North Korea', US: 'United States of America', GM: 'The Gambia',
  BS: 'Bahamas', CV: 'Cape Verde', SZ: 'Eswatini', CZ: 'Czech Republic', TR: 'Turkey',
};

const args = process.argv.slice(2);
const FORCE = args.includes('--force');
const ONLY = args.filter(a => !a.startsWith('--'));

fs.mkdirSync(CACHE, { recursive: true });

// ---------- HTTP with cache and rate limit ----------
let last = 0, requests = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(params) {
  const qs = new URLSearchParams({ ...params, format: 'json', formatversion: '2', maxlag: '5' });
  const url = `${API}?${qs}`;
  const key = crypto.createHash('sha1').update(url).digest('hex');
  const file = path.join(CACHE, `${key}.json`);
  if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, 'utf8'));
  for (let attempt = 0; attempt < 5; attempt++) {
    const wait = last + 1100 - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now(); requests++;
    let res;
    try { res = await fetch(url, { headers: { 'User-Agent': UA, 'Api-User-Agent': UA } }); }
    catch { await sleep(3000 * (attempt + 1)); continue; }
    const text = await res.text();
    if (res.status === 429 || res.status >= 500) { await sleep(5000 * (attempt + 1)); continue; }
    let json;
    try { json = JSON.parse(text); } catch { await sleep(3000); continue; }
    if (json.error && json.error.code === 'maxlag') { await sleep(5000 * (attempt + 1)); continue; }
    fs.writeFileSync(file, text);
    return json;
  }
  throw new Error(`request failed: ${url}`);
}

// Resolve many titles at once (follows redirects); returns Map(input -> resolved title | null).
async function resolveTitles(titles) {
  const out = new Map();
  const uniq = [...new Set(titles)];
  for (let i = 0; i < uniq.length; i += 50) {
    const batch = uniq.slice(i, i + 50);
    const j = await api({ action: 'query', titles: batch.join('|'), redirects: '1', prop: 'pageprops', ppprop: 'disambiguation' });
    const q = j.query || {};
    const norm = new Map((q.normalized || []).map(n => [n.from, n.to]));
    const redir = new Map((q.redirects || []).map(n => [n.from, n.to]));
    const pages = new Map((q.pages || []).map(p => [p.title, p]));
    for (const t of batch) {
      let r = norm.get(t) || t;
      const seen = new Set();
      while (redir.has(r) && !seen.has(r)) { seen.add(r); r = redir.get(r); }
      const p = pages.get(r);
      out.set(t, p && !p.missing && !p.invalid && !(p.pageprops && 'disambiguation' in p.pageprops) ? r : null);
    }
  }
  return out;
}

// ---------- HTML -> plain-text blocks ----------
const VOID = new Set(['br', 'img', 'hr', 'meta', 'link', 'input', 'wbr', 'source', 'col', 'area']);
const BLOCK = new Set(['p', 'li', 'dt', 'dd', 'h2', 'h3', 'h4', 'h5', 'h6']);
function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') { const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : m; }
    return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', shy: '' }[e.toLowerCase()] ?? m;
  });
}
function isSkip(name, attrs) {
  if (name === 'style' || name === 'script' || name === 'noscript') return true;
  const cls = (attrs.match(/class="([^"]*)"/) || [])[1] || '';
  if (/\b(mw-editsection|reference|mw-references-wrap|navbox|noprint|metadata|mw-empty-elt|toc)\b/.test(cls)) return true;
  if (/\bid="toc"/.test(attrs)) return true;
  if (name === 'sup' && /\breference\b/.test(cls)) return true;
  return false;
}
// Returns [{ type, text, ital }] where ital marks italic runs with \u0001..\u0002.
function blocks(html) {
  const out = [];
  const stack = [];
  let buf = '', skip = null, skipDepth = 0, italic = 0;
  const flush = () => {
    const top = stack[stack.length - 1];
    const ital = buf.replace(/\s+/g, ' ').trim();
    if (top && ital) out.push({ type: top, ital });
    buf = '';
  };
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b([^>]*?)(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(html))) {
    if (m[0].startsWith('<!--')) continue;
    if (m[5] !== undefined) { if (!skip && stack.length) buf += decode(m[5]); continue; }
    const closing = m[1] === '/', name = m[2].toLowerCase(), attrs = m[3] || '', selfClose = m[4] === '/' || VOID.has(name);
    if (skip) {
      if (name === skip && !selfClose) skipDepth += closing ? -1 : 1;
      if (skipDepth === 0) skip = null;
      continue;
    }
    if (!closing && !selfClose && isSkip(name, attrs)) { skip = name; skipDepth = 1; continue; }
    if (name === 'br') { buf += ' '; continue; }
    if (name === 'i' || name === 'em') { if (closing) { italic--; buf += '\u0002'; } else if (!selfClose) { italic++; buf += '\u0001'; } continue; }
    if (BLOCK.has(name)) {
      if (!closing) { flush(); stack.push(name); }
      else { flush(); const i = stack.lastIndexOf(name); if (i >= 0) stack.length = i; }
    } else if (['div', 'table', 'tr', 'td', 'th', 'ul', 'ol', 'dl'].includes(name)) {
      buf += ' ';
    }
  }
  flush();
  for (const b of out) {
    b.ital = b.ital.replace(/\u0001\s*\u0002/g, '');
    b.text = b.ital.replace(/[\u0001\u0002]/g, '').replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim();
  }
  return out.filter(b => b.text);
}

// ---------- CLDR ----------
const terrInfo = JSON.parse(fs.readFileSync(path.join(SRC, 'territoryInfo.json'), 'utf8')).supplemental.territoryInfo;
const aliases = JSON.parse(fs.readFileSync(path.join(SRC, 'aliases.json'), 'utf8')).supplemental.metadata.alias.languageAlias;
const terrNames = JSON.parse(fs.readFileSync(path.join(SRC, 'territories.en.json'), 'utf8')).main.en.localeDisplayNames.territories;
const langTerr = new Map(); // base code -> [{ iso2, share, status }]
for (const [iso2, info] of Object.entries(terrInfo)) {
  if (!/^[A-Z]{2}$/.test(iso2) || iso2 === 'ZZ') continue;
  for (const [code, lp] of Object.entries(info.languagePopulation || {})) {
    const base = code.split('_')[0];
    const share = Number(lp._populationPercent || 0);
    const status = lp._officialStatus || null;
    if (!(OFFICIAL.has(status) || share >= 10)) continue;
    const list = langTerr.get(base) || [];
    const prev = list.find(x => x.iso2 === iso2);
    if (prev) { prev.share = Math.max(prev.share, share); prev.status = prev.status || status; }
    else list.push({ iso2, share, status });
    langTerr.set(base, list);
  }
}
function cldrCode(entry) {
  const cands = [entry.iso, aliases[entry.iso]?._replacement, entry.id];
  for (const c of cands) if (c && langTerr.has(c.split('_')[0])) return c.split('_')[0];
  return null;
}
function countryName(iso2) {
  return terrNames[`${iso2}-alt-short`] || terrNames[iso2] || iso2;
}
function titleCandidates(iso2) {
  const out = [];
  if (TITLE_OVERRIDE[iso2]) out.push(TITLE_OVERRIDE[iso2]);
  for (const n of [terrNames[`${iso2}-alt-short`], terrNames[`${iso2}-alt-variant`], terrNames[iso2]]) {
    if (!n) continue;
    const t = n.replace(/’/g, "'").replace(/ & /g, ' and ').replace(/^St\. /, 'Saint ').replace(/ SAR China$/, '');
    out.push(t);
  }
  return [...new Set(out)];
}

// ---------- Wikivoyage extraction ----------
const countryCache = new Map();
async function country(iso2, titleMap) {
  if (countryCache.has(iso2)) return countryCache.get(iso2);
  let title = null;
  for (const c of titleCandidates(iso2)) if (titleMap.get(c)) { title = titleMap.get(c); break; }
  let result = null;
  if (title) {
    const s = await api({ action: 'parse', page: title, prop: 'sections|revid', redirects: '1' });
    if (s.parse) {
      const rev = s.parse.revid;
      const get = async (re) => {
        const sec = (s.parse.sections || []).find(x => String(x.level) === '2' && re.test(x.line.replace(/<[^>]+>/g, '').trim()) && /^\d+$/.test(String(x.index)));
        if (!sec) return [];
        const r = await api({ action: 'parse', oldid: String(rev), section: String(sec.index), prop: 'text' });
        return blocks(r.parse?.text || '').filter(b => !b.type.startsWith('h')).map(b => b.text);
      };
      result = {
        title: s.parse.title,
        url: `https://en.wikivoyage.org/wiki/${encodeURIComponent(s.parse.title.replace(/ /g, '_'))}`,
        rev, respect: await get(/^respect$/i), talk: await get(/^talk$/i),
      };
    }
  }
  countryCache.set(iso2, result);
  return result;
}

function phrasebookCandidates(entry) {
  const names = [entry.name];
  const noParen = entry.name.replace(/\s*\([^)]*\)/g, '').trim();
  names.push(noParen);
  for (const m of entry.name.matchAll(/\(([^)]*)\)/g)) for (const p of m[1].split(/[,/]/)) names.push(p.trim());
  names.push(noParen.replace(/^(Modern Standard|Standard|Modern)\s+/i, ''));
  return [...new Set(names.filter(n => n && n.length > 1 && !/^(modern|classical|standard)$/i.test(n)))].map(n => `${n} phrasebook`);
}

async function phrasebook(title) {
  const j = await api({ action: 'parse', page: title, prop: 'text|revid', redirects: '1' });
  if (!j.parse) return null;
  const bl = blocks(j.parse.text || '');
  let h2 = '', head = '';
  const pron = [], reg = [], phrases = [];
  for (let i = 0; i < bl.length; i++) {
    let b = bl[i];
    if (b.type === 'h2') { h2 = b.text; head = b.text; continue; }
    if (/^h[3-6]$/.test(b.type)) { head = b.text; continue; }
    const inPron = /pronunciation/i.test(h2);
    const inList = /phrase list/i.test(h2);
    if (inList && b.type === 'dt') {
      const dds = [];
      while (bl[i + 1] && bl[i + 1].type === 'dd') dds.push(bl[++i]);
      if (!dds.length) continue;
      const pr = [];
      let t = dds.map(d => d.ital).join(' / ')
        .replace(/\(\s*\u0001([^\u0002]*)\u0002\s*\)/g, (_, p) => { pr.push(p.replace(/[\u0001\u0002]/g, '').trim()); return ''; })
        .replace(/[\u0001\u0002]/g, '').replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim();
      const noteM = b.text.match(/\(([^)]*)\)\s*$/);
      const en = noteM ? b.text.slice(0, noteM.index).trim() : b.text;
      if (!t) continue;
      // Some sign lists put the target text in <dt>; swap when only the <dt> is in a non-Latin script.
      if (NONLATIN.test(en) && !NONLATIN.test(t)) {
        const tr = noteM ? noteM[1].trim() : null;
        phrases.push({ en: t, t: en, pron: tr || pr.filter(Boolean).join(' / ') || null, note: null, section: head });
        continue;
      }
      if (/^(Ozor dilerem|Korushkoncho)\b/.test(t)) continue;   // Kyrgyz page: not Kyrgyz, and “see you” glossed “I'm sorry”
      phrases.push({ en, t, pron: pr.filter(Boolean).join(' / ') || null, note: noteM ? noteM[1].trim() : null, section: head });
      continue;
    }
    if (b.type === 'dt' && bl[i + 1] && bl[i + 1].type === 'dd') { b = { type: 'li', text: `${b.text}: ${bl[i + 1].text}` }; i++; }
    if (inPron) {
      pron.push(b.text);
      continue;
    }
    if (!inList && (b.type === 'p' || b.type === 'li' || b.type === 'dd') && (REGISTER_RE.test(b.text) || /formal|polite|honorific/i.test(head)))
      reg.push(b.text);
  }
  return {
    title: j.parse.title,
    url: `https://en.wikivoyage.org/wiki/${encodeURIComponent(j.parse.title.replace(/ /g, '_'))}`,
    rev: j.parse.revid, pronunciation: pron, register: reg, phrases,
  };
}

// ---------- main ----------
const { CATALOG } = await import(pathToFileURL(path.join(ROOT, 'js', 'data', 'catalog.js')).href);
const entries = ONLY.length ? CATALOG.filter(e => ONLY.includes(e.id)) : CATALOG;
const todo = entries.filter(e => FORCE || !fs.existsSync(path.join(OUT, `${e.id}.json`)));

// Resolve all candidate titles in batches first (cheap: 50 per request).
const allTitles = [];
for (const e of todo) {
  if (COUNTRY_KINDS.has(e.kind)) { const c = cldrCode(e); for (const t of (c ? langTerr.get(c) : [])) allTitles.push(...titleCandidates(t.iso2)); }
  allTitles.push(...phrasebookCandidates(e));
}
const titleMap = await resolveTitles(allTitles);

const skipFile = path.join(OUT, '_skipped.json');
const failFile = path.join(OUT, '_failures.json');
const skipped = fs.existsSync(skipFile) ? JSON.parse(fs.readFileSync(skipFile, 'utf8')) : {};
const failures = {};
let n = 0, built = 0;
for (const e of todo) {
  n++;
  try {
    const countries = [];
    const code = COUNTRY_KINDS.has(e.kind) ? cldrCode(e) : null;
    const terrs = (code ? langTerr.get(code) : []).slice().sort((a, b) => b.share - a.share);
    for (const t of terrs) {
      const c = await country(t.iso2, titleMap);
      countries.push({ name: countryName(t.iso2), iso2: t.iso2, share: t.share, cldrStatus: t.status, url: c?.url ?? null, rev: c?.rev ?? null, respect: c?.respect ?? [], talk: c?.talk ?? [] });
    }
    let pb = null;
    for (const cand of phrasebookCandidates(e)) {
      const r = titleMap.get(cand);
      if (r && /phrasebook$/i.test(r)) { pb = await phrasebook(r); if (pb) break; }
    }
    if (pb && !pb.pronunciation.length && !pb.register.length && !pb.phrases.length) pb = null;
    const hasText = countries.some(c => c.respect.length || c.talk.length);
    if (!hasText && !pb) {
      skipped[e.id] = { cldr: code, territories: countries.length };
      fs.rmSync(path.join(OUT, `${e.id}.json`), { force: true });
    } else {
      delete skipped[e.id];
      const doc = { id: e.id, name: e.name, license: LICENSE, cldrLanguage: code, countries, phrasebook: pb, sources: {
        wikivoyage: 'https://en.wikivoyage.org — text CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/); see each url/rev for page history and authors.',
        cldr: 'Unicode CLDR territoryInfo (cldr-json 49.0.0), Unicode License v3; data/culture/_src/LICENSE.txt' } };
      fs.writeFileSync(path.join(OUT, `${e.id}.json`), JSON.stringify(doc, null, 1));
      built++;
    }
  } catch (err) {
    failures[e.id] = String(err.message || err);
  }
  if (n % 25 === 0) console.log(`${n}/${todo.length} processed, ${built} built, ${Object.keys(failures).length} failed, ${requests} requests`);
}
fs.writeFileSync(skipFile, JSON.stringify(skipped, null, 1));
fs.writeFileSync(failFile, JSON.stringify(failures, null, 1));

// Index over every built file.
const index = { _meta: { license: LICENSE, cldr: 'Unicode License v3', built: new Date().toISOString().slice(0, 10) }, languages: {}, skipped: Object.keys(skipped).sort() };
const tot = { files: 0, respect: 0, phrasebook: 0, register: 0, phrases: 0, bytes: 0 };
for (const e of CATALOG) {
  const f = path.join(OUT, `${e.id}.json`);
  if (!fs.existsSync(f)) continue;
  const d = JSON.parse(fs.readFileSync(f, 'utf8'));
  const rec = {
    countries: d.countries.length,
    respectCountries: d.countries.filter(c => c.respect.length).length,
    talkCountries: d.countries.filter(c => c.talk.length).length,
    phrasebook: d.phrasebook ? d.phrasebook.title : null,
    pronunciation: d.phrasebook?.pronunciation.length || 0,
    register: d.phrasebook?.register.length || 0,
    phrases: d.phrasebook?.phrases.length || 0,
  };
  index.languages[e.id] = rec;
  tot.files++; tot.bytes += fs.statSync(f).size;
  if (rec.respectCountries) tot.respect++;
  if (rec.phrasebook) tot.phrasebook++;
  if (rec.register) tot.register++;
  tot.phrases += rec.phrases;
}
index._meta.totals = tot;
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index, null, 1));
console.log(`done: ${built} built this run, ${Object.keys(failures).length} failed, ${requests} requests; total ${tot.files} files, respect ${tot.respect}, phrasebooks ${tot.phrasebook}, register ${tot.register}, phrases ${tot.phrases}, ${(tot.bytes / 1048576).toFixed(1)} MB`);
