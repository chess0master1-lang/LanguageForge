// Culture and register gate (docs/BACKLOG.md §0). An authoring agent turns the licensed source text in
// data/culture/<id>.json (Wikivoyage, CC BY-SA 4.0) into levelled culture/register units; this gate admits them only
// when every claim is anchored in that text and every target-language string is attested.
// Usage: node scripts/curriculum/culture_attest.mjs <id> <units.json> [--install]
//   --install writes data/culture-units/<id>.json (data only, turned into units by js/data/culture.js).
//
// units.json: { units: [ { level: 'A1'|'A2'|'B1'|'B2'|'C1', kind: 'culture'|'register', title,
//   points: [ { text, quote, src } ],              // instruction: each point paraphrases one exact quote of the source
//   phrases: [ [target, english, note?] ],          // register/politeness forms; target attested (phrasebook or corpus)
//   tasks: [ { prompt, criteria: [..], quote, model?: [target, english] } ],   // practice + assessment (situations)
//   checks: [ { q, choices: [..], answer, quote } ] // understanding checks, each answer justified by a quote
// } ] }
// Rules: ≥3 points per unit; every quote is a verbatim substring (whitespace-normalised) of the language's source text;
// ≥3 tasks per unit with ≥2 criteria (raised from 2 on 4 Dec 2026); the last task of every unit is held back for assessment; target strings pass
// token attestation (attest.mjs corpusTokens) or are verbatim phrasebook entries; kinds: register only from A2.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url);
const { COURSES } = await import(new URL('js/data/courses/index.js', root));
const { corpusTokens, attestString } = await import(new URL('attest.mjs', import.meta.url));
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const REGISTER_QUOTE = /formal|informal|polite|politeness|courteous|honorific|honou?r|address|title|surname|family name|first name|suffix|\bMrs?\b|\bMs\b|\bsir\b|madam|elder|older|senior|superior|boss|stranger|plural|\bvous\b|\bsie\b|usted|familiar/i;
const norm = s => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();

export function sourceText(src) {
  const parts = [];
  for (const c of src.countries || []) parts.push(...(c.respect || []), ...(c.talk || []));
  if (src.phrasebook) parts.push(...(src.phrasebook.pronunciation || []), ...(src.phrasebook.register || []), ...(src.phrasebook.phrases || []).map(p => `${p.t} ${p.en} ${p.note || ''}`));
  return norm(parts.join(' \n '));
}

