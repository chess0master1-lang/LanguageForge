// Time and dates for Welsh, Irish, Malay, Tagalog, Urdu, Bengali, Basque, Punjabi, Marathi and Nepali.
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const QS = [{ q: 'When does it leave?', a: ['10:15', 'a quarter past ten', 'quarter past ten', 'at a quarter past ten'] }];
const D = (u, q, a) => ({ u, level: 'A1', title: 'At the station', lines: [['A', q[0], q[1]], ['B', a[0], a[1]]], qs: QS });
const T = (id, u, summary, body, examples, mistakes, drills) => ({ id, u, level: 'A1', title: 'Time and dates', summary, body, examples, mistakes, drills });
const U = (n, title, can) => [{ n, level: 'A1', title, goal: 'Tell the time and give days and dates.', can }];

const cy = {
  units: U(14, 'Faint o’r gloch yw hi? Time and dates', ['Say chwarter wedi tri, hanner awr wedi tri, chwarter i bedwar', 'Say am dri o’r gloch (with the soft mutation)', 'Say ddydd Llun, bob dydd Llun, ar y deuddegfed o Hydref']),
  vocab: [V('faint o’r gloch', 'what time', 'phrase', 'time', 14, {}), V('o’r gloch', 'o’clock', 'phrase', 'time', 14, {}), V('chwarter', 'quarter', 'n', 'time', 14, {}), V('hanner awr', 'half an hour', 'phrase', 'time', 14, {}), V('ddydd Llun', 'on Monday', 'phrase', 'time', 14, {})],
  grammar: [T('cy-time-dates', 14, 'Faint o’r gloch yw hi? — Mae hi’n dri o’r gloch; chwarter wedi tri (3:15), hanner awr wedi tri (3:30), chwarter i bedwar (3:45); at = am + soft mutation: am dri o’r gloch; days: ddydd Llun (on Monday), bob dydd Llun (every Monday); dates: ar y deuddegfed o Hydref.',
    ['**Faint o’r gloch yw hi?** (also *ydy hi*) — *Mae hi’n dri o’r gloch.* After *yn*, *am* and *i*, numbers take the soft mutation: *tri → dri, pedwar → bedwar, deg → ddeg*.', 'Past: *deg munud wedi tri* (3:10), *chwarter wedi tri* (3:15), *hanner awr wedi tri* (3:30). To: *chwarter i bedwar* (3:45), *deg munud i bedwar* (3:50).', '**At** a time: **am**: *am dri o’r gloch, am hanner awr wedi tri*. *y bore, y prynhawn, y nos*.', '**Days**: *ddydd Llun* (on Monday), *bob dydd Llun* (every Monday). **Dates**: *ar y deuddegfed o Hydref* (on 12 October).'],
    [['Faint o’r gloch yw hi? Hanner awr wedi tri.', 'What time is it? Half past three.'], ['Mae’r cyfarfod ddydd Llun am ddeg o’r gloch y bore.', 'The meeting is on Monday at ten in the morning.'], ['Ces i fy ngeni ar y deuddegfed o Hydref.', 'I was born on the twelfth of October.']],
    [{ wrong: 'am tri o’r gloch', right: 'am dri o’r gloch', why: 'am causes the soft mutation: tri → dri.' }],
    [{ p: '3:30: hanner awr ___ tri', a: ['wedi'] }, { p: 'at three: am ___ o’r gloch', a: ['dri'] }, { p: '3:45: chwarter i ___', a: ['bedwar'] }, { p: 'on Monday: ___ Llun', a: ['ddydd'] }])],
  dialogues: [D(14, ['Faint o’r gloch mae’r trên i Gaerdydd yn gadael?', 'What time does the train to Cardiff leave?'], ['Am chwarter wedi deg.', 'At a quarter past ten.'])],
};

