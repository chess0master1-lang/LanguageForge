// “Home” units for twenty-one European courses: house and flat, rooms and furniture, “there is”, renting.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function home(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Describe where you live: the rooms, the furniture and the rent.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', 'home', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-home`, u: n, level: 'A2', title: 'Describing your home: there is, rooms, renting', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills, ...(s.mistakes ? { mistakes: s.mistakes } : {}) }],
    dialogues: [],
  };
}

const ro = home('ro', 22, { title: 'Acasă: home', can: ['Name rooms and furniture', 'Say locuiesc într-un apartament cu două camere', 'Use este / sunt for “there is / are”'],
  words: [['apartament', 'flat; apartment'], ['cameră', 'room'], ['bucătărie', 'kitchen'], ['baie', 'bathroom'], ['dormitor', 'bedroom'], ['sufragerie', 'living room'], ['pat', 'bed'], ['fereastră', 'window'], ['chirie', 'rent']],
  sum: 'este / sunt = there is / are (În bucătărie este o masă); locuiesc într-un apartament cu două camere; stau cu chirie (I rent).',
  body: ['**There is / are**: *este* / *sunt*: *În apartament este o bucătărie mică*, *În cameră sunt două paturi*.', '**Your home**: *Locuiesc într-un apartament cu două camere / într-o casă*.', '**Renting**: *Stau cu chirie*, *Cât e chiria?* (how much is the rent?)'],
  ex: [['Locuiesc într-un apartament cu două camere.', 'I live in a two-room flat.'], ['În bucătărie este o masă mare.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'kitchen: ___', a: ['bucătărie', 'bucatarie'] }, { p: 'I live in a flat: Locuiesc într-un ___', a: ['apartament'] }, { p: 'rent: ___', a: ['chirie'] }] });

const ca = home('ca', 23, { title: 'A casa: home', can: ['Name rooms and furniture', 'Say visc en un pis de dues habitacions', 'Use hi ha for “there is / are”'],
  words: [['el pis', 'flat; apartment'], ['l’habitació', 'room; bedroom'], ['la cuina', 'kitchen'], ['el bany', 'bathroom'], ['el menjador', 'dining room'], ['la sala d’estar', 'living room'], ['el llit', 'bed'], ['la cadira', 'chair'], ['la finestra', 'window'], ['el lloguer', 'rent']],
  sum: 'hi ha = there is / are (hi ha una cuina petita); visc en un pis de dues habitacions; viure de lloguer (to rent).',
  body: ['**There is / are**: *hi ha* for both: *Hi ha una cuina petita*, *Hi ha dues habitacions*.', '**Your home**: *Visc en un pis / en una casa*; *un pis de dues habitacions* (a two-bedroom flat).', '**Renting**: *Visc de lloguer*, *Quant és el lloguer?*'],
  ex: [['Visc en un pis amb dues habitacions.', 'I live in a flat with two bedrooms.'], ['A la cuina hi ha una taula gran.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'There is a kitchen: ___ una cuina', a: ['hi ha', 'Hi ha'] }, { p: 'flat: el ___', a: ['pis'] }, { p: 'rent: el ___', a: ['lloguer'] }] });

const gl = home('gl', 21, { title: 'Na casa: home', can: ['Name rooms and furniture', 'Say vivo nun piso de dous cuartos', 'Use hai for “there is / are”'],
  words: [['o piso', 'flat; apartment'], ['o cuarto', 'room'], ['a cociña', 'kitchen'], ['o baño', 'bathroom'], ['o dormitorio', 'bedroom'], ['a sala de estar', 'living room'], ['a cama', 'bed'], ['a cadeira', 'chair'], ['a xanela', 'window'], ['o aluguer', 'rent']],
  sum: 'hai = there is / are (hai unha cociña pequena); vivo nun piso de dous cuartos; vivir de aluguer (to rent).',
  body: ['**There is / are**: *hai* for both: *Hai unha cociña pequena*, *Hai dous cuartos*.', '**Your home**: *Vivo nun piso / nunha casa*.', '**Renting**: *Vivo de aluguer*, *Canto é o aluguer?*'],
  ex: [['Vivo nun piso con dous cuartos.', 'I live in a flat with two rooms.'], ['Na cociña hai unha mesa grande.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'There is a kitchen: ___ unha cociña', a: ['hai', 'Hai'] }, { p: 'window: a ___', a: ['xanela'] }, { p: 'rent: o ___', a: ['aluguer'] }] });

const sk = home('sk', 23, { title: 'Doma: home', can: ['Name rooms and furniture', 'Say bývam v dvojizbovom byte', 'Use je / sú for “there is / are”'],
  words: [['byt', 'flat; apartment'], ['izba', 'room'], ['kuchyňa', 'kitchen'], ['kúpeľňa', 'bathroom'], ['spálňa', 'bedroom'], ['obývačka', 'living room'], ['posteľ', 'bed'], ['stolička', 'chair'], ['okno', 'window'], ['nájom', 'rent']],
  sum: 'je / sú = there is / are (v byte je malá kuchyňa); bývať v + locative (bývam v byte); dvojizbový byt (two-room flat); platiť nájom (pay rent).',
  body: ['**There is / are**: *V byte je malá kuchyňa*, *V izbe sú dve postele*.', '**Your home**: *Bývam v byte / v dome*; *dvojizbový byt* (a two-room flat).', '**Renting**: *Bývam v podnájme* (I rent), *Koľko je nájom?*'],
  ex: [['Bývam v dvojizbovom byte.', 'I live in a two-room flat.'], ['V kuchyni je veľký stôl.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'kitchen: ___', a: ['kuchyňa', 'kuchyna'] }, { p: 'I live in a flat: ___ v byte', a: ['bývam', 'byvam', 'Bývam'] }, { p: 'rent: ___', a: ['nájom', 'najom'] }] });

const hr = home('hr', 23, { title: 'Kod kuće: home', can: ['Name rooms and furniture', 'Say živim u dvosobnom stanu', 'Use je / su for “there is / are”'],
  words: [['stan', 'flat; apartment'], ['soba', 'room'], ['kuhinja', 'kitchen'], ['kupaonica', 'bathroom'], ['spavaća soba', 'bedroom'], ['dnevni boravak', 'living room'], ['krevet', 'bed'], ['stolica', 'chair'], ['prozor', 'window'], ['najam', 'rent; renting']],
  sum: 'je / su = there is / are (u stanu je mala kuhinja); živim u stanu (locative); dvosoban stan (two-room flat); stanujem u najmu (I rent).',
  body: ['**There is / are**: *U stanu je mala kuhinja*, *U sobi su dva kreveta*.', '**Your home**: *Živim u stanu / u kući*; *dvosoban stan* (a two-room flat).', '**Renting**: *Stanujem u najmu*, *Koliko je najam?*'],
  ex: [['Živim u dvosobnom stanu.', 'I live in a two-room flat.'], ['U kuhinji je veliki stol.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'flat: ___', a: ['stan'] }, { p: 'bathroom: ___', a: ['kupaonica'] }, { p: 'bed: ___', a: ['krevet'] }] });

const sr = home('sr', 23, { title: 'Kod kuće: home', can: ['Name rooms and furniture', 'Say živim u dvosobnom stanu', 'Use je / su for “there is / are”'],
  words: [['stan', 'flat; apartment'], ['soba', 'room'], ['kuhinja', 'kitchen'], ['kupatilo', 'bathroom'], ['spavaća soba', 'bedroom'], ['dnevna soba', 'living room'], ['krevet', 'bed'], ['stolica', 'chair'], ['prozor', 'window'], ['kirija', 'rent']],
  sum: 'je / su = there is / are (u stanu je mala kuhinja); živim u stanu (locative); dvosoban stan (two-room flat); plaćam kiriju (I pay rent).',
  body: ['**There is / are**: *U stanu je mala kuhinja*, *U sobi su dva kreveta*.', '**Your home**: *Živim u stanu / u kući*; *dvosoban stan* (a two-room flat).', '**Renting**: *Živim pod kirijom*, *Kolika je kirija?*'],
  ex: [['Živim u dvosobnom stanu.', 'I live in a two-room flat.'], ['U kuhinji je veliki sto.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'flat: ___', a: ['stan'] }, { p: 'bathroom: ___', a: ['kupatilo'] }, { p: 'rent: ___', a: ['kirija'] }] });

const sl = home('sl', 22, { title: 'Doma: home', can: ['Name rooms and furniture', 'Say živim v dvosobnem stanovanju', 'Use je / so for “there is / are”'],
  words: [['stanovanje', 'flat; apartment'], ['soba', 'room'], ['kuhinja', 'kitchen'], ['kopalnica', 'bathroom'], ['spalnica', 'bedroom'], ['dnevna soba', 'living room'], ['postelja', 'bed'], ['stol', 'chair'], ['okno', 'window'], ['najemnina', 'rent']],
  sum: 'je / so = there is / are (v stanovanju je majhna kuhinja); živim v + locative (v stanovanju); dvosobno stanovanje (two-room flat); careful: stol = chair, miza = table.',
  body: ['**There is / are**: *V stanovanju je majhna kuhinja*, *V sobi sta dve postelji* (dual!).', '**Your home**: *Živim v stanovanju / v hiši*; *dvosobno stanovanje*.', '**False friend**: Slovene *stol* is a **chair**; a table is *miza*. Rent: *Koliko je najemnina?*'],
  ex: [['Živim v dvosobnem stanovanju.', 'I live in a two-room flat.'], ['V kuhinji je velika miza.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'flat: ___', a: ['stanovanje'] }, { p: 'chair: ___', a: ['stol'] }, { p: 'rent: ___', a: ['najemnina'] }] });

const bg = home('bg', 23, { title: 'Вкъщи: home', can: ['Name rooms and furniture', 'Say живея в двустаен апартамент', 'Use има for “there is / are”'],
  words: [['апартамент', 'flat; apartment', 'apartament'], ['стая', 'room', 'staya'], ['кухня', 'kitchen', 'kuhnya'], ['баня', 'bathroom', 'banya'], ['спалня', 'bedroom', 'spalnya'], ['хол', 'living room', 'hol'], ['легло', 'bed', 'leglo'], ['прозорец', 'window', 'prozorets'], ['наем', 'rent', 'naem']],
  sum: 'има = there is / are (в кухнята има маса); живея в двустаен апартамент (a two-room flat); живея под наем (I rent).',
  body: ['**There is / are**: *има* for both: *В апартамента има малка кухня*, *В стаята има две легла*.', '**Your home**: *Живея в апартамент / в къща*; *двустаен апартамент* (a two-room flat).', '**Renting**: *Живея под наем*, *Колко е наемът?*'],
  ex: [['Живея в двустаен апартамент.', 'Zhiveya v dvustaen apartament. — I live in a two-room flat.'], ['В кухнята има голяма маса.', 'V kuhnyata ima golyama masa. — In the kitchen there is a big table.']],
  drills: [{ p: 'There is a big table: ___ голяма маса', a: ['има', 'ima'] }, { p: 'bed: ___', a: ['легло', 'leglo'] }, { p: 'I rent: живея под ___', a: ['наем', 'naem'] }] });

const et = home('et', 23, { title: 'Kodus: home', can: ['Name rooms and furniture', 'Say ma elan kahetoalises korteris', 'Use on for “there is / are”'],
  words: [['korter', 'flat; apartment'], ['tuba', 'room'], ['köök', 'kitchen'], ['vannituba', 'bathroom'], ['magamistuba', 'bedroom'], ['elutuba', 'living room'], ['voodi', 'bed'], ['tool', 'chair'], ['aken', 'window'], ['üür', 'rent']],
  sum: 'place (inessive) + on = there is (korteris on väike köök); ma elan kahetoalises korteris (two-room flat); üürima (to rent).',
  body: ['**There is / are**: place in the inessive + *on*: *Korteris on väike köök*, *Toas on kaks voodit*.', '**Your home**: *Ma elan korteris / majas*; *kahetoaline korter* (a two-room flat).', '**Renting**: *Ma üürin korterit*, *Kui suur on üür?*'],
  ex: [['Ma elan kahetoalises korteris.', 'I live in a two-room flat.'], ['Köögis on suur laud.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'kitchen: ___', a: ['köök', 'kook'] }, { p: 'flat: ___', a: ['korter'] }, { p: 'rent: ___', a: ['üür', 'uur'] }] });

const lv = home('lv', 22, { title: 'Mājās: home', can: ['Name rooms and furniture', 'Say es dzīvoju divistabu dzīvoklī', 'Use ir for “there is / are”'],
  words: [['dzīvoklis', 'flat; apartment'], ['istaba', 'room'], ['virtuve', 'kitchen'], ['vannas istaba', 'bathroom'], ['guļamistaba', 'bedroom'], ['viesistaba', 'living room'], ['gulta', 'bed'], ['krēsls', 'chair'], ['logs', 'window'], ['īre', 'rent']],
  sum: 'place (locative) + ir = there is (dzīvoklī ir maza virtuve); es dzīvoju divistabu dzīvoklī (two-room flat); īrēt (to rent).',
  body: ['**There is / are**: place in the locative + *ir*: *Dzīvoklī ir maza virtuve*, *Istabā ir divas gultas*.', '**Your home**: *Es dzīvoju dzīvoklī / mājā*; *divistabu dzīvoklis* (a two-room flat).', '**Renting**: *Es īrēju dzīvokli*, *Cik maksā īre?*'],
  ex: [['Es dzīvoju divistabu dzīvoklī.', 'I live in a two-room flat.'], ['Virtuvē ir liels galds.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'flat: ___', a: ['dzīvoklis', 'dzivoklis'] }, { p: 'kitchen: ___', a: ['virtuve'] }, { p: 'rent: ___', a: ['īre', 'ire'] }] });

const lt = home('lt', 23, { title: 'Namie: home', can: ['Name rooms and furniture', 'Say gyvenu dviejų kambarių bute', 'Use yra for “there is / are”'],
  words: [['butas', 'flat; apartment'], ['kambarys', 'room'], ['virtuvė', 'kitchen'], ['vonios kambarys', 'bathroom'], ['miegamasis', 'bedroom'], ['svetainė', 'living room'], ['lova', 'bed'], ['kėdė', 'chair'], ['langas', 'window'], ['nuoma', 'rent; renting']],
  sum: 'place (locative) + yra = there is (bute yra maža virtuvė); gyvenu dviejų kambarių bute (two-room flat); nuomotis (to rent).',
  body: ['**There is / are**: place in the locative + *yra*: *Bute yra maža virtuvė*, *Kambaryje yra dvi lovos*.', '**Your home**: *Gyvenu bute / name*; *dviejų kambarių butas* (a two-room flat).', '**Renting**: *Nuomojuosi butą*, *Kiek kainuoja nuoma?*'],
  ex: [['Gyvenu dviejų kambarių bute.', 'I live in a two-room flat.'], ['Virtuvėje yra didelis stalas.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'flat: ___', a: ['butas'] }, { p: 'There is a small kitchen: Bute ___ maža virtuvė', a: ['yra'] }, { p: 'bed: ___', a: ['lova'] }] });

const fi = home('fi', 22, { title: 'Kotona: home', can: ['Name rooms and furniture', 'Say asun kaksiossa', 'Use on for “there is / are”'],
  words: [['asunto', 'flat; apartment'], ['huone', 'room'], ['keittiö', 'kitchen'], ['kylpyhuone', 'bathroom'], ['makuuhuone', 'bedroom'], ['olohuone', 'living room'], ['sänky', 'bed'], ['tuoli', 'chair'], ['ikkuna', 'window'], ['vuokra', 'rent'], ['kaksio', 'two-room flat']],
  sum: 'place (inessive) + on = there is (asunnossa on pieni keittiö); flats are named by rooms: yksiö (one-room), kaksio (two-room), kolmio (three-room); asun vuokralla (I rent).',
  body: ['**There is / are**: place in the inessive + *on*: *Asunnossa on pieni keittiö*, *Huoneessa on kaksi sänkyä*.', '**Flat sizes**: *yksiö, kaksio, kolmio* — *Asun kaksiossa* (I live in a two-room flat).', '**Renting**: *Asun vuokralla*, *Paljonko vuokra on?*'],
  ex: [['Asun kaksiossa.', 'I live in a two-room flat.'], ['Keittiössä on iso pöytä.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'kitchen: ___', a: ['keittiö', 'keittio'] }, { p: 'rent: ___', a: ['vuokra'] }, { p: 'two-room flat: ___', a: ['kaksio'] }] });

const da = home('da', 22, { title: 'Derhjemme: home', can: ['Name rooms and furniture', 'Say jeg bor i en toværelses lejlighed', 'Use der er for “there is / are”'],
  words: [['lejlighed', 'flat; apartment'], ['værelse', 'room'], ['køkken', 'kitchen'], ['badeværelse', 'bathroom'], ['soveværelse', 'bedroom'], ['stue', 'living room'], ['seng', 'bed'], ['stol', 'chair'], ['vindue', 'window'], ['husleje', 'rent']],
  sum: 'der er = there is / are (der er et lille køkken); jeg bor i en toværelses lejlighed; jeg bor til leje (I rent); husleje (rent).',
  body: ['**There is / are**: *der er*: *Der er et lille køkken*, *Der er to værelser*.', '**Your home**: *Jeg bor i en lejlighed / i et hus*; *en toværelses lejlighed*.', '**Renting**: *Jeg bor til leje*, *Hvor meget er huslejen?*'],
  ex: [['Jeg bor i en toværelses lejlighed.', 'I live in a two-room flat.'], ['Der er et stort bord i køkkenet.', 'There is a big table in the kitchen.']],
  drills: [{ p: 'There is a kitchen: ___ er et køkken', a: ['der', 'Der'] }, { p: 'flat: ___', a: ['lejlighed'] }, { p: 'rent: ___', a: ['husleje'] }] });

const nb = home('nb', 23, { title: 'Hjemme: home', can: ['Name rooms and furniture', 'Say jeg bor i en toroms leilighet', 'Use det er for “there is / are”'],
  words: [['leilighet', 'flat; apartment'], ['rom', 'room'], ['kjøkken', 'kitchen'], ['bad', 'bathroom'], ['soverom', 'bedroom'], ['stue', 'living room'], ['seng', 'bed'], ['stol', 'chair'], ['vindu', 'window'], ['husleie', 'rent']],
  sum: 'det er = there is / are (det er et lite kjøkken); jeg bor i en toroms leilighet; jeg leier (I rent); husleie (rent).',
  body: ['**There is / are**: *det er*: *Det er et lite kjøkken*, *Det er to soverom*.', '**Your home**: *Jeg bor i en leilighet / i et hus*; *en toroms leilighet*.', '**Renting**: *Jeg leier leiligheten*, *Hvor mye er husleia?*'],
  ex: [['Jeg bor i en toroms leilighet.', 'I live in a two-room flat.'], ['Det er et stort bord på kjøkkenet.', 'There is a big table in the kitchen.']],
  drills: [{ p: 'There is a kitchen: ___ er et kjøkken', a: ['det', 'Det'] }, { p: 'flat: ___', a: ['leilighet'] }, { p: 'rent: ___', a: ['husleie'] }] });

const is = home('is', 22, { title: 'Heima: home', can: ['Name rooms and furniture', 'Say ég bý í tveggja herbergja íbúð', 'Use það er for “there is”'],
  words: [['íbúð', 'flat; apartment'], ['herbergi', 'room'], ['eldhús', 'kitchen'], ['baðherbergi', 'bathroom'], ['svefnherbergi', 'bedroom'], ['stofa', 'living room'], ['rúm', 'bed'], ['stóll', 'chair'], ['gluggi', 'window'], ['leiga', 'rent']],
  sum: 'það er = there is (það er lítið eldhús); ég bý í tveggja herbergja íbúð (two-room flat); ég leigi (I rent); leiga (rent).',
  body: ['**There is / are**: *Það er lítið eldhús í íbúðinni*, *Það eru tvö rúm í herberginu*.', '**Your home**: *Ég bý í íbúð / í húsi*; *tveggja herbergja íbúð*.', '**Renting**: *Ég leigi íbúð*, *Hvað er leigan há?*'],
  ex: [['Ég bý í tveggja herbergja íbúð.', 'I live in a two-room flat.'], ['Það er stórt borð í eldhúsinu.', 'There is a big table in the kitchen.']],
  drills: [{ p: 'flat: ___', a: ['íbúð', 'ibud'] }, { p: 'kitchen: ___', a: ['eldhús', 'eldhus'] }, { p: 'rent: ___', a: ['leiga'] }] });

const af = home('af', 22, { title: 'By die huis: home', can: ['Name rooms and furniture', 'Say ek woon in ’n woonstel', 'Use daar is for “there is / are”'],
  words: [['woonstel', 'flat; apartment'], ['kamer', 'room'], ['kombuis', 'kitchen'], ['badkamer', 'bathroom'], ['slaapkamer', 'bedroom'], ['sitkamer', 'living room'], ['stoel', 'chair'], ['venster', 'window'], ['huur', 'rent']],
  sum: 'daar is = there is / are (daar is ’n klein kombuis); ek woon in ’n woonstel met twee slaapkamers; ek huur (I rent).',
  body: ['**There is / are**: *daar is*: *Daar is ’n klein kombuis*, *Daar is twee slaapkamers*.', '**Your home**: *Ek woon in ’n woonstel / ’n huis*.', '**Renting**: *Ek huur ’n woonstel*, *Hoeveel is die huur?*'],
  ex: [['Ek woon in ’n woonstel met twee slaapkamers.', 'I live in a flat with two bedrooms.'], ['Daar is ’n groot tafel in die kombuis.', 'There is a big table in the kitchen.']],
  drills: [{ p: 'kitchen: ___', a: ['kombuis'] }, { p: 'There is a table: ___ is ’n tafel', a: ['daar', 'Daar'] }, { p: 'rent: ___', a: ['huur'] }] });

const sq = home('sq', 20, { title: 'Në shtëpi: home', can: ['Name rooms and furniture', 'Say jetoj në një apartament me dy dhoma', 'Use ka for “there is / are”'],
  words: [['apartament', 'flat; apartment'], ['dhomë', 'room'], ['kuzhinë', 'kitchen'], ['banjë', 'bathroom'], ['dhomë gjumi', 'bedroom'], ['dhomë ndenjeje', 'living room'], ['krevat', 'bed'], ['karrige', 'chair'], ['dritare', 'window'], ['qira', 'rent']],
  sum: 'ka = there is / are (në kuzhinë ka një tavolinë); jetoj në një apartament me dy dhoma; me qira (rented).',
  body: ['**There is / are**: *ka* for both: *Në apartament ka një kuzhinë të vogël*, *Në dhomë ka dy krevate*.', '**Your home**: *Jetoj në një apartament / në një shtëpi*.', '**Renting**: *Jetoj me qira*, *Sa është qiraja?*'],
  ex: [['Jetoj në një apartament me dy dhoma.', 'I live in a two-room flat.'], ['Në kuzhinë ka një tavolinë të madhe.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'There is a table: Në kuzhinë ___ një tavolinë', a: ['ka'] }, { p: 'window: ___', a: ['dritare'] }, { p: 'I rent: jetoj me ___', a: ['qira'] }] });

const mk = home('mk', 22, { title: 'Дома: home', can: ['Name rooms and furniture', 'Say живеам во двособен стан', 'Use има for “there is / are”'],
  words: [['стан', 'flat; apartment', 'stan'], ['соба', 'room', 'soba'], ['кујна', 'kitchen', 'kujna'], ['бања', 'bathroom', 'banja'], ['спална соба', 'bedroom', 'spalna soba'], ['дневна соба', 'living room', 'dnevna soba'], ['кревет', 'bed', 'krevet'], ['прозорец', 'window', 'prozorec'], ['кирија', 'rent', 'kirija']],
  sum: 'има = there is / are (во кујната има маса); живеам во двособен стан (two-room flat); живеам под кирија (I rent).',
  body: ['**There is / are**: *има* for both: *Во станот има мала кујна*, *Во собата има два кревета*.', '**Your home**: *Живеам во стан / во куќа*; *двособен стан* (a two-room flat).', '**Renting**: *Живеам под кирија*, *Колку е киријата?*'],
  ex: [['Живеам во двособен стан.', 'Živeam vo dvosoben stan. — I live in a two-room flat.'], ['Во кујната има голема маса.', 'Vo kujnata ima golema masa. — In the kitchen there is a big table.']],
  drills: [{ p: 'There is a big table: ___ голема маса', a: ['има', 'ima'] }, { p: 'flat: ___', a: ['стан', 'stan'] }, { p: 'rent: ___', a: ['кирија', 'kirija'] }] });

const be = home('be', 22, { title: 'Дома: home', can: ['Name rooms and furniture', 'Say я жыву ў двухпакаёвай кватэры', 'Use ёсць for “there is / are”'],
  words: [['кватэра', 'flat; apartment', 'kvatera'], ['пакой', 'room', 'pakoj'], ['кухня', 'kitchen', 'kuchnia'], ['ванная', 'bathroom', 'vannaja'], ['спальня', 'bedroom', 'spalnia'], ['ложак', 'bed', 'ložak'], ['акно', 'window', 'akno'], ['арэнда', 'rent; renting', 'arenda']],
  sum: 'ёсць = there is / are (у кватэры ёсць маленькая кухня); я жыву ў двухпакаёвай кватэры (two-room flat); здымаць кватэру (to rent a flat).',
  body: ['**There is / are**: *У кватэры ёсць маленькая кухня*, *У пакоі ёсць два ложкі*.', '**Your home**: *Я жыву ў кватэры / у доме*; *двухпакаёвая кватэра* (a two-room flat).', '**Renting**: *Я здымаю кватэру*, *Колькі каштуе арэнда?*'],
  ex: [['Я жыву ў двухпакаёвай кватэры.', 'Ja žyvu ŭ dvuchpakajovaj kvatery. — I live in a two-room flat.'], ['На кухні ёсць вялікі стол.', 'Na kuchni josć vialiki stol. — In the kitchen there is a big table.']],
  drills: [{ p: 'flat: ___', a: ['кватэра', 'kvatera'] }, { p: 'there is: ___', a: ['ёсць', 'josć', 'jost', 'yosts'] }, { p: 'bed: ___', a: ['ложак', 'ložak', 'lozhak'] }] });

const cs = home('cs', 23, { title: 'Doma: home', can: ['Name rooms and furniture', 'Say bydlím v bytě 2+1', 'Use je / jsou for “there is / are”'],
  words: [['byt', 'flat; apartment'], ['pokoj', 'room'], ['kuchyň', 'kitchen'], ['koupelna', 'bathroom'], ['ložnice', 'bedroom'], ['obývák', 'living room'], ['postel', 'bed'], ['židle', 'chair'], ['okno', 'window'], ['nájem', 'rent']],
  sum: 'je / jsou = there is / are (v bytě je malá kuchyň); bydlet v + locative (bydlím v bytě); flats are labelled rooms + kitchen: 2+1 (two rooms and a separate kitchen), 2+kk (two rooms with a kitchenette); platit nájem.',
  body: ['**There is / are**: *V bytě je malá kuchyň*, *V pokoji jsou dvě postele*.', '**Flat sizes**: *byt 2+1* (“dva plus jedna”: two rooms + kitchen), *1+kk* (one room with a kitchen corner).', '**Renting**: *Bydlím v pronájmu*, *Kolik je nájem?*'],
  ex: [['Bydlím v bytě dva plus jedna.', 'I live in a 2+1 flat (two rooms and a kitchen).'], ['V kuchyni je velký stůl.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'I live in a flat: ___ v bytě', a: ['bydlím', 'bydlim', 'Bydlím'] }, { p: 'chair: ___', a: ['židle', 'zidle'] }, { p: 'rent: ___', a: ['nájem', 'najem'] }] });

const hu = home('hu', 21, { title: 'Otthon: home', can: ['Name rooms and furniture', 'Say egy kétszobás lakásban lakom', 'Use van for “there is / are”'],
  words: [['lakás', 'flat; apartment'], ['szoba', 'room'], ['konyha', 'kitchen'], ['fürdőszoba', 'bathroom'], ['hálószoba', 'bedroom'], ['nappali', 'living room'], ['ágy', 'bed'], ['szék', 'chair'], ['ablak', 'window'], ['albérlet', 'rented flat; renting']],
  sum: 'van = there is (a konyhában van egy asztal); vannak = there are; egy kétszobás lakásban lakom (two-room flat); albérletben lakom (I rent).',
  body: ['**There is / are**: *van* / *vannak*: *A lakásban van egy kis konyha*, *A szobában két ágy van*.', '**Your home**: *Lakásban / házban lakom*; *kétszobás lakás* (a two-room flat).', '**Renting**: *Albérletben lakom*, *Mennyi a lakbér?* (how much is the rent?)'],
  ex: [['Egy kétszobás lakásban lakom.', 'I live in a two-room flat.'], ['A konyhában van egy nagy asztal.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'flat: ___', a: ['lakás', 'lakas'] }, { p: 'There is a table: A konyhában ___ egy asztal', a: ['van'] }, { p: 'bed: ___', a: ['ágy', 'agy'] }] });

export const EXT_HOME_1 = { ro, ca, gl, sk, hr, sr, sl, bg, et, lv, lt, fi, da, nb, is, af, sq, mk, be, cs, hu };
