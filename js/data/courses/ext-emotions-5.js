// “Feelings” units for seventeen African, Southeast Asian and Pacific courses.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function feel(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Say how you feel, ask what’s wrong and say what you are afraid of.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', 'emotions', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-feelings`, u: n, level: 'A2', title: 'Saying how you feel', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const zu = feel('zu', 16, { title: 'Kwenzenjani? Feelings', can: ['Say ngijabule, ngikhathele, ngithukuthele', 'Say ngiyazesaba izinja', 'Ask Kwenzenjani?'],
  words: [['injabulo', 'joy; happiness'], ['usizi', 'sadness; grief'], ['ukukhathala', 'tiredness'], ['intukuthelo', 'anger'], ['ukwesaba', 'fear'], ['ngijabule', 'I’m happy', null, 'v'], ['ngikhathele', 'I’m tired', null, 'v']],
  sum: 'ngi- + stative verb: ngijabule (I’m happy), ngikhathele (I’m tired), ngithukuthele (I’m angry), ngikhathazekile (I’m worried); ngiyazesaba izinja (I’m afraid of dogs); Kwenzenjani? (what happened?).',
  body: ['**I am …** with a stative verb: *Ngijabule, ngikhathele, ngithukuthele, ngidabukile* (I’m sad).', '**Afraid of**: *Ngiyazesaba izinja* (the object marker *-zi-* refers to *izinja*).', '**What happened?** *Kwenzenjani?* — *Ngikhathele kancane*.'],
  ex: [['Kwenzenjani? — Ngikhathele kancane.', 'What happened? I’m a bit tired.'], ['Ngiyazesaba izinja.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: ___', a: ['ngikhathele', 'Ngikhathele'] }, { p: 'I’m happy: ___', a: ['ngijabule', 'Ngijabule'] }, { p: 'What happened?: ___?', a: ['kwenzenjani', 'Kwenzenjani'] }] });

const xh = feel('xh', 16, { title: 'Kwenzeka ntoni? Feelings', can: ['Say ndonwabile, ndidiniwe', 'Say ndinomsindo, ndiyazoyika izinja', 'Ask Kwenzeka ntoni?'],
  words: [['uvuyo', 'joy'], ['usizi', 'sadness'], ['umsindo', 'anger'], ['uloyiko', 'fear'], ['ixhala', 'worry'], ['ndonwabile', 'I’m happy', null, 'v'], ['ndidiniwe', 'I’m tired', null, 'v']],
  sum: 'ndonwabile (I’m happy), ndidiniwe (I’m tired); ndinomsindo (I’m angry: “I have anger”); ndiyazoyika izinja (I’m afraid of dogs); Kwenzeka ntoni? (what happened?).',
  body: ['**I am …**: *Ndonwabile* (happy), *Ndidiniwe* (tired), *Ndibuhlungu* (sad, hurt).', '**Having a feeling**: *Ndinomsindo* (I’m angry), *Ndinexhala* (I’m worried). Afraid of: *Ndiyazoyika izinja*.', '**What happened?** *Kwenzeka ntoni?*'],
  ex: [['Kwenzeka ntoni? — Ndidiniwe kancinci.', 'What happened? I’m a bit tired.'], ['Ndiyazoyika izinja.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: ___', a: ['ndidiniwe', 'Ndidiniwe'] }, { p: 'I’m happy: ___', a: ['ndonwabile', 'Ndonwabile'] }, { p: 'anger: ___', a: ['umsindo'] }] });

