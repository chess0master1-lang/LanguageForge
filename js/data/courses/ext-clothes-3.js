// “Clothes” units for eighteen more courses: naming clothes, wearing and putting on, taking off, trying on, sizes.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function clothes(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Name clothes, say what you are wearing and try clothes on in a shop.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', 'clothes', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-clothes`, u: n, level: 'A2', title: 'Wearing, putting on and trying on', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills, ...(s.mistakes ? { mistakes: s.mistakes } : {}) }],
    dialogues: [],
  };
}

const hi = clothes('hi', 22, { title: 'कपड़े: clothes', can: ['Name everyday clothes', 'Say मैंने जैकेट पहनी है', 'Ask क्या मैं पहनकर देख सकता हूँ?'],
  words: [['कपड़े', 'clothes', 'kapṛe'], ['कमीज़', 'shirt', 'kamīz'], ['पतलून', 'trousers', 'patlūn'], ['साड़ी', 'sari', 'sāṛī'], ['कुर्ता', 'kurta (long shirt)', 'kurtā'], ['जूते', 'shoes', 'jūte'], ['जैकेट', 'jacket', 'jaikeṭ'], ['टोपी', 'cap; hat', 'ṭopī'], ['मोज़े', 'socks', 'moze'], ['पहनना', 'to wear; to put on', 'pahannā', 'v'], ['उतारना', 'to take off', 'utārnā', 'v']],
  sum: 'पहनना (wear / put on): मैंने जैकेट पहनी है (I’ve put on a jacket); उतारना (take off): जूते उतारिए; पहनकर देखना (try on): क्या मैं पहनकर देख सकता हूँ? कौन-सा साइज़?',
  body: ['**Wearing**: *पहनना*: *मैं कुर्ता पहनता हूँ*, *उसने साड़ी पहनी है*.', '**Taking off**: *उतारना*: *जूते उतारिए* (please take off your shoes).', '**In the shop**: *क्या मैं पहनकर देख सकता / सकती हूँ?* *आपका साइज़ क्या है?* *यह बड़ा है*.'],
  ex: [['आज ठंड है, इसलिए मैंने जैकेट पहनी है।', 'āj ṭhaṇḍ hai, islie maiṃne jaikeṭ pahnī hai. — It’s cold today, so I’ve put on a jacket.'], ['क्या मैं यह कुर्ता पहनकर देख सकता हूँ?', 'kyā maiṃ yah kurtā pahankar dekh saktā hūṃ? — Can I try on this kurta?']],
  drills: [{ p: 'to wear: ___', a: ['पहनना', 'pahannā', 'pahanna', 'pehenna'] }, { p: 'Please take off your shoes: जूते ___', a: ['उतारिए', 'utāriye', 'utariye', 'utaariye'] }, { p: 'cap: ___', a: ['टोपी', 'ṭopī', 'topi'] }] });

const ur = clothes('ur', 22, { title: 'کپڑے: clothes', can: ['Name everyday clothes', 'Say میں نے جیکٹ پہنی ہے', 'Ask کیا میں پہن کر دیکھ سکتا ہوں؟'],
  words: [['کپڑے', 'clothes', 'kapṛe'], ['قمیض', 'shirt; kameez', 'qamīz'], ['شلوار', 'shalwar (loose trousers)', 'shalwār'], ['پتلون', 'trousers', 'patlūn'], ['جوتے', 'shoes', 'jūte'], ['جیکٹ', 'jacket', 'jaikeṭ'], ['ٹوپی', 'cap; hat', 'ṭopī'], ['موزے', 'socks', 'moze'], ['پہننا', 'to wear; to put on', 'pahannā', 'v'], ['اتارنا', 'to take off', 'utārnā', 'v']],
  sum: 'پہننا (wear / put on): میں نے جیکٹ پہنی ہے; اتارنا (take off): جوتے اتاریے; پہن کر دیکھنا (try on): کیا میں پہن کر دیکھ سکتا ہوں؟',
  body: ['**Wearing**: *پہننا*: *میں شلوار قمیض پہنتا ہوں*, *اس نے جیکٹ پہنی ہے*.', '**Taking off**: *اتارنا*: *جوتے اتاریے*.', '**In the shop**: *کیا میں پہن کر دیکھ سکتا ہوں؟* *آپ کا سائز کیا ہے؟*'],
  ex: [['آج سردی ہے، اس لیے میں نے جیکٹ پہنی ہے۔', 'āj sardī hai, is liye maĩ ne jaikeṭ pahnī hai. — It’s cold today, so I’ve put on a jacket.'], ['کیا میں یہ قمیض پہن کر دیکھ سکتا ہوں؟', 'kyā maĩ yeh qamīz pahan kar dekh saktā hũ? — Can I try on this shirt?']],
  drills: [{ p: 'to wear: ___', a: ['پہننا', 'pahannā', 'pahanna'] }, { p: 'Please take off your shoes: جوتے ___', a: ['اتاریے', 'utāriye', 'utariye'] }, { p: 'socks: ___', a: ['موزے', 'moze'] }] });

