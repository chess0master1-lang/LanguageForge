// “Free time and hobbies” units for twenty-one European courses: the right “play” verb, likes + verb, how often.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function leisure(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Talk about hobbies, what you like doing and how often you do it.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', 'leisure', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-leisure`, u: n, level: 'A2', title: 'Hobbies: play, like, how often', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills, ...(s.mistakes ? { mistakes: s.mistakes } : {}) }],
    dialogues: [],
  };
}

const ro = leisure('ro', 20, { title: 'Timpul liber: hobbies', can: ['Say what you do in your free time', 'Choose a juca or a cânta la', 'Say îmi place să …'],
  words: [['timp liber', 'free time'], ['hobby', 'hobby'], ['drumeție', 'hike'], ['a merge cu bicicleta', 'to ride a bike', null, 'v'], ['a juca șah', 'to play chess', null, 'v'], ['a cânta la chitară', 'to play the guitar', null, 'v'], ['a face poze', 'to take photos', null, 'v'], ['a ieși cu prietenii', 'to go out with friends', null, 'v'], ['sală de sport', 'gym']],
  sum: 'a juca for sports and games (joc fotbal, joc șah) but a cânta la for instruments (cânt la chitară); îmi place să + subjunctive (îmi place să citesc); frequency: des, uneori, rar, niciodată, o dată pe săptămână.',
  body: ['**Ce faci în timpul liber?** — *Merg cu bicicleta, fac poze, ies cu prietenii*.', '**Two kinds of “play”**: *a juca* for sports and games (*joc tenis*), *a cânta la* for instruments (*cânt la pian*).', '**Liking**: *Îmi place să citesc*. **How often**: *des, uneori, rar, niciodată; o dată pe săptămână*.'],
  ex: [['Ce faci în timpul liber? — Cânt la chitară și merg cu bicicleta.', 'What do you do in your free time? I play the guitar and ride my bike.'], ['Joc fotbal o dată pe săptămână.', 'I play football once a week.']],
  drills: [{ p: 'I play the guitar: Cânt ___ chitară', a: ['la'] }, { p: 'I like reading: Îmi place să ___', a: ['citesc'] }, { p: 'once a week: o dată pe ___', a: ['săptămână', 'saptamana'] }] });

const ca = leisure('ca', 21, { title: 'El temps lliure: hobbies', can: ['Say what you do in your free time', 'Choose jugar a or tocar', 'Say m’agrada + infinitive'],
  words: [['el temps lliure', 'free time'], ['l’afició', 'hobby'], ['fer excursions', 'to go hiking', null, 'v'], ['anar en bici', 'to cycle', null, 'v'], ['jugar a escacs', 'to play chess', null, 'v'], ['tocar la guitarra', 'to play the guitar', null, 'v'], ['fer fotos', 'to take photos', null, 'v'], ['quedar amb els amics', 'to meet up with friends', null, 'v'], ['el gimnàs', 'gym']],
  sum: 'jugar a + sport or game (jugo a futbol) but tocar + instrument (toco la guitarra); m’agrada + infinitive (m’agrada llegir); frequency: sovint, de vegades, gairebé mai, una vegada a la setmana.',
  body: ['**Què fas en el teu temps lliure?** — *Vaig en bici, faig fotos, quedo amb els amics*.', '**Two kinds of “play”**: *jugar a* for sports and games, *tocar* for instruments (*toco el piano*).', '**Liking**: *M’agrada llegir*. **How often**: *sovint, de vegades, gairebé mai; una vegada a la setmana*.'],
  ex: [['Què fas en el teu temps lliure? — Toco la guitarra i faig excursions.', 'What do you do in your free time? I play the guitar and go hiking.'], ['Jugo a futbol una vegada a la setmana.', 'I play football once a week.']],
  drills: [{ p: 'I play the guitar: ___ la guitarra', a: ['toco', 'Toco'] }, { p: 'I play football: Jugo ___ futbol', a: ['a'] }, { p: 'I like reading: M’agrada ___', a: ['llegir'] }],
  mistakes: [{ wrong: 'Jugo la guitarra.', right: 'Toco la guitarra.', why: 'Instruments take tocar; jugar is for sports and games.' }] });

