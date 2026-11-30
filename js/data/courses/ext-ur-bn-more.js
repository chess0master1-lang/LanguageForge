// Urdu units 12–14 (agreement and the oblique; the dative subject; commands and comparisons) and Bengali units
// 12–13 (likes, feelings and the objective -কে; the imperative). Transliteration follows each course’s existing style.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const ur = {
  units: [
    { n: 12, level: 'A1', title: 'Agreement & the oblique case', goal: 'Make nouns and adjectives agree, and change them before postpositions.', can: ['Use اچھا / اچھی / اچھے', 'Make plurals: لڑکا → لڑکے، لڑکی → لڑکیاں', 'Use the oblique before میں، سے، کو: کمرے میں، لڑکوں کو'] },
    { n: 13, level: 'A2', title: 'مجھے …: likes, needs and feelings', goal: 'Say what you like, need and feel with the dative subject.', can: ['Say مجھے پسند ہے', 'Say مجھے بھوک لگی ہے، مجھے معلوم ہے', 'Use مجھے … آتا ہے for skills'] },
    { n: 14, level: 'A2', title: 'Commands & comparisons', goal: 'Give polite commands and compare things.', can: ['Use کرو (تم) and کیجیے / کریں (آپ)', 'Say don’t with مت and نہ', 'Use سے زیادہ and سب سے'] },
  ],
  vocab: [
    V('اچھا', 'good (m sg)', 'adj', 'essentials', 12, { tr: 'achchhā', forms: ['اچھی', 'اچھے'] }), V('بڑا', 'big (m sg)', 'adj', 'essentials', 12, { tr: 'baṛā', forms: ['بڑی', 'بڑے'] }),
    V('لڑکا', 'boy', 'n', 'family', 12, { tr: 'laṛkā', gen: 'm', forms: ['لڑکے', 'لڑکوں'] }), V('لڑکی', 'girl', 'n', 'family', 12, { tr: 'laṛkī', gen: 'f', forms: ['لڑکیاں', 'لڑکیوں'] }),
    V('کمرہ', 'room', 'n', 'home', 12, { tr: 'kamra', gen: 'm', forms: ['کمرے'] }),
    V('پسند', 'liking (مجھے … پسند ہے = I like …)', 'n', 'emotions', 13, { tr: 'pasand' }), V('بھوک', 'hunger', 'n', 'food', 13, { tr: 'bhūk', gen: 'f' }),
    V('پیاس', 'thirst', 'n', 'food', 13, { tr: 'pyās', gen: 'f' }), V('معلوم', 'known (مجھے معلوم ہے = I know)', 'adj', 'essentials', 13, { tr: 'maʿlūm' }),
    V('آنا', 'to come; (مجھے … آتا ہے) to know how to', 'v', 'essentials', 13, { tr: 'ānā' }), V('ڈر', 'fear', 'n', 'emotions', 13, { tr: 'ḍar' }),
    V('کیجیے', 'please do (آپ)', 'phrase', 'grammar', 14, { tr: 'kījiye' }), V('بیٹھیے', 'please sit (آپ)', 'phrase', 'grammar', 14, { tr: 'baiṭhiye' }), V('رکو', 'stop; wait (تم)', 'phrase', 'grammar', 14, { tr: 'ruko' }),
    V('مت', 'don’t (with تم)', 'adv', 'grammar', 14, { tr: 'mat' }), V('سے زیادہ', 'more than', 'phrase', 'grammar', 14, { tr: 'se ziyāda' }), V('سب سے', 'the most', 'phrase', 'grammar', 14, { tr: 'sab se' }),
  ],
  grammar: [
    { id: 'ur-agreement-oblique', u: 12, level: 'A1', title: 'Agreement and the oblique case', summary: 'Adjectives in -ā agree: اچھا لڑکا، اچھی لڑکی، اچھے لڑکے. Before a postposition nouns take the oblique: کمرے میں، لڑکوں کو، لڑکیوں سے.',
      body: ['**Adjectives** ending in -ā change: **-ā** (m sg), **-e** (m pl and m oblique), **-ī** (f): *اچھا لڑکا، اچھے لڑکے، اچھی لڑکی*. Others never change: *خوبصورت* (beautiful), *لال* (red).', '**Plurals**: masculine -ā / -a → -e (*لڑکا → لڑکے، کمرہ → کمرے*); other masculines stay the same (*گھر*). Feminine -ī → -iyā̃ (*لڑکی → لڑکیاں*); others add -ẽ (*کتاب → کتابیں*).', '**Oblique case** before postpositions (*میں، پر، سے، کو، کا*): masculine -ā / -a becomes -e (*کمرے میں*), and plurals end in **-õ** (*لڑکوں کو، لڑکیوں سے، کتابوں میں*).'],
      examples: [['بڑے کمرے میں دو لڑکیاں ہیں۔', 'baṛe kamre mẽ do laṛkiyā̃ ha͠i. — There are two girls in the big room.'], ['میں نے لڑکوں کو کتابیں دیں۔', 'maĩ ne laṛkõ ko kitābẽ dĩ. — I gave the boys books.']],
      mistakes: [{ wrong: 'کمرہ میں', right: 'کمرے میں', why: 'Before a postposition, masculine nouns in -a / -ā take the oblique -e.' }, { wrong: 'اچھا لڑکی', right: 'اچھی لڑکی', why: 'The adjective agrees with the feminine noun.' }],
      drills: [{ p: 'a good girl: ___ لڑکی', a: ['اچھی', 'achchhī', 'achchhi', 'achhi', 'acchi'] }, { p: 'in the room: ___ میں', a: ['کمرے', 'kamre'] }, { p: 'to the boys: ___ کو', a: ['لڑکوں', 'laṛkõ', 'larkon', 'larkoon'] }] },
    { id: 'ur-dative-subject', u: 13, level: 'A2', title: 'The dative subject: مجھے …', summary: 'Likes, needs, feelings and knowledge use مجھے / تمہیں / اسے / آپ کو … + verb agreeing with the thing: مجھے چائے پسند ہے، مجھے بھوک لگی ہے، مجھے اردو آتی ہے.',
      body: ['Many experiences put the person in the **dative** (*مجھے، تمہیں، آپ کو، اسے، ہمیں*) and make the verb agree with the thing experienced.', '**Liking**: *مجھے چائے پسند ہے* (I like tea). **Needing**: *مجھے پانی چاہیے*. **Hunger, thirst, fear**: *مجھے بھوک لگی ہے، مجھے پیاس لگی ہے، مجھے ڈر لگتا ہے*.', '**Knowing a fact**: *مجھے معلوم ہے* (also *مجھے پتا ہے*); **skills**: *مجھے اردو آتی ہے* (I know Urdu): *آنا* agrees with the feminine *اردو*. *کیا آپ کو تیرنا آتا ہے؟* (can you swim?)'],
      examples: [['مجھے پاکستانی کھانا بہت پسند ہے۔', 'mujhe pākistānī khānā bahut pasand hai. — I really like Pakistani food.'], ['کیا آپ کو تیرنا آتا ہے؟', 'kyā āp ko tairnā ātā hai? — Do you know how to swim?']],
      mistakes: [{ wrong: 'میں چائے پسند ہے', right: 'مجھے چائے پسند ہے', why: 'The person who likes is in the dative: مجھے.' }],
      drills: [{ p: 'I like tea: ___ چائے پسند ہے', a: ['مجھے', 'mujhe'] }, { p: 'I am hungry: مجھے ___ لگی ہے', a: ['بھوک', 'bhūk', 'bhuk', 'bhook'] }, { p: 'I know (a fact): مجھے ___ ہے', a: ['معلوم', 'maʿlūm', 'maloom', 'malum', 'پتا', 'pata'] }] },
    { id: 'ur-imperative-comparison', u: 14, level: 'A2', title: 'The imperative and comparisons', summary: 'تم: stem + -o (کرو، بیٹھو، رکو); آپ: stem + -iye (بیٹھیے) or + -ẽ (کریں); don’t: مت (تم), نہ (آپ); X Y سے بڑا ہے; سب سے بڑا.',
      body: ['**Imperative**: with *تو* the bare stem (*کر*), with *تم* add **-o** (*کرو، بیٹھو، رکو*), with *آپ* add **-iye** (*بیٹھیے، آئیے*) or **-ẽ** (*کریں*). Polite irregulars: *کیجیے* (do), *دیجیے* (give), *لیجیے* (take), *پیجیے* (drink). Very courteous: *تشریف رکھیے* (please have a seat).', '**Don’t**: *مت* with تم (*مت جاؤ*), *نہ* with آپ (*نہ جائیں*).', '**Comparison**: *X Y سے* + adjective: *کراچی لاہور سے بڑا ہے* (Karachi is bigger than Lahore). Add *زیادہ / کم*: *یہ اس سے زیادہ مہنگا ہے*. **The most**: *سب سے*: *سب سے اچھا* (the best).'],
      examples: [['تشریف رکھیے، چائے لیجیے۔', 'tashrīf rakhiye, chāe lījiye. — Please have a seat, have some tea.'], ['یہ شہر کی سب سے پرانی مسجد ہے۔', 'yeh shahr kī sab se purānī masjid hai. — This is the oldest mosque in the city.']],
      drills: [{ p: 'Please sit (آپ): ___', a: ['بیٹھیے', 'baiṭhiye', 'baithiye'] }, { p: 'Wait! (تم): ___', a: ['رکو', 'ruko'] }, { p: 'Don’t go (تم): ___ جاؤ', a: ['مت', 'mat'] }, { p: 'the best: ___ اچھا', a: ['سب سے', 'sab se'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Lunch?', lines: [['A', 'تمہیں بھوک لگی ہے؟', 'tumhẽ bhūk lagī hai? — Are you hungry?'], ['B', 'ہاں، بہت! مجھے کچھ مسالے دار کھانا چاہیے۔', 'hā̃, bahut! mujhe kuchh masāledār khānā chāhiye. — Yes, very! I need something spicy.'], ['A', 'مجھے ایک اچھا ڈھابا معلوم ہے۔ چلو!', 'mujhe ek achchhā ḍhābā maʿlūm hai. chalo! — I know a good dhaba. Let’s go!']],
      qs: [{ q: 'Is B hungry?', a: ['yes', 'very'] }, { q: 'What kind of food does B want?', a: ['spicy', 'something spicy', 'spicy food'] }] },
  ],
};

const bn = {
  units: [
    { n: 12, level: 'A2', title: 'আমার ভালো লাগে: likes, feelings and -কে', goal: 'Say what you like and feel, and who you do things to.', can: ['Say আমার … ভালো লাগে (I like …)', 'Say আমার খিদে পেয়েছে (I’m hungry)', 'Use -কে for people: আমাকে, মাকে'] },
    { n: 13, level: 'A2', title: 'The imperative: বসুন, এসো, চলো', goal: 'Invite, instruct and suggest with the right politeness.', can: ['Use তুমি forms (বসো, এসো) and আপনি forms (বসুন, আসুন)', 'Say don’t: কোরো না, করবেন না', 'Say let’s with চলো'] },
  ],
  vocab: [
    V('ভালো লাগা', 'to like (আমার … ভালো লাগে)', 'v', 'emotions', 12, { tr: 'bhalo laga' }), V('খিদে', 'hunger', 'n', 'food', 12, { tr: 'khide' }), V('ভয়', 'fear', 'n', 'emotions', 12, { tr: 'bhôy' }),
    V('আমাকে', 'me; to me', 'pron', 'grammar', 12, { tr: 'amake' }), V('তোমাকে', 'you; to you (তুমি)', 'pron', 'grammar', 12, { tr: 'tomake' }), V('গান', 'song', 'n', 'leisure', 12, { tr: 'gan' }),
    V('বসুন', 'please sit (আপনি)', 'phrase', 'grammar', 13, { tr: 'bôsun', forms: ['বসো'] }), V('আসুন', 'please come (আপনি)', 'phrase', 'grammar', 13, { tr: 'asun' }), V('এসো', 'come (তুমি)', 'phrase', 'grammar', 13, { tr: 'æso' }),
    V('চলো', 'let’s go; come on', 'phrase', 'grammar', 13, { tr: 'chôlo' }), V('চিন্তা কোরো না', 'don’t worry (তুমি)', 'phrase', 'emotions', 13, { tr: 'chinta koro na' }), V('একটু', 'a little; (softens a request)', 'adv', 'grammar', 13, { tr: 'ektu' }),
  ],
  grammar: [
    { id: 'bn-likes-objective', u: 12, level: 'A2', title: 'Likes, feelings and the objective -কে', summary: 'The person who likes or feels is in the genitive: আমার চা ভালো লাগে, আমার খিদে পেয়েছে, আমার ভয় করছে. People as objects or recipients take -কে: আমাকে, মাকে, রহিমকে.',
      body: ['**Liking** uses *ভালো লাগা* with the person in the **genitive**: *আমার চা ভালো লাগে* (I like tea), *তোমার কি গান ভালো লাগে?* (do you like songs?).', '**Feelings**: *আমার খিদে পেয়েছে* (I’m hungry), *আমার তেষ্টা পেয়েছে* (I’m thirsty), *আমার ভয় করছে* (I’m scared).', '**-কে** marks people as objects or recipients: *আমাকে, তোমাকে, আপনাকে, ওকে*; *মাকে ফোন করো* (call Mum), *আমাকে একটা বই দাও* (give me a book).'],
      examples: [['আমার বাংলা গান খুব ভালো লাগে।', 'amar bangla gan khub bhalo lage. — I really like Bengali songs.'], ['আমার খুব খিদে পেয়েছে।', 'amar khub khide peyeche. — I’m very hungry.'], ['মাকে ফোন করো।', 'make phon koro. — Call Mum.']],
      mistakes: [{ wrong: 'আমি চা ভালো লাগে', right: 'আমার চা ভালো লাগে', why: 'With ভালো লাগা the person who likes is in the genitive: আমার.' }],
      drills: [{ p: 'I like it: আমার ___ লাগে', a: ['ভালো', 'bhalo'] }, { p: 'Give me a book: ___ একটা বই দাও', a: ['আমাকে', 'amake'] }, { p: 'I’m hungry: আমার ___ পেয়েছে', a: ['খিদে', 'khide'] }] },
    { id: 'bn-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'তুমি: করো, বসো, এসো, যাও, খাও; আপনি: করুন, বসুন, আসুন, যান, খান; তুই: কর, যা; don’t: কোরো না (তুমি), করবেন না (আপনি); let’s: চলো (চলো যাই).',
      body: ['**তুমি** (familiar): *করো, বসো, এসো* (come), *যাও, খাও, দাও*.', '**আপনি** (polite): **-উন**: *করুন, বসুন, আসুন*; short verbs: *যান, খান, দিন*.', '**Don’t**: *কোরো না, যেও না* (তুমি); *করবেন না, যাবেন না* (আপনি): *চিন্তা কোরো না* (don’t worry).', '**Let’s**: *চলো* (let’s go), *চলো যাই*, or *আসুন, শুরু করি* (let’s begin). Soften with *একটু*: *একটু বসুন* (please sit for a moment).'],
      examples: [['ভেতরে আসুন, বসুন।', 'bhetore asun, bôsun. — Please come in and sit down.'], ['চিন্তা কোরো না, সব ঠিক হয়ে যাবে।', 'chinta koro na, sôb ṭhik hoye jabe. — Don’t worry, everything will be fine.'], ['চলো, চা খেতে যাই!', 'chôlo, cha khete jai! — Let’s go and have tea!']],
      mistakes: [{ wrong: 'আপনি বসো', right: 'আপনি বসুন', why: 'আপনি takes the polite -উন form.' }],
      drills: [{ p: 'Please sit (আপনি): ___', a: ['বসুন', 'bôsun', 'bosun'] }, { p: 'Come (তুমি): ___', a: ['এসো', 'æso', 'eso'] }, { p: 'Let’s go: ___', a: ['চলো', 'chôlo', 'cholo'] }, { p: 'Don’t worry (তুমি): চিন্তা ___ না', a: ['কোরো', 'koro'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'A visit', lines: [['A', 'আসুন, ভেতরে আসুন! বসুন।', 'asun, bhetore asun! bôsun. — Come in, please come in! Sit down.'], ['B', 'ধন্যবাদ। আপনার বাড়িটা খুব সুন্দর।', 'dhônnobad. apnar baṛiṭa khub sundôr. — Thank you. Your house is very beautiful.'], ['A', 'একটু চা খাবেন?', 'ektu cha khaben? — Would you like some tea?']],
      qs: [{ q: 'What does A offer?', a: ['tea', 'some tea', 'cha'] }] },
  ],
};

export const EXT_UR_BN_MORE = { ur, bn };
