import { depthBlock } from './_depth.js';

// Waray B2 → C1 depth (connectors, argument, hedging with kuno, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_WAR = depthBlock('war', 14, {
  conn: { label: 'Bisan kun, basi, salit', can: ['Use bisan kun … gihapon', 'Use basi for purpose', 'Use salit, kundi, dugang pa'],
    words: [ ['basi', 'so that', 'conj'], ['dugang pa', 'moreover', 'phrase']],
    summary: 'Bisan kun nauran, nagbaktas gihapon kami (even though it was raining, we still went for a walk); Nabangon ako hin aga basi diri ako maulahi (I get up early so I won’t be late).',
    body: ['**Even though**: *bisan kun …, gihapon …*.', '**Purpose**: *basi* + clause: *basi diri ako maulahi*.', '**Linking**: *salit* (so), *kundi* (but), *dugang pa* (moreover).'],
    ex: [['Bisan kun nauran, nagbaktas gihapon kami.', 'Even though it was raining, we still went for a walk.'], ['Bisan kun nauran, nagpadayon gihapon an hampang.', 'Even though it was raining, the game still went on.'], ['Nabangon ako hin aga basi diri ako maulahi.', 'I get up early so that I won’t be late.']],
    drills: [['so that: ___', ['basi']], ['so, therefore: ___', ['salit']]] },
  arg: { can: ['Use ha usa nga bahin … ha usa pa nga bahin', 'Use para ha akon'],
    words: [['ha usa nga bahin', 'on the one hand', 'phrase'], ['ha usa pa nga bahin', 'on the other hand', 'phrase'], ['para ha akon', 'in my view', 'phrase']],
    summary: 'Siyahan, ikaduha; ha usa nga bahin … ha usa pa nga bahin; para ha akon; salit; ha halipot nga pagsiring.',
    body: ['**Ordering**: *siyahan, ikaduha, dugang pa, ha kataposan* (finally).', '**Balancing**: *ha usa nga bahin …, ha usa pa nga bahin …*.', '**Positioning**: *para ha akon* (in my view), *pananglitan*, *salit* (so), *ha halipot nga pagsiring* (in short).'],
    ex: [['Ha usa nga bahin, an dako nga syudad naghahatag hin trabaho; ha usa pa nga bahin, mahal an pagkinabuhi didto.', 'On the one hand the big city gives work; on the other, life there is expensive.'], ['Para ha akon, an edukasyon an pinakaimportante.', 'In my view, education is the most important.']],
    drills: [['in my view: para ha ___', ['akon']], ['for example: ___', ['pananglitan']]] },
  hedge: { label: 'Bangin, baga, kuno', can: ['Use bangin (maybe)', 'Use baga and the hearsay particle kuno'],
    words: [['bangin', 'maybe', 'adv'], ['baga', 'it seems; looks like', 'adv'], ['kuno', 'reportedly (particle)', 'part']],
    summary: 'Bangin (maybe); Baga … (it seems …); … kuno (reportedly).',
    body: ['**Probability**: *sigurado* (sure), *bangin* (maybe).', '**Seeming**: *baga …*.', '**Hearsay**: the particle *kuno* marks reported information.'],
    ex: [['Baga ma-postpone an miting.', 'It seems the meeting will be postponed.'], ['Usa ka yukot kuno ka tuig an edad hini nga simbahan.', 'This church is reportedly a thousand years old.']],
    drills: [['reportedly (particle): ___', ['kuno']], ['maybe: ___', ['bangin']]] },
  dis: { label: 'Tinuod … kundi', can: ['Concede with tinuod nga … kundi', 'Disagree with diri ako bug-os nga uyon'],
    words: [['uyon', 'in agreement; to agree', 'adj']],
    summary: 'Tinuod nga mahal, kundi takos (it’s true it’s expensive, but it’s worth it); Diri ako bug-os nga uyon (I don’t fully agree).',
    body: ['**Concede, then counter**: *Tinuod nga …, kundi …*.', '**Disagree politely**: *Diri ako bug-os nga uyon*, *Iba gutiay an akon pagkita*.', '**Steer the discussion**: *Balikan naton an topiko* (let’s go back to the topic).'],
    ex: [['Tinuod nga mahal, kundi takos.', 'It’s true it’s expensive, but it’s worth it.'], ['Diri ako bug-os nga uyon ha imo.', 'I don’t fully agree with you.']],
    drills: [['in agreement: ___', ['uyon']], ['but: ___', ['kundi', 'pero']]] },
  text: { title: 'Pag-aram ha internet: usa nga opinyon', paras: [
    ['Ha usa nga bahin, an pag-aram ha internet naghatag hin higayon ha mga estudyante ha baryo; ha usa pa nga bahin, diri ngatanan nga balay may-ada maopay nga internet.', 'On the one hand, studying online gave village students a chance; on the other, not every house has good internet.'],
    ['Bisan kun damu an mahibabaroan tikang ha mga video, waray makakasaliwan ha magturutdo.', 'Even though a lot can be learned from videos, nothing can replace a teacher.'],
    ['Salit, para ha akon, pinakamaopay nga hiusahon an duha.', 'So, in my view, it is best to combine the two.']] },
});
