// Questions, commands and time (units 11–13) for Luxembourgish, West Frisian, Bhojpuri, Malayalam, Kannada and Turkmen.
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const G = (id, u, level, title, summary, body, examples, drills, mistakes) => ({ id, u, level, title, summary, body, examples, drills, ...(mistakes ? { mistakes } : {}) });
const U3 = (q, c, t) => [
  { n: 11, level: 'A1', title: q[0], goal: 'Ask and answer everyday questions.', can: q[1] },
  { n: 12, level: 'A2', title: c[0], goal: 'Invite, instruct and suggest.', can: c[1] },
  { n: 13, level: 'A1', title: t[0], goal: 'Tell the time and name the days.', can: t[1] },
];

const lb = {
  units: U3(['Froen: wou, wéini, firwat', ['Ask yes / no questions by putting the verb first', 'Use wat, wien, wou, wéini, firwat, wéi, wéi vill', 'Answer why with well (verb at the end)']],
    ['Komm! Kommt eran! Loosst eis goen!', ['Use du forms (Komm! Sëtz dech!) and dir forms (Kommt! Sëtzt Iech!)', 'Say don’t with net or keng', 'Say let’s with loosst eis']],
    ['Wéi spéit ass et? Time and days', ['Say Véierel no dräi, hallwer véier, Véierel vir véier', 'Say um dräi Auer', 'Say e Méindeg (on Monday)']]),
  vocab: [
    V('wou', 'where', 'adv', 'grammar', 11, {}), V('wéini', 'when', 'adv', 'grammar', 11, {}), V('firwat', 'why', 'adv', 'grammar', 11, {}), V('wien', 'who', 'pron', 'grammar', 11, {}), V('wéi vill', 'how much; how many', 'phrase', 'grammar', 11, {}), V('well', 'because (verb at the end)', 'conj', 'grammar', 11, {}),
    V('komm', 'come! (du)', 'phrase', 'grammar', 12, { forms: ['kommt'] }), V('sëtz dech', 'sit down! (du)', 'phrase', 'grammar', 12, { forms: ['sëtzt Iech'] }), V('maach der keng Suergen', 'don’t worry (du)', 'phrase', 'emotions', 12, {}), V('loosst eis', 'let’s', 'phrase', 'grammar', 12, {}),
    V('wéi spéit', 'what time; how late', 'phrase', 'time', 13, {}), V('hallwer', 'half (towards the next hour)', 'adj', 'time', 13, {}), V('Véierel', 'quarter', 'n', 'time', 13, {}), V('Méindeg', 'Monday', 'n', 'time', 13, {}),
  ],
  grammar: [
    G('lb-questions', 11, 'A1', 'Questions', 'Yes / no: the verb comes first (Schwätz du Lëtzebuergesch?); question words: wat, wien, wou, wéini, firwat, wéi, wéi vill, wéi eng; because = well, which sends the verb to the end.',
      ['**Yes / no**: put the verb first: *Schwätz du Lëtzebuergesch?* (do you speak Luxembourgish?).', '**Question words** come first, then the verb: *wat* (what), *wien* (who), *wou* (where), *wéini* (when), *firwat* (why), *wéi* (how), *wéi vill* (how much, how many), *wéi eng* (which).', 'Answer *firwat?* with **well** (because); the verb goes to the end: *well ech krank war*.'],
      [['Wou wunns du? Ech wunnen zu Esch.', 'Where do you live? I live in Esch.'], ['Firwat bass du gëschter net komm? Well ech krank war.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['wou', 'Wou'] }, { p: 'Why? ___', a: ['firwat', 'Firwat'] }, { p: 'When? ___', a: ['wéini', 'weini', 'Wéini'] }, { p: 'because: ___', a: ['well'] }]),
    G('lb-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'du: the stem (Komm! Sëtz dech! Waart!); dir (plural and polite): -t (Kommt! Sëtzt Iech!); don’t: net / keng (Vergiess net! Maach der keng Suergen!); let’s: loosst eis + infinitive (Loosst eis goen!).',
      ['**du**: the stem: *Komm!* (come), *Sëtz dech!* (sit down), *Waart!* (wait).', '**dir** (plural and polite): add **-t**: *Kommt! Sëtzt Iech!* — *Kommt eran!* (come in).', '**Don’t**: *net* or *keng*: *Vergiess net!* (don’t forget), *Maach der keng Suergen!* (don’t worry).', '**Let’s**: *Loosst eis* + infinitive: *Loosst eis goen!* (let’s go).'],
      [['Kommt eran a sëtzt Iech!', 'Come in and sit down! (polite)'], ['Maach der keng Suergen, alles gëtt gutt.', 'Don’t worry, everything will be fine.'], ['Loosst eis e Kaffi drénke goen!', 'Let’s go and have a coffee!']],
      [{ p: 'Come! (du): ___', a: ['komm', 'Komm'] }, { p: 'Come! (dir): ___', a: ['kommt', 'Kommt'] }, { p: 'Let’s go: ___ eis goen', a: ['loosst', 'Loosst'] }]),
    G('lb-time', 13, 'A1', 'Time and days', 'Wéi spéit ass et? — Et ass dräi Auer; Véierel no dräi (3:15), hallwer véier (3:30), Véierel vir véier (3:45); at = um dräi Auer; days: Méindeg …; e Méindeg = on Monday.',
      ['**Wéi spéit ass et?** — *Et ass dräi Auer.*', 'Quarters: *Véierel no dräi* (3:15), *Véierel vir véier* (3:45). **hallwer** counts towards the next hour: *hallwer véier* = 3:30.', '**At** a time: *um dräi Auer*. *moies, mëttes, owes*.', '**Days**: *Méindeg, Dënschdeg, Mëttwoch, Donneschdeg, Freideg, Samschdeg, Sonndeg*; *e Méindeg* = on Monday.'],
      [['Wéi spéit ass et? Et ass hallwer véier.', 'What time is it? It’s half past three.'], ['D’Reunioun ass e Méindeg um zéng Auer.', 'The meeting is on Monday at ten o’clock.']],
      [{ p: '3:30: hallwer ___', a: ['véier', 'veier'] }, { p: 'at three: ___ dräi Auer', a: ['um'] }, { p: 'Monday: ___', a: ['Méindeg', 'meindeg'] }],
      [{ wrong: 'hallwer dräi (meaning 3:30)', right: 'hallwer véier', why: 'The half hour is counted towards the next hour.' }]),
  ],
  dialogues: [],
};

const fy = {
  units: U3(['Fragen: wêr, wannear, wêrom', ['Ask yes / no questions by putting the verb first', 'Use wat, wa, wêr, wannear, wêrom, hoe, hoefolle', 'Answer why with omdat or want']],
    ['Kom! Lit ús gean!', ['Use the bare verb as a command', 'Say don’t worry: meitsje dy gjin soargen', 'Say let’s with lit ús']],
    ['Hoe let is it? Time and days', ['Say kertier oer trijen, healwei fjouweren, kertier foar fjouweren', 'Say om trije oere', 'Say op moandei']]),
  vocab: [
    V('wêr', 'where', 'adv', 'grammar', 11, {}), V('wannear', 'when', 'adv', 'grammar', 11, {}), V('wêrom', 'why', 'adv', 'grammar', 11, {}), V('wa', 'who', 'pron', 'grammar', 11, {}), V('omdat', 'because (verb at the end)', 'conj', 'grammar', 11, {}),
    V('kom', 'come!', 'phrase', 'grammar', 12, {}), V('wachtsje', 'to wait; wait!', 'v', 'grammar', 12, {}), V('meitsje dy gjin soargen', 'don’t worry', 'phrase', 'emotions', 12, {}), V('lit ús', 'let’s', 'phrase', 'grammar', 12, {}),
    V('hoe let', 'what time', 'phrase', 'time', 13, {}), V('healwei', 'half (towards the next hour)', 'adv', 'time', 13, {}), V('kertier', 'quarter', 'n', 'time', 13, {}), V('moandei', 'Monday', 'n', 'time', 13, {}),
  ],
  grammar: [
    G('fy-questions', 11, 'A1', 'Questions', 'Yes / no: the verb comes first (Praatsto Frysk?); question words: wat, wa, wêr, wannear, wêrom, hoe, hoefolle, hokker; because = omdat (verb at the end) or want (normal order).',
      ['**Yes / no**: put the verb first: *Praatsto Frysk?* (do you speak Frisian?).', '**Question words**: *wat* (what), *wa* (who), *wêr* (where), *wannear* (when), *wêrom* (why), *hoe* (how), *hoefolle* (how much, how many), *hokker* (which).', 'Answer *wêrom?* with **omdat** (verb at the end) or **want** (normal order): *omdat ik siik wie*.'],
      [['Wêr wennesto? Ik wenje yn Ljouwert.', 'Where do you live? I live in Leeuwarden.'], ['Wêrom bisto juster net kommen? Omdat ik siik wie.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['wêr', 'wer', 'Wêr'] }, { p: 'Why? ___', a: ['wêrom', 'werom', 'Wêrom'] }, { p: 'When? ___', a: ['wannear', 'Wannear'] }, { p: 'because (verb at the end): ___', a: ['omdat'] }]),
    G('fy-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'The verb stem is a command (Kom! Sit! Wachtsje!); add asjebleaft for politeness; don’t worry = meitsje dy gjin soargen; let’s = lit ús + infinitive (Lit ús gean!).',
      ['The **verb stem** is a command: *Kom!* (come), *Wachtsje!* (wait); *Gean sitten!* (sit down). Add *asjebleaft* (please).', '**Don’t**: *net* or *gjin*: *Ferjit it net!* (don’t forget), *Meitsje dy gjin soargen!* (don’t worry).', '**Let’s**: *Lit ús* + infinitive: *Lit ús gean!* (let’s go).'],
      [['Kom deryn en gean sitten!', 'Come in and sit down!'], ['Meitsje dy gjin soargen, it komt wol goed.', 'Don’t worry, it’ll be fine.'], ['Lit ús in bakje kofje drinke gean!', 'Let’s go and have a cup of coffee!']],
      [{ p: 'Come! ___', a: ['kom', 'Kom'] }, { p: 'Let’s go: ___ ús gean', a: ['lit', 'Lit'] }, { p: 'Don’t worry: meitsje dy ___ soargen', a: ['gjin'] }]),
    G('fy-time', 13, 'A1', 'Time and days', 'Hoe let is it? — It is trije oere; kertier oer trijen (3:15), healwei fjouweren (3:30), kertier foar fjouweren (3:45); at = om trije oere; days: moandei …; op moandei = on Monday.',
      ['**Hoe let is it?** — *It is trije oere.*', 'Quarters: *kertier oer trijen* (3:15), *kertier foar fjouweren* (3:45). **healwei** counts towards the next hour: *healwei fjouweren* = 3:30.', '**At** a time: *om trije oere*.', '**Days**: *moandei, tiisdei, woansdei, tongersdei, freed, sneon, snein*; *op moandei* = on Monday.'],
      [['Hoe let is it? It is healwei fjouweren.', 'What time is it? It’s half past three.'], ['De gearkomste is op moandei om tsien oere.', 'The meeting is on Monday at ten o’clock.']],
      [{ p: '3:30: healwei ___', a: ['fjouweren', 'fjouwer'] }, { p: 'at three: ___ trije oere', a: ['om'] }, { p: 'Monday: ___', a: ['moandei'] }],
      [{ wrong: 'healwei trijen (meaning 3:30)', right: 'healwei fjouweren', why: 'The half hour is counted towards the next hour.' }]),
  ],
  dialogues: [],
};

const bho = {
  units: U3(['सवाल: कहाँ, कब, काहे', ['Ask yes / no questions with intonation or का', 'Use का, के, कहाँ, कब, काहे, कइसे, केतना', 'Answer why with काहे कि']],
    ['आईं, बइठीं: commands', ['Use तू forms (आवऽ, बइठऽ) and respectful रउआ forms (आईं, बइठीं)', 'Say don’t with मत', 'Say let’s with चलीं']],
    ['कतना बाजल बा? Time and days', ['Say तीन बाजल बा, सवा तीन, साढ़े तीन, पौने चार', 'Use डेढ़ (1:30) and ढाई (2:30)', 'Say सोमार के (on Monday)']]),
  vocab: [
    V('कहाँ', 'where', 'adv', 'grammar', 11, { tr: 'kahā̃' }), V('कब', 'when', 'adv', 'grammar', 11, { tr: 'kab' }), V('काहे', 'why', 'adv', 'grammar', 11, { tr: 'kāhe' }), V('कइसे', 'how', 'adv', 'grammar', 11, { tr: 'kaise' }), V('काहे कि', 'because', 'conj', 'grammar', 11, { tr: 'kāhe ki' }),
    V('आईं', 'please come (respectful)', 'phrase', 'grammar', 12, { tr: 'āīṁ' }), V('बइठीं', 'please sit (respectful)', 'phrase', 'grammar', 12, { tr: 'baiṭhīṁ' }), V('मत', 'don’t', 'adv', 'grammar', 12, { tr: 'mat' }), V('चलीं', 'let’s go (respectful)', 'phrase', 'grammar', 12, { tr: 'calīṁ' }),
    V('बाजल', 'struck (the hour)', 'v', 'time', 13, { tr: 'bājal' }), V('साढ़े', 'half past (+ hour)', 'adj', 'time', 13, { tr: 'sāṛhe' }), V('ढाई', 'two and a half; 2:30', 'num', 'time', 13, { tr: 'ḍhāī' }), V('सोमार', 'Monday', 'n', 'time', 13, { tr: 'somār' }),
  ],
  grammar: [
    G('bho-questions', 11, 'A1', 'Questions', 'Yes / no: intonation, or का at the start; question words: का (what), के (who), कहाँ (where), कब (when), काहे (why), कइसे (how), केतना (how much); because = काहे कि.',
      ['**Yes / no**: use intonation, or put **का** at the start.', '**Question words** usually come just before the verb: *रउआ कहाँ रहीले?* (where do you live?). Others: *का* (what), *के* (who), *कब* (when), *काहे* (why), *कइसे* (how), *केतना* (how much, how many).', 'Answer *काहे?* with **काहे कि** (because).'],
      [['रउआ कहाँ रहीले? हम पटना में रहीले।', 'rauā kahā̃ rahīle? ham paṭnā mẽ rahīle. — Where do you live? I live in Patna.'], ['काल्ह काहे ना अइलऽ? काहे कि हम बेमार रहनी।', 'kālh kāhe nā ailā? kāhe ki ham bemār rahnī. — Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['कहाँ', 'kahā̃', 'kahan'] }, { p: 'Why? ___', a: ['काहे', 'kāhe', 'kahe'] }, { p: 'When? ___', a: ['कब', 'kab'] }, { p: 'because: काहे ___', a: ['कि', 'ki'] }]),
    G('bho-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'तू (familiar): आवऽ, बइठऽ; रउआ (respectful): आईं, बइठीं, करीं; don’t: मत + verb (चिंता मत करीं); let’s: चलीं.',
      ['**तू** (familiar): *आवऽ* (come), *बइठऽ* (sit), *करऽ* (do).', '**रउआ** (respectful, the safe choice with elders and strangers): *आईं* (please come), *बइठीं* (please sit), *करीं* (please do).', '**Don’t**: **मत** before the verb: *चिंता मत करीं* (don’t worry), *मत जा* (don’t go).', '**Let’s**: *चलीं!* (let’s go).'],
      [['आईं, बइठीं!', 'āīṁ, baiṭhīṁ! — Please come in and sit down!'], ['चिंता मत करीं, सब ठीक हो जाई।', 'cintā mat karīṁ, sab ṭhīk ho jāī. — Don’t worry, everything will be fine.'], ['चलीं!', 'calīṁ! — Let’s go!']],
      [{ p: 'Please sit (respectful): ___', a: ['बइठीं', 'baiṭhīṁ', 'baithin'] }, { p: 'Please come (respectful): ___', a: ['आईं', 'āīṁ', 'aain'] }, { p: 'Don’t worry: चिंता ___ करीं', a: ['मत', 'mat'] }]),
    G('bho-time', 13, 'A1', 'Time and days', 'कतना बाजल बा? — तीन बाजल बा; सवा तीन (3:15), साढ़े तीन (3:30), पौने चार (3:45); डेढ़ (1:30), ढाई (2:30); at = तीन बजे; days: सोमार (Monday); सोमार के = on Monday.',
      ['**कतना बाजल बा?** — *तीन बाजल बा* (it’s three).', 'Quarters, as in Hindi: **सवा** + hour (3:15), **साढ़े** + hour (3:30), **पौने** + next hour (3:45); *डेढ़* (1:30), *ढाई* (2:30).', '**At** a time: *तीन बजे*. *भोरे* (in the morning), *साँझ के* (in the evening).', '**Days**: *सोमार* (Monday), *मंगर, बुध, बिफे, सुक, सनिचर, एतवार*; *सोमार के* = on Monday.'],
      [['कतना बाजल बा? साढ़े तीन बाजल बा।', 'katnā bājal bā? sāṛhe tīn bājal bā. — What time is it? It’s half past three.'], ['बैठक सोमार के दस बजे बा।', 'baiṭhak somār ke das baje bā. — The meeting is on Monday at ten.']],
      [{ p: '3:30: ___ तीन', a: ['साढ़े', 'sāṛhe', 'sadhe'] }, { p: '2:30: ___', a: ['ढाई', 'ḍhāī', 'dhai'] }, { p: 'Monday: ___', a: ['सोमार', 'somār', 'somar'] }]),
  ],
  dialogues: [],
};

const ml = {
  units: U3(['ചോദ്യങ്ങൾ: എവിടെ, എപ്പോൾ, എന്തുകൊണ്ട്', ['Add -ō for yes / no questions: സംസാരിക്കുമോ?', 'Use എന്ത്, ആര്, എവിടെ, എപ്പോൾ, എന്തുകൊണ്ട്, എങ്ങനെ, എത്ര', 'Give reasons with കാരണം']],
    ['വരൂ, ഇരിക്കൂ: polite commands', ['Use the familiar stem (വാ, ഇരിക്ക്) and the polite -ഊ (വരൂ, ഇരിക്കൂ)', 'Say don’t with -അരുത് and -എണ്ട', 'Say let’s with -ആം: പോകാം']],
    ['സമയം എത്രയായി? Time and days', ['Say മൂന്നു മണി, മൂന്നേകാൽ, മൂന്നര, മൂന്നേമുക്കാൽ', 'Say മൂന്നു മണിക്ക് for “at three”', 'Name the days: തിങ്കളാഴ്ച …']]),
  vocab: [
    V('എവിടെ', 'where', 'adv', 'grammar', 11, { tr: 'eviṭe' }), V('എപ്പോൾ', 'when', 'adv', 'grammar', 11, { tr: 'eppōḷ' }), V('എന്തുകൊണ്ട്', 'why', 'adv', 'grammar', 11, { tr: 'entukoṇṭ' }), V('എങ്ങനെ', 'how', 'adv', 'grammar', 11, { tr: 'eṅṅane' }), V('ആര്', 'who', 'pron', 'grammar', 11, { tr: 'ār' }),
    V('വരൂ', 'please come (polite)', 'phrase', 'grammar', 12, { tr: 'varū', forms: ['വാ'] }), V('ഇരിക്കൂ', 'please sit (polite)', 'phrase', 'grammar', 12, { tr: 'irikkū' }), V('വിഷമിക്കേണ്ട', 'don’t worry', 'phrase', 'emotions', 12, { tr: 'viṣamikkēṇṭa' }), V('പോകാം', 'let’s go; (we) can go', 'phrase', 'grammar', 12, { tr: 'pōkām' }), V('പോകരുത്', 'don’t go; must not go', 'phrase', 'grammar', 12, { tr: 'pōkarut' }),
    V('മണി', 'hour; o’clock; bell', 'n', 'time', 13, { tr: 'maṇi' }), V('അര', 'half', 'n', 'time', 13, { tr: 'ara' }), V('കാൽ', 'quarter; (also) leg', 'n', 'time', 13, { tr: 'kāl' }), V('മുക്കാൽ', 'three quarters', 'n', 'time', 13, { tr: 'mukkāl' }), V('തിങ്കളാഴ്ച', 'Monday', 'n', 'time', 13, { tr: 'tiṅkaḷāḻca' }),
  ],
  grammar: [
    G('ml-questions', 11, 'A1', 'Questions', 'Yes / no: add -ō (സംസാരിക്കുമോ?); question words: എന്ത്, ആര്, എവിടെ, എപ്പോൾ, എന്തുകൊണ്ട് / എന്തിന്, എങ്ങനെ, എത്ര, ഏത്; reasons with കാരണം.',
      ['**Yes / no**: add **-ō** to the last word, usually the verb: *നിങ്ങൾ മലയാളം സംസാരിക്കുമോ?* (do you speak Malayalam?).', '**Question words**: *എന്ത്* (what), *ആര്* (who), *എവിടെ* (where), *എപ്പോൾ* (when), *എന്തുകൊണ്ട്* or *എന്തിന്* (why; colloquially *എന്താ*), *എങ്ങനെ* (how), *എത്ര* (how many), *ഏത്* (which).', 'Give a reason with *… കാരണം* (because of …) or simply state it.'],
      [['നിങ്ങൾ എവിടെയാണ് താമസിക്കുന്നത്? ഞാൻ കൊച്ചിയിൽ താമസിക്കുന്നു.', 'niṅṅaḷ eviṭeyāṇ tāmasikkunnat? ñān kocciyil tāmasikkunnu. — Where do you live? I live in Kochi.'], ['ഇന്നലെ എന്താ വരാതിരുന്നത്? എനിക്ക് പനിയായിരുന്നു.', 'innale entā varātirunnat? enikk paniyāyirunnu. — Why didn’t you come yesterday? I had a fever.']],
      [{ p: 'Where? ___', a: ['എവിടെ', 'eviṭe', 'evide'] }, { p: 'When? ___', a: ['എപ്പോൾ', 'eppōḷ', 'eppol'] }, { p: 'How? ___', a: ['എങ്ങനെ', 'eṅṅane', 'engane'] }, { p: 'Who? ___', a: ['ആര്', 'ār', 'aaru', 'aar'] }]),
    G('ml-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'Familiar: the stem (വാ, ഇരിക്ക്, പോ); polite: -ഊ (വരൂ, ഇരിക്കൂ, പോകൂ); don’t: -അരുത് (must not: പോകരുത്) or -എണ്ട (no need: വിഷമിക്കേണ്ട); let’s: -ആം (പോകാം).',
      ['**Familiar**: the stem: *വാ* (come), *ഇരിക്ക്* (sit), *പോ* (go).', '**Polite**: **-ഊ**: *വരൂ* (please come), *ഇരിക്കൂ* (please sit), *പോകൂ* (please go).', '**Don’t**: **-അരുത്** (must not): *പോകരുത്* (don’t go); **-എണ്ട** (there’s no need): *വിഷമിക്കേണ്ട* (don’t worry).', '**Let’s**: **-ആം**: *പോകാം* (let’s go), *കഴിക്കാം* (let’s eat); often with *നമുക്ക്* (for us).'],
      [['വരൂ, ഇരിക്കൂ!', 'varū, irikkū! — Please come in and sit down!'], ['വിഷമിക്കേണ്ട, എല്ലാം ശരിയാകും.', 'viṣamikkēṇṭa, ellāṁ śariyākuṁ. — Don’t worry, everything will be fine.'], ['വാ, നമുക്ക് സിനിമയ്ക്ക് പോകാം!', 'vā, namukk sinimaykk pōkāṁ! — Come on, let’s go to the cinema!']],
      [{ p: 'Come (polite): ___', a: ['വരൂ', 'varū', 'varu'] }, { p: 'Sit (polite): ___', a: ['ഇരിക്കൂ', 'irikkū', 'irikku'] }, { p: 'Let’s go: ___', a: ['പോകാം', 'pōkām', 'pōkāṁ', 'pokam'] }, { p: 'Don’t worry: ___', a: ['വിഷമിക്കേണ്ട', 'viṣamikkēṇṭa', 'vishamikkenda'] }]),
    G('ml-time', 13, 'A1', 'Time and days', 'സമയം എത്രയായി? — മൂന്നു മണി; മൂന്നേകാൽ (3:15), മൂന്നര (3:30), മൂന്നേമുക്കാൽ (3:45); at = മൂന്നു മണിക്ക്; days: തിങ്കളാഴ്ച (Monday) …',
      ['**സമയം എത്രയായി?** — *മൂന്നു മണി* (three o’clock).', 'Quarters are added to the hour: *മൂന്നേകാൽ* (3:15), *മൂന്നര* (3:30), *മൂന്നേമുക്കാൽ* (3:45).', '**At** a time: dative: *മൂന്നു മണിക്ക്*. *രാവിലെ* (morning), *ഉച്ചയ്ക്ക്* (midday), *വൈകുന്നേരം* (evening), *രാത്രി* (night) come first.', '**Days**: *തിങ്കളാഴ്ച, ചൊവ്വാഴ്ച, ബുധനാഴ്ച, വ്യാഴാഴ്ച, വെള്ളിയാഴ്ച, ശനിയാഴ്ച, ഞായറാഴ്ച*.'],
      [['സമയം എത്രയായി? മൂന്നര.', 'samayaṁ etrayāyi? mūnnara. — What time is it? Half past three.'], ['യോഗം തിങ്കളാഴ്ച രാവിലെ പത്തു മണിക്കാണ്.', 'yōgaṁ tiṅkaḷāḻca rāvile pattu maṇikkāṇ. — The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: ___', a: ['മൂന്നര', 'mūnnara', 'moonnara'] }, { p: 'at three: മൂന്നു ___', a: ['മണിക്ക്', 'maṇikk', 'manikku'] }, { p: 'Monday: ___', a: ['തിങ്കളാഴ്ച', 'tiṅkaḷāḻca', 'thinkalazhcha'] }]),
  ],
  dialogues: [],
};

const kn = {
  units: U3(['ಪ್ರಶ್ನೆಗಳು: ಎಲ್ಲಿ, ಯಾವಾಗ, ಯಾಕೆ', ['Add -ā for yes / no questions: ಮಾತಾಡ್ತೀರಾ?', 'Use ಏನು, ಯಾರು, ಎಲ್ಲಿ, ಯಾವಾಗ, ಯಾಕೆ, ಹೇಗೆ, ಎಷ್ಟು', 'Answer why with ಯಾಕೆಂದರೆ']],
    ['ಬನ್ನಿ, ಕೂತ್ಕೊಳ್ಳಿ: polite commands', ['Use the familiar stem (ಬಾ, ಕೂತ್ಕೋ) and the polite -ಇ (ಬನ್ನಿ, ಕೂತ್ಕೊಳ್ಳಿ)', 'Say don’t with -ಬೇಡ / -ಬೇಡಿ', 'Say let’s with -ಓಣ: ಹೋಗೋಣ']],
    ['ಗಂಟೆ ಎಷ್ಟು? Time and days', ['Say ಮೂರು ಗಂಟೆ, ಮೂರೂ ಕಾಲು, ಮೂರೂವರೆ, ಮೂರೂ ಮುಕ್ಕಾಲು', 'Say ಮೂರು ಗಂಟೆಗೆ for “at three”', 'Name the days: ಸೋಮವಾರ …']]),
  vocab: [
    V('ಎಲ್ಲಿ', 'where', 'adv', 'grammar', 11, { tr: 'elli' }), V('ಯಾವಾಗ', 'when', 'adv', 'grammar', 11, { tr: 'yāvāga' }), V('ಯಾಕೆ', 'why', 'adv', 'grammar', 11, { tr: 'yāke' }), V('ಹೇಗೆ', 'how', 'adv', 'grammar', 11, { tr: 'hēge' }), V('ಯಾರು', 'who', 'pron', 'grammar', 11, { tr: 'yāru' }), V('ಯಾಕೆಂದರೆ', 'because', 'conj', 'grammar', 11, { tr: 'yākendare' }),
    V('ಬನ್ನಿ', 'please come (polite)', 'phrase', 'grammar', 12, { tr: 'banni', forms: ['ಬಾ'] }), V('ಕೂತ್ಕೊಳ್ಳಿ', 'please sit (polite, spoken)', 'phrase', 'grammar', 12, { tr: 'kūtkoḷḷi' }), V('ಚಿಂತೆ ಮಾಡಬೇಡಿ', 'don’t worry', 'phrase', 'emotions', 12, { tr: 'cinte māḍabēḍi' }), V('ಹೋಗೋಣ', 'let’s go', 'phrase', 'grammar', 12, { tr: 'hōgōṇa' }),
    V('ಗಂಟೆ', 'hour; o’clock; bell', 'n', 'time', 13, { tr: 'gaṇṭe' }), V('ಕಾಲು', 'quarter; (also) leg', 'n', 'time', 13, { tr: 'kālu' }), V('ಮುಕ್ಕಾಲು', 'three quarters', 'n', 'time', 13, { tr: 'mukkālu' }), V('ಸೋಮವಾರ', 'Monday', 'n', 'time', 13, { tr: 'sōmavāra' }),
  ],
  grammar: [
    G('kn-questions', 11, 'A1', 'Questions', 'Yes / no: add -ā (ಮಾತಾಡ್ತೀರಾ?); question words: ಏನು, ಯಾರು, ಎಲ್ಲಿ, ಯಾವಾಗ, ಯಾಕೆ, ಹೇಗೆ, ಎಷ್ಟು, ಯಾವ; because = ಯಾಕೆಂದರೆ …',
      ['**Yes / no**: add **-ā** to the last word, usually the verb: *ನೀವು ಕನ್ನಡ ಮಾತಾಡ್ತೀರಾ?* (do you speak Kannada?).', '**Question words**: *ಏನು* (what), *ಯಾರು* (who), *ಎಲ್ಲಿ* (where), *ಯಾವಾಗ* (when), *ಯಾಕೆ* (why), *ಹೇಗೆ* (how), *ಎಷ್ಟು* (how much), *ಯಾವ* (which).', 'Answer *ಯಾಕೆ?* with **ಯಾಕೆಂದರೆ …** (because …).'],
      [['ನೀವು ಎಲ್ಲಿ ವಾಸ ಮಾಡ್ತೀರಿ? ನಾನು ಬೆಂಗಳೂರಿನಲ್ಲಿ ವಾಸ ಮಾಡ್ತೀನಿ.', 'nīvu elli vāsa māḍtīri? nānu beṅgaḷūrinalli vāsa māḍtīni. — Where do you live? I live in Bengaluru.'], ['ನಿನ್ನೆ ಯಾಕೆ ಬರಲಿಲ್ಲ? ಯಾಕೆಂದರೆ ನನಗೆ ಜ್ವರ ಇತ್ತು.', 'ninne yāke baralilla? yākendare nanage jvara ittu. — Why didn’t you come yesterday? Because I had a fever.']],
      [{ p: 'Where? ___', a: ['ಎಲ್ಲಿ', 'elli'] }, { p: 'Why? ___', a: ['ಯಾಕೆ', 'yāke', 'yake'] }, { p: 'When? ___', a: ['ಯಾವಾಗ', 'yāvāga', 'yavaga'] }, { p: 'because: ___', a: ['ಯಾಕೆಂದರೆ', 'yākendare', 'yakendare'] }]),
    G('kn-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'Familiar: the stem (ಬಾ, ಹೋಗು, ಕೂತ್ಕೋ); polite / plural: -ಇ (ಬನ್ನಿ, ಹೋಗಿ, ಕೂತ್ಕೊಳ್ಳಿ); don’t: -ಬೇಡ (familiar), -ಬೇಡಿ (polite): ಚಿಂತೆ ಮಾಡಬೇಡಿ; let’s: -ಓಣ (ಹೋಗೋಣ).',
      ['**Familiar**: the stem: *ಬಾ* (come), *ಹೋಗು* (go), *ಕೂತ್ಕೋ* (sit).', '**Polite or plural**: **-ಇ**: *ಬನ್ನಿ* (please come), *ಹೋಗಿ*, *ಕೂತ್ಕೊಳ್ಳಿ* (please sit).', '**Don’t**: infinitive + **ಬೇಡ** (familiar) / **ಬೇಡಿ** (polite): *ಹೋಗಬೇಡಿ* (don’t go), *ಚಿಂತೆ ಮಾಡಬೇಡಿ* (don’t worry).', '**Let’s**: **-ಓಣ**: *ಹೋಗೋಣ* (let’s go), *ತಿನ್ನೋಣ* (let’s eat).'],
      [['ಬನ್ನಿ, ಕೂತ್ಕೊಳ್ಳಿ!', 'banni, kūtkoḷḷi! — Please come in and sit down!'], ['ಚಿಂತೆ ಮಾಡಬೇಡಿ, ಎಲ್ಲಾ ಸರಿ ಹೋಗುತ್ತೆ.', 'cinte māḍabēḍi, ellā sari hōgutte. — Don’t worry, everything will be fine.'], ['ಬನ್ನಿ, ಸಿನಿಮಾಕ್ಕೆ ಹೋಗೋಣ!', 'banni, sinimākke hōgōṇa! — Come on, let’s go to the cinema!']],
      [{ p: 'Come (polite): ___', a: ['ಬನ್ನಿ', 'banni'] }, { p: 'Let’s go: ___', a: ['ಹೋಗೋಣ', 'hōgōṇa', 'hogona'] }, { p: 'Don’t worry: ಚಿಂತೆ ___', a: ['ಮಾಡಬೇಡಿ', 'māḍabēḍi', 'madabedi'] }]),
    G('kn-time', 13, 'A1', 'Time and days', 'ಗಂಟೆ ಎಷ್ಟು? / ಸಮಯ ಎಷ್ಟು? — ಮೂರು ಗಂಟೆ; ಮೂರೂ ಕಾಲು (3:15), ಮೂರೂವರೆ (3:30), ಮೂರೂ ಮುಕ್ಕಾಲು (3:45); at = ಮೂರು ಗಂಟೆಗೆ; days: ಸೋಮವಾರ (Monday) …',
      ['**ಗಂಟೆ ಎಷ್ಟು?** or **ಸಮಯ ಎಷ್ಟು?** — *ಮೂರು ಗಂಟೆ* (three o’clock).', 'Quarters are added to the hour: *ಮೂರೂ ಕಾಲು* (3:15), *ಮೂರೂವರೆ* (3:30), *ಮೂರೂ ಮುಕ್ಕಾಲು* (3:45).', '**At** a time: dative: *ಮೂರು ಗಂಟೆಗೆ*. *ಬೆಳಿಗ್ಗೆ* (morning), *ಮಧ್ಯಾಹ್ನ* (afternoon), *ಸಂಜೆ* (evening), *ರಾತ್ರಿ* (night) come first.', '**Days**: *ಸೋಮವಾರ, ಮಂಗಳವಾರ, ಬುಧವಾರ, ಗುರುವಾರ, ಶುಕ್ರವಾರ, ಶನಿವಾರ, ಭಾನುವಾರ*.'],
      [['ಗಂಟೆ ಎಷ್ಟು? ಮೂರೂವರೆ.', 'gaṇṭe eṣṭu? mūrūvare. — What time is it? Half past three.'], ['ಸಭೆ ಸೋಮವಾರ ಬೆಳಿಗ್ಗೆ ಹತ್ತು ಗಂಟೆಗೆ.', 'sabhe sōmavāra beḷigge hattu gaṇṭege. — The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: ___', a: ['ಮೂರೂವರೆ', 'mūrūvare', 'muruvare'] }, { p: 'at three: ಮೂರು ___', a: ['ಗಂಟೆಗೆ', 'gaṇṭege', 'gantege'] }, { p: 'Monday: ___', a: ['ಸೋಮವಾರ', 'sōmavāra', 'somavara'] }]),
  ],
  dialogues: [],
};

const tk = {
  units: U3(['Soraglar: nirede, haçan, näme üçin', ['Ask yes / no questions with -my / -mi', 'Use näme, kim, nirede, haçan, näme üçin, nähili, näçe', 'Answer why with sebäbi']],
    ['Geliň, oturyň, alada etmäň', ['Use sen forms (gel, otur) and siz forms (geliň, oturyň)', 'Say don’t with -ma / -me: alada etmäň', 'Say let’s with -aly / -eli: gideliň']],
    ['Sagat näçe? Time and days', ['Say sagat üç, üç ýarym', 'Say üçden on bäş minut geçdi and dörde on bäş minut bar', 'Say duşenbe güni (on Monday)']]),
  vocab: [
    V('nirede', 'where', 'adv', 'grammar', 11, {}), V('haçan', 'when', 'adv', 'grammar', 11, {}), V('näme üçin', 'why', 'phrase', 'grammar', 11, {}), V('nähili', 'how; what kind', 'adv', 'grammar', 11, {}), V('sebäbi', 'because', 'conj', 'grammar', 11, {}),
    V('geliň', 'please come (siz)', 'phrase', 'grammar', 12, { forms: ['gel'] }), V('oturyň', 'please sit (siz)', 'phrase', 'grammar', 12, { forms: ['otur'] }), V('alada etmäň', 'don’t worry (siz)', 'phrase', 'emotions', 12, { forms: ['alada etme'] }), V('gideliň', 'let’s go', 'phrase', 'grammar', 12, {}),
    V('sagat näçe', 'what time is it?', 'phrase', 'time', 13, {}), V('ýarym', 'half', 'n', 'time', 13, {}), V('minut', 'minute', 'n', 'time', 13, {}), V('duşenbe', 'Monday', 'n', 'time', 13, {}),
  ],
  grammar: [
    G('tk-questions', 11, 'A1', 'Questions', 'Yes / no: -my / -mi on the word asked about (Türkmençe gürleýärsiňizmi?); question words: näme, kim, nirede, haçan, näme üçin, nähili, näçe, haýsy; because = sebäbi.',
      ['**Yes / no**: add **-my / -mi** (vowel harmony) to the word being asked about: *Türkmençe gürleýärsiňizmi?* (do you speak Turkmen?).', '**Question words**: *näme* (what), *kim* (who), *nirede* (where), *haçan* (when), *näme üçin* (why), *nähili* (how), *näçe* (how many), *haýsy* (which).', 'Answer *näme üçin?* with **sebäbi** (because).'],
      [['Siz nirede ýaşaýarsyňyz? Men Aşgabatda ýaşaýaryn.', 'Where do you live? I live in Ashgabat.'], ['Düýn näme üçin gelmediňiz? Sebäbi men syrkawdym.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['nirede', 'Nirede'] }, { p: 'When? ___', a: ['haçan', 'hacan'] }, { p: 'because: ___', a: ['sebäbi', 'sebabi'] }, { p: 'Do you speak Turkmen? Türkmençe gürleýärsiňiz___?', a: ['mi'] }]),
    G('tk-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'sen: the stem (Gel! Otur!); siz: -yň / -iň (Geliň! Oturyň!); don’t: -ma / -me (Gelme! Alada etmäň!); let’s: -aly / -eli, polite -alyň / -eliň (Gideliň!).',
      ['**sen** (familiar): the stem: *Gel!* (come), *Otur!* (sit), *Gör!* (look).', '**siz** (polite and plural): **-yň / -iň**: *Geliň! Oturyň!*', '**Don’t**: the negative **-ma / -me**: *Gelme!*, polite *Alada etmäň!* (don’t worry).', '**Let’s**: **-aly / -eli**, more polite **-alyň / -eliň**: *Gideliň!* (let’s go), often after *Geliň* (come on).'],
      [['Geliň, oturyň!', 'Please come in and sit down!'], ['Alada etmäň, hemme zat gowy bolar.', 'Don’t worry, everything will be fine.'], ['Geliň, kafe gideliň!', 'Come on, let’s go to a café!']],
      [{ p: 'Come (siz): ___', a: ['geliň', 'gelin', 'Geliň'] }, { p: 'Sit (siz): ___', a: ['oturyň', 'oturyn'] }, { p: 'Don’t worry (siz): alada ___', a: ['etmäň', 'etman'] }]),
    G('tk-time', 13, 'A1', 'Time and days', 'Sagat näçe? — Sagat üç; üç ýarym (3:30); past: üçden on bäş minut geçdi (3:15); to: dörde on bäş minut bar (3:45); at = sagat üçde; days: duşenbe (Monday) … ýekşenbe (Sunday).',
      ['**Sagat näçe?** — *Sagat üç* (it’s three).', '**Half past**: *üç ýarym* (3:30). Past the hour: ablative + *geçdi*: *üçden on bäş minut geçdi* (3:15). To the hour: dative + *bar*: *dörde on bäş minut bar* (3:45).', '**At** a time: locative: *sagat üçde*.', '**Days**: *duşenbe, sişenbe, çarşenbe, penşenbe, anna, şenbe, ýekşenbe*; *duşenbe güni* = on Monday.'],
      [['Sagat näçe? Üç ýarym.', 'What time is it? Half past three.'], ['Ýygnak duşenbe güni sagat onda.', 'The meeting is on Monday at ten.']],
      [{ p: '3:30: üç ___', a: ['ýarym', 'yarym'] }, { p: 'at three: sagat ___', a: ['üçde', 'ucde'] }, { p: 'Monday: ___', a: ['duşenbe', 'dusenbe'] }]),
  ],
  dialogues: [],
};

export const EXT_LB_FY_BHO_ML_KN_TK = { lb, fy, bho, ml, kn, tk };
