import { depthBlock } from './_depth.js';

// Mauritian Creole B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text, in the Lortograf
// Kreol Morisien. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_MFE = depthBlock('mfe', 28, {
  conn: { label: 'Mem si, malgre, pou', can: ['Use mem si and malgre', 'Use pou + clause for purpose', 'Use alor, okontrer, anplis'],
    words: [ ['malgre', 'despite', 'prep'], ['okontrer', 'on the contrary', 'adv'], ['anplis', 'moreover', 'adv']],
    summary: 'Mem si lapli ti pe tonbe, nou ti al promne (even though it was raining, we went for a walk); Malgre lapli, match-la inn fer (despite the rain the match took place).',
    body: ['**Even though**: *mem si* + clause; **despite**: *malgre* + noun.', '**Purpose**: *pou* + clause: *Mo lev boner pou mo pa arive tar*.', '**Linking**: *alor* (so), *okontrer* (on the contrary), *anplis* (moreover).'],
    ex: [['Mem si lapli ti pe tonbe, nou ti al promne.', 'Even though it was raining, we went for a walk.'], ['Malgre lapli, match-la inn fer.', 'Despite the rain, the match took place.'], ['Mo lev boner pou mo pa arive tar.', 'I get up early so that I don’t arrive late.']],
    drills: [['despite: ___', ['malgre']], ['moreover: ___', ['anplis']]] },
  arg: { can: ['Use enn kote … lot kote', 'Use dapre mwa, anbref'],
    words: [['enn kote', 'on the one hand', 'phrase'], ['lot kote', 'on the other hand', 'phrase'], ['dapre mwa', 'in my opinion', 'phrase'], ['anbref', 'in short', 'adv']],
    summary: 'Premie; enn kote … lot kote; dapre mwa; alor; anbref.',
    body: ['**Ordering**: *premie, deziem, anplis, finalman*.', '**Balancing**: *enn kote …, lot kote …*.', '**Positioning**: *dapre mwa* (in my opinion), *par egzanp*, *alor* (so), *anbref* (in short).'],
    ex: [['Enn kote, lavil ofer travay; lot kote, lavi la ser.', 'On the one hand the city offers work; on the other, life there is expensive.'], ['Dapre mwa, ledikasion li pli inportan.', 'In my opinion, education is the most important.']],
    drills: [['in my opinion: dapre ___', ['mwa']], ['in short: ___', ['anbref']]] },
  hedge: { label: 'Petet, sanble, dimounn dir', can: ['Use petet and probableman', 'Use sanble ki and dimounn dir ki'],
    words: [['petet', 'perhaps', 'adv'], ['sanble ki', 'it seems that', 'phrase']],
    summary: 'Petet (perhaps); Sanble ki … (it seems that …); Dimounn dir ki … (people say that …).',
    body: ['**Probability**: *sirman* (surely), *probableman* (probably), *petet* (perhaps).', '**Seeming**: *sanble ki …*.', '**Hearsay**: *dimounn dir ki …* (people say that).'],
    ex: [['Sanble ki zot pou ranvwar renion-la.', 'It seems they will postpone the meeting.'], ['Dimounn dir ki sa legliz-la ena mil an.', 'People say this church is a thousand years old.']],
    drills: [['perhaps: ___', ['petet']], ['it seems that: ___ ki', ['sanble']]] },
  dis: { label: 'Li vre … me', can: ['Concede with li vre ki … me', 'Disagree with mo pa tou-a-fe dakor'],
    words: [['dakor', 'in agreement', 'adj']],
    summary: 'Li vre ki li ser, me li vo lapenn (it’s true it’s expensive, but it’s worth it); Mo pa tou-a-fe dakor (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Li vre ki …, me …*, *To ena rezon, me …*.', '**Disagree politely**: *Mo pa tou-a-fe dakor*, *Mo trouv sa enn ti pe diferan*.', '**Steer the discussion**: *Anou retourn lor sizet-la* (let’s get back to the topic).'],
    ex: [['Li vre ki li ser, me li vo lapenn.', 'It’s true it’s expensive, but it’s worth it.'], ['Mo pa tou-a-fe dakor ar twa.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['dakor']], ['but: ___', ['me']]] },
  text: { title: 'Lekol lor internet: enn lopinion', paras: [
    ['Enn kote, lekol lor internet inn donn zelev dan bann vilaz enn sans pou aprann; lot kote, pa tou lakaz ki ena enn bon koneksion.', 'On the one hand, school over the internet gave pupils in villages a chance to learn; on the other, not every house has a good connection.'],
    ['Mem si nou kapav aprann boukou dan video, nanie pa kapav ranplas enn profeser.', 'Even though we can learn a lot from videos, nothing can replace a teacher.'],
    ['Alor, dapre mwa, pli bon se met lede ansam.', 'So, in my opinion, the best is to put the two together.']] },
});
