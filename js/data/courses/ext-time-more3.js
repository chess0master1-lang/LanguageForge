// Time and dates (unit 14) for Czech, Slovak, Slovene, Serbian, Croatian, Bulgarian, Estonian, Lithuanian, Latvian and
// Finnish. Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const QS = [{ q: 'When does it leave?', a: ['10:15', 'a quarter past ten', 'quarter past ten', 'at a quarter past ten'] }];
const D = (q, a) => ({ u: 14, level: 'A1', title: 'At the station', lines: [['A', q[0], q[1]], ['B', a[0], a[1]]], qs: QS });
const T = (id, summary, body, examples, mistakes, drills) => ({ id, u: 14, level: 'A1', title: 'Time and dates', summary, body, examples, mistakes, drills });
const U = (title, can) => [{ n: 14, level: 'A1', title, goal: 'Tell the time and give days and dates.', can }];

const cs = {
  units: U('Kolik je hodin? Time and dates', ['Say je jedna, jsou tři, je pět hodin', 'Say čtvrt na čtyři, půl čtvrté, tři čtvrtě na čtyři', 'Say ve tři, v pondělí, dvanáctého října']),
  vocab: [V('kolik je hodin', 'what time is it?', 'phrase', 'time', 14, {}), V('čtvrt', 'quarter', 'n', 'time', 14, {}), V('půl', 'half', 'n', 'time', 14, {}), V('tři čtvrtě', 'three quarters', 'phrase', 'time', 14, {}), V('pondělí', 'Monday', 'n', 'time', 14, {})],
  grammar: [T('cs-time-dates', 'Kolik je hodin? — Je jedna, jsou tři (hodiny), je pět (hodin); quarters count towards the next hour: čtvrt na čtyři (3:15), půl čtvrté (3:30), tři čtvrtě na čtyři (3:45); at = ve tři, v pět, v půl čtvrté; dates: dvanáctého října; v pondělí, každé pondělí.',
    ['**Kolik je hodin?** — *Je jedna. Jsou dvě / tři / čtyři* (hodiny). *Je pět* (hodin).', 'Quarters count **towards the next hour**: *čtvrt na čtyři* (3:15), *půl čtvrté* (3:30, with the ordinal in the genitive), *tři čtvrtě na čtyři* (3:45). Digital style is common too: *patnáct třicet*.', '**At** a time: **v / ve** + accusative: *ve tři, v pět, v půl čtvrté*. *ráno, odpoledne, večer*.', '**Dates**: ordinal in the genitive: *dvanáctého října*. **Days**: *v pondělí* (on Monday), *každé pondělí* (every Monday).'],
    [['Kolik je hodin? Je půl čtvrté.', 'What time is it? It’s half past three.'], ['Schůzka je v pondělí v deset ráno.', 'The meeting is on Monday at ten in the morning.'], ['Narodil jsem se dvanáctého října 1998.', 'I was born on 12 October 1998.']],
    [{ wrong: 'půl třetí (meaning 3:30)', right: 'půl čtvrté', why: 'Czech counts towards the next hour: půl čtvrté is 3:30.' }, { wrong: 'jsou pět', right: 'je pět', why: 'From five up, the verb is singular: je pět hodin.' }],
    [{ p: '3:30: půl ___', a: ['čtvrté', 'ctvrte'] }, { p: '3:15: ___ na čtyři', a: ['čtvrt', 'ctvrt'] }, { p: 'at three: ___ tři', a: ['ve'] }, { p: 'on Monday: v ___', a: ['pondělí', 'pondeli'] }])],
  dialogues: [D(['V kolik jede vlak do Brna?', 'What time does the train to Brno leave?'], ['Ve čtvrt na jedenáct.', 'At a quarter past ten.'])],
};

