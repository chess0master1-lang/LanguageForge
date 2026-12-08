// List recordings on Wikimedia Commons that carry subtitles in a language we teach, with duration, licence and categories.
//   node scripts/speech/fetch_commons.mjs <outdir> <ids…>   → <outdir>/<id>.json (resumable; one request every 5 seconds)
// A subtitle in the language does not make the recording one in that language: select_speech.mjs decides that afterwards.
import { existsSync, writeFileSync } from 'node:fs';
const [dir, ...ids] = process.argv.slice(2), sleep = ms => new Promise(r => setTimeout(r, ms));
const CODE = { arb: 'ar', nb: 'nb', tl: 'tl' };
async function api(p) {
  for (let i = 0; ; i++) {
    await sleep(5000);
    const r = await fetch('https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ format: 'json', formatversion: 2, action: 'query', maxlag: 5, ...p }), { headers: { 'User-Agent': 'LanguageForge-build/1.0 (educational; generic client)' } });
    if (r.ok) { const d = await r.json(); if (!d.error) return d; }
    if (i > 6) throw new Error('refused: ' + r.status);
    await sleep((+r.headers.get('retry-after') || 30 * (i + 1)) * 1000);
  }
}
for (const id of ids) {
  const out = `${dir}/${id}.json`; if (existsSync(out)) continue;
  const code = CODE[id] || id, files = new Set();
  try {
    for (let off = 0; off < 3000;) {
      const d = await api({ list: 'search', srnamespace: 102, srlimit: 500, sroffset: off, srprop: '', srsearch: `intitle:/\.${code}\.srt/` });
      for (const x of d.query.search) files.add('File:' + x.title.replace(/^TimedText:/, '').replace(/\.[\w-]+\.srt$/, ''));
      if (!d.continue) break; off = d.continue.sroffset;
    }
    const list = [...files], rows = [];
    for (let i = 0; i < list.length; i += 50) {
      const base = { titles: list.slice(i, i + 50).join('|'), prop: 'imageinfo|categories', iiprop: 'url|size|mime|extmetadata', iiextmetadatafilter: 'LicenseShortName|Artist|ImageDescription', cllimit: 'max', clshow: '!hidden' };
      const pages = {}; let cont = {};
      do { const d = await api({ ...base, ...cont }); for (const p of d.query.pages || []) { const q = (pages[p.title] ||= { cats: [] }); if (p.imageinfo) q.ii = p.imageinfo[0]; q.cats.push(...(p.categories || []).map(c => c.title.slice(9))); } cont = d.continue; } while (cont);
      for (const [t, p] of Object.entries(pages)) if (p.ii?.duration) rows.push({ title: t, sec: Math.round(p.ii.duration), url: p.ii.url, mime: p.ii.mime, lic: p.ii.extmetadata?.LicenseShortName?.value, by: p.ii.extmetadata?.Artist?.value?.replace(/<[^>]+>/g, '').trim().slice(0, 120), desc: p.ii.extmetadata?.ImageDescription?.value?.replace(/<[^>]+>/g, '').trim().slice(0, 300), cats: p.cats });
    }
    writeFileSync(out, JSON.stringify(rows)); console.log(id, list.length, rows.length);
  } catch (e) { console.log(id, 'stopped', e.message); break; }
}
