import { depthBlock } from './_depth.js';

// Sardinian (Logudorese-based common written forms) B2 → C1 depth (connectors, argument, hedging, disagreement) with a
// C1 opinion text. Sardinian varies widely by area. Original examples authored for LanguageForge; awaiting
// native-speaker review.
export const EXT_DEPTH_SC = depthBlock('sc', 14, {
  conn: { label: 'Mancari, a dispetu de, pro', can: ['Use mancari and a dispetu de', 'Use pro + infinitive for purpose', 'Use duncas, imbetzes, in prus'],
    words: [ ['a dispetu de', 'despite', 'phrase'], ['in prus', 'moreover', 'phrase']],
    summary: 'Mancari pioghiat, semus essidos a caminare (even though it was raining, we went out for a walk); A dispetu de s’abba, sa partida s’est giogada (despite the rain the match was played).',
    body: ['**Although**: *mancari* + clause; **despite**: *a dispetu de* + noun.', '**Purpose**: *pro* + infinitive: *Mi pesu chitzo pro no arribare tardu*.', '**Linking**: *duncas* (so), *imbetzes* (instead, on the other hand), *in prus* (moreover).'],
    ex: [['Mancari pioghiat, semus essidos a caminare.', 'Even though it was raining, we went out for a walk.'], ['A dispetu de s’abba, sa partida s’est giogada.', 'Despite the rain, the match was played.'], ['Mi pesu chitzo pro no arribare tardu.', 'I get up early so as not to arrive late.']],
    drills: [['so: ___', ['duncas']], ['although: ___', ['mancari']]] },
  arg: { can: ['Use dae una banda … dae s’àtera', 'Use segundu me, in curtzu'],
    words: [['dae una banda', 'on the one hand', 'phrase'], ['dae s’àtera', 'on the other hand', 'phrase'], ['segundu me', 'in my opinion', 'phrase']],
    summary: 'In primu logu; dae una banda … dae s’àtera; segundu me; duncas; in curtzu.',
    body: ['**Ordering**: *in primu logu, a pustis, in prus, a s’ùrtimu* (finally).', '**Balancing**: *dae una banda …, dae s’àtera …*.', '**Positioning**: *segundu me* (in my opinion), *pro esempru*, *duncas* (so), *in curtzu* (in short).'],
    ex: [['Dae una banda, sa tzitade manna ofrit traballu; dae s’àtera, sa vida est cara.', 'On the one hand the big city offers work; on the other, life is expensive.'], ['Segundu me, s’istrutzione est sa cosa prus importante.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: segundu ___', ['me']], ['on the one hand: dae una ___', ['banda']]] },
  hedge: { label: 'Forsis, paret chi, narant', can: ['Use forsis', 'Use paret chi and narant chi'],
    words: [['forsis', 'perhaps', 'adv'], ['paret chi', 'it seems that', 'phrase'], ['narant chi', 'they say that', 'phrase']],
    summary: 'Forsis (perhaps); Paret chi … (it seems that …); Narant chi … (they say that …).',
    body: ['**Probability**: *de seguru* (surely), *forsis* (perhaps).', '**Seeming**: *paret chi …*.', '**Hearsay**: *narant chi …* (they say that).'],
    ex: [['Paret chi sa riunione at a èssere rinviada.', 'It seems the meeting will be postponed.'], ['Narant chi custa crèsia tenet milli annos.', 'They say this church is a thousand years old.']],
    drills: [['perhaps: ___', ['forsis']], ['it seems that: ___ chi', ['paret']]] },
  dis: { label: 'Est beru … ma', can: ['Concede with est beru chi … ma', 'Disagree with no so de acordu de su totu'],
    words: [['de acordu', 'in agreement', 'phrase']],
    summary: 'Est beru chi est cara, ma nde balet sa pena (it’s true it’s expensive, but it’s worth it); No so de acordu de su totu (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Est beru chi …, ma …*, *As resone, però …*.', '**Disagree politely**: *No so de acordu de su totu*, *Deo la bido in àtera manera*.', '**Steer the discussion**: *Torremus a s’argumentu* (let’s get back to the topic).'],
    ex: [['Est beru chi est cara, ma nde balet sa pena.', 'It’s true it’s expensive, but it’s worth it.'], ['No so de acordu de su totu cun tegus.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: de ___', ['acordu']], ['it’s true: est ___', ['beru']]] },
  text: { title: 'Sa scola a distàntzia: un’opinione', paras: [
    ['Dae una banda, sa scola a distàntzia at dadu possibilidades noas a sos istudentes de sas biddas; dae s’àtera, no totu sas domos tenent una bona connessione.', 'On the one hand, distance schooling gave village students new possibilities; on the other, not every house has a good connection.'],
    ['Mancari si potzat imparare meda dae sos vìdeos, nudda podet leare su logu de unu maistru.', 'Although one can learn a lot from videos, nothing can take the place of a teacher.'],
    ['Duncas, segundu me, su mègius est a pònnere paris sas duas cosas.', 'So, in my opinion, the best thing is to put the two together.']] },
});