const sk = {
  units: U('Koľko je hodín? Time and dates', ['Say je jedna, sú tri, je päť hodín', 'Say štvrť na štyri, pol štvrtej, tri štvrte na štyri', 'Say o tretej, v pondelok, dvanásteho októbra']),
  vocab: [V('koľko je hodín', 'what time is it?', 'phrase', 'time', 14, {}), V('štvrť', 'quarter', 'n', 'time', 14, {}), V('pol', 'half', 'n', 'time', 14, {}), V('pondelok', 'Monday', 'n', 'time', 14, {})],
  grammar: [T('sk-time-dates', 'Koľko je hodín? — Je jedna, sú tri, je päť; štvrť na štyri (3:15), pol štvrtej (3:30), tri štvrte na štyri (3:45); at = o + locative: o tretej, o pol štvrtej; dates: dvanásteho októbra; v pondelok, každý pondelok.',
    ['**Koľko je hodín?** — *Je jedna. Sú dve / tri / štyri. Je päť.*', 'Quarters count **towards the next hour**: *štvrť na štyri* (3:15), *pol štvrtej* (3:30), *tri štvrte na štyri* (3:45).', '**At** a time: **o** + locative ordinal: *o tretej, o piatej, o pol štvrtej*. *ráno, popoludní, večer*.', '**Dates**: *dvanásteho októbra*. **Days**: *v pondelok* (on Monday), *každý pondelok* (every Monday).'],
    [['Koľko je hodín? Je pol štvrtej.', 'What time is it? It’s half past three.'], ['Stretnutie je v pondelok o desiatej ráno.', 'The meeting is on Monday at ten in the morning.'], ['Narodil som sa dvanásteho októbra 1998.', 'I was born on 12 October 1998.']],
    [{ wrong: 'pol tretej (meaning 3:30)', right: 'pol štvrtej', why: 'Slovak counts towards the next hour: pol štvrtej is 3:30.' }, { wrong: 'o tri', right: 'o tretej', why: 'After o, clock times use the ordinal in the locative.' }],
    [{ p: '3:30: pol ___', a: ['štvrtej', 'stvrtej'] }, { p: 'at three: o ___', a: ['tretej'] }, { p: '3:15: ___ na štyri', a: ['štvrť', 'stvrt'] }, { p: 'on Monday: v ___', a: ['pondelok'] }])],
  dialogues: [D(['O koľkej ide vlak do Košíc?', 'What time does the train to Košice leave?'], ['O štvrť na jedenásť.', 'At a quarter past ten.'])],
};

const sl = {
  units: U('Koliko je ura? Time and dates', ['Say ura je tri, četrt na štiri, pol štirih, tri četrt na štiri', 'Say ob treh, ob pol štirih', 'Say v ponedeljek, ob ponedeljkih, dvanajstega oktobra']),
  vocab: [V('koliko je ura', 'what time is it?', 'phrase', 'time', 14, {}), V('četrt', 'quarter', 'n', 'time', 14, {}), V('pol', 'half', 'n', 'time', 14, {}), V('ob', 'at (with times)', 'prep', 'time', 14, {}), V('ponedeljek', 'Monday', 'n', 'time', 14, {})],
  grammar: [T('sl-time-dates', 'Koliko je ura? — Ura je tri; četrt na štiri (3:15), pol štirih (3:30), tri četrt na štiri (3:45); at = ob + locative: ob treh, ob pol štirih; dates: dvanajstega oktobra; v ponedeljek (on Monday), ob ponedeljkih (on Mondays).',
    ['**Koliko je ura?** — *Ura je tri.* (*Ura je ena.*)', 'Quarters count **towards the next hour**: *četrt na štiri* (3:15), *pol štirih* (3:30), *tri četrt na štiri* (3:45). Digital style: *petnajst trideset*.', '**At** a time: **ob** + locative: *ob treh, ob petih, ob pol štirih*. *zjutraj, popoldne, zvečer*.', '**Dates**: *dvanajstega oktobra*. **Days**: *v ponedeljek* (on Monday), *ob ponedeljkih* (on Mondays).'],
    [['Koliko je ura? Pol štirih.', 'What time is it? Half past three.'], ['Sestanek je v ponedeljek ob desetih zjutraj.', 'The meeting is on Monday at ten in the morning.'], ['Rodil sem se dvanajstega oktobra 1998.', 'I was born on 12 October 1998.']],
    [{ wrong: 'pol treh (meaning 3:30)', right: 'pol štirih', why: 'Slovene counts towards the next hour: pol štirih is 3:30.' }],
    [{ p: '3:30: pol ___', a: ['štirih', 'stirih'] }, { p: 'at three: ___ treh', a: ['ob'] }, { p: 'on Mondays: ob ___', a: ['ponedeljkih'] }, { p: '3:15: ___ na štiri', a: ['četrt', 'cetrt'] }])],
  dialogues: [D(['Kdaj odpelje vlak v Maribor?', 'When does the train to Maribor leave?'], ['Ob četrt na enajst.', 'At a quarter past ten.'])],
};

