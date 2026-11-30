// Home and clothes units for eighteen smaller courses.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  home: ['Describing your home: there is, rooms, renting', 'Describe where you live: the rooms, the furniture and the rent.'],
  clothes: ['Wearing, putting on and trying on', 'Name clothes, say what you are wearing and try clothes on.'],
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

const mt = topics('mt', 19,
  { cat: 'home', title: 'Id-dar: home', can: ['Name rooms and furniture', 'Use hemm for “there is”', 'Say nikri appartament'],
    words: [['appartament', 'flat'], ['kamra', 'room'], ['kċina', 'kitchen'], ['kamra tas-sodda', 'bedroom'], ['kamra tal-banju', 'bathroom'], ['sodda', 'bed'], ['siġġu', 'chair'], ['tieqa', 'window'], ['kera', 'rent']],
    sum: 'hemm = there is / are (fil-kċina hemm mejda kbira); appartament b’żewġ kmamar (two-room flat); nikri (I rent).',
    body: ['**There is / are**: *Fil-kċina hemm mejda kbira*, *Hemm żewġ kmamar tas-sodda*.', '**Rooms**: *kċina, kamra tas-sodda, kamra tal-banju*.', '**Renting**: *Nikri appartament*, *Kemm hi l-kera?*'],
    ex: [['Ngħix f’appartament b’żewġ kmamar tas-sodda.', 'I live in a flat with two bedrooms.'], ['Fil-kċina hemm mejda kbira.', 'In the kitchen there is a big table.']],
    drills: [{ p: 'There is a table: ___ mejda', a: ['hemm', 'Hemm'] }, { p: 'kitchen: ___', a: ['kċina', 'kcina'] }, { p: 'rent: ___', a: ['kera'] }] },
  { cat: 'clothes', title: 'Il-ħwejjeġ: clothes', can: ['Name everyday clothes', 'Say nilbes …', 'Ask Nista’ nipprovah?'],
    words: [['ħwejjeġ', 'clothes'], ['qmis', 'shirt'], ['qalziet', 'trousers'], ['libsa', 'dress'], ['żarbun', 'shoes'], ['ġakketta', 'jacket'], ['kowt', 'coat'], ['kappell', 'hat'], ['kalzetti', 'socks'], ['daqs', 'size']],
    sum: 'nilbes (I wear; I put on): nilbes ġakketta; neħħi (take off): neħħi ż-żarbun; nipprova (try on): Nista’ nipprovah? X’daqs?',
    body: ['**Wearing / putting on**: *Nilbes ġakketta*, *Qed tilbes libsa* (she’s wearing a dress).', '**Taking off**: *Neħħi ż-żarbun*.', '**In the shop**: *Nista’ nipprovah?* *X’daqs tieħu?*'],
    ex: [['Illum qed nilbes kowt għax kiesaħ.', 'Today I’m wearing a coat because it’s cold.'], ['Nista’ nipprova dan il-qalziet?', 'Can I try on these trousers?']],
    drills: [{ p: 'I wear a jacket: ___ ġakketta', a: ['nilbes'] }, { p: 'size: ___', a: ['daqs'] }, { p: 'Can I try?: Nista’ ___?', a: ['nipprova', 'nipprovah'] }] });

const lb = topics('lb', 19,
  { cat: 'home', title: 'Doheem: home', can: ['Name rooms and furniture', 'Say ech wunnen an engem Appartement', 'Talk about the Loyer'],
    words: [['Appartement', 'flat'], ['Zëmmer', 'room'], ['Kichen', 'kitchen'], ['Schlofzëmmer', 'bedroom'], ['Buedzëmmer', 'bathroom'], ['Bett', 'bed'], ['Stull', 'chair'], ['Fënster', 'window'], ['Loyer', 'rent']],
    sum: 'An der Kichen ass e groussen Dësch (in the kitchen there is a big table); ech wunnen an engem Appartement mat zwee Schlofzëmmeren; Loyer (rent, from French).',
    body: ['**There is**: *An der Kichen ass e groussen Dësch*, *Am Appartement sinn zwee Schlofzëmmeren*.', '**Your home**: *Ech wunnen an engem Appartement / an engem Haus*.', '**Renting**: *Wéi héich ass de Loyer?*'],
    ex: [['Ech wunnen an engem Appartement mat zwee Schlofzëmmeren.', 'I live in a flat with two bedrooms.'], ['An der Kichen ass e groussen Dësch.', 'In the kitchen there is a big table.']],
    drills: [{ p: 'kitchen: ___', a: ['Kichen', 'kichen'] }, { p: 'rent: ___', a: ['Loyer', 'loyer'] }, { p: 'window: ___', a: ['Fënster', 'fënster', 'fenster'] }] },
  { cat: 'clothes', title: 'Kleeder: clothes', can: ['Name everyday clothes', 'Say ech droen …', 'Ask Kann ech dat uprobéieren?'],
    words: [['Kleeder', 'clothes'], ['Hiem', 'shirt'], ['Box', 'trousers'], ['Rack', 'skirt'], ['Kleed', 'dress'], ['Schong', 'shoes'], ['Mantel', 'coat'], ['Strëmp', 'socks'], ['Gréisst', 'size']],
    sum: 'droen (wear): ech droen e Mantel; undoen (put on): ech doen de Mantel un; ausdoen (take off); uprobéieren (try on): Kann ech dat uprobéieren?',
    body: ['**Wearing**: *Ech droen e Mantel*, *Si dréit e Kleed*.', '**Putting on / taking off** split: *Ech doen de Mantel un*, *Maach d’Schong aus*.', '**In the shop**: *Kann ech dat uprobéieren?* *Wéi eng Gréisst hues du?*'],
    ex: [['Haut droen ech e Mantel, well et kal ass.', 'Today I’m wearing a coat because it’s cold.'], ['Kann ech dës Box uprobéieren?', 'Can I try on these trousers?']],
    drills: [{ p: 'I’m wearing a coat: Ech ___ e Mantel', a: ['droen'] }, { p: 'to try on: ___', a: ['uprobéieren', 'uprobeieren'] }, { p: 'size: ___', a: ['Gréisst', 'gréisst', 'greisst'] }] });

const fy = topics('fy', 19,
  { cat: 'home', title: 'Thús: home', can: ['Name rooms and furniture', 'Say ik wenje yn in appartemint', 'Say ik hier'],
    words: [['appartemint', 'flat'], ['keamer', 'room'], ['keuken', 'kitchen'], ['sliepkeamer', 'bedroom'], ['badkeamer', 'bathroom'], ['bêd', 'bed'], ['stoel', 'chair'], ['finster', 'window'], ['hier', 'rent']],
    sum: 'der is / der binne = there is / are; yn ’e keuken stiet in grutte tafel; ik wenje yn in appartemint mei twa sliepkeamers; ik hier (I rent).',
    body: ['**There is / are**: *Der is in lytse keuken*, *Der binne twa sliepkeamers*; furniture “stands”: *Yn ’e keuken stiet in grutte tafel*.', '**Your home**: *Ik wenje yn in appartemint / in hûs*.', '**Renting**: *Ik hier in appartemint*, *Hoefolle is de hier?*'],
    ex: [['Ik wenje yn in appartemint mei twa sliepkeamers.', 'I live in a flat with two bedrooms.'], ['Yn ’e keuken stiet in grutte tafel.', 'In the kitchen there is a big table.']],
    drills: [{ p: 'kitchen: ___', a: ['keuken'] }, { p: 'bedroom: ___', a: ['sliepkeamer'] }, { p: 'rent: ___', a: ['hier'] }] },
  { cat: 'clothes', title: 'Klean: clothes', can: ['Name everyday clothes', 'Say ik draach …, lûk … oan', 'Ask Mei ik dit passe?'],
    words: [['klean', 'clothes'], ['himd', 'shirt'], ['broek', 'trousers'], ['jurk', 'dress'], ['skuon', 'shoes'], ['jas', 'coat; jacket'], ['hoed', 'hat'], ['sokken', 'socks']],
    sum: 'drage (wear): ik draach in jas; oanlûke (put on, separable): lûk dyn jas oan; útlûke (take off); passe (try on): Mei ik dit passe?',
    body: ['**Wearing**: *Ik draach in jas*, *Sy draacht in jurk*.', '**Putting on / taking off** split: *Lûk dyn jas oan!*, *Lûk dyn skuon út*.', '**In the shop**: *Mei ik dit passe?*'],
    ex: [['Hjoed draach ik in jas, want it is kâld.', 'Today I’m wearing a coat because it’s cold.'], ['Mei ik dizze broek passe?', 'May I try on these trousers?']],
    drills: [{ p: 'I’m wearing a coat: Ik ___ in jas', a: ['draach'] }, { p: 'Put your coat on: Lûk dyn jas ___', a: ['oan'] }, { p: 'May I try this on?: Mei ik dit ___?', a: ['passe'] }] });