const yo = feel('yo', 16, { title: 'Kí ló ṣẹlẹ̀? Feelings', can: ['Say inú mi dùn, ó rẹ̀ mí', 'Say ẹ̀rù ń bà mí', 'Ask Kí ló ṣẹlẹ̀?'],
  words: [['ayọ̀', 'joy'], ['ìbànújẹ́', 'sadness'], ['ìbínú', 'anger'], ['ẹ̀rù', 'fear'], ['àníyàn', 'worry']],
  sum: 'feelings are often about the “inside”: inú mi dùn (I’m happy: “my inside is sweet”), inú mi bàjẹ́ (I’m sad); ó rẹ̀ mí (I’m tired: “it tires me”); mo bínú (I’m angry); ẹ̀rù ń bà mí (I’m afraid: “fear is touching me”); Kí ló ṣẹlẹ̀? (what happened?).',
  body: ['**The inside**: *Inú mi dùn* (I’m happy), *Inú mi bàjẹ́* (I’m sad).', '**Feelings that act on you**: *Ó rẹ̀ mí* (I’m tired), *Ẹ̀rù ń bà mí* (I’m afraid), *Ẹnu yà mí* (I’m surprised: “my mouth opened”); afraid of dogs: *Ẹ̀rù ajá ń bà mí*.', '**What happened?** *Kí ló ṣẹlẹ̀?*'],
  ex: [['Kí ló ṣẹlẹ̀? — Ó rẹ̀ mí díẹ̀.', 'What happened? I’m a bit tired.'], ['Ẹ̀rù ajá ń bà mí.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m happy: Inú mi ___', a: ['dùn', 'dun'] }, { p: 'I’m tired: Ó ___ mí', a: ['rẹ̀', 're'] }, { p: 'What happened?: Kí ló ___?', a: ['ṣẹlẹ̀', 'sele'] }] });

const ha = feel('ha', 16, { title: 'Me ya faru? Feelings', can: ['Say ina farin ciki, na gaji', 'Say ina jin tsoron …', 'Ask Me ya faru?'],
  words: [['farin ciki', 'happiness (“white belly”)'], ['baƙin ciki', 'sadness (“black belly”)'], ['gajiya', 'tiredness'], ['fushi', 'anger'], ['tsoro', 'fear'], ['damuwa', 'worry'], ['mamaki', 'surprise']],
  sum: 'ina + noun (ina farin ciki = I’m happy; ina baƙin ciki = I’m sad); na gaji (I’m tired: “I have tired”); ina fushi (I’m angry); ina jin tsoron karnuka (I’m afraid of dogs); Me ya faru? (what happened?).',
  body: ['**Belly words**: *farin ciki* (“white belly”: happiness), *baƙin ciki* (“black belly”: sadness): *Ina farin ciki*.', '**States**: *Na gaji* (I’m tired), *Ina fushi* (I’m angry), *Ina damuwa* (I’m worried); afraid: *Ina jin tsoron karnuka*.', '**What happened?** *Me ya faru?*'],
  ex: [['Me ya faru? — Na gaji kaɗan.', 'What happened? I’m a bit tired.'], ['Ina jin tsoron karnuka.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: Na ___', a: ['gaji'] }, { p: 'happiness: farin ___', a: ['ciki'] }, { p: 'What happened?: Me ya ___?', a: ['faru'] }] });

const ig = feel('ig', 16, { title: 'Gịnị mere? Feelings', can: ['Say obi dị m ụtọ, ike gwụrụ m', 'Say ụjọ na-atụ m', 'Ask Gịnị mere?'],
  words: [['ọṅụ', 'joy'], ['iwe', 'anger'], ['ụjọ', 'fear'], ['nchegbu', 'worry'], ['obi', 'heart'], ['ike', 'strength']],
  sum: 'feelings often act on you: ike gwụrụ m (I’m tired: “strength has finished me”), iwe na-ewe m (I’m angry: “anger is taking me”), ụjọ na-atụ m (I’m afraid); obi dị m ụtọ (I’m happy: “my heart is sweet”); Gịnị mere? (what happened?).',
  body: ['**Feelings that act on you**: *Ike gwụrụ m* (tired), *Iwe na-ewe m* (angry), *Ụjọ na-atụ m* (afraid).', '**The heart**: *Obi dị m ụtọ* (I’m happy); afraid of dogs: *Ụjọ nkịta na-atụ m*.', '**What happened?** *Gịnị mere?*'],
  ex: [['Gịnị mere? — Ike gwụrụ m ntakịrị.', 'What happened? I’m a bit tired.'], ['Ụjọ nkịta na-atụ m.', 'I’m afraid of dogs.']],
  drills: [{ p: 'anger: ___', a: ['iwe'] }, { p: 'fear: ___', a: ['ụjọ', 'ujo'] }, { p: 'What happened?: Gịnị ___?', a: ['mere'] }] });

