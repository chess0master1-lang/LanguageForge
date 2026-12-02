// Authoring brief for one course's B1–C2 depth block (docs/MISSION.md, curriculum factory).
// Usage: node scripts/curriculum/brief.mjs <course id> [out dir]   → <out dir>/brief.json and <out dir>/PROMPT.md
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

export const DEPTH = { A1: [6, 5], A2: [6, 5], B1: [6, 5], B2: [4, 3], C1: [4, 3] };   // keep equal to scripts/report/registry.mjs
const MAJOR = new Set(['en', 'es', 'fr', 'de', 'it', 'pt', 'zh', 'ja', 'ko', 'ru', 'arb', 'hi', 'tr', 'fa', 'nl', 'el', 'pl', 'sv', 'nb', 'da', 'uk', 'he', 'vi', 'th', 'id']);
const MENU = {
  B1: ['Narrating past events in sequence (first, then, after that)', 'Plans, intentions and arrangements', 'Real conditions (if it rains, we…)', 'Reporting what someone said or asked', 'Relative clauses (the person who…, the thing that…)', 'Comparing and describing people, places and things', 'Obligation, permission and advice (must, may, should)', 'Purpose and reason (so that, because, in order to)', 'Experiences and results (have you ever…, already, yet)', 'Services: requests, complaints and solutions', 'Expressing opinions with reasons', 'Describing habits, frequency and change'],
  B2: ['Unreal and hypothetical conditions', 'Passive and impersonal constructions', 'Concession and contrast (although, even though, however)', 'Deduction and speculation (must have, might)', 'Cause and effect across sentences', 'Formal and informal register', 'Nominalisation and abstract nouns', 'Discourse markers in argument', 'Emphasis, focus and clefts', 'Reported thoughts, requests and advice', 'Describing processes and procedures', 'Expressing degrees of agreement'],
  C1: ['Hedging, stance and degrees of certainty', 'Cohesion across paragraphs (reference, substitution, ellipsis)', 'Idioms, collocations and fixed expressions', 'Formal correspondence and complaints', 'Summarising and paraphrasing', 'Irony, understatement and nuance', 'Academic and professional register', 'Complex subordination and long sentences', 'Conceding and disagreeing politely', 'Persuasion and rhetorical structure', 'Precise description of data and trends', 'Narrative with shifting time and perspective'],
  C2: ['Literary and journalistic style', 'Dialect, variety and historical layers of the language', 'Humour, wordplay and allusion', 'Specialist registers (law, science, administration)', 'Rhetoric and public speaking', 'Mediation between registers and audiences'],
};

export function gapsFor(course, id) {
  const authored = course.units.filter(u => u.n < 100 && !u.corpus);
  const levelOf = g => g.level || course.units.find(u => u.n === g.u)?.level;
  const out = {};
  const levels = MAJOR.has(id) ? ['B1', 'B2', 'C1', 'C2'] : ['B1', 'B2', 'C1'];
  for (const L of levels) {
    const [nu, ng] = DEPTH[L] || [4, 3];
    const units = authored.filter(u => u.level === L).length;
    const grammar = course.grammar.filter(g => !g.intro && levelOf(g) === L).length;
    const rolePlays = [...course.dialogues, ...(course.scenarios || [])].filter(d => d.level === L).length;
    const texts = course.texts.filter(t => t.level === L).length;
    out[L] = { have: { units, grammar, rolePlays, texts }, need: { units: Math.max(0, nu - units), grammar: Math.max(0, ng - grammar), rolePlay: rolePlays === 0, text: texts === 0 } };
  }
  return out;
}

