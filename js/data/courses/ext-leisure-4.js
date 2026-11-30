// “Free time and hobbies” units for eighteen smaller courses: the right “play” verb, likes, how often, local pastimes.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function leisure(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Talk about hobbies, what you like doing and how often you do it.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', 'leisure', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-leisure`, u: n, level: 'A2', title: 'Hobbies: play, like, how often', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const mt = leisure('mt', 18, { title: 'Il-ħin liberu: hobbies', can: ['Say what you do in your free time', 'Choose nilgħab or indoqq', 'Say how often: spiss, xi drabi, darba fil-ġimgħa'],
  words: [['ħin liberu', 'free time'], ['passatemp', 'hobby; pastime'], ['nilgħab', 'I play (games)', null, 'v'], ['indoqq', 'I play (an instrument)', null, 'v'], ['kitarra', 'guitar'], ['futbol', 'football']],
  sum: 'nilgħab for games and sports (nilgħab il-futbol) but indoqq for instruments (indoqq il-kitarra); jogħġobni naqra (I like reading); spiss, xi drabi, darba fil-ġimgħa (once a week).',
  body: ['**X’tagħmel fil-ħin liberu?** — *Naqra, nimxi, noħroġ mal-ħbieb*.', '**Two kinds of “play”**: *nilgħab* for games and sports, *indoqq* for instruments (*indoqq il-pjanu*).', '**Liking**: *Jogħġobni naqra*. **How often**: *spiss, xi drabi, darba fil-ġimgħa*.'],
  ex: [['Fil-ħin liberu ndoqq il-kitarra.', 'In my free time I play the guitar.'], ['Nilgħab il-futbol darba fil-ġimgħa.', 'I play football once a week.']],
  drills: [{ p: 'I play the guitar: ___ il-kitarra', a: ['indoqq', 'ndoqq'] }, { p: 'once a week: darba fil-___', a: ['ġimgħa', 'gimgha'] }, { p: 'I play football: ___ il-futbol', a: ['nilgħab', 'nilghab'] }] });

const lb = leisure('lb', 18, { title: 'Fräizäit: hobbies', can: ['Say what you do in your free time', 'Use gär + verb', 'Say how often: dacks, heiansdo, eemol d’Woch'],
  words: [['Fräizäit', 'free time'], ['Hobby', 'hobby'], ['spillen', 'to play', null, 'v'], ['Gittar', 'guitar'], ['Vëlo fueren', 'to cycle', null, 'v'], ['wanderen', 'to hike', null, 'v']],
  sum: 'spillen for games and instruments (Fussball spillen, Gittar spillen); verb + gär (ech liese gär = I like reading); dacks (often), heiansdo (sometimes), eemol d’Woch (once a week).',
  body: ['**Wat méchs du an der Fräizäit?** — *Ech fuere Vëlo, ech wanderen, ech liesen*.', '**Liking**: verb + *gär*: *Ech liese gär*, *Ech schwamme gär*.', '**How often**: *dacks, heiansdo, ni; eemol d’Woch*.'],
  ex: [['An der Fräizäit spillen ech Gittar a fuere Vëlo.', 'In my free time I play the guitar and cycle.'], ['Ech liese gär.', 'I like reading.']],
  drills: [{ p: 'I like reading: Ech liese ___', a: ['gär', 'gar'] }, { p: 'free time: ___', a: ['Fräizäit', 'fräizäit', 'fraizait'] }, { p: 'to cycle: Vëlo ___', a: ['fueren', 'fuere'] }] });

const fy = leisure('fy', 18, { title: 'Frije tiid: hobbies', can: ['Say what you do in your free time', 'Use graach + verb', 'Name Frisian sports: keatsen, fierljeppen'],
  words: [['frije tiid', 'free time'], ['hobby', 'hobby'], ['spylje', 'to play', null, 'v'], ['fytse', 'to cycle', null, 'v'], ['kuierje', 'to go for a walk', null, 'v'], ['keatsen', 'kaatsen (Frisian handball game)'], ['fierljeppen', 'canal pole-vaulting']],
  sum: 'spylje for games and instruments (fuotbal spylje, gitaar spylje); verb + graach (ik lês graach = I like reading); faak, somtiden, ien kear yn ’e wike.',
  body: ['**Wat dochsto yn dyn frije tiid?** — *Ik fyts, ik kuierje, ik lês*.', '**Liking**: verb + *graach*: *Ik lês graach*, *Ik swim graach*.', '**Frisian sports**: *keatsen* (a traditional handball game) and *fierljeppen* (vaulting over canals with a pole).'],
  ex: [['Yn myn frije tiid spylje ik gitaar en fyts ik.', 'In my free time I play the guitar and cycle.'], ['Ik lês graach.', 'I like reading.']],
  drills: [{ p: 'I like reading: Ik lês ___', a: ['graach'] }, { p: 'to cycle: ___', a: ['fytse'] }, { p: 'free time: frije ___', a: ['tiid'] }] });

