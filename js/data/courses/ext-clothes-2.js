// “Clothes” units for fifteen more courses: naming clothes, the right “wear” verb, putting on, trying on, sizes.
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

const it = clothes('it', 28, { title: 'I vestiti: clothes', can: ['Name everyday clothes', 'Say porto …, mettiti …', 'Ask Posso provarlo?'],
  words: [['i vestiti', 'clothes'], ['la camicia', 'shirt'], ['i pantaloni', 'trousers'], ['la gonna', 'skirt'], ['le scarpe', 'shoes'], ['la giacca', 'jacket'], ['il cappotto', 'coat'], ['il cappello', 'hat'], ['i calzini', 'socks'], ['la taglia', 'size']],
  sum: 'portare / indossare (wear): porto una giacca; mettersi (put on): mettiti il cappotto; togliersi (take off); provare (try on): Posso provarlo? Che taglia porta? (shoes: Che numero porta?)',
  body: ['**Wearing**: *Porto una giacca*, *Indossa un vestito rosso* (a red dress).', '**Putting on / taking off** are reflexive: *Mi metto il cappotto*, *Mettiti il cappotto!*, *Togliti le scarpe*.', '**In the shop**: *Posso provarlo?* *Che taglia porta?* *Che numero porta?* (shoes) *È troppo grande*.'],
  ex: [['Oggi porto il cappotto perché fa freddo.', 'Today I’m wearing a coat because it’s cold.'], ['Posso provare questi pantaloni?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: ___ una giacca', a: ['porto', 'Porto'] }, { p: 'Put on your coat: ___ il cappotto', a: ['mettiti', 'Mettiti'] }, { p: 'clothes size: la ___', a: ['taglia'] }] });

const pt = clothes('pt', 27, { title: 'A roupa: clothes', can: ['Name everyday clothes', 'Say estou usando / estou a usar …', 'Ask Posso experimentar?'],
  words: [['a roupa', 'clothes'], ['a camisa', 'shirt'], ['a calça', 'trousers (Brazil)'], ['a saia', 'skirt'], ['os sapatos', 'shoes'], ['o casaco', 'coat; jacket'], ['o chapéu', 'hat'], ['as meias', 'socks'], ['o tamanho', 'size']],
  sum: 'usar (wear): estou usando um casaco (Brazil) / estou a usar (Portugal); vestir / pôr (put on): veste o casaco; tirar (take off); experimentar (try on): Posso experimentar? Qual é o seu tamanho? (shoes: Que número você calça?)',
  body: ['**Wearing**: *Estou usando um casaco* (Brazil), *Estou a usar um casaco* (Portugal).', '**Putting on / taking off**: *Veste o casaco!*, *Tira os sapatos*. Trousers are *a calça* in Brazil, *as calças* in Portugal.', '**In the shop**: *Posso experimentar?* *Qual é o seu tamanho?* *Que número você calça?* (shoe size).'],
  ex: [['Hoje estou usando casaco porque está frio.', 'Today I’m wearing a coat because it’s cold.'], ['Posso experimentar esta calça?', 'Can I try on these trousers?']],
  drills: [{ p: 'Can I try it on?: Posso ___?', a: ['experimentar'] }, { p: 'size: o ___', a: ['tamanho'] }, { p: 'Take off your shoes: ___ os sapatos', a: ['tira', 'tire', 'Tira', 'Tire'] }] });

