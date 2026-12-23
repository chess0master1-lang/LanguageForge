// LibriVox sections whose text is on the language's Wikisource (often in modern spelling, where Project Gutenberg has the old one).
//   node scripts/corpus/wikisource_candidates.mjs <sections.json> <workdir> <ids…>   → <workdir>/<id>-ws.json, same shape as literature_candidates.mjs
// A page counts when its title is the section's title (alone, or with the author's name in brackets), its length fits the
// recording, and the author died in or before 1955. One request every seven seconds, one job at a time: Wikimedia allows an unidentified client 10 a minute over all its sites; answers are kept in <workdir>/ws.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url), P = await import(new URL('js/data/packs.js', root)), { tokenCheck } = await import(new URL('scripts/curriculum/talk.mjs', root)), { CATALOG } = await import(new URL('js/data/catalog.js', root));
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
const [src, dir, ...ids] = process.argv.slice(2), books = Object.entries(JSON.parse(readFileSync(src, 'utf8'))).filter(x => x[1]);
mkdirSync(`${dir}/ws`, { recursive: true });
const ISO = { pt: ['por'], ru: ['rus'], it: ['ita'], nl: ['nld', 'dut'], pl: ['pol'], es: ['spa'], fr: ['fra', 'fre'], de: ['deu', 'ger'], ja: ['jpn'], zh: ['zho', 'chi', 'cmn'], uk: ['ukr'], sv: ['swe'], ca: ['cat'], el: ['ell', 'gre'], he: ['heb'], hu: ['hun'], fi: ['fin'], cs: ['ces', 'cze'], da: ['dan'] };
async function api(id, q) {
  const u = `https://${id}.wikisource.org/w/api.php?format=json&formatversion=2&${q}`, f = `${dir}/ws/${createHash('md5').update(u).digest('hex')}.json`;
  if (existsSync(f)) return JSON.parse(readFileSync(f, 'utf8'));
  await new Promise(r => setTimeout(r, 7000));
  const r = await fetch(u, { headers: { 'user-agent': 'LanguageForge-build/1.0 (educational; generic client)' } }); if (r.status === 429) { await new Promise(done => setTimeout(done, 1000 * Math.max(60, +r.headers.get('retry-after') || 0))); return api(id, q); } if (!r.ok) return null;
  const j = await r.json(); writeFileSync(f, JSON.stringify(j)); return j;
}
const ent = s => s.replace(/\xad|&shy;|&#173;/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const norm = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
// LibriVox spells Russian and Ukrainian names in Latin letters, Wikisource in Cyrillic: the first four letters are compared
const CY = { а: 'a', б: 'b', в: 'v', г: 'g', ґ: 'g', д: 'd', е: 'e', є: 'ye', ж: 'zh', з: 'z', и: 'i', і: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ы: 'y', э: 'e', ю: 'yu', я: 'ya' };
const by = (br, sur) => br.includes(sur) || (/[а-я]/.test(br) && [...br].map(c => CY[c] ?? (c === ' ' ? ' ' : '')).join('').split(' ').some(w => w.slice(0, 4) === sur.slice(0, 4)));
const text = h => [...h.replace(/<(style|script|table|sup)\b[\s\S]*?<\/\1>/g, '').replace(/<span[^>]*class="[^"]*(pagenum|mw-editsection|ws-noexport|numeropagina)[^"]*"[\s\S]*?<\/span>/g, '').matchAll(/<(p|dd)\b[^>]*>([\s\S]*?)(?=<\/\1>|<dd|<\/dl>)/g)].map(m => ent(m[2].replace(/<br ?\/?>/g, ' ').replace(/<[^>]+>/g, '')).replace(/\[\d+\]/g, '').replace(/\s+/g, ' ').trim()).filter(Boolean);
for (const id of ids) {
  const names = [...(ISO[id] || []), CATALOG.find(l => l.id === id).name], tok = tokenCheck(id, await P.ensureCourse(id)), out = [], seen = new Set(); let tried = 0;
  for (const [ia, b] of books) {
    if (!names.includes(b.lang) || !b.authors.length || b.authors.some(a => +a.died > 1955)) continue;
    const sur = norm(b.authors[0].name || '').split(' ').at(-1), list = b.sections.length === 1 ? [{ ...b.sections[0], t: b.title }, b.sections[0]] : b.sections;
    for (const s of list) {
      const t = String(s.t || "").replace(/^\s*(\d+|[IVXLC]+)\s*[-–.:]+\s*/, '').replace(/\s*[-–,(]\s*(de|by|di|von|par)\b.*$/i, '').trim(); if (t.length < 3 || /^(cap[ií]tulo|capitolo|chapter|kapitel|глав[аы]|\d+)/i.test(t) || !s.sec || s.sec < 300 || s.sec > 2700 || seen.has(t)) continue;
      seen.add(t); tried++;
      const hits = (await api(id, `action=query&list=search&srlimit=8&srsearch=${encodeURIComponent(`intitle:"${t}"`)}`))?.query?.search || [];
      const hit = hits.map(h => h.title).filter(h => { const k = norm(h.replace(/\(.*\)/, '')), br = norm(/\((.*)\)/.exec(h)?.[1] || ''); return (k === norm(t) && (!br || !sur || by(br, sur) || !/[a-zа-я]{4}/.test(br))) || (h.includes('/') && norm(h.split('/').at(-1)) === norm(t)); });
      for (const h of hit.slice(0, 3)) {
        const page = (await api(id, `action=parse&prop=text&redirects=1&page=${encodeURIComponent(h)}`))?.parse?.text; if (!page) continue;
        const paras = text(page), all = paras.join(' '), words = ['ja', 'zh'].includes(id) ? Math.round([...all].length / 1.7) : all.split(/\s+/).length, wpm = words / (s.sec / 60); if (words < 700 || wpm < 85 || wpm > 215) continue;
        out.push({ ia, pg: 0, ws: `https://${id}.wikisource.org/wiki/${encodeURIComponent(h.replace(/ /g, '_'))}`, book: b.title, author: b.authors[0]?.name, died: b.authors[0]?.died, title: t, sec: s.sec, by: s.by, url: s.url, words, wpm: Math.round(wpm), known: +(1 - tok.missing(all).length / Math.max(1, tok.size(all))).toFixed(3), ok: true, paras }); break;
      }
    }
  }
  writeFileSync(`${dir}/${id}-ws.json`, JSON.stringify(out)); console.log(id, 'sections looked up', tried, 'matched', out.length, 'words', out.reduce((n, x) => n + x.words, 0)); out.sort((a, b) => b.known - a.known).slice(0, 30).forEach(x => console.log('  ', x.known, x.words, x.wpm, x.author, '|', x.title));
}