const sr = {
  units: U('Koliko je sati? Time and dates', ['Say tri sata, pola četiri, četvrt do četiri', 'Say u tri, u pola četiri', 'Say u ponedeljak, ponedeljkom, dvanaestog oktobra']),
  vocab: [V('koliko je sati', 'what time is it?', 'phrase', 'time', 14, {}), V('pola', 'half', 'n', 'time', 14, {}), V('četvrt', 'quarter', 'n', 'time', 14, {}), V('ponedeljak', 'Monday', 'n', 'time', 14, {}), V('ponedeljkom', 'on Mondays', 'adv', 'time', 14, {})],
  grammar: [T('sr-time-dates', 'Koliko je sati? — Tri su sata / Pet je sati; tri i četvrt (3:15), pola četiri (3:30), četvrt do četiri (3:45); at = u tri, u pola četiri; dates: dvanaestog oktobra; u ponedeljak (on Monday), ponedeljkom (on Mondays).',
    ['**Koliko je sati?** — *Jedan je sat. Tri su sata. Pet je sati.* Digital style is very common: *petnaest i trideset*.', 'Minutes: *tri i deset* (3:10), *tri i četvrt* or *tri i petnaest* (3:15); **pola** + next hour = half past: *pola četiri* (3:30); *četvrt do četiri* (3:45), *deset do četiri* (3:50).', '**At** a time: **u**: *u tri, u pola četiri*. *ujutru, popodne, uveče*.', '**Dates**: *dvanaestog oktobra*. **Days**: *u ponedeljak* (on Monday), *ponedeljkom* (on Mondays).'],
    [['Koliko je sati? Pola četiri.', 'What time is it? Half past three.'], ['Sastanak je u ponedeljak u deset ujutru.', 'The meeting is on Monday at ten in the morning.'], ['Rođen sam dvanaestog oktobra 1998.', 'I was born on 12 October 1998.']],
    [{ wrong: 'pola tri (meaning 3:30)', right: 'pola četiri', why: 'Half past uses the coming hour: pola četiri is 3:30.' }],
    [{ p: '3:30: pola ___', a: ['četiri', 'cetiri'] }, { p: 'at three: ___ tri', a: ['u'] }, { p: '3:45: četvrt ___ četiri', a: ['do'] }, { p: 'on Mondays: ___', a: ['ponedeljkom'] }])],
  dialogues: [D(['U koliko sati polazi voz za Novi Sad?', 'What time does the train to Novi Sad leave?'], ['U deset i petnaest.', 'At a quarter past ten.'])],
};

