// “Free time and hobbies” units for seventeen African, Southeast Asian and Pacific courses, with local pastimes.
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

const zu = leisure('zu', 18, { title: 'Isikhathi sokuphumula: hobbies', can: ['Say what you do in your free time', 'Say ngiyathanda ukufunda', 'Say kanye ngesonto'],
  words: [['isikhathi sokuphumula', 'free time'], ['umdlalo', 'game; sport'], ['ukudlala', 'to play', null, 'v'], ['ibhola', 'ball; football'], ['ukusina', 'traditional dancing']],
  sum: 'ukudlala (to play): ngidlala ibhola (I play football); ngiyathanda + infinitive (ngiyathanda ukufunda = I like reading); kaningi (often), kwesinye isikhathi (sometimes), kanye ngesonto (once a week).',
  body: ['**Wenzani ngesikhathi sokuphumula?** — *Ngiyafunda, ngidlala ibhola, ngiyasina*.', '**Liking**: *Ngiyathanda ukufunda*, *Ngiyathanda ukusina*.', '**How often**: *kaningi, kwesinye isikhathi, kanye ngesonto*.'],
  ex: [['Ngesikhathi sokuphumula ngiyafunda futhi ngidlala ibhola.', 'In my free time I read and play football.'], ['Ngidlala ibhola kanye ngesonto.', 'I play football once a week.']],
  drills: [{ p: 'I like reading: Ngiyathanda ___', a: ['ukufunda'] }, { p: 'football: ___', a: ['ibhola'] }, { p: 'once a week: kanye ___', a: ['ngesonto'] }] });

const xh = leisure('xh', 18, { title: 'Ixesha lokuphumla: hobbies', can: ['Say what you do in your free time', 'Say ndiyathanda ukufunda', 'Say kanye ngeveki'],
  words: [['ixesha lokuphumla', 'free time'], ['umdlalo', 'game; sport'], ['ukudlala', 'to play', null, 'v'], ['ibhola', 'ball; football'], ['ukudanisa', 'to dance', null, 'v']],
  sum: 'ukudlala (to play): ndidlala ibhola (I play football); ndiyathanda + infinitive (ndiyathanda ukufunda = I like reading); rhoqo (often), ngamanye amaxesha (sometimes), kanye ngeveki (once a week).',
  body: ['**Wenza ntoni ngexesha lokuphumla?** — *Ndiyafunda, ndidlala ibhola, ndiyadanisa*.', '**Liking**: *Ndiyathanda ukufunda*.', '**How often**: *rhoqo, ngamanye amaxesha, kanye ngeveki*.'],
  ex: [['Ndidlala ibhola kanye ngeveki.', 'I play football once a week.'], ['Ndiyathanda ukufunda.', 'I like reading.']],
  drills: [{ p: 'I like reading: Ndiyathanda ___', a: ['ukufunda'] }, { p: 'once a week: kanye ___', a: ['ngeveki'] }, { p: 'football: ___', a: ['ibhola'] }] });

const yo = leisure('yo', 18, { title: 'Àkókò ìsinmi: hobbies', can: ['Say what you do in your free time', 'Say gbá bọ́ọ̀lù, lu ìlù, jó', 'Say mo fẹ́ràn láti …'],
  words: [['àkókò ìsinmi', 'free time'], ['eré', 'play; game'], ['bọ́ọ̀lù', 'ball; football'], ['ìlù', 'drum'], ['jó', 'to dance', null, 'v']],
  sum: 'gbá bọ́ọ̀lù (to play football: “kick ball”), lu ìlù (to beat the drum), jó (to dance); mo fẹ́ràn láti + verb (mo fẹ́ràn láti kàwé = I like reading); nígbà míì (sometimes), lẹ́ẹ̀kan lọ́sẹ̀ (once a week).',
  body: ['**Kí lo máa ń ṣe ní àkókò ìsinmi?** — *Mo máa ń kàwé, mo máa ń jó*.', '**Activity verbs**: *gbá bọ́ọ̀lù* (football), *lu ìlù* (drumming), *jó* (dancing).', '**Liking**: *Mo fẹ́ràn láti jó*. **How often**: *nígbà gbogbo* (always), *nígbà míì* (sometimes), *lẹ́ẹ̀kan lọ́sẹ̀* (once a week).'],
  ex: [['Ní àkókò ìsinmi, mo máa ń gbá bọ́ọ̀lù.', 'In my free time I play football.'], ['Mo fẹ́ràn láti jó.', 'I like dancing.']],
  drills: [{ p: 'to play football: ___ bọ́ọ̀lù', a: ['gbá', 'gba'] }, { p: 'once a week: lẹ́ẹ̀kan ___', a: ['lọ́sẹ̀', 'lose'] }, { p: 'I like dancing: Mo ___ láti jó', a: ['fẹ́ràn', 'feran'] }] });