const bn = clothes('bn', 22, { title: 'জামাকাপড়: clothes', can: ['Name everyday clothes', 'Say জ্যাকেট পরেছি', 'Ask একটু পরে দেখতে পারি?'],
  words: [['জামাকাপড়', 'clothes', 'jamakapoṛ'], ['শার্ট', 'shirt', 'sharṭ'], ['প্যান্ট', 'trousers', 'pænṭ'], ['শাড়ি', 'sari', 'shaṛi'], ['জুতো', 'shoes', 'juto'], ['জ্যাকেট', 'jacket', 'jæket'], ['টুপি', 'cap; hat', 'ṭupi'], ['মোজা', 'socks', 'moja'], ['পরা', 'to wear; to put on', 'pora', 'v'], ['খোলা', 'to take off; to open', 'khola', 'v']],
  sum: 'পরা (wear / put on): জ্যাকেট পরেছি (I’ve put on a jacket); খোলা (take off): জুতো খুলুন; পরে দেখা (try on): এটা কি পরে দেখতে পারি? সাইজ কত?',
  body: ['**Wearing**: *পরা*: *আমি শার্ট পরি*, *সে শাড়ি পরেছে*.', '**Taking off**: *খোলা*: *জুতো খুলুন* (please take off your shoes).', '**In the shop**: *এটা কি পরে দেখতে পারি?* *আপনার সাইজ কত?*'],
  ex: [['আজ ঠান্ডা, তাই জ্যাকেট পরেছি।', 'aj ṭhanḍa, tai jæket porechi. — It’s cold today, so I’ve put on a jacket.'], ['এই শার্টটা কি পরে দেখতে পারি?', 'ei sharṭṭa ki pore dekhte pari? — Can I try this shirt on?']],
  drills: [{ p: 'to wear: ___', a: ['পরা', 'pora'] }, { p: 'Please take off your shoes: জুতো ___', a: ['খুলুন', 'khulun'] }, { p: 'socks: ___', a: ['মোজা', 'moja'] }] });

const fa = clothes('fa', 23, { title: 'لباس: clothes', can: ['Name everyday clothes', 'Say کاپشن پوشیده‌ام', 'Ask می‌توانم پرو کنم؟'],
  words: [['لباس', 'clothes; dress', 'lebās'], ['پیراهن', 'shirt', 'pirāhan'], ['شلوار', 'trousers', 'shalvār'], ['دامن', 'skirt', 'dāman'], ['کفش', 'shoes', 'kafsh'], ['کاپشن', 'jacket; parka', 'kāpshan'], ['پالتو', 'coat', 'pālto'], ['کلاه', 'hat', 'kolāh'], ['جوراب', 'socks', 'jurāb'], ['سایز', 'size', 'sāyz']],
  sum: 'پوشیدن (wear / put on): کاپشن پوشیده‌ام (I’ve put on a jacket); درآوردن (take off): کفش‌هایت را دربیاور; پرو کردن (try on): می‌توانم پرو کنم؟ سایز شما چند است؟',
  body: ['**Wearing / putting on**: *پوشیدن*: *کاپشن پوشیده‌ام*, *کلاه سرش است* (he’s wearing a hat).', '**Taking off**: *درآوردن*: *کفش‌هایت را دربیاور*.', '**In the shop**: *می‌توانم پرو کنم؟* *سایز شما چند است؟* *بزرگ است*.'],
  ex: [['امروز سرد است، برای همین کاپشن پوشیده‌ام.', 'emruz sard ast, barā-ye hamin kāpshan pushide-am. — It’s cold today, so I’ve put on a jacket.'], ['می‌توانم این شلوار را پرو کنم؟', 'mitavānam in shalvār rā porov konam? — Can I try on these trousers?']],
  drills: [{ p: 'to wear: ___', a: ['پوشیدن', 'pushidan'] }, { p: 'to try on: ___ کردن', a: ['پرو', 'porov', 'perov', 'porow'] }, { p: 'size: ___', a: ['سایز', 'sāyz', 'saiz', 'sayz'] }] });

