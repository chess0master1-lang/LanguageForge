// Inflected forms that English Wiktionary lists (CC BY-SA 4.0, via kaikki.org), as a further source for checking authored
// text: without them a check that has seen only sentences rejects polskiego and piątku, and authors flatten their language.
// The extracts are build data outside the repository (LanguageForge-data/kaikki/forms); without them the check is stricter.
//   node scripts/curriculum/wiktforms.mjs <ids…>   calibration: real forms judged without themselves, and forms with one letter changed
import { existsSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { plainForm } from '../../js/core/forms.js';
const DIR = process.env.WIKT_FORMS || 'C:/Users/chess/LanguageForge-data/kaikki/forms', cache = new Map();
const FREQ = process.env.FREQ_WORDS || 'C:/Users/chess/LanguageForge-downloads/freqwords', MIN = +process.env.FREQ_MIN || 20;
const OUT = /obsolete|archaic|misspelling|dialectal|romanization|rare|dated|nonstandard|table-tags|inflection-template|class/;
export function wiktForms(id) {
  if (cache.has(id)) return cache.get(id);
  const set = new Set(), f = `${DIR}/${id}.jsonl`; cache.set(id, set);
  if (existsSync(f)) for (const line of readFileSync(f, 'utf8').split('\n')) {
    if (!line) continue;
    const x = JSON.parse(line); for (const [w, tags] of [[x.w, []], ...(x.forms || [])]) if (!tags.some(t => OUT.test(t))) for (const p of plainForm(id, w).toLowerCase().match(/[\p{L}\p{M}'’-]+/gu) || []) set.add(p.normalize('NFC'));
  }
  // Film-subtitle word counts (FrequencyWords, CC BY-SA 4.0), for the many inflected forms that no table lists. Rare strings are
  // typing errors, and a spelling without its accents is left out when the accented one is eight times as common.
  const q = `${FREQ}/${id}.txt`;
  if (existsSync(q)) {
    const rows = readFileSync(q, 'utf8').split('\n').map(l => l.trim().split(' ')).filter(r => +r[1] >= MIN && /^[\p{L}\p{M}'’-]+$/u.test(r[0])), bare = w => w.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').replace(/ı/g, 'i').replace(/ł/g, 'l'), top = new Map();
    for (const [w, n] of rows) { const b = bare(w); if (!(top.get(b) >= +n)) top.set(b, +n); }
    for (const [w, n] of rows) if (top.get(bare(w)) < 8 * n) set.add(w.normalize('NFC'));
  }
  return set;
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
  const root = new URL('../../', import.meta.url), P = await import(new URL('js/data/packs.js', root)); P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
  for (const id of process.argv.slice(2)) {
    const course = await P.ensureCourse(id), n = new Map(), forms = wiktForms(id); let seed = 7; const rnd = k => (seed = (seed * 48271) % 2147483647) % k;
    for (const v of course.vocab) if (v.sentence) for (const w of new Set(v.t.match(/[\p{L}\p{M}]+/gu))) if (!/^\p{Lu}/u.test(w)) n.set(w, (n.get(w) || 0) + 1);
    const one = [...n].filter(x => x[1] === 1).map(x => x[0]).filter(w => w.length > 2), bits = one.flatMap(w => [...w]), fake = one.map(w => { const c = [...w]; c[rnd(c.length)] = bits[rnd(bits.length)]; return c.join(''); }).filter(w => !n.has(w));
    console.log(id, 'forms', forms.size, '| real forms seen once:', one.length, 'known', (one.filter(w => forms.has(w)).length / one.length).toFixed(2), '| changed forms known', (fake.filter(w => forms.has(w)).length / fake.length).toFixed(3));
  }
}
