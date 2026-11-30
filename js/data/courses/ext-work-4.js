// “Work and jobs” units for eighteen smaller courses: asking what someone does, “work as” and “work in”.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function work(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Ask and say what people do for a living and where they work.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', 'work', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-work`, u: n, level: 'A2', title: 'Jobs: what you do and where', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const mt = work('mt', 17, { title: 'X’xogħol tagħmel? Work', can: ['Ask X’xogħol tagħmel?', 'Say jien għalliem / għalliema', 'Use naħdem bħala / naħdem f’'],
  words: [['għalliem', 'teacher (m)'], ['infermier', 'nurse (m)'], ['inġinier', 'engineer'], ['kok', 'cook; chef'], ['bejjiegħ', 'seller'], ['uffiċċju', 'office'], ['paga', 'pay; salary'], ['kollega', 'colleague']],
  sum: 'X’xogħol tagħmel? — Jien għalliem / għalliema (no article); naħdem bħala (work as); naħdem f’ / fil- (work in): naħdem fl-isptar.',
  body: ['**Asking**: *X’xogħol tagħmel?*', '**I am a …** with no article: *Jien għalliem*, *Hija infermiera*.', '**As / in**: *Ħija jaħdem bħala inġinier*, *Naħdem fl-isptar / f’uffiċċju*.'],
  ex: [['X’xogħol tagħmel? — Jien infermiera, naħdem fl-isptar.', 'What do you do? I’m a nurse; I work in the hospital.'], ['Ħija jaħdem bħala inġinier.', 'My brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['xogħol', 'xoghol'] }, { p: 'works as an engineer: jaħdem ___ inġinier', a: ['bħala', 'bhala'] }, { p: 'office: ___', a: ['uffiċċju', 'ufficcju'] }] });

const lb = work('lb', 17, { title: 'Wat schaffs du? Work', can: ['Ask Wat schaffs du?', 'Say ech sinn Enseignant (no article)', 'Use schaffen als / schaffen am'],
  words: [['Beruff', 'profession'], ['Enseignant', 'teacher'], ['Infirmière', 'nurse (f)'], ['Ingenieur', 'engineer'], ['Kach', 'cook'], ['Verkeefer', 'salesperson'], ['Büro', 'office'], ['Pai', 'pay; salary'], ['Kolleg', 'colleague']],
  sum: 'Wat schaffs du? — Ech sinn Enseignant (no article); schaffen als (work as); schaffen am / an der / bei (work in / for): Ech schaffen am Spidol.',
  body: ['**Asking**: *Wat schaffs du?* or *Wat ass däi Beruff?*', '**No article** with a profession: *Ech sinn Enseignant*, *Si ass Infirmière* (many job words come from French).', '**As / in**: *Hie schafft als Ingenieur*, *Ech schaffen am Spidol / bei enger Bank*.'],
  ex: [['Wat schaffs du? — Ech sinn Infirmière a schaffen am Spidol.', 'What do you do? I’m a nurse and work in the hospital.'], ['Mäi Brudder schafft als Ingenieur.', 'My brother works as an engineer.']],
  drills: [{ p: 'work as: schaffen ___', a: ['als'] }, { p: 'office: ___', a: ['Büro', 'büro', 'buro'] }, { p: 'What do you do?: Wat ___ du?', a: ['schaffs'] }] });

const fy = work('fy', 17, { title: 'Wat dochsto foar wurk? Work', can: ['Ask Wat dochsto foar wurk?', 'Say ik bin learaar (no article)', 'Use wurkje as / wurkje yn'],
  words: [['baan', 'job'], ['learaar', 'teacher'], ['ferpleechkundige', 'nurse'], ['yngenieur', 'engineer'], ['kok', 'cook'], ['ferkeaper', 'salesperson'], ['kantoar', 'office'], ['lean', 'wage; salary'], ['kollega', 'colleague']],
  sum: 'Wat dochsto foar wurk? — Ik bin learaar (no article); wurkje as (work as); wurkje by / yn (by in bank, yn in sikehûs).',
  body: ['**Asking**: *Wat dochsto foar wurk?*', '**No article** with a profession: *Ik bin learaar*, *Sy is ferpleechkundige*.', '**As / at / in**: *Hy wurket as yngenieur*, *Ik wurkje by in bank*, *Ik wurkje yn in sikehûs*.'],
  ex: [['Wat dochsto foar wurk? — Ik bin ferpleechkundige en ik wurkje yn in sikehûs.', 'What do you do? I’m a nurse and I work in a hospital.'], ['Myn broer wurket as yngenieur.', 'My brother works as an engineer.']],
  drills: [{ p: 'work as: wurkje ___', a: ['as'] }, { p: 'office: ___', a: ['kantoar'] }, { p: 'wage: ___', a: ['lean'] }] });

const lat = work('lat', 17, { title: 'Agricola, mercator, magister: work', can: ['Name Roman occupations', 'Say magister sum', 'Use in + ablative for the workplace'],
  words: [['labor', 'work; toil'], ['magister', 'teacher'], ['agricola', 'farmer'], ['mercator', 'merchant'], ['faber', 'craftsman; smith'], ['miles', 'soldier'], ['nauta', 'sailor'], ['coquus', 'cook'], ['merces', 'wages; pay']],
  sum: 'predicate nominative: magister sum (I am a teacher); in + ablative for the place: in schola, in foro, in agris; agricola and nauta are masculine although they end in -a.',
  body: ['**I am a …**: *Magister sum*, *Pater meus mercator est*.', '**Where**: *in* + ablative: *In schola laboro*, *in foro*, *in agris* (in the fields).', '**Watch the gender**: *agricola, nauta, poeta* are 1st-declension nouns but masculine: *agricola bonus*.'],
  ex: [['Magister sum et in schola laboro.', 'I’m a teacher and I work in a school.'], ['Pater meus mercator est.', 'My father is a merchant.']],
  drills: [{ p: 'I work: ___', a: ['laboro'] }, { p: 'farmer: ___', a: ['agricola'] }, { p: 'sailor: ___', a: ['nauta'] }] });

const yi = work('yi', 19, { title: 'וואָס איז דײַן פּראָפֿעסיע? Work', can: ['Ask וואָס איז דײַן פּראָפֿעסיע?', 'Say איך בין אַ לערער (with אַ)', 'Use אַרבעטן ווי / אַרבעטן אין'],
  words: [['פּראָפֿעסיע', 'profession', 'profesye'], ['לערער', 'teacher', 'lerer'], ['קראַנקן־שוועסטער', 'nurse', 'krankn-shvester'], ['אינזשעניר', 'engineer', 'inzhenir'], ['קוכער', 'cook', 'kukher'], ['פֿאַרקויפֿער', 'salesperson', 'farkoyfer'], ['ביוראָ', 'office', 'byuro'], ['געהאַלט', 'salary', 'gehalt'], ['קאָלעגע', 'colleague', 'kolege']],
  sum: 'וואָס איז דײַן פּראָפֿעסיע? — איך בין אַ לערער (Yiddish uses the article אַ / אַן with professions); אַרבעטן ווי (work as); אַרבעטן אין (work in).',
  body: ['**Asking**: *וואָס איז דײַן פּראָפֿעסיע?* or *וואָס טוסטו?*', '**With the article**: *איך בין אַ לערער*, *זי איז אַ קראַנקן־שוועסטער*, *ער איז אַן אינזשעניר* (*אַן* before a vowel).', '**As / in**: *ער אַרבעט ווי אַ קוכער*, *איך אַרבעט אין אַ ביוראָ*.'],
  ex: [['וואָס איז דײַן פּראָפֿעסיע? — איך בין אַ קראַנקן־שוועסטער, איך אַרבעט אין שפּיטאָל.', 'vos iz dayn profesye? — ikh bin a krankn-shvester, ikh arbet in shpitol. — What’s your profession? I’m a nurse; I work in a hospital.'], ['מײַן ברודער אַרבעט ווי אַן אינזשעניר.', 'mayn bruder arbet vi an inzhenir. — My brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['אַרבעט', 'ארבעט', 'arbet'] }, { p: 'teacher: ___', a: ['לערער', 'lerer'] }, { p: 'works as an engineer: אַרבעט ___ אַן אינזשעניר', a: ['ווי', 'vi'] }] });

const tg = work('tg', 18, { title: 'Шумо чӣ кор мекунед? Work', can: ['Ask Шумо чӣ кор мекунед?', 'Say ман муаллим ҳастам', 'Use дар … кор мекунам and ҳамчун'],
  words: [['ихтисос', 'profession; speciality', 'ikhtisos'], ['муаллим', 'teacher', 'muallim'], ['ҳамшира', 'nurse', 'hamshira'], ['муҳандис', 'engineer', 'muhandis'], ['ошпаз', 'cook', 'oshpaz'], ['фурӯшанда', 'salesperson', 'furūshanda'], ['идора', 'office', 'idora'], ['маош', 'salary', 'maosh'], ['ҳамкор', 'colleague', 'hamkor']],
  sum: 'Шумо чӣ кор мекунед? — Ман муаллим ҳастам / муаллимам; дар … кор мекунам (I work in); ҳамчун (as): ҳамчун муҳандис кор мекунад.',
  body: ['**Asking**: *Шумо чӣ кор мекунед?*', '**I am a …**: *Ман муаллим ҳастам* or *муаллимам*.', '**In / as**: *Дар беморхона кор мекунам*; *Ҳамчун ошпаз кор мекунад*.'],
  ex: [['Шумо чӣ кор мекунед? — Ман ҳамшира ҳастам, дар беморхона кор мекунам.', 'Shumo chī kor mekuned? — Man hamshira hastam, dar bemorkhona kor mekunam. — What do you do? I’m a nurse; I work in a hospital.'], ['Бародарам ҳамчун муҳандис кор мекунад.', 'Barodaram hamchun muhandis kor mekunad. — My brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['кор', 'kor'] }, { p: 'as an engineer: ___ муҳандис', a: ['ҳамчун', 'hamchun'] }, { p: 'salary: ___', a: ['маош', 'maosh'] }] });

const kk = work('kk', 18, { title: 'Қайда жұмыс істейсіз? Work', can: ['Ask Қайда жұмыс істейсіз?', 'Say мен мұғаліммін', 'Use -да жұмыс істеймін and болып'],
  words: [['мамандық', 'profession', 'mamandyq'], ['мұғалім', 'teacher', 'mūğalim'], ['мейірбике', 'nurse', 'meiirbike'], ['инженер', 'engineer', 'injener'], ['аспаз', 'cook', 'aspaz'], ['сатушы', 'salesperson', 'satushy'], ['кеңсе', 'office', 'keñse'], ['жалақы', 'salary', 'jalaqy'], ['әріптес', 'colleague', 'äriptes']],
  sum: 'profession + -мын / -мін (I am): мұғаліммін; place + -да / -де жұмыс істеймін (I work in); болып (as): инженер болып жұмыс істейді.',
  body: ['**Asking**: *Қайда жұмыс істейсіз?* (where?), *Мамандығыңыз кім?* (profession?)', '**I am a …**: *Мен мұғаліммін*, *Мен мейірбикемін*.', '**In / as**: *Ауруханада жұмыс істеймін*; *Аспаз болып жұмыс істейді*.'],
  ex: [['Қайда жұмыс істейсіз? — Мен мейірбикемін, ауруханада жұмыс істеймін.', 'Qaida jūmys isteisiz? — Men meiirbikemin, auruhanada jūmys isteimin. — Where do you work? I’m a nurse; I work in a hospital.'], ['Ағам инженер болып жұмыс істейді.', 'Ağam injener bolyp jūmys isteidi. — My older brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['жұмыс', 'jūmys', 'jumys', 'zhumys'] }, { p: 'as an engineer: инженер ___', a: ['болып', 'bolyp'] }, { p: 'salary: ___', a: ['жалақы', 'jalaqy', 'zhalaky'] }] });

const ky = work('ky', 17, { title: 'Кайда иштейсиз? Work', can: ['Ask Кайда иштейсиз?', 'Say мен мугалиммин', 'Use -да иштейм and болуп'],
  words: [['иш', 'work; job', 'ish'], ['кесип', 'profession', 'kesip'], ['мугалим', 'teacher', 'mugalim'], ['медайым', 'nurse', 'medayym'], ['инженер', 'engineer', 'injener'], ['ашпозчу', 'cook', 'ashpozchu'], ['сатуучу', 'salesperson', 'satuuchu'], ['кеңсе', 'office', 'keñse'], ['айлык', 'monthly salary', 'aylyk'], ['кесиптеш', 'colleague', 'kesiptesh']],
  sum: 'profession + -мын / -мин (I am): мугалиммин; place + -да / -де иштейм (I work in); болуп (as): инженер болуп иштейт.',
  body: ['**Asking**: *Кайда иштейсиз?* (where?), *Кесибиңиз эмне?* (profession?)', '**I am a …**: *Мен мугалиммин*, *Мен медайыммын*.', '**In / as**: *Ооруканада иштейм*; *Ашпозчу болуп иштейт*.'],
  ex: [['Кайда иштейсиз? — Мен медайыммын, ооруканада иштейм.', 'Kayda ishteysiz? — Men medayymmyn, oorukanada ishteym. — Where do you work? I’m a nurse; I work in a hospital.'], ['Агам инженер болуп иштейт.', 'Agam injener bolup ishteyt. — My older brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['иш', 'ish'] }, { p: 'as an engineer: инженер ___', a: ['болуп', 'bolup'] }, { p: 'monthly salary: ___', a: ['айлык', 'aylyk', 'ailyk'] }] });

const tt = work('tt', 17, { title: 'Кайда эшлисез? Work', can: ['Ask Кайда эшлисез?', 'Say мин укытучымын', 'Use -да эшлим and булып'],
  words: [['һөнәр', 'trade; profession', 'hönär'], ['укытучы', 'teacher', 'uqıtuçı'], ['инженер', 'engineer', 'injener'], ['ашчы', 'cook', 'aşçı'], ['сатучы', 'salesperson', 'satuçı'], ['офис', 'office', 'ofis'], ['хезмәттәш', 'colleague', 'xezmättäş']],
  sum: 'profession + -мын / -мен (I am): укытучымын; place + -да / -дә эшлим (I work in): мәктәптә эшлим; булып (as): инженер булып эшли.',
  body: ['**Asking**: *Кайда эшлисез?* (where do you work?)', '**I am a …**: *Мин укытучымын*.', '**In / as**: *Мәктәптә эшлим*; *Ашчы булып эшли*.'],
  ex: [['Кайда эшлисез? — Мин укытучымын, мәктәптә эшлим.', 'Qayda eşlisez? — Min uqıtuçımın, mäktäptä eşlim. — Where do you work? I’m a teacher; I work at a school.'], ['Абыем инженер булып эшли.', 'Abıyem injener bulıp eşli. — My older brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['эш', 'eş', 'esh'] }, { p: 'as an engineer: инженер ___', a: ['булып', 'bulıp', 'bulyp'] }, { p: 'teacher: ___', a: ['укытучы', 'uqıtuçı', 'ukytuchy'] }] });

const mn = work('mn', 17, { title: 'Та ямар ажил хийдэг вэ? Work', can: ['Ask Та ямар ажил хийдэг вэ?', 'Say би багш', 'Use -д ажилладаг and -аар (as)'],
  words: [['мэргэжил', 'profession', 'mergejil'], ['багш', 'teacher', 'bagsh'], ['сувилагч', 'nurse', 'suvilagch'], ['инженер', 'engineer', 'injener'], ['тогооч', 'cook', 'togooch'], ['худалдагч', 'salesperson', 'khudaldagch'], ['цалин', 'salary', 'tsalin']],
  sum: 'Та ямар ажил хийдэг вэ? — Би багш (no verb needed); place + -д / -т ажилладаг (work in): эмнэлэгт ажилладаг; -аар / -ээр (as): инженерээр ажилладаг.',
  body: ['**Asking**: *Та ямар ажил хийдэг вэ?*', '**I am a …**: *Би багш*, *Тэр сувилагч*.', '**In / as**: *Эмнэлэгт ажилладаг*; the instrumental *-аар / -ээр* means “as”: *тогоочоор ажилладаг*.'],
  ex: [['Та ямар ажил хийдэг вэ? — Би сувилагч, эмнэлэгт ажилладаг.', 'Ta yamar ajil khiideg ve? — Bi suvilagch, emnelegt ajilladag. — What work do you do? I’m a nurse; I work in a hospital.'], ['Ах маань инженерээр ажилладаг.', 'Akh maan’ injenereer ajilladag. — My older brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['ажил', 'ajil'] }, { p: 'teacher: ___', a: ['багш', 'bagsh'] }, { p: 'salary: ___', a: ['цалин', 'tsalin'] }] });

const ps = work('ps', 17, { title: 'ته څه کار کوې؟ Work', can: ['Ask ته څه کار کوې؟', 'Say زه ښوونکی یم', 'Use په … کې کار کوم'],
  words: [['دنده', 'job; duty', 'danda'], ['ښوونکی', 'teacher', 'x̌owunkay'], ['انجنیر', 'engineer', 'injinir'], ['دفتر', 'office', 'daftar'], ['معاش', 'salary', 'maʿāš'], ['همکار', 'colleague', 'hamkār']],
  sum: 'ته څه کار کوې؟ — زه ښوونکی یم (I’m a teacher); په … کې کار کوم (I work in): په روغتون کې کار کوم.',
  body: ['**Asking**: *ته څه کار کوې؟* (informal), *تاسو څه کار کوئ؟* (polite).', '**I am a …**: *زه ښوونکی یم*, *هغه انجنیر دی*.', '**Where**: *په … کې کار کوم*: *په دفتر کې کار کوم*.'],
  ex: [['ته څه کار کوې؟ — زه نرسه یم، په روغتون کې کار کوم.', 'tə tsə kār kawe? — zə narsa yəm, pə roğtun ke kār kawəm. — What work do you do? I’m a nurse; I work in a hospital.'], ['زما ورور انجنیر دی.', 'zmā wror injinir day. — My brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['کار', 'kār', 'kar'] }, { p: 'office: ___', a: ['دفتر', 'daftar'] }, { p: 'colleague: ___', a: ['همکار', 'hamkār', 'hamkar'] }] });

const ckb = work('ckb', 17, { title: 'چی کارێک دەکەیت؟ Work', can: ['Ask چی کارێک دەکەیت؟', 'Say مامۆستام', 'Use لە … کار دەکەم and وەک'],
  words: [['پیشە', 'profession', 'pîşe'], ['مامۆستا', 'teacher', 'mamosta'], ['پەرستار', 'nurse', 'perestar'], ['ئەندازیار', 'engineer', 'endazyar'], ['فرۆشیار', 'salesperson', 'froşyar'], ['مووچە', 'salary', 'mûçe'], ['هاوکار', 'colleague', 'hawkar']],
  sum: 'چی کارێک دەکەیت؟ — profession + -م (I am): مامۆستام; لە … کار دەکەم (I work in): لە نەخۆشخانە کار دەکەم; وەک (as): وەک ئەندازیار کار دەکات.',
  body: ['**Asking**: *چی کارێک دەکەیت؟*', '**I am a …** with *-م*: *مامۆستام, پەرستارم*.', '**In / as**: *لە نەخۆشخانە کار دەکەم*; *وەک ئەندازیار کار دەکات*.'],
  ex: [['چی کارێک دەکەیت؟ — پەرستارم، لە نەخۆشخانە کار دەکەم.', 'çî karêk dekeyt? — perestarim, le nexoşxane kar dekem. — What work do you do? I’m a nurse; I work in a hospital.'], ['براکەم وەک ئەندازیار کار دەکات.', 'brakem wek endazyar kar dekat. — My brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['کار', 'kar'] }, { p: 'as an engineer: ___ ئەندازیار', a: ['وەک', 'wek'] }, { p: 'salary: ___', a: ['مووچە', 'mûçe', 'muche'] }] });

const kmr = work('kmr', 17, { title: 'Tu çi karî dikî? Work', can: ['Ask Tu çi karî dikî?', 'Say ez mamoste me', 'Use li … dixebitim and wek'],
  words: [['pîşe', 'profession'], ['mamoste', 'teacher'], ['hemşîre', 'nurse'], ['endezyar', 'engineer'], ['aşpêj', 'cook'], ['firoşkar', 'salesperson'], ['nivîsgeh', 'office'], ['meaş', 'salary'], ['hevkar', 'colleague']],
  sum: 'Tu çi karî dikî? — Ez mamoste me (I’m a teacher); ez li … dixebitim (I work at / in): li nexweşxaneyê dixebitim; wek (as): wek endezyar dixebite.',
  body: ['**Asking**: *Tu çi karî dikî?*', '**I am a …**: *Ez mamoste me*, *Ew hemşîre ye*.', '**In / as**: *Ez li nivîsgehê dixebitim*; *Ew wek aşpêj dixebite*.'],
  ex: [['Tu çi karî dikî? — Ez hemşîre me, li nexweşxaneyê dixebitim.', 'What work do you do? I’m a nurse; I work at a hospital.'], ['Birayê min wek endezyar dixebite.', 'My brother works as an engineer.']],
  drills: [{ p: 'I work: ___', a: ['dixebitim'] }, { p: 'as an engineer: ___ endezyar', a: ['wek'] }, { p: 'colleague: ___', a: ['hevkar'] }] });

const ht = work('ht', 18, { title: 'Ki travay ou fè? Work', can: ['Ask Ki travay ou fè?', 'Say mwen se pwofesè', 'Use travay kòm / travay nan'],
  words: [['pwofesè', 'teacher'], ['enfimyè', 'nurse'], ['enjenyè', 'engineer'], ['kizinye', 'cook'], ['machann', 'vendor; seller'], ['biwo', 'office'], ['salè', 'salary'], ['kòlèg', 'colleague']],
  sum: 'Ki travay ou fè? — Mwen se pwofesè (se links a noun: I am a …); travay kòm (work as); travay nan (work in): mwen travay nan lopital.',
  body: ['**Asking**: *Ki travay ou fè?*', '**I am a …** with *se*: *Mwen se pwofesè*, *Li se enfimyè* (adjectives take no *se*: *Mwen fatige*).', '**As / in**: *Li travay kòm kizinye*, *Mwen travay nan yon biwo*.'],
  ex: [['Ki travay ou fè? — Mwen se enfimyè, mwen travay nan lopital.', 'What work do you do? I’m a nurse; I work in a hospital.'], ['Frè m travay kòm enjenyè.', 'My brother works as an engineer.']],
  drills: [{ p: 'I’m a teacher: Mwen ___ pwofesè', a: ['se'] }, { p: 'works as an engineer: travay ___ enjenyè', a: ['kòm', 'kom'] }, { p: 'salary: ___', a: ['salè', 'sale'] }] });

const gu = work('gu', 17, { title: 'તમે શું કામ કરો છો? Work', can: ['Ask તમે શું કામ કરો છો?', 'Say હું શિક્ષક છું', 'Use -માં કામ (in) and તરીકે (as)'],
  words: [['નોકરી', 'job', 'nokrī'], ['શિક્ષક', 'teacher', 'shikshak'], ['નર્સ', 'nurse', 'nars'], ['ઇજનેર', 'engineer', 'ijner'], ['રસોઇયો', 'cook', 'rasoiyo'], ['દુકાનદાર', 'shopkeeper', 'dukāndār'], ['પગાર', 'salary', 'pagār'], ['સહકર્મી', 'colleague', 'sahkarmī']],
  sum: 'તમે શું કામ કરો છો? — હું શિક્ષક છું; …-માં કામ કરું છું (work in): હોસ્પિટલમાં; તરીકે (as): ઇજનેર તરીકે કામ કરે છે.',
  body: ['**Asking**: *તમે શું કામ કરો છો?*', '**I am a …**: *હું શિક્ષક છું*, *તે નર્સ છે*.', '**In / as**: *ઓફિસમાં કામ કરું છું*; *રસોઇયા તરીકે કામ કરે છે*.'],
  ex: [['તમે શું કામ કરો છો? — હું નર્સ છું, હોસ્પિટલમાં કામ કરું છું.', 'tame shuṁ kām karo cho? — huṁ nars chuṁ, hospiṭalmāṁ kām karuṁ chuṁ. — What work do you do? I’m a nurse; I work in a hospital.'], ['મારો ભાઈ ઇજનેર તરીકે કામ કરે છે.', 'māro bhāī ijner tarīke kām kare che. — My brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['કામ', 'kām', 'kam'] }, { p: 'as an engineer: ઇજનેર ___', a: ['તરીકે', 'tarīke', 'tarike'] }, { p: 'salary: ___', a: ['પગાર', 'pagār', 'pagar'] }] });

const pa = work('pa', 19, { title: 'ਤੁਸੀਂ ਕੀ ਕੰਮ ਕਰਦੇ ਹੋ? Work', can: ['Ask ਤੁਸੀਂ ਕੀ ਕੰਮ ਕਰਦੇ ਹੋ?', 'Say ਮੈਂ ਅਧਿਆਪਕ ਹਾਂ', 'Use … ਵਿੱਚ ਕੰਮ ਕਰਨਾ'],
  words: [['ਕੰਮ', 'work', 'kamm'], ['ਨੌਕਰੀ', 'job', 'naukrī'], ['ਅਧਿਆਪਕ', 'teacher', 'adhiāpak'], ['ਨਰਸ', 'nurse', 'naras'], ['ਇੰਜੀਨੀਅਰ', 'engineer', 'injīnīar'], ['ਦੁਕਾਨਦਾਰ', 'shopkeeper', 'dukāndār'], ['ਦਫ਼ਤਰ', 'office', 'dafatar'], ['ਤਨਖ਼ਾਹ', 'salary', 'tankhāh']],
  sum: 'ਤੁਸੀਂ ਕੀ ਕੰਮ ਕਰਦੇ ਹੋ? — ਮੈਂ ਅਧਿਆਪਕ ਹਾਂ; … ਵਿੱਚ ਕੰਮ ਕਰਦਾ / ਕਰਦੀ ਹਾਂ (I work in).',
  body: ['**Asking**: *ਤੁਸੀਂ ਕੀ ਕੰਮ ਕਰਦੇ ਹੋ?*', '**I am a …**: *ਮੈਂ ਅਧਿਆਪਕ ਹਾਂ*, *ਉਹ ਇੰਜੀਨੀਅਰ ਹੈ*.', '**Where**: *ਦਫ਼ਤਰ ਵਿੱਚ ਕੰਮ ਕਰਦਾ ਹਾਂ*, *ਹਸਪਤਾਲ ਵਿੱਚ ਕੰਮ ਕਰਦੀ ਹਾਂ*.'],
  ex: [['ਤੁਸੀਂ ਕੀ ਕੰਮ ਕਰਦੇ ਹੋ? — ਮੈਂ ਨਰਸ ਹਾਂ, ਹਸਪਤਾਲ ਵਿੱਚ ਕੰਮ ਕਰਦੀ ਹਾਂ।', 'tusī̃ kī kamm karde ho? — maĩ naras hā̃, haspatāl vicc kamm kardī hā̃. — What work do you do? I’m a nurse; I work in a hospital.'], ['ਮੇਰਾ ਭਰਾ ਇੰਜੀਨੀਅਰ ਹੈ।', 'merā bharā injīnīar hai. — My brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['ਕੰਮ', 'kamm', 'kam'] }, { p: 'office: ___', a: ['ਦਫ਼ਤਰ', 'ਦਫਤਰ', 'dafatar', 'daftar'] }, { p: 'salary: ___', a: ['ਤਨਖ਼ਾਹ', 'ਤਨਖਾਹ', 'tankhāh', 'tankhah'] }] });

const ml = work('ml', 17, { title: 'എന്ത് ജോലി ചെയ്യുന്നു? Work', can: ['Ask നിങ്ങൾ എന്ത് ജോലി ചെയ്യുന്നു?', 'Say ഞാൻ അധ്യാപകനാണ്', 'Use -ൽ ജോലി (in) and -ആയി (as)'],
  words: [['അധ്യാപകൻ', 'teacher (m)', 'adhyāpakan'], ['എഞ്ചിനീയർ', 'engineer', 'eñcinīyar'], ['പാചകക്കാരൻ', 'cook (m)', 'pācakakkāran'], ['കച്ചവടക്കാരൻ', 'trader; shopkeeper', 'kaccavaṭakkāran'], ['ഓഫീസ്', 'office', 'ōphīs'], ['ശമ്പളം', 'salary', 'śampaḷaṁ'], ['സഹപ്രവർത്തകൻ', 'colleague (m)', 'sahapravarttakan']],
  sum: 'നിങ്ങൾ എന്ത് ജോലി ചെയ്യുന്നു? — ഞാൻ അധ്യാപകനാണ് (I am a teacher: -ആണ്); -ൽ ജോലി ചെയ്യുന്നു (work in): ഓഫീസിൽ; -ആയി (as): എഞ്ചിനീയറായി ജോലി ചെയ്യുന്നു.',
  body: ['**Asking**: *നിങ്ങൾ എന്ത് ജോലി ചെയ്യുന്നു?*', '**I am a …** with *-ആണ്*: *ഞാൻ അധ്യാപകനാണ്*, *അവൾ ഡോക്ടറാണ്*.', '**In / as**: *ഓഫീസിൽ ജോലി ചെയ്യുന്നു*; *പാചകക്കാരനായി ജോലി ചെയ്യുന്നു*.'],
  ex: [['നിങ്ങൾ എന്ത് ജോലി ചെയ്യുന്നു? — ഞാൻ അധ്യാപകനാണ്, ഒരു സ്കൂളിൽ ജോലി ചെയ്യുന്നു.', 'niṅṅaḷ ent jōli ceyyunnu? — ñān adhyāpakanāṇ, oru skūḷil jōli ceyyunnu. — What work do you do? I’m a teacher; I work at a school.'], ['എന്റെ ചേട്ടൻ എഞ്ചിനീയറായി ജോലി ചെയ്യുന്നു.', 'ente cēṭṭan eñcinīyarāyi jōli ceyyunnu. — My older brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['ജോലി', 'jōli', 'joli'] }, { p: 'salary: ___', a: ['ശമ്പളം', 'śampaḷaṁ', 'shambalam', 'shampalam'] }, { p: 'office: ___', a: ['ഓഫീസ്', 'ōphīs', 'ofis', 'office'] }] });

const kn = work('kn', 17, { title: 'ಏನು ಕೆಲಸ ಮಾಡುತ್ತೀರಿ? Work', can: ['Ask ನೀವು ಏನು ಕೆಲಸ ಮಾಡುತ್ತೀರಿ?', 'Say ನಾನು ಶಿಕ್ಷಕ', 'Use -ಅಲ್ಲಿ (in) and ಆಗಿ (as)'],
  words: [['ಉದ್ಯೋಗ', 'job', 'udyōga'], ['ಶಿಕ್ಷಕ', 'teacher', 'śikṣaka'], ['ಎಂಜಿನಿಯರ್', 'engineer', 'en̄jiniyar'], ['ಅಂಗಡಿಯವನು', 'shopkeeper (m)', 'aṅgaḍiyavanu'], ['ಕಚೇರಿ', 'office', 'kacēri'], ['ಸಂಬಳ', 'salary', 'sambaḷa'], ['ಸಹೋದ್ಯೋಗಿ', 'colleague', 'sahōdyōgi']],
  sum: 'ನೀವು ಏನು ಕೆಲಸ ಮಾಡುತ್ತೀರಿ? — ನಾನು ಶಿಕ್ಷಕ (no verb needed); -ಅಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತೇನೆ (work in): ಕಚೇರಿಯಲ್ಲಿ; ಆಗಿ (as): ಎಂಜಿನಿಯರ್ ಆಗಿ ಕೆಲಸ ಮಾಡುತ್ತಾನೆ.',
  body: ['**Asking**: *ನೀವು ಏನು ಕೆಲಸ ಮಾಡುತ್ತೀರಿ?*', '**I am a …**: *ನಾನು ಶಿಕ್ಷಕ*, *ಅವಳು ನರ್ಸ್*.', '**In / as**: *ಕಚೇರಿಯಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತೇನೆ*; *ಎಂಜಿನಿಯರ್ ಆಗಿ ಕೆಲಸ ಮಾಡುತ್ತಾನೆ*.'],
  ex: [['ನೀವು ಏನು ಕೆಲಸ ಮಾಡುತ್ತೀರಿ? — ನಾನು ನರ್ಸ್, ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತೇನೆ.', 'nīvu ēnu kelasa māḍuttīri? — nānu nars, āspatreyalli kelasa māḍuttēne. — What work do you do? I’m a nurse; I work in a hospital.'], ['ನನ್ನ ಅಣ್ಣ ಎಂಜಿನಿಯರ್ ಆಗಿ ಕೆಲಸ ಮಾಡುತ್ತಾನೆ.', 'nanna aṇṇa en̄jiniyar āgi kelasa māḍuttāne. — My older brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['ಕೆಲಸ', 'kelasa'] }, { p: 'salary: ___', a: ['ಸಂಬಳ', 'sambaḷa', 'sambala'] }, { p: 'office: ___', a: ['ಕಚೇರಿ', 'kacēri', 'kacheri'] }] });

export const EXT_WORK_4 = { mt, lb, fy, lat, yi, tg, kk, ky, tt, mn, ps, ckb, kmr, ht, gu, pa, ml, kn };