const lat = leisure('lat', 18, { title: 'Otium: leisure', can: ['Contrast otium and negotium', 'Say pila ludere', 'Say legere amo'],
  words: [['negotium', 'business; work'], ['ludus', 'game; play; school'], ['ludere', 'to play', null, 'v'], ['pila', 'ball'], ['ambulare', 'to walk', null, 'v'], ['natare', 'to swim', null, 'v']],
  sum: 'otium (leisure) vs negotium (neg- + otium: “not leisure” = business); ludere + ablative (pila ludere = to play ball); amo + infinitive (legere amo = I love reading).',
  body: ['**Leisure and business**: *otium* is free time; *negotium* (“not-leisure”) is work and business.', '**Playing**: *ludere* + ablative of the thing played with: *pila ludere* (to play ball), *talis ludere* (to play dice).', '**Liking**: *amo* + infinitive: *Legere amo*, *Natare amo*.'],
  ex: [['In otio libros lego et ambulo.', 'In my free time I read books and walk.'], ['Pila ludere amo.', 'I love playing ball.']],
  drills: [{ p: 'leisure: ___', a: ['otium'] }, { p: 'to play ball: pila ___', a: ['ludere'] }, { p: 'business (“not leisure”): ___', a: ['negotium'] }] });

const yi = leisure('yi', 20, { title: 'פֿרײַע צײַט: hobbies', can: ['Say what you do in your free time', 'Say שפּילן אויף + instrument', 'Say איך האָב ליב צו …'],
  words: [['פֿרײַע צײַט', 'free time', 'fraye tsayt'], ['שפּילן', 'to play', 'shpiln', 'v'], ['גיטאַרע', 'guitar', 'gitare'], ['שאָך', 'chess', 'shokh'], ['שפּאַצירן', 'to go for a walk', 'shpatsirn', 'v']],
  sum: 'שפּילן for games (שפּילן שאָך) and, with אויף, for instruments (שפּילן אויף גיטאַרע); איך האָב ליב צו + infinitive (איך האָב ליב צו לייענען = I love reading); אָפֿט, אַ מאָל, איין מאָל אַ וואָך.',
  body: ['**וואָס טוסטו אין דער פֿרײַער צײַט?** — *איך לייען, איך שפּאַציר*.', '**Play**: *שפּילן שאָך* (games), *שפּילן אויף פֿידל* (instruments with *אויף*).', '**Liking**: *איך האָב ליב צו לייענען*. **How often**: *אָפֿט, אַ מאָל, איין מאָל אַ וואָך*.'],
  ex: [['אין דער פֿרײַער צײַט שפּיל איך אויף גיטאַרע.', 'in der frayer tsayt shpil ikh oyf gitare. — In my free time I play the guitar.'], ['איך האָב ליב צו לייענען.', 'ikh hob lib tsu leyenen. — I love reading.']],
  drills: [{ p: 'play the guitar: שפּילן ___ גיטאַרע', a: ['אויף', 'oyf', 'af'] }, { p: 'chess: ___', a: ['שאָך', 'shokh'] }, { p: 'I love reading: איך האָב ___ צו לייענען', a: ['ליב', 'lib'] }] });

