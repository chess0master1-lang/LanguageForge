import { depthBlock } from './_depth.js';

// Ido B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples authored
// for LanguageForge; awaiting review by an experienced speaker.
export const EXT_DEPTH_IDO = depthBlock('ido', 14, {
  conn: { label: 'Quankam, malgre, por', can: ['Use quankam and malgre', 'Use por + infinitive for purpose', 'Use do, kontree, pluse'],
    words: [ ['malgre', 'despite', 'prep'], ['kontree', 'on the contrary', 'adv'],],
    summary: 'Quankam pluvis, ni promenis (although it was raining, we went for a walk); Malgre la pluvo, la ludo eventis (despite the rain the match took place).',
    body: ['**Although**: *quankam* + clause; **despite**: *malgre* + noun.', '**Purpose**: *por* + infinitive or *por ke* + volitive: *Me levas frue por ne arivar tarde*.', '**Linking**: *do* (therefore), *kontree* (on the contrary), *pluse* (moreover).'],
    ex: [['Quankam pluvis, ni promenis.', 'Although it was raining, we went for a walk.'], ['Malgre la pluvo, la ludo eventis.', 'Despite the rain, the match took place.'], ['Me levas frue por ne arivar tarde.', 'I get up early so as not to arrive late.']],
    drills: [['although: ___', ['quankam']], ['despite: ___', ['malgre']]] },
  arg: { can: ['Use de un latero … de altra latero', 'Use segun me, resume'],
    words: [['de un latero', 'on the one hand', 'phrase'], ['de altra latero', 'on the other hand', 'phrase'], ['segun me', 'in my opinion', 'phrase'], ['resume', 'in short', 'adv']],
    summary: 'Unesme, duesme; de un latero … de altra latero; segun me; do; resume.',
    body: ['**Ordering**: *unesme, duesme, pluse, fine* (finally).', '**Balancing**: *de un latero …, de altra latero …*.', '**Positioning**: *segun me* (in my opinion), *exemple*, *do* (therefore), *resume* (in short).'],
    ex: [['De un latero, la granda urbo ofras laboro; de altra latero, la vivo ibe esas chera.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Segun me, la eduko esas la maxim importanta.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: segun ___', ['me']], ['firstly: ___', ['unesme']]] },
  hedge: { label: 'Probable, forsan, semblas', can: ['Use probable, forsan', 'Use semblas ke and on dicas ke'],
    words: [['forsan', 'perhaps', 'adv'], ['semblas ke', 'it seems that', 'phrase']],
    summary: 'Probable (probably), forsan (perhaps); Semblas ke … (it seems that …); On dicas ke … (it is said that …).',
    body: ['**Probability**: *certe* (certainly), *probable* (probably), *forsan* (perhaps).', '**Seeming**: *semblas ke …*.', '**Hearsay**: *on dicas ke …* (people say that).'],
    ex: [['Semblas ke la kunveno prokrastesos.', 'It seems the meeting will be postponed.'], ['On dicas ke ica kirko havas mil yari.', 'It is said that this church is a thousand years old.']],
    drills: [['perhaps: ___', ['forsan']], ['it seems that: ___ ke', ['semblas']]] },
  dis: { label: 'Esas vera … ma', can: ['Concede with esas vera ke … ma', 'Disagree with me ne esas tote konsenta'],
    words: [['konsenta', 'in agreement', 'adj'], ['objeciono', 'objection', 'n']],
    summary: 'Esas vera ke ol esas chera, ma ol valoras (it’s true it’s expensive, but it’s worth it); Me ne esas tote konsenta (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Esas vera ke …, ma …*.', '**Disagree politely**: *Me ne esas tote konsenta*, *Me vidas ol kelke altre*.', '**Steer the discussion**: *Ni retroiru a la temo* (let’s get back to the topic).'],
    ex: [['Esas vera ke ol esas chera, ma ol valoras.', 'It’s true it’s expensive, but it’s worth it.'], ['Me ne esas tote konsenta kun vu.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['konsenta']], ['but: ___', ['ma']]] },
  text: { title: 'Instruktado de fore: opiniono', paras: [
    ['De un latero, instruktado de fore donis nova posibiliesi a la skolani di la vilaji; de altra latero, ne omna domo havas bona konekto.', 'On the one hand, distance teaching gave village pupils new possibilities; on the other, not every house has a good connection.'],
    ['Quankam on povas lernar multo de videi, nulo remplasas instruktisto.', 'Although one can learn a lot from videos, nothing replaces a teacher.'],
    ['Do, segun me, la maxim bona esas kombinar la du.', 'So, in my opinion, the best thing is to combine the two.']] },
});
