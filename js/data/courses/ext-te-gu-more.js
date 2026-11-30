// Telugu and Gujarati units 11–13: questions; polite commands, “don’t” and “let’s”; time and days.
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const te = {
  units: [
    { n: 11, level: 'A1', title: 'Questions: ఎక్కడ, ఎప్పుడు, ఎందుకు', goal: 'Ask and answer everyday questions.', can: ['Add -ā for yes / no questions: మాట్లాడతారా?', 'Use ఏమిటి, ఎవరు, ఎక్కడ, ఎప్పుడు, ఎందుకు, ఎలా, ఎన్ని', 'Answer why with ఎందుకంటే'] },
    { n: 12, level: 'A2', title: 'రండి, కూర్చోండి: polite commands', goal: 'Invite, instruct and suggest with the right politeness.', can: ['Use the familiar stem (రా, కూర్చో) and the polite -ండి (రండి, కూర్చోండి)', 'Say don’t with -కు / -కండి', 'Say let’s with -దాం: వెళ్దాం'] },
    { n: 13, level: 'A1', title: 'టైం ఎంత? Time and days', goal: 'Tell the time and name the days.', can: ['Say మూడు గంటలు, మూడుంపావు, మూడున్నర, పావు తక్కువ నాలుగు', 'Say మూడు గంటలకి for “at three”', 'Name the days: సోమవారం …'] },
  ],
  vocab: [
    V('ఎక్కడ', 'where', 'adv', 'grammar', 11, { tr: 'ekkaḍa' }), V('ఎప్పుడు', 'when', 'adv', 'grammar', 11, { tr: 'eppuḍu' }), V('ఎందుకు', 'why', 'adv', 'grammar', 11, { tr: 'enduku' }),
    V('ఎలా', 'how', 'adv', 'grammar', 11, { tr: 'elā' }), V('ఎవరు', 'who', 'pron', 'grammar', 11, { tr: 'evaru' }), V('ఎందుకంటే', 'because', 'conj', 'grammar', 11, { tr: 'endukaṇṭē' }),
    V('రండి', 'please come (polite)', 'phrase', 'grammar', 12, { tr: 'raṇḍi' }), V('కూర్చోండి', 'please sit (polite)', 'phrase', 'grammar', 12, { tr: 'kūrcōṇḍi', forms: ['కూర్చో'] }), V('వెళ్ళకండి', 'please don’t go', 'phrase', 'grammar', 12, { tr: 'veḷḷakaṇḍi', forms: ['వెళ్ళకు'] }),
    V('కంగారు పడకండి', 'don’t worry; don’t panic', 'phrase', 'emotions', 12, { tr: 'kaṅgāru paḍakaṇḍi' }), V('వెళ్దాం', 'let’s go', 'phrase', 'grammar', 12, { tr: 'veḷdāṁ' }), V('పదండి', 'come on; let’s go', 'phrase', 'grammar', 12, { tr: 'padaṇḍi' }),
    V('గంట', 'hour; bell', 'n', 'time', 13, { tr: 'gaṇṭa' }), V('పావు', 'quarter', 'n', 'time', 13, { tr: 'pāvu' }), V('అర', 'half', 'n', 'time', 13, { tr: 'ara' }), V('తక్కువ', 'less', 'adj', 'time', 13, { tr: 'takkuva' }),
    V('సోమవారం', 'Monday', 'n', 'time', 13, { tr: 'sōmavāraṁ' }), V('ఉదయం', 'morning', 'n', 'time', 13, { tr: 'udayaṁ' }),
  ],
  grammar: [
    { id: 'te-questions', u: 11, level: 'A1', title: 'Questions', summary: 'Yes / no: add -ā to the last word (మాట్లాడతారా?); question words stand where the answer would be: ఏమిటి / ఏం, ఎవరు, ఎక్కడ, ఎప్పుడు, ఎందుకు, ఎలా, ఎన్ని, ఏ; because = ఎందుకంటే …',
      body: ['**Yes / no**: add **-ā** to the last word, usually the verb: *మీరు తెలుగు మాట్లాడతారా?* (do you speak Telugu?), *ఇది మీ పుస్తకమా?* (is this your book?).', '**Question words** stand where the answer would be: *మీరు ఎక్కడ ఉంటారు?* (where do you live?). Others: *ఏమిటి / ఏం* (what), *ఎవరు* (who), *ఎప్పుడు* (when), *ఎందుకు* (why), *ఎలా* (how), *ఎన్ని* (how many), *ఏ* (which).', 'Answer *ఎందుకు?* with **ఎందుకంటే …** (because …).'],
      examples: [['మీరు ఎక్కడ ఉంటారు? నేను హైదరాబాద్‌లో ఉంటాను.', 'mīru ekkaḍa uṇṭāru? nēnu haidarābādlō uṇṭānu. — Where do you live? I live in Hyderabad.'], ['నిన్న ఎందుకు రాలేదు? ఎందుకంటే నాకు జ్వరం వచ్చింది.', 'ninna enduku rālēdu? endukaṇṭē nāku jvaraṁ vaccindi. — Why didn’t you come yesterday? Because I had a fever.']],
      mistakes: [{ wrong: 'మీరు తెలుగు మాట్లాడతారు? (as a question in writing)', right: 'మీరు తెలుగు మాట్లాడతారా?', why: 'Yes / no questions add -ā to the last word.' }],
      drills: [{ p: 'Where? ___', a: ['ఎక్కడ', 'ekkaḍa', 'ekkada'] }, { p: 'Why? ___', a: ['ఎందుకు', 'enduku'] }, { p: 'because: ___', a: ['ఎందుకంటే', 'endukaṇṭē', 'endukante'] }, { p: 'When? ___', a: ['ఎప్పుడు', 'eppuḍu', 'eppudu'] }] },
    { id: 'te-imperative', u: 12, level: 'A2', title: 'Commands, “don’t” and “let’s”', summary: 'Familiar: the stem (రా, వెళ్ళు, కూర్చో, చెప్పు); polite / plural: -ండి (రండి, వెళ్ళండి, కూర్చోండి, చెప్పండి); don’t: -కు (familiar), -కండి (polite): వెళ్ళకండి, కంగారు పడకండి; let’s: -దాం (వెళ్దాం, తిందాం).',
      body: ['**Familiar** (to friends, children): the stem: *రా* (come), *వెళ్ళు* (go), *కూర్చో* (sit), *చెప్పు* (tell).', '**Polite or plural**: **-ండి**: *రండి, వెళ్ళండి, కూర్చోండి, చెప్పండి*. Use it with *మీరు* and with anyone older.', '**Don’t**: **-కు** (familiar), **-కండి** (polite): *వెళ్ళకు, వెళ్ళకండి*; *కంగారు పడకండి* (don’t worry), *బాధపడకండి* (don’t be sad).', '**Let’s**: **-దాం**: *వెళ్దాం* (let’s go), *తిందాం* (let’s eat); often after *పదండి* (come on).'],
      examples: [['రండి, కూర్చోండి!', 'raṇḍi, kūrcōṇḍi! — Please come in and sit down!'], ['కంగారు పడకండి, అంతా బాగానే ఉంటుంది.', 'kaṅgāru paḍakaṇḍi, antā bāgānē uṇṭundi. — Don’t worry, everything will be fine.'], ['పదండి, సినిమాకి వెళ్దాం!', 'padaṇḍi, sinimāki veḷdāṁ! — Come on, let’s go to the cinema!']],
      mistakes: [{ wrong: 'మీరు రా', right: 'మీరు రండి', why: 'With మీరు, use the polite -ండి form.' }],
      drills: [{ p: 'Come (polite): ___', a: ['రండి', 'raṇḍi', 'randi'] }, { p: 'Sit (polite): ___', a: ['కూర్చోండి', 'kūrcōṇḍi', 'kurchondi'] }, { p: 'Let’s go: ___', a: ['వెళ్దాం', 'veḷdāṁ', 'veldam'] }, { p: 'Don’t go (polite): ___', a: ['వెళ్ళకండి', 'veḷḷakaṇḍi', 'vellakandi'] }] },
    { id: 'te-time', u: 13, level: 'A1', title: 'Time and days', summary: 'టైం ఎంత? / ఎన్ని గంటలు అయింది? — మూడు గంటలు; మూడుంపావు (3:15), మూడున్నర (3:30), పావు తక్కువ నాలుగు (3:45); at = మూడు గంటలకి; ఉదయం, మధ్యాహ్నం, సాయంత్రం, రాత్రి; days: సోమవారం (Monday) …',
      body: ['**టైం ఎంత?** or **ఎన్ని గంటలు అయింది?** — *మూడు గంటలు* (three o’clock).', 'Quarters: *మూడుంపావు* (3:15), *మూడున్నర* (3:30), *పావు తక్కువ నాలుగు* (3:45, a quarter less than four).', '**At** a time: *… గంటలకి*: *మూడు గంటలకి*. Part of the day first: *ఉదయం పది గంటలకి* (10 a.m.), *సాయంత్రం ఆరు గంటలకి* (6 p.m.).', '**Days**: *సోమవారం, మంగళవారం, బుధవారం, గురువారం, శుక్రవారం, శనివారం, ఆదివారం*.'],
      examples: [['టైం ఎంత? మూడున్నర.', 'ṭaiṁ enta? mūḍunnara. — What time is it? Half past three.'], ['మీటింగ్ సోమవారం ఉదయం పది గంటలకి.', 'mīṭiṅg sōmavāraṁ udayaṁ padi gaṇṭalaki. — The meeting is on Monday at ten in the morning.']],
      mistakes: [{ wrong: 'పావు తక్కువ మూడు (meaning 3:45)', right: 'పావు తక్కువ నాలుగు', why: 'Before the hour, name the coming hour.' }],
      drills: [{ p: '3:30: ___', a: ['మూడున్నర', 'mūḍunnara', 'moodunnara', 'mudunnara'] }, { p: 'at three: మూడు ___', a: ['గంటలకి', 'గంటలకు', 'gaṇṭalaki', 'gantalaki'] }, { p: 'Monday: ___', a: ['సోమవారం', 'sōmavāraṁ', 'somavaram'] }] },
  ],
  dialogues: [],
};