const ru = clothes('ru', 27, { title: 'Одежда: clothes', can: ['Name everyday clothes', 'Say я в пальто, надень …', 'Ask Можно примерить?'],
  words: [['одежда', 'clothes', 'odezhda'], ['рубашка', 'shirt', 'rubashka'], ['брюки', 'trousers', 'bryuki'], ['юбка', 'skirt', 'yubka'], ['платье', 'dress', 'plat’ye'], ['обувь', 'footwear; shoes', 'obuv’'], ['куртка', 'jacket', 'kurtka'], ['пальто', 'coat', 'pal’to'], ['шапка', 'hat', 'shapka'], ['носки', 'socks', 'noski'], ['размер', 'size', 'razmer']],
  sum: 'быть в + prepositional (be wearing): я в пальто; носить (wear habitually); надеть (put on, oneself): надень куртку — but одеть = dress someone else; снять (take off); примерить (try on): Можно примерить? Какой у вас размер?',
  body: ['**Wearing right now**: *Я в пальто*, *Она в платье*; habitually: *Он носит очки*.', '**Put on** is *надеть* (something on yourself): *Надень куртку!*; *одеть* means to dress someone: *одеть ребёнка*. Take off: *Сними обувь*.', '**In the shop**: *Можно примерить?* *Какой у вас размер?* *Мне велико*.'],
  ex: [['Сегодня я в пальто, потому что холодно.', 'Segodnya ya v pal’to, potomu chto kholodno — Today I’m wearing a coat because it’s cold.'], ['Можно примерить эти брюки?', 'Mozhno primerit’ eti bryuki? — Can I try on these trousers?']],
  drills: [{ p: 'Put on your jacket: ___ куртку', a: ['надень', 'naden’', 'naden'] }, { p: 'Can I try it on?: Можно ___?', a: ['примерить', 'primerit’', 'primerit'] }, { p: 'size: ___', a: ['размер', 'razmer'] }],
  mistakes: [{ wrong: 'Одень куртку!', right: 'Надень куртку!', why: 'надеть = put something on yourself; одеть = dress someone else.' }] });

const nl = clothes('nl', 25, { title: 'Kleding: clothes', can: ['Name everyday clothes', 'Say ik draag …, trek … aan', 'Ask Mag ik dit passen?'],
  words: [['de kleding', 'clothes'], ['het overhemd', 'shirt'], ['de broek', 'trousers'], ['de rok', 'skirt'], ['de jurk', 'dress'], ['de schoenen', 'shoes'], ['de jas', 'coat; jacket'], ['de hoed', 'hat'], ['de sokken', 'socks'], ['de maat', 'size']],
  sum: 'dragen (wear): ik draag een jas; aantrekken (put on, separable): trek je jas aan; uittrekken (take off); passen (try on): Mag ik dit passen? Welke maat heeft u?',
  body: ['**Wearing**: *Ik draag een jas*, *Zij draagt een jurk*.', '**Putting on / taking off** split: *Trek je jas aan!*, *Trek je schoenen uit*.', '**In the shop**: *Mag ik dit passen?* *Welke maat heeft u?* *Hij is te groot*.'],
  ex: [['Vandaag draag ik een jas, want het is koud.', 'Today I’m wearing a coat because it’s cold.'], ['Mag ik deze broek passen?', 'May I try on these trousers?']],
  drills: [{ p: 'I’m wearing a coat: Ik ___ een jas', a: ['draag'] }, { p: 'Put your coat on: Trek je jas ___', a: ['aan'] }, { p: 'size: de ___', a: ['maat'] }] });

const sv = clothes('sv', 22, { title: 'Kläder: clothes', can: ['Name everyday clothes', 'Say jag har på mig …, ta på dig …', 'Ask Får jag prova den?'],
  words: [['kläder', 'clothes'], ['skjorta', 'shirt'], ['byxor', 'trousers'], ['kjol', 'skirt'], ['klänning', 'dress'], ['skor', 'shoes'], ['jacka', 'jacket'], ['kappa', 'coat'], ['mössa', 'woolly hat'], ['strumpor', 'socks'], ['storlek', 'size']],
  sum: 'ha på sig (wear): jag har på mig en jacka; ta på sig (put on): ta på dig jackan; ta av sig (take off); prova (try on): Får jag prova den? Vilken storlek?',
  body: ['**Wearing**: *Jag har på mig en jacka*, *Hon har på sig en klänning*.', '**Putting on / taking off**: *Ta på dig jackan!*, *Ta av dig skorna*.', '**In the shop**: *Får jag prova den?* *Vilken storlek har du?* *Den är för stor*.'],
  ex: [['I dag har jag på mig mössa eftersom det är kallt.', 'Today I’m wearing a woolly hat because it’s cold.'], ['Får jag prova de här byxorna?', 'May I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: Jag har ___ mig en jacka', a: ['på', 'pa'] }, { p: 'May I try it on?: Får jag ___ den?', a: ['prova'] }, { p: 'size: ___', a: ['storlek'] }] });

