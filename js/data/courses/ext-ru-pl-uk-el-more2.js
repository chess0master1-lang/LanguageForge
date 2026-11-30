// Russian units 21–22 (time and dates; prefixed verbs of motion), Polish units 18–19 (time and dates; comparison),
// Ukrainian units 14–15 (time and dates; comparison) and Greek unit 16 (time and dates). Transliteration follows each
// course’s existing style. Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const ru = {
  units: [
    { n: 21, level: 'A1', title: 'Который час? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say час, два часа, пять часов and в три часа', 'Say половина четвёртого (3:30) and без четверти четыре (3:45)', 'Give dates: двенадцатое октября, двенадцатого октября'] },
    { n: 22, level: 'B1', title: 'Пришёл, ушёл, перешёл: prefixed verbs of motion', goal: 'Say exactly how someone came, went, crossed or dropped in.', can: ['Use при-, у-, в-, вы-, пере-, за-, до-, под-', 'Pair them: прийти / приходить, уехать / уезжать', 'Choose the right preposition: в / из, к / от, через, до'] },
  ],
  vocab: [
    V('который час', 'what time is it?', 'phrase', 'time', 21, { tr: 'kotoryy chas' }), V('половина', 'half', 'n', 'time', 21, { tr: 'polovina' }), V('четверть', 'quarter', 'n', 'time', 21, { tr: 'chetvert’' }),
    V('число', 'date; number', 'n', 'time', 21, { tr: 'chislo' }), V('утра', 'in the morning (with times)', 'phrase', 'time', 21, { tr: 'utra' }), V('вечера', 'in the evening (with times)', 'phrase', 'time', 21, { tr: 'vechera' }),
    V('уйти', 'to leave (on foot)', 'v', 'travel', 22, { tr: 'uyti', forms: ['уходить'] }),
    V('приехать', 'to arrive (by vehicle)', 'v', 'travel', 22, { tr: 'priyekhat’', forms: ['приезжать'] }),
    V('перейти', 'to cross (on foot)', 'v', 'travel', 22, { tr: 'pereyti' }), V('зайти', 'to drop in; call in', 'v', 'travel', 22, { tr: 'zayti' }), V('выйти', 'to go out; get off', 'v', 'travel', 22, { tr: 'vyyti' }),
  ],
  grammar: [
    { id: 'ru-time-dates', u: 21, level: 'A1', title: 'Time and dates', summary: 'Который час? — Час, два часа, пять часов; at = в (в три часа); past the hour counts towards the next one: половина четвёртого (3:30), четверть четвёртого (3:15); to: без четверти четыре (3:45); dates: Сегодня двенадцатое октября, on a date: двенадцатого октября; в понедельник, по понедельникам.',
      body: ['**What time is it?** *Который час?* or *Сколько времени?* — *Час* (1:00), *два / три / четыре часа*, *пять часов*. **At**: **в**: *в три часа*. Part of the day: *утра, дня, вечера, ночи*: *в семь вечера*.', 'Minutes past count towards the **next** hour, named by its ordinal in the genitive: *пять минут четвёртого* (3:05), *четверть четвёртого* (3:15), *половина четвёртого* (3:30). To the hour: *без четверти четыре* (3:45), *без пяти четыре*. Plain digital style is common too: *три тридцать*.', '**Dates**: *Какое сегодня число? — Сегодня двенадцатое октября* (neuter ordinal + month in the genitive). **On** a date, the ordinal goes into the genitive: *двенадцатого октября*. Years: *в 2024 году*.', '**Days and months**: *в понедельник* (on Monday), *по понедельникам* (on Mondays), *в мае*.'],
      examples: [['Который час? Половина четвёртого.', 'Kotoryy chas? Polovina chetvyortogo. — What time is it? Half past three.'], ['Встреча в понедельник в десять утра.', 'Vstrecha v ponedel’nik v desyat’ utra. — The meeting is on Monday at ten in the morning.'], ['Я родился двенадцатого октября.', 'Ya rodilsya dvenadtsatogo oktyabrya. — I was born on the twelfth of October.']],
      mistakes: [{ wrong: 'половина три (meaning 3:30)', right: 'половина четвёртого', why: 'Russian counts towards the next hour: half of the fourth hour.' }, { wrong: 'пять часа', right: 'пять часов', why: 'After пять and above, час takes the genitive plural: часов.' }],
      drills: [{ p: 'at three o’clock: ___ три часа', a: ['в', 'v'] }, { p: 'five o’clock: пять ___', a: ['часов', 'chasov'] }, { p: '3:30: половина ___', a: ['четвёртого', 'четвертого', 'chetvyortogo', 'chetvertogo'] }, { p: 'on Mondays: по ___', a: ['понедельникам', 'ponedel’nikam', 'ponedelnikam'] }] },
    { id: 'ru-prefixed-motion', u: 22, level: 'B1', title: 'Prefixed verbs of motion', summary: 'Prefixes on идти (-йти) / ходить and ехать / -езжать: при- (arrive), у- (leave), в- (enter), вы- (exit), пере- (cross), за- (drop in), до- (reach), под- (approach), про- (pass); with a prefix they form ordinary aspect pairs: прийти / приходить, уехать / уезжать.',
      body: ['A prefix adds direction: **при-** arrive (*пришёл, приехал*), **у-** leave (*ушёл, уехал*), **в-** go in (*вошёл*), **вы-** go out (*вышел*, stress on вы-), **пере-** cross (*перешёл*), **за-** drop in (*зашёл*), **до-** reach (*дошёл*), **под-** approach (*подошёл*), **про-** pass by or through (*прошёл*).', 'With a prefix, *-йти* (perfective) pairs with *-ходить* (imperfective), and *-ехать* with *-езжать*: *прийти / приходить, уйти / уходить, приехать / приезжать, уехать / уезжать*. The spelling is *прийти* (not приидти).', 'Prepositions follow the direction: *в / на* + acc. (into), *из / с* + gen. (out of), *к* + dat. (to a person), *от* + gen. (away from), *через* + acc. (across), *до* + gen. (as far as).'],
      examples: [['Он пришёл домой в шесть, а в семь опять ушёл.', 'On prishyol domoy v shest’, a v sem’ opyat’ ushyol. — He came home at six and left again at seven.'], ['Мы перешли улицу и зашли в кафе.', 'My pereshli ulitsu i zashli v kafe. — We crossed the street and dropped into a café.'], ['Поезд уже ушёл?', 'Poyezd uzhe ushyol? — Has the train already left?']],
      mistakes: [{ wrong: 'приидти', right: 'прийти', why: 'при- + идти is spelled прийти.' }, { wrong: 'Он пришёл к Москву.', right: 'Он приехал в Москву.', why: 'Places take в / на + accusative (к + dative is for people), and travel by vehicle uses ехать.' }],
      drills: [{ p: 'He arrived (on foot): Он ___', a: ['пришёл', 'пришел', 'prishyol', 'prishel'] }, { p: 'She left (by car): Она ___', a: ['уехала', 'uyekhala', 'uekhala'] }, { p: 'We crossed the street: Мы ___ улицу', a: ['перешли', 'pereshli'] }, { p: 'I went out: Я ___', a: ['вышел', 'вышла', 'vyshel', 'vyshla'] }] },
  ],
  dialogues: [
    { u: 22, level: 'B1', title: 'On the way', lines: [['A', 'Алло, ты где? Ты уже вышел?', 'Allo, ty gde? Ty uzhe vyshel? — Hello, where are you? Have you left yet?'], ['B', 'Да, я уже подхожу к метро. Через десять минут приду.', 'Da, ya uzhe podkhozhu k metro. Cherez desyat’ minut pridu. — Yes, I’m just getting to the metro. I’ll be there in ten minutes.']],
      qs: [{ q: 'When will B arrive?', a: ['in ten minutes', 'ten minutes', '10 minutes', 'in 10 minutes'] }] },
  ],
};

