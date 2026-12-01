import { V } from './_make.js';

// Urdu B2 → C1 depth: reported speech, connectors, argument structure, hedging and polite disagreement, with a C1
// opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_UR = {
  ur: {
    units: [
      { n: 24, level: 'B2', title: 'اس نے کہا کہ…: reported speech', goal: 'Report statements and questions.', can: ['Use ke after kahnā, batānā', 'Report yes/no questions with ke kyā'] },
      { n: 25, level: 'B2', title: 'اگرچہ، کے باوجود، تاکہ: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use agarche … phir bhī and ke bāvujūd', 'Use tāke for purpose', 'Use is liye and jabke'] },
      { n: 26, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use ek taraf … dūsrī taraf', 'Use merī rāe mẽ, lihāzā, muḳhtasar ye ke'] },
      { n: 27, level: 'C1', title: 'شاید، لگتا ہے، کہا جاتا ہے: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use shāyad, ġhāliban, lagtā hai', 'Use kahā jātā hai and sunā hai'] },
      { n: 28, level: 'C1', title: 'میں پوری طرح متفق نہیں: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with ye durust hai ke … lekin', 'Disagree with maĩ pūrī tarah muttafiq nahī̃'] },
    ],
    vocab: [
      V('پوچھنا', 'to ask', 'v', 'essentials', 24, { tr: 'pūchhnā' }), V('بتانا', 'to tell; to explain', 'v', 'academic', 24, { tr: 'batānā' }), V('خبر', 'news', 'n', 'academic', 24, { tr: 'ḳhabar' }),
      V('اگرچہ', 'although', 'conj', 'academic', 25, { tr: 'agarche' }), V('تاکہ', 'so that', 'conj', 'academic', 25, { tr: 'tāke' }), V('جبکہ', 'whereas', 'conj', 'academic', 25, { tr: 'jabke' }),
      V('ایک طرف', 'on the one hand', 'phrase', 'academic', 26, { tr: 'ek taraf' }), V('دوسری طرف', 'on the other hand', 'phrase', 'academic', 26, { tr: 'dūsrī taraf' }), V('میری رائے میں', 'in my opinion', 'phrase', 'academic', 26, { tr: 'merī rāe mẽ' }),
      V('شاید', 'perhaps', 'adv', 'academic', 27, { tr: 'shāyad' }), V('غالباً', 'probably', 'adv', 'academic', 27, { tr: 'ġhāliban' }), V('کہا جاتا ہے', 'it is said', 'phrase', 'academic', 27, { tr: 'kahā jātā hai' }),
      V('متفق', 'in agreement', 'adj', 'academic', 28, { tr: 'muttafiq' }), V('اعتراض', 'objection', 'n', 'academic', 28, { tr: 'eʿtirāz' }),
    ],
    grammar: [
      { id: 'ur-depth-reported', u: 24, level: 'B2', title: 'Reported speech with کہ', summary: 'اس نے کہا کہ وہ کل آئے گا (he said he would come tomorrow); اس نے پوچھا کہ کیا میں اردو بولتا ہوں (she asked whether I speak Urdu).',
        body: ['**کہ** introduces reported words: *اس نے کہا کہ …*. Urdu often keeps the original wording, even the pronoun: *اس نے کہا کہ میں کل آؤں گا* (lit. he said that “I will come tomorrow”).', '**No tense shift**: the tense stays as spoken.', '**Yes/no questions**: *کہ کیا …*: *اس نے پوچھا کہ کیا میں اردو بولتا ہوں*; question words stay: *مجھے نہیں معلوم کہ وہ کہاں رہتا ہے*.'],
        examples: [['اس نے کہا کہ وہ کل آئے گا۔', 'us ne kahā ke vo kal āegā. — He said that he would come tomorrow.'], ['اس نے پوچھا کہ کیا میں اردو بولتا ہوں۔', 'us ne pūchhā ke kyā maĩ urdū boltā hū̃. — She asked whether I speak Urdu.'], ['مجھے نہیں معلوم کہ وہ کہاں رہتا ہے۔', 'mujhe nahī̃ mālūm ke vo kahā̃ rahtā hai. — I don’t know where he lives.']],
        drills: [{ p: 'He said that…: اس نے کہا ___ …', a: ['کہ', 'ke', 'ki'] }, { p: 'asked whether: پوچھا کہ ___', a: ['کیا', 'kyā', 'kya'] }] },
      { id: 'ur-depth-connectors', u: 25, level: 'B2', title: 'Concession, purpose and contrast', summary: 'اگرچہ بارش ہو رہی تھی، پھر بھی ہم سیر کو گئے (although it was raining, we still went for a walk); بارش کے باوجود میچ ہوا (despite the rain the match took place).',
        body: ['**Although**: *اگرچہ …، پھر بھی …*; **despite**: noun + *کے باوجود*.', '**Purpose**: *تاکہ* + subjunctive: *تاکہ دیر نہ ہو*.', '**Contrast and result**: *جبکہ* (whereas), *اس لیے* (so, that is why), *لہٰذا* (therefore, formal).'],
        examples: [['اگرچہ بارش ہو رہی تھی، پھر بھی ہم سیر کو گئے۔', 'agarche bārish ho rahī thī, phir bhī ham sair ko gae. — Although it was raining, we still went for a walk.'], ['بارش کے باوجود میچ ہوا۔', 'bārish ke bāvujūd maich huā. — Despite the rain, the match took place.'], ['میں جلدی اٹھتا ہوں تاکہ دیر نہ ہو۔', 'maĩ jaldī uṭhtā hū̃ tāke der na ho. — I get up early so that I’m not late.']],
        drills: [{ p: 'although: ___', a: ['اگرچہ', 'agarche'] }, { p: 'despite: کے ___', a: ['باوجود', 'bāvujūd', 'bavujood', 'bavujud'] }, { p: 'so that: ___', a: ['تاکہ', 'tāke', 'taake', 'take'] }] },
      { id: 'ur-depth-argument', u: 26, level: 'C1', title: 'Structuring an argument', summary: 'پہلی بات یہ کہ، دوسری بات یہ کہ؛ ایک طرف … دوسری طرف؛ میری رائے میں؛ لہٰذا؛ مختصر یہ کہ۔',
        body: ['**Ordering**: *پہلی بات یہ کہ …، دوسری بات یہ کہ …، علاوہ ازیں* (moreover), *آخر میں* (finally).', '**Balancing**: *ایک طرف …، دوسری طرف …*.', '**Positioning**: *میری رائے میں* (in my opinion), *مثال کے طور پر*, *لہٰذا* (therefore), *مختصر یہ کہ* (in short).'],
        examples: [['ایک طرف بڑے شہر میں کام ہے، دوسری طرف وہاں رہنا مہنگا ہے۔', 'ek taraf baṛe shahr mẽ kām hai, dūsrī taraf vahā̃ rahnā mahãgā hai. — On the one hand the big city has work; on the other, living there is expensive.'], ['میری رائے میں تعلیم سب سے اہم ہے۔', 'merī rāe mẽ taʿlīm sab se aham hai. — In my opinion, education matters most.']],
        drills: [{ p: 'on the other hand: ___ طرف', a: ['دوسری', 'dūsrī', 'dusri'] }, { p: 'therefore: ___', a: ['لہٰذا', 'لہذا', 'lihāzā', 'lihaza'] }] },
      { id: 'ur-depth-hedging', u: 27, level: 'C1', title: 'Hedging and hearsay', summary: 'شاید (perhaps), غالباً (probably), لگتا ہے (it seems), کہا جاتا ہے (it is said), سنا ہے (I hear).',
        body: ['**Probability**: *یقیناً* (surely), *غالباً* (probably), *شاید* (perhaps).', '**Seeming**: *لگتا ہے …*, *ایسا معلوم ہوتا ہے کہ …* (it appears that).', '**Hearsay and distance**: *سنا ہے* (I hear), *کہا جاتا ہے کہ …* (it is said that).'],
        examples: [['لگتا ہے اجلاس ملتوی ہو جائے گا۔', 'lagtā hai ijlās multavī ho jāegā. — It seems the meeting will be postponed.'], ['کہا جاتا ہے کہ یہ مسجد ہزار سال پرانی ہے۔', 'kahā jātā hai ke ye masjid hazār sāl purānī hai. — This mosque is said to be a thousand years old.']],
        drills: [{ p: 'perhaps: ___', a: ['شاید', 'shāyad', 'shayad'] }, { p: 'it is said: کہا ___ ہے', a: ['جاتا', 'jātā', 'jata'] }] },
      { id: 'ur-depth-disagree', u: 28, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'یہ درست ہے کہ یہ مہنگا ہے، لیکن اس کا فائدہ ہوگا (it’s true it’s expensive, but it will pay off); میں آپ سے پوری طرح متفق نہیں ہوں (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *یہ درست ہے کہ …، لیکن …*, *آپ کی بات میں وزن ہے، مگر …* (your point has weight, but …).', '**Disagree politely**: *میں آپ سے پوری طرح متفق نہیں ہوں*, *میں اسے ذرا مختلف انداز سے دیکھتا ہوں*.', '**Steer the discussion**: *اصل بات کی طرف لوٹتے ہیں* (let’s return to the main point).'],
        examples: [['یہ درست ہے کہ یہ مہنگا ہے، لیکن اس کا فائدہ ہوگا۔', 'ye durust hai ke ye mahãgā hai, lekin is kā fāida hogā. — It’s true it’s expensive, but it will pay off.'], ['میں آپ سے پوری طرح متفق نہیں ہوں۔', 'maĩ āp se pūrī tarah muttafiq nahī̃ hū̃. — I don’t entirely agree with you.']],
        drills: [{ p: 'in agreement: ___', a: ['متفق', 'muttafiq'] }, { p: 'objection: ___', a: ['اعتراض', 'eʿtirāz', 'etiraz'] }] },
    ],
    texts: [
      { title: 'آن لائن تعلیم: ایک رائے', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['ایک طرف آن لائن تعلیم نے دیہات کے طلبہ کو پڑھنے کا موقع دیا، دوسری طرف ہر گھر میں اچھا انٹرنیٹ نہیں ہے۔', 'ek taraf ān lāin taʿlīm ne dehāt ke talaba ko paṛhne kā mauqaʿ diyā, dūsrī taraf har ghar mẽ achchhā inṭarneṭ nahī̃ hai. — On the one hand, online learning gave village students a chance to study; on the other, not every home has good internet.'], ['اگرچہ ویڈیو سے بہت کچھ سیکھا جا سکتا ہے، پھر بھی استاد کی جگہ کوئی نہیں لے سکتا۔', 'agarche vīḍiyo se bahut kuchh sīkhā jā saktā hai, phir bhī ustād kī jagah koī nahī̃ le saktā. — Although much can be learned from videos, no one can take the teacher’s place.'], ['لہٰذا میری رائے میں دونوں کو ملا کر چلنا بہترین ہے۔', 'lihāzā merī rāe mẽ donõ ko milā kar chalnā behtarīn hai. — So, in my opinion, combining the two is best.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine the two', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
