import { depthBlock } from './_depth.js';

// Sicilian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Sicilian spelling
// varies; these forms follow common modern usage. Original examples authored for LanguageForge; awaiting
// native-speaker review.
export const EXT_DEPTH_SCN = depthBlock('scn', 14, {
  conn: { label: 'Ancorchì, malgradu, pi', can: ['Use ancorchì and malgradu', 'Use pi + infinitive for purpose', 'Use dunca and anzi'],
    words: [['ancorchì', 'although', 'conj'], ['malgradu', 'despite', 'prep'], ['dunca', 'so; therefore', 'adv'], ['anzi', 'on the contrary; rather', 'adv']],
    summary: 'Ancorchì chiuvìa, jemmu a fari na passiata (although it was raining, we went for a walk); Malgradu la chiuvuta, la partita si jucau (despite the rain the match was played).',
    body: ['**Although**: *ancorchì* + clause; **despite**: *malgradu* + noun.', '**Purpose**: *pi* + infinitive: *Mi susu prestu pi nun arrivari tardu*.', '**Linking**: *dunca* (so), *anzi* (on the contrary, rather), *puru* (also).'],
    ex: [['Ancorchì chiuvìa, jemmu a fari na passiata.', 'Although it was raining, we went for a walk.'], ['Malgradu la chiuvuta, la partita si jucau.', 'Despite the rain, the match was played.'], ['Mi susu prestu pi nun arrivari tardu.', 'I get up early so as not to arrive late.']],
    drills: [['despite: ___', ['malgradu']], ['so, therefore: ___', ['dunca']]] },
  arg: { can: ['Use di na parti … di l’àutra', 'Use secunnu mia, ’n sintisi'],
    words: [['di na parti', 'on the one hand', 'phrase'], ['di l’àutra', 'on the other hand', 'phrase'], ['secunnu mia', 'in my opinion', 'phrase']],
    summary: 'Prima di tuttu; di na parti … di l’àutra; secunnu mia; dunca; ’n sintisi.',
    body: ['**Ordering**: *prima di tuttu, poi, e puru, a la fini* (finally).', '**Balancing**: *di na parti …, di l’àutra …*.', '**Positioning**: *secunnu mia* (in my opinion), *pi esempiu*, *dunca* (so), *’n sintisi* (in short).'],
    ex: [['Di na parti, la cità granni offri travagghiu; di l’àutra, la vita ddà è cara.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Secunnu mia, l’istruzzioni è la cosa cchiù mpurtanti.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: secunnu ___', ['mia']], ['on the one hand: di na ___', ['parti']]] },
  hedge: { label: 'Forsi, pari ca, dicinu', can: ['Use forsi', 'Use pari ca and dicinu ca'],
    words: [['forsi', 'perhaps', 'adv'], ['pari ca', 'it seems that', 'phrase'], ['dicinu ca', 'they say that', 'phrase']],
    summary: 'Forsi (perhaps); Pari ca … (it seems that …); Dicinu ca … (they say that …).',
    body: ['**Probability**: *di sicuru* (surely), *forsi* (perhaps).', '**Seeming**: *pari ca …*.', '**Hearsay**: *dicinu ca …* (they say that).'],
    ex: [['Pari ca la riunioni la rimannanu.', 'It seems they will postpone the meeting.'], ['Dicinu ca sta chiesa havi milli anni.', 'They say this church is a thousand years old.']],
    drills: [['perhaps: ___', ['forsi']], ['it seems that: ___ ca', ['pari']]] },
  dis: { label: 'È veru … ma', can: ['Concede with è veru ca … ma', 'Disagree with nun sugnu propriu d’accordu'],
    words: [['d’accordu', 'in agreement', 'adj']],
    summary: 'È veru ca è caru, ma vali la pena (it’s true it’s expensive, but it’s worth it); Nun sugnu propriu d’accordu (I don’t really agree).',
    body: ['**Concede, then counter**: *È veru ca …, ma …*, *Hai raggiuni, però …*.', '**Disagree politely**: *Nun sugnu propriu d’accordu*, *Iu la viju n’anticchia diversa*.', '**Steer the discussion**: *Turnamu a lu discursu* (let’s get back to the point).'],
    ex: [['È veru ca è caru, ma vali la pena.', 'It’s true it’s expensive, but it’s worth it.'], ['Nun sugnu propriu d’accordu cu tia.', 'I don’t really agree with you.']],
    drills: [['in agreement: ___', ['d’accordu', "d'accordu", 'daccordu']], ['it’s true: è ___', ['veru']]] },
  text: { title: 'La scola a distanza: n’opinioni', paras: [
    ['Di na parti, la scola a distanza detti novi occasioni a li picciotti di li paisi; di l’àutra, nun tutti li casi hannu na bona cunnissioni.', 'On the one hand, distance schooling gave the young people of the villages new chances; on the other, not every house has a good connection.'],
    ['Ancorchì si pò mparari assai di li video, nenti sustituisci un maistru.', 'Although one can learn a lot from videos, nothing replaces a teacher.'],
    ['Dunca, secunnu mia, la cosa megghiu è mettiri nzèmmula li dui.', 'So, in my opinion, the best thing is to put the two together.']] },
});
