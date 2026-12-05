// Culture/register brief: writes <dir>/CULTURE.md for an authoring agent, from data/culture/<id>.json (licensed
// Wikivoyage text) and attested sentences of the course. The agent writes <dir>/culture.json; the gate is
// scripts/curriculum/culture_attest.mjs. Usage: node scripts/curriculum/culture_brief.mjs <id> <dir>
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url);
const { buildBrief } = await import(new URL('brief.mjs', import.meta.url));
const [id, dir] = process.argv.slice(2);
const src = JSON.parse(readFileSync(new URL(`data/culture/${id}.json`, root), 'utf8'));
let b = null; try { b = buildBrief(id, { bands: ['A2', 'B1', 'B2'] }); } catch { /* no corpus: phrasebook only */ }
// token budget: the countries where most speakers live (most speakers first, at most 3), at most 140 paragraphs
const TI = (() => { try { return JSON.parse(readFileSync(new URL('data/culture/_src/territoryInfo.json', root), 'utf8')).supplemental.territoryInfo; } catch { return {}; } })();
const speakers = c => (c.share || 0) * +(TI[c.iso2]?._population || 0);   // CLDR population × share: where most speakers live
const countries = [...(src.countries || [])].sort((x, y) => speakers(y) - speakers(x)).slice(0, 3);
const paras = [...countries.flatMap(c => [...(c.respect || []).map(p => `[${c.name} · Respect] ${p}`), ...(c.talk || []).map(p => `[${c.name} · Talk] ${p}`)]),
  ...(src.phrasebook?.register || []).map(p => `[Phrasebook · register] ${p}`)].slice(0, 140);
const phrases = (src.phrasebook?.phrases || []).slice(0, 150).map(p => `- ${p.t} — ${p.en}${p.note ? ` (${p.note})` : ''}`);
const sentences = b ? Object.entries(b.sentences).flatMap(([L, a]) => a.slice(0, 40).map(([t, en]) => `- [${L}] ${t} — ${en}`)) : [];
const name = b?.name || id;
const md = `# Culture and register units for ${name}

Write \`culture.json\` in this directory, then run \`node scripts/curriculum/culture_attest.mjs ${id} <this dir>/culture.json\` (repo root C:/Users/chess/LanguageForge) and fix every error until it prints PASS. Do not install. Edit nothing else.

## Rules (the gate rejects the file otherwise)
1. Every point, task and check carries a \`quote\`: an exact substring (≥20 characters) of the SOURCE TEXT below. Paraphrase only what the quote says; add no facts of your own. The gate checks this: at least half of a point's content words must come from its quote, and every name or term it mentions must appear in the quote, so quote whole sentences. If the source does not support a level or a unit, leave it out.
2. Target-language strings (\`phrases\`, task \`model\`) are copied exactly from the PHRASEBOOK or ATTESTED SENTENCES lists below; nothing else.
3. Units: culture units at as many of A1, A2, B1, B2, C1 as the source supports (simple practical customs at A1–A2, social expectations at B1, values, taboos and regional differences at B2–C1); register units (formal/informal/professional/colloquial address) from A2 only, each with ≥4 contrasting phrases and at least one point quoting the source on address, politeness or titles. Spread register over the levels the source supports: A2 everyday greetings and address, B1 service encounters and strangers/elders, B2 workplace, officials and written requests, C1 shifting between registers and colloquial speech. Never repeat the same register content at two levels; a level the source cannot support gets none.
4. Each unit: title (≥8 chars), ≥3 points {text ≥30 chars, quote, src URL}, ≥3 situation tasks {prompt ≥40 chars describing a realistic situation the learner must handle by speaking or writing, criteria: ≥2 observable behaviours, quote, optional model [target, english]} — the LAST task is held back as the assessment, so make it a fresh situation, not a copy of the others (two are shown in lessons, one is assessed); optional checks {q, choices ≥3, answer, quote}.
5. Schema: { "units": [ { "level", "kind": "culture"|"register", "title", "points": [...], "phrases": [[t, en, note?]], "tasks": [...], "checks": [...] } ] }

## SOURCE TEXT (Wikivoyage, CC BY-SA 4.0)
${paras.join('\n\n') || '(none)'}

## PHRASEBOOK (${src.phrasebook?.url || 'none'})
${phrases.join('\n') || '(none)'}

## ATTESTED SENTENCES (course corpus)
${sentences.join('\n') || '(none)'}
`;
// --register-pass: the language already has installed units; ask only for the register levels it still lacks (B1–C1)
let out = md;
if (process.argv.includes('--register-pass')) {
  const inst = JSON.parse(readFileSync(new URL(`data/culture-units/${id}.json`, root), 'utf8')).units;
  const missing = ['B1', 'B2', 'C1'].filter(L => !inst.some(u => u.kind === 'register' && u.level === L));
  const pass = [
    '## THIS IS A REGISTER PASS',
    'The language already has these installed units (do not rewrite or repeat them):',
    ...inst.map(u => `- ${u.level} ${u.kind}: ${u.title}`), '',
    `Write ONLY new register units, at the levels still missing: ${missing.join(', ')}. Each must teach a register situation different from the installed ones (B1 service encounters, strangers and elders; B2 workplace, officials, written requests; C1 shifting registers, colloquial versus formal speech), with points quoting the source on address, politeness or titles. A level the source cannot support gets no unit; { "units": [] } is a valid answer. Check with --merge added to the gate command.`, '', ''].join('\n');
  out = md.replace('## Rules', pass + '## Rules');
}
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/CULTURE.md`, out);
console.log(`${id}: ${paras.length} source paragraphs, ${phrases.length} phrases, ${sentences.length} sentences → ${dir}/CULTURE.md (${Math.round(md.length / 1000)} kB)`);
