// A questions unit (question words, yes / no questions, “why … because”) for Polish, Czech, Slovak, Slovene, Croatian,
// Serbian, Bulgarian, Ukrainian, Russian, Greek, Hebrew, Persian, Modern Standard Arabic, Levantine Arabic, Swahili,
// Irish and Welsh. Transliteration follows each course’s existing style. Authored for LanguageForge (original
// examples); pending native-speaker review.
import { V } from './_make.js';

const W = (t, g, extra) => V(t, g, 'adv', 'grammar', 0, extra || {});
function mk(id, n, title, can, vocab, summary, body, examples, drills, mistakes) {
  return {
    units: [{ n, level: 'A1', title, goal: 'Ask and answer questions with every question word.', can }],
    vocab: vocab.map(v => ({ ...v, u: n })),
    grammar: [{ id, u: n, level: 'A1', title: 'Question words', summary, body, examples, drills, ...(mistakes ? { mistakes } : {}) }],
    dialogues: [],
  };
}

const pl = mk('pl-questions', 20, 'Czy, co, kto, gdzie? Questions', ['Start yes / no questions with czy', 'Use co, kto, gdzie, dokąd, skąd, kiedy, dlaczego, jak, ile, który', 'Answer why with bo / ponieważ'],
  [W('czy', 'yes / no question word; whether'), W('dlaczego', 'why'), W('skąd', 'where from'), W('dokąd', 'where to'), W('ile', 'how much; how many'), W('bo', 'because')],
  'Yes / no: czy at the start (Czy mówisz po polsku?); question words: co, kto, gdzie, dokąd, skąd, kiedy, dlaczego / czemu, jak, ile, który; because = bo / ponieważ.',
  ['**Yes / no**: start with **czy**: *Czy mówisz po polsku?* (do you speak Polish?).', '**Question words**: *co* (what), *kto* (who), *gdzie* (where), *dokąd* (where to), *skąd* (where from), *kiedy* (when), *dlaczego* or *czemu* (why), *jak* (how), *ile* (how much / many), *który / która / które* (which).', 'Answer *dlaczego?* with **bo** (everyday) or **ponieważ** (more formal).'],
  [['Skąd jesteś? Jestem z Krakowa.', 'Where are you from? I’m from Kraków.'], ['Dlaczego nie przyszedłeś wczoraj? Bo byłem chory.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Do you speak Polish? ___ mówisz po polsku?', a: ['czy', 'Czy'] }, { p: 'Why? ___', a: ['dlaczego', 'Dlaczego', 'czemu'] }, { p: 'Where from? ___', a: ['skąd', 'skad', 'Skąd'] }, { p: 'because: ___', a: ['bo', 'ponieważ'] }]);

const cs = mk('cs-questions', 15, 'Co, kdo, kde, kdy? Questions', ['Ask yes / no questions with intonation', 'Use co, kdo, kde, kam, odkud, kdy, proč, jak, kolik, který', 'Answer why with protože'],
  [W('proč', 'why'), W('odkud', 'where from'), W('kam', 'where to'), W('kdy', 'when'), W('kolik', 'how much; how many'), W('protože', 'because')],
  'Yes / no: intonation (Mluvíš česky?); question words: co, kdo, kde, kam, odkud, kdy, proč, jak, kolik, který / která / které; because = protože.',
  ['**Yes / no** questions use intonation, usually with the verb first: *Mluvíš česky?* (do you speak Czech?).', '**Question words**: *co* (what), *kdo* (who), *kde* (where), *kam* (where to), *odkud* (where from), *kdy* (when), *proč* (why), *jak* (how), *kolik* (how much / many, + genitive), *který / která / které* (which).', 'Answer *proč?* with **protože** (because).'],
  [['Odkud jsi? Jsem z Brna.', 'Where are you from? I’m from Brno.'], ['Proč jsi včera nepřišel? Protože jsem byl nemocný.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___', a: ['proč', 'proc', 'Proč'] }, { p: 'Where from? ___', a: ['odkud', 'Odkud'] }, { p: 'How much? ___', a: ['kolik', 'Kolik'] }, { p: 'because: ___', a: ['protože', 'protoze'] }]);

