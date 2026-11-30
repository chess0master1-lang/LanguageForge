// “Clothes” units for twenty-one European courses: naming clothes, wearing, putting on, trying on, sizes.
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

const ro = clothes('ro', 21, { title: 'Hainele: clothes', can: ['Name everyday clothes', 'Say port …, îmi pun …', 'Ask Pot să probez?'],
  words: [['haine', 'clothes'], ['cămașă', 'shirt'], ['pantaloni', 'trousers'], ['fustă', 'skirt'], ['rochie', 'dress'], ['pantofi', 'shoes'], ['geacă', 'jacket'], ['palton', 'coat'], ['pălărie', 'hat'], ['șosete', 'socks'], ['mărime', 'size']],
  sum: 'a purta (wear): port o geacă; a-și pune (put on): îmi pun paltonul; a se îmbrăca (get dressed); a proba (try on): Pot să o probez? Ce mărime purtați?',
  body: ['**Wearing**: *Port o geacă*, *Ea poartă o rochie*.', '**Putting on**: *Îmi pun paltonul*, *Pune-ți căciula!*; getting dressed: *Mă îmbrac*.', '**In the shop**: *Pot să probez?* *Ce mărime purtați?* *E prea mare / prea mic*.'],
  ex: [['Azi port palton pentru că e frig.', 'Today I’m wearing a coat because it’s cold.'], ['Pot să probez pantalonii aceștia?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: ___ o geacă', a: ['port', 'Port'] }, { p: 'Can I try them on?: Pot să ___?', a: ['probez'] }, { p: 'size: ___', a: ['mărime', 'marime'] }] });

const ca = clothes('ca', 22, { title: 'La roba: clothes', can: ['Name everyday clothes', 'Say porto …, posa’t …', 'Ask Me’l puc emprovar?'],
  words: [['la roba', 'clothes'], ['la camisa', 'shirt'], ['els pantalons', 'trousers'], ['la faldilla', 'skirt'], ['el vestit', 'dress'], ['les sabates', 'shoes'], ['la jaqueta', 'jacket'], ['l’abric', 'coat'], ['el barret', 'hat'], ['els mitjons', 'socks'], ['la talla', 'size']],
  sum: 'portar (wear): porto una jaqueta; posar-se (put on): posa’t l’abric; treure’s (take off); emprovar-se (try on): Me’l puc emprovar? Quina talla fas?',
  body: ['**Wearing**: *Porto una jaqueta*, *Porta un vestit vermell*.', '**Putting on / taking off** are reflexive: *Em poso l’abric*, *Posa’t l’abric!*, *Treu-te les sabates*.', '**In the shop**: *Me’l puc emprovar?* *Quina talla fas?* *És massa gran / petit*.'],
  ex: [['Avui porto abric perquè fa fred.', 'Today I’m wearing a coat because it’s cold.'], ['Em puc emprovar aquests pantalons?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: ___ una jaqueta', a: ['porto', 'Porto'] }, { p: 'Put on your coat: ___ l’abric', a: ['posa’t', "posa't", 'Posa’t'] }, { p: 'What size are you?: Quina ___ fas?', a: ['talla'] }] });

const gl = clothes('gl', 20, { title: 'A roupa: clothes', can: ['Name everyday clothes', 'Say levo …, ponte …', 'Ask Podo probalo?'],
  words: [['a roupa', 'clothes'], ['a camisa', 'shirt'], ['os pantalóns', 'trousers'], ['a saia', 'skirt'], ['o vestido', 'dress'], ['os zapatos', 'shoes'], ['a chaqueta', 'jacket'], ['o abrigo', 'coat'], ['o chapeu', 'hat'], ['os calcetíns', 'socks'], ['a talla', 'size']],
  sum: 'levar (wear): levo unha chaqueta; poñer (put on): ponte o abrigo; quitar (take off); probar (try on): Podo probalo? Que talla usas?',
  body: ['**Wearing**: *Levo unha chaqueta*, *Leva un vestido azul*.', '**Putting on / taking off**: *Ponte o abrigo!*, *Quita os zapatos*.', '**In the shop**: *Podo probalo?* *Que talla usas?* *É grande de máis*.'],
  ex: [['Hoxe levo abrigo porque fai frío.', 'Today I’m wearing a coat because it’s cold.'], ['Podo probar estes pantalóns?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: ___ unha chaqueta', a: ['levo', 'Levo'] }, { p: 'Put on your coat: ___ o abrigo', a: ['ponte', 'Ponte'] }, { p: 'size: a ___', a: ['talla'] }] });

