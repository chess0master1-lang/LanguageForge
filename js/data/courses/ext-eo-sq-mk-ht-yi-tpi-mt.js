// Questions, commands, possessives and time for Esperanto, Albanian, Macedonian, Haitian Creole, Yiddish, Tok Pisin
// and Maltese. Transliteration follows each course’s existing style. Authored for LanguageForge (original examples);
// pending native-speaker review.
import { V } from './_make.js';

const G = (id, u, level, title, summary, body, examples, drills, mistakes) => ({ id, u, level, title, summary, body, examples, drills, ...(mistakes ? { mistakes } : {}) });

const eo = {
  units: [
    { n: 12, level: 'A1', title: 'Ĉu, kie, kiam, kial: questions', goal: 'Ask and answer questions with ĉu and the ki- words.', can: ['Start yes / no questions with ĉu', 'Use kio, kiu, kie, kiam, kial, kiel, kiom, kies, kia', 'See the whole correlative table: ti-, ĉi-, neni-'] },
    { n: 13, level: 'A1', title: 'Mia, via, sia: possessives', goal: 'Say whose something is.', can: ['Use mia, via, lia, ŝia, nia, ilia with -j and -n', 'Use sia when the owner is the third-person subject', 'Say la libro de Maria'] },
    { n: 14, level: 'A1', title: 'Kioma horo estas? Time and days', goal: 'Tell the time and name the days.', can: ['Say la tria, la tria kaj duono, kvarono antaŭ la kvara', 'Say je la tria for “at three”', 'Say lundon, lunde, la 12-an de oktobro'] },
  ],
  vocab: [
    V('ĉu', 'question particle (yes / no); whether', 'part', 'grammar', 12, {}), V('kie', 'where', 'adv', 'grammar', 12, {}), V('kiam', 'when', 'adv', 'grammar', 12, {}), V('kial', 'why', 'adv', 'grammar', 12, {}),
    V('kies', 'whose', 'pron', 'grammar', 12, {}), V('ĉar', 'because', 'conj', 'grammar', 12, {}),
    V('mia', 'my; mine', 'det', 'grammar', 13, { forms: ['miaj', 'mian'] }), V('via', 'your; yours', 'det', 'grammar', 13, { forms: ['viaj', 'vian'] }), V('lia', 'his', 'det', 'grammar', 13, {}), V('ŝia', 'her; hers', 'det', 'grammar', 13, {}),
    V('nia', 'our; ours', 'det', 'grammar', 13, {}), V('ilia', 'their; theirs', 'det', 'grammar', 13, {}), V('sia', 'his / her / their own (refers to the subject)', 'det', 'grammar', 13, { forms: ['sian', 'siaj'] }),
    V('kioma', 'which (in order); what (time)', 'adj', 'time', 14, {}), V('duono', 'half', 'n', 'time', 14, {}), V('kvarono', 'quarter', 'n', 'time', 14, {}), V('je', 'at (with times); general preposition', 'prep', 'time', 14, {}), V('lundo', 'Monday', 'n', 'time', 14, {}),
  ],
  grammar: [
    G('eo-questions', 12, 'A1', 'Questions and the correlatives', 'Yes / no: ĉu at the start (Ĉu vi parolas Esperanton?); question words begin with ki-: kio, kiu, kie, kiam, kial, kiel, kiom, kies, kia; the same endings with ti- point (tio, tie, tiam), ĉi- = every, neni- = no; because = ĉar.',
      ['**Yes / no**: put **ĉu** at the start: *Ĉu vi parolas Esperanton?* — *Jes, mi parolas.*', '**Question words** all begin with **ki-**: *kio* (what), *kiu* (who; which), *kie* (where), *kiam* (when), *kial* (why), *kiel* (how), *kiom* (how much, how many), *kies* (whose), *kia* (what kind of).', 'They belong to the **correlative table**: with **ti-** they point (*tio, tie, tiam, tial, tiel*), with **ĉi-** they mean “every” (*ĉio, ĉie, ĉiam*), with **neni-** “no” (*nenio, nenie, neniam*) and with no prefix “some” (*io, ie, iam*).', 'Answer *kial?* with **ĉar** (because).'],
      [['Kie vi loĝas? Mi loĝas en Lyon.', 'Where do you live? I live in Lyon.'], ['Kial vi ne venis hieraŭ? Ĉar mi estis malsana.', 'Why didn’t you come yesterday? Because I was ill.'], ['Kiom kostas ĉi tiu libro?', 'How much does this book cost?']],
      [{ p: 'Where? ___', a: ['kie', 'Kie'] }, { p: 'Why? ___', a: ['kial', 'Kial'] }, { p: 'Do you speak…? ___ vi parolas…?', a: ['ĉu', 'Ĉu', 'cu', 'cxu'] }, { p: 'because: ___', a: ['ĉar', 'car', 'cxar'] }],
      [{ wrong: 'Vi parolas Esperanton? (in writing)', right: 'Ĉu vi parolas Esperanton?', why: 'Yes / no questions start with ĉu.' }]),
    G('eo-possessives', 13, 'A1', 'Possessives and sia', 'mia, via, lia, ŝia, ĝia, nia, ilia are adjectives that agree (miaj libroj, mian libron); sia (one’s own) refers back to a third-person subject: Petro amas sian edzinon; with nouns: la libro de Maria.',
      ['Possessives are the pronouns + **-a**: *mia, via, lia, ŝia, ĝia, nia, ilia*.', 'Like adjectives, they take **-j** in the plural and **-n** for the object: *miaj amikoj; Mi vidis vian fraton.*', '**sia** (his / her / their own) refers back to a third-person subject: *Petro amas sian edzinon* (his own wife); *lian edzinon* would be another man’s wife. *sia* is never part of the subject itself.', 'With nouns use **de**: *la libro de Maria* (Maria’s book).'],
      [['Mia fratino loĝas en Berlino kun sia edzo.', 'My sister lives in Berlin with her husband.'], ['Ĉu tio estas via sako? Ne, ĝi estas la sako de Anna.', 'Is that your bag? No, it’s Anna’s bag.']],
      [{ p: 'my friends: ___ amikoj', a: ['miaj'] }, { p: 'He loves his own wife: Li amas ___ edzinon', a: ['sian'] }, { p: 'I saw your brother: Mi vidis ___ fraton', a: ['vian'] }],
      [{ wrong: 'Petro amas lian edzinon. (meaning his own)', right: 'Petro amas sian edzinon.', why: 'When the owner is the third-person subject, use sia.' }, { wrong: 'Mi vidis via frato.', right: 'Mi vidis vian fraton.', why: 'Possessives agree like adjectives: the object takes -n.' }]),
    G('eo-time', 14, 'A1', 'Time and days', 'Kioma horo estas? — Estas la tria (horo); la tria kaj kvarono (3:15), la tria kaj duono (3:30), kvarono antaŭ la kvara (3:45); at = je la tria; days: lundo …; on Monday = lundon or lunde; dates: la 12-an de oktobro.',
      ['**Kioma horo estas?** — *Estas la tria (horo)*: hours use the ordinal with *la*: *la unua, la dua, la tria …*.', 'Minutes: *la tria kaj dek* (3:10), *la tria kaj kvarono* (3:15), *la tria kaj duono* (3:30), *kvarono antaŭ la kvara* (3:45).', '**At** a time: **je**: *je la tria, je la deka matene*.', '**Days**: *lundo, mardo, merkredo, ĵaŭdo, vendredo, sabato, dimanĉo*; on Monday: *lundon* or *lunde*; every Monday: *ĉiun lundon*. **Dates**: *la 12-an de oktobro* (on 12 October).'],
      [['Kioma horo estas? Estas la tria kaj duono.', 'What time is it? It’s half past three.'], ['La kunveno okazos lundon je la deka matene.', 'The meeting will take place on Monday at ten in the morning.'], ['Mi naskiĝis la 12-an de oktobro.', 'I was born on 12 October.']],
      [{ p: '3:30: la tria kaj ___', a: ['duono'] }, { p: 'at three: ___ la tria', a: ['je'] }, { p: 'What time is it? ___ horo estas?', a: ['kioma', 'Kioma'] }, { p: 'Monday: ___', a: ['lundo'] }],
      [{ wrong: 'Estas tri horoj.', right: 'Estas la tria (horo).', why: 'Clock times use the ordinal: la tria.' }]),
  ],
  dialogues: [],
};

