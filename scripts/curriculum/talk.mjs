// Conversation blocks (data/talk/<id>.json): brief → authoring agent → gate → install.
//   node scripts/curriculum/talk.mjs brief <id> <dir>      writes <dir>/PROMPT.md
//   node scripts/curriculum/talk.mjs check <id> <file>     gate only
//   node scripts/curriculum/talk.mjs install <id> <file>   gate, then data/talk/<id>.json
// Every target-language word must be attested in the course's licensed sources; talks must branch, end and understand
// their own model replies. Model-assisted content, marked as awaiting native-speaker review.
import { AFFIX, affixCheck } from './affix.mjs';
import { wiktForms } from './wiktforms.mjs';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url);
const { CATALOG } = await import(new URL('js/data/catalog.js', root));
const P = await import(new URL('js/data/packs.js', root));
const { questionBank, isAnswerable } = await import(new URL('js/core/speaking.js', root));
const { TALK_LEVELS, USES, talkErrors, turnsOf, pathsOf } = await import(new URL('js/core/talk.js', root));
const { corpusTokens } = await import('./attest.mjs');
export const TALK = { phrases: 14, talks: 5, turns: { A1: 3, A2: 4, B1: 5, B2: 6, C1: 6 }, paths: 4, share: 0.97, bank: 40 };
const REVIEW = 'Model-assisted, awaiting native-speaker review';

