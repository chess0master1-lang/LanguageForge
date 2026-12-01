import { depthBlock } from './_depth.js';

// Taiwanese Hokkien B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text, in Hàn-lô with
// Tâi-lô romanisation. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_NAN = depthBlock('nan', 19, {
  conn: { label: '雖然、按呢才、毋過', can: ['Use 雖然 … 猶是', 'Use 按呢才 for “so that”', 'Use 所以、毋過、而且'],
    words: [ ['而且', 'moreover', 'conj', 'jî-tshiánn']],
    summary: '雖然咧落雨，阮猶是出去行行咧 (although it was raining, we still went out for a walk); 我早早起來，按呢才袂遲到 (I get up early so I won’t be late).',
    body: ['**Although**: *雖然 …，猶是 …* (still).', '**Purpose**: *按呢才 …* (that way …) or *為著* (for the sake of).', '**Linking**: *所以* (so), *毋過* (but), *而且* (moreover).'],
    ex: [['雖然咧落雨，阮猶是出去行行咧。', 'Sui-jiân teh lo̍h-hōo, guán iáu-sī tshut-khì kiânn-kiânn--leh. — Although it was raining, we still went out for a walk.'], ['我早早起來，按呢才袂遲到。', 'Guá tsá-tsá khí-lâi, án-ne tsiah buē tî-tò. — I get up early so that I won’t be late.']],
    drills: [['but: ___', ['毋過', 'm̄-koh', 'mkoh']], ['so: ___', ['所以', 'sóo-í', 'sooi']]] },
  arg: { can: ['Use 一方面……另外一方面', 'Use 我感覺、總講一句'],
    words: [['一方面', 'on the one hand', 'phrase', 'it-hong-bīn'], ['我感覺', 'I feel; in my view', 'phrase', 'guá kám-kak'], ['總講一句', 'in a word; in short', 'phrase', 'tsóng-kóng tsi̍t-kù']],
    summary: '頭一點、第二點；一方面……另外一方面；我感覺；所以；總講一句。',
    body: ['**Ordering**: *頭一點、第二點、而且、上尾* (finally).', '**Balancing**: *一方面……，另外一方面……*.', '**Positioning**: *我感覺* (in my view), *比如講* (for example), *所以* (so), *總講一句* (in short).'],
    ex: [['一方面大都市較好揣頭路，另外一方面遐的生活費真貴。', 'It-hong-bīn tuā too-tshī khah hó tshuē thâu-lōo, līng-guā it-hong-bīn hia ê sing-ua̍h-huì tsin kuì. — On the one hand it’s easier to find work in a big city; on the other, the cost of living there is very high.'], ['我感覺教育上重要。', 'Guá kám-kak kàu-io̍k siōng tiōng-iàu. — In my view, education matters most.']],
    drills: [['in my view: 我___', ['感覺', 'kám-kak', 'kamkak']], ['for example: ___', ['比如講', 'pí-jū-kóng']]] },
  hedge: { label: '凡勢、敢若、聽講', can: ['Use 凡勢 (maybe)', 'Use 敢若 and 聽講'],
    words: [['凡勢', 'maybe; perhaps', 'adv', 'huān-sè'], ['敢若', 'it seems; as if', 'adv', 'kánn-ná'], ['聽講', 'I hear; reportedly', 'phrase', 'thiann-kóng']],
    summary: '凡勢 (maybe); 敢若 … (it seems …); 聽講 … (I hear that …).',
    body: ['**Probability**: *一定* (certainly), *凡勢* (maybe).', '**Seeming**: *敢若 …*.', '**Hearsay**: *聽講 …* (I hear that).'],
    ex: [['敢若會議欲改期矣。', 'Kánn-ná huē-gī beh kái-kî--ah. — It seems the meeting is going to be rescheduled.'], ['聽講這間廟有一千冬矣。', 'Thiann-kóng tsit king biō ū tsi̍t-tshing tang--ah. — I hear this temple is a thousand years old.']],
    drills: [['maybe: ___', ['凡勢', 'huān-sè', 'huanse']], ['I hear that: ___', ['聽講', 'thiann-kóng', 'thiannkong']]] },
  dis: { label: '是……毋過', can: ['Concede with 是 … 毋過', 'Disagree with 我無啥同意'],
    words: [['同意', 'to agree', 'v', 'tông-ì']],
    summary: '是較貴，毋過值得 (it is pricier, but worth it); 我無啥同意 (I don’t really agree).',
    body: ['**Concede, then counter**: *是 …，毋過 …*.', '**Disagree politely**: *我無啥同意*, *我的看法有淡薄仔無仝*.', '**Steer the discussion**: *咱轉來講正題* (let’s come back to the main point).'],
    ex: [['是較貴，毋過值得。', 'Sī khah kuì, m̄-koh ta̍t-tit. — It is pricier, but worth it.'], ['我無啥同意。', 'Guá bô siánn tông-ì. — I don’t really agree.']],
    drills: [['to agree: ___', ['同意', 'tông-ì', 'tongi']], ['worth it: ___', ['值得', 'ta̍t-tit', 'tattit']]] },
  text: { title: '網路學習：我的看法', paras: [
    ['一方面，網路學習予庄跤的學生有機會讀冊；另外一方面，毋是逐間厝攏有好的網路。', 'It-hong-bīn, bāng-lōo ha̍k-si̍p hōo tsng-kha ê ha̍k-sing ū ki-huē tha̍k-tsheh; līng-guā it-hong-bīn, m̄-sī ta̍k king tshù lóng ū hó ê bāng-lōo. — On the one hand, online learning gave rural students a chance to study; on the other, not every house has a good connection.'],
    ['雖然看影片會當學真濟物件，毋過無物件會當代替老師。', 'Sui-jiân khuànn iánn-phìnn ē-tàng o̍h tsin tsē mi̍h-kiānn, m̄-koh bô mi̍h-kiānn ē-tàng tāi-thè lāu-su. — Although you can learn a lot from videos, nothing can replace a teacher.'],
    ['總講一句，我感覺兩種合做伙上好。', 'Tsóng-kóng tsi̍t-kù, guá kám-kak nn̄g tsióng ha̍p tsò-hué siōng hó. — In short, I feel combining the two is best.']] },
});
