// Register situation tasks for register units already installed in depth blocks (js/data/courses/ext-adv-<id>*.js),
// so the register cell gets an independent held-back assessment (js/data/courses/_adv.js turns a section's
// "situations" into register situation tasks; the last one is reserved for the level examination).
// Usage:
//   node scripts/curriculum/situations.mjs brief <id> <dir>            → <dir>/SITUATIONS.md (units needing tasks)
//   node scripts/curriculum/situations.mjs attest <id> <file> [--install]
// The file is [{ "block": "<ext-adv stem>", "unit": <section index>, "situations": [...] }]. Model and evidence sentences
// are attested against the course's licensed corpora (attest.mjs), and the evidence must be one of the unit's own
// examples, dialogue lines or text sentences verbatim. Install rewrites only the data array of the block file and bumps
// the service-worker version. Units the author judges not to teach a register contrast are left without tasks.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url);
const { COURSES } = await import(new URL('js/data/courses/index.js', root));
const { corpusTokens, attestString, checkSituations } = await import(new URL('attest.mjs', import.meta.url));
const { REGISTER_RX, registerDeferred } = await import(new URL('brief.mjs', import.meta.url));

const LEVELS = ['A2', 'B1', 'B2', 'C1'];
const RE = /^(export const \w+ = advBlock\('[^']+', \d+, )([\s\S]*)(\);\s*)$/;

export function blocks(id) {
  const dir = new URL('js/data/courses/', root);
  return readdirSync(dir).filter(f => f === `ext-adv-${id}.js` || new RegExp(`^ext-adv-${id}-\\d+\\.js$`).test(f)).map(f => {
    const src = readFileSync(new URL(f, dir), 'utf8'), at = src.indexOf('export const ');
    const m = src.slice(at).match(RE);
    if (!m) throw new Error(`${f}: unexpected block layout`);
    return { stem: f.replace(/\.js$/, ''), file: new URL(f, dir), head: src.slice(0, at) + m[1], tail: m[3], sections: JSON.parse(m[2]) };
  });
}

const isRegister = s => REGISTER_RX.test(`${s.title} ${(s.can || []).join(' ')} ${s.grammar?.title || ''}`);
const heldRegister = (course, L) => (course.writing || []).some(w => w.culture === 'register' && w.reserved && w.level === L);

/** Register units at A2–C1 without situations, at levels whose register cell has no held-back task yet. */
export function needing(id) {
  const course = COURSES[id];
  const out = [];
  for (const b of blocks(id)) b.sections.forEach((s, unit) => {
    if (LEVELS.includes(s.level) && isRegister(s) && !(s.situations || []).length && !heldRegister(course, s.level) && !registerDeferred(id, s.level))
      out.push({ block: b.stem, unit, s });
  });
  return out;
}

function brief(id, dir) {
  const need = needing(id), name = COURSES[id].name;
  mkdirSync(dir, { recursive: true });
  const units = need.map(({ block, unit, s }) => [
    `### ${block} · unit ${unit} · ${s.level} · ${s.title}`,
    `Grammar: ${s.grammar?.title || ''} — ${s.grammar?.summary || ''}`,
    ...(s.grammar?.body || []).map(p => `> ${p}`),
    'Examples:', ...(s.grammar?.ex || []).map(e => `- ${e[0]} — ${e[1]}`),
    'Dialogue:', ...(s.dialogue?.lines || []).map(l => `- ${l[0]}: ${l[1]} — ${l[2]}`),
    ...(s.text ? ['Text:', ...s.text.paras.map(p => `- ${p[0]} — ${p[1]}`)] : []),
  ].join('\n')).join('\n\n');
  writeFileSync(new URL(`file:///${dir.replace(/\\/g, '/').replace(/^\//, '')}/SITUATIONS.md`), `# Register situation tasks: ${name} (\`${id}\`)

Each unit below is installed and titled as teaching register. Give each one that genuinely contrasts registers (address
forms, politeness words, titles, or marked formal versus colloquial wording, shown in its own sentences) two situation
tasks; the second is held back for the level examination and never shown in a lesson. Write \`situations.json\`:

\`\`\`json
[{ "block": "<block name from the heading>", "unit": <unit number from the heading>, "situations": [
  { "prompt": "<English: who the learner addresses, where, and what to say; the right register must follow from the situation, without naming the form to use>",
    "criteria": ["<2–4 observable checks, e.g. Uses the polite form X with a stranger>"],
    "model": ["<${name} answer>", "<English gloss>"],
    "evidence": ["<one ${name} sentence copied exactly from this unit's examples, dialogue or text that uses the form the model answer needs>", "<its gloss>"] },
  { "...": "second task, a different situation" } ] }]
\`\`\`

Rules (an automatic gate rejects the file otherwise):
1. No invented language: the model answer is a sentence from the unit (preferred) or built only from words in it, inflected
   as the unit shows; the evidence sentence is copied verbatim from the unit.
2. The tasks test exactly the contrast the unit teaches; do not add claims about the culture the unit does not make.
3. Skip a unit (leave it out) when it does not actually contrast registers (for example an academic-vocabulary unit), and
   list the skipped units with one line each in \`skipped.txt\`.
4. The evidence sentence uses the same form the model answer uses (the gate requires a shared word). A plural or
   second-person-plural form counts as polite only if the unit itself shows it addressed to one person; otherwise it is
   number, not register.
5. Prompts differ from each other and from the unit's dialogue; criteria are observable in the answer.

## Units
${units || '(none: every register unit already has tasks)'}
`);
  console.log(`${id}: ${need.length} register unit(s) need situation tasks → ${dir}/SITUATIONS.md`);
}

function attestFile(id, path, doInstall) {
  const course = COURSES[id], corpus = corpusTokens(id, course);
  const entries = JSON.parse(readFileSync(path, 'utf8'));
  const bs = Object.fromEntries(blocks(id).map(b => [b.stem, b]));
  const errors = [];
  for (const e of entries) {
    const b = bs[e.block], s = b?.sections[e.unit], at = `${e.block}#${e.unit}`;
    if (!s) { errors.push(`${at}: no such unit`); continue; }
    if (!isRegister(s)) { errors.push(`${at}: not a register unit`); continue; }
    if ((s.situations || []).length) { errors.push(`${at}: already has situations`); continue; }
    const strings = [];
    checkSituations({ situations: e.situations }, at, errors, strings, corpus.chars);
    for (const [where, str] of strings) { const a = attestString(str, corpus); if (a.unknown.length) errors.push(`${where}: not attested: ${a.unknown.join(' ')} — “${str}”`); }
    const own = new Set([...(s.grammar?.ex || []).map(x => x[0]), ...(s.dialogue?.lines || []).map(l => l[1]), ...(s.text?.paras || []).flatMap(p => [p[0], ...p[0].split(/(?<=[.!?។။።؟])\s+/)])].map(x => corpus.norm(x)));
    (e.situations || []).forEach((t, k) => { if (t?.evidence?.[0] && !own.has(corpus.norm(t.evidence[0]))) errors.push(`${at} situation ${k + 1}: evidence is not one of the unit's own sentences`); });
  }
  if (errors.length) { console.log(`FAIL ${id}: ${errors.length} error(s)`); errors.slice(0, 30).forEach(e => console.log('  ✗ ' + e)); process.exitCode = 1; return; }
  console.log(`PASS ${id}: ${entries.length} unit(s), ${entries.reduce((n, e) => n + e.situations.length, 0)} tasks`);
  if (!doInstall) return;
  const touched = new Set();
  for (const e of entries) { bs[e.block].sections[e.unit].situations = e.situations; touched.add(e.block); }
  for (const stem of touched) { const b = bs[stem]; writeFileSync(b.file, `${b.head}${JSON.stringify(b.sections, null, 1)}${b.tail}`); console.log(`  installed ${stem}`); }
  const sp = new URL('sw.js', root);
  writeFileSync(sp, readFileSync(sp, 'utf8').replace(/const VERSION = '(.*?)(\d+)'/, (m, a, n) => `const VERSION = '${a}${+n + 1}'`));
}

if (process.argv[1] && /(^|[\\/])situations\.mjs$/.test(process.argv[1])) {
  const [cmd, id, p] = process.argv.slice(2);
  if (!COURSES[id]) { console.error(`unknown course ${id}`); process.exit(2); }
  if (cmd === 'brief') brief(id, p);
  else if (cmd === 'attest') attestFile(id, p, process.argv.includes('--install'));
  else if (cmd === 'list') console.log(needing(id).map(n => `${n.block}#${n.unit} ${n.s.level} ${n.s.title}`).join('\n'));
  else { console.error('usage: situations.mjs brief|attest|list <id> …'); process.exit(2); }
}
