// Serbian and Uzbek are taught in Latin letters; some sources come in Cyrillic. This rewrites their data in Latin letters by the official rules
// (js/core/forms.js latinOf). Run it again after those files are rebuilt, then scripts/tatoeba/pin_ease.mjs (packs) and build_holdback.mjs sr uz.
// Usage: node scripts/curriculum/latin_script.mjs [--check]
import { readFileSync, writeFileSync } from 'node:fs';
import { latinOf } from '../../js/core/forms.js';
const NOTE = '; written in Latin letters by the official rules (LanguageForge)', check = process.argv.includes('--check'), CYR = /[\u0400-\u04FF]/; let open = 0;
function file(p, f) {
  const old = readFileSync(p, 'utf8'), d = JSON.parse(old); if (!f(d)) return;
  open++; if (check) return console.log(p, 'still has Cyrillic'); writeFileSync(p, JSON.stringify(d) + (old.endsWith('\n') ? '\n' : '')); console.log(p);
}
const each = id => { let n = 0; const go = o => { for (const k in o) if (typeof o[k] === 'string') { if (CYR.test(o[k]) && k !== 'url') { o[k] = latinOf(id, o[k]); n++; } } else if (o[k] && typeof o[k] === 'object') go(o[k]); return n; }; return go; };
for (const p of ['data/belebele/sr.json', 'data/texts/sr.json']) file(p, d => { const n = each('sr')(d); if (n && !d.source.includes(NOTE)) d.source += NOTE; return n; });
file('data/belebele/uz.json', d => each('uz')(d.passages));
file('data/patterns/uz.json', d => each('uz')(d.patterns.map(p => p.rows)));
file('data/vocab/uz.json', d => { let n = 0; for (const r of d.words) { if (CYR.test(r[5] || '')) { r[5] = latinOf('uz', r[5]); n++; } if (CYR.test(r[0]) && /[a-z]/i.test(r[0])) { r[0] = latinOf('uz', r[0]); n++; } } return n; });   // whole words labelled “Cyrillic spelling of …” stay
file('data/packs/uzb.json', d => {
  const n = each('uz')(d.s); if (!n && !d.words.some(w => CYR.test(w[0]))) return 0;
  const sum = new Map(); for (const [w, c, ...x] of d.words) { const k = latinOf('uz', w); if (sum.has(k)) sum.get(k)[1] += c; else sum.set(k, [k, c, ...x]); }
  d.words = [...sum.values()].sort((a, b) => b[1] - a[1]); return 1;
});
for (const id of ['sr', 'uz']) file(`data/dict/${id}.json`, d => { let n = 0; for (const en in d.en) if (d.en[en].some(r => CYR.test(r[0]))) { n++; const seen = new Set(); d.en[en] = d.en[en].map(r => [latinOf(id, r[0]), ...r.slice(1)]).filter(r => !CYR.test(r[0]) && !seen.has(r[0] + r[1]) && seen.add(r[0] + r[1])); } return n; });
if (check) { console.log(open ? `${open} files` : 'all Latin'); process.exitCode = open ? 1 : 0; }