const lat = topics('lat', 19,
  { cat: 'home', title: 'Domus et insula: home', can: ['Name the rooms of a Roman house', 'Contrast domus and insula', 'Use est / sunt for “there is / are”'],
    words: [['insula', 'apartment block'], ['cubiculum', 'bedroom'], ['culina', 'kitchen'], ['atrium', 'atrium; hall'], ['triclinium', 'dining room'], ['sella', 'chair; seat'], ['fenestra', 'window'], ['pensio', 'rent; payment']],
    sum: 'est / sunt = there is / are (in culina magna mensa est); Romans lived in a domus (private house) or rented a flat in an insula (apartment block); habitare in + ablative.',
    body: ['**There is / are**: *In culina magna mensa est*, *In domo multa cubicula sunt*.', '**Roman homes**: the rich lived in a *domus* with *atrium* and *triclinium*; most city people rented flats in an *insula*.', '**Living**: *In insula habito* (*in* + ablative).'],
    ex: [['In insula habito, non in domo.', 'I live in an apartment block, not in a house.'], ['In culina magna mensa est.', 'In the kitchen there is a big table.']],
    drills: [{ p: 'bedroom: ___', a: ['cubiculum'] }, { p: 'kitchen: ___', a: ['culina'] }, { p: 'apartment block: ___', a: ['insula'] }] },
  { cat: 'clothes', title: 'Toga et tunica: clothes', can: ['Name Roman clothing', 'Say togam induo', 'Use induere and exuere'],
    words: [['vestis', 'clothing; garment'], ['tunica', 'tunic'], ['toga', 'toga'], ['stola', 'stola (married woman’s dress)'], ['calcei', 'shoes'], ['pallium', 'cloak'], ['induere', 'to put on', null, 'v'], ['exuere', 'to take off', null, 'v']],
    sum: 'induere (put on) + accusative: togam induo; exuere (take off): calceos exuo; gerere (wear): civis togam gerit.',
    body: ['**Roman clothes**: everyone wore a *tunica*; the *toga* marked a citizen; a married woman wore a *stola*.', '**Putting on / taking off**: *Tunicam induo*, *Calceos exuo*.', '**Wearing**: *gerere*: *Civis Romanus togam gerit*.'],
    ex: [['Civis Romanus togam gerit.', 'A Roman citizen wears a toga.'], ['Tunicam induo et calceos.', 'I put on my tunic and shoes.']],
    drills: [{ p: 'I put on a toga: togam ___', a: ['induo'] }, { p: 'I take off my shoes: calceos ___', a: ['exuo'] }, { p: 'tunic: ___', a: ['tunica'] }] });

const yi = topics('yi', 21,
  { cat: 'home', title: 'אין דער היים: home', can: ['Name rooms and furniture', 'Say עס איז דאָ …', 'Say איך דינג אַ דירה'],
    words: [['דירה', 'flat', 'dire'], ['צימער', 'room', 'tsimer'], ['קיך', 'kitchen', 'kikh'], ['שלאָפֿצימער', 'bedroom', 'shloftsimer'], ['בעט', 'bed', 'bet'], ['שטול', 'chair', 'shtul'], ['פֿענצטער', 'window', 'fentster'], ['דירה־געלט', 'rent', 'dire-gelt']],
    sum: 'עס איז דאָ = there is (אין קיך איז דאָ אַ גרויסער טיש); איך וווין אין אַ דירה מיט צוויי צימערן; איך דינג אַ דירה (I rent a flat).',
    body: ['**There is**: *עס איז דאָ אַ גרויסער טיש*; after a place the *עס* drops: *אין קיך איז דאָ …*', '**Your home**: *איך וווין אין אַ דירה*.', '**Renting**: *איך דינג אַ דירה*, *ווי פֿיל איז דאָס דירה־געלט?*'],
    ex: [['איך וווין אין אַ דירה מיט צוויי צימערן.', 'ikh voyn in a dire mit tsvey tsimern. — I live in a flat with two rooms.'], ['אין קיך איז דאָ אַ גרויסער טיש.', 'in kikh iz do a groyser tish. — In the kitchen there is a big table.']],
    drills: [{ p: 'there is: עס איז ___', a: ['דאָ', 'דא', 'do'] }, { p: 'kitchen: ___', a: ['קיך', 'kikh'] }, { p: 'room: ___', a: ['צימער', 'tsimer'] }] },
  { cat: 'clothes', title: 'קליידער: clothes', can: ['Name everyday clothes', 'Say איך טראָג …', 'Say טו אויס די שיך'],
    words: [['קליידער', 'clothes', 'kleyder'], ['העמד', 'shirt', 'hemd'], ['הויזן', 'trousers', 'hoyzn'], ['קלייד', 'dress', 'kleyd'], ['שיך', 'shoes', 'shikh'], ['מאַנטל', 'coat', 'mantl'], ['הוט', 'hat', 'hut'], ['זאָקן', 'socks', 'zokn']],
    sum: 'טראָגן (wear): איך טראָג אַ מאַנטל; אָנטאָן (put on): טו אָן דעם מאַנטל; אויסטאָן (take off): טו אויס די שיך.',
    body: ['**Wearing**: *איך טראָג אַ מאַנטל*, *זי טראָגט אַ קלייד*.', '**Putting on / taking off** split: *טו אָן דעם מאַנטל!*, *טו אויס די שיך!*', '**Hats** are “put on” too: *ער טוט אָן דעם הוט*.'],
    ex: [['הײַנט טראָג איך אַ מאַנטל, ווײַל עס איז קאַלט.', 'haynt trog ikh a mantl, vayl es iz kalt. — Today I’m wearing a coat because it’s cold.'], ['טו אויס די שיך!', 'tu oys di shikh! — Take off your shoes!']],
    drills: [{ p: 'I’m wearing a coat: איך ___ אַ מאַנטל', a: ['טראָג', 'טראג', 'trog'] }, { p: 'coat: ___', a: ['מאַנטל', 'מאנטל', 'mantl'] }, { p: 'Take off your shoes: טו ___ די שיך', a: ['אויס', 'oys'] }] });

