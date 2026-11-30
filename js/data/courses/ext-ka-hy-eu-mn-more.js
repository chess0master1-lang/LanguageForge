// Georgian, Armenian, Basque and Mongolian units 11–12: commands, “don’t” and “let’s”; questions and “because”.
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const ka = {
  units: [
    { n: 11, level: 'A2', title: 'Commands: მოდი!, ნუ წუხარ!', goal: 'Give instructions and suggest doing things together.', can: ['Use მოდი, წადი, დაჯექი and their plural / polite -თ forms', 'Say don’t with ნუ', 'Say let’s: მოდი, წავიდეთ!'] },
    { n: 12, level: 'A1', title: 'Questions: სად, როდის, რატომ', goal: 'Ask and answer everyday questions.', can: ['Use ვინ, რა, სად, როდის, რატომ, როგორ, რომელი', 'Ask for agreement with ხომ', 'Answer why with იმიტომ, რომ'] },
  ],
  vocab: [
    V('მოდი', 'come! (one person); come on', 'phrase', 'grammar', 11, { tr: 'modi', forms: ['მოდით'] }), V('წადი', 'go! (one person)', 'phrase', 'grammar', 11, { tr: 'ts\'adi', forms: ['წადით'] }),
    V('დაჯექი', 'sit down! (one person)', 'phrase', 'grammar', 11, { tr: 'dajeki', forms: ['დაჯექით'] }), V('ნუ', 'don’t (+ present)', 'adv', 'grammar', 11, { tr: 'nu' }),
    V('წავიდეთ', 'let’s go', 'phrase', 'grammar', 11, { tr: 'ts\'avidet' }), V('გთხოვთ', 'please (formal)', 'phrase', 'essentials', 11, { tr: 'gtkhovt' }),
    V('სად', 'where', 'adv', 'grammar', 12, { tr: 'sad' }), V('როდის', 'when', 'adv', 'grammar', 12, { tr: 'rodis' }), V('რატომ', 'why', 'adv', 'grammar', 12, { tr: 'rat\'om' }),
    V('როგორ', 'how', 'adv', 'grammar', 12, { tr: 'rogor' }), V('ვინ', 'who', 'pron', 'grammar', 12, { tr: 'vin' }), V('რომელი', 'which', 'det', 'grammar', 12, { tr: 'romeli' }),
    V('იმიტომ, რომ', 'because', 'conj', 'grammar', 12, { tr: 'imit\'om, rom' }), V('ხომ', 'right? isn’t it? (tag)', 'part', 'grammar', 12, { tr: 'khom' }),
  ],
  grammar: [
    { id: 'ka-imperative', u: 11, level: 'A2', title: 'Commands, “don’t” and “let’s”', summary: 'Commands use the aorist 2nd person: დაწერე! (write), მოდი! (come), წადი! (go), დაჯექი! (sit); add -თ for several people or politeness: მოდით!; don’t: ნუ + present (ნუ წუხარ!); let’s: 1st person plural optative (წავიდეთ!), often after მოდი.',
      body: ['Georgian commands use the **aorist** 2nd person form: *დაწერე!* (write!), *მოიცადე!* (wait!). Very common irregulars: *მოდი!* (come), *წადი!* (go), *დაჯექი!* (sit down).', 'Add **-თ** for several people or to be polite: *მოდით! წადით! დაჯექით!* Add *გთხოვთ* (please).', '**Don’t**: **ნუ** + the present: *ნუ წუხარ!* (don’t worry), *ნუ გეშინია!* (don’t be afraid). (*არ* + optative also works: *არ წახვიდე!*)', '**Let’s**: the 1st person plural optative: *წავიდეთ!* (let’s go), *ვჭამოთ!* (let’s eat), often introduced by *მოდი*: *მოდი, წავიდეთ!*'],
      examples: [['მოდი აქ და დაჯექი!', 'Modi ak da dajeki! — Come here and sit down!'], ['ნუ წუხარ, ყველაფერი კარგად იქნება.', 'Nu ts\'ukhar, q\'velaperi k\'argad ikneba. — Don’t worry, everything will be fine.'], ['მოდი, კინოში წავიდეთ!', 'Modi, k\'inoshi ts\'avidet! — Come on, let’s go to the cinema!']],
      drills: [{ p: 'Come! (one person): ___', a: ['მოდი', 'modi'] }, { p: 'Come! (several / polite): ___', a: ['მოდით', 'modit'] }, { p: 'Don’t worry: ___ წუხარ', a: ['ნუ', 'nu'] }, { p: 'Let’s go: ___', a: ['წავიდეთ', 'ts\'avidet', 'tsavidet'] }] },
    { id: 'ka-questions', u: 12, level: 'A1', title: 'Questions', summary: 'Question words come first, right before the verb: სად ცხოვრობ? (where do you live?); ვინ, რა, სად, როდის, რატომ, როგორ, რამდენი, რომელი; yes / no by intonation; ხომ asks for agreement; because = იმიტომ, რომ.',
      body: ['**Question words** usually stand directly before the verb: *სად ცხოვრობ?* (where do you live?), *როდის მოხვალ?* (when will you come?). Others: *ვინ* (who), *რა* (what), *რატომ* (why), *როგორ* (how), *რამდენი* (how many), *რომელი* (which).', '**Yes / no** questions use intonation alone: *ყავა გინდა?* (do you want coffee?).', '**ხომ** asks for agreement: *ხომ მოხვალ?* (you’ll come, won’t you?).', 'Answer *რატომ?* with **იმიტომ, რომ …** (because …).'],
      examples: [['სად ცხოვრობ? თბილისში ვცხოვრობ.', 'Sad tskhovrob? Tbilisshi vtskhovrob. — Where do you live? I live in Tbilisi.'], ['რატომ არ მოხვედი? იმიტომ, რომ ავად ვიყავი.', 'Rat\'om ar mokhvedi? Imit\'om, rom avad viq\'avi. — Why didn’t you come? Because I was ill.']],
      drills: [{ p: 'Where? ___', a: ['სად', 'sad'] }, { p: 'Why? ___', a: ['რატომ', 'rat\'om', 'ratom'] }, { p: 'because: ___, რომ', a: ['იმიტომ', 'imit\'om', 'imitom'] }, { p: 'When? ___', a: ['როდის', 'rodis'] }] },
  ],
  dialogues: [
    { u: 11, level: 'A2', title: 'A guest', lines: [['A', 'მობრძანდით! დაჯექით, გთხოვთ.', 'Mobrdzandit! Dajekit, gtkhovt. — Welcome, come in! Please sit down.'], ['B', 'დიდი მადლობა.', 'Didi madloba. — Thank you very much.'], ['A', 'ყავა გნებავთ თუ ჩაი?', 'Q\'ava gnebavt tu chai? — Would you like coffee or tea?']],
      qs: [{ q: 'What does A offer?', a: ['coffee or tea', 'coffee', 'tea', 'coffee and tea'] }] },
  ],
};

