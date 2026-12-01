import { depthBlock } from './_depth.js';

// Luxembourgish B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_LB = depthBlock('lb', 21, {
  conn: { label: 'Obwuel, trotz, fir … ze', can: ['Use obwuel and trotz', 'Use fir … ze for purpose', 'Use dofir and doriwwer eraus'],
    words: [ ['trotz', 'despite', 'prep'], ['doriwwer eraus', 'moreover; beyond that', 'phrase']],
    summary: 'Obwuel et gereent huet, si mir spadséiere gaang (although it rained, we went for a walk); Trotz dem Reen huet de Match stattfonnt (despite the rain the match took place).',
    body: ['**Although**: *obwuel* sends the verb to the end; **despite**: *trotz* + dative.', '**Purpose**: *fir … ze* + infinitive: *Ech stinn fréi op, fir net ze spéit ze kommen*.', '**Linking**: *dofir* (that is why), *awer* (however), *doriwwer eraus* (moreover).'],
    ex: [['Obwuel et gereent huet, si mir spadséiere gaang.', 'Although it was raining, we went for a walk.'], ['Trotz dem Reen huet de Match stattfonnt.', 'Despite the rain, the match took place.'], ['Ech stinn fréi op, fir net ze spéit ze kommen.', 'I get up early so as not to be late.']],
    drills: [['although: ___', ['obwuel']], ['that is why: ___', ['dofir']]] },
  arg: { can: ['Use engersäits … anerersäits', 'Use menger Meenung no, kuerz gesot'],
    words: [['engersäits', 'on the one hand', 'adv'], ['anerersäits', 'on the other hand', 'adv'], ['menger Meenung no', 'in my opinion', 'phrase'], ['kuerz gesot', 'in short', 'phrase']],
    summary: 'Éischtens, zweetens; engersäits … anerersäits; menger Meenung no; also; kuerz gesot.',
    body: ['**Ordering**: *éischtens, zweetens, doriwwer eraus, schlussendlech* (finally).', '**Balancing**: *engersäits …, anerersäits …*.', '**Positioning**: *menger Meenung no* (in my opinion), *zum Beispill*, *also* (so), *kuerz gesot* (in short).'],
    ex: [['Engersäits bitt déi grouss Stad Aarbecht, anerersäits ass d’Liewen do deier.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Menger Meenung no ass d’Bildung am wichtegsten.', 'In my opinion, education matters most.']],
    drills: [['on the other hand: ___', ['anerersäits']], ['in short: kuerz ___', ['gesot']]] },
  hedge: { label: 'Wahrscheinlech, anscheinend, soll', can: ['Use wahrscheinlech, vläicht', 'Use anscheinend and reportative soll'],
    words: [['wahrscheinlech', 'probably', 'adv'], ['vläicht', 'perhaps', 'adv'], ['anscheinend', 'apparently', 'adv']],
    summary: 'Wahrscheinlech (probably), vläicht (perhaps), anscheinend (apparently); Hie soll ganz räich sinn (he is said to be very rich).',
    body: ['**Probability**: *sécher* (surely), *wahrscheinlech* (probably), *vläicht* (perhaps).', '**Seeming**: *anscheinend*, *et gesäit esou aus, wéi wann …* (it looks as if).', '**Hearsay**: *sollen* + infinitive: *Hie soll ganz räich sinn*.'],
    ex: [['Et gesäit esou aus, wéi wann d’Versammlung verluecht gëtt.', 'It looks as if the meeting is being postponed.'], ['Hie soll ganz räich sinn.', 'He is said to be very rich.']],
    drills: [['probably: ___', ['wahrscheinlech']], ['perhaps: ___', ['vläicht']]] },
  dis: { label: 'Zwar … mee', can: ['Concede with zwar … mee', 'Disagree with ech sinn net ganz domat d’accord'],
    words: [['zwar', 'admittedly (zwar … mee)', 'adv'], ['d’accord', 'in agreement', 'adj'], ['Awand', 'objection', 'n']],
    summary: 'Et ass zwar deier, mee et lount sech (it’s expensive, admittedly, but it pays off); Ech sinn net ganz domat d’accord (I don’t entirely agree).',
    body: ['**Concede, then counter**: *zwar …, mee …*, *Dir hutt Recht, awer …*.', '**Disagree politely**: *Ech sinn net ganz domat d’accord*, *Ech gesinn dat e bëssen anescht*.', '**Steer the discussion**: *Komme mer zréck op d’Thema* (let’s get back to the topic).'],
    ex: [['Et ass zwar deier, mee et lount sech.', 'It’s expensive, admittedly, but it pays off.'], ['Ech sinn net ganz domat d’accord.', 'I don’t entirely agree with that.']],
    drills: [['admittedly: ___', ['zwar']], ['in agreement: ___', ['d’accord', "d'accord", 'daccord']]] },
  text: { title: 'Fernunterrecht: eng Meenung', paras: [
    ['Engersäits huet de Fernunterrecht de Schüler um Land nei Méiglechkeeten ginn, anerersäits huet net all Haus e gutt Internet.', 'On the one hand, distance teaching gave pupils in the countryside new opportunities; on the other, not every house has good internet.'],
    ['Obwuel ee vu Videoe vill léiere kann, ersetzt näischt en Enseignant.', 'Although one can learn a lot from videos, nothing replaces a teacher.'],
    ['Menger Meenung no ass et also am beschten, béides ze kombinéieren.', 'In my opinion, it is therefore best to combine both.']] },
});
