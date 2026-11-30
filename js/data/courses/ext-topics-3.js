// Health, weather and clothes units for nine non-Latin-script courses.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  health: ['Saying what hurts', 'Say what hurts, describe symptoms and get help at the pharmacy or doctor’s.'],
  weather: ['Talking about the weather', 'Talk about the weather and the seasons.'],
  clothes: ['Wearing, putting on and trying on clothes', 'Name clothes, say what you are wearing and shop for them.'],
};

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.cat];
    out.units.push({ n, level: 'A2', title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || 'n', s.cat, n, tr ? { tr } : {}));
    out.grammar.push({ id: `${id}-topic-${s.cat}`, u: n, level: 'A2', title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills, ...(s.mistakes ? { mistakes: s.mistakes } : {}) });
  });
  return out;
}

const ja = topics('ja', 23,
  { cat: 'health', title: 'あたまが いたい: health', can: ['Say あたまが いたいです / おなかが いたいです', 'Say ねつが あります, かぜを ひきました', 'Say くすりを のみます'],
    words: [['あたま', 'head', 'atama'], ['おなか', 'stomach; belly', 'onaka'], ['のど', 'throat', 'nodo'], ['ねつ', 'fever', 'netsu'], ['せき', 'cough', 'seki'], ['かぜ', 'a cold', 'kaze'], ['いたい', 'painful; it hurts', 'itai', 'adj'], ['くすり', 'medicine', 'kusuri'], ['やっきょく', 'pharmacy', 'yakkyoku'], ['いしゃ', 'doctor', 'isha'], ['びょういん', 'hospital', 'byōin']],
    sum: 'body part + が いたい (あたまが いたいです = I have a headache); ねつが あります (I have a fever); せきが でます (I’m coughing); かぜを ひきました (I’ve caught a cold); くすりを のみます (take medicine).',
    body: ['**What hurts**: body part + *が いたい(です)*: *あたまが いたいです*, *おなかが いたいです*, *のどが いたいです*.', '**Symptoms**: *ねつが あります* (I have a fever), *せきが でます* (I have a cough), *かぜを ひきました* (I caught a cold).', 'Medicine is “drunk”: *くすりを のみます*, even for pills. At the pharmacy: *かぜぐすりは ありますか* (do you have cold medicine?).'],
    ex: [['おなかが いたくて、ねつも あります。', 'onaka ga itakute, netsu mo arimasu — My stomach hurts and I also have a fever.'], ['かぜぐすりは ありますか。', 'kazegusuri wa arimasu ka — Do you have cold medicine?']],
    drills: [{ p: 'My head hurts: あたまが ___', a: ['いたい', 'いたいです', 'itai', 'itai desu'] }, { p: 'I have a fever: ねつが ___', a: ['あります', 'arimasu'] }, { p: 'take medicine: くすりを ___', a: ['のみます', 'のむ', 'nomimasu', 'nomu'] }],
    mistakes: [{ wrong: 'くすりを たべます', right: 'くすりを のみます', why: 'Medicine is “drunk” (のむ) in Japanese, even tablets.' }] },
  { cat: 'clothes', title: 'きる・はく・かぶる: clothes', can: ['Name everyday clothes', 'Choose きる, はく or かぶる for the body part', 'Say …を きて います (I’m wearing …)'],
    words: [['ふく', 'clothes', 'fuku'], ['シャツ', 'shirt', 'shatsu'], ['ズボン', 'trousers', 'zubon'], ['スカート', 'skirt', 'sukāto'], ['くつ', 'shoes', 'kutsu'], ['くつした', 'socks', 'kutsushita'], ['ぼうし', 'hat; cap', 'bōshi'], ['コート', 'coat', 'kōto'], ['きる', 'to wear (upper body)', 'kiru', 'v'], ['はく', 'to wear (lower body, shoes)', 'haku', 'v'], ['かぶる', 'to wear (on the head)', 'kaburu', 'v'], ['ぬぐ', 'to take off', 'nugu', 'v']],
    sum: 'The verb for “wear” depends on the body part: きる (shirt, coat), はく (trousers, skirt, shoes, socks), かぶる (hat); ぬぐ = take off. “Is wearing” = 〜て いる: シャツを きて います.',
    body: ['**きる** for the upper body or whole body: *シャツを きる, コートを きる*.', '**はく** for the lower body and feet: *ズボンを はく, スカートを はく, くつを はく, くつしたを はく*. **かぶる** for hats: *ぼうしを かぶる*.', '**Is wearing** uses *〜て いる*: *あかい セーターを きて います*. Take off: *ぬぐ* — *くつを ぬいで ください*. Trying on: *きて みても いいですか*.'],
    ex: [['あかい セーターを きて います。', 'akai sētā o kite imasu — I’m wearing a red sweater.'], ['ここで くつを ぬいで ください。', 'koko de kutsu o nuide kudasai — Please take off your shoes here.']],
    drills: [{ p: 'wear a shirt: シャツを ___', a: ['きる', 'きます', 'kiru', 'kimasu'] }, { p: 'wear shoes: くつを ___', a: ['はく', 'はきます', 'haku', 'hakimasu'] }, { p: 'wear a hat: ぼうしを ___', a: ['かぶる', 'かぶります', 'kaburu', 'kaburimasu'] }],
    mistakes: [{ wrong: 'くつを きる', right: 'くつを はく', why: 'Shoes, trousers and socks take はく; きる is for the upper body.' }] });

