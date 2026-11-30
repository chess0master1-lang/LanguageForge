// Time and dates for Modern Standard Arabic (unit 20), Amharic (11, Ethiopian time), Hausa (11) and Yoruba (11).
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const T = (id, u, summary, body, examples, mistakes, drills) => ({ id, u, level: 'A1', title: 'Time and dates', summary, body, examples, mistakes, drills });
const U = (n, title, can) => [{ n, level: 'A1', title, goal: 'Tell the time and give days and dates.', can }];

const arb = {
  units: U(20, 'كم الساعة؟ Time and dates', ['Say الساعة الثالثة, الثالثة والنصف, الرابعة إلا ربعًا', 'Say في الساعة الثالثة for “at three”', 'Say يوم الاثنين and في الثاني عشر من أكتوبر']),
  vocab: [V('كم الساعة', 'what time is it?', 'phrase', 'time', 20, { tr: 'kam as-sāʿa' }), V('النصف', 'half', 'n', 'time', 20, { tr: 'an-niṣf' }), V('الربع', 'quarter', 'n', 'time', 20, { tr: 'ar-rubʿ' }), V('إلا', 'except; (with times) to', 'part', 'time', 20, { tr: 'illā' }), V('يوم الاثنين', 'Monday', 'n', 'time', 20, { tr: 'yawm al-ithnayn' }), V('صباحًا', 'in the morning; a.m.', 'adv', 'time', 20, { tr: 'ṣabāḥan' }), V('مساءً', 'in the evening; p.m.', 'adv', 'time', 20, { tr: 'masāʾan' })],
  grammar: [T('arb-time-dates', 20, 'كم الساعة؟ — الساعة الثالثة (feminine ordinals; one o’clock = الساعة الواحدة); والربع (quarter past), والنصف (half past), إلا ربعًا (quarter to): الرابعة إلا ربعًا; at = في الساعة الثالثة; days: يوم الاثنين; dates: في الثاني عشر من أكتوبر.',
    ['**كم الساعة؟** — *الساعة الثالثة* (it’s three). Hours use the **feminine ordinal** with the article: *الثانية، الثالثة، الرابعة … الثانية عشرة*; one o’clock is *الساعة الواحدة*.', 'Minutes: *الثالثة وعشر دقائق* (3:10), *الثالثة والربع* (3:15), *الثالثة والنصف* (3:30), *الرابعة إلا ربعًا* (3:45). *صباحًا* (a.m.), *مساءً* (p.m.).', '**At** a time: *في الساعة الثالثة*, or simply *الساعةَ الثالثة*.', '**Days**: *يوم الأحد* (Sunday), *الاثنين، الثلاثاء، الأربعاء، الخميس، الجمعة، السبت*; *يوم الاثنين* = on Monday. **Dates**: *في الثاني عشر من أكتوبر* (in the Levant and Iraq the month is also called *تشرين الأول*).'],
    [['كم الساعة الآن؟ الساعة الثالثة والنصف.', 'kam as-sāʿa al-āna? as-sāʿa ath-thālitha wa-n-niṣf. — What time is it now? It’s half past three.'], ['الاجتماع يوم الاثنين في الساعة العاشرة صباحًا.', 'al-ijtimāʿ yawm al-ithnayn fī s-sāʿa al-ʿāshira ṣabāḥan. — The meeting is on Monday at ten in the morning.'], ['وُلدتُ في الثاني عشر من أكتوبر.', 'wulidtu fī th-thānī ʿashar min uktūbar. — I was born on 12 October.']],
    [{ wrong: 'الساعة ثلاثة', right: 'الساعة الثالثة', why: 'Clock times use the feminine ordinal with the article: الثالثة.' }, { wrong: 'الثالثة إلا ربعًا (meaning 3:45)', right: 'الرابعة إلا ربعًا', why: 'Before the hour, name the coming hour.' }],
    [{ p: 'What time is it? كم ___؟', a: ['الساعة', 'as-sāʿa', 'as-saa', 'assaa'] }, { p: '3:30: الثالثة و___', a: ['النصف', 'an-niṣf', 'annisf', 'an-nisf'] }, { p: '3:45: الرابعة ___ ربعًا', a: ['إلا', 'الا', 'illā', 'illa'] }, { p: 'Monday: يوم ___', a: ['الاثنين', 'al-ithnayn', 'alithnayn'] }])],
  dialogues: [{ u: 20, level: 'A1', title: 'At the station', lines: [['A', 'متى يغادر القطار إلى الإسكندرية؟', 'matā yughādir al-qiṭār ilā l-iskandariyya? — When does the train to Alexandria leave?'], ['B', 'في العاشرة والربع.', 'fī l-ʿāshira wa-r-rubʿ. — At a quarter past ten.']], qs: [{ q: 'When does it leave?', a: ['10:15', 'a quarter past ten', 'quarter past ten', 'at a quarter past ten'] }] }],
};

