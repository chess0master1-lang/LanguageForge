// Time and dates for Azerbaijani, Uzbek, Kazakh, Armenian, Mongolian, Thai and Tamil.
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const T = (id, u, summary, body, examples, mistakes, drills) => ({ id, u, level: 'A1', title: 'Time and dates', summary, body, examples, mistakes, drills });
const U = (n, title, can) => [{ n, level: 'A1', title, goal: 'Tell the time and give days and dates.', can }];

const az = {
  units: U(14, 'Saat neçədir? Time and dates', ['Say saat üçdür, dördün yarısıdır', 'Say üçü on beş dəqiqə keçir and dördə on beş dəqiqə qalır', 'Say saat üçdə, bazar ertəsi']),
  vocab: [V('saat neçədir', 'what time is it?', 'phrase', 'time', 14, {}), V('yarısı', 'half (dördün yarısı = 3:30)', 'n', 'time', 14, {}), V('dəqiqə', 'minute', 'n', 'time', 14, {}), V('keçir', 'past (it passes)', 'v', 'time', 14, {}), V('qalır', 'to (it remains)', 'v', 'time', 14, {}), V('bazar ertəsi', 'Monday', 'n', 'time', 14, {})],
  grammar: [T('az-time-dates', 14, 'Saat neçədir? — Saat üçdür; 3:30 = dördün yarısıdır (half of four); past: üçü on beş dəqiqə keçir (3:15); to: dördə on beş dəqiqə qalır (3:45); at = saat üçdə; days: bazar ertəsi (Monday) … bazar (Sunday).',
    ['**Saat neçədir?** — *Saat üçdür.*', '**Half past** counts towards the next hour: *dördün yarısıdır* (3:30, “half of four”).', 'Past the hour: hour in the accusative + *keçir*: *üçü on dəqiqə keçir* (3:10), *üçü on beş dəqiqə keçir* (3:15). To the hour: hour in the dative + *qalır*: *dördə on beş dəqiqə qalır* (3:45).', '**At** a time: locative: *saat üçdə*. **Days**: *bazar ertəsi* (Monday), *çərşənbə axşamı, çərşənbə, cümə axşamı, cümə, şənbə, bazar*; *bazar ertəsi günü* = on Monday.'],
    [['Saat neçədir? Dördün yarısıdır.', 'What time is it? It’s half past three.'], ['İclas bazar ertəsi saat onda olacaq.', 'The meeting will be on Monday at ten.'], ['Mən 12 oktyabrda anadan olmuşam.', 'I was born on 12 October.']],
    [{ wrong: 'üçün yarısı (meaning 3:30)', right: 'dördün yarısı', why: 'Half past counts towards the next hour: dördün yarısı is 3:30.' }],
    [{ p: '3:30: dördün ___', a: ['yarısı', 'yarisi'] }, { p: 'at three: saat ___', a: ['üçdə', 'ucde'] }, { p: 'What time is it? Saat ___?', a: ['neçədir', 'necedir'] }, { p: 'Monday: bazar ___', a: ['ertəsi', 'ertesi'] }])],
  dialogues: [],
};

const uz = {
  units: U(14, 'Soat necha bo\'ldi? Time and dates', ['Say soat uch, uch yarim', 'Say uchdan o\'n besh daqiqa o\'tdi and to\'rtga o\'n besh daqiqa qoldi', 'Say soat uchda, dushanba kuni']),
  vocab: [V('soat necha', 'what time', 'phrase', 'time', 14, {}), V('yarim', 'half', 'n', 'time', 14, {}), V('daqiqa', 'minute', 'n', 'time', 14, {}), V('dushanba', 'Monday', 'n', 'time', 14, {})],
  grammar: [T('uz-time-dates', 14, 'Soat necha bo\'ldi? — Soat uch; uch yarim (3:30); past: uchdan o\'n besh daqiqa o\'tdi (3:15); to: to\'rtga o\'n besh daqiqa qoldi (3:45); at = soat uchda; days: dushanba (Monday) … yakshanba (Sunday); dushanba kuni = on Monday.',
    ['**Soat necha bo\'ldi?** — *Soat uch bo\'ldi* (it’s three).', '**Half past**: *uch yarim* (3:30).', 'Past the hour: ablative + *o\'tdi*: *uchdan o\'n daqiqa o\'tdi* (3:10). To the hour: dative + *qoldi*: *to\'rtga o\'n besh daqiqa qoldi* (3:45).', '**At** a time: locative: *soat uchda*. **Days**: *dushanba, seshanba, chorshanba, payshanba, juma, shanba, yakshanba*; *dushanba kuni* = on Monday.'],
    [['Soat necha bo\'ldi? Uch yarim.', 'What time is it? Half past three.'], ['Majlis dushanba kuni soat o\'nda.', 'The meeting is on Monday at ten.'], ['Men 12-oktyabrda tug\'ilganman.', 'I was born on 12 October.']],
    [{ wrong: 'uchda yarim', right: 'uch yarim', why: 'Half past is simply the hour + yarim.' }],
    [{ p: '3:30: uch ___', a: ['yarim'] }, { p: 'at three: soat ___', a: ['uchda'] }, { p: 'Monday: ___', a: ['dushanba'] }, { p: 'minute: ___', a: ['daqiqa'] }])],
  dialogues: [],
};