const ko = topics('ko', 22,
  { cat: 'health', title: '머리가 아파요: health', can: ['Say 머리가 아파요 / 배가 아파요', 'Say 열이 나요, 감기에 걸렸어요', 'Say 약을 먹어요'],
    words: [['머리', 'head', 'meori'], ['배', 'stomach; belly', 'bae'], ['목', 'throat; neck', 'mok'], ['열', 'fever', 'yeol'], ['기침', 'cough', 'gichim'], ['감기', 'a cold', 'gamgi'], ['아프다', 'to hurt; to be sick', 'apeuda', 'v'], ['약', 'medicine', 'yak'], ['약국', 'pharmacy', 'yakguk'], ['병원', 'hospital; clinic', 'byeongwon']],
    sum: 'body part + 이/가 아파요 (머리가 아파요 = my head hurts); 열이 나요 (I have a fever); 기침이 나요 (I’m coughing); 감기에 걸렸어요 (I caught a cold); 약을 먹어요 (take medicine).',
    body: ['**What hurts**: body part + *이/가 아파요*: *머리가 아파요*, *배가 아파요*, *목이 아파요*.', '**Symptoms**: *열이 나요* (I have a fever), *기침이 나요* (I have a cough); a cold: *감기에 걸렸어요* (literally “I got caught by a cold”).', 'Medicine is “eaten”: *약을 먹어요*. At the pharmacy (*약국*): *감기약 있어요?*'],
    ex: [['머리가 아프고 열이 나요.', 'meoriga apeugo yeori nayo — I have a headache and a fever.'], ['감기약 있어요?', 'gamgiyak isseoyo? — Do you have cold medicine?']],
    drills: [{ p: 'My head hurts: 머리가 ___', a: ['아파요', 'apayo'] }, { p: 'I have a fever: 열이 ___', a: ['나요', 'nayo'] }, { p: 'I caught a cold: 감기에 ___', a: ['걸렸어요', 'geollyeosseoyo'] }] },
  { cat: 'weather', title: '날씨가 어때요? Weather', can: ['Say 더워요, 추워요, 비가 와요, 눈이 와요, 바람이 불어요', 'Name the seasons', 'Ask 날씨가 어때요?'],
    words: [['날씨', 'weather', 'nalssi'], ['비', 'rain', 'bi'], ['눈', 'snow; eye', 'nun'], ['바람', 'wind', 'baram'], ['덥다', 'to be hot', 'deopda', 'adj'], ['춥다', 'to be cold', 'chupda', 'adj'], ['봄', 'spring', 'bom'], ['여름', 'summer', 'yeoreum'], ['가을', 'autumn', 'gaeul'], ['겨울', 'winter', 'gyeoul']],
    sum: '날씨가 어때요? — 더워요 / 추워요 / 맑아요; 비가 와요 (it’s raining), 눈이 와요 (it’s snowing), 바람이 불어요 (it’s windy); seasons + 에: 봄에, 여름에, 가을에, 겨울에.',
    body: ['**날씨가 어때요?** — *더워요* (hot), *추워요* (cold), *따뜻해요* (warm), *맑아요* (clear), *흐려요* (cloudy). *덥다, 춥다* are ㅂ-irregular: *더워요, 추워요*.', '*비가 와요* (it’s raining), *눈이 와요* (it’s snowing), *바람이 불어요* (it’s windy).', '**Seasons** with *에*: *봄에, 여름에, 가을에, 겨울에*.'],
    ex: [['오늘은 춥고 눈이 와요.', 'oneureun chupgo nuni wayo — Today it’s cold and snowing.'], ['여름에는 서울이 아주 더워요.', 'yeoreumeneun seouri aju deowoyo — In summer Seoul is very hot.']],
    drills: [{ p: 'It’s raining: 비가 ___', a: ['와요', 'wayo'] }, { p: 'It’s cold: ___', a: ['추워요', 'chuwoyo'] }, { p: 'summer: ___', a: ['여름', 'yeoreum'] }],
    mistakes: [{ wrong: '날씨가 차가워요', right: '날씨가 추워요', why: 'Cold weather is 춥다; 차갑다 is for things cold to the touch, like water.' }] });

