import { depthBlock } from './_depth.js';

// Assamese B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text; romanisation follows the
// main course’s phonetic style. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_AS = depthBlock('as', 21, {
  conn: { label: 'যদিও … তথাপি, সত্ত্বেও, -বলৈ', can: ['Use zodiu … tothapi and sotteo', 'Use -boloi for purpose', 'Use seyehe, kintu, todupori'],
    words: [ ['তথাপি', 'still; nevertheless', 'adv', 'tothapi'], ['তদুপৰি', 'moreover', 'adv', 'todupori']],
    summary: 'যদিও বৰষুণ দি আছিল, তথাপি আমি খোজ কাঢ়িবলৈ গ’লোঁ (although it was raining, we still went for a walk); পলম নহ’বলৈ মই পুৱাতে উঠোঁ (I get up early so as not to be late).',
    body: ['**Although**: *যদিও …, তথাপি …*; **despite**: noun + *-ৰ সত্ত্বেও*.', '**Purpose**: verb + *-বলৈ*: *পলম নহ’বলৈ* (so as not to be late).', '**Linking**: *সেয়েহে* (that is why), *কিন্তু* (but), *তদুপৰি* (moreover).'],
    ex: [['যদিও বৰষুণ দি আছিল, তথাপি আমি খোজ কাঢ়িবলৈ গ’লোঁ।', 'zodiu borokhun di asil, tothapi ami khoz karhiboloi gol. — Although it was raining, we still went for a walk.'], ['বৰষুণৰ সত্ত্বেও খেলখন হ’ল।', 'borokhunor sotteo khelkhon hol. — Despite the rain, the match took place.'], ['পলম নহ’বলৈ মই পুৱাতে উঠোঁ।', 'polom nohoboloi moi puwate utho. — I get up early so as not to be late.']],
    drills: [['although: ___', ['যদিও', 'zodiu', 'jodiu']], ['that is why: ___', ['সেয়েহে', 'seyehe']]] },
  arg: { can: ['Use efale … anfale', 'Use mor mote, somukoi'],
    words: [['এফালে', 'on the one hand', 'adv', 'efale'], ['আনফালে', 'on the other hand', 'adv', 'anfale'], ['মোৰ মতে', 'in my opinion', 'phrase', 'mor mote'], ['চমুকৈ', 'in short', 'adv', 'somukoi']],
    summary: 'প্ৰথমতে, দ্বিতীয়তে; এফালে … আনফালে; মোৰ মতে; সেয়েহে; চমুকৈ.',
    body: ['**Ordering**: *প্ৰথমতে, দ্বিতীয়তে, তদুপৰি, শেষত* (finally).', '**Balancing**: *এফালে …, আনফালে …*.', '**Positioning**: *মোৰ মতে* (in my opinion), *উদাহৰণস্বৰূপে*, *সেয়েহে* (that is why), *চমুকৈ* (in short).'],
    ex: [['এফালে ডাঙৰ চহৰত কাম আছে, আনফালে তাত থকাটো দামী।', 'efale dangor sohorot kam ase, anfale tat thokato dami. — On the one hand the big city has work; on the other, living there is expensive.'], ['মোৰ মতে শিক্ষাই আটাইতকৈ গুৰুত্বপূৰ্ণ।', 'mor mote khikkhai ataitkoi gurutwopurno. — In my opinion, education matters most.']],
    drills: [['in my opinion: মোৰ ___', ['মতে', 'mote']], ['on the other hand: ___', ['আনফালে', 'anfale']]] },
  hedge: { label: 'হয়তো, যেন লাগে, কোৱা হয়', can: ['Use hoyto (perhaps)', 'Use … zen lage and kowa hoy ze'],
    words: [['হয়তো', 'perhaps', 'adv', 'hoyto'], ['যেন লাগে', 'it seems', 'phrase', 'zen lage'], ['কোৱা হয়', 'it is said', 'phrase', 'kowa hoy']],
    summary: 'হয়তো (perhaps); … যেন লাগে (it seems …); কোৱা হয় যে … (it is said that …).',
    body: ['**Probability**: *নিশ্চয়* (surely), *হয়তো* (perhaps).', '**Seeming**: *… যেন লাগে*.', '**Hearsay**: *কোৱা হয় যে …*, *শুনিছোঁ যে …* (I hear that).'],
    ex: [['সভাখন পিছুৱাব যেন লাগে।', 'sobhakhon pisuwab zen lage. — It seems the meeting will be postponed.'], ['কোৱা হয় যে এই মন্দিৰটো এহেজাৰ বছৰ পুৰণি।', 'kowa hoy ze ei mondirto ehezar bosor puroni. — It is said that this temple is a thousand years old.']],
    drills: [['perhaps: ___', ['হয়তো', 'hoyto']], ['it is said: কোৱা ___', ['হয়', 'hoy']]] },
  dis: { label: 'এইটো সঁচা … কিন্তু', can: ['Concede with eito sosa ze … kintu', 'Disagree with xompurno ekmot nohoy'],
    words: [['একমত', 'in agreement', 'adj', 'ekmot']],
    summary: 'এইটো সঁচা যে দাম বেছি, কিন্তু লাভ হ’ব (it’s true the price is high, but it will pay off); মই আপোনাৰ লগত সম্পূৰ্ণ একমত নহয় (I don’t fully agree with you).',
    body: ['**Concede, then counter**: *এইটো সঁচা যে …, কিন্তু …*.', '**Disagree politely**: *মই সম্পূৰ্ণ একমত নহয়*, *মই কথাটো অলপ বেলেগ ধৰণে চাওঁ*.', '**Steer the discussion**: *মূল কথালৈ উভতি যাওঁ* (let’s return to the main point).'],
    ex: [['এইটো সঁচা যে দাম বেছি, কিন্তু লাভ হ’ব।', 'eito sosa ze dam besi, kintu labh hobo. — It’s true the price is high, but it will pay off.'], ['মই আপোনাৰ লগত সম্পূৰ্ণ একমত নহয়।', 'moi aponar logot xompurno ekmot nohoy. — I don’t fully agree with you.']],
    drills: [['in agreement: ___', ['একমত', 'ekmot']], ['but: ___', ['কিন্তু', 'kintu']]] },
  text: { title: 'অনলাইন শিক্ষা: এটা মত', paras: [
    ['এফালে অনলাইন শিক্ষাই গাঁৱৰ ছাত্ৰ-ছাত্ৰীক পঢ়াৰ সুযোগ দিলে, আনফালে সকলো ঘৰতে ভাল ইণ্টাৰনেট নাই।', 'efale onlain khikkhai gaór satro-satrik porhar xuzug dile, anfale xokolu ghorote bhal intarnet nai. — On the one hand, online learning gave village students a chance to study; on the other, not every home has good internet.'],
    ['যদিও ভিডিঅ’ৰ পৰা বহুত শিকিব পাৰি, তথাপি শিক্ষকৰ ঠাই কোনেও ল’ব নোৱাৰে।', 'zodiu bhidiór pora bohut xikib pari, tothapi khikkhokor thai kuneu lob nuware. — Although one can learn a lot from videos, no one can take the teacher’s place.'],
    ['সেয়েহে মোৰ মতে দুয়োটা মিলাই চলাটোৱেই আটাইতকৈ ভাল।', 'seyehe mor mote duyuta milai solatowei ataitkoi bhal. — That is why, in my opinion, combining both is best.']] },
});
