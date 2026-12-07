// Authoring brief for one course's B1–C2 depth block (docs/MISSION.md, curriculum factory).
// Usage: node scripts/curriculum/brief.mjs <course id> [out dir] [--close]   → <out dir>/brief.json and <out dir>/PROMPT.md
// The brief gives an authoring agent everything it needs and nothing it may invent: the measured gaps, the topics the
// course already teaches (no duplicates), the language's documented features (WALS/Grambank), attested sentences with
// English from the course's licensed corpora (by level and by construction), and core words by level. The agent writes
// sections.json; scripts/curriculum/attest.mjs checks every target-language string against the corpora.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url);
const { CATALOG, EXTRA_PACKS } = await import(new URL('js/data/catalog.js', root));
const { COURSES } = await import(new URL('js/data/courses/index.js', root));
const { packByCode } = await import(new URL('js/data/pack-index.js', root));

// Depth standard per level [authored units, grammar topics] and reading texts; keep equal to scripts/report/depth.mjs
// (owner, 4 December 2026: comprehensive instruction at every level, B2–C1 included). Writing: ≥2 model answers per level.
export const DEPTH = { A1: [6, 8], A2: [6, 8], B1: [6, 8], B2: [6, 8], C1: [6, 8] };
export const TEXTS = { A1: 2, A2: 3, B1: 8, B2: 8, C1: 8 }, WRITING = 2;
const MAJOR = new Set(['en', 'es', 'fr', 'de', 'it', 'pt', 'zh', 'ja', 'ko', 'ru', 'arb', 'hi', 'tr', 'fa', 'nl', 'el', 'pl', 'sv', 'nb', 'da', 'uk', 'he', 'vi', 'th', 'id']);
const MENU = {
  B1: ['Narrating past events in sequence (first, then, after that)', 'Plans, intentions and arrangements', 'Real conditions (if it rains, we…)', 'Reporting what someone said or asked', 'Relative clauses (the person who…, the thing that…)', 'Comparing and describing people, places and things', 'Obligation, permission and advice (must, may, should)', 'Purpose and reason (so that, because, in order to)', 'Experiences and results (have you ever…, already, yet)', 'Services: requests, complaints and solutions', 'Expressing opinions with reasons', 'Describing habits, frequency and change'],
  B2: ['Unreal and hypothetical conditions', 'Passive and impersonal constructions', 'Concession and contrast (although, even though, however)', 'Deduction and speculation (must have, might)', 'Cause and effect across sentences', 'Formal and informal register', 'Nominalisation and abstract nouns', 'Discourse markers in argument', 'Emphasis, focus and clefts', 'Reported thoughts, requests and advice', 'Describing processes and procedures', 'Expressing degrees of agreement'],
  C1: ['Hedging, stance and degrees of certainty', 'Cohesion across paragraphs (reference, substitution, ellipsis)', 'Idioms, collocations and fixed expressions', 'Formal correspondence and complaints', 'Summarising and paraphrasing', 'Irony, understatement and nuance', 'Academic and professional register', 'Complex subordination and long sentences', 'Conceding and disagreeing politely', 'Persuasion and rhetorical structure', 'Precise description of data and trends', 'Narrative with shifting time and perspective'],
  C2: ['Literary and journalistic style', 'Dialect, variety and historical layers of the language', 'Humour, wordplay and allusion', 'Specialist registers (law, science, administration)', 'Rhetoric and public speaking', 'Mediation between registers and audiences'],
};

// courses whose corpus shows no register contrast: the register requirement is deferred (the register cell stays open
// in the matrix) until a source with attested formal/informal forms is acquired; reasons in data/register-deferred.json
const DEFER_PATH = new URL('data/register-deferred.json', root);
export const REGISTER_DEFERRED = existsSync(DEFER_PATH) ? JSON.parse(readFileSync(DEFER_PATH, 'utf8')) : {};
// an entry is a reason (all levels deferred) or { levels: [...], reason } (only those levels)
export const registerDeferred = (id, L) => { const d = REGISTER_DEFERRED[id]; return !!d && (typeof d === 'string' || (d.levels || []).includes(L)); };
export const REGISTER_RX = /formal|informal|polite|honorific|register|respect|academic|professional|business|official/i;