const zh = topics('zh', 24,
  { cat: 'health', title: '我头疼: health', can: ['Say 我头疼 / 我肚子疼', 'Say 我发烧了, 我感冒了', 'Say 吃药, 去医院看医生'],
    words: [['头', 'head', 'tóu'], ['肚子', 'stomach; belly', 'dùzi'], ['牙', 'tooth', 'yá'], ['发烧', 'to have a fever', 'fāshāo', 'v'], ['咳嗽', 'to cough', 'késou', 'v'], ['感冒', 'a cold; to catch a cold', 'gǎnmào'], ['疼', 'to hurt; to ache', 'téng', 'v'], ['药', 'medicine', 'yào'], ['药店', 'pharmacy', 'yàodiàn'], ['医生', 'doctor', 'yīshēng'], ['医院', 'hospital', 'yīyuàn']],
    sum: 'body part + 疼 (我头疼 = I have a headache; 我肚子疼); 我发烧了 (I have a fever); 我感冒了 (I’ve caught a cold); 吃药 (take medicine); 看医生 (see a doctor).',
    body: ['**What hurts**: body part + *疼*: *我头疼, 我肚子疼, 我牙疼*.', '**Symptoms** with *了* for a new situation: *我发烧了* (I’ve got a fever), *我感冒了* (I’ve caught a cold); *我咳嗽* (I’m coughing).', 'Medicine is “eaten”: *吃药*. See a doctor: *看医生*. At the pharmacy: *有感冒药吗？*'],
    ex: [['我头疼，还发烧了。', 'Wǒ tóu téng, hái fāshāo le. — I have a headache and a fever too.'], ['你应该去医院看医生。', 'Nǐ yīnggāi qù yīyuàn kàn yīshēng. — You should go to the hospital to see a doctor.']],
    drills: [{ p: 'I have a headache: 我头___', a: ['疼', 'téng', 'teng'] }, { p: 'I’ve caught a cold: 我___了', a: ['感冒', 'gǎnmào', 'ganmao'] }, { p: 'take medicine: ___药', a: ['吃', 'chī', 'chi'] }] },
  { cat: 'weather', title: '天气怎么样? Weather', can: ['Say 很热, 很冷, 下雨了, 下雪了, 刮风', 'Name the seasons', 'Ask 今天天气怎么样？'],
    words: [['天气', 'weather', 'tiānqì'], ['雨', 'rain', 'yǔ'], ['雪', 'snow', 'xuě'], ['风', 'wind', 'fēng'], ['热', 'hot', 'rè', 'adj'], ['冷', 'cold', 'lěng', 'adj'], ['晴', 'sunny; clear', 'qíng', 'adj'], ['春天', 'spring', 'chūntiān'], ['夏天', 'summer', 'xiàtiān'], ['秋天', 'autumn', 'qiūtiān'], ['冬天', 'winter', 'dōngtiān']],
    sum: '今天天气怎么样？— 很热 / 很冷 / 晴天; 下雨了 (it’s started raining), 下雪了 (it’s snowing), 刮风 (it’s windy); seasons: 春天, 夏天, 秋天, 冬天.',
    body: ['**今天天气怎么样？** — *很热, 很冷, 很暖和* (warm), *晴天* (sunny day), *阴天* (overcast).', 'Rain and snow “come down”: *下雨了* (it’s raining), *下雪了* (it’s snowing); wind “blows”: *刮风*.', '**Seasons**: *春天, 夏天, 秋天, 冬天*; *北京的冬天很冷* (Beijing’s winter is cold).'],
    ex: [['今天很冷，下雪了。', 'Jīntiān hěn lěng, xià xuě le. — It’s very cold today; it’s snowing.'], ['北京的夏天很热。', 'Běijīng de xiàtiān hěn rè. — Summer in Beijing is very hot.']],
    drills: [{ p: 'It’s raining: 下___了', a: ['雨', 'yǔ', 'yu'] }, { p: 'It’s cold: 很___', a: ['冷', 'lěng', 'leng'] }, { p: 'winter: ___', a: ['冬天', 'dōngtiān', 'dongtian'] }] });

