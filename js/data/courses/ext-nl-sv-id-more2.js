// Dutch units 17–18 (time and dates; om … te and te + infinitive), Swedish units 15–16 (time and dates; word order
// in subordinate clauses) and Indonesian units 14–15 (time and dates; commands and requests).
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const nl = {
  units: [
    { n: 17, level: 'A1', title: 'Hoe laat is het? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say kwart over drie, half vier, kwart voor vier', 'Say om drie uur, op maandag, in mei', 'Give dates: op 12 oktober'] },
    { n: 18, level: 'B1', title: 'Om … te and te + infinitive', goal: 'Join verbs with te and say “in order to”.', can: ['Use proberen te, vergeten te, beginnen te', 'Say om … te: om mijn oma te bezoeken', 'Use zitten / staan / liggen te for “be …ing”'] },
  ],
  vocab: [
    V('hoe laat', 'what time', 'phrase', 'time', 17, {}), V('kwart', 'quarter', 'n', 'time', 17, {}), V('half', 'half (half vier = 3:30)', 'adj', 'time', 17, {}), V('’s ochtends', 'in the morning', 'adv', 'time', 17, {}),
    V('om te', 'in order to (om … te + infinitive)', 'phrase', 'grammar', 18, {}), V('proberen', 'to try', 'v', 'grammar', 18, {}), V('hopen', 'to hope', 'v', 'emotions', 18, {}),
  ],
  grammar: [
    { id: 'nl-time-dates', u: 17, level: 'A1', title: 'Time and dates', summary: 'Hoe laat is het? — Het is drie uur; kwart over drie (3:15), half vier (3:30), kwart voor vier (3:45); tien over half vier (3:40); at = om; days: op maandag; months: in mei; dates: op 12 oktober.',
      body: ['**Hoe laat is het?** *Het is drie uur.* Quarters: *kwart over drie* (3:15), *kwart voor vier* (3:45).', '**half** counts towards the next hour: *half vier* = 3:30. Minutes near the half hour are counted from it: *vijf voor half vier* (3:25), *tien over half vier* (3:40).', '**At** a time: **om**: *om drie uur*. *’s ochtends, ’s middags, ’s avonds, ’s nachts*.', 'Days and dates take **op**: *op maandag, op 12 oktober*; every Monday: *elke maandag* or *op maandag*. Months and years: *in mei, in 2024*.'],
      examples: [['Hoe laat is het? Het is half vier.', 'What time is it? It’s half past three.'], ['De afspraak is op maandag om tien uur.', 'The appointment is on Monday at ten o’clock.'], ['Ik ben geboren op 12 oktober 1998.', 'I was born on 12 October 1998.']],
      mistakes: [{ wrong: 'half drie (meaning 3:30)', right: 'half vier', why: 'Dutch counts towards the next hour: half vier is 3:30.' }, { wrong: 'in maandag', right: 'op maandag', why: 'Days take op.' }],
      drills: [{ p: '3:30: half ___', a: ['vier'] }, { p: 'at three o’clock: ___ drie uur', a: ['om'] }, { p: 'on Monday: ___ maandag', a: ['op'] }, { p: '3:15: kwart ___ drie', a: ['over'] }] },
    { id: 'nl-om-te', u: 18, level: 'B1', title: 'Om … te and te + infinitive', summary: 'Many verbs take te + infinitive (proberen te, vergeten te, beginnen te); modals do not (ik kan zwemmen); om … te = in order to, and after adjectives and nouns (het is moeilijk om … te …); separable verbs split around te (op te bellen); zitten / staan / liggen te = be …ing.',
      body: ['Many verbs join another verb with **te**: *Ik probeer te slapen. Vergeet niet te bellen. Het begint te regenen.* Modal verbs take a bare infinitive: *Ik kan zwemmen, ik wil gaan.*', '**om … te** = in order to: *Ik ga naar Utrecht om mijn oma te bezoeken.* It is also common after adjectives and nouns: *Het is moeilijk om Nederlands te leren. Ik heb geen tijd om te koken.*', 'With **separable verbs**, *te* goes between the parts: *op te bellen, mee te komen*.', '**zitten / staan / liggen / lopen te** + infinitive = be (sitting / standing …) doing: *Hij zit de krant te lezen.*'],
      examples: [['Ik ga naar Utrecht om mijn oma te bezoeken.', 'I’m going to Utrecht to visit my grandmother.'], ['Vergeet niet je moeder op te bellen!', 'Don’t forget to call your mother!'], ['Hij zit de krant te lezen.', 'He’s sitting reading the newspaper.']],
      mistakes: [{ wrong: 'Ik kan te zwemmen.', right: 'Ik kan zwemmen.', why: 'Modal verbs take a bare infinitive, without te.' }, { wrong: 'te opbellen', right: 'op te bellen', why: 'With separable verbs, te goes between the particle and the verb.' }],
      drills: [{ p: 'in order to visit my grandmother: ___ mijn oma te bezoeken', a: ['om'] }, { p: 'to call (separable): op ___ bellen', a: ['te'] }, { p: 'I can swim: Ik kan ___', a: ['zwemmen'] }] },
  ],
  dialogues: [
    { u: 17, level: 'A1', title: 'At the station', lines: [['A', 'Hoe laat vertrekt de trein naar Amsterdam?', 'What time does the train to Amsterdam leave?'], ['B', 'Om kwart over tien, van spoor drie.', 'At a quarter past ten, from platform three.']],
      qs: [{ q: 'When does the train leave?', a: ['10:15', 'a quarter past ten', 'quarter past ten', 'at a quarter past ten'] }, { q: 'Which platform?', a: ['three', '3', 'platform three', 'platform 3'] }] },
  ],
};