const am = {
  units: U(11, 'ሰዓት ስንት ነው? Ethiopian time', ['Count hours from 6 a.m.: አንድ ሰዓት = 7:00, ዘጠኝ ሰዓት = 3 p.m.', 'Say ተኩል (half past) and ሩብ (quarter)', 'Name the days: ሰኞ … እሑድ']),
  vocab: [V('ሰዓት', 'hour; clock; watch', 'n', 'time', 11, { tr: 'se’at' }), V('ስንት', 'how many; what (number)', 'adv', 'time', 11, { tr: 'sint' }), V('ተኩል', 'half (past)', 'n', 'time', 11, { tr: 'tekul' }), V('ሩብ', 'quarter', 'n', 'time', 11, { tr: 'rub' }), V('ጠዋት', 'morning', 'n', 'time', 11, { tr: 'tewat' }), V('ማታ', 'evening', 'n', 'time', 11, { tr: 'mata' }), V('ሰኞ', 'Monday', 'n', 'time', 11, { tr: 'segno' })],
  grammar: [T('am-ethiopian-time', 11, 'ሰዓት ስንት ነው? — Ethiopian time counts from about 6:00 at dawn and dusk: አንድ ሰዓት = 7:00, ሦስት ሰዓት = 9:00, ስድስት ሰዓት = noon, ዘጠኝ ሰዓት = 3 p.m.; ተኩል = half past; ሩብ = quarter; ጠዋት, ከሰዓት በኋላ, ማታ, ሌሊት; days: ሰኞ (Monday) … እሑድ (Sunday).',
    ['**ሰዓት ስንት ነው?** Ethiopian time counts hours from about 6:00, at dawn and at dusk: *አንድ ሰዓት* (the first hour) = 7:00, *ሁለት ሰዓት* = 8:00, *ሦስት ሰዓት* = 9:00 … *ስድስት ሰዓት* = 12:00, *ዘጠኝ ሰዓት* = 3:00 p.m. Add or subtract six. International time is also used, so check which one is meant.', '**ተኩል** = half past: *ዘጠኝ ተኩል* (3:30 p.m.). **ሩብ** = a quarter: *ሦስት ሰዓት ከሩብ* (9:15 a.m.).', 'Part of the day: *ጠዋት* (morning), *ቀን* (daytime), *ከሰዓት በኋላ* (afternoon), *ማታ* (evening), *ሌሊት* (night).', '**Days**: *ሰኞ* (Monday), *ማክሰኞ, ረቡዕ, ሐሙስ, ዓርብ, ቅዳሜ, እሑድ*. Ethiopia also has its own calendar of thirteen months.'],
    [['ሰዓት ስንት ነው? ዘጠኝ ተኩል ነው።', 'se’at sint new? zetegn tekul new. — What time is it? It’s half past three in the afternoon.'], ['ስብሰባው ሰኞ ጠዋት በአራት ሰዓት ነው።', 'sibsebaw segno tewat be’arat se’at new. — The meeting is on Monday at ten in the morning.'], ['አውቶቡሱ በአንድ ሰዓት ይነሳል።', 'awtobusu be’and se’at yinesal. — The bus leaves at seven in the morning.']],
    [{ wrong: 'ሦስት ሰዓት (meaning 3:00 p.m.)', right: 'ዘጠኝ ሰዓት', why: 'Ethiopian time starts at 6:00: 3 p.m. is the ninth hour, ዘጠኝ ሰዓት.' }],
    [{ p: '7:00 a.m.: ___ ሰዓት', a: ['አንድ', 'and'] }, { p: 'half past: ___', a: ['ተኩል', 'tekul'] }, { p: 'What time is it? ሰዓት ___ ነው?', a: ['ስንት', 'sint'] }, { p: 'Monday: ___', a: ['ሰኞ', 'segno'] }])],
  dialogues: [],
};