const arb = clothes('arb', 26, { title: 'الملابس: clothes', can: ['Name everyday clothes', 'Say ألبس معطفًا', 'Ask هل يمكنني أن أجربه؟'],
  words: [['ملابس', 'clothes', 'malābis'], ['قميص', 'shirt', 'qamīṣ'], ['بنطلون', 'trousers', 'banṭalūn'], ['تنورة', 'skirt', 'tannūra'], ['فستان', 'dress', 'fustān'], ['حذاء', 'shoes', 'ḥidhāʾ'], ['سترة', 'jacket', 'sutra'], ['معطف', 'coat', 'miʿṭaf'], ['قبعة', 'hat', 'qubbaʿa'], ['جوارب', 'socks', 'jawārib'], ['مقاس', 'size', 'maqās']],
  sum: 'لبس / يلبس (wear / put on): ألبس معطفًا; خلع (take off): اخلع حذاءك; جرّب (try on): هل يمكنني أن أجربه؟ ما مقاسك؟',
  body: ['**Wearing / putting on**: *ألبس معطفًا*, *تلبس فستانًا*.', '**Taking off**: *خلع*: *اخلع حذاءك من فضلك*.', '**In the shop**: *هل يمكنني أن أجربه؟* *ما مقاسك؟* *إنه كبير*.'],
  ex: [['ألبس معطفًا اليوم لأن الجو بارد.', 'albasu miʿṭafan al-yawm li-anna l-jaww bārid — I’m wearing a coat today because it’s cold.'], ['هل يمكنني أن أجرب هذا البنطلون؟', 'hal yumkinunī an ujarriba hādhā l-banṭalūn? — Can I try on these trousers?']],
  drills: [{ p: 'I wear a coat: ___ معطفًا', a: ['ألبس', 'albasu', 'albas'] }, { p: 'take off your shoes: ___ حذاءك', a: ['اخلع', 'ikhlaʿ', 'ikhla'] }, { p: 'size: ___', a: ['مقاس', 'maqās', 'maqas'] }] });

const sw = clothes('sw', 21, { title: 'Nguo: clothes', can: ['Name everyday clothes', 'Say nimevaa koti, vua viatu', 'Ask Naweza kujaribu?'],
  words: [['nguo', 'clothes; cloth'], ['shati', 'shirt'], ['suruali', 'trousers'], ['sketi', 'skirt'], ['gauni', 'dress'], ['viatu', 'shoes'], ['koti', 'coat; jacket'], ['kofia', 'hat; cap'], ['soksi', 'socks'], ['kanga', 'printed wrap cloth'], ['saizi', 'size']],
  sum: 'kuvaa (wear / put on): nimevaa koti (I’m wearing a coat: “I have put on”); kuvua (take off — the reversive of kuvaa): vua viatu; kujaribu (try on): Naweza kujaribu? Saizi gani?',
  body: ['**Wearing**: the perfect of *kuvaa*: *Nimevaa koti*, *Amevaa kanga*.', '**Taking off**: *kuvua* (vaa → vua reverses the action): *Vua viatu*.', '**In the shop**: *Naweza kujaribu?* *Saizi gani?* *Ni kubwa mno* (it’s too big).'],
  ex: [['Leo nimevaa koti kwa sababu kuna baridi.', 'Today I’m wearing a coat because it’s cold.'], ['Naweza kujaribu suruali hii?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a coat: ___ koti', a: ['nimevaa', 'Nimevaa'] }, { p: 'Take off your shoes: ___ viatu', a: ['vua', 'Vua'] }, { p: 'Can I try it on?: Naweza ___?', a: ['kujaribu'] }] });