const sk = clothes('sk', 22, { title: 'Oblečenie: clothes', can: ['Name everyday clothes', 'Say mám na sebe …, oblečiem si …', 'Ask Môžem si to vyskúšať?'],
  words: [['oblečenie', 'clothes'], ['košeľa', 'shirt'], ['nohavice', 'trousers'], ['sukňa', 'skirt'], ['šaty', 'dress'], ['topánky', 'shoes'], ['bunda', 'jacket'], ['kabát', 'coat'], ['klobúk', 'hat'], ['ponožky', 'socks'], ['veľkosť', 'size']],
  sum: 'mať na sebe (wear): mám na sebe bundu; obliecť si (put on): oblečiem si kabát; vyzliecť si (take off); vyskúšať si (try on): Môžem si to vyskúšať? Akú veľkosť?',
  body: ['**Wearing**: *Mám na sebe bundu* (“I have on myself”).', '**Putting on / taking off**: *Oblečiem si kabát*, *Obleč si kabát!*; shoes: *obuť si / vyzuť si topánky*.', '**In the shop**: *Môžem si to vyskúšať?* *Akú veľkosť nosíte?* *Je to príliš veľké*.'],
  ex: [['Dnes mám na sebe kabát, lebo je zima.', 'Today I’m wearing a coat because it’s cold.'], ['Môžem si vyskúšať tieto nohavice?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: Mám ___ sebe bundu', a: ['na'] }, { p: 'Can I try it on?: Môžem si to ___?', a: ['vyskúšať', 'vyskusat'] }, { p: 'size: ___', a: ['veľkosť', 'velkost'] }] });

const hr = clothes('hr', 22, { title: 'Odjeća: clothes', can: ['Name everyday clothes', 'Say nosim …, obuci …', 'Ask Mogu li probati?'],
  words: [['odjeća', 'clothes'], ['košulja', 'shirt'], ['hlače', 'trousers'], ['suknja', 'skirt'], ['haljina', 'dress'], ['cipele', 'shoes'], ['jakna', 'jacket'], ['kaput', 'coat'], ['šešir', 'hat'], ['čarape', 'socks'], ['veličina', 'size']],
  sum: 'nositi (wear): nosim jaknu; obući (put on): obuci kaput; skinuti (take off); probati (try on): Mogu li probati? Koju veličinu nosite?',
  body: ['**Wearing**: *Nosim jaknu*, *Ona nosi haljinu*.', '**Putting on / taking off**: *Obuci kaput!*, *Skini cipele*.', '**In the shop**: *Mogu li probati?* *Koju veličinu nosite?* *Prevelike su*.'],
  ex: [['Danas nosim kaput jer je hladno.', 'Today I’m wearing a coat because it’s cold.'], ['Mogu li probati ove hlače?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: ___ jaknu', a: ['nosim', 'Nosim'] }, { p: 'Put on your coat: ___ kaput', a: ['obuci', 'Obuci'] }, { p: 'size: ___', a: ['veličina', 'velicina'] }] });

