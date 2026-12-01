import { depthBlock } from './_depth.js';

// Kazakh B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text; romanisation follows the
// 2021 Latin alphabet like the main course. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_KK = depthBlock('kk', 22, {
  conn: { label: 'Қарамастан, үшін, керісінше', can: ['Use -ғанына қарамастан and + dative қарамастан', 'Use -у үшін for purpose', 'Use сондықтан, керісінше, сонымен қатар'],
    words: [ ['керісінше', 'on the contrary', 'adv', 'kerısınşe'],],
    summary: 'Жаңбыр жауғанына қарамастан, біз серуенге шықтық (although it was raining, we went for a walk); Жаңбырға қарамастан, ойын өтті (despite the rain the match took place).',
    body: ['**Although / despite**: verb + *-ғанына қарамастан*, or noun + dative + *қарамастан* (*жаңбырға қарамастан*).', '**Purpose**: *-у үшін*: *Кешікпеу үшін ерте тұрамын*.', '**Linking**: *сондықтан* (that is why), *керісінше* (on the contrary), *сонымен қатар* (moreover).'],
    ex: [['Жаңбыр жауғанына қарамастан, біз серуенге шықтық.', 'Jañbyr jauğanyna qaramastan, bız seruenge şyqtyq. — Although it was raining, we went for a walk.'], ['Жаңбырға қарамастан, ойын өтті.', 'Jañbyrğa qaramastan, oiyn öttı. — Despite the rain, the match took place.'], ['Кешікпеу үшін ерте тұрамын.', 'Keşıkpeu üşın erte tūramyn. — I get up early so as not to be late.']],
    drills: [['despite: ___', ['қарамастан', 'qaramastan']], ['that is why: ___', ['сондықтан', 'sondyqtan']]] },
  arg: { can: ['Use бір жағынан … екінші жағынан', 'Use менің ойымша, демек, қысқасы'],
    words: [ ['менің ойымша', 'in my opinion', 'phrase', 'menıñ oiymşa'], ['демек', 'so; therefore', 'conj', 'demek'], ['қысқасы', 'in short', 'adv', 'qysqasy']],
    summary: 'Біріншіден, екіншіден; бір жағынан … екінші жағынан; менің ойымша; демек; қысқасы.',
    body: ['**Ordering**: *біріншіден, екіншіден, сонымен қатар, ақырында* (finally).', '**Balancing**: *бір жағынан …, екінші жағынан …*.', '**Positioning**: *менің ойымша* (in my opinion), *мысалы*, *демек* (so), *қысқасы* (in short).'],
    ex: [['Бір жағынан, үлкен қала жұмыс ұсынады, екінші жағынан, ол жерде өмір қымбат.', 'Bır jağynan, ülken qala jūmys ūsynady, ekınşı jağynan, ol jerde ömır qymbat. — On the one hand a big city offers work; on the other, life there is expensive.'], ['Менің ойымша, білім ең маңызды.', 'Menıñ oiymşa, bılım eñ mañyzdy. — In my opinion, education matters most.']],
    drills: [['in my opinion: менің ___', ['ойымша', 'oiymşa', 'oiymsha']], ['in short: ___', ['қысқасы', 'qysqasy']]] },
  hedge: { label: 'Мүмкін, сияқты, деп саналады', can: ['Use мүмкін, сірә', 'Use … сияқты and деп саналады'],
    words: [['мүмкін', 'perhaps; possible', 'adv', 'mümkın'], ['сірә', 'probably; apparently', 'adv', 'sırä'], ['сияқты', 'seems; like', 'postp', 'siaqty'], ['деп саналады', 'is considered', 'phrase', 'dep sanalady']],
    summary: 'Мүмкін (perhaps), сірә (probably); … сияқты (it seems …); … деп саналады (is considered …).',
    body: ['**Probability**: *сөзсіз* (undoubtedly), *сірә* (probably), *мүмкін* (perhaps).', '**Seeming**: verb + *сияқты* (it seems that …): *қалдырылатын сияқты*.', '**Distance and hearsay**: *деп саналады* (is considered), *айтуларынша* (reportedly), and the evidential from unit 10.'],
    ex: [['Жиналыс кейінге қалдырылатын сияқты.', 'Jinalys keiınge qaldyrylatyn siaqty. — It seems the meeting will be postponed.'], ['Бұл мешіт мың жылдық деп саналады.', 'Būl meşıt myñ jyldyq dep sanalady. — This mosque is considered to be a thousand years old.']],
    drills: [['perhaps: ___', ['мүмкін', 'mümkın', 'mumkin']], ['it seems: … ___', ['сияқты', 'siaqty']]] },
  dis: { label: 'Рас … бірақ', can: ['Concede with рас … бірақ', 'Disagree with сізбен толық келіспеймін'],
    words: [['келісу', 'to agree', 'v', 'kelısu'], ['қарсылық', 'objection', 'n', 'qarsylyq']],
    summary: 'Рас, қымбат, бірақ оған тұрарлық (true, it’s expensive, but it’s worth it); Сізбен толық келіспеймін (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Рас, …, бірақ …*, *Сіз дұрыс айтасыз, алайда …*.', '**Disagree politely**: *Сізбен толық келіспеймін*, *Мен бұған сәл басқаша қараймын*.', '**Steer the discussion**: *Негізгі тақырыпқа оралайық* (let’s get back to the main topic).'],
    ex: [['Рас, қымбат, бірақ оған тұрарлық.', 'Ras, qymbat, bıraq oğan tūrarlyq. — True, it’s expensive, but it’s worth it.'], ['Сізбен толық келіспеймін.', 'Sızben tolyq kelıspeimın. — I don’t entirely agree with you.']],
    drills: [['to agree: ___', ['келісу', 'kelısu', 'kelisu']], ['true, admittedly: ___', ['рас', 'ras']]] },
  text: { title: 'Қашықтан оқыту: пікір', paras: [
    ['Бір жағынан, қашықтан оқыту ауыл оқушыларына жаңа мүмкіндіктер берді, екінші жағынан, әр үйде жақсы интернет жоқ.', 'Bır jağynan, qaşyqtan oqytu auyl oquşylaryna jaña mümkındıkter berdı, ekınşı jağynan, är üide jaqsy internet joq. — On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'],
    ['Бейнелерден көп нәрсе үйренуге болса да, мұғалімнің орнын ештеңе баса алмайды.', 'Beinelerden köp närse üirenuge bolsa da, mūğalımnıñ ornyn eşteñe basa almaidy. — Although you can learn a lot from videos, nothing can take the teacher’s place.'],
    ['Демек, менің ойымша, екеуін ұштастырған дұрыс.', 'Demek, menıñ oiymşa, ekeuın ūştastyrğan dūrys. — So, in my opinion, it is right to combine the two.']] },
});
