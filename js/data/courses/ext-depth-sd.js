import { depthBlock } from './_depth.js';

// Sindhi B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_SD = depthBlock('sd', 14, {
  conn: { label: 'جيتوڻيڪ، باوجود، ته جيئن', can: ['Use jeṭoṇīk … taḍahin bi and jī bāvajūd', 'Use ta jīyan for purpose', 'Use unhīa karī, par, un khān savāi'],
    words: [ ['جي باوجود', 'despite', 'postp', 'jī bāvajūd'], ['ته جيئن', 'so that', 'conj', 'ta jīyan'], ['ان کان سواءِ', 'besides that', 'phrase', 'un khān savāi']],
    summary: 'جيتوڻيڪ مينهن پئجي رهيو هو، تڏهن به اسين گهمڻ وياسين (although it was raining, we still went for a walk); مينهن جي باوجود ميچ ٿي (despite the rain the match took place).',
    body: ['**Although**: *جيتوڻيڪ …، تڏهن به …*; **despite**: noun + *جي باوجود*.', '**Purpose**: *ته جيئن* + subjunctive: *ته جيئن دير نه ٿئي*.', '**Linking**: *انهيءَ ڪري* (therefore), *پر* (but), *ان کان سواءِ* (besides).'],
    ex: [['جيتوڻيڪ مينهن پئجي رهيو هو، تڏهن به اسين گهمڻ وياسين.', 'jeṭoṇīk mīnhã paije rahyo ho, taḍahin bi asīn ghumaṇ viyāsīn. — Although it was raining, we still went for a walk.'], ['مينهن جي باوجود ميچ ٿي.', 'mīnhã jī bāvajūd maich thī. — Despite the rain, the match took place.'], ['مان سوير اٿندو آهيان ته جيئن دير نه ٿئي.', 'mān savēr uthando āhiyān ta jīyan der na thie. — I get up early so that I’m not late.']],
    drills: [['although: ___', ['جيتوڻيڪ', 'jeṭoṇīk', 'jetonik']], ['but: ___', ['پر', 'par']]] },
  arg: { can: ['Use hik pāse … bie pāse', 'Use munhinjī khayāl mẽ'],
    words: [['هڪ پاسي', 'on the one hand', 'phrase', 'hik pāse'], ['ٻئي پاسي', 'on the other hand', 'phrase', 'bie pāse'], ['منهنجي خيال ۾', 'in my opinion', 'phrase', 'munhinjī khayāl mẽ']],
    summary: 'پهريون، ٻيو؛ هڪ پاسي … ٻئي پاسي؛ منهنجي خيال ۾؛ انهيءَ ڪري؛ مختصر.',
    body: ['**Ordering**: *پهريون، ٻيو، ان کان سواءِ، آخر ۾* (finally).', '**Balancing**: *هڪ پاسي …، ٻئي پاسي …*.', '**Positioning**: *منهنجي خيال ۾* (in my opinion), *مثال طور*, *انهيءَ ڪري* (therefore), *مختصر* (in short).'],
    ex: [['هڪ پاسي وڏي شهر ۾ ڪم آهي، ٻئي پاسي اتي رهڻ مهانگو آهي.', 'hik pāse vaḍe shahr mẽ kam āhe, bie pāse ute rahaṇ mahāngo āhe. — On the one hand the big city has work; on the other, living there is expensive.'], ['منهنجي خيال ۾ تعليم سڀ کان اهم آهي.', 'munhinjī khayāl mẽ tālīm sabh khān aham āhe. — In my opinion, education matters most.']],
    drills: [['in my opinion: منهنجي ___ ۾', ['خيال', 'khayāl', 'khayal']], ['on the other hand: ___ پاسي', ['ٻئي', 'bie']]] },
  hedge: { label: 'شايد، لڳي ٿو، چيو وڃي ٿو', can: ['Use shāyad and laggī tho', 'Use chayo vañe tho'],
    words: [['شايد', 'perhaps', 'adv', 'shāyad'], ['لڳي ٿو', 'it seems', 'phrase', 'laggī tho'], ['چيو وڃي ٿو', 'it is said', 'phrase', 'chayo vañe tho']],
    summary: 'شايد (perhaps); لڳي ٿو … (it seems …); چيو وڃي ٿو ته … (it is said that …).',
    body: ['**Probability**: *ضرور* (surely), *شايد* (perhaps).', '**Seeming**: *لڳي ٿو …*.', '**Hearsay**: *چيو وڃي ٿو ته …* (it is said that).'],
    ex: [['لڳي ٿو ته گڏجاڻي ملتوي ٿيندي.', 'laggī tho ta gaḍjāṇī multavī thīndī. — It seems the meeting will be postponed.'], ['چيو وڃي ٿو ته هيءَ مسجد هزار سال پراڻي آهي.', 'chayo vañe tho ta hīa masjid hazār sāl purāṇī āhe. — It is said this mosque is a thousand years old.']],
    drills: [['perhaps: ___', ['شايد', 'shāyad', 'shayad']], ['it seems: ___ ٿو', ['لڳي', 'laggī', 'lagi']]] },
  dis: { label: 'اهو سچ آهي … پر', can: ['Concede with uho sach āhe ta … par', 'Disagree with pūrī tarah muttafiq nāhiyān'],
    words: [['متفق', 'in agreement', 'adj', 'muttafiq']],
    summary: 'اهو سچ آهي ته مهانگو آهي، پر فائدو ٿيندو (it’s true it’s expensive, but it will pay off); مان توهان سان پوري طرح متفق ناهيان (I don’t fully agree with you).',
    body: ['**Concede, then counter**: *اهو سچ آهي ته …، پر …*.', '**Disagree politely**: *مان پوري طرح متفق ناهيان*, *مان ان کي ٿورو مختلف ڏسان ٿو*.', '**Steer the discussion**: *اصل ڳالهه ڏانهن موٽون* (let’s return to the main point).'],
    ex: [['اهو سچ آهي ته مهانگو آهي، پر فائدو ٿيندو.', 'uho sach āhe ta mahāngo āhe, par fāido thīndo. — It’s true it’s expensive, but it will pay off.'], ['مان توهان سان پوري طرح متفق ناهيان.', 'mān tavhān sān pūrī tarah muttafiq nāhiyān. — I don’t fully agree with you.']],
    drills: [['in agreement: ___', ['متفق', 'muttafiq']], ['true: ___', ['سچ', 'sach']]] },
  text: { title: 'آن لائن تعليم: هڪ راءِ', paras: [
    ['هڪ پاسي آن لائن تعليم ڳوٺن جي شاگردن کي پڙهڻ جو موقعو ڏنو، ٻئي پاسي هر گهر ۾ سٺو انٽرنيٽ ناهي.', 'hik pāse ān lāin tālīm ġoṭhan jī shāgirdan khe paṛhaṇ jo mauqo ḍino, bie pāse har ghar mẽ suṭho inṭarneṭ nāhe. — On the one hand, online learning gave village students a chance to study; on the other, not every home has good internet.'],
    ['جيتوڻيڪ وڊيو مان گهڻو ڪجهه سکي سگهجي ٿو، تڏهن به استاد جي جاءِ ڪير به نٿو وٺي سگهي.', 'jeṭoṇīk viḍiyo mān ghaṇo kujh sikhī saghije tho, taḍahin bi ustād jī jāi kīr bi nathō vaṭhī saghe. — Although much can be learned from videos, no one can take the teacher’s place.'],
    ['انهيءَ ڪري منهنجي خيال ۾ ٻنهي کي گڏ ڪرڻ سڀ کان سٺو آهي.', 'unhīa karī munhinjī khayāl mẽ ḇinhī khe gaḍ karaṇ sabh khān suṭho āhe. — Therefore, in my opinion, combining both is best.']] },
});