const gu = {
  units: [
    { n: 11, level: 'A1', title: 'Questions: ક્યાં, ક્યારે, કેમ', goal: 'Ask and answer everyday questions.', can: ['Ask yes / no questions with intonation or શું', 'Use શું, કોણ, ક્યાં, ક્યારે, કેમ, કેવી રીતે, કેટલું, કયું', 'Answer why with કારણ કે'] },
    { n: 12, level: 'A2', title: 'આવો, બેસો: commands', goal: 'Invite, instruct and suggest with the right politeness.', can: ['Use તું forms (આવ, બેસ) and તમે forms (આવો, બેસો)', 'Say don’t with ન: ચિંતા ન કરો', 'Say let’s with ચાલો … -ઈએ'] },
    { n: 13, level: 'A1', title: 'કેટલા વાગ્યા? Time and days', goal: 'Tell the time and name the days.', can: ['Say ત્રણ વાગ્યા, સવા ત્રણ, સાડા ત્રણ, પોણા ચાર', 'Use દોઢ (1:30) and અઢી (2:30)', 'Say ત્રણ વાગ્યે and સોમવારે'] },
  ],
  vocab: [
    V('ક્યાં', 'where', 'adv', 'grammar', 11, { tr: 'kyāṁ' }), V('ક્યારે', 'when', 'adv', 'grammar', 11, { tr: 'kyāre' }), V('કેમ', 'why; how', 'adv', 'grammar', 11, { tr: 'kem' }),
    V('કોણ', 'who', 'pron', 'grammar', 11, { tr: 'koṇ' }), V('કેવી રીતે', 'how (in what way)', 'phrase', 'grammar', 11, { tr: 'kevī rīte' }), V('કારણ કે', 'because', 'conj', 'grammar', 11, { tr: 'kāraṇ ke' }),
    V('આવો', 'come (તમે); welcome', 'phrase', 'grammar', 12, { tr: 'āvo', forms: ['આવ'] }), V('બેસો', 'sit (તમે)', 'phrase', 'grammar', 12, { tr: 'beso', forms: ['બેસ'] }), V('ચિંતા ન કરો', 'don’t worry', 'phrase', 'emotions', 12, { tr: 'cintā na karo' }),
    V('ચાલો', 'come on; let’s go', 'phrase', 'grammar', 12, { tr: 'cālo' }), V('જઈએ', 'let’s go (we-form)', 'phrase', 'grammar', 12, { tr: 'jaīe' }),
    V('વાગ્યા', 'o’clock (it has struck)', 'v', 'time', 13, { tr: 'vāgyā' }), V('વાગ્યે', 'at … o’clock', 'adv', 'time', 13, { tr: 'vāgye' }), V('સવા', 'a quarter past (+ hour)', 'adj', 'time', 13, { tr: 'savā' }),
    V('સાડા', 'half past (+ hour)', 'adj', 'time', 13, { tr: 'sāḍā' }), V('પોણા', 'a quarter to (+ hour)', 'adj', 'time', 13, { tr: 'poṇā' }), V('અઢી', 'two and a half; 2:30', 'num', 'time', 13, { tr: 'aḍhī' }), V('સોમવાર', 'Monday', 'n', 'time', 13, { tr: 'somvār' }),
  ],
  grammar: [
    { id: 'gu-questions', u: 11, level: 'A1', title: 'Questions', summary: 'Yes / no: intonation, or શું at the start (શું તમે ગુજરાતી બોલો છો?); question words before the verb: શું, કોણ, ક્યાં, ક્યારે, કેમ, કેવી રીતે, કેટલું, કયું; because = કારણ કે.',
      body: ['**Yes / no**: rising intonation, or **શું** at the start: *શું તમે ગુજરાતી બોલો છો?* (do you speak Gujarati?).', '**Question words** usually go just before the verb: *તમે ક્યાં રહો છો?* (where do you live?). Others: *શું* (what), *કોણ* (who), *ક્યારે* (when), *કેમ* (why; how), *કેવી રીતે* (how, in what way), *કેટલું* (how much), *કયું* (which).', 'Answer *કેમ?* with **કારણ કે** (because).'],
      examples: [['તમે ક્યાં રહો છો? હું અમદાવાદમાં રહું છું.', 'tame kyāṁ raho cho? huṁ amdāvādmāṁ rahuṁ chuṁ. — Where do you live? I live in Ahmedabad.'], ['તમે કાલે કેમ ન આવ્યા? કારણ કે હું બીમાર હતો.', 'tame kāle kem na āvyā? kāraṇ ke huṁ bīmār hato. — Why didn’t you come yesterday? Because I was ill.']],
      drills: [{ p: 'Where? ___', a: ['ક્યાં', 'kyāṁ', 'kyan', 'kya'] }, { p: 'When? ___', a: ['ક્યારે', 'kyāre', 'kyare'] }, { p: 'because: ___ કે', a: ['કારણ', 'kāraṇ', 'karan'] }, { p: 'Who? ___', a: ['કોણ', 'koṇ', 'kon'] }] },
    { id: 'gu-imperative', u: 12, level: 'A2', title: 'Commands, “don’t” and “let’s”', summary: 'તું: the stem (આવ, બેસ, જા); તમે: -ો (આવો, બેસો, જાઓ); extra polite: -જો (બેસજો); don’t: ન / નહીં (ન જાઓ, ચિંતા ન કરો); let’s: ચાલો + we-form in -ઈએ (ચાલો, જઈએ).',
      body: ['**તું** (familiar): the stem: *આવ* (come), *બેસ* (sit), *જા* (go).', '**તમે** (polite and plural): **-ો**: *આવો, બેસો, જાઓ*. Extra polite, often for later: **-જો**: *બેસજો, આવજો* (the everyday goodbye, “do come again”).', '**Don’t**: **ન** before the verb: *ન જાઓ* (don’t go), *ચિંતા ન કરો* (don’t worry).', '**Let’s**: *ચાલો* (come on) + the we-form in **-ઈએ**: *ચાલો, જઈએ* (let’s go), *ચાલો, ખાઈએ* (let’s eat).'],
      examples: [['આવો, બેસો!', 'āvo, beso! — Come in, sit down!'], ['ચિંતા ન કરો, બધું સારું થશે.', 'cintā na karo, badhuṁ sāruṁ thaśe. — Don’t worry, everything will be fine.'], ['ચાલો, ચા પીવા જઈએ!', 'cālo, cā pīvā jaīe! — Come on, let’s go and have tea!']],
      mistakes: [{ wrong: 'તમે બેસ', right: 'તમે બેસો', why: 'તમે takes the -ો form.' }],
      drills: [{ p: 'Sit (તમે): ___', a: ['બેસો', 'beso'] }, { p: 'Come (તમે): ___', a: ['આવો', 'āvo', 'aavo', 'avo'] }, { p: 'Don’t worry: ચિંતા ___ કરો', a: ['ન', 'na', 'નહીં'] }, { p: 'Let’s go: ચાલો, ___', a: ['જઈએ', 'jaīe', 'jaie'] }] },
    { id: 'gu-time', u: 13, level: 'A1', title: 'Time and days', summary: 'કેટલા વાગ્યા? — ત્રણ વાગ્યા; સવા ત્રણ (3:15), સાડા ત્રણ (3:30), પોણા ચાર (3:45); દોઢ (1:30), અઢી (2:30); at = ત્રણ વાગ્યે; days take -એ: સોમવારે (on Monday).',
      body: ['**કેટલા વાગ્યા?** — *ત્રણ વાગ્યા* (it’s three; lit. three have struck).', 'Quarters: **સવા** + hour = a quarter past (*સવા ત્રણ*); **સાડા** + hour = half past (*સાડા ત્રણ*); **પોણા** + next hour = a quarter to (*પોણા ચાર*). 1:30 and 2:30 are *દોઢ* and *અઢી*.', '**At** a time: *… વાગ્યે*: *ત્રણ વાગ્યે*. Part of the day first: *સવારે આઠ વાગ્યે, સાંજે છ વાગ્યે*.', '**Days**: *સોમવાર, મંગળવાર, બુધવાર, ગુરુવાર, શુક્રવાર, શનિવાર, રવિવાર*; *સોમવારે* = on Monday.'],
      examples: [['કેટલા વાગ્યા? સાડા ત્રણ વાગ્યા.', 'keṭlā vāgyā? sāḍā traṇ vāgyā. — What time is it? It’s half past three.'], ['મીટિંગ સોમવારે સવારે દસ વાગ્યે છે.', 'mīṭiṅg somvāre savāre das vāgye che. — The meeting is on Monday at ten in the morning.'], ['ટ્રેન અઢી વાગ્યે ઊપડશે.', 'ṭren aḍhī vāgye ūpaḍśe. — The train leaves at half past two.']],
      mistakes: [{ wrong: 'સાડા બે (meaning 2:30)', right: 'અઢી', why: '2:30 has its own word, અઢી (and 1:30 is દોઢ).' }],
      drills: [{ p: '3:30: ___ ત્રણ', a: ['સાડા', 'sāḍā', 'sada'] }, { p: '3:15: ___ ત્રણ', a: ['સવા', 'savā', 'sava'] }, { p: '3:45: ___ ચાર', a: ['પોણા', 'poṇā', 'pona'] }, { p: '2:30: ___', a: ['અઢી', 'aḍhī', 'adhi'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A2', title: 'A guest', lines: [['A', 'આવો, આવો! બેસો.', 'āvo, āvo! beso. — Come in, come in! Sit down.'], ['B', 'આભાર.', 'ābhār. — Thank you.'], ['A', 'ચા પીશો?', 'cā pīśo? — Will you have some tea?']],
      qs: [{ q: 'What does A offer?', a: ['tea', 'some tea', 'cā', 'cha'] }] },
  ],
};

export const EXT_TE_GU_MORE = { te, gu };
