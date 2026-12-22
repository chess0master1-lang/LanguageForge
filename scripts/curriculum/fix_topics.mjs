// The topic units (data/topics) were built by looking up English words in a dictionary and taking its first translation: „Numbers“ then taught German man as “one”.
// Topic words that the course itself explains with another meaning, or explains nowhere else, are listed; somebody who knows the language decides each one, and the decisions are kept in
// data/topic-decisions.json: keep (both meanings are right), swap (the course's own word for that meaning) or drop. A dropped word keeps its place (`x: 1`), because
// learners' cards are numbered by it; a swapped one gets a new card (`r: 1`).
//   node scripts/curriculum/fix_topics.mjs --list <dir> [ids…]     writes <dir>/<id>.json, the undecided words
//   node scripts/curriculum/fix_topics.mjs --take <dir> [ids…]     checks <dir>/<id>.done.json and applies it
//   node scripts/curriculum/fix_topics.mjs --check [ids…]          fails while one is undecided
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url), at = p => new URL(p, root), J = p => JSON.parse(readFileSync(at(p), 'utf8'));
const P = await import(at('js/data/packs.js')), { checkMeaning } = await import(at('js/core/checker.js'));
P.setPackFetcher(async p => { if (!existsSync(at(p))) throw Object.assign(new Error(p), { status: 404 }); return J(p); });
const args = process.argv.slice(2), mode = args[0], dir = mode === '--check' ? null : args[1], ids = args.slice(dir ? 2 : 1), all = ids.length ? ids : J('data/registry.json').languages.filter(r => r.matrix?.complete).map(r => r.course || r.id);
if (!['--list', '--take', '--check'].includes(mode)) { console.error('--list <dir> | --take <dir> | --check'); process.exit(2); }
const DEC = 'data/topic-decisions.json', dec = existsSync(at(DEC)) ? J(DEC) : {};
const STOP = new Set('a an the to of in on at be is or and for with sth something someone'.split(' ')), stems = g => new Set(String(g).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(w => w && !STOP.has(w)).map(w => w.replace(/(ing|es|s|ed)$/, '')));
const senses = g => String(g).replace(/\([^()]*\)/g, '').split(/[;,/]/).map(x => x.trim().toLowerCase().replace(/^(to|the|an?) /, '')).filter(Boolean);
// different English words for the same thing, or a word that covers both: no contradiction
const SAME = ['mother mum mom mama', 'father dad papa', 'goodbye bye', 'hello hi', 'man person human husband', 'woman wife lady', 'arm hand', 'leg foot', 'finger toe', 'brother sibling', 'sister sibling', 'child kid baby', 'boy son', 'girl daughter', 'okay ok good', 'yes yeah', 'people person human folk', 'family household', 'zero null nought', 'sorry excuse apology pardon forgive', 'evening night', 'big large great', 'small little', 'stomach belly', 'house home', 'sick ill', 'happy glad', 'shop store', 'autumn fall', 'holiday vacation', 'car automobile', 'road street way', 'pants trousers', 'phone telephone', 'film movie', 'doctor physician', 'begin start', 'speak talk', 'fast quick', 'close shut', 'thanks thank'].map(x => new Set(x.split(' ')));
export const agrees = (g, others) => { const a = stems(g); for (const s of SAME) if ([...s].some(w => a.has(w))) s.forEach(w => a.add(w)); return others.some(o => [...stems(o)].some(w => a.has(w)) || ['correct', 'close'].includes(checkMeaning(String(g), senses(o)).verdict)); };
let open = 0, total = 0; const did = { keep: 0, swap: 0, drop: 0 }, refused = [];
for (const id of all) {
  const c = await P.ensureCourse(id), file = [`data/topics/${c.catalogId || id}.json`, `data/topics/${id}.json`].find(f => existsSync(at(f))); if (!file) continue;
  const d = J(file), own = new Map(), rank = v => ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(v.lvl) + (/^cw/.test(v.id) ? 0.5 : 0), mine = (dec[id] ||= {});
  for (const v of c.vocab) if (!v.sentence && !/^tp/.test(v.id) && v.g) { const k = v.t.toLowerCase(); own.set(k, [...(own.get(k) || []), v]); }
  const words = [...own.values()].flat().sort((a, b) => rank(a) - rank(b)), by = new Map(); for (const v of words) for (const s of senses(v.g)) by.set(s, [...(by.get(s) || []), v]);
  const list = []; for (const u of d.units) for (const w of u.words) { if (w.x || w.r) continue; total++; const o = own.get(w.t.toLowerCase()); if (!(o && agrees(w.g, o.map(v => v.g))) && mine[`${u.id}|${w.t}`] !== 'keep') list.push({ u, w, o, key: `${u.id}|${w.t}` }); }
  if (mode === '--list' && list.length) writeFileSync(new URL(`file:///${dir}/${id}.json`), JSON.stringify(list.map(({ u, w, o, key }) => ({ key, topic: u.title, word: w.t, taughtAs: w.g, courseSays: (o || []).map(v => v.g).join(' / ').slice(0, 160), ...(w.ex ? { example: w.ex } : {}), candidates: [...new Set((by.get(senses(w.g)[0]) || []).map(v => v.t))].slice(0, 6) })), null, 1));
  if (mode === '--take' && existsSync(new URL(`file:///${dir}/${id}.done.json`))) {
    const done = JSON.parse(readFileSync(new URL(`file:///${dir}/${id}.done.json`), 'utf8'));
    for (const { u, w, key } of [...list]) {
      const x = done[key]; if (!x) continue; const to = x.swap && own.get(String(x.swap).toLowerCase())?.[0], have = new Set(u.words.filter(y => !y.x && y !== w).map(y => y.t.toLowerCase()));
      if (x === 'keep') { mine[key] = 'keep'; did.keep++; }
      else if (to && !have.has(to.t.toLowerCase())) { mine[key] = { swap: to.t }; Object.assign(w, { t: to.t, pos: to.pos || w.pos, tr: to.tr || '', ex: null, r: 1 }); did.swap++; }
      else if (x === 'drop' || to) { mine[key] = 'drop'; w.x = 1; did.drop++; }
      else { refused.push(`${id} ${key} ${JSON.stringify(x)}`); continue; }
      list.splice(list.findIndex(y => y.w === w), 1);
    }
    writeFileSync(at(file), JSON.stringify(d));
  }
  if (!Object.keys(mine).length) delete dec[id];
  open += list.length; if (list.length && mode !== '--list') console.log(id, list.length, list.slice(0, 5).map(x => `${x.w.t}=${x.w.g}`).join(' | '));
}
if (mode === '--take') writeFileSync(at(DEC), JSON.stringify(dec, null, 1));
if (refused.length) console.log(`not a word of the course: ${refused.length}\n${refused.slice(0, 40).join('\n')}`);
console.log(`${total} topic words, ${open} undecided${mode === '--take' ? `; kept ${did.keep}, swapped ${did.swap}, dropped ${did.drop}` : ''}`); if (mode === '--check' && open) process.exitCode = 1;
