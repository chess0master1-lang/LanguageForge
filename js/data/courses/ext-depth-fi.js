import { V } from './_make.js';

// Finnish B2 → C1 depth: reported speech (että and the referative construction), connectors, argument structure,
// hedging and hearsay (kuulemma), polite disagreement, with a C1 opinion text. Authored for LanguageForge (original
// examples); awaiting native-speaker review.
export const EXT_DEPTH_FI = {
  fi: {
    units: [
      { n: 24, level: 'B2', title: 'Hän sanoi tulevansa: reported speech', goal: 'Report statements and questions.', can: ['Use että and -ko / -kö questions', 'Use the referative: sanoi tulevansa'] },
      { n: 25, level: 'B2', title: 'Vaikka, huolimatta, jotta: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use vaikka and + elative huolimatta', 'Use jotta for purpose', 'Use siksi, sen sijaan, lisäksi'] },
      { n: 26, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use toisaalta … toisaalta', 'Use minun mielestäni, siis, yhteenvetona'] },
      { n: 27, level: 'C1', title: 'Luultavasti, kuulemma, arvellaan: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use luultavasti, ilmeisesti', 'Use kuulemma and näyttää siltä, että'] },
      { n: 28, level: 'C1', title: 'Tosin … mutta: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with tosin … mutta', 'Disagree with en ole aivan samaa mieltä'] },
    ],
    vocab: [
      V('kysyä', 'to ask', 'v', 'essentials', 24), V('selittää', 'to explain', 'v', 'academic', 24), V('uutinen', 'piece of news', 'n', 'academic', 24),
      V('huolimatta', 'despite (after elative)', 'postp', 'academic', 25), V('jotta', 'so that', 'conj', 'academic', 25), V('sen sijaan', 'instead; on the other hand', 'phrase', 'academic', 25), V('lisäksi', 'in addition', 'adv', 'academic', 25),
      V('ensinnäkin', 'firstly', 'adv', 'academic', 26), V('toisaalta', 'on the other hand', 'adv', 'academic', 26), V('mielestäni', 'in my opinion', 'adv', 'academic', 26), V('yhteenvetona', 'to sum up', 'adv', 'academic', 26),
      V('luultavasti', 'probably', 'adv', 'academic', 27), V('ilmeisesti', 'apparently', 'adv', 'academic', 27), V('kuulemma', 'reportedly; I hear', 'adv', 'academic', 27), V('arvella', 'to estimate; to suppose', 'v', 'academic', 27),
      V('tosin', 'admittedly', 'adv', 'academic', 28), V('samaa mieltä', 'in agreement', 'phrase', 'academic', 28), V('vastaväite', 'objection', 'n', 'academic', 28),
    ],
    grammar: [
      { id: 'fi-depth-reported', u: 24, level: 'B2', title: 'Reported speech: että, -ko and the referative', summary: 'Hän sanoi, että hän tulee huomenna = Hän sanoi tulevansa huomenna (he said he would come tomorrow); Hän kysyi, puhunko suomea (she asked whether I speak Finnish).',
        body: ['**että** introduces statements; the tense normally stays: *Hän sanoi, että hän tulee huomenna*.', '**The referative** replaces an että clause with a participle + possessive suffix when the subjects match: *Hän sanoi tulevansa* (he said he would come), *Hän sanoi olleensa sairas* (he said he had been ill). It is typical of writing.', '**Yes/no questions**: the verb takes *-ko / -kö*: *Hän kysyi, puhunko suomea*; question words stay: *En tiedä, missä hän asuu*.'],
        examples: [['Hän sanoi tulevansa huomenna.', 'He said that he would come tomorrow.'], ['Hän kysyi, puhunko suomea.', 'She asked whether I speak Finnish.'], ['En tiedä, missä hän asuu.', 'I don’t know where he lives.']],
        drills: [{ p: 'He said that…: Hän sanoi, ___ …', a: ['että'] }, { p: 'whether I speak: ___ suomea', a: ['puhunko'] }] },
      { id: 'fi-depth-connectors', u: 25, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Vaikka satoi, lähdimme kävelylle (although it rained, we went for a walk); Sateesta huolimatta ottelu pelattiin (despite the rain the match was played).',
        body: ['**Although / even if**: *vaikka* + clause; **despite**: elative + *huolimatta* (*sateesta huolimatta*).', '**Purpose**: *jotta* + clause: *Herään aikaisin, jotta en myöhästy*; or, with the same subject, *-kseen*: *Hän säästää ostaakseen talon* (she is saving in order to buy a house).', '**Linking**: *siksi* (that is why), *sen sijaan* (instead), *lisäksi* (in addition).'],
        examples: [['Vaikka satoi, lähdimme kävelylle.', 'Although it was raining, we went for a walk.'], ['Sateesta huolimatta ottelu pelattiin.', 'Despite the rain, the match was played.'], ['Herään aikaisin, jotta en myöhästy.', 'I wake up early so that I won’t be late.']],
        drills: [{ p: 'although: ___', a: ['vaikka'] }, { p: 'despite the rain: sateesta ___', a: ['huolimatta'] }, { p: 'so that: ___', a: ['jotta'] }],
        mistakes: [{ wrong: 'Sade huolimatta ottelu pelattiin.', right: 'Sateesta huolimatta ottelu pelattiin.', why: 'huolimatta follows the elative case: sateesta.' }] },
      { id: 'fi-depth-argument', u: 26, level: 'C1', title: 'Structuring an argument', summary: 'Ensinnäkin, toiseksi; toisaalta … toisaalta; minun mielestäni; siis; yhteenvetona.',
        body: ['**Ordering**: *ensinnäkin, toiseksi, lisäksi, lopuksi* (finally).', '**Balancing**: *toisaalta …, toisaalta …* (on the one hand …, on the other …).', '**Positioning**: *minun mielestäni* (in my opinion), *esimerkiksi*, *siis* (so), *yhteenvetona* (to sum up).'],
        examples: [['Toisaalta suuri kaupunki tarjoaa työtä, toisaalta elämä siellä on kallista.', 'On the one hand a big city offers work; on the other, life there is expensive.'], ['Minun mielestäni koulutus on tärkeintä.', 'In my opinion, education matters most.']],
        drills: [{ p: 'firstly: ___', a: ['ensinnäkin'] }, { p: 'to sum up: ___', a: ['yhteenvetona'] }] },
      { id: 'fi-depth-hedging', u: 27, level: 'C1', title: 'Hedging and hearsay', summary: 'Luultavasti (probably), ilmeisesti (apparently), kuulemma (reportedly); Näyttää siltä, että … ; Kirkon arvellaan olevan tuhat vuotta vanha.',
        body: ['**Probability**: *varmasti* (surely), *luultavasti / todennäköisesti* (probably), *ehkä* (perhaps), *tuskin* (hardly).', '**Seeming and hearsay**: *näyttää siltä, että …*, *ilmeisesti* (apparently), *kuulemma* (reportedly, I hear).', '**Formal distance**: passive + participle: *Kirkon arvellaan olevan tuhat vuotta vanha* (the church is estimated to be a thousand years old).'],
        examples: [['Näyttää siltä, että kokous siirretään.', 'It looks as though the meeting will be postponed.'], ['Hän on kuulemma hyvin rikas.', 'He is reportedly very rich.'], ['Kirkon arvellaan olevan tuhat vuotta vanha.', 'The church is estimated to be a thousand years old.']],
        drills: [{ p: 'probably: ___', a: ['luultavasti', 'todennäköisesti'] }, { p: 'reportedly: ___', a: ['kuulemma'] }] },
      { id: 'fi-depth-disagree', u: 28, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Se on tosin kallista, mutta se kannattaa (admittedly it’s expensive, but it pays off); En ole aivan samaa mieltä (I don’t entirely agree).',
        body: ['**Concede, then counter**: *tosin …, mutta …*, *Olet oikeassa siinä, että …, mutta …*.', '**Disagree politely**: *En ole aivan samaa mieltä*, *Näen asian vähän toisin*.', '**Steer the discussion**: *Palataan pääasiaan* (let’s get back to the main point).'],
        examples: [['Se on tosin kallista, mutta se kannattaa.', 'Admittedly it’s expensive, but it pays off.'], ['En ole aivan samaa mieltä kanssanne.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'admittedly: ___', a: ['tosin'] }, { p: 'in agreement: samaa ___', a: ['mieltä'] }] },
    ],
    texts: [
      { title: 'Etäopetus: mielipide', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Toisaalta etäopetus on antanut maaseudun oppilaille uusia mahdollisuuksia, toisaalta kaikissa kodeissa ei ole hyvää nettiyhteyttä.', 'On the one hand, distance teaching has given rural pupils new opportunities; on the other, not every home has a good internet connection.'], ['Vaikka videoista voi oppia paljon, mikään ei korvaa opettajaa.', 'Although you can learn a lot from videos, nothing replaces a teacher.'], ['Minun mielestäni on siis parasta yhdistää molemmat.', 'In my opinion it is therefore best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
