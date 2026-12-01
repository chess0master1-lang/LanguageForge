import { V } from './_make.js';

// Macedonian B2 → C1 depth: connectors, argument structure, hedging and polite disagreement, with a C1 opinion text.
// Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_MK = {
  mk: {
    units: [
      { n: 24, level: 'B2', title: 'Иако, и покрај, за да: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use иако and и покрај + noun', 'Use за да for purpose', 'Use затоа, од друга страна, освен тоа'] },
      { n: 25, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use од една страна … од друга страна', 'Use според мене, значи, накратко'] },
      { n: 26, level: 'C1', title: 'Веројатно, изгледа, се смета: hedging', goal: 'Express degrees of certainty.', can: ['Use веројатно, можеби', 'Use изгледа дека and се смета дека'] },
      { n: 27, level: 'C1', title: 'Не се согласувам целосно: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with точно е дека … но', 'Disagree with не се согласувам целосно'] },
    ],
    vocab: [
      V('и покрај', 'despite', 'prep', 'academic', 24, { tr: 'i pokraj' }), V('освен тоа', 'besides; moreover', 'phrase', 'academic', 24, { tr: 'osven toa' }),
      V('според мене', 'in my view', 'phrase', 'academic', 25, { tr: 'spored mene' }), V('накратко', 'in short', 'adv', 'academic', 25, { tr: 'nakratko' }),
      V('веројатно', 'probably', 'adv', 'academic', 26, { tr: 'verojatno' }), V('изгледа', 'it seems', 'v', 'academic', 26, { tr: 'izgleda' }), V('се смета', 'it is considered', 'phrase', 'academic', 26, { tr: 'se smeta' }),
      V('се согласува', 'to agree', 'v', 'academic', 27, { tr: 'se soglasuva' }), V('забелешка', 'remark; objection', 'n', 'academic', 27, { tr: 'zabeleška' }),
    ],
    grammar: [
      { id: 'mk-depth-connectors', u: 24, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Иако врнеше, излеговме на прошетка (although it was raining, we went for a walk); И покрај дождот, натпреварот се одржа (despite the rain the match took place).',
        body: ['**Although**: *иако / макар што* + clause; **despite**: *и покрај* + noun (*и покрај дождот*).', '**Purpose**: *за да* + present: *Станувам рано за да не задоцнам*.', '**Linking**: *затоа* (that is why), *од друга страна* (on the other hand), *освен тоа* (moreover).'],
        examples: [['Иако врнеше, излеговме на прошетка.', 'Iako vrneše, izlegovme na prošetka. — Although it was raining, we went for a walk.'], ['И покрај дождот, натпреварот се одржа.', 'I pokraj doždot, natprevarot se održa. — Despite the rain, the match took place.'], ['Станувам рано за да не задоцнам.', 'Stanuvam rano za da ne zadocnam. — I get up early so as not to be late.']],
        drills: [{ p: 'although: ___', a: ['иако', 'iako'] }, { p: 'in order to: за ___', a: ['да', 'da'] }] },
      { id: 'mk-depth-argument', u: 25, level: 'C1', title: 'Structuring an argument', summary: 'Прво, второ; од една страна … од друга страна; според мене; значи; накратко.',
        body: ['**Ordering**: *прво, второ, освен тоа, на крајот* (finally).', '**Balancing**: *од една страна …, од друга страна …*.', '**Positioning**: *според мене* (in my view), *на пример*, *значи* (so), *накратко* (in short).'],
        examples: [['Од една страна големиот град нуди работа, од друга страна животот таму е скап.', 'Od edna strana golemiot grad nudi rabota, od druga strana životot tamu e skap. — On the one hand the big city offers work; on the other, life there is expensive.'], ['Според мене образованието е најважно.', 'Spored mene obrazovanieto e najvažno. — In my view, education matters most.']],
        drills: [{ p: 'in my view: според ___', a: ['мене', 'mene'] }, { p: 'in short: ___', a: ['накратко', 'nakratko'] }] },
      { id: 'mk-depth-hedging', u: 26, level: 'C1', title: 'Hedging and degrees of certainty', summary: 'Веројатно (probably), можеби (perhaps); Изгледа дека … (it seems that …); Се смета дека … (it is considered that …).',
        body: ['**Probability**: *сигурно* (surely), *веројатно* (probably), *можеби* (perhaps).', '**Seeming**: *изгледа дека …*.', '**Formal distance**: *се смета дека …*, *според проценките* (according to estimates). For hearsay, the л-form evidential from unit 9 also signals distance.'],
        examples: [['Изгледа дека состанокот ќе биде одложен.', 'Izgleda deka sostanokot ḱe bide odložen. — It seems the meeting will be postponed.'], ['Се смета дека оваа црква е стара илјада години.', 'Se smeta deka ovaa crkva e stara iljada godini. — This church is considered to be a thousand years old.']],
        drills: [{ p: 'probably: ___', a: ['веројатно', 'verojatno'] }, { p: 'perhaps: ___', a: ['можеби', 'možebi', 'mozebi'] }] },
      { id: 'mk-depth-disagree', u: 27, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Точно е дека е скапо, но вреди (it’s true it’s expensive, but it’s worth it); Не се согласувам целосно со вас (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *Точно е дека …, но …*, *Имате право, сепак …*.', '**Disagree politely**: *Не се согласувам целосно*, *Јас го гледам тоа малку поинаку*.', '**Steer the discussion**: *Да се вратиме на темата* (let’s get back to the topic).'],
        examples: [['Точно е дека е скапо, но вреди.', 'Točno e deka e skapo, no vredi. — It’s true it’s expensive, but it’s worth it.'], ['Не се согласувам целосно со вас.', 'Ne se soglasuvam celosno so vas. — I don’t entirely agree with you.']],
        drills: [{ p: 'it’s true that: ___ е дека', a: ['точно', 'točno', 'tocno'] }, { p: 'entirely: ___', a: ['целосно', 'celosno'] }] },
    ],
    texts: [
      { title: 'Наставата на далечина: мислење', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Од една страна, наставата на далечина им даде нови можности на учениците од селата, од друга страна, не секој дом има добар интернет.', 'Od edna strana, nastavata na dalečina im dade novi možnosti na učenicite od selata, od druga strana, ne sekoj dom ima dobar internet. — On the one hand, distance teaching gave village pupils new opportunities; on the other, not every home has good internet.'], ['Иако од видеата може многу да се научи, ништо не го заменува наставникот.', 'Iako od videata može mnogu da se nauči, ništo ne go zamenuva nastavnikot. — Although much can be learned from videos, nothing replaces the teacher.'], ['Значи, според мене, најдобро е да се комбинираат двете.', 'Znači, spored mene, najdobro e da se kombiniraat dvete. — So, in my view, it is best to combine the two.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine the two', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