const hy = {
  units: [
    { n: 11, level: 'A2', title: 'Commands: արի՛, մի՛ անհանգստացիր', goal: 'Give instructions and suggest doing things together.', can: ['Form գրի՛ր, կարդա՛ and the plural / polite գրե՛ք, կարդացե՛ք', 'Use արի՛ / եկե՛ք (come) and գնա՛ (go)', 'Say don’t with մի՛ and let’s with եկ … գնանք'] },
    { n: 12, level: 'A1', title: 'Questions: որտե՞ղ, ե՞րբ, ինչո՞ւ', goal: 'Ask and answer everyday questions.', can: ['Use ո՞վ, ի՞նչ, որտե՞ղ, ե՞րբ, ինչո՞ւ, ինչպե՞ս, ո՞ր', 'Place the question mark ՞ on the stressed vowel', 'Answer why with որովհետև'] },
  ],
  vocab: [
    V('արի', 'come! (դու)', 'phrase', 'grammar', 11, { tr: 'ari', forms: ['եկեք'] }), V('գնա', 'go! (դու)', 'phrase', 'grammar', 11, { tr: 'gna', forms: ['գնացեք'] }),
    V('նստիր', 'sit down! (դու)', 'phrase', 'grammar', 11, { tr: 'nstir', forms: ['նստեք'] }), V('մի', 'don’t (before a command)', 'adv', 'grammar', 11, { tr: 'mi' }),
    V('խնդրում եմ', 'please; you’re welcome', 'phrase', 'essentials', 11, { tr: 'khndrum em' }),
    V('որտեղ', 'where', 'adv', 'grammar', 12, { tr: 'vortegh' }), V('երբ', 'when', 'adv', 'grammar', 12, { tr: 'yerb' }), V('ինչու', 'why', 'adv', 'grammar', 12, { tr: 'inchu' }),
    V('ինչպես', 'how', 'adv', 'grammar', 12, { tr: 'inchpes' }), V('ով', 'who', 'pron', 'grammar', 12, { tr: 'ov' }), V('որովհետև', 'because', 'conj', 'grammar', 12, { tr: 'vorovhetev' }),
  ],
  grammar: [
    { id: 'hy-imperative', u: 11, level: 'A2', title: 'Commands, “don’t” and “let’s”', summary: 'դու: -ել verbs → -իր (գրի՛ր, խոսի՛ր), -ալ verbs → -ա (կարդա՛); դուք: -եք / -ացեք (գրե՛ք, կարդացե՛ք); irregular արի՛ / եկե՛ք (come), գնա՛ (go); don’t: մի՛ (մի՛ խոսիր); let’s: (եկ) + 1st plural subjunctive (Եկ գնանք).',
      body: ['**դու**: verbs in *-ել* take **-իր**: *գրել → գրի՛ր* (write), *խոսել → խոսի՛ր*, *նստել → նստի՛ր* (sit); verbs in *-ալ* take **-ա**: *կարդալ → կարդա՛* (read). The mark ՛ shows command stress.', '**դուք** (plural and polite): **-եք** / **-ացեք**: *գրե՛ք, խոսե՛ք, նստե՛ք, կարդացե՛ք*. Irregular: *արի՛ / եկե՛ք* (come), *գնա՛ / գնացե՛ք* (go). Add *խնդրում եմ* (please).', '**Don’t**: **մի՛** before the verb: *Մի՛ խոսիր* (don’t talk), *Մի՛ անհանգստացիր* (don’t worry).', '**Let’s**: the 1st person plural subjunctive, often after *եկ / եկեք*: *Եկ գնանք* (let’s go), *Գնանք!*'],
      examples: [['Արի՛ այստեղ և նստի՛ր։', 'Ari aystegh yev nstir. — Come here and sit down!'], ['Մի՛ անհանգստացիր, ամեն ինչ լավ կլինի։', 'Mi anhangstatsir, amen inch lav klini. — Don’t worry, everything will be fine.'], ['Եկ կինո գնանք։', 'Yek kino gnank. — Let’s go to the cinema.']],
      drills: [{ p: 'Come! (դու): ___', a: ['արի', 'արի՛', 'ari'] }, { p: 'Come! (դուք): ___', a: ['եկեք', 'եկե՛ք', 'ekek', 'yekek'] }, { p: 'Don’t worry: ___ անհանգստացիր', a: ['մի', 'մի՛', 'mi'] }, { p: 'Read! (դու): ___', a: ['կարդա', 'կարդա՛', 'karda'] }] },
    { id: 'hy-questions', u: 12, level: 'A1', title: 'Questions', summary: 'Question words: ո՞վ, ի՞նչ, որտե՞ղ, ե՞րբ, ինչո՞ւ, ինչպե՞ս, քանի՞, ո՞ր; the question mark ՞ sits on the stressed vowel of the questioned word; the auxiliary follows the question word: Որտե՞ղ ես ապրում; because = որովհետև.',
      body: ['**Question words**: *ո՞վ* (who), *ի՞նչ* (what), *որտե՞ղ* (where), *ե՞րբ* (when), *ինչո՞ւ* (why), *ինչպե՞ս* (how), *քանի՞* (how many), *ո՞ր* (which).', 'Armenian writes the question mark **՞** over the stressed vowel of the word being asked about, not at the end: *Որտե՞ղ ես ապրում* (where do you live?).', 'The auxiliary (*եմ, ես, է …*) comes right after the question word: *Ե՞րբ ես գալու* (when are you coming?).', 'Answer *ինչո՞ւ* with **որովհետև** (because).'],
      examples: [['Որտե՞ղ ես ապրում։ Երևանում եմ ապրում։', 'Vortegh es aprum? Yerevanum em aprum. — Where do you live? I live in Yerevan.'], ['Ինչո՞ւ չեկար։ Որովհետև հիվանդ էի։', 'Inchu chekar? Vorovhetev hivand ei. — Why didn’t you come? Because I was ill.']],
      drills: [{ p: 'Where? ___', a: ['որտեղ', 'որտե՞ղ', 'vortegh'] }, { p: 'Why? ___', a: ['ինչու', 'ինչո՞ւ', 'inchu'] }, { p: 'because: ___', a: ['որովհետև', 'vorovhetev'] }, { p: 'When? ___', a: ['երբ', 'ե՞րբ', 'yerb'] }] },
  ],
  dialogues: [
    { u: 11, level: 'A2', title: 'A guest', lines: [['A', 'Բարի գալուստ։ Նստե՛ք, խնդրում եմ։', 'Bari galust. Nstek, khndrum em. — Welcome. Please sit down.'], ['B', 'Շնորհակալություն։', 'Shnorhakalutyun. — Thank you.'], ['A', 'Սուրճ կխմե՞ք։', 'Surch kkhmek? — Will you have some coffee?']],
      qs: [{ q: 'What does A offer?', a: ['coffee', 'some coffee', 'surch'] }] },
  ],
};