const ms = clothes('ms', 21, { title: 'Pakaian: clothes', can: ['Name everyday clothes', 'Say saya pakai jaket', 'Ask Boleh saya cuba?'],
  words: [['pakaian', 'clothes'], ['kemeja', 'shirt'], ['seluar', 'trousers'], ['gaun', 'dress'], ['kasut', 'shoes'], ['jaket', 'jacket'], ['topi', 'hat'], ['stokin', 'socks'], ['baju kurung', 'baju kurung (traditional outfit)'], ['saiz', 'size']],
  sum: 'pakai / memakai (wear; put on): saya pakai jaket; tanggalkan (take off): tanggalkan kasut; cuba (try on): Boleh saya cuba? Saiz berapa? Malay seluar, kasut, cuba = Indonesian celana, sepatu, coba.',
  body: ['**Wearing / putting on**: *Saya pakai jaket*, *Dia memakai baju kurung*.', '**Taking off**: *Tanggalkan kasut sebelum masuk*.', '**In the shop**: *Boleh saya cuba?* *Saiz berapa?* *Terlalu besar*.'],
  ex: [['Hari ini saya pakai jaket kerana sejuk.', 'Today I’m wearing a jacket because it’s cold.'], ['Boleh saya cuba seluar ini?', 'Can I try on these trousers?']],
  drills: [{ p: 'shoes: ___', a: ['kasut'] }, { p: 'Can I try it on?: Boleh saya ___?', a: ['cuba'] }, { p: 'trousers: ___', a: ['seluar'] }] });

const tl = clothes('tl', 20, { title: 'Damit: clothes', can: ['Name everyday clothes', 'Say nakasuot ako ng …', 'Ask Puwede ko bang isukat?'],
  words: [['damit', 'clothes; dress'], ['polo', 'collared shirt'], ['pantalon', 'trousers'], ['palda', 'skirt'], ['sapatos', 'shoes'], ['dyaket', 'jacket'], ['sumbrero', 'hat'], ['medyas', 'socks'], ['sukat', 'size; measurement']],
  sum: 'magsuot (wear / put on): nakasuot ako ng dyaket (I’m wearing a jacket); tanggalin (take off): tanggalin mo ang sapatos; isukat (try on): Puwede ko bang isukat? Anong sukat mo?',
  body: ['**Wearing**: *Nakasuot ako ng dyaket*, *Nakasuot siya ng palda*.', '**Taking off**: *Tanggalin mo ang sapatos mo*.', '**In the shop**: *Puwede ko bang isukat?* *Anong sukat mo?* *Masyadong malaki*.'],
  ex: [['Nakasuot ako ng dyaket ngayon kasi malamig.', 'I’m wearing a jacket today because it’s cold.'], ['Puwede ko bang isukat ang pantalong ito?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: ___ ako ng dyaket', a: ['nakasuot', 'Nakasuot'] }, { p: 'Can I try it on?: Puwede ko bang ___?', a: ['isukat'] }, { p: 'size: ___', a: ['sukat'] }] });

const cy = clothes('cy', 22, { title: 'Dillad: clothes', can: ['Name everyday clothes', 'Say dw i’n gwisgo …', 'Ask Ga i drio fe?'],
  words: [['dillad', 'clothes'], ['crys', 'shirt'], ['trowsus', 'trousers'], ['sgert', 'skirt'], ['ffrog', 'dress'], ['esgidiau', 'shoes'], ['siaced', 'jacket'], ['cot', 'coat'], ['het', 'hat'], ['sanau', 'socks'], ['maint', 'size']],
  sum: 'gwisgo (wear / put on): dw i’n gwisgo cot; tynnu (take off): tynna dy esgidiau; trio (try on): Ga i drio fe? (trio softens after ga i); Pa faint?',
  body: ['**Wearing**: *Dw i’n gwisgo cot*, *Mae hi’n gwisgo ffrog*.', '**Taking off**: *Tynna dy esgidiau!*', '**In the shop**: *Ga i drio fe?* (*trio* softens to *drio*) *Pa faint?* *Mae’n rhy fawr*.'],
  ex: [['Dw i’n gwisgo cot heddiw achos mae hi’n oer.', 'I’m wearing a coat today because it’s cold.'], ['Ga i drio’r trowsus yma?', 'Can I try these trousers on?']],
  drills: [{ p: 'I’m wearing a coat: Dw i’n ___ cot', a: ['gwisgo'] }, { p: 'size: ___', a: ['maint'] }, { p: 'Can I try it on?: Ga i ___ fe?', a: ['drio'] }] });

