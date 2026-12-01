import { depthBlock } from './_depth.js';

// Minangkabau B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_MIN = depthBlock('min', 20, {
  conn: { label: 'Walaupun, supayo, jadi', can: ['Use walaupun … tatap', 'Use supayo for purpose', 'Use jadi, malahan, salain itu'],
    words: [ ['supayo', 'so that', 'conj'], ['malahan', 'instead; on the contrary', 'adv'], ['salain itu', 'besides that; moreover', 'phrase']],
    summary: 'Walaupun hujan, kami tatap pai bajalan-jalan (although it was raining, we still went for a walk); Ambo jago pagi-pagi supayo indak talambek (I get up early so as not to be late).',
    body: ['**Although**: *walaupun …, tatap …*.', '**Purpose**: *supayo* + clause: *supayo indak talambek*.', '**Linking**: *jadi* (so), *malahan* (instead, on the contrary), *salain itu* (moreover).'],
    ex: [['Walaupun hujan, kami tatap pai bajalan-jalan.', 'Although it was raining, we still went for a walk.'], ['Walaupun hujan, patandiangan tatap dilanjuikan.', 'Although it was raining, the match still went on.'], ['Ambo jago pagi-pagi supayo indak talambek.', 'I get up early so as not to be late.']],
    drills: [['so that: ___', ['supayo']], ['although: ___', ['walaupun']]] },
  arg: { can: ['Use di ciek sisi … di sisi lain', 'Use manuruik ambo, singkeknyo'],
    words: [['di ciek sisi', 'on the one hand', 'phrase'], ['di sisi lain', 'on the other hand', 'phrase'], ['manuruik ambo', 'in my opinion', 'phrase']],
    summary: 'Partamo, kaduo; di ciek sisi … di sisi lain; manuruik ambo; jadi; singkeknyo.',
    body: ['**Ordering**: *partamo, kaduo, salain itu, akhianyo* (finally).', '**Balancing**: *di ciek sisi …, di sisi lain …*.', '**Positioning**: *manuruik ambo* (in my opinion), *contohnyo*, *jadi* (so), *singkeknyo* (in short).'],
    ex: [['Di ciek sisi, kota gadang manyadioan karajo; di sisi lain, iduik di sinan maha.', 'On the one hand the big city provides work; on the other, life there is expensive.'], ['Manuruik ambo, pandidikan nan paliang pantiang.', 'In my opinion, education is the most important.']],
    drills: [['in my opinion: manuruik ___', ['ambo']], ['on the other hand: di sisi ___', ['lain']]] },
  hedge: { label: 'Mungkin, kalihatannyo, kecek urang', can: ['Use mungkin and kalihatannyo', 'Report hearsay with kecek urang'],
    words: [['kalihatannyo', 'it seems', 'adv'], ['kecek urang', 'people say', 'phrase']],
    summary: 'Mungkin (perhaps); Kalihatannyo … (it seems …); Kecek urang … (people say …).',
    body: ['**Probability**: *pasti* (surely), *mungkin* (perhaps).', '**Seeming**: *kalihatannyo …*.', '**Hearsay**: *kecek urang …* (people say).'],
    ex: [['Kalihatannyo rapek ka diundua.', 'It seems the meeting will be postponed.'], ['Kecek urang, musajik ko alah barumua saribu tahun.', 'People say this mosque is a thousand years old.']],
    drills: [['it seems: ___', ['kalihatannyo']], ['people say: kecek ___', ['urang']]] },
  dis: { label: 'Batua … tapi', can: ['Concede with batua … tapi', 'Disagree with ambo indak sapanuahnyo satuju'],
    words: [['satuju', 'to agree', 'v']],
    summary: 'Batua maha, tapi sapadan (true, it’s expensive, but worth it); Ambo indak sapanuahnyo satuju (I don’t fully agree).',
    body: ['**Concede, then counter**: *Batua …, tapi …*.', '**Disagree politely**: *Ambo indak sapanuahnyo satuju*, *Ambo mancaliak dari sisi lain*.', '**Steer the discussion**: *Mari baliak ka pokok pambicaraan* (let’s get back to the main point).'],
    ex: [['Batua maha, tapi sapadan.', 'True, it’s expensive, but worth it.'], ['Ambo indak sapanuahnyo satuju jo angku.', 'I don’t fully agree with you.']],
    drills: [['to agree: ___', ['satuju']], ['but: ___', ['tapi']]] },
  text: { title: 'Baraja daring: pandapek', paras: [
    ['Di ciek sisi, baraja daring mambari kasampatan ka anak-anak di kampuang; di sisi lain, indak sadoalah rumah punyo internet nan rancak.', 'On the one hand, online learning gave village children a chance; on the other, not every house has good internet.'],
    ['Walaupun banyak nan bisa dipalajari dari video, indak ado nan bisa manggantian guru.', 'Although much can be learned from videos, nothing can replace a teacher.'],
    ['Jadi, manuruik ambo, nan paliang rancak adolah manggabuangan kaduonyo.', 'So, in my opinion, the best is to combine both.']] },
});