const tg = leisure('tg', 19, { title: 'Вақти холӣ: hobbies', can: ['Say what you do in your free time', 'Choose бозӣ кардан or навохтан', 'Say … дӯст медорам'],
  words: [['вақти холӣ', 'free time', 'vaqti kholī'], ['машғулият', 'hobby; pastime', 'mashghuliyat'], ['бозӣ кардан', 'to play (games)', 'bozī kardan', 'v'], ['навохтан', 'to play (instruments)', 'navokhtan', 'v'], ['гитара', 'guitar', 'gitara'], ['китоб хондан', 'to read books', 'kitob khondan', 'v']],
  sum: 'бозӣ кардан for games and sports (футбол бозӣ мекунам) but навохтан for instruments (гитара менавозам); … дӯст медорам (I like): китоб хонданро дӯст медорам; аксар вақт, баъзан, ҳафтае як бор.',
  body: ['**Дар вақти холӣ чӣ кор мекунед?** — *Китоб мехонам, сайру гашт мекунам*.', '**Two kinds of “play”**: *бозӣ кардан* for games and sports, *навохтан* for instruments (*рубоб менавозам*).', '**Liking**: *китоб хонданро дӯст медорам*. **How often**: *аксар вақт, баъзан; ҳафтае як бор*.'],
  ex: [['Дар вақти холӣ гитара менавозам.', 'Dar vaqti kholī gitara menavozam. — In my free time I play the guitar.'], ['Ҳафтае як бор футбол бозӣ мекунам.', 'Haftae yak bor futbol bozī mekunam. — I play football once a week.']],
  drills: [{ p: 'I play the guitar: гитара ___', a: ['менавозам', 'menavozam'] }, { p: 'once a week: ҳафтае як ___', a: ['бор', 'bor'] }, { p: 'to play (games): ___ кардан', a: ['бозӣ', 'bozī', 'bozi'] }] });

const kk = leisure('kk', 19, { title: 'Бос уақыт: hobbies', can: ['Say what you do in your free time', 'Choose ойнау or тарту', 'Say маған … ұнайды'],
  words: [['бос уақыт', 'free time', 'bos uaqyt'], ['ойнау', 'to play (games)', 'oinau', 'v'], ['тарту', 'to play (a stringed instrument); to pull', 'tartu', 'v'], ['домбыра', 'dombra (two-stringed lute)', 'dombyra'], ['кітап оқу', 'to read books', 'kitap oqu', 'v'], ['серуендеу', 'to go for a walk', 'seruendeu', 'v']],
  sum: 'ойнау for games and sports (футбол ойнаймын) but тарту for the dombra (домбыра тартамын); маған … ұнайды (I like …): маған кітап оқу ұнайды; жиі, кейде, аптасына бір рет.',
  body: ['**Бос уақытыңызда не істейсіз?** — *Кітап оқимын, серуендеймін*.', '**Two kinds of “play”**: *ойнау* for games and sports, *тарту* for the *домбыра* (the national instrument).', '**Liking**: *Маған кітап оқу ұнайды*. **How often**: *жиі, кейде; аптасына бір рет*.'],
  ex: [['Бос уақытымда домбыра тартамын.', 'Bos uaqytymda dombyra tartamyn. — In my free time I play the dombra.'], ['Маған кітап оқу ұнайды.', 'Mağan kitap oqu ūnaidy. — I like reading books.']],
  drills: [{ p: 'I play the dombra: домбыра ___', a: ['тартамын', 'tartamyn'] }, { p: 'I like …: маған … ___', a: ['ұнайды', 'ūnaidy', 'unaidy'] }, { p: 'once a week: аптасына бір ___', a: ['рет', 'ret'] }] });

const ky = leisure('ky', 18, { title: 'Бош убакыт: hobbies', can: ['Say what you do in your free time', 'Choose ойноо or чертүү', 'Say мага … жагат'],
  words: [['бош убакыт', 'free time', 'bosh ubakyt'], ['ойноо', 'to play (games)', 'oinoo', 'v'], ['комуз', 'komuz (three-stringed lute)', 'komuz'], ['китеп окуу', 'to read books', 'kitep okuu', 'v'], ['сейилдөө', 'to go for a walk', 'seyildöö', 'v'], ['ат минүү', 'to ride a horse', 'at minüü', 'v']],
  sum: 'ойноо for games and sports (футбол ойнойм) but черт- for the komuz (комуз чертем: “I pluck the komuz”); мага … жагат (I like …): мага китеп окуу жагат; көп учурда, кээде, жумасына бир жолу.',
  body: ['**Бош убактыңызда эмне кыласыз?** — *Китеп окуйм, сейилдейм, ат минем*.', '**Two kinds of “play”**: *ойноо* for games and sports; the *комуз* is “plucked”: *комуз чертем*.', '**Liking**: *Мага китеп окуу жагат*. **How often**: *көп учурда, кээде; жумасына бир жолу*.'],
  ex: [['Бош убактымда комуз чертем.', 'Bosh ubaktymda komuz chertem. — In my free time I play the komuz.'], ['Мага китеп окуу жагат.', 'Maga kitep okuu jagat. — I like reading books.']],
  drills: [{ p: 'I play the komuz: комуз ___', a: ['чертем', 'chertem'] }, { p: 'I like …: мага … ___', a: ['жагат', 'jagat'] }, { p: 'once a week: жумасына бир ___', a: ['жолу', 'jolu'] }] });

