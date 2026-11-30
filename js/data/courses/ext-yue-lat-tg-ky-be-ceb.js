// Cantonese (commands; time), Latin (possessives; Roman hours and the Kalends, Nones and Ides), Tajik, Kyrgyz,
// Belarusian and Cebuano (questions, commands, time). Romanisation follows each course’s existing style.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const G = (id, u, level, title, summary, body, examples, drills, mistakes) => ({ id, u, level, title, summary, body, examples, drills, ...(mistakes ? { mistakes } : {}) });

const yue = {
  units: [
    { n: 12, level: 'A2', title: '唔好, 啦, 一齊…啦: commands', goal: 'Ask politely, say “don’t” and suggest doing things together.', can: ['Make friendly commands with 啦: 坐啦', 'Say don’t with 唔好: 唔好擔心', 'Say let’s: 我哋行啦'] },
    { n: 13, level: 'A1', title: '而家幾點? Time and days', goal: 'Tell the time the Cantonese way and name the days.', can: ['Say 三點, 三點半', 'Read minutes by the clock-face number: 三點三 (3:15), 三點九 (3:45)', 'Name the days: 星期一 … 星期日'] },
  ],
  vocab: [
    V('唔好', 'don’t', 'adv', 'grammar', 12, { tr: 'm4 hou2' }), V('擔心', 'to worry', 'v', 'emotions', 12, { tr: 'daam1 sam1' }), V('啦', '(sentence-final) friendly urging', 'part', 'grammar', 12, { tr: 'laa1' }),
    V('請', 'please; to invite', 'v', 'grammar', 12, { tr: 'cing2' }), V('等陣', 'wait a moment; in a while', 'phrase', 'grammar', 12, { tr: 'dang2 zan6' }), V('一齊', 'together', 'adv', 'grammar', 12, { tr: 'jat1 cai4' }),
    V('幾點', 'what time', 'phrase', 'time', 13, { tr: 'gei2 dim2' }), V('半', 'half', 'num', 'time', 13, { tr: 'bun3' }), V('星期一', 'Monday', 'n', 'time', 13, { tr: 'sing1 kei4 jat1' }), V('朝早', 'morning', 'n', 'time', 13, { tr: 'ziu1 zou2' }), V('下晝', 'afternoon', 'n', 'time', 13, { tr: 'haa6 zau3' }),
  ],
  grammar: [
    G('yue-commands', 12, 'A2', 'Commands, “don’t” and “let’s”', 'A bare verb is a command; 啦 at the end makes it friendly or urging (坐啦); 請 is polite (請入嚟); 唔好 + verb = don’t (唔好擔心); let’s = 我哋 / 一齊 + verb + 啦 (我哋行啦).',
      ['A **bare verb** is a command; **啦** at the end makes it friendly or urging: *坐啦* (sit down), *食啦* (go on, eat).', '**請** is polite: *請入嚟* (please come in), *請坐* (please sit).', '**唔好** + verb = don’t: *唔好擔心* (don’t worry), *唔好走* (don’t go).', '**Let’s**: *我哋* (we) or *一齊* (together) + verb + *啦*: *我哋行啦* (let’s go), *一齊食飯啦* (let’s eat together).'],
      [['入嚟坐啦！', 'jap6 lai4 co5 laa1! — Come in and sit down!'], ['唔好擔心，冇事嘅。', 'm4 hou2 daam1 sam1, mou5 si6 ge3. — Don’t worry, it’s fine.'], ['我哋去飲茶啦！', 'ngo5 dei6 heoi3 jam2 caa4 laa1! — Let’s go for dim sum!']],
      [{ p: 'Don’t worry: ___擔心', a: ['唔好', 'm4 hou2', 'm hou', 'mhou'] }, { p: 'Let’s go: 我哋行___', a: ['啦', 'laa1', 'laa'] }, { p: 'Please come in: ___入嚟', a: ['請', 'cing2', 'ching'] }],
      [{ wrong: '唔擔心 (meaning “don’t worry”)', right: '唔好擔心', why: 'Telling someone not to do something uses 唔好.' }]),
    G('yue-time', 13, 'A1', 'Time and days', '而家幾點? — 三點; 三點半 (3:30); minutes are often named by the number on the clock face: 三點三 (3:15), 三點九 (3:45); 朝早 / 下晝 / 夜晚 come first; days: 星期一 … 星期日 (also 禮拜一 …).',
      ['**而家幾點?** — *三點* (three o’clock); *三點鐘* is also used for “at three”.', '**半** = half past: *三點半* (3:30). Minutes are often named by the **number the minute hand points to**: *三點三* (3:15, the hand on 3), *三點九* (3:45). Exact minutes: *三點零三分* (3:03), *三點十分*.', 'Part of the day comes first: *朝早八點* (8 a.m.), *下晝三點* (3 p.m.), *夜晚八點* (8 p.m.).', '**Days**: *星期一 … 星期六, 星期日* (colloquially *禮拜一 … 禮拜日*).'],
      [['而家幾點呀？三點半。', 'ji4 gaa1 gei2 dim2 aa3? saam1 dim2 bun3. — What time is it now? Half past three.'], ['星期一朝早十點開會。', 'sing1 kei4 jat1 ziu1 zou2 sap6 dim2 hoi1 wui2. — The meeting is at ten on Monday morning.'], ['我哋三點九喺門口等。', 'ngo5 dei6 saam1 dim2 gau2 hai2 mun4 hau2 dang2. — We’ll wait at the entrance at a quarter to four.']],
      [{ p: 'What time is it? 而家___點?', a: ['幾', 'gei2', 'gei'] }, { p: '3:30: 三點___', a: ['半', 'bun3', 'bun'] }, { p: '3:45: 三點___', a: ['九', 'gau2', 'gau'] }, { p: 'Monday: 星期___', a: ['一', 'jat1', 'jat'] }],
      [{ wrong: '三點三 (meaning 3:03)', right: '三點零三分', why: 'After 點 a single digit names the clock-face number, so 三點三 is 3:15; 3:03 is 三點零三分.' }]),
  ],
  dialogues: [],
};

