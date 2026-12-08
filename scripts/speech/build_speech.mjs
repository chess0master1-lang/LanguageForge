// Native speakers talking freely: Wikitongues videos on Wikimedia Commons (CC BY), streamed from Commons, nothing stored.
//   node scripts/speech/build_speech.mjs <wikitongues.json>   → data/speech/<id>.json
// <wikitongues.json>: [{ title, sec, url, lic, desc }] from the Commons API (search "intitle:WIKITONGUES filetype:video").
// The language is read from the title ("X speaking Y"); a video is used only when Y is exactly one catalogue language.
// Natural-speed speech is B2 work at the earliest for listening in detail, so every item is B2.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const root = new URL('../../', import.meta.url);
const { CATALOG } = await import(new URL('js/data/catalog.js', root));
const key = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
const ALIAS = { norwegian: 'nb', 'bosnian': 'bos', farsi: 'fa', persian: 'fa', mandarin: 'zh', 'mandarin chinese': 'zh', cantonese: 'yue', tagalog: 'tl', filipino: 'tl', bengali: 'bn', bangla: 'bn', kurmanji: 'kmr', 'brazilian portuguese': 'pt', 'mexican spanish': 'es', 'haitian creole': 'ht', odia: 'or', burmese: 'my', punjabi: 'pa', 'egyptian arabic': 'arz' };
const names = new Map();
for (const l of CATALOG) if ((l.course || l.pack) && !l.via) for (const n of new Set([l.name, l.name.replace(/\s*\(.*\)/, '')].map(key))) names.set(n, names.has(n) && names.get(n) !== l.id ? null : l.id);
const items = JSON.parse(readFileSync(process.argv[2], 'utf8')), out = {}, left = {};
for (const x of items) {
  const m = /WIKITONGUES\W*(.+?) (?:speaking|speaks) (.+?)\.(webm|ogv)$/i.exec(x.title); if (!m || !/^CC BY/.test(x.lic || '') || !(x.sec >= 30)) continue;
  if (/ and |,|&/.test(m[2])) continue;   // two languages in one video
  const id = ALIAS[key(m[2])] || names.get(key(m[2])) || names.get(key(m[2].replace(/\s*\(.*\)/, '')));
  if (!id || !CATALOG.some(l => l.id === id)) { left[m[2]] = (left[m[2]] || 0) + 1; continue; }
  (out[id] ||= []).push({ title: `${m[1].trim()} speaks ${m[2].trim()}`, level: 'B2', seconds: Math.round(x.sec), kind: 'free talk', url: x.url, page: `https://commons.wikimedia.org/wiki/${encodeURIComponent(x.title.replace(/ /g, '_'))}`, credit: 'Wikitongues', license: x.lic });
}
mkdirSync(new URL('data/speech/', root), { recursive: true });
for (const [id, list] of Object.entries(out)) writeFileSync(new URL(`data/speech/${id}.json`, root), JSON.stringify({ id, items: list.sort((a, b) => a.seconds - b.seconds) }));
console.log(Object.keys(out).length, 'languages', Object.entries(out).map(([k, v]) => `${k}:${v.length}/${Math.round(v.reduce((n, x) => n + x.seconds, 0) / 60)}m`).join(' ')); console.log('unmatched', Object.keys(left).length, Object.keys(left).join(', ').slice(0, 2500));
