import { depthBlock } from './_depth.js';

// Friulian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_FUR = depthBlock('fur', 14, {
  conn: { label: 'Ancje se, malgrât, par', can: ['Use ancje se and malgrât', 'Use par + infinitive for purpose', 'Use duncje, invezit, par di plui'],
    words: [ ['malgrât', 'despite', 'prep'], ['par di plui', 'moreover', 'phrase']],
    summary: 'Ancje se al ploveve, o sin lâts a cjaminâ (even though it was raining, we went for a walk); Malgrât la ploie, la partide si à zuiade (despite the rain the match was played).',
    body: ['**Even though**: *ancje se* + clause; **despite**: *malgrât* + noun.', '**Purpose**: *par* + infinitive: *O jevi adore par no rivâ tart*.', '**Linking**: *duncje* (so), *invezit* (instead, on the other hand), *par di plui* (moreover).'],
    ex: [['Ancje se al ploveve, o sin lâts a cjaminâ.', 'Even though it was raining, we went for a walk.'], ['Malgrât la ploie, la partide si à zuiade.', 'Despite the rain, the match was played.'], ['O jevi adore par no rivâ tart.', 'I get up early so as not to arrive late.']],
    drills: [['despite: ___', ['malgrât', 'malgrat']], ['so: ___', ['duncje']]] },
  arg: { can: ['Use di une bande … di chê altre', 'Use seont me, in curt'],
    words: [['di une bande', 'on the one hand', 'phrase'], ['di chê altre', 'on the other hand', 'phrase'], ['seont me', 'in my opinion', 'phrase']],
    summary: 'Prin di dut; di une bande … di chê altre; seont me; duncje; in curt.',
    body: ['**Ordering**: *prin di dut, po, par di plui, ae fin* (finally).', '**Balancing**: *di une bande …, di chê altre …*.', '**Positioning**: *seont me* (in my opinion), *par esempli*, *duncje* (so), *in curt* (in short).'],
    ex: [['Di une bande, la citât grande e ufrìs lavôr; di chê altre, la vite e je cjare.', 'On the one hand the big city offers work; on the other, life is expensive.'], ['Seont me, la istruzion e je la robe plui impuartante.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: seont ___', ['me']], ['on the one hand: di une ___', ['bande']]] },
  hedge: { label: 'Forsit, al somee, a disin', can: ['Use forsit', 'Use al somee che and a disin che'],
    words: [['forsit', 'perhaps', 'adv'], ['al somee che', 'it seems that', 'phrase'], ['a disin che', 'they say that', 'phrase']],
    summary: 'Forsit (perhaps); Al somee che … (it seems that …); A disin che … (they say that …).',
    body: ['**Probability**: *di sigûr* (surely), *probabilmentri* (probably), *forsit* (perhaps).', '**Seeming**: *al somee che …*.', '**Hearsay**: *a disin che …* (they say that).'],
    ex: [['Al somee che la riunion e vignarà spostade.', 'It seems the meeting will be postponed.'], ['A disin che cheste glesie e à mil agns.', 'They say this church is a thousand years old.']],
    drills: [['perhaps: ___', ['forsit']], ['it seems that: al ___ che', ['somee']]] },
  dis: { label: 'Al è vêr … ma', can: ['Concede with al è vêr che … ma', 'Disagree with no soi dal dut dacuardi'],
    words: [['dacuardi', 'in agreement', 'adj']],
    summary: 'Al è vêr che e je cjare, ma e vâl la pene (it’s true it’s expensive, but it’s worth it); No soi dal dut dacuardi (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Al è vêr che …, ma …*, *Tu âs reson, però …*.', '**Disagree politely**: *No soi dal dut dacuardi*, *Jo le viôt un pôc in mût diferent*.', '**Steer the discussion**: *Tornìn al argoment* (let’s get back to the topic).'],
    ex: [['Al è vêr che e je cjare, ma e vâl la pene.', 'It’s true it’s expensive, but it’s worth it.'], ['No soi dal dut dacuardi cun te.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['dacuardi']], ['it’s true: al è ___', ['vêr', 'ver']]] },
  text: { title: 'La scuele a distance: une opinion', paras: [
    ['Di une bande, la scuele a distance e à dât gnovis pussibilitâts ai students dai paîs; di chê altre, no dutis lis cjasis a àn une buine conession.', 'On the one hand, distance schooling gave village students new possibilities; on the other, not every house has a good connection.'],
    ['Ancje se si pues imparâ tant dai video, nuie al sostituìs un mestri.', 'Even though one can learn a lot from videos, nothing replaces a teacher.'],
    ['Duncje, seont me, il miôr al è meti dongje lis dôs robis.', 'So, in my opinion, the best thing is to bring the two together.']] },
});