const ha = {
  units: U(11, 'Ƙarfe nawa? Time and dates', ['Say ƙarfe uku, ƙarfe uku da rabi, ƙarfe uku da kwata', 'Add da safe, da rana, da yamma, da dare', 'Name the days: Litinin … Lahadi']),
  vocab: [V('ƙarfe nawa', 'what time?', 'phrase', 'time', 11, {}), V('rabi', 'half', 'n', 'time', 11, {}), V('kwata', 'quarter', 'n', 'time', 11, {}), V('saura', 'remaining; (with times) to', 'n', 'time', 11, {}), V('Litinin', 'Monday', 'n', 'time', 11, {}), V('da safe', 'in the morning', 'phrase', 'time', 11, {})],
  grammar: [T('ha-time-dates', 11, 'Ƙarfe nawa ne? — Ƙarfe uku ne; ƙarfe uku da kwata (3:15), ƙarfe uku da rabi (3:30), saura kwata ƙarfe huɗu (3:45); da safe / da rana / da yamma / da dare; days: Litinin (Monday) … Lahadi (Sunday); ranar Litinin = on Monday.',
    ['**Ƙarfe nawa ne?** — *Ƙarfe uku ne* (it’s three o’clock). *ƙarfe* comes before the number.', 'Minutes: *ƙarfe uku da kwata* (3:15), *ƙarfe uku da rabi* (3:30), *saura kwata ƙarfe huɗu* (3:45, a quarter remaining to four).', 'Part of the day: *da safe* (morning), *da rana* (midday), *da yamma* (afternoon, evening), *da dare* (night); with a time: *ƙarfe goma na safe*.', '**Days**: *Litinin, Talata, Laraba, Alhamis, Juma’a, Asabar, Lahadi*; *ranar Litinin* = on Monday.'],
    [['Ƙarfe nawa ne? Ƙarfe uku da rabi.', 'What time is it? Half past three.'], ['Taron ranar Litinin ne, ƙarfe goma na safe.', 'The meeting is on Monday at ten in the morning.'], ['Motar za ta tashi ƙarfe bakwai na safe.', 'The bus will leave at seven in the morning.']],
    [{ wrong: 'uku ƙarfe', right: 'ƙarfe uku', why: 'ƙarfe comes before the number.' }],
    [{ p: 'What time is it? Ƙarfe ___ ne?', a: ['nawa'] }, { p: '3:30: ƙarfe uku da ___', a: ['rabi'] }, { p: 'Monday: ___', a: ['Litinin', 'litinin'] }, { p: 'in the morning: da ___', a: ['safe'] }])],
  dialogues: [],
};

const yo = {
  units: U(11, 'Aago mélòó ni? Time and days', ['Say aago mẹ́ta, aago mẹ́ta ààbọ̀', 'Say ní aago mẹ́ta for “at three”', 'Name the days: Ọjọ́ Ajé … Ọjọ́ Àìkú']),
  vocab: [V('aago mélòó', 'what time?', 'phrase', 'time', 11, {}), V('aago', 'clock; o’clock; bell', 'n', 'time', 11, {}), V('ààbọ̀', 'half', 'n', 'time', 11, {}), V('ìṣẹ́jú', 'minute', 'n', 'time', 11, {}), V('Ọjọ́ Ajé', 'Monday', 'n', 'time', 11, {}), V('òwúrọ̀', 'morning', 'n', 'time', 11, {})],
  grammar: [T('yo-time-days', 11, 'Aago mélòó ni? — Aago mẹ́ta ni (3 o’clock); aago mẹ́ta ààbọ̀ (3:30); at = ní aago mẹ́ta; òwúrọ̀ (morning), ọ̀sán (afternoon), alẹ́ (night); days: Ọjọ́ Ajé (Monday), Ọjọ́ Ìṣẹ́gun, Ọjọ́rú, Ọjọ́bọ̀, Ọjọ́ Ẹtì, Ọjọ́ Àbámẹ́ta, Ọjọ́ Àìkú (Sunday).',
    ['**Aago mélòó ni?** — *Aago mẹ́ta ni* (it’s three o’clock). *aago* comes before the number.', '**ààbọ̀** = half past: *aago mẹ́ta ààbọ̀* (3:30). Minutes are *ìṣẹ́jú*.', '**At** a time: **ní**: *ní aago mẹ́ta*. Part of the day: *òwúrọ̀* (morning), *ọ̀sán* (afternoon), *alẹ́* (night): *aago mẹ́wàá òwúrọ̀* (10 a.m.).', '**Days**: *Ọjọ́ Ajé* (Monday), *Ọjọ́ Ìṣẹ́gun* (Tuesday), *Ọjọ́rú* (Wednesday), *Ọjọ́bọ̀* (Thursday), *Ọjọ́ Ẹtì* (Friday), *Ọjọ́ Àbámẹ́ta* (Saturday), *Ọjọ́ Àìkú* (Sunday).'],
    [['Aago mélòó ni? Aago mẹ́ta ààbọ̀ ni.', 'What time is it? It’s half past three.'], ['Ìpàdé náà wà ní Ọjọ́ Ajé, ní aago mẹ́wàá òwúrọ̀.', 'The meeting is on Monday, at ten in the morning.'], ['Bọ́ọ̀sì náà máa lọ ní aago méje òwúrọ̀.', 'The bus will leave at seven in the morning.']],
    [{ wrong: 'mẹ́ta aago', right: 'aago mẹ́ta', why: 'aago comes before the number.' }],
    [{ p: 'What time is it? Aago ___ ni?', a: ['mélòó', 'meloo'] }, { p: '3:30: aago mẹ́ta ___', a: ['ààbọ̀', 'aabo'] }, { p: 'Monday: Ọjọ́ ___', a: ['Ajé', 'Aje', 'ajé', 'aje'] }, { p: 'at three: ___ aago mẹ́ta', a: ['ní', 'ni'] }])],
  dialogues: [],
};

export const EXT_TIME_MORE6 = { arb, am, ha, yo };