const he = topics('he', 17,
  { cat: 'health', title: 'כואב לי הראש: health', can: ['Say כואב לי הראש / כואבת לי הבטן', 'Say יש לי חום, אני מצונן', 'Ask at the בית מרקחת'],
    words: [['ראש', 'head', 'rosh'], ['בטן', 'stomach; belly', 'beten'], ['שן', 'tooth', 'shen'], ['חום', 'fever; heat', 'khom'], ['שיעול', 'cough', 'shi’ul'], ['כאב', 'pain', 'ke’ev'], ['תרופה', 'medicine', 'trufa'], ['בית מרקחת', 'pharmacy', 'beit mirkakhat'], ['רופא', 'doctor', 'rofe']],
    sum: 'כואב agrees with what hurts: כואב לי הראש (m), כואבת לי הבטן (f), כואבות לי השיניים (f pl); יש לי חום / שיעול; אני מצונן (מצוננת) = I have a cold.',
    body: ['**What hurts** is the subject; *כואב* agrees with it and the person takes *ל-*: *כואב לי הראש*, *כואבת לי הבטן*, *כואבות לי השיניים*; *מה כואב לך?*', '**Symptoms** with *יש לי*: *יש לי חום, יש לי שיעול*; a cold: *אני מצונן / מצוננת*.', 'At the pharmacy: *יש לכם משהו נגד כאב ראש?*'],
    ex: [['כואבת לי הבטן ויש לי חום.', 'ko’evet li ha-beten ve-yesh li khom. — My stomach hurts and I have a fever.'], ['יש לכם משהו נגד שיעול?', 'yesh lakhem mashehu neged shi’ul? — Do you have something for a cough?']],
    drills: [{ p: 'My head hurts: ___ לי הראש', a: ['כואב', 'ko’ev', 'koev'] }, { p: 'I have a fever: יש לי ___', a: ['חום', 'khom', 'chom'] }, { p: 'pharmacy: בית ___', a: ['מרקחת', 'mirkakhat'] }] },
  { cat: 'weather', title: 'מה מזג האוויר? Weather', can: ['Say חם, קר, יורד גשם, יורד שלג, יש רוח', 'Name the seasons', 'Ask מה מזג האוויר?'],
    words: [['מזג אוויר', 'weather', 'mezeg avir'], ['שמש', 'sun', 'shemesh'], ['גשם', 'rain', 'geshem'], ['שלג', 'snow', 'sheleg'], ['רוח', 'wind', 'ru’akh'], ['חם', 'hot; warm', 'kham', 'adj'], ['קר', 'cold', 'kar', 'adj'], ['אביב', 'spring', 'aviv'], ['קיץ', 'summer', 'kayits'], ['סתיו', 'autumn', 'stav'], ['חורף', 'winter', 'khoref']],
    sum: 'מה מזג האוויר? — חם / קר / נעים; יורד גשם (it’s raining), יורד שלג (it’s snowing), יש רוח (it’s windy); seasons: באביב, בקיץ, בסתיו, בחורף.',
    body: ['**מה מזג האוויר?** — *חם, קר, נעים* (pleasant), *מעונן* (cloudy).', 'Rain and snow “come down”: *יורד גשם*, *יורד שלג*; *יש רוח* (it’s windy).', '**Seasons** with *ב-*: *באביב, בקיץ, בסתיו, בחורף*.'],
    ex: [['היום קר ויורד גשם.', 'ha-yom kar ve-yored geshem. — Today it’s cold and raining.'], ['בקיץ חם מאוד בתל אביב.', 'ba-kayits kham me’od be-Tel Aviv. — In summer it’s very hot in Tel Aviv.']],
    drills: [{ p: 'It’s raining: יורד ___', a: ['גשם', 'geshem'] }, { p: 'It’s cold: ___', a: ['קר', 'kar'] }, { p: 'in winter: ___', a: ['בחורף', 'ba-khoref', 'bakhoref'] }] });