const sr = clothes('sr', 22, { title: 'Odeća: clothes', can: ['Name everyday clothes', 'Say nosim …, obuci …', 'Ask Mogu li da probam?'],
  words: [['odeća', 'clothes'], ['košulja', 'shirt'], ['pantalone', 'trousers'], ['suknja', 'skirt'], ['haljina', 'dress'], ['cipele', 'shoes'], ['jakna', 'jacket'], ['kaput', 'coat'], ['šešir', 'hat'], ['čarape', 'socks'], ['veličina', 'size']],
  sum: 'nositi (wear): nosim jaknu; obući (put on): obuci kaput; skinuti (take off); probati (try on): Mogu li da probam? Koju veličinu nosite?',
  body: ['**Wearing**: *Nosim jaknu*, *Ona nosi haljinu*.', '**Putting on / taking off**: *Obuci kaput!*, *Skini cipele*.', '**In the shop**: *Mogu li da probam?* *Koju veličinu nosite?* *Prevelike su*.'],
  ex: [['Danas nosim kaput jer je hladno.', 'Today I’m wearing a coat because it’s cold.'], ['Mogu li da probam ove pantalone?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: ___ jaknu', a: ['nosim', 'Nosim'] }, { p: 'Put on your coat: ___ kaput', a: ['obuci', 'Obuci'] }, { p: 'size: ___', a: ['veličina', 'velicina'] }] });

const sl = clothes('sl', 21, { title: 'Oblačila: clothes', can: ['Name everyday clothes', 'Say nosim …, obleci …', 'Ask Lahko pomerim?'],
  words: [['oblačila', 'clothes'], ['srajca', 'shirt'], ['hlače', 'trousers'], ['krilo', 'skirt'], ['obleka', 'dress'], ['čevlji', 'shoes'], ['jakna', 'jacket'], ['plašč', 'coat'], ['klobuk', 'hat'], ['nogavice', 'socks'], ['velikost', 'size']],
  sum: 'nositi (wear): nosim jakno; obleči (put on): obleci plašč; sleči (take off); pomeriti (try on): Lahko pomerim? Katero velikost nosite?',
  body: ['**Wearing**: *Nosim jakno*, *Ona nosi obleko*.', '**Putting on / taking off**: *Obleci plašč!*, *Sezuj čevlje* (take off your shoes).', '**In the shop**: *Lahko pomerim?* *Katero velikost nosite?* *Prevelike so*.'],
  ex: [['Danes nosim plašč, ker je mraz.', 'Today I’m wearing a coat because it’s cold.'], ['Lahko pomerim te hlače?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: ___ jakno', a: ['nosim', 'Nosim'] }, { p: 'Put on your coat: ___ plašč', a: ['obleci', 'Obleci'] }, { p: 'Can I try them on?: Lahko ___?', a: ['pomerim'] }] });

const bg = clothes('bg', 22, { title: 'Дрехи: clothes', can: ['Name everyday clothes', 'Say нося …, облечи …', 'Ask Може ли да го пробвам?'],
  words: [['дрехи', 'clothes', 'drehi'], ['риза', 'shirt', 'riza'], ['панталон', 'trousers', 'pantalon'], ['пола', 'skirt', 'pola'], ['рокля', 'dress', 'roklya'], ['обувки', 'shoes', 'obuvki'], ['яке', 'jacket', 'yake'], ['палто', 'coat', 'palto'], ['шапка', 'hat; cap', 'shapka'], ['чорапи', 'socks', 'chorapi'], ['размер', 'size', 'razmer']],
  sum: 'нося (wear): нося яке; облека (put on): облечи палтото; събличам (take off); пробвам (try on): Може ли да го пробвам? Какъв размер носите?',
  body: ['**Wearing**: *Нося яке*, *Тя носи рокля*.', '**Putting on / taking off**: *Облечи палтото!*, *Събуй си обувките* (take off your shoes).', '**In the shop**: *Може ли да го пробвам?* *Какъв размер носите?* *Голям ми е*.'],
  ex: [['Днес нося палто, защото е студено.', 'Dnes nosya palto, zashtoto e studeno. — Today I’m wearing a coat because it’s cold.'], ['Може ли да пробвам този панталон?', 'Mozhe li da probvam tozi pantalon? — Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: ___ яке', a: ['нося', 'nosya'] }, { p: 'Can I try it on?: Може ли да го ___?', a: ['пробвам', 'probvam'] }, { p: 'size: ___', a: ['размер', 'razmer'] }] });

