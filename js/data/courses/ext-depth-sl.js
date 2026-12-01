import { V } from './_make.js';

// Slovene B2 → C1 depth: reported speech, connectors, argument structure, hedging and hearsay (baje), polite
// disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_SL = {
  sl: {
    units: [
      { n: 23, level: 'B2', title: 'Rekel je, da…: reported speech', goal: 'Report statements and questions.', can: ['Use da for statements', 'Report yes/no questions with ali / če'] },
      { n: 24, level: 'B2', title: 'Čeprav, kljub, da: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use čeprav and kljub + dative', 'Use da for purpose', 'Use zato, nasprotno, poleg tega'] },
      { n: 25, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use po eni strani … po drugi strani', 'Use po mojem mnenju, torej, skratka'] },
      { n: 26, level: 'C1', title: 'Verjetno, baje, zdi se: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use verjetno, najbrž', 'Use baje and zdi se, da'] },
      { n: 27, level: 'C1', title: 'Res je … vendar: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with res je … vendar', 'Disagree with ne strinjam se povsem'] },
    ],
    vocab: [
      V('vprašati', 'to ask', 'v', 'essentials', 23), V('pojasniti', 'to explain', 'v', 'academic', 23), V('novica', 'piece of news', 'n', 'academic', 23),
      V('kljub', 'despite (+ dative)', 'prep', 'academic', 24), V('nasprotno', 'on the contrary', 'adv', 'academic', 24), V('poleg tega', 'besides; moreover', 'phrase', 'academic', 24),
      V('po eni strani', 'on the one hand', 'phrase', 'academic', 25), V('po drugi strani', 'on the other hand', 'phrase', 'academic', 25), V('po mojem mnenju', 'in my opinion', 'phrase', 'academic', 25), V('skratka', 'in short', 'adv', 'academic', 25),
      V('verjetno', 'probably', 'adv', 'academic', 26), V('najbrž', 'most likely', 'adv', 'academic', 26),
      V('strinjati se', 'to agree', 'v', 'academic', 27), V('ugovor', 'objection', 'n', 'academic', 27),
    ],
    grammar: [
      { id: 'sl-depth-reported', u: 23, level: 'B2', title: 'Reported speech: da, ali / če', summary: 'Rekel je, da bo prišel jutri (he said he would come tomorrow); Vprašala je, ali govorim slovensko (she asked whether I speak Slovene).',
        body: ['**da** introduces statements, and the tense stays as in the original words: “I’ll come” → *Rekel je, da bo prišel*.', '**Yes/no questions** take *ali* (standard) or *če* (everyday); question words stay: *Ne vem, kje živi*.', '**Requests**: *naj* + present: *Rekla mi je, naj počakam* (she told me to wait).'],
        examples: [['Rekel je, da bo prišel jutri.', 'He said that he would come tomorrow.'], ['Vprašala je, ali govorim slovensko.', 'She asked whether I speak Slovene.'], ['Rekla mi je, naj počakam.', 'She told me to wait.']],
        drills: [{ p: 'whether: ___', a: ['ali', 'če'] }, { p: 'He said that…: Rekel je, ___ …', a: ['da'] }] },
      { id: 'sl-depth-connectors', u: 24, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Čeprav je deževalo, smo šli na sprehod (although it rained, we went for a walk); Kljub dežju je bila tekma odigrana (despite the rain the match was played).',
        body: ['**Although**: *čeprav / četudi*; **despite**: *kljub* + dative (*kljub dežju*).', '**Purpose**: *da* + present: *Vstajam zgodaj, da ne zamudim*.', '**Linking**: *zato* (that is why), *nasprotno* (on the contrary), *poleg tega* (moreover).'],
        examples: [['Čeprav je deževalo, smo šli na sprehod.', 'Although it was raining, we went for a walk.'], ['Kljub dežju je bila tekma odigrana.', 'Despite the rain, the match was played.'], ['Vstajam zgodaj, da ne zamudim.', 'I get up early so as not to be late.']],
        drills: [{ p: 'although: ___', a: ['čeprav'] }, { p: 'despite the rain: kljub ___', a: ['dežju'] }] },
      { id: 'sl-depth-argument', u: 25, level: 'C1', title: 'Structuring an argument', summary: 'Prvič, drugič; po eni strani … po drugi strani; po mojem mnenju; torej; skratka.',
        body: ['**Ordering**: *prvič, drugič, poleg tega, nazadnje* (finally).', '**Balancing**: *po eni strani …, po drugi strani …*.', '**Positioning**: *po mojem mnenju* (in my opinion), *na primer*, *torej* (so), *skratka* (in short).'],
        examples: [['Po eni strani veliko mesto ponuja delo, po drugi strani je življenje tam drago.', 'On the one hand a big city offers work; on the other, life there is expensive.'], ['Po mojem mnenju je izobrazba najpomembnejša.', 'In my opinion, education matters most.']],
        drills: [{ p: 'in short: ___', a: ['skratka'] }, { p: 'on the other hand: po ___ strani', a: ['drugi'] }] },
      { id: 'sl-depth-hedging', u: 26, level: 'C1', title: 'Hedging and hearsay', summary: 'Verjetno (probably), najbrž (most likely); Baje je zelo bogat (he is supposedly very rich); Zdi se, da … (it seems that …).',
        body: ['**Probability**: *zagotovo* (surely), *verjetno / najbrž* (probably), *morda* (perhaps).', '**Hearsay**: *baje* (reportedly, so they say), *domnevno* (allegedly, formal).', '**Formal distance**: *zdi se, da …*, *menda* (supposedly).'],
        examples: [['Zdi se, da bodo sestanek preložili.', 'It seems they will postpone the meeting.'], ['Baje je zelo bogat.', 'He is supposedly very rich.']],
        drills: [{ p: 'reportedly: ___', a: ['baje', 'menda'] }, { p: 'probably: ___', a: ['verjetno', 'najbrž'] }] },
      { id: 'sl-depth-disagree', u: 27, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Res je drago, vendar se splača (it’s true it’s expensive, but it pays off); S tem se ne strinjam povsem (I don’t entirely agree with that).',
        body: ['**Concede, then counter**: *Res je …, vendar …*, *Imate prav, toda …*.', '**Disagree politely**: *S tem se ne strinjam povsem*, *Jaz to vidim nekoliko drugače*.', '**Steer the discussion**: *Vrnimo se k temi* (let’s get back to the topic).'],
        examples: [['Res je drago, vendar se splača.', 'It’s true it’s expensive, but it pays off.'], ['S tem se ne strinjam povsem.', 'I don’t entirely agree with that.']],
        drills: [{ p: 'to agree: ___ se', a: ['strinjati'] }, { p: 'but, however: ___', a: ['vendar', 'toda'] }] },
    ],
    texts: [
      { title: 'Pouk na daljavo: mnenje', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Po eni strani je pouk na daljavo učencem na podeželju dal nove možnosti, po drugi strani pa nima vsak dom dobrega interneta.', 'On the one hand, distance teaching gave pupils in the countryside new opportunities; on the other, not every home has good internet.'], ['Čeprav se iz videov lahko veliko naučimo, učitelja nič ne more nadomestiti.', 'Although we can learn a lot from videos, nothing can replace a teacher.'], ['Po mojem mnenju je torej najbolje združiti oboje.', 'In my opinion, then, it is best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