const ga = {
  units: U(14, 'Cén t-am é? Time and dates', ['Say a trí a chlog, ceathrú tar éis a trí, leathuair tar éis a trí, ceathrú chun a ceathair', 'Say ar a trí a chlog for “at three”', 'Say Dé Luain, ar an Luan and dates with lá']),
  vocab: [V('cén t-am é', 'what time is it?', 'phrase', 'time', 14, {}), V('a chlog', 'o’clock', 'phrase', 'time', 14, {}), V('ceathrú', 'quarter', 'n', 'time', 14, {}), V('leathuair', 'half an hour', 'n', 'time', 14, {}), V('Dé Luain', 'on Monday', 'phrase', 'time', 14, {})],
  grammar: [T('ga-time-dates', 14, 'Cén t-am é? — Tá sé a trí a chlog; ceathrú tar éis a trí (3:15), leathuair tar éis a trí (3:30), ceathrú chun a ceathair (3:45); at = ar (ar a trí a chlog); days: Dé Luain (on Monday), ar an Luan (on Mondays); dates: an dóú lá déag de mhí Dheireadh Fómhair.',
    ['**Cén t-am é?** — *Tá sé a trí a chlog.* Clock numbers are preceded by *a*: *a haon, a dó, a trí, a ceathair*.', 'Past: *deich tar éis a trí* (3:10), *ceathrú tar éis a trí* (3:15), *leathuair tar éis a trí* (3:30). To: *ceathrú chun a ceathair* (3:45), *deich chun a ceathair* (3:50).', '**At** a time: **ar**: *ar a trí a chlog*. *ar maidin, tráthnóna, san oíche*.', '**Days**: *Dé Luain* (on Monday), *ar an Luan* (on Mondays). **Dates**: *an dóú lá déag de mhí Dheireadh Fómhair* (12 October).'],
    [['Cén t-am é? Leathuair tar éis a trí.', 'What time is it? Half past three.'], ['Tá an cruinniú Dé Luain ar a deich a chlog ar maidin.', 'The meeting is on Monday at ten o’clock in the morning.'], ['Rugadh mé ar an dóú lá déag de mhí Dheireadh Fómhair.', 'I was born on the twelfth of October.']],
    [{ wrong: 'Tá sé trí a chlog.', right: 'Tá sé a trí a chlog.', why: 'Clock times put a before the number: a trí.' }],
    [{ p: '3:30: leathuair ___ éis a trí', a: ['tar'] }, { p: '3:45: ceathrú ___ a ceathair', a: ['chun'] }, { p: 'at three: ___ a trí a chlog', a: ['ar'] }, { p: 'on Monday: ___ Luain', a: ['Dé', 'de', 'De'] }])],
  dialogues: [D(14, ['Cén t-am a fhágann an traein go Gaillimh?', 'What time does the train to Galway leave?'], ['Ar cheathrú tar éis a deich.', 'At a quarter past ten.'])],
};

const ms = {
  units: U(14, 'Pukul berapa? Time and dates', ['Say pukul tiga suku, pukul tiga setengah, pukul empat kurang suku', 'Say pada pukul tiga and add pagi / petang / malam', 'Give days and dates: hari Isnin, pada 12 Oktober']),
  vocab: [V('pukul berapa', 'what time?', 'phrase', 'time', 14, {}), V('suku', 'quarter', 'n', 'time', 14, {}), V('setengah', 'half', 'num', 'time', 14, {}), V('hari Isnin', 'Monday', 'n', 'time', 14, {}), V('petang', 'afternoon; early evening', 'n', 'time', 14, {})],
  grammar: [T('ms-time-dates', 14, 'Pukul berapa sekarang? — Pukul tiga; pukul tiga suku (3:15), pukul tiga setengah (3:30), pukul empat kurang suku (3:45); at = pada pukul tiga; pagi / tengah hari / petang / malam; days: hari Isnin … Ahad; dates: pada 12 Oktober.',
    ['**Pukul berapa sekarang?** — *Pukul tiga* (3:00). Minutes: *pukul tiga sepuluh minit* (3:10).', 'Quarters and halves follow the hour: *pukul tiga suku* (3:15), *pukul tiga setengah* (3:30). To: *pukul empat kurang suku* (3:45).', '**At** a time: *pada pukul tiga*. Part of the day follows: *pukul tujuh pagi, pukul tiga petang, pukul lapan malam*.', '**Days**: *Isnin, Selasa, Rabu, Khamis, Jumaat, Sabtu, Ahad*; *pada hari Isnin* = on Monday, *setiap Isnin* = every Monday. **Dates**: *pada 12 Oktober 1998*.'],
    [['Pukul berapa sekarang? Pukul tiga setengah.', 'What time is it now? Half past three.'], ['Mesyuarat pada hari Isnin pukul sepuluh pagi.', 'The meeting is on Monday at ten in the morning.'], ['Saya lahir pada 12 Oktober 1998.', 'I was born on 12 October 1998.']],
    [{ wrong: 'tiga pukul', right: 'pukul tiga', why: 'pukul comes before the number.' }],
    [{ p: 'What time? Pukul ___?', a: ['berapa'] }, { p: '3:30: pukul tiga ___', a: ['setengah'] }, { p: '3:15: pukul tiga ___', a: ['suku'] }, { p: 'Monday: hari ___', a: ['Isnin', 'isnin'] }])],
  dialogues: [D(14, ['Bas ke Melaka bertolak pukul berapa?', 'What time does the bus to Melaka leave?'], ['Pukul sepuluh suku.', 'At a quarter past ten.'])],
};