const sk = mk('sk-questions', 15, 'Čo, kto, kde, kedy? Questions', ['Ask yes / no questions with intonation', 'Use čo, kto, kde, kam, odkiaľ, kedy, prečo, ako, koľko, ktorý', 'Answer why with pretože / lebo'],
  [W('prečo', 'why'), W('odkiaľ', 'where from'), W('kam', 'where to'), W('kedy', 'when'), W('koľko', 'how much; how many'), W('pretože', 'because')],
  'Yes / no: intonation (Hovoríš po slovensky?); question words: čo, kto, kde, kam, odkiaľ, kedy, prečo, ako, koľko, ktorý; because = pretože / lebo.',
  ['**Yes / no** questions use intonation: *Hovoríš po slovensky?* (do you speak Slovak?).', '**Question words**: *čo* (what), *kto* (who), *kde* (where), *kam* (where to), *odkiaľ* (where from), *kedy* (when), *prečo* (why), *ako* (how), *koľko* (how much / many), *ktorý / ktorá / ktoré* (which).', 'Answer *prečo?* with **pretože** or **lebo** (because).'],
  [['Odkiaľ si? Som z Košíc.', 'Where are you from? I’m from Košice.'], ['Prečo si včera neprišiel? Pretože som bol chorý.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___', a: ['prečo', 'preco', 'Prečo'] }, { p: 'Where from? ___', a: ['odkiaľ', 'odkial'] }, { p: 'How much? ___', a: ['koľko', 'kolko'] }, { p: 'because: ___', a: ['pretože', 'pretoze', 'lebo'] }]);

const sl = mk('sl-questions', 15, 'Ali, kaj, kje, kdaj? Questions', ['Start yes / no questions with ali', 'Use kaj, kdo, kje, kam, od kod, kdaj, zakaj, kako, koliko, kateri', 'Answer why with ker'],
  [W('ali', 'yes / no question word; or'), W('zakaj', 'why'), W('kdaj', 'when'), W('kje', 'where'), W('koliko', 'how much; how many'), W('ker', 'because')],
  'Yes / no: ali at the start (Ali govoriš slovensko?); question words: kaj, kdo, kje, kam, od kod, kdaj, zakaj, kako, koliko, kateri; because = ker.',
  ['**Yes / no**: start with **ali** (in speech often just intonation): *Ali govoriš slovensko?* (do you speak Slovene?).', '**Question words**: *kaj* (what), *kdo* (who), *kje* (where), *kam* (where to), *od kod* (where from), *kdaj* (when), *zakaj* (why), *kako* (how), *koliko* (how much / many), *kateri / katera / katero* (which).', 'Answer *zakaj?* with **ker** (because).'],
  [['Od kod si? Sem iz Maribora.', 'Where are you from? I’m from Maribor.'], ['Zakaj včeraj nisi prišel? Ker sem bil bolan.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Do you speak Slovene? ___ govoriš slovensko?', a: ['ali', 'Ali'] }, { p: 'Why? ___', a: ['zakaj', 'Zakaj'] }, { p: 'When? ___', a: ['kdaj', 'Kdaj'] }, { p: 'because: ___', a: ['ker'] }]);