const lat = {
  units: [
    { n: 12, level: 'A2', title: 'Meus, suus, eius: possessives', goal: 'Say whose something is, including “his own” and “someone else’s”.', can: ['Make meus, tuus, noster, vester agree with the noun', 'Use suus for the subject’s own and eius / eorum for someone else’s', 'Use the dative of possession: est mihi liber'] },
    { n: 13, level: 'B1', title: 'Hours, Kalends, Nones and Ides', goal: 'Read Roman times and dates.', can: ['Read hora prima … hora duodecima', 'Use the ablative of time: hora tertia, Idibus Martiis', 'Count dates by the Kalends, Nones and Ides'] },
  ],
  vocab: [
    V('meus', 'my; mine', 'det', 'grammar', 12, { forms: ['mea', 'meum'] }), V('tuus', 'your (one person)', 'det', 'grammar', 12, { forms: ['tua', 'tuum'] }), V('suus', 'his / her / their own (refers to the subject)', 'det', 'grammar', 12, { forms: ['sua', 'suum'] }),
    V('noster', 'our', 'det', 'grammar', 12, { forms: ['nostra', 'nostrum'] }), V('vester', 'your (several people)', 'det', 'grammar', 12, { forms: ['vestra', 'vestrum'] }), V('eius', 'his; her (someone else’s)', 'pron', 'grammar', 12, {}),
    V('Kalendae', 'the Kalends (1st of the month)', 'n', 'time', 13, {}), V('Nonae', 'the Nones (5th, or 7th in March, May, July, October)', 'n', 'time', 13, {}), V('Idus', 'the Ides (13th, or 15th in March, May, July, October)', 'n', 'time', 13, {}),
    V('vigilia', 'night watch', 'n', 'time', 13, {}), V('prima luce', 'at first light', 'phrase', 'time', 13, {}), V('dies Lunae', 'Monday', 'n', 'time', 13, {}),
  ],
  grammar: [
    G('lat-possessives', 12, 'A2', 'Possessives, suus and eius', 'meus, tuus, noster, vester agree like adjectives (mea mater, nostri amici; vocative mi); suus (his / her / their own) refers back to the subject; eius (his, her) and eorum / earum (their) for someone else; dative of possession: est mihi liber.',
      ['**meus, tuus, noster, vester** are adjectives and agree with the noun: *mea mater, tuum nomen, nostri amici, vestra domus*. The vocative of *meus* is *mi*: *mi fili* (my son).', '**suus, sua, suum** (his / her / its / their own) refers back to the **subject**: *Marcus amicum suum videt* (Marcus sees his own friend).', 'For someone else’s, use the genitive **eius** (his, her) or **eorum / earum** (their): *Marcus amicum eius videt* (Marcus sees his friend: another man’s).', 'Possession can also be shown with the **dative**: *Est mihi liber* (I have a book; lit. there is a book to me).'],
      [['Mater mea in urbe habitat cum marito suo.', 'My mother lives in the city with her husband.'], ['Marcus librum eius legit.', 'Marcus is reading his (another man’s) book.'], ['Est mihi frater et duae sorores.', 'I have a brother and two sisters.']],
      [{ p: 'my mother: mater ___', a: ['mea'] }, { p: 'his own friend (object): amicum ___', a: ['suum'] }, { p: 'our friends: ___ amici', a: ['nostri'] }, { p: 'I have a book: Est ___ liber', a: ['mihi'] }],
      [{ wrong: 'Marcus amicum eius videt (meaning his own friend)', right: 'Marcus amicum suum videt', why: 'When the owner is the subject, use suus.' }]),
    G('lat-roman-time', 13, 'B1', 'Roman hours and dates', 'Daylight had twelve hours (hora prima after sunrise, hora sexta at midday) and the night four vigiliae; time when = ablative (hora tertia, prima luce, Idibus Martiis); dates count towards the Kalends (1st), Nones (5th / 7th) and Ides (13th / 15th); later Latin weekdays: dies Lunae, dies Martis …',
      ['**Hora quota est?** (what hour is it?) Daylight was divided into **twelve hours** from sunrise to sunset, so their length changed with the seasons: *hora prima* (just after sunrise), *hora sexta* (midday), *hora duodecima* (the last hour before sunset). The night had four **vigiliae** (watches).', '**Time when** is a plain ablative: *hora tertia* (at the third hour), *prima luce* (at first light), *media nocte* (at midnight).', '**Dates** are counted towards three fixed days in each month: **Kalendae** (the 1st), **Nonae** (the 5th; the 7th in March, May, July and October) and **Idus** (the 13th; the 15th in those months): *Kalendis Ianuariis* (on 1 January), *Idibus Martiis* (on 15 March); the day before is *pridie*: *pridie Idus Martias*.', 'Later Latin named the weekdays after the planets: *dies Lunae* (Monday), *dies Martis, dies Mercurii, dies Iovis, dies Veneris, dies Saturni, dies Solis* (Sunday).'],
      [['Hora quota est? Hora tertia est.', 'What hour is it? It is the third hour.'], ['Idibus Martiis in foro convenimus.', 'We meet in the forum on the Ides of March.'], ['Prima luce profecti sunt.', 'They set out at first light.']],
      [{ p: 'at the third hour: hora ___', a: ['tertia'] }, { p: 'on the Ides of March: ___ Martiis', a: ['Idibus', 'idibus'] }, { p: 'the 1st of the month: ___', a: ['Kalendae', 'kalendae', 'Calendae'] }, { p: 'midday (the sixth hour): hora ___', a: ['sexta'] }],
      [{ wrong: 'in hora tertia', right: 'hora tertia', why: 'Time when is a plain ablative, without in.' }, { wrong: 'Idus Martii (meaning “on 15 March”)', right: 'Idibus Martiis', why: 'The month is an adjective agreeing with Idus, and “on” needs the ablative.' }]),
  ],
  dialogues: [],
};