const et = clothes('et', 22, { title: 'Riided: clothes', can: ['Name everyday clothes', 'Say mul on seljas / jalas …', 'Ask Kas ma võin proovida?'],
  words: [['riided', 'clothes'], ['särk', 'shirt'], ['püksid', 'trousers'], ['seelik', 'skirt'], ['kleit', 'dress'], ['kingad', 'shoes'], ['jope', 'jacket'], ['mantel', 'coat'], ['müts', 'hat'], ['sokid', 'socks'], ['suurus', 'size']],
  sum: 'mul on seljas (I’m wearing, upper body: “on my back”): mul on seljas mantel; mul on jalas (on my legs/feet): püksid, kingad; panema selga (put on): pane mantel selga; proovima (try on): Kas ma võin proovida? Mis suurus?',
  body: ['**Wearing** depends on the body part: *Mul on seljas mantel* (upper body), *Mul on jalas püksid / kingad* (legs and feet), *Mul on peas müts* (on my head).', '**Putting on**: *Pane mantel selga!*, *Pane kingad jalga!*', '**In the shop**: *Kas ma võin proovida?* *Mis suurus teil on?*'],
  ex: [['Täna on mul seljas mantel, sest on külm.', 'Today I’m wearing a coat because it’s cold.'], ['Kas ma võin neid pükse proovida?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a coat: Mul on ___ mantel', a: ['seljas'] }, { p: 'I’m wearing trousers: Mul on ___ püksid', a: ['jalas'] }, { p: 'size: ___', a: ['suurus'] }] });

const lv = clothes('lv', 21, { title: 'Drēbes: clothes', can: ['Name everyday clothes', 'Say man mugurā …, uzvelc …', 'Ask Vai varu uzlaikot?'],
  words: [['drēbes', 'clothes'], ['krekls', 'shirt'], ['bikses', 'trousers'], ['svārki', 'skirt'], ['kleita', 'dress'], ['kurpes', 'shoes'], ['jaka', 'jacket'], ['mētelis', 'coat'], ['cepure', 'hat'], ['zeķes', 'socks'], ['izmērs', 'size']],
  sum: 'man mugurā (I’m wearing, “on my back”): man mugurā mētelis; uzvilkt (put on): uzvelc mēteli; novilkt (take off); uzlaikot (try on): Vai varu uzlaikot? Kāds izmērs?',
  body: ['**Wearing**: *Man mugurā mētelis*; or *Es valkāju jaku* (I wear a jacket).', '**Putting on / taking off**: *Uzvelc mēteli!*, *Novelc kurpes*.', '**In the shop**: *Vai varu uzlaikot?* *Kāds ir jūsu izmērs?*'],
  ex: [['Šodien man mugurā mētelis, jo ir auksts.', 'Today I’m wearing a coat because it’s cold.'], ['Vai es varu uzlaikot šīs bikses?', 'Can I try on these trousers?']],
  drills: [{ p: 'Can I try it on?: Vai varu ___?', a: ['uzlaikot'] }, { p: 'size: ___', a: ['izmērs', 'izmers'] }, { p: 'Put on your coat: ___ mēteli', a: ['uzvelc', 'Uzvelc'] }] });

const lt = clothes('lt', 22, { title: 'Drabužiai: clothes', can: ['Name everyday clothes', 'Say vilkiu …, užsivilk …', 'Ask Ar galiu pasimatuoti?'],
  words: [['drabužiai', 'clothes'], ['marškiniai', 'shirt'], ['kelnės', 'trousers'], ['sijonas', 'skirt'], ['suknelė', 'dress'], ['batai', 'shoes'], ['striukė', 'jacket'], ['paltas', 'coat'], ['kepurė', 'hat; cap'], ['kojinės', 'socks'], ['dydis', 'size']],
  sum: 'vilkėti (wear): vilkiu paltą; užsivilkti (put on): užsivilk paltą; nusivilkti (take off); pasimatuoti (try on): Ar galiu pasimatuoti? Koks jūsų dydis?',
  body: ['**Wearing**: *Vilkiu paltą*, *Ji vilki suknelę*; shoes: *avėti batus*.', '**Putting on / taking off**: *Užsivilk paltą!*, *Nusiauk batus* (take off your shoes).', '**In the shop**: *Ar galiu pasimatuoti?* *Koks jūsų dydis?*'],
  ex: [['Šiandien vilkiu paltą, nes šalta.', 'Today I’m wearing a coat because it’s cold.'], ['Ar galiu pasimatuoti šias kelnes?', 'Can I try on these trousers?']],
  drills: [{ p: 'Can I try it on?: Ar galiu ___?', a: ['pasimatuoti'] }, { p: 'size: ___', a: ['dydis'] }, { p: 'clothes: ___', a: ['drabužiai', 'drabuziai'] }] });

