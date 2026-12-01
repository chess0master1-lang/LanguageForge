import { depthBlock } from './_depth.js';

// Interlingue (Occidental) B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text.
// Original examples authored for LanguageForge; awaiting review by an experienced speaker.
export const EXT_DEPTH_ILE = depthBlock('ile', 14, {
  conn: { label: 'Benque, malgré, por', can: ['Use benque and malgré', 'Use por + infinitive for purpose', 'Use dunc, contrari, in plu'],
    words: [ ['malgré', 'despite', 'prep'], ['in plu', 'moreover', 'phrase']],
    summary: 'Benque it pluvet, noi promenat (although it was raining, we went for a walk); Malgré li pluvie, li lude evenit (despite the rain the match took place).',
    body: ['**Although**: *benque* + clause; **despite**: *malgré* + noun.', '**Purpose**: *por* + infinitive or *por que* + clause: *Yo leva me tost por ne arivar tard*.', '**Linking**: *dunc* (therefore), *contrari* (on the contrary), *in plu* (moreover).'],
    ex: [['Benque it pluvet, noi promenat.', 'Although it was raining, we went for a walk.'], ['Malgré li pluvie, li lude evenit.', 'Despite the rain, the match took place.'], ['Yo leva me tost por ne arivar tard.', 'I get up early so as not to arrive late.']],
    drills: [['although: ___', ['benque']], ['despite: ___', ['malgré', 'malgre']]] },
  arg: { can: ['Use de un látere … de altri látere', 'Use secun me, in resumé'],
    words: [['de un látere', 'on the one hand', 'phrase'], ['de altri látere', 'on the other hand', 'phrase'], ['secun me', 'in my opinion', 'phrase'], ['in resumé', 'in short', 'phrase']],
    summary: 'In prim; de un látere … de altri látere; secun me; dunc; in resumé.',
    body: ['**Ordering**: *in prim, in duesim loc, in plu, finalmen*.', '**Balancing**: *de un látere …, de altri látere …*.', '**Positioning**: *secun me* (in my opinion), *por exemple*, *dunc* (therefore), *in resumé* (in short).'],
    ex: [['De un látere, li grand cité ofere labor; de altri látere, li vive ta es car.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Secun me, li education es li max important.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: secun ___', ['me']], ['in short: in ___', ['resumé', 'resume']]] },
  hedge: { label: 'Probabilmen, fórsan, it sembla', can: ['Use probabilmen, fórsan', 'Use it sembla que and on di que'],
    words: [['probabilmen', 'probably', 'adv'], ['fórsan', 'perhaps', 'adv']],
    summary: 'Probabilmen (probably), fórsan (perhaps); It sembla que … (it seems that …); On di que … (it is said that …).',
    body: ['**Probability**: *certmen* (certainly), *probabilmen* (probably), *fórsan* (perhaps).', '**Seeming**: *it sembla que …*.', '**Hearsay**: *on di que …* (people say that).'],
    ex: [['It sembla que li reunion va esser ajornat.', 'It seems the meeting will be postponed.'], ['On di que ti eclesia have mill annus.', 'It is said that this church is a thousand years old.']],
    drills: [['perhaps: ___', ['fórsan', 'forsan']], ['probably: ___', ['probabilmen']]] },
  dis: { label: 'It es ver … ma', can: ['Concede with it es ver que … ma', 'Disagree with yo ne es completmen de acorde'],
    words: [['de acorde', 'in agreement', 'phrase'], ['objection', 'objection', 'n']],
    summary: 'It es ver que it es car, ma it vale li pena (it’s true it’s expensive, but it’s worth it); Yo ne es completmen de acorde (I don’t entirely agree).',
    body: ['**Concede, then counter**: *It es ver que …, ma …*.', '**Disagree politely**: *Yo ne es completmen de acorde*, *Yo vide it un poc altrimen*.', '**Steer the discussion**: *Lass nos retornar al tema* (let’s get back to the topic).'],
    ex: [['It es ver que it es car, ma it vale li pena.', 'It’s true it’s expensive, but it’s worth it.'], ['Yo ne es completmen de acorde con te.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: de ___', ['acorde']], ['but: ___', ['ma']]] },
  text: { title: 'Li instruction a distantie: un opinion', paras: [
    ['De un látere, li instruction a distantie dat nov possibilitás al scolanes del villages; de altri látere, ne omni dom have un bon conexion.', 'On the one hand, distance teaching gave village pupils new possibilities; on the other, not every home has a good connection.'],
    ['Benque on posse aprender mult de videos, nequó remplazza un instructor.', 'Although one can learn a lot from videos, nothing replaces a teacher.'],
    ['Dunc, secun me, li max bon es combinar li du.', 'So, in my opinion, the best thing is to combine the two.']] },
});