const ga = clothes('ga', 21, { title: 'Éadaí: clothes', can: ['Name everyday clothes', 'Say tá cóta orm, cuir ort …', 'Ask An féidir liom é a thriail?'],
  words: [['éadaí', 'clothes'], ['léine', 'shirt'], ['bríste', 'trousers'], ['sciorta', 'skirt'], ['gúna', 'dress'], ['bróga', 'shoes'], ['seaicéad', 'jacket'], ['cóta', 'coat'], ['hata', 'hat'], ['stocaí', 'socks'], ['méid', 'size']],
  sum: 'wearing is “on” you: tá cóta orm (I’m wearing a coat); cuir ort (put on): cuir ort do chóta; bain díot (take off): bain díot do bhróga; triail (try on): An féidir liom é a thriail? Cén méid?',
  body: ['**Wearing**: clothes are “on” you: *Tá cóta orm*, *Tá gúna uirthi*.', '**Putting on / taking off**: *Cuir ort do chóta!*, *Bain díot do bhróga*.', '**In the shop**: *An féidir liom é a thriail?* *Cén méid atá agat?* *Tá sé rómhór*.'],
  ex: [['Tá cóta orm inniu mar tá sé fuar.', 'I’m wearing a coat today because it’s cold.'], ['An féidir liom an bríste seo a thriail?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a coat: Tá cóta ___', a: ['orm'] }, { p: 'Put on your coat: Cuir ___ do chóta', a: ['ort'] }, { p: 'size: ___', a: ['méid', 'meid'] }] });

const eo = clothes('eo', 21, { title: 'Vestaĵoj: clothes', can: ['Name everyday clothes', 'Say mi portas …, surmetu …', 'Ask Ĉu mi povas provi ĝin?'],
  words: [['vestaĵoj', 'clothes'], ['ĉemizo', 'shirt'], ['pantalono', 'trousers'], ['jupo', 'skirt'], ['robo', 'dress'], ['ŝuoj', 'shoes'], ['jako', 'jacket'], ['mantelo', 'coat'], ['ĉapelo', 'hat'], ['ŝtrumpetoj', 'socks'], ['grandeco', 'size']],
  sum: 'porti (wear): mi portas jakon; surmeti (put on: “on-put”): surmetu la mantelon; demeti (take off: “off-put”): demetu la ŝuojn; provi (try on): Ĉu mi povas provi ĝin? Kiu grandeco?',
  body: ['**Wearing**: *Mi portas jakon* (accusative object).', '**Prefixes**: *sur-* (on) and *de-* (off) with *meti* (put): *surmetu la mantelon*, *demetu la ŝuojn*.', '**In the shop**: *Ĉu mi povas provi ĝin?* *Kiu grandeco?* *Ĝi estas tro granda*.'],
  ex: [['Hodiaŭ mi portas mantelon, ĉar estas malvarme.', 'Today I’m wearing a coat because it’s cold.'], ['Ĉu mi povas provi ĉi tiun pantalonon?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: Mi ___ jakon', a: ['portas'] }, { p: 'Put on the coat: ___ la mantelon', a: ['surmetu', 'Surmetu'] }, { p: 'Take off the shoes: ___ la ŝuojn', a: ['demetu', 'Demetu'] }] });

