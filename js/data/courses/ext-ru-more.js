// Russian units 16–20: possessives and adjective agreement, the genitive with numbers, -ся verbs, comparisons and the
// imperative. Authored for LanguageForge (original examples); pending native-speaker review.
// Transliteration as elsewhere in the course: y for й / ы, kh for х, zh, ts, ch, sh, shch, ’ for the soft sign.
import { V } from './_make.js';

const ru = {
  units: [
    { n: 16, level: 'A1', title: 'My, your & adjectives', goal: 'Use possessives and make adjectives agree.', can: ['Use мой, твой, наш, ваш and его, её, их', 'Make adjectives agree: новый, новая, новое, новые', 'Describe people and things'] },
    { n: 17, level: 'A2', title: 'The genitive & numbers', goal: 'Use the genitive for “of”, after prepositions and after numbers.', can: ['Say машина брата (my brother’s car)', 'Use без, для, из, у, после + genitive', 'Count: один рубль, два рубля, пять рублей'] },
    { n: 18, level: 'A2', title: 'Verbs with -ся', goal: 'Use reflexive and intransitive verbs in -ся.', can: ['Conjugate учиться', 'Use начинаться, заканчиваться, нравиться', 'Choose -ся or -сь'] },
    { n: 19, level: 'B1', title: 'Comparisons', goal: 'Compare things and say “the most”.', can: ['Use больше, меньше, лучше, хуже', 'Form -ее comparatives: интереснее', 'Use чем and самый'] },
    { n: 20, level: 'B1', title: 'The imperative', goal: 'Ask, tell and invite politely.', can: ['Form читай(те), говори(те), сядь(те)', 'Add -те for вы', 'Choose the aspect: Скажите! vs Говорите!'] },
  ],
  vocab: [
    V('мой', 'my (m)', 'det', 'grammar', 16, { tr: 'moy', forms: ['моя', 'моё', 'мои'] }), V('твой', 'your (informal, m)', 'det', 'grammar', 16, { tr: 'tvoy', forms: ['твоя', 'твоё', 'твои'] }),
    V('наш', 'our (m)', 'det', 'grammar', 16, { tr: 'nash', forms: ['наша', 'наше', 'наши'] }), V('ваш', 'your (formal or plural, m)', 'det', 'grammar', 16, { tr: 'vash', forms: ['ваша', 'ваше', 'ваши'] }),
    V('его', 'his; its', 'det', 'grammar', 16, { tr: 'yego' }), V('её', 'her', 'det', 'grammar', 16, { tr: 'yeyo' }), V('их', 'their', 'det', 'grammar', 16, { tr: 'ikh' }),
    V('новый', 'new', 'adj', 'essentials', 16, { tr: 'novyy', forms: ['новая', 'новое', 'новые'] }), V('старый', 'old', 'adj', 'essentials', 16, { tr: 'staryy', forms: ['старая', 'старое', 'старые'] }),
    V('красивый', 'beautiful', 'adj', 'essentials', 16, { tr: 'krasivyy', forms: ['красивая', 'красивое', 'красивые'] }), V('машина', 'car', 'n', 'travel', 16, { tr: 'mashina' }),
    V('без', 'without (+ genitive)', 'prep', 'grammar', 17, { tr: 'bez' }), V('для', 'for (+ genitive)', 'prep', 'grammar', 17, { tr: 'dlya' }), V('из', 'from; out of (+ genitive)', 'prep', 'grammar', 17, { tr: 'iz' }),
    V('после', 'after (+ genitive)', 'prep', 'grammar', 17, { tr: 'posle' }), V('у', 'at (someone’s); by (+ genitive)', 'prep', 'grammar', 17, { tr: 'u' }),
    V('рубль', 'rouble', 'n', 'shopping', 17, { tr: 'rubl’', forms: ['рубля', 'рублей'] }), V('год', 'year', 'n', 'time', 17, { tr: 'god', forms: ['года', 'лет'] }),
    V('комната', 'room', 'n', 'home', 17, { tr: 'komnata', forms: ['комнаты', 'комнат'] }), V('сахар', 'sugar', 'n', 'food', 17, { tr: 'sakhar', forms: ['сахара'] }),
    V('учиться', 'to study (be a student); to learn', 'v', 'school', 18, { tr: 'uchit’sya', forms: ['учусь', 'учишься', 'учится'] }), V('начинаться', 'to begin (intransitive)', 'v', 'time', 18, { tr: 'nachinat’sya' }),
    V('заканчиваться', 'to end (intransitive)', 'v', 'time', 18, { tr: 'zakanchivat’sya' }), V('улыбаться', 'to smile', 'v', 'emotions', 18, { tr: 'ulybat’sya' }),
    V('встречаться', 'to meet (each other)', 'v', 'leisure', 18, { tr: 'vstrechat’sya' }), V('бояться', 'to be afraid (of + genitive)', 'v', 'emotions', 18, { tr: 'boyat’sya' }),
    V('больше', 'more; bigger', 'adv', 'grammar', 19, { tr: 'bol’she' }), V('меньше', 'less; smaller', 'adv', 'grammar', 19, { tr: 'men’she' }), V('лучше', 'better', 'adv', 'grammar', 19, { tr: 'luchshe' }),
    V('хуже', 'worse', 'adv', 'grammar', 19, { tr: 'khuzhe' }), V('чем', 'than', 'conj', 'grammar', 19, { tr: 'chem' }), V('самый', 'the most (+ adjective)', 'adj', 'grammar', 19, { tr: 'samyy', forms: ['самая', 'самое', 'самые'] }),
    V('интересный', 'interesting', 'adj', 'essentials', 19, { tr: 'interesnyy', forms: ['интереснее'] }), V('дорогой', 'expensive; dear', 'adj', 'shopping', 19, { tr: 'dorogoy', forms: ['дороже'] }),
    V('читай', 'read! (ты)', 'phrase', 'grammar', 20, { tr: 'chitay', forms: ['читайте'] }), V('скажите', 'tell (me)! (вы)', 'phrase', 'grammar', 20, { tr: 'skazhite' }),
    V('садитесь', 'sit down, please (вы)', 'phrase', 'grammar', 20, { tr: 'sadites’' }), V('подождите', 'wait! (вы)', 'phrase', 'grammar', 20, { tr: 'podozhdite' }),
    V('медленнее', 'more slowly', 'adv', 'grammar', 20, { tr: 'medlenneye' }), V('давай', 'let’s; come on (ты)', 'part', 'grammar', 20, { tr: 'davay', forms: ['давайте'] }),
  ],
  verbs: [
    { inf: 'учиться', gloss: 'to study (be a student)', type: '2nd conjugation, reflexive', tenses: { present: ['учусь', 'учишься', 'учится', 'учимся', 'учитесь', 'учатся'] } },
  ],
  grammar: [
    { id: 'ru-possessives-adjectives', u: 16, level: 'A1', title: 'Possessives and adjective agreement', summary: 'мой / моя / моё / мои agree with the noun; его, её, их never change; adjectives end in -ый / -ая / -ое / -ые.',
      body: ['**мой, твой, наш, ваш** agree with the thing owned: *мой брат, моя сестра, моё письмо, мои друзья*.', '**его** (his), **её** (her), **их** (their) never change: *её брат, её сестра, их дети*.', '**Adjectives** in the nominative: masculine **-ый / -ий / -ой** (*новый, хороший, большой*), feminine **-ая / -яя** (*новая*), neuter **-ое / -ее** (*новое*), plural **-ые / -ие** (*новые, хорошие*). After к, г, х, ж, ш, щ, ч write **и**, not ы.'],
      examples: [['Это мой брат, а это моя сестра.', 'Eto moy brat, a eto moya sestra — This is my brother, and this is my sister.'], ['У меня новая машина и старый велосипед.', 'U menya novaya mashina i staryy velosiped — I have a new car and an old bicycle.']],
      mistakes: [{ wrong: 'мой сестра', right: 'моя сестра', why: 'сестра is feminine.' }, { wrong: 'моя брат', right: 'мой брат', why: 'брат is masculine.' }],
      drills: [{ p: 'my sister: ___ сестра', a: ['моя', 'moya'] }, { p: 'new (n): ___ письмо', a: ['новое', 'novoye'] }, { p: 'our friends: ___ друзья', a: ['наши', 'nashi'] }, { p: 'her brother: ___ брат', a: ['её', 'ее', 'yeyo'] }] },
    { id: 'ru-genitive-numbers', u: 17, level: 'A2', title: 'The genitive and numbers', summary: 'Genitive singular: -а / -я (m, n), -ы / -и (f); used for “of”, after без, для, из, у, после, and after numbers 2–4; 5 and above take the genitive plural.',
      body: ['**Genitive singular**: masculine and neuter **-а / -я** (*брат → брата, окно → окна*), feminine **-ы / -и** (*сестра → сестры, неделя → недели*).', 'Uses: possession (*машина брата* — my brother’s car), after **без, для, из, у, после, до, около**, and after *нет* (*нет времени*).', '**Numbers**: 1 (and 21, 31…) + nominative singular: *один рубль*; 2, 3, 4 + **genitive singular**: *два рубля, три комнаты*; 5–20 (and 25…) + **genitive plural**: *пять рублей, десять комнат*. For age: *год, года, лет*: *мне двадцать один год, двадцать два года, двадцать пять лет*.'],
      examples: [['Это машина моего брата.', 'Eto mashina moyego brata — This is my brother’s car.'], ['Я пью кофе без сахара.', 'Ya p’yu kofe bez sakhara — I drink coffee without sugar.'], ['Мне двадцать пять лет.', 'Mne dvadtsat’ pyat’ let — I’m twenty-five.']],
      mistakes: [{ wrong: 'два рубль', right: 'два рубля', why: '2–4 take the genitive singular.' }, { wrong: 'пять года', right: 'пять лет', why: 'After 5 and above, the genitive plural: лет.' }],
      drills: [{ p: 'two roubles: два ___', a: ['рубля', 'rublya'] }, { p: 'five roubles: пять ___', a: ['рублей', 'rubley'] }, { p: 'without sugar: без ___', a: ['сахара', 'sakhara'] }, { p: 'three rooms: три ___', a: ['комнаты', 'komnaty'] }] },
    { id: 'ru-sya-verbs', u: 18, level: 'A2', title: 'Verbs in -ся', summary: 'Add -ся after a consonant and -сь after a vowel: учусь, учишься, учится, учимся, учитесь, учатся.',
      body: ['Many verbs end in **-ся**: reflexive (*одеваться* — to get dressed), reciprocal (*встречаться* — to meet each other), or simply intransitive (*начинаться* — to begin: *Фильм начинается*).', 'Conjugate the verb normally and add **-ся** after a consonant, **-сь** after a vowel: *я учусь, ты учишься, он учится, мы учимся, вы учитесь, они учатся*.', '*учиться* (be a student, study somewhere) vs *изучать* (study a subject): *Я учусь в университете. Я изучаю историю.*'],
      verbTable: ['учиться'], tense: 'present',
      examples: [['Я учусь в университете.', 'Ya uchus’ v universitete — I study at university.'], ['Фильм начинается в восемь и заканчивается в десять.', 'Fil’m nachinayetsya v vosem’ i zakanchivayetsya v desyat’ — The film starts at eight and ends at ten.']],
      mistakes: [{ wrong: 'Я учуся.', right: 'Я учусь.', why: 'After a vowel the ending is -сь.' }],
      drills: [{ p: 'I study (be a student): я ___', a: ['учусь', 'uchus’', "uchus'", 'uchus'] }, { p: 'The film begins: Фильм ___', a: ['начинается', 'nachinayetsya'] }, { p: 'we study: мы ___', a: ['учимся', 'uchimsya'] }] },
    { id: 'ru-comparisons', u: 19, level: 'B1', title: 'Comparisons', summary: 'Short comparative in -ее (интереснее) or irregular (больше, лучше, дороже) + чем; самый + adjective = the most.',
      body: ['**Short comparative**: add **-ее** to the stem: *интересный → интереснее, быстрый → быстрее*. Common irregulars: *большой → больше, маленький → меньше, хороший → лучше, плохой → хуже, дорогой → дороже, дешёвый → дешевле*.', 'Use **чем** (than) with a comma, or the genitive without чем: *Москва больше, чем Казань* = *Москва больше Казани*.', '**Superlative**: *самый / самая / самое / самые* + adjective: *самый большой город*.'],
      examples: [['Эта книга интереснее, чем фильм.', 'Eta kniga interesneye, chem fil’m — This book is more interesting than the film.'], ['Москва — самый большой город России.', 'Moskva – samyy bol’shoy gorod Rossii — Moscow is the biggest city in Russia.']],
      mistakes: [{ wrong: 'более лучше', right: 'лучше', why: 'лучше is already comparative.' }],
      drills: [{ p: 'better: ___', a: ['лучше', 'luchshe'] }, { p: 'more interesting: ___', a: ['интереснее', 'interesneye'] }, { p: 'the biggest city: ___ большой город', a: ['самый', 'samyy'] }] },
    { id: 'ru-imperative', u: 20, level: 'B1', title: 'The imperative', summary: 'From the present stem: чита-ют → читай(те); говор-ят → говори(те); add -те for вы. Perfective for one request (Скажите!), imperfective for invitations and ongoing actions (Садитесь!).',
      body: ['Take the present / future stem (the они form minus the ending). After a vowel add **-й**: *читают → читай*; after a consonant add **-и** (if the я form is stressed on the ending) or **-ь**: *говорят → говори, сядут → сядь*. For **вы** add **-те**: *читайте, говорите, сядьте*.', '**Aspect**: perfective for a single concrete request (*Скажите, пожалуйста…, Подождите минуту*); imperfective for invitations, polite offers and ongoing or repeated actions (*Садитесь! Проходите! Говорите медленнее*).', '**давай(те)** + perfective future or infinitive = “let’s”: *Давай пойдём в кино. Давайте начнём.*'],
      examples: [['Скажите, пожалуйста, где метро?', 'Skazhite, pozhaluysta, gde metro — Excuse me, where is the metro?'], ['Говорите медленнее, пожалуйста.', 'Govorite medlenneye, pozhaluysta — Please speak more slowly.'], ['Давайте начнём.', 'Davayte nachnyom — Let’s begin.']],
      mistakes: [{ wrong: 'Читайся!', right: 'Читай!', why: 'Only -ся verbs keep -ся/-сь in the imperative: учись, садись.' }],
      drills: [{ p: 'Read! (ты): ___', a: ['читай', 'chitay'] }, { p: 'Speak! (вы): ___', a: ['говорите', 'govorite'] }, { p: 'Wait! (вы): ___', a: ['подождите', 'podozhdite'] }, { p: 'Let’s begin: ___ начнём', a: ['давайте', 'davayte'] }] },
  ],
  dialogues: [
    { u: 17, level: 'A2', title: 'At the market', lines: [['A', 'Сколько стоят яблоки?', 'Skol’ko stoyat yabloki — How much are the apples?'], ['B', 'Сто двадцать рублей за килограмм.', 'Sto dvadtsat’ rubley za kilogramm — A hundred and twenty roubles a kilo.'], ['A', 'Дайте, пожалуйста, два килограмма.', 'Dayte, pozhaluysta, dva kilogramma — Two kilos, please.'], ['B', 'Пожалуйста. Двести сорок рублей.', 'Pozhaluysta. Dvesti sorok rubley — Here you are. Two hundred and forty roubles.']],
      qs: [{ q: 'How many kilos does A buy?', a: ['two', '2', 'two kilos'] }, { q: 'How much does A pay?', a: ['240', '240 roubles', 'two hundred and forty roubles', 'two hundred and forty'] }] },
    { u: 19, level: 'B1', title: 'Which city?', lines: [['A', 'Что тебе больше нравится: Москва или Петербург?', 'Chto tebe bol’she nravitsya: Moskva ili Peterburg — Which do you like more, Moscow or St Petersburg?'], ['B', 'Петербург красивее, но Москва интереснее.', 'Peterburg krasiveye, no Moskva interesneye — St Petersburg is more beautiful, but Moscow is more interesting.'], ['A', 'А где жить дешевле?', 'A gde zhit’ deshevle — And where is it cheaper to live?'], ['B', 'Наверное, в Петербурге. Москва — самый дорогой город.', 'Navernoye, v Peterburge. Moskva – samyy dorogoy gorod — Probably in St Petersburg. Moscow is the most expensive city.']],
      qs: [{ q: 'Which city does B find more beautiful?', a: ['st petersburg', 'petersburg', 'saint petersburg'] }, { q: 'Which is the most expensive city?', a: ['moscow'] }] },
  ],
};

export const EXT_RU_MORE = { ru };
