import { depthBlock } from './_depth.js';

// Maithili B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_MAI = depthBlock('mai', 20, {
  conn: { label: 'यद्यपि … तथापि, बादो, जाहि सँ', can: ['Use yadyapi … tathāpi and -k bādo', 'Use jāhi sa̐ for purpose', 'Use tẽ, mudā, ekar atirikt'],
    words: [ ['तथापि', 'nevertheless; still', 'adv', 'tathāpi'], ['एकर अतिरिक्त', 'besides this', 'phrase', 'ekar atirikt']],
    summary: 'यद्यपि बरखा भ’ रहल छल, तथापि हम सभ घुमय गेलहुँ (although it was raining, we still went for a walk); बरखाक बादो खेल भेल (despite the rain the match took place).',
    body: ['**Although**: *यद्यपि …, तथापि …* (formal); **despite**: noun + *-क बादो*.', '**Purpose**: *जाहि सँ* + clause: *जाहि सँ देरी नहि हो*.', '**Linking**: *तेँ* (therefore), *मुदा* (but), *एकर अतिरिक्त* (besides).'],
    ex: [['यद्यपि बरखा भ’ रहल छल, तथापि हम सभ घुमय गेलहुँ।', 'yadyapi barkhā bha’ rahal chal, tathāpi ham sabh ghumay gelahũ. — Although it was raining, we still went for a walk.'], ['बरखाक बादो खेल भेल।', 'barkhāk bādo khel bhel. — Despite the rain, the match took place.'], ['हम भोरे उठैत छी जाहि सँ देरी नहि हो।', 'ham bhore uṭhait chī jāhi sa̐ derī nahi ho. — I get up early so that I’m not late.']],
    drills: [['but: ___', ['मुदा', 'mudā', 'muda']], ['therefore: ___', ['तेँ', 'tẽ', 'ten']]] },
  arg: { can: ['Use ek dis … dosar dis', 'Use hamrā vicārẽ, saṅkṣep me'],
    words: [['एक दिस', 'on the one hand', 'phrase', 'ek dis'], ['दोसर दिस', 'on the other hand', 'phrase', 'dosar dis'], ['हमरा विचारेँ', 'in my opinion', 'phrase', 'hamrā vicārẽ']],
    summary: 'पहिल बात, दोसर बात; एक दिस … दोसर दिस; हमरा विचारेँ; तेँ; संक्षेप मे.',
    body: ['**Ordering**: *पहिल बात, दोसर बात, एकर अतिरिक्त, अंत मे* (finally).', '**Balancing**: *एक दिस …, दोसर दिस …*.', '**Positioning**: *हमरा विचारेँ* (in my opinion), *उदाहरण लेल*, *तेँ* (therefore), *संक्षेप मे* (in short).'],
    ex: [['एक दिस पैघ शहर मे काज अछि, दोसर दिस ओतय रहब महग अछि।', 'ek dis paigh śahar me kāj achi, dosar dis otay rahab mahag achi. — On the one hand the big city has work; on the other, living there is expensive.'], ['हमरा विचारेँ शिक्षा सभ सँ महत्त्वपूर्ण अछि।', 'hamrā vicārẽ śikṣā sabh sa̐ mahattvapūrṇ achi. — In my opinion, education matters most.']],
    drills: [['on the other hand: ___ दिस', ['दोसर', 'dosar']], ['in my opinion: हमरा ___', ['विचारेँ', 'vicārẽ', 'vichare']]] },
  hedge: { label: 'भरिसक, लगैत अछि, कहल जाइत अछि', can: ['Use bharisak (probably)', 'Use lagait achi je and kahal jāit achi je'],
    words: [['भरिसक', 'probably', 'adv', 'bharisak'], ['लगैत अछि', 'it seems', 'phrase', 'lagait achi'], ['कहल जाइत अछि', 'it is said', 'phrase', 'kahal jāit achi']],
    summary: 'भरिसक (probably); लगैत अछि जे … (it seems that …); कहल जाइत अछि जे … (it is said that …).',
    body: ['**Probability**: *अवश्य* (certainly), *भरिसक* (probably), *शायद* (perhaps).', '**Seeming**: *लगैत अछि जे …*.', '**Hearsay**: *कहल जाइत अछि जे …*.'],
    ex: [['लगैत अछि जे बैसक टरि जायत।', 'lagait achi je baisak ṭari jāyat. — It seems the meeting will be put off.'], ['कहल जाइत अछि जे ई मंदिर हजार बरख पुरान अछि।', 'kahal jāit achi je ī mandir hajār barakh purān achi. — It is said this temple is a thousand years old.']],
    drills: [['probably: ___', ['भरिसक', 'bharisak']], ['it seems: ___ अछि', ['लगैत', 'lagait']]] },
  dis: { label: 'ई सत्य जे … मुदा', can: ['Concede with ī saty je … mudā', 'Disagree with pūrṇ sahmat nahi chī'],
    words: [['सहमत', 'in agreement', 'adj', 'sahmat']],
    summary: 'ई सत्य जे महग अछि, मुदा लाभ होयत (it’s true it’s expensive, but it will pay off); हम अहाँ सँ पूर्ण सहमत नहि छी (I don’t fully agree with you).',
    body: ['**Concede, then counter**: *ई सत्य जे …, मुदा …*.', '**Disagree politely**: *हम पूर्ण सहमत नहि छी*, *हम एकरा किछु भिन्न रूपेँ देखैत छी*.', '**Steer the discussion**: *मूल बात पर घुरी* (let’s return to the main point).'],
    ex: [['ई सत्य जे महग अछि, मुदा लाभ होयत।', 'ī saty je mahag achi, mudā lābh hoyat. — It’s true it’s expensive, but it will pay off.'], ['हम अहाँ सँ पूर्ण सहमत नहि छी।', 'ham ahā̃ sa̐ pūrṇ sahmat nahi chī. — I don’t fully agree with you.']],
    drills: [['in agreement: ___', ['सहमत', 'sahmat']], ['true: ___', ['सत्य', 'saty', 'satya']]] },
  text: { title: 'ऑनलाइन पढ़ाइ: एक विचार', paras: [
    ['एक दिस ऑनलाइन पढ़ाइ गामक विद्यार्थी सभ केँ पढ़बाक अवसर देलक, दोसर दिस सभ घर मे नीक इंटरनेट नहि अछि।', 'ek dis onlāin paṛhāi gāmak vidyārthī sabh ke̐ paṛhbāk avasar delak, dosar dis sabh ghar me nīk iṇṭarneṭ nahi achi. — On the one hand, online learning gave village students a chance to study; on the other, not every home has good internet.'],
    ['यद्यपि वीडियो सँ बहुत किछु सीखल जा सकैत अछि, तथापि शिक्षकक स्थान कियो नहि ल’ सकैत अछि।', 'yadyapi vīḍiyo sa̐ bahut kichu sīkhal jā sakait achi, tathāpi śikṣakak sthān kiyo nahi la’ sakait achi. — Although much can be learned from videos, no one can take the teacher’s place.'],
    ['तेँ हमरा विचारेँ दुनू केँ मिला क’ चलब सभ सँ नीक।', 'tẽ hamrā vicārẽ dunū ke̐ milā ka’ calab sabh sa̐ nīk. — Therefore, in my opinion, combining both is best.']] },
});
