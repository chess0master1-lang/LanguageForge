import { depthBlock } from './_depth.js';

// Venetian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Venetian spelling
// varies; these forms avoid the ł spelling and follow common central usage. Original examples authored for
// LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_VEC = depthBlock('vec', 14, {
  conn: { label: 'Anca se, nonostante, par', can: ['Use anca se and nonostante', 'Use par + infinitive for purpose', 'Use donca and invese'],
    words: [ ['nonostante', 'despite', 'prep'], ['donca', 'so; therefore', 'adv'], ['invese', 'instead; on the other hand', 'adv']],
    summary: 'Anca se piovea, semo ndà caminar (even though it was raining, we went for a walk); Nonostante la piova, la partìa se ga xugà (despite the rain the match was played).',
    body: ['**Even though**: *anca se* + clause; **despite**: *nonostante* + noun.', '**Purpose**: *par* + infinitive: *Me levo bonora par no rivar tardi*.', '**Linking**: *donca* (so), *invese* (instead, on the other hand), *e po’* (and then, besides).'],
    ex: [['Anca se piovea, semo ndà caminar.', 'Even though it was raining, we went for a walk.'], ['Nonostante la piova, la partìa se ga xugà.', 'Despite the rain, the match was played.'], ['Me levo bonora par no rivar tardi.', 'I get up early so as not to arrive late.']],
    drills: [['so, therefore: ___', ['donca']], ['despite: ___', ['nonostante']]] },
  arg: { can: ['Use da na parte … da st’altra', 'Use secondo mi, in curto'],
    words: [['da na parte', 'on the one hand', 'phrase'], ['da st’altra', 'on the other hand', 'phrase'], ['secondo mi', 'in my opinion', 'phrase']],
    summary: 'Par prima roba; da na parte … da st’altra; secondo mi; donca; in curto.',
    body: ['**Ordering**: *par prima roba, po’, e in pi, a la fin* (finally).', '**Balancing**: *da na parte …, da st’altra …*.', '**Positioning**: *secondo mi* (in my opinion), *par esenpio*, *donca* (so), *in curto* (in short).'],
    ex: [['Da na parte, la sità granda la ofre laoro; da st’altra, la vita là la xe cara.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Secondo mi, l’istrusion la xe la roba pi inportante.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: secondo ___', ['mi']], ['on the one hand: da na ___', ['parte']]] },
  hedge: { label: 'Forse, pare che, i dise', can: ['Use forse, probabilmente', 'Use pare che and i dise che'],
    words: [['pare che', 'it seems that', 'phrase'], ['i dise che', 'they say that', 'phrase']],
    summary: 'Forse (perhaps), probabilmente (probably); Pare che … (it seems that …); I dise che … (they say that …).',
    body: ['**Probability**: *de sicuro* (surely), *probabilmente* (probably), *forse* (perhaps).', '**Seeming**: *pare che* + subjunctive.', '**Hearsay**: *i dise che …* (they say that).'],
    ex: [['Pare che la riunion la vegna rimandà.', 'It seems the meeting will be postponed.'], ['I dise che sta cesa la ga mile ani.', 'They say this church is a thousand years old.']],
    drills: [['it seems that: ___ che', ['pare']], ['they say that: i ___ che', ['dise']]] },
  dis: { label: 'Xe vero … ma', can: ['Concede with xe vero che … ma', 'Disagree with no son proprio d’acordo'],
    words: [['d’acordo', 'in agreement', 'adj']],
    summary: 'Xe vero che la xe cara, ma la val la pena (it’s true it’s expensive, but it’s worth it); No son proprio d’acordo (I don’t really agree).',
    body: ['**Concede, then counter**: *Xe vero che …, ma …*, *Te ghe rason, però …*.', '**Disagree politely**: *No son proprio d’acordo*, *Mi la vedo un fià difarente*.', '**Steer the discussion**: *Tornemo a l’argomento* (let’s get back to the topic).'],
    ex: [['Xe vero che la xe cara, ma la val la pena.', 'It’s true it’s expensive, but it’s worth it.'], ['No son proprio d’acordo co ti.', 'I don’t really agree with you.']],
    drills: [['in agreement: ___', ['d’acordo', "d'acordo", 'dacordo']], ['it’s true: xe ___', ['vero']]] },
  text: { title: 'La scuola a distansa: na opinion', paras: [
    ['Da na parte, la scuola a distansa la ga dà novi ocasion ai tosi dei paesi; da st’altra, no tute le case le ga na bona conession.', 'On the one hand, distance schooling gave the village kids new chances; on the other, not every house has a good connection.'],
    ['Anca se se pol inparar tanto dai video, gnente sostituisse un maestro.', 'Even though one can learn a lot from videos, nothing replaces a teacher.'],
    ['Donca, secondo mi, el mejo xe métar insieme le do robe.', 'So, in my opinion, the best thing is to put the two together.']] },
});