const fi = clothes('fi', 21, { title: 'Vaatteet: clothes', can: ['Name everyday clothes', 'Say minulla on päällä …', 'Ask Voinko sovittaa?'],
  words: [['vaatteet', 'clothes'], ['paita', 'shirt'], ['housut', 'trousers'], ['hame', 'skirt'], ['mekko', 'dress'], ['kengät', 'shoes'], ['takki', 'jacket; coat'], ['hattu', 'hat'], ['sukat', 'socks'], ['koko', 'size']],
  sum: 'minulla on päällä (I’m wearing): minulla on päällä takki; pukea (put on): pue takki päälle; riisua (take off); sovittaa (try on): Voinko sovittaa? Mikä koko?',
  body: ['**Wearing**: *Minulla on päällä takki* (“on me is a coat”).', '**Putting on / taking off**: *Pue takki päälle!*, *Riisu kengät*.', '**In the shop**: *Voinko sovittaa?* *Mikä koko teillä on?* *Nämä ovat liian isot*.'],
  ex: [['Tänään minulla on päällä talvitakki, koska on kylmä.', 'Today I’m wearing a winter coat because it’s cold.'], ['Voinko sovittaa näitä housuja?', 'Can I try on these trousers?']],
  drills: [{ p: 'Can I try them on?: Voinko ___?', a: ['sovittaa'] }, { p: 'size: ___', a: ['koko'] }, { p: 'I’m wearing a coat: Minulla on ___ takki', a: ['päällä', 'paalla'] }] });

const da = clothes('da', 21, { title: 'Tøj: clothes', can: ['Name everyday clothes', 'Say jeg har … på, tag … på', 'Ask Må jeg prøve den?'],
  words: [['tøj', 'clothes'], ['skjorte', 'shirt'], ['bukser', 'trousers'], ['nederdel', 'skirt'], ['kjole', 'dress'], ['sko', 'shoes'], ['jakke', 'jacket'], ['frakke', 'coat'], ['hat', 'hat'], ['strømper', 'socks'], ['størrelse', 'size']],
  sum: 'have … på (wear): jeg har en jakke på; tage … på (put on): tag frakken på; tage … af (take off); prøve (try on): Må jeg prøve den? Hvilken størrelse?',
  body: ['**Wearing**: *Jeg har en jakke på*, *Hun har en kjole på*.', '**Putting on / taking off**: *Tag frakken på!*, *Tag skoene af*.', '**In the shop**: *Må jeg prøve den?* *Hvilken størrelse bruger du?* *Den er for stor*.'],
  ex: [['I dag har jeg frakke på, fordi det er koldt.', 'Today I’m wearing a coat because it’s cold.'], ['Må jeg prøve de her bukser?', 'May I try on these trousers?']],
  drills: [{ p: 'Put on your coat: Tag frakken ___', a: ['på', 'pa'] }, { p: 'May I try it on?: Må jeg ___ den?', a: ['prøve', 'prove'] }, { p: 'size: ___', a: ['størrelse', 'storrelse'] }] });