const gl = leisure('gl', 19, { title: 'O tempo libre: hobbies', can: ['Say what you do in your free time', 'Choose xogar a or tocar', 'Say gústame + infinitive'],
  words: [['o tempo libre', 'free time'], ['a afección', 'hobby'], ['facer sendeirismo', 'to go hiking', null, 'v'], ['andar en bici', 'to cycle', null, 'v'], ['xogar ao xadrez', 'to play chess', null, 'v'], ['tocar a guitarra', 'to play the guitar', null, 'v'], ['sacar fotos', 'to take photos', null, 'v'], ['quedar cos amigos', 'to meet up with friends', null, 'v'], ['o ximnasio', 'gym']],
  sum: 'xogar a + sport or game (xogo ao fútbol) but tocar + instrument (toco a guitarra); gústame + infinitive (gústame ler); frequency: a miúdo, ás veces, case nunca, unha vez á semana.',
  body: ['**Que fas no teu tempo libre?** — *Ando en bici, saco fotos, quedo cos amigos*.', '**Two kinds of “play”**: *xogar a* for sports and games (*a* + *o* = *ao*), *tocar* for instruments.', '**Liking**: *Gústame ler*. **How often**: *a miúdo, ás veces, case nunca; unha vez á semana*.'],
  ex: [['Que fas no teu tempo libre? — Toco a guitarra e fago sendeirismo.', 'What do you do in your free time? I play the guitar and go hiking.'], ['Xogo ao fútbol unha vez á semana.', 'I play football once a week.']],
  drills: [{ p: 'I play the guitar: ___ a guitarra', a: ['toco', 'Toco'] }, { p: 'I play football: Xogo ___ fútbol', a: ['ao'] }, { p: 'I like reading: Gústame ___', a: ['ler'] }] });

const sk = leisure('sk', 21, { title: 'Voľný čas: hobbies', can: ['Say what you do in your free time', 'Use hrať / hrať na + locative', 'Say rád / rada + verb'],
  words: [['voľný čas', 'free time'], ['záľuba', 'hobby'], ['turistika', 'hiking'], ['bicyklovať sa', 'to cycle', null, 'v'], ['hrať šach', 'to play chess', null, 'v'], ['hrať na gitare', 'to play the guitar', null, 'v'], ['fotografovať', 'to take photos', null, 'v'], ['stretávať sa s priateľmi', 'to meet up with friends', null, 'v'], ['posilňovňa', 'gym']],
  sum: 'hrať + accusative for games (hrať futbal, šach) but hrať na + locative for instruments (hrať na gitare); rád / rada + verb (rád čítam = I like reading); frequency: často, niekedy, zriedka, nikdy, raz týždenne.',
  body: ['**Čo robíš vo voľnom čase?** — *Bicyklujem sa, fotografujem, stretávam sa s priateľmi*.', '**Play**: *hrať futbal* (games), *hrať na gitare / na klavíri* (instruments).', '**Liking**: *rád / rada* + verb: *Rád čítam*, *Rada plávam*. **How often**: *často, niekedy, zriedka, nikdy; raz týždenne*.'],
  ex: [['Čo robíš vo voľnom čase? — Hrám na gitare a bicyklujem sa.', 'What do you do in your free time? I play the guitar and cycle.'], ['Rád čítam.', 'I (m) like reading.']],
  drills: [{ p: 'I play the guitar: Hrám ___ gitare', a: ['na'] }, { p: 'I (m) like reading: ___ čítam', a: ['rád', 'rad', 'Rád'] }, { p: 'once a week: raz ___', a: ['týždenne', 'tyzdenne'] }] });

const hr = leisure('hr', 21, { title: 'Slobodno vrijeme: hobbies', can: ['Say what you do in your free time', 'Choose igrati or svirati', 'Say volim + infinitive'],
  words: [['slobodno vrijeme', 'free time'], ['hobi', 'hobby'], ['planinarenje', 'hiking'], ['voziti bicikl', 'to ride a bike', null, 'v'], ['igrati šah', 'to play chess', null, 'v'], ['svirati gitaru', 'to play the guitar', null, 'v'], ['fotografirati', 'to take photos', null, 'v'], ['izlaziti s prijateljima', 'to go out with friends', null, 'v'], ['teretana', 'gym']],
  sum: 'igrati for sports and games (igram nogomet, šah) but svirati for instruments (sviram gitaru); volim + infinitive (volim čitati); frequency: često, ponekad, rijetko, nikad, jednom tjedno.',
  body: ['**Što radiš u slobodno vrijeme?** — *Vozim bicikl, fotografiram, izlazim s prijateljima*.', '**Two kinds of “play”**: *igrati* for sports and games, *svirati* for instruments (*sviram klavir*).', '**Liking**: *Volim čitati*. **How often**: *često, ponekad, rijetko, nikad; jednom tjedno*.'],
  ex: [['Što radiš u slobodno vrijeme? — Sviram gitaru i vozim bicikl.', 'What do you do in your free time? I play the guitar and ride my bike.'], ['Igram nogomet jednom tjedno.', 'I play football once a week.']],
  drills: [{ p: 'I play the guitar: ___ gitaru', a: ['sviram', 'Sviram'] }, { p: 'I like reading: Volim ___', a: ['čitati', 'citati'] }, { p: 'once a week: jednom ___', a: ['tjedno'] }],
  mistakes: [{ wrong: 'Igram gitaru.', right: 'Sviram gitaru.', why: 'Instruments take svirati; igrati is for sports and games.' }] });