const tg = topics('tg', 20,
  { cat: 'home', title: 'Дар хона: home', can: ['Name rooms and furniture', 'Say … ҳаст', 'Say квартираи дуҳуҷрагӣ'],
    words: [['квартира', 'flat', 'kvartira'], ['ҳуҷра', 'room', 'hujra'], ['ошхона', 'kitchen', 'oshkhona'], ['хонаи хоб', 'bedroom', 'khonai khob'], ['ҳаммом', 'bathroom', 'hammom'], ['кат', 'bed', 'kat'], ['курсӣ', 'chair', 'kursī'], ['тиреза', 'window', 'tireza'], ['иҷора', 'rent; lease', 'ijora']],
    sum: 'ҳаст = there is (дар ошхона мизи калон ҳаст); квартираи дуҳуҷрагӣ (two-room flat); иҷора гирифтан (to rent).',
    body: ['**There is / are**: *Дар ошхона мизи калон ҳаст*, *Дар квартира ду ҳуҷра ҳаст*.', '**Your home**: *Дар квартира зиндагӣ мекунам*.', '**Renting**: *Квартираро иҷора гирифтам*, *Иҷора чанд аст?*'],
    ex: [['Дар квартираи дуҳуҷрагӣ зиндагӣ мекунам.', 'Dar kvartirai duhujragī zindagī mekunam. — I live in a two-room flat.'], ['Дар ошхона мизи калон ҳаст.', 'Dar oshkhona mizi kalon hast. — There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['ҳаст', 'hast'] }, { p: 'kitchen: ___', a: ['ошхона', 'oshkhona'] }, { p: 'rent: ___', a: ['иҷора', 'ijora'] }] },
  { cat: 'clothes', title: 'Либос: clothes', can: ['Name everyday clothes', 'Say палто пӯшидам', 'Ask Метавонам пӯшида бинам?'],
    words: [['либос', 'clothes', 'libos'], ['курта', 'shirt; tunic', 'kurta'], ['шим', 'trousers', 'shim'], ['пойафзол', 'shoes', 'poyafzol'], ['палто', 'coat', 'palto'], ['тоқӣ', 'skullcap', 'toqī'], ['ҷӯроб', 'socks', 'jūrob'], ['андоза', 'size', 'andoza']],
    sum: 'пӯшидан (wear; put on): палто пӯшидам (I put on a coat); кашидан (take off): пойафзолро кашед; пӯшида дидан (try on): Метавонам пӯшида бинам?',
    body: ['**Putting on / wearing**: *Палто пӯшидам*, *Тоқӣ пӯшидааст* (he’s wearing a skullcap).', '**Taking off**: *Пойафзолро кашед*.', '**In the shop**: *Метавонам пӯшида бинам?* *Андозаи шумо чанд аст?*'],
    ex: [['Имрӯз хунук аст, бинобар ин палто пӯшидам.', 'Imrūz khunuk ast, binobar in palto pūshidam. — It’s cold today, so I put on a coat.'], ['Метавонам ин шимро пӯшида бинам?', 'Metavonam in shimro pūshida binam? — May I try on these trousers?']],
    drills: [{ p: 'I put on a coat: палто ___', a: ['пӯшидам', 'pūshidam', 'pushidam'] }, { p: 'size: ___', a: ['андоза', 'andoza'] }, { p: 'shoes: ___', a: ['пойафзол', 'poyafzol'] }] });

const kk = topics('kk', 20,
  { cat: 'home', title: 'Үйде: home', can: ['Name rooms and furniture', 'Say … бар', 'Name the киіз үй (yurt)'],
    words: [['пәтер', 'flat', 'päter'], ['бөлме', 'room', 'bölme'], ['ас үй', 'kitchen', 'as üi'], ['жатын бөлме', 'bedroom', 'jatyn bölme'], ['төсек', 'bed', 'tösek'], ['орындық', 'chair', 'oryndyq'], ['терезе', 'window', 'tereze'], ['киіз үй', 'yurt', 'kiiz üi']],
    sum: 'бар = there is (ас үйде үлкен үстел бар); екі бөлмелі пәтер (two-room flat); пәтер жалдаймын (I rent a flat); the traditional felt home is the киіз үй.',
    body: ['**There is / are**: *Ас үйде үлкен үстел бар*, *Пәтерде екі бөлме бар*.', '**Your home**: *Екі бөлмелі пәтерде тұрамын*.', '**Renting and tradition**: *Пәтер жалдаймын*; the *киіз үй* (felt yurt) is still set up for celebrations and in summer pastures.'],
    ex: [['Екі бөлмелі пәтерде тұрамын.', 'Eki bölmeli päterde tūramyn. — I live in a two-room flat.'], ['Ас үйде үлкен үстел бар.', 'As üide ülken üstel bar. — There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['бар', 'bar'] }, { p: 'flat: ___', a: ['пәтер', 'päter', 'pater'] }, { p: 'yurt: ___', a: ['киіз үй', 'kiiz üi', 'kiiz ui'] }] },
  { cat: 'clothes', title: 'Киім: clothes', can: ['Name everyday clothes', 'Say пальто кидім', 'Ask Киіп көруге бола ма?'],
    words: [['киім', 'clothes', 'kiim'], ['жейде', 'shirt', 'jeide'], ['шалбар', 'trousers', 'shalbar'], ['көйлек', 'dress', 'köilek'], ['аяқ киім', 'footwear; shoes', 'ayaq kiim'], ['күрте', 'jacket', 'kürte'], ['шұлық', 'socks', 'shūlyq'], ['өлшем', 'size', 'ölshem']],
    sum: 'кию (put on; wear): пальто кидім (I put on a coat); шешу (take off): аяқ киімді шешіңіз; киіп көру (try on): Киіп көруге бола ма?',
    body: ['**Putting on / wearing**: *Пальто кидім*, *Көйлек киген* (she’s wearing a dress).', '**Taking off**: *Аяқ киімді шешіңіз*.', '**In the shop**: *Киіп көруге бола ма?* *Өлшеміңіз қандай?*'],
    ex: [['Бүгін суық, сондықтан пальто кидім.', 'Bügin suyq, sondyqtan palto kidim. — It’s cold today, so I put on a coat.'], ['Мына шалбарды киіп көруге бола ма?', 'Myna shalbardy kiip köruge bola ma? — May I try on these trousers?']],
    drills: [{ p: 'I put on a coat: пальто ___', a: ['кидім', 'kidim'] }, { p: 'Take off your shoes: аяқ киімді ___', a: ['шешіңіз', 'sheshiñiz', 'sheshiniz'] }, { p: 'size: ___', a: ['өлшем', 'ölshem', 'olshem'] }] });

const ky = topics('ky', 19,
  { cat: 'home', title: 'Үйдө: home', can: ['Name rooms and furniture', 'Say … бар', 'Name the боз үй (yurt)'],
    words: [['батир', 'flat', 'batir'], ['бөлмө', 'room', 'bölmö'], ['ашкана', 'kitchen', 'ashkana'], ['керебет', 'bed', 'kerebet'], ['отургуч', 'chair', 'oturguch'], ['терезе', 'window', 'tereze'], ['ижара', 'rent; lease', 'ijara'], ['боз үй', 'yurt', 'boz üy']],
    sum: 'бар = there is (ашканада чоң стол бар); эки бөлмөлүү батир (two-room flat); батирди ижарага алам (I rent a flat); the traditional felt home is the боз үй.',
    body: ['**There is / are**: *Ашканада чоң стол бар*, *Батирде эки бөлмө бар*.', '**Your home**: *Эки бөлмөлүү батирде жашайм*.', '**Renting and tradition**: *Батирди ижарага алам*; the *боз үй* (felt yurt) is used on summer pastures (*жайлоо*).'],
    ex: [['Эки бөлмөлүү батирде жашайм.', 'Eki bölmölüü batirde jashaym. — I live in a two-room flat.'], ['Ашканада чоң стол бар.', 'Ashkanada chong stol bar. — There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['бар', 'bar'] }, { p: 'kitchen: ___', a: ['ашкана', 'ashkana'] }, { p: 'yurt: ___', a: ['боз үй', 'boz üy', 'boz uy'] }] },
  { cat: 'clothes', title: 'Кийим: clothes', can: ['Name everyday clothes', 'Say пальто кийдим', 'Name the калпак'],
    words: [['кийим', 'clothes', 'kiyim'], ['көйнөк', 'shirt; dress', 'köynök'], ['шым', 'trousers', 'shym'], ['бут кийим', 'footwear; shoes', 'but kiyim'], ['куртка', 'jacket', 'kurtka'], ['калпак', 'kalpak (Kyrgyz felt hat)', 'kalpak'], ['байпак', 'socks', 'baypak'], ['өлчөм', 'size', 'ölchöm']],
    sum: 'кийүү (put on; wear): пальто кийдим (I put on a coat); чечүү (take off): бут кийимди чечиңиз; кийип көрүү (try on): Кийип көрсөм болобу?',
    body: ['**Putting on / wearing**: *Пальто кийдим*, *Калпак кийген* (he’s wearing a kalpak).', '**Taking off**: *Бут кийимди чечиңиз*.', '**In the shop**: *Кийип көрсөм болобу?* *Өлчөмүңүз канча?*'],
    ex: [['Бүгүн суук, ошондуктан пальто кийдим.', 'Bügün suuk, oshonduktan palto kiydim. — It’s cold today, so I put on a coat.'], ['Калпак — кыргыздын улуттук баш кийими.', 'Kalpak — kyrgyzdyn uluttuk bash kiyimi. — The kalpak is the Kyrgyz national hat.']],
    drills: [{ p: 'I put on a coat: пальто ___', a: ['кийдим', 'kiydim'] }, { p: 'size: ___', a: ['өлчөм', 'ölchöm', 'olchom'] }, { p: 'Kyrgyz felt hat: ___', a: ['калпак', 'kalpak'] }] });

const tt = topics('tt', 19,
  { cat: 'home', title: 'Өйдә: home', can: ['Name rooms and furniture', 'Say … бар', 'Say ике бүлмәле фатир'],
    words: [['фатир', 'flat', 'fatir'], ['бүлмә', 'room', 'bülmä'], ['аш бүлмәсе', 'kitchen', 'aş bülmäse'], ['йокы бүлмәсе', 'bedroom', 'yoqı bülmäse'], ['карават', 'bed', 'karavat'], ['урындык', 'chair', 'urındıq'], ['тәрәзә', 'window', 'täräzä']],
    sum: 'бар = there is (аш бүлмәсендә зур өстәл бар); ике бүлмәле фатир (two-room flat).',
    body: ['**There is / are**: *Аш бүлмәсендә зур өстәл бар*, *Фатирда ике бүлмә бар*.', '**Rooms** are *бүлмә* + purpose: *аш бүлмәсе* (kitchen: “food room”), *йокы бүлмәсе* (bedroom: “sleep room”).', '**Your home**: *Мин ике бүлмәле фатирда яшим*.'],
    ex: [['Мин ике бүлмәле фатирда яшим.', 'Min ike bülmäle fatirda yäşim. — I live in a two-room flat.'], ['Аш бүлмәсендә зур өстәл бар.', 'Aş bülmäsendä zur östäl bar. — There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['бар', 'bar'] }, { p: 'flat: ___', a: ['фатир', 'fatir'] }, { p: 'room: ___', a: ['бүлмә', 'bülmä', 'bulma'] }] },
  { cat: 'clothes', title: 'Кием: clothes', can: ['Name everyday clothes', 'Say пальто кидем', 'Name the түбәтәй'],
    words: [['кием', 'clothes', 'kiyem'], ['күлмәк', 'shirt; dress', 'külmäk'], ['чалбар', 'trousers', 'çalbar'], ['аяк киеме', 'footwear; shoes', 'ayaq kiyeme'], ['түбәтәй', 'skullcap', 'tübätäy'], ['оек', 'socks; stocking', 'oyıq'], ['үлчәм', 'size', 'ülçäm']],
    sum: 'кию (put on; wear): пальто кидем (I put on a coat); салу (take off): аяк киемен сал; киеп карау (try on): Киеп карарга мөмкинме?',
    body: ['**Putting on / wearing**: *Пальто кидем*, *Түбәтәй кигән* (he’s wearing a skullcap).', '**Taking off**: *Аяк киемеңне сал*.', '**In the shop**: *Киеп карарга мөмкинме?* *Нинди үлчәм?*'],
    ex: [['Бүген салкын, шуңа күрә пальто кидем.', 'Bügen salqın, şuña kürä palto kidem. — It’s cold today, so I put on a coat.'], ['Киеп карарга мөмкинме?', 'Kiyep qararğa mömkinme? — May I try it on?']],
    drills: [{ p: 'I put on a coat: пальто ___', a: ['кидем', 'kidem'] }, { p: 'skullcap: ___', a: ['түбәтәй', 'tübätäy', 'tubatay'] }, { p: 'size: ___', a: ['үлчәм', 'ülçäm', 'ulcham'] }] });

const mn = topics('mn', 19,
  { cat: 'home', title: 'Гэртээ: home', can: ['Name rooms and furniture', 'Say … байна', 'Name the гэр (yurt)'],
    words: [['байр', 'flat; apartment', 'bair'], ['өрөө', 'room', 'öröö'], ['гал тогоо', 'kitchen', 'gal togoo'], ['унтлагын өрөө', 'bedroom', 'untlagyn öröö'], ['ор', 'bed', 'or'], ['сандал', 'chair', 'sandal'], ['цонх', 'window', 'tsonkh'], ['түрээс', 'rent', 'türees']],
    sum: 'байна = there is (гал тогоонд том ширээ байна); хоёр өрөө байр (two-room flat); түрээсийн байранд амьдардаг (I live in a rented flat); гэр = the traditional felt tent, also “home”.',
    body: ['**There is / are**: *Гал тогоонд том ширээ байна*, *Байранд хоёр өрөө байна*.', '**Your home**: *Би хоёр өрөө байранд амьдардаг*; many families live in a *гэр*, especially outside the city.', '**Renting**: *Түрээсийн байранд амьдардаг*, *Түрээс хэд вэ?*'],
    ex: [['Би хоёр өрөө байранд амьдардаг.', 'Bi khoyor öröö bairand amidardag. — I live in a two-room flat.'], ['Гал тогоонд том ширээ байна.', 'Gal togoond tom shiree baina. — There is a big table in the kitchen.']],
    drills: [{ p: 'room: ___', a: ['өрөө', 'öröö', 'oroo'] }, { p: 'rent: ___', a: ['түрээс', 'türees', 'turees'] }, { p: 'felt yurt: ___', a: ['гэр', 'ger'] }] },
  { cat: 'clothes', title: 'Хувцас: clothes', can: ['Name everyday clothes', 'Say дээл өмссөн', 'Ask Өмсөж үзэж болох уу?'],
    words: [['хувцас', 'clothes', 'khuvtsas'], ['цамц', 'shirt', 'tsamts'], ['өмд', 'trousers', 'ömd'], ['гутал', 'shoes; boots', 'gutal'], ['хүрэм', 'jacket', 'khürem'], ['дээл', 'deel (traditional robe)', 'deel'], ['малгай', 'hat', 'malgai'], ['оймс', 'socks', 'oims'], ['хэмжээ', 'size', 'khemjee']],
    sum: 'өмсөх (put on; wear — clothes and hats): дээл өмссөн; тайлах (take off): гутлаа тайл; өмсөж үзэх (try on): Өмсөж үзэж болох уу?',
    body: ['**Putting on / wearing**: *өмсөх* for clothes and hats: *Дээл өмссөн*, *Малгай өмсөөрэй*.', '**Taking off**: *тайлах*: *Гутлаа тайл*.', '**In the shop**: *Өмсөж үзэж болох уу?* *Ямар хэмжээтэй вэ?*'],
    ex: [['Өнөөдөр хүйтэн учраас дээл өмссөн.', 'Önöödör khüiten uchraas deel ömssön. — It’s cold today, so I put on a deel.'], ['Өмсөж үзэж болох уу?', 'Ömsöj üzej bolokh uu? — May I try it on?']],
    drills: [{ p: 'to put on: ___', a: ['өмсөх', 'ömsökh', 'omsokh'] }, { p: 'traditional robe: ___', a: ['дээл', 'deel'] }, { p: 'size: ___', a: ['хэмжээ', 'khemjee'] }] });

const ps = topics('ps', 19,
  { cat: 'home', title: 'کور: home', can: ['Name rooms and furniture', 'Say … شته', 'Say په کرایه اوسېږم'],
    words: [['کوټه', 'room', 'koṭa'], ['پخلنځی', 'kitchen', 'paxlandzay'], ['تشناب', 'bathroom', 'tašnāb'], ['کټ', 'bed', 'kaṭ'], ['څوکۍ', 'chair', 'tsawkəy'], ['کړکۍ', 'window', 'kaṛkəy'], ['کرایه', 'rent', 'kirāya']],
    sum: 'شته = there is (په پخلنځي کې لوی مېز شته); په کرایه اوسېږم (I live in rented accommodation).',
    body: ['**There is / are**: *په پخلنځي کې لوی مېز شته*, *په کور کې درې کوټې شته*.', '**Rooms**: *پخلنځی* (kitchen), *تشناب* (bathroom), *کوټه* (room).', '**Renting**: *په کرایه اوسېږم*, *کرایه څومره ده؟*'],
    ex: [['زه په کرایه اوسېږم.', 'zə pə kirāya osegəm. — I live in rented accommodation.'], ['په پخلنځي کې لوی مېز شته.', 'pə paxlandzi ke loy mez šta. — There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['شته', 'šta', 'shta'] }, { p: 'room: ___', a: ['کوټه', 'koṭa', 'kota'] }, { p: 'rent: ___', a: ['کرایه', 'kirāya', 'kiraya'] }] },
  { cat: 'clothes', title: 'جامې: clothes', can: ['Name everyday and traditional clothes', 'Say جاکټ اغوندم', 'Name the پرتوګ and کمیس'],
    words: [['جامې', 'clothes', 'jāme'], ['کمیس', 'long shirt', 'kamis'], ['پرتوګ', 'loose trousers', 'partug'], ['بوټان', 'shoes', 'buṭān'], ['جاکټ', 'jacket', 'jākaṭ'], ['خولۍ', 'cap', 'xwləy'], ['پټکی', 'turban', 'paṭkay']],
    sum: 'اغوستل (to wear; to put on): جاکټ اغوندم (I put on / wear a jacket); traditional dress is پرتوګ او کمیس (loose trousers and a long shirt).',
    body: ['**Wearing / putting on**: *اغوستل*: *جاکټ اغوندم*.', '**Traditional dress**: *پرتوګ او کمیس*, often with a *خولۍ* (cap) or *پټکی* (turban).', '**Shoes**: *بوټان* — take them off before entering a home.'],
    ex: [['زه جاکټ اغوندم.', 'zə jākaṭ ağundəm. — I put on a jacket.'], ['هغه پرتوګ او کمیس اغوندي.', 'hağa partug aw kamis ağundi. — He wears the traditional trousers and long shirt.']],
    drills: [{ p: 'clothes: ___', a: ['جامې', 'jāme', 'jame'] }, { p: 'cap: ___', a: ['خولۍ', 'xwləy', 'khwalai'] }, { p: 'jacket: ___', a: ['جاکټ', 'jākaṭ', 'jakat'] }] });

const ckb = topics('ckb', 19,
  { cat: 'home', title: 'لە ماڵەوە: home', can: ['Name rooms and furniture', 'Say … هەیە', 'Say بە کرێ دەژیم'],
    words: [['شوقە', 'flat', 'şuqe'], ['ژوور', 'room', 'jûr'], ['چێشتخانە', 'kitchen', 'çêştxane'], ['گەرماو', 'bathroom', 'germaw'], ['قەرەوێڵە', 'bed', 'qerewêĺe'], ['کورسی', 'chair', 'kursî'], ['پەنجەرە', 'window', 'pencere'], ['کرێ', 'rent', 'krê']],
    sum: 'هەیە = there is (لە چێشتخانەکە مێزێکی گەورە هەیە); شوقەیەکی دوو ژووری (a two-room flat); بە کرێ دەژیم (I rent).',
    body: ['**There is / are**: *لە چێشتخانەکە مێزێکی گەورە هەیە*.', '**Your home**: *لە شوقەیەکی دوو ژووریدا دەژیم*.', '**Renting**: *بە کرێ دەژیم*, *کرێکەی چەندە؟*'],
    ex: [['لە شوقەیەکی دوو ژووریدا دەژیم.', 'le şuqeyekî dû jûrîda dejîm. — I live in a two-room flat.'], ['لە چێشتخانەکە مێزێکی گەورە هەیە.', 'le çêştxaneke mêzêkî gewre heye. — There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['هەیە', 'heye'] }, { p: 'room: ___', a: ['ژوور', 'jûr', 'jur'] }, { p: 'rent: ___', a: ['کرێ', 'krê', 'kre'] }] },
  { cat: 'clothes', title: 'جل: clothes', can: ['Name everyday clothes', 'Say چاکەتم لەبەرکرد', 'Ask دەتوانم تاقی بکەمەوە؟'],
    words: [['جل', 'clothes', 'cil'], ['کراس', 'shirt', 'kras'], ['پانتۆڵ', 'trousers', 'pantoĺ'], ['پێڵاو', 'shoes', 'pêĺaw'], ['چاکەت', 'jacket', 'çaket'], ['کڵاو', 'hat; cap', 'kĺaw'], ['گۆرەوی', 'socks', 'gorewî'], ['قەبارە', 'size', 'qebare']],
    sum: 'لەبەرکردن (put on): چاکەتم لەبەرکرد; داکەندن (take off): پێڵاوەکانت داکەنە; تاقیکردنەوە (try on): دەتوانم تاقی بکەمەوە؟',
    body: ['**Putting on**: *چاکەتم لەبەرکرد* (I put on my jacket); Kurdish traditional dress is *جلی کوردی*.', '**Taking off**: *پێڵاوەکانت داکەنە*.', '**In the shop**: *دەتوانم تاقی بکەمەوە؟* *قەبارەکەت چەندە؟*'],
    ex: [['ئەمڕۆ ساردە، بۆیە چاکەتم لەبەرکرد.', 'emro sarde, boye çaketim leberkird. — It’s cold today, so I put on a jacket.'], ['دەتوانم ئەم پانتۆڵە تاقی بکەمەوە؟', 'detwanim em pantoĺe taqî bikemewe? — Can I try on these trousers?']],
    drills: [{ p: 'shoes: ___', a: ['پێڵاو', 'pêĺaw', 'pelaw'] }, { p: 'hat: ___', a: ['کڵاو', 'kĺaw', 'klaw'] }, { p: 'size: ___', a: ['قەبارە', 'qebare'] }] });

const kmr = topics('kmr', 19,
  { cat: 'home', title: 'Li malê: home', can: ['Name rooms and furniture', 'Say … heye', 'Say bi kirê dimînim'],
    words: [['xanî', 'house'], ['apartman', 'flat'], ['ode', 'room'], ['metbex', 'kitchen'], ['serşok', 'bathroom'], ['nivîn', 'bed; bedding'], ['kursî', 'chair'], ['pencere', 'window'], ['kirê', 'rent']],
    sum: 'heye = there is (di metbexê de maseyeke mezin heye); apartmaneke du odeyî (two-room flat); bi kirê dimînim (I rent).',
    body: ['**There is / are**: *Di metbexê de maseyeke mezin heye*, *Du ode hene*.', '**Your home**: *Ez di apartmaneke du odeyî de dimînim*.', '**Renting**: *Bi kirê dimînim*, *Kirê çiqas e?*'],
    ex: [['Ez di apartmaneke du odeyî de dimînim.', 'I live in a two-room flat.'], ['Di metbexê de maseyeke mezin heye.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['heye'] }, { p: 'kitchen: ___', a: ['metbex'] }, { p: 'rent: ___', a: ['kirê', 'kire'] }] },
  { cat: 'clothes', title: 'Cil: clothes', can: ['Name everyday clothes', 'Say min çakêt li xwe kir', 'Ask Ez dikarim biceribînim?'],
    words: [['cil', 'clothes'], ['kiras', 'shirt; dress'], ['pantol', 'trousers'], ['şekal', 'shoes'], ['çakêt', 'jacket'], ['kum', 'cap; hat'], ['gore', 'socks'], ['pîvan', 'size; measure']],
    sum: 'li xwe kirin (put on: “do on oneself”): çakêtê li xwe dikim; ji xwe kirin (take off): şekalan ji xwe bike; ceribandin (try on): Ez dikarim biceribînim?',
    body: ['**Putting on**: *li xwe kirin*: *Min çakêt li xwe kir* (I put on a jacket).', '**Taking off**: *Şekalan ji xwe bike*.', '**In the shop**: *Ez dikarim biceribînim?* *Pîvana te çi ye?*'],
    ex: [['Îro sar e, ji ber vê yekê min çakêt li xwe kir.', 'It’s cold today, so I put on a jacket.'], ['Ez dikarim vî pantolî biceribînim?', 'Can I try on these trousers?']],
    drills: [{ p: 'shoes: ___', a: ['şekal', 'sekal'] }, { p: 'cap: ___', a: ['kum'] }, { p: 'size: ___', a: ['pîvan', 'pivan'] }] });

const ht = topics('ht', 20,
  { cat: 'home', title: 'Lakay: home', can: ['Name rooms and furniture', 'Use gen for “there is”', 'Say m ap lwe yon apatman'],
    words: [['apatman', 'flat'], ['chanm', 'room; bedroom'], ['kizin', 'kitchen'], ['twalèt', 'toilet; bathroom'], ['sal', 'living room'], ['kabann', 'bed'], ['chèz', 'chair'], ['fenèt', 'window'], ['lwaye', 'rent']],
    sum: 'gen = there is / are (gen yon gwo tab nan kizin nan); m ap lwe yon apatman (I’m renting a flat); lwaye = rent.',
    body: ['**There is / are**: *gen*: *Gen yon gwo tab nan kizin nan*, *Gen de chanm*.', '**The definite article follows**: *kizin nan* (the kitchen), *chanm lan* (the room).', '**Renting**: *M ap lwe yon apatman*, *Konbyen lwaye a ye?*'],
    ex: [['M ap viv nan yon apatman ki gen de chanm.', 'I live in a flat that has two rooms.'], ['Gen yon gwo tab nan kizin nan.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'There is a table: ___ yon tab', a: ['gen', 'Gen'] }, { p: 'kitchen: ___', a: ['kizin'] }, { p: 'rent: ___', a: ['lwaye'] }] },
  { cat: 'clothes', title: 'Rad: clothes', can: ['Name everyday clothes', 'Say mete …, retire …', 'Ask Èske m ka eseye l?'],
    words: [['rad', 'clothes'], ['chemiz', 'shirt'], ['pantalon', 'trousers'], ['wòb', 'dress'], ['soulye', 'shoes'], ['jakèt', 'jacket'], ['chapo', 'hat'], ['chosèt', 'socks'], ['gwosè', 'size']],
    sum: 'mete (put on; wear): mete jakèt ou; retire (take off): retire soulye ou; eseye (try on): Èske m ka eseye l?',
    body: ['**Putting on / wearing**: *Mete jakèt ou!*, *Li mete yon wòb*.', '**Taking off**: *Retire soulye ou*.', '**In the shop**: *Èske m ka eseye l?* *Ki gwosè ou mete?*'],
    ex: [['Jodi a m mete yon jakèt paske li fè frèt.', 'Today I put on a jacket because it’s cold.'], ['Èske m ka eseye pantalon sa a?', 'Can I try on these trousers?']],
    drills: [{ p: 'Put on your jacket: ___ jakèt ou', a: ['mete', 'Mete'] }, { p: 'Take off your shoes: ___ soulye ou', a: ['retire', 'Retire'] }, { p: 'Can I try it on?: Èske m ka ___ l?', a: ['eseye'] }] });

const gu = topics('gu', 19,
  { cat: 'home', title: 'ઘર: home', can: ['Name rooms and furniture', 'Say … છે', 'Say ભાડાના ઘરમાં રહું છું'],
    words: [['ઓરડો', 'room', 'orḍo'], ['રસોડું', 'kitchen', 'rasoḍuṁ'], ['બાથરૂમ', 'bathroom', 'bāthrūm'], ['પલંગ', 'bed', 'palaṅg'], ['ખુરશી', 'chair', 'khurshī'], ['બારી', 'window', 'bārī'], ['ભાડું', 'rent', 'bhāḍuṁ']],
    sum: 'છે = there is (રસોડામાં મોટું ટેબલ છે); બે ઓરડાનું ઘર (two-room home); ભાડાના ઘરમાં રહું છું (I live in a rented house).',
    body: ['**There is / are**: *રસોડામાં મોટું ટેબલ છે*, *ઘરમાં ત્રણ ઓરડા છે*.', '**Rooms**: *રસોડું* (kitchen), *ઓરડો* (room), *બાથરૂમ*.', '**Renting**: *હું ભાડાના ઘરમાં રહું છું*, *ભાડું કેટલું છે?*'],
    ex: [['હું ભાડાના ઘરમાં રહું છું.', 'huṁ bhāḍānā gharmāṁ rahuṁ chuṁ. — I live in a rented house.'], ['રસોડામાં મોટું ટેબલ છે.', 'rasoḍāmāṁ moṭuṁ ṭebal che. — There is a big table in the kitchen.']],
    drills: [{ p: 'kitchen: ___', a: ['રસોડું', 'rasoḍuṁ', 'rasodu', 'rasodun'] }, { p: 'rent: ___', a: ['ભાડું', 'bhāḍuṁ', 'bhadu', 'bhadun'] }, { p: 'window: ___', a: ['બારી', 'bārī', 'bari'] }] },
  { cat: 'clothes', title: 'કપડાં: clothes', can: ['Name everyday clothes', 'Say મેં જેકેટ પહેર્યું છે', 'Ask પહેરી જોઉં?'],
    words: [['કપડાં', 'clothes', 'kapḍāṁ'], ['શર્ટ', 'shirt', 'sharṭ'], ['સાડી', 'sari', 'sāḍī'], ['બૂટ', 'shoes', 'būṭ'], ['ચંપલ', 'sandals', 'champal'], ['ટોપી', 'cap', 'ṭopī'], ['માપ', 'size; measurement', 'māp'], ['પહેરવું', 'to wear; to put on', 'paheravuṁ', 'v']],
    sum: 'પહેરવું (wear / put on): મેં જેકેટ પહેર્યું છે (I’ve put on a jacket); કાઢવું (take off): બૂટ કાઢો; પહેરી જોવું (try on): પહેરી જોઉં?',
    body: ['**Wearing / putting on**: *પહેરવું*: *મેં જેકેટ પહેર્યું છે*, *તેણે સાડી પહેરી છે*.', '**Taking off**: *બૂટ કાઢો* (please take off your shoes).', '**In the shop**: *પહેરી જોઉં?* *તમારું માપ શું છે?*'],
    ex: [['આજે ઠંડી છે, એટલે મેં જેકેટ પહેર્યું છે.', 'āje ṭhaṇḍī che, eṭle meṁ jekeṭ paheryuṁ che. — It’s cold today, so I’ve put on a jacket.'], ['આ શર્ટ પહેરી જોઉં?', 'ā sharṭ paherī jouṁ? — Can I try on this shirt?']],
    drills: [{ p: 'to wear: ___', a: ['પહેરવું', 'paheravuṁ', 'paheravu', 'paherva'] }, { p: 'Take off your shoes: બૂટ ___', a: ['કાઢો', 'kāḍho', 'kadho'] }, { p: 'size: ___', a: ['માપ', 'māp', 'map'] }] });

const pa = topics('pa', 21,
  { cat: 'home', title: 'ਘਰ: home', can: ['Name rooms and furniture', 'Say … ਹੈ', 'Say ਕਿਰਾਏ ਦੇ ਘਰ ਵਿੱਚ ਰਹਿੰਦਾ ਹਾਂ'],
    words: [['ਕਮਰਾ', 'room', 'kamrā'], ['ਰਸੋਈ', 'kitchen', 'rasoī'], ['ਗੁਸਲਖ਼ਾਨਾ', 'bathroom', 'gusalkhānā'], ['ਮੰਜਾ', 'bed (charpai)', 'mañjā'], ['ਕੁਰਸੀ', 'chair', 'kursī'], ['ਖਿੜਕੀ', 'window', 'khiṛkī'], ['ਕਿਰਾਇਆ', 'rent', 'kirāiā'], ['ਵਿਹੜਾ', 'courtyard', 'vehṛā']],
    sum: 'ਹੈ = there is (ਰਸੋਈ ਵਿੱਚ ਵੱਡਾ ਮੇਜ਼ ਹੈ); ਦੋ ਕਮਰਿਆਂ ਦਾ ਘਰ (two-room house); ਕਿਰਾਏ ਦੇ ਘਰ ਵਿੱਚ ਰਹਿੰਦਾ ਹਾਂ (I live in a rented house).',
    body: ['**There is / are**: *ਰਸੋਈ ਵਿੱਚ ਵੱਡਾ ਮੇਜ਼ ਹੈ*, *ਘਰ ਵਿੱਚ ਤਿੰਨ ਕਮਰੇ ਹਨ*.', '**Village homes** often have a *ਵਿਹੜਾ* (courtyard) and a *ਮੰਜਾ* (woven bed).', '**Renting**: *ਕਿਰਾਏ ਦੇ ਘਰ ਵਿੱਚ ਰਹਿੰਦਾ ਹਾਂ*, *ਕਿਰਾਇਆ ਕਿੰਨਾ ਹੈ?*'],
    ex: [['ਮੈਂ ਕਿਰਾਏ ਦੇ ਘਰ ਵਿੱਚ ਰਹਿੰਦਾ ਹਾਂ।', 'maĩ kirāe de ghar vicc rahindā hā̃. — I live in a rented house.'], ['ਰਸੋਈ ਵਿੱਚ ਵੱਡਾ ਮੇਜ਼ ਹੈ।', 'rasoī vicc vaḍḍā mez hai. — There is a big table in the kitchen.']],
    drills: [{ p: 'room: ___', a: ['ਕਮਰਾ', 'kamrā', 'kamra'] }, { p: 'kitchen: ___', a: ['ਰਸੋਈ', 'rasoī', 'rasoi'] }, { p: 'rent: ___', a: ['ਕਿਰਾਇਆ', 'kirāiā', 'kiraya', 'kiraia'] }] },
  { cat: 'clothes', title: 'ਕੱਪੜੇ: clothes', can: ['Name everyday clothes', 'Say ਮੈਂ ਜੈਕਟ ਪਾਈ ਹੈ', 'Say ਪੱਗ ਬੰਨ੍ਹਣਾ'],
    words: [['ਕੱਪੜੇ', 'clothes', 'kappaṛe'], ['ਕਮੀਜ਼', 'shirt; kameez', 'kamīz'], ['ਸਲਵਾਰ', 'salwar (loose trousers)', 'salvār'], ['ਜੁੱਤੀ', 'jutti (embroidered shoes)', 'juttī'], ['ਪੱਗ', 'turban', 'pagg'], ['ਜੁਰਾਬਾਂ', 'socks', 'jurābā̃'], ['ਨਾਪ', 'size; measurement', 'nāp'], ['ਪਾਉਣਾ', 'to put on; to wear', 'pāuṇā', 'v']],
    sum: 'ਪਾਉਣਾ (put on / wear): ਮੈਂ ਜੈਕਟ ਪਾਈ ਹੈ; ਲਾਹੁਣਾ (take off): ਜੁੱਤੀ ਲਾਹੋ; a turban is tied: ਪੱਗ ਬੰਨ੍ਹਣਾ.',
    body: ['**Putting on / wearing**: *ਪਾਉਣਾ*: *ਮੈਂ ਜੈਕਟ ਪਾਈ ਹੈ*, *ਉਸ ਨੇ ਸਲਵਾਰ ਕਮੀਜ਼ ਪਾਈ ਹੈ*.', '**Taking off**: *ਲਾਹੁਣਾ*: *ਜੁੱਤੀ ਲਾਹੋ*.', '**The turban** is tied, not put on: *ਪੱਗ ਬੰਨ੍ਹਣਾ*.'],
    ex: [['ਅੱਜ ਠੰਢ ਹੈ, ਇਸ ਲਈ ਮੈਂ ਜੈਕਟ ਪਾਈ ਹੈ।', 'ajj ṭhaṇḍh hai, is laī maĩ jaikaṭ pāī hai. — It’s cold today, so I’ve put on a jacket.'], ['ਉਹ ਹਰ ਰੋਜ਼ ਪੱਗ ਬੰਨ੍ਹਦਾ ਹੈ।', 'uh har roz pagg bannhdā hai. — He ties a turban every day.']],
    drills: [{ p: 'to put on: ___', a: ['ਪਾਉਣਾ', 'pāuṇā', 'pauna'] }, { p: 'turban: ___', a: ['ਪੱਗ', 'pagg', 'pag'] }, { p: 'Take off your shoes: ਜੁੱਤੀ ___', a: ['ਲਾਹੋ', 'lāho', 'laho'] }] });

const ml = topics('ml', 19,
  { cat: 'home', title: 'വീട്: home', can: ['Name rooms and furniture', 'Say … ഉണ്ട്', 'Say വാടകവീട്ടിൽ താമസിക്കുന്നു'],
    words: [['മുറി', 'room', 'muṟi'], ['അടുക്കള', 'kitchen', 'aṭukkaḷa'], ['കിടപ്പുമുറി', 'bedroom', 'kiṭappumuṟi'], ['കുളിമുറി', 'bathroom', 'kuḷimuṟi'], ['കട്ടിൽ', 'bed', 'kaṭṭil'], ['കസേര', 'chair', 'kasēra'], ['ജനൽ', 'window', 'janal'], ['വാടക', 'rent', 'vāṭaka']],
    sum: 'ഉണ്ട് = there is (അടുക്കളയിൽ ഒരു വലിയ മേശയുണ്ട്); രണ്ടു മുറിയുള്ള വീട് (two-room house); വാടകവീട്ടിൽ താമസിക്കുന്നു (I live in a rented house).',
    body: ['**There is / are**: *അടുക്കളയിൽ ഒരു വലിയ മേശയുണ്ട്*, *വീട്ടിൽ മൂന്നു മുറികളുണ്ട്*.', '**Rooms** end in *-മുറി*: *കിടപ്പുമുറി* (bedroom), *കുളിമുറി* (bathroom).', '**Renting**: *വാടകവീട്ടിൽ താമസിക്കുന്നു*, *വാടക എത്രയാണ്?*'],
    ex: [['ഞാൻ വാടകവീട്ടിൽ താമസിക്കുന്നു.', 'ñān vāṭakavīṭṭil tāmasikkunnu. — I live in a rented house.'], ['അടുക്കളയിൽ ഒരു വലിയ മേശയുണ്ട്.', 'aṭukkaḷayil oru valiya mēśayuṇṭ. — There is a big table in the kitchen.']],
    drills: [{ p: 'room: ___', a: ['മുറി', 'muṟi', 'muri'] }, { p: 'kitchen: ___', a: ['അടുക്കള', 'aṭukkaḷa', 'adukkala'] }, { p: 'rent: ___', a: ['വാടക', 'vāṭaka', 'vadaka'] }] },
  { cat: 'clothes', title: 'വസ്ത്രം: clothes', can: ['Name everyday and Kerala clothes', 'Say മുണ്ട് ഉടുക്കുക', 'Ask ഇട്ടുനോക്കട്ടെ?'],
    words: [['വസ്ത്രം', 'clothes; garment', 'vastraṁ'], ['ഷർട്ട്', 'shirt', 'ṣarṭṭ'], ['മുണ്ട്', 'mundu (wraparound)', 'muṇṭ'], ['സാരി', 'sari', 'sāri'], ['ചെരുപ്പ്', 'sandals', 'cerupp'], ['തൊപ്പി', 'cap', 'toppi'], ['അളവ്', 'size; measurement', 'aḷav']],
    sum: 'ഇടുക (put on: shirts, sandals), ഉടുക്കുക (wear a wrap: mundu, sari); അഴിക്കുക (take off): ചെരുപ്പ് അഴിക്കൂ; ഇട്ടുനോക്കുക (try on).',
    body: ['**Two “wear” verbs**: *ഷർട്ട് ഇടുക* (put on a shirt), *മുണ്ട് / സാരി ഉടുക്കുക* (wrap on a mundu or sari).', '**Taking off**: *ചെരുപ്പ് അഴിക്കൂ*.', '**In the shop**: *ഇട്ടുനോക്കട്ടെ?* (shall I try it on?), *അളവ് എത്രയാണ്?*'],
    ex: [['അവൻ മുണ്ട് ഉടുത്തിരിക്കുന്നു.', 'avan muṇṭ uṭuttirikkunnu. — He is wearing a mundu.'], ['ഈ ഷർട്ട് ഇട്ടുനോക്കട്ടെ?', 'ī ṣarṭṭ iṭṭunōkkaṭṭe? — Shall I try on this shirt?']],
    drills: [{ p: 'mundu: ___', a: ['മുണ്ട്', 'muṇṭ', 'mundu', 'mund'] }, { p: 'size: ___', a: ['അളവ്', 'aḷav', 'alavu', 'alav'] }, { p: 'cap: ___', a: ['തൊപ്പി', 'toppi', 'thoppi'] }] });

const kn = topics('kn', 19,
  { cat: 'home', title: 'ಮನೆ: home', can: ['Name rooms and furniture', 'Say … ಇದೆ', 'Say ಬಾಡಿಗೆ ಮನೆಯಲ್ಲಿ ಇದ್ದೇನೆ'],
    words: [['ಕೋಣೆ', 'room', 'kōṇe'], ['ಅಡುಗೆಮನೆ', 'kitchen', 'aḍugemane'], ['ಮಲಗುವ ಕೋಣೆ', 'bedroom', 'malaguva kōṇe'], ['ಸ್ನಾನದ ಮನೆ', 'bathroom', 'snānada mane'], ['ಮಂಚ', 'bed', 'man̄ca'], ['ಕುರ್ಚಿ', 'chair', 'kurci'], ['ಕಿಟಕಿ', 'window', 'kiṭaki'], ['ಬಾಡಿಗೆ', 'rent', 'bāḍige']],
    sum: 'ಇದೆ = there is (ಅಡುಗೆಮನೆಯಲ್ಲಿ ದೊಡ್ಡ ಮೇಜು ಇದೆ); ಎರಡು ಕೋಣೆಯ ಮನೆ (two-room house); ಬಾಡಿಗೆ ಮನೆಯಲ್ಲಿ ಇದ್ದೇನೆ (I live in a rented house).',
    body: ['**There is / are**: *ಅಡುಗೆಮನೆಯಲ್ಲಿ ದೊಡ್ಡ ಮೇಜು ಇದೆ*, *ಮನೆಯಲ್ಲಿ ಮೂರು ಕೋಣೆಗಳಿವೆ*.', '**Rooms**: *ಅಡುಗೆಮನೆ* (cooking-house: kitchen), *ಮಲಗುವ ಕೋಣೆ* (sleeping room).', '**Renting**: *ಬಾಡಿಗೆ ಮನೆಯಲ್ಲಿ ಇದ್ದೇನೆ*, *ಬಾಡಿಗೆ ಎಷ್ಟು?*'],
    ex: [['ನಾನು ಬಾಡಿಗೆ ಮನೆಯಲ್ಲಿ ಇದ್ದೇನೆ.', 'nānu bāḍige maneyalli iddēne. — I live in a rented house.'], ['ಅಡುಗೆಮನೆಯಲ್ಲಿ ದೊಡ್ಡ ಮೇಜು ಇದೆ.', 'aḍugemaneyalli doḍḍa mēju ide. — There is a big table in the kitchen.']],
    drills: [{ p: 'room: ___', a: ['ಕೋಣೆ', 'kōṇe', 'kone'] }, { p: 'rent: ___', a: ['ಬಾಡಿಗೆ', 'bāḍige', 'badige'] }, { p: 'kitchen: ___', a: ['ಅಡುಗೆಮನೆ', 'aḍugemane', 'adugemane'] }] },
  { cat: 'clothes', title: 'ಬಟ್ಟೆ: clothes', can: ['Name everyday clothes', 'Say ಜಾಕೆಟ್ ಹಾಕಿದ್ದೇನೆ', 'Ask ಹಾಕಿ ನೋಡಬಹುದಾ?'],
    words: [['ಬಟ್ಟೆ', 'clothes; cloth', 'baṭṭe'], ['ಅಂಗಿ', 'shirt', 'aṅgi'], ['ಸೀರೆ', 'sari', 'sīre'], ['ಚಪ್ಪಲಿ', 'sandals', 'cappali'], ['ಟೋಪಿ', 'cap', 'ṭōpi'], ['ಅಳತೆ', 'size; measurement', 'aḷate']],
    sum: 'ಹಾಕು (put on; wear): ಜಾಕೆಟ್ ಹಾಕಿದ್ದೇನೆ; ಉಡು (wear a sari): ಸೀರೆ ಉಟ್ಟಿದ್ದಾಳೆ; ಬಿಚ್ಚು (take off): ಚಪ್ಪಲಿ ಬಿಚ್ಚಿ; ಹಾಕಿ ನೋಡು (try on).',
    body: ['**Two “wear” verbs**: *ಹಾಕು* for most clothes (*ಅಂಗಿ ಹಾಕು*), *ಉಡು* for a sari (*ಸೀರೆ ಉಟ್ಟಿದ್ದಾಳೆ*).', '**Taking off**: *ಚಪ್ಪಲಿ ಬಿಚ್ಚಿ*.', '**In the shop**: *ಹಾಕಿ ನೋಡಬಹುದಾ?* *ನಿಮ್ಮ ಅಳತೆ ಎಷ್ಟು?*'],
    ex: [['ಇವತ್ತು ಚಳಿ, ಅದಕ್ಕೆ ಜಾಕೆಟ್ ಹಾಕಿದ್ದೇನೆ.', 'ivattu caḷi, adakke jākeṭ hākiddēne. — It’s cold today, so I’m wearing a jacket.'], ['ಈ ಅಂಗಿ ಹಾಕಿ ನೋಡಬಹುದಾ?', 'ī aṅgi hāki nōḍabahudā? — Can I try on this shirt?']],
    drills: [{ p: 'shirt: ___', a: ['ಅಂಗಿ', 'aṅgi', 'angi'] }, { p: 'Take off your sandals: ಚಪ್ಪಲಿ ___', a: ['ಬಿಚ್ಚಿ', 'bicci', 'bichchi', 'bichi'] }, { p: 'size: ___', a: ['ಅಳತೆ', 'aḷate', 'alate'] }] });

export const EXT_TOPICS_11 = { mt, lb, fy, lat, yi, tg, kk, ky, tt, mn, ps, ckb, kmr, ht, gu, pa, ml, kn };