// Wikivoyage sign tables ("OPEN / AUKI") are extracted with the columns swapped: the target sits in `en` in capitals and
// the English word in `t`. Such a row contributes its capitalised target, never the English word.
const SIGN_EN = new Set(['open', 'closed', 'entrance', 'exit', 'push', 'pull', 'toilet', 'toilets', 'men', 'women', 'forbidden', 'no entry']);
export const swappedRow = p => !!(p.en && p.t && p.en === p.en.toUpperCase() && p.en !== p.en.toLowerCase() && SIGN_EN.has(p.t.trim().toLowerCase()));
// The Cantonese phrasebook prints one entry as “simplified/traditional romanisation”: each written form is the entry itself.
const hanForms = t => /\p{Script=Han}/u.test(t) && /\/| or /.test(t) ? t.split(/\/| or /).map(x => x.replace(/[\p{Script=Latin}\p{M}'’*.]+/gu, ' ').replace(/\s[\s,?!]*$/, '').trim()).filter(x => /\p{Script=Han}/u.test(x)) : [];
// Entries that run the native script and its romanisation together (“नमस्ते।Namaste”): the native part is the entry itself.
const nativePart = t => { const m = /^([^\p{Script=Latin}]*[^\p{Script=Latin}\P{L}][^\p{Script=Latin}]*)\p{Script=Latin}[\p{Script=Latin}\p{M}\s'’.,?!()-]*$/u.exec(t); return m ? [m[1].trim()] : []; };
export const phrasebookTargets = src => (src.phrasebook?.phrases || []).map(p => swappedRow(p) ? p.en : p.t).filter(Boolean).flatMap(t => [t, ...hanForms(t), ...nativePart(t)]);

export function validateCulture(id, doc, src, course) {
  const errors = [], warnings = [];
  const text = sourceText(src);
  const phrasebook = new Set(phrasebookTargets(src).map(norm));
  const tokens = course ? corpusTokens(id, course) : null;
  const quoted = (q, at) => { if (!q || norm(q).length < 20) errors.push(`${at}: quote missing or under 20 characters`); else if (!text.includes(norm(q))) errors.push(`${at}: quote not found verbatim in the source: “${String(q).slice(0, 80)}”`); };
  // paraphrase fidelity: most content words of a point come from its own quote, and every name or term the point
  // introduces (capitalised or non-ASCII words, numbers) appears in the quote: a point may restate, never add
  const STOP = new Set('about after also because before being between both could does doing each from have having here into just like more most much must need only other over same should some such than that their them then there these they this those through under very what when where which while will with would your learners learner people person someone something usually often generally'.split(' '));
  const words = s => (String(s || '').toLowerCase().match(/[\p{L}\p{N}'’-]+/gu) || []).map(w => w.replace(/['’]s$/, ''));
  const faithful = (t, q, at) => {
    if (!t || !q) return;
    const qw = new Set(words(q)), stem = w => w.slice(0, 5);
    const qs = new Set([...qw].map(stem));
    const content = words(t).filter(w => w.length >= 4 && !STOP.has(w));
    const shared = content.filter(w => qw.has(w) || qs.has(stem(w))).length;
    if (content.length >= 3 && shared / content.length < 0.5) errors.push(`${at}: text says more than its quote (${shared}/${content.length} content words from the quote)`);
    const terms = (String(t).match(/(?<!^|[.!?:]\s)\b[\p{Lu}][\p{L}'’-]+|[\p{L}]*[^\x00-\x7F\p{P}\s][\p{L}]*|\b\d[\d.,]*\b/gu) || []).filter(x => !/^(I|English)$/.test(x));
    const missing = terms.filter(x => !norm(q).includes(norm(x)));
    if (missing.length) errors.push(`${at}: names or terms not in its quote: ${[...new Set(missing)].slice(0, 5).join(', ')}`);
  };
  const target = (t, at) => {
    if (!t) return errors.push(`${at}: empty target string`);
    if (phrasebook.has(norm(t))) return;
    if (!tokens) return errors.push(`${at}: “${t}” is not a phrasebook entry and the course has no corpus to attest it`);
    const a = attestString(t, tokens); if (a.share < 1) errors.push(`${at}: “${t}” not attested (${Math.round(a.share * 100)}% of tokens)`);
  };
  const units = Array.isArray(doc?.units) ? doc.units : [];
  if (!units.length) errors.push('no units');
  units.forEach((u, i) => {
    const at = `unit ${i + 1} (${u.level} ${u.kind}: ${u.title || '?'})`;
    if (!LEVELS.includes(u.level)) errors.push(`${at}: level`);
    if (!['culture', 'register'].includes(u.kind)) errors.push(`${at}: kind must be culture or register`);
    if (u.kind === 'register' && u.level === 'A1') errors.push(`${at}: register units start at A2`);
    if (!u.title || u.title.length < 8) errors.push(`${at}: title`);
    if (!Array.isArray(u.points) || u.points.length < 3) errors.push(`${at}: needs ≥3 points`);
    (u.points || []).forEach((p, k) => { if (!p.text || p.text.length < 30) errors.push(`${at} point ${k + 1}: text under 30 characters`); quoted(p.quote, `${at} point ${k + 1}`); faithful(p.text, p.quote, `${at} point ${k + 1}`); });
    (u.phrases || []).forEach((p, k) => { if (!Array.isArray(p) || !p[1]) errors.push(`${at} phrase ${k + 1}: [target, english]`); else target(p[0], `${at} phrase ${k + 1}`); });
    if (u.kind === 'register' && (u.phrases || []).length < 4) errors.push(`${at}: register units need ≥4 contrasting attested phrases`);
    // a register unit teaches register: at least one of its quotes must be about forms of address or politeness levels
    if (u.kind === 'register' && !(u.points || []).some(p => REGISTER_QUOTE.test(p.quote || ''))) errors.push(`${at}: no point quotes the source on register (formal/informal address, politeness, titles); label it culture instead`);
    if (!Array.isArray(u.tasks) || u.tasks.length < 3) errors.push(`${at}: needs ≥3 situation tasks (two shown in lessons, the last held back for assessment; depth standard of 4 December 2026)`);
    (u.tasks || []).forEach((t, k) => {
      if (!t.prompt || t.prompt.length < 40) errors.push(`${at} task ${k + 1}: prompt under 40 characters`);
      if (!Array.isArray(t.criteria) || t.criteria.length < 2) errors.push(`${at} task ${k + 1}: ≥2 criteria`);
      quoted(t.quote, `${at} task ${k + 1}`);
      if (t.model) target(t.model[0], `${at} task ${k + 1} model`);
    });
    (u.checks || []).forEach((c, k) => {
      if (!c.q || !Array.isArray(c.choices) || c.choices.length < 3 || !c.choices.includes(c.answer)) errors.push(`${at} check ${k + 1}: q, ≥3 choices, answer among them`);
      quoted(c.quote, `${at} check ${k + 1}`);
    });
  });
  for (const L of LEVELS) if (!units.some(u => u.level === L && u.kind === 'culture')) warnings.push(`${L}: no culture unit`);
  for (const L of LEVELS.slice(1)) if (!units.some(u => u.level === L && u.kind === 'register')) warnings.push(`${L}: no register unit`);
  return { ok: !errors.length, errors, warnings, units: units.length };
}

export function installCulture(id, doc, src) {
  mkdirSync(new URL('data/culture-units/', root), { recursive: true });
  const sources = [...(src.countries || []).map(c => ({ title: `Wikivoyage: ${c.name}`, url: c.url, rev: c.rev })), ...(src.phrasebook ? [{ title: 'Wikivoyage phrasebook', url: src.phrasebook.url, rev: src.phrasebook.rev }] : [])];
  const data = { id, license: src.license || 'CC BY-SA 4.0 (Wikivoyage contributors)', authoring: 'model-assisted', review: 'awaiting native-speaker review', sources, units: doc.units };
  const stem = `data/culture-units/${id}.json`;   // loaded lazily by js/data/packs.js (loadGenerated('culture-units'))
  writeFileSync(new URL(stem, root), JSON.stringify(data));
  return stem;
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/').replace(/^\//, '')}` || process.argv[1]?.endsWith('culture_attest.mjs')) {
  const [id, path] = process.argv.slice(2);
  const srcPath = new URL(`data/culture/${id}.json`, root);
  if (!existsSync(srcPath)) { console.error(`${id}: no data/culture/${id}.json`); process.exit(2); }
  const src = JSON.parse(readFileSync(srcPath, 'utf8'));
  let doc = JSON.parse(readFileSync(path, 'utf8'));
  // --merge: the file holds only new units for a language that already has installed ones; the new units are judged on
  // their own (the installed ones passed earlier), may not repeat an installed level+kind+title, and install appends them
  const merge = process.argv.includes('--merge');
  const instPath = new URL(`data/culture-units/${id}.json`, root);
  if (merge && !existsSync(instPath)) { console.error(`${id}: --merge needs installed units`); process.exit(2); }
  if (merge && !(doc.units || []).length) { console.log(`${id}: nothing to merge`); process.exit(0); }
  const installed = merge ? JSON.parse(readFileSync(instPath, 'utf8')).units : [];
  const r = validateCulture(id, doc, src, COURSES[id] || null);
  for (const u of doc.units || []) if (installed.some(v => v.level === u.level && v.kind === u.kind && v.title === u.title)) { r.errors.push(`${u.level} ${u.kind} “${u.title}” is already installed`); r.ok = false; }
  if (merge) { r.warnings = []; doc = { ...doc, units: [...installed, ...doc.units] }; }
  writeFileSync(path.replace(/[^\\/]+$/, 'culture-report.json'), JSON.stringify(r, null, 1));
  console.log(`${id}: ${r.ok ? 'PASS' : 'FAIL'} — ${r.units} units, ${r.errors.length} errors, ${r.warnings.length} warnings`);
  for (const e of r.errors.slice(0, 25)) console.log('  ✗', e);
  for (const w of r.warnings.slice(0, 8)) console.log('  ·', w);
  if (r.ok && process.argv.includes('--install')) console.log('  installed', installCulture(id, doc, src));
  process.exit(r.ok ? 0 : 1);
}