const sr = leisure('sr', 21, { title: 'Slobodno vreme: hobbies', can: ['Say what you do in your free time', 'Choose igrati or svirati', 'Say volim + infinitive'],
  words: [['slobodno vreme', 'free time'], ['hobi', 'hobby'], ['planinarenje', 'hiking'], ['voziti bicikl', 'to ride a bike', null, 'v'], ['igrati šah', 'to play chess', null, 'v'], ['svirati gitaru', 'to play the guitar', null, 'v'], ['fotografisati', 'to take photos', null, 'v'], ['izlaziti sa prijateljima', 'to go out with friends', null, 'v'], ['teretana', 'gym']],
  sum: 'igrati for sports and games (igram fudbal, šah) but svirati for instruments (sviram gitaru); volim + infinitive or da + present (volim da čitam); frequency: često, ponekad, retko, nikad, jednom nedeljno.',
  body: ['**Šta radiš u slobodno vreme?** — *Vozim bicikl, fotografišem, izlazim sa prijateljima*.', '**Two kinds of “play”**: *igrati* for sports and games, *svirati* for instruments (*sviram klavir*).', '**Liking**: *Volim da čitam* or *Volim čitati*. **How often**: *često, ponekad, retko, nikad; jednom nedeljno*.'],
  ex: [['Šta radiš u slobodno vreme? — Sviram gitaru i vozim bicikl.', 'What do you do in your free time? I play the guitar and ride my bike.'], ['Igram fudbal jednom nedeljno.', 'I play football once a week.']],
  drills: [{ p: 'I play the guitar: ___ gitaru', a: ['sviram', 'Sviram'] }, { p: 'I like reading: Volim da ___', a: ['čitam', 'citam'] }, { p: 'once a week: jednom ___', a: ['nedeljno'] }],
  mistakes: [{ wrong: 'Igram gitaru.', right: 'Sviram gitaru.', why: 'Instruments take svirati; igrati is for sports and games.' }] });

const sl = leisure('sl', 20, { title: 'Prosti čas: hobbies', can: ['Say what you do in your free time', 'Say rad / rada + verb', 'Say how often: pogosto, včasih, enkrat na teden'],
  words: [['prosti čas', 'free time'], ['konjiček', 'hobby'], ['pohodništvo', 'hiking'], ['kolesariti', 'to cycle', null, 'v'], ['igrati šah', 'to play chess', null, 'v'], ['igrati kitaro', 'to play the guitar', null, 'v'], ['fotografirati', 'to take photos', null, 'v'], ['družiti se s prijatelji', 'to spend time with friends', null, 'v'], ['fitnes', 'gym']],
  sum: 'rad (m) / rada (f) + verb = like doing (rad berem); igrati + accusative (igram nogomet, igram kitaro); frequency: pogosto, včasih, redko, nikoli, enkrat na teden.',
  body: ['**Kaj počneš v prostem času?** — *Kolesarim, fotografiram, družim se s prijatelji*.', '**Liking**: *rad / rada* + verb: *Rad berem*, *Rada plavam*.', '**How often**: *pogosto, včasih, redko, nikoli; enkrat na teden*.'],
  ex: [['Kaj počneš v prostem času? — Igram kitaro in kolesarim.', 'What do you do in your free time? I play the guitar and cycle.'], ['Rada berem.', 'I (f) like reading.']],
  drills: [{ p: 'I (m) like reading: ___ berem', a: ['rad', 'Rad'] }, { p: 'free time: prosti ___', a: ['čas', 'cas'] }, { p: 'once a week: enkrat na ___', a: ['teden'] }] });

const bg = leisure('bg', 21, { title: 'Свободно време: hobbies', can: ['Say what you do in your free time', 'Choose играя or свиря на', 'Say обичам да …'],
  words: [['свободно време', 'free time', 'svobodno vreme'], ['хоби', 'hobby', 'hobi'], ['карам колело', 'I ride a bike', 'karam kolelo', 'v'], ['играя шах', 'I play chess', 'igraya shah', 'v'], ['свиря на китара', 'I play the guitar', 'svirya na kitara', 'v'], ['снимам', 'I take photos; I film', 'snimam', 'v'], ['излизам с приятели', 'I go out with friends', 'izlizam s priyateli', 'v'], ['фитнес', 'gym', 'fitnes']],
  sum: 'играя for sports and games (играя футбол, шах) but свиря на for instruments (свиря на китара); обичам да + verb (обичам да чета); frequency: често, понякога, рядко, никога, веднъж седмично.',
  body: ['**Какво правиш в свободното си време?** — *Карам колело, снимам, излизам с приятели*.', '**Two kinds of “play”**: *играя* for sports and games, *свиря на* for instruments (*свиря на пиано*).', '**Liking**: *Обичам да чета*. **How often**: *често, понякога, рядко, никога; веднъж седмично*.'],
  ex: [['Какво правиш в свободното си време? — Свиря на китара и карам колело.', 'Kakvo pravish v svobodnoto si vreme? — Svirya na kitara i karam kolelo. — What do you do in your free time? I play the guitar and ride my bike.'], ['Обичам да чета.', 'Obicham da cheta. — I like reading.']],
  drills: [{ p: 'I play the guitar: ___ на китара', a: ['свиря', 'svirya'] }, { p: 'I like reading: Обичам да ___', a: ['чета', 'cheta'] }, { p: 'once a week: веднъж ___', a: ['седмично', 'sedmichno'] }],
  mistakes: [{ wrong: 'Играя на китара.', right: 'Свиря на китара.', why: 'Instruments take свиря; играя is for sports and games.' }] });

