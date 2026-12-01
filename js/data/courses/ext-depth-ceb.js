import { depthBlock } from './_depth.js';

// Cebuano B2 → C1 depth (connectors, argument, hedging with kuno, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_CEB = depthBlock('ceb', 21, {
  conn: { label: 'Bisan, aron, busa', can: ['Use bisan (tuod) … gihapon', 'Use aron for purpose', 'Use busa, hinuon, dugang pa'],
    words: [['bisan', 'even; although', 'conj'], ['aron', 'so that; in order to', 'conj'],],
    summary: 'Bisan tuod nag-ulan, nanglakaw gihapon mi (even though it was raining, we still went for a walk); Mobangon ko og sayo aron dili ko maulahi (I get up early so I won’t be late).',
    body: ['**Although**: *bisan (tuod) …, gihapon …*; **despite**: *bisan pa sa* + noun.', '**Purpose**: *aron* + clause: *aron dili ko maulahi*.', '**Linking**: *busa* (therefore), *hinuon* (instead, rather), *dugang pa* (moreover).'],
    ex: [['Bisan tuod nag-ulan, nanglakaw gihapon mi.', 'Even though it was raining, we still went for a walk.'], ['Bisan pa sa ulan, gipadayon ang dula.', 'Despite the rain, the game went on.'], ['Mobangon ko og sayo aron dili ko maulahi.', 'I get up early so that I won’t be late.']],
    drills: [['so that: ___', ['aron']], ['therefore: ___', ['busa']]] },
  arg: { can: ['Use sa usa ka bahin … sa laing bahin', 'Use sa akong tan-aw'],
    words: [['sa usa ka bahin', 'on the one hand', 'phrase'], ['sa laing bahin', 'on the other hand', 'phrase'], ['sa akong tan-aw', 'in my view', 'phrase']],
    summary: 'Una, ikaduha; sa usa ka bahin … sa laing bahin; sa akong tan-aw; busa; sa laktod nga pagkasulti.',
    body: ['**Ordering**: *una, ikaduha, dugang pa, sa kataposan* (finally).', '**Balancing**: *sa usa ka bahin …, sa laing bahin …*.', '**Positioning**: *sa akong tan-aw* (in my view), *pananglitan*, *busa* (therefore), *sa laktod nga pagkasulti* (in short).'],
    ex: [['Sa usa ka bahin, ang dakong siyudad naghatag og trabaho; sa laing bahin, mahal ang kinabuhi didto.', 'On the one hand the big city gives work; on the other, life there is expensive.'], ['Sa akong tan-aw, ang edukasyon ang labing importante.', 'In my view, education is the most important.']],
    drills: [['in my view: sa akong ___', ['tan-aw']], ['for example: ___', ['pananglitan']]] },
  hedge: { label: 'Tingali, morag, kuno', can: ['Use basin and tingali', 'Use morag and the hearsay particle kuno'],
    words: [['tingali', 'perhaps; probably', 'adv'], ['morag', 'it seems; looks like', 'adv'], ['kuno', 'reportedly; they say (particle)', 'part']],
    summary: 'Basin / tingali (maybe, probably); Morag … (it seems …); … kuno (reportedly).',
    body: ['**Probability**: *sigurado* (sure), *tingali* (probably), *basin* (maybe).', '**Seeming**: *morag …*.', '**Hearsay**: the particle *kuno* marks reported information.'],
    ex: [['Morag i-postpone ang miting.', 'It seems the meeting will be postponed.'], ['Usa na kuno ka libo ka tuig ang edad niining simbahana.', 'This church is reportedly a thousand years old.']],
    drills: [['reportedly (particle): ___', ['kuno']], ['it seems: ___', ['morag']]] },
  dis: { label: 'Tinuod … pero', can: ['Concede with tinuod nga … pero', 'Disagree with dili ko hingpit nga mouyon'],
    words: [['mouyon', 'to agree', 'v']],
    summary: 'Tinuod nga mahal, pero sulit (it’s true it’s expensive, but it’s worth it); Dili ko hingpit nga mouyon nimo (I don’t fully agree with you).',
    body: ['**Concede, then counter**: *Tinuod nga …, pero …*.', '**Disagree politely**: *Dili ko hingpit nga mouyon*, *Lahi gamay ang akong tan-aw*.', '**Steer the discussion**: *Balikan nato ang hilisgutan* (let’s go back to the topic).'],
    ex: [['Tinuod nga mahal, pero sulit.', 'It’s true it’s expensive, but it’s worth it.'], ['Dili ko hingpit nga mouyon nimo.', 'I don’t fully agree with you.']],
    drills: [['to agree: ___', ['mouyon', 'uyon']], ['it’s true that: ___ nga', ['tinuod']]] },
  text: { title: 'Pagtuon online: usa ka opinyon', paras: [
    ['Sa usa ka bahin, ang pagtuon online naghatag og higayon sa mga estudyante sa baryo; sa laing bahin, dili tanang balay adunay maayong internet.', 'On the one hand, online study gave village students a chance; on the other, not every house has good internet.'],
    ['Bisan tuod daghan ang makat-onan gikan sa mga video, walay makapuli sa magtutudlo.', 'Even though a lot can be learned from videos, nothing can replace a teacher.'],
    ['Busa, sa akong tan-aw, labing maayo nga hiusahon ang duha.', 'Therefore, in my view, it is best to combine the two.']] },
});