const tt = leisure('tt', 18, { title: 'Буш вакыт: hobbies', can: ['Say what you do in your free time', 'Say гармунда уйныйм', 'Say … яратам'],
  words: [['буш вакыт', 'free time', 'buş waqıt'], ['уйнау', 'to play', 'uynau', 'v'], ['гармун', 'accordion', 'garmun'], ['китап уку', 'to read books', 'kitap uqu', 'v'], ['йөрү', 'to walk', 'yörü', 'v'], ['яратырга', 'to love; to like', 'yaratırğa', 'v']],
  sum: 'уйнау for games (футбол уйныйм) and, with -да, for instruments (гармунда уйныйм = I play the accordion); … яратам (I love …): китап укырга яратам; еш, кайвакыт, атнага бер тапкыр.',
  body: ['**Буш вакытыгызда нишлисез?** — *Китап укыйм, йөрим*.', '**Play**: *футбол уйныйм* (games); instruments take *-да*: *гармунда уйныйм* (“I play on the accordion”).', '**Liking**: *Китап укырга яратам*. **How often**: *еш, кайвакыт; атнага бер тапкыр*.'],
  ex: [['Буш вакытымда гармунда уйныйм.', 'Buş waqıtımda garmunda uynıym. — In my free time I play the accordion.'], ['Мин китап укырга яратам.', 'Min kitap uqırğa yaratam. — I love reading books.']],
  drills: [{ p: 'I play the accordion: гармун___ уйныйм', a: ['да', 'da'] }, { p: 'I love …: мин … ___', a: ['яратам', 'yaratam'] }, { p: 'once a week: атнага бер ___', a: ['тапкыр', 'tapqır', 'tapkyr'] }] });

const mn = leisure('mn', 18, { title: 'Чөлөөт цаг: hobbies', can: ['Say what you do in your free time', 'Say морин хуур тоглодог', 'Say … дуртай'],
  words: [['чөлөөт цаг', 'free time', 'chölööt tsag'], ['тоглох', 'to play', 'toglokh', 'v'], ['морин хуур', 'horsehead fiddle', 'morin khuur'], ['хөл бөмбөг', 'football', 'khöl bömbög'], ['ном унших', 'to read books', 'nom unshikh', 'v'], ['морь унах', 'to ride a horse', 'mor’ unakh', 'v']],
  sum: 'тоглох for games and instruments (хөл бөмбөг тоглох, морин хуур тоглох); … дуртай (I like …): би ном унших дуртай; ихэвчлэн, заримдаа, долоо хоногт нэг удаа.',
  body: ['**Чөлөөт цагаараа юу хийдэг вэ?** — *Ном уншдаг, морь унадаг*.', '**Play**: *тоглох* for games and instruments: *морин хуур тоглодог* (I play the horsehead fiddle).', '**Liking**: *Би ном унших дуртай*. **How often**: *ихэвчлэн, заримдаа; долоо хоногт нэг удаа*.'],
  ex: [['Чөлөөт цагаараа морин хуур тоглодог.', 'Chölööt tsagaaraa morin khuur toglodog. — In my free time I play the horsehead fiddle.'], ['Би ном унших дуртай.', 'Bi nom unshikh durtai. — I like reading books.']],
  drills: [{ p: 'I like …: … ___', a: ['дуртай', 'durtai'] }, { p: 'to read books: ном ___', a: ['унших', 'unshikh'] }, { p: 'horsehead fiddle: ___', a: ['морин хуур', 'morin khuur'] }] });

