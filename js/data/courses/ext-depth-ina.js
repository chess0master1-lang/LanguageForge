import { depthBlock } from './_depth.js';

// Interlingua B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting review by an experienced speaker.
export const EXT_DEPTH_INA = depthBlock('ina', 14, {
  conn: { label: 'Ben que, malgrado, pro', can: ['Use ben que and malgrado', 'Use pro + infinitive / a fin que for purpose', 'Use dunque, al contrario, in plus'],
    words: [['ben que', 'although', 'conj'], ['malgrado', 'despite', 'prep'],],
    summary: 'Ben que il pluveva, nos faceva un promenada (although it was raining, we went for a walk); Malgrado le pluvia, le partita habeva loco (despite the rain the match took place).',
    body: ['**Although**: *ben que* + clause; **despite**: *malgrado* + noun.', '**Purpose**: *pro* + infinitive or *a fin que* + clause: *Io me leva de bon hora pro non arrivar tarde*.', '**Linking**: *dunque* (therefore), *al contrario* (on the contrary), *in plus* (moreover).'],
    ex: [['Ben que il pluveva, nos faceva un promenada.', 'Although it was raining, we went for a walk.'], ['Malgrado le pluvia, le partita habeva loco.', 'Despite the rain, the match took place.'], ['Io me leva de bon hora pro non arrivar tarde.', 'I get up early so as not to arrive late.']],
    drills: [['although: ben ___', ['que']], ['despite: ___', ['malgrado']]] },
  arg: { can: ['Use de un latere … del altere latere', 'Use secundo me, in summa'],
    words: [['de un latere', 'on the one hand', 'phrase'], ['del altere latere', 'on the other hand', 'phrase'], ['secundo me', 'in my opinion', 'phrase'], ['in summa', 'in short', 'phrase']],
    summary: 'In prime loco; de un latere … del altere latere; secundo me; dunque; in summa.',
    body: ['**Ordering**: *in prime loco, in secunde loco, in plus, finalmente*.', '**Balancing**: *de un latere …, del altere latere …*.', '**Positioning**: *secundo me* (in my opinion), *per exemplo*, *dunque* (therefore), *in summa* (in short).'],
    ex: [['De un latere, le grande citate offere travalio; del altere latere, le vita la es car.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Secundo me, le education es le plus importante.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: secundo ___', ['me']], ['in short: in ___', ['summa']]] },
  hedge: { label: 'Probabilemente, forsan, il pare', can: ['Use probabilemente, forsan', 'Use il pare que and on dice que'],
    words: [['probabilemente', 'probably', 'adv'], ['forsan', 'perhaps', 'adv'], ['il pare que', 'it seems that', 'phrase'], ['on dice que', 'it is said that', 'phrase']],
    summary: 'Probabilemente (probably), forsan (perhaps); Il pare que … (it seems that …); On dice que … (it is said that …).',
    body: ['**Probability**: *certemente* (certainly), *probabilemente* (probably), *forsan* (perhaps).', '**Seeming**: *il pare que …*.', '**Hearsay**: *on dice que …* (people say that).'],
    ex: [['Il pare que le reunion essera adjornate.', 'It seems the meeting will be postponed.'], ['On dice que iste ecclesia ha mille annos.', 'It is said that this church is a thousand years old.']],
    drills: [['perhaps: ___', ['forsan']], ['it seems that: il ___ que', ['pare']]] },
  dis: { label: 'Il es ver … ma', can: ['Concede with il es ver que … ma', 'Disagree with io non es totalmente de accordo'],
    words: [['de accordo', 'in agreement', 'phrase'], ['objection', 'objection', 'n']],
    summary: 'Il es ver que illo es car, ma illo vale le pena (it’s true it’s expensive, but it’s worth it); Io non es totalmente de accordo (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Il es ver que …, ma …*, *Tu ha ration, totevia …*.', '**Disagree politely**: *Io non es totalmente de accordo*, *Io lo vide un poco differentemente*.', '**Steer the discussion**: *Retornemos al thema* (let’s get back to the topic).'],
    ex: [['Il es ver que illo es car, ma illo vale le pena.', 'It’s true it’s expensive, but it’s worth it.'], ['Io non es totalmente de accordo con te.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: de ___', ['accordo']], ['but: ___', ['ma']]] },
  text: { title: 'Le inseniamento a distantia: un opinion', paras: [
    ['De un latere, le inseniamento a distantia dava nove possibilitates al scholares del villages; del altere latere, non omne casa ha un bon connexion.', 'On the one hand, distance teaching gave village pupils new possibilities; on the other, not every home has a good connection.'],
    ['Ben que on pote apprender multo ab le videos, nihil reimplacia un professor.', 'Although one can learn a lot from videos, nothing replaces a teacher.'],
    ['Dunque, secundo me, le melior es combinar le duo.', 'So, in my opinion, the best thing is to combine the two.']] },
});
