// Four-skills blocks (data/skills/<id>.json): the model dialogues, graded texts and full writing models that
// scripts/report/readiness.mjs finds missing. Same steps and attestation as talk.mjs:
//   node scripts/curriculum/skills.mjs brief <id> <dir> | check <id> <file> | install <id> <file> | add <id> <file>
// Model-assisted content, marked as awaiting native-speaker review.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url);
const { CATALOG } = await import(new URL('js/data/catalog.js', root));
const P = await import(new URL('js/data/packs.js', root));
const { tokenCheck } = await import('./talk.mjs');
const { modelLength } = await import('./model_length.mjs');
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'], MAXB1 = 2500, SHARE = 0.97;
export const LINES = { A1: 6, A2: 8, B1: 10, B2: 12, C1: 12 }, TEXT = { A1: [40, 80], A2: [90, 160], B1: [220, 350] }, MODEL = { A1: 25, A2: 45, B1: 80, B2: 110, C1: 140 };
/** What the gate says is missing, in pieces an author can write. B1 reading is capped; B2–C1 reading comes from real texts. */
export function needs(levels, gate) {
  return Object.fromEntries(LV.map(L => { const f = levels[L], run = gate.running[L] - f.running;
    return [L, { dialogues: Math.max(0, gate.dialogues - f.dialogues), words: TEXT[L] && run > 0 ? Math.min(L === 'B1' ? MAXB1 : 1e9, run) : 0, models: Math.max(0, gate.models - f.models) }]; }));
}
export function checkSkills(data, need, tokens, { translit, chars } = {}) {
  const errors = [], unknown = new Map(), titles = new Set(); let total = 0, bad = 0;
  const size = t => chars ? Math.floor((t.match(/[\p{L}\p{M}]/gu) || []).length / 1.5) : t.split(/\s+/).filter(x => /[\p{L}\p{N}]/u.test(x)).length;
  const see = (t, where) => { if (!t) return errors.push(`${where}: empty`); const m = tokens.missing(t); total += tokens.size(t); bad += m.length; m.forEach(x => unknown.set(x, where)); };
  const gloss = (g, where) => { if (!g || (translit ? String(g).split(' — ').length !== 2 : String(g).includes(' — '))) errors.push(`${where}: gloss must be ${translit ? '"romanisation — English"' : 'plain English without " — "'}: ${String(g).slice(0, 50)}`); };
  const common = (x, where) => { if (!x.title || titles.has(x.title)) errors.push(`${where}: missing or repeated title`); titles.add(x.title); if (!(x.qs?.length >= 3) || x.qs.some(q => !q.q || !q.a?.length)) errors.push(`${where}: needs 3 questions with accepted answers`); };
  for (const L of LV) {
    const n = need[L], d = data.levels?.[L] || {};
    if ((d.dialogues || []).length < n.dialogues) errors.push(`${L}: ${d.dialogues?.length || 0}/${n.dialogues} dialogues`);
    for (const x of d.dialogues || []) { const w = `${L} dialogue ${x.title}`; common(x, w); if (!(x.lines?.length >= LINES[L])) errors.push(`${w}: ${x.lines?.length}/${LINES[L]} lines`); for (const l of x.lines || []) { see(l[1], w); gloss(l[2], w); } }
    let words = 0;
    for (const x of d.texts || []) { const w = `${L} text ${x.title}`; common(x, w); const k = (x.paras || []).reduce((s, p) => s + size(p[0]), 0); words += k; if (TEXT[L] && k < TEXT[L][0]) errors.push(`${w}: ${k}/${TEXT[L][0]} words`); for (const p of x.paras || []) { see(p[0], w); gloss(p[1], w); } }
    if (words < n.words) errors.push(`${L}: texts have ${words}/${n.words} words`);
    const full = (d.writing || []).filter(w => w.prompt && w.sub && w.model?.length === 2 && size(w.model[0]) >= MODEL[L] && modelLength(w, L, chars).full);
    if (full.length < n.models) errors.push(`${L}: ${full.length}/${n.models} writing tasks with a model of ${MODEL[L]}+ words (and as long as the prompt asks)`);
    for (const w of d.writing || []) see(w.model?.[0], `${L} writing`);
  }
  const share = total ? 1 - bad / total : 1; if (share < SHARE) errors.push(`attested words ${(share * 100).toFixed(1)}% (needs ${SHARE * 100}%)`);
  return { ok: !errors.length, errors, share, unknown: [...unknown] };
}