const kk = {
  units: U(14, 'Сағат неше? Time and dates', ['Say сағат үш, үш жарым', 'Say үштен он бес минут өтті and төртке он бес минут қалды', 'Say сағат үште, дүйсенбі күні']),
  vocab: [V('сағат неше', 'what time is it?', 'phrase', 'time', 14, { tr: 'sağat neşe' }), V('жарым', 'half', 'n', 'time', 14, { tr: 'jarym' }), V('минут', 'minute', 'n', 'time', 14, { tr: 'minut' }), V('дүйсенбі', 'Monday', 'n', 'time', 14, { tr: 'düisenbi' })],
  grammar: [T('kk-time-dates', 14, 'Сағат неше? — Сағат үш; үш жарым (3:30); past: үштен он бес минут өтті (3:15); to: төртке он бес минут қалды (3:45); at = сағат үште; days: дүйсенбі (Monday) … жексенбі (Sunday); дүйсенбі күні = on Monday.',
    ['**Сағат неше?** — *Сағат үш.*', '**Half past**: *үш жарым* (3:30).', 'Past the hour: ablative + *өтті*: *үштен он минут өтті* (3:10). To the hour: dative + *қалды*: *төртке он бес минут қалды* (3:45).', '**At** a time: locative: *сағат үште*. **Days**: *дүйсенбі, сейсенбі, сәрсенбі, бейсенбі, жұма, сенбі, жексенбі*; *дүйсенбі күні* = on Monday.'],
    [['Сағат неше? Үш жарым.', 'Sağat neşe? Üş jarym. — What time is it? Half past three.'], ['Жиналыс дүйсенбі күні сағат онда.', 'Jinalys düisenbi küni sağat onda. — The meeting is on Monday at ten.'], ['Мен 12 қазанда туылдым.', 'Men 12 qazanda tuyldym. — I was born on 12 October.']],
    [{ wrong: 'үштің жарымы (meaning 3:30)', right: 'үш жарым', why: 'Half past is simply the hour + жарым.' }],
    [{ p: '3:30: үш ___', a: ['жарым', 'jarym'] }, { p: 'at three: сағат ___', a: ['үште', 'üşte', 'ushte'] }, { p: 'Monday: ___', a: ['дүйсенбі', 'düisenbi', 'duisenbi'] }, { p: 'What time is it? Сағат ___?', a: ['неше', 'neşe', 'neshe'] }])],
  dialogues: [],
};