const hr = mk('hr-questions', 15, 'Što, tko, gdje, kada? Questions', ['Ask yes / no questions with je li or verb + li', 'Use što, tko, gdje, kamo, odakle, kada, zašto, kako, koliko, koji', 'Answer why with jer / zato što'],
  [W('zašto', 'why'), W('odakle', 'where from'), W('kamo', 'where to'), W('tko', 'who'), W('koliko', 'how much; how many'), W('jer', 'because')],
  'Yes / no: verb + li (Govoriš li hrvatski?) or je li …; question words: što, tko, gdje, kamo, odakle, kada, zašto, kako, koliko, koji; because = jer / zato što.',
  ['**Yes / no**: put **li** after the verb: *Govoriš li hrvatski?* (do you speak Croatian?), or *Je li to tvoje?* (is that yours?).', '**Question words**: *što* (what), *tko* (who), *gdje* (where), *kamo* (where to), *odakle* (where from), *kada / kad* (when), *zašto* (why), *kako* (how), *koliko* (how much / many), *koji / koja / koje* (which).', 'Answer *zašto?* with **jer** or **zato što** (because).'],
  [['Odakle si? Iz Zadra sam.', 'Where are you from? I’m from Zadar.'], ['Zašto nisi došao jučer? Jer sam bio bolestan.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Do you speak Croatian? Govoriš ___ hrvatski?', a: ['li'] }, { p: 'Why? ___', a: ['zašto', 'zasto', 'Zašto'] }, { p: 'Who? ___', a: ['tko', 'Tko'] }, { p: 'because: ___', a: ['jer'] }]);

const sr = mk('sr-questions', 15, 'Šta, ko, gde, kada? Questions', ['Ask yes / no questions with da li or verb + li', 'Use šta, ko, gde, kuda, odakle, kada, zašto, kako, koliko, koji', 'Answer why with jer / zato što'],
  [W('zašto', 'why'), W('odakle', 'where from'), W('kuda', 'where to'), W('da li', 'yes / no question opener'), W('koliko', 'how much; how many'), W('jer', 'because')],
  'Yes / no: da li at the start (Da li govoriš srpski?) or verb + li (Govoriš li srpski?); question words: šta, ko, gde, kuda, odakle, kada, zašto, kako, koliko, koji; because = jer / zato što.',
  ['**Yes / no**: start with **da li**, or put **li** after the verb: *Da li govoriš srpski? / Govoriš li srpski?* (do you speak Serbian?).', '**Question words**: *šta* (what), *ko* (who), *gde* (where), *kuda* (where to), *odakle* (where from), *kada / kad* (when), *zašto* (why), *kako* (how), *koliko* (how much / many), *koji / koja / koje* (which).', 'Answer *zašto?* with **jer** or **zato što** (because).'],
  [['Odakle si? Iz Niša sam.', 'Where are you from? I’m from Niš.'], ['Zašto nisi došao juče? Jer sam bio bolestan.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Do you speak Serbian? ___ li govoriš srpski?', a: ['da', 'Da'] }, { p: 'Why? ___', a: ['zašto', 'zasto', 'Zašto'] }, { p: 'Where from? ___', a: ['odakle', 'Odakle'] }, { p: 'because: ___', a: ['jer'] }]);

const bg = mk('bg-questions', 15, 'Какво, кой, къде, кога? Questions', ['Ask yes / no questions with ли after the stressed word', 'Use какво, кой, къде, накъде, откъде, кога, защо, как, колко', 'Answer why with защото'],
  [W('защо', 'why', { tr: 'zashto' }), W('откъде', 'where from', { tr: 'otkade' }), W('кога', 'when', { tr: 'koga' }), W('колко', 'how much; how many', { tr: 'kolko' }), W('ли', 'yes / no question particle', { tr: 'li' }), W('защото', 'because', { tr: 'zashtoto' })],
  'Yes / no: ли after the word asked about (Говориш ли български?); question words: какво, кой / коя / кое / кои, къде, накъде, откъде, кога, защо, как, колко; because = защото.',
  ['**Yes / no**: put **ли** right after the word you are asking about, usually the verb: *Говориш ли български?* (do you speak Bulgarian?), *Днес ли идваш?* (is it today you are coming?).', '**Question words**: *какво* (what), *кой / коя / кое / кои* (who; which), *къде* (where), *накъде* (where to), *откъде* (where from), *кога* (when), *защо* (why), *как* (how), *колко* (how much / many).', 'Answer *защо?* with **защото** (because).'],
  [['Откъде си? От Пловдив съм.', 'Otkade si? Ot Plovdiv sam. — Where are you from? I’m from Plovdiv.'], ['Защо не дойде вчера? Защото бях болен.', 'Zashto ne doyde vchera? Zashtoto byah bolen. — Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Do you speak Bulgarian? Говориш ___ български?', a: ['ли', 'li'] }, { p: 'Why? ___', a: ['защо', 'zashto'] }, { p: 'Where from? ___', a: ['откъде', 'otkade'] }, { p: 'because: ___', a: ['защото', 'zashtoto'] }]);