const nb = clothes('nb', 22, { title: 'Klær: clothes', can: ['Name everyday clothes', 'Say jeg har på meg …, ta på deg …', 'Ask Kan jeg prøve den?'],
  words: [['klær', 'clothes'], ['skjorte', 'shirt'], ['bukse', 'trousers'], ['skjørt', 'skirt'], ['kjole', 'dress'], ['sko', 'shoes'], ['jakke', 'jacket'], ['kåpe', 'coat'], ['lue', 'woolly hat'], ['sokker', 'socks'], ['størrelse', 'size']],
  sum: 'ha på seg (wear): jeg har på meg en jakke; ta på seg (put on): ta på deg jakka; ta av seg (take off); prøve (try on): Kan jeg prøve den? Hvilken størrelse?',
  body: ['**Wearing**: *Jeg har på meg en jakke*, *Hun har på seg en kjole*.', '**Putting on / taking off**: *Ta på deg jakka!*, *Ta av deg skoene*.', '**In the shop**: *Kan jeg prøve den?* *Hvilken størrelse bruker du?* *Den er for stor*.'],
  ex: [['I dag har jeg på meg lue fordi det er kaldt.', 'Today I’m wearing a woolly hat because it’s cold.'], ['Kan jeg prøve denne buksa?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: Jeg har ___ meg en jakke', a: ['på', 'pa'] }, { p: 'Put on your jacket: Ta ___ deg jakka', a: ['på', 'pa'] }, { p: 'size: ___', a: ['størrelse', 'storrelse'] }] });

const is = clothes('is', 21, { title: 'Föt: clothes', can: ['Name everyday clothes', 'Say ég er í …, farðu í …', 'Ask Má ég máta?'],
  words: [['föt', 'clothes'], ['skyrta', 'shirt'], ['buxur', 'trousers'], ['pils', 'skirt'], ['kjóll', 'dress'], ['skór', 'shoes'], ['jakki', 'jacket'], ['úlpa', 'parka; winter coat'], ['húfa', 'woolly hat'], ['sokkar', 'socks'], ['stærð', 'size']],
  sum: 'vera í + dative (wear): ég er í jakka; fara í (put on): farðu í úlpuna; fara úr (take off); máta (try on): Má ég máta? Hvaða stærð?',
  body: ['**Wearing**: *Ég er í jakka*, *Hún er í kjól* (*vera í* + dative).', '**Putting on / taking off**: *Farðu í úlpuna!*, *Farðu úr skónum*.', '**In the shop**: *Má ég máta?* *Hvaða stærð notar þú?*'],
  ex: [['Í dag er ég í úlpu af því að það er kalt.', 'Today I’m wearing a parka because it’s cold.'], ['Má ég máta þessar buxur?', 'May I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: Ég er ___ jakka', a: ['í', 'i'] }, { p: 'May I try it on?: Má ég ___?', a: ['máta', 'mata'] }, { p: 'size: ___', a: ['stærð', 'staerd'] }] });

const af = clothes('af', 21, { title: 'Klere: clothes', can: ['Name everyday clothes', 'Say ek dra …, trek … aan', 'Ask Kan ek dit aanpas?'],
  words: [['klere', 'clothes'], ['hemp', 'shirt'], ['broek', 'trousers'], ['romp', 'skirt'], ['rok', 'dress'], ['skoene', 'shoes'], ['baadjie', 'jacket'], ['jas', 'coat'], ['hoed', 'hat'], ['sokkies', 'socks'], ['grootte', 'size']],
  sum: 'dra (wear): ek dra ’n baadjie; aantrek (put on, separable): trek jou jas aan; uittrek (take off); aanpas (try on): Kan ek dit aanpas? Watter grootte?',
  body: ['**Wearing**: *Ek dra ’n baadjie*, *Sy dra ’n rok*.', '**Putting on / taking off** split: *Trek jou jas aan!*, *Trek jou skoene uit*.', '**In the shop**: *Kan ek dit aanpas?* *Watter grootte dra jy?* *Dit is te groot*.'],
  ex: [['Vandag dra ek ’n jas, want dit is koud.', 'Today I’m wearing a coat because it’s cold.'], ['Kan ek hierdie broek aanpas?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: Ek ___ ’n baadjie', a: ['dra'] }, { p: 'Can I try it on?: Kan ek dit ___?', a: ['aanpas'] }, { p: 'Put your coat on: Trek jou jas ___', a: ['aan'] }] });