const hi = topics('hi', 17,
  { cat: 'health', title: 'मुझे बुख़ार है: health', can: ['Say मेरे सिर में दर्द है', 'Say मुझे बुख़ार / खाँसी / ज़ुकाम है', 'Ask for दवा'],
    words: [['सिर', 'head', 'sir'], ['पेट', 'stomach; belly', 'peṭ'], ['दाँत', 'tooth', 'dā̃t'], ['बुख़ार', 'fever', 'bukhār'], ['खाँसी', 'cough', 'khā̃sī'], ['ज़ुकाम', 'a cold', 'zukām'], ['दर्द', 'pain', 'dard'], ['दवा', 'medicine', 'davā'], ['डॉक्टर', 'doctor', 'ḍŏkṭar']],
    sum: 'मेरे सिर में दर्द है (I have a headache: “pain in my head”); मेरे पेट में दर्द है; मुझे बुख़ार है (I have a fever), मुझे खाँसी / ज़ुकाम है.',
    body: ['**What hurts**: *मेरे … में दर्द है*: *मेरे सिर में दर्द है*, *मेरे पेट में दर्द है*, *मेरे दाँत में दर्द है*.', '**Symptoms** with *मुझे … है*: *मुझे बुख़ार है* (fever), *मुझे खाँसी है* (cough), *मुझे ज़ुकाम है* (a cold).', 'At the chemist: *क्या आपके पास खाँसी की दवा है?*'],
    ex: [['मेरे सिर में दर्द है और मुझे बुख़ार है।', 'mere sir meṃ dard hai aur mujhe bukhār hai. — I have a headache and a fever.'], ['क्या आपके पास खाँसी की दवा है?', 'kyā āpke pās khā̃sī kī davā hai? — Do you have cough medicine?']],
    drills: [{ p: 'I have a fever: मुझे ___ है', a: ['बुख़ार', 'बुखार', 'bukhār', 'bukhar'] }, { p: 'pain: ___', a: ['दर्द', 'dard'] }, { p: 'medicine: ___', a: ['दवा', 'davā', 'dava'] }] },
  { cat: 'weather', title: 'मौसम कैसा है? Weather', can: ['Say गर्मी है, ठंड है, बारिश हो रही है, धूप है', 'Name the seasons', 'Ask मौसम कैसा है?'],
    words: [['मौसम', 'weather; season', 'mausam'], ['धूप', 'sunshine', 'dhūp'], ['बारिश', 'rain', 'bāriś'], ['हवा', 'wind; air', 'havā'], ['गर्मी', 'heat; summer', 'garmī'], ['ठंड', 'cold', 'ṭhaṇḍ'], ['सर्दी', 'winter; cold', 'sardī'], ['बरसात', 'rainy season', 'barsāt'], ['बसंत', 'spring', 'basant']],
    sum: 'मौसम कैसा है? — गर्मी है (it’s hot), ठंड है (it’s cold), धूप है (it’s sunny); बारिश हो रही है (it’s raining), हवा चल रही है (it’s windy); seasons: गर्मियों में, सर्दियों में, बरसात में.',
    body: ['**मौसम कैसा है?** — weather nouns with *है*: *गर्मी है* (it’s hot), *ठंड है* (it’s cold), *धूप है* (it’s sunny).', '*बारिश हो रही है* (it’s raining), *हवा चल रही है* (the wind is blowing).', '**Seasons**: *गर्मियों में* (in the summer), *सर्दियों में* (in the winter), *बरसात में* (in the rainy season).'],
    ex: [['आज बहुत ठंड है।', 'āj bahut ṭhaṇḍ hai. — It’s very cold today.'], ['गर्मियों में दिल्ली में बहुत गर्मी होती है।', 'garmiyoṃ meṃ dillī meṃ bahut garmī hotī hai. — In summer it gets very hot in Delhi.']],
    drills: [{ p: 'weather: ___', a: ['मौसम', 'mausam'] }, { p: 'It’s raining: बारिश हो रही ___', a: ['है', 'hai'] }, { p: 'cold: ___', a: ['ठंड', 'ṭhaṇḍ', 'thand'] }] });

const ur = topics('ur', 17,
  { cat: 'health', title: 'مجھے بخار ہے: health', can: ['Say میرے سر میں درد ہے', 'Say مجھے بخار / کھانسی / زکام ہے', 'Ask for دوا'],
    words: [['سر', 'head', 'sar'], ['پیٹ', 'stomach; belly', 'peṭ'], ['دانت', 'tooth', 'dānt'], ['بخار', 'fever', 'bukhār'], ['کھانسی', 'cough', 'khānsī'], ['زکام', 'a cold', 'zukām'], ['درد', 'pain', 'dard'], ['دوا', 'medicine', 'davā'], ['ڈاکٹر', 'doctor', 'ḍākṭar']],
    sum: 'میرے سر میں درد ہے (I have a headache: “pain in my head”); میرے پیٹ میں درد ہے; مجھے بخار ہے (I have a fever), مجھے کھانسی / زکام ہے.',
    body: ['**What hurts**: *میرے … میں درد ہے*: *میرے سر میں درد ہے*, *میرے پیٹ میں درد ہے*.', '**Symptoms** with *مجھے … ہے*: *مجھے بخار ہے* (fever), *مجھے کھانسی ہے* (cough), *مجھے زکام ہے* (a cold).', 'At the chemist: *کیا آپ کے پاس کھانسی کی دوا ہے؟*'],
    ex: [['میرے سر میں درد ہے اور مجھے بخار ہے۔', 'mere sar mẽ dard hai aur mujhe bukhār hai. — I have a headache and a fever.'], ['کیا آپ کے پاس کھانسی کی دوا ہے؟', 'kyā āp ke pās khānsī kī davā hai? — Do you have cough medicine?']],
    drills: [{ p: 'I have a fever: مجھے ___ ہے', a: ['بخار', 'bukhār', 'bukhar'] }, { p: 'pain: ___', a: ['درد', 'dard'] }, { p: 'medicine: ___', a: ['دوا', 'davā', 'dava'] }] },
  { cat: 'weather', title: 'موسم کیسا ہے؟ Weather', can: ['Say گرمی ہے، سردی ہے، بارش ہو رہی ہے، دھوپ ہے', 'Name the seasons', 'Ask موسم کیسا ہے؟'],
    words: [['موسم', 'weather; season', 'mausam'], ['دھوپ', 'sunshine', 'dhūp'], ['بارش', 'rain', 'bārish'], ['ہوا', 'wind; air', 'havā'], ['گرمی', 'heat; summer', 'garmī'], ['سردی', 'cold; winter', 'sardī'], ['برسات', 'rainy season', 'barsāt'], ['بہار', 'spring', 'bahār'], ['خزاں', 'autumn', 'khizā̃']],
    sum: 'موسم کیسا ہے؟ — گرمی ہے (it’s hot), سردی ہے (it’s cold), دھوپ ہے (it’s sunny); بارش ہو رہی ہے (it’s raining); seasons: گرمیوں میں، سردیوں میں، برسات میں.',
    body: ['**موسم کیسا ہے؟** — weather nouns with *ہے*: *گرمی ہے*, *سردی ہے*, *دھوپ ہے*.', '*بارش ہو رہی ہے* (it’s raining), *ہوا چل رہی ہے* (the wind is blowing).', '**Seasons**: *گرمیوں میں* (in summer), *سردیوں میں* (in winter), *بہار* (spring), *خزاں* (autumn).'],
    ex: [['آج بہت سردی ہے۔', 'āj bahut sardī hai. — It’s very cold today.'], ['گرمیوں میں لاہور میں بہت گرمی ہوتی ہے۔', 'garmiyõ mẽ Lāhaur mẽ bahut garmī hotī hai. — In summer it gets very hot in Lahore.']],
    drills: [{ p: 'weather: ___', a: ['موسم', 'mausam'] }, { p: 'rain: ___', a: ['بارش', 'bārish', 'barish'] }, { p: 'cold (weather): ___', a: ['سردی', 'sardī', 'sardi'] }] });