const az = clothes('az', 19, { title: 'Paltar: clothes', can: ['Name everyday clothes', 'Say palto geyinmişəm', 'Ask Geyinib baxa bilərəm?'],
  words: [['paltar', 'clothes'], ['köynək', 'shirt'], ['şalvar', 'trousers'], ['ətək', 'skirt'], ['don', 'dress'], ['ayaqqabı', 'shoes'], ['gödəkcə', 'jacket'], ['palto', 'coat'], ['papaq', 'hat'], ['corab', 'socks'], ['ölçü', 'size']],
  sum: 'geyinmək / geymək (put on; wear): palto geyinmişəm (I’ve put on a coat); çıxarmaq (take off): ayaqqabını çıxar; geyinib baxmaq (try on): Geyinib baxa bilərəm? Ölçünüz neçədir?',
  body: ['**Wearing**: *Palto geyinmişəm* (I have put on a coat), *Don geyinib*.', '**Taking off**: *Ayaqqabını çıxar*.', '**In the shop**: *Geyinib baxa bilərəm?* *Ölçünüz neçədir?* *Böyükdür*.'],
  ex: [['Bu gün palto geyinmişəm, çünki soyuqdur.', 'Today I’ve put on a coat because it’s cold.'], ['Bu şalvarı geyinib baxa bilərəm?', 'Can I try on these trousers?']],
  drills: [{ p: 'Put on your coat: Paltonu ___', a: ['gey', 'geyin'] }, { p: 'Take off your shoes: Ayaqqabını ___', a: ['çıxar', 'cixar'] }, { p: 'size: ___', a: ['ölçü', 'olcu'] }] });

const uz = clothes('uz', 19, { title: 'Kiyim: clothes', can: ['Name everyday clothes', 'Say palto kiydim', 'Ask Kiyib ko\'rsam bo\'ladimi?'],
  words: [['kiyim', 'clothes'], ['ko\'ylak', 'shirt; dress'], ['shim', 'trousers'], ['yubka', 'skirt'], ['poyabzal', 'shoes; footwear'], ['kurtka', 'jacket'], ['palto', 'coat'], ['do\'ppi', 'skullcap'], ['paypoq', 'socks'], ['o\'lcham', 'size']],
  sum: 'kiymoq (put on; wear): palto kiydim (I put on a coat); yechmoq (take off): poyabzalingizni yeching; kiyib ko\'rmoq (try on): Kiyib ko\'rsam bo\'ladimi? O\'lchamingiz qanday?',
  body: ['**Putting on / wearing**: *Palto kiydim*, *Do\'ppi kiygan* (he’s wearing a skullcap).', '**Taking off**: *Poyabzalingizni yeching*.', '**In the shop**: *Kiyib ko\'rsam bo\'ladimi?* *O\'lchamingiz qanday?* *Katta ekan*.'],
  ex: [['Bugun sovuq, shuning uchun palto kiydim.', 'Today it’s cold, so I put on a coat.'], ['Bu shimni kiyib ko\'rsam bo\'ladimi?', 'May I try on these trousers?']],
  drills: [{ p: 'I put on a coat: palto ___', a: ['kiydim'] }, { p: 'trousers: ___', a: ['shim'] }, { p: 'size: ___', a: ['o\'lcham', 'olcham'] }] });

const ka = clothes('ka', 18, { title: 'ტანსაცმელი: clothes', can: ['Name everyday clothes', 'Say პალტო ჩავიცვი', 'Ask შეიძლება მოვიზომო?'],
  words: [['ტანსაცმელი', 'clothes', 't\'ansatsmeli'], ['პერანგი', 'shirt', 'p\'erangi'], ['შარვალი', 'trousers', 'sharvali'], ['კაბა', 'dress', 'k\'aba'], ['ფეხსაცმელი', 'shoes', 'pekhsatsmeli'], ['ქურთუკი', 'jacket', 'kurtuk\'i'], ['პალტო', 'coat', 'p\'alt\'o'], ['ქუდი', 'hat', 'kudi'], ['წინდები', 'socks', 'ts\'indebi'], ['ზომა', 'size', 'zoma']],
  sum: 'ჩაცმა (put on clothes): პალტო ჩავიცვი (I put on a coat); hats take ხურვა: ქუდი დავიხურე; გახდა (take off): ფეხსაცმელი გაიხადე; მოზომება (try on): შეიძლება მოვიზომო? რა ზომა?',
  body: ['**Putting on**: clothes with *ჩაცმა*: *პალტო ჩავიცვი*; hats with *ხურვა*: *ქუდი დავიხურე*.', '**Taking off**: *ფეხსაცმელი გაიხადე*.', '**In the shop**: *შეიძლება მოვიზომო?* *რა ზომა გაქვთ?*'],
  ex: [['დღეს ცივა, ამიტომ პალტო ჩავიცვი.', 'Dghes tsiva, amit\'om p\'alt\'o chavitsvi. — It’s cold today, so I put on a coat.'], ['შეიძლება ეს შარვალი მოვიზომო?', 'Sheidzleba es sharvali movizomo? — May I try on these trousers?']],
  drills: [{ p: 'size: ___', a: ['ზომა', 'zoma'] }, { p: 'I put on a coat: პალტო ___', a: ['ჩავიცვი', 'chavitsvi'] }, { p: 'May I try it on?: შეიძლება ___?', a: ['მოვიზომო', 'movizomo'] }] });

