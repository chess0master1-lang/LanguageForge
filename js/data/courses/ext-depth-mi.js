import { depthBlock } from './_depth.js';

// Māori B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples authored
// for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_MI = depthBlock('mi', 30, {
  conn: { label: 'Ahakoa, kia … ai, nō reira', can: ['Use ahakoa … tonu', 'Use kia … ai for purpose', 'Use nō reira, engari, hei āpiti atu'],
    words: [ ['hei āpiti atu', 'in addition; moreover', 'phrase']],
    summary: 'Ahakoa e ua ana, i haere tonu mātou ki te hīkoi (although it was raining, we still went for a walk); Ka maranga moata ahau kia kore ai au e tōmuri (I get up early so as not to be late).',
    body: ['**Although**: *ahakoa …*, often with *tonu* (still) in the main clause.', '**Purpose**: *kia … ai*: *kia kore ai au e tōmuri* (so that I won’t be late).', '**Linking**: *nō reira* (therefore), *engari* (but), *hei āpiti atu* (moreover).'],
    ex: [['Ahakoa e ua ana, i haere tonu mātou ki te hīkoi.', 'Although it was raining, we still went for a walk.'], ['Ahakoa te ua, i haere tonu te tākaro.', 'Despite the rain, the game still went ahead.'], ['Ka maranga moata ahau kia kore ai au e tōmuri.', 'I get up early so as not to be late.']],
    drills: [['although: ___', ['ahakoa']], ['therefore: nō ___', ['reira']]] },
  arg: { can: ['Use i tētahi taha … i tētahi atu taha', 'Use ki tōku whakaaro'],
    words: [['i tētahi taha', 'on the one hand', 'phrase'], ['i tētahi atu taha', 'on the other hand', 'phrase'], ['ki tōku whakaaro', 'in my opinion', 'phrase']],
    summary: 'Tuatahi, tuarua; i tētahi taha … i tētahi atu taha; ki tōku whakaaro; nō reira.',
    body: ['**Ordering**: *tuatahi, tuarua, hei āpiti atu, hei whakakapi* (to conclude).', '**Balancing**: *i tētahi taha …, i tētahi atu taha …*.', '**Positioning**: *ki tōku whakaaro* (in my opinion), *hei tauira*, *nō reira* (therefore).'],
    ex: [['I tētahi taha, he nui ngā mahi i te tāone nui; i tētahi atu taha, he utu nui te noho ki reira.', 'On the one hand there is a lot of work in the big town; on the other, living there is expensive.'], ['Ki tōku whakaaro, ko te mātauranga te mea nui rawa.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: ki tōku ___', ['whakaaro']], ['firstly: ___', ['tuatahi']]] },
  hedge: { label: 'Tērā pea, te āhua nei, e ai ki', can: ['Use tērā pea (perhaps)', 'Use te āhua nei and e ai ki ngā kōrero'],
    words: [['tērā pea', 'perhaps', 'phrase'], ['te āhua nei', 'it seems', 'phrase'], ['e ai ki', 'according to', 'phrase']],
    summary: 'Tērā pea (perhaps); Te āhua nei … (it seems …); E ai ki ngā kōrero … (according to what is said …).',
    body: ['**Probability**: *ko te tikanga* (surely, as expected), *tērā pea* (perhaps).', '**Seeming**: *te āhua nei …*.', '**Hearsay**: *e ai ki ngā kōrero …* (so it is said), *e ai ki a ia* (according to him / her).'],
    ex: [['Te āhua nei ka hikitia te hui.', 'It seems the meeting will be postponed.'], ['E ai ki ngā kōrero, kua kotahi mano tau te pakeke o tēnei whare karakia.', 'It is said that this church is a thousand years old.']],
    drills: [['perhaps: tērā ___', ['pea']], ['according to: e ai ___', ['ki']]] },
  dis: { label: 'Āe … engari', can: ['Concede with āe, … engari', 'Disagree with kāore au i te whakaae katoa'],
    words: [['whakaae', 'to agree', 'v']],
    summary: 'Āe, he utu nui, engari he whai hua (yes, it’s expensive, but it’s worthwhile); Kāore au i te whakaae katoa (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Āe, …, engari …*, *He tika tāu, engari …*.', '**Disagree politely**: *Kāore au i te whakaae katoa*, *He rerekē tōku titiro*.', '**Steer the discussion**: *Me hoki tātou ki te kaupapa* (let’s return to the topic).'],
    ex: [['Āe, he utu nui, engari he whai hua.', 'Yes, it’s expensive, but it’s worthwhile.'], ['Kāore au i te whakaae katoa ki a koe.', 'I don’t entirely agree with you.']],
    drills: [['to agree: ___', ['whakaae']], ['but: ___', ['engari']]] },
  text: { title: 'Te ako ā-ipurangi: he whakaaro', paras: [
    ['I tētahi taha, nā te ako ā-ipurangi i whai wāhi ai ngā ākonga o ngā tuawhenua ki te ako; i tētahi atu taha, kāore he ipurangi pai i ia whare.', 'On the one hand, online learning gave students in rural areas a chance to learn; on the other, not every house has good internet.'],
    ['Ahakoa he maha ngā mea ka taea te ako mai i ngā ataata, kāore he mea hei whakakapi i te kaiako.', 'Although many things can be learned from videos, nothing replaces the teacher.'],
    ['Nō reira, ki tōku whakaaro, ko te mea pai rawa he whakakotahi i ngā mea e rua.', 'Therefore, in my opinion, the best thing is to combine the two.']] },
});
