// List the videos and recordings that Wikimedia Commons files under "Videos in <language>" and "Audio files in <language>",
// with duration, licence and categories.
//   node scripts/speech/fetch_commons.mjs <outdir> <ids…>   → <outdir>/<id>.json (resumable; one request every 7 seconds: Wikimedia allows an unidentified client 10 a minute)
// Candidates only: every item used is picked by hand (scripts/speech/picks.tsv). Searching by subtitle language was tried on
// 7 December 2026 and dropped: most subtitled files are in another language, and some are not fit for learners.
import { existsSync, writeFileSync } from 'node:fs';
const [dir, ...ids] = process.argv.slice(2), sleep = ms => new Promise(r => setTimeout(r, ms));
const { CATALOG } = await import('../../js/data/catalog.js');
const NAME = { arb: 'Arabic', arz: 'Egyptian Arabic', zh: 'Mandarin Chinese', yue: 'Cantonese', nb: 'Norwegian', fa: 'Persian', tl: 'Tagalog', lg: 'Luganda' };
async function api(p) {
  for (let i = 0; ; i++) {
    await sleep(7000);
    const r = await fetch('https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ format: 'json', formatversion: 2, action: 'query', maxlag: 5, ...p }), { headers: { 'User-Agent': 'LanguageForge-build/1.0 (educational; generic client)' } });
    if (r.ok) { const d = await r.json(); if (!d.error) return d; }
    if (i > 6) throw new Error('refused: ' + r.status);
    await sleep((+r.headers.get('retry-after') || 30 * (i + 1)) * 1000);
  }
}
for (const id of ids) {
  const out = `${dir}/${id}.json`; if (existsSync(out)) continue;
  const name = NAME[id] || CATALOG.find(l => l.id === id).name.replace(/ \(.*/, ''), files = new Set();
  try {
    for (const q of [`deepcategory:"Videos in ${name}" filetype:video`, `deepcategory:"Audio files in ${name}" filetype:audio -intitle:LL-Q`]) for (let off = 0; off < 1500;) {
      const d = await api({ list: 'search', srnamespace: 6, srlimit: 500, sroffset: off, srprop: '', srsearch: q });
      for (const x of d.query.search) files.add(x.title);
      if (!d.continue) break; off = d.continue.sroffset;
    }
    const list = [...files], rows = [];
    for (let i = 0, n; i < list.length; i += n) {   // up to 50 titles, fewer where Cyrillic letters would make the address too long (HTTP 414)
      for (n = 1; n < 50 && i + n < list.length && encodeURIComponent(list.slice(i, i + n + 1).join('|')).length < 5000;) n++;
      const base = { titles: list.slice(i, i + n).join('|'), prop: 'imageinfo|categories', iiprop: 'url|size|mime|extmetadata', iiextmetadatafilter: 'LicenseShortName|Artist|ImageDescription', cllimit: 'max', clshow: '!hidden' };
      const pages = {}; let cont = {};
      do { const d = await api({ ...base, ...cont }); for (const p of d.query.pages || []) { const q = (pages[p.title] ||= { cats: [] }); if (p.imageinfo) q.ii = p.imageinfo[0]; q.cats.push(...(p.categories || []).map(c => c.title.slice(9))); } cont = d.continue; } while (cont);
      for (const [t, p] of Object.entries(pages)) if (p.ii?.duration >= 45) rows.push({ title: t, sec: Math.round(p.ii.duration), url: p.ii.url, mime: p.ii.mime, lic: p.ii.extmetadata?.LicenseShortName?.value, by: p.ii.extmetadata?.Artist?.value?.replace(/<[^>]+>/g, '').trim().slice(0, 120), desc: p.ii.extmetadata?.ImageDescription?.value?.replace(/<[^>]+>/g, '').trim().slice(0, 300), cats: p.cats.slice(0, 12) });
    }
    writeFileSync(out, JSON.stringify(rows)); console.log(id, list.length, rows.length);
  } catch (e) { console.log(id, 'stopped', e.message); break; }
}