const tl = {
  units: U(14, 'Anong oras na? Time and dates', ['Tell the time with Spanish-based numbers: alas tres y medya', 'Say kinse para alas kuwatro (3:45)', 'Give days and dates: sa Lunes, tuwing Lunes, ika-12 ng Oktubre']),
  vocab: [V('anong oras na', 'what time is it?', 'phrase', 'time', 14, {}), V('alas', 'o’clock (before the hour)', 'part', 'time', 14, {}), V('y medya', 'half past', 'phrase', 'time', 14, {}), V('kinse', 'fifteen; quarter past', 'num', 'time', 14, {}), V('tuwing', 'every', 'adv', 'time', 14, {}), V('Lunes', 'Monday', 'n', 'time', 14, {})],
  grammar: [T('tl-time-dates', 14, 'Anong oras na? — Alas tres na; clock times use Spanish-based numbers: alas tres kinse (3:15), alas tres y medya (3:30), kinse para alas kuwatro (3:45); at = nang / sa alas tres; days: Lunes … Linggo, tuwing Lunes; dates: ika-12 ng Oktubre.',
    ['**Anong oras na?** — *Alas tres na* (it’s three o’clock). Clock times normally use **Spanish-based numbers** after *alas*: *alas uno, alas dos, alas tres … alas dose*.', 'Minutes: *alas tres diyes* (3:10), *alas tres kinse* (3:15), *alas tres y medya* (3:30), *kinse para alas kuwatro* (3:45).', '**At** a time: *nang alas tres* or *sa alas tres*. Part of the day: *ng umaga, ng hapon, ng gabi*: *alas siyete ng umaga*.', '**Days**: *Lunes, Martes, Miyerkoles, Huwebes, Biyernes, Sabado, Linggo*; *sa Lunes* (on Monday), *tuwing Lunes* (every Monday). **Dates**: *ika-12 ng Oktubre*.'],
    [['Anong oras na? Alas tres y medya.', 'What time is it? Half past three.'], ['Ang miting ay sa Lunes nang alas diyes ng umaga.', 'The meeting is on Monday at ten in the morning.'], ['Ipinanganak ako noong ika-12 ng Oktubre, 1998.', 'I was born on 12 October 1998.']],
    [{ wrong: 'alas tatlo (in everyday speech)', right: 'alas tres', why: 'Clock times usually use Spanish-based numbers after alas.' }],
    [{ p: 'What time is it? Anong ___ na?', a: ['oras'] }, { p: '3:30: alas tres y ___', a: ['medya'] }, { p: '3:00: ___ tres', a: ['alas'] }, { p: 'every Monday: ___ Lunes', a: ['tuwing'] }])],
  dialogues: [D(14, ['Anong oras aalis ang bus papuntang Baguio?', 'What time does the bus to Baguio leave?'], ['Alas diyes kinse.', 'At a quarter past ten.'])],
};