const so = feel('so', 16, { title: 'Maxaa dhacay? Feelings', can: ['Say waan faraxsanahay, waan daallanahay', 'Say waxaan ka baqayaa …', 'Ask Maxaa dhacay?'],
  words: [['farxad', 'joy; happiness'], ['murugo', 'sadness'], ['daal', 'tiredness'], ['cadho', 'anger'], ['baqdin', 'fear'], ['walwal', 'worry']],
  sum: 'waan + adjective + -ahay (I am): waan faraxsanahay (I’m happy), waan daallanahay (I’m tired), waan cadhaysanahay (I’m angry); waxaan ka baqayaa eeyaha (I’m afraid of dogs); Maxaa dhacay? (what happened?).',
  body: ['**I am …**: *Waan faraxsanahay, waan murugaysanahay, waan daallanahay*.', '**Afraid of**: *Waxaan ka baqayaa eeyaha*; worried: *Waan walwalsanahay*.', '**What happened?** *Maxaa dhacay?* — *Waan yara daallanahay*.'],
  ex: [['Maxaa dhacay? — Waan yara daallanahay.', 'What happened? I’m a bit tired.'], ['Waxaan ka baqayaa eeyaha.', 'I’m afraid of dogs.']],
  drills: [{ p: 'joy: ___', a: ['farxad'] }, { p: 'What happened?: Maxaa ___?', a: ['dhacay'] }, { p: 'anger: ___', a: ['cadho'] }] });

const ny = feel('ny', 15, { title: 'Chachitika ndi chiyani? Feelings', can: ['Say ndatopa, ndakwiya', 'Say ndimaopa agalu', 'Ask Chachitika ndi chiyani?'],
  words: [['chimwemwe', 'joy; happiness'], ['chisoni', 'sadness; pity'], ['mkwiyo', 'anger'], ['mantha', 'fear'], ['nkhawa', 'worry']],
  sum: 'perfect for states: ndatopa (I’m tired), ndakwiya (I’m angry), ndadabwa (I’m surprised); ndili ndi + noun (ndili ndi chisoni = I’m sad; ndine chimwemwe = I’m happy); ndimaopa agalu (I’m afraid of dogs); Chachitika ndi chiyani? (what happened?).',
  body: ['**States with the perfect**: *Ndatopa* (I’m tired), *Ndakwiya* (I’m angry).', '**Having a feeling**: *Ndine chimwemwe* (I’m happy), *Ndili ndi chisoni* (I’m sad), *Ndikuda nkhawa* (I’m worried); afraid: *Ndimaopa agalu*.', '**What happened?** *Chachitika ndi chiyani?*'],
  ex: [['Chachitika ndi chiyani? — Ndatopa pang’ono.', 'What happened? I’m a bit tired.'], ['Ndimaopa agalu.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: ___', a: ['ndatopa', 'Ndatopa'] }, { p: 'fear: ___', a: ['mantha'] }, { p: 'joy: ___', a: ['chimwemwe'] }] });

const sn = feel('sn', 15, { title: 'Chii chaitika? Feelings', can: ['Say ndaneta, ndafara', 'Say ndinotya imbwa', 'Ask Chii chaitika?'],
  words: [['mufaro', 'joy; happiness'], ['kusuwa', 'sadness; longing'], ['hasha', 'anger'], ['kutya', 'fear'], ['kunetseka', 'worry; trouble']],
  sum: 'perfect for states: ndaneta (I’m tired), ndafara (I’m glad), ndakatsamwa (I’m angry), ndashamisika (I’m surprised); ndinotya imbwa (I’m afraid of dogs); Chii chaitika? (what happened?).',
  body: ['**States with the perfect**: *Ndaneta* (I’m tired: “I have got tired”), *Ndafara* (I’m glad), *Ndakatsamwa* (I’m angry).', '**Afraid / worried**: *Ndinotya imbwa*, *Ndinonetseka* (I’m worried).', '**What happened?** *Chii chaitika?* — *Ndaneta zvishoma*.'],
  ex: [['Chii chaitika? — Ndaneta zvishoma.', 'What happened? I’m a bit tired.'], ['Ndinotya imbwa.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: ___', a: ['ndaneta', 'Ndaneta'] }, { p: 'I’m afraid of dogs: ___ imbwa', a: ['ndinotya', 'Ndinotya'] }, { p: 'joy: ___', a: ['mufaro'] }] });