const uk = mk('uk-questions', 16, 'Чи, що, хто, де? Questions', ['Start yes / no questions with чи', 'Use що, хто, де, куди, звідки, коли, чому, як, скільки, який', 'Answer why with тому що / бо'],
  [W('чи', 'yes / no question word; whether', { tr: 'chy' }), W('чому', 'why', { tr: 'chomu' }), W('звідки', 'where from', { tr: 'zvidky' }), W('куди', 'where to', { tr: 'kudy' }), W('коли', 'when', { tr: 'koly' }), W('тому що', 'because', { tr: 'tomu shcho' })],
  'Yes / no: чи at the start (Чи ти розмовляєш українською?) or intonation; question words: що, хто, де, куди, звідки, коли, чому, як, скільки, який; because = тому що / бо.',
  ['**Yes / no**: start with **чи**, or just use intonation: *Чи ти розмовляєш українською?* (do you speak Ukrainian?).', '**Question words**: *що* (what), *хто* (who), *де* (where), *куди* (where to), *звідки* (where from), *коли* (when), *чому* (why), *як* (how), *скільки* (how much / many), *який / яка / яке* (which).', 'Answer *чому?* with **тому що** or **бо** (because).'],
  [['Звідки ти? Я зі Львова.', 'Zvidky ty? Ia zi L’vova. — Where are you from? I’m from Lviv.'], ['Чому ти вчора не прийшов? Тому що я хворів.', 'Chomu ty vchora ne pryishov? Tomu shcho ia khvoriv. — Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Do you speak Ukrainian? ___ ти розмовляєш українською?', a: ['чи', 'chy', 'Чи'] }, { p: 'Why? ___', a: ['чому', 'chomu'] }, { p: 'Where from? ___', a: ['звідки', 'zvidky'] }, { p: 'because: тому ___', a: ['що', 'shcho'] }]);

const ru = mk('ru-questions', 23, 'Что, кто, где, когда? Questions', ['Ask yes / no questions with intonation', 'Use что, кто, где, куда, откуда, когда, почему, зачем, как, сколько, какой', 'Answer why with потому что'],
  [W('почему', 'why', { tr: 'pochemu' }), W('зачем', 'what for; why', { tr: 'zachem' }), W('откуда', 'where from', { tr: 'otkuda' }), W('куда', 'where to', { tr: 'kuda' }), W('сколько', 'how much; how many', { tr: 'skol’ko' }), W('потому что', 'because', { tr: 'potomu chto' })],
  'Yes / no: intonation (Ты говоришь по-русски?); question words: что, кто, где, куда, откуда, когда, почему (why), зачем (what for), как, сколько, какой / который; because = потому что.',
  ['**Yes / no** questions use intonation only: the voice rises on the word in question: *Ты говоришь по-русски?* Formal style can add **ли**: *Знаете ли вы…?*', '**Question words**: *что* (what), *кто* (who), *где* (where), *куда* (where to), *откуда* (where from), *когда* (when), *как* (how), *сколько* (how much / many, + genitive), *какой* (what kind of), *который* (which).', '**почему** asks for a cause, **зачем** for a purpose (what for). Answer *почему?* with **потому что** (because).'],
  [['Откуда ты? Я из Казани.', 'Otkuda ty? Ya iz Kazani. — Where are you from? I’m from Kazan.'], ['Почему ты вчера не пришёл? Потому что я болел.', 'Pochemu ty vchera ne prishyol? Potomu chto ya bolel. — Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___', a: ['почему', 'pochemu'] }, { p: 'Where from? ___', a: ['откуда', 'otkuda'] }, { p: 'What for? ___', a: ['зачем', 'zachem'] }, { p: 'because: потому ___', a: ['что', 'chto'] }]);