const eu = {
  units: [
    { n: 11, level: 'A2', title: 'Commands: eseri!, ez kezkatu!, goazen!', goal: 'Give instructions and suggest doing things together.', can: ['Use the participle as a command: Eseri! Itxaron! Sartu!', 'Say don’t with ez: Ez kezkatu!', 'Say let’s with goazen and -gun forms: egin dezagun'] },
    { n: 12, level: 'A1', title: 'Questions: non, noiz, zergatik', goal: 'Ask and answer everyday questions.', can: ['Use nor, zer, non, noiz, zergatik, nola, zein', 'Put the question word right before the verb', 'Answer why with -lako'] },
  ],
  vocab: [
    V('eseri', 'sit (down)', 'v', 'grammar', 11, {}), V('itxaron', 'wait', 'v', 'grammar', 11, {}), V('sartu', 'come in; go in', 'v', 'grammar', 11, {}),
    V('goazen', 'let’s go', 'phrase', 'grammar', 11, {}), V('ez kezkatu', 'don’t worry', 'phrase', 'emotions', 11, {}),
    V('non', 'where', 'adv', 'grammar', 12, {}), V('noiz', 'when', 'adv', 'grammar', 12, {}), V('zergatik', 'why', 'adv', 'grammar', 12, {}),
    V('nola', 'how', 'adv', 'grammar', 12, {}), V('nor', 'who', 'pron', 'grammar', 12, {}), V('zer', 'what', 'pron', 'grammar', 12, {}), V('zein', 'which', 'det', 'grammar', 12, {}),
  ],
  grammar: [
    { id: 'eu-imperative', u: 11, level: 'A2', title: 'Commands, “don’t” and “let’s”', summary: 'Everyday commands use the bare participle: Eseri! Itxaron! Etorri hona!; a few verbs have synthetic forms (zatoz = come, zoaz = go); fuller polite forms add the auxiliary (eseri zaitez); don’t: ez + participle (ez kezkatu!); let’s: goazen!, egin dezagun.',
      body: ['The simplest command is the **participle** on its own: *Eseri!* (sit), *Itxaron!* (wait), *Sartu!* (come in), *Etorri hona!* (come here). Add *mesedez* (please).', 'Fuller forms add an imperative auxiliary: *Eseri zaitez* (sit down), *Ekarri ezazu* (bring it). A few verbs have their own forms: *Zatoz!* (come), *Zoaz!* (go).', '**Don’t**: **ez** + participle: *Ez kezkatu!* (don’t worry), *Ez ahaztu!* (don’t forget).', '**Let’s**: *Goazen!* (let’s go); with other verbs, *-gun* auxiliary forms: *Egin dezagun!* (let’s do it).'],
      examples: [['Sartu eta eseri, mesedez!', 'Come in and sit down, please!'], ['Ez kezkatu, dena ondo aterako da.', 'Don’t worry, everything will turn out fine.'], ['Goazen zinemara!', 'Let’s go to the cinema!']],
      drills: [{ p: 'Let’s go: ___', a: ['goazen', 'Goazen'] }, { p: 'Don’t worry: ___ kezkatu', a: ['ez', 'Ez'] }, { p: 'Sit down! ___', a: ['eseri', 'Eseri'] }] },
    { id: 'eu-questions', u: 12, level: 'A1', title: 'Questions', summary: 'Question words come right before the verb: Non bizi zara?; nor, zer, non, noiz, zergatik, nola, zein, zenbat; yes / no by intonation (the particle al adds emphasis: Etorriko al zara?); because = verb + -lako.',
      body: ['**Question words** stand directly before the verb: *Non bizi zara?* (where do you live?), *Noiz etorriko zara?* (when will you come?). Others: *nor* (who), *zer* (what), *zergatik* (why), *nola* (how), *zein* (which), *zenbat* (how much / many).', '**Yes / no** questions use intonation; the particle *al* before the verb is common in writing: *Etorriko al zara?* (will you come?).', 'Answer *zergatik?* with the verb + **-lako** (because): *Gaixorik nengoelako* (because I was ill).'],
      examples: [['Non bizi zara? Bilbon bizi naiz.', 'Where do you live? I live in Bilbao.'], ['Zergatik ez zara etorri? Gaixorik nengoelako.', 'Why didn’t you come? Because I was ill.']],
      drills: [{ p: 'Where do you live? ___ bizi zara?', a: ['non', 'Non'] }, { p: 'Why? ___', a: ['zergatik', 'Zergatik'] }, { p: 'When will you come? ___ etorriko zara?', a: ['noiz', 'Noiz'] }] },
  ],
  dialogues: [
    { u: 11, level: 'A2', title: 'Weekend plans', lines: [['A', 'Zer egingo duzu larunbatean?', 'What will you do on Saturday?'], ['B', 'Ezer ez. Zergatik?', 'Nothing. Why?'], ['A', 'Goazen hondartzara!', 'Let’s go to the beach!']],
      qs: [{ q: 'Where does A suggest going?', a: ['the beach', 'beach', 'to the beach'] }] },
  ],
};