const mg = feel('mg', 16, { title: 'Inona no nitranga? Feelings', can: ['Say faly aho, reraka aho', 'Say matahotra alika aho', 'Ask Inona no nitranga?'],
  words: [['faly', 'happy; glad', null, 'adj'], ['malahelo', 'sad', null, 'adj'], ['reraka', 'tired', null, 'adj'], ['tezitra', 'angry', null, 'adj'], ['manahy', 'worried', null, 'adj'], ['matahotra', 'afraid', null, 'adj'], ['gaga', 'surprised', null, 'adj'], ['tony', 'calm', null, 'adj']],
  sum: 'adjective + aho (I am): faly aho (I’m happy), reraka aho (I’m tired) — Malagasy puts the subject last; matahotra alika aho (I’m afraid of dogs); Inona no nitranga? (what happened?).',
  body: ['**Subject last**: *Faly aho* (I’m happy), *Reraka aho* (I’m tired), *Tezitra izy* (he / she is angry).', '**Afraid of**: *Matahotra alika aho*.', '**What happened?** *Inona no nitranga?* — *Somary reraka aho*.'],
  ex: [['Inona no nitranga? — Somary reraka aho.', 'What happened? I’m a bit tired.'], ['Matahotra alika aho.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: ___ aho', a: ['reraka'] }, { p: 'I’m happy: ___ aho', a: ['faly'] }, { p: 'What happened?: Inona no ___?', a: ['nitranga'] }] });

const am = feel('am', 16, { title: 'ምን ሆነ? Feelings', can: ['Say ደስተኛ ነኝ, ደክሞኛል', 'Say … እፈራለሁ', 'Ask ምን ሆነ?'],
  words: [['ደስታ', 'joy', 'desta'], ['ሀዘን', 'sadness; grief', 'hazen'], ['ቁጣ', 'anger', 'quta'], ['ፍርሃት', 'fear', 'firhat'], ['ጭንቀት', 'anxiety; worry', 'chinqet'], ['ደስተኛ', 'happy', 'destegna', 'adj']],
  sum: 'ደስተኛ ነኝ (I’m happy); ደክሞኛል (I’m tired: “it has tired me”); ተናደድኩ (I got angry); ውሻ እፈራለሁ (I’m afraid of dogs); ምን ሆነ? (what happened?).',
  body: ['**I am …**: *ደስተኛ ነኝ* (I’m happy), *አዝኛለሁ* (I’m sad).', '**Feelings that act on you**: *ደክሞኛል* (I’m tired), *ገረመኝ* (it surprised me); *ተናደድኩ* (I got angry).', '**Afraid of**: *ውሻ እፈራለሁ*. **What happened?** *ምን ሆነ?*'],
  ex: [['ምን ሆነ? — ትንሽ ደክሞኛል።', 'min hone? — tinish dekmognal. — What happened? I’m a bit tired.'], ['ውሻ እፈራለሁ።', 'wisha iferalehu. — I’m afraid of dogs.']],
  drills: [{ p: 'joy: ___', a: ['ደስታ', 'desta'] }, { p: 'What happened?: ምን ___?', a: ['ሆነ', 'hone'] }, { p: 'I’m tired: ___', a: ['ደክሞኛል', 'dekmognal', 'dekmonyal'] }] });