const hr = {
  units: U('Koliko je sati? Time and dates', ['Say tri sata, pola četiri, četvrt do četiri', 'Say u tri, u pola četiri', 'Say u ponedjeljak, ponedjeljkom, dvanaestog listopada']),
  vocab: [V('koliko je sati', 'what time is it?', 'phrase', 'time', 14, {}), V('pola', 'half', 'n', 'time', 14, {}), V('četvrt', 'quarter', 'n', 'time', 14, {}), V('ponedjeljak', 'Monday', 'n', 'time', 14, {}), V('listopad', 'October', 'n', 'time', 14, {})],
  grammar: [T('hr-time-dates', 'Koliko je sati? — Tri su sata / Pet je sati; tri i četvrt (3:15), pola četiri (3:30), četvrt do četiri (3:45); at = u tri, u pola četiri; Croatian month names: siječanj … listopad (October) … prosinac; dates: dvanaestog listopada; u ponedjeljak, ponedjeljkom.',
    ['**Koliko je sati?** — *Jedan je sat. Tri su sata. Pet je sati.* Digital style: *petnaest i trideset*.', 'Minutes: *tri i četvrt* (3:15); **pola** + next hour = half past: *pola četiri* (3:30); *četvrt do četiri* (3:45).', '**At** a time: **u**: *u tri, u pola četiri*. *ujutro, poslijepodne, navečer*.', 'Croatian has its own **month names**: *siječanj, veljača, ožujak, travanj, svibanj, lipanj, srpanj, kolovoz, rujan, listopad* (October), *studeni, prosinac*. **Dates**: *dvanaestog listopada*. **Days**: *u ponedjeljak* (on Monday), *ponedjeljkom* (on Mondays).'],
    [['Koliko je sati? Pola četiri.', 'What time is it? Half past three.'], ['Sastanak je u ponedjeljak u deset ujutro.', 'The meeting is on Monday at ten in the morning.'], ['Rođen sam dvanaestog listopada 1998.', 'I was born on 12 October 1998.']],
    [{ wrong: 'dvanaestog oktobra (in Croatian)', right: 'dvanaestog listopada', why: 'Croatian uses its own month names: listopad = October.' }],
    [{ p: '3:30: pola ___', a: ['četiri', 'cetiri'] }, { p: 'at three: ___ tri', a: ['u'] }, { p: 'October (Croatian): ___', a: ['listopad'] }, { p: 'on Mondays: ___', a: ['ponedjeljkom'] }])],
  dialogues: [D(['U koliko sati polazi vlak za Split?', 'What time does the train to Split leave?'], ['U deset i petnaest.', 'At a quarter past ten.'])],
};

const bg = {
  units: U('Колко е часът? Time and dates', ['Say часът е три, три и половина, четири без четвърт', 'Say в три часа', 'Say в понеделник, на дванадесети октомври']),
  vocab: [V('колко е часът', 'what time is it?', 'phrase', 'time', 14, { tr: 'kolko e chasat' }), V('половина', 'half', 'n', 'time', 14, { tr: 'polovina' }), V('четвърт', 'quarter', 'n', 'time', 14, { tr: 'chetvart' }), V('без', 'without; (with times) to', 'prep', 'time', 14, { tr: 'bez' }), V('понеделник', 'Monday', 'n', 'time', 14, { tr: 'ponedelnik' })],
  grammar: [T('bg-time-dates', 'Колко е часът? — Часът е три; три и петнадесет / три и четвърт (3:15), три и половина (3:30), четири без четвърт (3:45); at = в три (часа); dates: на дванадесети октомври; в понеделник (on Monday), всеки понеделник (every Monday).',
    ['**Колко е часът?** — *Часът е три.* (*Часът е един.*)', 'Minutes: *три и десет* (3:10), *три и четвърт* (3:15), *три и половина* (3:30), *четири без четвърт* (3:45), *четири без десет* (3:50).', '**At** a time: **в**: *в три часа, в три и половина*. *сутринта, следобед, вечерта*.', '**Dates**: *на дванадесети октомври*. **Days**: *в понеделник* (on Monday), *всеки понеделник* (every Monday).'],
    [['Колко е часът? Три и половина.', 'Kolko e chasat? Tri i polovina. — What time is it? Half past three.'], ['Срещата е в понеделник в десет сутринта.', 'Sreshtata e v ponedelnik v deset sutrinta. — The meeting is on Monday at ten in the morning.'], ['Роден съм на дванадесети октомври 1998 г.', 'Roden sam na dvanadeseti oktomvri 1998 g. — I was born on 12 October 1998.']],
    [{ wrong: 'три без четвърт (meaning 3:45)', right: 'четири без четвърт', why: 'Before the hour, name the coming hour: четири без четвърт is 3:45.' }],
    [{ p: '3:30: три и ___', a: ['половина', 'polovina'] }, { p: '3:45: четири ___ четвърт', a: ['без', 'bez'] }, { p: 'at three: ___ три часа', a: ['в', 'v'] }, { p: 'Monday: ___', a: ['понеделник', 'ponedelnik'] }])],
  dialogues: [D(['В колко часа тръгва влакът за Пловдив?', 'V kolko chasa tragva vlakat za Plovdiv? — What time does the train to Plovdiv leave?'], ['В десет и петнадесет.', 'V deset i petnadeset. — At a quarter past ten.'])],
};