const ha = leisure('ha', 18, { title: 'Lokacin hutu: hobbies', can: ['Say what you do in your free time', 'Say ina son karatu', 'Say sau ɗaya a mako'],
  words: [['lokacin hutu', 'free time'], ['wasa', 'play; game'], ['ƙwallon ƙafa', 'football'], ['rawa', 'dance; dancing'], ['kiɗa', 'music; drumming']],
  sum: 'buga ƙwallo (to play football: “hit the ball”); yin wasa (to play); ina son + verbal noun (ina son karatu = I like reading); sau da yawa (often), wani lokaci (sometimes), sau ɗaya a mako (once a week).',
  body: ['**Me kake yi a lokacin hutu?** — *Ina karatu, ina wasan ƙwallon ƙafa*.', '**Liking**: *Ina son karatu*, *Ina son rawa*.', '**How often**: *sau da yawa, wani lokaci, sau ɗaya a mako*.'],
  ex: [['A lokacin hutu ina karatu kuma ina buga ƙwallon ƙafa.', 'In my free time I read and play football.'], ['Ina son rawa.', 'I like dancing.']],
  drills: [{ p: 'football: ƙwallon ___', a: ['ƙafa', 'kafa'] }, { p: 'I like reading: Ina son ___', a: ['karatu'] }, { p: 'once a week: sau ɗaya a ___', a: ['mako'] }] });

const ig = leisure('ig', 18, { title: 'Oge ezumike: hobbies', can: ['Say what you do in your free time', 'Say ịgba bọọlụ, ịgba egwu', 'Say ọ na-amasị m …'],
  words: [['oge ezumike', 'free time; holiday time'], ['egwuregwu', 'game; sport'], ['bọọlụ', 'ball; football'], ['egwu', 'music; dance'], ['ịgụ akwụkwọ', 'reading', null, 'v']],
  sum: 'ịgba bọọlụ (to play football: “kick ball”), ịgba egwu (to dance); ọ na-amasị m + verbal noun (ọ na-amasị m ịgụ akwụkwọ = I like reading); mgbe ụfọdụ (sometimes), otu ugboro n’izu (once a week).',
  body: ['**Gịnị ka ị na-eme n’oge ezumike?** — *Ana m agụ akwụkwọ, ana m agba bọọlụ*.', '**Kicking verbs**: *ịgba bọọlụ* (football), *ịgba egwu* (dancing).', '**Liking**: *Ọ na-amasị m ịgba egwu*. **How often**: *mgbe niile, mgbe ụfọdụ, otu ugboro n’izu*.'],
  ex: [['N’oge ezumike, ana m agba bọọlụ.', 'In my free time I play football.'], ['Ọ na-amasị m ịgba egwu.', 'I like dancing.']],
  drills: [{ p: 'football: ___', a: ['bọọlụ', 'bolu', 'boolu'] }, { p: 'I like …: Ọ na-___ m', a: ['amasị', 'amasi'] }, { p: 'to dance: ịgba ___', a: ['egwu'] }] });