const el = mk('el-questions', 17, 'Τι, ποιος, πού, πότε; Questions', ['Ask yes / no questions with intonation and the Greek question mark ;', 'Use τι, ποιος, πού, πότε, γιατί, πώς, πόσο', 'Use γιατί for both why and because'],
  [W('γιατί', 'why; because', { tr: 'yatí' }), W('πότε', 'when', { tr: 'póte' }), W('πού', 'where', { tr: 'poú' }), W('πώς', 'how', { tr: 'pos' }), W('επειδή', 'because', { tr: 'epidí' })],
  'Greek writes the question mark as ; — question words: τι, ποιος / ποια / ποιο, πού, πότε, γιατί (why and because), πώς, πόσο / πόσα; yes / no by intonation; because = γιατί / επειδή.',
  ['Greek writes the **question mark as ;** (a semicolon shape): *Μιλάς ελληνικά;* (do you speak Greek?). **Yes / no** questions use intonation.', '**Question words**: *τι* (what), *ποιος / ποια / ποιο* (who; which), *πού* (where), *από πού* (where from), *πότε* (when), *γιατί* (why), *πώς* (how), *πόσο / πόση / πόσοι / πόσα* (how much / many).', '**γιατί** also means *because*; *επειδή* is a second “because”. **πού** (where) and **πώς** (how) keep their accent; *που* and *πως* without it mean “that”.'],
  [['Από πού είσαι; Είμαι από τη Θεσσαλονίκη.', 'Apó poú íse? Íme apó ti Thessaloníki. — Where are you from? I’m from Thessaloniki.'], ['Γιατί δεν ήρθες χθες; Γιατί ήμουν άρρωστος.', 'Yatí den írthes chthes? Yatí ímoun árrostos. — Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___', a: ['γιατί', 'yatí', 'yati'] }, { p: 'When? ___', a: ['πότε', 'póte', 'pote'] }, { p: 'Where from? Από ___;', a: ['πού', 'poú', 'pou'] }, { p: 'because (not γιατί): ___', a: ['επειδή', 'epidí', 'epidi'] }],
  [{ wrong: 'Που μένεις; (without the accent)', right: 'Πού μένεις;', why: 'Where? is πού with an accent; που without it means “that, which”.' }]);

const he = mk('he-questions', 16, 'מה, מי, איפה, מתי? Questions', ['Ask yes / no questions with intonation (or formal האם)', 'Use מה, מי, איפה, לאן, מאיפה, מתי, למה, איך, כמה, איזה', 'Answer why with כי'],
  [W('מאיפה', 'where from', { tr: 'me’eifo' }), W('לאן', 'where to', { tr: 'le’an' }), W('מתי', 'when', { tr: 'matai' }), W('למה', 'why', { tr: 'lama' }), W('כי', 'because', { tr: 'ki' }), W('איזה', 'which (m)', { tr: 'eize', forms: ['איזו'] }), W('האם', 'yes / no question word (formal)', { tr: 'ha’im' })],
  'Yes / no: intonation (formal: האם at the start); question words: מה, מי, איפה, לאן, מאיפה, מתי, למה / מדוע, איך, כמה, איזה / איזו; because = כי / מפני ש-.',
  ['**Yes / no**: everyday Hebrew uses intonation; formal writing starts with **האם**: *האם אתה מדבר עברית?*', '**Question words**: *מה* (what), *מי* (who), *איפה* (where), *לאן* (where to), *מאיפה* (where from), *מתי* (when), *למה* or formal *מדוע* (why), *איך* (how), *כמה* (how much / many), *איזה / איזו* (which, m / f).', 'Answer *למה?* with **כי** (because), or formal *מפני ש-*.'],
  [['מאיפה אתה? אני מחיפה.', 'me’eifo ata? ani me-kheifa. — Where are you from? I’m from Haifa.'], ['למה לא באת אתמול? כי הייתי חולה.', 'lama lo bata etmol? ki hayiti khole. — Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___', a: ['למה', 'lama'] }, { p: 'When? ___', a: ['מתי', 'matai'] }, { p: 'Where from? ___', a: ['מאיפה', 'me’eifo', 'meeifo'] }, { p: 'because: ___', a: ['כי', 'ki'] }]);

