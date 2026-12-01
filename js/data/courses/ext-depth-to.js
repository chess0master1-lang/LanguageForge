import { depthBlock } from './_depth.js';

// Tongan B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_TO = depthBlock('to', 24, {
  conn: { label: 'Neongo, koeʻuhi ke, ko ia ai', can: ['Use neongo … ka', 'Use koeʻuhi ke for purpose', 'Use ko ia ai and ka'],
    words: [ ['koeʻuhi ke', 'so that; in order to', 'phrase'],],
    summary: 'Neongo naʻe ʻuha, ka naʻa mau ʻalu pē ʻo ʻeveʻeva (although it was raining, we still went for a walk); ʻOku ou ʻā pongipongia koeʻuhi ke ʻoua ʻe tōmui (I get up early so as not to be late).',
    body: ['**Although**: *neongo …, ka …*; *pē* adds “just, anyway”.', '**Purpose**: *koeʻuhi ke* + clause.', '**Linking**: *ko ia ai* (therefore), *ka* (but).'],
    ex: [['Neongo naʻe ʻuha, ka naʻa mau ʻalu pē ʻo ʻeveʻeva.', 'Although it was raining, we still went for a walk.'], ['ʻOku ou ʻā pongipongia koeʻuhi ke ʻoua ʻe tōmui.', 'I get up early so as not to be late.']],
    drills: [['although: ___', ['neongo']], ['therefore: ko ia ___', ['ai']]] },
  arg: { can: ['Use ʻi he tafaʻaki ʻe taha … ʻi he tafaʻaki kehe', 'Use ʻi heʻeku fakakaukau'],
    words: [['ʻi he tafaʻaki ʻe taha', 'on the one hand', 'phrase'], ['ʻi heʻeku fakakaukau', 'in my opinion', 'phrase']],
    summary: 'ʻUluaki, ua; ʻi he tafaʻaki ʻe taha … ʻi he tafaʻaki kehe; ʻi heʻeku fakakaukau; ko ia ai.',
    body: ['**Ordering**: *ʻuluaki, ua, fakaʻosi* (finally).', '**Balancing**: *ʻi he tafaʻaki ʻe taha …, ʻi he tafaʻaki kehe …*.', '**Positioning**: *ʻi heʻeku fakakaukau* (in my opinion), *ko ia ai* (therefore).'],
    ex: [['ʻI he tafaʻaki ʻe taha, ʻoku lahi e ngāue ʻi he kolo lahi; ʻi he tafaʻaki kehe, ʻoku mamafa e moʻui ai.', 'On the one hand there is a lot of work in the big town; on the other, life there is expensive.'], ['ʻI heʻeku fakakaukau, ko e ako ʻa e meʻa mahuʻinga taha.', 'In my opinion, education is the most important thing.']],
    drills: [['first: ___', ['ʻuluaki', "'uluaki", 'uluaki']], ['other (side): ʻi he tafaʻaki ___', ['kehe']]] },
  hedge: { label: 'Mahalo, ʻoku hangē, ʻoku pehē', can: ['Use mahalo (perhaps)', 'Use ʻoku hangē and ʻoku pehē'],
    words: [['mahalo', 'perhaps; maybe', 'adv']],
    summary: 'Mahalo (perhaps); ʻOku hangē … (it seems …); ʻOku pehē … (it is said …).',
    body: ['**Probability**: *mahalo* (perhaps).', '**Seeming**: *ʻoku hangē …* (it looks like).', '**Hearsay**: *ʻoku pehē …* (it is said), *ʻoku nau pehē* (they say).'],
    ex: [['ʻOku hangē ʻe toloi ʻa e fakatahá.', 'It looks like the meeting will be postponed.'], ['ʻOku pehē ʻoku taʻu ʻe afe ʻa e falelotu ko ʻení.', 'It is said that this church is a thousand years old.']],
    drills: [['perhaps: ___', ['mahalo']]] },
  dis: { label: 'Moʻoni … ka', can: ['Concede with moʻoni … ka', 'Disagree politely and return to the topic'],
    words: [['loto ki ai', 'to agree with it', 'phrase']],
    summary: 'Moʻoni ʻoku mamafa, ka ʻoku ʻaonga (true, it’s expensive, but it’s useful); ʻOku ʻikai te u loto kotoa ki ai (I don’t fully agree with it).',
    body: ['**Concede, then counter**: *Moʻoni …, ka …*.', '**Disagree politely**: *ʻOku ʻikai te u loto kotoa ki ai*, *ʻOku kehe siʻi ʻeku fakakaukau*.', '**Steer the discussion**: *Tau foki ki he kaveinga* (let’s return to the topic).'],
    ex: [['Moʻoni ʻoku mamafa, ka ʻoku ʻaonga.', 'True, it’s expensive, but it’s useful.'], ['ʻOku ʻikai te u loto kotoa ki ai.', 'I don’t fully agree with it.']],
    drills: [['but: ___', ['ka']], ['true: ___', ['moʻoni', "mo'oni", 'mooni']]] },
  text: { title: 'Ako ʻi he ʻinitanetí: ha fakakaukau', paras: [
    ['ʻI he tafaʻaki ʻe taha, kuo maʻu ʻe he fānau ako ʻi he ngaahi motu ʻa e faingamālie ke ako ʻi he ʻinitanetí; ʻi he tafaʻaki kehe, ʻoku ʻikai lelei ʻa e ʻinitanetí ʻi he fale kotoa pē.', 'On the one hand, students on the islands gained the chance to learn online; on the other, the internet is not good in every house.'],
    ['Neongo ʻoku lahi e meʻa ʻe lava ke ako mei he vitioó, ka ʻoku ʻikai ha meʻa te ne fetongi ʻa e faiakó.', 'Although many things can be learned from videos, nothing can replace the teacher.'],
    ['Ko ia ai, ʻi heʻeku fakakaukau, ʻoku lelei taha ke fakatahaʻi ʻa e ongo meʻa ʻe ua.', 'Therefore, in my opinion, it is best to combine the two.']] },
});
