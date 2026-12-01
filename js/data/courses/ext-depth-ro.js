import { V } from './_make.js';

// Romanian B2 → C1 depth: reported speech, the gerund, connectors, argument structure, hedging (including the
// presumptive) and polite disagreement, with a C1 opinion text. Authored for LanguageForge (original examples);
// awaiting native-speaker review.
export const EXT_DEPTH_RO = {
  ro: {
    units: [
      { n: 24, level: 'B2', title: 'A spus că…: reported speech', goal: 'Report what people said and asked.', can: ['Use că after a spune, a explica', 'Report yes/no questions with dacă'] },
      { n: 25, level: 'B2', title: 'Citind, mergând: the gerund', goal: 'Say “while doing” and “by doing”.', can: ['Form the gerund in -ând / -ind', 'Use it for time, manner and cause'] },
      { n: 26, level: 'B2', title: 'Deși, ca să, în ciuda: connectors', goal: 'Link ideas: concession, purpose and result.', can: ['Use deși … totuși', 'Use ca să for purpose and astfel încât for result', 'Use în ciuda + genitive'] },
      { n: 27, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use pe de o parte … pe de altă parte', 'Use în opinia mea, prin urmare, în concluzie'] },
      { n: 28, level: 'C1', title: 'Probabil, se pare, o fi: hedging', goal: 'Express degrees of certainty.', can: ['Use probabil, se pare că, s-ar putea să', 'Recognise the presumptive: o fi acasă'] },
      { n: 29, level: 'C1', title: 'Permiteți-mi să nu fiu de acord: disagreeing', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with într-adevăr … însă', 'Disagree politely and return to the point'] },
    ],
    vocab: [
      V('a explica', 'to explain', 'v', 'academic', 24), V('a afirma', 'to state; to claim', 'v', 'academic', 24), V('știre', 'piece of news', 'n', 'academic', 24),
      V('citind', 'reading (gerund)', 'v', 'grammar', 25), V('mergând', 'walking; going (gerund)', 'v', 'grammar', 25), V('știind', 'knowing (gerund)', 'v', 'grammar', 25),
      V('ca să', 'so that; in order to', 'conj', 'academic', 26), V('astfel încât', 'so that (result)', 'conj', 'academic', 26), V('în ciuda', 'despite', 'prep', 'academic', 26),
      V('pe de o parte', 'on the one hand', 'phrase', 'academic', 27), V('pe de altă parte', 'on the other hand', 'phrase', 'academic', 27), V('în concluzie', 'in conclusion', 'phrase', 'academic', 27), V('argument', 'argument', 'n', 'academic', 27),
      V('probabil', 'probably', 'adv', 'academic', 28), V('se pare că', 'it seems that', 'phrase', 'academic', 28), V('s-ar putea să', 'it may be that', 'phrase', 'academic', 28), V('se crede că', 'it is believed that', 'phrase', 'academic', 28),
      V('într-adevăr', 'indeed; admittedly', 'adv', 'academic', 29), V('însă', 'however; but', 'conj', 'academic', 29), V('obiecție', 'objection', 'n', 'academic', 29),
    ],
    grammar: [
      { id: 'ro-depth-reported', u: 24, level: 'B2', title: 'Reported speech with că and dacă', summary: 'Mi-a spus că va veni mâine (he told me he would come tomorrow); M-a întrebat dacă vorbesc românește (she asked me whether I speak Romanian).',
        body: ['**că** introduces reported statements: *Mi-a spus că …*, *A explicat că …*.', '**No tense shift**: Romanian keeps the tense of the original words: “I will come” → *A spus că va veni*.', '**Yes/no questions** take *dacă*; question words stay: *Nu știu unde locuiește*. Reported commands use *să* + subjunctive: *Mi-a zis să aștept* (he told me to wait).'],
        examples: [['Mi-a spus că va veni mâine.', 'He told me that he would come tomorrow.'], ['M-a întrebat dacă vorbesc românește.', 'She asked me whether I speak Romanian.'], ['Mi-a zis să aștept.', 'He told me to wait.']],
        drills: [{ p: 'He said that…: A spus ___ …', a: ['că'] }, { p: 'whether: ___', a: ['dacă'] }],
        mistakes: [{ wrong: 'M-a întrebat că vorbesc românește.', right: 'M-a întrebat dacă vorbesc românește.', why: 'Reported yes/no questions use dacă, not că.' }] },
      { id: 'ro-depth-gerund', u: 25, level: 'B2', title: 'The gerund: citind, mergând', summary: 'Mergând spre casă, am cumpărat pâine (while walking home I bought bread); Citind mult, înveți repede (by reading a lot, you learn fast).',
        body: ['**Form**: *-ând* for most verbs (*a merge → mergând*, *a lucra → lucrând*), *-ind* after *i* and for *-i* verbs (*a citi → citind*, *a ști → știind*).', '**Meaning**: time (“while”), manner (“by”) or cause (“since”): *Știind asta, n-am mai insistat* (knowing this, I didn’t insist).', '**Same subject** as the main verb is the normal pattern.'],
        examples: [['Mergând spre casă, am cumpărat pâine.', 'While walking home, I bought bread.'], ['Citind mult, înveți repede.', 'By reading a lot, you learn fast.']],
        drills: [{ p: 'a citi → (gerund) ___', a: ['citind'] }, { p: 'a merge → (gerund) ___', a: ['mergând', 'mergand'] }] },
      { id: 'ro-depth-connectors', u: 26, level: 'B2', title: 'Concession, purpose and result', summary: 'Deși ploua, am ieșit la plimbare (although it was raining, we went for a walk); ca să (so that); în ciuda ploii (despite the rain).',
        body: ['**Although**: *deși …, (totuși) …*.', '**Purpose**: *ca să* + subjunctive: *Am plecat devreme ca să nu întârzii*; **result**: *astfel încât* (so that, with the result that).', '**Despite**: *în ciuda* + genitive: *în ciuda ploii*; also *cu toate că* (although).'],
        examples: [['Deși ploua, am ieșit la plimbare.', 'Although it was raining, we went for a walk.'], ['Am plecat devreme ca să nu întârzii.', 'I left early so as not to be late.'], ['În ciuda ploii, meciul a avut loc.', 'Despite the rain, the match took place.']],
        drills: [{ p: 'although: ___', a: ['deși', 'desi', 'cu toate că'] }, { p: 'so that (purpose): ___ să', a: ['ca'] }, { p: 'despite: în ___', a: ['ciuda'] }],
        mistakes: [{ wrong: 'În ciuda ploaia, meciul a avut loc.', right: 'În ciuda ploii, meciul a avut loc.', why: 'În ciuda takes the genitive: ploii.' }] },
      { id: 'ro-depth-argument', u: 27, level: 'C1', title: 'Structuring an argument', summary: 'În primul rând, în al doilea rând; pe de o parte … pe de altă parte; în opinia mea; prin urmare; în concluzie.',
        body: ['**Ordering**: *în primul rând, în al doilea rând, în plus* (besides), *în cele din urmă* (finally).', '**Balancing**: *pe de o parte …, pe de altă parte …*.', '**Positioning**: *în opinia mea* (in my view), *de exemplu*, *prin urmare* (therefore), *în concluzie* (in conclusion).'],
        examples: [['Pe de o parte, orașul mare oferă locuri de muncă, pe de altă parte, viața acolo e scumpă.', 'On the one hand the big city offers jobs; on the other, life there is expensive.'], ['În opinia mea, educația este cel mai important lucru.', 'In my view, education is the most important thing.']],
        drills: [{ p: 'therefore: prin ___', a: ['urmare'] }, { p: 'in conclusion: în ___', a: ['concluzie'] }] },
      { id: 'ro-depth-hedging', u: 28, level: 'C1', title: 'Hedging and the presumptive', summary: 'Probabil (probably), se pare că (it seems that), s-ar putea să (it may be that); O fi acasă (he may be at home).',
        body: ['**Probability**: *sigur* (surely), *probabil* (probably), *poate* (perhaps), *s-ar putea să* + subjunctive (it may be that).', '**Seeming and distance**: *se pare că …*, *se crede că …*, *potrivit estimărilor* (according to estimates).', '**The presumptive** expresses a guess: *o fi* + infinitive or participle: *O fi acasă* (he may be at home), *O fi plecat deja* (she may have left already). It is common in speech.'],
        examples: [['Se pare că ședința va fi amânată.', 'It seems the meeting will be postponed.'], ['S-ar putea să plouă diseară.', 'It might rain this evening.'], ['O fi plecat deja.', 'She may have left already.']],
        drills: [{ p: 'probably: ___', a: ['probabil'] }, { p: 'it seems that: se ___ că', a: ['pare'] }] },
      { id: 'ro-depth-disagree', u: 29, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Într-adevăr, e scump, însă merită (admittedly it’s expensive, but it’s worth it); Permiteți-mi să nu fiu de acord (allow me to disagree).',
        body: ['**Concede, then counter**: *Într-adevăr …, însă …*, *Aveți dreptate, dar …* (you are right, but …).', '**Disagree politely**: *Permiteți-mi să nu fiu de acord*, *Eu văd lucrurile puțin altfel* (I see things a little differently).', '**Steer the discussion**: *Să revenim la subiect* (let’s get back to the point).'],
        examples: [['Într-adevăr, e scump, însă merită.', 'Admittedly it’s expensive, but it’s worth it.'], ['Permiteți-mi să nu fiu de acord cu dumneavoastră.', 'Allow me to disagree with you.']],
        drills: [{ p: 'indeed, admittedly: ___', a: ['într-adevăr', 'intr-adevar'] }, { p: 'however: ___', a: ['însă', 'insa'] }] },
    ],
    texts: [
      { title: 'Învățământul online: o opinie', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Pe de o parte, învățământul online le-a oferit elevilor de la sate acces la educație, pe de altă parte, nu orice casă are o conexiune bună la internet.', 'On the one hand, online teaching gave pupils in villages access to education; on the other, not every home has a good internet connection.'], ['Deși se pot învăța multe din videoclipuri, nimic nu îl poate înlocui pe profesor.', 'Although much can be learned from videos, nothing can replace the teacher.'], ['Prin urmare, în opinia mea, cel mai bine este să le combinăm pe amândouă.', 'Therefore, in my view, it is best to combine the two.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine the two', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
