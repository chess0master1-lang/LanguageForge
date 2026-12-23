// Danger phrases for the conversations: what the partner must never overlook (chest pain, no breath, heavy bleeding, fainting).
//   node scripts/curriculum/danger.mjs check|install <file.json>   { "<course id>": { t, tr, en, say, sayTr, sayEn, kw: […], not: […] } } → "danger" in data/talk/<id>.json
// t is a model sentence a learner can say, say the partner's line that calls for help, kw the phrases that trigger it, not their denials.
// Listed for reading: every model reply and course sentence that triggers it, since those would be false alarms or belong to an emergency path.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url), P = await import(new URL('js/data/packs.js', root)), { CATALOG } = await import(new URL('js/data/catalog.js', root)), { saysDanger, dangerFor } = await import(new URL('js/core/talk.js', root)), { tokenCheck } = await import('./talk.mjs');
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
const [cmd, path] = process.argv.slice(2), all = JSON.parse(readFileSync(path, 'utf8')); let failed = 0;
for (const [id, d] of Object.entries(all)) {
  const at = new URL(`data/talk/${id}.json`, root), errors = []; if (!existsSync(at)) { console.log(id, 'FAIL no conversations'); failed++; continue; }
  const course = await P.ensureCourse(CATALOG.find(x => x.id === id)?.course || id), talk = JSON.parse(readFileSync(at, 'utf8')), tr = !!course.translit;
  for (const k of ['t', 'en', 'say', 'sayEn', ...(tr ? ['tr', 'sayTr'] : [])]) if (!d[k]) errors.push(`${k} is missing`);
  if (!tr && (d.tr || d.sayTr)) errors.push('no romanisation in this course');
  if (!(d.kw?.length >= 10)) errors.push('at least 10 trigger phrases'); if (!(d.not?.length >= 6)) errors.push('at least 6 denials');
  if (!errors.length) {
    if (!saysDanger(d, d.t, course)) errors.push('the model sentence does not trigger it');
    for (const k of d.kw) if (!saysDanger({ kw: d.kw, not: d.not }, k, course)) errors.push(`“${k}” is cancelled by a denial`);
    for (const k of d.not) { if (saysDanger(d, k, course)) errors.push(`the denial “${k}” still triggers it`); if (!saysDanger({ kw: d.kw, not: [] }, k, course)) errors.push(`the denial “${k}” is not needed: no trigger is inside it`); }
  }
  const tok = tokenCheck(id, course, true), odd = [...new Set([d.t, d.say, ...(d.kw || []), ...(d.not || [])].flatMap(x => tok.missing(x || '')))];
  const hits = Object.entries(talk.levels).flatMap(([L, v]) => v.talks.flatMap(t => Object.entries(t.nodes).flatMap(([n, x]) => (x.replies || []).filter(r => saysDanger(dangerFor(d, t), r.t, course)).map(r => `${L} ${t.title} ${n}→${r.to}: ${r.t} (${r.en})`))));
  const said = course.vocab.filter(v => v.sentence && saysDanger(d, v.t, course));
  console.log(id, errors.length ? 'FAIL' : 'PASS', odd.length ? `| words not in the sources: ${odd.join(', ')}` : ''); errors.forEach(e => console.log('  -', e));
  hits.forEach(h => console.log('   reply:', h)); if (said.length) console.log(`   ${said.length} course sentences trigger it, for example:`, said.slice(0, 6).map(v => `${v.t} (${v.en?.[0] || v.g})`).join(' / '));
  if (errors.length) failed++; else if (cmd === 'install') { talk.danger = Object.fromEntries(['t', 'tr', 'en', 'say', 'sayTr', 'sayEn', 'kw', 'not', 'med'].filter(k => d[k]).map(k => [k, d[k]])); writeFileSync(at, JSON.stringify(talk)); }
}
console.log(failed ? `${failed} to correct` : cmd === 'install' ? 'installed' : 'all PASS'); process.exit(failed ? 1 : 0);
