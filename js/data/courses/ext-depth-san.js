import { depthBlock } from './_depth.js';

// Sanskrit B2 → C1 depth (connectors, argument, hedging with kila and iti śrūyate, disagreement) with a C1 prose
// passage. Original examples authored for LanguageForge; awaiting expert review.
export const EXT_DEPTH_SAN = depthBlock('san', 14, {
  conn: { label: 'यद्यपि … तथापि, मा भूत् इति, अतः', can: ['Use yadyapi … tathāpi', 'Express purpose with the dative or … mā bhūt iti', 'Use ataḥ, kintu, api ca'],
    words: [ ['तथापि', 'nevertheless', 'adv', 'tathāpi'], ['अपि च', 'and moreover', 'phrase', 'api ca']],
    summary: 'यद्यपि वर्षति तथापि वयं भ्रमणाय अगच्छाम (although it was raining, we went for a walk); विलम्बः मा भूत् इति अहं प्रातः उत्तिष्ठामि (I rise early so that there is no delay).',
    body: ['**Although**: *यद्यपि …, तथापि …*.', '**Purpose**: the dative of an action noun (*भ्रमणाय*, for a walk), the infinitive in *-तुम्*, or a clause + *इति*: *विलम्बः मा भूत् इति* (“let there be no delay”, so as not to be late).', '**Linking**: *अतः* (therefore), *किन्तु* (but), *अपि च* (moreover).'],
    ex: [['यद्यपि वर्षति तथापि वयं भ्रमणाय अगच्छाम।', 'yadyapi varṣati tathāpi vayaṃ bhramaṇāya agacchāma. — Although it was raining, we went for a walk.'], ['विलम्बः मा भूत् इति अहं प्रातः उत्तिष्ठामि।', 'vilambaḥ mā bhūt iti ahaṃ prātaḥ uttiṣṭhāmi. — I rise early so that there is no delay.']],
    drills: [['although: ___', ['यद्यपि', 'yadyapi']], ['therefore: ___', ['अतः', 'ataḥ', 'atah']]] },
  arg: { can: ['Use ekataḥ … aparataḥ', 'Use mama mate, saṃkṣepeṇa'],
    words: [['एकतः', 'on the one hand', 'adv', 'ekataḥ'], ['अपरतः', 'on the other hand', 'adv', 'aparataḥ'], ['मम मते', 'in my opinion', 'phrase', 'mama mate'], ['संक्षेपेण', 'in brief', 'adv', 'saṃkṣepeṇa']],
    summary: 'प्रथमम्, द्वितीयम्; एकतः … अपरतः; मम मते; अतः; संक्षेपेण.',
    body: ['**Ordering**: *प्रथमम्, द्वितीयम्, अपि च, अन्ते* (finally).', '**Balancing**: *एकतः …, अपरतः …*.', '**Positioning**: *मम मते* (in my opinion), *यथा* (for example), *अतः* (therefore), *संक्षेपेण* (in brief).'],
    ex: [['एकतः महानगरे कार्यं लभ्यते, अपरतः तत्र जीवनं महार्घम्।', 'ekataḥ mahānagare kāryaṃ labhyate, aparataḥ tatra jīvanaṃ mahārgham. — On the one hand work is found in a great city; on the other, life there is costly.'], ['मम मते शिक्षा सर्वेभ्यः महत्त्वपूर्णा।', 'mama mate śikṣā sarvebhyaḥ mahattvapūrṇā. — In my opinion, education is more important than all else.']],
    drills: [['in my opinion: मम ___', ['मते', 'mate']], ['on the other hand: ___', ['अपरतः', 'aparataḥ', 'aparatah']]] },
  hedge: { label: 'कदाचित्, किल, इति श्रूयते', can: ['Use kadācit (perhaps)', 'Report hearsay with kila and iti śrūyate'],
    words: [['कदाचित्', 'perhaps; at some time', 'adv', 'kadācit'], ['किल', 'reportedly; it is said', 'part', 'kila'], ['इति श्रूयते', 'it is heard that', 'phrase', 'iti śrūyate']],
    summary: 'कदाचित् (perhaps); सः किल धनिकः (he is reportedly rich); … इति श्रूयते (it is heard that …).',
    body: ['**Probability**: *नूनम्* (surely), *कदाचित्* (perhaps).', '**Seeming**: *… इव प्रतिभाति* (it appears as if).', '**Hearsay**: the particle *किल* (reportedly) and *… इति श्रूयते* (so it is heard).'],
    ex: [['सः किल धनिकः।', 'saḥ kila dhanikaḥ. — He is reportedly rich.'], ['इदं मन्दिरं सहस्रवर्षप्राचीनम् इति श्रूयते।', 'idaṃ mandiraṃ sahasravarṣaprācīnam iti śrūyate. — It is heard that this temple is a thousand years old.']],
    drills: [['reportedly (particle): ___', ['किल', 'kila']], ['perhaps: ___', ['कदाचित्', 'kadācit', 'kadacit']]] },
  dis: { label: 'सत्यम् … किन्तु', can: ['Concede with satyam … kintu', 'Disagree with pūrṇatayā na sahamataḥ'],
    words: [['सहमतः', 'in agreement', 'adj', 'sahamataḥ']],
    summary: 'सत्यम्, महार्घम्, किन्तु उपयोगि (true, it is costly, but useful); अहं पूर्णतया न सहमतः (I do not fully agree).',
    body: ['**Concede, then counter**: *सत्यम् …, किन्तु …*.', '**Disagree politely**: *अहं पूर्णतया न सहमतः*, *मम मतं किञ्चिद् भिन्नम्* (my view is somewhat different).', '**Steer the discussion**: *मूलविषयं प्रति प्रत्यागच्छामः* (let us return to the main subject).'],
    ex: [['सत्यम्, महार्घम्, किन्तु उपयोगि।', 'satyam, mahārgham, kintu upayogi. — True, it is costly, but useful.'], ['अहं पूर्णतया न सहमतः।', 'ahaṃ pūrṇatayā na sahamataḥ. — I do not fully agree.']],
    drills: [['but: ___', ['किन्तु', 'kintu']], ['true: ___', ['सत्यम्', 'satyam']]] },
  text: { title: 'शिक्षाविषये मतम्', paras: [
    ['एकतः पुस्तकपठनेन बहु ज्ञायते, अपरतः गुरोः सान्निध्येन ततोऽपि अधिकम्।', 'ekataḥ pustakapaṭhanena bahu jñāyate, aparataḥ guroḥ sānnidhyena tato’pi adhikam. — On the one hand much is learned by reading books; on the other, still more by being near a teacher.'],
    ['यद्यपि लिखितात् बहु शिक्ष्यते, तथापि गुरोः स्थानं न किमपि गृह्णाति।', 'yadyapi likhitāt bahu śikṣyate, tathāpi guroḥ sthānaṃ na kim api gṛhṇāti. — Although much is learned from what is written, nothing takes the teacher’s place.'],
    ['अतः मम मते उभयोः संयोगः श्रेष्ठः।', 'ataḥ mama mate ubhayoḥ saṃyogaḥ śreṣṭhaḥ. — Therefore, in my opinion, the union of both is best.']] },
});
