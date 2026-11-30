// Questions, commands and time for Tatar and Uyghur; questions, commands and time for Javanese and Sundanese (with
// speech levels); questions and commands for Quechua and Shona. Transliteration follows each course’s existing style.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const G = (id, u, level, title, summary, body, examples, drills, mistakes) => ({ id, u, level, title, summary, body, examples, drills, ...(mistakes ? { mistakes } : {}) });
const U = (n, level, title, goal, can) => ({ n, level, title, goal, can });
const Q = 'Ask and answer everyday questions.', C = 'Invite, instruct and suggest.', T = 'Tell the time and name the days.';

const tt = {
  units: [U(11, 'A1', 'Сораулар: кайда, кайчан, ни өчен', Q, ['Ask yes / no questions with -мы / -ме', 'Use нәрсә, кем, кайда, кайчан, ни өчен, ничек, күпме', 'Answer why with чөнки']), U(12, 'A2', 'Керегез, утырыгыз, борчылмагыз', C, ['Use син forms (кил, утыр) and сез forms (килегез, утырыгыз)', 'Say don’t with -ма / -мә', 'Say let’s with -ыйк / -ик']), U(13, 'A1', 'Сәгать ничә? Time and days', T, ['Say сәгать өч and дүртенче ярты (3:30)', 'Say сәгать өчтә for “at three”', 'Say дүшәмбе көнне (on Monday)'])],
  vocab: [
    V('кайда', 'where', 'adv', 'grammar', 11, { tr: 'qayda' }), V('кайчан', 'when', 'adv', 'grammar', 11, { tr: 'qayçan' }), V('ни өчен', 'why', 'phrase', 'grammar', 11, { tr: 'ni öçen' }), V('кем', 'who', 'pron', 'grammar', 11, { tr: 'kem' }), V('чөнки', 'because', 'conj', 'grammar', 11, { tr: 'çönki' }),
    V('керегез', 'please come in (сез)', 'phrase', 'grammar', 12, { tr: 'keregez' }), V('утырыгыз', 'please sit (сез)', 'phrase', 'grammar', 12, { tr: 'utırığız', forms: ['утыр'] }), V('борчылмагыз', 'don’t worry (сез)', 'phrase', 'emotions', 12, { tr: 'borçılmağız', forms: ['борчылма'] }), V('барыйк', 'let’s go', 'phrase', 'grammar', 12, { tr: 'barıyq' }), V('әйдә', 'come on', 'interj', 'grammar', 12, { tr: 'äydä' }),
    V('сәгать', 'hour; clock; o’clock', 'n', 'time', 13, { tr: 'säğät' }), V('ярты', 'half', 'n', 'time', 13, { tr: 'yartı' }), V('дүшәмбе', 'Monday', 'n', 'time', 13, { tr: 'düşämbe' }),
  ],
  grammar: [
    G('tt-questions', 11, 'A1', 'Questions', 'Yes / no: -мы / -ме on the word asked about (Чәй эчәсезме?); question words: нәрсә, кем, кайда, кайчан, ни өчен, ничек, күпме; because = чөнки.',
      ['**Yes / no**: add **-мы / -ме** (vowel harmony) to the word being asked about: *Чәй эчәсезме?* (will you have tea?).', '**Question words**: *нәрсә* (what), *кем* (who), *кайда* (where), *кайчан* (when), *ни өчен* (why), *ничек* (how), *күпме* (how much).', 'Answer *ни өчен?* with **чөнки** (because).'],
      [['Сез кайда яшисез? Мин Казанда яшим.', 'Sez qayda yäşisez? Min Qazanda yäşim. — Where do you live? I live in Kazan.'], ['Кичә ни өчен килмәдегез? Чөнки мин авырдым.', 'Kiçä ni öçen kilmädegez? Çönki min avırdım. — Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['кайда', 'qayda'] }, { p: 'When? ___', a: ['кайчан', 'qayçan'] }, { p: 'because: ___', a: ['чөнки', 'çönki', 'chonki'] }, { p: 'Will you have tea? Чәй эчәсез___?', a: ['ме', 'me'] }]),
    G('tt-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'син: the stem (Кил! Утыр!); сез: -(ы)гыз / -(е)гез (Килегез! Утырыгыз!); don’t: -ма / -мә (Борчылма! Борчылмагыз!); let’s: -ыйк / -ик (Барыйк!), often after әйдә.',
      ['**син** (familiar): the stem: *Кил!* (come), *Утыр!* (sit), *Кара!* (look).', '**сез** (polite and plural): **-(ы)гыз / -(е)гез**: *Килегез! Керегез!* (come in), *Утырыгыз!*', '**Don’t**: the negative **-ма / -мә**: *Борчылма!*, polite *Борчылмагыз!* (don’t worry).', '**Let’s**: **-ыйк / -ик**: *Барыйк!* (let’s go), *Китик!* (let’s leave), often after *Әйдә* (come on).'],
      [['Керегез, утырыгыз!', 'Keregez, utırığız! — Please come in and sit down!'], ['Борчылмагыз, барысы да яхшы булыр.', 'Borçılmağız, barısı da yaxşı bulır. — Don’t worry, everything will be fine.'], ['Әйдә, кафега барыйк!', 'Äydä, kafega barıyq! — Come on, let’s go to a café!']],
      [{ p: 'Please sit (сез): ___', a: ['утырыгыз', 'utırığız', 'utyrygyz'] }, { p: 'Don’t worry (сез): ___', a: ['борчылмагыз', 'borçılmağız', 'borchylmagyz'] }, { p: 'Let’s go: ___', a: ['барыйк', 'barıyq', 'baryik'] }]),
    G('tt-time', 13, 'A1', 'Time and days', 'Сәгать ничә? — Сәгать өч; the half hour is named after the coming hour: дүртенче ярты (3:30), or simply өч тә утыз (3:30); at = сәгать өчтә; days: дүшәмбе (Monday) … якшәмбе (Sunday).',
      ['**Сәгать ничә?** — *Сәгать өч* (it’s three).', 'The half hour is named after the **coming** hour: *дүртенче ярты* (half of the fourth = 3:30). Digital style is common too: *өч тә утыз* (3:30).', '**At** a time: locative: *сәгать өчтә*.', '**Days**: *дүшәмбе, сишәмбе, чәршәмбе, пәнҗешәмбе, җомга, шимбә, якшәмбе*; *дүшәмбе көнне* = on Monday.'],
      [['Сәгать ничә? Дүртенче ярты.', 'Säğät niçä? Dürtençe yartı. — What time is it? Half past three.'], ['Җыелыш дүшәмбе көнне сәгать унда.', 'Cıyılış düşämbe könne säğät unda. — The meeting is on Monday at ten.']],
      [{ p: 'What time is it? Сәгать ___?', a: ['ничә', 'niçä', 'niche'] }, { p: 'at three: сәгать ___', a: ['өчтә', 'öçtä', 'ochte'] }, { p: 'Monday: ___', a: ['дүшәмбе', 'düşämbe', 'dushambe'] }]),
  ],
  dialogues: [],
};

const ug = {
  units: [U(11, 'A1', 'سوئاللار: قەيەردە، قاچان، نېمىشقا', Q, ['Ask yes / no questions with -mu', 'Use نېمە، كىم، قەيەردە، قاچان، نېمىشقا، قانداق، قانچە', 'Answer why with چۈنكى']), U(12, 'A2', 'كىرىڭ، ئولتۇرۇڭ، ئەنسىرىمەڭ', C, ['Use sen forms (كەل، ئولتۇر) and siz forms (كېلىڭ، ئولتۇرۇڭ)', 'Say don’t with -ma / -me', 'Say let’s with -ayli / -eyli']), U(13, 'A1', 'سائەت قانچە بولدى؟ Time and days', T, ['Say سائەت ئۈچ and ئۈچ يېرىم (3:30)', 'Say سائەت ئۈچتە for “at three”', 'Know about Beijing and local Xinjiang time'])],
  vocab: [
    V('قەيەردە', 'where', 'adv', 'grammar', 11, { tr: 'qeyerde' }), V('قاچان', 'when', 'adv', 'grammar', 11, { tr: 'qachan' }), V('نېمىشقا', 'why', 'adv', 'grammar', 11, { tr: 'némishqa' }), V('قانداق', 'how; what kind', 'adv', 'grammar', 11, { tr: 'qandaq' }), V('كىم', 'who', 'pron', 'grammar', 11, { tr: 'kim' }), V('چۈنكى', 'because', 'conj', 'grammar', 11, { tr: 'chünki' }),
    V('كىرىڭ', 'please come in (siz)', 'phrase', 'grammar', 12, { tr: 'kiring' }), V('ئولتۇرۇڭ', 'please sit (siz)', 'phrase', 'grammar', 12, { tr: 'olturung' }), V('ئەنسىرىمەڭ', 'don’t worry (siz)', 'phrase', 'emotions', 12, { tr: 'ensirimeng' }), V('بارايلى', 'let’s go', 'phrase', 'grammar', 12, { tr: 'barayli' }),
    V('سائەت', 'hour; clock; watch', 'n', 'time', 13, { tr: 'saet' }), V('يېرىم', 'half', 'n', 'time', 13, { tr: 'yérim' }), V('دۈشەنبە', 'Monday', 'n', 'time', 13, { tr: 'düshenbe' }),
  ],
  grammar: [
    G('ug-questions', 11, 'A1', 'Questions', 'Yes / no: -mu on the word asked about (چاي ئىچەمسىز؟); question words: نېمە (what), كىم (who), قەيەردە (where), قاچان (when), نېمىشقا (why), قانداق (how), قانچە (how many); because = چۈنكى.',
      ['**Yes / no**: add **-mu** to the word being asked about: *چاي ئىچەمسىز؟* (will you have tea?).', '**Question words**: *نېمە* (what), *كىم* (who), *قەيەردە* (where), *قاچان* (when), *نېمىشقا* (why), *قانداق* (how), *قانچە* (how many).', 'Answer *نېمىشقا؟* with **چۈنكى** (because).'],
      [['سىز قەيەردە تۇرىسىز؟ مەن ئۈرۈمچىدە تۇرىمەن.', 'siz qeyerde turisiz? men ürümchide turimen. — Where do you live? I live in Ürümchi.'], ['تۈنۈگۈن نېمىشقا كەلمىدىڭىز؟ چۈنكى مەن ئاغرىپ قالدىم.', 'tünügün némishqa kelmidingiz? chünki men aghrip qaldim. — Why didn’t you come yesterday? Because I fell ill.']],
      [{ p: 'Where? ___', a: ['قەيەردە', 'qeyerde'] }, { p: 'When? ___', a: ['قاچان', 'qachan'] }, { p: 'Why? ___', a: ['نېمىشقا', 'némishqa', 'nemishqa'] }, { p: 'because: ___', a: ['چۈنكى', 'chünki', 'chunki'] }]),
    G('ug-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'sen: the stem (كەل! ئولتۇر!); siz: -ing / -ung (كېلىڭ! ئولتۇرۇڭ!); don’t: -ma / -me (ئەنسىرىمە! ئەنسىرىمەڭ!); let’s: -ayli / -eyli (بارايلى!), often after قېنى (come on).',
      ['**sen** (familiar): the stem: *كەل!* (come), *ئولتۇر!* (sit).', '**siz** (polite): **-ing / -ung**: *كېلىڭ! كىرىڭ!* (come in), *ئولتۇرۇڭ!*', '**Don’t**: the negative **-ma / -me**: *ئەنسىرىمە!*, polite *ئەنسىرىمەڭ!* (don’t worry).', '**Let’s**: **-ayli / -eyli**: *بارايلى!* (let’s go), often after *قېنى* (come on).'],
      [['كىرىڭ، ئولتۇرۇڭ!', 'kiring, olturung! — Please come in and sit down!'], ['ئەنسىرىمەڭ، ھەممە ئىش ياخشى بولىدۇ.', 'ensirimeng, hemme ish yaxshi bolidu. — Don’t worry, everything will be fine.'], ['قېنى، چاي ئىچكىلى بارايلى!', 'qéni, chay ichkili barayli! — Come on, let’s go and have tea!']],
      [{ p: 'Please sit (siz): ___', a: ['ئولتۇرۇڭ', 'olturung'] }, { p: 'Don’t worry (siz): ___', a: ['ئەنسىرىمەڭ', 'ensirimeng'] }, { p: 'Let’s go: ___', a: ['بارايلى', 'barayli'] }]),
    G('ug-time', 13, 'A1', 'Time and days', 'سائەت قانچە بولدى؟ — سائەت ئۈچ بولدى; ئۈچ يېرىم (3:30); at = سائەت ئۈچتە; days: دۈشەنبە (Monday) … يەكشەنبە (Sunday); many people also use local Xinjiang time, two hours behind Beijing time.',
      ['**سائەت قانچە بولدى؟** — *سائەت ئۈچ بولدى* (it’s three).', '**Half past**: *ئۈچ يېرىم* (3:30). Minutes: *ئۈچتىن ئون مىنۇت ئۆتتى* (3:10).', '**At** a time: locative: *سائەت ئۈچتە*. Many people in Xinjiang also use local time, two hours behind official Beijing time, so it is worth asking which is meant.', '**Days**: *دۈشەنبە، سەيشەنبە، چارشەنبە، پەيشەنبە، جۈمە، شەنبە، يەكشەنبە*; *دۈشەنبە كۈنى* = on Monday.'],
      [['سائەت قانچە بولدى؟ ئۈچ يېرىم بولدى.', 'saet qanche boldi? üch yérim boldi. — What time is it? Half past three.'], ['يىغىن دۈشەنبە كۈنى سائەت ئوندا.', 'yighin düshenbe küni saet onda. — The meeting is on Monday at ten.']],
      [{ p: '3:30: ئۈچ ___', a: ['يېرىم', 'yérim', 'yerim'] }, { p: 'at three: سائەت ___', a: ['ئۈچتە', 'üchte', 'uchte'] }, { p: 'Monday: ___', a: ['دۈشەنبە', 'düshenbe', 'dushenbe'] }]),
  ],
  dialogues: [],
};

const jv = {
  units: [U(12, 'A1', 'Pitakon: ing ngendi, kapan, kenapa', Q, ['Use ngoko question words: apa, sapa, ing ngendi, kapan, kenapa, piye, pira', 'Know the krama forms: menapa, sinten, wonten pundi, kados pundi, pinten', 'Answer why with amarga']), U(13, 'A2', 'Mangga, aja, ayo', C, ['Invite politely with mangga: mangga lenggah', 'Say don’t with aja (ngoko)', 'Say let’s with ayo']), U(14, 'A1', 'Jam pira saiki? Time and days', T, ['Say jam telu, setengah papat (3:30), jam papat kurang seprapat', 'Add esuk, awan, sore, bengi', 'Name the days and know the five-day pasaran week'])],
  vocab: [
    V('ngendi', 'where (ngoko)', 'adv', 'grammar', 12, { forms: ['pundi'] }), V('kapan', 'when', 'adv', 'grammar', 12, {}), V('kenapa', 'why (ngoko)', 'adv', 'grammar', 12, {}), V('piye', 'how (ngoko)', 'adv', 'grammar', 12, { forms: ['kados pundi'] }), V('sapa', 'who (ngoko)', 'pron', 'grammar', 12, { forms: ['sinten'] }), V('amarga', 'because', 'conj', 'grammar', 12, { forms: ['merga', 'amargi'] }),
    V('mangga', 'please (inviting); go ahead', 'interj', 'grammar', 13, {}), V('lenggah', 'to sit (krama)', 'v', 'grammar', 13, {}), V('pinarak', 'come in; drop by (krama)', 'v', 'grammar', 13, {}), V('aja', 'don’t (ngoko)', 'adv', 'grammar', 13, {}), V('ayo', 'let’s; come on', 'interj', 'grammar', 13, {}),
    V('jam pira', 'what time (ngoko)', 'phrase', 'time', 14, { forms: ['jam pinten'] }), V('setengah', 'half (towards the next hour)', 'num', 'time', 14, {}), V('seprapat', 'a quarter', 'num', 'time', 14, {}), V('Senin', 'Monday', 'n', 'time', 14, {}), V('esuk', 'morning', 'n', 'time', 14, {}),
  ],
  grammar: [
    G('jv-questions', 12, 'A1', 'Questions and speech levels', 'Ngoko question words: apa (what), sapa (who), ing ngendi (where), kapan (when), kenapa / ngapa (why), piye (how), pira (how much); krama: menapa, sinten, wonten pundi, kapan, kenging menapa, kados pundi, pinten; because = amarga / merga (krama amargi).',
      ['Javanese changes its words with the **speech level**. **Ngoko** (with friends and younger people): *apa* (what), *sapa* (who), *ing ngendi* (where), *kapan* (when), *kenapa* or *ngapa* (why), *piye* (how), *pira* (how much).', '**Krama** (polite, to elders and strangers): *menapa, sinten, wonten pundi, kapan, kenging menapa, kados pundi, pinten*.', '**Yes / no**: start with *apa* (ngoko) or *menapa* (krama), or just use intonation. Answer *kenapa?* with **amarga** or **merga** (krama *amargi*).'],
      [['Kowe manggon ing ngendi? Aku manggon ing Yogya.', 'Where do you live? I live in Yogyakarta. (ngoko)'], ['Panjenengan dalemipun wonten pundi?', 'Where do you live? (krama, respectful)'], ['Kenapa wingi ora teka? Amarga aku lara.', 'Why didn’t you come yesterday? Because I was ill. (ngoko)']],
      [{ p: 'Where? (ngoko) ing ___', a: ['ngendi'] }, { p: 'Why? (ngoko) ___', a: ['kenapa', 'ngapa'] }, { p: 'How? (ngoko) ___', a: ['piye', 'kepriye'] }, { p: 'How much? (krama) ___', a: ['pinten'] }]),
    G('jv-commands', 13, 'A2', 'Inviting, “don’t” and “let’s”', 'mangga + verb invites politely (Mangga lenggah, please sit); aja + verb = don’t (ngoko: Aja kuwatir!), krama sampun (Sampun kuwatos); ayo + verb = let’s (Ayo mangan!).',
      ['**mangga** + verb is a polite invitation: *Mangga pinarak* (please come in), *Mangga lenggah* (please sit down), *Mangga dipun dhahar* (please eat).', '**Don’t**: **aja** + verb in ngoko: *Aja kuwatir!* (don’t worry); in krama **sampun**: *Sampun kuwatos.*', '**Let’s**: **ayo** + verb: *Ayo mangan!* (let’s eat), *Ayo mangkat!* (let’s go).'],
      [['Mangga pinarak, mangga lenggah.', 'Please come in, please sit down. (krama)'], ['Aja kuwatir, kabeh bakal apik.', 'Don’t worry, everything will be fine. (ngoko)'], ['Ayo mangan bareng!', 'Let’s eat together!']],
      [{ p: 'Please sit (krama): mangga ___', a: ['lenggah'] }, { p: 'Don’t worry (ngoko): ___ kuwatir', a: ['aja'] }, { p: 'Let’s eat: ___ mangan', a: ['ayo'] }]),
    G('jv-time', 14, 'A1', 'Time and days', 'Jam pira saiki? (krama: Jam pinten?) — jam telu; jam telu seprapat (3:15); setengah papat (3:30, towards the next hour); jam papat kurang seprapat (3:45); esuk / awan / sore / bengi; days: Senin … Minggu, and the five-day pasaran (Legi, Pahing, Pon, Wage, Kliwon).',
      ['**Jam pira saiki?** (krama *Jam pinten?*) — *jam telu* (three o’clock).', 'Quarters: *jam telu seprapat* (3:15), *jam papat kurang seprapat* (3:45). **setengah** counts towards the next hour: *setengah papat* = 3:30.', 'Part of the day follows: *jam sepuluh esuk* (10 a.m.), *jam telu sore* (3 p.m.), *jam wolu bengi* (8 p.m.).', '**Days**: *Senin, Selasa, Rebo, Kemis, Jemuwah, Setu, Minggu*. Javanese also keeps a five-day market week, the **pasaran**: *Legi, Pahing, Pon, Wage, Kliwon*.'],
      [['Jam pira saiki? Setengah papat.', 'What time is it now? Half past three.'], ['Rapate dina Senin jam sepuluh esuk.', 'The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: setengah ___', a: ['papat'] }, { p: 'What time is it? Jam ___ saiki?', a: ['pira'] }, { p: '3:15: jam telu ___', a: ['seprapat'] }],
      [{ wrong: 'setengah telu (meaning 3:30)', right: 'setengah papat', why: 'setengah counts towards the next hour: setengah papat is 3:30.' }]),
  ],
  dialogues: [],
};

const su = {
  units: [U(12, 'A1', 'Patarosan: di mana, iraha, naha', Q, ['Use naon, saha, di mana, iraha, naha, kumaha, sabaraha', 'Ask yes / no questions with intonation', 'Answer why with margi / sabab']), U(13, 'A2', 'Mangga, ulah, hayu', C, ['Invite politely with mangga: mangga calik', 'Say don’t with ulah', 'Say let’s with hayu']), U(14, 'A1', 'Jam sabaraha ayeuna? Time and days', T, ['Say jam tilu, satengah opat (3:30), jam opat kurang saparapat', 'Use tabuh in polite speech', 'Name the days: Senén …'])],
  vocab: [
    V('di mana', 'where', 'phrase', 'grammar', 12, {}), V('iraha', 'when', 'adv', 'grammar', 12, {}), V('naha', 'why', 'adv', 'grammar', 12, {}), V('kumaha', 'how', 'adv', 'grammar', 12, {}), V('saha', 'who', 'pron', 'grammar', 12, {}), V('margi', 'because (polite)', 'conj', 'grammar', 12, { forms: ['sabab'] }),
    V('calik', 'to sit (polite)', 'v', 'grammar', 13, {}), V('lebet', 'to come in (polite)', 'v', 'grammar', 13, {}), V('ulah', 'don’t', 'adv', 'grammar', 13, {}), V('ulah hariwang', 'don’t worry', 'phrase', 'emotions', 13, {}), V('hayu', 'let’s; come on', 'interj', 'grammar', 13, {}),
    V('satengah', 'half (towards the next hour)', 'num', 'time', 14, {}), V('saparapat', 'a quarter', 'num', 'time', 14, {}), V('tabuh', 'o’clock (polite)', 'n', 'time', 14, {}), V('Senén', 'Monday', 'n', 'time', 14, {}),
  ],
  grammar: [
    G('su-questions', 12, 'A1', 'Questions', 'Question words: naon (what), saha (who), di mana (where), iraha (when), naha (why), kumaha (how), sabaraha (how much); yes / no by intonation; because = sabab, or polite margi.',
      ['**Question words**: *naon* (what), *saha* (who), *di mana* (where), *iraha* (when), *naha* (why), *kumaha* (how), *sabaraha* (how much, how many).', '**Yes / no** questions use rising intonation: *Anjeun tos tuang?* (have you eaten?, polite).', 'Answer *naha?* with **sabab**, or politely **margi** (because). As in Javanese, polite (*lemes*) words replace everyday ones with elders: *sumping* for *datang* (come), *damang* for *cageur* (well).'],
      [['Anjeun cicing di mana? Abdi cicing di Bandung.', 'Where do you live? I live in Bandung.'], ['Naha kamari teu sumping? Margi abdi teu damang.', 'Why didn’t you come yesterday? Because I wasn’t well. (polite)']],
      [{ p: 'Where? di ___', a: ['mana'] }, { p: 'When? ___', a: ['iraha'] }, { p: 'Why? ___', a: ['naha'] }, { p: 'How? ___', a: ['kumaha'] }]),
    G('su-commands', 13, 'A2', 'Inviting, “don’t” and “let’s”', 'mangga + verb invites politely (Mangga calik, please sit); ulah + verb = don’t (Ulah hariwang!); hayu = let’s (Hayu urang tuang!); punten = excuse me, please.',
      ['**mangga** + verb is a polite invitation: *Mangga lebet* (please come in), *Mangga calik* (please sit down).', '**Don’t**: **ulah** + verb: *Ulah hariwang!* (don’t worry), *Ulah hilap!* (don’t forget, polite).', '**Let’s**: **hayu** (+ *urang*, we): *Hayu urang tuang!* (let’s eat, polite), *Hayu urang indit!* (let’s go).'],
      [['Mangga lebet, mangga calik.', 'Please come in, please sit down.'], ['Ulah hariwang, sadayana bakal saé.', 'Don’t worry, everything will be fine.'], ['Hayu urang tuang!', 'Let’s eat! (polite)']],
      [{ p: 'Please sit: mangga ___', a: ['calik'] }, { p: 'Don’t worry: ___ hariwang', a: ['ulah'] }, { p: 'Let’s: ___ urang', a: ['hayu'] }]),
    G('su-time', 14, 'A1', 'Time and days', 'Jam sabaraha ayeuna? — jam tilu (polite: tabuh tilu); jam tilu saparapat (3:15); satengah opat (3:30, towards the next hour); jam opat kurang saparapat (3:45); énjing / siang / sonten / wengi; days: Senén (Monday) … Minggu.',
      ['**Jam sabaraha ayeuna?** — *jam tilu* (three o’clock); in polite speech *tabuh tilu*.', 'Quarters: *jam tilu saparapat* (3:15), *jam opat kurang saparapat* (3:45). **satengah** counts towards the next hour: *satengah opat* = 3:30.', 'Part of the day follows: *tabuh sapuluh énjing* (10 a.m.), *jam tilu sonten* (3 p.m.), *jam dalapan wengi* (8 p.m.).', '**Days**: *Senén, Salasa, Rebo, Kemis, Jumaah, Saptu, Minggu*.'],
      [['Jam sabaraha ayeuna? Satengah opat.', 'What time is it now? Half past three.'], ['Rapatna dinten Senén tabuh sapuluh énjing.', 'The meeting is on Monday at ten in the morning. (polite)']],
      [{ p: '3:30: satengah ___', a: ['opat'] }, { p: 'What time is it? Jam ___ ayeuna?', a: ['sabaraha'] }, { p: 'Monday: ___', a: ['Senén', 'Senen'] }],
      [{ wrong: 'satengah tilu (meaning 3:30)', right: 'satengah opat', why: 'satengah counts towards the next hour: satengah opat is 3:30.' }]),
  ],
  dialogues: [],
};

const qu = {
  units: [U(11, 'A1', 'Tapukuykuna: maypi, hayk’aq, imarayku', Q, ['Ask yes / no questions with -chu', 'Use ima, pi, maypi, hayk’aq, imarayku, imayna, hayk’a with -taq', 'Answer why with imaraykuchus']), U(12, 'A2', 'Hamuy! Ama llakikuychu! Haku!', C, ['Form the imperative in -y: hamuy, tiyakuy', 'Say don’t with ama … -chu', 'Say let’s with haku and -sun'])],
  vocab: [
    V('maypi', 'where', 'adv', 'grammar', 11, {}), V('hayk’aq', 'when', 'adv', 'grammar', 11, {}), V('imarayku', 'why', 'adv', 'grammar', 11, {}), V('imayna', 'how', 'adv', 'grammar', 11, {}), V('-chu', 'yes / no question suffix; (with mana / ama) not', 'part', 'grammar', 11, {}), V('imaraykuchus', 'because', 'conj', 'grammar', 11, {}),
    V('tiyakuy', 'sit down!', 'phrase', 'grammar', 12, {}), V('ama', 'don’t (… -chu)', 'adv', 'grammar', 12, {}), V('ama llakikuychu', 'don’t worry', 'phrase', 'emotions', 12, {}), V('haku', 'come on; let’s go', 'interj', 'grammar', 12, {}),
  ],
  grammar: [
    G('qu-questions', 11, 'A1', 'Questions', 'Yes / no: -chu on the word asked about (Qechuata rimankichu?); question words take -taq: ima (what), pi (who), maypi (where), hayk’aq (when), imarayku (why), imayna (how), hayk’a (how much): Maypitaq tiyanki?; because = imaraykuchus.',
      ['**Yes / no**: add **-chu** to the word being asked about: *Qechuata rimankichu?* (do you speak Quechua?). Answer *arí* or *manan*.', '**Question words** usually take **-taq**: *Imataq?* (what?), *Pitaq?* (who?), *Maypitaq?* (where?), *Hayk’aqtaq?* (when?), *Imaraykutaq?* (why?), *Imaynataq?* (how?), *Hayk’ataq?* (how much?).', 'Answer *imarayku?* with **imaraykuchus** (because).'],
      [['Maypitaq tiyanki? Qosqopi tiyani.', 'Where do you live? I live in Cusco.'], ['Imaraykutaq qayna p’unchay mana hamurqankichu? Imaraykuchus unqusqa karqani.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___taq', a: ['maypi'] }, { p: 'Who? ___taq', a: ['pi'] }, { p: 'Do you speak Quechua? Qechuata rimanki___?', a: ['chu'] }, { p: 'Why? ___taq', a: ['imarayku'] }]),
    G('qu-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'The imperative ends in -y (hamuy, tiyakuy, suyay); to several people -ychis (hamuychis); don’t: ama … -chu (ama llakikuychu); let’s: haku, or the inclusive -sun (risun, mikhusun).',
      ['The **imperative** ends in **-y**: *Hamuy!* (come), *Tiyakuy!* (sit down), *Suyay!* (wait). To several people: **-ychis**: *Hamuychis!*', '**Don’t**: **ama** + verb with **-chu**: *Ama llakikuychu!* (don’t worry), *Ama ripuychu!* (don’t leave).', '**Let’s**: *Haku!* (come on, let’s go), or the inclusive “we” form **-sun**: *Risun!* (let’s go), *Mikhusun!* (let’s eat).'],
      [['Hamuy, tiyakuy!', 'Come in, sit down!'], ['Ama llakikuychu, llapan allinmi kanqa.', 'Don’t worry, everything will be fine.'], ['Haku, mikhusun!', 'Come on, let’s eat!']],
      [{ p: 'Come! ___', a: ['hamuy', 'Hamuy'] }, { p: 'Don’t worry: ___ llakikuychu', a: ['ama', 'Ama'] }, { p: 'Come on, let’s go! ___!', a: ['haku', 'Haku'] }]),
  ],
  dialogues: [],
};

const sn = {
  units: [U(11, 'A1', 'Mibvunzo: kupi, rini, sei', Q, ['Ask yes / no questions with intonation', 'Use chii, ani, kupi, rini, sei, marii', 'Answer why with nokuti']), U(12, 'A2', 'Uyai! Musanetseka! Ngatiendei!', C, ['Use one-person (Uya!) and polite / plural (Uyai!) commands', 'Say don’t with usa- / musa-', 'Say let’s with ngati- … -e'])],
  vocab: [
    V('kupi', 'where', 'adv', 'grammar', 11, {}), V('rini', 'when', 'adv', 'grammar', 11, {}), V('sei', 'why; how', 'adv', 'grammar', 11, {}), V('chii', 'what', 'pron', 'grammar', 11, {}), V('ani', 'who', 'pron', 'grammar', 11, {}), V('nokuti', 'because', 'conj', 'grammar', 11, {}),
    V('uya', 'come! (one person)', 'phrase', 'grammar', 12, { forms: ['uyai'] }), V('gara pasi', 'sit down! (one person)', 'phrase', 'grammar', 12, { forms: ['garai pasi'] }), V('musanetseka', 'don’t worry (polite)', 'phrase', 'emotions', 12, { forms: ['usanetseka'] }), V('ngatiendei', 'let’s go', 'phrase', 'grammar', 12, { forms: ['ngatiende'] }),
  ],
  grammar: [
    G('sn-questions', 11, 'A1', 'Questions', 'Yes / no: intonation; question words usually follow the verb: chii (what), ani (who), kupi (where: Unogara kupi?), rini (when), sei (why; how), marii (how much); because = nokuti.',
      ['**Yes / no**: use rising intonation.', '**Question words** usually come after the verb: *Unogara kupi?* (where do you live?), *Unonzi ani?* (what are you called?). Others: *chii* (what), *rini* (when), *sei* (why; how), *marii* (how much).', 'Answer *sei?* with **nokuti** (because).'],
      [['Unogara kupi? Ndinogara kuHarare.', 'Where do you live? I live in Harare.'], ['Sei usina kuuya nezuro? Nokuti ndanga ndichirwara.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['kupi'] }, { p: 'When? ___', a: ['rini'] }, { p: 'because: ___', a: ['nokuti'] }, { p: 'What? ___', a: ['chii'] }]),
    G('sn-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'One person: the stem (Uya! Gara pasi!); several or polite: -i (Uyai! Garai pasi!); don’t: usa- / musa- + verb in -e (Musanetseka!); let’s: ngati- + verb in -e, plural -i (Ngatiendei!).',
      ['**To one person**: the stem: *Uya!* (come), *Gara pasi!* (sit down), *Mira!* (wait).', '**Politely or to several people**: add **-i**: *Uyai! Garai pasi!*', '**Don’t**: **usa-** (one person) or **musa-** (polite, plural) + the verb ending in **-e**: *Usanetseka! Musanetseka!* (don’t worry).', '**Let’s**: **ngati-** + the verb ending in **-e** (more polite with **-i**): *Ngatiende! Ngatiendei!* (let’s go).'],
      [['Uyai, garai pasi!', 'Come in, sit down! (polite)'], ['Musanetseka, zvose zvichanaka.', 'Don’t worry, everything will be fine.'], ['Ngatiendei tinodya!', 'Let’s go and eat!']],
      [{ p: 'Come! (polite): ___', a: ['uyai', 'Uyai'] }, { p: 'Don’t worry (polite): ___', a: ['musanetseka', 'Musanetseka'] }, { p: 'Let’s go: ___', a: ['ngatiendei', 'ngatiende', 'Ngatiendei'] }]),
  ],
  dialogues: [],
};

export const EXT_TT_UG_JV_SU_QU_SN = { tt, ug, jv, su, qu, sn };