const pl = clothes('pl', 26, { title: 'Ubrania: clothes', can: ['Name everyday clothes', 'Say mam na sobie …, załóż …', 'Ask Czy mogę przymierzyć?'],
  words: [['ubrania', 'clothes'], ['koszula', 'shirt'], ['spodnie', 'trousers'], ['spódnica', 'skirt'], ['sukienka', 'dress'], ['buty', 'shoes'], ['kurtka', 'jacket'], ['płaszcz', 'coat'], ['czapka', 'hat; cap'], ['skarpetki', 'socks'], ['rozmiar', 'size']],
  sum: 'mieć na sobie (wear): mam na sobie kurtkę; założyć (put on): załóż płaszcz; zdjąć (take off); przymierzyć (try on): Czy mogę przymierzyć? Jaki rozmiar?',
  body: ['**Wearing**: *Mam na sobie kurtkę*, *Ma na sobie sukienkę*.', '**Putting on / taking off**: *Załóż płaszcz!*, *Zdejmij buty*.', '**In the shop**: *Czy mogę przymierzyć?* *Jaki rozmiar pan / pani nosi?* *Jest za duży*.'],
  ex: [['Dzisiaj mam na sobie płaszcz, bo jest zimno.', 'Today I’m wearing a coat because it’s cold.'], ['Czy mogę przymierzyć te spodnie?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: Mam ___ sobie kurtkę', a: ['na'] }, { p: 'Can I try it on?: Czy mogę ___?', a: ['przymierzyć', 'przymierzyc'] }, { p: 'size: ___', a: ['rozmiar'] }] });

const uk = clothes('uk', 22, { title: 'Одяг: clothes', can: ['Name everyday clothes', 'Say я в пальті, вдягни …', 'Ask Можна приміряти?'],
  words: [['одяг', 'clothes', 'odiah'], ['сорочка', 'shirt', 'sorochka'], ['штани', 'trousers', 'shtany'], ['спідниця', 'skirt', 'spidnytsia'], ['сукня', 'dress', 'suknia'], ['взуття', 'footwear; shoes', 'vzuttia'], ['куртка', 'jacket', 'kurtka'], ['пальто', 'coat', 'palto'], ['шапка', 'hat', 'shapka'], ['шкарпетки', 'socks', 'shkarpetky'], ['розмір', 'size', 'rozmir']],
  sum: 'бути в + locative (be wearing): я в пальті; носити (wear habitually); вдягнути (put on): вдягни куртку; зняти (take off); приміряти (try on): Можна приміряти? Який розмір?',
  body: ['**Wearing right now**: *Я в пальті*, *Вона в сукні*.', '**Putting on / taking off**: *Вдягни куртку!*, *Зніми взуття*.', '**In the shop**: *Можна приміряти?* *Який у вас розмір?* *Мені завелике*.'],
  ex: [['Сьогодні я в пальті, бо холодно.', 'Sohodni ya v palti, bo kholodno. — Today I’m wearing a coat because it’s cold.'], ['Можна приміряти ці штани?', 'Mozhna prymiriaty tsi shtany? — Can I try on these trousers?']],
  drills: [{ p: 'try on: ___', a: ['приміряти', 'prymiriaty'] }, { p: 'size: ___', a: ['розмір', 'rozmir'] }, { p: 'Put on your jacket: ___ куртку', a: ['вдягни', 'одягни', 'vdiahny', 'odiahny'] }] });