const tg = {
  units: [
    { n: 12, level: 'A1', title: 'Саволҳо: куҷо, кай, чаро', goal: 'Ask and answer everyday questions.', can: ['Ask yes / no questions with intonation or оё', 'Use чӣ, кӣ, куҷо, кай, чаро, чӣ тавр, чанд', 'Answer why with чунки'] },
    { n: 13, level: 'A2', title: 'Биёед, шинед, нигарон нашавед', goal: 'Invite, instruct and suggest.', can: ['Use ту forms (биё, бишин) and шумо forms (биёед, шинед)', 'Say don’t with на-: нигарон нашавед', 'Say let’s: биёед, равем!'] },
    { n: 14, level: 'A1', title: 'Соат чанд аст? Time and days', goal: 'Tell the time and name the days.', can: ['Say соат се, се ну ним', 'Say понздаҳ дақиқа кам чор (3:45)', 'Name the days: душанбе …'] },
  ],
  vocab: [
    V('куҷо', 'where', 'adv', 'grammar', 12, { tr: 'kujo' }), V('кай', 'when', 'adv', 'grammar', 12, { tr: 'kay' }), V('чаро', 'why', 'adv', 'grammar', 12, { tr: 'choro' }), V('кӣ', 'who', 'pron', 'grammar', 12, { tr: 'kī' }),
    V('оё', 'yes / no question particle', 'part', 'grammar', 12, { tr: 'oyo' }), V('чунки', 'because', 'conj', 'grammar', 12, { tr: 'chunki' }),
    V('биёед', 'come (шумо)', 'phrase', 'grammar', 13, { tr: 'biyoed', forms: ['биё'] }), V('шинед', 'please sit (шумо)', 'phrase', 'grammar', 13, { tr: 'shined' }), V('нигарон нашавед', 'don’t worry (шумо)', 'phrase', 'emotions', 13, { tr: 'nigaron nashaved' }), V('равем', 'let’s go (we-form)', 'phrase', 'grammar', 13, { tr: 'ravem' }),
    V('ним', 'half', 'n', 'time', 14, { tr: 'nim' }), V('дақиқа', 'minute', 'n', 'time', 14, { tr: 'daqiqa' }), V('душанбе', 'Monday', 'n', 'time', 14, { tr: 'dushanbe' }),
  ],
  grammar: [
    G('tg-questions', 12, 'A1', 'Questions', 'Yes / no: intonation or оё at the start; question words: чӣ (what), кӣ (who), куҷо (where), кай (when), чаро (why), чӣ тавр (how), чанд (how many); because = чунки / зеро ки.',
      ['**Yes / no**: use intonation, or put **оё** at the start in careful speech: *Оё шумо тоҷикӣ медонед?* (do you know Tajik?).', '**Question words** stand before the verb: *Шумо дар куҷо зиндагӣ мекунед?* (where do you live?). Others: *чӣ* (what), *кӣ* (who), *кай* (when), *чаро* (why), *чӣ тавр* (how), *чанд* (how many).', 'Answer *чаро?* with **чунки** or **зеро ки** (because).'],
      [['Шумо дар куҷо зиндагӣ мекунед? Ман дар Душанбе зиндагӣ мекунам.', 'Shumo dar kujo zindagī mekuned? Man dar Dushanbe zindagī mekunam. — Where do you live? I live in Dushanbe.'], ['Чаро дирӯз наомадед? Чунки бемор будам.', 'Choro dirūz naomaded? Chunki bemor budam. — Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['куҷо', 'kujo'] }, { p: 'Why? ___', a: ['чаро', 'choro'] }, { p: 'When? ___', a: ['кай', 'kay'] }, { p: 'because: ___', a: ['чунки', 'chunki', 'зеро ки'] }]),
    G('tg-imperative', 13, 'A2', 'Commands, “don’t” and “let’s”', 'ту: би- + present stem (биё!, бишин!); шумо: -ед (биёед!, шинед!); don’t: на- (наравед!, нигарон нашавед!); let’s: биёед + we-form (биёед, равем!); марҳамат = please, here you are.',
      ['**ту** (familiar): usually **би-** + the present stem: *биё!* (come), *бишин!* (sit), *бигӯ!* (say).', '**шумо** (polite and plural): **-ед**: *биёед! шинед! гӯед!* Invite with *марҳамат*: *Марҳамат, дароед!* (please come in).', '**Don’t**: **на-** instead of *би-*: *наравед!* (don’t go), *нигарон нашавед!* (don’t worry).', '**Let’s**: *биёед* + the we-form: *Биёед, равем!* (let’s go).'],
      [['Марҳамат, дароед, шинед!', 'Marhamat, daroed, shined! — Please come in and sit down!'], ['Нигарон нашавед, ҳамааш хуб мешавад.', 'Nigaron nashaved, hamaash khub meshavad. — Don’t worry, everything will be fine.'], ['Биёед, ба чойхона равем!', 'Biyoed, ba choykhona ravem! — Come on, let’s go to the teahouse!']],
      [{ p: 'Come (polite): ___', a: ['биёед', 'biyoed'] }, { p: 'Please sit: ___', a: ['шинед', 'shined'] }, { p: 'Let’s go: биёед, ___!', a: ['равем', 'ravem'] }, { p: 'Don’t worry (polite): нигарон ___', a: ['нашавед', 'nashaved'] }]),
    G('tg-time', 14, 'A1', 'Time and days', 'Соат чанд аст? — Соат се; се ну ним (3:30); се ну понздаҳ дақиқа (3:15); понздаҳ дақиқа кам чор (3:45); at = соати се; days: душанбе (Monday) … якшанбе (Sunday).',
      ['**Соат чанд аст?** — *Соат се* (it’s three).', '**Half past**: *се ну ним* (3:30). Minutes: *се ну понздаҳ дақиқа* (3:15); before the hour: *понздаҳ дақиқа кам чор* (3:45).', '**At** a time: *соати се* (*дар соати се*). *саҳар* (morning), *нисфирӯзӣ* (midday), *бегоҳ* (evening).', '**Days**: *душанбе, сешанбе, чоршанбе, панҷшанбе, ҷумъа, шанбе, якшанбе*; *рӯзи душанбе* = on Monday. The capital, Dushanbe, is named after a Monday market.'],
      [['Соат чанд аст? Се ну ним.', 'Soat chand ast? Se nu nim. — What time is it? Half past three.'], ['Мулоқот рӯзи душанбе соати даҳи саҳар аст.', 'Muloqot rūzi dushanbe soati dahi sahar ast. — The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: се ну ___', a: ['ним', 'nim'] }, { p: 'What time is it? Соат ___ аст?', a: ['чанд', 'chand'] }, { p: 'Monday: ___', a: ['душанбе', 'dushanbe'] }]),
  ],
  dialogues: [],
};

const ky = {
  units: [
    { n: 11, level: 'A1', title: 'Суроолор: кайда, качан, эмне үчүн', goal: 'Ask and answer everyday questions.', can: ['Ask yes / no questions with -бы / -би / -бу / -бү', 'Use эмне, ким, кайда, качан, эмне үчүн, кантип, канча', 'Answer why with анткени'] },
    { n: 12, level: 'A2', title: 'Кириңиз, отуруңуз, кабатыр болбоңуз', goal: 'Invite, instruct and suggest.', can: ['Use сен forms (кел, отур) and сиз forms (келиңиз, отуруңуз)', 'Say don’t with -ба / -бе: кабатыр болбоңуз', 'Say let’s with -алы: баралы'] },
    { n: 13, level: 'A1', title: 'Саат канча болду? Time and days', goal: 'Tell the time and name the days.', can: ['Say саат үч, үч жарым', 'Say үчтөн он беш мүнөт өттү and төрткө он беш мүнөт калды', 'Name the days: дүйшөмбү …'] },
  ],
  vocab: [
    V('кайда', 'where', 'adv', 'grammar', 11, { tr: 'kayda' }), V('качан', 'when', 'adv', 'grammar', 11, { tr: 'kachan' }), V('эмне үчүн', 'why', 'phrase', 'grammar', 11, { tr: 'emne üchün' }), V('кантип', 'how', 'adv', 'grammar', 11, { tr: 'kantip' }), V('анткени', 'because', 'conj', 'grammar', 11, { tr: 'antkeni' }),
    V('кириңиз', 'please come in (сиз)', 'phrase', 'grammar', 12, { tr: 'kiriñiz' }), V('отуруңуз', 'please sit (сиз)', 'phrase', 'grammar', 12, { tr: 'oturuñuz', forms: ['отур'] }), V('кабатыр болбоңуз', 'don’t worry (сиз)', 'phrase', 'emotions', 12, { tr: 'kabatyr bolboñuz' }), V('баралы', 'let’s go', 'phrase', 'grammar', 12, { tr: 'baraly' }),
    V('саат канча', 'what time', 'phrase', 'time', 13, { tr: 'saat kancha' }), V('жарым', 'half', 'n', 'time', 13, { tr: 'jarym' }), V('мүнөт', 'minute', 'n', 'time', 13, { tr: 'münöt' }), V('дүйшөмбү', 'Monday', 'n', 'time', 13, { tr: 'düyshömbü' }),
  ],
  grammar: [
    G('ky-questions', 11, 'A1', 'Questions', 'Yes / no: the particle -бы / -би / -бу / -бү (-пы … after voiceless consonants) on the word asked about (Чай ичесизби?); question words: эмне, ким, кайда, качан, эмне үчүн, кантип, канча; because = анткени.',
      ['**Yes / no**: add **-бы / -би / -бу / -бү** (after voiceless consonants **-пы / -пи / -пу / -пү**), chosen by vowel harmony: *Чай ичесизби?* (will you have tea?).', '**Question words**: *эмне* (what), *ким* (who), *кайда* (where), *качан* (when), *эмне үчүн* (why), *кантип* (how), *канча* (how much, how many).', 'Answer *эмне үчүн?* with **анткени** (because).'],
      [['Кайда жашайсыз? Бишкекте жашайм.', 'Kayda jashaysyz? Bishkekte jashaym. — Where do you live? I live in Bishkek.'], ['Кечээ эмне үчүн келген жоксуз? Анткени ооруп калдым.', 'Kechee emne üchün kelgen joksuz? Antkeni oorup kaldym. — Why didn’t you come yesterday? Because I fell ill.']],
      [{ p: 'Where? ___', a: ['кайда', 'kayda'] }, { p: 'When? ___', a: ['качан', 'kachan'] }, { p: 'because: ___', a: ['анткени', 'antkeni'] }, { p: 'Will you have tea? Чай ичесиз___?', a: ['би', 'bi'] }]),
    G('ky-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'сен: the stem (кел!, отур!); сиз: -ыңыз / -иңиз / -уңуз / -үңүз (келиңиз!, отуруңуз!); don’t: -ба / -бе / -бо / -бө (келбе!, кабатыр болбоңуз!); let’s: -алы / -йлы (баралы!).',
      ['**сен** (familiar): the bare stem: *Кел!* (come), *Отур!* (sit), *Кара!* (look).', '**сиз** (polite): **-ыңыз / -иңиз / -уңуз / -үңүз**: *Келиңиз! Отуруңуз! Кириңиз!* (come in).', '**Don’t**: the negative **-ба / -бе / -бо / -бө** (also *-па / -ма …*): *Келбе!*, polite *Кабатыр болбоңуз!* (don’t worry).', '**Let’s**: **-алы / -эли / -йлы**: *Баралы!* (let’s go), often after *Жүрү* (come on).'],
      [['Кириңиз, отуруңуз!', 'Kiriñiz, oturuñuz! — Please come in and sit down!'], ['Кабатыр болбоңуз, баары жакшы болот.', 'Kabatyr bolboñuz, baary jakshy bolot. — Don’t worry, everything will be fine.'], ['Жүрү, кафеге баралы!', 'Jürü, kafege baraly! — Come on, let’s go to a café!']],
      [{ p: 'Come in (сиз): ___', a: ['кириңиз', 'kiriñiz', 'kiriniz'] }, { p: 'Let’s go: ___', a: ['баралы', 'baraly'] }, { p: 'Don’t worry (сиз): кабатыр ___', a: ['болбоңуз', 'bolboñuz', 'bolbonuz'] }]),
    G('ky-time', 13, 'A1', 'Time and days', 'Саат канча болду? — Саат үч; үч жарым (3:30); past: үчтөн он беш мүнөт өттү (3:15); to: төрткө он беш мүнөт калды (3:45); at = саат үчтө; days: дүйшөмбү (Monday) … жекшемби (Sunday).',
      ['**Саат канча болду?** — *Саат үч болду* (it’s three).', '**Half past**: *үч жарым* (3:30). Past the hour: ablative + *өттү*: *үчтөн он беш мүнөт өттү* (3:15). To the hour: dative + *калды*: *төрткө он беш мүнөт калды* (3:45).', '**At** a time: locative: *саат үчтө*.', '**Days**: *дүйшөмбү, шейшемби, шаршемби, бейшемби, жума, ишемби, жекшемби*; *дүйшөмбү күнү* = on Monday.'],
      [['Саат канча болду? Үч жарым.', 'Saat kancha boldu? Üch jarym. — What time is it? Half past three.'], ['Жыйын дүйшөмбү күнү саат ондо.', 'Jyiyn düyshömbü künü saat ondo. — The meeting is on Monday at ten.']],
      [{ p: '3:30: үч ___', a: ['жарым', 'jarym'] }, { p: 'at three: саат ___', a: ['үчтө', 'üchtö', 'uchto'] }, { p: 'Monday: ___', a: ['дүйшөмбү', 'düyshömbü', 'duishombu'] }]),
  ],
  dialogues: [],
};

const be = {
  units: [
    { n: 12, level: 'A1', title: 'Пытанні: дзе, калі, чаму', goal: 'Ask and answer everyday questions.', can: ['Start yes / no questions with ці', 'Use што, хто, дзе, калі, чаму, як, колькі', 'Answer why with таму што / бо'] },
    { n: 13, level: 'A2', title: 'Сядай, пачакай, не хвалюйся', goal: 'Give instructions and suggestions.', can: ['Form сядай / сядайце, пачакай / пачакайце', 'Say don’t with не + imperfective', 'Say let’s with хадзем'] },
    { n: 14, level: 'A1', title: 'Якая гадзіна? Time and days', goal: 'Tell the time and name the days.', can: ['Say тры гадзіны, палова чацвёртай, без чвэрці чатыры', 'Say а трэцяй for “at three”', 'Say у панядзелак'] },
  ],
  vocab: [
    V('дзе', 'where', 'adv', 'grammar', 12, { tr: 'dzie' }), V('чаму', 'why', 'adv', 'grammar', 12, { tr: 'čamu' }), V('ці', 'yes / no question particle; whether', 'part', 'grammar', 12, { tr: 'ci' }), V('таму што', 'because', 'conj', 'grammar', 12, { tr: 'tamu što' }),
    V('сядай', 'sit down! (ты)', 'phrase', 'grammar', 13, { tr: 'siadaj', forms: ['сядайце'] }), V('пачакай', 'wait! (ты)', 'phrase', 'grammar', 13, { tr: 'pačakaj', forms: ['пачакайце'] }), V('не хвалюйся', 'don’t worry (ты)', 'phrase', 'emotions', 13, { tr: 'nie chvalujsia' }), V('хадзем', 'let’s go', 'phrase', 'grammar', 13, { tr: 'chadziem' }),
    V('гадзіна', 'hour; o’clock', 'n', 'time', 14, { tr: 'hadzina' }), V('палова', 'half', 'n', 'time', 14, { tr: 'palova' }), V('чвэрць', 'quarter', 'n', 'time', 14, { tr: 'čverć' }), V('панядзелак', 'Monday', 'n', 'time', 14, { tr: 'paniadzielak' }),
  ],
  grammar: [
    G('be-questions', 12, 'A1', 'Questions', 'Yes / no: ці at the start (Ці ты размаўляеш па-беларуску?) or intonation; question words: што, хто, дзе, калі, чаму, як, колькі, які; because = таму што / бо.',
      ['**Yes / no**: put **ці** at the start, or use intonation: *Ці ты размаўляеш па-беларуску?* (do you speak Belarusian?).', '**Question words**: *што* (what), *хто* (who), *дзе* (where), *калі* (when), *чаму* (why), *як* (how), *колькі* (how much, how many), *які* (which).', 'Answer *чаму?* with **таму што** or **бо** (because).'],
      [['Дзе ты жывеш? Я жыву ў Мінску.', 'Dzie ty žyvieš? Ja žyvu ŭ Minsku. — Where do you live? I live in Minsk.'], ['Чаму ты ўчора не прыйшоў? Таму што я хварэў.', 'Čamu ty ŭčora nie pryjšoŭ? Tamu što ja chvareŭ. — Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['дзе', 'dzie'] }, { p: 'Why? ___', a: ['чаму', 'čamu', 'chamu'] }, { p: 'because: ___ што', a: ['таму', 'tamu'] }, { p: 'When? ___', a: ['калі', 'kali'] }]),
    G('be-imperative', 13, 'A2', 'Commands, “don’t” and “let’s”', 'ты: сядай!, пачакай!, ідзі!; вы: -це (сядайце!, пачакайце!, ідзіце!); don’t: не + imperfective (не хвалюйся!); let’s: хадзем! or давай(це) + we-form.',
      ['**ты**: *сядай!* (sit down), *пачакай!* (wait), *ідзі!* (go), *заходзь!* (come in).', '**вы** (plural and polite): add **-це**: *сядайце! пачакайце! ідзіце!*', '**Don’t**: *не* + usually an imperfective verb: *Не хвалюйся!* (don’t worry), *Не спазняйся!* (don’t be late).', '**Let’s**: *Хадзем!* (let’s go), or *давай / давайце* + we-form: *Давай паспрабуем* (let’s try).'],
      [['Заходзь і сядай!', 'Zachodź i siadaj! — Come in and sit down!'], ['Не хвалюйся, усё будзе добра.', 'Nie chvalujsia, usio budzie dobra. — Don’t worry, everything will be fine.'], ['Хадзем на каву!', 'Chadziem na kavu! — Let’s go for a coffee!']],
      [{ p: 'Sit down! (ты): ___', a: ['сядай', 'siadaj'] }, { p: 'Wait! (вы): ___', a: ['пачакайце', 'pačakajcie', 'pachakaitse'] }, { p: 'Let’s go: ___', a: ['хадзем', 'chadziem', 'khadzem'] }, { p: 'Don’t worry: не ___', a: ['хвалюйся', 'chvalujsia', 'khvaliuisia'] }]),
    G('be-time', 14, 'A1', 'Time and days', 'Якая гадзіна? / Колькі часу? — Тры гадзіны; чвэрць на чацвёртую (3:15), палова чацвёртай (3:30), без чвэрці чатыры (3:45); at = а + locative: а трэцяй; days: панядзелак …; у панядзелак = on Monday.',
      ['**Якая гадзіна?** or **Колькі часу?** — *Тры гадзіны.* Digital style is common: *пятнаццаць трыццаць*.', 'Past the hour counts towards the next one: *чвэрць на чацвёртую* (3:15), *палова чацвёртай* (3:30); to the hour: *без чвэрці чатыры* (3:45).', '**At** a time: **а** + locative: *а трэцяй (гадзіне), а дзясятай раніцы*.', '**Days**: *панядзелак, аўторак, серада, чацвер, пятніца, субота, нядзеля*; *у панядзелак* = on Monday.'],
      [['Якая зараз гадзіна? Палова чацвёртай.', 'Jakaja zaraz hadzina? Palova čaćviortaj. — What time is it now? Half past three.'], ['Сустрэча ў панядзелак а дзясятай раніцы.', 'Sustreča ŭ paniadzielak a dziasiataj ranicy. — The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: палова ___', a: ['чацвёртай', 'čaćviortaj', 'chatsviortai'] }, { p: 'at three: а ___', a: ['трэцяй', 'treciaj', 'tretsiai'] }, { p: 'Monday: ___', a: ['панядзелак', 'paniadzielak'] }],
      [{ wrong: 'палова трэцяй (meaning 3:30)', right: 'палова чацвёртай', why: 'Belarusian counts the half hour towards the next hour.' }]),
  ],
  dialogues: [],
};

const ceb = {
  units: [
    { n: 11, level: 'A1', title: 'Pangutana: asa, kanus-a, ngano', goal: 'Ask and answer everyday questions.', can: ['Ask yes / no questions with intonation or ba', 'Use unsa, kinsa, asa, kanus-a, ngano, unsaon, pila', 'Answer why with kay'] },
    { n: 12, level: 'A2', title: 'Dali! Ayaw kabalaka! Tana!', goal: 'Give instructions and suggestions.', can: ['Use dali, lingkod, hulat sa with palihug', 'Say don’t with ayaw', 'Say let’s with tana and the ta forms'] },
    { n: 13, level: 'A1', title: 'Unsa nang orasa? Time and days', goal: 'Tell the time with Spanish-based numbers.', can: ['Say alas tres, alas tres y medya, alas tres kinse', 'Say sa alas tres for “at three”', 'Name the days: Lunes …'] },
  ],
  vocab: [
    V('asa', 'where', 'adv', 'grammar', 11, {}), V('kanus-a', 'when', 'adv', 'grammar', 11, {}), V('ngano', 'why', 'adv', 'grammar', 11, {}), V('kinsa', 'who', 'pron', 'grammar', 11, {}), V('unsaon', 'how', 'adv', 'grammar', 11, {}), V('kay', 'because', 'conj', 'grammar', 11, {}),
    V('ayaw', 'don’t', 'adv', 'grammar', 12, {}), V('dali', 'come (here); hurry', 'v', 'grammar', 12, {}), V('lingkod', 'sit', 'v', 'grammar', 12, {}), V('tana', 'let’s go; come on', 'interj', 'grammar', 12, {}), V('ayaw kabalaka', 'don’t worry', 'phrase', 'emotions', 12, {}),
    V('oras', 'hour; time', 'n', 'time', 13, {}), V('alas', 'o’clock (before the hour)', 'part', 'time', 13, {}), V('y medya', 'half past', 'phrase', 'time', 13, {}), V('Lunes', 'Monday', 'n', 'time', 13, {}),
  ],
  grammar: [
    G('ceb-questions', 11, 'A1', 'Questions', 'Yes / no: intonation, or ba after the first word (Moadto ka ba?); question words: unsa (what), kinsa (who), asa (where), kanus-a (when), ngano (why), unsaon (how), pila (how much); because = kay / tungod kay.',
      ['**Yes / no**: use intonation, or add **ba** after the first word: *Moadto ka ba?* (are you going?).', '**Question words** come first: *unsa* (what), *kinsa* (who), *asa* (where), *kanus-a* (when), *ngano* (why), *unsaon* (how), *pila* (how much, how many).', 'Answer *ngano?* with **kay** or *tungod kay* (because).'],
      [['Asa ka nagpuyo? Nagpuyo ko sa Sugbo.', 'Where do you live? I live in Cebu.'], ['Ngano wala ka moabot gahapon? Kay nagsakit ko.', 'Why didn’t you come yesterday? Because I was sick.']],
      [{ p: 'Where? ___', a: ['asa', 'Asa'] }, { p: 'Why? ___', a: ['ngano', 'Ngano'] }, { p: 'When? ___', a: ['kanus-a', 'kanusa'] }, { p: 'because: ___', a: ['kay'] }]),
    G('ceb-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'The verb is a command (Dali! Lingkod! Hulat sa!); add palihug; don’t: ayaw + verb (Ayaw kabalaka!); let’s: tana, or the inclusive ta forms (Mangaon ta!).',
      ['The **verb** gives a command: *Dali!* (come here, hurry), *Lingkod!* (sit), *Hulat sa!* (wait a moment). Add *palihug* (please).', '**Don’t**: **ayaw** + verb: *Ayaw kabalaka!* (don’t worry), *Ayaw kalimti!* (don’t forget).', '**Let’s**: *Tana!* (let’s go), or a verb + inclusive *ta* (we, including you): *Mangaon ta!* (let’s eat).'],
      [['Dali, sulod ug lingkod, palihug!', 'Come, come in and sit down, please!'], ['Ayaw kabalaka, maayo ra ang tanan.', 'Don’t worry, everything will be fine.'], ['Tana, mangaon ta!', 'Come on, let’s eat!']],
      [{ p: 'Don’t worry: ___ kabalaka', a: ['ayaw', 'Ayaw'] }, { p: 'Let’s go! ___!', a: ['tana', 'Tana'] }, { p: 'Sit down! ___', a: ['lingkod', 'Lingkod'] }]),
    G('ceb-time', 13, 'A1', 'Time and days', 'Unsa nang orasa? — Alas tres na; clock times use Spanish-based numbers: alas tres kinse (3:15), alas tres y medya (3:30), kinse para alas kuwatro (3:45); at = sa alas tres; days: Lunes … Domingo.',
      ['**Unsa nang orasa?** — *Alas tres na* (it’s three o’clock). Clock times use **Spanish-based numbers** after *alas*: *alas uno, alas dos, alas tres …*.', 'Minutes: *alas tres kinse* (3:15), *alas tres y medya* (3:30), *kinse para alas kuwatro* (3:45).', '**At** a time: *sa alas tres*. Part of the day: *sa buntag* (morning), *sa hapon* (afternoon), *sa gabii* (evening).', '**Days**: *Lunes, Martes, Miyerkoles, Huwebes, Biyernes, Sabado, Domingo*.'],
      [['Unsa nang orasa? Alas tres y medya.', 'What time is it? Half past three.'], ['Ang miting sa Lunes sa alas diyes sa buntag.', 'The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: alas tres y ___', a: ['medya'] }, { p: '3:00: ___ tres', a: ['alas'] }, { p: 'What time is it? Unsa nang ___?', a: ['orasa'] }, { p: 'Monday: ___', a: ['Lunes', 'lunes'] }]),
  ],
  dialogues: [],
};

export const EXT_YUE_LAT_TG_KY_BE_CEB = { yue, lat, tg, ky, be, ceb };