const et = {
  units: U('Mis kell on? Time and dates', ['Say kell on kolm, veerand neli, pool neli, kolmveerand neli', 'Say kell kolm for “at three”', 'Say esmaspäeval, esmaspäeviti, kaheteistkümnendal oktoobril']),
  vocab: [V('mis kell on', 'what time is it?', 'phrase', 'time', 14, {}), V('veerand', 'quarter', 'n', 'time', 14, {}), V('pool', 'half', 'n', 'time', 14, {}), V('kolmveerand', 'three quarters', 'n', 'time', 14, {}), V('esmaspäeval', 'on Monday', 'adv', 'time', 14, {})],
  grammar: [T('et-time-dates', 'Mis kell on? — Kell on kolm; quarters count towards the next hour: veerand neli (3:15), pool neli (3:30), kolmveerand neli (3:45); at = kell kolm; dates: kaheteistkümnendal oktoobril; esmaspäeval (on Monday), esmaspäeviti (on Mondays).',
    ['**Mis kell on?** — *Kell on kolm.*', 'Quarters count **towards the next hour**: *veerand neli* (3:15), *pool neli* (3:30), *kolmveerand neli* (3:45). Minutes: *kümme minutit läbi kolme* (3:10).', '**At** a time: *kell kolm* (no preposition). *hommikul, päeval, õhtul*.', '**Dates**: ordinal in the adessive: *kaheteistkümnendal oktoobril* (written *12. oktoobril*). **Days**: *esmaspäeval* (on Monday), *esmaspäeviti* (on Mondays).'],
    [['Mis kell on? Pool neli.', 'What time is it? Half past three.'], ['Koosolek on esmaspäeval kell kümme hommikul.', 'The meeting is on Monday at ten in the morning.'], ['Ma sündisin 12. oktoobril 1998.', 'I was born on 12 October 1998.']],
    [{ wrong: 'pool kolm (meaning 3:30)', right: 'pool neli', why: 'Estonian counts towards the next hour: pool neli is 3:30.' }],
    [{ p: '3:30: pool ___', a: ['neli'] }, { p: '3:15: ___ neli', a: ['veerand'] }, { p: 'on Monday: ___', a: ['esmaspäeval', 'esmaspaeval'] }, { p: 'What time is it? Mis ___ on?', a: ['kell'] }])],
  dialogues: [D(['Mis kell rong Tartusse väljub?', 'What time does the train to Tartu leave?'], ['Veerand üksteist.', 'At a quarter past ten.'])],
};

