import { V } from './_make.js';

// Bulgarian B2 → C1 depth: connectors, argument structure, hedging and polite disagreement, with a C1 opinion text.
// Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_BG = {
  bg: {
    units: [
      { n: 25, level: 'B2', title: 'Въпреки, за да, затова: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use въпреки че and въпреки + noun', 'Use за да for purpose', 'Use затова, от друга страна, освен това'] },
      { n: 26, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use от една страна … от друга страна', 'Use според мен, следователно, накратко'] },
      { n: 27, level: 'C1', title: 'Вероятно, изглежда, смята се: hedging', goal: 'Express degrees of certainty.', can: ['Use вероятно, може би', 'Use изглежда, че and смята се, че'] },
      { n: 28, level: 'C1', title: 'Не съм напълно съгласен: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with вярно е, че … но', 'Disagree with не съм напълно съгласен'] },
    ],
    vocab: [
      V('въпреки', 'despite', 'prep', 'academic', 25, { tr: 'vapreki' }), V('затова', 'that is why', 'adv', 'academic', 25, { tr: 'zatova' }), V('освен това', 'besides; moreover', 'phrase', 'academic', 25, { tr: 'osven tova' }),
      V('от една страна', 'on the one hand', 'phrase', 'academic', 26, { tr: 'ot edna strana' }), V('от друга страна', 'on the other hand', 'phrase', 'academic', 26, { tr: 'ot druga strana' }), V('накратко', 'in short', 'adv', 'academic', 26, { tr: 'nakratko' }),
      V('вероятно', 'probably', 'adv', 'academic', 27, { tr: 'veroyatno' }), V('изглежда', 'it seems', 'v', 'academic', 27, { tr: 'izglezhda' }), V('смята се', 'it is believed', 'phrase', 'academic', 27, { tr: 'smyata se' }),
      V('съгласен', 'in agreement (m.)', 'adj', 'academic', 28, { tr: 'saglasen' }), V('възражение', 'objection', 'n', 'academic', 28, { tr: 'vazrazhenie' }),
    ],
    grammar: [
      { id: 'bg-depth-connectors', u: 25, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Въпреки че валеше, излязохме на разходка (although it was raining, we went for a walk); Въпреки дъжда мачът се проведе (despite the rain the match took place).',
        body: ['**Although**: *въпреки че / макар че* + clause; **despite**: *въпреки* + noun (*въпреки дъжда*).', '**Purpose**: *за да* + present: *Ставам рано, за да не закъснея*.', '**Linking**: *затова* (that is why), *от друга страна* (on the other hand), *освен това* (moreover).'],
        examples: [['Въпреки че валеше, излязохме на разходка.', 'Vapreki che valeshe, izlyazohme na razhodka. — Although it was raining, we went for a walk.'], ['Въпреки дъжда мачът се проведе.', 'Vapreki dazhda machat se provede. — Despite the rain, the match took place.'], ['Ставам рано, за да не закъснея.', 'Stavam rano, za da ne zakasneya. — I get up early so as not to be late.']],
        drills: [{ p: 'although: ___ че', a: ['въпреки', 'vapreki', 'макар'] }, { p: 'in order to: за ___', a: ['да', 'da'] }] },
      { id: 'bg-depth-argument', u: 26, level: 'C1', title: 'Structuring an argument', summary: 'Първо, второ; от една страна … от друга страна; според мен; следователно; накратко.',
        body: ['**Ordering**: *първо, второ, освен това, накрая* (finally).', '**Balancing**: *от една страна …, от друга страна …*.', '**Positioning**: *според мен* (in my view), *например*, *следователно* (therefore), *накратко* (in short).'],
        examples: [['От една страна големият град предлага работа, от друга страна животът там е скъп.', 'Ot edna strana golemiyat grad predlaga rabota, ot druga strana zhivotat tam e skap. — On the one hand the big city offers work; on the other, life there is expensive.'], ['Според мен образованието е най-важно.', 'Spored men obrazovanieto e nay-vazhno. — In my view, education matters most.']],
        drills: [{ p: 'in my view: според ___', a: ['мен', 'men'] }, { p: 'in short: ___', a: ['накратко', 'nakratko'] }] },
      { id: 'bg-depth-hedging', u: 27, level: 'C1', title: 'Hedging and degrees of certainty', summary: 'Вероятно (probably), може би (perhaps); Изглежда, че … (it seems that …); Смята се, че … (it is believed that …).',
        body: ['**Probability**: *сигурно* (surely; in speech also “probably”), *вероятно* (probably), *може би* (perhaps), *едва ли* (hardly).', '**Seeming**: *изглежда, че …*.', '**Formal distance**: *смята се, че …*, *според оценките* (according to estimates). For hearsay, Bulgarian also has the renarrated mood from unit 9.'],
        examples: [['Изглежда, че срещата ще бъде отложена.', 'Izglezhda, che sreshtata shte bade otlozhena. — It seems the meeting will be postponed.'], ['Смята се, че тази църква е на хиляда години.', 'Smyata se, che tazi tsarkva e na hilyada godini. — This church is believed to be a thousand years old.']],
        drills: [{ p: 'probably: ___', a: ['вероятно', 'veroyatno'] }, { p: 'hardly: едва ___', a: ['ли', 'li'] }] },
      { id: 'bg-depth-disagree', u: 28, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Вярно е, че е скъпо, но си струва (it’s true it’s expensive, but it’s worth it); Не съм напълно съгласен с вас (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *Вярно е, че …, но …*, *Имате право, обаче …*.', '**Disagree politely**: *Не съм напълно съгласен / съгласна*, *Аз виждам нещата малко по-различно*.', '**Steer the discussion**: *Да се върнем на темата* (let’s get back to the topic).'],
        examples: [['Вярно е, че е скъпо, но си струва.', 'Vyarno e, che e skapo, no si struva. — It’s true it’s expensive, but it’s worth it.'], ['Не съм напълно съгласен с вас.', 'Ne sam napalno saglasen s vas. — I don’t entirely agree with you.']],
        drills: [{ p: 'in agreement (m.): ___', a: ['съгласен', 'saglasen'] }, { p: 'objection: ___', a: ['възражение', 'vazrazhenie'] }] },
    ],
    texts: [
      { title: 'Дистанционното обучение: мнение', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['От една страна дистанционното обучение даде нови възможности на учениците от селата, от друга страна не във всеки дом има добър интернет.', 'Ot edna strana distantsionnoto obuchenie dade novi vazmozhnosti na uchenitsite ot selata, ot druga strana ne vav vseki dom ima dobar internet. — On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'], ['Въпреки че от видеата може да се научи много, нищо не замества учителя.', 'Vapreki che ot videata mozhe da se nauchi mnogo, nishto ne zamestva uchitelya. — Although much can be learned from videos, nothing replaces the teacher.'], ['Следователно според мен е най-добре да се съчетават двете.', 'Sledovatelno spored men e nay-dobre da se sachetavat dvete. — Therefore, in my view, it is best to combine the two.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine the two', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