const mn = {
  units: [
    { n: 11, level: 'A2', title: 'Commands: ир!, битгий санаа зов!, явъя!', goal: 'Give instructions and suggest doing things together.', can: ['Use the stem as a command: Ир! Суу! Яв!', 'Be polite with -аарай / -ээрэй and … уу', 'Say don’t with битгий and let’s with -ъя / -ье'] },
    { n: 12, level: 'A1', title: 'Questions: хаана, хэзээ, яагаад', goal: 'Ask and answer everyday questions.', can: ['Use the particles уу / үү and вэ / бэ', 'Use хэн, юу, хаана, хэзээ, яагаад, яаж, аль', 'Answer why with учир нь'] },
  ],
  vocab: [
    V('ир', 'come!', 'phrase', 'grammar', 11, { tr: 'ir' }), V('суу', 'sit!', 'phrase', 'grammar', 11, { tr: 'suu' }), V('явъя', 'let’s go', 'phrase', 'grammar', 11, { tr: 'yavya' }),
    V('битгий', 'don’t', 'adv', 'grammar', 11, { tr: 'bitgii' }), V('хүлээгээрэй', 'please wait', 'phrase', 'grammar', 11, { tr: 'khüleegeerei' }),
    V('хаана', 'where', 'adv', 'grammar', 12, { tr: 'khaana' }), V('хэзээ', 'when', 'adv', 'grammar', 12, { tr: 'khezee' }), V('яагаад', 'why', 'adv', 'grammar', 12, { tr: 'yaagaad' }),
    V('яаж', 'how', 'adv', 'grammar', 12, { tr: 'yaaj' }), V('хэн', 'who', 'pron', 'grammar', 12, { tr: 'khen' }), V('юу', 'what', 'pron', 'grammar', 12, { tr: 'yuu' }), V('учир нь', 'because', 'conj', 'grammar', 12, { tr: 'uchir ni' }),
  ],
  grammar: [
    { id: 'mn-imperative', u: 11, level: 'A2', title: 'Commands, “don’t” and “let’s”', summary: 'The bare stem is a direct command (Ир! Суу!); -аарай / -ээрэй / -оорой is a softer request (Хүлээгээрэй); -на уу is polite (Сууна уу); don’t: битгий + stem (Битгий санаа зов!); let’s: -ъя / -ье / -ья (явъя, хийе).',
      body: ['The bare **stem** is a direct command: *Ир!* (come), *Суу!* (sit), *Яв!* (go). Friendly *Нааш ир* (come here).', 'Softer requests add **-аарай / -ээрэй / -оорой** (with vowel harmony): *Хүлээгээрэй* (please wait), *Ирээрэй* (do come). Very polite: the future in **-на** + *уу*: *Сууна уу* (please sit down).', '**Don’t**: **битгий** + the stem: *Битгий санаа зов!* (don’t worry), *Битгий яв!* (don’t go).', '**Let’s**: **-ъя / -ье / -ья**: *Явъя!* (let’s go), *Хийе!* (let’s do it).'],
      examples: [['Нааш ир, суу!', 'Naash ir, suu! — Come here, sit down!'], ['Битгий санаа зов, бүх юм сайхан болно.', 'Bitgii sanaa zov, bükh yum saikhan bolno. — Don’t worry, everything will be fine.'], ['Кино үзэхээр явъя!', 'Kino üzekheer yavya! — Let’s go and see a film!']],
      drills: [{ p: 'Let’s go: ___', a: ['явъя', 'yavya'] }, { p: 'Don’t worry: ___ санаа зов', a: ['битгий', 'bitgii'] }, { p: 'Come! ___', a: ['ир', 'ir'] }] },
    { id: 'mn-questions', u: 12, level: 'A1', title: 'Questions', summary: 'Yes / no: уу / үү (юу / юү after a long vowel or diphthong) at the end: Та оюутан уу?; with a question word end with вэ / бэ: Та хаана амьдардаг вэ?; хэн, юу, хаана, хэзээ, яагаад, яаж, хэд, аль; because = учир нь.',
      body: ['**Yes / no**: end the sentence with **уу / үү** (vowel harmony; *юу / юү* after a long vowel or diphthong): *Та оюутан уу?* (are you a student?), *Цай уух уу?* (will you have tea?).', 'With a **question word**, end with **вэ / бэ** instead: *Таны нэр хэн бэ?* (what is your name?), *Та хаана амьдардаг вэ?* (where do you live?).', 'Question words: *хэн* (who), *юу* (what), *хаана* (where), *хэзээ* (when), *яагаад* (why), *яаж* (how), *хэд* (how many), *аль* (which).', 'Answer *яагаад?* with **учир нь** (because).'],
      examples: [['Та хаана амьдардаг вэ? Би Улаанбаатарт амьдардаг.', 'Ta khaana amidardag ve? Bi Ulaanbaatart amidardag. — Where do you live? I live in Ulaanbaatar.'], ['Яагаад ирээгүй вэ? Учир нь өвдсөн байсан.', 'Yaagaad ireegüi ve? Uchir ni övdsön baisan. — Why didn’t you come? Because I was ill.']],
      drills: [{ p: 'Where? ___', a: ['хаана', 'khaana'] }, { p: 'Why? ___', a: ['яагаад', 'yaagaad'] }, { p: 'Are you a student? Та оюутан ___?', a: ['уу', 'uu'] }, { p: 'When? ___', a: ['хэзээ', 'khezee'] }] },
  ],
  dialogues: [
    { u: 11, level: 'A2', title: 'A guest', lines: [['A', 'Сайн байна уу! Орж ирээд сууна уу.', 'Sain baina uu! Orj ireed suuna uu. — Hello! Please come in and sit down.'], ['B', 'Баярлалаа.', 'Bayarlalaa. — Thank you.'], ['A', 'Цай уух уу?', 'Tsai uukh uu? — Will you have some tea?']],
      qs: [{ q: 'What does A offer?', a: ['tea', 'some tea', 'цай', 'tsai'] }] },
  ],
};

export const EXT_KA_HY_EU_MN_MORE = { ka, hy, eu, mn };