const el = clothes('el', 22, { title: 'Ρούχα: clothes', can: ['Name everyday clothes', 'Say φοράω …, βάλε …', 'Ask Μπορώ να το δοκιμάσω;'],
  words: [['ρούχα', 'clothes', 'roúcha'], ['πουκάμισο', 'shirt', 'poukámiso'], ['παντελόνι', 'trousers', 'pantelóni'], ['φούστα', 'skirt', 'foústa'], ['φόρεμα', 'dress', 'fórema'], ['παπούτσια', 'shoes', 'papoútsia'], ['μπουφάν', 'jacket', 'boufán'], ['παλτό', 'coat', 'paltó'], ['καπέλο', 'hat', 'kapélo'], ['κάλτσες', 'socks', 'káltses'], ['νούμερο', 'size; number', 'noúmero']],
  sum: 'φοράω (wear): φοράω μπουφάν; βάζω (put on): βάλε το παλτό σου; βγάζω (take off): βγάλε τα παπούτσια; δοκιμάζω (try on): Μπορώ να το δοκιμάσω; Τι νούμερο φοράτε;',
  body: ['**Wearing**: *Φοράω μπουφάν*, *Φοράει φόρεμα*.', '**Putting on / taking off**: *Βάλε το παλτό σου!*, *Βγάλε τα παπούτσια σου*.', '**In the shop**: *Μπορώ να το δοκιμάσω;* *Τι νούμερο φοράτε;* *Είναι μεγάλο*.'],
  ex: [['Σήμερα φοράω παλτό γιατί κάνει κρύο.', 'Símera foráo paltó yatí káni krío. — Today I’m wearing a coat because it’s cold.'], ['Μπορώ να δοκιμάσω αυτό το παντελόνι;', 'Boró na dokimáso aftó to pantelóni? — Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a coat: ___ παλτό', a: ['φοράω', 'φορώ', 'foráo', 'forao'] }, { p: 'Can I try it on?: Μπορώ να το ___;', a: ['δοκιμάσω', 'dokimáso', 'dokimaso'] }, { p: 'Put on your coat: ___ το παλτό σου', a: ['βάλε', 'vále', 'vale'] }] });

const tr = clothes('tr', 22, { title: 'Kıyafetler: clothes', can: ['Name everyday clothes', 'Say … giyiyorum, …-ı giy', 'Ask Deneyebilir miyim?'],
  words: [['kıyafet', 'clothes; outfit'], ['gömlek', 'shirt'], ['pantolon', 'trousers'], ['etek', 'skirt'], ['elbise', 'dress'], ['ayakkabı', 'shoes'], ['ceket', 'jacket'], ['mont', 'coat; parka'], ['şapka', 'hat'], ['çorap', 'socks'], ['beden', 'clothes size']],
  sum: 'giymek (put on; wear): ceket giyiyorum (I’m wearing a jacket), montunu giy! (put on your coat!); çıkarmak (take off); denemek (try on): Deneyebilir miyim? Kaç beden giyiyorsunuz? (shoes: Kaç numara?)',
  body: ['**Wearing / putting on**: *giymek* covers both: *Ceket giyiyorum*, *Montunu giy!*', '**Taking off**: *Ayakkabılarını çıkar*.', '**In the shop**: *Deneyebilir miyim?* *Kaç beden giyiyorsunuz?* *Kaç numara?* (shoes) *Bu bana büyük*.'],
  ex: [['Bugün mont giyiyorum çünkü hava soğuk.', 'Today I’m wearing a coat because it’s cold.'], ['Bu pantolonu deneyebilir miyim?', 'Can I try on these trousers?']],
  drills: [{ p: 'Put on your coat: Montunu ___', a: ['giy'] }, { p: 'Can I try it on?: ___ miyim?', a: ['deneyebilir', 'Deneyebilir'] }, { p: 'clothes size: ___', a: ['beden'] }] });