const ur = {
  units: U(15, 'کتنے بجے ہیں؟ Time and dates', ['Say تین بجے، سوا تین، ساڑھے تین، پونے چار', 'Use ڈیڑھ (1:30) and ڈھائی (2:30)', 'Say پیر کو and 12 اکتوبر کو']),
  vocab: [V('بجے', 'o’clock', 'n', 'time', 15, { tr: 'baje' }), V('سوا', 'a quarter past (+ hour)', 'adj', 'time', 15, { tr: 'savā' }), V('ساڑھے', 'half past (+ hour, from 3:30)', 'adj', 'time', 15, { tr: 'sāṛhe' }), V('پونے', 'a quarter to (+ hour)', 'adj', 'time', 15, { tr: 'paune' }), V('ڈیڑھ', 'one and a half; 1:30', 'num', 'time', 15, { tr: 'ḍeṛh' }), V('ڈھائی', 'two and a half; 2:30', 'num', 'time', 15, { tr: 'ḍhāī' }), V('پیر', 'Monday', 'n', 'time', 15, { tr: 'pīr' })],
  grammar: [T('ur-time-dates', 15, 'کتنے بجے ہیں؟ — تین بجے ہیں; سوا تین (3:15), ساڑھے تین (3:30), پونے چار (3:45); ڈیڑھ (1:30), ڈھائی (2:30); at = تین بجے; days and dates take کو: پیر کو, 12 اکتوبر کو.',
    ['**کتنے بجے ہیں؟** or **کیا وقت ہوا ہے؟** — *تین بجے ہیں* (it’s three); *ایک بجا ہے* (it’s one).', 'Quarters have special words: **سوا** + hour = a quarter past (*سوا تین*, 3:15); **ساڑھے** + hour = half past (*ساڑھے تین*, 3:30); **پونے** + next hour = a quarter to (*پونے چار*, 3:45). 1:30 and 2:30 are *ڈیڑھ* and *ڈھائی*.', '**At** a time: just *… بجے*: *میں تین بجے آؤں گا*. Part of the day first: *صبح آٹھ بجے، شام چھ بجے، رات دس بجے*.', '**Days and dates** take **کو**: *پیر کو* (on Monday), *12 اکتوبر کو*; every Monday: *ہر پیر*.'],
    [['کتنے بجے ہیں؟ ساڑھے تین بجے ہیں۔', 'kitne baje ha͠i? sāṛhe tīn baje ha͠i. — What time is it? It’s half past three.'], ['میٹنگ پیر کو صبح دس بجے ہے۔', 'mīṭing pīr ko subḥ das baje hai. — The meeting is on Monday at ten in the morning.'], ['ٹرین ڈھائی بجے چلے گی۔', 'ṭren ḍhāī baje chale gī. — The train leaves at half past two.']],
    [{ wrong: 'ساڑھے دو (meaning 2:30)', right: 'ڈھائی', why: '2:30 has its own word, ڈھائی (and 1:30 is ڈیڑھ).' }],
    [{ p: '3:30: ___ تین', a: ['ساڑھے', 'sāṛhe', 'sadhe', 'saarhe'] }, { p: '3:15: ___ تین', a: ['سوا', 'savā', 'sava'] }, { p: '3:45: ___ چار', a: ['پونے', 'paune'] }, { p: 'Monday: ___', a: ['پیر', 'pīr', 'pir', 'peer'] }])],
  dialogues: [],
};