export function buildBrief(id) {
  const l = CATALOG.find(x => x.id === id);
  const course = COURSES[id];
  if (!l || !course) throw new Error(`no authored course for ${id}`);
  const gaps = gapsFor(course, id);
  const sections = Object.entries(gaps).map(([L, g]) => ({ level: L, units: Math.max(g.need.units, g.need.grammar, (g.need.rolePlay || g.need.text) ? 1 : 0), rolePlay: g.need.rolePlay, text: g.need.text })).filter(s => s.units > 0);
  const first = Math.max(...course.units.filter(u => u.n < 100).map(u => u.n)) + 1;
  const levelOf = g => g.level || course.units.find(u => u.n === g.u)?.level;
  const existing = {};
  for (const L of ['A2', 'B1', 'B2', 'C1', 'C2']) existing[L] = { units: course.units.filter(u => u.level === L && !u.corpus).map(u => `${u.title} — ${(u.can || []).join('; ')}`), grammar: course.grammar.filter(g => !g.intro && levelOf(g) === L).map(g => g.title) };
  const profile = existsSync(new URL(`data/profile/${id}.json`, root)) ? JSON.parse(readFileSync(new URL(`data/profile/${id}.json`, root), 'utf8')).facts.filter(f => f.src === 'WALS').map(f => `${f.feature}: ${f.value}`) : [];
  // attested sentences by band from the course's packs
  const codes = [...new Set([l.pack, ...(EXTRA_PACKS[id] || [])].filter(Boolean))];
  const byBand = { B1: [], B2: [], C1: [] };
  let charTokens = false;
  for (const code of codes) {
    const path = new URL(`data/packs/${code}.json`, root);
    if (!existsSync(path)) continue;
    const meta = packByCode[code] || {};
    if (meta.src === 'fleurs' || meta.src === 'openslr') continue;
    const p = JSON.parse(readFileSync(path, 'utf8'));
    charTokens ||= !!p.charTokens;
    for (const [sid, t, en, band, , , , src] of p.s) if (byBand[band] && en?.[0]) byBand[band].push([t, en[0], src || `Tatoeba #${sid} · CC BY 2.0 FR`]);
  }
  const pick = (arr, n) => { const a = [...arr].sort((x, y) => x[0].length - y[0].length); const step = Math.max(1, Math.floor(a.length / n)); const out = []; for (let i = 0; i < a.length && out.length < n; i += step) out.push(a[i]); return out; };
  const sentences = Object.fromEntries(Object.entries(byBand).map(([b, a]) => [b, pick(a, 70)]));
  // sentences by construction (pattern units)
  const patterns = {};
  if (existsSync(new URL(`data/patterns/${id}.json`, root))) for (const p of JSON.parse(readFileSync(new URL(`data/patterns/${id}.json`, root), 'utf8')).patterns) if (['B1', 'B2', 'C1'].includes(p.level)) patterns[`${p.name} (${p.level})`] = p.rows.slice(0, 8).map(r => [r[1], r[2][0]]);
  // core words at B1–C1
  const words = existsSync(new URL(`data/vocab/${id}.json`, root)) ? JSON.parse(readFileSync(new URL(`data/vocab/${id}.json`, root), 'utf8')).words.filter(w => ['B1', 'B2', 'C1'].includes(w[3])).slice(0, 160).map(w => [w[0], String(w[1]).split(' — ')[0].slice(0, 60), w[2], w[3]]) : [];
  const sample = course.dialogues.find(d => d.level === 'B1' || d.level === 'A2') || course.dialogues[0];
  return { id, name: course.name, script: course.script, dir: course.dir, translit: !!course.translit, charTokens: charTokens || !!course.charTokens, major: MAJOR.has(id), first, gaps, sections, existing, profile, sentences, patterns, words, sample: sample ? { title: sample.title, lines: sample.lines.slice(0, 4) } : null, corpusSize: Object.values(byBand).reduce((s, a) => s + a.length, 0) };
}