const he = clothes('he', 22, { title: 'בגדים: clothes', can: ['Name everyday clothes', 'Say אני לובש …, לנעול נעליים', 'Ask אפשר למדוד?'],
  words: [['בגדים', 'clothes', 'bgadim'], ['חולצה', 'shirt; top', 'khultsa'], ['מכנסיים', 'trousers', 'mikhnasayim'], ['חצאית', 'skirt', 'khatsa’it'], ['שמלה', 'dress', 'simla'], ['נעליים', 'shoes', 'na’alayim'], ['מעיל', 'coat', 'me’il'], ['כובע', 'hat', 'kova'], ['גרביים', 'socks', 'garbayim'], ['מידה', 'size', 'mida']],
  sum: 'ללבוש (wear; put on): אני לובש מעיל; shoes take their own verb: לנעול נעליים; להוריד (take off); למדוד (try on): אפשר למדוד? איזו מידה?',
  body: ['**Wearing / putting on**: *ללבוש*: *אני לובש מעיל*, *היא לובשת שמלה*.', '**Shoes** take *לנעול*: *נעלתי נעליים*; hats take *לחבוש*. Take off: *תוריד את הנעליים*.', '**In the shop**: *אפשר למדוד?* *איזו מידה?* *זה גדול עליי*.'],
  ex: [['היום אני לובשת מעיל כי קר.', 'ha-yom ani lovéshet me’il ki kar. — Today I’m (f) wearing a coat because it’s cold.'], ['אפשר למדוד את המכנסיים האלה?', 'efshar limdod et ha-mikhnasayim ha-ele? — Can I try on these trousers?']],
  drills: [{ p: 'Can I try it on?: אפשר ___?', a: ['למדוד', 'limdod'] }, { p: 'size: ___', a: ['מידה', 'mida'] }, { p: 'to put on shoes: ___ נעליים', a: ['לנעול', 'lin’ol', 'linol'] }] });

const ko = clothes('ko', 25, { title: '입다, 신다, 쓰다: clothes', can: ['Name everyday clothes', 'Choose 입다, 신다 or 쓰다', 'Ask 입어 봐도 돼요?'],
  words: [['옷', 'clothes', 'ot'], ['셔츠', 'shirt', 'syeocheu'], ['바지', 'trousers', 'baji'], ['치마', 'skirt', 'chima'], ['원피스', 'dress', 'wonpiseu'], ['신발', 'shoes', 'sinbal'], ['코트', 'coat', 'koteu'], ['모자', 'hat', 'moja'], ['양말', 'socks', 'yangmal'], ['입다', 'to wear (clothes)', 'ipda', 'v'], ['신다', 'to wear (shoes, socks)', 'sinda', 'v'], ['쓰다', 'to wear (hat, glasses)', 'sseuda', 'v']],
  sum: 'The verb depends on the item: 입다 for clothes (옷/바지/치마를 입다), 신다 for shoes and socks (신발을 신다), 쓰다 for hats and glasses (모자를 쓰다); 벗다 = take off; 입어 봐도 돼요? = may I try it on?',
  body: ['**입다** for clothes: *코트를 입어요*, *치마를 입어요*.', '**신다** for shoes and socks: *신발을 신어요*; **쓰다** for hats and glasses: *모자를 써요*. Take off: *벗다* — *신발을 벗으세요*.', '**In the shop**: *입어 봐도 돼요?* *사이즈가 어떻게 되세요?* *좀 커요*.'],
  ex: [['오늘은 추워서 코트를 입었어요.', 'oneureun chuwoseo koteureul ibeosseoyo — It’s cold today, so I wore a coat.'], ['이 바지 입어 봐도 돼요?', 'i baji ibeo bwado dwaeyo? — May I try on these trousers?']],
  drills: [{ p: 'wear a coat: 코트를 ___', a: ['입어요', '입다', 'ibeoyo', 'ipda'] }, { p: 'wear shoes: 신발을 ___', a: ['신어요', '신다', 'sineoyo', 'sinda'] }, { p: 'wear a hat: 모자를 ___', a: ['써요', '쓰다', 'sseoyo', 'sseuda'] }],
  mistakes: [{ wrong: '신발을 입어요', right: '신발을 신어요', why: 'Shoes and socks take 신다; 입다 is for clothes.' }] });