const lt = {
  units: U('Kelinta valanda? Time and dates', ['Say trečia valanda, pusė keturių, be ketvirčio keturios', 'Say trečią valandą for “at three”', 'Say pirmadienį, pirmadieniais, spalio dvyliktą']),
  vocab: [V('kelinta valanda', 'what time is it?', 'phrase', 'time', 14, {}), V('pusė', 'half', 'n', 'time', 14, {}), V('ketvirtis', 'quarter', 'n', 'time', 14, {}), V('pirmadienį', 'on Monday', 'adv', 'time', 14, {}), V('pirmadieniais', 'on Mondays', 'adv', 'time', 14, {})],
  grammar: [T('lt-time-dates', 'Kelinta valanda? / Kiek valandų? — Trečia (valanda); ketvirtis po trijų (3:15), pusė keturių (3:30), be ketvirčio keturios (3:45); at = accusative: trečią valandą, pusę keturių; dates: spalio dvyliktą (dieną); pirmadienį, pirmadieniais.',
    ['**Kelinta valanda?** or **Kiek valandų?** — *Trečia (valanda).* Hours use feminine ordinals.', 'Minutes: *ketvirtis po trijų* (3:15), **pusė** + next hour in the genitive: *pusė keturių* (3:30), *be ketvirčio keturios* (3:45), *be dešimt keturios* (3:50).', '**At** a time: the **accusative**: *trečią valandą, pusę keturių*. *ryte, dieną, vakare*.', '**Dates**: month in the genitive + ordinal: *spalio dvyliktą (dieną)*. **Days**: *pirmadienį* (on Monday), *pirmadieniais* (on Mondays).'],
    [['Kelinta valanda? Pusė keturių.', 'What time is it? Half past three.'], ['Susitikimas pirmadienį dešimtą valandą ryte.', 'The meeting is on Monday at ten in the morning.'], ['Gimiau 1998 metų spalio dvyliktą.', 'I was born on 12 October 1998.']],
    [{ wrong: 'pusė trijų (meaning 3:30)', right: 'pusė keturių', why: 'Lithuanian counts towards the next hour: pusė keturių is 3:30.' }],
    [{ p: '3:30: pusė ___', a: ['keturių', 'keturiu'] }, { p: 'on Monday: ___', a: ['pirmadienį', 'pirmadieni'] }, { p: 'on Mondays: ___', a: ['pirmadieniais'] }, { p: '3:45: be ___ keturios', a: ['ketvirčio', 'ketvircio'] }])],
  dialogues: [D(['Kada išvyksta traukinys į Kauną?', 'When does the train to Kaunas leave?'], ['Dešimtą penkiolika.', 'At ten fifteen.'])],
};

const lv = {
  units: U('Cik ir pulkstenis? Time and dates', ['Say pulkstenis ir trīs, pusčetri, bez ceturkšņa četri', 'Say pulksten trijos for “at three”', 'Say pirmdien, pirmdienās, divpadsmitajā oktobrī']),
  vocab: [V('cik ir pulkstenis', 'what time is it?', 'phrase', 'time', 14, {}), V('pusčetri', 'half past three', 'n', 'time', 14, {}), V('ceturksnis', 'quarter', 'n', 'time', 14, {}), V('pirmdien', 'on Monday', 'adv', 'time', 14, {}), V('pirmdienās', 'on Mondays', 'adv', 'time', 14, {})],
  grammar: [T('lv-time-dates', 'Cik ir pulkstenis? — Pulkstenis ir trīs; ceturksnis pāri trijiem (3:15), pusčetri (3:30), bez ceturkšņa četri (3:45); at = pulksten + locative: pulksten trijos, pusčetros; dates: divpadsmitajā oktobrī; pirmdien (on Monday), pirmdienās (on Mondays).',
    ['**Cik ir pulkstenis?** — *Pulkstenis ir trīs.*', 'Minutes: *desmit pāri trijiem* (3:10), *ceturksnis pāri trijiem* (3:15); **pus-** + next hour = half past: *pusčetri* (3:30); *bez ceturkšņa četri* (3:45).', '**At** a time: *pulksten* + locative: *pulksten trijos, pusčetros*. *no rīta, dienā, vakarā*.', '**Dates**: ordinal in the locative: *divpadsmitajā oktobrī*. **Days**: *pirmdien* (on Monday), *pirmdienās* (on Mondays).'],
    [['Cik ir pulkstenis? Pusčetri.', 'What time is it? Half past three.'], ['Sapulce ir pirmdien pulksten desmitos no rīta.', 'The meeting is on Monday at ten in the morning.'], ['Es piedzimu 1998. gada divpadsmitajā oktobrī.', 'I was born on 12 October 1998.']],
    [{ wrong: 'pustrīs (meaning 3:30)', right: 'pusčetri', why: 'Latvian counts towards the next hour: pusčetri is 3:30.' }],
    [{ p: '3:30: pus___', a: ['četri', 'cetri'] }, { p: 'at three: pulksten ___', a: ['trijos'] }, { p: 'on Monday: ___', a: ['pirmdien'] }, { p: '3:45: bez ___ četri', a: ['ceturkšņa', 'ceturksna'] }])],
  dialogues: [D(['Cikos atiet vilciens uz Jelgavu?', 'What time does the train to Jelgava leave?'], ['Ceturksnis pāri desmitiem.', 'At a quarter past ten.'])],
};

