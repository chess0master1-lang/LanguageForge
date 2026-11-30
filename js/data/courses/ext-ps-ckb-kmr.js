// Questions, commands and time (units 11–13) for Pashto, Sorani Kurdish and Kurmanji Kurdish.
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const G = (id, u, level, title, summary, body, examples, drills, mistakes) => ({ id, u, level, title, summary, body, examples, drills, ...(mistakes ? { mistakes } : {}) });
const U3 = (q, c, t) => [
  { n: 11, level: 'A1', title: q[0], goal: 'Ask and answer everyday questions.', can: q[1] },
  { n: 12, level: 'A2', title: c[0], goal: 'Invite, instruct and suggest.', can: c[1] },
  { n: 13, level: 'A1', title: t[0], goal: 'Tell the time and name the days.', can: t[1] },
];

const ps = {
  units: U3(['پوښتنې: چېرته، کله، ولې', ['Ask yes / no questions with intonation (or آیا in formal style)', 'Use څه، څوک، چېرته، کله، ولې، څنګه، څومره', 'Answer why with ځکه (چې)']],
    ['راشئ، کېنئ، مه وېرېږه', ['Use singular (راشه، کېنه) and plural / polite forms (راشئ، کېنئ)', 'Say don’t with مه', 'Say let’s with راځئ چې …']],
    ['څو بجې دي؟ Time and days', ['Say درې بجې and درې نیمې (3:30)', 'Say په درې بجو for “at three”', 'Name the days: دوشنبه …']]),
  vocab: [
    V('چېرته', 'where', 'adv', 'grammar', 11, { tr: 'čerta' }), V('کله', 'when', 'adv', 'grammar', 11, { tr: 'kala' }), V('ولې', 'why', 'adv', 'grammar', 11, { tr: 'wəle' }), V('څنګه', 'how', 'adv', 'grammar', 11, { tr: 'tsənga' }), V('څوک', 'who', 'pron', 'grammar', 11, { tr: 'tsok' }), V('ځکه', 'because', 'conj', 'grammar', 11, { tr: 'dzəka' }),
    V('راشه', 'come! (one person)', 'phrase', 'grammar', 12, { tr: 'rāša', forms: ['راشئ'] }), V('کېنه', 'sit! (one person)', 'phrase', 'grammar', 12, { tr: 'kena', forms: ['کېنئ'] }), V('مه', 'don’t', 'part', 'grammar', 12, { tr: 'ma' }), V('راځئ چې', 'come, let’s …', 'phrase', 'grammar', 12, { tr: 'rādzəy če' }),
    V('بجې', 'o’clock', 'n', 'time', 13, { tr: 'baje' }), V('نیمې', 'half past', 'adj', 'time', 13, { tr: 'nime' }), V('دقیقه', 'minute', 'n', 'time', 13, { tr: 'daqiqa' }), V('دوشنبه', 'Monday', 'n', 'time', 13, { tr: 'došamba' }),
  ],
  grammar: [
    G('ps-questions', 11, 'A1', 'Questions', 'Yes / no: intonation (formal آیا at the start); question words: څه (what), څوک (who), چېرته (where), کله (when), ولې (why), څنګه (how), څومره (how much); because = ځکه / ځکه چې.',
      ['**Yes / no**: use rising intonation; formal Pashto may start with **آیا**.', '**Question words** usually stand before the verb: *ته چېرته اوسېږې؟* (where do you live?). Others: *څه* (what), *څوک* (who), *کله* (when), *ولې* (why), *څنګه* (how), *څومره* (how much).', 'Answer *ولې؟* with **ځکه** or **ځکه چې** (because).'],
      [['ته چېرته اوسېږې؟ زه په کابل کې اوسېږم.', 'tə čerta osežē? zə pə kābul ke osežəm. — Where do you live? I live in Kabul.'], ['پرون ولې رانغلې؟ ځکه چې ناروغ وم.', 'parūn wəle rānaγle? dzəka če nāroγ wəm. — Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['چېرته', 'čerta', 'cherta'] }, { p: 'Why? ___', a: ['ولې', 'wəle', 'wale'] }, { p: 'When? ___', a: ['کله', 'kala'] }, { p: 'because: ___', a: ['ځکه', 'dzəka', 'dzaka'] }]),
    G('ps-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'One person: راشه (come), کېنه (sit); several or polite: راشئ، کېنئ; don’t: مه + verb (مه وېرېږه); let’s: راځئ چې + we-form (راځئ چې ولاړ شو).',
      ['**To one person**: *راشه!* (come), *کېنه!* (sit).', '**To several people or politely**: *راشئ!* (come), *کېنئ!* (please sit).', '**Don’t**: **مه** before the verb: *مه وېرېږه!* (don’t be afraid).', '**Let’s**: *راځئ چې* (come, so that …) + the we-form: *راځئ چې ولاړ شو!* (let’s go).'],
      [['راشئ، کېنئ!', 'rāšəy, kenəy! — Please come in and sit down!'], ['مه وېرېږه، هر څه به سم شي.', 'ma werega, har tsə ba səm ši. — Don’t be afraid, everything will be fine.'], ['راځئ چې ولاړ شو!', 'rādzəy če walāṛ šu! — Come on, let’s go!']],
      [{ p: 'Come (plural / polite): ___', a: ['راشئ', 'rāšəy', 'rashay'] }, { p: 'Don’t be afraid: ___ وېرېږه', a: ['مه', 'ma'] }, { p: 'Sit (plural / polite): ___', a: ['کېنئ', 'kenəy', 'kenay'] }]),
    G('ps-time', 13, 'A1', 'Time and days', 'څو بجې دي؟ — درې بجې دي; درې نیمې (3:30); minutes: درې بجې او لس دقیقې (3:10); at = په درې بجو; days: دوشنبه (Monday) …',
      ['**څو بجې دي؟** — *درې بجې دي* (it’s three).', '**Half past**: *درې نیمې* (3:30). Minutes are added with *او*: *درې بجې او لس دقیقې* (3:10).', '**At** a time: *په درې بجو*. *سهار* (morning), *ماسپښین* (afternoon), *ماښام* (evening).', '**Days**: *دوشنبه, سه‌شنبه, چهارشنبه, پنجشنبه, جمعه, شنبه, یکشنبه*; *د دوشنبې په ورځ* = on Monday.'],
      [['څو بجې دي؟ درې نیمې دي.', 'tso baje di? dre nime di. — What time is it? Half past three.'], ['غونډه د دوشنبې په ورځ لس بجې ده.', 'γunḍa da došambe pə wrədz las baje da. — The meeting is on Monday at ten.']],
      [{ p: 'What time is it? ___ بجې دي؟', a: ['څو', 'tso'] }, { p: '3:30: درې ___', a: ['نیمې', 'nime'] }, { p: 'Monday: ___', a: ['دوشنبه', 'došamba', 'doshamba'] }]),
  ],
  dialogues: [],
};

const ckb = {
  units: U3(['پرسیار: لە کوێ، کەی، بۆچی', ['Ask yes / no questions with intonation (or ئایا)', 'Use چی، کێ، لە کوێ، کەی، بۆچی، چۆن، چەند', 'Answer why with چونکە']],
    ['وەرن، دانیشن، مەترسە', ['Use singular (وەرە، دانیشە) and plural / polite forms (وەرن، دانیشن)', 'Say don’t with مە-: مەترسە', 'Say let’s with با + subjunctive: با بڕۆین']],
    ['کاتژمێر چەندە؟ Time and days', ['Say کاتژمێر سێیە, سێ و چارەگێک, سێ و نیو', 'Say چوار کەم چارەگێک (3:45)', 'Name the days: دووشەممە …']]),
  vocab: [
    V('لە کوێ', 'where', 'phrase', 'grammar', 11, { tr: 'le kwê' }), V('کەی', 'when', 'adv', 'grammar', 11, { tr: 'key' }), V('بۆچی', 'why', 'adv', 'grammar', 11, { tr: 'boçî' }), V('چۆن', 'how', 'adv', 'grammar', 11, { tr: 'çon' }), V('کێ', 'who', 'pron', 'grammar', 11, { tr: 'kê' }), V('چونکە', 'because', 'conj', 'grammar', 11, { tr: 'çunke' }),
    V('وەرە', 'come! (one person)', 'phrase', 'grammar', 12, { tr: 'were', forms: ['وەرن'] }), V('دانیشە', 'sit! (one person)', 'phrase', 'grammar', 12, { tr: 'danîşe', forms: ['دانیشن'] }), V('مەترسە', 'don’t be afraid', 'phrase', 'emotions', 12, { tr: 'metirse' }), V('با', 'let’s (+ subjunctive)', 'part', 'grammar', 12, { tr: 'ba' }),
    V('کاتژمێر', 'hour; clock; o’clock', 'n', 'time', 13, { tr: 'katjimêr' }), V('نیو', 'half', 'n', 'time', 13, { tr: 'nîw' }), V('چارەگ', 'quarter', 'n', 'time', 13, { tr: 'çareg' }), V('کەم', 'less; (with times) to', 'adj', 'time', 13, { tr: 'kem' }), V('دووشەممە', 'Monday', 'n', 'time', 13, { tr: 'dûşemme' }),
  ],
  grammar: [
    G('ckb-questions', 11, 'A1', 'Questions', 'Yes / no: intonation (formal ئایا at the start); question words: چی (what), کێ (who), لە کوێ (where), کەی (when), بۆچی (why), چۆن (how), چەند (how many); because = چونکە.',
      ['**Yes / no**: use rising intonation; formal Sorani may start with **ئایا**.', '**Question words**: *چی* (what), *کێ* (who), *لە کوێ* (where), *کەی* (when), *بۆچی* (why), *چۆن* (how), *چەند* (how many).', 'Answer *بۆچی؟* with **چونکە** (because).'],
      [['لە کوێ دەژیت؟ لە هەولێر دەژیم.', 'le kwê dejît? le hewlêr dejîm. — Where do you live? I live in Erbil.'], ['دوێنێ بۆچی نەهاتیت؟ چونکە نەخۆش بووم.', 'dwênê boçî nehatît? çunke nexoş bûm. — Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? لە ___', a: ['کوێ', 'kwê', 'kwe'] }, { p: 'Why? ___', a: ['بۆچی', 'boçî', 'bochi'] }, { p: 'When? ___', a: ['کەی', 'key'] }, { p: 'because: ___', a: ['چونکە', 'çunke', 'chunke'] }]),
    G('ckb-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'One person: وەرە (come), دانیشە (sit); several or polite: وەرن، دانیشن; don’t: مە- (مەترسە, don’t be afraid); let’s: با + we-form of the subjunctive (با بڕۆین).',
      ['**To one person**: *وەرە!* (come), *دانیشە!* (sit), *چاوەڕێ بکە!* (wait).', '**To several people or politely**: *وەرن! دانیشن!*', '**Don’t**: the prefix **مە-**: *مەترسە!* (don’t be afraid), *مەڕۆ!* (don’t go).', '**Let’s**: **با** + the we-form of the subjunctive: *با بڕۆین!* (let’s go).'],
      [['وەرن، دانیشن!', 'wern, danîşin! — Please come in and sit down!'], ['مەترسە، هەموو شتێک باش دەبێت.', 'metirse, hemû ştêk baş debêt. — Don’t be afraid, everything will be fine.'], ['با بڕۆین چا بخۆینەوە!', 'ba biřoyn ça bixoynewe! — Let’s go and drink tea!']],
      [{ p: 'Come (plural / polite): ___', a: ['وەرن', 'wern'] }, { p: 'Don’t be afraid: ___', a: ['مەترسە', 'metirse'] }, { p: 'Let’s go: با ___', a: ['بڕۆین', 'biřoyn', 'biroyn'] }]),
    G('ckb-time', 13, 'A1', 'Time and days', 'کاتژمێر چەندە؟ — کاتژمێر سێیە; سێ و چارەگێک (3:15), سێ و نیو (3:30), چوار کەم چارەگێک (3:45); days: دووشەممە (Monday) … یەکشەممە (Sunday).',
      ['**کاتژمێر چەندە؟** — *کاتژمێر سێیە* (it’s three).', 'Minutes: *سێ و دە خولەک* (3:10), *سێ و چارەگێک* (3:15), *سێ و نیو* (3:30), *چوار کەم چارەگێک* (3:45).', 'Part of the day: *بەیانی* (morning), *نیوەڕۆ* (midday), *ئێوارە* (evening), *شەو* (night).', '**Days**: *شەممە* (Saturday), *یەکشەممە, دووشەممە, سێشەممە, چوارشەممە, پێنجشەممە, هەینی*.'],
      [['کاتژمێر چەندە؟ سێ و نیوە.', 'katjimêr çende? sê û nîwe. — What time is it? Half past three.'], ['کۆبوونەوەکە ڕۆژی دووشەممەیە، کاتژمێر دە.', 'kobûneweke řojî dûşemmeye, katjimêr de. — The meeting is on Monday, at ten.']],
      [{ p: 'What time is it? کاتژمێر ___؟', a: ['چەندە', 'çende', 'chende'] }, { p: '3:30: سێ و ___', a: ['نیو', 'nîw', 'niw'] }, { p: 'Monday: ___', a: ['دووشەممە', 'dûşemme', 'dushemme'] }]),
  ],
  dialogues: [],
};

const kmr = {
  units: U3(['Pirs: li ku, kengî, çima', ['Ask yes / no questions with ma', 'Use çi, kî, li ku, kengî, çima, çawa, çend', 'Answer why with ji ber ku']],
    ['Werin, rûnin, metirse', ['Use singular (were, rûne) and plural / polite forms (werin, rûnin)', 'Say don’t with me-: metirse', 'Say let’s: werin em herin']],
    ['Saet çend e? Time and days', ['Say saet sê ye, sê û çaryek, sê û nîv', 'Say di saet sêyan de for “at three”', 'Say roja duşemê (on Monday)']]),
  vocab: [
    V('li ku', 'where', 'phrase', 'grammar', 11, {}), V('kengî', 'when', 'adv', 'grammar', 11, {}), V('çima', 'why', 'adv', 'grammar', 11, {}), V('çawa', 'how', 'adv', 'grammar', 11, {}), V('ji ber ku', 'because', 'conj', 'grammar', 11, {}), V('ma', 'yes / no question particle', 'part', 'grammar', 11, {}),
    V('were', 'come! (one person)', 'phrase', 'grammar', 12, { forms: ['werin'] }), V('rûne', 'sit! (one person)', 'phrase', 'grammar', 12, { forms: ['rûnin'] }), V('metirse', 'don’t be afraid', 'phrase', 'emotions', 12, {}), V('em herin', 'let’s go', 'phrase', 'grammar', 12, {}),
    V('saet çend e', 'what time is it?', 'phrase', 'time', 13, {}), V('nîv', 'half', 'n', 'time', 13, {}), V('çaryek', 'quarter', 'n', 'time', 13, {}), V('duşem', 'Monday', 'n', 'time', 13, {}),
  ],
  grammar: [
    G('kmr-questions', 11, 'A1', 'Questions', 'Yes / no: ma at the start (Ma tu bi kurdî diaxivî?) or intonation; question words: çi, kî, li ku, kengî, çima, çawa, çend, kîjan; because = ji ber ku.',
      ['**Yes / no**: put **ma** at the start, or use intonation: *Ma tu bi kurdî diaxivî?* (do you speak Kurdish?).', '**Question words**: *çi* (what), *kî* (who), *li ku* (where), *kengî* (when), *çima* (why), *çawa* (how), *çend* (how many), *kîjan* (which).', 'Answer *çima?* with **ji ber ku** (because).'],
      [['Tu li ku dijî? Ez li Amedê dijîm.', 'Where do you live? I live in Diyarbakır (Amed).'], ['Tu çima duh nehatî? Ji ber ku ez nexweş bûm.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? li ___', a: ['ku'] }, { p: 'Why? ___', a: ['çima', 'cima'] }, { p: 'When? ___', a: ['kengî', 'kengi'] }, { p: 'Do you speak Kurdish? ___ tu bi kurdî diaxivî?', a: ['ma', 'Ma'] }]),
    G('kmr-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'One person: were (come), rûne (sit), bisekine (wait); several or polite: werin, rûnin; don’t: me- (metirse, don’t be afraid); let’s: (werin) em + subjunctive (werin em herin).',
      ['**To one person**: *Were!* (come), *Rûne!* (sit), *Bisekine!* (wait).', '**To several people or politely**: *Werin! Rûnin!*', '**Don’t**: the prefix **me-**: *Metirse!* (don’t be afraid), *Meçe!* (don’t go).', '**Let’s**: *em* + the subjunctive, often after *werin* or *ka*: *Werin em herin!* (let’s go).'],
      [['Werin hundir, rûnin!', 'Come in and sit down! (to several people)'], ['Metirse, her tişt dê baş be.', 'Don’t be afraid, everything will be fine.'], ['Werin em herin çayê vexwin!', 'Come, let’s go and drink tea!']],
      [{ p: 'Come! (to one person): ___', a: ['were', 'Were'] }, { p: 'Come! (to several): ___', a: ['werin', 'Werin'] }, { p: 'Don’t be afraid: ___', a: ['metirse', 'Metirse'] }]),
    G('kmr-time', 13, 'A1', 'Time and days', 'Saet çend e? — Saet sê ye; sê û çaryek (3:15), sê û nîv (3:30); at = di saet sêyan de; days: duşem (Monday) …; roja duşemê = on Monday.',
      ['**Saet çend e?** — *Saet sê ye* (it’s three).', 'Minutes: *sê û deh deqe* (3:10), *sê û çaryek* (3:15), *sê û nîv* (3:30).', '**At** a time: *di saet sêyan de*. *sibê* (morning), *nîvro* (midday), *êvarê* (evening).', '**Days**: *duşem, sêşem, çarşem, pêncşem, în, şemî, yekşem*; *roja duşemê* = on Monday.'],
      [['Saet çend e? Sê û nîv e.', 'What time is it? Half past three.'], ['Civîn roja duşemê ye, saet deh.', 'The meeting is on Monday, at ten.']],
      [{ p: 'What time is it? Saet ___ e?', a: ['çend', 'cend'] }, { p: '3:30: sê û ___', a: ['nîv', 'niv'] }, { p: 'Monday: ___', a: ['duşem', 'dusem'] }]),
  ],
  dialogues: [],
};

export const EXT_PS_CKB_KMR = { ps, ckb, kmr };