export function checkTalk(data, course, tokens, have = {}) {
  const errors = [], unknown = new Map(); let total = 0, bad = 0;
  const see = (t, where) => {
    if (!t) return errors.push(`${where}: empty text`);
    const missing = tokens.missing(t); total += tokens.size(t); bad += missing.length;
    for (const m of missing) unknown.set(m, where);
  };
  for (const L of TALK_LEVELS) {
    const d = data.levels?.[L]; if (!d) { errors.push(`${L}: missing`); continue; }
    if ((d.phrases || []).length < TALK.phrases) errors.push(`${L}: ${d.phrases?.length || 0}/${TALK.phrases} phrases`);
    if (new Set(d.phrases?.map(p => p.use)).size < 4) errors.push(`${L}: phrases cover fewer than 4 uses`);
    if (!d.phrases?.some(p => p.use === 'repair')) errors.push(`${L}: no repair phrase`);
    for (const p of d.phrases || []) { if (!p.en || !USES[p.use]) errors.push(`${L}: bad phrase ${p.t}`); see(p.t, `${L} phrase`); }
    const need = Math.max(0, TALK.bank - (have[L] || 0)), good = (d.questions || []).filter(q => isAnswerable(q.en));
    for (const q of (d.questions || []).filter(q => !isAnswerable(q.en))) errors.push(`${L}: question not usable (must address “you”, stand alone, one sentence, 3–16 words): ${q.en}`);
    if (good.length < need) errors.push(`${L}: ${good.length}/${need} questions`);
    for (const q of d.questions || []) { see(q.t, `${L} question`); see(q.a, `${L} answer`); if (!q.aEn) errors.push(`${L}: answer without English: ${q.a}`); }
    if ((d.talks || []).length < TALK.talks) errors.push(`${L}: ${d.talks?.length || 0}/${TALK.talks} talks`);
    for (const t of d.talks || []) {
      if (!t.title || !t.setting || !t.goal) errors.push(`${L}: talk without title, setting or goal`);
      const e = talkErrors(t, course); errors.push(...e.map(x => `${L} ${x}`)); if (e.length) continue;
      if (turnsOf(t) < TALK.turns[L]) errors.push(`${L} ${t.title}: shortest way has ${turnsOf(t)}/${TALK.turns[L]} learner turns`);
      if (pathsOf(t) < TALK.paths) errors.push(`${L} ${t.title}: only ${pathsOf(t)} ways through`);
      const firsts = new Set(Object.values(t.nodes).filter(n => n.replies?.length).map(n => new Set(n.replies.map(r => r.to)).size > 1)); if (!firsts.has(true)) errors.push(`${L} ${t.title}: never branches`);
      for (const n of Object.values(t.nodes)) { see(n.say, `${L} ${t.title}`); (n.replies || []).forEach(r => see(r.t, `${L} ${t.title}`)); }
    }
  }
  const all = TALK_LEVELS.flatMap(L => [...(data.levels?.[L]?.phrases || []), ...(data.levels?.[L]?.questions || [])].map(x => x.t));
  for (const t of all.filter((x, i) => all.indexOf(x) !== i)) errors.push(`repeated: ${t}`);
  const share = total ? 1 - bad / total : 0;
  if (share < TALK.share) errors.push(`attested words ${(share * 100).toFixed(1)}% (needs ${TALK.share * 100}%)`);
  return { ok: !errors.length, errors, share, unknown: [...unknown] };
}
/** Attestation helper over corpusTokens' sets: names and numbers are free, everything else must occur in the sources. */
/** authored: also accept the inflected forms that Wiktionary lists (the conversation-partner test doesn't, so its standard stays as it was). */
export function tokenCheck(id, course, authored = false) {
  const c = corpusTokens(id, course), set = c.set || c.tokens || c, chars = !!c.chars;
  if (chars) return charCheck(id, course, set);
  const split = t => (String(t).normalize('NFC').match(/[\p{L}\p{M}'’-]+/gu) || []).map(x => x.replace(/^[-'’]+|[-'’]+$/g, '')).filter(Boolean);
  const listed = authored ? wiktForms(id) : null;
  const ends = AFFIX[id] ? affixCheck(id, set) : null, low = x => x.toLowerCase().replace(/i̇/g, 'i');   // Korean and Turkish: stem plus attested ending
  return { chars, size: t => split(t).length, missing: t => split(t).filter((x, i) => !set.has(x.toLowerCase()) && !listed?.has(x.toLowerCase()) && !ends?.ok(low(x)) && !(i > 0 && /^\p{Lu}/u.test(x))) };
}
// Scripts without spaces: a pair of neighbouring characters is attested when the sources contain it, when it lies inside a
// listed word, or when it is only the seam between two listed words (two bare characters count as words side by side only
// if one is among the 200 commonest). Until 7 December 2026 every seam had to occur in the sources, also across commas, and
// licensed native sentences judged against the rest scored 66–88% (Mandarin). Now they score 97–99.6% (Cantonese 95–99%), and a
// made-up word put in place of a real one is caught 97–99% of the time. Word lists: the course's own and lexicon/<id>.txt
// (zh: CC-CEDICT, CC BY-SA 4.0; yue: CC-CEDICT and Wiktionary, CC BY-SA 4.0).
function charCheck(id, course, set) {
  const words = new Set(), freq = new Map(), json = p => (existsSync(new URL(p, root)) ? JSON.parse(readFileSync(new URL(p, root), 'utf8')) : null);
  const runs = t => String(t).toLowerCase().normalize('NFC').split(/[^\p{L}\p{M}]+/u).filter(Boolean).map(x => [...x]);
  const add = w => runs(w).forEach(a => { if (a.length <= 6) words.add(a.join('')); });
  json(`data/vocab/${id}.json`)?.words.forEach(w => add(w[0])); json(`data/vocab-more/${id}.json`)?.words.forEach(w => add(w[0]));
  Object.values(json(`data/dict/${id}.json`)?.en || {}).forEach(e => e.forEach(x => add(x[0]))); json(`data/topics/${id}.json`)?.units.forEach(u => u.words.forEach(w => add(w.t)));
  const lex = new URL(`scripts/curriculum/lexicon/${id}.txt`, root); if (existsSync(lex)) readFileSync(lex, 'utf8').split(/\s+/).forEach(w => w && words.add(w));
  for (const v of course.vocab) if (v.sentence) runs(v.t).forEach(a => a.forEach(x => freq.set(x, (freq.get(x) || 0) + 1))); else add(v.t);
  const common = new Set([...freq].sort((a, b) => b[1] - a[1]).slice(0, 200).map(x => x[0]));
  const missing = t => runs(t).flatMap(a => {
    const at = [], out = [];
    for (let i = 0; i < a.length;) { let k = Math.min(6, a.length - i); while (k > 1 && !words.has(a.slice(i, i + k).join(''))) k--; for (let j = 0; j < k; j++) at.push([i, k]); i += k; }
    for (let i = 1; i < a.length; i++) {
      const [x, y] = [a[i - 1], a[i]], [s0, k0] = at[i - 1], [s1, k1] = at[i], word = (ch, k) => k > 1 || common.has(ch) || words.has(ch);
      if (set.has(x + y) || s0 === s1 || (word(x, k0) && word(y, k1) && (k0 > 1 || k1 > 1 || common.has(x) || common.has(y)))) continue;
      out.push(x + y);
    }
    return out;
  });
  return { chars: true, size: t => runs(t).reduce((n, a) => n + a.length - 1, 0), missing };
}

const [cmd, id, path] = process.argv.slice(2);
if (cmd && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
  const l = CATALOG.find(x => x.id === id), course = await P.ensureCourse(l.course || id), bank = questionBank(course);
  const have = Object.fromEntries(TALK_LEVELS.map(L => [L, bank[L].filter(q => !course.talk?.levels[L]?.questions?.some(x => x.t === q.t)).length]));
  if (cmd === 'brief') {
    mkdirSync(path, { recursive: true });
    const script = !['latin', undefined].includes(course.script) && course.script !== 'latn';
    writeFileSync(`${path}/PROMPT.md`, [`# Conversation block: ${course.name} (${course.variety})`, '',
      `You are an experienced ${course.name} teacher whose only goal is that learners SPEAK. Write \`${path}/talk.json\`. Natural, current, spoken ${course.name} in the named variety, as people really talk; not translated English. Idiom and register must fit the level and the people speaking. If you are unsure that a native speaker would say it, write something simpler you are sure of. Never invent words.`, '',
      '```json', JSON.stringify({ id, levels: { A1: { phrases: [{ t: 'phrase', en: 'English', use: Object.keys(USES).join('|'), ...(script ? { tr: 'romanisation' } : {}) }], questions: [{ t: 'question', en: 'What do you …?', a: 'natural model answer', aEn: 'English' }], talks: [{ title: 'English title', setting: 'English, one sentence: who, where', goal: 'English: what the learner wants', start: 'a', nodes: { a: { say: 'partner line', en: 'English', task: 'English: what the learner should get across, without giving the words', replies: [{ t: 'natural reply', en: 'its meaning', kw: ['keywords that show this meaning'], to: 'b' }, { t: '…', en: '…', kw: ['…'], to: 'c' }], other: 'b' }, b: { say: 'closing line', en: 'English' } } }] } } }), '```', '',
      `- All five levels A1–C1. Per level: at least ${TALK.phrases} phrases over 4+ uses (repair at every level: from “more slowly, please” at A1 to rephrasing, buying time, taking and giving back the turn at C1), no phrase repeated between levels.`,
      `- Questions still needed (${TALK.bank} per level counting what the course has): ${TALK_LEVELS.map(L => `${L} ${Math.max(0, TALK.bank - have[L])}`).join(', ')}. English side: one sentence that addresses “you”, stands alone, starts with do/did/have/are/were/would/can/could/will/what/where/when/why/how/who/which, 3–16 words, and avoids the, it, this, that, there, here, we, they, one, other, still, yet. Higher levels ask for opinions, experience, hypotheses.`,
      `- At least ${TALK.talks} talks per level. Learner turns on the shortest way: ${Object.entries(TALK.turns).map(x => x.join(' ')).join(', ')}. At least ${TALK.paths} ways through, and some replies must really lead to different partner reactions: complications, refusals, misunderstandings, surprises. No loops. Paths may join again, but then the joined line must fit every reply that leads to it, and \`other\` must fit any unforeseen answer. From B1 the partner disagrees, asks why, changes the subject; B2–C1 replies are two or more connected clauses with a position, not one-liners.`,
      '- Vary the situations: daily life, friends, feelings, problems, work, study, health, officials, disagreement, stories, humour. The learner should mostly speak as themself.',
      '- `kw`: whole words or short phrases (several inflected or alternative wordings a learner might use; `stem*` matches a beginning) that separate this meaning from the sibling replies. The gate matches each model reply against all siblings.',
      script ? '- `tr` (romanisation, the system the course uses) on every phrase, question, partner line and reply.' : '',
      `- Every word must occur in the course's licensed sources (${TALK.share * 100}% overall; capitalised names inside a sentence are free). Check with: \`node scripts/curriculum/talk.mjs check ${id} ${path}/talk.json\` (from the repository root) and fix until it says PASS. Unknown words are listed: replace them, never argue with the gate.`,
      '- Save after each level. Build the file with a script or by hand, but write every line yourself. Edit nothing in the repository. Report in at most five lines: PASS or what is left, and lines you are unsure of.', '',
      `Course samples: ${[...(course.dialogues || [])].slice(0, 3).flatMap(d => d.lines.slice(0, 3).map(x => `${x[1]} (${x[2]})`)).join(' / ')}`].filter(x => x !== '').join('\n'));
    console.log('wrote', `${path}/PROMPT.md`, JSON.stringify(have));
  } else {
    const data = JSON.parse(readFileSync(path, 'utf8')), r = checkTalk(data, course, tokenCheck(id, course, true), have);
    console.log(r.ok ? 'PASS' : 'FAIL', `attested ${(r.share * 100).toFixed(1)}%`); r.errors.slice(0, 60).forEach(e => console.log(' -', e));
    if (r.unknown.length) console.log('unknown words:', r.unknown.slice(0, 120).map(([w, at]) => `${w} (${at})`).join('; '));
    if (cmd === 'install') {
      if (!r.ok) process.exit(1);
      if (!existsSync(new URL('data/talk/', root))) mkdirSync(new URL('data/talk/', root));
      const at = new URL(`data/talk/${id}.json`, root), old = existsSync(at) ? JSON.parse(readFileSync(at, 'utf8')) : null;   // its danger phrases stay (danger.mjs)
      writeFileSync(at, JSON.stringify({ id, review: REVIEW, levels: data.levels, ...(old?.danger ? { danger: old.danger } : {}) })); console.log('installed');
    }
  }
}
