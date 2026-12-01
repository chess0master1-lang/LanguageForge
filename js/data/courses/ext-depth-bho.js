import { depthBlock } from './_depth.js';

// Bhojpuri B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_BHO = depthBlock('bho', 21, {
  conn: { label: 'भले … तबो, बावजूद, ताकि', can: ['Use bhale … tabo and ke bāvajūd', 'Use tāki for purpose', 'Use ehī se, bākir, ekrā alāvā'],
    words: [ ['के बावजूद', 'despite', 'postp', 'ke bāvajūd'], ['ताकि', 'so that', 'conj', 'tāki'],],
    summary: 'भले बरखा होत रहे, तबो हमनी के घूमे गइनी (even though it was raining, we went for a walk); बरखा के बावजूद मैच भइल (despite the rain the match took place).',
    body: ['**Even though**: *भले …, तबो …*; **despite**: noun + *के बावजूद*.', '**Purpose**: *ताकि* + subjunctive: *ताकि देर ना होखे*.', '**Linking**: *एही से* (that is why), *बाकिर* (but), *एकरा अलावा* (besides).'],
    ex: [['भले बरखा होत रहे, तबो हमनी के घूमे गइनी।', 'bhale barkhā hot rahe, tabo hamnī ke ghūme gainī. — Even though it was raining, we went for a walk.'], ['बरखा के बावजूद मैच भइल।', 'barkhā ke bāvajūd maic bhail. — Despite the rain, the match took place.'], ['हम भोरे उठेनी ताकि देर ना होखे।', 'ham bhore uṭhenī tāki der nā hokhe. — I get up early so that I’m not late.']],
    drills: [['so that: ___', ['ताकि', 'tāki', 'taki']], ['but: ___', ['बाकिर', 'bākir', 'bakir']]] },
  arg: { can: ['Use ek or … dūsrā or', 'Use hamrā hisāb se, kul milā ke'],
    words: [['एक ओर', 'on the one hand', 'phrase', 'ek or'], ['दूसरा ओर', 'on the other hand', 'phrase', 'dūsrā or'], ['हमरा हिसाब से', 'in my opinion', 'phrase', 'hamrā hisāb se']],
    summary: 'पहिला बात, दूसरा बात; एक ओर … दूसरा ओर; हमरा हिसाब से; एही से; कुल मिला के.',
    body: ['**Ordering**: *पहिला बात, दूसरा बात, एकरा अलावा, आखिर में* (finally).', '**Balancing**: *एक ओर …, दूसरा ओर …*.', '**Positioning**: *हमरा हिसाब से* (in my opinion), *जइसे* (for example), *एही से* (that is why), *कुल मिला के* (all in all).'],
    ex: [['एक ओर बड़ शहर में काम बा, दूसरा ओर उहाँ रहल महँग बा।', 'ek or baṛ śahar meṃ kām bā, dūsrā or uhā̃ rahal maha̐g bā. — On the one hand the big city has work; on the other, living there is expensive.'], ['हमरा हिसाब से पढ़ाई सबसे जरूरी बा।', 'hamrā hisāb se paṛhāī sabse jarūrī bā. — In my opinion, education matters most.']],
    drills: [['in my opinion: हमरा ___ से', ['हिसाब', 'hisāb', 'hisab']], ['on the other hand: ___ ओर', ['दूसरा', 'dūsrā', 'dusra']]] },
  hedge: { label: 'सायद, लागत बा, कहल जाला', can: ['Use sāyad and lāgat bā', 'Use kahal jālā'],
    words: [['सायद', 'perhaps', 'adv', 'sāyad'], ['लागत बा', 'it seems', 'phrase', 'lāgat bā'], ['कहल जाला', 'it is said', 'phrase', 'kahal jālā']],
    summary: 'सायद (perhaps); लागत बा कि … (it seems that …); कहल जाला कि … (it is said that …).',
    body: ['**Probability**: *जरूर* (surely), *सायद* (perhaps).', '**Seeming**: *लागत बा कि …*.', '**Hearsay**: *कहल जाला कि …*, *लोग कहेला* (people say).'],
    ex: [['लागत बा कि बैठक टर जाई।', 'lāgat bā ki baiṭhak ṭar jāī. — It seems the meeting will be put off.'], ['कहल जाला कि ई मंदिर हजार बरिस पुरान बा।', 'kahal jālā ki ī mandir hajār baris purān bā. — It is said this temple is a thousand years old.']],
    drills: [['perhaps: ___', ['सायद', 'sāyad', 'sayad']], ['it seems: ___ बा', ['लागत', 'lāgat', 'lagat']]] },
  dis: { label: 'ई सही बा … बाकिर', can: ['Concede with ī sahī bā ki … bākir', 'Disagree with pūrā sahmat naikhī̃'],
    words: [['सहमत', 'in agreement', 'adj', 'sahmat']],
    summary: 'ई सही बा कि महँग बा, बाकिर फायदा होई (it’s true it’s expensive, but it will pay off); हम रउआ से पूरा सहमत नइखीं (I don’t fully agree with you).',
    body: ['**Concede, then counter**: *ई सही बा कि …, बाकिर …*.', '**Disagree politely**: *हम पूरा सहमत नइखीं*, *हम एकरा के तनी अलग ढंग से देखेनी*.', '**Steer the discussion**: *असली बात पर लवटल जाव* (let’s get back to the real point).'],
    ex: [['ई सही बा कि महँग बा, बाकिर फायदा होई।', 'ī sahī bā ki maha̐g bā, bākir phāydā hoī. — It’s true it’s expensive, but it will pay off.'], ['हम रउआ से पूरा सहमत नइखीं।', 'ham raurā se pūrā sahmat naikhī̃. — I don’t fully agree with you.']],
    drills: [['in agreement: ___', ['सहमत', 'sahmat']], ['true, right: ___', ['सही', 'sahī', 'sahi']]] },
  text: { title: 'ऑनलाइन पढ़ाई: एगो विचार', paras: [
    ['एक ओर ऑनलाइन पढ़ाई गाँव के लइकन के पढ़े के मौका दिहलस, दूसरा ओर हर घर में बढ़िया इंटरनेट नइखे।', 'ek or onlāin paṛhāī gā̃v ke laikan ke paṛhe ke maukā dihlas, dūsrā or har ghar meṃ baṛhiyā iṇṭarneṭ naikhe. — On the one hand, online learning gave village children a chance to study; on the other, not every home has good internet.'],
    ['भले वीडियो से बहुत कुछ सीखल जा सकेला, तबो गुरुजी के जगह केहू ना ले सकेला।', 'bhale vīḍiyo se bahut kuch sīkhal jā sakelā, tabo gurujī ke jagah kehū nā le sakelā. — Even though much can be learned from videos, no one can take the teacher’s place.'],
    ['एही से हमरा हिसाब से दूनो के मिला के चलल सबसे बढ़िया बा।', 'ehī se hamrā hisāb se dūno ke milā ke calal sabse baṛhiyā bā. — That is why, in my opinion, combining both is best.']] },
});
