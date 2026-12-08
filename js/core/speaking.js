// Speaking engine: everything the Speaking Studio (js/views/speaking.js), the speaking lessons and the readiness audit
// (scripts/report/readiness.mjs) share. Pure functions over course data: no microphone, no network, no invented language.
// Questions are the course's own licensed sentences and dialogue lines; nothing is generated.
import { SPEAKING_PATH, TALK_SECONDS, speakingRubric } from '../data/skill-path.js';
import { audioUrlOf, splitGloss } from './exercises.js';

export const SPEAK_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
/** Seconds to answer one question, by level. */
export const ANSWER_SECONDS = { A1: 10, A2: 15, B1: 25, B2: 35, C1: 45 };
export const INTERVIEW_SIZE = 6;

// A question a stranger could put to the learner: addressed to "you", complete in itself. Questions that point at
// something outside the conversation (him, it, that, Tom, here) can't be answered without a scene, so they are left out.
const ASKS = /\b(you|your|yours|yourself)\b/i;
const POINTS = /\b(he|she|him|her|hers|his|they|them|their|it|its|this|that|these|those|here|there|one|ones|me|my|mine|us|we|our|i|i'm|i'd|i've|too|either|else|again|so|then|anymore|yet|still|the|another|other)\b/i;
const HARSH = /\b(kill\w*|die[ds]?|dying|dead|murder\w*|suicid\w*|guns?|shoot|shot|steal\w*|stole|drunk|drugs?|naked|sex\w*|pregnan\w*|stupid|idiot\w*|crazy|insane|mad|ugly|fat|hell|damn\w*|shut up|hate[ds]?|blind|deaf|virgin|condoms?|bra|underwear|kiss\w*|lie|lied|lying|liar|cheat\w*|threat\w*|wrong with|fool\w*|abort\w*|rap(e|ed|ist)|prison|arrested|alive|mentally|weapons?|exaggeratw*|blame|chicken?|old are you|alone|date|weigh|who do you think you are|your problem|self-image|terrorist\w*|nazi\w*|divorc\w*|breasts?|toilet|pee|poop|shit\w*|ass|bitch\w*|bastard\w*|whore\w*)\b/i;
// Questions about the learner's own life and views come first: they lead to longer answers than "Do you want sugar?".
const RICH = /^(what|where|which|how|why) .*\byour? (favou?rite|family|job|hobb|day|weekend|summer|work|stud|live|like|prefer|think|do |usually|learn|spend|go to)|^(have you ever|do you (like|enjoy|prefer|think|often|usually|speak|play|study|work|live)|would you (rather|like to)|how (often|long|many)|why do)/i;
const OPENS = /^(do|did|have|are|were|would|can|could|will|what|where|when|why|how|who|which)\b/i;

export function isAnswerable(en) {
  const s = String(en || '').replace(/[’]/g, "'").trim();
  if (!/\?["”]?$/.test(s) || (s.match(/[.?!]/g) || []).length > 1) return false;
  if (!OPENS.test(s) || !ASKS.test(s) || POINTS.test(s) || HARSH.test(s)) return false;
  if (/^(why (don't|didn't|won't|aren't) you|what did you (say|mean)|how (can|could|dare) you|what do you mean|are you (sure|ok|okay|ready|done|alone|serious|kidding)|who are you|what are you)\b/i.test(s)) return false;
  // a capital inside the sentence is a name, unless it is a language, country or similar the learner can still answer about
  if (/\s[A-Z][a-z]+/.test(s.replace(/\s(English|French|German|Spanish|Italian|Japanese|Chinese|Russian|Arabic|Christmas|Sundays?|Saturdays?|Fridays?|Mondays?|Internet|Facebook|Europe|Africa|Asia|America|Australia|Paris|London)\b/g, ' x'))) return false;
  const n = s.split(/\s+/).length;
  return n >= 3 && n <= 16;
}

const cache = new WeakMap();
/** Every usable question of a course by level: [{ t, en, tr, level, url, credit, from }]. Reserved exam sentences never appear. */
export function questionBank(course) {
  const stamp = `${course.vocab.length}:${course.dialogues?.length || 0}`;
  const hit = cache.get(course);
  if (hit?.stamp === stamp) return hit.bank;
  const bank = Object.fromEntries(SPEAK_LEVELS.map(L => [L, []])), seen = new Set();
  const add = (L, q) => { const k = q.en.toLowerCase(); if (!bank[L] || seen.has(k)) return; seen.add(k); bank[L].push({ ...q, level: L }); };
  for (const v of course.vocab) {
    if (!v.sentence || v.reserved || !v.en?.[0] || !isAnswerable(v.en[0])) continue;
    add(v.lvl, { t: v.t, en: v.en[0], tr: v.tr || null, url: audioUrlOf(v), credit: v.audio ? `${v.audio[1]} · ${v.audio[2]}` : null, from: 'sentence' });
  }
  for (const d of course.dialogues || []) for (const [, t, g] of d.lines || []) {
    const { en, tr } = splitGloss(g);
    if (isAnswerable(en)) add(d.level, { t, en, tr, url: null, credit: null, from: 'dialogue' });
  }
  cache.set(course, { stamp, bank });
  return bank;
}

/**
 * n questions for an interview at a level: that level first, then the nearest easier ones, then harder ones. Questions
 * with a native recording come first when the device has no voice for the language, since the learner must hear them.
 */
export function interviewQuestions(course, level, { n = INTERVIEW_SIZE, rnd = Math.random, done = null, needAudio = false } = {}) {
  const bank = questionBank(course), at = Math.max(0, SPEAK_LEVELS.indexOf(level));
  const order = [...SPEAK_LEVELS.slice(0, at + 1).reverse(), ...SPEAK_LEVELS.slice(at + 1)];
  const out = [];
  for (const L of order) {
    const pool = bank[L].map(q => ({ q, k: rnd() + (done?.[q.t] ? 2 : 0) + (RICH.test(q.en) ? 0 : 0.7) + (needAudio && !q.url ? 4 : 0) })).sort((a, b) => a.k - b.k).map(x => x.q);
    out.push(...pool.slice(0, n - out.length));
    if (out.length >= n) break;
  }
  return out;
}

/** What the answer must contain, by level: a sentence's difficulty says nothing about how much there is to say about it. */
export const ANSWER_DEMAND = {
  A1: 'Answer in a short sentence.', A2: 'Answer, then add one detail.', B1: 'Answer, give a reason, and add an example from your life.',
  B2: 'Answer, compare it with how it used to be or could be, and say which you prefer and why.', C1: 'Answer, widen it to people in general, deal with someone who sees it differently, and conclude.',
};
/** Interview prompts: real questions in the language, topped up with English cues from the speaking path where a course has too few. */
export function interview(course, level, o = {}) {
  const { n = INTERVIEW_SIZE, rnd = Math.random } = o;
  const qs = interviewQuestions(course, level, o);
  const cues = SPEAKING_PATH.filter(t => t.level === level).map(t => [rnd(), t]).sort((a, b) => a[0] - b[0]).map(x => ({ t: null, en: x[1].prompt, cue: true, level }));
  return [...qs, ...cues.slice(0, Math.max(0, n - qs.length))];
}

/** A spoken-answer exercise for lessons: the app asks a real question, the learner answers in their own words. */
export function questionExercise(course, level, { rnd = Math.random } = {}) {
  const L = SPEAK_LEVELS[Math.max(0, Math.min(4, Math.round(level) - 1))];
  const q = interviewQuestions(course, L, { n: 1, rnd })[0];
  if (!q) return null;
  return { courseId: course.id, level: SPEAK_LEVELS.indexOf(L) + 1, cardId: null, type: 'question', skill: 'speaking', skill2: 'listening', input: 'speak', speakMode: 'talk',
    prompt: q.t, promptTl: true, sub: `${q.en} ${ANSWER_DEMAND[L]}`, audio: q.t, audioUrl: q.url, autoplay: true, credit: q.credit ? `Native audio: ${q.credit}` : null,
    instruction: `Answer out loud in ${course.name}, in your own words`, answer: [], mode: 'open', seconds: ANSWER_SECONDS[L], connectors: [],
    rubric: L < 'B1' ? ['I understood the question.', 'I answered with more than one word.'] : ['I answered at once, without translating first.', 'I gave a reason or an example.', 'I kept going without switching to English.'] };
}

/** The same talk three times with less time each round (Nation's 4/3/2), scaled to the level. */
export function fluencyRounds(level) {
  const s = TALK_SECONDS[level] || 60;
  return [Math.round(s * 1.5), Math.round(s * 1.1), Math.round(s * 0.75)];
}
export function fluencyTask(level, { rnd = Math.random } = {}) {
  const all = SPEAKING_PATH.filter(t => t.level === level);
  const t = all[Math.floor(rnd() * all.length)];
  return { ...t, rounds: fluencyRounds(level), rubric: speakingRubric(t) };
}

/** Dialogues to act out live, nearest level first. Each turn: what the partner says, and what the learner must get across. */
export function liveDialogues(course, level) {
  const at = SPEAK_LEVELS.indexOf(level);
  const far = L => Math.abs(SPEAK_LEVELS.indexOf(L === 'C2' ? 'C1' : L || 'A1') - at);
  return (course.dialogues || []).filter(d => new Set((d.lines || []).map(l => l[0])).size >= 2).sort((a, b) => far(a.level) - far(b.level));
}
export function dialogueTurns(d, role = 1) {
  const who = [...new Set(d.lines.map(l => l[0]))], me = who[role % who.length];
  return { me, turns: d.lines.map(([sp, t, g]) => ({ mine: sp === me, sp, t, ...splitGloss(g) })) };
}

/** What a learner and a real partner do in a 30-minute session; needs no data beyond the shared tasks. */
export function partnerSession(course, level, { rnd = Math.random } = {}) {
  const tasks = SPEAKING_PATH.filter(t => t.level === level).map(t => [rnd(), t]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  return { level, questions: interviewQuestions(course, level, { n: 8, rnd }), talk: tasks[0], discuss: tasks[1] };
}

/** Native recordings the browser may analyse: bundled files only (Tatoeba's server does not allow other sites to read its audio). */
// bundled recordings are analysed on the device; streamed ones count when their melody has been measured (data/melody/<id>.json)
export const comparable = (course, melody) => course.vocab.filter(v => v.sentence && !v.reserved && v.audio && (!/^https?:/.test(audioUrlOf(v)) || melody?.m?.[v.audio[0]]));

/** Seconds the learner has spoken aloud in recorded activities since a time. */
export const spokenSeconds = (log, courseId, since = 0) => (log || []).reduce((a, x) => a + (x.type === 'timed' && x.c === courseId && x.t >= since ? x.dur || 0 : 0), 0);