const sq = clothes('sq', 19, { title: 'Rrobat: clothes', can: ['Name everyday clothes', 'Say vesh …, hiq …', 'Ask A mund ta provoj?'],
  words: [['rroba', 'clothes'], ['këmishë', 'shirt'], ['pantallona', 'trousers'], ['fund', 'skirt'], ['fustan', 'dress'], ['këpucë', 'shoes'], ['xhaketë', 'jacket'], ['pallto', 'coat'], ['kapelë', 'hat'], ['çorape', 'socks'], ['masë', 'size']],
  sum: 'vesh (wear; put on): vesh një xhaketë; hiq (take off); provoj (try on): A mund ta provoj? Çfarë mase keni?',
  body: ['**Wearing / putting on**: *vesh* covers both: *Sot vesh pallto*, *Vish palltonë!* (put on your coat!).', '**Taking off**: *Hiq këpucët*.', '**In the shop**: *A mund ta provoj?* *Çfarë mase keni?* *Është shumë e madhe*.'],
  ex: [['Sot vesh pallto sepse është ftohtë.', 'Today I’m wearing a coat because it’s cold.'], ['A mund t’i provoj këto pantallona?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: ___ një xhaketë', a: ['vesh', 'Vesh'] }, { p: 'Can I try it on?: A mund ta ___?', a: ['provoj'] }, { p: 'What size?: Çfarë ___?', a: ['mase'] }] });

const mk = clothes('mk', 21, { title: 'Облека: clothes', can: ['Name everyday clothes', 'Say носам …, облечи …', 'Ask Може ли да го пробам?'],
  words: [['облека', 'clothes', 'obleka'], ['кошула', 'shirt', 'košula'], ['панталони', 'trousers', 'pantaloni'], ['здолниште', 'skirt', 'zdolnište'], ['фустан', 'dress', 'fustan'], ['чевли', 'shoes', 'čevli'], ['јакна', 'jacket', 'jakna'], ['палто', 'coat', 'palto'], ['капа', 'hat; cap', 'kapa'], ['чорапи', 'socks', 'čorapi'], ['големина', 'size', 'golemina']],
  sum: 'носам (wear): носам јакна; облекува / облече (put on): облечи го палтото; соблече (take off); пробува (try on): Може ли да го пробам? Која големина?',
  body: ['**Wearing**: *Носам јакна*, *Таа носи фустан*.', '**Putting on / taking off**: *Облечи го палтото!*, *Изуј ги чевлите* (take off your shoes).', '**In the shop**: *Може ли да го пробам?* *Која големина носите?*'],
  ex: [['Денес носам палто, бидејќи е студено.', 'Denes nosam palto, bidejḱi e studeno. — Today I’m wearing a coat because it’s cold.'], ['Може ли да ги пробам овие панталони?', 'Može li da gi probam ovie pantaloni? — Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: ___ јакна', a: ['носам', 'nosam'] }, { p: 'Can I try it on?: Може ли да го ___?', a: ['пробам', 'probam'] }, { p: 'size: ___', a: ['големина', 'golemina'] }] });

const be = clothes('be', 21, { title: 'Адзенне: clothes', can: ['Name everyday clothes', 'Say я ў паліто, апрані …', 'Ask Ці можна прымераць?'],
  words: [['адзенне', 'clothes', 'adziennie'], ['кашуля', 'shirt', 'kašulia'], ['штаны', 'trousers', 'štany'], ['спадніца', 'skirt', 'spadnica'], ['сукенка', 'dress', 'sukienka'], ['абутак', 'footwear; shoes', 'abutak'], ['куртка', 'jacket', 'kurtka'], ['паліто', 'coat', 'palito'], ['шапка', 'hat', 'šapka'], ['шкарпэткі', 'socks', 'škarpetki'], ['памер', 'size', 'pamier']],
  sum: 'быць у + locative (be wearing): я ў паліто; апрануць (put on): апрані паліто; зняць (take off); прымераць (try on): Ці можна прымераць? Які памер?',
  body: ['**Wearing**: *Я ў паліто*, *Яна ў сукенцы* (“in” + locative).', '**Putting on / taking off**: *Апрані паліто!*, *Зніміце абутак*.', '**In the shop**: *Ці можна прымераць?* *Які ў вас памер?*'],
  ex: [['Сёння я ў паліто, бо холадна.', 'Sionnia ja ŭ palito, bo chaladna. — Today I’m wearing a coat because it’s cold.'], ['Ці можна прымераць гэтыя штаны?', 'Ci možna prymierać hetyja štany? — Can I try on these trousers?']],
  drills: [{ p: 'try on: ___', a: ['прымераць', 'prymierać', 'prymierac'] }, { p: 'Put on your coat: ___ паліто', a: ['апрані', 'aprani'] }, { p: 'size: ___', a: ['памер', 'pamier', 'pamer'] }] });

