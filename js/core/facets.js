// What the learner can do with one word, kept apart: knowing a word on the page says little about hearing or saying it.
// Stored on the word's card as f = { read: [answers, strength 0–1], … }. The review schedule (fsrs.js) stays one per word;
// these strengths decide which kind of exercise a review uses.
export const FACETS = { read: 'Reading', recall: 'Recall', spell: 'Spelling', hear: 'Listening', say: 'Saying' };
const OF_TYPE = { choose: 'read', recognize: 'read', hear: 'hear', listen: 'hear', dictation: 'hear', recall: 'recall', cloze: 'recall', sayit: 'say' };
const EXERCISE = { recognize: 'read', recall: 'recall', cloze: 'recall', listen: 'hear', say: 'say' };

/** The abilities one answer is evidence for, as { facet: outcome 0–1 }. */
export function facetEvidence(ex, result) {
  const f = OF_TYPE[ex.type]; if (!f) return {};
  const v = result.verdict, known = v === 'correct' || v === 'accent' || v === 'close';
  const out = { [f]: known ? (result.hinted ? 0.5 : ex.input === 'choice' ? 0.8 : 1) : 0 };   // a choice can be a guess
  if (ex.input === 'text' && ex.mode === 'target' && known) out.spell = v === 'correct' ? (result.hinted ? 0.5 : 1) : 0;
  return out;
}

export function updateFacets(f = {}, evidence) {
  const next = { ...f };
  for (const [k, o] of Object.entries(evidence)) {
    const [n, s] = next[k] || [0, 0.5];
    next[k] = [n + 1, Math.round((s + (o - s) * Math.max(0.35, 1 / (n + 1.5))) * 100) / 100];
  }
  return next;
}

/** Pick one of the possible exercise types, the weakest and the never-tested abilities most often. */
export function pickType(types, f, rnd = Math.random) {
  const w = types.map(t => { const [n, s] = f?.[EXERCISE[t]] || [0, 0.4]; return 0.25 + (1 - s) * (n ? 2 : 1.6); });
  let r = rnd() * w.reduce((a, b) => a + b, 0);
  return types[Math.max(0, w.findIndex(x => (r -= x) < 0))];
}
