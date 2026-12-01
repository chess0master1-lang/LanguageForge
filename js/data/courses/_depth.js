import { V } from './_make.js';

// Builder for the standard B2 → C1 "depth" block: connectors (B2), argument structure (C1), hedging (C1) and polite
// disagreement (C1), plus a C1 opinion text. Each language supplies its own words, explanations and original examples;
// this only fills in the shared structure (unit goals, grammar ids, vocab category). Optional `pre` sections (for
// example reported speech) come first. All content is authored for LanguageForge and awaits native-speaker review.
//
// section: { label, level?, title?, goal?, can: [..], words: [[word, gloss, pos, tr?]], summary, body: [..],
//            ex: [[target, gloss]], drills: [[prompt, [answers]]], mistake?: [wrong, right, why] }
const STD = [
  ['connectors', 'B2', l => `${l}: connectors`, 'Link ideas: concession, purpose and contrast.', 'Concession, purpose and contrast'],
  ['argument', 'C1', () => 'Argument and essay structure', 'Structure an argument in speech and writing.', 'Structuring an argument'],
  ['hedging', 'C1', l => `${l}: hedging`, 'Express degrees of certainty and report hearsay.', 'Hedging and degrees of certainty'],
  ['disagree', 'C1', l => `${l}: disagreeing politely`, 'Concede a point, disagree and steer a discussion.', 'Conceding and disagreeing politely'],
];

export function depthBlock(lang, first, { pre = [], conn, arg, hedge, dis, text }) {
  const secs = [
    ...pre.map(s => ({ ...s, key: s.key })),
    ...[conn, arg, hedge, dis].map((s, i) => s && { ...s, key: STD[i][0], level: s.level || STD[i][1], title: s.title || STD[i][2](s.label), goal: s.goal || STD[i][3], gtitle: s.gtitle || STD[i][4] }),
  ].filter(Boolean);
  const units = [], vocab = [], grammar = [];
  secs.forEach((s, i) => {
    const n = first + i;
    units.push({ n, level: s.level, title: s.title, goal: s.goal, can: s.can });
    for (const [w, g, pos, tr] of s.words || []) vocab.push(V(w, g, pos, 'academic', n, tr ? { tr } : undefined));
    const gr = { id: `${lang}-depth-${s.key}`, u: n, level: s.level, title: s.gtitle || s.title, summary: s.summary, body: s.body,
      examples: s.ex, drills: (s.drills || []).map(([p, a]) => ({ p, a })) };
    if (s.mistake) gr.mistakes = [{ wrong: s.mistake[0], right: s.mistake[1], why: s.mistake[2] }];
    grammar.push(gr);
  });
  const texts = text ? [{ title: text.title, level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
    paras: text.paras, qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combine the two', 'combining both', 'both', 'a mix'] }] }] : [];
  return { [lang]: { units, vocab, grammar, texts } };
}
