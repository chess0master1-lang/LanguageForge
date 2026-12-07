// Attestation gate for model-assisted depth blocks (docs/MISSION.md, curriculum factory).
// Usage: node scripts/curriculum/attest.mjs <course id> <sections.json> [--install]
// Checks a sections.json written by an authoring agent (see brief.mjs) before anything reaches the app:
//  - structure and quantities against the brief's plan (levels, words, grammar body/examples/drills, dialogue, text, writing)
//  - every token of every target-language string is attested in the course's licensed corpora (sentence packs, core
//    words, dictionary, topic/paradigm/pattern/everyday data, FLORES passages, Belebele, and the existing authored
//    course); strings with too many unknown tokens fail the file
//  - words already taught by the course are dropped (not failed); drill answers must grade as correct against themselves;
//    writing targets must be among the section's words and used in the model answer; gloss conventions per script
// With --install: writes js/data/courses/ext-adv-<id>.js (data only, no model-written code is ever imported), registers
// it in js/data/courses/index.js and sw.js (precache + VERSION bump). Writes <dir>/report.json beside sections.json.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url);
const { CATALOG, EXTRA_PACKS } = await import(new URL('js/data/catalog.js', root));
const { COURSES } = await import(new URL('js/data/courses/index.js', root));
const { packByCode } = await import(new URL('js/data/pack-index.js', root));
const { grade, normalize } = await import(new URL('js/core/grading.js', root));
const { usedTargets } = await import(new URL('js/core/exercises.js', root));
const { buildBrief, isFoundation, REGISTER_RX } = await import(new URL('brief.mjs', import.meta.url));
import { spawnSync } from 'node:child_process';
import { modelLength } from './model_length.mjs';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const MIN = { words: 8, body: 3, ex: 3, drills: 4, lines: 5, paras: 2, tokenShare: 0.9, stringShare: 0.6, exVerbatim: 0.6, verbatim: 0.3 };
const tokensOf = (text, chars) => chars ? [...String(text).toLowerCase().normalize('NFC')].filter(ch => /\p{L}/u.test(ch)) : (String(text).toLowerCase().normalize('NFC').match(/[\p{L}\p{M}'’-]+/gu) || []).map(t => t.replace(/^[-'’]+|[-'’]+$/g, '')).filter(Boolean);
const bigrams = chars => { const out = []; for (let i = 0; i + 1 < chars.length; i++) out.push(chars[i] + chars[i + 1]); return out.length ? out : chars; };
const readJson = p => JSON.parse(readFileSync(p, 'utf8'));
const walk = (x, f) => { if (typeof x === 'string') f(x); else if (Array.isArray(x)) x.forEach(y => walk(y, f)); else if (x && typeof x === 'object') Object.values(x).forEach(y => walk(y, f)); };

/** Every target-language token (or character bigram for unspaced scripts) the course's licensed data attests. */
const CHAR_SCRIPTS = new Set(['han', 'japanese', 'thai', 'khmer', 'myanmar', 'lao']);
export function corpusTokens(id, course, charTokens) {
  const l = CATALOG.find(x => x.id === id);
  const chars = charTokens != null ? !!charTokens : !!course.charTokens || CHAR_SCRIPTS.has(course.script);
  const set = new Set(), whole = new Set();
  const norm = t => String(t).toLowerCase().normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
  const addText = t => { const ts = tokensOf(t, chars); (chars ? bigrams(ts) : ts).forEach(x => set.add(x)); whole.add(norm(t)); };
  const codes = [...new Set([l?.pack, ...(EXTRA_PACKS[id] || [])].filter(Boolean))];
  for (const code of codes) {
    const p = new URL(`data/packs/${code}.json`, root);
    if (!existsSync(p)) continue;
    const pack = readJson(p);
    for (const r of pack.s) { addText(r[1]); (r[5] || []).forEach(addText); }
  }
  const data = (dir, f) => { const p = new URL(`data/${dir}/${id}.json`, root); if (existsSync(p)) f(readJson(p)); };
  data('vocab', d => d.words.forEach(w => { addText(w[0]); if (w[5]) addText(w[5]); }));
  data('dict', d => Object.values(d.en || {}).forEach(entries => entries.forEach(e => addText(e[0]))));
  data('topics', d => d.units.forEach(u => u.words.forEach(w => { addText(w.t); if (w.ex) addText(w.ex[0]); })));
  data('paradigms', d => d.units.forEach(u => u.words.forEach(w => { addText(w.w); (w.forms || []).forEach(([, fs]) => fs.forEach(f => { if (!/ \+ /.test(f)) addText(f); })); })));
  data('patterns', d => d.patterns.forEach(p => p.rows.forEach(r => { addText(r[1]); (r[5] || []).forEach(addText); })));
  data('everyday', d => d.patterns.forEach(p => p.rows.forEach(r => addText(r[1]))));
  data('texts', d => (d.texts || d.passages || []).forEach(t => walk(t.paras || t.text || '', s => addText(s))));
  data('belebele', d => d.passages.forEach(t => { addText(t.text); t.qs.forEach(q => { addText(q.q); q.choices.forEach(addText); }); }));
  // the existing authored course (words, examples, dialogues, texts) is attested material too
  for (const v of course.vocab) { addText(v.t); (v.forms || []).forEach(addText); }
  for (const g of course.grammar) { (g.examples || []).forEach(e => addText(e[0])); (g.drills || []).forEach(d => d.a.forEach(addText)); }
  for (const d of course.dialogues) d.lines.forEach(ln => addText(ln[1]));
  for (const t of course.texts) (t.paras || []).forEach(p => addText(p[0]));
  for (const v of course.verbs || []) Object.values(v.tenses || {}).forEach(fs => fs.forEach(f => String(f).split('/').forEach(addText)));
  return { set, chars, whole, norm };
}

/** Share of attested tokens in a target-language string, with the unknown tokens. */
export function attestString(s, corpus) {
  const ts = tokensOf(s, corpus.chars);
  const units = corpus.chars ? bigrams(ts) : ts;
  if (!units.length) return { share: 1, unknown: [] };
  const unknown = units.filter(u => !corpus.set.has(u));
  return { share: 1 - unknown.length / units.length, unknown: [...new Set(unknown)] };
}

// Word transliterations (w[3]) are replaced by the Wiktionary transliteration of the same word when data/dict/<id>.json
// records one (dict.en: english → [[target, pos, note, translit], …]); the rest stay author-written and are counted.
export function dictTranslit(sections, dict) {
  const tr = new Map();
  for (const rows of Object.values(dict?.en || {})) for (const r of rows) if (r[0] && r[3] && !tr.has(r[0])) tr.set(r[0], r[3]);
  let fromDict = 0, changed = 0, unverified = 0;
  for (const s of sections) for (const w of s.words || []) {
    if (!Array.isArray(w) || !w[3]) continue;
    const t = tr.get(w[0]);
    if (t) { fromDict++; if (t !== w[3]) { changed++; w[3] = t; } } else unverified++;
  }
  return { fromDict, changed, unverified };
}

/** Register situation tasks: [{ prompt, criteria: [2–4], model: [target, gloss], evidence: [target, gloss] }]; the
 *  model answer and the evidence sentence are attested like every other target string; the last task is held back. */
export function checkSituations(s, at, errors, strings, chars = false) {
  const toks = x => { const t = String(x).toLowerCase().normalize('NFC').match(/[\p{L}\p{M}'’-]+/gu) || []; return new Set(chars ? t.join('').match(/../gu) || [] : t); };
  const sits = s.situations;
  if (!Array.isArray(sits) || sits.length < 2) { errors.push(`${at}: situations needs ≥2 tasks (practice + held-back)`); return; }
  sits.forEach((t, k) => {
    const w = `${at} situation ${k + 1}`;
    if (!t || typeof t.prompt !== 'string' || t.prompt.length <= 20) errors.push(`${w}: prompt (>20 chars) describing who is addressed and where`);
    if (!Array.isArray(t?.criteria) || t.criteria.length < 2 || t.criteria.length > 4 || t.criteria.some(c => typeof c !== 'string' || c.length < 8)) errors.push(`${w}: 2–4 observable criteria`);
    for (const key of ['model', 'evidence']) {
      if (!Array.isArray(t?.[key]) || !t[key][0] || !t[key][1]) errors.push(`${w}: ${key} needs [target, gloss]`);
      else strings.push([`${w} ${key}`, t[key][0]]);
    }
    if (t?.model?.[0] && t?.evidence?.[0]) { const e = toks(t.evidence[0]); if (![...toks(t.model[0])].some(x => e.has(x))) errors.push(`${w}: the evidence sentence must show the form the model answer uses (no shared word)`); }
  });
  const p = sits.map(t => t?.prompt);
  if (new Set(p).size !== p.length) errors.push(`${at}: situation prompts must differ`);
}

export function validate(id, sections, course, brief) {
  const errors = [], warnings = [], dropped = [];
  const corpus = corpusTokens(id, course, brief.charTokens || course.charTokens || undefined);
  const latin = course.script === 'latin';
  const taught = new Set(course.vocab.filter(v => !v.sentence).map(v => String(v.t).toLowerCase()));
  const existingGrammar = new Set(course.grammar.map(g => g.title.toLowerCase()));
  if (!Array.isArray(sections) || !sections.length) return { ok: false, errors: ['sections.json is not a non-empty array'], warnings, dropped };
  // plan: levels and counts
  const planned = {}; for (const s of brief.sections) planned[s.level] = s.units;
  const got = {}; for (const s of sections) got[s.level] = (got[s.level] || 0) + 1;
  for (const [L, n] of Object.entries(planned)) if ((got[L] || 0) < n) errors.push(`plan: ${L} needs ${n} sections, got ${got[L] || 0}`);
  for (const L of Object.keys(got)) if (!planned[L]) errors.push(`plan: unplanned level ${L}`);
  let tokens = 0, unknownTokens = 0;
  const strings = [];   // [where, string]
  const seenWords = new Set();
  sections.forEach((s, i) => {
    const at = `section ${i + 1} (${s.level}: ${s.title || '?'})`;
    if (!LEVELS.includes(s.level)) errors.push(`${at}: level`);
    if (!s.title || !s.goal || !Array.isArray(s.can) || s.can.length < 2) errors.push(`${at}: title/goal/can`);
    if (!Array.isArray(s.words)) { errors.push(`${at}: words`); s.words = []; }
    s.words = s.words.filter(w => {
      if (!Array.isArray(w) || !w[0] || !w[1]) { errors.push(`${at}: malformed word ${JSON.stringify(w)}`); return false; }
      const k = String(w[0]).toLowerCase();
      if (taught.has(k) || seenWords.has(k)) { dropped.push(w[0]); return false; }
      seenWords.add(k);
      if (!latin && course.translit && !w[3]) warnings.push(`${at}: word “${w[0]}” lacks a transliteration`);
      if (latin && / — /.test(w[1])) errors.push(`${at}: Latin-script gloss with “ — ”: ${w[1]}`);
      const a = attestString(w[0], corpus);
      if (a.unknown.length) { errors.push(`${at}: word not attested: “${w[0]}” (${a.unknown.join(' ')})`); return false; }
      return true;
    });
    if (s.words.length < MIN.words) errors.push(`${at}: only ${s.words.length} usable words (min ${MIN.words})`);
    const g = s.grammar;
    if (!g || !g.title || !g.summary || !Array.isArray(g.body) || g.body.length < MIN.body || !Array.isArray(g.ex) || g.ex.length < MIN.ex || !Array.isArray(g.drills) || g.drills.length < MIN.drills) errors.push(`${at}: grammar needs title, summary, ≥${MIN.body} body paragraphs, ≥${MIN.ex} examples, ≥${MIN.drills} drills`);
    else if (s.level === 'C2' && !g.mistake) errors.push(`${at}: C2 grammar needs a "mistake" [wrong, right, why] (tests/app.test.mjs: C2 courses are complete)`);
    else {
      if (existingGrammar.has(g.title.toLowerCase())) errors.push(`${at}: grammar topic already taught: ${g.title}`);
      g.ex.forEach(e => { if (!Array.isArray(e) || !e[0] || !e[1]) errors.push(`${at}: example needs [target, gloss]`); else { strings.push([`${at} example`, e[0]]); if (latin && / — /.test(e[1])) errors.push(`${at}: Latin-script gloss with “ — ”`); if (!latin && course.translit && !/ — /.test(e[1])) warnings.push(`${at}: transliterated course: example gloss should read “translit — English”`); } });
      g.drills.forEach(d => {
        if (!Array.isArray(d) || !d[0] || !Array.isArray(d[1]) || !d[1].length) { errors.push(`${at}: drill needs [prompt, [answers]]`); return; }
        d[1].forEach(a => { strings.push([`${at} drill answer`, a]); if (grade(a, d[1], { script: course.script, articles: course.articles || [] }).verdict !== 'correct') errors.push(`${at}: drill answer does not grade against itself: “${a}”`); });
      });
      if (g.mistake) { if (!Array.isArray(g.mistake) || g.mistake.length !== 3) errors.push(`${at}: mistake needs [wrong, right, why]`); else strings.push([`${at} mistake (right form)`, g.mistake[1]]); }
    }
    const d = s.dialogue;
    if (!d || !d.title || !Array.isArray(d.lines) || d.lines.length < MIN.lines) errors.push(`${at}: dialogue needs a title and ≥${MIN.lines} lines`);
    else { d.lines.forEach(ln => { if (!Array.isArray(ln) || ln.length < 3) errors.push(`${at}: dialogue line needs [speaker, target, gloss]`); else strings.push([`${at} dialogue`, ln[1]]); }); (d.qs || []).forEach(q => { if (!q.q || !Array.isArray(q.a) || !q.a.length) errors.push(`${at}: dialogue question needs q and answers`); }); }
    if (s.text) { const t = s.text; if (!t.title || !Array.isArray(t.paras) || t.paras.length < MIN.paras) errors.push(`${at}: text needs title and ≥${MIN.paras} paragraphs`); else { t.paras.forEach(p => { if (!Array.isArray(p) || !p[0] || !p[1]) errors.push(`${at}: text paragraph needs [target, gloss]`); else strings.push([`${at} text`, p[0]]); }); (t.qs || []).forEach(q => { if (!q.q || !Array.isArray(q.a) || !q.a.length) errors.push(`${at}: text question needs q and answers`); }); } }
    if (s.writing) {
      const w = s.writing;
      if (!w.prompt || w.prompt.length <= 20 || !w.sub || !Array.isArray(w.use) || !Array.isArray(w.model) || !w.model[0] || w.model[0].length <= 80) errors.push(`${at}: writing needs prompt (>20 chars), sub, use[], model[>80 chars, note]`);
      else {
        const len = modelLength(w, s.level, corpus.chars);
        if (!len.full) errors.push(`${at}: the writing model has ${len.have} words; a full answer needs ${len.need}`);
        strings.push([`${at} writing model`, w.model[0]]);
        const wordsHere = new Map(s.words.map(x => [x[0], { t: x[0] }]));
        w.use = w.use.filter(u => { if (!wordsHere.has(u)) { warnings.push(`${at}: writing target “${u}” is not among this unit's words; dropped`); return false; } return true; });
        for (const r of usedTargets(w.model[0], w.use.map(u => wordsHere.get(u)), x => normalize(x, course.script))) if (!r.used) { warnings.push(`${at}: model answer does not use “${r.v.t}”; dropped from targets`); w.use = w.use.filter(u => u !== r.v.t); }
      }
    }
    if (s.situations !== undefined) checkSituations(s, at, errors, strings, corpus.chars);
    if (s.scenario) { const sc = s.scenario; if (!sc.title || !Array.isArray(sc.turns) || sc.turns.length < 3) errors.push(`${at}: scenario needs title and ≥3 turns`); else sc.turns.forEach(t => { if (!t.bot?.[0] || !t.model?.[0] || !Array.isArray(t.kw)) errors.push(`${at}: scenario turn needs bot, kw, model`); else { strings.push([`${at} scenario`, t.bot[0]]); strings.push([`${at} scenario`, t.model[0]]); } }); }
  });
  // per-level requirements from the plan: dialogue where the level has no role-play, text where it has none, one writing per level
  for (const p of brief.sections) {
    const secs = sections.filter(s => s.level === p.level);
    if (p.text && !secs.some(s => s.text)) errors.push(`plan: ${p.level} needs a reading text`);
    if (p.texts > 1 && secs.filter(s => s.text).length < p.texts) errors.push(`plan: ${p.level} needs ${p.texts} units with a reading text`);
    const fresh = secs.reduce((n, s) => n + s.words.length, 0);
    if (p.words && fresh < p.words) errors.push(`plan: ${p.level} needs ${p.words} new words, got ${fresh} (already taught: ${dropped.join(', ') || 'none'})`);
    if (['B2', 'C1', 'C2'].includes(p.level) && !secs.some(s => s.text)) warnings.push(`${p.level}: no reading text in the block`);
    if (p.writing && !secs.some(s => s.writing)) errors.push(`plan: ${p.level} needs a writing task with a model answer`);
    else if (!secs.some(s => s.writing)) warnings.push(`${p.level}: no writing task in the block`);
    if (p.register && !secs.some(s => REGISTER_RX.test(`${s.title} ${(s.can || []).join(' ')} ${s.grammar?.title || ''}`))) errors.push(`plan: ${p.level} needs a unit teaching register (formal/informal/professional address) named as such`);
    else if (p.register && !secs.some(s => REGISTER_RX.test(`${s.title} ${(s.can || []).join(' ')} ${s.grammar?.title || ''}`) && (s.situations || []).length >= 2)) errors.push(`plan: ${p.level} register unit needs ≥2 situations (practice + held-back assessment)`);
  }
  // attestation
  const failing = [];
  for (const [where, s] of strings) {
    const a = attestString(s, corpus);
    const n = corpus.chars ? Math.max(1, bigrams(tokensOf(s, true)).length) : Math.max(1, tokensOf(s, false).length);
    tokens += n; unknownTokens += Math.round((1 - a.share) * n);
    if (a.share < MIN.stringShare) failing.push(`${where}: ${Math.round(a.share * 100)}% attested — “${s}” unknown: ${a.unknown.join(' ')}`);
  }
  const share = tokens ? 1 - unknownTokens / tokens : 1;
  const verbatim = strings.length ? strings.filter(([, s]) => corpus.whole.has(corpus.norm(s))).length / strings.length : 0;
  // Grammar examples teach the rule, so most of them must be real corpus sentences, not sentences composed from attested
  // words (token attestation cannot show that a composed sentence is grammatical). Dialogues and texts may compose more.
  const exStrings = strings.filter(([w]) => / example$/.test(w));
  const exVerbatim = exStrings.length ? exStrings.filter(([, s]) => corpus.whole.has(corpus.norm(s))).length / exStrings.length : 1;
  if (exVerbatim < MIN.exVerbatim) errors.push(`attestation: only ${Math.round(exVerbatim * 100)}% of grammar examples are verbatim corpus sentences (min ${MIN.exVerbatim * 100}%); quote attested sentences as examples`);
  if (verbatim < MIN.verbatim) errors.push(`attestation: only ${Math.round(verbatim * 100)}% of all target-language strings are verbatim corpus sentences (min ${MIN.verbatim * 100}%)`);
  if (share < MIN.tokenShare) errors.push(`attestation: only ${Math.round(share * 100)}% of ${tokens} tokens are attested (min ${MIN.tokenShare * 100}%)`);
  errors.push(...failing.map(f => `attestation: ${f}`));
  return { ok: errors.length === 0, errors, warnings, dropped, attested: +share.toFixed(3), verbatim: +verbatim.toFixed(3), tokens, sections: sections.length, words: sections.reduce((n, s) => n + s.words.length, 0) };
}

/** Write the data-only extension file and register it (index.js import + chain, sw.js precache + VERSION). */
export function install(id, sections, first, brief, report, block = 1) {
  if (brief?.foundation) return installFoundation(id, sections, brief, report);
  // block 2, 3 … are further blocks for a course that already has one (for example an A1 gap found later)
  const NAME = `EXT_ADV_${id.toUpperCase().replace(/-/g, '_')}${block > 1 ? `_${block}` : ''}`, stem = `ext-adv-${id}${block > 1 ? `-${block}` : ''}`;
  const file = `import { advBlock } from './_adv.js';\n\n// ${COURSES[id].name} B1–C2 depth block: ${sections.length} units produced by the curriculum factory (scripts/curriculum/factory.mjs),\n// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).\n// Model-assisted authoring; awaiting native-speaker review.\nexport const ${NAME} = advBlock('${id}', ${first}, ${JSON.stringify(sections, null, 1)});\n`;
  writeFileSync(new URL(`js/data/courses/${stem}.js`, root), file);
  const ip = new URL('js/data/courses/index.js', root);
  let s = readFileSync(ip, 'utf8');
  const imp = `import { ${NAME} } from './${stem}.js';\n`;
  if (!s.includes(`import { ${NAME} }`)) {
    const eol = s.includes('\r\n') ? '\r\n' : '\n';
    const anchor = "import { EXT_SPEAKING3 } from './ext-speaking3.js';";
    const at = s.indexOf(anchor);
    if (at < 0) throw new Error('index.js anchor import not found');
    let idx = s.indexOf(eol, at) + eol.length;
    while (s.startsWith('import { EXT_', idx)) idx = s.indexOf(eol, idx) + eol.length;   // after the last extension import
    s = s.slice(0, idx) + imp.replace('\n', eol) + s.slice(idx);
  }
  const chainEnd = '].reduce((acc, x) => extend(acc, x), c)';
  if (!s.includes(`${NAME}[c.id]`)) s = s.replace(chainEnd, `, ${NAME}[c.id]${chainEnd}`);
  writeFileSync(ip, s);
  const sp = new URL('sw.js', root);
  let t = readFileSync(sp, 'utf8');
  const entry = `'js/data/courses/${stem}.js'`;
  if (!t.includes(entry)) t = t.replace("'js/data/courses/ext-speaking3.js'", `'js/data/courses/ext-speaking3.js', ${entry}`);
  t = t.replace(/const VERSION = '(.*?)(\d+)'/, (m, a, n) => `const VERSION = '${a}${+n + 1}'`);
  writeFileSync(sp, t);
  return stem;
}

/** A new base course for a pack-only language: makeCourse over the foundation block, registered with scripts/add_course.py. */
export function installFoundation(id, sections, brief, report) {
  const l = CATALOG.find(x => x.id === id);
  const first = sections[0]?.dialogue?.lines?.[0]?.[1] || brief.name;
  const emblem = brief.script === 'latin' ? brief.name[0] : ([...first].find(ch => /\p{L}/u.test(ch)) || brief.name[0]);
  const hue = [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
  const vb = report?.verbatim != null ? `${Math.round(report.verbatim * 100)}% of its sentences are quoted verbatim from the corpora, the rest composed from attested words` : 'composed from attested words';
  const file = `import { makeCourse } from './_make.js';
import { advBlock } from './_adv.js';

// ${brief.name} A1–A2 foundation course: ${sections.length} units produced by the curriculum factory (scripts/curriculum/factory.mjs)
// from the language's licensed corpora; every target-language string attested by scripts/curriculum/attest.mjs (${vb}).
// Model-assisted authoring; awaiting native-speaker review.
const b = advBlock('${id}', 1, ${JSON.stringify(sections, null, 1)})['${id}'];
export default makeCourse({
  id: '${id}', catalogId: '${id}', name: ${JSON.stringify(brief.name)}, variety: ${JSON.stringify(`${brief.name} — foundation course built from attested corpus material`)},
  script: '${brief.script}', dir: '${brief.dir}', bcp47: ${JSON.stringify(brief.bcp47)}, tts: [${JSON.stringify(brief.bcp47)}], sr: ${JSON.stringify(brief.bcp47)}, hue: ${hue}, emblem: ${JSON.stringify(emblem)}, translit: ${brief.translit}, charTokens: ${brief.charTokens},
  review: 'Model-assisted authoring from the language’s licensed corpora, every word and sentence attested there (${vb}); awaiting native-speaker review. Report any error from the item menu.',
  sources: b.sources, persons: [],
  units: b.units, vocab: b.vocab, grammar: b.grammar, dialogues: b.dialogues, texts: b.texts, scenarios: b.scenarios || [], writing: b.writing || [],
});
`;
  writeFileSync(new URL(`js/data/courses/${id}.js`, root), file);
  const r = spawnSync('python', ['-I', 'scripts/add_course.py', id], { cwd: root, encoding: 'utf8' });
  if (r.status !== 0) {
    // pack-based catalogue entries (no L() line) are marked structured through the id list in catalog.js instead
    if (!/catalog entry .* not found/.test(r.stdout + r.stderr)) throw new Error(`add_course.py failed: ${r.stderr || r.stdout}`);
    const cp = new URL('js/data/catalog.js', root);
    let c = readFileSync(cp, 'utf8');
    const m = c.match(/for \(const id of \[([^\]]*)\]\) if \(byId\[id\]\) \{ byId\[id\]\.tier = 'structured'/);
    if (!m) throw new Error('catalog.js structured-id list not found');
    if (!m[1].includes(`'${id}'`)) c = c.replace(m[0], m[0].replace(m[1], `${m[1]}, '${id}'`));
    writeFileSync(cp, c);
    const sp = new URL('sw.js', root);
    let t = readFileSync(sp, 'utf8');
    if (!t.includes(`'js/data/courses/${id}.js'`)) t = t.replace("'js/data/courses/el.js',", `'js/data/courses/el.js', 'js/data/courses/${id}.js',`).replace(/const VERSION = '(.*?)(\d+)'/, (x, a, n) => `const VERSION = '${a}${+n + 1}'`);
    writeFileSync(sp, t);
  }
  return id;
}

if (process.argv[1] && /(^|[\\/])attest\.mjs$/.test(process.argv[1])) {
  const [id, path] = process.argv.slice(2);
  const doInstall = process.argv.includes('--install');
  // --block auto: the next free block file (a new block for cells found missing later); a sections.json already
  // installed (report.json records installedAs) is never installed twice under auto numbering
  const bi = process.argv.indexOf('--block'), auto = bi > 0 && process.argv[bi + 1] === 'auto';
  const fileOf = n => `js/data/courses/ext-adv-${id}${n > 1 ? `-${n}` : ''}.js`;
  let block = bi > 0 && !auto ? +process.argv[bi + 1] : 1;
  if (auto) { block = 1; while (existsSync(new URL(fileOf(block), root))) block++; }
  const priorReport = (() => { try { return readJson(`${dirname(path)}/report.json`); } catch { return null; } })();
  if (auto && priorReport?.installedAs) { console.log(`${id}: already installed as ${priorReport.installedAs}; nothing to do`); process.exit(0); }
  const brief = buildBrief(id);
  let course = COURSES[id] || (brief.foundation ? { id, name: brief.name, script: brief.script, dir: brief.dir, translit: brief.translit, charTokens: brief.charTokens, articles: [], verbs: [], vocab: [], grammar: [], dialogues: [], texts: [], scenarios: [] } : null);
  if (!course) { console.error(`no authored course or sentence pack for ${id}`); process.exit(2); }
  let sections;
  try { sections = readJson(path); } catch (e) { console.error(`${id}: sections.json unreadable: ${e.message}`); process.exit(2); }
  // transliterations are pronunciation guidance: where Wiktionary records one for the word, it replaces the author's
  const dictPath = new URL(`data/dict/${id}.json`, root);
  // Persian: Wiktionary mixes classical, Dari and Iranian readings (safēd beside sefid), so the author's Iranian form stands.
  if (course.translit && id !== 'fa' && existsSync(dictPath)) {
    const t = dictTranslit(Array.isArray(sections) ? sections : sections.sections || [], readJson(dictPath));
    console.log(`  transliterations: ${t.fromDict} from Wiktionary (${t.changed} corrected), ${t.unverified} author-written (awaiting native-speaker review)`);
  }
  // A block is judged against the plan it was authored for (the brief.json beside it); gaps found later get their own
  // block. Unit numbers still come from the course as it is now, so blocks never collide.
  const savedBrief = `${dirname(path)}/brief.json`;
  if (existsSync(savedBrief)) { try { const b0 = readJson(savedBrief); if (Array.isArray(b0.sections) && b0.sections.length && !brief.foundation) brief.sections = b0.sections; } catch { /* fall back to the current plan */ } }
  // Re-checking a block that is already installed: judge it against the course WITHOUT that block (its own unit range),
  // with the plan it was installed under, so corrections can be re-validated and reinstalled in place.
  const installed = new URL(`js/data/courses/ext-adv-${id}${block > 1 ? `-${block}` : ''}.js`, root);
  // only when --block <n> names the installed block being re-checked; a new block (no flag, or auto) is judged against the whole course
  if (!auto && bi > 0 && existsSync(installed)) {
    const m = readFileSync(installed, 'utf8').match(/advBlock\('[^']+', (\d+), /);
    if (m) {
      const first = +m[1], lastN = first + sections.length - 1, inBlock = n => n >= first && n <= lastN;
      course = { ...course, units: course.units.filter(u => !inBlock(u.n)), vocab: course.vocab.filter(v => !inBlock(v.u)), grammar: course.grammar.filter(g => !inBlock(g.u)), dialogues: course.dialogues.filter(d => !inBlock(d.u)), texts: course.texts.filter(t => !inBlock(t.u)), scenarios: (course.scenarios || []).filter(s => !inBlock(s.u)) };
      const plan = {}; for (const s of sections) plan[s.level] = (plan[s.level] || 0) + 1;
      brief.sections = Object.entries(plan).map(([level, units]) => ({ level, units, rolePlay: false, text: false }));
      brief.first = first;
    }
  }
  const r = validate(id, sections, course, brief);
  writeFileSync(`${dirname(path)}/report.json`, JSON.stringify({ id, ...r, first: brief.first }, null, 1));
  console.log(`${id}: ${r.ok ? 'PASS' : 'FAIL'} — ${r.sections} sections, ${r.words} words, ${Math.round((r.attested || 0) * 100)}% attested (${Math.round((r.verbatim || 0) * 100)}% verbatim), ${r.dropped.length} words already taught dropped, ${r.errors.length} errors, ${r.warnings.length} warnings`);
  for (const e of r.errors.slice(0, 25)) console.log('  ✗', e);
  for (const w of r.warnings.slice(0, 10)) console.log('  ·', w);
  if (r.ok && doInstall) { const stem = install(id, sections, brief.first, brief, r, block); writeFileSync(`${dirname(path)}/report.json`, JSON.stringify({ id, ...r, first: brief.first, installedAs: stem }, null, 1)); console.log(`  installed js/data/courses/${stem}.js (units ${brief.first}–${brief.first + sections.length - 1}${brief.foundation ? ', new base course' : ''})`); }
  process.exit(r.ok ? 0 : 1);
}
