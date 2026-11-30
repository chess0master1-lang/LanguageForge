// Gap-filling topic units for large courses: shopping (fr, it, pt, el, uk, arb), family (zh, vi),
// weather (ja) and getting around (ur, nl).
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  shopping: ['Shopping: prices, asking, paying', 'Ask for things, ask the price, compare and pay in a shop or market.'],
  family: ['Talking about your family', 'Name family members and say who is in your family.'],
  weather: ['Talking about the weather', 'Talk about the weather, the seasons and the forecast.'],
  travel: ['Asking the way and buying tickets', 'Buy a ticket, use public transport and ask for and follow directions.'],
};

function topic(id, n, s) {
  const [gTitle, goal] = GOALS[s.cat];
  return {
    units: [{ n, level: 'A2', title: s.title, goal, can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', s.cat, n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-${s.cat}`, u: n, level: 'A2', title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills, ...(s.mistakes ? { mistakes: s.mistakes } : {}) }],
    dialogues: [],
  };
}

const fr = topic('fr', 32, { cat: 'shopping', title: 'Au marché: shopping', can: ['Say je voudrais …', 'Ask C’est combien ?', 'Pay par carte or en espèces'],
  words: [['le magasin', 'shop'], ['le marché', 'market'], ['le prix', 'price'], ['bon marché', 'cheap', null, 'adj'], ['la caisse', 'till; checkout'], ['payer', 'to pay', null, 'v'], ['par carte', 'by card', null, 'adv'], ['en espèces', 'in cash', null, 'adv'], ['le ticket de caisse', 'receipt'], ['les soldes', 'the sales'], ['le sac', 'bag']],
  sum: 'Je voudrais … (I’d like); C’est combien ? / Ça coûte combien ? (how much?); C’est trop cher; Vous avez quelque chose de moins cher ?; Je peux payer par carte ?',
  body: ['**Asking politely**: *Je voudrais un kilo de pommes*, *Il me faudrait une taille plus grande*.', '**Prices**: *C’est combien ?* *Ça fait combien ?* (what does it come to?) *C’est trop cher*, *moins cher* (cheaper).', '**Paying**: *Je peux payer par carte ?* *en espèces* (cash); *Vous voulez le ticket ?* (the receipt?)'],
  ex: [['Je voudrais un kilo de pommes, s’il vous plaît. — Voilà, ça fait trois euros.', 'I’d like a kilo of apples, please. — Here you are, that’s three euros.'], ['Je peux payer par carte ?', 'Can I pay by card?']],
  drills: [{ p: 'How much is it?: C’est ___ ?', a: ['combien'] }, { p: 'too expensive: trop ___', a: ['cher'] }, { p: 'I’d like a coffee: Je ___ un café', a: ['voudrais'] }] });

const it = topic('it', 29, { cat: 'shopping', title: 'Al mercato: shopping', can: ['Say vorrei …', 'Ask Quanto costa?', 'Pay con la carta or in contanti'],
  words: [['il negozio', 'shop'], ['il mercato', 'market'], ['il prezzo', 'price'], ['economico', 'cheap; inexpensive', null, 'adj'], ['la cassa', 'till; checkout'], ['pagare', 'to pay', null, 'v'], ['con la carta', 'by card', null, 'adv'], ['in contanti', 'in cash', null, 'adv'], ['lo scontrino', 'receipt'], ['i saldi', 'the sales'], ['il sacchetto', 'bag']],
  sum: 'Vorrei … (I’d like); Quanto costa? / Quanto costano? (how much?); È troppo caro; Avete qualcosa di più economico?; Posso pagare con la carta?',
  body: ['**Asking politely**: *Vorrei un chilo di mele*, *Mi dà due etti di prosciutto?*', '**Prices**: *Quanto costa?* (one thing), *Quanto costano?* (several), *Quant’è?* (what do I owe?); *troppo caro*, *più economico*.', '**Paying**: *Posso pagare con la carta?* *in contanti*; keep the *scontrino* (receipt).'],
  ex: [['Vorrei un chilo di mele, per favore. — Ecco, sono tre euro.', 'I’d like a kilo of apples, please. — Here you are, that’s three euros.'], ['Posso pagare con la carta?', 'Can I pay by card?']],
  drills: [{ p: 'How much does it cost?: Quanto ___?', a: ['costa'] }, { p: 'too expensive: troppo ___', a: ['caro'] }, { p: 'I’d like a coffee: ___ un caffè', a: ['vorrei', 'Vorrei'] }] });

const pt = topic('pt', 28, { cat: 'shopping', title: 'Na feira: shopping', can: ['Say eu queria …', 'Ask Quanto custa?', 'Pay com cartão or em dinheiro'],
  words: [['a loja', 'shop'], ['a feira', 'street market'], ['o preço', 'price'], ['barato', 'cheap', null, 'adj'], ['o caixa', 'till; checkout'], ['pagar', 'to pay', null, 'v'], ['com cartão', 'by card', null, 'adv'], ['em dinheiro', 'in cash', null, 'adv'], ['o recibo', 'receipt'], ['a promoção', 'special offer; sale'], ['a sacola', 'bag (Brazil)']],
  sum: 'Eu queria … (I’d like — the polite imperfect); Quanto custa? / Quanto é? (how much?); Está muito caro; Tem algo mais barato?; Posso pagar com cartão?',
  body: ['**Asking politely**: *Eu queria um quilo de maçãs*, *Me vê dois pães?* (Brazil, informal).', '**Prices**: *Quanto custa?* *Quanto é?* *Está muito caro*, *mais barato*.', '**Paying**: *Posso pagar com cartão?* *em dinheiro*; in Brazil many people also pay by *Pix*. Bag: *sacola* (Brazil), *saco* (Portugal).'],
  ex: [['Eu queria um quilo de maçãs, por favor. — Aqui está, são três reais.', 'I’d like a kilo of apples, please. — Here you are, that’s three reais.'], ['Posso pagar com cartão?', 'Can I pay by card?']],
  drills: [{ p: 'How much does it cost?: Quanto ___?', a: ['custa'] }, { p: 'cheap: ___', a: ['barato'] }, { p: 'I’d like a coffee: Eu ___ um café', a: ['queria'] }] });

const el = topic('el', 25, { cat: 'shopping', title: 'Στη λαϊκή: shopping', can: ['Say θα ήθελα …', 'Ask Πόσο κάνει;', 'Pay με κάρτα or μετρητά'],
  words: [['μαγαζί', 'shop', 'magazí'], ['λαϊκή', 'street market', 'laikí'], ['τιμή', 'price', 'timí'], ['φτηνός', 'cheap', 'ftinós', 'adj'], ['ταμείο', 'till; checkout', 'tamío'], ['πληρώνω', 'I pay', 'pliróno', 'v'], ['μετρητά', 'cash', 'metritá'], ['απόδειξη', 'receipt', 'apódixi'], ['εκπτώσεις', 'the sales', 'ekptósis'], ['σακούλα', 'bag', 'sakoúla']],
  sum: 'Θα ήθελα … (I’d like); Πόσο κάνει; / Πόσο κοστίζει; (how much?); Είναι πολύ ακριβό; Έχετε κάτι πιο φτηνό;; Μπορώ να πληρώσω με κάρτα;',
  body: ['**Asking politely**: *Θα ήθελα ένα κιλό μήλα*, *Μου δίνετε δύο ψωμιά;*', '**Prices**: *Πόσο κάνει;* *Πόσο κάνουν;* (plural), *Είναι πολύ ακριβό*, *πιο φτηνό* (cheaper).', '**Paying**: *Μπορώ να πληρώσω με κάρτα;* *μετρητά*; ask for the *απόδειξη* (receipt).'],
  ex: [['Θα ήθελα ένα κιλό μήλα, παρακαλώ. — Ορίστε, τρία ευρώ.', 'Tha íthela éna kiló míla, parakaló. — Oríste, tría evró. — I’d like a kilo of apples, please. — Here you are, three euros.'], ['Μπορώ να πληρώσω με κάρτα;', 'Boró na pliróso me kárta? — Can I pay by card?']],
  drills: [{ p: 'How much is it?: Πόσο ___;', a: ['κάνει', 'káni', 'kani'] }, { p: 'cheap: ___', a: ['φτηνός', 'φτηνό', 'ftinós', 'ftinos', 'ftino'] }, { p: 'I’d like a coffee: Θα ___ έναν καφέ', a: ['ήθελα', 'íthela', 'ithela'] }] });

const uk = topic('uk', 25, { cat: 'shopping', title: 'На ринку: shopping', can: ['Ask Скільки коштує?', 'Say це занадто дорого', 'Pay карткою or готівкою'],
  words: [['магазин', 'shop', 'mahazyn'], ['ринок', 'market', 'rynok'], ['ціна', 'price', 'tsina'], ['дешевий', 'cheap', 'deshevyi', 'adj'], ['каса', 'till; checkout', 'kasa'], ['платити', 'to pay', 'platyty', 'v'], ['карткою', 'by card', 'kartkoiu', 'adv'], ['готівкою', 'in cash', 'hotivkoiu', 'adv'], ['чек', 'receipt', 'chek'], ['знижка', 'discount', 'znyzhka'], ['пакет', 'bag', 'paket']],
  sum: 'Скільки коштує? / Скільки коштують? (how much?); Я хотів би / хотіла б … (I’d like); Це занадто дорого; Є щось дешевше?; Можна оплатити карткою?',
  body: ['**Asking**: *Я хотіла б кілограм яблук*, *Дайте, будь ласка, хліб*.', '**Prices**: *Скільки коштує?* (one thing), *Скільки коштують?* (several); *занадто дорого*, *дешевше* (cheaper).', '**Paying**: *Можна оплатити карткою?* *готівкою*; *Вам потрібен пакет?* (do you need a bag?)'],
  ex: [['Скільки коштують ці яблука? — Сорок гривень за кілограм.', 'Skilky koshtuiut tsi yabluka? — Sorok hryven za kilohram. — How much are these apples? — Forty hryvnias a kilo.'], ['Можна оплатити карткою?', 'Mozhna oplatyty kartkoiu? — Can I pay by card?']],
  drills: [{ p: 'How much does it cost?: Скільки ___?', a: ['коштує', 'koshtuie'] }, { p: 'by card: ___', a: ['карткою', 'kartkoiu'] }, { p: 'cheap: ___', a: ['дешевий', 'deshevyi'] }] });

const arb = topic('arb', 27, { cat: 'shopping', title: 'في السوق: shopping', can: ['Ask بكم هذا؟', 'Say أريد …، هل عندكم شيء أرخص؟', 'Pay بالبطاقة or نقدًا'],
  words: [['متجر', 'shop', 'matjar'], ['سعر', 'price', 'siʿr'], ['غالٍ', 'expensive', 'ghālin', 'adj'], ['رخيص', 'cheap', 'rakhīṣ', 'adj'], ['الدفع', 'payment', 'ad-dafʿ'], ['بطاقة', 'card', 'biṭāqa'], ['نقدًا', 'in cash', 'naqdan', 'adv'], ['إيصال', 'receipt', 'īṣāl'], ['تخفيضات', 'sales; discounts', 'takhfīḍāt'], ['كيس', 'bag', 'kīs']],
  sum: 'بكم هذا؟ (how much is this?); أريد … (I’d like); هذا غالٍ جدًا; هل عندكم شيء أرخص؟ (comparative أرخص); هل يمكنني الدفع بالبطاقة؟',
  body: ['**Asking**: *أريد كيلو تفاح من فضلك*, *هل عندكم …؟*', '**Prices**: *بكم هذا؟* *هذا غالٍ جدًا*; the comparative pattern *أفعل*: *رخيص → أرخص* (cheaper).', '**Paying**: *هل يمكنني الدفع بالبطاقة؟* *نقدًا*; *أعطني الإيصال من فضلك*.'],
  ex: [['بكم هذا القميص؟ — بخمسين درهمًا.', 'bikam hādhā l-qamīṣ? — bi-khamsīna dirhaman — How much is this shirt? — Fifty dirhams.'], ['هل يمكنني الدفع بالبطاقة؟', 'hal yumkinunī d-dafʿ bil-biṭāqa? — Can I pay by card?']],
  drills: [{ p: 'How much is this?: ___ هذا؟', a: ['بكم', 'bikam'] }, { p: 'cheaper: ___', a: ['أرخص', 'arkhaṣ', 'arkhas'] }, { p: 'cheap: ___', a: ['رخيص', 'rakhīṣ', 'rakhis'] }] });

const zh = topic('zh', 31, { cat: 'family', title: '我的家人: family', can: ['Name older and younger siblings', 'Tell paternal and maternal grandparents apart', 'Ask 你家有几口人？'],
  words: [['家人', 'family members', 'jiārén'], ['哥哥', 'older brother', 'gēge'], ['姐姐', 'older sister', 'jiějie'], ['弟弟', 'younger brother', 'dìdi'], ['妹妹', 'younger sister', 'mèimei'], ['爷爷', 'grandfather (father’s father)', 'yéye'], ['奶奶', 'grandmother (father’s mother)', 'nǎinai'], ['外公', 'grandfather (mother’s father)', 'wàigōng'], ['外婆', 'grandmother (mother’s mother)', 'wàipó'], ['儿子', 'son', 'érzi'], ['女儿', 'daughter', 'nǚ’ér']],
  sum: 'Chinese names siblings by age (哥哥 / 弟弟, 姐姐 / 妹妹) and grandparents by side (爷爷 / 奶奶 on the father’s side, 外公 / 外婆 on the mother’s); 你家有几口人？— 口 is the measure word for family members.',
  body: ['**Siblings by age**: *哥哥* (older brother), *弟弟* (younger brother), *姐姐* (older sister), *妹妹* (younger sister).', '**Grandparents by side**: *爷爷, 奶奶* (father’s parents), *外公, 外婆* (mother’s parents; 外 = “outside”).', '**How many?** *你家有几口人？* — *我家有四口人* (口 counts family members).'],
  ex: [['你家有几口人？— 我家有四口人。', 'Nǐ jiā yǒu jǐ kǒu rén? — Wǒ jiā yǒu sì kǒu rén. — How many people are in your family? — There are four of us.'], ['我外婆住在上海。', 'Wǒ wàipó zhù zài Shànghǎi. — My grandmother (mother’s mother) lives in Shanghai.']],
  drills: [{ p: 'older brother: ___', a: ['哥哥', 'gēge', 'gege'] }, { p: 'younger sister: ___', a: ['妹妹', 'mèimei', 'meimei'] }, { p: 'There are four of us: 我家有四___人', a: ['口', 'kǒu', 'kou'] }] });

const vi = topic('vi', 23, { cat: 'family', title: 'Gia đình tôi: family', can: ['Name older and younger siblings', 'Use family words as pronouns', 'Ask Gia đình bạn có mấy người?'],
  words: [['bố', 'father (north)'], ['mẹ', 'mother'], ['anh trai', 'older brother'], ['chị gái', 'older sister'], ['em trai', 'younger brother'], ['em gái', 'younger sister'], ['ông', 'grandfather'], ['bà', 'grandmother'], ['con trai', 'son'], ['con gái', 'daughter'], ['vợ', 'wife'], ['chồng', 'husband']],
  sum: 'siblings by age: anh / chị (older), em (younger) + trai (male) / gái (female); family words double as pronouns (anh, chị, em, ông, bà) chosen by age; Gia đình bạn có mấy người?',
  body: ['**Siblings by age**: *anh trai, chị gái* (older), *em trai, em gái* (younger).', '**Family words as pronouns**: you address people as *anh, chị, em, ông, bà* depending on their age relative to you.', '**How many?** *Gia đình bạn có mấy người?* — *Gia đình tôi có bốn người*. Father is *bố* in the north, *ba* in the south.'],
  ex: [['Gia đình bạn có mấy người? — Gia đình tôi có bốn người.', 'How many people are in your family? — There are four of us.'], ['Tôi có một anh trai và một em gái.', 'I have an older brother and a younger sister.']],
  drills: [{ p: 'older brother: anh ___', a: ['trai'] }, { p: 'younger sister: em ___', a: ['gái', 'gai'] }, { p: 'family: gia ___', a: ['đình', 'dinh'] }] });

const ja = topic('ja', 26, { cat: 'weather', title: 'てんきと きせつ: weather', can: ['Say あつい, さむい, あめが ふって います', 'Name the seasons', 'Say あしたは あめでしょう'],
  words: [['はれ', 'sunny weather', 'hare'], ['くもり', 'cloudy weather', 'kumori'], ['あめ', 'rain', 'ame'], ['ゆき', 'snow', 'yuki'], ['あつい', 'hot (weather)', 'atsui', 'adj'], ['さむい', 'cold (weather)', 'samui', 'adj'], ['あたたかい', 'warm', 'atatakai', 'adj'], ['すずしい', 'cool', 'suzushii', 'adj'], ['はる', 'spring', 'haru'], ['なつ', 'summer', 'natsu'], ['あき', 'autumn', 'aki'], ['ふゆ', 'winter', 'fuyu'], ['つゆ', 'rainy season (June–July)', 'tsuyu']],
  sum: 'あめ / ゆきが ふります (rain / snow falls); あめが ふって います (it’s raining now); あつい / さむいです; season + は: なつは あついです; 〜でしょう (probably) for forecasts: あしたは あめでしょう.',
  body: ['**Rain and snow “fall”**: *あめが ふります*, *ゆきが ふって います* (it’s snowing now); wind “blows”: *かぜが ふきます*.', '**Temperature**: *あつい / さむい* for the weather, *あたたかい / すずしい* for warm / cool.', '**Seasons and forecasts**: *なつは あついです*; *つゆ* is the June rainy season; *あしたは はれでしょう* (it will probably be sunny tomorrow).'],
  ex: [['きょうは さむいですね。— ええ、ゆきが ふって います。', 'kyō wa samui desu ne. — ee, yuki ga futte imasu — It’s cold today, isn’t it? — Yes, it’s snowing.'], ['あしたは あめでしょう。', 'ashita wa ame deshō — It will probably rain tomorrow.']],
  drills: [{ p: 'It’s raining: あめが ___ います', a: ['ふって', 'futte'] }, { p: 'cold (weather): ___', a: ['さむい', 'samui'] }, { p: 'probably rain: あめ___', a: ['でしょう', 'deshō', 'desho', 'deshou'] }],
  mistakes: [{ wrong: 'みずが さむい', right: 'みずが つめたい', why: 'さむい is for the weather; things cold to the touch, like water, are つめたい.' }] });

const ur = topic('ur', 23, { cat: 'travel', title: 'اسٹیشن کیسے پہنچوں؟ Getting around', can: ['Ask … کیسے پہنچوں؟', 'Follow سیدھے، بائیں، دائیں', 'Buy … کا ٹکٹ'],
  words: [['ٹکٹ', 'ticket', 'ṭikaṭ'], ['ریل گاڑی', 'train', 'rel gāṛī'], ['بس', 'bus', 'bas'], ['اسٹیشن', 'station', 'isṭeshan'], ['ہوائی اڈا', 'airport', 'havāī aḍḍā'], ['ہوائی جہاز', 'plane', 'havāī jahāz'], ['بائیں', 'left', 'bāẽ', 'adv'], ['دائیں', 'right', 'dāẽ', 'adv'], ['سیدھے', 'straight on', 'sīdhe', 'adv'], ['دور', 'far', 'dūr', 'adv'], ['قریب', 'near', 'qarīb', 'adv']],
  sum: '… کیسے پہنچوں؟ (how do I get to …?); سیدھے جائیے، پھر بائیں / دائیں مڑیے; لاہور کا ایک ٹکٹ دیجیے.',
  body: ['**Asking**: *معاف کیجیے، اسٹیشن کیسے پہنچوں؟* *کیا یہ دور ہے؟*', '**Directions**: *سیدھے جائیے*, *بائیں / دائیں مڑیے*, *قریب ہی ہے*.', '**Tickets and transport**: *لاہور کا ایک ٹکٹ دیجیے*, *پانچ نمبر بس لیجیے*.'],
  ex: [['معاف کیجیے، اسٹیشن کیسے پہنچوں؟', 'muʿāf kījiye, isṭeshan kaise pahũchũ? — Excuse me, how do I get to the station?'], ['سیدھے جائیے، پھر دائیں مڑیے۔', 'sīdhe jāiye, phir dāẽ muṛiye. — Go straight, then turn right.']],
  drills: [{ p: 'left: ___', a: ['بائیں', 'bāẽ', 'baen', 'bayen'] }, { p: 'straight on: ___', a: ['سیدھے', 'sīdhe', 'sidhe'] }, { p: 'ticket: ___', a: ['ٹکٹ', 'ṭikaṭ', 'tikat'] }] });

const nl = topic('nl', 26, { cat: 'travel', title: 'Hoe kom ik bij het station? Getting around', can: ['Ask Hoe kom ik bij …?', 'Follow rechtdoor, linksaf, rechtsaf', 'Check in with the OV-chipkaart'],
  words: [['het kaartje', 'ticket'], ['de trein', 'train'], ['het station', 'station'], ['de halte', 'stop'], ['het vliegveld', 'airport'], ['het vliegtuig', 'plane'], ['linksaf', 'turn left', null, 'adv'], ['rechtsaf', 'turn right', null, 'adv'], ['rechtdoor', 'straight on', null, 'adv'], ['dichtbij', 'near', null, 'adv'], ['inchecken', 'to check in (on transport)', null, 'v']],
  sum: 'Hoe kom ik bij / naar …? Ga rechtdoor en dan linksaf / rechtsaf; Een kaartje naar Utrecht, alstublieft; on Dutch public transport you check in and check out (inchecken / uitchecken) with a card.',
  body: ['**Asking**: *Pardon, hoe kom ik bij het station?* *Is het ver?*', '**Directions**: *Ga rechtdoor*, *Ga linksaf / rechtsaf*, *Het is dichtbij*.', '**Tickets and transport**: *Een kaartje naar Utrecht, alstublieft*; *Vergeet niet in te checken en uit te checken*.'],
  ex: [['Pardon, hoe kom ik bij het station?', 'Excuse me, how do I get to the station?'], ['Ga rechtdoor en dan rechtsaf.', 'Go straight on and then turn right.']],
  drills: [{ p: 'straight on: ___', a: ['rechtdoor'] }, { p: 'turn left: ___', a: ['linksaf'] }, { p: 'ticket: het ___', a: ['kaartje'] }] });

export const EXT_TOPICS_10 = { fr, it, pt, el, uk, arb, zh, vi, ja, ur, nl };
