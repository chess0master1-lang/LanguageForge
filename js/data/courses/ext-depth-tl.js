import { depthBlock } from './_depth.js';

// Filipino (Tagalog) B2 → C1 depth (connectors, argument, hedging with daw / raw, disagreement) with a C1 opinion
// text. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_TL = depthBlock('tl', 23, {
  conn: { label: 'Kahit, sa kabila ng, para', can: ['Use kahit and sa kabila ng', 'Use para / upang for purpose', 'Use kaya, sa halip, bukod dito'],
    words: [['sa kabila ng', 'despite', 'phrase'], ['upang', 'in order to (formal)', 'conj'], ['sa halip', 'instead', 'phrase'], ['bukod dito', 'besides; moreover', 'phrase']],
    summary: 'Kahit umuulan, lumabas pa rin kami (even though it was raining, we still went out); Sa kabila ng ulan, natuloy ang laro (despite the rain the game went ahead).',
    body: ['**Although / even though**: *kahit (na)* + clause, often with *pa rin* (still); **despite**: *sa kabila ng* + noun.', '**Purpose**: *para* (everyday) or *upang* (formal) + clause: *Maaga akong gumigising para hindi ako mahuli*.', '**Linking**: *kaya* (so, that is why), *sa halip* (instead), *bukod dito* (moreover).'],
    ex: [['Kahit umuulan, lumabas pa rin kami.', 'Even though it was raining, we still went out.'], ['Sa kabila ng ulan, natuloy ang laro.', 'Despite the rain, the game went ahead.'], ['Maaga akong gumigising para hindi ako mahuli.', 'I wake up early so that I won’t be late.']],
    drills: [['despite: sa ___ ng', ['kabila']], ['even though: ___', ['kahit']]] },
  arg: { can: ['Use sa isang banda … sa kabilang banda', 'Use sa aking palagay, samakatuwid, sa madaling salita'],
    words: [['sa isang banda', 'on the one hand', 'phrase'], ['sa kabilang banda', 'on the other hand', 'phrase'], ['sa aking palagay', 'in my opinion', 'phrase'], ['sa madaling salita', 'in short', 'phrase']],
    summary: 'Una, ikalawa; sa isang banda … sa kabilang banda; sa aking palagay; samakatuwid; sa madaling salita.',
    body: ['**Ordering**: *una, ikalawa, bukod dito, sa huli* (finally).', '**Balancing**: *sa isang banda …, sa kabilang banda …*.', '**Positioning**: *sa aking palagay* (in my opinion), *halimbawa*, *samakatuwid* (therefore), *sa madaling salita* (in short).'],
    ex: [['Sa isang banda, nag-aalok ng trabaho ang malaking lungsod; sa kabilang banda, mahal ang buhay doon.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Sa aking palagay, ang edukasyon ang pinakamahalaga.', 'In my opinion, education matters most.']],
    drills: [['therefore: ___', ['samakatuwid']], ['on the other hand: sa ___ banda', ['kabilang']]] },
  hedge: { label: 'Siguro, mukha, daw', can: ['Use siguro, marahil', 'Use mukhang and daw / raw for hearsay'],
    words: [['marahil', 'perhaps; probably', 'adv'], ['mukhang', 'it seems; looks like', 'adv'], ['daw', 'reportedly; they say (raw after vowels)', 'part'], ['pinaniniwalaan', 'is believed', 'v']],
    summary: 'Siguro (maybe, probably), marahil (perhaps); Mukhang … (it seems …); Mayaman daw siya (he is reportedly rich).',
    body: ['**Probability**: *tiyak* (surely), *siguro* (maybe, probably), *marahil* (perhaps, formal).', '**Seeming**: *mukhang* + clause: *Mukhang ipagpapaliban ang pulong*.', '**Hearsay**: the particle *daw* / *raw* marks reported information: *Mayaman daw siya*; formal distance: *pinaniniwalaang …* (it is believed that).'],
    ex: [['Mukhang ipagpapaliban ang pulong.', 'It seems the meeting will be postponed.'], ['Mayaman daw siya.', 'He is reportedly rich.'], ['Pinaniniwalaang isang libong taon na ang simbahang ito.', 'This church is believed to be a thousand years old.']],
    drills: [['reportedly (particle): ___', ['daw', 'raw']], ['it seems: ___', ['mukhang', 'mukha']]] },
  dis: { label: 'Totoo … pero', can: ['Concede with totoo na … pero', 'Disagree with hindi ako lubos na sang-ayon'],
    words: [['sang-ayon', 'in agreement', 'adj'], ['pagtutol', 'objection', 'n']],
    summary: 'Totoo na mahal ito, pero sulit (it’s true it’s expensive, but it’s worth it); Hindi ako lubos na sang-ayon sa inyo (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Totoo na …, pero …*, *May punto kayo, ngunit …* (you have a point, but …).', '**Disagree politely**: *Hindi ako lubos na sang-ayon*, *Iba nang kaunti ang tingin ko rito*.', '**Steer the discussion**: *Balikan natin ang paksa* (let’s get back to the topic).'],
    ex: [['Totoo na mahal ito, pero sulit.', 'It’s true it’s expensive, but it’s worth it.'], ['Hindi ako lubos na sang-ayon sa inyo.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['sang-ayon', 'sangayon']], ['let’s go back to the topic: ___ natin ang paksa', ['balikan']]] },
  text: { title: 'Pag-aaral online: isang opinyon', paras: [
    ['Sa isang banda, nabigyan ng pag-aaral online ng bagong pagkakataon ang mga estudyante sa probinsya; sa kabilang banda, hindi lahat ng bahay ay may maayos na internet.', 'On the one hand, online learning gave students in the provinces new opportunities; on the other, not every home has good internet.'],
    ['Kahit marami kang matututuhan sa mga video, walang makapapalit sa guro.', 'Even though you can learn a lot from videos, nothing can replace a teacher.'],
    ['Samakatuwid, sa aking palagay, pinakamainam na pagsamahin ang dalawa.', 'Therefore, in my opinion, it is best to combine the two.']] },
});