const CU = {};
export const cultureRegister = id => CU[id] ||= new Set((() => { const p = new URL(`data/culture-units/${id}.json`, root); return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')).units.filter(u => u.kind === 'register' && (u.tasks || []).length).map(u => u.level) : []; })());

export function gapsFor(course, id) {
  const authored = course.units.filter(u => u.n < 100 && !u.corpus);
  const levelOf = g => g.level || course.units.find(u => u.n === g.u)?.level;
  const out = {};
  const levels = MAJOR.has(id) ? ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] : ['A1', 'A2', 'B1', 'B2', 'C1'];
  for (const L of levels) {
    const [nu, ng] = DEPTH[L] || [4, 3];
    const units = authored.filter(u => u.level === L).length;
    const grammar = course.grammar.filter(g => !g.intro && levelOf(g) === L).length;
    const rolePlays = [...course.dialogues, ...(course.scenarios || [])].filter(d => d.level === L).length;
    const texts = course.texts.filter(t => t.level === L).length;
    // A0–C1 matrix cells the factory can fill from attested material: writing with a model answer at every level, and
    // explicit register instruction (formal/informal/professional address) from A2 (scripts/report/registry.mjs)
    const writing = (course.writing || []).filter(w => levelOf(w) === L && w.model && !w.culture).length;   // situation tasks count under culture/register
    // register counts as taught only where the level has a held-back register situation task (the registry's assessment
    // test): a depth-block register unit with situations, or a culture-unit register set; a title alone is not enough
    const register = L !== 'A1' && ((course.writing || []).some(w => w.culture === 'register' && w.reserved && w.level === L) || cultureRegister(id).has(L));
    out[L] = { have: { units, grammar, rolePlays, texts, writing }, need: { units: Math.max(0, nu - units), grammar: Math.max(0, ng - grammar), rolePlay: rolePlays === 0, text: texts < (TEXTS[L] || 1), writing: writing < WRITING, register: L !== 'A1' && !register && !registerDeferred(id, L) } };
  }
  return out;
}

/** Sections that close the shortfalls measured by scripts/report/depth.mjs (data/depth.json), and nothing else. */
export function closingSections(id, depth = JSON.parse(readFileSync(new URL('data/depth.json', root), 'utf8'))) {
  const d = depth.languages.find(x => x.id === id), D = depth.standard;
  if (!d?.levels) throw new Error(`${id}: not in data/depth.json (run scripts/report/depth.mjs ${id})`);
  return Object.entries(d.levels).map(([L, v]) => {
    const short = (k, want) => Math.max(0, want - v[k]);
    const words = short('words', D.words[L]), text = short('texts', D.texts[L]), writing = short('writing', D.writing), register = L !== 'A1' && !registerDeferred(id, L) ? short('registerTasks', D.registerTasks) : 0;
    const units = Math.max(short('units', D.units), short('grammar', D.grammar), Math.ceil(short('drills', D.drills) / 5), short('dialogues', D.dialogues), Math.ceil(words / 14), text, writing, register);
    return { level: L, units, rolePlay: false, text: text > 0, texts: text, writing: writing > 0, register: register > 0, words };
  }).filter(s => s.units > 0);
}

const MENU_FOUNDATION = {
  A1: ['Greetings, introductions and names', 'Numbers, prices and shopping', 'Family and people', 'Food, drink and ordering', 'Places, directions and transport', 'Time, days and daily routine', 'Likes, wants and needs', 'Describing things (colours, sizes, qualities)', 'Weather and seasons', 'Work, study and nationality', 'Asking simple questions', 'Yes, no and negation'],
  A2: ['Past events and experiences', 'Plans and the future', 'Health and the body', 'Travel and accommodation', 'House and home', 'Invitations and arrangements', 'Comparing and preferences', 'Giving reasons and explanations', 'Instructions and requests', 'Describing people and places', 'Feelings and opinions', 'Telephone, messages and letters'],
};

/** A pack-only catalogue language gets a foundation brief: A1 ×6 and A2 ×6 units built from its attested material. */
export const isFoundation = id => !COURSES[id] && !!CATALOG.find(x => x.id === id && x.pack);

export function buildBrief(id, opts = {}) {
  const l = CATALOG.find(x => x.id === id);
  const foundation = isFoundation(id);
  const course = COURSES[id] || (foundation ? { name: l.name, script: l.script, translit: l.script !== 'latin', units: [], vocab: [], grammar: [], dialogues: [], texts: [], scenarios: [] } : null);
  if (!l || !course) throw new Error(`no authored course or sentence pack for ${id}`);
  const gaps = foundation ? {} : gapsFor(course, id);
  const sections = foundation ? [{ level: 'A1', units: 6, rolePlay: true, text: false }, { level: 'A2', units: 6, rolePlay: true, text: true }]
    : Object.entries(gaps).map(([L, g]) => ({ level: L, units: Math.max(g.need.units, g.need.grammar, (g.need.rolePlay || g.need.text || g.need.writing || g.need.register) ? 1 : 0), rolePlay: g.need.rolePlay, text: g.need.text, writing: g.need.writing, register: g.need.register })).filter(s => s.units > 0);
  if (opts.close && !foundation) sections.splice(0, sections.length, ...closingSections(id));
  const first = foundation ? 1 : Math.max(...course.units.filter(u => u.n < 100).map(u => u.n)) + 1;
  const levelOf = g => g.level || course.units.find(u => u.n === g.u)?.level;
  const existing = {};
  for (const L of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) existing[L] = { units: course.units.filter(u => u.level === L && !u.corpus).map(u => `${u.title} — ${(u.can || []).join('; ')}`), grammar: course.grammar.filter(g => !g.intro && levelOf(g) === L).map(g => g.title) };
  const profile = existsSync(new URL(`data/profile/${id}.json`, root)) ? JSON.parse(readFileSync(new URL(`data/profile/${id}.json`, root), 'utf8')).facts.filter(f => f.src === 'WALS').map(f => `${f.feature}: ${f.value}`) : [];
  // attested sentences by band from the course's packs (foundation: beginner bands, plus everyday utterances and topic examples)
  const lowGap = !foundation && sections.some(x => x.level === 'A1' || x.level === 'A2');
  // only the bands the plan writes for (C2 draws on C1 material): unplanned bands add prompt tokens, never gate passes
  const planned = new Set(sections.map(x => x.level === 'C2' ? 'C1' : x.level));
  const bands = opts.bands || (foundation ? ['A1', 'A2', 'B1'] : (lowGap ? ['A1', 'A2', 'B1', 'B2', 'C1'] : ['B1', 'B2', 'C1']).filter(x => planned.has(x)));
  const codes = [...new Set([l.pack, ...(EXTRA_PACKS[id] || [])].filter(Boolean))];
  const byBand = Object.fromEntries(bands.map(b => [b, []]));
  let charTokens = false, dir = course.dir, bcp47 = null;
  for (const code of codes) {
    const path = new URL(`data/packs/${code}.json`, root);
    if (!existsSync(path)) continue;
    const meta = packByCode[code] || {};
    if (meta.src === 'fleurs' || meta.src === 'openslr' || meta.src === 'commonvoice') continue;
    const p = JSON.parse(readFileSync(path, 'utf8'));
    charTokens ||= !!p.charTokens; dir ||= p.dir; bcp47 ||= p.bcp47;
    for (const [sid, t, en, band, , , , src] of p.s) if (byBand[band] && en?.[0]) byBand[band].push([t, en[0], src || `Tatoeba #${sid} · CC BY 2.0 FR`]);
  }
  if (foundation) {
    const ev = new URL(`data/everyday/${id}.json`, root);
    if (existsSync(ev)) for (const p of JSON.parse(readFileSync(ev, 'utf8')).patterns) for (const r of p.rows) if (byBand[r[3]]) byBand[r[3]].push([r[1], r[2][0], 'MASSIVE · CC BY 4.0']);
    const tp = new URL(`data/topics/${id}.json`, root);
    if (existsSync(tp)) for (const u of JSON.parse(readFileSync(tp, 'utf8')).units) for (const w of u.words) if (w.ex && byBand[u.level]) byBand[u.level].push([w.ex[0], w.ex[1], 'core-word example']);
  }
  // a closing block starts the sample at another offset, so it does not see the sentences earlier blocks were built from
  const pick = (arr, n) => { const a = [...arr].sort((x, y) => x[0].length - y[0].length); const step = Math.max(1, Math.floor(a.length / n)); const out = []; for (let i = opts.close ? (first * 7) % step : 0; i < a.length && out.length < n; i += step) out.push(a[i]); return out; };
  const sentences = Object.fromEntries(Object.entries(byBand).map(([b, a]) => [b, pick(a, foundation ? 90 : 70)]));
  // sentences by construction (pattern units)
  const patterns = {};
  if (existsSync(new URL(`data/patterns/${id}.json`, root))) for (const p of JSON.parse(readFileSync(new URL(`data/patterns/${id}.json`, root), 'utf8')).patterns) if (bands.includes(p.level) || (foundation && p.level === 'A1')) patterns[`${p.name} (${p.level})`] = p.rows.slice(0, 8).map(r => [r[1], r[2][0]]);
  // core words at the brief's levels
  const wordBands = foundation ? ['A1', 'A2'] : bands;
  const words = existsSync(new URL(`data/vocab/${id}.json`, root)) ? JSON.parse(readFileSync(new URL(`data/vocab/${id}.json`, root), 'utf8')).words.filter(w => wordBands.includes(w[3])).slice(0, foundation ? 220 : 160).map(w => [w[0], String(w[1]).split(' — ')[0].slice(0, 60), w[2], w[3]]) : [];
  const sample = course.dialogues.find(d => d.level === 'B1' || d.level === 'A2') || course.dialogues[0];
  return { id, name: course.name, script: course.script, dir: dir || 'ltr', bcp47: bcp47 || l.iso, translit: !!course.translit, charTokens: charTokens || !!course.charTokens, major: MAJOR.has(id), foundation, first, gaps, sections, existing, profile, sentences, patterns, words, sample: sample ? { title: sample.title, lines: sample.lines.slice(0, 4) } : null, corpusSize: Object.values(byBand).reduce((s, a) => s + a.length, 0) };
}

export function promptFor(b) {
  const total = b.sections.reduce((s, x) => s + x.units, 0);
  const plan = b.sections.map(s => `- ${s.level}: ${s.units} unit${s.units > 1 ? 's' : ''}${s.words ? ` (together at least ${s.words} new words that the course does not teach yet)` : ''}${s.rolePlay ? ' (one must include a dialogue: this level has no role-play yet)' : ''}${s.text ? ` (${s.texts > 1 ? `${s.texts} units` : 'one'} must include a reading text)` : ''}${s.writing ? ' (one must include a writing task with a model answer: this level has none yet)' : ''}${s.register ? ' (one unit must teach register: formal versus informal or professional address, contrasting attested forms; put "formal", "informal", "polite" or "register" in its title, and give it "situations"; if the course already teaches the language’s register contrasts at another level, this unit applies them at this level’s demand — new attested sentences, harder situations, switching register within one task — rather than inventing a new contrast)' : ''}`).join('\n');
  const transl = b.translit ? `\nThis course is transliterated: every word entry gives a transliteration as its 4th element, and every example/dialogue/text gloss is written "transliteration — English" with exactly one " — ".` : `\nThis course uses Latin script: glosses are plain English and never contain " — ".`;
  const intro = b.foundation
    ? `You are writing the first ${total} units of a brand-new ${b.name} course for LanguageForge, a free language-learning app: a complete beginner's foundation (A1, then A2). The learner knows nothing yet. Each unit teaches one everyday competency with its words, one grammar point explained from the attested sentences, and a short dialogue. Unit 1 must start from greetings and names; order the A1 units from the most basic.`
    : `You are writing ${total} new units for the ${b.name} course of LanguageForge, a free language-learning app. The learner has finished the existing A1–${b.existing.B1.units.length ? 'B1' : 'A2'} units listed below and needs genuinely advanced instruction.`;
  const composeNote = b.foundation ? `\nIf the attested lists hold few beginner sentences (this happens for languages whose corpus is news text), build short beginner sentences only from the core words and from word forms that occur in the attested sentences, keep them minimal (3–6 words), and prefer quoting an attested sentence whenever one fits. Never guess at an inflection you have not seen in the attested material.` : '';
  return `# Authoring brief: ${b.name} (\`${b.id}\`) — ${b.foundation ? 'A1–A2 foundation course' : 'B1–C2 depth block'}

${intro} Write a file named \`sections.json\` in the current directory: a JSON array of ${total} section objects in this order:
${plan}${composeNote}

## Absolute rules (the file is rejected by an automatic gate if broken)
1. **No invented language.** Every ${b.name} sentence you write must be a sentence from the "Attested sentences" lists below (you may quote them exactly, and you should prefer them), or built only from words that occur in those sentences and in the "Core words" list, inflected in ways the attested sentences show. The gate checks every token of every ${b.name} string against the course corpora; strings with unknown tokens fail the file. Do not transliterate English, do not coin words, do not guess at forms.
1b. **Quote, do not compose, where it matters.** At least 60% of your grammar examples ("ex") and at least 30% of all ${b.name} strings must be attested sentences quoted exactly; the gate rejects the file otherwise. Composed sentences (built from attested words) are allowed in dialogues and texts, but token attestation cannot prove a composed sentence is grammatical.
2. **No fabricated grammar.** State only rules that the attested sentences demonstrate or that the "Documented features" list states. Quote evidence: each grammar body paragraph should point at an example. If you are unsure of a rule, leave it out.
3. **Use the plan's levels and quantities exactly**; pick topics from the competency menu that the course does not already teach (see "Already taught"); never repeat a taught topic.
4. **Teach before testing**: body paragraphs explain in plain English for an adult learner, with the ${b.name} form in bold where it matters; drills come after.
5. Output JSON only, UTF-8, no comments, no trailing commas, valid against the schema below. Do not write anything else.
${transl}

## Section schema
\`\`\`json
{
  "level": "B1", "title": "<short title, may contain a ${b.name} key phrase>", "goal": "<one sentence: what the learner can do after this unit>",
  "can": ["<2–3 can-do statements naming the forms>"],
  "words": [["<${b.name} word or phrase>", "<English gloss>", "<pos: n|v|adj|adv|conj|prep|phrase|particle>"${b.translit ? ', "<transliteration>"' : ''}]  /* ${["A1","A2"].includes(b.sections[0]?.level) ? "10–14" : "12–16"} entries (B1 and above: 12–16), all attested, none already taught */],
  "grammar": {
    "title": "<topic title>", "summary": "<one sentence with one ${b.name} example and its meaning>",
    "body": ["<3–5 paragraphs; **bold** the ${b.name} forms; each paragraph cites or quotes an attested example>"],
    "ex": [["<attested ${b.name} sentence>", "<gloss>"]  /* 4–6 */],
    "drills": [["<prompt in English, e.g. Say in ${b.name}: …>", ["<${b.name} answer>", "<alternative answer>"]]  /* 5–6; answers attested; the prompt must make exactly one answer family correct */],
    "mistake": ["<wrong ${b.name}>", "<right ${b.name}>", "<why, in English>"]
  },
  "dialogue": { "title": "<title>", "lines": [["A", "<${b.name}>", "<gloss>"], ["B", "..."]  /* 6–8 lines, natural exchange using this unit's forms */], "qs": [{ "q": "<English question about the dialogue>", "a": ["<short English answer>", "<variant>"] }] },
  "text": { "title": "<title>", "kind": "Article|Opinion|Story|Letter", "paras": [["<${b.name} paragraph of 2–3 sentences>", "<gloss>"]  /* 3 */], "qs": [{ "q": "...", "a": ["..."] }] },
  "writing": { "prompt": "<task in English; say how much to write: 5–6 short sentences at A1, 6–8 sentences at A2, 80–100 words at B1, 100–130 at B2, 120–150 at C1 and C2>", "sub": "<what a good answer contains>", "use": ["<2–3 ${b.name} words from this unit's words list>"], "model": ["<model answer in ${b.name}, a full answer: at least the lower length the prompt asks for, built from attested material>", "<one-line English note on what the model does well>"] },
  "situations": [{ "prompt": "<English: who the learner addresses, where, and what to say; the right register must follow from the situation>", "criteria": ["<2–4 observable checks, e.g. Uses the polite form X with a stranger>"], "model": ["<attested ${b.name} answer>", "<gloss>"], "evidence": ["<the attested ${b.name} sentence from this unit that uses the form the model answer needs>", "<gloss>"] }  /* register units only: ≥2, the last is held back for the level exam */]
}
\`\`\`
"dialogue" is required in every section; "text" is required in at least one section per level at B2 and above (and wherever the plan says so); "writing" is required in exactly one section per level; "situations" (≥2, each answerable only by choosing the register the unit teaches, with model and evidence sentences attested) is required in every register unit; "mistake" is required in every C2 section and optional below C2. Keep each section's words to things the dialogue and examples actually use.

## Already taught (do not repeat)
${b.foundation ? '(nothing: this is a new course)' : ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(L => `### ${L}\nUnits: ${b.existing[L].units.join(' | ') || '—'}\nGrammar topics: ${b.existing[L].grammar.join(' | ') || '—'}`).join('\n')}

## Competency menu (choose from here)
${Object.entries(b.foundation ? MENU_FOUNDATION : { ...MENU_FOUNDATION, ...MENU }).filter(([L]) => b.sections.some(s => s.level === L)).map(([L, m]) => `${L}: ${m.join(' · ')}`).join('\n')}

## Documented features of ${b.name} (WALS; cite as evidence, never contradict)
${b.profile.length ? b.profile.map(f => `- ${f}`).join('\n') : '- (no typological profile available; rely on the attested sentences only)'}

## Attested sentences with English (${b.corpusSize} available; these are your building material)
${Object.entries(b.sentences).map(([L, a]) => `### ${L}\n${a.map(([t, e, src]) => `- ${t} — ${e}`).join('\n')}`).join('\n')}

## Attested sentences by construction
${Object.entries(b.patterns).map(([k, rows]) => `### ${k}\n${rows.map(([t, e]) => `- ${t} — ${e}`).join('\n')}`).join('\n') || '(none)'}

## Core words at ${b.foundation ? 'A1–A2' : 'B1–C1'} (word · gloss · pos · level)
${b.words.map(w => w.join(' · ')).join('\n') || '(none)'}

## Style sample from the existing course
${b.sample ? `${b.sample.title}: ${b.sample.lines.map(l => `${l[0]}: ${l[1]} (${l[2]})`).join(' / ')}` : '(none)'}

Write sections.json now. Begin numbering nothing: unit numbers are assigned by the installer (first new unit = ${b.first}).`;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  const id = process.argv[2], close = process.argv.includes('--close'), out = process.argv[3] || `scratch/factory/${id}`;
  mkdirSync(out, { recursive: true });
  const b = buildBrief(id, { close });
  writeFileSync(`${out}/brief.json`, JSON.stringify(b, null, 1));
  writeFileSync(`${out}/PROMPT.md`, promptFor(b));
  console.log(`${id}: ${b.sections.map(s => `${s.level}×${s.units}`).join(' ')} first unit ${b.first}; ${b.corpusSize} attested sentences; prompt ${promptFor(b).length} chars → ${out}`);
}
