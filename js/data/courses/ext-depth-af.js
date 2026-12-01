import { V } from './_make.js';

// Afrikaans B2 → C1 depth: reported speech, connectors, argument structure, hedging and hearsay (glo), polite
// disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_AF = {
  af: {
    units: [
      { n: 24, level: 'B2', title: 'Hy het gesê dat…: reported speech', goal: 'Report statements and questions.', can: ['Use dat with verb-final order', 'Report yes/no questions with of'] },
      { n: 25, level: 'B2', title: 'Hoewel, ten spyte van, sodat: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use hoewel and ten spyte van', 'Use sodat and om … te for purpose', 'Use daarom and boonop'] },
      { n: 26, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use aan die een kant … aan die ander kant', 'Use na my mening, dus, kortom'] },
      { n: 27, level: 'C1', title: 'Waarskynlik, glo, dit lyk asof: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use waarskynlik and seker', 'Use glo and dit lyk asof'] },
      { n: 28, level: 'C1', title: 'Wel … maar: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with dit is wel … maar', 'Disagree with ek stem nie heeltemal saam nie'] },
    ],
    vocab: [
      V('vra', 'to ask', 'v', 'essentials', 24), V('verduidelik', 'to explain', 'v', 'academic', 24), V('nuus', 'news', 'n', 'academic', 24),
      V('ten spyte van', 'despite', 'prep', 'academic', 25), V('sodat', 'so that', 'conj', 'academic', 25), V('boonop', 'moreover; on top of that', 'adv', 'academic', 25),
      V('aan die een kant', 'on the one hand', 'phrase', 'academic', 26), V('aan die ander kant', 'on the other hand', 'phrase', 'academic', 26), V('na my mening', 'in my opinion', 'phrase', 'academic', 26), V('kortom', 'in short', 'adv', 'academic', 26),
      V('waarskynlik', 'probably', 'adv', 'academic', 27), V('glo', 'reportedly; apparently (also: to believe)', 'adv', 'academic', 27),
      V('saamstem', 'to agree', 'v', 'academic', 28), V('beswaar', 'objection', 'n', 'academic', 28),
    ],
    grammar: [
      { id: 'af-depth-reported', u: 24, level: 'B2', title: 'Reported speech: dat and of', summary: 'Hy het gesê dat hy môre sal kom (he said he would come tomorrow); Sy het gevra of ek Afrikaans praat (she asked whether I speak Afrikaans).',
        body: ['**dat** introduces statements and sends the verb to the end: *Hy het gesê dat hy môre sal kom*. In speech *dat* is often dropped with main-clause order: *Hy het gesê hy sal môre kom*.', '**Yes/no questions** take *of*: *Sy het gevra of ek Afrikaans praat*.', '**Double negation** still applies: *Ek weet nie waar hy woon nie*.'],
        examples: [['Hy het gesê dat hy môre sal kom.', 'He said that he would come tomorrow.'], ['Sy het gevra of ek Afrikaans praat.', 'She asked whether I speak Afrikaans.'], ['Ek weet nie waar hy woon nie.', 'I don’t know where he lives.']],
        drills: [{ p: 'She asked ___ I speak Afrikaans.', a: ['of'] }, { p: 'He said that…: Hy het gesê ___ …', a: ['dat'] }],
        mistakes: [{ wrong: 'Ek weet nie waar hy woon.', right: 'Ek weet nie waar hy woon nie.', why: 'Afrikaans closes a negative sentence with a second nie.' }] },
      { id: 'af-depth-connectors', u: 25, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Hoewel dit gereën het, het ons gaan stap (although it rained, we went for a walk); Ten spyte van die reën het die wedstryd plaasgevind (despite the rain the match took place).',
        body: ['**Although**: *hoewel / alhoewel* (verb to the end); **despite**: *ten spyte van* + noun.', '**Purpose**: *sodat* + clause or *om … te* + infinitive: *Ek staan vroeg op om nie laat te wees nie*.', '**Linking**: *daarom* (that is why), *aan die ander kant* (on the other hand), *boonop* (moreover).'],
        examples: [['Hoewel dit gereën het, het ons gaan stap.', 'Although it was raining, we went for a walk.'], ['Ten spyte van die reën het die wedstryd plaasgevind.', 'Despite the rain, the match took place.'], ['Ek staan vroeg op om nie laat te wees nie.', 'I get up early so as not to be late.']],
        drills: [{ p: 'although: ___', a: ['hoewel', 'alhoewel'] }, { p: 'despite: ten spyte ___', a: ['van'] }] },
      { id: 'af-depth-argument', u: 26, level: 'C1', title: 'Structuring an argument', summary: 'Eerstens, tweedens; aan die een kant … aan die ander kant; na my mening; dus; kortom.',
        body: ['**Ordering**: *eerstens, tweedens, boonop, laastens* (finally).', '**Balancing**: *aan die een kant …, aan die ander kant …*.', '**Positioning**: *na my mening* (in my opinion), *byvoorbeeld*, *dus* (so), *kortom* (in short).'],
        examples: [['Aan die een kant bied die groot stad werk, aan die ander kant is die lewe daar duur.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Na my mening is onderwys die belangrikste.', 'In my opinion, education matters most.']],
        drills: [{ p: 'in short: ___', a: ['kortom'] }, { p: 'firstly: ___', a: ['eerstens'] }] },
      { id: 'af-depth-hedging', u: 27, level: 'C1', title: 'Hedging and hearsay', summary: 'Waarskynlik (probably), seker (probably, surely); Hy is glo baie ryk (he is reportedly very rich); Dit lyk asof … (it looks as if …).',
        body: ['**Probability**: *beslis* (definitely), *waarskynlik* (probably), *seker* (in speech often “probably”: *Hy is seker by die huis*), *miskien* (perhaps).', '**Hearsay**: *glo* (reportedly, apparently): *Hy is glo baie ryk*.', '**Seeming and distance**: *dit lyk asof …*, *word beskou as* (is regarded as).'],
        examples: [['Dit lyk asof die vergadering uitgestel gaan word.', 'It looks as if the meeting is going to be postponed.'], ['Hy is glo baie ryk.', 'He is reportedly very rich.']],
        drills: [{ p: 'probably: ___', a: ['waarskynlik', 'seker'] }, { p: 'it looks as if: dit lyk ___', a: ['asof'] }] },
      { id: 'af-depth-disagree', u: 28, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Dit is wel duur, maar dit is die moeite werd (it is expensive, granted, but it is worth it); Ek stem nie heeltemal saam nie (I don’t entirely agree).',
        body: ['**Concede, then counter**: *Dit is wel …, maar …*, *U is reg, maar …*.', '**Disagree politely**: *Ek stem nie heeltemal saam nie*, *Ek sien dit bietjie anders*.', '**Steer the discussion**: *Kom ons keer terug na die hoofsaak* (let’s return to the main point).'],
        examples: [['Dit is wel duur, maar dit is die moeite werd.', 'It is expensive, granted, but it is worth it.'], ['Ek stem nie heeltemal met jou saam nie.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'to agree: ___', a: ['saamstem'] }, { p: 'objection: ___', a: ['beswaar'] }] },
    ],
    texts: [
      { title: 'Afstandsonderrig: ’n mening', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Aan die een kant het afstandsonderrig leerders op die platteland nuwe geleenthede gegee, aan die ander kant het nie elke huis goeie internet nie.', 'On the one hand, distance teaching gave rural learners new opportunities; on the other, not every home has good internet.'], ['Hoewel ’n mens baie uit video’s kan leer, kan niks ’n onderwyser vervang nie.', 'Although one can learn a lot from videos, nothing can replace a teacher.'], ['Na my mening is dit dus die beste om albei te kombineer.', 'In my opinion it is therefore best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
