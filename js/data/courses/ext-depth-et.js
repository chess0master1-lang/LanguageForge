import { depthBlock } from './_depth.js';

// Estonian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_ET = depthBlock('et', 25, {
  conn: { label: 'Kuigi, hoolimata, et', can: ['Use kuigi and + elative hoolimata', 'Use et for purpose', 'Use seepärast, seevastu, lisaks'],
    words: [ ['hoolimata', 'despite (after elative)', 'postp'], ['seepärast', 'that is why', 'adv'], ['seevastu', 'in contrast', 'adv']],
    summary: 'Kuigi sadas vihma, läksime jalutama (although it rained, we went for a walk); Vihmast hoolimata mäng toimus (despite the rain the match took place).',
    body: ['**Although**: *kuigi / ehkki* + clause; **despite**: elative + *hoolimata* (*vihmast hoolimata*).', '**Purpose**: *et* + clause, or *et mitte* + infinitive: *Ärkan vara, et mitte hiljaks jääda*.', '**Linking**: *seepärast* (that is why), *seevastu* (in contrast), *lisaks* (in addition).'],
    ex: [['Kuigi sadas vihma, läksime jalutama.', 'Although it was raining, we went for a walk.'], ['Vihmast hoolimata mäng toimus.', 'Despite the rain, the match took place.'], ['Ärkan vara, et mitte hiljaks jääda.', 'I wake up early so as not to be late.']],
    drills: [['although: ___', ['kuigi', 'ehkki']], ['despite the rain: vihmast ___', ['hoolimata']]],
    mistake: ['Vihm hoolimata mäng toimus.', 'Vihmast hoolimata mäng toimus.', 'hoolimata follows the elative: vihmast.'] },
  arg: { can: ['Use ühelt poolt … teiselt poolt', 'Use minu arvates, seega, lühidalt'],
    words: [['ühelt poolt', 'on the one hand', 'phrase'], ['teiselt poolt', 'on the other hand', 'phrase'], ['minu arvates', 'in my opinion', 'phrase'], ['lühidalt', 'in short', 'adv']],
    summary: 'Esiteks, teiseks; ühelt poolt … teiselt poolt; minu arvates; seega; lühidalt.',
    body: ['**Ordering**: *esiteks, teiseks, lisaks, lõpuks* (finally).', '**Balancing**: *ühelt poolt …, teiselt poolt …*.', '**Positioning**: *minu arvates* (in my opinion), *näiteks*, *seega* (so), *lühidalt* (in short).'],
    ex: [['Ühelt poolt pakub suurlinn tööd, teiselt poolt on elu seal kallis.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Minu arvates on haridus kõige olulisem.', 'In my opinion, education matters most.']],
    drills: [['firstly: ___', ['esiteks']], ['so, therefore: ___', ['seega']]] },
  hedge: { label: 'Tõenäoliselt, tundub, arvatakse', can: ['Use tõenäoliselt, võib-olla, ilmselt', 'Use tundub, et and arvatakse, et'],
    words: [['tõenäoliselt', 'probably', 'adv'], ['ilmselt', 'apparently; evidently', 'adv'], ['tundub', 'it seems', 'v'], ['arvatakse', 'it is thought', 'v']],
    summary: 'Tõenäoliselt (probably), ilmselt (apparently); Tundub, et … (it seems that …); Arvatakse, et … (it is thought that …).',
    body: ['**Probability**: *kindlasti* (surely), *tõenäoliselt* (probably), *võib-olla* (perhaps), *vaevalt* (hardly).', '**Seeming**: *tundub, et …*, *ilmselt* (apparently).', '**Distance**: *arvatakse, et …*, and for hearsay the quotative *-vat* from unit 11: *Ta olevat rikas* (he is said to be rich).'],
    ex: [['Tundub, et koosolek lükatakse edasi.', 'It seems the meeting will be postponed.'], ['Arvatakse, et see kirik on tuhat aastat vana.', 'This church is thought to be a thousand years old.']],
    drills: [['probably: ___', ['tõenäoliselt']], ['it seems that: ___, et', ['tundub']]] },
  dis: { label: 'Tõsi … aga', can: ['Concede with tõsi … aga', 'Disagree with ma ei ole päris nõus'],
    words: [['tõsi', 'true; admittedly', 'adj'], ['nõus', 'in agreement', 'adj'], ['vastuväide', 'objection', 'n']],
    summary: 'Tõsi, see on kallis, aga see tasub end ära (admittedly it’s expensive, but it pays off); Ma ei ole teiega päris nõus (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Tõsi, …, aga …*, *Teil on õigus, kuid …*.', '**Disagree politely**: *Ma ei ole päris nõus*, *Ma näen seda veidi teisiti*.', '**Steer the discussion**: *Pöördume tagasi teema juurde* (let’s get back to the topic).'],
    ex: [['Tõsi, see on kallis, aga see tasub end ära.', 'Admittedly it’s expensive, but it pays off.'], ['Ma ei ole teiega päris nõus.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['nõus']], ['objection: ___', ['vastuväide']]] },
  text: { title: 'Kaugõpe: arvamus', paras: [
    ['Ühelt poolt andis kaugõpe maakoolide õpilastele uusi võimalusi, teiselt poolt ei ole igas kodus head internetti.', 'On the one hand, distance learning gave rural pupils new opportunities; on the other, not every home has good internet.'],
    ['Kuigi videotest saab palju õppida, ei asenda miski õpetajat.', 'Although you can learn a lot from videos, nothing replaces a teacher.'],
    ['Seega on minu arvates kõige parem mõlemat ühendada.', 'So, in my opinion, it is best to combine both.']] },
});
