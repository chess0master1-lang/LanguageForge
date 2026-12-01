import { depthBlock } from './_depth.js';

// Northern Kurdish (Kurmanji) B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text.
// Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_KMR = depthBlock('kmr', 21, {
  conn: { label: 'Her çiqas … jî, tevî, da ku', can: ['Use her çiqas … jî and tevî', 'Use da ku + subjunctive for purpose', 'Use loma, lê, ji bilî vê'],
    words: [['her çiqas … jî', 'although; however much', 'conj'], ['tevî', 'despite', 'prep'], ['loma', 'that is why; therefore', 'adv'], ['ji bilî vê', 'besides this', 'phrase']],
    summary: 'Her çiqas baran dibarî jî, em çûn gerê (although it was raining, we went for a walk); Tevî baranê, lîstik hat lîstin (despite the rain the match was played).',
    body: ['**Although**: *her çiqas … jî*; **despite**: *tevî* + oblique noun (*tevî baranê*).', '**Purpose**: *da ku* + subjunctive: *da ku dereng nemînim*.', '**Linking**: *loma* (that is why), *lê* (but), *ji bilî vê* (besides).'],
    ex: [['Her çiqas baran dibarî jî, em çûn gerê.', 'Although it was raining, we went for a walk.'], ['Tevî baranê, lîstik hat lîstin.', 'Despite the rain, the match was played.'], ['Ez zû radibim da ku dereng nemînim.', 'I get up early so as not to be late.']],
    drills: [['so that: da ___', ['ku']], ['despite the rain: tevî ___', ['baranê', 'barane']]] },
  arg: { can: ['Use ji aliyekî ve … ji aliyê din ve', 'Use li gorî min, bi kurtî'],
    words: [['ji aliyekî ve', 'on the one hand', 'phrase'], ['ji aliyê din ve', 'on the other hand', 'phrase'], ['li gorî min', 'in my opinion', 'phrase'], ['bi kurtî', 'in short', 'phrase']],
    summary: 'Pêşî, duyem; ji aliyekî ve … ji aliyê din ve; li gorî min; loma; bi kurtî.',
    body: ['**Ordering**: *pêşî, duyem, ji bilî vê, di dawiyê de* (finally).', '**Balancing**: *ji aliyekî ve …, ji aliyê din ve …*.', '**Positioning**: *li gorî min* (in my opinion), *bo nimûne*, *loma* (that is why), *bi kurtî* (in short).'],
    ex: [['Ji aliyekî ve bajarê mezin kar dide, ji aliyê din ve jiyan li wir biha ye.', 'On the one hand the big city gives work; on the other, life there is expensive.'], ['Li gorî min perwerde ji her tiştî girîngtir e.', 'In my opinion, education matters more than anything.']],
    drills: [['in my opinion: li gorî ___', ['min']], ['in short: bi ___', ['kurtî', 'kurti']]] },
  hedge: { label: 'Belkî, xuya ye, tê gotin', can: ['Use belkî (perhaps)', 'Use xuya ye ku and tê gotin ku'],
    words: [['belkî', 'perhaps', 'adv'], ['xuya ye ku', 'it seems that', 'phrase'], ['tê gotin ku', 'it is said that', 'phrase']],
    summary: 'Belkî (perhaps); Xuya ye ku … (it seems that …); Tê gotin ku … (it is said that …).',
    body: ['**Probability**: *bê guman* (certainly), *belkî* (perhaps).', '**Seeming**: *xuya ye ku …*.', '**Hearsay**: *tê gotin ku …* (it is said that), *dibêjin* (they say).'],
    ex: [['Xuya ye ku civîn dê were paşxistin.', 'It seems the meeting will be postponed.'], ['Tê gotin ku ev mizgeft hezar salî ye.', 'It is said that this mosque is a thousand years old.']],
    drills: [['perhaps: ___', ['belkî', 'belki']], ['it seems that: xuya ye ___', ['ku']]] },
  dis: { label: 'Rast e … lê', can: ['Concede with rast e ku … lê', 'Disagree with ez bi temamî ne li hev im'],
    words: [['li hev', 'in agreement', 'phrase']],
    summary: 'Rast e ku biha ye, lê hêjayî wê ye (it’s true it’s expensive, but it’s worth it); Ez bi temamî bi te re ne li hev im (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Rast e ku …, lê …*.', '**Disagree politely**: *Ez bi temamî ne li hev im*, *Ez bi awayekî din lê dinêrim*.', '**Steer the discussion**: *Em vegerin ser mijarê* (let’s get back to the topic).'],
    ex: [['Rast e ku biha ye, lê hêjayî wê ye.', 'It’s true it’s expensive, but it’s worth it.'], ['Ez bi temamî bi te re ne li hev im.', 'I don’t entirely agree with you.']],
    drills: [['it’s true that: ___ e ku', ['rast']], ['but: ___', ['lê', 'le']]] },
  text: { title: 'Xwendina online: nêrînek', paras: [
    ['Ji aliyekî ve xwendina online derfeta xwendinê da xwendekarên gundan, ji aliyê din ve li her malê înterneta baş tune.', 'On the one hand, online study gave village students a chance to learn; on the other, not every home has good internet.'],
    ['Her çiqas ji vîdyoyan gelek tişt dikarin werin hînbûn jî, tu tişt cihê mamoste nagire.', 'Although many things can be learned from videos, nothing takes the teacher’s place.'],
    ['Loma li gorî min, a herî baş ew e ku em herduyan bi hev re bikar bînin.', 'That is why, in my opinion, the best is to use both together.']] },
});
