import { depthBlock } from './_depth.js';

// Samoan B2 → C1 depth (connectors, argument, hedging with fai mai, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_SM = depthBlock('sm', 26, {
  conn: { label: 'E ui lava, ina ia, o lea', can: ['Use e ui lava (ina) … ae', 'Use ina ia for purpose', 'Use o lea, ae, e le gata i lea'],
    words: [ ['ina ia', 'so that', 'conj'], ['e le gata i lea', 'not only that; moreover', 'phrase']],
    summary: 'E ui lava ina sa timu, ae sa matou o lava e savalivali (although it was raining, we still went for a walk); Ou te ala vave ina ia ou le tuai (I get up early so as not to be late).',
    body: ['**Although**: *e ui lava (ina) …, ae …*.', '**Purpose**: *ina ia* + clause: *ina ia ou le tuai*.', '**Linking**: *o lea* (therefore), *ae* (but), *e le gata i lea* (moreover).'],
    ex: [['E ui lava ina sa timu, ae sa matou o lava e savalivali.', 'Although it was raining, we still went for a walk.'], ['Ou te ala vave ina ia ou le tuai.', 'I get up early so as not to be late.']],
    drills: [['so that: ina ___', ['ia']], ['therefore: o ___', ['lea']]] },
  arg: { can: ['Use i le tasi itu … i le isi itu', 'Use i lo’u manatu'],
    words: [['i le tasi itu', 'on the one hand', 'phrase'], ['i le isi itu', 'on the other hand', 'phrase'], ['i lo’u manatu', 'in my opinion', 'phrase']],
    summary: 'Muamua, lona lua; i le tasi itu … i le isi itu; i lo’u manatu; o lea.',
    body: ['**Ordering**: *muamua, lona lua, e le gata i lea, mulimuli ane* (finally).', '**Balancing**: *i le tasi itu …, i le isi itu …*.', '**Positioning**: *i lo’u manatu* (in my opinion), *mo se faata’ita’iga* (for example), *o lea* (therefore).'],
    ex: [['I le tasi itu, e tele galuega i le taulaga tele; i le isi itu, e taugata le olaga iina.', 'On the one hand there is a lot of work in the big town; on the other, life there is expensive.'], ['I lo’u manatu, o le a’oa’oga e sili ona taua.', 'In my opinion, education is the most important.']],
    drills: [['on the other hand: i le ___ itu', ['isi']], ['first: ___', ['muamua']]] },
  hedge: { label: 'Atonu, e foliga mai, fai mai', can: ['Use atonu (perhaps)', 'Use e foliga mai and fai mai'],
    words: [['atonu', 'perhaps', 'adv'], ['e foliga mai', 'it seems', 'phrase'], ['fai mai', 'they say; reportedly', 'phrase']],
    summary: 'Atonu (perhaps); E foliga mai … (it seems …); Fai mai … (they say …).',
    body: ['**Probability**: *e mautinoa* (it is certain), *atonu* (perhaps).', '**Seeming**: *e foliga mai …*.', '**Hearsay**: *fai mai …* (they say, reportedly).'],
    ex: [['E foliga mai o le a tolopo le fono.', 'It seems the meeting will be postponed.'], ['Fai mai e afe tausaga le matua o lenei falesa.', 'They say this church is a thousand years old.']],
    drills: [['perhaps: ___', ['atonu']], ['they say: fai ___', ['mai']]] },
  dis: { label: 'E moni … ae', can: ['Concede with e moni … ae', 'Disagree with ou te le o malie atoatoa'],
    words: [['malie', 'agreeing; satisfied', 'adj']],
    summary: 'E moni e taugata, ae aoga (true, it’s expensive, but it’s useful); Ou te le o malie atoatoa (I don’t fully agree).',
    body: ['**Concede, then counter**: *E moni …, ae …*.', '**Disagree politely**: *Ou te le o malie atoatoa*, *E ese teisi lo’u manatu*.', '**Steer the discussion**: *Tatou toe foi i le autu* (let’s return to the topic).'],
    ex: [['E moni e taugata, ae aoga.', 'True, it’s expensive, but it’s useful.'], ['Ou te le o malie atoatoa i lau tala.', 'I don’t fully agree with what you say.']],
    drills: [['true: e ___', ['moni']], ['but: ___', ['ae']]] },
  text: { title: 'A’oa’oga i luga o le initaneti: se manatu', paras: [
    ['I le tasi itu, ua maua e tamaiti a’oga i nu’u le avanoa e a’oa’o ai i le initaneti; i le isi itu, e le o fale uma e lelei ai le initaneti.', 'On the one hand, students in villages got the chance to learn online; on the other, the internet is not good in every house.'],
    ['E ui lava e tele mea e mafai ona a’oa’oina mai vitio, ae leai se mea e suitulaga i le faia’oga.', 'Although many things can be learned from videos, nothing takes the place of the teacher.'],
    ['O lea, i lo’u manatu, e sili ona lelei le tu’ufa’atasia o mea e lua.', 'Therefore, in my opinion, combining the two is best.']] },
});
