// Polish units 15–17, Ukrainian units 12–13 and Greek units 14–15: possessives, numbers with nouns and the
// imperative. Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const pl = {
  units: [
    { n: 15, level: 'A1', title: 'Mój, twój & swój', goal: 'Say whose something is, including swój (one’s own).', can: ['Use mój / moja / moje, twój, nasz, wasz', 'Use jego, jej, ich (never change)', 'Use swój for the subject’s own'] },
    { n: 16, level: 'A2', title: 'Numbers with nouns', goal: 'Count things correctly.', can: ['Say jeden dom, dwa domy, pięć domów', 'Use 2–4 with the nominative plural', 'Use 5+ with the genitive plural'] },
    { n: 17, level: 'A2', title: 'The imperative', goal: 'Give instructions and polite requests.', can: ['Form czytaj!, mów!, chodź!', 'Add -cie for plural and -my for “let’s”', 'Use proszę + infinitive for politeness'] },
  ],
  vocab: [
    V('mój', 'my (m)', 'det', 'grammar', 15, { forms: ['moja', 'moje', 'moi'] }), V('twój', 'your (informal, m)', 'det', 'grammar', 15, { forms: ['twoja', 'twoje'] }),
    V('nasz', 'our (m)', 'det', 'grammar', 15, { forms: ['nasza', 'nasze'] }), V('jego', 'his', 'det', 'grammar', 15, {}), V('jej', 'her', 'det', 'grammar', 15, {}), V('ich', 'their', 'det', 'grammar', 15, {}),
    V('swój', 'one’s own (refers to the subject)', 'det', 'grammar', 15, { forms: ['swoja', 'swoje'] }),
    V('dwa', 'two (m)', 'num', 'numbers', 16, { forms: ['dwie'] }), V('pięć', 'five', 'num', 'numbers', 16, {}), V('złoty', 'zloty (currency)', 'n', 'shopping', 16, { forms: ['złote', 'złotych'] }),
    V('książka', 'book', 'n', 'school', 16, { forms: ['książki', 'książek'] }), V('lata', 'years (with 2–4)', 'n', 'time', 16, { forms: ['lat'] }),
    V('czytaj', 'read! (ty)', 'phrase', 'grammar', 17, { forms: ['czytajcie'] }), V('mów', 'speak! (ty)', 'phrase', 'grammar', 17, { forms: ['mówcie'] }),
    V('chodź', 'come! (ty)', 'phrase', 'grammar', 17, { forms: ['chodźcie'] }), V('chodźmy', 'let’s go', 'phrase', 'grammar', 17, {}), V('proszę usiąść', 'please sit down (formal)', 'phrase', 'grammar', 17, {}),
  ],
  grammar: [
    { id: 'pl-possessives-swoj', u: 15, level: 'A1', title: 'Possessives and swój', summary: 'mój / moja / moje agree with the noun; jego, jej, ich never change; swój replaces them when the owner is the subject.',
      body: ['**mój, twój, nasz, wasz** agree with the thing owned like adjectives: *mój brat, moja siostra, moje dziecko, moi rodzice*.', '**jego** (his), **jej** (her), **ich** (their) never change: *jej brat, jej siostra*.', '**swój** means “one’s own” and refers back to the subject of the clause: *Anna kocha swojego psa* (Anna loves her own dog). *Anna kocha jej psa* would mean someone else’s dog.'],
      examples: [['To jest moja siostra i jej mąż.', 'This is my sister and her husband.'], ['Piotr sprzedał swój samochód.', 'Piotr sold his (own) car.']],
      mistakes: [{ wrong: 'Piotr sprzedał jego samochód. (meaning his own)', right: 'Piotr sprzedał swój samochód.', why: 'When the owner is the subject, use swój.' }],
      drills: [{ p: 'my sister: ___ siostra', a: ['moja'] }, { p: 'her brother: ___ brat', a: ['jej'] }, { p: 'He sold his own car: Sprzedał ___ samochód', a: ['swój', 'swoj'] }] },
    { id: 'pl-numbers', u: 16, level: 'A2', title: 'Numbers with nouns', summary: '1 + nominative singular (jeden dom); 2, 3, 4 (and 22–24…) + nominative plural (dwa domy); 5–21 (and 25…) + genitive plural (pięć domów).',
      body: ['**1**: *jeden dom, jedna książka, jedno dziecko*.', '**2, 3, 4** (also 22–24, 32–34 …): nominative plural: *dwa domy, trzy książki, cztery złote*. Feminine two is *dwie*: *dwie książki*.', '**5 and above** (and 12–14): **genitive plural**: *pięć domów, sześć książek, dziesięć złotych*.', 'Age: *mam dwadzieścia dwa lata*, but *dwadzieścia pięć lat*.'],
      examples: [['Ten zeszyt kosztuje cztery złote, a ta książka trzydzieści złotych.', 'This notebook costs four zloty, and this book thirty zloty.'], ['Mam dwadzieścia pięć lat.', 'I’m twenty-five years old.']],
      mistakes: [{ wrong: 'pięć książki', right: 'pięć książek', why: '5 and above take the genitive plural.' }],
      drills: [{ p: 'two books: ___ książki', a: ['dwie'] }, { p: 'five books: pięć ___', a: ['książek'] }, { p: 'twenty-five years: dwadzieścia pięć ___', a: ['lat'] }] },
    { id: 'pl-imperative', u: 17, level: 'A2', title: 'The imperative', summary: 'From the present stem: czyta-ją → czytaj!, mów-ią → mów!; plural -cie (czytajcie), “let’s” -my (czytajmy); formal: proszę + infinitive.',
      body: ['Take the 3rd person plural, drop the ending: *czytają → czytaj!, mówią → mów!, piszą → pisz!, robią → rób!*. Some add -ij / -yj after consonant clusters: *zamkną → zamknij!*', 'Plural: add **-cie** (*czytajcie, mówcie*). “Let’s”: add **-my** (*chodźmy, czytajmy*).', 'With *Pan / Pani* use **proszę + infinitive**: *Proszę usiąść* (please sit down), or *Niech Pan siada*.'],
      examples: [['Chodźmy do kina!', 'Let’s go to the cinema!'], ['Proszę mówić wolniej.', 'Please speak more slowly.']],
      drills: [{ p: 'Read! (ty): ___', a: ['czytaj'] }, { p: 'Let’s go: ___', a: ['chodźmy', 'chodzmy'] }, { p: 'Speak! (wy): ___', a: ['mówcie', 'mowcie'] }] },
  ],
  dialogues: [
    { u: 16, level: 'A2', title: 'At the bakery', lines: [['A', 'Poproszę dwie bułki i jeden chleb.', 'Two rolls and one loaf, please.'], ['B', 'Proszę bardzo. To będzie osiem złotych.', 'Here you are. That will be eight zloty.'], ['A', 'Proszę, dziesięć złotych.', 'Here you are, ten zloty.']],
      qs: [{ q: 'How many rolls does A buy?', a: ['two', '2'] }, { q: 'How much does it cost?', a: ['eight zloty', '8', '8 zloty', 'eight'] }] },
  ],
};

