import { V } from './_make.js';

// Slovak B2 → C1 depth: reported speech, connectors, argument structure, hedging and hearsay (vraj), polite
// disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_SK = {
  sk: {
    units: [
      { n: 25, level: 'B2', title: 'Povedal, že…: reported speech', goal: 'Report statements, questions and requests.', can: ['Use že and či', 'Report requests with aby'] },
      { n: 26, level: 'B2', title: 'Hoci, napriek, aby: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use hoci / aj keď and napriek + dative', 'Use aby for purpose', 'Use preto, naopak, okrem toho'] },
      { n: 27, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use na jednej strane … na druhej strane', 'Use podľa môjho názoru, teda, stručne povedané'] },
      { n: 28, level: 'C1', title: 'Asi, vraj, zdá sa: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use asi, pravdepodobne', 'Use vraj and zdá sa, že'] },
      { n: 29, level: 'C1', title: 'Síce … ale: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with síce … ale', 'Disagree with úplne s vami nesúhlasím'] },
    ],
    vocab: [
      V('či', 'whether', 'conj', 'grammar', 25), V('vysvetliť', 'to explain', 'v', 'academic', 25), V('správa', 'news; report; message', 'n', 'academic', 25),
      V('napriek', 'despite (+ dative)', 'prep', 'academic', 26), V('naopak', 'on the contrary', 'adv', 'academic', 26), V('okrem toho', 'besides; moreover', 'phrase', 'academic', 26),
      V('na jednej strane', 'on the one hand', 'phrase', 'academic', 27), V('na druhej strane', 'on the other hand', 'phrase', 'academic', 27), V('podľa môjho názoru', 'in my opinion', 'phrase', 'academic', 27), V('stručne povedané', 'in short', 'phrase', 'academic', 27),
      V('pravdepodobne', 'probably', 'adv', 'academic', 28),
      V('súhlasiť', 'to agree', 'v', 'academic', 29), V('námietka', 'objection', 'n', 'academic', 29),
    ],
    grammar: [
      { id: 'sk-depth-reported', u: 25, level: 'B2', title: 'Reported speech: že, či, aby', summary: 'Povedal, že zajtra príde (he said he would come tomorrow); Opýtala sa, či hovorím po slovensky (she asked whether I speak Slovak).',
        body: ['**že** introduces statements, and the tense stays as in the original words: “I’ll come” → *Povedal, že príde*.', '**Yes/no questions** take *či*; question words stay: *Neviem, kde býva*.', '**Requests**: *aby* + conditional form: *Povedala mi, aby som počkal*.'],
        examples: [['Povedal, že zajtra príde.', 'He said that he would come tomorrow.'], ['Opýtala sa, či hovorím po slovensky.', 'She asked whether I speak Slovak.'], ['Povedala mi, aby som počkal.', 'She told me to wait.']],
        drills: [{ p: 'whether: ___', a: ['či'] }, { p: 'He said that…: Povedal, ___ …', a: ['že'] }],
        mistakes: [{ wrong: 'Opýtala sa, že hovorím po slovensky.', right: 'Opýtala sa, či hovorím po slovensky.', why: 'Reported yes/no questions use či, not že.' }] },
      { id: 'sk-depth-connectors', u: 26, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Hoci pršalo, išli sme na prechádzku (although it rained, we went for a walk); Napriek dažďu sa zápas konal (despite the rain the match took place).',
        body: ['**Although**: *hoci / aj keď / napriek tomu, že*; **despite**: *napriek* + dative (*napriek dažďu*).', '**Purpose**: *aby* + conditional form: *Vstávam skoro, aby som neprišiel neskoro*.', '**Linking**: *preto* (that is why), *naopak* (on the contrary), *okrem toho* (moreover).'],
        examples: [['Hoci pršalo, išli sme na prechádzku.', 'Although it was raining, we went for a walk.'], ['Napriek dažďu sa zápas konal.', 'Despite the rain, the match took place.'], ['Vstávam skoro, aby som neprišiel neskoro.', 'I get up early so as not to be late.']],
        drills: [{ p: 'although: ___', a: ['hoci', 'aj keď'] }, { p: 'despite the rain: napriek ___', a: ['dažďu'] }] },
      { id: 'sk-depth-argument', u: 27, level: 'C1', title: 'Structuring an argument', summary: 'Po prvé, po druhé; na jednej strane … na druhej strane; podľa môjho názoru; teda; stručne povedané.',
        body: ['**Ordering**: *po prvé, po druhé, navyše* (moreover), *nakoniec* (finally).', '**Balancing**: *na jednej strane …, na druhej strane …*.', '**Positioning**: *podľa môjho názoru* (in my opinion), *napríklad*, *teda* (so), *stručne povedané* (in short).'],
        examples: [['Na jednej strane veľké mesto ponúka prácu, na druhej strane je tam život drahý.', 'On the one hand a big city offers work; on the other, life there is expensive.'], ['Podľa môjho názoru je vzdelanie najdôležitejšie.', 'In my opinion, education matters most.']],
        drills: [{ p: 'firstly: po ___', a: ['prvé'] }, { p: 'in short: stručne ___', a: ['povedané'] }] },
      { id: 'sk-depth-hedging', u: 28, level: 'C1', title: 'Hedging and hearsay', summary: 'Asi bude pršať (it’ll probably rain); Vraj je veľmi bohatý (he is supposedly very rich); Zdá sa, že … (it seems that …).',
        body: ['**Probability**: *určite* (surely), *pravdepodobne / asi* (probably), *možno* (perhaps).', '**Hearsay**: *vraj* (reportedly, so they say).', '**Formal distance**: *zdá sa, že …*, *predpokladá sa, že …* (it is assumed that).'],
        examples: [['Zdá sa, že stretnutie odložia.', 'It seems they will postpone the meeting.'], ['Vraj je veľmi bohatý.', 'He is supposedly very rich.']],
        drills: [{ p: 'reportedly: ___', a: ['vraj'] }, { p: 'probably: ___', a: ['pravdepodobne', 'asi'] }] },
      { id: 'sk-depth-disagree', u: 29, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Síce je to drahé, ale oplatí sa to (admittedly it’s expensive, but it pays off); Úplne s vami nesúhlasím (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *Síce …, ale …*, *Máte pravdu, avšak …*.', '**Disagree politely**: *Úplne s vami nesúhlasím*, *Vidím to trochu inak*.', '**Steer the discussion**: *Vráťme sa k téme* (let’s get back to the topic).'],
        examples: [['Síce je to drahé, ale oplatí sa to.', 'Admittedly it’s expensive, but it pays off.'], ['Úplne s vami nesúhlasím.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'admittedly … but: ___ … ale', a: ['síce'] }, { p: 'to agree: ___', a: ['súhlasiť'] }] },
    ],
    texts: [
      { title: 'Dištančné vzdelávanie: názor', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Na jednej strane dištančné vzdelávanie dalo žiakom na vidieku nové možnosti, na druhej strane nie každá domácnosť má dobrý internet.', 'On the one hand, distance learning gave pupils in the countryside new opportunities; on the other, not every household has good internet.'], ['Hoci sa z videí dá veľa naučiť, učiteľa nič nenahradí.', 'Although you can learn a lot from videos, nothing will replace a teacher.'], ['Podľa môjho názoru je teda najlepšie oboje kombinovať.', 'In my opinion it is therefore best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
