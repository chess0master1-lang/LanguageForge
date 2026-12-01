import { V } from './_make.js';

// Galician B2 → C1 depth: reported speech, connectors, argument structure, hedging and hearsay (seica), polite
// disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_GL = {
  gl: {
    units: [
      { n: 22, level: 'B2', title: 'Dixo que…: reported speech', goal: 'Report statements and questions.', can: ['Use que and shift the tense back', 'Report yes/no questions with se'] },
      { n: 23, level: 'B2', title: 'Aínda que, a pesar de, para que: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use aínda que and a pesar de', 'Use para + infinitive / para que + subjunctive', 'Use polo tanto, en cambio, ademais'] },
      { n: 24, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use por unha banda … por outra', 'Use na miña opinión, en conclusión'] },
      { n: 25, level: 'C1', title: 'Probablemente, seica, parece que: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use probablemente, quizais', 'Use seica, ao parecer and crese que'] },
      { n: 26, level: 'C1', title: 'Si, pero…: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with é certo que … pero', 'Disagree with non estou de todo de acordo'] },
    ],
    vocab: [
      V('preguntar', 'to ask', 'v', 'essentials', 22), V('explicar', 'to explain', 'v', 'academic', 22), V('noticia', 'piece of news', 'n', 'academic', 22),
      V('a pesar de', 'despite', 'prep', 'academic', 23), V('en cambio', 'on the other hand; instead', 'phrase', 'academic', 23),
      V('por unha banda', 'on the one hand', 'phrase', 'academic', 24), V('por outra banda', 'on the other hand', 'phrase', 'academic', 24), V('na miña opinión', 'in my opinion', 'phrase', 'academic', 24), V('en conclusión', 'in conclusion', 'phrase', 'academic', 24),
      V('probablemente', 'probably', 'adv', 'academic', 25), V('seica', 'reportedly; apparently', 'adv', 'academic', 25), V('ao parecer', 'apparently', 'phrase', 'academic', 25),
      V('estar de acordo', 'to agree', 'v', 'academic', 26), V('obxección', 'objection', 'n', 'academic', 26),
    ],
    grammar: [
      { id: 'gl-depth-reported', u: 22, level: 'B2', title: 'Reported speech: que, se and the tense shift', summary: 'Dixo que viría mañá (he said he would come tomorrow); Preguntoume se falaba galego (she asked me whether I spoke Galician).',
        body: ['**que** introduces statements; after a past verb the tense shifts back: *virei* → *viría*, *falo* → *falaba*.', '**Yes/no questions** take *se*; question words stay: *Non sei onde vive*.', '**Requests** take the subjunctive: *Díxome que agardase* (he told me to wait).'],
        examples: [['Dixo que viría mañá.', 'He said that he would come tomorrow.'], ['Preguntoume se falaba galego.', 'She asked me whether I spoke Galician.'], ['Díxome que agardase.', 'He told me to wait.']],
        drills: [{ p: 'whether: ___', a: ['se'] }, { p: '“I will come” → Dixo que ___', a: ['viría', 'viria'] }] },
      { id: 'gl-depth-connectors', u: 23, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Aínda que chovía, saímos pasear (although it was raining, we went for a walk); A pesar da chuvia, xogouse o partido (despite the rain the match was played).',
        body: ['**Although**: *aínda que* + indicative (a fact) or subjunctive (a possibility); **despite**: *a pesar de* + noun.', '**Purpose**: *para* + infinitive (same subject) or *para que* + subjunctive: *Érguome cedo para non chegar tarde*.', '**Linking**: *polo tanto* (therefore), *en cambio* (on the other hand), *ademais* (moreover).'],
        examples: [['Aínda que chovía, saímos pasear.', 'Although it was raining, we went for a walk.'], ['A pesar da chuvia, xogouse o partido.', 'Despite the rain, the match was played.'], ['Érguome cedo para non chegar tarde.', 'I get up early so as not to be late.']],
        drills: [{ p: 'although: ___ que', a: ['aínda', 'ainda'] }, { p: 'despite: a ___ de', a: ['pesar'] }] },
      { id: 'gl-depth-argument', u: 24, level: 'C1', title: 'Structuring an argument', summary: 'En primeiro lugar; por unha banda … por outra banda; na miña opinión; polo tanto; en conclusión.',
        body: ['**Ordering**: *en primeiro lugar, en segundo lugar, ademais, por último*.', '**Balancing**: *por unha banda …, por outra (banda) …*.', '**Positioning**: *na miña opinión* (in my opinion), *por exemplo*, *polo tanto* (therefore), *en conclusión*.'],
        examples: [['Por unha banda, a cidade grande ofrece traballo; por outra, a vida alí é cara.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Na miña opinión, a educación é o máis importante.', 'In my opinion, education is what matters most.']],
        drills: [{ p: 'on the one hand: por unha ___', a: ['banda'] }, { p: 'in my opinion: na miña ___', a: ['opinión', 'opinion'] }] },
      { id: 'gl-depth-hedging', u: 25, level: 'C1', title: 'Hedging and hearsay', summary: 'Probablemente (probably), quizais (perhaps); Seica é moi rico (he is reportedly very rich); Parece que … ; Crese que …',
        body: ['**Probability**: *seguro* (surely), *probablemente* (probably), *quizais / se cadra* (perhaps).', '**Hearsay**: *seica* (reportedly, so they say), a very Galician word: *Seica é moi rico*; also *ao parecer* (apparently).', '**Formal distance**: *parece que …*, *crese que …* (it is believed that).'],
        examples: [['Parece que van aprazar a reunión.', 'It seems they are going to postpone the meeting.'], ['Seica é moi rico.', 'He is reportedly very rich.']],
        drills: [{ p: 'reportedly: ___', a: ['seica'] }, { p: 'perhaps: ___', a: ['quizais', 'se cadra'] }] },
      { id: 'gl-depth-disagree', u: 26, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'É certo que é caro, pero paga a pena (it’s true it’s expensive, but it’s worth it); Non estou de todo de acordo (I don’t entirely agree).',
        body: ['**Concede, then counter**: *É certo que …, pero …*, *Ten razón, mais …*.', '**Disagree politely**: *Non estou de todo de acordo*, *Eu véxoo dun xeito un pouco distinto*.', '**Steer the discussion**: *Volvamos ao tema* (let’s get back to the topic).'],
        examples: [['É certo que é caro, pero paga a pena.', 'It’s true it’s expensive, but it’s worth it.'], ['Non estou de todo de acordo contigo.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'I agree: estou de ___', a: ['acordo'] }, { p: 'it’s true that: é ___ que', a: ['certo'] }] },
    ],
    texts: [
      { title: 'O ensino a distancia: unha opinión', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Por unha banda, o ensino a distancia deulles novas oportunidades aos alumnos do rural; por outra, non todas as casas teñen boa conexión.', 'On the one hand, distance teaching gave rural pupils new opportunities; on the other, not every home has a good connection.'], ['Aínda que se pode aprender moito dos vídeos, nada substitúe un mestre.', 'Although one can learn a lot from videos, nothing replaces a teacher.'], ['Polo tanto, na miña opinión, o mellor é combinar as dúas cousas.', 'Therefore, in my opinion, the best thing is to combine the two.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine the two', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