const sv = {
  units: [
    { n: 15, level: 'A1', title: 'Vad är klockan? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say kvart över tre, halv fyra, kvart i fyra', 'Say klockan tre, på måndag, i måndags', 'Give dates: den tolfte oktober'] },
    { n: 16, level: 'B1', title: 'Att han inte kan: subordinate clauses', goal: 'Get word order right in subordinate clauses and indirect questions.', can: ['Put inte, aldrig, alltid before the verb in a bisats', 'Ask indirect questions: Jag undrar om / var …', 'Use att, eftersom, när, om, fast'] },
  ],
  vocab: [
    V('klockan', 'o’clock; (at) … o’clock; the clock', 'n', 'time', 15, {}), V('kvart', 'quarter', 'n', 'time', 15, {}), V('halv', 'half (halv fyra = 3:30)', 'adj', 'time', 15, {}),
    V('i måndags', 'last Monday', 'phrase', 'time', 15, {}), V('på måndag', 'on (this coming) Monday', 'phrase', 'time', 15, {}),
    V('undra', 'to wonder', 'v', 'grammar', 16, {}),
  ],
  grammar: [
    { id: 'sv-time-dates', u: 15, level: 'A1', title: 'Time and dates', summary: 'Vad är klockan? — Den är tre; kvart över tre (3:15), halv fyra (3:30), kvart i fyra (3:45); fem i halv fyra (3:25); at = klockan tre; på måndag (this coming Monday), i måndags (last Monday), på måndagar (on Mondays); dates: den tolfte oktober.',
      body: ['**Vad är klockan?** *Den är tre* (or *Klockan är tre*). Quarters: *kvart över tre* (3:15), *kvart i fyra* (3:45).', '**halv** counts towards the next hour: *halv fyra* = 3:30. Minutes near the half hour: *fem i halv fyra* (3:25), *fem över halv fyra* (3:35).', '**At** a time: just *klockan tre* (no preposition); *vid tretiden* = around three.', '**Days**: *på måndag* (this coming Monday), *i måndags* (last Monday), *på måndagar* (on Mondays). **Dates**: *den tolfte oktober*; months: *i maj*.'],
      examples: [['Vad är klockan? Den är halv fyra.', 'What time is it? It’s half past three.'], ['Mötet är på måndag klockan tio.', 'The meeting is on Monday at ten o’clock.'], ['Jag är född den tolfte oktober 1998.', 'I was born on 12 October 1998.']],
      mistakes: [{ wrong: 'halv tre (meaning 3:30)', right: 'halv fyra', why: 'Swedish counts towards the next hour: halv fyra is 3:30.' }, { wrong: 'i måndag (meaning next Monday)', right: 'på måndag', why: 'på måndag is this coming Monday; i måndags is last Monday.' }],
      drills: [{ p: '3:30: halv ___', a: ['fyra'] }, { p: '3:45: kvart ___ fyra', a: ['i'] }, { p: 'this coming Monday: ___ måndag', a: ['på', 'pa'] }, { p: 'last Monday: i ___', a: ['måndags', 'mandags'] }] },
    { id: 'sv-bisats', u: 16, level: 'B1', title: 'Word order in subordinate clauses', summary: 'In a bisats (after att, som, när, om, eftersom, fast …) sentence adverbs such as inte, aldrig, alltid, ofta come before the verb: att han inte kan; indirect questions keep normal order: Jag undrar var hon bor; no inversion after a fronted bisats in the clause itself.',
      body: ['In a main clause the adverb follows the verb: *Han kan inte komma.* In a **subordinate clause** it comes **before** the verb: *Han sa att han **inte** kunde komma. Jag vet att hon **alltid** kommer i tid.*', 'This holds after *att, som, när, om, eftersom, fast, därför att, medan, innan*: *Eftersom jag aldrig har varit i Kiruna vill jag åka dit.*', '**Indirect questions** use *om* (whether) or a question word, with normal word order: *Jag undrar om hon kommer. Vet du var hon bor?* (not *var bor hon*).', 'When the bisats comes first, the main clause inverts: *När jag kom hem, **åt jag** middag.*'],
      examples: [['Han sa att han inte kunde komma.', 'He said he couldn’t come.'], ['Jag undrar om hon redan har ätit.', 'I wonder whether she has already eaten.'], ['Eftersom jag aldrig har varit i Kiruna vill jag åka dit.', 'Since I’ve never been to Kiruna, I want to go there.']],
      mistakes: [{ wrong: 'att han kunde inte komma', right: 'att han inte kunde komma', why: 'In subordinate clauses, inte comes before the verb.' }, { wrong: 'Jag undrar var bor hon.', right: 'Jag undrar var hon bor.', why: 'Indirect questions keep normal word order.' }],
      drills: [{ p: 'He said he couldn’t come: att han ___ kunde komma', a: ['inte'] }, { p: 'I wonder whether she is coming: Jag undrar ___ hon kommer', a: ['om'] }, { p: 'Since I’m tired…: ___ jag är trött…', a: ['eftersom', 'Eftersom'] }] },
  ],
  dialogues: [
    { u: 15, level: 'A1', title: 'At the station', lines: [['A', 'När går tåget till Uppsala?', 'When does the train to Uppsala leave?'], ['B', 'Kvart över tio, från spår tre.', 'At a quarter past ten, from track three.']],
      qs: [{ q: 'When does the train leave?', a: ['10:15', 'a quarter past ten', 'quarter past ten', 'at a quarter past ten'] }, { q: 'Which track?', a: ['three', '3', 'track three', 'track 3', 'platform three'] }] },
  ],
};