const ps = leisure('ps', 18, { title: 'وزګار وخت: hobbies', can: ['Say what you do in your free time', 'Say کرکټ لوبه کوم', 'Say زه … خوښوم'],
  words: [['وزګار وخت', 'free time', 'wazgār waxt'], ['شوق', 'hobby; passion', 'šawq'], ['لوبه', 'game; play', 'lóba'], ['کرکټ', 'cricket', 'krikaṭ'], ['کتاب لوستل', 'to read books', 'kitāb lwastəl', 'v'], ['ګرځېدل', 'to walk around', 'gərdzedəl', 'v']],
  sum: 'لوبه کول = to play (کرکټ لوبه کوم = I play cricket); زه … خوښوم (I like …): زه کتاب لوستل خوښوم; ډېر ځله (often), کله کله (sometimes), په اونۍ کې یو ځل (once a week).',
  body: ['**په وزګار وخت کې څه کوې؟** — *کتاب لولم، ګرځم*.', '**Play**: *لوبه کول*: *کرکټ لوبه کوم*, *فوټبال لوبه کوم*; cricket is hugely popular in Afghanistan.', '**Liking**: *زه کتاب لوستل خوښوم*. **How often**: *ډېر ځله، کله کله، په اونۍ کې یو ځل*.'],
  ex: [['په وزګار وخت کې کرکټ لوبه کوم.', 'pə wazgār waxt ke krikaṭ lóba kawəm. — In my free time I play cricket.'], ['زه کتاب لوستل خوښوم.', 'zə kitāb lwastəl xwaxawəm. — I like reading books.']],
  drills: [{ p: 'cricket: ___', a: ['کرکټ', 'krikaṭ', 'kriket', 'krikat'] }, { p: 'I like …: زه … ___', a: ['خوښوم', 'xwaxawəm', 'khwakhawam', 'khwakhawum'] }, { p: 'free time: وزګار ___', a: ['وخت', 'waxt', 'wakht'] }] });

const ckb = leisure('ckb', 18, { title: 'کاتی بەتاڵ: hobbies', can: ['Say what you do in your free time', 'Choose یاری کردن or ژەندن', 'Say حەز لە … دەکەم'],
  words: [['کاتی بەتاڵ', 'free time', 'katî betaĺ'], ['یاری', 'game; play', 'yarî'], ['ژەندن', 'to play (an instrument)', 'jendin', 'v'], ['گیتار', 'guitar', 'gîtar'], ['پیاسە', 'a walk; stroll', 'piyase']],
  sum: 'یاری کردن for games (تۆپی پێ یاری دەکەم) but ژەندن for instruments (گیتار دەژەنم); حەز لە … دەکەم (I like …): حەز لە خوێندنەوە دەکەم; زۆر جار، هەندێ جار، هەفتەی جارێک.',
  body: ['**لە کاتی بەتاڵدا چی دەکەیت؟** — *دەخوێنمەوە، پیاسە دەکەم*.', '**Two kinds of “play”**: *یاری کردن* for games, *ژەندن* for instruments (*تەمبوور دەژەنم*).', '**Liking**: *حەز لە خوێندنەوە دەکەم*. **How often**: *زۆر جار، هەندێ جار؛ هەفتەی جارێک*.'],
  ex: [['لە کاتی بەتاڵدا گیتار دەژەنم.', 'le katî betaĺda gîtar dejenim. — In my free time I play the guitar.'], ['حەز لە خوێندنەوە دەکەم.', 'hez le xwêndinewe dekem. — I like reading.']],
  drills: [{ p: 'I play the guitar: گیتار ___', a: ['دەژەنم', 'dejenim'] }, { p: 'I like reading: ___ لە خوێندنەوە دەکەم', a: ['حەز', 'hez'] }, { p: 'once a week: هەفتەی ___', a: ['جارێک', 'carêk', 'jarek', 'jarêk'] }] });

const kmr = leisure('kmr', 18, { title: 'Dema vala: hobbies', can: ['Say what you do in your free time', 'Choose lîstin or lêxistin', 'Say ez ji … hez dikim'],
  words: [['dema vala', 'free time'], ['hobî', 'hobby'], ['lîstin', 'to play (games)', null, 'v'], ['lêxistin', 'to play (an instrument); to hit', null, 'v'], ['tembûr', 'tembûr (long-necked lute)'], ['gerîn', 'walking around']],
  sum: 'lîstin for games (futbolê dilîzim) but lêxistin for instruments (tembûrê lêdixim); ez ji … hez dikim (I like …): ez ji xwendinê hez dikim; pir caran, carinan, hefteyê carekê.',
  body: ['**Di dema vala de tu çi dikî?** — *Ez dixwînim, ez digerim*.', '**Two kinds of “play”**: *lîstin* for games, *lêxistin* for instruments (*tembûrê lêdixim*).', '**Liking**: *Ez ji xwendinê hez dikim*. **How often**: *pir caran, carinan; hefteyê carekê*.'],
  ex: [['Di dema vala de ez tembûrê lêdixim.', 'In my free time I play the tembûr.'], ['Ez ji xwendinê hez dikim.', 'I like reading.']],
  drills: [{ p: 'I like reading: Ez ji xwendinê ___ dikim', a: ['hez'] }, { p: 'once a week: hefteyê ___', a: ['carekê', 'careke'] }, { p: 'I play football: futbolê ___', a: ['dilîzim', 'dilizim'] }] });