const et = leisure('et', 21, { title: 'Vaba aeg: hobbies', can: ['Say what you do in your free time', 'Say mulle meeldib + infinitive', 'Say how often: tihti, mõnikord, kord nädalas'],
  words: [['vaba aeg', 'free time'], ['hobi', 'hobby'], ['matkama', 'to hike', null, 'v'], ['rattaga sõitma', 'to cycle', null, 'v'], ['malet mängima', 'to play chess', null, 'v'], ['kitarri mängima', 'to play the guitar', null, 'v'], ['pildistama', 'to take photos', null, 'v'], ['sõpradega kohtuma', 'to meet friends', null, 'v'], ['jõusaal', 'gym']],
  sum: 'mängima + partitive (mängin jalgpalli, kitarri, malet); mulle meeldib + infinitive (mulle meeldib lugeda); frequency: tihti, mõnikord, harva, mitte kunagi, kord nädalas.',
  body: ['**Mida sa vabal ajal teed?** — *Sõidan rattaga, pildistan, kohtun sõpradega*.', '**Play**: *mängima* + partitive for games and instruments: *mängin jalgpalli*, *mängin kitarri*.', '**Liking**: *Mulle meeldib lugeda*. **How often**: *tihti, mõnikord, harva; kord nädalas*.'],
  ex: [['Mida sa vabal ajal teed? — Mängin kitarri ja sõidan rattaga.', 'What do you do in your free time? I play the guitar and cycle.'], ['Mulle meeldib lugeda.', 'I like reading.']],
  drills: [{ p: 'I like reading: Mulle meeldib ___', a: ['lugeda'] }, { p: 'once a week: kord ___', a: ['nädalas', 'nadalas'] }, { p: 'I play the guitar: Mängin ___', a: ['kitarri'] }] });

const lv = leisure('lv', 20, { title: 'Brīvais laiks: hobbies', can: ['Say what you do in your free time', 'Say man patīk + infinitive', 'Say how often: bieži, dažreiz, reizi nedēļā'],
  words: [['brīvais laiks', 'free time'], ['hobijs', 'hobby'], ['doties pārgājienā', 'to go hiking', null, 'v'], ['braukt ar velosipēdu', 'to cycle', null, 'v'], ['spēlēt šahu', 'to play chess', null, 'v'], ['spēlēt ģitāru', 'to play the guitar', null, 'v'], ['fotografēt', 'to take photos', null, 'v'], ['tikties ar draugiem', 'to meet friends', null, 'v'], ['sporta zāle', 'gym']],
  sum: 'spēlēt + accusative for games and instruments (spēlēt futbolu, ģitāru); man patīk + infinitive (man patīk lasīt); frequency: bieži, dažreiz, reti, nekad, reizi nedēļā.',
  body: ['**Ko tu dari brīvajā laikā?** — *Braucu ar velosipēdu, fotografēju, tiekos ar draugiem*.', '**Play**: *spēlēt* + accusative: *spēlēju futbolu*, *spēlēju ģitāru*.', '**Liking** with the dative: *Man patīk lasīt*. **How often**: *bieži, dažreiz, reti, nekad; reizi nedēļā*.'],
  ex: [['Ko tu dari brīvajā laikā? — Spēlēju ģitāru un braucu ar velosipēdu.', 'What do you do in your free time? I play the guitar and ride my bike.'], ['Man patīk lasīt.', 'I like reading.']],
  drills: [{ p: 'I like reading: Man patīk ___', a: ['lasīt', 'lasit'] }, { p: 'once a week: reizi ___', a: ['nedēļā', 'nedela'] }, { p: 'to play chess: spēlēt ___', a: ['šahu', 'sahu'] }] });

