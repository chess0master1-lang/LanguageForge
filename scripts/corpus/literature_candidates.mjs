// Public-domain stories that have both a text (Project Gutenberg) and a LibriVox reading, matched section by section.
//   node scripts/corpus/literature_candidates.mjs <sections.json> <workdir> <ids…>   → <workdir>/<id>.json
// A section is kept when its title is a heading in the book, the text up to the next heading is as long as the recording
// suggests (95–205 words a minute), and nearly all its words occur in the course's modern sources (so not old spelling).
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url);
const P = await import(new URL('js/data/packs.js', root)), { CATALOG } = await import(new URL('js/data/catalog.js', root)), { tokenCheck } = await import(new URL('scripts/curriculum/talk.mjs', root));
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
const [src, dir, ...ids] = process.argv.slice(2), books = Object.entries(JSON.parse(readFileSync(src, 'utf8'))).filter(x => x[1]);
const ISO = { es: 'spa', fr: 'fra', de: 'deu', it: 'ita', pt: 'por', ru: 'rus', nl: 'nld', pl: 'pol', fi: 'fin', sv: 'swe', da: 'dan', ca: 'cat', el: 'ell', hu: 'hun', zh: 'zho', ja: 'jpn', he: 'heb', uk: 'ukr', cs: 'ces', tl: 'tgl', bg: 'bul' };
const ALT = { deu: ['ger'], fra: ['fre'], nld: ['dut'], zho: ['chi', 'cmn'], ell: ['gre'], ces: ['cze'] };
const norm = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
mkdirSync(`${dir}/books`, { recursive: true });
async function book(n) {
  const f = `${dir}/books/${n}.txt`;
  if (!existsSync(f)) { await new Promise(r => setTimeout(r, 3000)); const r = await fetch(`https://www.gutenberg.org/cache/epub/${n}/pg${n}.txt`); if (!r.ok) return null; writeFileSync(f, await r.text()); }
  const t = readFileSync(f, 'utf8').replace(/\r/g, ''), a = t.search(/\*\*\* ?START OF/), b = t.search(/\*\*\* ?END OF/);
  return t.slice(a < 0 ? 0 : t.indexOf('\n', a) + 1, b < 0 ? undefined : b);
}
for (const id of ids) {
  const codes = [ISO[id], ...(ALT[ISO[id]] || []), CATALOG.find(l => l.id === id).name], course = await P.ensureCourse(id), tok = tokenCheck(id, course), out = []; let tried = 0;
  for (const [ia, b] of books) {
    const g = /gutenberg\.org\/(?:ebooks|etext|files)\/(\d+)/.exec(b.text || ''); if (!g || !codes.includes(b.lang) || b.authors.some(a => +a.died > 1955)) continue;
    const t = await book(g[1]); if (!t) continue; tried++;
    const lines = t.split('\n'), heads = lines.map((l, i) => [norm(l), i]).filter(([l, i]) => l && l.length < 90 && !lines[i - 1]?.trim());
    const at = s => { const k = norm(s.replace(/^\d+\s*[-–.:]*\s*/, '').replace(/,? (von|by|de|par|di) .*$/i, '')); if (k.length < 3) return -1; const hit = heads.filter(([l]) => l === k || l.replace(/^(\d+|[ivxlc]+) /, '') === k); return hit.length ? hit.at(-1)[1] : -1; };
    const marks = b.sections.map(s => ({ ...s, at: at(s.t) }));
    marks.forEach((s, i) => {
      if (s.at < 0 || !s.sec || s.sec > 2700) return;
      const next = marks.filter(m => m.at > s.at).map(m => m.at).sort((x, y) => x - y)[0] ?? lines.length;
      const paras = lines.slice(s.at + 1, next).join('\n').split(/\n\s*\n/).map(p => p.replace(/\s+/g, ' ').replace(/_/g, '').trim()).filter(p => p && !/^\[|^\*|^(fin|ende)\.?$/i.test(p)), text = paras.join(' ');
      const words = text.split(/\s+/).length, wpm = words / (s.sec / 60), miss = tok.missing(text).length / Math.max(1, tok.size(text));
      out.push({ ia, pg: +g[1], book: b.title, author: b.authors[0]?.name, died: b.authors[0]?.died, title: s.t, sec: s.sec, by: s.by, url: s.url, words, wpm: Math.round(wpm), known: +(1 - miss).toFixed(3), ok: wpm > 95 && wpm < 205 && words >= 700, paras });
    });
  }
  const ok = out.filter(x => x.ok); writeFileSync(`${dir}/${id}.json`, JSON.stringify(ok));
  console.log(id, 'books', tried, 'sections matched', out.length, 'length fits', ok.length, 'words', ok.reduce((n, x) => n + x.words, 0)); ok.sort((a, b) => b.known - a.known).slice(0, 25).forEach(x => console.log('  ', x.known, x.words, x.wpm, x.author, '|', x.book, '|', x.title));
}