const so = leisure('so', 18, { title: 'Waqtiga firaaqada: hobbies', can: ['Say what you do in your free time', 'Say waxaan jeclahay …', 'Say toddobaadkii hal mar'],
  words: [['waqtiga firaaqada', 'free time'], ['ciyaar', 'game; to play'], ['kubbadda cagta', 'football'], ['akhris', 'reading'], ['heeso', 'songs'], ['dabaal', 'swimming']],
  sum: 'ciyaar (to play): kubbadda cagta ayaan ciyaaraa (I play football); waxaan jeclahay + noun (waxaan jeclahay akhriska = I like reading); badanaa (usually), mararka qaar (sometimes), toddobaadkii hal mar (once a week).',
  body: ['**Maxaad samaysaa waqtiga firaaqada?** — *Waan akhriyaa, kubbadda cagta ayaan ciyaaraa*.', '**Liking**: *Waxaan jeclahay akhriska*, *Waxaan jeclahay dabaasha*.', '**How often**: *badanaa, mararka qaar, toddobaadkii hal mar*.'],
  ex: [['Waqtiga firaaqada kubbadda cagta ayaan ciyaaraa.', 'In my free time I play football.'], ['Waxaan jeclahay akhriska.', 'I like reading.']],
  drills: [{ p: 'to play: ___', a: ['ciyaar'] }, { p: 'I like reading: Waxaan ___ akhriska', a: ['jeclahay'] }, { p: 'football: kubbadda ___', a: ['cagta'] }] });

const ny = leisure('ny', 17, { title: 'Nthawi yopuma: hobbies', can: ['Say what you do in your free time', 'Say ndimakonda kuwerenga', 'Say kamodzi pa sabata'],
  words: [['nthawi yopuma', 'free time'], ['masewera', 'games; sport'], ['mpira', 'ball; football'], ['kuvina', 'dancing', null, 'v'], ['nyimbo', 'song; music']],
  sum: 'kusewera (to play): ndimasewera mpira (I play football); ndimakonda + infinitive (ndimakonda kuwerenga = I like reading); kawirikawiri (usually), nthawi zina (sometimes), kamodzi pa sabata (once a week).',
  body: ['**Mumachita chiyani nthawi yopuma?** — *Ndimawerenga, ndimasewera mpira, ndimavina*.', '**Liking**: *Ndimakonda kuwerenga*, *Ndimakonda kuvina*.', '**How often**: *kawirikawiri, nthawi zina, kamodzi pa sabata*.'],
  ex: [['Nthawi yopuma ndimasewera mpira.', 'In my free time I play football.'], ['Ndimakonda kuvina.', 'I like dancing.']],
  drills: [{ p: 'I like reading: Ndimakonda ___', a: ['kuwerenga'] }, { p: 'football: ___', a: ['mpira'] }, { p: 'once a week: kamodzi pa ___', a: ['sabata'] }] });

const sn = leisure('sn', 17, { title: 'Nguva yekuzorora: hobbies', can: ['Say what you do in your free time', 'Choose kutamba or kuridza', 'Name the mbira'],
  words: [['nguva yekuzorora', 'free time'], ['mutambo', 'game; play'], ['nhabvu', 'football'], ['mbira', 'mbira (thumb piano)'], ['kuridza', 'to play (an instrument)', null, 'v']],
  sum: 'kutamba (to play a game; to dance): ndinotamba nhabvu; kuridza (to play an instrument): ndinoridza mbira; ndinofarira + infinitive (ndinofarira kuverenga = I like reading); kamwe pasvondo (once a week).',
  body: ['**Unoita sei panguva yekuzorora?** — *Ndinoverenga, ndinotamba nhabvu*.', '**Two kinds of “play”**: *kutamba* for games (and dancing), *kuridza* for instruments like the *mbira*.', '**Liking**: *Ndinofarira kuverenga*. **How often**: *kazhinji, dzimwe nguva, kamwe pasvondo*.'],
  ex: [['Panguva yekuzorora ndinoridza mbira.', 'In my free time I play the mbira.'], ['Ndinotamba nhabvu kamwe pasvondo.', 'I play football once a week.']],
  drills: [{ p: 'I play the mbira: ndino___ mbira', a: ['ridza'] }, { p: 'football: ___', a: ['nhabvu'] }, { p: 'once a week: kamwe ___', a: ['pasvondo'] }] });

