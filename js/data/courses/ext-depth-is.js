import { V } from './_make.js';

// Icelandic B2 → C1 depth: connectors (þótt + subjunctive), argument structure, hedging and hearsay (víst, talið er),
// polite disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_IS = {
  is: {
    units: [
      { n: 24, level: 'B2', title: 'Þótt, þrátt fyrir, til þess að: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use þótt + subjunctive and þrátt fyrir', 'Use til þess að for purpose', 'Use þess vegna, hins vegar, auk þess'] },
      { n: 25, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use annars vegar … hins vegar', 'Use að mínu mati, því, í stuttu máli'] },
      { n: 26, level: 'C1', title: 'Líklega, víst, talið er: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use líklega, sennilega', 'Use víst and talið er að + subjunctive'] },
      { n: 27, level: 'C1', title: 'Að vísu … en: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with að vísu … en', 'Disagree with ég er ekki alveg sammála'] },
    ],
    vocab: [
      V('þótt', 'although (+ subjunctive)', 'conj', 'academic', 24), V('þrátt fyrir', 'despite', 'prep', 'academic', 24), V('auk þess', 'besides; moreover', 'phrase', 'academic', 24),
      V('annars vegar', 'on the one hand', 'phrase', 'academic', 25), V('að mínu mati', 'in my opinion', 'phrase', 'academic', 25), V('í stuttu máli', 'in short', 'phrase', 'academic', 25),
      V('líklega', 'probably', 'adv', 'academic', 26), V('sennilega', 'probably', 'adv', 'academic', 26), V('víst', 'apparently; reportedly', 'adv', 'academic', 26),
      V('að vísu', 'admittedly', 'phrase', 'academic', 27), V('sammála', 'in agreement', 'adj', 'academic', 27), V('mótbára', 'objection', 'n', 'academic', 27),
    ],
    grammar: [
      { id: 'is-depth-connectors', u: 24, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Þótt það rigndi fórum við í göngutúr (although it rained, we went for a walk); Þrátt fyrir rigninguna fór leikurinn fram (despite the rain the match took place).',
        body: ['**Although**: *þótt / þó að* + subjunctive: *Þótt hann sé ríkur …* (although he is rich …); **despite**: *þrátt fyrir* + accusative.', '**Purpose**: *til þess að* + infinitive: *Ég vakna snemma til þess að verða ekki of seinn*.', '**Linking**: *þess vegna* (that is why), *hins vegar* (on the other hand), *auk þess* (moreover).'],
        examples: [['Þótt það rigndi fórum við í göngutúr.', 'Although it was raining, we went for a walk.'], ['Þrátt fyrir rigninguna fór leikurinn fram.', 'Despite the rain, the match took place.'], ['Ég vakna snemma til þess að verða ekki of seinn.', 'I wake up early so as not to be late.']],
        drills: [{ p: 'although: ___', a: ['þótt', 'þó að'] }, { p: 'despite: þrátt ___', a: ['fyrir'] }],
        mistakes: [{ wrong: 'Þótt hann er ríkur …', right: 'Þótt hann sé ríkur …', why: 'þótt takes the subjunctive: sé.' }] },
      { id: 'is-depth-argument', u: 25, level: 'C1', title: 'Structuring an argument', summary: 'Í fyrsta lagi, í öðru lagi; annars vegar … hins vegar; að mínu mati; því; í stuttu máli.',
        body: ['**Ordering**: *í fyrsta lagi, í öðru lagi, auk þess, að lokum* (finally).', '**Balancing**: *annars vegar …, hins vegar …*.', '**Positioning**: *að mínu mati* (in my opinion), *til dæmis*, *því* (therefore), *í stuttu máli* (in short).'],
        examples: [['Annars vegar býður stórborgin upp á vinnu, hins vegar er dýrt að búa þar.', 'On the one hand the big city offers work; on the other, it is expensive to live there.'], ['Að mínu mati er menntun mikilvægust.', 'In my opinion, education matters most.']],
        drills: [{ p: 'firstly: í fyrsta ___', a: ['lagi'] }, { p: 'in my opinion: að mínu ___', a: ['mati'] }] },
      { id: 'is-depth-hedging', u: 26, level: 'C1', title: 'Hedging and hearsay', summary: 'Líklega / sennilega (probably); Hann er víst mjög ríkur (he is apparently very rich); Talið er að kirkjan sé þúsund ára gömul.',
        body: ['**Probability**: *örugglega* (surely), *líklega / sennilega* (probably), *kannski* (perhaps).', '**Hearsay**: *víst* (apparently, reportedly): *Hann er víst mjög ríkur*.', '**Formal distance**: *talið er að* + subjunctive (it is believed that), *það virðist sem* (it seems as if).'],
        examples: [['Það virðist sem fundinum verði frestað.', 'It seems the meeting will be postponed.'], ['Talið er að kirkjan sé þúsund ára gömul.', 'The church is believed to be a thousand years old.']],
        drills: [{ p: 'probably: ___', a: ['líklega', 'sennilega'] }, { p: 'it is believed that: ___ er að', a: ['talið'] }] },
      { id: 'is-depth-disagree', u: 27, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Það er að vísu dýrt, en það borgar sig (admittedly it’s expensive, but it pays off); Ég er ekki alveg sammála þér (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *að vísu …, en …*, *Það er rétt hjá þér, en …*.', '**Disagree politely**: *Ég er ekki alveg sammála*, *Ég lít þetta aðeins öðrum augum* (I see it a little differently).', '**Steer the discussion**: *Snúum okkur aftur að aðalatriðinu* (let’s get back to the main point).'],
        examples: [['Það er að vísu dýrt, en það borgar sig.', 'Admittedly it’s expensive, but it pays off.'], ['Ég er ekki alveg sammála þér.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'in agreement: ___', a: ['sammála'] }, { p: 'admittedly: að ___', a: ['vísu'] }] },
    ],
    texts: [
      { title: 'Fjarnám: skoðun', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Annars vegar hefur fjarnám gefið nemendum á landsbyggðinni ný tækifæri, hins vegar er ekki gott net á öllum heimilum.', 'On the one hand, distance learning has given pupils in rural areas new opportunities; on the other, not every home has good internet.'], ['Þótt hægt sé að læra margt af myndböndum kemur ekkert í stað kennara.', 'Although one can learn a lot from videos, nothing takes the place of a teacher.'], ['Að mínu mati er því best að blanda hvoru tveggja saman.', 'In my opinion it is therefore best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