const bn = {
  units: U(14, 'কটা বাজে? Time and dates', ['Say তিনটা বাজে, সোয়া তিনটা, সাড়ে তিনটা, পৌনে চারটা', 'Use দেড়টা (1:30) and আড়াইটা (2:30)', 'Say তিনটায়, সোমবারে']),
  vocab: [V('কটা বাজে', 'what time is it?', 'phrase', 'time', 14, { tr: 'kôṭa baje' }), V('সোয়া', 'a quarter past (+ hour)', 'adj', 'time', 14, { tr: 'soa' }), V('সাড়ে', 'half past (+ hour)', 'adj', 'time', 14, { tr: 'saṛe' }), V('পৌনে', 'a quarter to (+ hour)', 'adj', 'time', 14, { tr: 'poune' }), V('আড়াইটা', 'half past two', 'n', 'time', 14, { tr: 'aṛaiṭa' }), V('সোমবার', 'Monday', 'n', 'time', 14, { tr: 'sombar' })],
  grammar: [T('bn-time-dates', 14, 'কটা বাজে? — তিনটা বাজে (তিনটে in West Bengal); সোয়া তিনটা (3:15), সাড়ে তিনটা (3:30), পৌনে চারটা (3:45); দেড়টা (1:30), আড়াইটা (2:30); at = তিনটায় / তিনটার সময়; days: সোমবারে (on Monday), প্রতি সোমবার.',
    ['**কটা বাজে?** — *তিনটা বাজে* (Bangladesh) or *তিনটে বাজে* (West Bengal). The hour takes the classifier *-টা / -টে*.', 'Quarters: **সোয়া** + hour = a quarter past (*সোয়া তিনটা*, 3:15); **সাড়ে** = half past (*সাড়ে তিনটা*, 3:30); **পৌনে** + next hour = a quarter to (*পৌনে চারটা*, 3:45). 1:30 and 2:30 are *দেড়টা* and *আড়াইটা*.', '**At** a time: *তিনটায়* or *তিনটার সময়*. Part of the day first: *সকাল আটটায়, বিকেল চারটায়, রাত দশটায়*.', '**Days**: *সোমবারে* (on Monday), *প্রতি সোমবার* (every Monday). **Dates**: *১২ অক্টোবর* (বারোই অক্টোবর).'],
    [['কটা বাজে? সাড়ে তিনটা বাজে।', 'kôṭa baje? saṛe tinṭa baje. — What time is it? It’s half past three.'], ['মিটিং সোমবার সকাল দশটায়।', 'miṭiṅ sombar sôkal dôshṭay. — The meeting is on Monday at ten in the morning.'], ['ট্রেন আড়াইটায় ছাড়বে।', 'ṭren aṛaiṭay chaṛbe. — The train leaves at half past two.']],
    [{ wrong: 'সাড়ে দুটা (meaning 2:30)', right: 'আড়াইটা', why: '2:30 has its own word, আড়াইটা (and 1:30 is দেড়টা).' }],
    [{ p: '3:30: ___ তিনটা', a: ['সাড়ে', 'saṛe', 'sare', 'sharhe'] }, { p: '3:15: ___ তিনটা', a: ['সোয়া', 'soa', 'shoa'] }, { p: '3:45: ___ চারটা', a: ['পৌনে', 'poune'] }, { p: 'Monday: ___', a: ['সোমবার', 'sombar', 'shombar'] }])],
  dialogues: [],
};