const mg = leisure('mg', 18, { title: 'Fotoana malalaka: hobbies', can: ['Say what you do in your free time', 'Say tiako ny …', 'Say indraindray, matetika'],
  words: [['fotoana malalaka', 'free time'], ['lalao', 'game; play'], ['milalao', 'to play', null, 'v'], ['baolina', 'ball; football'], ['mandihy', 'to dance', null, 'v'], ['mihira', 'to sing', null, 'v']],
  sum: 'milalao (to play): milalao baolina aho (I play football); tiako ny + verb (tiako ny mamaky boky = I like reading); matetika (often), indraindray (sometimes), indray mandeha isan-kerinandro (once a week).',
  body: ['**Inona no ataonao amin’ny fotoana malalaka?** — *Mamaky boky aho, milalao baolina aho*.', '**Liking**: *Tiako ny mandihy*, *Tiako ny mihira*.', '**How often**: *matetika, indraindray, indray mandeha isan-kerinandro*.'],
  ex: [['Rehefa malalaka aho dia milalao baolina.', 'When I’m free I play football.'], ['Tiako ny mandihy.', 'I like dancing.']],
  drills: [{ p: 'to play football: ___ baolina', a: ['milalao'] }, { p: 'I like reading: ___ ny mamaky boky', a: ['tiako', 'Tiako'] }, { p: 'sometimes: ___', a: ['indraindray'] }] });

const am = leisure('am', 18, { title: 'የእረፍት ጊዜ: hobbies', can: ['Say what you do in your free time', 'Say … እወዳለሁ', 'Say በሳምንት አንድ ጊዜ'],
  words: [['የእረፍት ጊዜ', 'free time', 'yeireft gize'], ['ጨዋታ', 'game; play', 'chewata'], ['እግር ኳስ', 'football', 'igir kwas'], ['መደነስ', 'dancing; to dance', 'medenes', 'v']],
  sum: 'መጫወት (to play): እግር ኳስ እጫወታለሁ (I play football); … እወዳለሁ (I like …): ማንበብ እወዳለሁ; ብዙ ጊዜ (often), አንዳንድ ጊዜ (sometimes), በሳምንት አንድ ጊዜ (once a week).',
  body: ['**በእረፍት ጊዜህ ምን ትሠራለህ?** — *አነባለሁ፣ እግር ኳስ እጫወታለሁ*.', '**Liking**: *ማንበብ እወዳለሁ*, *መደነስ እወዳለሁ*.', '**How often**: *ብዙ ጊዜ, አንዳንድ ጊዜ, በሳምንት አንድ ጊዜ*.'],
  ex: [['በእረፍት ጊዜዬ እግር ኳስ እጫወታለሁ።', 'beireft gizeye igir kwas ichawetalehu. — In my free time I play football.'], ['ማንበብ እወዳለሁ።', 'manbeb iwedalehu. — I like reading.']],
  drills: [{ p: 'football: ___', a: ['እግር ኳስ', 'igir kwas'] }, { p: 'I like reading: ማንበብ ___', a: ['እወዳለሁ', 'iwedalehu'] }, { p: 'once a week: በሳምንት አንድ ___', a: ['ጊዜ', 'gize'] }] });