const hy = clothes('hy', 18, { title: 'Հագուստ: clothes', can: ['Name everyday clothes', 'Say վերարկու եմ հագել', 'Ask Կարո՞ղ եմ փորձել։'],
  words: [['հագուստ', 'clothes', 'hagust'], ['վերնաշապիկ', 'shirt', 'vernashapik'], ['տաբատ', 'trousers', 'tabat'], ['զգեստ', 'dress', 'zgest'], ['կոշիկ', 'shoe', 'koshik'], ['բաճկոն', 'jacket', 'bachkon'], ['վերարկու', 'coat', 'verarku'], ['գլխարկ', 'hat', 'glkhark'], ['գուլպա', 'sock', 'gulpa'], ['չափս', 'size', 'chaps']],
  sum: 'հագնել (put on; wear): վերարկու եմ հագել (I’ve put on a coat); հանել (take off): կոշիկներդ հանիր; փորձել (try on): Կարո՞ղ եմ փորձել։ Ի՞նչ չափս։',
  body: ['**Putting on / wearing**: *Վերարկու եմ հագել*, *Զգեստ է հագել*.', '**Taking off**: *Կոշիկներդ հանիր*.', '**In the shop**: *Կարո՞ղ եմ փորձել։* *Ձեր չափսը ո՞րն է։*'],
  ex: [['Այսօր ցուրտ է, դրա համար վերարկու եմ հագել։', 'Aysor tsurt e, dra hamar verarku em hagel. — It’s cold today, so I’ve put on a coat.'], ['Կարո՞ղ եմ փորձել այս տաբատը։', 'Karogh em portsel ays tabatə? — Can I try on these trousers?']],
  drills: [{ p: 'size: ___', a: ['չափս', 'chaps'] }, { p: 'Can I try it on?: Կարո՞ղ եմ ___', a: ['փորձել', 'portsel'] }, { p: 'Take off your shoes: կոշիկներդ ___', a: ['հանիր', 'hanir'] }] });

const eu = clothes('eu', 18, { title: 'Arropa: clothes', can: ['Name everyday clothes', 'Say berokia jantzi dut', 'Ask Proba dezaket?'],
  words: [['arropa', 'clothes'], ['alkandora', 'shirt'], ['galtzak', 'trousers'], ['gona', 'skirt'], ['soinekoa', 'dress'], ['oinetakoak', 'shoes'], ['jaka', 'jacket'], ['berokia', 'coat'], ['kapela', 'hat'], ['galtzerdiak', 'socks'], ['neurria', 'size']],
  sum: 'jantzi (put on; wear): berokia jantzi dut (I’ve put on a coat); kendu (take off): kendu oinetakoak; probatu (try on): Proba dezaket? Zein neurri?',
  body: ['**Putting on / wearing**: *Berokia jantzi dut*, *Soineko gorria darama* (she’s wearing a red dress).', '**Taking off**: *Kendu oinetakoak*.', '**In the shop**: *Proba dezaket?* *Zein neurri duzu?* *Handiegia da*.'],
  ex: [['Gaur hotz dago, beraz berokia jantzi dut.', 'It’s cold today, so I’ve put on a coat.'], ['Galtza hauek proba ditzaket?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’ve put on a coat: Berokia ___ dut', a: ['jantzi'] }, { p: 'Take off the shoes: ___ oinetakoak', a: ['kendu', 'Kendu'] }, { p: 'size: ___', a: ['neurria'] }] });