const km = feel('km', 16, { title: 'មានរឿងអី? Feelings', can: ['Say ខ្ញុំសប្បាយចិត្ត, ខ្ញុំអស់កម្លាំង', 'Say ខ្ញុំខ្លាចឆ្កែ', 'Ask មានរឿងអី?'],
  words: [['សប្បាយចិត្ត', 'happy', 'sabbay chet', 'adj'], ['កើតទុក្ខ', 'sad; grieving', 'kaeut tukkh', 'adj'], ['អស់កម្លាំង', 'tired; exhausted', 'os kamlang', 'adj'], ['ខឹង', 'angry', 'khoeng', 'adj'], ['បារម្ភ', 'worried', 'baramph', 'adj'], ['ខ្លាច', 'afraid', 'khlach', 'adj'], ['ចិត្ត', 'heart; mind', 'chet']],
  sum: 'ខ្ញុំ + adjective, no “to be”: ខ្ញុំសប្បាយចិត្ត (I’m happy), ខ្ញុំអស់កម្លាំង (I’m tired); many feelings use ចិត្ត (heart); ខ្ញុំខ្លាចឆ្កែ (I’m afraid of dogs); មានរឿងអី? (what’s the matter?).',
  body: ['**No “to be”**: *ខ្ញុំសប្បាយចិត្ត, ខ្ញុំខឹង, ខ្ញុំបារម្ភ*.', '**Heart words** with *ចិត្ត*: *សប្បាយចិត្ត* (happy), *ពិបាកចិត្ត* (upset: “hard heart”).', '**Afraid of**: *ខ្ញុំខ្លាចឆ្កែ*. **What’s the matter?** *មានរឿងអី?*'],
  ex: [['មានរឿងអី? — ខ្ញុំអស់កម្លាំងបន្តិច។', 'mean rueng ei? — khnhom os kamlang bontech. — What’s the matter? I’m a bit tired.'], ['ខ្ញុំខ្លាចឆ្កែ។', 'khnhom khlach chhkae. — I’m afraid of dogs.']],
  drills: [{ p: 'afraid: ___', a: ['ខ្លាច', 'khlach'] }, { p: 'angry: ___', a: ['ខឹង', 'khoeng'] }, { p: 'happy: ___', a: ['សប្បាយចិត្ត', 'sabbay chet', 'sabay chet'] }] });

