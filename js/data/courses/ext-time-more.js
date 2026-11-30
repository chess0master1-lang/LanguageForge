// Time and dates for Hebrew (unit 15), Persian (15), Hindi (15), Turkish (16), Vietnamese (14) and Swahili (14).
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const he = {
  units: [{ n: 15, level: 'A1', title: 'מה השעה? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say השעה שלוש, שלוש וחצי, רבע לארבע', 'Say at a time with ב-: בשלוש', 'Name the numbered days: יום שני, ביום שני'] }],
  vocab: [
    V('מה השעה', 'what time is it?', 'phrase', 'time', 15, { tr: 'ma ha-sha’a' }), V('חצי', 'half', 'n', 'time', 15, { tr: 'khetsi' }), V('רבע', 'quarter', 'n', 'time', 15, { tr: 'reva' }),
    V('יום שני', 'Monday', 'n', 'time', 15, { tr: 'yom sheni' }), V('בבוקר', 'in the morning', 'adv', 'time', 15, { tr: 'ba-boker' }), V('בערב', 'in the evening', 'adv', 'time', 15, { tr: 'ba-erev' }),
  ],
  grammar: [
    { id: 'he-time-dates', u: 15, level: 'A1', title: 'Time and dates', summary: 'מה השעה? — השעה שלוש (hours use feminine numbers); ועשרה, ורבע, וחצי; רבע לארבע, עשרה לארבע; at = ב- (בשלוש); days are numbered: יום ראשון (Sunday), יום שני (Monday) … שבת; ביום שני = on Monday, בימי שני = on Mondays.',
      body: ['**מה השעה?** — *השעה שלוש.* Hours use the **feminine** numbers: *אחת, שתיים, שלוש, ארבע, חמש …*.', 'Minutes: *שלוש ועשרה* (3:10), *שלוש ורבע* (3:15), *שלוש וחצי* (3:30), *רבע לארבע* (3:45), *עשרה לארבע* (3:50). Part of the day: *בבוקר, בצהריים, אחר הצהריים, בערב, בלילה*.', '**At** a time: **ב-**: *בשלוש, בשמונה בערב*.', '**Days** are numbered from Sunday: *יום ראשון* (Sunday), *יום שני* (Monday) … *יום שישי* (Friday), *שבת*. *ביום שני* = on Monday; *בימי שני* = on Mondays. **Dates**: *ב-12 באוקטובר*.'],
      examples: [['מה השעה? שלוש וחצי.', 'ma ha-sha’a? shalosh va-khetsi. — What time is it? Half past three.'], ['הפגישה ביום שני בעשר בבוקר.', 'ha-pgisha be-yom sheni be-eser ba-boker. — The meeting is on Monday at ten in the morning.'], ['נולדתי ב-12 באוקטובר.', 'noladti bi-shneim-asar be-oktober. — I was born on 12 October.']],
      mistakes: [{ wrong: 'השעה שלושה', right: 'השעה שלוש', why: 'Hours use the feminine numbers: שלוש.' }],
      drills: [{ p: 'What time is it? מה ___?', a: ['השעה', 'ha-sha’a', 'hashaa', 'ha-shaa'] }, { p: '3:30: שלוש ___', a: ['וחצי', 'va-khetsi', 'vachetsi', 'vakhetsi'] }, { p: 'quarter to four: ___ לארבע', a: ['רבע', 'reva'] }, { p: 'Monday: יום ___', a: ['שני', 'sheni'] }] },
  ],
  dialogues: [],
};

