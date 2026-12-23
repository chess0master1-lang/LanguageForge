// Branching conversations (data/talk/<id>.json): the partner's next line depends on what the learner says. Pure functions.
// level → { phrases: [{ t, en, tr?, use }], questions: [{ t, en, tr?, a, aEn, aTr? }], talks: [{ title, setting, goal, start, nodes }] }
// node → { say, en, tr?, task, replies: [{ t, en, tr?, kw: [..], to }], other? }; a node without replies ends the talk.
// `other` is where the talk goes when the learner says something the author did not foresee.
import { normalize, translitFold, isLatin } from './grading.js';
export const TALK_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const USES = { open: 'Starting', keep: 'Keeping it going', repair: 'When you get stuck', opinion: 'Saying what you think', react: 'Reacting', close: 'Ending', polite: 'Being polite', structure: 'Organising what you say' };

// whole words, so that “no” is not found inside “noche”; a keyword ending in * matches a word's beginning; scripts without spaces match anywhere
function has(text, kw, script, chars) {
  const stem = kw.endsWith('*'), k = normalize(stem ? kw.slice(0, -1) : kw, script).trim();
  if (!k) return false;
  if (chars) return text.replace(/\s+/g, '').includes(k.replace(/\s+/g, ''));
  return ` ${text} `.includes(stem ? ` ${k}` : ` ${k} `);
}
/** The reply the learner's words come closest to: { reply, hits } or null. Longer keywords count for more. */
export function matchReply(node, said, course) {
  const text = normalize(said, course.script).trim(), chars = !!course.charTokens || ['han', 'japanese', 'thai', 'khmer', 'myanmar', 'lao'].includes(course.script);
  let best = null;
  for (const r of node.replies || []) {
    let hits = r.kw.filter(k => has(text, k, course.script, chars)).reduce((n, k) => n + k.length, 0);
    if (!hits && r.tr && isLatin(said) && translitFold(said) === translitFold(r.tr)) hits = r.tr.length;
    if (hits && (!best || hits > best.hits)) best = { reply: r, hits };
  }
  return best;
}
const CLEANED = new WeakMap();   // the phrase lists of one course, normalised once
/** Chest pain, no breath, heavy bleeding, fainting: does the learner say so? Each part of the sentence is read by itself, because “No, me duele el pecho” is not a denial; within it the denied phrases (danger.not) are taken out first. */
export function saysDanger(danger, said, course) {
  if (!danger) return false;
  const chars = !!course.charTokens || ['han', 'japanese', 'thai', 'khmer', 'myanmar', 'lao'].includes(course.script), glue = chars ? '' : ' ';
  const clean = s => { const x = normalize(s, course.script).replace(/ё/g, 'е').trim(); return chars ? x.replace(/\s+/g, '') : x; }, pad = s => glue + s + glue;
  let lists = CLEANED.get(danger);
  if (!lists) CLEANED.set(danger, lists = { not: danger.not.map(clean).filter(Boolean).sort((a, b) => b.length - a.length), kw: danger.kw.map(k => (k.endsWith('*') ? clean(k.slice(0, -1)) + '*' : clean(k))) });
  const { not, kw } = lists;
  return String(said).split(/[.,!?;:،؛؟۔।॥၊။។፣።།։。、，！？；\n]+/).some(part => {
    const raw = pad(clean(part)), text = not.reduce((t, k) => t.split(pad(k)).join(pad('|')), raw).trim();
    const hears = (t, k) => (k.endsWith('*') ? ` ${t.trim()}`.includes(chars ? k.slice(0, -1) : ` ${k.slice(0, -1)}`) : pad(t.trim()).includes(pad(k)));
    return kw.some(k => hears(text, k) || (not.some(x => k.length > x.length && pad(k.replace('*', '')).includes(pad(x))) && hears(raw, k)));   // “the chest pain won't stop” contains a denial and is none
  });
}
/** In a story at a doctor's or a chemist's, “my heart hurts” is chest pain; elsewhere it may be heartache (danger.med). */
export const dangerFor = (danger, talk) => danger?.med && /doctor|clinic|surgery|chemist|pharmac|dentist|hospital/i.test(`${talk.title} ${talk.setting}`) ? { ...danger, kw: [...danger.kw, ...danger.med.kw], not: [...danger.not, ...danger.med.not] } : danger;
/** What the partner does with an answer. A danger phrase comes before everything else: the story's own emergency reply where it has one, or help at once. */
export function answerTo(node, said, course, danger) {
  if (saysDanger(danger, said, course)) {
    const own = (node.replies || []).filter(r => [r.t, ...r.kw].some(k => saysDanger(danger, k, course)));
    return { reply: own.length === 1 ? own[0] : (matchReply({ replies: own }, said, course)?.reply || { t: danger.t, en: danger.en, ...(danger.tr ? { tr: danger.tr } : {}), to: '!' }), danger: true };
  }
  return matchReply(node, said, course);
}
/** The partner's last line when a story has no emergency path of its own. */
export const helpNode = d => ({ say: d.say, en: d.sayEn, ...(d.sayTr ? { tr: d.sayTr } : {}) });
/** Problems in one talk, as strings: dead links, unreachable or looping nodes, replies that would not be understood. */
export function talkErrors(talk, course) {
  const out = [], ids = Object.keys(talk.nodes || {}), seen = new Set(), bad = m => out.push(`${talk.title}: ${m}`);
  if (!talk.nodes?.[talk.start]) return [`${talk.title}: no start node`];
  const visit = (id, path) => {
    if (!talk.nodes[id]) return bad(`link to missing node ${id}`);
    if (path.includes(id)) return bad(`loop through ${id}`);
    if (seen.has(id)) return;
    seen.add(id);
    const n = talk.nodes[id]; if (!n.say || !n.en) bad(`${id} has no line`);
    if (!n.replies?.length) return;
    if (!n.task) bad(`${id} has no task`);
    if (n.replies.length < 2) bad(`${id} needs two or more replies`);
    for (const r of n.replies) {
      if (!r.t || !r.en || !r.kw?.length) { bad(`${id} has an incomplete reply`); continue; }
      const m = matchReply(n, r.t, course); if (m?.reply !== r) bad(`${id}: “${r.t}” is understood as ${m ? `“${m.reply.t}”` : 'nothing'}`);
      visit(r.to, [...path, id]);
    }
    if (n.other) visit(n.other, [...path, id]); else bad(`${id} has no path for an unforeseen reply`);
  };
  visit(talk.start, []);
  for (const id of ids) if (!seen.has(id)) bad(`${id} is never reached`);
  return out;
}
/** Fewest learner turns from start to an end. */
export function turnsOf(talk) { const d = id => { const n = talk.nodes[id]; return n?.replies?.length ? 1 + Math.min(...n.replies.map(r => d(r.to))) : 0; }; return d(talk.start); }
/** Number of different ways through a talk. */
export function pathsOf(talk) { const d = id => { const n = talk.nodes[id]; return n?.replies?.length ? n.replies.reduce((s, r) => s + d(r.to), 0) : 1; }; return d(talk.start); }

