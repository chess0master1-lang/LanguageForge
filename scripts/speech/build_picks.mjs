// Hand-picked recordings of connected speech (picks.tsv, transcribed by transcribe_picks.py) → data/speech/<id>.json, beside
// the Wikitongues videos that are already there.
//   node scripts/speech/build_picks.mjs <work dir> <ids…>
// A recording enters only when the recogniser heard the course's language (80%+, so music at the start doesn’t lose a recording) with clear speech. Its level is the higher
// of two measures: how fast it is (letters a second while someone speaks) and how much of it the course has shown by then
// (90% of the running words, names left out). Nothing is hosted: Commons streams a small WebM, and a QuickTime copy for iPhones.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { CATALOG } from '../../js/data/catalog.js';
import * as P from '../../js/data/packs.js';
const root = new URL('../../', import.meta.url), json = (p, d) => existsSync(new URL(p, root)) ? JSON.parse(readFileSync(new URL(p, root), 'utf8')) : d;
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
const [work, ...ids] = process.argv.slice(2), LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'], SPEED = [0, 10, 12.5, 15, Infinity];   // fastest letters a second for each level
const toks = (s, id) => [...new Intl.Segmenter(id === 'arb' || id === 'arz' ? 'ar' : id, { granularity: 'word' }).segment(s)].filter(x => x.isWordLike).map(x => x.segment);
const wait = ms => new Promise(r => setTimeout(r, ms));
async function sources(title) {   // the copies Commons has made for browsers
  const u = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=videoinfo&viprop=derivatives&titles=${encodeURIComponent(title)}`;
  await wait(5000);
  const r = await fetch(u, { headers: { 'user-agent': 'LanguageForge-build/1.0 (educational; generic client)' } }); if (!r.ok) throw new Error(`Commons ${r.status}`);
  const d = Object.values((await r.json()).query.pages)[0].videoinfo?.[0]?.derivatives || [], by = k => d.find(x => x.transcodekey === k)?.src.split('?')[0];
  return [by('480p.vp9.webm') || by('360p.vp9.webm') || by('240p.vp9.webm'), by('360p.mpeg4.mov') || by('144p.mjpeg.mov'), by('mp3')].filter(Boolean);
}
// Course tapes: only the conversation or reading itself, from the end of the English announcement to the start of the drills.
const ENGLISH = /(lesson|conversation|dialogue|listening in|fluency|closer look|practice|the end of|unit|selection|this is|listen|repeat)/i;
function tape(segs) {
  let i = 0; while (i < segs.length && ENGLISH.test(segs[i][2])) i++;
  let j = i; for (; j < segs.length; j++) if (ENGLISH.test(segs[j][2]) || (segs.slice(j, j + 4).length === 4 && segs.slice(j, j + 4).every(s => s[2].split(/\s+/).length === 1)) || segs.slice(i, j).some(s => s[2] === segs[j][2] && s[2].split(/\s+/).length > 2)) break;
  return segs.slice(i, j);
}
for (const id of ids) {
  const l = CATALOG.find(x => x.id === id), c = await P.ensureCourse(l.course || id), unit = n => c.units.find(u => u.n === n)?.level;
  const first = new Map();   // word → index of the first level that shows it
  const see = (s, L) => { const i = LEVELS.indexOf(L); if (i >= 0 && s) for (const w of toks(String(s).toLowerCase(), id)) if (!(first.get(w) <= i)) first.set(w, i); };
  for (const v of c.vocab) see(v.t, v.lvl || unit(v.u));
  for (const t of c.texts || []) for (const p of t.paras || []) see(Array.isArray(p) ? p[0] : p, t.level || unit(t.u));
  for (const d of c.dialogues || []) for (const x of d.lines || []) see(x.t || x[1], d.level || unit(d.u));
  const old = json(`data/speech/${id}.json`, { id, items: [] }), have = new Map(old.items.filter(x => x.script).map(x => [x.page, x])), out = [], chars = ['zh', 'yue', 'ja'].includes(id);
  for (const f of readdirSync(`${work}/${id}`).filter(f => f.endsWith('.json'))) {
    const x = JSON.parse(readFileSync(`${work}/${id}/${f}`, 'utf8')), ia = /archive\.org/.test(x.url), segs = ia ? tape(x.segs.filter(s => s[2])) : x.segs.filter(s => s[2]), text = segs.map(s => s[2]).join(' ');
    const words = toks(text, id), talk = segs.reduce((n, s) => n + s[1] - s[0], 0), clear = segs.reduce((n, s) => n + (s[1] - s[0]) * s[3], 0) / Math.max(talk, 1);
    if ((!ia && (x.lang !== x.want || x.p < 0.8)) || words.length < (ia ? 30 : 60) || clear < -0.6) { console.log(id, 'OUT', x.name, x.lang, x.p, words.length, clear.toFixed(2)); continue; }
    const run = words.filter(w => /\p{L}/u.test(w) && !(/^\p{Lu}/u.test(w) && !first.has(w.toLowerCase()))).map(w => w.toLowerCase()), share = LEVELS.map((_, i) => run.filter(w => first.get(w) <= i).length / run.length);
    const rate = words.join('').length / talk * (chars ? 2.6 : 1), known = share.findIndex(s => s >= 0.9), level = LEVELS[Math.max(1, SPEED.findIndex(s => rate <= s), known < 0 ? 4 : known)];
    const page = ia ? `${x.page}#${encodeURIComponent(x.title.replace(/.mp3$/i, "").slice(-14))}` : `https://commons.wikimedia.org/wiki/${encodeURIComponent(x.title.replace(/ /g, '_'))}`, src = ia ? [] : have.get(page)?.src || await sources(x.title);
    console.log(id, level, x.name, 'rate', rate.toFixed(1), 'known', share.map(s => Math.round(s * 100)).join('/'), 'clear', clear.toFixed(2), src.length);
    out.push({ title: x.name, level, seconds: Math.round(talk), kind: x.kind, url: x.url.split('?')[0] + (ia ? `#t=${Math.max(0, Math.floor(segs[0][0]))},${Math.ceil(segs.at(-1)[1]) + 1}` : ''), src, audio: /^audio|ogg$/.test(x.mime) || undefined, page, credit: String(x.by || 'Wikimedia Commons').replace(/\s+/g, ' ').slice(0, 90), license: x.lic, script: segs.map(s => [Math.round(s[0]), s[2]]) });
  }
  const items = [...out, ...old.items.filter(x => !x.script)].sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.seconds - b.seconds);
  writeFileSync(new URL(`data/speech/${id}.json`, root), JSON.stringify({ id, items }));
  console.log(id, LEVELS.map(L => `${L} ${Math.round(items.filter(x => x.level === L).reduce((n, x) => n + x.seconds, 0) / 60)}m`).join(' '));
}