const lt = leisure('lt', 21, { title: 'Laisvalaikis: hobbies', can: ['Say what you do in your free time', 'Choose žaisti or groti', 'Say man patinka + infinitive'],
  words: [['laisvalaikis', 'free time'], ['pomėgis', 'hobby'], ['žygis', 'hike'], ['važinėti dviračiu', 'to ride a bike', null, 'v'], ['žaisti šachmatais', 'to play chess', null, 'v'], ['groti gitara', 'to play the guitar', null, 'v'], ['fotografuoti', 'to take photos', null, 'v'], ['susitikti su draugais', 'to meet friends', null, 'v'], ['sporto salė', 'gym']],
  sum: 'žaisti for sports and games (žaidžiu futbolą) but groti + instrumental for instruments (groju gitara); man patinka + infinitive (man patinka skaityti); frequency: dažnai, kartais, retai, niekada, kartą per savaitę.',
  body: ['**Ką veiki laisvalaikiu?** — *Važinėju dviračiu, fotografuoju, susitinku su draugais*.', '**Two kinds of “play”**: *žaisti* for sports and games, *groti* + instrumental for instruments (*groju pianinu*).', '**Liking**: *Man patinka skaityti*. **How often**: *dažnai, kartais, retai, niekada; kartą per savaitę*.'],
  ex: [['Ką veiki laisvalaikiu? — Groju gitara ir važinėju dviračiu.', 'What do you do in your free time? I play the guitar and ride my bike.'], ['Futbolą žaidžiu kartą per savaitę.', 'I play football once a week.']],
  drills: [{ p: 'I play the guitar: ___ gitara', a: ['groju', 'Groju'] }, { p: 'I like reading: Man patinka ___', a: ['skaityti'] }, { p: 'once a week: kartą per ___', a: ['savaitę', 'savaite'] }],
  mistakes: [{ wrong: 'Žaidžiu gitara.', right: 'Groju gitara.', why: 'Instruments take groti; žaisti is for sports and games.' }] });

const fi = leisure('fi', 20, { title: 'Vapaa-aika: hobbies', can: ['Say what you do in your free time', 'Choose pelata or soittaa', 'Say how often: usein, joskus, kerran viikossa'],
  words: [['vapaa-aika', 'free time'], ['harrastus', 'hobby'], ['vaeltaa', 'to hike', null, 'v'], ['pyöräillä', 'to cycle', null, 'v'], ['pelata shakkia', 'to play chess', null, 'v'], ['soittaa kitaraa', 'to play the guitar', null, 'v'], ['valokuvata', 'to take photos', null, 'v'], ['tavata ystäviä', 'to meet friends', null, 'v'], ['kuntosali', 'gym']],
  sum: 'pelata + partitive for games and sports (pelaan jalkapalloa) but soittaa + partitive for instruments (soitan kitaraa); tykätä + -sta (tykkään lukemisesta); frequency: usein, joskus, harvoin, ei koskaan, kerran viikossa.',
  body: ['**Mitä teet vapaa-ajalla?** — *Pyöräilen, valokuvaan, tapaan ystäviä*.', '**Two kinds of “play”**: *pelata* for games and sports, *soittaa* for instruments (*soitan pianoa*).', '**Liking**: *Tykkään lukemisesta* or *Pidän lukemisesta*. **How often**: *usein, joskus, harvoin; kerran viikossa*.'],
  ex: [['Mitä teet vapaa-ajalla? — Soitan kitaraa ja pyöräilen.', 'What do you do in your free time? I play the guitar and cycle.'], ['Pelaan jalkapalloa kerran viikossa.', 'I play football once a week.']],
  drills: [{ p: 'I play the guitar: ___ kitaraa', a: ['soitan', 'Soitan'] }, { p: 'I play football: ___ jalkapalloa', a: ['pelaan', 'Pelaan'] }, { p: 'once a week: kerran ___', a: ['viikossa'] }],
  mistakes: [{ wrong: 'Pelaan kitaraa.', right: 'Soitan kitaraa.', why: 'Instruments take soittaa; pelata is for games and sports.' }] });

const da = leisure('da', 20, { title: 'Fritid: hobbies', can: ['Say what you do in your free time', 'Say jeg kan godt lide at …', 'Say how often: tit, nogle gange, en gang om ugen'],
  words: [['fritid', 'free time'], ['hobby', 'hobby'], ['vandre', 'to hike', null, 'v'], ['cykle', 'to cycle', null, 'v'], ['spille skak', 'to play chess', null, 'v'], ['spille guitar', 'to play the guitar', null, 'v'], ['tage billeder', 'to take photos', null, 'v'], ['mødes med venner', 'to meet friends', null, 'v'], ['fitnesscenter', 'gym']],
  sum: 'spille for both games and instruments (spille fodbold, spille guitar); kan godt lide at + verb (jeg kan godt lide at læse); frequency: tit, nogle gange, sjældent, aldrig, en gang om ugen.',
  body: ['**Hvad laver du i din fritid?** — *Jeg cykler, jeg tager billeder, jeg mødes med venner*.', '**Liking an activity**: *Jeg kan godt lide at læse*; *Jeg elsker at danse*.', '**How often**: *tit, nogle gange, sjældent, aldrig; en gang om ugen*.'],
  ex: [['Hvad laver du i din fritid? — Jeg spiller guitar og cykler.', 'What do you do in your free time? I play the guitar and cycle.'], ['Jeg kan godt lide at læse.', 'I like reading.']],
  drills: [{ p: 'I like reading: Jeg kan godt lide ___ læse', a: ['at'] }, { p: 'once a week: en gang om ___', a: ['ugen'] }, { p: 'free time: ___', a: ['fritid'] }] });

