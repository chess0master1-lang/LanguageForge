// Health and weather units for Tunisian, Moroccan, Gulf and Iraqi Arabic.
// Everyday spoken forms; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  health: ['Saying what hurts', 'Say what hurts, that you are ill, and ask for medicine or a doctor.'],
  weather: ['Talking about the weather', 'Talk about the weather and the seasons.'],
};

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.cat];
    out.units.push({ n, level: 'A2', title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || 'n', s.cat, n, tr ? { tr } : {}));
    out.grammar.push({ id: `${id}-topic-${s.cat}`, u: n, level: 'A2', title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const aeb = topics('aeb', 10,
  { cat: 'health', title: 'راسي يوجعني: health', can: ['Say راسي يوجعني', 'Say عندي السخانة, أنا مريض', 'Ask for the طبيب or the فارماسي'],
    words: [['راس', 'head', 'rās'], ['السخانة', 'fever', 'is-skhāna'], ['مريض', 'ill; sick', 'mrīḍ', 'adj'], ['دواء', 'medicine', 'dwā'], ['طبيب', 'doctor', 'ṭbīb'], ['فارماسي', 'pharmacy', 'farmasi'], ['سبيطار', 'hospital', 'sbīṭār']],
    sum: 'راسي يوجعني (my head hurts me); عندي السخانة (I have a fever); أنا مريض / مريضة (I’m ill).',
    body: ['**What hurts** + *يوجعني* (hurts me): *راسي يوجعني*, *ضرسي يوجعني* (my tooth hurts).', '**Being ill**: *عندي السخانة* (I have a fever), *أنا مريض / مريضة* (I’m ill).', 'Places: *الفارماسي* (pharmacy), *السبيطار* (hospital); the *طبيب* (doctor) gives *دواء* (medicine).'],
    ex: [['راسي يوجعني وعندي السخانة.', 'rāsi yūjaʿni w-ʿandi s-skhāna — My head hurts and I have a fever.'], ['وين الفارماسي؟', 'wīn il-farmasi? — Where is the pharmacy?']],
    drills: [{ p: 'My head hurts: راسي ___', a: ['يوجعني', 'yūjaʿni', 'yujaani', 'yujani'] }, { p: 'doctor: ___', a: ['طبيب', 'ṭbīb', 'tbib'] }, { p: 'hospital: ___', a: ['سبيطار', 'sbīṭār', 'sbitar'] }] },
  { cat: 'weather', title: 'الطقس: weather', can: ['Say سخون, بارد, تصب في المطر', 'Name the seasons', 'Ask كيفاش الطقس؟'],
    words: [['الطقس', 'the weather', 'iṭ-ṭaqs'], ['المطر', 'rain', 'il-maṭar'], ['الريح', 'wind', 'ir-rīḥ'], ['سخون', 'hot', 'skhūn', 'adj'], ['بارد', 'cold', 'bārid', 'adj'], ['الصيف', 'summer', 'iṣ-ṣīf'], ['الشتاء', 'winter', 'ish-shtā'], ['الربيع', 'spring', 'ir-rbīʿ'], ['الخريف', 'autumn', 'il-khrīf']],
    sum: 'كيفاش الطقس؟ — سخون (hot), بارد (cold); تصب في المطر (it’s raining hard); seasons: الربيع، الصيف، الخريف، الشتاء.',
    body: ['**كيفاش الطقس؟** — *الطقس سخون* (hot), *الطقس بارد* (cold), *فما ريح* (it’s windy).', '*تصب في المطر* (it’s pouring with rain).', '**Seasons**: *الربيع, الصيف, الخريف, الشتاء*; “in summer” = *في الصيف*.'],
    ex: [['اليوم الطقس بارد وتصب في المطر.', 'il-yūm iṭ-ṭaqs bārid w-tṣubb fil-maṭar — Today it’s cold and pouring with rain.'], ['في الصيف تونس سخونة برشا.', 'fiṣ-ṣīf tūnis skhūna barsha — In summer Tunis is very hot.']],
    drills: [{ p: 'hot: ___', a: ['سخون', 'skhūn', 'skhun'] }, { p: 'cold: ___', a: ['بارد', 'bārid', 'barid'] }, { p: 'rain: ___', a: ['المطر', 'مطر', 'il-maṭar', 'matar'] }] });

const ary = topics('ary', 10,
  { cat: 'health', title: 'راسي كيضرني: health', can: ['Say راسي كيضرني', 'Say فيا السخانة, أنا مريض', 'Ask for the طبيب or the فرمسيان'],
    words: [['راس', 'head', 'rās'], ['كرش', 'belly; stomach', 'krsh'], ['السخانة', 'fever', 's-skhāna'], ['الكحة', 'cough', 'l-koḥḥa'], ['مريض', 'ill; sick', 'mrīḍ', 'adj'], ['دوا', 'medicine', 'dwa'], ['طبيب', 'doctor', 'ṭbīb'], ['فرمسيان', 'pharmacy', 'farmasyān'], ['سبيطار', 'hospital', 'sbīṭār']],
    sum: 'راسي كيضرني (my head hurts me); كرشي كتضرني (my stomach hurts); فيا السخانة (I have a fever); أنا مريض / مريضة (I’m ill).',
    body: ['**What hurts** + *كيضرني / كتضرني* (hurts me; masculine / feminine): *راسي كيضرني*, *كرشي كتضرني*.', '**Being ill**: *فيا السخانة* (I have a fever: “the fever is in me”), *فيا الكحة* (I have a cough), *أنا مريض / مريضة*.', 'Places: *الفرمسيان* (pharmacy), *السبيطار* (hospital); the *طبيب* gives *الدوا*.'],
    ex: [['راسي كيضرني وفيا السخانة.', 'rāsi kayḍrrni w-fiyya s-skhāna — My head hurts and I have a fever.'], ['فين كاين الفرمسيان؟', 'fīn kāyn l-farmasyān? — Where is the pharmacy?']],
    drills: [{ p: 'My head hurts: راسي ___', a: ['كيضرني', 'kayḍrrni', 'kaydrrni', 'kaydarrni'] }, { p: 'medicine: ___', a: ['دوا', 'dwa'] }, { p: 'hospital: ___', a: ['سبيطار', 'sbīṭār', 'sbitar'] }] },
  { cat: 'weather', title: 'الجو: weather', can: ['Say سخون, بارد, كتطيح الشتا', 'Name the seasons', 'Ask كيداير الجو؟'],
    words: [['الجو', 'the weather', 'j-jaw'], ['الشتا', 'rain', 'sh-shta'], ['الريح', 'wind', 'r-rīḥ'], ['سخون', 'hot', 'skhūn', 'adj'], ['بارد', 'cold', 'bārd', 'adj'], ['الصيف', 'summer', 'ṣ-ṣīf'], ['الشتوة', 'winter', 'sh-shitwa'], ['الربيع', 'spring', 'r-rbīʿ'], ['الخريف', 'autumn', 'l-khrīf']],
    sum: 'كيداير الجو؟ — سخون (hot), بارد (cold); كتطيح الشتا (it’s raining: in Darija الشتا is rain); seasons: الربيع، الصيف، الخريف، الشتوة.',
    body: ['**كيداير الجو؟** — *الجو سخون* (hot), *الجو بارد* (cold), *كاين الريح* (it’s windy).', 'In Darija *الشتا* means **rain**: *كتطيح الشتا* (it’s raining); winter is *الشتوة*.', '**Seasons**: *الربيع, الصيف, الخريف, الشتوة*; “in summer” = *ف الصيف*.'],
    ex: [['اليوم الجو بارد وكتطيح الشتا.', 'l-yūm j-jaw bārd w-katṭīḥ sh-shta — Today it’s cold and raining.'], ['ف الصيف مراكش سخونة بزاف.', 'f ṣ-ṣīf mrrākch skhūna bzzāf — In summer Marrakesh is very hot.']],
    drills: [{ p: 'rain (Darija): ___', a: ['الشتا', 'شتا', 'sh-shta', 'shta', 'chta'] }, { p: 'cold: ___', a: ['بارد', 'bārd', 'bard'] }, { p: 'winter: ___', a: ['الشتوة', 'شتوة', 'sh-shitwa', 'shitwa', 'chitwa'] }] });

const afb = topics('afb', 10,
  { cat: 'health', title: 'راسي يعورني: health', can: ['Say راسي يعورني / بطني يعورني', 'Say فيني حرارة, أنا مريض', 'Ask for the دختر or the صيدلية'],
    words: [['راس', 'head', 'rās'], ['بطن', 'belly; stomach', 'baṭn'], ['حرارة', 'fever; temperature', 'ḥarāra'], ['كحة', 'cough', 'kaḥḥa'], ['مريض', 'ill; sick', 'mrīḍ', 'adj'], ['دوا', 'medicine', 'dwa'], ['دختر', 'doctor', 'dakhtar'], ['صيدلية', 'pharmacy', 'ṣaydaliyya'], ['مستشفى', 'hospital', 'mustashfa']],
    sum: 'راسي يعورني (my head hurts me); بطني يعورني (my stomach hurts); فيني حرارة (I have a fever); أنا مريض / مريضة (I’m ill).',
    body: ['**What hurts** + *يعورني* (hurts me): *راسي يعورني*, *بطني يعورني*, *ضرسي يعورني*.', '**Being ill**: *فيني حرارة* (I have a fever), *فيني كحة* (I have a cough), *أنا مريض / مريضة*.', 'Places: *الصيدلية* (pharmacy), *المستشفى* (hospital); see the *دختر* (doctor).'],
    ex: [['راسي يعورني وفيني حرارة.', 'rāsi yʿawwirni w-fīni ḥarāra — My head hurts and I have a fever.'], ['وين أقرب صيدلية؟', 'wēn agrab ṣaydaliyya? — Where is the nearest pharmacy?']],
    drills: [{ p: 'My head hurts: راسي ___', a: ['يعورني', 'yʿawwirni', 'yawwirni', 'yaawrni'] }, { p: 'fever: ___', a: ['حرارة', 'ḥarāra', 'harara'] }, { p: 'pharmacy: ___', a: ['صيدلية', 'ṣaydaliyya', 'saydaliyya'] }] },
  { cat: 'weather', title: 'الجو: weather', can: ['Say حر, برد, الدنيا تمطر, رطوبة, غبار', 'Talk about the Gulf summer', 'Ask شلون الجو؟'],
    words: [['الجو', 'the weather', 'il-jaw'], ['حر', 'heat; hot', 'ḥarr'], ['برد', 'cold', 'bard'], ['مطر', 'rain', 'maṭar'], ['رطوبة', 'humidity', 'ruṭūba'], ['غبار', 'dust', 'ghbār'], ['الصيف', 'summer', 'iṣ-ṣēf'], ['الشتا', 'winter', 'ish-shita']],
    sum: 'شلون الجو؟ — حر (hot), برد (cold), رطوبة (humid), غبار (dusty); الدنيا تمطر (it’s raining); seasons: الصيف، الشتا.',
    body: ['**شلون الجو؟** — *الجو حر* (hot), *الجو برد* (cold), *فيه رطوبة* (it’s humid), *فيه غبار* (it’s dusty).', '*الدنيا تمطر* (it’s raining).', '**Seasons**: the long hot *الصيف* and the mild *الشتا*; “in summer” = *في الصيف*.'],
    ex: [['في الصيف الحر والرطوبة وايد.', 'fiṣ-ṣēf il-ḥarr w-ir-ruṭūba wāyid — In summer the heat and the humidity are intense.'], ['الدنيا تمطر اليوم.', 'id-dinya tumṭur il-yōm — It’s raining today.']],
    drills: [{ p: 'heat: ___', a: ['حر', 'ḥarr', 'harr', 'har'] }, { p: 'humidity: ___', a: ['رطوبة', 'ruṭūba', 'rutuba'] }, { p: 'rain: ___', a: ['مطر', 'maṭar', 'matar'] }] });

const acm = topics('acm', 10,
  { cat: 'health', title: 'راسي يوجعني: health', can: ['Say راسي يوجعني', 'Say عندي حرارة, آني مريض', 'Ask for the طبيب or the صيدلية'],
    words: [['راس', 'head', 'rās'], ['بطن', 'belly; stomach', 'baṭin'], ['حرارة', 'fever; temperature', 'ḥarāra'], ['مريض', 'ill; sick', 'marīḍ', 'adj'], ['دوا', 'medicine', 'dawa'], ['طبيب', 'doctor', 'ṭabīb'], ['صيدلية', 'pharmacy', 'ṣaydaliyya'], ['مستشفى', 'hospital', 'mustashfa']],
    sum: 'راسي يوجعني (my head hurts me); بطني يوجعني (my stomach hurts); عندي حرارة (I have a fever); آني مريض / مريضة (I’m ill).',
    body: ['**What hurts** + *يوجعني* (hurts me): *راسي يوجعني*, *بطني يوجعني*, *سني يوجعني*.', '**Being ill**: *عندي حرارة* (I have a fever), *آني مريض / مريضة* (I’m ill).', 'Places: *الصيدلية* (pharmacy), *المستشفى* (hospital); the *طبيب* gives *دوا*.'],
    ex: [['راسي يوجعني وعندي حرارة.', 'rāsi yūjaʿni w-ʿindi ḥarāra — My head hurts and I have a fever.'], ['وين المستشفى؟', 'wēn il-mustashfa? — Where is the hospital?']],
    drills: [{ p: 'My head hurts: راسي ___', a: ['يوجعني', 'yūjaʿni', 'yujaani', 'yujani'] }, { p: 'fever: ___', a: ['حرارة', 'ḥarāra', 'harara'] }, { p: 'doctor: ___', a: ['طبيب', 'ṭabīb', 'tabib'] }] },
  { cat: 'weather', title: 'الجو: weather', can: ['Say حار, بارد, دا تمطر, عجاج', 'Talk about the Iraqi summer', 'Ask شلون الجو؟'],
    words: [['الجو', 'the weather', 'ij-jaw'], ['حار', 'hot', 'ḥārr', 'adj'], ['بارد', 'cold', 'bārid', 'adj'], ['مطر', 'rain', 'muṭar'], ['عجاج', 'dust storm', 'ʿajāj'], ['الصيف', 'summer', 'iṣ-ṣēf'], ['الشتا', 'winter', 'ish-shita']],
    sum: 'شلون الجو؟ — حار (hot), بارد (cold); دا تمطر (it’s raining); اكو عجاج (there’s a dust storm); seasons: الصيف، الشتا.',
    body: ['**شلون الجو؟** — *الجو حار* (hot), *الجو بارد* (cold).', '*دا تمطر* (it’s raining: *دا* marks “right now”), *اكو عجاج* (there’s a dust storm).', '**Seasons**: the very hot *الصيف* and the cool, sometimes rainy *الشتا*.'],
    ex: [['بالصيف بغداد كلش حارة.', 'biṣ-ṣēf baghdād kulish ḥārra — In summer Baghdad is extremely hot.'], ['اليوم اكو عجاج.', 'il-yōm aku ʿajāj — Today there’s a dust storm.']],
    drills: [{ p: 'hot: ___', a: ['حار', 'ḥārr', 'harr', 'har'] }, { p: 'It’s raining: ___ تمطر', a: ['دا', 'da'] }, { p: 'dust storm: ___', a: ['عجاج', 'ʿajāj', 'ajaj'] }] });

export const EXT_TOPICS_AR = { aeb, ary, afb, acm };
