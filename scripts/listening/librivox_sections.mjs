// Sections, readers, durations and text sources of LibriVox recordings (public domain), from LibriVox's own API.
//   node scripts/listening/librivox_sections.mjs <librivox.json from archive.org> <out.json>   (resumable, one request a second)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const [src, out] = process.argv.slice(2), done = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : {};
const lang = x => [x.language].flat()[0], items = JSON.parse(readFileSync(src, 'utf8')).filter(x => !/bibl|testament|reina.?valera|luther/i.test([x.title].flat()[0] + x.identifier));
const per = {};
const pick = items.filter(x => (per[lang(x)] = (per[lang(x)] || 0) + 1) <= 220);
let n = 0;
for (const x of pick) {
  if (x.identifier in done) continue;
  const title = [x.title].flat()[0] || '';
  await new Promise(r => setTimeout(r, 1000));
  try {
    const r = await fetch('https://librivox.org/api/feed/audiobooks?' + new URLSearchParams({ title: title.replace(/^(der|die|das|el|la|los|las|le|les|il|lo|o|a) /i, '').slice(0, 60), extended: 1, format: 'json' }), { headers: { 'User-Agent': 'LanguageForge-build/1.0 (educational)' } });
    if (r.status === 404) { done[x.identifier] = null; continue; }
    if (!r.ok) { await new Promise(r => setTimeout(r, 30000)); continue; }
    const b = (await r.json()).books?.find(b => String(b.url_iarchive || b.url_zip_file).includes(x.identifier));
    done[x.identifier] = b ? { lang: lang(x), title: b.title, authors: b.authors.map(a => ({ name: `${a.first_name} ${a.last_name}`.trim(), died: a.dod })), text: b.url_text_source, page: b.url_librivox, sections: b.sections.map(s => ({ n: +s.section_number, t: s.title, sec: +s.playtime, url: s.listen_url, by: s.readers?.[0]?.display_name })) } : null;
  } catch { /* try again on the next run */ }
  if (++n % 20 === 0) writeFileSync(out, JSON.stringify(done));
}
writeFileSync(out, JSON.stringify(done)); console.log('done', Object.values(done).filter(Boolean).length);
