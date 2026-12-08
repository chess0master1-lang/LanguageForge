import { V } from './_make.js';

// Builder for B1–C2 depth blocks produced by the curriculum factory (scripts/curriculum/factory.mjs): model-assisted
// authoring from the course's own licensed corpora, passed through the attestation gate (scripts/curriculum/attest.mjs),
// which checks every target-language string against the corpora before the block is installed. Each section is one
// unit: its words, a grammar topic with explanation, examples and drills, and a dialogue, reading text, writing task
// or role-play. The block is marked model-assisted and awaits native-speaker review like all authored content.
//
// section: { level, title, goal, can: [..], cat?, words: [[t, gloss, pos, tr?]],
//            grammar: { title, summary, body: [..], ex: [[t, gloss]], drills: [[prompt, [answers]]], mistake?: [wrong, right, why] },
//            dialogue?: { title, lines: [[speaker, t, gloss]], qs: [{ q, a: [..] }] },
//            text?: { title, kind?, paras: [[t, gloss]], qs: [{ q, a }] },
//            writing?: { prompt, sub, use: [..], model: [t, note] },
//            scenario?: { title, setting, turns: [{ bot: [t, g], kw: [[..]], model: [t, g] }] },
//            situations?: [{ prompt, criteria: [..], model: [t, gloss], evidence: [t, gloss] }] }
// A register unit's situations become register situation tasks (js/data/culture.js): the last is held back for the level
// examination (`reserved`, never shown in a lesson), the others are practised in the Writing lesson.
const CREDIT = { source: 'LanguageForge, model-assisted; quotes sentences from Tatoeba (CC BY 2.0 FR) and FLORES-200 (CC BY-SA 4.0)', license: 'CC BY-SA 4.0' };
export function advBlock(lang, first, sections, { cat = 'academic' } = {}) {
  const units = [], vocab = [], grammar = [], dialogues = [], texts = [], writing = [], scenarios = [];
  sections.forEach((s, i) => {
    const n = first + i;
    units.push({ n, level: s.level, title: s.title, goal: s.goal, can: s.can, authoring: 'model-assisted' });
    for (const [t, g, pos, tr] of s.words || []) vocab.push(V(t, g, pos || 'phrase', s.cat || cat, n, tr ? { tr } : undefined));
    if (s.grammar) {
      const g = s.grammar;
      const gr = { id: `${lang}-adv-${n}`, u: n, level: s.level, title: g.title, summary: g.summary, body: g.body, examples: g.ex || [], drills: (g.drills || []).map(([p, a]) => ({ p, a })) };
      if (g.mistake) gr.mistakes = [{ wrong: g.mistake[0], right: g.mistake[1], why: g.mistake[2] }];
      grammar.push(gr);
    }
    if (s.dialogue) dialogues.push({ level: s.level, u: n, title: s.dialogue.title, ...CREDIT, lines: s.dialogue.lines, qs: s.dialogue.qs || [] });
    if (s.text) texts.push({ title: s.text.title, level: s.level, u: n, kind: s.text.kind || 'Article', ...CREDIT, paras: s.text.paras, qs: s.text.qs || [] });
    if (s.writing) writing.push({ id: `${lang}-adv-${n}-w`, level: s.level, u: n, ...s.writing });
    (s.situations || []).forEach((t, k, all) => {
      const held = k === all.length - 1;
      writing.push({ id: `${lang}-adv-${n}-s${k + 1}`, level: s.level, u: held ? -1 : n, reserved: held || undefined, culture: 'register',
        prompt: t.prompt, sub: t.criteria.join(' · '), use: [], model: t.model, criteria: t.criteria,
        explain: `Taught in “${s.title}”: ${t.evidence[0]} (${t.evidence[1]})` });
    });
    if (s.scenario) scenarios.push({ level: s.level, u: n, goal: s.goal, ...s.scenario });
  });
  const out = { units, vocab, grammar, dialogues, texts, sources: [{ title: `B1–C2 depth block (model-assisted, corpus-attested; ${sections.length} units)`, use: 'Authored for LanguageForge from the course’s licensed corpora; every target-language string checked against them; awaiting native-speaker review' }] };
  if (writing.length) out.writing = writing;
  if (scenarios.length) out.scenarios = scenarios;
  return { [lang]: out };
}