const id = {
  units: [
    { n: 14, level: 'A1', title: 'Jam berapa? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say jam tiga, setengah empat, jam empat kurang seperempat', 'Tell jam tiga (3 o’clock) from tiga jam (3 hours)', 'Give dates: tanggal 12 Oktober, hari Senin'] },
    { n: 15, level: 'A2', title: 'Silakan, tolong, jangan, ayo', goal: 'Invite, ask for help, forbid and suggest.', can: ['Invite with silakan and ask favours with tolong', 'Say don’t with jangan', 'Say let’s with ayo / mari and soften with -lah'] },
  ],
  vocab: [
    V('jam berapa', 'what time', 'phrase', 'time', 14, {}), V('setengah', 'half', 'num', 'time', 14, {}), V('seperempat', 'a quarter', 'num', 'time', 14, {}), V('lewat', 'past (with times); via', 'prep', 'time', 14, {}),
    V('pukul', 'o’clock (formal)', 'n', 'time', 14, {}), V('tanggal', 'date (day of the month)', 'n', 'time', 14, {}),
    V('silakan', 'please (inviting): silakan duduk', 'adv', 'grammar', 15, {}), V('tolong', 'please (asking for help); help', 'v', 'grammar', 15, {}), V('ayo', 'let’s; come on', 'part', 'grammar', 15, {}),
    V('mohon', 'please (formal)', 'v', 'grammar', 15, {}), V('jangan khawatir', 'don’t worry', 'phrase', 'emotions', 15, {}), V('coba', 'try; please try', 'v', 'grammar', 15, {}),
  ],
  grammar: [
    { id: 'id-time-dates', u: 14, level: 'A1', title: 'Time and dates', summary: 'Jam berapa (sekarang)? — Jam tiga; jam tiga lewat seperempat (3:15), setengah empat (3:30), jam empat kurang seperempat (3:45); formal pukul 15.30; jam tiga = 3 o’clock but tiga jam = 3 hours; dates: tanggal 12 Oktober; hari Senin.',
      body: ['**Jam berapa?** *Jam tiga* (3:00). Minutes past: *jam tiga lewat sepuluh*; *lewat seperempat* (quarter past). To: *jam empat kurang seperempat* (3:45).', '**setengah** counts towards the next hour: *setengah empat* = 3:30. Formal and written: *pukul 15.30*. Part of the day: *pagi, siang, sore, malam*: *jam tujuh malam*.', 'Word order matters: **jam tiga** = three o’clock, **tiga jam** = three hours.', '**Dates**: *tanggal 12 Oktober 1998*; days: *hari Senin* (on Monday), *setiap Senin* (every Monday); *bulan Mei, tahun 2024*.'],
      examples: [['Jam berapa sekarang? Setengah empat.', 'What time is it now? Half past three.'], ['Rapatnya hari Senin jam sepuluh pagi.', 'The meeting is on Monday at ten in the morning.'], ['Saya lahir tanggal 12 Oktober 1998.', 'I was born on 12 October 1998.']],
      mistakes: [{ wrong: 'setengah tiga (meaning 3:30)', right: 'setengah empat', why: 'Indonesian names the half hour by the coming hour: setengah empat is 3:30.' }, { wrong: 'tiga jam (meaning 3 o’clock)', right: 'jam tiga', why: 'jam tiga is three o’clock; tiga jam is three hours.' }],
      drills: [{ p: 'What time? Jam ___?', a: ['berapa'] }, { p: '3:30: setengah ___', a: ['empat'] }, { p: 'quarter to four: jam empat ___ seperempat', a: ['kurang'] }, { p: 'three hours: tiga ___', a: ['jam'] }] },
    { id: 'id-commands', u: 15, level: 'A2', title: 'Commands, requests and “let’s”', summary: 'silakan + verb invites (Silakan duduk); tolong + verb asks a favour (Tolong bantu saya); jangan + verb = don’t (Jangan khawatir); ayo / mari (kita) = let’s; mohon is formal (Mohon tidak merokok); -lah softens (Duduklah).',
      body: ['**silakan** invites the listener to do something for their own benefit: *Silakan masuk, silakan duduk.*', '**tolong** asks a favour: *Tolong bantu saya* (please help me), *Tolong ulangi* (please repeat). **mohon** is formal, on signs and in letters: *Mohon tidak merokok* (please do not smoke).', '**jangan** = don’t: *Jangan khawatir* (don’t worry), *Jangan lupa* (don’t forget).', '**Let’s**: *Ayo (kita) makan!*, *Mari kita mulai.* **-lah** softens or urges: *Duduklah. Cobalah!* (go on, try it).'],
      examples: [['Silakan masuk dan duduk.', 'Please come in and sit down.'], ['Jangan khawatir, semuanya akan baik-baik saja.', 'Don’t worry, everything will be fine.'], ['Ayo kita makan!', 'Let’s eat!']],
      drills: [{ p: 'Please come in (invitation): ___ masuk', a: ['silakan', 'Silakan'] }, { p: 'Don’t worry: ___ khawatir', a: ['jangan', 'Jangan'] }, { p: 'Let’s eat: ___ makan', a: ['ayo', 'Ayo', 'mari', 'Mari'] }, { p: 'Please help me: ___ bantu saya', a: ['tolong', 'Tolong'] }] },
  ],
  dialogues: [
    { u: 15, level: 'A2', title: 'A visitor', lines: [['A', 'Selamat datang! Silakan masuk.', 'Welcome! Please come in.'], ['B', 'Terima kasih. Maaf, saya sedikit terlambat.', 'Thank you. Sorry, I’m a little late.'], ['A', 'Tidak apa-apa. Ayo, kita minum teh dulu!', 'That’s all right. Come on, let’s have some tea first!']],
      qs: [{ q: 'Why does B apologise?', a: ['for being late', 'being late', 'late', 'they are late'] }, { q: 'What does A suggest?', a: ['tea', 'having tea', 'drinking tea', 'have some tea'] }] },
  ],
};

export const EXT_NL_SV_ID_MORE2 = { nl, sv, id };