const cs = clothes('cs', 22, { title: 'Oblečení: clothes', can: ['Name everyday clothes', 'Say mám na sobě …, obleč si …', 'Ask Můžu si to zkusit?'],
  words: [['oblečení', 'clothes'], ['košile', 'shirt'], ['kalhoty', 'trousers'], ['sukně', 'skirt'], ['šaty', 'dress'], ['boty', 'shoes'], ['bunda', 'jacket'], ['kabát', 'coat'], ['klobouk', 'hat'], ['ponožky', 'socks'], ['velikost', 'size']],
  sum: 'mít na sobě (wear): mám na sobě bundu; obléct si (put on): obleč si kabát; svléct si (take off); zkusit si (try on): Můžu si to zkusit? Jakou velikost?',
  body: ['**Wearing**: *Mám na sobě bundu*, *Má na sobě šaty*.', '**Putting on / taking off**: *Obleč si kabát!*, *Zuj si boty* (take off your shoes).', '**In the shop**: *Můžu si to zkusit?* *Jakou velikost nosíte?* *Je to moc velké*.'],
  ex: [['Dnes mám na sobě kabát, protože je zima.', 'Today I’m wearing a coat because it’s cold.'], ['Můžu si zkusit tyhle kalhoty?', 'Can I try on these trousers?']],
  drills: [{ p: 'I’m wearing a jacket: Mám ___ sobě bundu', a: ['na'] }, { p: 'Put on your coat: ___ si kabát', a: ['obleč', 'oblec', 'Obleč'] }, { p: 'size: ___', a: ['velikost'] }] });

const hu = clothes('hu', 20, { title: 'Ruhák: clothes', can: ['Name everyday clothes', 'Say … van rajtam, vedd fel …', 'Ask Felpróbálhatom?'],
  words: [['ruha', 'clothes; dress'], ['ing', 'shirt'], ['nadrág', 'trousers'], ['szoknya', 'skirt'], ['cipő', 'shoes'], ['dzseki', 'jacket'], ['kabát', 'coat'], ['kalap', 'hat'], ['zokni', 'socks'], ['méret', 'size']],
  sum: '… van rajtam (I’m wearing: “… is on me”): kabát van rajtam; felvesz (put on): vedd fel a kabátot; levesz (take off); felpróbál (try on): Felpróbálhatom? Milyen méret?',
  body: ['**Wearing**: *Kabát van rajtam*, *Szoknya van rajta*.', '**Putting on / taking off** with the prefixes *fel-* and *le-*: *Vedd fel a kabátot!*, *Vedd le a cipődet*.', '**In the shop**: *Felpróbálhatom?* *Milyen méretet hord?* *Túl nagy*.'],
  ex: [['Ma kabát van rajtam, mert hideg van.', 'Today I’m wearing a coat because it’s cold.'], ['Felpróbálhatom ezt a nadrágot?', 'Can I try on these trousers?']],
  drills: [{ p: 'Put on your coat: Vedd ___ a kabátot', a: ['fel'] }, { p: 'Can I try it on?: ___?', a: ['Felpróbálhatom', 'felpróbálhatom', 'felprobalhatom'] }, { p: 'size: ___', a: ['méret', 'meret'] }] });

export const EXT_CLOTHES_1 = { ro, ca, gl, sk, hr, sr, sl, bg, et, lv, lt, fi, da, nb, is, af, sq, mk, be, cs, hu };