const fa = {
  units: [{ n: 15, level: 'A1', title: 'ساعت چند است؟ Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say ساعت سه است, سه و نیم, یک ربع به چهار', 'Say at a time: ساعت سه', 'Name the days: شنبه … جمعه, دوشنبه‌ها'] }],
  vocab: [
    V('ساعت', 'hour; clock; o’clock', 'n', 'time', 15, { tr: 'sā’at' }), V('نیم', 'half', 'n', 'time', 15, { tr: 'nim' }), V('ربع', 'quarter', 'n', 'time', 15, { tr: 'rob’' }),
    V('دقیقه', 'minute', 'n', 'time', 15, { tr: 'daqiqe' }), V('دوشنبه', 'Monday', 'n', 'time', 15, { tr: 'došanbe' }), V('صبح', 'morning', 'n', 'time', 15, { tr: 'sobh' }),
  ],
  grammar: [
    { id: 'fa-time-dates', u: 15, level: 'A1', title: 'Time and dates', summary: 'ساعت چند است؟ — ساعت سه است; سه و ربع (3:15), سه و نیم (3:30), یک ربع به چهار (3:45), ده دقیقه به چهار (3:50); at = ساعت + number (ساعت سه می‌آیم); the week starts on شنبه; دوشنبه = on Monday, دوشنبه‌ها = on Mondays; Iran uses the solar calendar (فروردین … اسفند).',
      body: ['**ساعت چند است؟** — *ساعت سه است* (it’s three o’clock).', 'Minutes: *سه و ده دقیقه* (3:10), *سه و ربع* (3:15), *سه و نیم* (3:30), *یک ربع به چهار* (3:45), *ده دقیقه به چهار* (3:50). Part of the day follows: *ساعت هشت صبح, ساعت هشت شب*.', '**At** a time: just *ساعت* + number: *ساعت سه می‌آیم* (I’ll come at three).', '**Days**: the week starts on *شنبه* (Saturday): *یکشنبه, دوشنبه, سه‌شنبه, چهارشنبه, پنجشنبه, جمعه*. *دوشنبه* = on Monday; *دوشنبه‌ها* = on Mondays. **Dates**: Iran uses the solar Hijri calendar (*فروردین … اسفند*); Western dates are said like *دوازدهم اکتبر*.'],
      examples: [['ساعت چند است؟ سه و نیم است.', 'sā’at čand ast? se-o nim ast. — What time is it? It’s half past three.'], ['جلسه دوشنبه ساعت ده صبح است.', 'jalase došanbe sā’at-e dah-e sobh ast. — The meeting is on Monday at ten in the morning.'], ['من ساعت هشت شب می‌آیم.', 'man sā’at-e hašt-e šab mi-āyam. — I’ll come at eight in the evening.']],
      mistakes: [{ wrong: 'یک ربع از سه', right: 'سه و ربع', why: 'Quarter past is said “three and a quarter”: سه و ربع.' }],
      drills: [{ p: 'What time is it? ساعت ___ است؟', a: ['چند', 'čand', 'chand'] }, { p: '3:30: سه و ___', a: ['نیم', 'nim'] }, { p: 'quarter to four: یک ربع ___ چهار', a: ['به', 'be'] }, { p: 'Monday: ___', a: ['دوشنبه', 'došanbe', 'doshanbe'] }] },
  ],
  dialogues: [],
};