const ht = leisure('ht', 19, { title: 'Tan lib: hobbies', can: ['Say what you do in your free time', 'Say mwen renmen + verb', 'Say how often: souvan, pafwa, yon fwa pa semèn'],
  words: [['tan lib', 'free time'], ['pastan', 'pastime; hobby'], ['jwe', 'to play', null, 'v'], ['gita', 'guitar'], ['foutbòl', 'football'], ['danse', 'to dance', null, 'v'], ['konpa', 'konpa (Haitian dance music)']],
  sum: 'jwe for games and instruments (jwe foutbòl, jwe gita); mwen renmen + verb (mwen renmen li = I like reading); souvan, pafwa, yon fwa pa semèn.',
  body: ['**Kisa ou fè lè w gen tan lib?** — *Mwen li, mwen mache, mwen danse*.', '**Play**: *jwe* covers games and instruments: *jwe foutbòl*, *jwe pyano*.', '**Liking**: *Mwen renmen danse konpa*. **How often**: *souvan, pafwa; yon fwa pa semèn*.'],
  ex: [['Lè m gen tan lib, mwen jwe gita epi mwen danse konpa.', 'When I have free time, I play the guitar and dance konpa.'], ['Mwen jwe foutbòl yon fwa pa semèn.', 'I play football once a week.']],
  drills: [{ p: 'I like reading: Mwen ___ li', a: ['renmen'] }, { p: 'free time: tan ___', a: ['lib'] }, { p: 'once a week: yon fwa pa ___', a: ['semèn', 'semen'] }] });

const gu = leisure('gu', 18, { title: 'ફુરસદ: hobbies', can: ['Say what you do in your free time', 'Choose રમવું or વગાડવું', 'Say મને … ગમે છે'],
  words: [['ફુરસદ', 'free time', 'phursad'], ['શોખ', 'hobby', 'shokh'], ['રમવું', 'to play (games)', 'ramavuṁ', 'v'], ['વગાડવું', 'to play (instruments)', 'vagāḍavuṁ', 'v'], ['ગિટાર', 'guitar', 'giṭār'], ['ગરબા', 'garba (Gujarati circle dance)', 'garbā']],
  sum: 'રમવું for games (ક્રિકેટ રમું છું) — and for garba (ગરબા રમવા) — but વગાડવું for instruments (ગિટાર વગાડું છું); મને … ગમે છે (I like …); ઘણી વાર, ક્યારેક, અઠવાડિયામાં એક વાર.',
  body: ['**ફુરસદમાં શું કરો છો?** — *વાંચું છું, ફરવા જાઉં છું*.', '**Two kinds of “play”**: *રમવું* for games — garba is also “played”: *ગરબા રમવા* — and *વગાડવું* for instruments.', '**Liking**: *મને વાંચવું ગમે છે*. **How often**: *ઘણી વાર, ક્યારેક; અઠવાડિયામાં એક વાર*.'],
  ex: [['ફુરસદમાં હું ગિટાર વગાડું છું.', 'phursadmāṁ huṁ giṭār vagāḍuṁ chuṁ. — In my free time I play the guitar.'], ['મને ગરબા રમવા ગમે છે.', 'mane garbā ramvā game che. — I like dancing garba.']],
  drills: [{ p: 'I play the guitar: ગિટાર ___ છું', a: ['વગાડું', 'vagāḍuṁ', 'vagadu', 'vagadun'] }, { p: 'I like …: મને … ___ છે', a: ['ગમે', 'game'] }, { p: 'hobby: ___', a: ['શોખ', 'shokh'] }] });