const lo = feel('lo', 16, { title: 'ເປັນຫຍັງ? Feelings', can: ['Say ຂ້ອຍດີໃຈ, ຂ້ອຍເມື່ອຍ', 'Say ຂ້ອຍຢ້ານໝາ', 'Ask ເປັນຫຍັງ?'],
  words: [['ດີໃຈ', 'glad; happy', 'di chai', 'adj'], ['ເສົ້າ', 'sad', 'sao', 'adj'], ['ເມື່ອຍ', 'tired', 'muay', 'adj'], ['ໃຈຮ້າຍ', 'angry', 'chai hai', 'adj'], ['ເປັນຫ່ວງ', 'worried', 'pen huang', 'adj'], ['ຢ້ານ', 'afraid', 'yan', 'adj'], ['ຕົກໃຈ', 'startled', 'tok chai', 'adj']],
  sum: 'ຂ້ອຍ + adjective, no “to be”: ຂ້ອຍເມື່ອຍ (I’m tired); heart words with ໃຈ: ດີໃຈ (glad), ໃຈຮ້າຍ (angry), ຕົກໃຈ (startled); ຂ້ອຍຢ້ານໝາ (I’m afraid of dogs); ເປັນຫຍັງ? (what’s wrong?).',
  body: ['**No “to be”**: *ຂ້ອຍເມື່ອຍ, ຂ້ອຍເສົ້າ, ຂ້ອຍດີໃຈ*.', '**Heart words** with *ໃຈ*: *ດີໃຈ* (glad), *ໃຈຮ້າຍ* (angry: “hot-tempered heart”), *ຕົກໃຈ* (startled: “heart falls”).', '**Afraid of**: *ຂ້ອຍຢ້ານໝາ*. **What’s wrong?** *ເປັນຫຍັງ?*'],
  ex: [['ເປັນຫຍັງ? — ຂ້ອຍເມື່ອຍໜ້ອຍໜຶ່ງ.', 'pen nyang? — khoi muay noi nueng. — What’s wrong? I’m a bit tired.'], ['ຂ້ອຍຢ້ານໝາ.', 'khoi yan ma. — I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['ເມື່ອຍ', 'muay'] }, { p: 'afraid: ___', a: ['ຢ້ານ', 'yan'] }, { p: 'glad: ___', a: ['ດີໃຈ', 'di chai', 'dee jai'] }] });

const my = feel('my', 16, { title: 'ဘာဖြစ်လို့လဲ: feelings', can: ['Say ပျော်တယ်, ပင်ပန်းတယ်', 'Say ခွေးကို ကြောက်တယ်', 'Ask ဘာဖြစ်လို့လဲ'],
  words: [['ပျော်', 'happy', 'pyaw', 'adj'], ['ဝမ်းနည်း', 'sad', 'wun ne', 'adj'], ['ပင်ပန်း', 'tired', 'pin pan', 'adj'], ['စိတ်ဆိုး', 'angry', 'seik hso', 'adj'], ['စိုးရိမ်', 'worried', 'so yein', 'adj'], ['ကြောက်', 'afraid', 'kyauk', 'adj'], ['စိတ်', 'mind; heart', 'seik']],
  sum: 'adjective + တယ် (no subject needed): ပင်ပန်းတယ် (I’m tired), ပျော်တယ် (I’m happy); many feelings use စိတ် (mind): စိတ်ဆိုး (angry: “mind bad”); ခွေးကို ကြောက်တယ် (I’m afraid of dogs); ဘာဖြစ်လို့လဲ (what’s wrong?).',
  body: ['**Feeling + တယ်**: *ပျော်တယ်, ဝမ်းနည်းတယ်, ပင်ပန်းတယ်*.', '**Mind words** with *စိတ်*: *စိတ်ဆိုးတယ်* (angry), *စိတ်ပူတယ်* (worried).', '**Afraid of**: *ခွေးကို ကြောက်တယ်*. **What’s wrong?** *ဘာဖြစ်လို့လဲ*'],
  ex: [['ဘာဖြစ်လို့လဲ။ — နည်းနည်း ပင်ပန်းတယ်။', 'ba hpyit lo le? — ne ne pin pan de. — What’s wrong? I’m a bit tired.'], ['ခွေးကို ကြောက်တယ်။', 'hkwe go kyauk te. — I’m afraid of dogs.']],
  drills: [{ p: 'afraid: ___တယ်', a: ['ကြောက်', 'kyauk'] }, { p: 'happy: ___တယ်', a: ['ပျော်', 'pyaw', 'pyo'] }, { p: 'tired: ___တယ်', a: ['ပင်ပန်း', 'pin pan', 'pinpan'] }] });

const tpi = feel('tpi', 16, { title: 'Wanem samting i kamap? Feelings', can: ['Say mi amamas, mi les, mi kros', 'Say mi pret long …', 'Ask Wanem samting i kamap?'],
  words: [['amamas', 'happy; glad', null, 'adj'], ['les', 'tired; fed up', null, 'adj'], ['kros', 'angry', null, 'adj'], ['wari', 'worried; worry'], ['pret', 'afraid', null, 'adj']],
  sum: 'mi + adjective (no “to be”): mi amamas (I’m happy), mi les (I’m tired / fed up), mi kros (I’m angry); bel hevi (sad: “heavy belly”); mi pret long dok (I’m afraid of dogs); Wanem samting i kamap? (what happened?).',
  body: ['**I am …**: *Mi amamas, mi les, mi kros, mi wari*.', '**Belly feelings**: *bel hevi* (sad), *bel isi* (calm: “easy belly”).', '**Afraid of**: *Mi pret long dok*. **What happened?** *Wanem samting i kamap?*'],
  ex: [['Wanem samting i kamap? — Mi les liklik.', 'What happened? I’m a bit tired.'], ['Mi pret long dok.', 'I’m afraid of dogs.']],
  drills: [{ p: 'happy: ___', a: ['amamas'] }, { p: 'I’m afraid of dogs: Mi pret ___ dok', a: ['long'] }, { p: 'sad: bel ___', a: ['hevi'] }] });

const ceb = feel('ceb', 16, { title: 'Unsay nahitabo? Feelings', can: ['Say malipayon ko, gikapoy ko', 'Say nahadlok ko sa …', 'Ask Unsay nahitabo?'],
  words: [['malipayon', 'happy', null, 'adj'], ['masulub-on', 'sad', null, 'adj'], ['gikapoy', 'tired', null, 'adj'], ['nasuko', 'angry', null, 'adj'], ['nabalaka', 'worried', null, 'adj'], ['nahadlok', 'afraid', null, 'adj'], ['natingala', 'surprised', null, 'adj']],
  sum: 'adjective + ko (I): malipayon ko (I’m happy), gikapoy ko (I’m tired); nahadlok ko sa iro (I’m afraid of dogs); nasuko siya nako (he / she is angry with me); Unsay nahitabo? (what happened?).',
  body: ['**I am …**: adjective first: *Malipayon ko, gikapoy ko, masulub-on ko*.', '**Afraid of**: *Nahadlok ko sa iro*; worried: *Nabalaka ko*.', '**What happened?** *Unsay nahitabo?* — *Gikapoy ko gamay*.'],
  ex: [['Unsay nahitabo? — Gikapoy ko gamay.', 'What happened? I’m a bit tired.'], ['Nahadlok ko sa iro.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: ___ ko', a: ['gikapoy'] }, { p: 'I’m afraid of dogs: ___ ko sa iro', a: ['nahadlok'] }, { p: 'What happened?: Unsay ___?', a: ['nahitabo'] }] });

const jv = feel('jv', 17, { title: 'Ana apa? Feelings', can: ['Say aku seneng, aku kesel', 'Say aku wedi asu', 'Ask Ana apa?'],
  words: [['seneng', 'happy; to like', null, 'adj'], ['sedhih', 'sad', null, 'adj'], ['kesel', 'tired', null, 'adj'], ['nesu', 'angry', null, 'adj'], ['kuwatir', 'worried', null, 'adj'], ['wedi', 'afraid', null, 'adj'], ['kaget', 'startled; surprised', null, 'adj']],
  sum: 'aku + adjective, no “to be” (ngoko): aku seneng (I’m happy), aku kesel (I’m tired); aku wedi asu (I’m afraid of dogs); Ana apa? (what’s wrong?) — politely Wonten menapa?',
  body: ['**I am …**: *Aku seneng, aku kesel, aku sedhih*; *rada* = a bit.', '**Afraid of**: *Aku wedi asu*; angry with: *Dheweke nesu karo aku*.', '**What’s wrong?** *Ana apa?* (ngoko), *Wonten menapa?* (krama).'],
  ex: [['Ana apa? — Aku rada kesel.', 'What’s wrong? I’m a bit tired.'], ['Aku wedi asu.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['kesel'] }, { p: 'afraid: ___', a: ['wedi'] }, { p: 'What’s wrong?: Ana ___?', a: ['apa'] }] });

const su = feel('su', 17, { title: 'Aya naon? Feelings', can: ['Say abdi bungah, abdi cape', 'Say abdi sieun ku anjing', 'Ask Aya naon?'],
  words: [['bungah', 'happy; glad', null, 'adj'], ['sedih', 'sad', null, 'adj'], ['cape', 'tired', null, 'adj'], ['ambek', 'angry', null, 'adj'], ['hariwang', 'worried', null, 'adj'], ['sieun', 'afraid', null, 'adj'], ['reuwas', 'startled; surprised', null, 'adj']],
  sum: 'abdi + adjective, no “to be”: abdi bungah (I’m happy), abdi cape (I’m tired); abdi sieun ku anjing (I’m afraid of dogs); Aya naon? (what’s up / what’s wrong?).',
  body: ['**I am …**: *Abdi bungah, abdi cape, abdi sedih*; *rada* = a bit.', '**Afraid of**: *Abdi sieun ku anjing*; worried: *Abdi hariwang*.', '**What’s wrong?** *Aya naon?*'],
  ex: [['Aya naon? — Abdi rada cape.', 'What’s wrong? I’m a bit tired.'], ['Abdi sieun ku anjing.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['cape', 'capé'] }, { p: 'afraid: ___', a: ['sieun'] }, { p: 'What’s wrong?: Aya ___?', a: ['naon'] }] });

export const EXT_EMOTIONS_5 = { zu, xh, yo, ha, ig, so, ny, sn, mg, am, km, lo, my, tpi, ceb, jv, su };
