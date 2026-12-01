import { depthBlock } from './_depth.js';

// Hiligaynon B2 → C1 depth (connectors, argument, hedging with kuno, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_HIL = depthBlock('hil', 26, {
  conn: { label: 'Bisan, agod, gani', can: ['Use bisan … gihapon', 'Use agod for purpose', 'Use gani, kundi, dugang pa'],
    words: [['agod', 'so that', 'conj'], ['dugang pa', 'moreover', 'phrase']],
    summary: 'Bisan nag-ulan, naglakat gihapon kami (even though it was raining, we still went for a walk); Nagabangon ako sang aga agod indi ako maulihi (I get up early so I won’t be late).',
    body: ['**Even though**: *bisan …, gihapon …*.', '**Purpose**: *agod* + clause: *agod indi ako maulihi*.', '**Linking**: *gani* (so, that is why), *kundi / pero* (but), *dugang pa* (moreover).'],
    ex: [['Bisan nag-ulan, naglakat gihapon kami.', 'Even though it was raining, we still went for a walk.'], ['Bisan nag-ulan, nagpadayon gihapon ang hampang.', 'Even though it was raining, the game still went on.'], ['Nagabangon ako sang aga agod indi ako maulihi.', 'I get up early so that I won’t be late.']],
    drills: [['so that: ___', ['agod']], ['so, that is why: ___', ['gani']]] },
  arg: { can: ['Use sa isa ka bahin … sa pihak nga bahin', 'Use sa akon panan-aw'],
    words: [['sa isa ka bahin', 'on the one hand', 'phrase'], ['sa pihak nga bahin', 'on the other hand', 'phrase'], ['sa akon panan-aw', 'in my view', 'phrase']],
    summary: 'Una, ikaduha; sa isa ka bahin … sa pihak nga bahin; sa akon panan-aw; gani; sa malip-ot.',
    body: ['**Ordering**: *una, ikaduha, dugang pa, sa katapusan* (finally).', '**Balancing**: *sa isa ka bahin …, sa pihak nga bahin …*.', '**Positioning**: *sa akon panan-aw* (in my view), *halimbawa*, *gani* (so), *sa malip-ot* (in short).'],
    ex: [['Sa isa ka bahin, ang daku nga siyudad nagahatag sang obra; sa pihak nga bahin, mahal ang pagkabuhi didto.', 'On the one hand the big city gives work; on the other, life there is expensive.'], ['Sa akon panan-aw, ang edukasyon ang pinakaimportante.', 'In my view, education is the most important.']],
    drills: [['in my view: sa akon ___', ['panan-aw']], ['for example: ___', ['halimbawa']]] },
  hedge: { label: 'Siguro, daw, kuno', can: ['Use siguro and basi', 'Use daw and the hearsay particle kuno'],
    words: [['daw', 'seems; looks like', 'adv'], ['kuno', 'reportedly (particle)', 'part']],
    summary: 'Siguro (probably), basi (maybe); Daw … (it seems …); … kuno (reportedly).',
    body: ['**Probability**: *sigurado* (sure), *siguro* (probably), *basi* (maybe).', '**Seeming**: *daw …*.', '**Hearsay**: the particle *kuno* marks reported information.'],
    ex: [['Daw ma-postpone ang miting.', 'It seems the meeting will be postponed.'], ['Isa ka libo kuno ka tuig ang edad sining simbahan.', 'This church is reportedly a thousand years old.']],
    drills: [['reportedly (particle): ___', ['kuno']], ['it seems: ___', ['daw']]] },
  dis: { label: 'Matuod … pero', can: ['Concede with matuod nga … pero', 'Disagree with indi ako bug-os nga nagakasugot'],
    words: [['nagakasugot', 'agreeing; in agreement', 'v']],
    summary: 'Matuod nga mahal, pero takus (it’s true it’s expensive, but it’s worth it); Indi ako bug-os nga nagakasugot (I don’t fully agree).',
    body: ['**Concede, then counter**: *Matuod nga …, pero …*.', '**Disagree politely**: *Indi ako bug-os nga nagakasugot*, *Iban gamay ang akon panan-aw*.', '**Steer the discussion**: *Balikan naton ang topiko* (let’s go back to the topic).'],
    ex: [['Matuod nga mahal, pero takus.', 'It’s true it’s expensive, but it’s worth it.'], ['Indi ako bug-os nga nagakasugot sa imo.', 'I don’t fully agree with you.']],
    drills: [['it’s true that: ___ nga', ['matuod']], ['but: ___', ['pero', 'kundi']]] },
  text: { title: 'Pagtuon sa internet: isa ka opinyon', paras: [
    ['Sa isa ka bahin, ang pagtuon sa internet naghatag sang higayon sa mga estudyante sa uma; sa pihak nga bahin, indi tanan nga balay may maayo nga internet.', 'On the one hand, studying online gave students in rural areas a chance; on the other, not every house has good internet.'],
    ['Bisan madamo ang matun-an halin sa mga video, wala sang makabulos sa manunudlo.', 'Even though a lot can be learned from videos, nothing can replace a teacher.'],
    ['Gani, sa akon panan-aw, pinakamaayo nga ipaambit ang duha.', 'So, in my view, it is best to combine the two.']] },
});