const pl = {
  units: [
    { n: 18, level: 'A1', title: 'Która godzina? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Use ordinals for hours: pierwsza, druga, o trzeciej', 'Say kwadrans po trzeciej, wpół do czwartej, za kwadrans czwarta', 'Give dates: dwunastego października, w poniedziałek'] },
    { n: 19, level: 'A2', title: 'Lepszy, większy, najlepszy', goal: 'Compare people and things.', can: ['Form comparatives in -szy / -ejszy and with bardziej', 'Use niż (+ nominative) or od (+ genitive)', 'Use lepszy, gorszy, większy, mniejszy, naj-'] },
  ],
  vocab: [
    V('kwadrans', 'quarter of an hour', 'n', 'time', 18, {}), V('wpół do', 'half (towards the next hour): wpół do czwartej = 3:30', 'phrase', 'time', 18, {}), V('o której', 'at what time?', 'phrase', 'time', 18, {}),
    V('lepszy', 'better', 'adj', 'grammar', 19, {}), V('gorszy', 'worse', 'adj', 'grammar', 19, {}), V('większy', 'bigger', 'adj', 'grammar', 19, {}), V('najlepszy', 'the best', 'adj', 'grammar', 19, {}),
    V('niż', 'than', 'conj', 'grammar', 19, {}), V('coraz', 'more and more; increasingly', 'adv', 'grammar', 19, {}), V('lepiej', 'better (adverb)', 'adv', 'grammar', 19, {}),
  ],
  grammar: [
    { id: 'pl-time-dates', u: 18, level: 'A1', title: 'Time and dates', summary: 'Która godzina? — (Jest) pierwsza, druga, trzecia (ordinals); at = o + locative: o pierwszej, o trzeciej; kwadrans po trzeciej (3:15), wpół do czwartej (3:30), za kwadrans czwarta (3:45); dates: dwunasty października, on a date: dwunastego października; w poniedziałek.',
      body: ['**Która (jest) godzina?** Polish uses feminine **ordinals**: *(jest) pierwsza, druga, trzecia, czwarta*. **At**: **o** + locative: *o pierwszej, o trzeciej, o piątej*. Timetables use the 24-hour clock: *o piętnastej trzydzieści*.', 'Minutes: *pięć po trzeciej* (3:05), *kwadrans po trzeciej* (3:15), **wpół do czwartej** (3:30, “half to the fourth”), *za kwadrans czwarta* (3:45).', '**Dates**: *Dzisiaj jest dwunasty października*; **on** a date: genitive *dwunastego października*. Years: *w 2024 roku*.', '**Days**: *w poniedziałek* (on Monday), *w poniedziałki* (on Mondays); months: *w maju*.'],
      examples: [['Która godzina? Wpół do czwartej.', 'What time is it? Half past three.'], ['Spotkanie jest w poniedziałek o dziesiątej rano.', 'The meeting is on Monday at ten in the morning.'], ['Urodziłem się dwunastego października.', 'I was born on the twelfth of October.']],
      mistakes: [{ wrong: 'wpół do trzeciej (meaning 3:30)', right: 'wpół do czwartej', why: 'Polish names the half hour by the coming hour: wpół do czwartej is 3:30.' }, { wrong: 'o trzy', right: 'o trzeciej', why: 'Clock times use ordinals in the locative after o.' }],
      drills: [{ p: 'at three: o ___', a: ['trzeciej'] }, { p: '3:30: wpół do ___', a: ['czwartej'] }, { p: 'on Monday: ___ poniedziałek', a: ['w'] }, { p: 'quarter past three: ___ po trzeciej', a: ['kwadrans'] }] },
    { id: 'pl-comparison', u: 19, level: 'A2', title: 'Comparatives and superlatives', summary: '-szy / -ejszy (tani → tańszy, ciepły → cieplejszy) or bardziej + adjective; irregular dobry → lepszy, zły → gorszy, duży → większy, mały → mniejszy; superlative naj-; than = niż + nominative or od + genitive; adverbs lepiej, gorzej, szybciej.',
      body: ['**Comparative**: **-szy** or **-ejszy**: *tani → tańszy, nowy → nowszy, ciepły → cieplejszy*. Long adjectives use **bardziej / mniej**: *bardziej interesujący*.', 'Irregular: *dobry → lepszy, zły → gorszy, duży → większy, mały → mniejszy*.', '**Superlative**: **naj-** + comparative: *najlepszy, największy, najbardziej interesujący*.', '**Than**: **niż** + nominative (*większy niż Kraków*) or **od** + genitive (*większy od Krakowa*). Adverbs: *lepiej, gorzej, szybciej*; *coraz lepiej* (better and better).'],
      examples: [['Warszawa jest większa niż Kraków.', 'Warsaw is bigger than Kraków.'], ['To najlepsza restauracja w mieście.', 'This is the best restaurant in town.'], ['Mówisz po polsku coraz lepiej!', 'Your Polish is getting better and better!']],
      mistakes: [{ wrong: 'bardziej dobry', right: 'lepszy', why: 'dobry has an irregular comparative: lepszy.' }, { wrong: 'większy niż Krakowa', right: 'większy niż Kraków', why: 'niż takes the nominative; od takes the genitive.' }],
      drills: [{ p: 'better (adj, m): ___', a: ['lepszy'] }, { p: 'bigger than Kraków: większy ___ Kraków', a: ['niż', 'niz'] }, { p: 'the best (m): ___', a: ['najlepszy'] }, { p: 'better (adverb): ___', a: ['lepiej'] }] },
  ],
  dialogues: [
    { u: 18, level: 'A1', title: 'At the station', lines: [['A', 'Przepraszam, o której odjeżdża pociąg do Krakowa?', 'Excuse me, what time does the train to Kraków leave?'], ['B', 'O piętnastej dwadzieścia, z peronu drugiego.', 'At 15:20, from platform two.']],
      qs: [{ q: 'When does the train leave?', a: ['15:20', '3:20', 'at 15:20', 'twenty past three'] }, { q: 'Which platform?', a: ['two', '2', 'platform two', 'platform 2'] }] },
  ],
};