const fa = topics('fa', 17,
  { cat: 'health', title: 'سرم درد می‌کند: health', can: ['Say سرم درد می‌کند', 'Say تب دارم، سرما خورده‌ام', 'Ask at the داروخانه'],
    words: [['سر', 'head', 'sar'], ['شکم', 'stomach; belly', 'shekam'], ['دندان', 'tooth', 'dandān'], ['تب', 'fever', 'tab'], ['سرفه', 'cough', 'sorfe'], ['سرماخوردگی', 'a cold', 'sarmāxordegi'], ['درد', 'pain', 'dard'], ['دارو', 'medicine', 'dāru'], ['داروخانه', 'pharmacy', 'dāruxāne'], ['پزشک', 'doctor', 'pezeshk']],
    sum: 'body part + possessive + درد می‌کند: سرم درد می‌کند (my head hurts), دندانم درد می‌کند; تب دارم (I have a fever); سرفه می‌کنم (I’m coughing); سرما خورده‌ام (I’ve caught a cold).',
    body: ['**What hurts**: body part + possessive *-am* + *درد می‌کند*: *سرم درد می‌کند*, *شکمم درد می‌کند*; colloquial *سرم درد می‌کنه*.', '**Symptoms**: *تب دارم* (I have a fever), *سرفه می‌کنم* (I’m coughing); a cold: *سرما خورده‌ام* (literally “I have eaten cold”).', 'At the pharmacy: *برای سرفه چیزی دارید؟*'],
    ex: [['سرم درد می‌کند و تب دارم.', 'saram dard mikonad va tab dāram. — My head hurts and I have a fever.'], ['برای سرفه چیزی دارید؟', 'barāye sorfe chizi dārid? — Do you have something for a cough?']],
    drills: [{ p: 'I have a fever: ___ دارم', a: ['تب', 'tab'] }, { p: 'medicine: ___', a: ['دارو', 'dāru', 'daru'] }, { p: 'pharmacy: ___', a: ['داروخانه', 'dāruxāne', 'daruxane', 'darukhane'] }] },
  { cat: 'weather', title: 'هوا چطور است؟ Weather', can: ['Say هوا گرم است، هوا سرد است، باران می‌بارد، برف می‌بارد', 'Name the seasons', 'Ask هوا چطور است؟'],
    words: [['هوا', 'weather; air', 'havā'], ['آفتاب', 'sun; sunshine', 'āftāb'], ['باران', 'rain', 'bārān'], ['برف', 'snow', 'barf'], ['باد', 'wind', 'bād'], ['گرم', 'warm; hot', 'garm', 'adj'], ['سرد', 'cold', 'sard', 'adj'], ['بهار', 'spring', 'bahār'], ['تابستان', 'summer', 'tābestān'], ['پاییز', 'autumn', 'pāyiz'], ['زمستان', 'winter', 'zemestān']],
    sum: 'هوا چطور است؟ — هوا گرم / سرد / آفتابی است; باران می‌بارد (it’s raining), برف می‌بارد (it’s snowing), باد می‌آید (it’s windy); seasons: بهار، تابستان، پاییز، زمستان.',
    body: ['**هوا چطور است؟** — *هوا گرم است, هوا سرد است, هوا آفتابی است* (sunny), *هوا ابری است* (cloudy).', '*باران می‌بارد* (it’s raining), *برف می‌بارد* (it’s snowing), *باد می‌آید* (it’s windy).', '**Seasons**: *در بهار, در تابستان, در پاییز, در زمستان*; habitually *زمستان‌ها* (in winters).'],
    ex: [['امروز هوا سرد است و برف می‌بارد.', 'emruz havā sard ast va barf mibārad. — Today it’s cold and snowing.'], ['تابستان‌ها هوای تهران گرم است.', 'tābestān-hā havā-ye Tehrān garm ast. — In summer the weather in Tehran is hot.']],
    drills: [{ p: 'It’s raining: باران ___', a: ['می‌بارد', 'میبارد', 'mibārad', 'mibarad'] }, { p: 'cold: ___', a: ['سرد', 'sard'] }, { p: 'winter: ___', a: ['زمستان', 'zemestān', 'zemestan'] }] });

