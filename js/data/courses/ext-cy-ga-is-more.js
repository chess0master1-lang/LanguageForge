// Welsh, Irish and Icelandic units 12–13: possessives (with the mutations they cause in Welsh and Irish) and the
// imperative. Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const cy = {
  units: [
    { n: 12, level: 'A2', title: 'Fy nhad, ei thad: possessives and mutation', goal: 'Say my, your, his, her and their, with the right mutation.', can: ['Use fy + nasal mutation: fy nhad, fy mrawd', 'Use dy and ei (his) + soft, ei (her) + aspirate: ei thad hi', 'Use ein, eich, eu and h before vowels: ei henw hi'] },
    { n: 13, level: 'A2', title: 'Commands: eisteddwch!, paid â phoeni!', goal: 'Give instructions and suggestions.', can: ['Form ti commands (eistedda!) and chi commands (eisteddwch!)', 'Use dewch / dere, ewch / cer', 'Say don’t with paid â / peidiwch â and let’s with gadewch i ni'] },
  ],
  vocab: [
    V('dy', 'your (ti) + soft mutation', 'det', 'grammar', 12, {}), V('ein', 'our (h before a vowel)', 'det', 'grammar', 12, {}), V('eich', 'your (chi)', 'det', 'grammar', 12, {}), V('eu', 'their (h before a vowel)', 'det', 'grammar', 12, {}),
    V('fy nhad', 'my father', 'phrase', 'family', 12, {}), V('ei henw hi', 'her name', 'phrase', 'grammar', 12, {}),
    V('dewch', 'come! (chi)', 'phrase', 'grammar', 13, { forms: ['dere', 'tyrd'] }), V('ewch', 'go! (chi)', 'phrase', 'grammar', 13, { forms: ['cer', 'dos'] }),
    V('arhoswch', 'wait! (chi)', 'phrase', 'grammar', 13, { forms: ['aros'] }), V('paid â phoeni', 'don’t worry (ti)', 'phrase', 'emotions', 13, { forms: ['peidiwch â phoeni'] }), V('gadewch i ni', 'let’s', 'phrase', 'grammar', 13, {}),
  ],
  grammar: [
    { id: 'cy-possessives', u: 12, level: 'A2', title: 'Possessives and their mutations', summary: 'fy + nasal (fy nhad), dy + soft (dy dad), ei “his” + soft (ei dad e), ei “her” + aspirate (ei thad hi), ein / eich / eu (no consonant mutation; h before vowels: ei henw hi, ein henw ni); a pronoun often follows: fy nhad i.',
      body: ['**fy** (my) causes the **nasal** mutation: *tad → fy nhad, brawd → fy mrawd, cath → fy nghath, gardd → fy ngardd*.', '**dy** (your, informal) and **ei** (his) cause the **soft** mutation: *dy dad di, ei dad e, dy gath di*.', '**ei** (her) causes the **aspirate** mutation of c, p, t: *ei thad hi, ei chath hi, ei phen hi*, and adds **h** before a vowel: *ei henw hi* (her name). **ein** (our) and **eu** (their) also add h before vowels: *ein henw ni*; **eich** (your) changes nothing.', 'The matching pronoun often follows the noun, especially in speech: *fy nhad i, ei thad hi, eu tŷ nhw*.'],
      examples: [['Mae fy nhad i’n byw yng Nghaerdydd.', 'My father lives in Cardiff.'], ['Beth ydy ei henw hi?', 'What is her name?'], ['Ble mae dy gath di?', 'Where is your cat?']],
      mistakes: [{ wrong: 'fy tad', right: 'fy nhad', why: 'fy causes the nasal mutation: t becomes nh.' }, { wrong: 'ei tad hi', right: 'ei thad hi', why: 'ei meaning “her” causes the aspirate mutation: t becomes th.' }],
      drills: [{ p: 'my father: fy ___', a: ['nhad'] }, { p: 'her father: ei ___ hi', a: ['thad'] }, { p: 'his father: ei ___ e', a: ['dad'] }, { p: 'your cat (ti): dy ___', a: ['gath'] }] },
    { id: 'cy-imperative', u: 13, level: 'A2', title: 'Commands', summary: 'ti: stem + -a (eistedda!, darllena!) or the stem alone (aros!); chi: -wch (eisteddwch!, arhoswch!); irregular dere / tyrd, dewch (come), cer / dos, ewch (go), gwna, gwnewch (do); don’t: paid â / peidiwch â + aspirate (paid â phoeni!); let’s: gadewch i ni + soft (gadewch i ni fynd).',
      body: ['**ti** (informal): stem + **-a**: *eistedda!* (sit), *darllena!* (read), *cofia!* (remember); some verbs use the stem alone: *aros!* (wait).', '**chi** (plural and polite): **-wch**: *eisteddwch!, darllenwch!, cofiwch!, arhoswch!*', 'Irregular: *dere* (south) / *tyrd* (north), plural *dewch* (come); *cer* (south) / *dos* (north), plural *ewch* (go); *gwna, gwnewch* (do).', '**Don’t**: *paid â* (ti) / *peidiwch â* (chi) + the verb-noun, with the aspirate mutation after *â*: *Paid â phoeni! Peidiwch â chyffwrdd!* **Let’s**: *gadewch i ni* + soft mutation: *Gadewch i ni fynd!*'],
      examples: [['Dewch i mewn ac eisteddwch!', 'Come in and sit down!'], ['Paid â phoeni, bydd popeth yn iawn.', 'Don’t worry, everything will be fine.'], ['Gadewch i ni fynd am dro!', 'Let’s go for a walk!']],
      drills: [{ p: 'Sit down! (chi): ___', a: ['eisteddwch', 'Eisteddwch'] }, { p: 'Come! (chi): ___', a: ['dewch', 'Dewch'] }, { p: 'Don’t worry (ti): paid â ___', a: ['phoeni'] }, { p: 'Let’s go: gadewch i ni ___', a: ['fynd'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Directions', lines: [['A', 'Esgusodwch fi, ble mae’r orsaf?', 'Excuse me, where is the station?'], ['B', 'Ewch yn syth ymlaen a throwch i’r chwith wrth y goleuadau.', 'Go straight on and turn left at the lights.'], ['A', 'Ydy hi’n bell?', 'Is it far?'], ['B', 'Nac ydy, pum munud ar droed.', 'No, five minutes on foot.']],
      qs: [{ q: 'Where should A turn left?', a: ['at the lights', 'the lights', 'lights', 'at the traffic lights'] }, { q: 'How far is it?', a: ['five minutes', '5 minutes', 'five minutes on foot'] }] },
  ],
};

const ga = {
  units: [
    { n: 12, level: 'A2', title: 'Mo theach, ár dteach: possessives and mutation', goal: 'Say my, your, his, her, our and their, with the right mutation.', can: ['Use mo / do / a (his) + lenition: mo theach, a chara', 'Use a (her) with h before vowels: a hainm', 'Use ár / bhur / a (their) + eclipsis: ár dteach'] },
    { n: 13, level: 'A2', title: 'The imperative: suigh síos!, ná bí buartha!', goal: 'Give instructions, invitations and warnings.', can: ['Use the root for one person: Suigh! Éist! Fan!', 'Add -igí / -aigí for several people: Suígí! Éistigí!', 'Say don’t with ná and let’s with -imis / -aimis: Téimis!'] },
  ],
  vocab: [
    V('ár', 'our (+ eclipsis)', 'det', 'grammar', 12, {}), V('bhur', 'your, plural (+ eclipsis)', 'det', 'grammar', 12, {}), V('ár dteach', 'our house', 'phrase', 'home', 12, {}),
    V('a hainm', 'her name', 'phrase', 'grammar', 12, {}), V('m’athair', 'my father', 'phrase', 'family', 12, {}),
    V('suigh síos', 'sit down! (one person)', 'phrase', 'grammar', 13, { forms: ['suígí síos'] }), V('tar isteach', 'come in! (one person)', 'phrase', 'grammar', 13, { forms: ['tagaigí isteach'] }),
    V('éist', 'listen! (one person)', 'v', 'grammar', 13, { forms: ['éistigí'] }), V('ná bí buartha', 'don’t worry', 'phrase', 'emotions', 13, {}), V('téimis', 'let’s go', 'phrase', 'grammar', 13, {}),
  ],
  grammar: [
    { id: 'ga-possessives', u: 12, level: 'A2', title: 'Possessives and their mutations', summary: 'mo, do, a (his) + lenition: mo theach, do mháthair, a chara; before vowels m’ / d’: m’athair; a (her): no change to consonants, h before vowels: a cara, a hainm; ár, bhur, a (their) + eclipsis: ár dteach, a n-ainm.',
      body: ['**mo** (my), **do** (your, one person) and **a** (his) **lenite**: *mo theach, do mháthair, a chara* (his friend). Before a vowel, *mo* and *do* become **m’** and **d’**: *m’athair, d’uncail*.', '**a** (her) leaves consonants alone and puts **h** before a vowel: *a cara* (her friend), *a hainm* (her name).', '**ár** (our), **bhur** (your, plural) and **a** (their) **eclipse**: *ár dteach, bhur gcarr, a bpáistí*; before a vowel n-: *ár n-athair*.', 'So *a* alone can mean his, her or their, and the mutation tells you which: *a chara* (his friend), *a cara* (her friend), *a gcara* (their friend).'],
      examples: [['Tá mo dheirfiúr ina cónaí i gCorcaigh lena fear céile.', 'My sister lives in Cork with her husband.'], ['Seo é ár dteach nua.', 'This is our new house.']],
      mistakes: [{ wrong: 'mo teach', right: 'mo theach', why: 'mo causes lenition: t becomes th.' }, { wrong: 'a ainm (her name)', right: 'a hainm', why: 'a meaning “her” puts h before a vowel.' }],
      drills: [{ p: 'my house: mo ___', a: ['theach'] }, { p: 'our house: ár ___', a: ['dteach'] }, { p: 'her name: a ___', a: ['hainm'] }, { p: 'his friend: a ___', a: ['chara'] }] },
    { id: 'ga-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'One person: the root (Suigh! Éist! Fan! Tar! Téigh!); several people: -igí / -aigí (Suígí! Éistigí! Fanaigí!); don’t: ná, with h before vowels (Ná bí buartha! Ná hól é!); let’s: -imis / -aimis (Téimis!).',
      body: ['**To one person** the imperative is the verb’s root: *Suigh síos!* (sit down), *Éist!* (listen), *Fan!* (wait), *Tar isteach!* (come in), *Téigh!* (go), *Déan!* (do), *Abair!* (say).', '**To several people**: **-igí / -aigí**: *Suígí síos! Éistigí! Fanaigí! Tagaigí isteach! Téigí!*', '**Don’t**: **ná** before the imperative, adding h to a vowel: *Ná bí buartha!* (don’t worry), *Ná déan é sin!*, *Ná hól é!* (don’t drink it).', '**Let’s**: **-imis / -aimis**: *Téimis!* (let’s go), *Déanaimis é!* (let’s do it).'],
      examples: [['Tar isteach agus suigh síos!', 'Come in and sit down!'], ['Ná bí buartha, beidh gach rud go breá.', 'Don’t worry, everything will be fine.'], ['Éistigí leis an múinteoir!', 'Listen to the teacher! (to several people)']],
      drills: [{ p: 'Sit down! (one person): ___ síos', a: ['suigh', 'Suigh'] }, { p: 'Listen! (several people): ___', a: ['éistigí', 'eistigi'] }, { p: 'Don’t worry: ___ bí buartha', a: ['ná', 'na', 'Ná'] }, { p: 'Let’s go: ___', a: ['téimis', 'teimis'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A2', title: 'Whose bag?', lines: [['A', 'An é seo do mhála?', 'Is this your bag?'], ['B', 'Ní hé. Is é mála Sheáin é.', 'No. It’s Seán’s bag.']],
      qs: [{ q: 'Whose bag is it?', a: ['seán’s', 'sean’s', 'seán\'s', 'sean\'s', 'seán', 'sean'] }] },
  ],
};

const is = {
  units: [
    { n: 12, level: 'A2', title: 'Bíllinn minn, mamma mín: possessives', goal: 'Say whose something is.', can: ['Put the possessive after the definite noun: bíllinn minn, húsið mitt', 'Use minn / mín / mitt, hans, hennar, okkar, þeirra', 'Use sinn / sín / sitt when the owner is the subject'] },
    { n: 13, level: 'A2', title: 'The imperative: komdu!, ekki hafa áhyggjur!', goal: 'Give instructions and suggestions.', can: ['Use the everyday forms komdu!, farðu!, bíddu!, sestu!', 'Say don’t with ekki', 'Say let’s with the we-form: Förum!'] },
  ],
  vocab: [
    V('minn', 'my; mine (m)', 'det', 'grammar', 12, { forms: ['mín', 'mitt'] }), V('þinn', 'your; yours (m)', 'det', 'grammar', 12, { forms: ['þín', 'þitt'] }),
    V('hans', 'his', 'det', 'grammar', 12, {}), V('hennar', 'her; hers', 'det', 'grammar', 12, {}), V('okkar', 'our; ours', 'det', 'grammar', 12, {}), V('þeirra', 'their; theirs', 'det', 'grammar', 12, {}),
    V('sinn', 'his / her / their own (refers to the subject)', 'det', 'grammar', 12, { forms: ['sín', 'sitt'] }),
    V('komdu', 'come! (to one person)', 'phrase', 'grammar', 13, { forms: ['komið'] }), V('farðu', 'go! (to one person)', 'phrase', 'grammar', 13, { forms: ['farið'] }), V('bíddu', 'wait! (to one person)', 'phrase', 'grammar', 13, {}),
    V('ekki hafa áhyggjur', 'don’t worry', 'phrase', 'emotions', 13, {}), V('förum', 'let’s go', 'phrase', 'grammar', 13, {}),
  ],
  grammar: [
    { id: 'is-possessives', u: 12, level: 'A2', title: 'Possessives and sinn', summary: 'After the definite noun: bíllinn minn, konan mín, húsið mitt; family words without the article: mamma mín, pabbi minn; hans, hennar, okkar, ykkar, þeirra never change; sinn / sín / sitt refer back to the subject.',
      body: ['The possessive usually follows the **definite** noun and agrees with it: *bíllinn minn* (my car), *konan mín* (my wife), *húsið mitt* (my house); *þinn / þín / þitt* in the same way. (They also decline for case.)', 'Family words usually drop the article: *mamma mín, pabbi minn, systir mín*.', '**hans** (his), **hennar** (her), **okkar** (our), **ykkar** (your, plural) and **þeirra** (their) never change: *bíllinn hans, húsið okkar*.', '**sinn / sín / sitt** (one’s own) refer back to the subject: *Jón seldi bílinn sinn* (his own car); *bílinn hans* would be someone else’s.'],
      examples: [['Systir mín býr á Akureyri með manninum sínum.', 'My sister lives in Akureyri with her husband.'], ['Er þetta bíllinn þinn? Nei, þetta er bíllinn hans.', 'Is this your car? No, this is his car.']],
      mistakes: [{ wrong: 'bíllinn mín', right: 'bíllinn minn', why: 'The possessive agrees with the noun: bíll is masculine, so minn.' }],
      drills: [{ p: 'my car: bíllinn ___', a: ['minn'] }, { p: 'my house: húsið ___', a: ['mitt'] }, { p: 'his car: bíllinn ___', a: ['hans'] }, { p: 'my mother: mamma ___', a: ['mín', 'min'] }] },
    { id: 'is-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'To one person Icelandic adds a reduced þú to the stem: komdu!, farðu!, bíddu!, sestu!, vertu!; to several: the plural present (komið!, farið!); don’t: ekki + infinitive or imperative (Ekki hafa áhyggjur!); let’s: the we-form (Förum!).',
      body: ['To one person, everyday Icelandic joins a reduced **þú** to the verb stem: *kom + þú → komdu!*, *far → farðu!*, *bíð → bíddu!*, *sest → sestu!*, *ver → vertu!* (be). *Gerðu það* (lit. do it) also means please.', 'To several people use the plural present form: *Komið! Farið! Bíðið!*', '**Don’t**: *ekki* + infinitive or imperative: *Ekki hafa áhyggjur!* (don’t worry), *Ekki gera þetta!*', '**Let’s**: the we-form of the present: *Förum!* (let’s go), *Gerum þetta saman!*'],
      examples: [['Komdu inn og sestu!', 'Come in and sit down!'], ['Ekki hafa áhyggjur, þetta reddast.', 'Don’t worry, it’ll work out.'], ['Förum í sund!', 'Let’s go to the swimming pool!']],
      drills: [{ p: 'Come! ___', a: ['komdu', 'Komdu'] }, { p: 'Wait! ___', a: ['bíddu', 'biddu'] }, { p: 'Let’s go: ___', a: ['förum', 'forum'] }, { p: 'Don’t worry: ___ hafa áhyggjur', a: ['ekki', 'Ekki'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Directions', lines: [['A', 'Afsakið, hvar er strætóstöðin?', 'Excuse me, where is the bus station?'], ['B', 'Farðu beint áfram og beygðu til vinstri við ljósin.', 'Go straight on and turn left at the lights.'], ['A', 'Er það langt?', 'Is it far?'], ['B', 'Nei, bara fimm mínútur.', 'No, only five minutes.']],
      qs: [{ q: 'Where should A turn left?', a: ['at the lights', 'the lights', 'lights', 'at the traffic lights'] }, { q: 'How far is it?', a: ['five minutes', '5 minutes', 'only five minutes'] }] },
  ],
};

export const EXT_CY_GA_IS_MORE = { cy, ga, is };