const uk = {
  units: [
    { n: 14, level: 'A1', title: 'Котра година? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Use ordinals for hours: перша, друга, о третій', 'Say чверть на четверту, пів на четверту, за чверть четверта', 'Give dates: дванадцятого жовтня, у понеділок'] },
    { n: 15, level: 'A2', title: 'Кращий, більший, найкращий', goal: 'Compare people and things.', can: ['Form comparatives in -ший / -іший and with більш', 'Use ніж or за + accusative', 'Use кращий, гірший, більший, менший, най-'] },
  ],
  vocab: [
    V('котра година', 'what time is it?', 'phrase', 'time', 14, { tr: 'kotra hodyna' }), V('пів', 'half', 'n', 'time', 14, { tr: 'piv' }), V('чверть', 'quarter', 'n', 'time', 14, { tr: 'chvert’' }),
    V('число', 'date; number', 'n', 'time', 14, { tr: 'chyslo' }), V('понеділок', 'Monday', 'n', 'time', 14, { tr: 'ponedilok' }), V('ранку', 'in the morning (with times)', 'phrase', 'time', 14, { tr: 'ranku' }),
    V('кращий', 'better', 'adj', 'grammar', 15, { tr: 'krashchyi' }), V('гірший', 'worse', 'adj', 'grammar', 15, { tr: 'hirshyi' }), V('більший', 'bigger', 'adj', 'grammar', 15, { tr: 'bil’shyi' }),
    V('найкращий', 'the best', 'adj', 'grammar', 15, { tr: 'naikrashchyi' }), V('ніж', 'than', 'conj', 'grammar', 15, { tr: 'nizh' }), V('дедалі', 'more and more', 'adv', 'grammar', 15, { tr: 'dedali' }),
  ],
  grammar: [
    { id: 'uk-time-dates', u: 14, level: 'A1', title: 'Time and dates', summary: 'Котра година? — Перша, друга, третя (ordinals); at = о / об + locative: о третій, об одинадцятій; чверть на четверту (3:15), пів на четверту (3:30), за чверть четверта (3:45); dates: дванадцяте жовтня, on a date: дванадцятого жовтня; у понеділок, по понеділках.',
      body: ['**Котра година?** Ukrainian uses feminine **ordinals**: *перша, друга, третя, четверта* (година). **At**: **о / об** + locative: *о першій, о третій, об одинадцятій*.', 'Minutes look towards the coming hour: *п’ять хвилин на четверту* (3:05), *чверть на четверту* (3:15), **пів на четверту** (3:30). To the hour: *за чверть четверта* (3:45). Plain digital style: *п’ятнадцята тридцять*.', '**Dates**: *Яке сьогодні число? — Сьогодні дванадцяте жовтня*; **on** a date: genitive *дванадцятого жовтня*. Years: *у 2024 році*.', '**Days**: *у понеділок* (on Monday), *по понеділках* (on Mondays); months: *у травні*.'],
      examples: [['Котра година? Пів на четверту.', 'Kotra hodyna? Piv na chetvertu. — What time is it? Half past three.'], ['Зустріч у понеділок о десятій ранку.', 'Zustrich u ponedilok o desiatii ranku. — The meeting is on Monday at ten in the morning.'], ['Я народився дванадцятого жовтня.', 'Ia narodyvsia dvanadtsiatoho zhovtnia. — I was born on the twelfth of October.']],
      mistakes: [{ wrong: 'пів на третю (meaning 3:30)', right: 'пів на четверту', why: 'Ukrainian names the half hour by the coming hour: пів на четверту is 3:30.' }, { wrong: 'о три', right: 'о третій', why: 'Clock times use ordinals in the locative after о.' }],
      drills: [{ p: 'at three: о ___', a: ['третій', 'tretii'] }, { p: '3:30: пів на ___', a: ['четверту', 'chetvertu'] }, { p: 'on Mondays: по ___', a: ['понеділках', 'ponedilkakh'] }, { p: 'What time is it? ___ година?', a: ['котра', 'Котра', 'kotra'] }] },
    { id: 'uk-comparison', u: 15, level: 'A2', title: 'Comparatives and superlatives', summary: '-ший / -іший (новий → новіший, теплий → тепліший) or більш + adjective; irregular добрий / гарний → кращий, поганий → гірший, великий → більший, малий → менший; superlative най-; than = ніж or за + accusative.',
      body: ['**Comparative**: **-ший** or **-іший**: *новий → новіший, теплий → тепліший, дешевий → дешевший*. Or **більш / менш** + adjective: *більш цікавий*.', 'Irregular: *добрий, гарний → кращий; поганий → гірший; великий → більший; малий → менший*.', '**Superlative**: **най-** + comparative: *найкращий, найбільший*.', '**Than**: **ніж** (*більший, ніж Львів*) or **за** + accusative (*більший за Львів*). Adverbs: *краще, гірше*; *дедалі краще* (better and better).'],
      examples: [['Київ більший, ніж Львів.', 'Kyiv bil’shyi, nizh L’viv. — Kyiv is bigger than Lviv.'], ['Це найкращий ресторан у місті.', 'Tse naikrashchyi restoran u misti. — This is the best restaurant in town.'], ['Ти говориш українською дедалі краще!', 'Ty hovorysh ukrainskoiu dedali krashche! — Your Ukrainian is getting better and better!']],
      mistakes: [{ wrong: 'більш добрий', right: 'кращий', why: 'добрий and гарний have the irregular comparative кращий.' }],
      drills: [{ p: 'better (adj, m): ___', a: ['кращий', 'krashchyi'] }, { p: 'bigger than Lviv: більший, ___ Львів', a: ['ніж', 'nizh'] }, { p: 'the best (m): ___', a: ['найкращий', 'naikrashchyi'] }] },
  ],
  dialogues: [
    { u: 14, level: 'A1', title: 'At the station', lines: [['A', 'Вибачте, о котрій відправляється потяг до Львова?', 'Vybachte, o kotrii vidpravliaietsia potiah do L’vova? — Excuse me, what time does the train to Lviv leave?'], ['B', 'О пів на восьму, з другої платформи.', 'O piv na vos’mu, z druhoi platformy. — At half past seven, from platform two.']],
      qs: [{ q: 'When does the train leave?', a: ['7:30', 'half past seven', 'at half past seven'] }, { q: 'Which platform?', a: ['two', '2', 'platform two', 'platform 2'] }] },
  ],
};