const hi = {
  units: [{ n: 15, level: 'A1', title: 'कितने बजे हैं? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say तीन बजे, सवा तीन, साढ़े तीन, पौने चार', 'Use डेढ़ (1:30) and ढाई (2:30)', 'Say सोमवार को and 12 अक्टूबर को'] }],
  vocab: [
    V('बजे', 'o’clock', 'n', 'time', 15, { tr: 'baje' }), V('सवा', 'a quarter past (+ hour)', 'adj', 'time', 15, { tr: 'savā' }), V('साढ़े', 'half past (+ hour, from 3:30)', 'adj', 'time', 15, { tr: 'sāṛhe' }),
    V('पौने', 'a quarter to (+ hour)', 'adj', 'time', 15, { tr: 'paune' }), V('डेढ़', 'one and a half; 1:30', 'num', 'time', 15, { tr: 'ḍeṛh' }), V('ढाई', 'two and a half; 2:30', 'num', 'time', 15, { tr: 'ḍhāī' }), V('सोमवार', 'Monday', 'n', 'time', 15, { tr: 'somvār' }),
  ],
  grammar: [
    { id: 'hi-time-dates', u: 15, level: 'A1', title: 'Time and dates', summary: 'कितने बजे हैं? — तीन बजे हैं; सवा तीन (3:15), साढ़े तीन (3:30), पौने चार (3:45); डेढ़ (1:30), ढाई (2:30); at = तीन बजे (no postposition); days and dates take को: सोमवार को, 12 अक्टूबर को.',
      body: ['**कितने बजे हैं?** or **क्या बजा है?** — *तीन बजे हैं* (it’s three); *एक बजा है* (it’s one).', 'Quarters have special words: **सवा** + hour = a quarter past (*सवा तीन*, 3:15); **साढ़े** + hour = half past (*साढ़े तीन*, 3:30); **पौने** + next hour = a quarter to (*पौने चार*, 3:45). 1:30 and 2:30 are *डेढ़* and *ढाई*. Minutes: *तीन बजकर दस मिनट* (3:10), *चार बजने में दस मिनट* (3:50).', '**At** a time: just *… बजे*: *मैं तीन बजे आऊँगा*. Part of the day comes first: *सुबह आठ बजे, शाम छह बजे, रात दस बजे*.', '**Days and dates** take **को**: *सोमवार को* (on Monday), *12 अक्टूबर को*; every Monday: *हर सोमवार*.'],
      examples: [['कितने बजे हैं? साढ़े तीन बजे हैं।', 'kitne baje haiṁ? sāṛhe tīn baje haiṁ. — What time is it? It’s half past three.'], ['मीटिंग सोमवार को सुबह दस बजे है।', 'mīṭiṅg somvār ko subah das baje hai. — The meeting is on Monday at ten in the morning.'], ['ट्रेन ढाई बजे चलेगी।', 'ṭren ḍhāī baje calegī. — The train leaves at half past two.']],
      mistakes: [{ wrong: 'साढ़े दो (meaning 2:30)', right: 'ढाई', why: '2:30 has its own word, ढाई (and 1:30 is डेढ़).' }, { wrong: 'तीन बजे पर', right: 'तीन बजे', why: 'Clock times need no postposition.' }],
      drills: [{ p: '3:30: ___ तीन', a: ['साढ़े', 'sāṛhe', 'sadhe', 'saadhe'] }, { p: '3:15: ___ तीन', a: ['सवा', 'savā', 'sava'] }, { p: '3:45: ___ चार', a: ['पौने', 'paune'] }, { p: '2:30: ___', a: ['ढाई', 'ḍhāī', 'dhai', 'dhaai'] }] },
  ],
  dialogues: [],
};

const tr = {
  units: [{ n: 16, level: 'A1', title: 'Saat kaç? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say üç buçuk, üçü çeyrek geçiyor, dörde çeyrek var', 'Say at a time: saat üçte, üçü çeyrek geçe, dörde çeyrek kala', 'Give dates and days: 12 Ekim’de, pazartesi'] }],
  vocab: [
    V('saat kaç', 'what time is it?', 'phrase', 'time', 16, {}), V('buçuk', 'half (past)', 'n', 'time', 16, {}), V('çeyrek', 'quarter', 'n', 'time', 16, {}),
    V('geçe', 'past (at … past the hour)', 'adv', 'time', 16, { forms: ['geçiyor'] }), V('kala', 'to (at … to the hour)', 'adv', 'time', 16, { forms: ['var'] }), V('pazartesi', 'Monday', 'n', 'time', 16, {}),
  ],
  grammar: [
    { id: 'tr-time-dates', u: 16, level: 'A1', title: 'Time and dates', summary: 'Saat kaç? — Saat üç; üç buçuk (3:30); past: hour + accusative + geçiyor (üçü çeyrek geçiyor); to: hour + dative + var (dörde çeyrek var); at: saat üçte, üç buçukta, üçü çeyrek geçe, dörde çeyrek kala; dates: 12 Ekim’de; days: pazartesi (günü), pazartesileri.',
      body: ['**Saat kaç?** — *Saat üç.* Half past: *üç buçuk*.', '**Past** the hour: hour in the **accusative** + *geçiyor*: *üçü çeyrek geçiyor* (3:15), *üçü on geçiyor* (3:10). **To** the hour: hour in the **dative** + *var*: *dörde çeyrek var* (3:45), *dörde on var* (3:50).', '**At** a time (*Saat kaçta?*): *saat üçte, üç buçukta*; past: *üçü çeyrek geçe*; to: *dörde çeyrek kala*.', '**Dates**: *12 Ekim’de* (on 12 October), *1998’de*. **Days**: *pazartesi (günü)* (on Monday), *pazartesileri* (on Mondays); months: *mayısta*.'],
      examples: [['Saat kaç? Üç buçuk.', 'What time is it? Half past three.'], ['Toplantı pazartesi saat onda.', 'The meeting is on Monday at ten.'], ['Tren dörde çeyrek kala kalkıyor.', 'The train leaves at a quarter to four.']],
      mistakes: [{ wrong: 'üç çeyrek geçiyor', right: 'üçü çeyrek geçiyor', why: 'Past the hour, the hour takes the accusative: üçü.' }, { wrong: 'dört çeyrek var', right: 'dörde çeyrek var', why: 'To the hour, the hour takes the dative: dörde.' }],
      drills: [{ p: '3:30: üç ___', a: ['buçuk', 'bucuk'] }, { p: 'at three: saat ___', a: ['üçte', 'ucte'] }, { p: 'at a quarter to four: dörde çeyrek ___', a: ['kala'] }, { p: 'What time is it? Saat ___?', a: ['kaç', 'kac'] }] },
  ],
  dialogues: [
    { u: 16, level: 'A1', title: 'At the bus station', lines: [['A', 'Afedersiniz, Ankara otobüsü saat kaçta kalkıyor?', 'Excuse me, what time does the Ankara bus leave?'], ['B', 'On biri çeyrek geçe.', 'At a quarter past eleven.']],
      qs: [{ q: 'When does the bus leave?', a: ['11:15', 'a quarter past eleven', 'quarter past eleven', 'at a quarter past eleven'] }] },
  ],
};

