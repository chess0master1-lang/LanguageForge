// data/words/<id>.json: which spellings exist in a language, for the spelling questions under free writing (js/core/writing.js).
//   { id, source, license, n, k, bits }   a Bloom filter in base64: a word it holds is always recognised; about 1 in 30 misspellings passes as well
// Words: Wiktionary's forms and film-subtitle counts, as scripts/curriculum/wiktforms.mjs reads them, most frequent first, at most MAX.
//   node scripts/vocab/build_words.mjs <ids…>          (needs the build data outside the repository)
import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { wiktForms } from '../curriculum/wiktforms.mjs';
import { bloomBits, wordForm } from '../../js/core/writing.js';
const FREQ = process.env.FREQ_WORDS || 'C:/Users/chess/LanguageForge-downloads/freqwords', MAX = 350000, OUT = new URL('../../data/words/', import.meta.url); mkdirSync(OUT, { recursive: true });
for (const id of process.argv.slice(2)) {
  const all = wiktForms(id), n = new Map(), q = `${FREQ}/${id}.txt`;
  if (existsSync(q)) for (const l of readFileSync(q, 'utf8').split('\n')) { const i = l.lastIndexOf(' '); if (i > 0) { const w = wordForm(id, l.slice(0, i)); n.set(w, (n.get(w) || 0) + +l.slice(i + 1)); } }
  const words = [...new Set([...all].map(w => wordForm(id, w)))].filter(w => [...w].length >= 2).sort((a, b) => (n.get(b) || 0) - (n.get(a) || 0)).slice(0, MAX);
  if (words.length < 20000) { console.log(id, 'too few words', words.length); continue; }
  const size = Math.ceil(words.length * 7 / 8), k = 5, b = new Uint8Array(size); for (const w of words) for (const i of bloomBits(w, size * 8, k)) b[i >> 3] |= 1 << (i & 7);
  writeFileSync(new URL(`${id}.json`, OUT), JSON.stringify({ id, source: `English Wiktionary (via kaikki.org / wiktextract)${n.size ? ' and FrequencyWords (film subtitles, OpenSubtitles 2018)' : ''}`, license: 'CC BY-SA 4.0', n: words.length, k, bits: Buffer.from(b).toString('base64') }));
  console.log(id, words.length, `${Math.round(size / 1024)} KB`);
}
