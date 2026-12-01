import { depthBlock } from './_depth.js';

// Central Kurdish (Sorani) B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_CKB = depthBlock('ckb', 21, {
  conn: { label: 'ئەگەرچی، سەرەڕای، بۆ ئەوەی', can: ['Use egerçî … bełam and serełay', 'Use bo ewey + subjunctive for purpose', 'Use boye, bełam, cige lewe'],
    words: [['ئەگەرچی', 'although', 'conj', 'egerçî'], ['سەرەڕای', 'despite', 'prep', 'serełay'],],
    summary: 'ئەگەرچی باران دەباری، بەڵام چووینە پیاسە (although it was raining, we went for a walk); سەرەڕای باران، یارییەکە کرا (despite the rain the match was played).',
    body: ['**Although**: *ئەگەرچی …، بەڵام …*; **despite**: *سەرەڕای* + noun.', '**Purpose**: *بۆ ئەوەی* + subjunctive: *بۆ ئەوەی دوا نەکەوم*.', '**Linking**: *بۆیە* (that is why), *بەڵام* (but), *جگە لەوە* (besides).'],
    ex: [['ئەگەرچی باران دەباری، بەڵام چووینە پیاسە.', 'egerçî baran debarî, bełam çûyne pyase. — Although it was raining, we went for a walk.'], ['سەرەڕای باران، یارییەکە کرا.', 'serełay baran, yarîyeke kra. — Despite the rain, the match was played.'], ['زوو هەڵدەستم بۆ ئەوەی دوا نەکەوم.', 'zû hełdestim bo ewey dwa nekewim. — I get up early so as not to be late.']],
    drills: [['although: ___', ['ئەگەرچی', 'egerçî', 'egerchi']], ['that is why: ___', ['بۆیە', 'boye']]] },
  arg: { can: ['Use le layekewe … le layekî terewe', 'Use be boçûnî min, be kurtî'],
    words: [['لە لایەکەوە', 'on the one hand', 'phrase', 'le layekewe'], ['لە لایەکی ترەوە', 'on the other hand', 'phrase', 'le layekî terewe'], ['بە بۆچوونی من', 'in my opinion', 'phrase', 'be boçûnî min'], ['بە کورتی', 'in short', 'phrase', 'be kurtî']],
    summary: 'یەکەم، دووەم؛ لە لایەکەوە … لە لایەکی ترەوە؛ بە بۆچوونی من؛ بۆیە؛ بە کورتی.',
    body: ['**Ordering**: *یەکەم، دووەم، جگە لەوە، لە کۆتاییدا* (finally).', '**Balancing**: *لە لایەکەوە …، لە لایەکی ترەوە …*.', '**Positioning**: *بە بۆچوونی من* (in my opinion), *بۆ نموونە*, *بۆیە* (that is why), *بە کورتی* (in short).'],
    ex: [['لە لایەکەوە شاری گەورە کار دابین دەکات، لە لایەکی ترەوە ژیان لەوێ گرانە.', 'le layekewe şarî gewre kar dabîn dekat, le layekî terewe jiyan lewê grane. — On the one hand the big city provides work; on the other, life there is expensive.'], ['بە بۆچوونی من خوێندن لە هەموو شتێک گرنگترە.', 'be boçûnî min xwêndin le hemû ştêk girngtire. — In my opinion, education matters more than anything.']],
    drills: [['in short: بە ___', ['کورتی', 'kurtî', 'kurti']], ['for example: بۆ ___', ['نموونە', 'nimûne', 'nimune']]] },
  hedge: { label: 'لەوانەیە، وا دیارە، دەڵێن', can: ['Use lewaneye (perhaps)', 'Use wa dyare and dełên'],
    words: [['لەوانەیە', 'perhaps; it may be', 'adv', 'lewaneye'], ['وا دیارە', 'apparently', 'phrase', 'wa dyare'], ['دەڵێن', 'they say', 'v', 'dełên']],
    summary: 'لەوانەیە (perhaps); وا دیارە … (apparently …); دەڵێن … (they say …).',
    body: ['**Probability**: *بێگومان* (certainly), *لەوانەیە* (perhaps).', '**Seeming**: *وا دیارە …*.', '**Hearsay**: *دەڵێن …* (they say).'],
    ex: [['وا دیارە کۆبوونەوەکە دوا دەخرێت.', 'wa dyare kobûnewe-ke dwa dexrêt. — Apparently the meeting will be postponed.'], ['دەڵێن ئەم مزگەوتە هەزار ساڵە.', 'dełên em mizgewte hezar sałe. — They say this mosque is a thousand years old.']],
    drills: [['perhaps: ___', ['لەوانەیە', 'lewaneye']], ['they say: ___', ['دەڵێن', 'dełên', 'delen']]] },
  dis: { label: 'ڕاستە … بەڵام', can: ['Concede with raste … bełam', 'Disagree with be tewawî hawra nîm'],
    words: [['هاوڕا', 'in agreement', 'adj', 'hawra']],
    summary: 'ڕاستە گرانە، بەڵام دەهێنێت (true, it’s expensive, but it’s worth it); من بە تەواوی لەگەڵت هاوڕا نیم (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *ڕاستە …، بەڵام …*.', '**Disagree politely**: *بە تەواوی هاوڕا نیم*, *من بە شێوەیەکی تر سەیری دەکەم*.', '**Steer the discussion**: *با بگەڕێینەوە سەر بابەتەکە* (let’s get back to the topic).'],
    ex: [['ڕاستە گرانە، بەڵام دەهێنێت.', 'raste grane, bełam dehênêt. — True, it’s expensive, but it’s worth it.'], ['من بە تەواوی لەگەڵت هاوڕا نیم.', 'min be tewawî legełt hawra nîm. — I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['هاوڕا', 'hawra']], ['but: ___', ['بەڵام', 'bełam', 'belam']]] },
  text: { title: 'خوێندنی ئۆنلاین: بۆچوونێک', paras: [
    ['لە لایەکەوە خوێندنی ئۆنلاین دەرفەتی خوێندنی دا بە قوتابیانی گوندەکان، لە لایەکی ترەوە هەموو ماڵێک ئینتەرنێتی باشی نییە.', 'le layekewe xwêndinî onlayn derfetî xwêndinî da be qutabyanî gundekan, le layekî terewe hemû małêk înternêtî başî nîye. — On the one hand, online learning gave village pupils a chance to study; on the other, not every home has good internet.'],
    ['ئەگەرچی دەکرێت زۆر شت لە ڤیدیۆکان فێر ببین، بەڵام هیچ شتێک جێگەی مامۆستا ناگرێتەوە.', 'egerçî dekrêt zor şit le vîdyokan fêr bibîn, bełam hîç ştêk cêgey mamosta nagrêtewe. — Although we can learn a lot from videos, nothing takes the teacher’s place.'],
    ['بۆیە بە بۆچوونی من باشترین شت تێکەڵکردنی هەردووکیانە.', 'boye be boçûnî min başitrîn şit têkełkirdinî herdûkyane. — That is why, in my opinion, the best thing is to combine both.']] },
});