const vi = {
  units: [{ n: 14, level: 'A1', title: 'Mấy giờ rồi? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say ba giờ rưỡi, bốn giờ kém mười lăm', 'Say at a time with lúc and add sáng / chiều / tối', 'Give dates day–month–year and name the numbered days'] }],
  vocab: [
    V('mấy giờ', 'what time', 'phrase', 'time', 14, {}), V('rưỡi', 'half (after giờ)', 'n', 'time', 14, {}), V('kém', 'to (before the hour, northern); less', 'adv', 'time', 14, {}),
    V('lúc', 'at (a time)', 'prep', 'time', 14, {}), V('thứ Hai', 'Monday', 'n', 'time', 14, {}), V('Chủ nhật', 'Sunday', 'n', 'time', 14, {}),
  ],
  grammar: [
    { id: 'vi-time-dates', u: 14, level: 'A1', title: 'Time and dates', summary: 'Mấy giờ rồi? — Ba giờ; ba giờ mười lăm (3:15), ba giờ rưỡi (3:30), bốn giờ kém mười lăm (3:45; southern thiếu); at = lúc; sáng / chiều / tối follow the time; dates go ngày – tháng – năm; days are numbered: thứ Hai (Monday) … thứ Bảy, Chủ nhật.',
      body: ['**Mấy giờ rồi?** — *Ba giờ.* Minutes: *ba giờ mười* (3:10), *ba giờ mười lăm* (3:15), *ba giờ rưỡi* (3:30). To the hour: *bốn giờ kém mười lăm* (3:45) in the north, *bốn giờ thiếu mười lăm* in the south.', '**At** a time: **lúc**: *lúc ba giờ*. Part of the day follows: *bảy giờ sáng* (7 a.m.), *ba giờ chiều* (3 p.m.), *tám giờ tối* (8 p.m.).', '**Dates** go from small to big: *ngày 12 tháng 10 năm 1998*. Months are numbered: *tháng Một* (January) … *tháng Mười* (October), *tháng Mười Hai*.', '**Days** are numbered too: *thứ Hai* (Monday), *thứ Ba* … *thứ Bảy* (Saturday), *Chủ nhật* (Sunday). *vào thứ Hai* = on Monday.'],
      examples: [['Mấy giờ rồi? Ba giờ rưỡi.', 'What time is it? Half past three.'], ['Cuộc họp vào thứ Hai lúc mười giờ sáng.', 'The meeting is on Monday at ten in the morning.'], ['Tôi sinh ngày 12 tháng 10 năm 1998.', 'I was born on 12 October 1998.']],
      mistakes: [{ wrong: 'tháng 10 ngày 12', right: 'ngày 12 tháng 10', why: 'Vietnamese dates go day, then month, then year.' }, { wrong: 'thứ Một', right: 'Chủ nhật', why: 'Sunday is Chủ nhật; the numbered days start with thứ Hai (Monday).' }],
      drills: [{ p: 'What time is it? ___ giờ rồi?', a: ['mấy', 'may', 'Mấy'] }, { p: '3:30: ba giờ ___', a: ['rưỡi', 'ruoi'] }, { p: 'at three: ___ ba giờ', a: ['lúc', 'luc'] }, { p: 'Monday: thứ ___', a: ['Hai', 'hai'] }] },
  ],
  dialogues: [],
};