const fa = mk('fa-questions', 16, 'چه، کی، کجا، چرا؟ Questions', ['Ask yes / no questions with intonation (formal آیا)', 'Use چه / چی، کی، کجا، کی (when)، چرا، چطور، چند / چقدر، کدام', 'Answer why with چون'],
  [W('کجا', 'where', { tr: 'kojā' }), W('چرا', 'why', { tr: 'čerā' }), W('چطور', 'how', { tr: 'četor' }), W('کدام', 'which', { tr: 'kodām' }), W('چون', 'because', { tr: 'čon' }), W('آیا', 'yes / no question word (formal)', { tr: 'āyā' })],
  'Yes / no: intonation (formal: آیا at the start); question words: چه / چی (what), کی (ki, who), کجا (where), کی (key, when), چرا (why), چطور (how), چند / چقدر (how many / much), کدام (which); because = چون / زیرا.',
  ['**Yes / no**: everyday Persian uses intonation; formal style starts with **آیا**: *آیا فارسی صحبت می‌کنید؟*', '**Question words**: *چه* / spoken *چی* (what), *کی* (ki, who; also *چه کسی*), *کجا* (where), *کی* (key, when: the same letters as “who”), *چرا* (why), *چطور* (how), *چند* (how many), *چقدر* (how much), *کدام* (which).', 'Answer *چرا؟* with **چون** (because), formal *زیرا*.'],
  [['اهل کجا هستید؟ اهل شیراز هستم.', 'ahl-e kojā hastid? ahl-e širāz hastam. — Where are you from? I’m from Shiraz.'], ['چرا دیروز نیامدی؟ چون مریض بودم.', 'čerā diruz nayāmadi? čon mariz budam. — Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Where? ___', a: ['کجا', 'kojā', 'koja'] }, { p: 'Why? ___', a: ['چرا', 'čerā', 'chera'] }, { p: 'because: ___', a: ['چون', 'čon', 'chon'] }, { p: 'Which? ___', a: ['کدام', 'kodām', 'kodam'] }]);

const arb = mk('arb-questions', 21, 'هل، ماذا، أين، متى؟ Questions', ['Start yes / no questions with هل (or أ)', 'Use ماذا / ما، مَن، أين، من أين، متى، لماذا، كيف، كم، أيّ', 'Answer why with لأنّ'],
  [W('هل', 'yes / no question word', { tr: 'hal' }), W('لماذا', 'why', { tr: 'li-mādhā' }), W('متى', 'when', { tr: 'matā' }), W('لأنّ', 'because', { tr: 'li-anna' })],
  'Yes / no: هل or أ at the start (هل تتكلم العربية؟); question words: ماذا (what, before verbs) / ما (what, before nouns), مَن, أين, من أين, متى, لماذا, كيف, كم (+ singular accusative: كم كتابًا؟), أيّ; because = لأنّ (+ noun or suffix: لأنني).',
  ['**Yes / no**: start with **هل** (or the prefix **أ-**): *هل تتكلم العربية؟* (do you speak Arabic?).', '**Question words**: *ماذا* (what, before a verb) / *ما* (what, before a noun), *مَن* (who), *أين* (where), *من أين* (where from), *متى* (when), *لماذا* (why), *كيف* (how), *أيّ* (which).', '**كم** (how many) takes a **singular noun in the accusative**: *كم كتابًا قرأت؟*', 'Answer *لماذا؟* with **لأنّ** (because), followed by a noun or a pronoun suffix: *لأنني* (because I), *لأنه* (because he).'],
  [['من أين أنت؟ أنا من القاهرة.', 'min ayna anta? anā min al-qāhira. — Where are you from? I’m from Cairo.'], ['لماذا لم تأتِ أمس؟ لأنني كنت مريضًا.', 'li-mādhā lam taʾti ams? li-annanī kuntu marīḍan. — Why didn’t you come yesterday? Because I was ill.'], ['كم كتابًا قرأت هذا الشهر؟', 'kam kitāban qaraʾta hādhā sh-shahr? — How many books have you read this month?']],
  [{ p: 'Do you speak Arabic? ___ تتكلم العربية؟', a: ['هل', 'hal'] }, { p: 'Why? ___', a: ['لماذا', 'li-mādhā', 'limadha'] }, { p: 'When? ___', a: ['متى', 'matā', 'mata'] }, { p: 'because I…: ___ني', a: ['لأن', 'لأنّ', 'li-anna'] }],
  [{ wrong: 'كم كتب؟', right: 'كم كتابًا؟', why: 'كم (how many) takes a singular noun in the accusative.' }]);