const uk = {
  units: [
    { n: 12, level: 'A1', title: 'Мій, твій & свій', goal: 'Say whose something is, including свій.', can: ['Use мій / моя / моє / мої, твій, наш, ваш', 'Use його, її, їхній', 'Use свій for the subject’s own'] },
    { n: 13, level: 'A2', title: 'The imperative', goal: 'Give instructions and polite requests.', can: ['Form читай!, говори!, сідай!', 'Add -те for ви', 'Use давай(те) for “let’s”'] },
  ],
  vocab: [
    V('мій', 'my (m)', 'det', 'grammar', 12, { tr: 'miy', forms: ['моя', 'моє', 'мої'] }), V('твій', 'your (informal, m)', 'det', 'grammar', 12, { tr: 'tviy', forms: ['твоя', 'твоє', 'твої'] }),
    V('наш', 'our (m)', 'det', 'grammar', 12, { tr: 'nash', forms: ['наша', 'наше', 'наші'] }), V('її', 'her', 'det', 'grammar', 12, { tr: 'yiyi' }),
    V('їхній', 'their (m)', 'det', 'grammar', 12, { tr: 'yikhniy', forms: ['їхня', 'їхнє', 'їхні'] }), V('свій', 'one’s own (refers to the subject)', 'det', 'grammar', 12, { tr: 'sviy', forms: ['своя', 'своє', 'свої'] }),
    V('читай', 'read! (ти)', 'phrase', 'grammar', 13, { tr: 'chytay', forms: ['читайте'] }), V('говори', 'speak! (ти)', 'phrase', 'grammar', 13, { tr: 'hovory', forms: ['говоріть'] }),
    V('сідайте', 'sit down, please (ви)', 'phrase', 'grammar', 13, { tr: 'sidayte' }), V('давайте', 'let’s (ви)', 'phrase', 'grammar', 13, { tr: 'davayte' }), V('повільніше', 'more slowly', 'adv', 'grammar', 13, { tr: 'povil’nishe' }),
  ],
  grammar: [
    { id: 'uk-possessives', u: 12, level: 'A1', title: 'Possessives and свій', summary: 'мій / моя / моє / мої agree with the noun; його and її never change; їхній agrees; свій refers back to the subject.',
      body: ['**мій, твій, наш, ваш** agree with the noun: *мій брат, моя сестра, моє місто, мої друзі*.', '**його** (his) and **її** (her) never change; **їхній** (their) agrees like an adjective: *їхня квартира*.', '**свій** = one’s own, referring to the subject: *Оксана любить свою роботу* (Oksana loves her own job).'],
      examples: [['Це мій брат, а це його дружина.', 'Tse miy brat, a tse yoho druzhyna — This is my brother, and this is his wife.'], ['Андрій продав свою машину.', 'Andriy prodav svoyu mashynu — Andriy sold his (own) car.']],
      drills: [{ p: 'my sister: ___ сестра', a: ['моя', 'moya'] }, { p: 'her book: ___ книжка', a: ['її', 'yiyi'] }, { p: 'He sold his own car: Продав ___ машину', a: ['свою', 'svoyu'] }] },
    { id: 'uk-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'читай / читайте, говори / говоріть, сідай / сідайте; давай(те) + verb = let’s.',
      body: ['After a vowel stem add **-й**: *читати → читай, читайте*. Otherwise **-и** (stressed ending) or a soft sign: *говорити → говори, говоріть*; *сісти → сідай, сідайте*.', 'Add **-те** for *ви* (plural and polite): *читайте, говоріть*.', '**давай(те)** + verb: *Давайте почнемо!* (Let’s begin!).'],
      examples: [['Говоріть, будь ласка, повільніше.', 'Hovorit’, bud’ laska, povil’nishe — Please speak more slowly.'], ['Сідайте, будь ласка!', 'Sidayte, bud’ laska — Please sit down!']],
      drills: [{ p: 'Read! (ти): ___', a: ['читай', 'chytay'] }, { p: 'Speak! (ви): ___', a: ['говоріть', 'hovorit’', "hovorit'"] }, { p: 'Let’s begin: ___ почнемо', a: ['давайте', 'davayte'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A1', title: 'Family photo', lines: [['A', 'Хто це на фото?', 'Khto tse na foto — Who is this in the photo?'], ['B', 'Це моя сестра і її діти.', 'Tse moya sestra i yiyi dity — This is my sister and her children.']],
      qs: [{ q: 'Who is in the photo?', a: ['b’s sister and her children', 'sister and her children', 'her sister and children', 'sister'] }] },
  ],
};

const el = {
  units: [
    { n: 14, level: 'A1', title: 'Μου, σου: possessives', goal: 'Say whose something is.', can: ['Use μου, σου, του, της, μας, σας, τους after the noun', 'Keep the article: το σπίτι μου', 'Use δικός μου for “mine”'] },
    { n: 15, level: 'A2', title: 'The imperative', goal: 'Give instructions and polite requests.', can: ['Form γράψε / γράψτε, έλα / ελάτε', 'Use the plural for politeness', 'Use μη(ν) + subjunctive for “don’t”'] },
  ],
  vocab: [
    V('μου', 'my (after the noun)', 'pron', 'grammar', 14, { tr: 'mu' }), V('σου', 'your (after the noun)', 'pron', 'grammar', 14, { tr: 'su' }), V('του', 'his; its (after the noun)', 'pron', 'grammar', 14, { tr: 'tu' }),
    V('της', 'her (after the noun)', 'pron', 'grammar', 14, { tr: 'tis' }), V('τους', 'their (after the noun)', 'pron', 'grammar', 14, { tr: 'tus' }), V('δικός μου', 'mine', 'phrase', 'grammar', 14, { tr: 'dikós mu', forms: ['δική μου', 'δικό μου'] }),
    V('έλα', 'come! (sg)', 'phrase', 'grammar', 15, { tr: 'éla', forms: ['ελάτε'] }), V('γράψε', 'write! (sg)', 'phrase', 'grammar', 15, { tr: 'grápse', forms: ['γράψτε'] }),
    V('κάθισε', 'sit! (sg)', 'phrase', 'grammar', 15, { tr: 'kátise', forms: ['καθίστε'] }), V('μην ανησυχείς', 'don’t worry (sg)', 'phrase', 'emotions', 15, { tr: 'min anisichís' }), V('περίμενε', 'wait! (sg)', 'phrase', 'grammar', 15, { tr: 'perímene', forms: ['περιμένετε'] }),
  ],
  grammar: [
    { id: 'el-possessives', u: 14, level: 'A1', title: 'Possessive pronouns after the noun', summary: 'Article + noun + μου / σου / του / της / μας / σας / τους: το σπίτι μου (my house); δικός μου = mine.',
      body: ['Greek puts the short possessive **after** the noun and keeps the article: *το σπίτι μου* (my house), *η μητέρα σου* (your mother), *ο φίλος της* (her friend), *τα παιδιά μας* (our children).', 'With an adjective it can go after the adjective: *το καινούργιο μου αυτοκίνητο*.', '**Mine, yours**: *δικός μου / δική μου / δικό μου*: *Αυτό το βιβλίο είναι δικό μου.*'],
      examples: [['Ο αδερφός μου μένει στη Θεσσαλονίκη με τη γυναίκα του.', 'O aderfós mu méni sti Thessaloníki me ti yinéka tu — My brother lives in Thessaloniki with his wife.'], ['Είναι δικό σου αυτό το κινητό;', 'Íne dikó su aftó to kinitó? — Is this phone yours?']],
      mistakes: [{ wrong: 'μου σπίτι', right: 'το σπίτι μου', why: 'The possessive follows the noun, and the article stays.' }],
      drills: [{ p: 'my house: το σπίτι ___', a: ['μου', 'mu'] }, { p: 'her friend: ο φίλος ___', a: ['της', 'tis'] }, { p: 'It’s mine (n): Είναι ___ μου', a: ['δικό', 'dikó', 'diko'] }] },
    { id: 'el-imperative', u: 15, level: 'A2', title: 'The imperative', summary: 'Usually from the aorist stem: γράψε / γράψτε (write!), κάθισε / καθίστε (sit!); irregular έλα / ελάτε (come!); “don’t” = μη(ν) + subjunctive: μη γράψεις.',
      body: ['Most imperatives come from the **aorist** (one-off) stem: *γράφω → γράψε* (sg), *γράψτε* (pl); *κάθομαι → κάθισε / καθίστε*. For ongoing actions the present stem is used: *γράφε* (keep writing).', 'The plural is also the polite form: *Περιμένετε, παρακαλώ.*', 'Irregular: *έλα / ελάτε* (come), *πες / πείτε* (say), *φέρε / φέρτε* (bring).', '**Negative**: *μη(ν)* + subjunctive (no special form): *Μην ανησυχείς* (don’t worry), *Μη γράψεις εκεί* (don’t write there).'],
      examples: [['Έλα εδώ, κάθισε λίγο!', 'Éla edó, kátise lígo! — Come here, sit down for a bit!'], ['Μην ανησυχείτε, όλα θα πάνε καλά.', 'Min anisichíte, óla tha páne kalá — Don’t worry, everything will be fine.']],
      drills: [{ p: 'Come! (sg): ___', a: ['έλα', 'éla', 'ela'] }, { p: 'Wait! (pl / polite): ___', a: ['περιμένετε', 'periménete'] }, { p: 'Don’t worry (sg): ___ ανησυχείς', a: ['μην', 'min'] }] },
  ],
  dialogues: [
    { u: 14, level: 'A1', title: 'Whose bag?', lines: [['A', 'Είναι δική σου αυτή η τσάντα;', 'Íne dikí su aftí i tsánda? — Is this bag yours?'], ['B', 'Όχι, είναι της αδερφής μου.', 'Óchi, íne tis aderfís mu — No, it’s my sister’s.']],
      qs: [{ q: 'Whose bag is it?', a: ['b’s sister’s', 'his sister’s', 'her sister’s', 'the sister’s', 'sister'] }] },
  ],
};

export const EXT_PL_UK_EL_MORE = { pl, uk, el };