const th = topics('th', 15,
  { cat: 'health', title: 'ปวดหัว: health', can: ['Say ปวดหัว / ปวดท้อง / ปวดฟัน', 'Say เป็นไข้, เป็นหวัด, ไอ', 'Ask at the ร้านขายยา'],
    words: [['หัว', 'head', 'hǔa'], ['ท้อง', 'stomach; belly', 'thóng'], ['ฟัน', 'tooth', 'fan'], ['ไข้', 'fever', 'khâi'], ['ไอ', 'to cough', 'ai', 'v'], ['หวัด', 'a cold', 'wàt'], ['ปวด', 'to ache', 'pùat', 'v'], ['ยา', 'medicine', 'yaa'], ['ร้านขายยา', 'pharmacy', 'ráan khǎai yaa'], ['หมอ', 'doctor', 'mǒr']],
    sum: 'ปวด + body part: ปวดหัว (headache), ปวดท้อง (stomach ache), ปวดฟัน (toothache); เป็นไข้ (have a fever), เป็นหวัด (have a cold), ไอ (cough); กินยา (take medicine).',
    body: ['**What hurts**: *ปวด* + body part: *ปวดหัว, ปวดท้อง, ปวดฟัน*; for a wound or sharp pain *เจ็บ*: *เจ็บคอ* (sore throat).', '**Illnesses** with *เป็น*: *เป็นไข้* (fever), *เป็นหวัด* (a cold); *ไอ* (to cough).', 'Medicine is “eaten”: *กินยา*. At the pharmacy (*ร้านขายยา*): *มียาแก้ไอไหมครับ* (do you have cough medicine?).'],
    ex: [['ผมปวดหัว เป็นไข้ด้วยครับ', 'phǒm pùat hǔa, pen khâi dûay khráp — I have a headache, and a fever too.'], ['มียาแก้ไอไหมครับ', 'mii yaa kâe ai mái khráp? — Do you have cough medicine?']],
    drills: [{ p: 'headache: ปวด___', a: ['หัว', 'hǔa', 'hua'] }, { p: 'to have a fever: เป็น___', a: ['ไข้', 'khâi', 'khai'] }, { p: 'take medicine: กิน___', a: ['ยา', 'yaa', 'ya'] }] },
  { cat: 'weather', title: 'อากาศเป็นยังไง: weather', can: ['Say ร้อน, หนาว, ฝนตก, ลมแรง', 'Talk about หน้าร้อน, หน้าฝน, หน้าหนาว', 'Ask อากาศเป็นยังไง'],
    words: [['อากาศ', 'weather; air', 'aa-kàat'], ['ฝน', 'rain', 'fǒn'], ['ลม', 'wind', 'lom'], ['แดด', 'sunshine', 'dàet'], ['ร้อน', 'hot', 'rón', 'adj'], ['หนาว', 'cold', 'nǎao', 'adj'], ['หน้าร้อน', 'hot season', 'nâa rón'], ['หน้าฝน', 'rainy season', 'nâa fǒn'], ['หน้าหนาว', 'cool season', 'nâa nǎao']],
    sum: 'อากาศเป็นยังไง — ร้อน / หนาว / แดดออก; ฝนตก (it’s raining), ลมแรง (strong wind); seasons: หน้าร้อน (hot), หน้าฝน (rainy), หน้าหนาว (cool).',
    body: ['**อากาศเป็นยังไง** — *ร้อน* (hot), *หนาว* (cold), *เย็น* (cool), *แดดออก* (the sun is out).', '*ฝนตก* (it’s raining; literally “rain falls”), *ลมแรง* (the wind is strong).', '**Seasons**: *หน้าร้อน* (hot season), *หน้าฝน* (rainy season), *หน้าหนาว* (cool season).'],
    ex: [['วันนี้ร้อนมาก', 'wan-níi rón mâak — It’s very hot today.'], ['หน้าฝนฝนตกทุกวัน', 'nâa fǒn fǒn tòk thúk wan — In the rainy season it rains every day.']],
    drills: [{ p: 'It’s raining: ฝน___', a: ['ตก', 'tòk', 'tok'] }, { p: 'hot: ___', a: ['ร้อน', 'rón', 'ron'] }, { p: 'cold: ___', a: ['หนาว', 'nǎao', 'naao', 'nao'] }] });