export function promptFor(b) {
  const total = b.sections.reduce((s, x) => s + x.units, 0);
  const plan = b.sections.map(s => `- ${s.level}: ${s.units} unit${s.units > 1 ? 's' : ''}${s.rolePlay ? ' (one must include a dialogue: this level has no role-play yet)' : ''}${s.text ? ' (one must include a reading text: this level has none yet)' : ''}`).join('\n');
  const transl = b.translit ? `\nThis course is transliterated: every word entry gives a transliteration as its 4th element, and every example/dialogue/text gloss is written "transliteration — English" with exactly one " — ".` : `\nThis course uses Latin script: glosses are plain English and never contain " — ".`;
  return `# Authoring brief: ${b.name} (\`${b.id}\`) — B1–C2 depth block

You are writing ${total} new units for the ${b.name} course of LanguageForge, a free language-learning app. The learner has finished the existing A1–${b.existing.B1.units.length ? 'B1' : 'A2'} units listed below and needs genuinely advanced instruction. Write a file named \`sections.json\` in the current directory: a JSON array of ${total} section objects in this order:
${plan}

## Absolute rules (the file is rejected by an automatic gate if broken)
1. **No invented language.** Every ${b.name} sentence you write must be a sentence from the "Attested sentences" lists below (you may quote them exactly, and you should prefer them), or built only from words that occur in those sentences and in the "Core words" list, inflected in ways the attested sentences show. The gate checks every token of every ${b.name} string against the course corpora; strings with unknown tokens fail the file. Do not transliterate English, do not coin words, do not guess at forms.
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
  "words": [["<${b.name} word or phrase>", "<English gloss>", "<pos: n|v|adj|adv|conj|prep|phrase|particle>"${b.translit ? ', "<transliteration>"' : ''}]  /* 10–14 entries, all attested, none already taught */],
  "grammar": {
    "title": "<topic title>", "summary": "<one sentence with one ${b.name} example and its meaning>",
    "body": ["<3–5 paragraphs; **bold** the ${b.name} forms; each paragraph cites or quotes an attested example>"],
    "ex": [["<attested ${b.name} sentence>", "<gloss>"]  /* 4–6 */],
    "drills": [["<prompt in English, e.g. Say in ${b.name}: …>", ["<${b.name} answer>", "<alternative answer>"]]  /* 5–6; answers attested; the prompt must make exactly one answer family correct */],
    "mistake": ["<wrong ${b.name}>", "<right ${b.name}>", "<why, in English>"]
  },
  "dialogue": { "title": "<title>", "lines": [["A", "<${b.name}>", "<gloss>"], ["B", "..."]  /* 6–8 lines, natural exchange using this unit's forms */], "qs": [{ "q": "<English question about the dialogue>", "a": ["<short English answer>", "<variant>"] }] },
  "text": { "title": "<title>", "kind": "Article|Opinion|Story|Letter", "paras": [["<${b.name} paragraph of 2–3 sentences>", "<gloss>"]  /* 3 */], "qs": [{ "q": "...", "a": ["..."] }] },
  "writing": { "prompt": "<task in English, 80–150 words expected>", "sub": "<what a good answer contains>", "use": ["<2–3 ${b.name} words from this unit's words list>"], "model": ["<model answer in ${b.name}, 4–6 sentences built from attested material>", "<one-line English note on what the model does well>"] }
}
\`\`\`
"dialogue" is required in every section; "text" is required in at least one section per level at B2 and above (and wherever the plan says so); "writing" is required in exactly one section per level; "mistake" is optional. Keep each section's words to things the dialogue and examples actually use.

## Already taught (do not repeat)
${['A2', 'B1', 'B2', 'C1', 'C2'].map(L => `### ${L}\nUnits: ${b.existing[L].units.join(' | ') || '—'}\nGrammar topics: ${b.existing[L].grammar.join(' | ') || '—'}`).join('\n')}

## Competency menu (choose from here)
${Object.entries(MENU).filter(([L]) => b.sections.some(s => s.level === L)).map(([L, m]) => `${L}: ${m.join(' · ')}`).join('\n')}

## Documented features of ${b.name} (WALS; cite as evidence, never contradict)
${b.profile.length ? b.profile.map(f => `- ${f}`).join('\n') : '- (no typological profile available; rely on the attested sentences only)'}

## Attested sentences with English (${b.corpusSize} available; these are your building material)
${Object.entries(b.sentences).map(([L, a]) => `### ${L}\n${a.map(([t, e, src]) => `- ${t} — ${e}`).join('\n')}`).join('\n')}

## Attested sentences by construction
${Object.entries(b.patterns).map(([k, rows]) => `### ${k}\n${rows.map(([t, e]) => `- ${t} — ${e}`).join('\n')}`).join('\n') || '(none)'}

## Core words at B1–C1 (word · gloss · pos · level)
${b.words.map(w => w.join(' · ')).join('\n') || '(none)'}

## Style sample from the existing course
${b.sample ? `${b.sample.title}: ${b.sample.lines.map(l => `${l[0]}: ${l[1]} (${l[2]})`).join(' / ')}` : '(none)'}

Write sections.json now. Begin numbering nothing: unit numbers are assigned by the installer (first new unit = ${b.first}).`;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  const id = process.argv[2], out = process.argv[3] || `scratch/factory/${id}`;
  mkdirSync(out, { recursive: true });
  const b = buildBrief(id);
  writeFileSync(`${out}/brief.json`, JSON.stringify(b, null, 1));
  writeFileSync(`${out}/PROMPT.md`, promptFor(b));
  console.log(`${id}: ${b.sections.map(s => `${s.level}×${s.units}`).join(' ')} first unit ${b.first}; ${b.corpusSize} attested sentences; prompt ${promptFor(b).length} chars → ${out}`);
}