const nb = leisure('nb', 21, { title: 'Fritid: hobbies', can: ['Say what you do in your free time', 'Say jeg liker å …', 'Say how often: ofte, noen ganger, en gang i uka'],
  words: [['fritid', 'free time'], ['hobby', 'hobby'], ['gå tur', 'to go for a walk; to hike', null, 'v'], ['sykle', 'to cycle', null, 'v'], ['spille sjakk', 'to play chess', null, 'v'], ['spille gitar', 'to play the guitar', null, 'v'], ['ta bilder', 'to take photos', null, 'v'], ['treffe venner', 'to meet friends', null, 'v'], ['treningssenter', 'gym']],
  sum: 'spille for both games and instruments (spille fotball, spille gitar); liker å + verb (jeg liker å lese); frequency: ofte, noen ganger, sjelden, aldri, en gang i uka.',
  body: ['**Hva gjør du på fritiden?** — *Jeg sykler, jeg går tur, jeg treffer venner*.', '**Liking an activity**: *Jeg liker å lese*; *Jeg elsker å danse*.', '**How often**: *ofte, noen ganger, sjelden, aldri; en gang i uka*.'],
  ex: [['Hva gjør du på fritiden? — Jeg spiller gitar og sykler.', 'What do you do in your free time? I play the guitar and cycle.'], ['Jeg liker å lese.', 'I like reading.']],
  drills: [{ p: 'I like reading: Jeg liker ___ lese', a: ['å', 'a'] }, { p: 'once a week: en gang i ___', a: ['uka', 'uken'] }, { p: 'to cycle: ___', a: ['sykle'] }] });

const is = leisure('is', 20, { title: 'Frítími: hobbies', can: ['Say what you do in your free time', 'Say spila á + instrument, tefla', 'Say mér finnst gaman að …'],
  words: [['frítími', 'free time'], ['áhugamál', 'hobby; interest'], ['ganga á fjöll', 'to go hiking in the mountains', null, 'v'], ['hjóla', 'to cycle', null, 'v'], ['tefla', 'to play chess', null, 'v'], ['spila á gítar', 'to play the guitar', null, 'v'], ['taka myndir', 'to take photos', null, 'v'], ['hitta vini', 'to meet friends', null, 'v'], ['líkamsræktarstöð', 'gym']],
  sum: 'spila + dative for games (spila fótbolta) but spila á + accusative for instruments (spila á gítar); chess has its own verb, tefla; mér finnst gaman að + verb (mér finnst gaman að lesa); frequency: oft, stundum, sjaldan, aldrei, einu sinni í viku.',
  body: ['**Hvað gerir þú í frítímanum?** — *Ég hjóla, tek myndir, hitti vini*.', '**Play**: *spila fótbolta* (games), *spila á gítar / á píanó* (instruments); chess: *tefla*.', '**Liking**: *Mér finnst gaman að lesa*. **How often**: *oft, stundum, sjaldan, aldrei; einu sinni í viku*.'],
  ex: [['Hvað gerir þú í frítímanum? — Ég spila á gítar og hjóla.', 'What do you do in your free time? I play the guitar and cycle.'], ['Mér finnst gaman að lesa.', 'I like reading.']],
  drills: [{ p: 'I play the guitar: Ég spila ___ gítar', a: ['á', 'a'] }, { p: 'I like reading: Mér finnst gaman ___ lesa', a: ['að', 'ad'] }, { p: 'to play chess: ___', a: ['tefla'] }] });

const af = leisure('af', 20, { title: 'Vrye tyd: hobbies', can: ['Say what you do in your free time', 'Use graag + verb', 'Say how often: dikwels, soms, een keer per week'],
  words: [['vrye tyd', 'free time'], ['stokperdjie', 'hobby'], ['stap', 'to hike; to walk', null, 'v'], ['fietsry', 'to cycle', null, 'v'], ['skaak speel', 'to play chess', null, 'v'], ['kitaar speel', 'to play the guitar', null, 'v'], ['foto’s neem', 'to take photos', null, 'v'], ['met vriende kuier', 'to hang out with friends', null, 'v'], ['gimnasium', 'gym']],
  sum: 'speel for both games and instruments (sokker speel, kitaar speel); verb + graag (ek lees graag = I like reading); frequency: dikwels, soms, selde, nooit, een keer per week.',
  body: ['**Wat doen jy in jou vrye tyd?** — *Ek ry fiets, ek neem foto’s, ek kuier met vriende*.', '**Liking**: verb + *graag*: *Ek lees graag*, *Ek swem graag*.', '**How often**: *dikwels, soms, selde, nooit; een keer per week*.'],
  ex: [['Wat doen jy in jou vrye tyd? — Ek speel kitaar en ek ry fiets.', 'What do you do in your free time? I play the guitar and I ride my bike.'], ['Ek lees graag.', 'I like reading.']],
  drills: [{ p: 'I like reading: Ek lees ___', a: ['graag'] }, { p: 'hobby: ___', a: ['stokperdjie'] }, { p: 'once a week: een keer per ___', a: ['week'] }] });

