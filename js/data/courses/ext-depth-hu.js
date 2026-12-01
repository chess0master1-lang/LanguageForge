import { V } from './_make.js';

// Hungarian B2 → C1 depth: reported speech (azt mondta, hogy; -e), connectors, argument structure, hedging and hearsay
// (állítólag), polite disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting
// native-speaker review.
export const EXT_DEPTH_HU = {
  hu: {
    units: [
      { n: 23, level: 'B2', title: 'Azt mondta, hogy…: reported speech', goal: 'Report statements, questions and requests.', can: ['Use azt mondta, hogy', 'Report yes/no questions with -e', 'Report requests with the subjunctive'] },
      { n: 24, level: 'B2', title: 'Bár, ellenére, hogy ne: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use bár and + ellenére', 'Use hogy + subjunctive for purpose', 'Use ezért, ezzel szemben, ráadásul'] },
      { n: 25, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use egyrészt … másrészt', 'Use véleményem szerint, tehát, összefoglalva'] },
      { n: 26, level: 'C1', title: 'Valószínűleg, állítólag, úgy tűnik: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use valószínűleg, talán', 'Use állítólag and úgy tűnik, hogy'] },
      { n: 27, level: 'C1', title: 'Igaz, hogy … de: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with igaz, hogy … de', 'Disagree with nem egészen értek egyet'] },
    ],
    vocab: [
      V('megkérdez', 'to ask', 'v', 'essentials', 23), V('elmagyaráz', 'to explain', 'v', 'academic', 23), V('hír', 'news; piece of news', 'n', 'academic', 23),
      V('ellenére', 'despite', 'postp', 'academic', 24), V('ezzel szemben', 'in contrast', 'phrase', 'academic', 24), V('ráadásul', 'moreover; what’s more', 'adv', 'academic', 24),
      V('egyrészt', 'on the one hand', 'adv', 'academic', 25), V('másrészt', 'on the other hand', 'adv', 'academic', 25), V('véleményem szerint', 'in my opinion', 'phrase', 'academic', 25), V('összefoglalva', 'to sum up', 'adv', 'academic', 25),
      V('valószínűleg', 'probably', 'adv', 'academic', 26), V('állítólag', 'reportedly; allegedly', 'adv', 'academic', 26), V('úgy tűnik', 'it seems', 'phrase', 'academic', 26),
      V('egyetért', 'to agree', 'v', 'academic', 27), V('ellenvetés', 'objection', 'n', 'academic', 27),
    ],
    grammar: [
      { id: 'hu-depth-reported', u: 23, level: 'B2', title: 'Reported speech: azt mondta, hogy; -e; subjunctive', summary: 'Azt mondta, hogy holnap jön (he said he would come tomorrow); Megkérdezte, hogy beszélek-e magyarul (she asked whether I speak Hungarian).',
        body: ['**Statements**: *azt mondta, hogy …*; the tense stays as in the original words: “I’ll come” → *Azt mondta, hogy jön*.', '**Yes/no questions** add *-e* to the verb: *Megkérdezte, hogy beszélek-e magyarul*; question words stay: *Nem tudom, hol lakik*.', '**Requests** take the subjunctive: *Azt mondta, hogy várjak* (he told me to wait).'],
        examples: [['Azt mondta, hogy holnap jön.', 'He said that he would come tomorrow.'], ['Megkérdezte, hogy beszélek-e magyarul.', 'She asked whether I speak Hungarian.'], ['Azt mondta, hogy várjak.', 'He told me to wait.']],
        drills: [{ p: 'whether I speak: beszélek-___', a: ['e'] }, { p: 'He said that…: Azt mondta, ___ …', a: ['hogy'] }],
        mistakes: [{ wrong: 'Megkérdezte, hogy beszélek magyarul.', right: 'Megkérdezte, hogy beszélek-e magyarul.', why: 'Reported yes/no questions need -e on the verb.' }] },
      { id: 'hu-depth-connectors', u: 24, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Bár esett az eső, elmentünk sétálni (although it was raining, we went for a walk); Az eső ellenére megtartották a meccset (despite the rain they held the match).',
        body: ['**Although**: *bár / habár / annak ellenére, hogy …*; **despite**: noun + *ellenére* (*az eső ellenére*).', '**Purpose**: *hogy* + subjunctive: *Korán kelek, hogy ne késsek el*.', '**Linking**: *ezért* (that is why), *ezzel szemben* (in contrast), *ráadásul* (moreover).'],
        examples: [['Bár esett az eső, elmentünk sétálni.', 'Although it was raining, we went for a walk.'], ['Az eső ellenére megtartották a meccset.', 'Despite the rain, they held the match.'], ['Korán kelek, hogy ne késsek el.', 'I get up early so as not to be late.']],
        drills: [{ p: 'although: ___', a: ['bár', 'habár'] }, { p: 'despite the rain: az eső ___', a: ['ellenére'] }] },
      { id: 'hu-depth-argument', u: 25, level: 'C1', title: 'Structuring an argument', summary: 'Először is, másodszor; egyrészt … másrészt; véleményem szerint; tehát; összefoglalva.',
        body: ['**Ordering**: *először is, másodszor, ráadásul, végül* (finally).', '**Balancing**: *egyrészt …, másrészt …*.', '**Positioning**: *véleményem szerint* (in my opinion), *például*, *tehát* (so), *összefoglalva* (to sum up).'],
        examples: [['Egyrészt a nagyváros munkát kínál, másrészt drága ott az élet.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Véleményem szerint az oktatás a legfontosabb.', 'In my opinion, education matters most.']],
        drills: [{ p: 'on the other hand: ___', a: ['másrészt'] }, { p: 'to sum up: ___', a: ['összefoglalva'] }] },
      { id: 'hu-depth-hedging', u: 26, level: 'C1', title: 'Hedging and hearsay', summary: 'Valószínűleg (probably), talán (perhaps); Állítólag nagyon gazdag (he is reportedly very rich); Úgy tűnik, hogy … (it seems that …).',
        body: ['**Probability**: *biztosan* (surely), *valószínűleg* (probably), *talán* (perhaps), *aligha* (hardly).', '**Hearsay**: *állítólag* (reportedly, allegedly), *azt mondják, hogy …* (they say that …).', '**Formal distance**: *úgy tűnik, hogy …*, *úgy tartják, hogy …* (it is held that).'],
        examples: [['Úgy tűnik, hogy elhalasztják az értekezletet.', 'It seems they will postpone the meeting.'], ['Állítólag nagyon gazdag.', 'He is reportedly very rich.']],
        drills: [{ p: 'probably: ___', a: ['valószínűleg'] }, { p: 'reportedly: ___', a: ['állítólag'] }] },
      { id: 'hu-depth-disagree', u: 27, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Igaz, hogy drága, de megéri (it’s true it’s expensive, but it’s worth it); Nem egészen értek egyet önnel (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *Igaz, hogy …, de …*, *Ebben igaza van, viszont …* (you are right in that, but …).', '**Disagree politely**: *Nem egészen értek egyet*, *Én ezt kicsit másképp látom*.', '**Steer the discussion**: *Térjünk vissza a lényegre* (let’s get back to the point).'],
        examples: [['Igaz, hogy drága, de megéri.', 'It’s true it’s expensive, but it’s worth it.'], ['Nem egészen értek egyet önnel.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'I agree: egyet___', a: ['értek'] }, { p: 'it’s true that: ___, hogy', a: ['igaz'] }] },
    ],
    texts: [
      { title: 'Távoktatás: egy vélemény', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Egyrészt a távoktatás új lehetőségeket adott a falusi diákoknak, másrészt nem minden otthonban van jó internet.', 'On the one hand, distance teaching gave village pupils new opportunities; on the other, not every home has good internet.'], ['Bár a videókból sokat lehet tanulni, a tanárt semmi sem pótolja.', 'Although you can learn a lot from videos, nothing replaces the teacher.'], ['Véleményem szerint tehát a kettőt érdemes ötvözni.', 'In my opinion, then, it is worth combining the two.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine the two', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