const eu = {
  units: U(13, 'Zer ordu da? Time and dates', ['Say hirurak dira, hirurak eta erdiak, laurak laurden gutxi', 'Say at a time with -etan: hiruretan', 'Say astelehenean, astelehenetan, urriaren 12an']),
  vocab: [V('zer ordu da', 'what time is it?', 'phrase', 'time', 13, {}), V('laurden', 'quarter', 'n', 'time', 13, {}), V('eta erdiak', 'half past', 'phrase', 'time', 13, {}), V('gutxi', 'little; (with times) to', 'adv', 'time', 13, {}), V('astelehenean', 'on Monday', 'adv', 'time', 13, {})],
  grammar: [T('eu-time-dates', 13, 'Zer ordu da? — Ordu bata da / Hirurak dira; hirurak eta laurden (3:15), hirurak eta erdiak (3:30), laurak laurden gutxi (3:45); at = -etan: hiruretan, ordu batean; astelehenean (on Monday), astelehenetan (on Mondays); dates: urriaren 12an.',
    ['**Zer ordu da?** — *Ordu bata da* (1:00); from two on, plural with the article: *Ordu biak dira, hirurak dira, laurak dira*.', 'Past: *hirurak eta hamar* (3:10), *hirurak eta laurden* (3:15), *hirurak eta erdiak* (3:30). To: *laurak laurden gutxi* (3:45), *laurak hamar gutxi* (3:50).', '**At** a time: the inessive **-etan**: *hiruretan* (at three), *ordu batean* (at one). *goizeko, arratsaldeko, gaueko*: *goizeko hamarretan* (at ten in the morning).', '**Days**: *astelehenean* (on Monday), *astelehenetan* (on Mondays). **Dates**: month in the genitive + day: *urriaren 12an* (on 12 October).'],
    [['Zer ordu da? Hirurak eta erdiak.', 'What time is it? Half past three.'], ['Bilera astelehenean da, goizeko hamarretan.', 'The meeting is on Monday, at ten in the morning.'], ['Urriaren 12an jaio nintzen.', 'I was born on 12 October.']],
    [{ wrong: 'hirurak laurden gutxi (meaning 3:45)', right: 'laurak laurden gutxi', why: 'Before the hour, name the coming hour: laurak laurden gutxi is 3:45.' }],
    [{ p: '3:30: hirurak eta ___', a: ['erdiak'] }, { p: 'at three: ___', a: ['hiruretan'] }, { p: '3:45: laurak laurden ___', a: ['gutxi'] }, { p: 'on Monday: ___', a: ['astelehenean'] }])],
  dialogues: [D(13, ['Zer ordutan irteten da trena Donostiara?', 'What time does the train to Donostia leave?'], ['Hamarrak eta laurdenetan.', 'At a quarter past ten.'])],
};

const pa = {
  units: U(14, 'ਕਿੰਨੇ ਵਜੇ ਹਨ? Time and dates', ['Say ਤਿੰਨ ਵਜੇ, ਸਵਾ ਤਿੰਨ, ਸਾਢੇ ਤਿੰਨ, ਪੌਣੇ ਚਾਰ', 'Use ਡੇਢ (1:30) and ਢਾਈ (2:30)', 'Say ਸੋਮਵਾਰ ਨੂੰ']),
  vocab: [V('ਵਜੇ', 'o’clock', 'n', 'time', 14, { tr: 'vaje' }), V('ਸਵਾ', 'a quarter past (+ hour)', 'adj', 'time', 14, { tr: 'savā' }), V('ਸਾਢੇ', 'half past (+ hour)', 'adj', 'time', 14, { tr: 'sāḍhe' }), V('ਪੌਣੇ', 'a quarter to (+ hour)', 'adj', 'time', 14, { tr: 'pauṇe' }), V('ਢਾਈ', 'two and a half; 2:30', 'num', 'time', 14, { tr: 'ḍhāī' }), V('ਸੋਮਵਾਰ', 'Monday', 'n', 'time', 14, { tr: 'somvār' })],
  grammar: [T('pa-time-dates', 14, 'ਕਿੰਨੇ ਵਜੇ ਹਨ? — ਤਿੰਨ ਵਜੇ ਹਨ; ਸਵਾ ਤਿੰਨ (3:15), ਸਾਢੇ ਤਿੰਨ (3:30), ਪੌਣੇ ਚਾਰ (3:45); ਡੇਢ (1:30), ਢਾਈ (2:30); at = ਤਿੰਨ ਵਜੇ; days take ਨੂੰ: ਸੋਮਵਾਰ ਨੂੰ.',
    ['**ਕਿੰਨੇ ਵਜੇ ਹਨ?** — *ਤਿੰਨ ਵਜੇ ਹਨ* (it’s three).', 'Quarters have special words: **ਸਵਾ** + hour = a quarter past (*ਸਵਾ ਤਿੰਨ*); **ਸਾਢੇ** + hour = half past (*ਸਾਢੇ ਤਿੰਨ*); **ਪੌਣੇ** + next hour = a quarter to (*ਪੌਣੇ ਚਾਰ*). 1:30 and 2:30 are *ਡੇਢ* and *ਢਾਈ*.', '**At** a time: just *… ਵਜੇ*. Part of the day first: *ਸਵੇਰੇ ਅੱਠ ਵਜੇ, ਸ਼ਾਮ ਛੇ ਵਜੇ, ਰਾਤ ਦਸ ਵਜੇ*.', '**Days** take **ਨੂੰ**: *ਸੋਮਵਾਰ ਨੂੰ* (on Monday); every Monday: *ਹਰ ਸੋਮਵਾਰ*.'],
    [['ਕਿੰਨੇ ਵਜੇ ਹਨ? ਸਾਢੇ ਤਿੰਨ ਵਜੇ ਹਨ।', 'kinne vaje han? sāḍhe tinn vaje han. — What time is it? It’s half past three.'], ['ਮੀਟਿੰਗ ਸੋਮਵਾਰ ਨੂੰ ਸਵੇਰੇ ਦਸ ਵਜੇ ਹੈ।', 'mīṭiṅg somvār nū̃ savere das vaje hai. — The meeting is on Monday at ten in the morning.'], ['ਗੱਡੀ ਢਾਈ ਵਜੇ ਚੱਲੇਗੀ।', 'gaḍḍī ḍhāī vaje challegī. — The train leaves at half past two.']],
    [{ wrong: 'ਸਾਢੇ ਦੋ (meaning 2:30)', right: 'ਢਾਈ', why: '2:30 has its own word, ਢਾਈ (and 1:30 is ਡੇਢ).' }],
    [{ p: '3:30: ___ ਤਿੰਨ', a: ['ਸਾਢੇ', 'sāḍhe', 'sadhe'] }, { p: '3:15: ___ ਤਿੰਨ', a: ['ਸਵਾ', 'savā', 'sava'] }, { p: '3:45: ___ ਚਾਰ', a: ['ਪੌਣੇ', 'pauṇe', 'paune'] }, { p: '2:30: ___', a: ['ਢਾਈ', 'ḍhāī', 'dhai'] }])],
  dialogues: [],
};