// What a speaker does at each level, explained before the phrases are drilled
const HOW = {
  A1: ['You don’t need many words to have a conversation. You need to open it, react to what you hear, and stay in the language when you are lost.', 'Say “more slowly” and “again, please” early, before you have missed three sentences. People slow down and the talk goes on.', 'Answer, then hand it back with “and you?”. That gives you time and keeps the other person talking.'],
  A2: ['Short answers end conversations. Add one more thing every time: a place, a time, a reason.', 'When a word is missing, describe it: what it is for, what it looks like, what it is like. Don’t stop to look it up.', 'React before you answer. A small word of surprise or sympathy shows that you understood, and it buys a second to think.'],
  B1: ['Now you keep a topic alive: say what you think, why, and what happened to make you think so.', 'Check that you understood by saying it back in your own words, and correct yourself aloud when a sentence goes wrong. Native speakers do it all the time.', 'Disagree with the idea, not the person: give them something first, then your “but”.'],
  B2: ['Fluency at this level is holding the turn. Use a phrase to show that more is coming instead of going silent.', 'Give your position, one reason and one example, then ask for theirs. Concede a point openly when it is good.', 'Choose how direct to be. The same refusal can be a joke, a regret or a wall, depending on the phrase that opens it.'],
  C1: ['You now steer conversations: bring people back to the point, sum up two sides, question the premise.', 'Rephrase at will. If a sentence runs into a wall, start it again from another side so smoothly that nobody notices.', 'Listen for what is meant, not only said. Irony, hints and careful politeness need an answer in the same tone.'],
};
/** Course units for the taught phrases and open questions, so lessons and spaced review cover them. */
export function talkUnits(data, base, name = 'the language') {
  const units = [], vocab = [], grammar = []; let n = base;
  for (const L of TALK_LEVELS) {
    const d = data.levels?.[L]; if (!d?.phrases?.length) continue;
    n++;
    units.push({ n, level: L, section: L, part: 'Conversation', k: 1, size: d.phrases.length, corpus: true, generated: true, talk: true, title: `Conversation ${L} · Phrases that keep you talking`,
      goal: `Use ${d.phrases.length} phrases that start, keep up and repair a ${L} conversation, so that you don't have to switch to English.`, can: ['Start and end a conversation', 'Ask for help without leaving the language', 'Keep talking when a word is missing'] });
    const by = Object.keys(USES).map(k => [k, d.phrases.filter(p => p.use === k)]).filter(x => x[1].length);
    grammar.push({ id: `talk-intro-${L}`, u: n, level: L, intro: true, title: `Conversation ${L}: staying in the language`, summary: HOW[L][0], body: [...HOW[L], ...by.map(([k, ps]) => `${USES[k]}: ${ps.map(p => `${p.t} (${p.en})`).join(' · ')}`)], examples: by.slice(0, 4).map(([, ps]) => [ps[0].t, ps[0].en]),
      drills: d.phrases.filter(p => p.use === 'repair').concat(d.phrases.filter(p => p.use !== 'repair')).slice(0, 4).map(p => ({ p: `Say it in ${name}: ${p.en}`, a: [p.t, ...(p.tr ? [p.tr] : [])], x: p.t })) });
    d.phrases.forEach((p, i) => vocab.push({ id: `tk${L}${i}`, t: p.t, g: p.en, ...(p.tr ? { tr: p.tr } : {}), pos: 'phrase', cat: 'conversation', u: n, lvl: L, note: USES[p.use] || '', src: data.review }));
    d.questions?.forEach((q, i) => vocab.push({ id: `tq${L}${i}`, t: q.t, g: q.en, en: [q.en], ...(q.tr ? { tr: q.tr } : {}), sentence: true, alts: [], pos: 'sentence', cat: 'conversation', u: n, lvl: L, src: data.review }));
  }
  return { units, vocab, grammar };
}
