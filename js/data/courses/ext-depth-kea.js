import { depthBlock } from './_depth.js';

// Cape Verdean Creole (Santiago variety, ALUPEC spelling) B2 → C1 depth (connectors, argument, hedging, disagreement)
// with a C1 opinion text. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_KEA = depthBlock('kea', 26, {
  conn: { label: 'Maski, apezar di, pa', can: ['Use maski and apezar di', 'Use pa + clause for purpose', 'Use pur isu, o kontráriu, alén di kel-li'],
    words: [['maski', 'although; even though', 'conj'], ['apezar di', 'despite', 'prep'],],
    summary: 'Maski staba ta txobe, nu bai pasia (although it was raining, we went for a walk); Apezar di txuva, jogu fazedu (despite the rain the match was held).',
    body: ['**Although**: *maski* + clause; **despite**: *apezar di* + noun.', '**Purpose**: *pa* + clause: *N ta labanta sedu pa N ka txiga tardi*.', '**Linking**: *pur isu* (that is why), *o kontráriu* (on the contrary), *alén di kel-li* (besides this).'],
    ex: [['Maski staba ta txobe, nu bai pasia.', 'Although it was raining, we went for a walk.'], ['Apezar di txuva, jogu fazedu.', 'Despite the rain, the match was held.'], ['N ta labanta sedu pa N ka txiga tardi.', 'I get up early so that I don’t arrive late.']],
    drills: [['although: ___', ['maski']], ['that is why: pur ___', ['isu']]] },
  arg: { can: ['Use di un ladu … di otu ladu', 'Use pa mi, en rezumu'],
    words: [['di un ladu', 'on the one hand', 'phrase'], ['di otu ladu', 'on the other hand', 'phrase'], ['pa mi', 'in my opinion; for me', 'phrase']],
    summary: 'Purmeru; di un ladu … di otu ladu; pa mi; pur isu; en rezumu.',
    body: ['**Ordering**: *purmeru, sigundu, alén di kel-li, finalmenti*.', '**Balancing**: *di un ladu …, di otu ladu …*.', '**Positioning**: *pa mi* (in my opinion), *pur izénplu*, *pur isu* (therefore), *en rezumu* (in short).'],
    ex: [['Di un ladu, sidadi grandi ta oferese trabadju; di otu ladu, vida la e karu.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Pa mi, edukason e kuza más inportanti.', 'In my opinion, education is the most important thing.']],
    drills: [['on the one hand: di un ___', ['ladu']], ['in my opinion: pa ___', ['mi']]] },
  hedge: { label: 'Talvês, parse ma, es ta fla', can: ['Use talvês', 'Use parse ma and es ta fla ma'],
    words: [['talvês', 'perhaps', 'adv'], ['parse ma', 'it seems that', 'phrase']],
    summary: 'Talvês (perhaps); Parse ma … (it seems that …); Es ta fla ma … (they say that …).',
    body: ['**Probability**: *sertu* (surely), *talvês* (perhaps).', '**Seeming**: *parse ma …*.', '**Hearsay**: *es ta fla ma …* (they say that).'],
    ex: [['Parse ma es ta adia runion.', 'It seems they are going to postpone the meeting.'], ['Es ta fla ma kel igreja li ten mil anu.', 'They say this church is a thousand years old.']],
    drills: [['perhaps: ___', ['talvês', 'talves']], ['it seems that: parse ___', ['ma']]] },
  dis: { label: 'E verdadi … mas', can: ['Concede with e verdadi ma … mas', 'Disagree with N ka sta di akordu totalmenti'],
    words: [['di akordu', 'in agreement', 'phrase']],
    summary: 'E verdadi ma e karu, mas e ta vale pena (it’s true it’s expensive, but it’s worth it); N ka sta di akordu totalmenti (I don’t entirely agree).',
    body: ['**Concede, then counter**: *E verdadi ma …, mas …* (note: *ma* = that, *mas* = but).', '**Disagree politely**: *N ka sta di akordu totalmenti*, *N ta odja kuza un bokadu diferenti*.', '**Steer the discussion**: *Nu volta pa asuntu* (let’s get back to the subject).'],
    ex: [['E verdadi ma e karu, mas e ta vale pena.', 'It’s true it’s expensive, but it’s worth it.'], ['N ka sta di akordu totalmenti ku bo.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: di ___', ['akordu']], ['but: ___', ['mas']]] },
  text: { title: 'Insinu na distánsia: un opinion', paras: [
    ['Di un ladu, insinu na distánsia da alunus di fora nobu oportunidadi; di otu ladu, ka tudu kaza ki ten un bon koneson.', 'On the one hand, distance teaching gave pupils in rural areas new opportunities; on the other, not every house has a good connection.'],
    ['Maski nu pode prende txeu ku vídiu, nada ka ta sustitui un profesor.', 'Although we can learn a lot from videos, nothing replaces a teacher.'],
    ['Pur isu, pa mi, midjór e djunta es dos.', 'That is why, in my opinion, the best is to combine the two.']] },
});