const fi = {
  units: U('Paljonko kello on? Time and dates', ['Say kello on kolme, varttia yli kolme, puoli neljä, varttia vaille neljä', 'Say kello kolme / kolmelta for “at three”', 'Say maanantaina, maanantaisin, kahdentenatoista lokakuuta']),
  vocab: [V('paljonko kello on', 'what time is it?', 'phrase', 'time', 14, { forms: ['mitä kello on'] }), V('vartti', 'quarter (of an hour)', 'n', 'time', 14, { forms: ['varttia'] }), V('puoli', 'half', 'n', 'time', 14, {}), V('yli', 'past; over', 'prep', 'time', 14, {}), V('vaille', 'to (before the hour); lacking', 'prep', 'time', 14, {}), V('maanantaisin', 'on Mondays', 'adv', 'time', 14, {})],
  grammar: [T('fi-time-dates', 'Paljonko kello on? — Kello on kolme; varttia yli kolme (3:15), puoli neljä (3:30), varttia vaille neljä (3:45); at = kello kolme or kolmelta; dates: kahdentenatoista lokakuuta (12. lokakuuta); maanantaina (on Monday), maanantaisin (on Mondays).',
    ['**Paljonko kello on?** or **Mitä kello on?** — *Kello on kolme.*', 'Minutes: *kymmentä yli kolme* (3:10), *varttia yli kolme* (3:15); **puoli** + next hour = half past: *puoli neljä* (3:30); *varttia vaille neljä* (3:45), *kymmentä vaille neljä* (3:50).', '**At** a time: *kello kolme*, or the ablative: *kolmelta*. *aamulla, päivällä, illalla*.', '**Dates**: ordinal in the essive: *kahdentenatoista lokakuuta* (written *12. lokakuuta*). **Days**: *maanantaina* (on Monday), *maanantaisin* (on Mondays).'],
    [['Paljonko kello on? Puoli neljä.', 'What time is it? Half past three.'], ['Kokous on maanantaina kello kymmenen aamulla.', 'The meeting is on Monday at ten in the morning.'], ['Synnyin 12. lokakuuta 1998.', 'I was born on 12 October 1998.']],
    [{ wrong: 'puoli kolme (meaning 3:30)', right: 'puoli neljä', why: 'Finnish counts towards the next hour: puoli neljä is 3:30.' }],
    [{ p: '3:30: puoli ___', a: ['neljä', 'nelja'] }, { p: '3:15: varttia ___ kolme', a: ['yli'] }, { p: '3:45: varttia ___ neljä', a: ['vaille'] }, { p: 'on Mondays: ___', a: ['maanantaisin'] }])],
  dialogues: [D(['Mihin aikaan juna Tampereelle lähtee?', 'What time does the train to Tampere leave?'], ['Varttia yli kymmenen.', 'At a quarter past ten.'])],
};

export const EXT_TIME_MORE3 = { cs, sk, sl, sr, hr, bg, et, lt, lv, fi };