const [cmd, id, path] = process.argv.slice(2);
if (cmd && process.argv[1].replace(/\\/g, '/').endsWith('/skills.mjs')) {
  P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
  const l = CATALOG.find(x => x.id === id), course = await P.ensureCourse(l.course || id), ready = JSON.parse(readFileSync(new URL('data/readiness.json', root), 'utf8'));
  const tokens = tokenCheck(id, course, true), chars = tokens.chars, translit = !!course.translit;
  if (cmd === 'brief') {
    const need = needs(ready.languages.find(x => x.id === id).levels, ready.gate), g = translit ? 'romanisation — English' : 'English';
    mkdirSync(path, { recursive: true }); writeFileSync(`${path}/need.json`, JSON.stringify(need));
    const taken = L => [...course.dialogues, ...course.texts].filter(x => x.level === L).map(x => x.title).slice(0, 30).join(' | ');
    writeFileSync(`${path}/PROMPT.md`, [`# Four-skills block: ${course.name} (${course.variety})`,
      `You are an experienced ${course.name} teacher and writer. Write \`${path}/skills.json\`: natural, current ${course.name} in the named variety, graded strictly (A1 present tense and the commonest words; A2 past and plans; B1 connected stories and opinions; B2–C1 nuance, humour, idiom). Not translated English. If unsure that a native speaker would write it, choose something simpler that you are sure of. Never invent words or facts.`,
      '```json', JSON.stringify({ id, levels: { A1: { dialogues: [{ title: 'English title', lines: [['A', course.name, g], ['B', '…', '…']], qs: [{ q: 'English question', a: ['short answer', 'variant a learner might type'] }] }], texts: [{ title: 'English title', kind: 'Story|Letter|Diary|Article|Opinion', paras: [['paragraph', g]], qs: [] }], writing: [{ prompt: 'English task; say how many sentences or words', sub: 'what a good answer contains', model: ['complete model answer', 'one line in English on what it does well'] }] } } }), '```',
      `Needed: ${LV.map(L => `${L}: ${[need[L].dialogues && `${need[L].dialogues} dialogues of ${LINES[L]}+ lines`, need[L].words && `texts of ${TEXT[L].join('–')} words each, ${need[L].words} words together`, need[L].models && `${need[L].models} writing tasks, models of ${MODEL[L]}+ words`].filter(Boolean).join('; ') || 'nothing'}`).join('. ')}.`,
      '- Dialogues sound like two real people with something at stake: they interrupt, react, joke, misunderstand, change their minds; use fillers and particles people really use. Never a question-and-answer drill.',
      '- Texts are worth reading: a small story, a surprise, a voice. Reuse the same common words often within a level. No dry encyclopaedia prose and no factual claims that need a source.',
      `- At least 3 questions per dialogue and text, answerable in a few English words, with several accepted wordings. Titles in English, all different, and not one of these: ${LV.filter(L => need[L].dialogues || need[L].words).map(taken).join(' | ')}`,
      `- Every word must occur in the course's licensed sources (${SHARE * 100}% overall; capitalised names inside a sentence are free). Check from the repository root: \`node scripts/curriculum/skills.mjs check ${id} ${path}/skills.json\` until it says PASS; replace unknown words, never argue with the gate.`,
      '- Save after each level. Edit nothing in the repository. Report in at most five lines: PASS or what is left, and lines you are unsure of.'].join('\n'));
    console.log('wrote', JSON.stringify(need));
  } else {
    const need = JSON.parse(readFileSync(path.replace(/[^\\/]+$/, 'need.json'), 'utf8')), data = JSON.parse(readFileSync(path, 'utf8')), r = checkSkills(data, need, tokens, { translit, chars });
    console.log(r.ok ? 'PASS' : 'FAIL', `attested ${(r.share * 100).toFixed(1)}%`); r.errors.slice(0, 60).forEach(e => console.log(' -', e));
    if (r.unknown.length) console.log('unknown words:', r.unknown.slice(0, 120).map(([w, at]) => `${w} (${at})`).join('; '));
    if (cmd === 'add') {   // a later block for the gaps that are left: appended, so that finished lessons keep their places
      if (!r.ok) process.exit(1); const f = new URL(`data/skills/${id}.json`, root), old = JSON.parse(readFileSync(f, 'utf8')), has = new Set(LV.flatMap(L => ['dialogues', 'texts'].flatMap(k => (old.levels[L]?.[k] || []).map(x => x.title))));
      for (const L of LV) for (const k of ['dialogues', 'texts', 'writing']) for (const x of data.levels[L]?.[k] || []) { if (x.title && has.has(x.title)) { console.log('title already there:', x.title); process.exit(1); } ((old.levels[L] ||= {})[k] ||= []).push(x); }
      writeFileSync(f, JSON.stringify(old)); console.log('added');
    }
    if (cmd === 'install') { if (!r.ok) process.exit(1); mkdirSync(new URL('data/skills/', root), { recursive: true }); writeFileSync(new URL(`data/skills/${id}.json`, root), JSON.stringify({ id, review: 'Model-assisted, awaiting native-speaker review', levels: data.levels })); console.log('installed'); }
  }
}
