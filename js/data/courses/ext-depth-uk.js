import { V } from './_make.js';

// Ukrainian B2 → C1 depth: reported speech, verbal adverbs, connectors, argument structure, hedging and polite
// disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_UK = {
  uk: {
    units: [
      { n: 26, level: 'B2', title: 'Він сказав, що…: reported speech', goal: 'Report what people said and asked.', can: ['Use що after сказати, пояснити', 'Report yes/no questions with чи'] },
      { n: 27, level: 'B2', title: 'Читаючи, прочитавши: verbal adverbs', goal: 'Say “while doing” and “having done”.', can: ['Use -ючи / -учи for “while”', 'Use -вши / -вшись for “having done”'] },
      { n: 28, level: 'B2', title: 'Хоча, щоб, незважаючи на: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use хоча … все одно', 'Use щоб for purpose', 'Use незважаючи на and навіть'] },
      { n: 29, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use з одного боку … з іншого боку', 'Use на мою думку, отже, підсумовуючи'] },
      { n: 30, level: 'C1', title: 'Мабуть, вважається: hedging', goal: 'Express degrees of certainty.', can: ['Use мабуть, можливо, здається', 'Use вважається, що and за оцінками'] },
      { n: 31, level: 'C1', title: 'Дозвольте не погодитися: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with звісно … проте', 'Disagree with дозвольте не погодитися'] },
    ],
    vocab: [
      V('сказати', 'to say (perfective)', 'v', 'essentials', 26, { tr: 'skazaty' }), V('запитати', 'to ask (perfective)', 'v', 'essentials', 26, { tr: 'zapytaty' }), V('пояснити', 'to explain (perfective)', 'v', 'academic', 26, { tr: 'poiasnyty' }), V('новина', 'piece of news', 'n', 'academic', 26, { tr: 'novyna' }),
      V('читаючи', 'while reading', 'adv', 'grammar', 27, { tr: 'chytaiuchy' }), V('йдучи', 'while walking', 'adv', 'grammar', 27, { tr: 'yduchy' }), V('прочитавши', 'having read', 'adv', 'grammar', 27, { tr: 'prochytavshy' }), V('повернувшись', 'having returned', 'adv', 'grammar', 27, { tr: 'povernuvshys’' }),
      V('хоча', 'although', 'conj', 'academic', 28, { tr: 'khocha' }), V('навіть', 'even', 'adv', 'academic', 28, { tr: 'navit’' }),
      V('по-перше', 'firstly', 'adv', 'academic', 29, { tr: 'po-pershe' }), V('по-друге', 'secondly', 'adv', 'academic', 29, { tr: 'po-druhe' }), V('підсумовуючи', 'to sum up', 'adv', 'academic', 29, { tr: 'pidsumovuiuchy' }), V('аргумент', 'argument', 'n', 'academic', 29, { tr: 'arhument' }),
      V('можливо', 'possibly; perhaps', 'adv', 'academic', 30, { tr: 'mozhlyvo' }), V('здається', 'it seems', 'v', 'academic', 30, { tr: 'zdaietsia' }), V('вважається', 'it is believed; is considered', 'v', 'academic', 30, { tr: 'vvazhaietsia' }),
      V('звісно', 'of course', 'adv', 'academic', 31, { tr: 'zvisno' }), V('погоджуватися', 'to agree', 'v', 'academic', 31, { tr: 'pohodzhuvatysia' }), V('заперечення', 'objection', 'n', 'academic', 31, { tr: 'zaperechennia' }),
    ],
    grammar: [
      { id: 'uk-depth-reported', u: 26, level: 'B2', title: 'Reported speech with що and чи', summary: 'Він сказав, що прийде завтра (he said he would come tomorrow); Вона запитала, чи я говорю українською (she asked whether I speak Ukrainian).',
        body: ['**що** introduces reported statements: *Він сказав, що …*, *Вона пояснила, що …*.', '**Tense stays** as in the original words: “I will come” → *Він сказав, що прийде*.', '**Yes/no questions** take *чи*: *Вона запитала, чи я говорю українською*; question words stay: *Я не знаю, де він живе*.'],
        examples: [['Він сказав, що прийде завтра.', 'Vin skazav, shcho pryide zavtra. — He said that he would come tomorrow.'], ['Вона запитала, чи я говорю українською.', 'Vona zapytala, chy ya hovoriu ukrainskoiu. — She asked whether I speak Ukrainian.'], ['Я не знаю, де він живе.', 'Ya ne znaiu, de vin zhyve. — I don’t know where he lives.']],
        drills: [{ p: 'He said that…: Він сказав, ___ …', a: ['що', 'shcho'] }, { p: 'whether: ___', a: ['чи', 'chy'] }],
        mistakes: [{ wrong: 'Вона запитала, що я говорю українською.', right: 'Вона запитала, чи я говорю українською.', why: 'Reported yes/no questions use чи, not що.' }] },
      { id: 'uk-depth-adverbs', u: 27, level: 'B2', title: 'Verbal adverbs: читаючи, прочитавши', summary: 'Йдучи додому, я купив хліб (on my way home I bought bread); Прочитавши лист, вона заплакала (having read the letter, she cried).',
        body: ['**While doing** (from imperfective verbs): *-ючи / -учи*: *читаючи*, *йдучи*, *слухаючи*.', '**Having done** (from perfective verbs): *-вши*, and *-вшись* for reflexives: *прочитавши*, *повернувшись*.', '**Same subject**: the verbal adverb and the main verb must share a subject.'],
        examples: [['Йдучи додому, я купив хліб.', 'Yduchy dodomu, ya kupyv khlib. — On my way home I bought bread.'], ['Прочитавши лист, вона заплакала.', 'Prochytavshy lyst, vona zaplakala. — Having read the letter, she began to cry.']],
        drills: [{ p: 'while reading: ___', a: ['читаючи', 'chytaiuchy'] }, { p: 'having read: ___', a: ['прочитавши', 'prochytavshy'] }] },
      { id: 'uk-depth-connectors', u: 28, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Хоча йшов дощ, ми все одно пішли гуляти (although it was raining, we still went for a walk); щоб (so that); незважаючи на (despite).',
        body: ['**Although**: *хоча …, (все одно) …*; **however**: *проте*, *однак*.', '**Purpose**: *щоб* + infinitive (same subject) or + past form (different subject): *Я встаю рано, щоб не запізнитися*; *Я сказав це, щоб ти знав*.', '**Despite**: *незважаючи на* + accusative; **even**: *навіть*.'],
        examples: [['Хоча йшов дощ, ми все одно пішли гуляти.', 'Khocha ishov doshch, my vse odno pishly huliaty. — Although it was raining, we still went for a walk.'], ['Я встаю рано, щоб не запізнитися.', 'Ya vstaiu rano, shchob ne zapiznytysia. — I get up early so as not to be late.'], ['Незважаючи на дощ, матч відбувся.', 'Nezvazhaiuchy na doshch, match vidbuvsia. — Despite the rain, the match took place.']],
        drills: [{ p: 'although: ___', a: ['хоча', 'khocha'] }, { p: 'so that: ___', a: ['щоб', 'shchob'] }, { p: 'despite: ___ на', a: ['незважаючи', 'nezvazhaiuchy'] }],
        mistakes: [{ wrong: 'Я сказав це, щоб ти знаєш.', right: 'Я сказав це, щоб ти знав.', why: 'With a different subject, щоб takes the past-tense form.' }] },
      { id: 'uk-depth-argument', u: 29, level: 'C1', title: 'Structuring an argument', summary: 'По-перше, по-друге; з одного боку … з іншого боку; на мою думку; отже; підсумовуючи.',
        body: ['**Ordering**: *по-перше, по-друге, крім того* (besides), *нарешті* (finally).', '**Balancing**: *з одного боку …, з іншого боку …*.', '**Positioning**: *на мою думку* (in my view), *наприклад* (for example), *отже* (therefore), *підсумовуючи* (to sum up), *варто зазначити, що* (it is worth noting that).'],
        examples: [['З одного боку, велике місто дає роботу, з іншого боку, життя там дороге.', 'Z odnoho boku, velyke misto daie robotu, z inshoho boku, zhyttia tam dorohe. — On the one hand a big city gives work; on the other, life there is expensive.'], ['На мою думку, освіта найважливіша.', 'Na moiu dumku, osvita naivazhlyvisha. — In my view, education matters most.']],
        drills: [{ p: 'firstly: ___', a: ['по-перше', 'po-pershe'] }, { p: 'therefore: ___', a: ['отже', 'otzhe'] }] },
      { id: 'uk-depth-hedging', u: 30, level: 'C1', title: 'Hedging and degrees of certainty', summary: 'Мабуть (probably), можливо (perhaps), здається (it seems), вважається, що … (it is believed that …), за оцінками (according to estimates).',
        body: ['**Probability**: *напевно* (surely), *мабуть* (probably), *можливо* (perhaps), *навряд чи* (hardly).', '**Seeming**: *здається, …*, *схоже, що …*.', '**Formal distance**: *вважається, що …*, *за оцінками …*, *як відомо* (as is known).'],
        examples: [['Здається, зустріч перенесуть.', 'Zdaietsia, zustrich perenesut’. — It seems the meeting will be postponed.'], ['Вважається, що цьому храму тисяча років.', 'Vvazhaietsia, shcho tsomu khramu tysiacha rokiv. — This church is believed to be a thousand years old.']],
        drills: [{ p: 'probably: ___', a: ['мабуть', 'mabut’', "mabut'", 'mabut'] }, { p: 'it is believed that: ___, що', a: ['вважається', 'vvazhaietsia'] }] },
      { id: 'uk-depth-disagree', u: 31, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Звісно, це дорого, проте … (of course it’s expensive, but …); Дозвольте не погодитися (allow me to disagree); Я розумію ваше заперечення, але … .',
        body: ['**Concede, then counter**: *Звісно … , проте …*, *Згоден / згодна, але …*.', '**Disagree politely**: *Дозвольте не погодитися*, *Я б подивився на це інакше* (I would look at it differently).', '**Steer the discussion**: *Повернімося до головного* (let’s get back to the main point), *Що ви пропонуєте?*'],
        examples: [['Звісно, це дорого, проте це окупиться.', 'Zvisno, tse doroho, prote tse okupyt’sia. — Of course it’s expensive, but it will pay off.'], ['Дозвольте не погодитися з вами.', 'Dozvol’te ne pohodytysia z vamy. — Allow me to disagree with you.']],
        drills: [{ p: 'of course: ___', a: ['звісно', 'zvisno'] }, { p: 'objection: ___', a: ['заперечення', 'zaperechennia'] }] },
    ],
    texts: [
      { title: 'Онлайн-навчання: думка', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['З одного боку, онлайн-навчання відкрило доступ до освіти для учнів у селах, з іншого боку, не в кожному домі є добрий інтернет.', 'Z odnoho boku, onlain-navchannia vidkrylo dostup do osvity dlia uchniv u selakh, z inshoho boku, ne v kozhnomu domi ye dobryi internet. — On the one hand, online learning opened access to education for pupils in villages; on the other, not every home has good internet.'], ['Хоча з відео можна багато чого навчитися, учителя ніщо не замінить.', 'Khocha z video mozhna bahato choho navchytysia, uchytelia nishcho ne zaminyt’. — Although you can learn a great deal from videos, nothing can replace a teacher.'], ['Отже, на мою думку, найкраще поєднувати обидва способи.', 'Otzhe, na moiu dumku, naikrashche poiednuvaty obydva sposoby. — So, in my view, it is best to combine both approaches.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both approaches', 'both', 'a mix'] }] },
    ],
  },
};