const hy = {
  units: U(13, 'Ժամը քանի՞սն է: Time and dates', ['Say ժամը երեքն է, երեքն անց կես', 'Say երեքն անց տասնհինգ and չորսին տասնհինգ պակաս', 'Say ժամը երեքին, երկուշաբթի օրը']),
  vocab: [V('ժամը քանիսն է', 'what time is it?', 'phrase', 'time', 13, { tr: 'zhamy kanisn e' }), V('կես', 'half', 'n', 'time', 13, { tr: 'kes' }), V('անց', 'past', 'prep', 'time', 13, { tr: 'ants' }), V('պակաս', 'less; (with times) to', 'adj', 'time', 13, { tr: 'pakas' }), V('երկուշաբթի', 'Monday', 'n', 'time', 13, { tr: 'yerkushabti' })],
  grammar: [T('hy-time-dates', 13, 'Ժամը քանի՞սն է — Ժամը երեքն է; երեքն անց տասնհինգ (3:15), երեքն անց կես (3:30), չորսին տասնհինգ պակաս (3:45); at = ժամը երեքին; days: երկուշաբթի (Monday) … կիրակի (Sunday); երկուշաբթի օրը = on Monday.',
    ['**Ժամը քանի՞սն է** — *Ժամը երեքն է.*', 'Past the hour: *անց*: *երեքն անց տասը* (3:10), *երեքն անց տասնհինգ* (3:15), *երեքն անց կես* (3:30).', 'To the hour: dative + *պակաս*: *չորսին տասնհինգ պակաս* (3:45).', '**At** a time: dative: *ժամը երեքին*. **Days**: *երկուշաբթի, երեքշաբթի, չորեքշաբթի, հինգշաբթի, ուրբաթ, շաբաթ, կիրակի*; *երկուշաբթի օրը* = on Monday.'],
    [['Ժամը քանի՞սն է։ Երեքն անց կես։', 'Zhamy kanisn e? Yerekn ants kes. — What time is it? Half past three.'], ['Հանդիպումը երկուշաբթի օրը ժամը տասին է։', 'Handipumy yerkushabti ory zhamy tasin e. — The meeting is on Monday at ten.'], ['Ես ծնվել եմ հոկտեմբերի 12-ին։', 'Yes tsnvel em hoktemberi tasnerkusin. — I was born on 12 October.']],
    [{ wrong: 'երեքին տասնհինգ պակաս (meaning 3:45)', right: 'չորսին տասնհինգ պակաս', why: 'Before the hour, name the coming hour: չորսին … պակաս.' }],
    [{ p: '3:30: երեքն անց ___', a: ['կես', 'kes'] }, { p: 'at three: ժամը ___', a: ['երեքին', 'yerekin'] }, { p: 'Monday: ___', a: ['երկուշաբթի', 'yerkushabti'] }, { p: '3:15: երեքն ___ տասնհինգ', a: ['անց', 'ants'] }])],
  dialogues: [],
};

const mn = {
  units: U(13, 'Хэдэн цаг болж байна? Time and dates', ['Say гурван цаг, гурав хагас', 'Say гурван цаг арван таван минут', 'Say гурван цагт, Даваа гарагт']),
  vocab: [V('хэдэн цаг', 'what time', 'phrase', 'time', 13, { tr: 'kheden tsag' }), V('хагас', 'half', 'n', 'time', 13, { tr: 'khagas' }), V('минут', 'minute', 'n', 'time', 13, { tr: 'minut' }), V('дутуу', 'short; (with times) to', 'adj', 'time', 13, { tr: 'dutuu' }), V('Даваа гараг', 'Monday', 'n', 'time', 13, { tr: 'Davaa garag' })],
  grammar: [T('mn-time-dates', 13, 'Хэдэн цаг болж байна? — Гурван цаг болж байна; гурав хагас (3:30); гурван цаг арван таван минут (3:15); дөрөв болоход арван таван минут дутуу (3:45); at = гурван цагт; days: Даваа гараг (Monday) … Ням гараг (Sunday); Даваа гарагт = on Monday.',
    ['**Хэдэн цаг болж байна?** — *Гурван цаг болж байна.*', 'Minutes: *гурван цаг арван минут* (3:10), *гурван цаг арван таван минут* (3:15); **хагас** = half past: *гурав хагас* (3:30).', 'To the hour: *дөрөв болоход арван таван минут дутуу* (3:45, fifteen minutes short of four).', '**At** a time: dative-locative **-т**: *гурван цагт*. **Days**: *Даваа, Мягмар, Лхагва, Пүрэв, Баасан, Бямба, Ням* (+ *гараг*); *Даваа гарагт* = on Monday.'],
    [['Хэдэн цаг болж байна? Гурав хагас.', 'Kheden tsag bolj baina? Gurav khagas. — What time is it? Half past three.'], ['Хурал Даваа гарагт арван цагт болно.', 'Khural Davaa garagt arvan tsagt bolno. — The meeting is on Monday at ten.'], ['Би аравдугаар сарын 12-нд төрсөн.', 'Bi aravdugaar saryn arvan khoyorond törsön. — I was born on 12 October.']],
    [{ wrong: 'гурван цаг дээр', right: 'гурван цагт', why: 'At a time uses the dative-locative ending -т.' }],
    [{ p: '3:30: гурав ___', a: ['хагас', 'khagas'] }, { p: 'at three: гурван ___', a: ['цагт', 'tsagt'] }, { p: 'Monday: ___ гараг', a: ['Даваа', 'даваа', 'Davaa', 'davaa'] }, { p: 'What time? ___ цаг?', a: ['хэдэн', 'kheden'] }])],
  dialogues: [],
};