const arb = topics('arb', 22,
  { cat: 'health', title: 'عندي صداع: health', can: ['Say عندي صداع / رأسي يؤلمني', 'Say عندي حمى، عندي زكام', 'Ask at the صيدلية'],
    words: [['رأس', 'head', 'raʾs'], ['معدة', 'stomach', 'maʿida'], ['سن', 'tooth', 'sinn'], ['حمى', 'fever', 'ḥummā'], ['سعال', 'cough', 'suʿāl'], ['زكام', 'a cold', 'zukām'], ['صداع', 'headache', 'ṣudāʿ'], ['ألم', 'pain', 'ʾalam'], ['دواء', 'medicine', 'dawāʾ'], ['صيدلية', 'pharmacy', 'ṣaydaliyya']],
    sum: 'عندي صداع (I have a headache); رأسي يؤلمني (my head hurts me); عندي حمى / سعال / زكام; عندي ألم في المعدة (I have a pain in my stomach).',
    body: ['**What hurts**: *عندي صداع* (I have a headache), or the body part + *يؤلمني* (hurts me): *رأسي يؤلمني*; *عندي ألم في …* (I have a pain in …).', '**Symptoms** with *عندي*: *عندي حمى* (fever), *عندي سعال* (cough), *عندي زكام* (a cold).', 'At the pharmacy: *هل عندكم دواء للسعال؟*'],
    ex: [['عندي صداع وحمى.', 'ʿindī ṣudāʿ wa-ḥummā — I have a headache and a fever.'], ['هل عندكم دواء للسعال؟', 'hal ʿindakum dawāʾ li-s-suʿāl? — Do you have medicine for a cough?']],
    drills: [{ p: 'I have a fever: عندي ___', a: ['حمى', 'ḥummā', 'hummā', 'humma'] }, { p: 'pharmacy: ___', a: ['صيدلية', 'ṣaydaliyya', 'saydaliyya'] }, { p: 'My head hurts: رأسي ___', a: ['يؤلمني', 'yuʾlimunī', 'yulimuni'] }] },
  { cat: 'weather', title: 'كيف الطقس؟ Weather', can: ['Say الجو حار، الجو بارد، تمطر، يتساقط الثلج', 'Name the seasons', 'Ask كيف الطقس اليوم؟'],
    words: [['طقس', 'weather', 'ṭaqs'], ['مطر', 'rain', 'maṭar'], ['ثلج', 'snow', 'thalj'], ['ريح', 'wind', 'rīḥ'], ['حار', 'hot', 'ḥārr', 'adj'], ['بارد', 'cold', 'bārid', 'adj'], ['ربيع', 'spring', 'rabīʿ'], ['صيف', 'summer', 'ṣayf'], ['خريف', 'autumn', 'kharīf'], ['شتاء', 'winter', 'shitāʾ']],
    sum: 'كيف الطقس اليوم؟ — الجو حار / بارد / معتدل; السماء تمطر (it’s raining), يتساقط الثلج (it’s snowing), الرياح قوية (it’s windy); seasons: في الربيع، في الصيف، في الخريف، في الشتاء.',
    body: ['**كيف الطقس اليوم؟** — *الجو حار* (hot), *الجو بارد* (cold), *الجو معتدل* (mild), *الجو مشمس* (sunny).', '*السماء تمطر* (it’s raining), *يتساقط الثلج* (it’s snowing), *الرياح قوية* (it’s windy).', '**Seasons** with *في*: *في الربيع, في الصيف, في الخريف, في الشتاء*.'],
    ex: [['الجو بارد اليوم والسماء تمطر.', 'al-jaww bārid al-yawm wa-s-samāʾ tumṭir — It’s cold today and it’s raining.'], ['الصيف في الرياض حار جدًا.', 'aṣ-ṣayf fī r-riyāḍ ḥārr jiddan — Summer in Riyadh is very hot.']],
    drills: [{ p: 'hot: ___', a: ['حار', 'ḥārr', 'harr', 'har'] }, { p: 'cold: ___', a: ['بارد', 'bārid', 'barid'] }, { p: 'winter: ___', a: ['شتاء', 'الشتاء', 'shitāʾ', 'shita', 'shitaa'] }] });

export const EXT_TOPICS_3 = { ja, ko, zh, he, hi, ur, fa, th, arb };