const zh = clothes('zh', 29, { title: '穿和戴: clothes', can: ['Name everyday clothes', 'Choose 穿 or 戴', 'Ask 我可以试试吗？'],
  words: [['衬衫', 'shirt', 'chènshān'], ['裤子', 'trousers', 'kùzi'], ['裙子', 'skirt', 'qúnzi'], ['鞋', 'shoes', 'xié'], ['外套', 'coat; jacket', 'wàitào'], ['帽子', 'hat', 'màozi'], ['袜子', 'socks', 'wàzi'], ['穿', 'to wear; to put on (clothes, shoes)', 'chuān', 'v'], ['戴', 'to wear (hat, glasses, watch)', 'dài', 'v'], ['试', 'to try (on)', 'shì', 'v']],
  sum: '穿 for clothes, shoes and socks (穿外套, 穿鞋); 戴 for hats, glasses, watches (戴帽子, 戴眼镜); 脱 = take off; 试试 = try on (我可以试试吗？); 你穿多大号？ (what size do you wear?).',
  body: ['**穿** for things you get into: *穿外套, 穿裤子, 穿鞋*.', '**戴** for accessories: *戴帽子, 戴眼镜, 戴手表*. Take off: *脱鞋* (shoes), *摘帽子* (hat).', '**In the shop**: *我可以试试吗？* *你穿多大号？* *有点儿大*.'],
  ex: [['今天很冷，我穿了外套。', 'Jīntiān hěn lěng, wǒ chuān le wàitào. — It’s cold today; I put on a coat.'], ['我可以试试这条裤子吗？', 'Wǒ kěyǐ shìshi zhè tiáo kùzi ma? — Can I try on these trousers?']],
  drills: [{ p: 'wear a hat: ___帽子', a: ['戴', 'dài', 'dai'] }, { p: 'wear shoes: ___鞋', a: ['穿', 'chuān', 'chuan'] }, { p: 'Can I try it on?: 我可以___吗？', a: ['试试', 'shìshi', 'shishi', '试'] }],
  mistakes: [{ wrong: '穿帽子', right: '戴帽子', why: 'Hats, glasses and watches take 戴; 穿 is for clothes and shoes.' }] });

const vi = clothes('vi', 20, { title: 'Quần áo: clothes', can: ['Name everyday clothes', 'Choose mặc, đi / mang or đội', 'Ask Tôi mặc thử được không?'],
  words: [['quần áo', 'clothes'], ['áo sơ mi', 'shirt'], ['quần', 'trousers'], ['váy', 'skirt; dress'], ['giày', 'shoes'], ['áo khoác', 'coat; jacket'], ['mũ', 'hat (north)'], ['tất', 'socks (north)'], ['cỡ', 'size'], ['mặc', 'to wear (clothes)', null, 'v'], ['đội', 'to wear (on the head)', null, 'v']],
  sum: 'mặc for clothes (mặc áo khoác); đi (north) / mang (south) for shoes and socks (đi giày); đội for hats (đội mũ); cởi = take off; thử = try (mặc thử = try on): Tôi mặc thử được không?',
  body: ['**mặc** for clothes: *mặc áo khoác, mặc quần*.', '**đi / mang** for shoes and socks: *đi giày* (north), *mang giày* (south); **đội** for hats: *đội mũ* (north) / *đội nón* (south). Take off: *cởi áo*.', '**In the shop**: *Tôi mặc thử được không?* *Bạn mặc cỡ nào?* *Hơi rộng*.'],
  ex: [['Hôm nay trời lạnh nên tôi mặc áo khoác.', 'It’s cold today, so I’m wearing a coat.'], ['Tôi mặc thử cái quần này được không?', 'Can I try on these trousers?']],
  drills: [{ p: 'wear a coat: ___ áo khoác', a: ['mặc', 'mac'] }, { p: 'wear a hat: ___ mũ', a: ['đội', 'doi'] }, { p: 'try on: mặc ___', a: ['thử', 'thu'] }] });