const km = leisure('km', 18, { title: 'ពេលទំនេរ: hobbies', can: ['Say what you do in your free time', 'Say ខ្ញុំចូលចិត្ត …', 'Say មួយសប្តាហ៍ម្តង'],
  words: [['ពេលទំនេរ', 'free time', 'pel tumne'], ['ចំណូលចិត្ត', 'hobby', 'chamnoul chet'], ['លេង', 'to play', 'leng', 'v'], ['បាល់ទាត់', 'football', 'bal toat'], ['រាំ', 'to dance', 'roam', 'v']],
  sum: 'លេង (to play — games and instruments): លេងបាល់ទាត់, លេងហ្គីតា; ចូលចិត្ត + verb (ខ្ញុំចូលចិត្តអានសៀវភៅ = I like reading); ញឹកញាប់ (often), ពេលខ្លះ (sometimes), មួយសប្តាហ៍ម្តង (once a week).',
  body: ['**ពេលទំនេរ អ្នកធ្វើអ្វី?** — *អានសៀវភៅ, លេងបាល់ទាត់, រាំ*.', '**Liking**: *ខ្ញុំចូលចិត្តរាំ*; *ចូលចិត្ត* contains *ចិត្ត* (heart).', '**How often**: *ញឹកញាប់, ពេលខ្លះ, មួយសប្តាហ៍ម្តង*.'],
  ex: [['ពេលទំនេរ ខ្ញុំលេងបាល់ទាត់។', 'pel tumne khnhom leng bal toat. — In my free time I play football.'], ['ខ្ញុំចូលចិត្តអានសៀវភៅ។', 'khnhom chaul chet an siev phov. — I like reading books.']],
  drills: [{ p: 'to play: ___', a: ['លេង', 'leng'] }, { p: 'I like reading: ខ្ញុំ___អានសៀវភៅ', a: ['ចូលចិត្ត', 'chaul chet', 'chol chet'] }, { p: 'hobby: ___', a: ['ចំណូលចិត្ត', 'chamnoul chet'] }] });

const lo = leisure('lo', 18, { title: 'ເວລາຫວ່າງ: hobbies', can: ['Say what you do in your free time', 'Say ຫຼິ້ນ … and ເປົ່າແຄນ', 'Say ຂ້ອຍມັກ …'],
  words: [['ເວລາຫວ່າງ', 'free time', 'vela vang'], ['ຫຼິ້ນ', 'to play', 'lin', 'v'], ['ບານເຕະ', 'football', 'ban te'], ['ແຄນ', 'khaen (bamboo mouth organ)', 'khaen'], ['ຟ້ອນ', 'traditional dance', 'fon']],
  sum: 'ຫຼິ້ນ for games (ຫຼິ້ນບານເຕະ); wind instruments are “blown”: ເປົ່າແຄນ (play the khaen); ມັກ + verb (ຂ້ອຍມັກອ່ານປຶ້ມ = I like reading); ເລື້ອຍໆ (often), ບາງຄັ້ງ (sometimes), ອາທິດລະເທື່ອ (once a week).',
  body: ['**ເວລາຫວ່າງ ເຈົ້າເຮັດຫຍັງ?** — *ອ່ານປຶ້ມ, ຫຼິ້ນບານເຕະ, ຟ້ອນ*.', '**Play**: *ຫຼິ້ນ* for games; the *ແຄນ* is blown: *ເປົ່າແຄນ*.', '**Liking**: *ຂ້ອຍມັກອ່ານປຶ້ມ*. **How often**: *ເລື້ອຍໆ, ບາງຄັ້ງ, ອາທິດລະເທື່ອ*.'],
  ex: [['ເວລາຫວ່າງ ຂ້ອຍຫຼິ້ນບານເຕະ.', 'vela vang khoi lin ban te. — In my free time I play football.'], ['ຂ້ອຍມັກອ່ານປຶ້ມ.', 'khoi mak an puem. — I like reading books.']],
  drills: [{ p: 'to play: ___', a: ['ຫຼິ້ນ', 'lin'] }, { p: 'I like reading: ຂ້ອຍ___ອ່ານປຶ້ມ', a: ['ມັກ', 'mak'] }, { p: 'football: ___', a: ['ບານເຕະ', 'ban te', 'bante'] }] });