const mr = {
  units: U(14, 'किती वाजले? Time and dates', ['Say तीन वाजले, सव्वा तीन, साडेतीन, पावणेचार', 'Use दीड (1:30) and अडीच (2:30)', 'Say तीन वाजता and सोमवारी']),
  vocab: [V('वाजले', 'o’clock (it has struck)', 'v', 'time', 14, { tr: 'vājle' }), V('वाजता', 'at … o’clock', 'adv', 'time', 14, { tr: 'vājtā' }), V('सव्वा', 'a quarter past (+ hour)', 'adj', 'time', 14, { tr: 'savvā' }), V('साडे', 'half past (+ hour)', 'adj', 'time', 14, { tr: 'sāḍe' }), V('अडीच', 'two and a half; 2:30', 'num', 'time', 14, { tr: 'aḍīch' }), V('सोमवारी', 'on Monday', 'adv', 'time', 14, { tr: 'somvārī' })],
  grammar: [T('mr-time-dates', 14, 'किती वाजले? — तीन वाजले; सव्वा तीन (3:15), साडेतीन (3:30), पावणेचार (3:45); दीड (1:30), अडीच (2:30); at = तीन वाजता; days: सोमवारी (on Monday), दर सोमवारी (every Monday).',
    ['**किती वाजले?** — *तीन वाजले* (it’s three; lit. three have struck).', 'Quarters: **सव्वा** + hour = a quarter past (*सव्वा तीन*); **साडे** + hour = half past (*साडेतीन*); **पावणे** + next hour = a quarter to (*पावणेचार*). 1:30 and 2:30 are *दीड* and *अडीच*.', '**At** a time: *… वाजता*: *तीन वाजता*. Part of the day first: *सकाळी आठ वाजता, संध्याकाळी सहा वाजता*.', '**Days**: *सोमवारी* (on Monday), *दर सोमवारी* (every Monday).'],
    [['किती वाजले? साडेतीन वाजले.', 'kitī vājle? sāḍetīn vājle. — What time is it? It’s half past three.'], ['मीटिंग सोमवारी सकाळी दहा वाजता आहे.', 'mīṭiṅg somvārī sakāḷī dahā vājtā āhe. — The meeting is on Monday at ten in the morning.'], ['गाडी अडीच वाजता सुटेल.', 'gāḍī aḍīch vājtā suṭel. — The train leaves at half past two.']],
    [{ wrong: 'साडेदोन (meaning 2:30)', right: 'अडीच', why: '2:30 has its own word, अडीच (and 1:30 is दीड).' }],
    [{ p: '3:30: ___तीन', a: ['साडे', 'sāḍe', 'sade'] }, { p: '3:15: ___ तीन', a: ['सव्वा', 'savvā', 'savva'] }, { p: 'at three: तीन ___', a: ['वाजता', 'vājtā', 'vajta'] }, { p: 'on Monday: ___', a: ['सोमवारी', 'somvārī', 'somvari'] }])],
  dialogues: [],
};

