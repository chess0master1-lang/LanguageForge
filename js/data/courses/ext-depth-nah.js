import { depthBlock } from './_depth.js';

// Central Nahuatl (traditional spelling) B2 → C1 depth: linking ideas, stating a view, hedging with quil and ahço, and
// disagreeing. Written conservatively with well-attested particles; village usage varies. Original examples authored
// for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_NAH = depthBlock('nah', 16, {
  conn: { label: 'auh, yeica, inic', title: 'auh, yeica, inic: linking ideas', can: ['Use auh (and, but) to join and contrast', 'Use yeica for “because”', 'Use inic for “so that” and ic for “thus”'],
    words: [['auh', 'and; but (joins and contrasts clauses)', 'conj'], ['yeica', 'because', 'conj'], ['inic', 'so that; in order to', 'conj']],
    summary: 'Quiyahuiaya, auh otiyahqueh (it was raining, but we went); Nimehua ihciuhca inic niquittaz nonan (I get up early so that I will see my mother).',
    body: ['**Contrast**: *auh* opens the next clause (“and”, “but”): *Quiyahuiaya, auh otiyahqueh*.', '**Cause**: *yeica* (because).', '**Purpose**: *inic* + future: *inic niquittaz* (so that I will see him / her); *ic* (thus, therefore).'],
    ex: [['Quiyahuiaya, auh otiyahqueh.', 'It was raining, but we went.'], ['Nimehua ihciuhca inic niquittaz nonan.', 'I get up early so that I will see my mother.']],
    drills: [['so that: ___', ['inic']], ['and, but: ___', ['auh']]] },
  arg: { title: 'Stating a view', can: ['Say what you think with nicnemilia ca …', 'Order points with achtopa (first)'],
    words: [['nicnemilia', 'I consider; I think', 'v'], ['achtopa', 'first', 'adv']],
    summary: 'Achtopa … (first …); Nehhuatl nicnemilia ca … (I think that …).',
    body: ['**Ordering**: *achtopa* (first), then *auh* for each new point.', '**Positioning**: *Nehhuatl nicnemilia ca …* (I think that …).', '**Concluding**: *ic* (thus) introduces your conclusion.'],
    ex: [['Nehhuatl nicnemilia ca in tlamachtiliztli cenca monequi.', 'I think that teaching is very much needed.']],
    drills: [['first: ___', ['achtopa']], ['I think: ___ ca', ['nicnemilia']]] },
  hedge: { label: 'quil, ahço', title: 'quil, ahço: hearsay and doubt', can: ['Report hearsay with quil', 'Express “perhaps” with ahço'],
    words: [['quil', 'reportedly; they say', 'part'], ['ahço', 'perhaps', 'adv']],
    summary: 'Quil cenca mocuiltonoa (reportedly he is very rich); Ahço ompa ca (perhaps he is there).',
    body: ['**Hearsay**: *quil* (reportedly, they say) at the start of the sentence.', '**Possibility**: *ahço* (perhaps).', '**Certainty**: *ca* opens a firm statement.'],
    ex: [['Quil cenca mocuiltonoa.', 'Reportedly he is very rich.'], ['Ahço ompa ca.', 'Perhaps he is there.']],
    drills: [['reportedly: ___', ['quil']], ['perhaps: ___', ['ahço', 'ahzo', 'azo']]] },
  dis: { label: 'Melahuac … auh', title: 'Melahuac … auh: disagreeing', can: ['Concede with melahuac (it is true)', 'Disagree with amo nicnemilia ca yuhqui'],
    words: [['melahuac', 'true; truly', 'adj']],
    summary: 'Melahuac, auh … (true, but …); Amo nicnemilia ca yuhqui (I don’t think it is so).',
    body: ['**Concede, then counter**: *Melahuac, auh …*.', '**Disagree politely**: *Amo nicnemilia ca yuhqui* (I don’t think it is so).', '**Keep it courteous**: Nahuatl speech values respect; reverential forms soften disagreement.'],
    ex: [['Melahuac, auh amo nicnemilia ca yuhqui.', 'That is true, but I don’t think it is so.']],
    drills: [['true: ___', ['melahuac']], ['so, like that: ___', ['yuhqui']]] },
});
