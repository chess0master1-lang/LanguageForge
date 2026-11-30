// Punjabi, Marathi and Nepali units 12–13: the imperative (with politeness levels, “don’t” and “let’s”); questions.
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const pa = {
  units: [
    { n: 12, level: 'A2', title: 'Commands: ਬੈਠੋ ਜੀ, ਫ਼ਿਕਰ ਨਾ ਕਰੋ', goal: 'Invite, instruct and suggest with the right politeness.', can: ['Use ਤੂੰ forms (ਬੈਠ, ਆ) and ਤੁਸੀਂ forms (ਬੈਠੋ, ਆਓ), adding ਜੀ', 'Say don’t with ਨਾ', 'Say let’s with ਚੱਲੋ and -ੀਏ'] },
    { n: 13, level: 'A1', title: 'Questions: ਕਿੱਥੇ, ਕਦੋਂ, ਕਿਉਂ', goal: 'Ask and answer everyday questions.', can: ['Start yes / no questions with ਕੀ', 'Use ਕੌਣ, ਕੀ, ਕਿੱਥੇ, ਕਦੋਂ, ਕਿਉਂ, ਕਿਵੇਂ, ਕਿਹੜਾ', 'Answer why with ਕਿਉਂਕਿ'] },
  ],
  vocab: [
    V('ਬੈਠੋ', 'please sit (ਤੁਸੀਂ)', 'phrase', 'grammar', 12, { tr: 'baiṭho', forms: ['ਬੈਠ'] }), V('ਆਓ', 'come; welcome (ਤੁਸੀਂ)', 'phrase', 'grammar', 12, { tr: 'āo', forms: ['ਆ'] }),
    V('ਨਾ', 'don’t (before a command)', 'adv', 'grammar', 12, { tr: 'nā' }), V('ਫ਼ਿਕਰ ਨਾ ਕਰੋ', 'don’t worry', 'phrase', 'emotions', 12, { tr: 'fikar nā karo' }), V('ਚੱਲੋ', 'let’s go; come on', 'phrase', 'grammar', 12, { tr: 'challo' }),
    V('ਕਿੱਥੇ', 'where', 'adv', 'grammar', 13, { tr: 'kitthe' }), V('ਕਦੋਂ', 'when', 'adv', 'grammar', 13, { tr: 'kadõ' }), V('ਕਿਉਂ', 'why', 'adv', 'grammar', 13, { tr: 'kiũ' }),
    V('ਕਿਵੇਂ', 'how', 'adv', 'grammar', 13, { tr: 'kivẽ' }), V('ਕੌਣ', 'who', 'pron', 'grammar', 13, { tr: 'kauṇ' }), V('ਕਿਉਂਕਿ', 'because', 'conj', 'grammar', 13, { tr: 'kiũki' }),
  ],
  grammar: [
    { id: 'pa-imperative', u: 12, level: 'A2', title: 'The imperative', summary: 'ਤੂੰ: the stem (ਕਰ, ਬੈਠ, ਆ); ਤੁਸੀਂ: -ੋ (ਕਰੋ, ਬੈਠੋ, ਆਓ), made warmer with ਜੀ; don’t: ਨਾ + verb (ਨਾ ਜਾਓ, ਫ਼ਿਕਰ ਨਾ ਕਰੋ); let’s: ਚੱਲੋ, or the -ੀਏ form (ਚੱਲੀਏ, ਕਰੀਏ).',
      body: ['**ਤੂੰ** (very familiar): the bare stem: *ਕਰ, ਬੈਠ, ਆ, ਜਾ*.', '**ਤੁਸੀਂ** (polite and plural): **-ੋ**: *ਕਰੋ, ਬੈਠੋ, ਆਓ, ਜਾਓ*. Add **ਜੀ** for warmth and respect: *ਆਓ ਜੀ, ਬੈਠੋ ਜੀ*.', '**Don’t**: **ਨਾ** before the verb: *ਨਾ ਜਾਓ* (don’t go), *ਫ਼ਿਕਰ ਨਾ ਕਰੋ* (don’t worry).', '**Let’s**: *ਚੱਲੋ* (come on, let’s go), or the we-form in **-ੀਏ**: *ਚੱਲੀਏ, ਕਰੀਏ* (let’s go, let’s do it).'],
      examples: [['ਆਓ ਜੀ, ਬੈਠੋ!', 'āo jī, baiṭho! — Please come in, sit down!'], ['ਫ਼ਿਕਰ ਨਾ ਕਰੋ, ਸਭ ਠੀਕ ਹੋ ਜਾਵੇਗਾ।', 'fikar nā karo, sabh ṭhīk ho jāvegā. — Don’t worry, everything will be fine.'], ['ਚੱਲੋ, ਚਾਹ ਪੀਣ ਚੱਲੀਏ!', 'challo, chāh pīṇ challīe! — Come on, let’s go and have tea!']],
      mistakes: [{ wrong: 'ਤੁਸੀਂ ਬੈਠ', right: 'ਤੁਸੀਂ ਬੈਠੋ', why: 'ਤੁਸੀਂ takes the -ੋ form.' }],
      drills: [{ p: 'Sit! (ਤੁਸੀਂ): ___', a: ['ਬੈਠੋ', 'baiṭho', 'baitho'] }, { p: 'Come! (ਤੁਸੀਂ): ___', a: ['ਆਓ', 'āo', 'aao', 'ao'] }, { p: 'Don’t worry: ਫ਼ਿਕਰ ___ ਕਰੋ', a: ['ਨਾ', 'nā', 'na'] }, { p: 'Let’s go / come on: ___', a: ['ਚੱਲੋ', 'challo', 'chalo'] }] },
    { id: 'pa-questions', u: 13, level: 'A1', title: 'Questions', summary: 'Yes / no: ਕੀ at the start (ਕੀ ਤੁਸੀਂ ਪੰਜਾਬੀ ਬੋਲਦੇ ਹੋ?); question words stay where the answer would be: ਕੌਣ, ਕੀ, ਕਿੱਥੇ, ਕਦੋਂ, ਕਿਉਂ, ਕਿਵੇਂ, ਕਿੰਨਾ, ਕਿਹੜਾ; because = ਕਿਉਂਕਿ.',
      body: ['**Yes / no**: put **ਕੀ** at the start (or rely on intonation): *ਕੀ ਤੁਸੀਂ ਪੰਜਾਬੀ ਬੋਲਦੇ ਹੋ?* (do you speak Punjabi?).', '**Question words** stand where the answer would be, usually before the verb: *ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ?* (where do you live?). Others: *ਕੌਣ* (who), *ਕੀ* (what), *ਕਦੋਂ* (when), *ਕਿਉਂ* (why), *ਕਿਵੇਂ* (how), *ਕਿੰਨਾ* (how much), *ਕਿਹੜਾ* (which).', 'Answer *ਕਿਉਂ?* with **ਕਿਉਂਕਿ** (because).'],
      examples: [['ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ? ਮੈਂ ਅੰਮ੍ਰਿਤਸਰ ਰਹਿੰਦਾ ਹਾਂ।', 'tusī̃ kitthe rahinde ho? maĩ amritsar rahindā hā̃. — Where do you live? I live in Amritsar.'], ['ਤੂੰ ਕੱਲ੍ਹ ਕਿਉਂ ਨਹੀਂ ਆਇਆ? ਕਿਉਂਕਿ ਮੈਂ ਬਿਮਾਰ ਸੀ।', 'tū̃ kallh kiũ nahī̃ āiā? kiũki maĩ bimār sī. — Why didn’t you come yesterday? Because I was ill.']],
      drills: [{ p: 'Where? ___', a: ['ਕਿੱਥੇ', 'kitthe', 'kithe'] }, { p: 'Why? ___', a: ['ਕਿਉਂ', 'kiũ', 'kyon', 'kiun'] }, { p: 'because: ___', a: ['ਕਿਉਂਕਿ', 'kiũki', 'kyonki', 'kiunki'] }, { p: 'Who? ___', a: ['ਕੌਣ', 'kauṇ', 'kaun'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A2', title: 'A guest', lines: [['A', 'ਆਓ ਜੀ, ਜੀ ਆਇਆਂ ਨੂੰ! ਬੈਠੋ।', 'āo jī, jī āiā̃ nū̃! baiṭho. — Come in, welcome! Sit down.'], ['B', 'ਧੰਨਵਾਦ ਜੀ।', 'dhannavād jī. — Thank you.'], ['A', 'ਚਾਹ ਪੀਓਗੇ?', 'chāh pīoge? — Will you have some tea?']],
      qs: [{ q: 'What does A offer?', a: ['tea', 'some tea', 'chāh', 'chah'] }] },
  ],
};

const mr = {
  units: [
    { n: 12, level: 'A2', title: 'Commands: या, बसा; काळजी करू नका', goal: 'Invite, instruct and suggest with the right politeness.', can: ['Use तू forms (ये, बस) and तुम्ही forms (या, बसा)', 'Say don’t with -ऊ नको / -ऊ नका', 'Say let’s with -ऊया and चला'] },
    { n: 13, level: 'A1', title: 'Questions: कुठे, कधी, का', goal: 'Ask and answer everyday questions.', can: ['Ask yes / no questions with का at the end', 'Use कोण, काय, कुठे, कधी, का, कसा, कोणता', 'Answer why with कारण'] },
  ],
  vocab: [
    V('बसा', 'please sit (तुम्ही)', 'phrase', 'grammar', 12, { tr: 'basā', forms: ['बस'] }), V('या', 'come (तुम्ही); welcome', 'phrase', 'grammar', 12, { tr: 'yā', forms: ['ये'] }),
    V('नका', 'don’t (तुम्ही, after -ऊ)', 'v', 'grammar', 12, { tr: 'nakā', forms: ['नको'] }), V('काळजी करू नका', 'don’t worry', 'phrase', 'emotions', 12, { tr: 'kāḷjī karū nakā' }), V('चला', 'let’s go; come on', 'phrase', 'grammar', 12, { tr: 'chalā' }),
    V('कुठे', 'where', 'adv', 'grammar', 13, { tr: 'kuṭhe' }), V('कधी', 'when', 'adv', 'grammar', 13, { tr: 'kadhī' }), V('का', 'why; (at the end) yes / no question', 'adv', 'grammar', 13, { tr: 'kā' }),
    V('कसा', 'how (m)', 'adv', 'grammar', 13, { tr: 'kasā', forms: ['कशी', 'कसे'] }), V('कोण', 'who', 'pron', 'grammar', 13, { tr: 'koṇ' }), V('कारण', 'because; reason', 'conj', 'grammar', 13, { tr: 'kāraṇ' }),
  ],
  grammar: [
    { id: 'mr-imperative', u: 12, level: 'A2', title: 'The imperative', summary: 'तू: the stem (कर, बस, ये, जा); तुम्ही: -आ (करा, बसा, या); don’t: verb + ऊ + नको (तू) / नका (तुम्ही): करू नका; let’s: -ऊया (जाऊया), or चला.',
      body: ['**तू** (familiar): the bare stem: *कर, बस, जा*; irregular *ये* (come).', '**तुम्ही** (polite and plural): **-आ**: *करा, बसा, जा*; irregular *या* (come): *या, बसा!* (come in, sit down).', '**Don’t**: the verb in **-ऊ** + **नको** (तू) or **नका** (तुम्ही): *जाऊ नको, करू नका, काळजी करू नका* (don’t worry).', '**Let’s**: **-ऊया**: *जाऊया, करूया*; or *चला* (come on): *चला, जाऊया!*'],
      examples: [['या, बसा!', 'yā, basā! — Come in, sit down!'], ['काळजी करू नका, सगळं ठीक होईल.', 'kāḷjī karū nakā, sagaḷa ṭhīk hoīl. — Don’t worry, everything will be fine.'], ['चला, चहा प्यायला जाऊया!', 'chalā, chahā pyāylā jāūyā! — Come on, let’s go and have tea!']],
      mistakes: [{ wrong: 'काळजी नका करू', right: 'काळजी करू नका', why: 'नका follows the -ऊ form of the verb.' }],
      drills: [{ p: 'Sit! (तुम्ही): ___', a: ['बसा', 'basā', 'basa'] }, { p: 'Come! (तुम्ही): ___', a: ['या', 'yā', 'ya'] }, { p: 'Don’t worry (तुम्ही): काळजी करू ___', a: ['नका', 'nakā', 'naka'] }, { p: 'Let’s go: ___', a: ['जाऊया', 'jāūyā', 'jauya', 'चला', 'chalā', 'chala'] }] },
    { id: 'mr-questions', u: 13, level: 'A1', title: 'Questions', summary: 'Yes / no: का at the end (तुम्हाला चहा हवा का?); question words before the verb: कोण, काय, कुठे, कधी / केव्हा, का, कसा, किती, कोणता; because = कारण.',
      body: ['**Yes / no**: add **का** at the end (or use intonation): *तुम्हाला चहा हवा का?* (would you like tea?).', '**Question words** go before the verb: *तुम्ही कुठे राहता?* (where do you live?). Others: *कोण* (who), *काय* (what), *कधी / केव्हा* (when), *का* (why), *कसा / कशी / कसे* (how), *किती* (how much), *कोणता* (which).', 'Answer *का?* with **कारण** (because).'],
      examples: [['तुम्ही कुठे राहता? मी पुण्यात राहतो.', 'tumhī kuṭhe rāhtā? mī puṇyāt rāhto. — Where do you live? I live in Pune.'], ['तू काल का आला नाहीस? कारण मी आजारी होतो.', 'tū kāl kā ālā nāhīs? kāraṇ mī ājārī hoto. — Why didn’t you come yesterday? Because I was ill.']],
      drills: [{ p: 'Where? ___', a: ['कुठे', 'kuṭhe', 'kuthe'] }, { p: 'because: ___', a: ['कारण', 'kāraṇ', 'karan'] }, { p: 'Who? ___', a: ['कोण', 'koṇ', 'kon'] }, { p: 'When? ___', a: ['कधी', 'kadhī', 'kadhi', 'केव्हा', 'kevhā'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A2', title: 'A guest', lines: [['A', 'या, या! बसा ना.', 'yā, yā! basā nā. — Come in, come in! Do sit down.'], ['B', 'धन्यवाद.', 'dhanyavād. — Thank you.'], ['A', 'चहा घेणार का?', 'chahā gheṇār kā? — Will you have some tea?']],
      qs: [{ q: 'What does A offer?', a: ['tea', 'some tea', 'chahā', 'chaha'] }] },
  ],
};

const ne = {
  units: [
    { n: 12, level: 'A2', title: 'Commands: बस्नुहोस्, चिन्ता नगर्नुहोस्', goal: 'Invite, instruct and suggest with the right politeness.', can: ['Use तिमी forms (बस, आऊ) and तपाईं forms (बस्नुहोस्, आउनुहोस्)', 'Say don’t with न-: नगर, नजानुहोस्', 'Say let’s with -औं: जाऔं'] },
    { n: 13, level: 'A1', title: 'Questions: कहाँ, कहिले, किन', goal: 'Ask and answer everyday questions.', can: ['Use को, के, कहाँ, कहिले, किन, कसरी, कुन', 'Ask yes / no questions with intonation', 'Answer why with किनभने'] },
  ],
  vocab: [
    V('बस्नुहोस्', 'please sit (तपाईं)', 'phrase', 'grammar', 12, { tr: 'basnuhos', forms: ['बस'] }), V('आउनुहोस्', 'please come (तपाईं)', 'phrase', 'grammar', 12, { tr: 'āunuhos', forms: ['आऊ'] }),
    V('चिन्ता नगर्नुहोस्', 'don’t worry (तपाईं)', 'phrase', 'emotions', 12, { tr: 'chintā nagarnuhos', forms: ['चिन्ता नगर'] }), V('जाऔं', 'let’s go', 'phrase', 'grammar', 12, { tr: 'jāaũ' }),
    V('कहाँ', 'where', 'adv', 'grammar', 13, { tr: 'kahā̃' }), V('कहिले', 'when', 'adv', 'grammar', 13, { tr: 'kahile' }), V('किन', 'why', 'adv', 'grammar', 13, { tr: 'kina' }),
    V('कसरी', 'how', 'adv', 'grammar', 13, { tr: 'kasarī' }), V('कुन', 'which', 'det', 'grammar', 13, { tr: 'kun' }), V('किनभने', 'because', 'conj', 'grammar', 13, { tr: 'kinabhane' }),
  ],
  grammar: [
    { id: 'ne-imperative', u: 12, level: 'A2', title: 'The imperative', summary: 'तिमी: गर, बस, आऊ, जाऊ; तपाईं: infinitive stem + -नुहोस् (गर्नुहोस्, बस्नुहोस्, आउनुहोस्); don’t: न- (नगर, नजाऊ, नगर्नुहोस्); let’s: -औं (जाऔं, गरौं).',
      body: ['**तिमी** (familiar): *गर* (do), *बस* (sit), *आऊ* (come), *जाऊ* (go).', '**तपाईं** (polite): **-नुहोस्**: *गर्नुहोस्, बस्नुहोस्, आउनुहोस्, जानुहोस्*. This is the safe choice with strangers and elders.', '**Don’t**: prefix **न-**: *नगर, नजाऊ*; polite *नगर्नुहोस्, नजानुहोस्*: *चिन्ता नगर्नुहोस्* (don’t worry).', '**Let’s**: **-औं**: *जाऔं* (let’s go), *गरौं* (let’s do it); often after *हिँड* (come on).'],
      examples: [['आउनुहोस्, बस्नुहोस्!', 'āunuhos, basnuhos! — Please come in and sit down!'], ['चिन्ता नगर्नुहोस्, सबै ठीक हुन्छ।', 'chintā nagarnuhos, sabai ṭhīk huncha. — Don’t worry, everything will be fine.'], ['हिँड, चिया खान जाऔं!', 'hĩḍa, chiyā khāna jāaũ! — Come on, let’s go and have tea!']],
      drills: [{ p: 'Please sit (तपाईं): ___', a: ['बस्नुहोस्', 'basnuhos'] }, { p: 'Come (तिमी): ___', a: ['आऊ', 'āu', 'aau', 'au'] }, { p: 'Don’t worry (तपाईं): चिन्ता ___', a: ['नगर्नुहोस्', 'nagarnuhos'] }, { p: 'Let’s go: ___', a: ['जाऔं', 'jāaũ', 'jaau', 'jaaun', 'jaaum'] }] },
    { id: 'ne-questions', u: 13, level: 'A1', title: 'Questions', summary: 'Question words go before the verb: तपाईं कहाँ बस्नुहुन्छ?; को, के, कहाँ, कहिले, किन, कसरी, कति, कुन; yes / no by intonation; because = किनभने.',
      body: ['**Question words** usually go just before the verb: *तपाईं कहाँ बस्नुहुन्छ?* (where do you live?). Others: *को* (who), *के* (what), *कहिले* (when), *किन* (why), *कसरी* (how), *कति* (how much), *कुन* (which).', '**Yes / no** questions use rising intonation: *तपाईंलाई चिया चाहिन्छ?* (would you like tea?).', 'Answer *किन?* with **किनभने** (because).'],
      examples: [['तपाईं कहाँ बस्नुहुन्छ? म काठमाडौंमा बस्छु।', 'tapāī kahā̃ basnuhuncha? ma kāṭhmāḍaũmā baschu. — Where do you live? I live in Kathmandu.'], ['हिजो किन आएनौ? किनभने म बिरामी थिएँ।', 'hijo kina āenau? kinabhane ma birāmī thiẽ. — Why didn’t you come yesterday? Because I was ill.']],
      drills: [{ p: 'Where? ___', a: ['कहाँ', 'kahā̃', 'kahan', 'kaha'] }, { p: 'Why? ___', a: ['किन', 'kina'] }, { p: 'because: ___', a: ['किनभने', 'kinabhane'] }, { p: 'When? ___', a: ['कहिले', 'kahile'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A2', title: 'A guest', lines: [['A', 'नमस्ते! भित्र आउनुहोस्, बस्नुहोस्।', 'namaste! bhitra āunuhos, basnuhos. — Hello! Please come in and sit down.'], ['B', 'धन्यवाद।', 'dhanyabād. — Thank you.'], ['A', 'चिया खानुहुन्छ?', 'chiyā khānuhuncha? — Will you have some tea?']],
      qs: [{ q: 'What does A offer?', a: ['tea', 'some tea', 'chiyā', 'chiya'] }] },
  ],
};

export const EXT_PA_MR_NE_MORE = { pa, mr, ne };