const ne = {
  units: U(14, 'कति बज्यो? Time and dates', ['Say तीन बज्यो, सवा तीन, साढे तीन, पौने चार', 'Use डेढ (1:30) and अढाई (2:30)', 'Say तीन बजे and सोमबार']),
  vocab: [V('बज्यो', 'o’clock (it has struck)', 'v', 'time', 14, { tr: 'bajyo' }), V('बजे', 'at … o’clock', 'adv', 'time', 14, { tr: 'baje' }), V('सवा', 'a quarter past (+ hour)', 'adj', 'time', 14, { tr: 'savā' }), V('साढे', 'half past (+ hour)', 'adj', 'time', 14, { tr: 'sāḍhe' }), V('अढाई', 'two and a half; 2:30', 'num', 'time', 14, { tr: 'aḍhāī' }), V('सोमबार', 'Monday', 'n', 'time', 14, { tr: 'sombār' })],
  grammar: [T('ne-time-dates', 14, 'कति बज्यो? — तीन बज्यो; सवा तीन (3:15), साढे तीन (3:30), पौने चार (3:45); डेढ (1:30), अढाई (2:30); at = तीन बजे; days: सोमबार (on Monday), हरेक सोमबार (every Monday); Nepal’s official calendar is Bikram Sambat.',
    ['**कति बज्यो?** — *तीन बज्यो* (it’s three).', 'Quarters: **सवा** + hour = a quarter past (*सवा तीन*); **साढे** + hour = half past (*साढे तीन*); **पौने** + next hour = a quarter to (*पौने चार*). 1:30 and 2:30 are *डेढ* and *अढाई*.', '**At** a time: *… बजे*: *तीन बजे*. Part of the day first: *बिहान आठ बजे, बेलुका छ बजे, राति दस बजे*.', '**Days**: *सोमबार* (on Monday), *हरेक सोमबार* (every Monday). Nepal’s official calendar is Bikram Sambat (*वैशाख … चैत*); Western dates are also used.'],
    [['कति बज्यो? साढे तीन बज्यो।', 'kati bajyo? sāḍhe tīn bajyo. — What time is it? It’s half past three.'], ['बैठक सोमबार बिहान दस बजे छ।', 'baiṭhak sombār bihāna das baje cha. — The meeting is on Monday at ten in the morning.'], ['बस अढाई बजे छुट्छ।', 'bas aḍhāī baje chuṭcha. — The bus leaves at half past two.']],
    [{ wrong: 'साढे दुई (meaning 2:30)', right: 'अढाई', why: '2:30 has its own word, अढाई (and 1:30 is डेढ).' }],
    [{ p: '3:30: ___ तीन', a: ['साढे', 'sāḍhe', 'sadhe'] }, { p: '3:15: ___ तीन', a: ['सवा', 'savā', 'sava'] }, { p: 'at three: तीन ___', a: ['बजे', 'baje'] }, { p: 'Monday: ___', a: ['सोमबार', 'sombār', 'sombar'] }])],
  dialogues: [],
};

export const EXT_TIME_MORE4 = { cy, ga, ms, tl, ur, bn, eu, pa, mr, ne };
