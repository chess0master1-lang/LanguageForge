import { depthBlock } from './_depth.js';

// Hawaiian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_HAW = depthBlock('haw', 39, {
  conn: { label: 'ʻOiai, i mea e, no laila', can: ['Use ʻoiai for “although”', 'Use i mea e … ai for purpose', 'Use no laila, akā, eia hou'],
    words: [ ['i mea e', 'in order that', 'phrase'], ['eia hou', 'moreover; furthermore', 'phrase']],
    summary: 'ʻOiai e ua ana, ua hele nō mākou e holoholo (although it was raining, we went out anyway); Ala au i ka wanaʻao i mea e lohi ʻole ai au (I wake at dawn so that I won’t be late).',
    body: ['**Although**: *ʻoiai* + clause; *nō* in the main clause adds “still, anyway”.', '**Purpose**: *i mea e … ai*: *i mea e lohi ʻole ai au* (so that I won’t be late).', '**Linking**: *no laila* (therefore), *akā* (but), *eia hou* (moreover).'],
    ex: [['ʻOiai e ua ana, ua hele nō mākou e holoholo.', 'Although it was raining, we went out anyway.'], ['Ala au i ka wanaʻao i mea e lohi ʻole ai au.', 'I wake at dawn so that I won’t be late.']],
    drills: [['although: ___', ['ʻoiai', "'oiai", 'oiai']], ['therefore: no ___', ['laila']]] },
  arg: { can: ['Use ma kekahi ʻaoʻao … ma kekahi ʻaoʻao ʻē aʻe', 'Use i koʻu manaʻo'],
    words: [['ma kekahi ʻaoʻao', 'on the one hand', 'phrase'], ['i koʻu manaʻo', 'in my opinion', 'phrase']],
    summary: 'ʻO ka mua, ʻo ka lua; ma kekahi ʻaoʻao … ma kekahi ʻaoʻao ʻē aʻe; i koʻu manaʻo; no laila.',
    body: ['**Ordering**: *ʻo ka mua, ʻo ka lua, eia hou, ʻo ka hope* (finally).', '**Balancing**: *ma kekahi ʻaoʻao …, ma kekahi ʻaoʻao ʻē aʻe …*.', '**Positioning**: *i koʻu manaʻo* (in my opinion), *e laʻa me* (for example), *no laila* (therefore).'],
    ex: [['Ma kekahi ʻaoʻao, he nui ka hana ma ke kūlanakauhale nui; ma kekahi ʻaoʻao ʻē aʻe, he pipiʻi ka noho ʻana ma laila.', 'On the one hand there is plenty of work in the big city; on the other, living there is expensive.'], ['I koʻu manaʻo, ʻo ka hoʻonaʻauao ka mea nui loa.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: i koʻu ___', ['manaʻo', "mana'o", 'manao']], ['for example: e ___ me', ['laʻa', "la'a", 'laa']]] },
  hedge: { label: 'Paha, me he mea lā, wahi a', can: ['Use paha (perhaps)', 'Use me he mea lā and wahi a lākou'],
    words: [['paha', 'perhaps; maybe', 'part'], ['me he mea lā', 'it seems; as if', 'phrase'], ['wahi a', 'according to; says', 'phrase']],
    summary: 'Paha (perhaps); Me he mea lā … (it seems …); Wahi a lākou … (they say …).',
    body: ['**Probability**: *ʻoiaʻiʻo* (truly), *paha* after the first word or phrase (perhaps).', '**Seeming**: *me he mea lā …*.', '**Hearsay**: *wahi a lākou …* (according to them), *wahi a ia* (says he / she).'],
    ex: [['Me he mea lā e hoʻopaneʻe ʻia ana ka hālāwai.', 'It seems the meeting is going to be postponed.'], ['Wahi a lākou, he kaukani makahiki ko kēia hale pule.', 'They say this church is a thousand years old.']],
    drills: [['perhaps: ___', ['paha']], ['according to them: ___ a lākou', ['wahi']]] },
  dis: { label: 'ʻOiaʻiʻo … akā', can: ['Concede with ʻoiaʻiʻo, … akā', 'Disagree with ʻaʻole au i ʻaelike loa'],
    words: [['ʻaelike', 'to agree', 'v']],
    summary: 'ʻOiaʻiʻo, he pipiʻi, akā he waiwai nō (true, it’s expensive, but it’s worth it); ʻAʻole au i ʻaelike loa me ʻoe (I don’t fully agree with you).',
    body: ['**Concede, then counter**: *ʻOiaʻiʻo, …, akā …*.', '**Disagree politely**: *ʻAʻole au i ʻaelike loa*, *He ʻokoʻa iki koʻu manaʻo*.', '**Steer the discussion**: *E hoʻi kākou i ke kumuhana* (let’s return to the topic).'],
    ex: [['ʻOiaʻiʻo, he pipiʻi, akā he waiwai nō.', 'True, it’s expensive, but it’s worth it.'], ['ʻAʻole au i ʻaelike loa me ʻoe.', 'I don’t fully agree with you.']],
    drills: [['to agree: ___', ['ʻaelike', "'aelike", 'aelike']], ['but: ___', ['akā', 'aka']]] },
  text: { title: 'Ke aʻo ʻana ma ka pūnaewele: he manaʻo', paras: [
    ['Ma kekahi ʻaoʻao, ua loaʻa i nā haumāna o ka ʻāina kuaʻāina ke kūlana e aʻo ai ma ka pūnaewele; ma kekahi ʻaoʻao ʻē aʻe, ʻaʻole maikaʻi ka pūnaewele ma nā hale a pau.', 'On the one hand, students in the countryside gained the chance to learn online; on the other, the internet is not good in every house.'],
    ['ʻOiai hiki ke aʻo i nā mea he nui ma nā wikiō, ʻaʻohe mea e pani i ke kumu.', 'Although many things can be learned from videos, nothing replaces the teacher.'],
    ['No laila, i koʻu manaʻo, ʻoi aku ka maikaʻi o ka hoʻohui ʻana i nā mea ʻelua.', 'Therefore, in my opinion, combining the two is best.']] },
});
