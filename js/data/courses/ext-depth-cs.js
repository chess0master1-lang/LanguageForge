import { V } from './_make.js';

// Czech B2 → C1 depth: reported speech, connectors, argument structure, hedging and hearsay (prý), polite
// disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_CS = {
  cs: {
    units: [
      { n: 24, level: 'B2', title: 'Řekl, že…: reported speech', goal: 'Report statements, questions and requests.', can: ['Use že and jestli / zda', 'Report requests with ať / aby'] },
      { n: 25, level: 'B2', title: 'Přestože, navzdory, abych: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use přestože / i když and navzdory + dative', 'Use aby for purpose', 'Use proto, naopak, kromě toho'] },
      { n: 26, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use na jedné straně … na druhé straně', 'Use podle mého názoru, tudíž, stručně řečeno'] },
      { n: 27, level: 'C1', title: 'Asi, prý, zdá se: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use asi, pravděpodobně, nejspíš', 'Use prý and zdá se, že'] },
      { n: 28, level: 'C1', title: 'Sice … ale: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with sice … ale', 'Disagree with úplně s vámi nesouhlasím'] },
    ],
    vocab: [
      V('jestli', 'whether; if', 'conj', 'grammar', 24), V('vysvětlit', 'to explain', 'v', 'academic', 24), V('zpráva', 'news; report; message', 'n', 'academic', 24),
      V('navzdory', 'despite (+ dative)', 'prep', 'academic', 25), V('naopak', 'on the contrary', 'adv', 'academic', 25), V('kromě toho', 'besides; moreover', 'phrase', 'academic', 25),
      V('na jedné straně', 'on the one hand', 'phrase', 'academic', 26), V('na druhé straně', 'on the other hand', 'phrase', 'academic', 26), V('podle mého názoru', 'in my opinion', 'phrase', 'academic', 26), V('stručně řečeno', 'in short', 'phrase', 'academic', 26),
      V('pravděpodobně', 'probably', 'adv', 'academic', 27), V('nejspíš', 'most likely', 'adv', 'academic', 27), V('prý', 'reportedly; supposedly', 'part', 'academic', 27),
      V('sice', 'admittedly (sice … ale)', 'part', 'academic', 28), V('souhlasit', 'to agree', 'v', 'academic', 28), V('námitka', 'objection', 'n', 'academic', 28),
    ],
    grammar: [
      { id: 'cs-depth-reported', u: 24, level: 'B2', title: 'Reported speech: že, jestli, ať / aby', summary: 'Řekl, že zítra přijde (he said he would come tomorrow); Zeptala se, jestli mluvím česky (she asked whether I speak Czech).',
        body: ['**že** introduces statements, and the tense stays as in the original words: “I’ll come” → *Řekl, že přijde*.', '**Yes/no questions** take *jestli* (everyday) or *zda* (formal); question words stay: *Nevím, kde bydlí*.', '**Requests**: *ať* + present or *aby* + conditional form: *Řekla mi, ať počkám* / *abych počkal*.'],
        examples: [['Řekl, že zítra přijde.', 'He said that he would come tomorrow.'], ['Zeptala se, jestli mluvím česky.', 'She asked whether I speak Czech.'], ['Řekla mi, abych počkal.', 'She told me to wait.']],
        drills: [{ p: 'whether: ___', a: ['jestli', 'zda'] }, { p: 'He said that…: Řekl, ___ …', a: ['že'] }],
        mistakes: [{ wrong: 'Řekl, že zítra by přišel.', right: 'Řekl, že zítra přijde.', why: 'Czech keeps the original tense in reported statements: přijde.' }] },
      { id: 'cs-depth-connectors', u: 25, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Přestože pršelo, šli jsme na procházku (although it rained, we went for a walk); Navzdory dešti se zápas konal (despite the rain the match took place).',
        body: ['**Although**: *přestože / i když / ačkoli*; **despite**: *navzdory* + dative (*navzdory dešti*).', '**Purpose**: *aby* + conditional form: *Vstávám brzy, abych nepřišel pozdě*.', '**Linking**: *proto* (that is why), *naopak* (on the contrary), *kromě toho* (moreover).'],
        examples: [['Přestože pršelo, šli jsme na procházku.', 'Although it was raining, we went for a walk.'], ['Navzdory dešti se zápas konal.', 'Despite the rain, the match took place.'], ['Vstávám brzy, abych nepřišel pozdě.', 'I get up early so as not to be late.']],
        drills: [{ p: 'although: ___', a: ['přestože', 'i když', 'ačkoli'] }, { p: 'despite the rain: navzdory ___', a: ['dešti'] }] },
      { id: 'cs-depth-argument', u: 26, level: 'C1', title: 'Structuring an argument', summary: 'Zaprvé, zadruhé; na jedné straně … na druhé straně; podle mého názoru; tudíž; stručně řečeno.',
        body: ['**Ordering**: *zaprvé, zadruhé, navíc* (moreover), *nakonec* (finally).', '**Balancing**: *na jedné straně …, na druhé straně …*.', '**Positioning**: *podle mého názoru* (in my opinion), *například*, *tudíž* (therefore), *stručně řečeno* (in short).'],
        examples: [['Na jedné straně velké město nabízí práci, na druhé straně je tam život drahý.', 'On the one hand a big city offers work; on the other, life there is expensive.'], ['Podle mého názoru je vzdělání nejdůležitější.', 'In my opinion, education matters most.']],
        drills: [{ p: 'firstly: ___', a: ['zaprvé', 'za prvé'] }, { p: 'therefore: ___', a: ['tudíž', 'proto'] }] },
      { id: 'cs-depth-hedging', u: 27, level: 'C1', title: 'Hedging and hearsay', summary: 'Asi bude pršet (it’ll probably rain); Prý je velmi bohatý (he is supposedly very rich); Zdá se, že … (it seems that …).',
        body: ['**Probability**: *určitě* (surely), *pravděpodobně / asi / nejspíš* (probably), *možná* (perhaps), *sotva* (hardly).', '**Hearsay**: *prý* (reportedly, so they say): *Tento kostel je prý tisíc let starý*.', '**Formal distance**: *zdá se, že …*, *předpokládá se, že …* (it is assumed that).'],
        examples: [['Zdá se, že schůzka bude odložena.', 'It seems the meeting will be postponed.'], ['Prý je velmi bohatý.', 'He is supposedly very rich.']],
        drills: [{ p: 'reportedly: ___', a: ['prý'] }, { p: 'it seems that: ___ se, že', a: ['zdá'] }] },
      { id: 'cs-depth-disagree', u: 28, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Sice je to drahé, ale vyplatí se to (admittedly it’s expensive, but it pays off); Úplně s vámi nesouhlasím (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *Sice …, ale …*, *Máte pravdu, ovšem …* (you’re right, however …).', '**Disagree politely**: *Úplně s vámi nesouhlasím*, *Vidím to trochu jinak*.', '**Steer the discussion**: *Vraťme se k tématu* (let’s get back to the topic).'],
        examples: [['Sice je to drahé, ale vyplatí se to.', 'Admittedly it’s expensive, but it pays off.'], ['Úplně s vámi nesouhlasím.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'admittedly … but: ___ … ale', a: ['sice'] }, { p: 'to agree: ___', a: ['souhlasit'] }] },
    ],
    texts: [
      { title: 'Distanční výuka: názor', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Na jedné straně distanční výuka dala žákům na venkově nové možnosti, na druhé straně ne každá domácnost má dobrý internet.', 'On the one hand, distance teaching gave pupils in the countryside new opportunities; on the other, not every household has good internet.'], ['Přestože se z videí dá hodně naučit, učitele nic nenahradí.', 'Although you can learn a lot from videos, nothing will replace a teacher.'], ['Podle mého názoru je tudíž nejlepší obojí kombinovat.', 'In my opinion it is therefore best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