const el = {
  units: [
    { n: 16, level: 'A1', title: 'Τι ώρα είναι; Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say μία, δύο, τρεις (η ώρα) and στις τρεις', 'Say και τέταρτο, και μισή, παρά τέταρτο', 'Give dates and days: στις δώδεκα Οκτωβρίου, τη Δευτέρα'] },
  ],
  vocab: [
    V('μισή', 'half', 'adj', 'time', 16, { tr: 'misí' }), V('τέταρτο', 'quarter', 'n', 'time', 16, { tr: 'tétarto' }), V('παρά', 'to (before the hour); despite', 'prep', 'time', 16, { tr: 'pará' }),
    V('στις', 'at (with times and dates)', 'prep', 'time', 16, { tr: 'stis' }), V('η ημερομηνία', 'the date', 'n', 'time', 16, { tr: 'i imerominía' }), V('τη Δευτέρα', 'on Monday', 'phrase', 'time', 16, { tr: 'ti Deftéra' }),
  ],
  grammar: [
    { id: 'el-time-dates', u: 16, level: 'A1', title: 'Time and dates', summary: 'Τι ώρα είναι; — Είναι μία, δύο, τρεις (feminine, agreeing with ώρα); at = στη μία, στις τρεις; και τέταρτο (quarter past), και μισή (half past), παρά τέταρτο (quarter to); dates: στις δώδεκα Οκτωβρίου, την πρώτη Μαΐου; τη Δευτέρα (on Monday), τις Δευτέρες (on Mondays).',
      body: ['**Τι ώρα είναι;** Hours agree with the feminine *ώρα*: *Είναι μία, δύο, τρεις, τέσσερις …* **At**: *στη μία, στις τρεις*.', 'Minutes: *και πέντε, και τέταρτο* (quarter past), *και μισή* (half past), *παρά είκοσι, παρά τέταρτο* (quarter to): *τέσσερις παρά τέταρτο* (3:45). *το πρωί, το μεσημέρι, το απόγευμα, το βράδυ*.', '**Dates**: cardinal number + month in the genitive: *στις δώδεκα Οκτωβρίου*; the 1st uses the ordinal: *την πρώτη Μαΐου*.', '**Days**: accusative with the article: *τη Δευτέρα* (on Monday), *τις Δευτέρες* (on Mondays); months: *τον Μάιο*.'],
      examples: [['Τι ώρα είναι; Είναι τρεις και μισή.', 'Ti óra íne? Íne tris ke misí. — What time is it? It’s half past three.'], ['Η συνάντηση είναι τη Δευτέρα στις δέκα το πρωί.', 'I synántisi íne ti Deftéra stis déka to proí. — The meeting is on Monday at ten in the morning.'], ['Γεννήθηκα στις δώδεκα Οκτωβρίου.', 'Yeníthika stis dódeka Oktovríou. — I was born on the twelfth of October.']],
      mistakes: [{ wrong: 'στις μία', right: 'στη μία', why: 'One o’clock is singular: στη μία; other hours use στις.' }, { wrong: 'τρία και μισή', right: 'τρεις και μισή', why: 'Hours agree with the feminine ώρα: τρεις, τέσσερις.' }],
      drills: [{ p: 'at three: ___ τρεις', a: ['στις', 'stis'] }, { p: '3:30: τρεις και ___', a: ['μισή', 'μιση', 'misí', 'misi'] }, { p: 'quarter to four: τέσσερις ___ τέταρτο', a: ['παρά', 'παρα', 'pará', 'para'] }, { p: 'on Monday: ___ Δευτέρα', a: ['τη', 'την', 'ti', 'tin'] }] },
  ],
  dialogues: [
    { u: 16, level: 'A1', title: 'At the port', lines: [['A', 'Συγγνώμη, τι ώρα φεύγει το πλοίο για την Αίγινα;', 'Signómi, ti óra févyi to plío ya tin Éyina? — Excuse me, what time does the boat to Aegina leave?'], ['B', 'Στις δέκα και τέταρτο.', 'Stis déka ke tétarto. — At a quarter past ten.']],
      qs: [{ q: 'When does the boat leave?', a: ['10:15', 'a quarter past ten', 'quarter past ten', 'at a quarter past ten'] }] },
  ],
};

export const EXT_RU_PL_UK_EL_MORE2 = { ru, pl, uk, el };