const sw = {
  units: [{ n: 14, level: 'A1', title: 'Saa ngapi? Time and dates', goal: 'Tell the time the Swahili way and give days and dates.', can: ['Count hours from sunrise: saa moja = 7:00, saa tisa = 3:00', 'Say na robo, na nusu, kasorobo', 'Name the days: Jumamosi … Ijumaa'] }],
  vocab: [
    V('saa ngapi', 'what time?', 'phrase', 'time', 14, {}), V('nusu', 'half', 'n', 'time', 14, {}), V('robo', 'quarter', 'n', 'time', 14, {}),
    V('kasorobo', 'a quarter to (the hour)', 'adv', 'time', 14, {}), V('Jumatatu', 'Monday', 'n', 'time', 14, {}), V('kamili', 'exactly; complete', 'adj', 'time', 14, {}),
  ],
  grammar: [
    { id: 'sw-time-dates', u: 14, level: 'A1', title: 'Time and dates', summary: 'Swahili time starts at sunrise: saa moja = 7:00, saa mbili = 8:00, saa sita = 12:00, saa tisa = 3:00, saa kumi na mbili = 6:00; na robo (quarter past), na nusu (half past), kasorobo (quarter to); asubuhi, mchana, jioni, usiku; days: Jumamosi (Saturday) … Ijumaa (Friday); dates: tarehe 12 Oktoba.',
      body: ['**Saa ngapi?** Swahili counts hours from **sunrise and sunset** (about 6:00): *saa moja* (the first hour) = 7:00, *saa mbili* = 8:00, *saa tatu* = 9:00 … *saa sita* = 12:00, *saa tisa* = 3:00, *saa kumi na mbili* = 6:00. Quick rule: add or subtract six.', 'Minutes: *na dakika kumi* (and ten minutes), *na robo* (quarter past), *na nusu* (half past), *kasorobo* (quarter to): *saa tisa na nusu* = 3:30, *saa kumi kasorobo* = 3:45. *kamili* = exactly.', 'Part of the day: *asubuhi* (morning), *mchana* (afternoon), *jioni* (evening), *usiku* (night): *saa mbili usiku* = 8 p.m.', '**Days**: *Jumamosi* (Saturday), *Jumapili* (Sunday), *Jumatatu* (Monday), *Jumanne, Jumatano, Alhamisi, Ijumaa*. **Dates**: *tarehe 12 Oktoba*.'],
      examples: [['Ni saa ngapi sasa? Ni saa tisa na nusu.', 'What time is it now? It’s half past three (in the afternoon).'], ['Mkutano ni Jumatatu saa nne asubuhi.', 'The meeting is on Monday at ten in the morning.'], ['Basi linaondoka saa moja asubuhi.', 'The bus leaves at seven in the morning.']],
      mistakes: [{ wrong: 'saa tatu (meaning 3:00)', right: 'saa tisa', why: 'Swahili time starts at 6:00: three o’clock is the ninth hour, saa tisa.' }, { wrong: 'saa moja mchana (meaning 1 p.m.)', right: 'saa saba mchana', why: '1 p.m. is the seventh hour of the day: saa saba.' }],
      drills: [{ p: '7:00 a.m.: saa ___ asubuhi', a: ['moja'] }, { p: '3:30 p.m.: saa tisa na ___', a: ['nusu'] }, { p: 'What time is it? Ni saa ___?', a: ['ngapi'] }, { p: 'Monday: ___', a: ['Jumatatu', 'jumatatu'] }] },
  ],
  dialogues: [
    { u: 14, level: 'A1', title: 'At the bus stand', lines: [['A', 'Samahani, basi la Arusha linaondoka saa ngapi?', 'Excuse me, what time does the Arusha bus leave?'], ['B', 'Saa mbili kamili asubuhi.', 'At eight o’clock sharp in the morning.']],
      qs: [{ q: 'When does the bus leave?', a: ['8:00', 'eight', '8 a.m.', 'at eight', 'eight in the morning', '8', 'at 8'] }] },
  ],
};

export const EXT_TIME_MORE = { he, fa, hi, tr, vi, sw };
