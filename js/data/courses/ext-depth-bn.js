import { V } from './_make.js';

// Bengali B2 → C1 depth: connectors, argument structure, hedging and polite disagreement, with a C1 opinion text.
// Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_BN = {
  bn: {
    units: [
      { n: 24, level: 'B2', title: 'যদিও, সত্ত্বেও, যাতে: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use jodio … tobuo and sottweo', 'Use jate for purpose', 'Use ottho and tai'] },
      { n: 25, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use ekdike … onnodike', 'Use amar mote, sutorang, songkhepe'] },
      { n: 26, level: 'C1', title: 'সম্ভবত, মনে হয়, শোনা যায়: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use sombhoboto, hoyto, mone hoy', 'Use shona jay and bola hoy'] },
      { n: 27, level: 'C1', title: 'আমি পুরোপুরি একমত নই: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with eṭa ṭhik je … kintu', 'Disagree politely and return to the point'] },
    ],
    vocab: [
      V('যদিও', 'although', 'conj', 'academic', 24, { tr: 'jodio' }), V('তবুও', 'still; even so', 'adv', 'academic', 24, { tr: 'tobuo' }), V('যাতে', 'so that', 'conj', 'academic', 24, { tr: 'jate' }), V('অথচ', 'and yet; whereas', 'conj', 'academic', 24, { tr: 'ottho' }),
      V('একদিকে', 'on the one hand', 'adv', 'academic', 25, { tr: 'ekdike' }), V('অন্যদিকে', 'on the other hand', 'adv', 'academic', 25, { tr: 'onnodike' }), V('প্রথমত', 'firstly', 'adv', 'academic', 25, { tr: 'prothomoto' }), V('সুতরাং', 'therefore', 'conj', 'academic', 25, { tr: 'sutorang' }), V('সংক্ষেপে', 'in short', 'adv', 'academic', 25, { tr: 'songkhepe' }),
      V('সম্ভবত', 'probably', 'adv', 'academic', 26, { tr: 'sombhoboto' }), V('হয়তো', 'perhaps', 'adv', 'academic', 26, { tr: 'hoyto' }), V('শোনা যায়', 'it is heard; reportedly', 'phrase', 'academic', 26, { tr: 'shona jay' }),
      V('একমত', 'in agreement', 'adj', 'academic', 27, { tr: 'ekmot' }), V('আপত্তি', 'objection', 'n', 'academic', 27, { tr: 'apotti' }), V('মতামত', 'opinion', 'n', 'academic', 27, { tr: 'motamot' }),
    ],
    grammar: [
      { id: 'bn-depth-connectors', u: 24, level: 'B2', title: 'Concession, purpose and contrast', summary: 'যদিও বৃষ্টি হচ্ছিল, তবুও আমরা হাঁটতে গেলাম (although it was raining, we still went for a walk); বৃষ্টি সত্ত্বেও খেলা হয়েছে (despite the rain the match took place).',
        body: ['**Although**: *যদিও …, তবুও …*; **despite**: noun + *সত্ত্বেও*.', '**Purpose**: *যাতে* + clause (*যাতে দেরি না হয়*), or *-ার জন্য* (*দেরি না হওয়ার জন্য*).', '**Contrast and result**: *অথচ* (and yet), *তাই* (so), *সুতরাং* (therefore, formal).'],
        examples: [['যদিও বৃষ্টি হচ্ছিল, তবুও আমরা হাঁটতে গেলাম।', 'jodio brishti hocchilo, tobuo amra hãṭte gelam. — Although it was raining, we still went for a walk.'], ['বৃষ্টি সত্ত্বেও খেলা হয়েছে।', 'brishti sottweo khela hoyeche. — Despite the rain, the match took place.'], ['ও বলল ব্যস্ত, অথচ ও বাড়িতেই ছিল।', 'o bollo byosto, ottho o baṛitei chhilo. — He said he was busy, and yet he was at home.']],
        drills: [{ p: 'although: ___', a: ['যদিও', 'jodio'] }, { p: 'despite: ___', a: ['সত্ত্বেও', 'sottweo', 'sotteo'] }, { p: 'so that: ___', a: ['যাতে', 'jate'] }] },
      { id: 'bn-depth-argument', u: 25, level: 'C1', title: 'Structuring an argument', summary: 'প্রথমত, দ্বিতীয়ত; একদিকে … অন্যদিকে; আমার মতে; সুতরাং; সংক্ষেপে।',
        body: ['**Ordering**: *প্রথমত, দ্বিতীয়ত, তাছাড়া* (besides), *শেষে* (finally).', '**Balancing**: *একদিকে …, অন্যদিকে …*.', '**Positioning**: *আমার মতে* (in my view), *যেমন* (for example), *সুতরাং* (therefore), *সংক্ষেপে* (in short).'],
        examples: [['একদিকে বড় শহরে কাজ আছে, অন্যদিকে সেখানে থাকার খরচ বেশি।', 'ekdike boṛo shohore kaj achhe, onnodike sekhane thakar khoroch beshi. — On the one hand the big city has work; on the other, living there costs more.'], ['আমার মতে শিক্ষাই সবচেয়ে গুরুত্বপূর্ণ।', 'amar mote shikkhai sobcheye gurutvopurno. — In my view, education matters most.']],
        drills: [{ p: 'in my view: আমার ___', a: ['মতে', 'mote'] }, { p: 'on the other hand: ___', a: ['অন্যদিকে', 'onnodike'] }] },
      { id: 'bn-depth-hedging', u: 26, level: 'C1', title: 'Hedging and hearsay', summary: 'সম্ভবত (probably), হয়তো (perhaps), মনে হয় (it seems), শোনা যায় (reportedly), বলা হয় (it is said).',
        body: ['**Probability**: *নিশ্চয়ই* (surely), *সম্ভবত* (probably), *হয়তো* (perhaps).', '**Seeming**: *মনে হয় …* (it seems …), *দেখে মনে হচ্ছে* (it looks as if).', '**Hearsay and distance**: *শোনা যায়* (reportedly), *বলা হয়* (it is said).'],
        examples: [['মনে হয় সভা পিছিয়ে যাবে।', 'mone hoy sobha pichhiye jabe. — It seems the meeting will be postponed.'], ['শোনা যায় উনি খুব ধনী।', 'shona jay uni khub dhoni. — Reportedly he is very rich.'], ['বলা হয় এই মন্দিরটি এক হাজার বছরের পুরোনো।', 'bola hoy ei mondirṭi ek hajar bochhorer purono. — This temple is said to be a thousand years old.']],
        drills: [{ p: 'probably: ___', a: ['সম্ভবত', 'sombhoboto'] }, { p: 'it is said: ___ হয়', a: ['বলা', 'bola'] }] },
      { id: 'bn-depth-disagree', u: 27, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'এটা ঠিক যে দাম বেশি, কিন্তু এতে লাভ হবে (it’s true the price is high, but it will pay off); আমি আপনার সঙ্গে পুরোপুরি একমত নই (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *এটা ঠিক যে …, কিন্তু …*, *আপনার কথায় যুক্তি আছে, তবে …* (you have a point, but …).', '**Disagree politely**: *আমি পুরোপুরি একমত নই*, *আমি একটু অন্যভাবে দেখি* (I see it a little differently).', '**Steer the discussion**: *চলুন, মূল কথায় ফিরি* (let’s get back to the main point).'],
        examples: [['এটা ঠিক যে দাম বেশি, কিন্তু এতে লাভ হবে।', 'eṭa ṭhik je dam beshi, kintu ete labh hobe. — It’s true the price is high, but it will pay off.'], ['আমি আপনার সঙ্গে পুরোপুরি একমত নই।', 'ami apnar songge puropuri ekmot noi. — I don’t entirely agree with you.']],
        drills: [{ p: 'in agreement: ___', a: ['একমত', 'ekmot'] }, { p: 'objection: ___', a: ['আপত্তি', 'apotti'] }] },
    ],
    texts: [
      { title: 'অনলাইন শিক্ষা: একটি মতামত', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['একদিকে অনলাইন শিক্ষা গ্রামের ছাত্রছাত্রীদের পড়াশোনার সুযোগ দিয়েছে, অন্যদিকে সব বাড়িতে ভালো ইন্টারনেট নেই।', 'ekdike online shikkha gramer chhatrochhatrider poṛashonar sujog diyeche, onnodike sob baṛite bhalo internet nei. — On the one hand, online learning gave village students a chance to study; on the other, not every home has good internet.'], ['যদিও ভিডিও থেকে অনেক কিছু শেখা যায়, তবুও শিক্ষকের জায়গা কেউ নিতে পারে না।', 'jodio video theke onek kichhu shekha jay, tobuo shikkhoker jayga keu nite pare na. — Although a lot can be learned from videos, no one can take a teacher’s place.'], ['সুতরাং আমার মতে দুটোকে মিলিয়ে চলাই সবচেয়ে ভালো।', 'sutorang amar mote duṭoke miliye cholai sobcheye bhalo. — So, in my view, combining the two is best.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine the two', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
