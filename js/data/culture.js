// Culture and register units (docs/BACKLOG.md §0) from data/culture-units/<id>.json, which only
// scripts/curriculum/culture_attest.mjs writes: every point quotes licensed Wikivoyage text (CC BY-SA 4.0) and every
// target-language phrase is attested. Each unit gives instruction (the points, with their quotes), practice
// (understanding checks, the phrases as words to learn, situation tasks in the Writing lesson) and an independent
// assessment item (the last situation task, held back: `reserved`, never shown in a lesson, drawn by the level exam).

const shuffle = (a, rnd) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const LV = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };

export function cultureUnits(data, base) {
  const units = [], grammar = [], vocab = [], writing = [];
  (data?.units || []).forEach((c, i) => {
    const n = base + i + 1, label = c.kind === 'register' ? 'Register' : 'Culture';
    units.push({ n, level: c.level, section: c.level, part: label, k: i + 1, corpus: true, generated: true, authoring: 'model-assisted',
      title: `${label} ${c.level} · ${c.title}`,
      goal: c.kind === 'register' ? 'Choose the right level of formality for the person and the situation.' : 'Understand what is expected and act appropriately.',
      can: c.kind === 'register' ? ['Tell formal from informal address', 'Choose the form that fits the situation', 'Switch register when the situation changes'] : ['Explain a custom and why it matters', 'Recognise what would cause offence', 'Act appropriately in the situation'] });
    grammar.push({ id: `${data.id}-cult-${i + 1}`, u: n, level: c.level, intro: true, culture: true, title: `${label}: ${c.title}`,
      summary: `${c.points.length} points from Wikivoyage (${data.license}); model-assisted, awaiting native-speaker review.`,
      body: [...c.points.map(p => `${p.text} — Source: “${p.quote}”`), 'Customs vary by region, generation and situation; these notes describe common expectations, not rules for everyone.'],
      checks: c.checks || [] });
    (c.phrases || []).forEach(([t, en, note], k) => vocab.push({ id: `cult${i + 1}-${k}`, t, g: en + (note ? ` (${note})` : ''), pos: 'phrase', cat: c.kind, lvl: c.level, u: n }));
    (c.tasks || []).forEach((t, k) => {
      const held = k === c.tasks.length - 1;
      writing.push({ id: `${data.id}-cult-${i + 1}-t${k + 1}`, level: c.level, u: held ? -1 : n, reserved: held || undefined, culture: c.kind,
        prompt: t.prompt, sub: t.criteria.join(' · '), use: [], model: t.model || null, criteria: t.criteria, quote: t.quote });
    });
  });
  return { units, grammar, vocab, writing };
}

/** Understanding checks for a culture/register explanation (choice items; the quote is shown as the explanation). */
export function cultureChecks(course, g, rnd = Math.random) {
  return (g.checks || []).map((c, i) => ({
    courseId: course.id, type: 'choose', skill: 'culture', level: LV[g.level] || 1, input: 'choice', prompt: c.q, promptTl: false,
    instruction: g.title, choices: shuffle(c.choices, rnd), choicesTl: false, answer: [c.answer], mode: 'gloss', cardId: null,
    explain: `Source: “${c.quote}”`, grammarId: g.id, check: `${g.id}#${i}`,
  }));
}

/** Held-back situation tasks for a level: the culture/register part of that level's examination (self-scored against
 *  the criteria, with the source quoted afterwards; production, not multiple choice). */
export function heldBackSituations(course, level) {
  return (course.writing || []).filter(w => w.reserved && w.culture && w.level === level);
}