const apc = mk('apc-questions', 29, 'شو، مين، وين، إيمتى؟ Questions', ['Ask yes / no questions with intonation', 'Use شو، مين، وين، منين، إيمتى، ليش، كيف، قدّيش، أيّ', 'Answer why with لأنّو'],
  [W('منين', 'where from', { tr: 'mnēn' }), W('قدّيش', 'how much', { tr: 'addēsh' }), W('لأنّو', 'because', { tr: 'laʾanno' })],
  'Yes / no: intonation (بتحكي عربي؟); question words: شو (what), مين (who), وين (where), منين (where from), إيمتى (when), ليش (why), كيف (how), قدّيش (how much), أيّ (which); because = لأنّو.',
  ['**Yes / no** questions use intonation only: *بتحكي عربي؟* (do you speak Arabic?).', '**Question words**: *شو* (what), *مين* (who), *وين* (where), *لوين* (where to), *منين* (where from), *إيمتى* (when), *ليش* (why), *كيف* (how), *قدّيش* (how much), *أيّ* (which). They usually come first.', 'Answer *ليش؟* with **لأنّو** (because).'],
  [['منين إنت؟ أنا من حلب.', 'mnēn inta? ana min ḥalab. — Where are you from? I’m from Aleppo.'], ['ليش ما إجيت مبارح؟ لأنّو كنت مريض.', 'lēsh ma jīt mbāreḥ? laʾanno kint marīḍ. — Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___', a: ['ليش', 'lēsh', 'lesh'] }, { p: 'When? ___', a: ['إيمتى', 'ايمتى', 'ēmta', 'emta'] }, { p: 'Where from? ___', a: ['منين', 'mnēn', 'mnen'] }, { p: 'because: ___', a: ['لأنّو', 'لأنو', 'laʾanno', 'laanno'] }]);

const sw = mk('sw-questions', 15, 'Je, nini, wapi, lini? Questions', ['Start yes / no questions with je', 'Use nini, nani, wapi, lini, kwa nini, vipi, -ngapi, -pi', 'Answer why with kwa sababu'],
  [W('je', 'yes / no question marker'), W('wapi', 'where'), W('lini', 'when'), W('kwa nini', 'why'), W('nani', 'who'), W('kwa sababu', 'because')],
  'Yes / no: je at the start (Je, unasema Kiswahili?) or intonation; question words: nini (what), nani (who), wapi (where), lini (when), kwa nini (why), vipi / jinsi gani (how), -ngapi (how many, agreeing: vitabu vingapi), -pi (which: kitabu kipi); because = kwa sababu / kwa kuwa.',
  ['**Yes / no**: start with **je** or use intonation: *Je, unasema Kiswahili?* (do you speak Swahili?).', '**Question words** usually come after the verb: *Unatoka wapi?* (where are you from?). Others: *nini* (what), *nani* (who), *lini* (when), *kwa nini* (why), *vipi* or *jinsi gani* (how).', '**-ngapi** (how many) and **-pi** (which) agree with the noun: *vitabu vingapi?* (how many books?), *kitabu kipi?* (which book?).', 'Answer *kwa nini?* with **kwa sababu** or **kwa kuwa** (because).'],
  [['Unatoka wapi? Ninatoka Mombasa.', 'Where are you from? I’m from Mombasa.'], ['Kwa nini hukuja jana? Kwa sababu nilikuwa mgonjwa.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Where? ___', a: ['wapi'] }, { p: 'When? ___', a: ['lini'] }, { p: 'Why? kwa ___', a: ['nini'] }, { p: 'because: kwa ___', a: ['sababu', 'kuwa'] }]);