const sq = {
  units: [
    { n: 12, level: 'A1', title: 'Pyetjet: ku, kur, pse', goal: 'Ask and answer everyday questions.', can: ['Start yes / no questions with a', 'Use çfarë, kush, ku, kur, pse, si, sa, cili', 'Answer why with sepse'] },
    { n: 13, level: 'A1', title: 'Sa është ora? Time and days', goal: 'Tell the time and name the days.', can: ['Say tre e një çerek, tre e gjysmë, katër pa një çerek', 'Say në orën tre for “at three”', 'Say të hënën (on Monday)'] },
  ],
  vocab: [
    V('ku', 'where', 'adv', 'grammar', 12, {}), V('kur', 'when', 'adv', 'grammar', 12, {}), V('pse', 'why', 'adv', 'grammar', 12, {}), V('kush', 'who', 'pron', 'grammar', 12, {}), V('çfarë', 'what', 'pron', 'grammar', 12, {}), V('sepse', 'because', 'conj', 'grammar', 12, {}),
    V('sa është ora', 'what time is it?', 'phrase', 'time', 13, {}), V('gjysmë', 'half', 'n', 'time', 13, {}), V('çerek', 'quarter', 'n', 'time', 13, {}), V('pa', 'without; (with times) to', 'prep', 'time', 13, {}), V('e hënë', 'Monday', 'n', 'time', 13, {}),
  ],
  grammar: [
    G('sq-questions', 12, 'A1', 'Questions', 'Yes / no: a at the start (A flet shqip?) or intonation; question words: çfarë / ç’ (what), kush (who), ku (where), kur (when), pse (why), si (how), sa (how much / many), cili / cila (which); because = sepse / se.',
      ['**Yes / no**: put **a** at the start, or use intonation: *A flet shqip?* (do you speak Albanian?).', '**Question words**: *çfarë* or *ç’* (what), *kush* (who), *ku* (where), *kur* (when), *pse* (why), *si* (how), *sa* (how much, how many), *cili / cila* (which).', 'Answer *pse?* with **sepse** or **se** (because).'],
      [['Ku jeton? Jetoj në Tiranë.', 'Where do you live? I live in Tirana.'], ['Pse nuk erdhe dje? Sepse isha i sëmurë.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['ku', 'Ku'] }, { p: 'Why? ___', a: ['pse', 'Pse'] }, { p: 'because: ___', a: ['sepse', 'se'] }, { p: 'Do you speak Albanian? ___ flet shqip?', a: ['a', 'A'] }]),
    G('sq-time', 13, 'A1', 'Time and days', 'Sa është ora? — Ora është tre; tre e një çerek (3:15), tre e gjysmë (3:30), katër pa një çerek (3:45); at = në orën tre; days: e hënë (Monday) …; të hënën = on Monday.',
      ['**Sa është ora?** — *Ora është tre* (it’s three).', 'Minutes: *tre e dhjetë* (3:10), *tre e një çerek* (3:15), *tre e gjysmë* (3:30), *katër pa një çerek* (3:45), *katër pa dhjetë* (3:50).', '**At** a time: *në orën tre*, *në tre e gjysmë*. *në mëngjes, pasdite, në mbrëmje*.', '**Days**: *e hënë, e martë, e mërkurë, e enjte, e premte, e shtunë, e diel*; on Monday: *të hënën*.'],
      [['Sa është ora? Është tre e gjysmë.', 'What time is it? It’s half past three.'], ['Takimi është të hënën në orën dhjetë.', 'The meeting is on Monday at ten.']],
      [{ p: '3:30: tre e ___', a: ['gjysmë', 'gjysme'] }, { p: '3:45: katër ___ një çerek', a: ['pa'] }, { p: 'What time is it? Sa është ___?', a: ['ora'] }, { p: 'on Monday: të ___', a: ['hënën', 'henen'] }],
      [{ wrong: 'tre pa një çerek (meaning 3:45)', right: 'katër pa një çerek', why: 'Before the hour, name the coming hour.' }]),
  ],
  dialogues: [],
};

const mk = {
  units: [
    { n: 12, level: 'A1', title: 'Прашања: каде, кога, зошто', goal: 'Ask and answer everyday questions.', can: ['Start yes / no questions with дали', 'Use што, кој, каде, кога, зошто, како, колку', 'Answer why with затоа што'] },
    { n: 13, level: 'A2', title: 'Дојди, седни, не грижи се', goal: 'Give instructions and suggestions.', can: ['Form дојди / дојдете, седни / седнете', 'Say don’t with не and немој да', 'Say let’s with ајде да …'] },
    { n: 14, level: 'A1', title: 'Колку е часот? Time and days', goal: 'Tell the time and name the days.', can: ['Say три и петнаесет, три и пол, четири без петнаесет', 'Say во три часот', 'Say во понеделник'] },
  ],
  vocab: [
    V('каде', 'where', 'adv', 'grammar', 12, { tr: 'kade' }), V('кога', 'when', 'adv', 'grammar', 12, { tr: 'koga' }), V('зошто', 'why', 'adv', 'grammar', 12, { tr: 'zošto' }), V('како', 'how', 'adv', 'grammar', 12, { tr: 'kako' }),
    V('дали', 'yes / no question particle; whether', 'part', 'grammar', 12, { tr: 'dali' }), V('затоа што', 'because', 'conj', 'grammar', 12, { tr: 'zatoa što' }),
    V('дојди', 'come! (ти)', 'phrase', 'grammar', 13, { tr: 'dojdi', forms: ['дојдете'] }), V('седни', 'sit down! (ти)', 'phrase', 'grammar', 13, { tr: 'sedni', forms: ['седнете'] }), V('не грижи се', 'don’t worry (ти)', 'phrase', 'emotions', 13, { tr: 'ne griži se' }), V('ајде', 'come on; let’s', 'interj', 'grammar', 13, { tr: 'ajde' }),
    V('колку е часот', 'what time is it?', 'phrase', 'time', 14, { tr: 'kolku e časot' }), V('пол', 'half', 'n', 'time', 14, { tr: 'pol' }), V('без', 'without; (with times) to', 'prep', 'time', 14, { tr: 'bez' }), V('понеделник', 'Monday', 'n', 'time', 14, { tr: 'ponedelnik' }),
  ],
  grammar: [
    G('mk-questions', 12, 'A1', 'Questions', 'Yes / no: дали at the start (Дали зборуваш македонски?) or intonation; question words: што, кој, каде, кога, зошто, како, колку; because = затоа што / бидејќи.',
      ['**Yes / no**: put **дали** at the start, or use intonation: *Дали зборуваш македонски?* (do you speak Macedonian?).', '**Question words**: *што* (what), *кој / која / кое* (who; which), *каде* (where), *кога* (when), *зошто* (why), *како* (how), *колку* (how much, how many).', 'Answer *зошто?* with **затоа што** or **бидејќи** (because).'],
      [['Каде живееш? Живеам во Скопје.', 'Kade živeeš? Živeam vo Skopje. — Where do you live? I live in Skopje.'], ['Зошто не дојде вчера? Затоа што бев болен.', 'Zošto ne dojde včera? Zatoa što bev bolen. — Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['каде', 'kade'] }, { p: 'Why? ___', a: ['зошто', 'zošto', 'zosto'] }, { p: 'because: ___ што', a: ['затоа', 'zatoa'] }, { p: 'When? ___', a: ['кога', 'koga'] }]),
    G('mk-imperative', 13, 'A2', 'Commands, “don’t” and “let’s”', 'ти: дојди!, седни!, чекај!; вие: -те (дојдете!, седнете!, чекајте!); don’t: не + imperative (не грижи се!) or немој / немојте да + present; let’s: ајде да + we-form (ајде да одиме).',
      ['**ти**: *дојди!* (come), *седни!* (sit down), *чекај!* (wait), *кажи!* (say).', '**вие** (plural and polite): add **-те**: *дојдете!, седнете!, чекајте!, кажете!*', '**Don’t**: *не* + imperative: *Не грижи се!* (don’t worry), or *немој / немојте да* + present: *Немој да заборавиш!* (don’t forget).', '**Let’s**: *ајде да* + we-form: *Ајде да одиме!* (let’s go).'],
      [['Дојди овде и седни!', 'Dojdi ovde i sedni! — Come here and sit down!'], ['Не грижи се, сè ќе биде во ред.', 'Ne griži se, sè ḱe bide vo red. — Don’t worry, everything will be fine.'], ['Ајде да одиме на кафе!', 'Ajde da odime na kafe! — Let’s go for a coffee!']],
      [{ p: 'Come! (ти): ___', a: ['дојди', 'dojdi'] }, { p: 'Sit down! (вие): ___', a: ['седнете', 'sednete'] }, { p: 'Let’s go: ___ да одиме', a: ['ајде', 'ajde'] }, { p: 'Don’t worry: не ___ се', a: ['грижи', 'griži', 'grizi'] }]),
    G('mk-time', 14, 'A1', 'Time and days', 'Колку е часот? — Часот е три; три и петнаесет (3:15), три и пол (3:30), четири без петнаесет (3:45); at = во три часот; days: понеделник …; во понеделник = on Monday.',
      ['**Колку е часот?** — *Часот е три* (it’s three).', 'Minutes: *три и десет* (3:10), *три и петнаесет* (3:15), *три и пол* (3:30), *четири без петнаесет* (3:45), *четири без десет* (3:50).', '**At** a time: *во три часот*. *наутро, попладне, навечер*.', '**Days**: *понеделник, вторник, среда, четврток, петок, сабота, недела*; *во понеделник* = on Monday.'],
      [['Колку е часот? Три и пол.', 'Kolku e časot? Tri i pol. — What time is it? Half past three.'], ['Состанокот е во понеделник во десет часот.', 'Sostanokot e vo ponedelnik vo deset časot. — The meeting is on Monday at ten o’clock.']],
      [{ p: '3:30: три и ___', a: ['пол', 'pol'] }, { p: '3:45: четири ___ петнаесет', a: ['без', 'bez'] }, { p: 'Monday: ___', a: ['понеделник', 'ponedelnik'] }],
      [{ wrong: 'три без петнаесет (meaning 3:45)', right: 'четири без петнаесет', why: 'Before the hour, name the coming hour.' }]),
  ],
  dialogues: [],
};

const ht = {
  units: [
    { n: 12, level: 'A1', title: 'Kesyon: ki kote, kilè, poukisa', goal: 'Ask and answer everyday questions.', can: ['Start yes / no questions with èske', 'Use kisa, kiyès, ki kote, kilè, poukisa, kijan, konbyen', 'Answer why with paske'] },
    { n: 13, level: 'A2', title: 'Vini! Pa enkyete w! Ann ale!', goal: 'Give instructions and suggestions.', can: ['Use the bare verb as a command, with tanpri for politeness', 'Say don’t with pa', 'Say let’s with ann / annou'] },
    { n: 14, level: 'A1', title: 'Ki lè li ye? Time and days', goal: 'Tell the time and name the days.', can: ['Say twazè, twazè ka, twazè edmi, katrè mwen ka', 'Say a twazè for “at three”', 'Name the days: lendi …'] },
  ],
  vocab: [
    V('èske', 'yes / no question marker', 'part', 'grammar', 12, {}), V('ki kote', 'where', 'phrase', 'grammar', 12, {}), V('kilè', 'when; what time', 'adv', 'grammar', 12, {}), V('poukisa', 'why', 'adv', 'grammar', 12, {}),
    V('kisa', 'what', 'pron', 'grammar', 12, {}), V('paske', 'because', 'conj', 'grammar', 12, {}),
    V('chita', 'sit', 'v', 'grammar', 13, {}), V('pa enkyete w', 'don’t worry', 'phrase', 'emotions', 13, {}), V('ann', 'let’s', 'part', 'grammar', 13, { forms: ['annou'] }),
    V('ki lè li ye', 'what time is it?', 'phrase', 'time', 14, {}), V('edmi', 'half past', 'phrase', 'time', 14, {}), V('ka', 'quarter (past)', 'n', 'time', 14, {}), V('lendi', 'Monday', 'n', 'time', 14, {}),
  ],
  grammar: [
    G('ht-questions', 12, 'A1', 'Questions', 'Yes / no: èske at the start (Èske ou pale kreyòl?) or intonation; question words: kisa (what), kiyès (who), ki kote (where), kilè (when), poukisa (why), kijan / kouman (how), konbyen (how much); because = paske.',
      ['**Yes / no**: put **èske** at the start, or use intonation: *Èske ou pale kreyòl?* (do you speak Creole?).', '**Question words** come first: *kisa* (what), *kiyès* or *kilès* (who; which), *ki kote* (where), *kilè* (when), *poukisa* (why), *kijan* or *kouman* (how), *konbyen* (how much, how many).', 'Answer *poukisa?* with **paske** (because).'],
      [['Ki kote ou rete? Mwen rete Pòtoprens.', 'Where do you live? I live in Port-au-Prince.'], ['Poukisa ou pa t vini yè? Paske mwen te malad.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___ kote', a: ['ki', 'Ki'] }, { p: 'Why? ___', a: ['poukisa', 'Poukisa'] }, { p: 'because: ___', a: ['paske'] }, { p: 'Do you speak Creole? ___ ou pale kreyòl?', a: ['èske', 'eske', 'Èske'] }]),
    G('ht-imperative', 13, 'A2', 'Commands, “don’t” and “let’s”', 'The bare verb is a command (Vini! Chita! Tann!); add tanpri or souple for politeness; don’t: pa + verb (Pa enkyete w! Pa bliye!); let’s: ann / annou + verb (Ann ale!).',
      ['The **bare verb** gives a command: *Vini!* (come), *Chita!* (sit), *Tann!* (wait). Add *tanpri* or *souple* (please).', '**Don’t**: **pa** + verb: *Pa enkyete w!* (don’t worry), *Pa bliye!* (don’t forget).', '**Let’s**: **ann** or **annou** + verb: *Ann ale!* (let’s go), *Annou manje!* (let’s eat). Before *ale*, *ann ale* is often said *ann al*.'],
      [['Vini, chita, tanpri!', 'Come in, sit down, please!'], ['Pa enkyete w, tout bagay ap byen pase.', 'Don’t worry, everything will be fine.'], ['Ann al bwè yon kafe!', 'Let’s go have a coffee!']],
      [{ p: 'Come! ___', a: ['vini', 'Vini'] }, { p: 'Don’t worry: ___ enkyete w', a: ['pa', 'Pa'] }, { p: 'Let’s go: ___ ale', a: ['ann', 'annou', 'Ann'] }]),
    G('ht-time', 14, 'A1', 'Time and days', 'Ki lè li ye? — Li twazè (3:00); twazè ka (3:15), twazè edmi (3:30), katrè mwen ka (3:45); at = a twazè; dimaten, aprèmidi, diswa; days: lendi (Monday) … dimanch.',
      ['**Ki lè li ye?** — *Li twazè* (it’s three o’clock). The hour joins *è*: *inè, dezè, twazè, katrè, senkè …*.', 'Minutes: *twazè dis* (3:10), *twazè ka* (3:15), *twazè edmi* (3:30), *katrè mwen ka* (3:45), *katrè mwen dis* (3:50).', '**At** a time: **a**: *a twazè*. Part of the day: *dimaten* (in the morning), *aprèmidi*, *diswa* (in the evening).', '**Days**: *lendi, madi, mèkredi, jedi, vandredi, samdi, dimanch*.'],
      [['Ki lè li ye? Li twazè edmi.', 'What time is it? It’s half past three.'], ['Reyinyon an se lendi a dizè dimaten.', 'The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: twazè ___', a: ['edmi'] }, { p: '3:45: katrè ___ ka', a: ['mwen'] }, { p: 'What time is it? Ki ___ li ye?', a: ['lè', 'le'] }, { p: 'Monday: ___', a: ['lendi'] }]),
  ],
  dialogues: [],
};

const yi = {
  units: [
    { n: 12, level: 'A1', title: 'פֿראַגעס: וווּ, ווען, פֿאַרוואָס', goal: 'Ask and answer everyday questions.', can: ['Ask yes / no questions by inversion or with צי', 'Use וואָס, ווער, וווּ, ווען, פֿאַרוואָס, ווי, וויפֿל', 'Answer why with ווײַל'] },
    { n: 13, level: 'A2', title: 'קום! זאָרג זיך נישט! לאָמיר גיין!', goal: 'Give instructions and suggestions.', can: ['Form du commands (קום, זעץ זיך) and ir commands (קומט, זעצט זיך)', 'Say don’t with נישט', 'Say let’s with לאָמיר'] },
    { n: 14, level: 'A1', title: 'וויפֿל איז דער זייגער? Time', goal: 'Tell the time and name the days.', can: ['Say דרײַ אַ זייגער, האַלב פֿיר, אַ פֿערטל נאָך דרײַ', 'Say אום דרײַ for “at three”', 'Name the days: מאָנטיק …'] },
  ],
  vocab: [
    V('וווּ', 'where', 'adv', 'grammar', 12, { tr: 'vu' }), V('פֿאַרוואָס', 'why', 'adv', 'grammar', 12, { tr: 'farvos' }), V('ווער', 'who', 'pron', 'grammar', 12, { tr: 'ver' }),
    V('ווײַל', 'because', 'conj', 'grammar', 12, { tr: 'vayl' }), V('צי', 'yes / no question particle; whether', 'part', 'grammar', 12, { tr: 'tsi' }),
    V('קום', 'come! (du)', 'phrase', 'grammar', 13, { tr: 'kum', forms: ['קומט'] }), V('זעץ זיך', 'sit down! (du)', 'phrase', 'grammar', 13, { tr: 'zets zikh', forms: ['זעצט זיך'] }), V('זאָרג זיך נישט', 'don’t worry (du)', 'phrase', 'emotions', 13, { tr: 'zorg zikh nisht' }), V('לאָמיר', 'let’s', 'part', 'grammar', 13, { tr: 'lomir' }),
    V('זייגער', 'clock; o’clock', 'n', 'time', 14, { tr: 'zeyger' }), V('האַלב', 'half', 'adj', 'time', 14, { tr: 'halb' }), V('פֿערטל', 'quarter', 'n', 'time', 14, { tr: 'fertl' }), V('מאָנטיק', 'Monday', 'n', 'time', 14, { tr: 'montik' }),
  ],
  grammar: [
    G('yi-questions', 12, 'A1', 'Questions', 'Yes / no: put the verb first (רעדסטו ייִדיש?) or start with צי; question words: וואָס, ווער, וווּ, ווען, פֿאַרוואָס, ווי, וויפֿל, וועלכער; because = ווײַל.',
      ['**Yes / no**: put the verb first, or start with **צי**: *רעדסטו ייִדיש?* / *צי רעדסטו ייִדיש?* (do you speak Yiddish?).', '**Question words**: *וואָס* (what), *ווער* (who), *וווּ* (where), *ווען* (when), *פֿאַרוואָס* (why), *ווי* (how), *וויפֿל* (how much, how many), *וועלכער* (which). The verb follows directly.', 'Answer *פֿאַרוואָס?* with **ווײַל** (because).'],
      [['וווּ וווינסטו? איך וווין אין ניו־יאָרק.', 'vu voynstu? ikh voyn in nyu-york. — Where do you live? I live in New York.'], ['פֿאַרוואָס ביסטו נישט געקומען נעכטן? ווײַל איך בין געווען קראַנק.', 'farvos bistu nisht gekumen nekhtn? vayl ikh bin geven krank. — Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['וווּ', 'vu'] }, { p: 'Why? ___', a: ['פֿאַרוואָס', 'farvos'] }, { p: 'because: ___', a: ['ווײַל', 'vayl'] }, { p: 'When? ___', a: ['ווען', 'ven'] }]),
    G('yi-imperative', 13, 'A2', 'Commands, “don’t” and “let’s”', 'du: the stem (קום!, זעץ זיך!, וואַרט!); ir: -ט (קומט!, זעצט זיך!, וואַרט!); don’t: נישט after the verb (זאָרג זיך נישט!); let’s: לאָמיר + infinitive (לאָמיר גיין).',
      ['**du** (familiar): the stem: *קום!* (come), *זעץ זיך!* (sit down), *וואַרט!* (wait).', '**ir** (plural and polite): add **-ט**: *קומט! זעצט זיך!* (*וואַרט* already ends in ט).', '**Don’t**: *נישט* after the verb: *זאָרג זיך נישט!* (don’t worry), *פֿאַרגעס נישט!* (don’t forget).', '**Let’s**: **לאָמיר** + infinitive: *לאָמיר גיין!* (let’s go), *לאָמיר עסן!* (let’s eat).'],
      [['קום אַרײַן און זעץ זיך!', 'kum arayn un zets zikh! — Come in and sit down!'], ['זאָרג זיך נישט, ס׳וועט זײַן גוט.', 'zorg zikh nisht, s’vet zayn gut. — Don’t worry, it will be fine.'], ['לאָמיר גיין עסן!', 'lomir geyn esn! — Let’s go and eat!']],
      [{ p: 'Come! (du): ___', a: ['קום', 'kum'] }, { p: 'Come! (ir): ___', a: ['קומט', 'kumt'] }, { p: 'Let’s go: ___ גיין', a: ['לאָמיר', 'lomir'] }]),
    G('yi-time', 14, 'A1', 'Time and days', 'וויפֿל איז דער זייגער? — דרײַ אַ זייגער; אַ פֿערטל נאָך דרײַ (3:15), האַלב פֿיר (3:30), אַ פֿערטל צו פֿיר (3:45); at = אום דרײַ; days: מאָנטיק …',
      ['**וויפֿל איז דער זייגער?** — *דרײַ אַ זייגער* (three o’clock).', 'Minutes: *אַ פֿערטל נאָך דרײַ* (3:15), **האַלב** + next hour = half past: *האַלב פֿיר* (3:30), *אַ פֿערטל צו פֿיר* (3:45).', '**At** a time: **אום**: *אום דרײַ*. *אין דער פֿרי* (in the morning), *נאָך מיטאָג* (in the afternoon), *אין אָוונט* (in the evening).', '**Days**: *זונטיק, מאָנטיק, דינסטיק, מיטוואָך, דאָנערשטיק, פֿרײַטיק, שבת*.'],
      [['וויפֿל איז דער זייגער? האַלב פֿיר.', 'vifl iz der zeyger? halb fir. — What time is it? Half past three.'], ['די זיצונג איז מאָנטיק אום צען אין דער פֿרי.', 'di zitsung iz montik um tsen in der fri. — The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: האַלב ___', a: ['פֿיר', 'fir'] }, { p: 'at three: ___ דרײַ', a: ['אום', 'um'] }, { p: 'Monday: ___', a: ['מאָנטיק', 'montik'] }],
      [{ wrong: 'האַלב דרײַ (meaning 3:30)', right: 'האַלב פֿיר', why: 'Yiddish counts the half hour towards the next hour: האַלב פֿיר is 3:30.' }]),
  ],
  dialogues: [],
};

const tpi = {
  units: [
    { n: 12, level: 'A1', title: 'Askim: we, wanem taim, bilong wanem', goal: 'Ask and answer everyday questions.', can: ['Ask yes / no questions with intonation or … o nogat?', 'Use wanem, husat, we, wanem taim, bilong wanem, olsem wanem, hamas', 'Answer why with long wanem'] },
    { n: 13, level: 'A2', title: 'Kam! No ken wari! Yumi go!', goal: 'Give instructions and suggestions.', can: ['Use the bare verb (with plis) as a command', 'Say don’t with no ken', 'Say let’s with yumi'] },
  ],
  vocab: [
    V('we', 'where', 'adv', 'grammar', 12, {}), V('husat', 'who', 'pron', 'grammar', 12, {}), V('wanem taim', 'when', 'phrase', 'grammar', 12, {}), V('bilong wanem', 'why', 'phrase', 'grammar', 12, {}),
    V('olsem wanem', 'how', 'phrase', 'grammar', 12, {}), V('long wanem', 'because', 'phrase', 'grammar', 12, {}),
    V('sindaun', 'sit down', 'v', 'grammar', 13, {}), V('no ken', 'don’t; must not', 'phrase', 'grammar', 13, {}), V('no ken wari', 'don’t worry', 'phrase', 'emotions', 13, {}), V('yumi go', 'let’s go', 'phrase', 'grammar', 13, {}),
  ],
  grammar: [
    G('tpi-questions', 12, 'A1', 'Questions', 'Yes / no: intonation, or add … o nogat? (or not?); question words: wanem (what), husat (who), we (where), wanem taim (when), bilong wanem (why), olsem wanem (how), hamas (how much); because = long wanem.',
      ['**Yes / no**: use rising intonation, or add *o nogat?* (or not?): *Yu laik kam o nogat?* (do you want to come?).', '**Question words**: *wanem* (what), *husat* (who), *we* (where), *wanem taim* (when), *bilong wanem* (why), *olsem wanem* (how), *hamas* (how much, how many). *we* usually comes at the end: *Yu stap we?*', 'Answer *bilong wanem?* with **long wanem** (because).'],
      [['Yu stap we? Mi stap long Lae.', 'Where do you live? I live in Lae.'], ['Bilong wanem yu no kam asde? Long wanem mi sik.', 'Why didn’t you come yesterday? Because I was sick.']],
      [{ p: 'Where? ___', a: ['we'] }, { p: 'Why? ___ wanem', a: ['bilong'] }, { p: 'How much? ___', a: ['hamas'] }, { p: 'Who? ___', a: ['husat'] }]),
    G('tpi-imperative', 13, 'A2', 'Commands, “don’t” and “let’s”', 'The bare verb (or yu + verb) is a command: Kam! Sindaun! Wet!; add plis; don’t: no ken + verb (No ken wari!); let’s: yumi + verb (Yumi go!).',
      ['The **bare verb**, or *yu* + verb, gives a command: *Kam!* (come), *Sindaun!* (sit down), *Wet!* (wait). Add *plis* (please).', '**Don’t**: **no ken** + verb: *No ken wari!* (don’t worry), *Yu no ken go* (you mustn’t go).', '**Let’s**: **yumi** (we, including you) + verb: *Yumi go!* (let’s go), *Yumi kaikai!* (let’s eat).'],
      [['Kam insait na sindaun, plis!', 'Come in and sit down, please!'], ['No ken wari, olgeta samting bai orait.', 'Don’t worry, everything will be all right.'], ['Yumi go kaikai!', 'Let’s go and eat!']],
      [{ p: 'Don’t worry: ___ ken wari', a: ['no', 'No'] }, { p: 'Let’s go: ___ go', a: ['yumi', 'Yumi'] }, { p: 'Sit down: ___', a: ['sindaun', 'Sindaun'] }]),
  ],
  dialogues: [],
};

const mt = {
  units: [
    { n: 11, level: 'A1', title: 'Mistoqsijiet: fejn, meta, għaliex', goal: 'Ask and answer everyday questions.', can: ['Ask yes / no questions with intonation', 'Use x’ / xiex, min, fejn, meta, għaliex, kif, kemm, liema', 'Answer why with għax'] },
    { n: 12, level: 'A2', title: 'Ejja! Tinkwetax! Ejja mmorru!', goal: 'Give instructions and suggestions.', can: ['Use ejja / ejjew, oqgħod / oqogħdu, stenna / stennew', 'Say don’t with the negative form: tinkwetax, tibżax', 'Say let’s with ejja + we-form'] },
    { n: 13, level: 'A1', title: 'X’ħin hu? Time and days', goal: 'Tell the time and name the days.', can: ['Say it-tlieta u kwart, it-tlieta u nofs, l-erbgħa nieqes kwart', 'Say fit-tlieta for “at three”', 'Say nhar ta’ Tnejn (on Monday)'] },
  ],
  vocab: [
    V('fejn', 'where', 'adv', 'grammar', 11, {}), V('meta', 'when', 'adv', 'grammar', 11, {}), V('għaliex', 'why', 'adv', 'grammar', 11, {}), V('kif', 'how', 'adv', 'grammar', 11, {}),
    V('min', 'who', 'pron', 'grammar', 11, {}), V('għax', 'because', 'conj', 'grammar', 11, {}),
    V('ejja', 'come! come on!', 'interj', 'grammar', 12, { forms: ['ejjew'] }), V('stenna', 'wait! (to one person)', 'phrase', 'grammar', 12, { forms: ['stennew'] }), V('tinkwetax', 'don’t worry', 'phrase', 'emotions', 12, {}),
    V('x’ħin hu', 'what time is it?', 'phrase', 'time', 13, {}), V('nofs', 'half', 'n', 'time', 13, {}), V('kwart', 'quarter', 'n', 'time', 13, {}), V('nieqes', 'less; (with times) to', 'adj', 'time', 13, {}), V('it-Tnejn', 'Monday', 'n', 'time', 13, {}),
  ],
  grammar: [
    G('mt-questions', 11, 'A1', 'Questions', 'Yes / no: intonation; question words: x’ / xiex (what), min (who), fejn (where), meta (when), għaliex (why), kif (how), kemm (how much), liema (which); because = għax.',
      ['**Yes / no**: use rising intonation: *Titkellem bil-Malti?* (do you speak Maltese?).', '**Question words**: *x’* / *xiex* (what), *min* (who), *fejn* (where), *meta* (when), *għaliex* (why), *kif* (how), *kemm* (how much, how many), *liema* (which).', 'Answer *għaliex?* with **għax** (because).'],
      [['Fejn togħqod? Noqgħod il-Belt.', 'Where do you live? I live in Valletta.'], ['Għaliex ma ġejtx ilbieraħ? Għax kont marid.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['fejn', 'Fejn'] }, { p: 'Why? ___', a: ['għaliex', 'ghaliex', 'Għaliex'] }, { p: 'because: ___', a: ['għax', 'ghax'] }, { p: 'When? ___', a: ['meta', 'Meta'] }]),
    G('mt-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'Singular and plural imperatives: ejja / ejjew (come), oqgħod / oqogħdu (sit, stay), stenna / stennew (wait); don’t: the negative form of the you-verb with -x: tinkwetax (don’t worry), tibżax (don’t be afraid); let’s: ejja + we-form (ejja mmorru).',
      ['**Commands** have a singular and a plural form: *ejja / ejjew* (come), *oqgħod / oqogħdu* (sit, stay), *stenna / stennew* (wait).', '**Don’t**: use the you-form of the present with **-x** (the *ma* is usually dropped): *tinkwetax!* (don’t worry), *tibżax!* (don’t be afraid); plural *tinkwetawx!*', '**Let’s**: *ejja* + the we-form: *Ejja mmorru!* (let’s go), *Ejja nieklu!* (let’s eat).'],
      [['Ejja ġewwa u oqgħod bilqiegħda!', 'Come in and sit down!'], ['Tinkwetax, kollox se jmur tajjeb.', 'Don’t worry, everything will be fine.'], ['Ejja mmorru nieħdu kafè!', 'Let’s go and have a coffee!']],
      [{ p: 'Come! (to several people): ___', a: ['ejjew', 'Ejjew'] }, { p: 'Don’t worry: ___', a: ['tinkwetax', 'Tinkwetax'] }, { p: 'Wait! (to one person): ___', a: ['stenna', 'Stenna'] }]),
    G('mt-time', 13, 'A1', 'Time and days', 'X’ħin hu? — It-tlieta; it-tlieta u kwart (3:15), it-tlieta u nofs (3:30), l-erbgħa nieqes kwart (3:45); at = fit-tlieta; days: it-Tnejn (Monday) …; nhar ta’ Tnejn = on Monday.',
      ['**X’ħin hu?** — *Is-siegħa* (1:00), *it-tnejn* (2:00), *it-tlieta* (3:00).', 'Minutes: *it-tlieta u għaxra* (3:10), *it-tlieta u kwart* (3:15), *it-tlieta u nofs* (3:30), *l-erbgħa nieqes kwart* (3:45).', '**At** a time: **f’** + article: *fit-tlieta, fl-għaxra*. *ta’ filgħodu* (in the morning), *ta’ wara nofsinhar* (in the afternoon), *ta’ filgħaxija* (in the evening).', '**Days**: *il-Ħadd* (Sunday), *it-Tnejn* (Monday), *it-Tlieta, l-Erbgħa, il-Ħamis, il-Ġimgħa, is-Sibt*; on Monday: *nhar ta’ Tnejn*.'],
      [['X’ħin hu? It-tlieta u nofs.', 'What time is it? Half past three.'], ['Il-laqgħa hija nhar ta’ Tnejn fl-għaxra ta’ filgħodu.', 'The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: it-tlieta u ___', a: ['nofs'] }, { p: '3:45: l-erbgħa ___ kwart', a: ['nieqes'] }, { p: 'at three: ___', a: ['fit-tlieta'] }]),
  ],
  dialogues: [],
};

export const EXT_EO_SQ_MK_HT_YI_TPI_MT = { eo, sq, mk, ht, yi, tpi, mt };
