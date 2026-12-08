// Mechanical errors in example sentences, as correction lines for apply_typos.mjs: Latin letters typed inside Cyrillic or Greek
// words (only when the repaired word is known), and "" left over from a spreadsheet.   node scripts/tatoeba/letters.mjs <id>
import { readFileSync } from 'node:fs';
import { wiktForms } from '../curriculum/wiktforms.mjs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url), P = await import(new URL('js/data/packs.js', root)); P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
const CYR = Object.fromEntries([...'aаeеoоpрcсyуxхiіAАEЕOОPРCСXХBВHНKКMМTТIІjјJЈsѕSЅèѐéе'].reduce((r, c, i, a) => i % 2 ? r : [...r, [c, a[i + 1]]], [])), GR = Object.fromEntries([...'oοuυvνaαiιpρAΑBΒEΕHΗIΙKΚMΜNΝOΟPΡTΤXΧYΥZΖóόíίáάéέ'].reduce((r, c, i, a) => i % 2 ? r : [...r, [c, a[i + 1]]], []));
const id = process.argv[2], map = id === 'el' ? GR : CYR, own = id === 'el' ? /\p{Script=Greek}/u : /\p{Script=Cyrillic}/u, c = await P.ensureCourse(id), forms = wiktForms(id), n = new Map(), S = c.vocab.filter(v => v.sentence);
for (const v of S) for (const w of v.t.toLowerCase().match(/[\p{L}\p{M}]+/gu) || []) n.set(w, (n.get(w) || 0) + 1);
for (const v of S) {
  for (const w of new Set(v.t.match(/[\p{L}\p{M}]+/gu) || [])) if (/\p{Script=Latin}/u.test(w) && own.test(w)) { const r = [...w].map(x => map[x] || x).join(''), l = r.toLowerCase(); if (!/\p{Script=Latin}/u.test(r) && (forms.has(l) || n.has(l))) console.log([v.id, w, r].join('\t')); else console.error('left', v.id, w); }
  if (v.t.includes('""')) { const t = [/^".*"$/s.test(v.t) ? v.t.slice(1, -1) : '', v.t].map(x => x.replaceAll('""', '"')).find(x => x && !x.includes('""') && x.split('"').length % 2); if (t) console.log([v.id, v.t, t].join('	')); else console.error('left', v.id, v.t); }
}