const th = {
  units: U(14, 'กี่โมงแล้ว? Time and dates', ['Use the everyday six-hour clock: เจ็ดโมงเช้า, บ่ายสามโมง, สองทุ่ม', 'Say ครึ่ง (half past): บ่ายสามโมงครึ่ง', 'Name the days: วันจันทร์ … วันอาทิตย์']),
  vocab: [V('กี่โมง', 'what time (daytime)', 'phrase', 'time', 14, { tr: 'gìi mohng' }), V('โมง', 'o’clock (daytime)', 'n', 'time', 14, { tr: 'mohng' }), V('บ่าย', 'afternoon (1–3 p.m.)', 'n', 'time', 14, { tr: 'bàai' }), V('ทุ่ม', 'o’clock (7–11 p.m.)', 'n', 'time', 14, { tr: 'thûm' }), V('ครึ่ง', 'half', 'n', 'time', 14, { tr: 'khrûeng' }), V('เที่ยง', 'noon', 'n', 'time', 14, { tr: 'thîang' }), V('วันจันทร์', 'Monday', 'n', 'time', 14, { tr: 'wan jan' })],
  grammar: [T('th-time-dates', 14, 'Everyday Thai splits the day into parts: 7–11 a.m. = …โมงเช้า (เจ็ดโมงเช้า), noon = เที่ยง, 1–3 p.m. = บ่าย…โมง (บ่ายสามโมง), 4–6 p.m. = …โมงเย็น (สี่โมงเย็น), 7–11 p.m. = …ทุ่ม (สองทุ่ม = 8 p.m.), midnight = เที่ยงคืน, 1–5 a.m. = ตี… (ตีหนึ่ง); ครึ่ง = half past; official times use นาฬิกา (15 นาฬิกา).',
    ['**กี่โมงแล้ว?** (what time is it?) Everyday Thai counts within parts of the day: *เจ็ดโมงเช้า* (7 a.m.), *สิบโมง* (10 a.m.), *เที่ยง* (noon), *บ่ายโมง* (1 p.m.), *บ่ายสามโมง* (3 p.m.), *สี่โมงเย็น* (4 p.m.), *หกโมงเย็น* (6 p.m.).', 'Evening hours use **ทุ่ม**: *หนึ่งทุ่ม* (7 p.m.), *สองทุ่ม* (8 p.m.) … *ห้าทุ่ม* (11 p.m.); *เที่ยงคืน* (midnight); small hours use **ตี**: *ตีหนึ่ง* (1 a.m.) … *ตีห้า* (5 a.m.).', '**ครึ่ง** = half past: *บ่ายสามโมงครึ่ง* (3:30 p.m.). Minutes: *สามโมงสิบนาที*. Timetables and news use the 24-hour **นาฬิกา**: *สิบห้านาฬิกา* (15:00).', '**Days**: *วันจันทร์* (Monday), *วันอังคาร, วันพุธ, วันพฤหัสบดี, วันศุกร์, วันเสาร์, วันอาทิตย์*.'],
    [['กี่โมงแล้วครับ บ่ายสามโมงครึ่งครับ', 'gìi mohng láew khráp? bàai sǎam mohng khrûeng khráp — What time is it? Half past three in the afternoon.'], ['ประชุมวันจันทร์สิบโมงเช้า', 'prà-chum wan jan sìp mohng cháao — The meeting is on Monday at ten in the morning.'], ['เจอกันสองทุ่มนะ', 'joe gan sǒng thûm ná — See you at eight in the evening, OK?']],
    [{ wrong: 'แปดโมงเย็น (meaning 8 p.m.)', right: 'สองทุ่ม', why: 'Evening hours after 6 p.m. use ทุ่ม: 8 p.m. is the second ทุ่ม.' }],
    [{ p: 'What time is it? ___แล้ว', a: ['กี่โมง', 'gìi mohng', 'gii mohng'] }, { p: '8 p.m.: สอง___', a: ['ทุ่ม', 'thûm', 'thum'] }, { p: 'half past: ___', a: ['ครึ่ง', 'khrûeng', 'khrueng'] }, { p: 'noon: ___', a: ['เที่ยง', 'thîang', 'thiang'] }])],
  dialogues: [],
};

