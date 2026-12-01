import { depthBlock } from './_depth.js';

// Occitan (Lengadocian) B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_OC = depthBlock('oc', 20, {
  conn: { label: 'Encara que, malgrat, per', can: ['Use encara que and malgrat', 'Use per + infinitive / per que + subjunctive', 'Use doncas, al contrari, a mai'],
    words: [ ['malgrat', 'despite', 'prep'], ['al contrari', 'on the contrary', 'phrase']],
    summary: 'Encara que plogava, sèm anats passejar (although it was raining, we went for a walk); Malgrat la pluèja, lo match se jogèt (despite the rain the match was played).',
    body: ['**Although**: *encara que* + subjunctive or indicative; **despite**: *malgrat* + noun.', '**Purpose**: *per* + infinitive or *per que* + subjunctive: *Me lèvi d’ora per arribar pas tard*.', '**Linking**: *doncas* (so), *al contrari* (on the contrary), *a mai d’aquò* (moreover).'],
    ex: [['Encara que plogava, sèm anats passejar.', 'Although it was raining, we went for a walk.'], ['Malgrat la pluèja, lo match se jogèt.', 'Despite the rain, the match was played.'], ['Me lèvi d’ora per arribar pas tard.', 'I get up early so as not to arrive late.']],
    drills: [['despite: ___', ['malgrat']], ['so, therefore: ___', ['doncas']]] },
  arg: { can: ['Use d’un costat … de l’autre', 'Use segon ieu, en resumit'],
    words: [['d’un costat', 'on the one hand', 'phrase'], ['de l’autre costat', 'on the other hand', 'phrase'], ['segon ieu', 'in my opinion', 'phrase'], ['en resumit', 'in short', 'phrase']],
    summary: 'D’en primièr; d’un costat … de l’autre costat; segon ieu; doncas; en resumit.',
    body: ['**Ordering**: *d’en primièr, puèi, a mai d’aquò, per acabar*.', '**Balancing**: *d’un costat …, de l’autre (costat) …*.', '**Positioning**: *segon ieu* (in my opinion), *per exemple*, *doncas* (so), *en resumit* (in short).'],
    ex: [['D’un costat, la vila granda ofrís de trabalh; de l’autre, la vida i es cara.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Segon ieu, l’educacion es lo mai important.', 'In my opinion, education is what matters most.']],
    drills: [['in my opinion: segon ___', ['ieu']], ['in short: en ___', ['resumit']]] },
  hedge: { label: 'Benlèu, sembla, se ditz', can: ['Use benlèu, probablament', 'Use sembla que and se ditz que'],
    words: [['benlèu', 'perhaps', 'adv'], ['probablament', 'probably', 'adv'], ['se ditz que', 'it is said that', 'phrase']],
    summary: 'Benlèu (perhaps), probablament (probably); Sembla que … (it seems that …); Se ditz que … (it is said that …).',
    body: ['**Probability**: *segur* (surely), *probablament* (probably), *benlèu* (perhaps).', '**Seeming**: *sembla que …*.', '**Hearsay and distance**: *se ditz que …*, *çò ditz* (so they say).'],
    ex: [['Sembla que la reünion serà remandada.', 'It seems the meeting will be postponed.'], ['Se ditz que la glèisa a mila ans.', 'The church is said to be a thousand years old.']],
    drills: [['perhaps: ___', ['benlèu', 'benleu']], ['it seems that: ___ que', ['sembla']]] },
  dis: { label: 'Es vertat … mas', can: ['Concede with es vertat que … mas', 'Disagree with soi pas del tot d’acòrdi'],
    words: [['d’acòrdi', 'in agreement', 'adj'], ['objeccion', 'objection', 'n']],
    summary: 'Es vertat qu’es car, mas o val (it’s true it’s expensive, but it’s worth it); Soi pas del tot d’acòrdi (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Es vertat que …, mas …*, *As rason, pasmens …*.', '**Disagree politely**: *Soi pas del tot d’acòrdi*, *Ieu o vesi un pauc autrament*.', '**Steer the discussion**: *Tornem al subjècte* (let’s get back to the subject).'],
    ex: [['Es vertat qu’es car, mas o val.', 'It’s true it’s expensive, but it’s worth it.'], ['Soi pas del tot d’acòrdi amb tu.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['d’acòrdi', "d'acòrdi", 'dacordi']], ['but: ___', ['mas']]] },
  text: { title: 'L’ensenhament a distància: una opinion', paras: [
    ['D’un costat, l’ensenhament a distància donèt de possibilitats novèlas als escolans dels vilatges; de l’autre, totes los ostals an pas una bona connexion.', 'On the one hand, distance teaching gave village pupils new possibilities; on the other, not every home has a good connection.'],
    ['Encara que se pòsca aprene fòrça de las vidèos, res remplaça pas un regent.', 'Although one can learn a lot from videos, nothing replaces a teacher.'],
    ['Doncas, segon ieu, lo melhor es de mesclar las doas causas.', 'So, in my opinion, the best thing is to combine the two.']] },
});