const ga = mk('ga-questions', 15, 'Cad, cé, cá, cathain? Questions', ['Ask yes / no questions with An + verb', 'Use cad, cé, cá, cathain, cén fáth, conas, cé mhéad, cén', 'Answer why with mar'],
  [W('cá', 'where'), W('cathain', 'when'), W('cén fáth', 'why'), W('conas', 'how'), W('mar', 'because')],
  'Yes / no: An + dependent verb (An bhfuil tú…? An labhraíonn tú Gaeilge?), answered by repeating the verb (Tá / Níl); question words: cad / céard, cé, cá, cathain, cén fáth, conas, cé mhéad (+ singular), cén; because = mar / toisc.',
  ['**Yes / no**: **An** + the dependent form of the verb (it eclipses): *An bhfuil tú tuirseach?* (are you tired?), *An labhraíonn tú Gaeilge?* There is no word for yes or no: answer with the verb, *Tá / Níl*, *Labhraím / Ní labhraím*.', '**Question words**: *cad* or *céard* (what), *cé* (who), *cá* (where: *Cá bhfuil…?*), *cathain* (when), *cén fáth* (why), *conas* or *cén chaoi* (how), *cé mhéad* (how many, + singular), *cén* (which).', 'Answer *cén fáth?* with **mar** or **toisc** (because).'],
  [['Cá as duit? Is as Corcaigh mé.', 'Where are you from? I’m from Cork.'], ['Cén fáth nár tháinig tú inné? Mar bhí mé tinn.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Where? ___', a: ['cá', 'ca', 'Cá'] }, { p: 'Why? Cén ___', a: ['fáth', 'fath'] }, { p: 'because: ___', a: ['mar'] }, { p: 'Are you tired? ___ bhfuil tú tuirseach?', a: ['an', 'An'] }]);

const cy = mk('cy-questions', 15, 'Beth, pwy, ble, pryd? Questions', ['Use beth, pwy, ble, o ble, pryd, pam, sut, faint, pa', 'Remember that pa causes the soft mutation', 'Answer why with achos / oherwydd'],
  [W('pam', 'why'), W('pryd', 'when'), W('ble', 'where'), W('sut', 'how'), W('pwy', 'who'), W('achos', 'because', { forms: ['oherwydd'] })],
  'Question words: beth (what), pwy (who), ble (where: Ble mae…?), o ble (where from), pryd (when), pam (why), sut (how), faint (how much / many), pa + soft mutation (which: pa lyfr?); because = achos / oherwydd.',
  ['**Question words**: *beth* (what), *pwy* (who), *ble* (where: *Ble mae’r orsaf?*), *o ble* (where from), *pryd* (when), *pam* (why), *sut* (how), *faint* (how much / many).', '**pa** (which) causes the soft mutation: *llyfr → pa lyfr?* (which book?), *pa ddiwrnod?* (which day?).', 'Yes / no questions use the question forms of the verb (*Wyt ti …? Oes …?*) from the earlier unit. Answer *pam?* with **achos** or **oherwydd** (because).'],
  [['O ble wyt ti’n dod? Dw i’n dod o Abertawe.', 'Where are you from? I’m from Swansea.'], ['Pam doest ti ddim ddoe? Achos ro’n i’n sâl.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___', a: ['pam', 'Pam'] }, { p: 'When? ___', a: ['pryd', 'Pryd'] }, { p: 'Where from? O ___', a: ['ble'] }, { p: 'because: ___', a: ['achos', 'oherwydd'] }]);

export const EXT_QUESTIONS_2 = { pl, cs, sk, sl, hr, sr, bg, uk, ru, el, he, fa, arb, apc, sw, ga, cy };