const sq = leisure('sq', 18, { title: 'Koha e lirë: hobbies', can: ['Say what you do in your free time', 'Choose luaj or i bie', 'Say më pëlqen të …'],
  words: [['koha e lirë', 'free time'], ['hobi', 'hobby'], ['ecje në mal', 'hiking'], ['ngas biçikletën', 'I ride a bike', null, 'v'], ['luaj shah', 'I play chess', null, 'v'], ['i bie kitarës', 'I play the guitar', null, 'v'], ['bëj fotografi', 'I take photos', null, 'v'], ['dal me shokët', 'I go out with friends', null, 'v'], ['palestër', 'gym']],
  sum: 'luaj for sports and games (luaj futboll, shah) but i bie + dative for instruments (i bie kitarës, i bie pianos); më pëlqen të + subjunctive (më pëlqen të lexoj); frequency: shpesh, ndonjëherë, rrallë, kurrë, një herë në javë.',
  body: ['**Çfarë bën në kohën e lirë?** — *Ngas biçikletën, bëj fotografi, dal me shokët*.', '**Two kinds of “play”**: *luaj* for sports and games, *i bie* + dative for instruments (literally “I strike the guitar”).', '**Liking**: *Më pëlqen të lexoj*. **How often**: *shpesh, ndonjëherë, rrallë, kurrë; një herë në javë*.'],
  ex: [['Çfarë bën në kohën e lirë? — I bie kitarës dhe ngas biçikletën.', 'What do you do in your free time? I play the guitar and ride my bike.'], ['Luaj futboll një herë në javë.', 'I play football once a week.']],
  drills: [{ p: 'I like reading: Më pëlqen të ___', a: ['lexoj'] }, { p: 'once a week: një herë në ___', a: ['javë', 'jave'] }, { p: 'I play football: ___ futboll', a: ['luaj', 'Luaj'] }] });

const mk = leisure('mk', 20, { title: 'Слободно време: hobbies', can: ['Say what you do in your free time', 'Choose играм or свирам', 'Say сакам да …'],
  words: [['слободно време', 'free time', 'slobodno vreme'], ['хоби', 'hobby', 'hobi'], ['планинарење', 'hiking', 'planinarenje'], ['возам велосипед', 'I ride a bike', 'vozam velosiped', 'v'], ['играм шах', 'I play chess', 'igram šah', 'v'], ['свирам гитара', 'I play the guitar', 'sviram gitara', 'v'], ['фотографирам', 'I take photos', 'fotografiram', 'v'], ['излегувам со пријатели', 'I go out with friends', 'izleguvam so prijateli', 'v'], ['теретана', 'gym', 'teretana']],
  sum: 'играм for sports and games (играм фудбал, шах) but свирам for instruments (свирам гитара); сакам да + verb (сакам да читам); frequency: често, понекогаш, ретко, никогаш, еднаш неделно.',
  body: ['**Што правиш во слободното време?** — *Возам велосипед, фотографирам, излегувам со пријатели*.', '**Two kinds of “play”**: *играм* for sports and games, *свирам* for instruments (*свирам пијано*).', '**Liking**: *Сакам да читам*. **How often**: *често, понекогаш, ретко, никогаш; еднаш неделно*.'],
  ex: [['Што правиш во слободното време? — Свирам гитара и возам велосипед.', 'Što praviš vo slobodnoto vreme? — Sviram gitara i vozam velosiped. — What do you do in your free time? I play the guitar and ride my bike.'], ['Сакам да читам.', 'Sakam da čitam. — I like reading.']],
  drills: [{ p: 'I play the guitar: ___ гитара', a: ['свирам', 'sviram'] }, { p: 'I like reading: Сакам да ___', a: ['читам', 'čitam', 'citam'] }, { p: 'once a week: еднаш ___', a: ['неделно', 'nedelno'] }] });