const ta = {
  units: U(12, 'மணி என்ன? Time and dates', ['Say மூன்று மணி, மூன்றே கால், மூன்றரை, மூன்றே முக்கால்', 'Say மூன்று மணிக்கு for “at three”', 'Name the days: திங்கள்கிழமை …']),
  vocab: [V('மணி', 'hour; o’clock; bell', 'n', 'time', 12, { tr: 'maṇi' }), V('அரை', 'half', 'n', 'time', 12, { tr: 'arai' }), V('கால்', 'quarter; (also) leg', 'n', 'time', 12, { tr: 'kāl' }), V('முக்கால்', 'three quarters', 'n', 'time', 12, { tr: 'mukkāl' }), V('திங்கள்கிழமை', 'Monday', 'n', 'time', 12, { tr: 'tiṅkaḷkiḻamai' })],
  grammar: [T('ta-time-dates', 12, 'மணி என்ன? — மூன்று மணி; மூன்றே கால் (3:15), மூன்றரை (3:30), மூன்றே முக்கால் (3:45); at = மூன்று மணிக்கு (dative); days: திங்கள்கிழமை (Monday) … ஞாயிற்றுக்கிழமை (Sunday).',
    ['**மணி என்ன?** — *மூன்று மணி* (spoken *மூணு மணி*).', 'Quarters are added to the hour: *மூன்றே கால்* (3:15, three and a quarter), *மூன்றரை* (3:30, three and a half), *மூன்றே முக்கால்* (3:45, three and three quarters). Minutes: *மூன்று மணி பத்து நிமிடம்* (3:10).', '**At** a time: dative **-க்கு**: *மூன்று மணிக்கு*. *காலை* (morning), *மதியம்* (midday), *மாலை* (evening), *இரவு* (night) come first: *காலை பத்து மணிக்கு*.', '**Days**: *திங்கள்கிழமை, செவ்வாய்க்கிழமை, புதன்கிழமை, வியாழக்கிழமை, வெள்ளிக்கிழமை, சனிக்கிழமை, ஞாயிற்றுக்கிழமை*.'],
    [['மணி என்ன? மூன்றரை.', 'maṇi eṉṉa? mūṉṟarai. — What time is it? Half past three.'], ['கூட்டம் திங்கள்கிழமை காலை பத்து மணிக்கு.', 'kūṭṭam tiṅkaḷkiḻamai kālai pattu maṇikku. — The meeting is on Monday at ten in the morning.'], ['ரயில் மூன்றே முக்கால் மணிக்குப் புறப்படும்.', 'rayil mūṉṟē mukkāl maṇikkup puṟappaṭum. — The train leaves at a quarter to four.']],
    [{ wrong: 'நான்கே முக்கால் (meaning 3:45)', right: 'மூன்றே முக்கால்', why: 'Tamil adds quarters to the hour just passed: three and three quarters is 3:45.' }],
    [{ p: '3:30 (three and a half): ___', a: ['மூன்றரை', 'mūṉṟarai', 'moonrarai', 'munrarai'] }, { p: 'at three: மூன்று ___', a: ['மணிக்கு', 'maṇikku', 'manikku'] }, { p: 'three quarters: ___', a: ['முக்கால்', 'mukkāl', 'mukkal'] }, { p: 'What time is it? மணி ___?', a: ['என்ன', 'eṉṉa', 'enna'] }])],
  dialogues: [],
};

export const EXT_TIME_MORE5 = { az, uz, kk, hy, mn, th, ta };