const pa = leisure('pa', 20, { title: 'ਵਿਹਲਾ ਸਮਾਂ: hobbies', can: ['Say what you do in your free time', 'Choose ਖੇਡਣਾ or ਵਜਾਉਣਾ', 'Say ਮੈਨੂੰ … ਪਸੰਦ ਹੈ'],
  words: [['ਵਿਹਲਾ ਸਮਾਂ', 'free time', 'vihlā samā̃'], ['ਸ਼ੌਕ', 'hobby', 'shauk'], ['ਖੇਡਣਾ', 'to play (games)', 'kheḍṇā', 'v'], ['ਵਜਾਉਣਾ', 'to play (instruments)', 'vajāuṇā', 'v'], ['ਢੋਲ', 'dhol (drum)', 'ḍhol'], ['ਭੰਗੜਾ', 'bhangra (dance)', 'bhaṅgṛā']],
  sum: 'ਖੇਡਣਾ for games (ਕ੍ਰਿਕਟ ਖੇਡਦਾ ਹਾਂ) but ਵਜਾਉਣਾ for instruments (ਢੋਲ ਵਜਾਉਂਦਾ ਹਾਂ); ਮੈਨੂੰ … ਪਸੰਦ ਹੈ (I like …); ਅਕਸਰ, ਕਦੇ-ਕਦੇ, ਹਫ਼ਤੇ ਵਿੱਚ ਇੱਕ ਵਾਰ.',
  body: ['**ਵਿਹਲੇ ਸਮੇਂ ਕੀ ਕਰਦੇ ਹੋ?** — *ਕਿਤਾਬਾਂ ਪੜ੍ਹਦਾ ਹਾਂ, ਘੁੰਮਦਾ ਹਾਂ*.', '**Two kinds of “play”**: *ਖੇਡਣਾ* for games, *ਵਜਾਉਣਾ* for instruments (*ਢੋਲ ਵਜਾਉਣਾ*); bhangra is “put on”: *ਭੰਗੜਾ ਪਾਉਣਾ*.', '**Liking**: *ਮੈਨੂੰ ਪੜ੍ਹਨਾ ਪਸੰਦ ਹੈ*. **How often**: *ਅਕਸਰ, ਕਦੇ-ਕਦੇ; ਹਫ਼ਤੇ ਵਿੱਚ ਇੱਕ ਵਾਰ*.'],
  ex: [['ਵਿਹਲੇ ਸਮੇਂ ਮੈਂ ਢੋਲ ਵਜਾਉਂਦਾ ਹਾਂ।', 'vihle same maĩ ḍhol vajāundā hā̃. — In my free time I play the dhol.'], ['ਮੈਨੂੰ ਭੰਗੜਾ ਪਾਉਣਾ ਪਸੰਦ ਹੈ।', 'mainū̃ bhaṅgṛā pāuṇā pasand hai. — I like dancing bhangra.']],
  drills: [{ p: 'to play (an instrument): ___', a: ['ਵਜਾਉਣਾ', 'vajāuṇā', 'vajauna'] }, { p: 'to play (a game): ___', a: ['ਖੇਡਣਾ', 'kheḍṇā', 'khedna'] }, { p: 'once a week: ਹਫ਼ਤੇ ਵਿੱਚ ਇੱਕ ___', a: ['ਵਾਰ', 'vār', 'var'] }] });

const ml = leisure('ml', 18, { title: 'ഒഴിവു സമയം: hobbies', can: ['Say what you do in your free time', 'Choose കളിക്കുക or വായിക്കുക', 'Say എനിക്ക് … ഇഷ്ടമാണ്'],
  words: [['ഒഴിവു സമയം', 'free time', 'oḻivu samayaṁ'], ['ഹോബി', 'hobby', 'hōbi'], ['കളിക്കുക', 'to play (games)', 'kaḷikkuka', 'v'], ['ഗിറ്റാർ', 'guitar', 'giṟṟār'], ['ക്രിക്കറ്റ്', 'cricket', 'krikkaṟṟ']],
  sum: 'കളിക്കുക for games (ക്രിക്കറ്റ് കളിക്കും) but വായിക്കുക for instruments (ഗിറ്റാർ വായിക്കും — the same verb as “read”); എനിക്ക് … ഇഷ്ടമാണ് (I like …); പലപ്പോഴും, ചിലപ്പോൾ, ആഴ്ചയിൽ ഒരിക്കൽ.',
  body: ['**ഒഴിവു സമയത്ത് എന്തു ചെയ്യും?** — *പുസ്തകം വായിക്കും, സിനിമ കാണും*.', '**Two kinds of “play”**: *കളിക്കുക* for games; instruments are “read”: *ഗിറ്റാർ വായിക്കുക*.', '**Liking**: *എനിക്ക് വായന ഇഷ്ടമാണ്*. **How often**: *പലപ്പോഴും, ചിലപ്പോൾ; ആഴ്ചയിൽ ഒരിക്കൽ*.'],
  ex: [['ഒഴിവു സമയത്ത് ഞാൻ ഗിറ്റാർ വായിക്കും.', 'oḻivu samayatt ñān giṟṟār vāyikkuṁ. — In my free time I play the guitar.'], ['എനിക്ക് ക്രിക്കറ്റ് കളിക്കാൻ ഇഷ്ടമാണ്.', 'enikk krikkaṟṟ kaḷikkān iṣṭamāṇ. — I like playing cricket.']],
  drills: [{ p: 'I like …: എനിക്ക് … ___', a: ['ഇഷ്ടമാണ്', 'iṣṭamāṇ', 'ishtamaanu', 'ishtamanu'] }, { p: 'to play (a game): ___', a: ['കളിക്കുക', 'kaḷikkuka', 'kalikkuka'] }, { p: 'once a week: ആഴ്ചയിൽ ___', a: ['ഒരിക്കൽ', 'orikkal'] }] });

