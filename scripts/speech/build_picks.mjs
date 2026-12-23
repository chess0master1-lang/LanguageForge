// Hand-picked recordings of connected speech (picks.tsv, transcribed by transcribe_picks.py) → data/speech/<id>.json, beside
// the Wikitongues videos that are already there.
//   node scripts/speech/build_picks.mjs <work dir> <ids…>
// A recording enters only when the recogniser heard the course's language (80%+, so music at the start doesn’t lose a recording) with clear speech. Its level is the higher
// of two measures: how fast it is (letters a second while someone speaks) and how much of it the course has shown by then
// (90% of the running words, another form of a known word counting one level later, names left out; 80% for the short dialogues on course tapes, where one shopping list is a fifth of the text). Nothing is hosted: Commons streams a small WebM, and a QuickTime copy for iPhones.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { CATALOG } from '../../js/data/catalog.js';
import * as P from '../../js/data/packs.js';
const root = new URL('../../', import.meta.url), json = (p, d) => existsSync(new URL(p, root)) ? JSON.parse(readFileSync(new URL(p, root), 'utf8')) : d;
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
const [work, ...ids] = process.argv.slice(2), LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'], SPEED = [0, 10, 12.5, 15, Infinity];   // fastest letters a second for each level
const toks = (s, id) => [...new Intl.Segmenter(id === 'arb' || id === 'arz' ? 'ar' : id, { granularity: 'word' }).segment(s)].filter(x => x.isWordLike).map(x => x.segment);
const wait = ms => new Promise(r => setTimeout(r, ms));
// The copies Commons has made for browsers: twenty titles to a request, answers kept, and the wait that Commons asks for respected.
const keep = `${work}/sources.json`, got = existsSync(keep) ? JSON.parse(readFileSync(keep, 'utf8')) : {};
async function ask(titles) {
  for (let i = 0; i < titles.length; i += 20) {
    const u = `https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&maxlag=5&prop=videoinfo&viprop=derivatives&titles=${encodeURIComponent(titles.slice(i, i + 20).join('|'))}`;
    let r; for (let n = 0; n < 4; n++) { await wait(5000); r = await fetch(u, { headers: { 'user-agent': 'LanguageForge-build/1.0 (educational; generic client)' } }); if (r.status !== 429) break; const s = +r.headers.get('retry-after') || 600; console.log('Commons asks for a pause:', s, 's'); await wait(s * 1000); }
    if (!r.ok) throw new Error(`Commons ${r.status}`);
    const j = await r.json(); if (j.error || j.continue) throw new Error(`Commons ${j.error?.code || 'incomplete answer'}`);
    for (const p of j.query.pages) {
      const d = p.videoinfo?.[0]?.derivatives || [], by = k => d.find(x => x.transcodekey === k)?.src.split('?')[0];
      got[p.title] = [by('480p.vp9.webm') || by('360p.vp9.webm') || by('240p.vp9.webm'), by('360p.mpeg4.mov') || by('144p.mjpeg.mov'), by('mp3')].filter(Boolean);
    }
    writeFileSync(keep, JSON.stringify(got));
  }
}
const sources = title => got[title.replace(/_/g, ' ')] || [];
// Course tapes: only the conversation or reading itself, from the end of the English announcement to the start of the drills.
const ENGLISH = /\b(lesson|conversation\W+(listening|fluency|pronunciation)|listening in|fluency|closer look|practice|the end of|foreign service|metropolitan|familiari[sz]ation|short.term|days of the week|unit \d|selection \d|this is|listen|repeat)\b|^\W*(conversation|setting|pronunciation|numbers)\W*$/i;
const TAPES = json('scripts/speech/tapes.json', {});   // tapes read and titled by hand; once a language is listed, its other tapes stay out (cut off, or only the setting)
const HEARD = json('scripts/speech/heard.json', {});   // words the recogniser misheard, corrected by hand: language → [heard, said]
const WORDS = json('scripts/speech/words.json', {}), TAUGHT = 12, needs = {};   // key words shown before listening: language → title → [word, meaning]
const speed = (segs, words, talk, ia, chars) => words.join('').length / (ia ? segs.at(-1)[1] - segs[0][0] : talk) * (chars ? 2.6 : 1);   // letters a second
const UNREAD = new Set(readFileSync(new URL('scripts/speech/picks.tsv', root), 'utf8').split(/\r?\n/).map(l => l.split('\t')).filter(c => c[4] === 'unread').map(c => `${c[0]} ${c[3]}`));   // nobody has read the transcript yet
const plain = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), count = s => plain(s).split(' ').length;
function tape(segs) {
  const best = []; let cur = [], said = new Set();
  const end = () => { if (cur.reduce((n, s) => n + count(s[2]), 0) > best.reduce((n, s) => n + count(s[2]), 0)) best.splice(0, best.length, ...cur); cur = []; };
  for (let k = 0; k < segs.length; k++) {
    const t = segs[k][2], p = plain(t), next = segs.slice(k, k + 4);
    if (ENGLISH.test(t)) { end(); continue; }
    if ((count(t) > 2 && [...said].some(x => x === p || (count(t) > 3 && x.includes(p)))) || (next.length === 4 && next.every(s => count(s[2]) <= 3))) { end(); if (best.length) break; continue; }   // the drills repeat the conversation in pieces
    cur.push(segs[k]); said.add(p);
  }
  end(); return best;
}
for (const id of ids) {
  const l = CATALOG.find(x => x.id === id), c = await P.ensureCourse(l.course || id), unit = n => c.units.find(u => u.n === n)?.level;
  const first = new Map();   // word → index of the first level that shows it
  const see = (s, L) => { const i = LEVELS.indexOf(L); if (i >= 0 && s) for (const w of toks(String(s).toLowerCase(), id)) if (!(first.get(w) <= i)) first.set(w, i); };
  for (const v of c.vocab) see(v.t, v.lvl || unit(v.u));
  for (const t of c.texts || []) for (const p of t.paras || []) see(Array.isArray(p) ? p[0] : p, t.level || unit(t.u));
  for (const d of c.dialogues || []) for (const x of d.lines || []) see(x.t || x[1], d.level || unit(d.u));
  // Another form of a word the course has shown (its dictionary tables: data/forms) counts from the next level on: at A2 a reader of «рука» meets «руками».
  const table = new Map(); for (const [base, , forms] of json(`data/forms/${id}.json`, { words: [] }).words) { const all = [base, ...forms.split(' ')].map(w => w.toLowerCase()), i = Math.min(...all.map(w => first.get(w) ?? 9)) + 1; if (i < 9) for (const w of all) if (!(table.get(w) <= i)) table.set(w, i); }
  const kin = new Map(); for (const [base, , forms] of json(`data/forms/${id}.json`, { words: [] }).words) { const all = [base, ...forms.split(' ')].map(w => w.toLowerCase()); for (const w of all) kin.set(w, new Set([...(kin.get(w) || []), ...all])); }
  const family = w => kin.get(w) || new Set([w]);
  const met = w => Math.min(first.get(w) ?? 9, table.get(w) ?? 9);
  const old = json(`data/speech/${id}.json`, { id, items: [] }), have = new Map(old.items.filter(x => x.script).map(x => [x.page, x])), out = [], chars = ['zh', 'yue', 'ja'].includes(id);
  await ask(readdirSync(`${work}/${id}`).filter(f => f.endsWith('.json')).map(f => JSON.parse(readFileSync(`${work}/${id}/${f}`, 'utf8'))).filter(x => !/archive.org/.test(x.url)).map(x => x.title.replace(/_/g, ' ')).filter(t => !got[t]));
  for (const f of readdirSync(`${work}/${id}`).filter(f => f.endsWith('.json'))) {
    const x = JSON.parse(readFileSync(`${work}/${id}/${f}`, 'utf8')), heard = x.segs.filter(s => s[2]).map(([a, b, t, ...r]) => [a, b, (HEARD[id] || []).reduce((t, [w, c]) => t.replaceAll(w, c), t), ...r]), ia = /archive\.org/.test(x.url), segs = ia ? tape(heard.slice(heard.findIndex(s => /listening in/i.test(s[2])) + 1)) : heard, text = segs.map(s => s[2]).join(' '), no = ia && x.name.match(/\((\d+)\)/)?.[1], named = no && TAPES[id]?.[no]; if (ia && TAPES[id] && !named) { console.log(id, 'LEFT OUT', x.name); continue; }
    if (UNREAD.has(`${id} ${x.name}`) && !process.env.NEED) { console.log(id, 'UNREAD', x.name); continue; }
    const words = toks(text, id), talk = segs.reduce((n, s) => n + s[1] - s[0], 0), clear = segs.reduce((n, s) => n + (s[1] - s[0]) * s[3], 0) / Math.max(talk, 1);
    if ((!ia && (x.lang !== x.want || x.p < 0.8)) || words.length < (ia ? 30 : 60) || clear < -0.6) { console.log(id, 'OUT', x.name, x.lang, x.p, words.length, clear.toFixed(2)); continue; }
    // A taught word is known in every form: by the tables, or by three quarters of its letters (the tables lack some words).
    const stems = (WORDS[id]?.[x.name] || []).slice(0, TAUGHT).map(([w]) => w.toLowerCase()).filter(w => !/\s/.test(w) && w.length > 4).map(w => w.slice(0, Math.ceil(w.length * 0.75)));
    const run = words.filter(w => /\p{L}/u.test(w) && !(/^\p{Lu}/u.test(w) && met(w.toLowerCase()) > 4)).map(w => w.toLowerCase()), taught = (WORDS[id]?.[x.name] || []).slice(0, TAUGHT), shown = new Set(taught.flatMap(([w]) => [...toks(w.toLowerCase(), id)].flatMap(w => [w, ...family(w)]))),
      share = LEVELS.map((_, i) => run.filter(w => met(w) <= i || shown.has(w) || stems.some(s => w.startsWith(s))).length / run.length);
    if (process.env.NEED) {   // the fewest words that would open the recording at each level, most frequent families first
      const need = LEVELS.map((_, i) => { let rest = run.filter(w => met(w) > i); const pick = []; while (rest.length / run.length > (ia ? 0.2 : 0.1) && pick.length < 40) { const n = new Map(); for (const w of rest) n.set(w, rest.filter(v => family(w).has(v)).length); const [w] = [...n].sort((a, b) => b[1] - a[1])[0]; pick.push(w); rest = rest.filter(v => !family(w).has(v)); } return pick; });
      const at = need.findIndex((n, i) => i > 0 && n.length <= TAUGHT); needs[x.name] = { level: at < 0 ? null : LEVELS[Math.max(at, SPEED.findIndex(s => speed(segs, words, talk, ia, chars) <= s))], words: at < 0 ? need[4] : need[at], counts: need.map(n => n.length) };
    }
    const rate = speed(segs, words, talk, ia, chars), known = share.findIndex(s => s >= (ia ? 0.8 : 0.9)), level = LEVELS[Math.max(1, SPEED.findIndex(s => rate <= s), known < 0 ? 4 : known)];
    const page = ia ? `${x.page}#${encodeURIComponent(x.title.replace(/.mp3$/i, "").slice(-14))}` : `https://commons.wikimedia.org/wiki/${encodeURIComponent(x.title.replace(/ /g, '_'))}`, src = ia ? [] : have.get(page)?.src || sources(x.title);
    console.log(id, level, x.name, 'rate', rate.toFixed(1), 'known', share.map(s => Math.round(s * 100)).join('/'), 'clear', clear.toFixed(2), src.length);
    out.push({ title: named || x.name, level, seconds: Math.round(talk), kind: x.kind, url: x.url.split('?')[0] + (ia ? `#t=${Math.max(0, Math.floor(segs[0][0]))},${Math.ceil(segs.at(-1)[1]) + 1}` : ''), src, audio: /^audio|ogg$/.test(x.mime) || undefined, page, credit: String(x.by || 'Wikimedia Commons').replace(/\s+/g, ' ').slice(0, 90), license: x.lic, script: segs.map(s => [Math.round(s[0]), s[2]]), ...(taught.length ? { words: taught } : {}) });
  }
  if (process.env.NEED) { writeFileSync(`${work}/${id}-need.json`, JSON.stringify(needs, null, 1)); continue; }
  const items = [...out, ...old.items.filter(x => !x.script)].sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.seconds - b.seconds);
  writeFileSync(new URL(`data/speech/${id}.json`, root), JSON.stringify({ id, items }));
  console.log(id, LEVELS.map(L => `${L} ${Math.round(items.filter(x => x.level === L).reduce((n, x) => n + x.seconds, 0) / 60)}m`).join(' '));
}