const my = leisure('my', 18, { title: 'အားလပ်ချိန်: hobbies', can: ['Say what you do in your free time', 'Say ဘောလုံး / ချင်းလုံး ကစားတယ်', 'Say တစ်ပတ်တစ်ခါ'],
  words: [['အားလပ်ချိန်', 'free time', 'a lat chein'], ['ဝါသနာ', 'hobby; passion', 'wa tha na'], ['ကစား', 'to play', 'ga za', 'v'], ['ဘောလုံး', 'football', 'baw loun'], ['ချင်းလုံး', 'chinlone (cane-ball game)', 'chinlone']],
  sum: 'ကစား (to play games): ဘောလုံး ကစားတယ်, ချင်းလုံး ကစားတယ်; ဝါသနာပါတယ် (to have a passion for): စာဖတ်ရတာ ဝါသနာပါတယ်; ခဏခဏ (often), တစ်ခါတလေ (sometimes), တစ်ပတ်တစ်ခါ (once a week).',
  body: ['**အားလပ်ချိန်မှာ ဘာလုပ်လဲ** — *စာဖတ်တယ်, ဘောလုံး ကစားတယ်*.', '**Chinlone** (*ချင်းလုံး*) is a traditional cane-ball game played in a circle without using the hands.', '**Liking**: *စာဖတ်ရတာ ဝါသနာပါတယ်*. **How often**: *ခဏခဏ, တစ်ခါတလေ, တစ်ပတ်တစ်ခါ*.'],
  ex: [['အားလပ်ချိန်မှာ ဘောလုံး ကစားတယ်။', 'a lat chein hma baw loun ga za de. — In my free time I play football.'], ['တစ်ပတ်တစ်ခါ ချင်းလုံး ကစားတယ်။', 'ta pat ta hka chinlone ga za de. — I play chinlone once a week.']],
  drills: [{ p: 'to play: ___', a: ['ကစား', 'ga za', 'gaza'] }, { p: 'football: ___', a: ['ဘောလုံး', 'baw loun', 'bawlone'] }, { p: 'hobby: ___', a: ['ဝါသနာ', 'wa tha na', 'wathana'] }] });

const tpi = leisure('tpi', 18, { title: 'Fritaim: hobbies', can: ['Say what you do in your free time', 'Say mi laikim …', 'Say sampela taim'],
  words: [['fritaim', 'free time'], ['pilai', 'to play', null, 'v'], ['futbol', 'football'], ['singsing', 'traditional song-and-dance festival'], ['danis', 'dance']],
  sum: 'pilai (to play): mi pilai futbol; mi laikim + verb or noun (mi laikim ritim buk = I like reading); planti taim (often), sampela taim (sometimes), wanpela taim long wik (once a week).',
  body: ['**Yu save mekim wanem long fritaim?** — *Mi ritim buk, mi pilai futbol*.', '**Liking**: *Mi laikim ritim buk*; a *singsing* is a festival of traditional song and dance.', '**How often**: *planti taim, sampela taim, wanpela taim long wik*.'],
  ex: [['Long fritaim mi pilai futbol.', 'In my free time I play football.'], ['Mi laikim ritim buk.', 'I like reading books.']],
  drills: [{ p: 'to play: ___', a: ['pilai'] }, { p: 'I like reading: Mi ___ ritim buk', a: ['laikim'] }, { p: 'sometimes: ___ taim', a: ['sampela'] }] });