const kn = leisure('kn', 18, { title: 'ಬಿಡುವಿನ ಸಮಯ: hobbies', can: ['Say what you do in your free time', 'Choose ಆಡು or ನುಡಿಸು', 'Say ನನಗೆ … ಇಷ್ಟ'],
  words: [['ಬಿಡುವಿನ ಸಮಯ', 'free time', 'biḍuvina samaya'], ['ಹವ್ಯಾಸ', 'hobby', 'havyāsa'], ['ಆಡು', 'to play (games)', 'āḍu', 'v'], ['ನುಡಿಸು', 'to play (an instrument)', 'nuḍisu', 'v'], ['ಗಿಟಾರ್', 'guitar', 'giṭār'], ['ವೀಣೆ', 'veena', 'vīṇe']],
  sum: 'ಆಡು for games (ಕ್ರಿಕೆಟ್ ಆಡುತ್ತೇನೆ) but ನುಡಿಸು for instruments (ವೀಣೆ ನುಡಿಸುತ್ತೇನೆ); ನನಗೆ … ಇಷ್ಟ (I like …): ನನಗೆ ಓದುವುದು ಇಷ್ಟ; ಆಗಾಗ, ಕೆಲವೊಮ್ಮೆ, ವಾರಕ್ಕೊಮ್ಮೆ.',
  body: ['**ಬಿಡುವಿನ ಸಮಯದಲ್ಲಿ ಏನು ಮಾಡುತ್ತೀರಿ?** — *ಓದುತ್ತೇನೆ, ಸುತ್ತಾಡುತ್ತೇನೆ*.', '**Two kinds of “play”**: *ಆಡು* for games, *ನುಡಿಸು* for instruments (*ವೀಣೆ ನುಡಿಸುತ್ತೇನೆ*).', '**Liking**: *ನನಗೆ ಓದುವುದು ಇಷ್ಟ*. **How often**: *ಆಗಾಗ, ಕೆಲವೊಮ್ಮೆ, ವಾರಕ್ಕೊಮ್ಮೆ*.'],
  ex: [['ಬಿಡುವಿನ ಸಮಯದಲ್ಲಿ ನಾನು ಗಿಟಾರ್ ನುಡಿಸುತ್ತೇನೆ.', 'biḍuvina samayadalli nānu giṭār nuḍisuttēne. — In my free time I play the guitar.'], ['ನನಗೆ ಕ್ರಿಕೆಟ್ ಆಡುವುದು ಇಷ್ಟ.', 'nanage krikeṭ āḍuvudu iṣṭa. — I like playing cricket.']],
  drills: [{ p: 'hobby: ___', a: ['ಹವ್ಯಾಸ', 'havyāsa', 'havyasa'] }, { p: 'I like …: ನನಗೆ … ___', a: ['ಇಷ್ಟ', 'iṣṭa', 'ishta'] }, { p: 'once a week: ___', a: ['ವಾರಕ್ಕೊಮ್ಮೆ', 'vārakkomme', 'varakkomme'] }] });

export const EXT_LEISURE_4 = { mt, lb, fy, lat, yi, tg, kk, ky, tt, mn, ps, ckb, kmr, ht, gu, pa, ml, kn };