const ta = clothes('ta', 19, { title: 'உடைகள்: clothes', can: ['Name everyday clothes', 'Say ஜாக்கெட் போட்டிருக்கிறேன்', 'Ask போட்டுப் பார்க்கலாமா?'],
  words: [['உடை', 'clothes; dress', 'uṭai'], ['சட்டை', 'shirt', 'caṭṭai'], ['கால்சட்டை', 'trousers', 'kālcaṭṭai'], ['புடவை', 'sari', 'puṭavai'], ['காலணி', 'footwear', 'kālaṇi'], ['செருப்பு', 'sandals', 'ceruppu'], ['தொப்பி', 'hat; cap', 'toppi'], ['அளவு', 'size; amount', 'aḷavu']],
  sum: 'போடு / அணி (wear; put on): ஜாக்கெட் போட்டிருக்கிறேன் (I’m wearing a jacket); கழற்று (take off): செருப்பைக் கழற்றுங்கள்; போட்டுப் பார் (try on): போட்டுப் பார்க்கலாமா? என்ன அளவு?',
  body: ['**Wearing**: *சட்டை போட்டிருக்கிறேன்*; formal *அணி*: *புடவை அணிந்திருக்கிறாள்*.', '**Taking off**: *செருப்பைக் கழற்றுங்கள்* (please take off your sandals).', '**In the shop**: *போட்டுப் பார்க்கலாமா?* *உங்கள் அளவு என்ன?*'],
  ex: [['இன்று குளிர், அதனால் ஜாக்கெட் போட்டிருக்கிறேன்.', 'iṉṟu kuḷir, ataṉāl jākkeṭ pōṭṭirukkiṟēṉ. — It’s cold today, so I’m wearing a jacket.'], ['இந்தச் சட்டையைப் போட்டுப் பார்க்கலாமா?', 'intac caṭṭaiyaip pōṭṭup pārkkalāmā? — Can I try on this shirt?']],
  drills: [{ p: 'shirt: ___', a: ['சட்டை', 'caṭṭai', 'sattai', 'chattai'] }, { p: 'size: ___', a: ['அளவு', 'aḷavu', 'alavu'] }, { p: 'hat: ___', a: ['தொப்பி', 'toppi', 'thoppi'] }] });

const mr = clothes('mr', 19, { title: 'कपडे: clothes', can: ['Name everyday clothes', 'Say मी जाकीट घातले आहे', 'Ask घालून बघू का?'],
  words: [['कपडे', 'clothes', 'kapaḍe'], ['शर्ट', 'shirt', 'śarṭ'], ['पॅन्ट', 'trousers', 'pĕnṭ'], ['साडी', 'sari', 'sāḍī'], ['बूट', 'shoes', 'būṭ'], ['जाकीट', 'jacket', 'jākīṭ'], ['टोपी', 'cap; hat', 'ṭopī'], ['मोजे', 'socks', 'moje'], ['माप', 'size; measurement', 'māp'], ['घालणे', 'to wear; to put on', 'ghālṇe', 'v']],
  sum: 'घालणे (wear / put on): मी जाकीट घातले आहे (I’ve put on a jacket); काढणे (take off): बूट काढा; घालून बघणे (try on): घालून बघू का? माप काय?',
  body: ['**Wearing / putting on**: *घालणे*: *मी शर्ट घालतो*, *तिने साडी नेसली आहे* (a sari is “draped”: *नेसणे*).', '**Taking off**: *बूट काढा* (please take off your shoes).', '**In the shop**: *घालून बघू का?* *तुमचे माप काय?*'],
  ex: [['आज थंडी आहे, म्हणून मी जाकीट घातले आहे.', 'āj thaṇḍī āhe, mhaṇūn mī jākīṭ ghātle āhe. — It’s cold today, so I’ve put on a jacket.'], ['हा शर्ट घालून बघू का?', 'hā śarṭ ghālūn baghū kā? — Can I try on this shirt?']],
  drills: [{ p: 'to wear: ___', a: ['घालणे', 'ghālṇe', 'ghalne'] }, { p: 'Take off your shoes: बूट ___', a: ['काढा', 'kāḍhā', 'kadha'] }, { p: 'size: ___', a: ['माप', 'māp', 'map'] }] });

export const EXT_CLOTHES_3 = { hi, ur, bn, fa, arb, sw, ms, tl, cy, ga, eo, az, uz, ka, hy, eu, ta, mr };