const ceb = leisure('ceb', 18, { title: 'Libre nga oras: hobbies', can: ['Say what you do in your free time', 'Say ganahan ko …', 'Say usahay, kanunay'],
  words: [['libre nga oras', 'free time'], ['kalingawan', 'pastime; entertainment'], ['magdula', 'to play', null, 'v'], ['basketbol', 'basketball'], ['mosayaw', 'to dance', null, 'v'], ['moawit', 'to sing', null, 'v']],
  sum: 'magdula ug (to play): magdula ko ug basketbol; ganahan ko + verb (ganahan ko mobasa = I like reading); kanunay (often), usahay (sometimes), kausa sa usa ka semana (once a week).',
  body: ['**Unsay imong buhaton sa libre nga oras?** — *Magbasa ko, magdula ko ug basketbol*.', '**Liking**: *Ganahan ko mobasa*, *Ganahan ko moawit*.', '**How often**: *kanunay, usahay, kausa sa usa ka semana*.'],
  ex: [['Sa akong libre nga oras, magdula ko ug basketbol.', 'In my free time I play basketball.'], ['Ganahan ko moawit.', 'I like singing.']],
  drills: [{ p: 'I like reading: ___ ko mobasa', a: ['ganahan'] }, { p: 'sometimes: ___', a: ['usahay'] }, { p: 'to play: ___', a: ['magdula'] }] });

const jv = leisure('jv', 19, { title: 'Wektu luang: hobbies', can: ['Say what you do in your free time', 'Say nabuh gamelan', 'Say aku seneng …'],
  words: [['wektu luang', 'free time'], ['hobi', 'hobby'], ['bal-balan', 'football'], ['gamelan', 'gamelan (gong-and-metallophone orchestra)'], ['nabuh', 'to strike; to play (gamelan)', null, 'v'], ['nembang', 'to sing (traditional)', null, 'v']],
  sum: 'main (to play): main bal-balan; gamelan instruments are struck: nabuh gamelan; aku seneng + verb (aku seneng maca = I like reading); asring (often), kadhang-kadhang (sometimes).',
  body: ['**Yen wektu luang, kowe ngapa?** — *Maca, main bal-balan, nembang*.', '**Gamelan**: the instruments are struck, so you *nabuh gamelan*.', '**Liking**: *Aku seneng maca*. **How often**: *asring, kadhang-kadhang, seminggu sepisan*.'],
  ex: [['Yen wektu luang aku main bal-balan.', 'In my free time I play football.'], ['Aku seneng nabuh gamelan.', 'I like playing the gamelan.']],
  drills: [{ p: 'to play the gamelan: ___ gamelan', a: ['nabuh'] }, { p: 'I like reading: Aku seneng ___', a: ['maca'] }, { p: 'football: ___', a: ['bal-balan'] }] });

const su = leisure('su', 19, { title: 'Waktu luang: hobbies', can: ['Say what you do in your free time', 'Say maén angklung', 'Say abdi resep …'],
  words: [['waktu luang', 'free time'], ['hobi', 'hobby'], ['ulin', 'to play; to hang out', null, 'v'], ['maén bal', 'to play football', null, 'v'], ['angklung', 'angklung (bamboo instrument)'], ['nyanyi', 'to sing', null, 'v']],
  sum: 'maén (to play): maén bal, maén angklung; abdi resep + verb (abdi resep maca = I like reading); sering (often), sakapeung (sometimes), saminggu sakali (once a week).',
  body: ['**Upami keur luang, sok naon?** — *Maca, maén bal, maén angklung*.', '**The angklung** is a West Javanese bamboo instrument, shaken to sound one note each.', '**Liking**: *Abdi resep maca*. **How often**: *sering, sakapeung, saminggu sakali*.'],
  ex: [['Upami keur luang, abdi maén angklung.', 'When I have free time, I play the angklung.'], ['Abdi resep maca.', 'I like reading.']],
  drills: [{ p: 'I like reading: Abdi ___ maca', a: ['resep'] }, { p: 'sometimes: ___', a: ['sakapeung'] }, { p: 'to play football: ___ bal', a: ['maén', 'maen'] }] });

export const EXT_LEISURE_5 = { zu, xh, yo, ha, ig, so, ny, sn, mg, am, km, lo, my, tpi, ceb, jv, su };
