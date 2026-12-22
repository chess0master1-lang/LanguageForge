// Inflected form → base word, for looking up words in real texts: data/forms/<course id>.json
//   { id, source, license, words: [[base word, part of speech, "form form …"], …] }
// Which form it is (person, case …) is not kept: the tables of some languages carry shifted or internal tags, and one spelling often fills several cells.
// Pronoun tables that list every person under every headword are left out.
//
// Usage: node scripts/vocab/build_forms.mjs <dir of extract_forms.py output> [ids…]
// Forms are as the inflection tables of English Wiktionary record them. Left out: forms of several words, forms the extractor could not read,
// transcriptions, and forms equal to their base word. A file holds at most BUDGET bytes, so that a phone can use it: the course's core words come first,
// in order of frequency, then dictionary words with few forms.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { wordKey } from '../../js/core/forms.js';
const [dir, ...ids] = process.argv.slice(2), BAD = /^(error-|romanization|transliteration|table-tags|inflection-template|class|auxiliary|canonical|abbreviation|multiword-construction)/;
const BUDGET = 4e6;
mkdirSync('data/forms', { recursive: true });
let files = 0, bytes = 0;
for (const f of readdirSync(dir).filter(f => f.endsWith('.jsonl'))) {
  const id = f.slice(0, -6); if (ids.length && !ids.includes(id)) continue;
  const all = [], vp = `data/vocab/${id}.json`, rank = new Map((existsSync(vp) ? JSON.parse(readFileSync(vp, 'utf8')).words : []).map((r, i) => [r[0], i]));
  for (const line of readFileSync(`${dir}/${f}`, 'utf8').split('\n')) {
    if (!line) continue;
    const e = JSON.parse(line), base = wordKey(id, e.w), out = new Set(), has = t => e.forms.some(f => f[1].includes(t));
    if (/^(pron|det|article)$/.test(e.pos) && has('first-person') && has('second-person')) continue;
    for (const [form, tags] of e.forms) {
      const k = wordKey(id, form); if (!k || k === base || /[\s:|/()\[\],.…*?-]/.test(k) || !/^[\p{L}\p{M}\p{N}'·]+$/u.test(k) || tags.some(t => BAD.test(t)) || out.has(k)) continue;
      out.add(k);
    }
    if (out.size) all.push([e.w, e.pos, [...out].join(' ')]);
  }
  let size = 0; const key = w => rank.get(w[0]) ?? 1e6 + w[2].length;
  const words = all.sort((a, b) => key(a) - key(b)).filter(w => (size += Buffer.byteLength(w[2]) + w[0].length + 20) <= BUDGET);
  if (words.reduce((n, w) => n + w[2].split(' ').length, 0) < 200) continue;   // too few to be worth a file
  const s = JSON.stringify({ id, source: 'Inflection tables from English Wiktionary (via kaikki.org / wiktextract), as recorded there', license: 'CC BY-SA 4.0 and GFDL', words });
  writeFileSync(`data/forms/${id}.json`, s); files++; bytes += Buffer.byteLength(s);
}
console.log(`${files} files, ${Math.round(bytes / 1e6)} MB`);
