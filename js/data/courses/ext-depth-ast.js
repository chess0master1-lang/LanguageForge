import { depthBlock } from './_depth.js';

// Asturian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_AST = depthBlock('ast', 14, {
  conn: { label: 'Anque, a pesar de, pa', can: ['Use anque and a pesar de', 'Use pa + infinitive / pa que + subjunctive', 'Use poro, en cambiu, amás'],
    words: [ ['a pesar de', 'despite', 'prep'],],
    summary: 'Anque llovía, salimos a pasiar (although it was raining, we went for a walk); A pesar de la lluvia, el partíu xugóse (despite the rain the match was played).',
    body: ['**Although**: *anque* + indicative (a fact) or subjunctive (a possibility); **despite**: *a pesar de* + noun.', '**Purpose**: *pa* + infinitive or *pa que* + subjunctive: *Llevántome ceo pa nun llegar tarde*.', '**Linking**: *poro* (therefore), *en cambiu* (on the other hand), *amás* (moreover).'],
    ex: [['Anque llovía, salimos a pasiar.', 'Although it was raining, we went for a walk.'], ['A pesar de la lluvia, el partíu xugóse.', 'Despite the rain, the match was played.'], ['Llevántome ceo pa nun llegar tarde.', 'I get up early so as not to be late.']],
    drills: [['although: ___', ['anque']], ['therefore: ___', ['poro']]] },
  arg: { can: ['Use per un llau … per otru llau', 'Use na mio opinión, en resume'],
    words: [['per un llau', 'on the one hand', 'phrase'], ['per otru llau', 'on the other hand', 'phrase'], ['na mio opinión', 'in my opinion', 'phrase'], ['en resume', 'in short; to sum up', 'phrase']],
    summary: 'En primer llugar; per un llau … per otru llau; na mio opinión; poro; en resume.',
    body: ['**Ordering**: *en primer llugar, en segundu llugar, amás, pa terminar*.', '**Balancing**: *per un llau …, per otru (llau) …*.', '**Positioning**: *na mio opinión* (in my opinion), *por exemplu*, *poro* (therefore), *en resume* (to sum up).'],
    ex: [['Per un llau, la ciudá grande ofrez trabayu; per otru, la vida ellí ye cara.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Na mio opinión, la educación ye lo más importante.', 'In my opinion, education is what matters most.']],
    drills: [['on the one hand: per un ___', ['llau']], ['in my opinion: na mio ___', ['opinión', 'opinion']]] },
  hedge: { label: 'Probablemente, quiciabes, paez', can: ['Use probablemente, quiciabes', 'Use paez que and según dicen'],
    words: [['quiciabes', 'perhaps', 'adv'], ['paez que', 'it seems that', 'phrase'], ['según dicen', 'reportedly; so they say', 'phrase']],
    summary: 'Probablemente (probably), quiciabes (perhaps); Paez que … (it seems that …); según dicen (so they say).',
    body: ['**Probability**: *seguro* (surely), *probablemente* (probably), *quiciabes* (perhaps).', '**Seeming**: *paez que …*.', '**Hearsay and distance**: *según dicen* (so they say), *créese que …* (it is believed that).'],
    ex: [['Paez que van aplazar la xunta.', 'It seems they are going to postpone the meeting.'], ['Según dicen, ye mui ricu.', 'So they say, he is very rich.']],
    drills: [['perhaps: ___', ['quiciabes']], ['it seems that: ___ que', ['paez']]] },
  dis: { label: 'Ye verdá … pero', can: ['Concede with ye verdá que … pero', 'Disagree with nun toi del too d’alcuerdu'],
    words: [['alcuerdu', 'agreement', 'n'], ['oxeción', 'objection', 'n']],
    summary: 'Ye verdá que ye caro, pero merez la pena (it’s true it’s expensive, but it’s worth it); Nun toi del too d’alcuerdu (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Ye verdá que …, pero …*, *Tienes razón, sicasí …*.', '**Disagree politely**: *Nun toi del too d’alcuerdu*, *Yo veolo d’otra manera*.', '**Steer the discussion**: *Volvamos al tema* (let’s get back to the topic).'],
    ex: [['Ye verdá que ye caro, pero merez la pena.', 'It’s true it’s expensive, but it’s worth it.'], ['Nun toi del too d’alcuerdu contigo.', 'I don’t entirely agree with you.']],
    drills: [['agreement: d’___', ['alcuerdu']], ['it’s true: ye ___', ['verdá', 'verda']]] },
  text: { title: 'La enseñanza a distancia: una opinión', paras: [
    ['Per un llau, la enseñanza a distancia dio nueves oportunidaes a los escolinos de les aldees; per otru, non toles cases tienen bona conexón.', 'On the one hand, distance teaching gave village pupils new opportunities; on the other, not every house has a good connection.'],
    ['Anque se pue deprender muncho de los vídeos, nada nun sustitúi a un maestru.', 'Although one can learn a lot from videos, nothing replaces a teacher.'],
    ['Poro, na mio opinión, lo meyor ye combinar les dos coses.', 'Therefore, in my opinion, the best thing is to combine the two.']] },
});
