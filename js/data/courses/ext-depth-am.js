import { depthBlock } from './_depth.js';

// Amharic B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_AM = depthBlock('am', 21, {
  conn: { label: 'ቢሆንም, እንዳ-, ስለዚህ', can: ['Use -m after a conditional (… bihonim) for “although”', 'Use inda- + negative for “so as not to”', 'Use silezih, gin, betechemari'],
    words: [['ቢሆንም', 'even though; however', 'conj', 'bihonim'],],
    summary: 'ዝናብ እየዘነበ ቢሆንም ለእግር ጉዞ ወጣን (even though it was raining, we went for a walk); እንዳልዘገይ በጠዋት እነሳለሁ (I get up early so as not to be late).',
    body: ['**Although**: conditional *ቢ-* + *-ም*: *ቢሆንም*, *ቢኖርም* (even though there was).', '**Purpose**: *እንድ- / እንዲ-* (so that) and *እንዳል-* (so as not to): *እንዳልዘገይ*.', '**Linking**: *ስለዚህ* (therefore), *ግን / ነገር ግን* (but), *በተጨማሪ* (moreover).'],
    ex: [['ዝናብ እየዘነበ ቢሆንም ለእግር ጉዞ ወጣን።', 'zinab eyezenebe bihonim le’igir guzo weTan. — Even though it was raining, we went for a walk.'], ['ዝናቡ ቢኖርም ጨዋታው ተካሄደ።', 'zinabu binorim chewataw tekahede. — Despite the rain, the match took place.'], ['እንዳልዘገይ በጠዋት እነሳለሁ።', 'endalzegey betewat enesalehu. — I get up early so as not to be late.']],
    drills: [['therefore: ___', ['ስለዚህ', 'silezih']], ['but: ___', ['ግን', 'gin']]] },
  arg: { can: ['Use be’and bekul … belela bekul', 'Use be’ene asteyayet, be’achiru'],
    words: [['በአንድ በኩል', 'on the one hand', 'phrase', 'be’and bekul'], ['በሌላ በኩል', 'on the other hand', 'phrase', 'belela bekul'], ['በእኔ አስተያየት', 'in my opinion', 'phrase', 'be’ene asteyayet']],
    summary: 'በመጀመሪያ፣ በሁለተኛ ደረጃ፤ በአንድ በኩል … በሌላ በኩል፤ በእኔ አስተያየት፤ ስለዚህ፤ በአጭሩ.',
    body: ['**Ordering**: *በመጀመሪያ, በሁለተኛ ደረጃ, በተጨማሪ, በመጨረሻ* (finally).', '**Balancing**: *በአንድ በኩል …፤ በሌላ በኩል …*.', '**Positioning**: *በእኔ አስተያየት* (in my opinion), *ለምሳሌ*, *ስለዚህ* (therefore), *በአጭሩ* (in short).'],
    ex: [['በአንድ በኩል ትልቅ ከተማ ሥራ ይሰጣል፤ በሌላ በኩል እዚያ ኑሮ ውድ ነው።', 'be’and bekul tilik ketema sira yisetal, belela bekul izziya nuro wid new. — On the one hand a big city gives work; on the other, life there is expensive.'], ['በእኔ አስተያየት ትምህርት ከሁሉም ይበልጣል።', 'be’ene asteyayet timhirt kehulum yibeltal. — In my opinion, education matters more than anything.']],
    drills: [['on the other hand: በሌላ ___', ['በኩል', 'bekul']], ['for example: ___', ['ለምሳሌ', 'lemisale']]] },
  hedge: { label: 'ምናልባት, ይመስላል, ይባላል', can: ['Use minalbat (perhaps)', 'Use … yimeslal and … yibalal'],
    words: [['ምናልባት', 'perhaps', 'adv', 'minalbat'], ['ይመስላል', 'it seems', 'v', 'yimeslal'], ['ይባላል', 'it is said', 'v', 'yibalal']],
    summary: 'ምናልባት (perhaps); … ይመስላል (it seems …); … ይባላል (it is said …).',
    body: ['**Probability**: *በእርግጥ* (certainly), *ምናልባት* (perhaps).', '**Seeming**: relative verb + *ይመስላል*: *የሚተላለፍ ይመስላል*.', '**Hearsay**: *… ይባላል* (it is said), *ይላሉ* (they say).'],
    ex: [['ስብሰባው የሚተላለፍ ይመስላል።', 'sibsebaw yemitelalef yimeslal. — It seems the meeting will be postponed.'], ['ይህ ቤተ ክርስቲያን አንድ ሺህ ዓመት ዕድሜ አለው ይባላል።', 'yih bete kristiyan and shih amet idme alew yibalal. — This church is said to be a thousand years old.']],
    drills: [['perhaps: ___', ['ምናልባት', 'minalbat']], ['it is said: ___', ['ይባላል', 'yibalal']]] },
  dis: { label: 'እውነት ነው … ግን', can: ['Concede with iwnet new … gin', 'Disagree with mulu bemulu alismamam'],
    words: [['መስማማት', 'to agree', 'v', 'mesmamat'], ['ተቃውሞ', 'objection', 'n', 'teqawmo']],
    summary: 'እውነት ነው ውድ ነው፤ ግን ዋጋ አለው (it’s true it’s expensive, but it’s worth it); ከእርስዎ ጋር ሙሉ በሙሉ አልስማማም (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *እውነት ነው …፤ ግን …*.', '**Disagree politely**: *ሙሉ በሙሉ አልስማማም*, *እኔ ትንሽ በተለየ መንገድ ነው የማየው*.', '**Steer the discussion**: *ወደ ዋናው ጉዳይ እንመለስ* (let’s return to the main issue).'],
    ex: [['እውነት ነው ውድ ነው፤ ግን ዋጋ አለው።', 'iwnet new wid new, gin waga alew. — It’s true it’s expensive, but it’s worth it.'], ['ከእርስዎ ጋር ሙሉ በሙሉ አልስማማም።', 'ke’irswo gar mulu bemulu alismamam. — I don’t entirely agree with you.']],
    drills: [['true: ___ ነው', ['እውነት', 'iwnet']], ['to agree: ___', ['መስማማት', 'mesmamat']]] },
  text: { title: 'የኢንተርኔት ትምህርት፡ አስተያየት', paras: [
    ['በአንድ በኩል የኢንተርኔት ትምህርት ለገጠር ተማሪዎች የመማር ዕድል ሰጠ፤ በሌላ በኩል ሁሉም ቤት ጥሩ ኢንተርኔት የለውም።', 'be’and bekul ye’internet timhirt legeter temariwoch yememar idil sete, belela bekul hulum bet tiru internet yelewim. — On the one hand, online learning gave rural students a chance to learn; on the other, not every home has good internet.'],
    ['ከቪዲዮ ብዙ ነገር መማር ቢቻልም፣ የመምህርን ቦታ ምንም ሊተካ አይችልም።', 'kevidiyo bizu neger memar bichalim, yememhirin bota minim liteka aychilim. — Even though much can be learned from videos, nothing can take the teacher’s place.'],
    ['ስለዚህ በእኔ አስተያየት ሁለቱን ማጣመር ይበልጣል።', 'silezih be’ene asteyayet huletun matamer yibeltal. — Therefore, in my opinion, combining the two is better.']] },
});
