import { depthBlock } from './_depth.js';

// Nepali B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_NE = depthBlock('ne', 23, {
  conn: { label: 'भए पनि, बाबजुद, भनेर', can: ['Use … bhae pani and -ko bābajud', 'Use … bhanera / -na for purpose', 'Use tyasaile, ulṭai, yasbāhek'],
    words: [['भए पनि', 'even though; although', 'phrase', 'bhae pani'], ['बाबजुद', 'despite (after -ko)', 'postp', 'bābajud'], ['उल्टै', 'on the contrary', 'adv', 'ulṭai'], ['यसबाहेक', 'besides; moreover', 'adv', 'yasbāhek']],
    summary: 'पानी परिरहेको भए पनि हामी घुम्न गयौँ (even though it was raining, we went for a walk); पानीको बाबजुद खेल भयो (despite the rain the match took place).',
    body: ['**Although**: verb + *भए पनि / -ए पनि* (even if, even though); **despite**: noun + *-को बाबजुद*.', '**Purpose**: *… भनेर* (lit. “saying …”) or infinitive *-न*: *ढिला नहोस् भनेर म चाँडै उठ्छु*.', '**Linking**: *त्यसैले* (so), *उल्टै* (on the contrary), *यसबाहेक* (moreover).'],
    ex: [['पानी परिरहेको भए पनि हामी घुम्न गयौँ।', 'pānī pariraheko bhae pani hāmī ghumna gayau̐. — Even though it was raining, we went for a walk.'], ['पानीको बाबजुद खेल भयो।', 'pānīko bābajud khel bhayo. — Despite the rain, the match took place.'], ['ढिला नहोस् भनेर म चाँडै उठ्छु।', 'ḍhilā nahos bhanera ma cā̃ḍai uṭhchu. — I get up early so as not to be late.']],
    drills: [['even though: … भए ___', ['पनि', 'pani']], ['despite: -को ___', ['बाबजुद', 'bābajud', 'babajud']]] },
  arg: { can: ['Use ekātira … arkotira', 'Use mero vicārmā, choṭkarīmā'],
    words: [ ['मेरो विचारमा', 'in my opinion', 'phrase', 'mero vicārmā'], ['छोटकरीमा', 'in short', 'adv', 'choṭkarīmā']],
    summary: 'पहिलो कुरा, दोस्रो कुरा; एकातिर … अर्कोतिर; मेरो विचारमा; त्यसैले; छोटकरीमा.',
    body: ['**Ordering**: *पहिलो कुरा, दोस्रो कुरा, यसबाहेक, अन्त्यमा* (finally).', '**Balancing**: *एकातिर …, अर्कोतिर …*.', '**Positioning**: *मेरो विचारमा* (in my opinion), *उदाहरणका लागि*, *त्यसैले* (so), *छोटकरीमा* (in short).'],
    ex: [['एकातिर ठूलो सहरमा काम छ, अर्कोतिर त्यहाँ बस्न महँगो छ।', 'ekātira ṭhūlo saharmā kām cha, arkotira tyahā̃ basna maha̐go cha. — On the one hand the big city has work; on the other, living there is expensive.'], ['मेरो विचारमा शिक्षा सबैभन्दा महत्त्वपूर्ण छ।', 'mero vicārmā śikṣā sabaibhandā mahattvapūrṇa cha. — In my opinion, education matters most.']],
    drills: [['in my opinion: मेरो ___', ['विचारमा', 'vicārmā', 'bicharma', 'vicharma']], ['on the other hand: ___', ['अर्कोतिर', 'arkotira']]] },
  hedge: { label: 'सायद, होला, भनिन्छ', can: ['Use sāyad and the probable -holā', 'Use jasto cha and bhaninchha'],
    words: [['सायद', 'perhaps', 'adv', 'sāyad'], ['भनिन्छ', 'it is said', 'v', 'bhaninchha']],
    summary: 'सायद (perhaps); ऊ घरमा होला (he is probably at home); … जस्तो छ (it seems …); … भनिन्छ (it is said …).',
    body: ['**Probability**: *पक्कै* (surely), *होला* (probably is: *ऊ घरमा होला*), *सायद* (perhaps).', '**Seeming**: verb + *जस्तो छ*: *बैठक सर्ने जस्तो छ*.', '**Hearsay and distance**: *भनिन्छ* (it is said), and the particle *रे* from unit 11.'],
    ex: [['बैठक सर्ने जस्तो छ।', 'baiṭhak sarne jasto cha. — It seems the meeting will be postponed.'], ['ऊ घरमा होला।', 'ū gharmā holā. — He is probably at home.'], ['यो मन्दिर हजार वर्ष पुरानो भनिन्छ।', 'yo mandir hajār barṣa purāno bhaninchha. — This temple is said to be a thousand years old.']],
    drills: [['perhaps: ___', ['सायद', 'sāyad', 'sayad']], ['it is said: ___', ['भनिन्छ', 'bhaninchha', 'bhanincha']]] },
  dis: { label: 'त हो … तर', can: ['Concede with … ta ho, tara …', 'Disagree with ma pūrai sahmat chaina'],
    words: [['सहमत', 'in agreement', 'adj', 'sahmat'], ['आपत्ति', 'objection', 'n', 'āpatti']],
    summary: 'यो महँगो त हो, तर यसको फाइदा हुन्छ (it is expensive, true, but it pays off); म तपाईंसँग पूरै सहमत छैन (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *… त हो, तर …*, *तपाईंको कुरा ठीक हो, तैपनि …*.', '**Disagree politely**: *म पूरै सहमत छैन*, *म यसलाई अलि फरक ढङ्गले हेर्छु*.', '**Steer the discussion**: *मूल कुरामा फर्कौँ* (let’s return to the main point).'],
    ex: [['यो महँगो त हो, तर यसको फाइदा हुन्छ।', 'yo maha̐go ta ho, tara yasko phāidā huncha. — It is expensive, true, but it pays off.'], ['म तपाईंसँग पूरै सहमत छैन।', 'ma tapāī̃sa̐ga pūrai sahmat chaina. — I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['सहमत', 'sahmat']], ['objection: ___', ['आपत्ति', 'āpatti', 'apatti']]] },
  text: { title: 'अनलाइन पढाइ: एउटा विचार', paras: [
    ['एकातिर अनलाइन पढाइले गाउँका विद्यार्थीलाई पढ्ने अवसर दियो, अर्कोतिर हरेक घरमा राम्रो इन्टरनेट छैन।', 'ekātira anlāin paḍhāile gāũkā vidyārthīlāī paḍhne avasar diyo, arkotira harek gharmā rāmro inṭarneṭ chaina. — On the one hand, online classes gave village students a chance to study; on the other, not every home has good internet.'],
    ['भिडियोबाट धेरै कुरा सिक्न सकिए पनि शिक्षकको ठाउँ कसैले लिन सक्दैन।', 'bhiḍiyobāṭa dherai kurā sikna sakie pani śikṣakko ṭhāũ kasaile lina sakdaina. — Even though much can be learned from videos, no one can take the teacher’s place.'],
    ['त्यसैले मेरो विचारमा दुवैलाई मिलाउनु सबैभन्दा राम्रो हो।', 'tyasaile mero vicārmā duvailāī milāunu sabaibhandā rāmro ho. — So, in my opinion, combining both is best.']] },
});