const be = leisure('be', 20, { title: 'Вольны час: hobbies', can: ['Say what you do in your free time', 'Choose гуляць у or іграць на', 'Say how often: часта, часам, раз на тыдзень'],
  words: [['вольны час', 'free time', 'volny čas'], ['хобі', 'hobby', 'chobi'], ['паход', 'hike', 'pachod'], ['катацца на ровары', 'to ride a bike', 'katacca na rovary', 'v'], ['гуляць у шахматы', 'to play chess', 'hulać u šachmaty', 'v'], ['іграць на гітары', 'to play the guitar', 'ihrać na hitary', 'v'], ['фатаграфаваць', 'to take photos', 'fatahrafavać', 'v'], ['сустракацца з сябрамі', 'to meet friends', 'sustrakacca z siabrami', 'v'], ['спартзала', 'gym', 'spartzala']],
  sum: 'гуляць у + accusative for games and sports (гуляць у футбол, у шахматы) but іграць на + locative for instruments (іграць на гітары); любіць + infinitive (люблю чытаць); frequency: часта, часам, рэдка, ніколі не, раз на тыдзень.',
  body: ['**Што ты робіш у вольны час?** — *Катаюся на ровары, фатаграфую, сустракаюся з сябрамі*.', '**Two kinds of “play”**: *гуляць у* for games and sports, *іграць на* for instruments (*іграць на піяніна*).', '**How often**: *часта, часам, рэдка, ніколі не …; раз на тыдзень*.'],
  ex: [['Што ты робіш у вольны час? — Іграю на гітары і катаюся на ровары.', 'Što ty robiš u volny čas? — Ihraju na hitary i katajusia na rovary. — What do you do in your free time? I play the guitar and ride my bike.'], ['Я гуляю ў футбол раз на тыдзень.', 'Ja huliaju ŭ futbol raz na tydzień. — I play football once a week.']],
  drills: [{ p: 'play the guitar: іграць ___ гітары', a: ['на', 'na'] }, { p: 'play football: гуляць ___ футбол', a: ['у', 'ў', 'u', 'ŭ'] }, { p: 'once a week: раз на ___', a: ['тыдзень', 'tydzień', 'tydzien'] }] });

const cs = leisure('cs', 21, { title: 'Volný čas: hobbies', can: ['Say what you do in your free time', 'Use hrát / hrát na + accusative', 'Say rád / ráda + verb'],
  words: [['volný čas', 'free time'], ['koníček', 'hobby'], ['turistika', 'hiking'], ['jezdit na kole', 'to ride a bike', null, 'v'], ['hrát šachy', 'to play chess', null, 'v'], ['hrát na kytaru', 'to play the guitar', null, 'v'], ['fotit', 'to take photos', null, 'v'], ['scházet se s přáteli', 'to meet up with friends', null, 'v'], ['posilovna', 'gym']],
  sum: 'hrát + accusative for games (hrát fotbal, šachy) but hrát na + accusative for instruments (hrát na kytaru); rád / ráda + verb (rád čtu = I like reading); frequency: často, někdy, zřídka, nikdy, jednou týdně.',
  body: ['**Co děláš ve volném čase?** — *Jezdím na kole, fotím, scházím se s přáteli*.', '**Play**: *hrát fotbal* (games), *hrát na kytaru / na klavír* (instruments).', '**Liking**: *rád / ráda* + verb: *Rád čtu*, *Ráda plavu*. **How often**: *často, někdy, zřídka, nikdy; jednou týdně*.'],
  ex: [['Co děláš ve volném čase? — Hraju na kytaru a jezdím na kole.', 'What do you do in your free time? I play the guitar and ride my bike.'], ['Rád čtu.', 'I (m) like reading.']],
  drills: [{ p: 'I play the guitar: Hraju ___ kytaru', a: ['na'] }, { p: 'I (m) like reading: ___ čtu', a: ['rád', 'rad', 'Rád'] }, { p: 'once a week: jednou ___', a: ['týdně', 'tydne'] }] });

const hu = leisure('hu', 19, { title: 'Szabadidő: hobbies', can: ['Say what you do in your free time', 'Use activity verbs: gitározik, sakkozik, focizik', 'Say szeretek + infinitive'],
  words: [['szabadidő', 'free time'], ['hobbi', 'hobby'], ['túrázik', 'to hike', null, 'v'], ['biciklizik', 'to cycle', null, 'v'], ['sakkozik', 'to play chess', null, 'v'], ['gitározik', 'to play the guitar', null, 'v'], ['fényképez', 'to take photos', null, 'v'], ['focizik', 'to play football', null, 'v'], ['edzőterem', 'gym']],
  sum: 'Hungarian makes verbs from the activity: gitározik (play the guitar), zongorázik (piano), sakkozik (chess), focizik (football); szeretek + infinitive (szeretek olvasni); frequency: gyakran, néha, ritkán, soha, hetente egyszer.',
  body: ['**Mit csinálsz szabadidődben?** — *Biciklizem, fényképezek, túrázom*.', '**Activity verbs** with *-zik*: *gitározom, zongorázom, sakkozom, focizom* (no separate “play” verb needed).', '**Liking**: *Szeretek olvasni*. **How often**: *gyakran, néha, ritkán, soha; hetente egyszer*.'],
  ex: [['Mit csinálsz szabadidődben? — Gitározom és biciklizem.', 'What do you do in your free time? I play the guitar and cycle.'], ['Hetente egyszer focizom.', 'I play football once a week.']],
  drills: [{ p: 'I like reading: Szeretek ___', a: ['olvasni'] }, { p: 'I play the guitar: ___', a: ['gitározom', 'gitarozom', 'Gitározom'] }, { p: 'once a week: hetente ___', a: ['egyszer'] }] });

export const EXT_LEISURE_2 = { ro, ca, gl, sk, hr, sr, sl, bg, et, lv, lt, fi, da, nb, is, af, sq, mk, be, cs, hu };
