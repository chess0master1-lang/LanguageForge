import { depthBlock } from './_depth.js';

// Uyghur B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text; romanisation in ULY like
// the main course. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_UG = depthBlock('ug', 21, {
  conn: { label: 'بولسىمۇ، قارىماي، ئۈچۈن', can: ['Use -ghan bolsimu and + dative qarimay', 'Use -masliq üchün for purpose', 'Use shunga, lëkin, uningdin bashqa'],
    words: [['قارىماي', 'despite', 'postp', 'qarimay'], ['ئۇنىڭدىن باشقا', 'besides that', 'phrase', 'uningdin bashqa']],
    summary: 'يامغۇر ياغقان بولسىمۇ، بىز ساياھەتكە چىقتۇق (although it rained, we went out for a walk); يامغۇرغا قارىماي، مۇسابىقە ئۆتكۈزۈلدى (despite the rain the match was held).',
    body: ['**Although**: verb + *-غان بولسىمۇ*; **despite**: noun + dative + *قارىماي*.', '**Purpose**: *-ماسلىق ئۈچۈن* (so as not to) / *-ش ئۈچۈن* (in order to).', '**Linking**: *شۇڭا* (so), *لېكىن* (but), *ئۇنىڭدىن باشقا* (besides).'],
    ex: [['يامغۇر ياغقان بولسىمۇ، بىز ساياھەتكە چىقتۇق.', 'yamghur yaghqan bolsimu, biz sayahetke chiqtuq. — Although it rained, we went out for a walk.'], ['يامغۇرغا قارىماي، مۇسابىقە ئۆتكۈزۈلدى.', 'yamghurgha qarimay, musabiqe ötküzüldi. — Despite the rain, the match was held.'], ['كېچىكىپ قالماسلىق ئۈچۈن بالدۇر تۇرىمەن.', 'këchikip qalmasliq üchün baldur turimen. — I get up early so as not to be late.']],
    drills: [['despite: ___', ['قارىماي', 'qarimay']], ['so: ___', ['شۇڭا', 'shunga']]] },
  arg: { can: ['Use bir tereptin … yene bir tereptin', 'Use mëningche, qisqisi'],
    words: [['بىر تەرەپتىن', 'on the one hand', 'phrase', 'bir tereptin'], ['يەنە بىر تەرەپتىن', 'on the other hand', 'phrase', 'yene bir tereptin'], ['مېنىڭچە', 'in my opinion', 'adv', 'mëningche'], ['قىسقىسى', 'in short', 'adv', 'qisqisi']],
    summary: 'بىرىنچىدىن، ئىككىنچىدىن؛ بىر تەرەپتىن … يەنە بىر تەرەپتىن؛ مېنىڭچە؛ شۇڭا؛ قىسقىسى.',
    body: ['**Ordering**: *بىرىنچىدىن، ئىككىنچىدىن، ئۇنىڭدىن باشقا، ئاخىرىدا* (finally).', '**Balancing**: *بىر تەرەپتىن …، يەنە بىر تەرەپتىن …*.', '**Positioning**: *مېنىڭچە* (in my opinion), *مەسىلەن*, *شۇڭا* (so), *قىسقىسى* (in short).'],
    ex: [['بىر تەرەپتىن چوڭ شەھەر خىزمەت بىلەن تەمىنلەيدۇ، يەنە بىر تەرەپتىن ئۇ يەردە تۇرمۇش قىممەت.', 'bir tereptin chong sheher xizmet bilen teminleydu, yene bir tereptin u yerde turmush qimmet. — On the one hand a big city provides work; on the other, life there is expensive.'], ['مېنىڭچە، مائارىپ ئەڭ مۇھىم.', 'mëningche, maarip eng muhim. — In my opinion, education matters most.']],
    drills: [['in my opinion: ___', ['مېنىڭچە', 'mëningche', 'meningche']], ['in short: ___', ['قىسقىسى', 'qisqisi']]] },
  hedge: { label: 'بەلكىم، ئوخشايدۇ، دەيدۇ', can: ['Use belkim (perhaps)', 'Use … -dek qilidu / oxshaydu and … deydu'],
    words: [['بەلكىم', 'perhaps', 'adv', 'belkim'], ['ئوخشايدۇ', 'it seems; looks like', 'v', 'oxshaydu']],
    summary: 'بەلكىم (perhaps); … دەك قىلىدۇ / ئوخشايدۇ (it seems …); … دەيدۇ (they say …).',
    body: ['**Probability**: *چوقۇم* (certainly), *بەلكىم* (perhaps).', '**Seeming**: *-دەك قىلىدۇ*, *-غا ئوخشايدۇ*.', '**Hearsay**: *… دەيدۇ* (they say), *ئېيتىشلارغا قارىغاندا* (reportedly).'],
    ex: [['يىغىن كېچىكتۈرۈلىدىغاندەك قىلىدۇ.', 'yighin këchiktürülidighandek qilidu. — It seems the meeting will be postponed.'], ['بۇ مەسچىت مىڭ يىللىق دەيدۇ.', 'bu meschit ming yilliq deydu. — They say this mosque is a thousand years old.']],
    drills: [['perhaps: ___', ['بەلكىم', 'belkim']], ['they say: ___', ['دەيدۇ', 'deydu']]] },
  dis: { label: 'توغرا … لېكىن', can: ['Concede with toghra … lëkin', 'Disagree with toluq qoshulmaymen'],
    words: [['قوشۇلماق', 'to agree (with: bilen)', 'v', 'qoshulmaq']],
    summary: 'توغرا، قىممەت، لېكىن ئەرزىيدۇ (true, it’s expensive, but it’s worth it); مەن سىز بىلەن تولۇق قوشۇلمايمەن (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *توغرا، …، لېكىن …*.', '**Disagree politely**: *مەن تولۇق قوشۇلمايمەن*, *مەن بۇنىڭغا سەل باشقىچە قارايمەن*.', '**Steer the discussion**: *ئاساسلىق تېمىغا قايتايلى* (let’s return to the main topic).'],
    ex: [['توغرا، قىممەت، لېكىن ئەرزىيدۇ.', 'toghra, qimmet, lëkin erziydu. — True, it’s expensive, but it’s worth it.'], ['مەن سىز بىلەن تولۇق قوشۇلمايمەن.', 'men siz bilen toluq qoshulmaymen. — I don’t entirely agree with you.']],
    drills: [['true: ___', ['توغرا', 'toghra']], ['but: ___', ['لېكىن', 'lëkin', 'lekin']]] },
  text: { title: 'تور ئوقۇتۇشى: پىكىر', paras: [
    ['بىر تەرەپتىن، تور ئوقۇتۇشى يېزىدىكى ئوقۇغۇچىلارغا ئوقۇش پۇرسىتى بەردى، يەنە بىر تەرەپتىن، ھەممە ئۆيدە ياخشى تور يوق.', 'bir tereptin, tor oqutushi yëzidiki oqughuchilargha oqush pursiti berdi, yene bir tereptin, hemme öyde yaxshi tor yoq. — On the one hand, online teaching gave village pupils a chance to study; on the other, not every home has good internet.'],
    ['سىنلاردىن نۇرغۇن نەرسە ئۆگەنگىلى بولسىمۇ، ھېچنېمە ئوقۇتقۇچىنىڭ ئورنىنى باسالمايدۇ.', 'sinlardin nurghun nerse ögen’gili bolsimu, hëchnëme oqutquchining ornini basalmaydu. — Although much can be learned from videos, nothing can take the teacher’s place.'],
    ['شۇڭا، مېنىڭچە، ھەر ئىككىسىنى بىرلەشتۈرۈش ئەڭ ياخشى.', 'shunga, mëningche, her ikkisini birleshtürüsh eng yaxshi. — So, in my opinion, combining both is best.']] },
});