const th = clothes('th', 20, { title: 'เสื้อผ้า: clothes', can: ['Name everyday clothes', 'Say ใส่ …, ถอด …', 'Ask ลองได้ไหม'],
  words: [['เสื้อผ้า', 'clothes', 'sûea-phâa'], ['เสื้อเชิ้ต', 'shirt', 'sûea chóet'], ['กางเกง', 'trousers', 'gaang-geeng'], ['กระโปรง', 'skirt', 'grà-proong'], ['รองเท้า', 'shoes', 'rong-tháo'], ['เสื้อกันหนาว', 'coat; warm jacket', 'sûea gan nǎao'], ['หมวก', 'hat', 'mùak'], ['ถุงเท้า', 'socks', 'thǔng-tháo'], ['ใส่', 'to wear; to put on', 'sài', 'v'], ['ถอด', 'to take off', 'thòt', 'v']],
  sum: 'ใส่ (wear / put on) for clothes, shoes and hats alike; ถอด (take off): ถอดรองเท้า; ลอง (try): ลองได้ไหม (can I try it on?); ไซส์อะไร (what size?).',
  body: ['**ใส่** covers clothes, shoes and hats: *ใส่เสื้อกันหนาว, ใส่รองเท้า, ใส่หมวก*.', '**Take off**: *ถอด*: *ถอดรองเท้าก่อนเข้าบ้าน* (take off your shoes before going into the house).', '**In the shop**: *ลองได้ไหม* *ไซส์อะไร* *ใหญ่ไปหน่อย* (a bit too big).'],
  ex: [['วันนี้หนาว ฉันใส่เสื้อกันหนาว', 'wan-níi nǎao, chǎn sài sûea gan nǎao — It’s cold today; I’m wearing a warm jacket.'], ['ลองกางเกงตัวนี้ได้ไหมคะ', 'long gaang-geeng tua níi dâi mái khá? — Can I try on these trousers?']],
  drills: [{ p: 'wear: ___', a: ['ใส่', 'sài', 'sai'] }, { p: 'take off shoes: ___รองเท้า', a: ['ถอด', 'thòt', 'thot', 'tod'] }, { p: 'Can I try?: ___ได้ไหม', a: ['ลอง', 'long'] }] });

const id = clothes('id', 21, { title: 'Pakaian: clothes', can: ['Name everyday clothes', 'Say saya pakai …, lepas …', 'Ask Boleh saya coba?'],
  words: [['pakaian', 'clothes'], ['kemeja', 'shirt'], ['celana', 'trousers'], ['rok', 'skirt'], ['gaun', 'dress'], ['sepatu', 'shoes'], ['jaket', 'jacket'], ['topi', 'hat'], ['kaus kaki', 'socks'], ['ukuran', 'size']],
  sum: 'pakai / memakai (wear; put on): saya pakai jaket; lepas / melepas (take off): lepas sepatu; coba / mencoba (try on): Boleh saya coba? Ukuran berapa?',
  body: ['**Wearing / putting on**: *Saya pakai jaket*, *Dia memakai gaun*.', '**Taking off**: *Lepas sepatu sebelum masuk*.', '**In the shop**: *Boleh saya coba?* *Ukuran berapa?* *Terlalu besar*.'],
  ex: [['Hari ini saya pakai jaket karena dingin.', 'Today I’m wearing a jacket because it’s cold.'], ['Boleh saya coba celana ini?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: Saya ___ jaket', a: ['pakai', 'memakai'] }, { p: 'Can I try it on?: Boleh saya ___?', a: ['coba', 'mencoba'] }, { p: 'size: ___', a: ['ukuran'] }] });

export const EXT_CLOTHES_2 = { it, pt, ru, nl, sv, pl, uk, el, tr, he, ko, zh, vi, th, id };
