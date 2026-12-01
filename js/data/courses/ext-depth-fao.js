import { depthBlock } from './_depth.js';

// Faroese B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_FAO = depthBlock('fao', 14, {
  conn: { label: 'Hóast, fyri at, harumframt', can: ['Use hóast (although, despite)', 'Use fyri at + infinitive for purpose', 'Use tí, harafturímóti, harumframt'],
    words: [ ['harafturímóti', 'on the other hand', 'adv'], ['harumframt', 'moreover', 'adv']],
    summary: 'Hóast tað regnaði, fóru vit ein túr (although it rained, we went for a walk); Hóast regnið varð dysturin spældur (despite the rain the match was played).',
    body: ['**Although / despite**: *hóast* + clause or noun.', '**Purpose**: *fyri at* + infinitive: *Eg fari tíðliga upp fyri ikki at koma ov seint*.', '**Linking**: *tí* (so, therefore), *harafturímóti* (on the other hand), *harumframt* (moreover).'],
    ex: [['Hóast tað regnaði, fóru vit ein túr.', 'Although it was raining, we went for a walk.'], ['Hóast regnið varð dysturin spældur.', 'Despite the rain, the match was played.'], ['Eg fari tíðliga upp fyri ikki at koma ov seint.', 'I get up early so as not to be late.']],
    drills: [['although: ___', ['hóast', 'hoast']], ['in order to: fyri ___', ['at']]] },
  arg: { can: ['Use øðrumegin … hinumegin', 'Use eftir mínum tykki, sostatt'],
    words: [['øðrumegin', 'on the one hand', 'adv'], ['hinumegin', 'on the other hand', 'adv'], ['eftir mínum tykki', 'in my opinion', 'phrase'], ['sostatt', 'thus; consequently', 'adv']],
    summary: 'Fyri tað fyrsta; øðrumegin … hinumegin; eftir mínum tykki; sostatt; í stuttum.',
    body: ['**Ordering**: *fyri tað fyrsta, fyri tað annað, harumframt, at enda* (finally).', '**Balancing**: *øðrumegin …, hinumegin …*.', '**Positioning**: *eftir mínum tykki* (in my opinion), *til dømis*, *sostatt* (thus), *í stuttum* (in short).'],
    ex: [['Øðrumegin bjóðar stórbýurin arbeiði, hinumegin er dýrt at búgva har.', 'On the one hand the big town offers work; on the other, it is expensive to live there.'], ['Eftir mínum tykki er útbúgving tað týdningarmesta.', 'In my opinion, education matters most.']],
    drills: [['on the other hand: ___', ['hinumegin']], ['thus: ___', ['sostatt']]] },
  hedge: { label: 'Helst, kanska, sigst', can: ['Use helst, kanska', 'Use tað sær út til at and sigst'],
    words: [['helst', 'probably', 'adv'], ['kanska', 'perhaps', 'adv'], ['sigst', 'is said', 'v']],
    summary: 'Helst (probably), kanska (perhaps); Tað sær út til at … (it looks as if …); Hann sigst vera ríkur (he is said to be rich).',
    body: ['**Probability**: *vist* (surely), *helst* (probably), *kanska* (perhaps).', '**Seeming**: *tað sær út til at …*.', '**Hearsay**: *sigst* + infinitive: *Hann sigst vera sera ríkur*.'],
    ex: [['Tað sær út til at fundurin verður útsettur.', 'It looks as if the meeting will be postponed.'], ['Hann sigst vera sera ríkur.', 'He is said to be very rich.']],
    drills: [['probably: ___', ['helst']], ['perhaps: ___', ['kanska']]] },
  dis: { label: 'Tað er satt … men', can: ['Concede with tað er satt, at … men', 'Disagree with eg eri ikki heilt samdur'],
    words: [['samdur', 'in agreement (m.)', 'adj'], ['mótmæli', 'objection; protest', 'n']],
    summary: 'Tað er satt, at tað er dýrt, men tað loysir seg (it’s true it’s expensive, but it pays off); Eg eri ikki heilt samdur (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Tað er satt, at …, men …*.', '**Disagree politely**: *Eg eri ikki heilt samdur / samd*, *Eg síggi tað eitt sindur øðrvísi*.', '**Steer the discussion**: *Lat okkum venda aftur til evnið* (let’s return to the topic).'],
    ex: [['Tað er satt, at tað er dýrt, men tað loysir seg.', 'It’s true it’s expensive, but it pays off.'], ['Eg eri ikki heilt samdur við teg.', 'I don’t entirely agree with you.']],
    drills: [['in agreement (m.): ___', ['samdur']], ['it’s true: tað er ___', ['satt']]] },
  text: { title: 'Fjarundirvísing: ein hugsan', paras: [
    ['Øðrumegin hevur fjarundirvísing givið næmingum á bygd nýggir møguleikar, hinumegin hava ikki øll heim gott internet.', 'On the one hand, distance teaching has given pupils in the villages new opportunities; on the other, not every home has good internet.'],
    ['Hóast ein kann læra nógv av sjónbondum, kann einki koma í staðin fyri ein lærara.', 'Although one can learn a lot from videos, nothing can take the place of a teacher.'],
    ['Sostatt er tað eftir mínum tykki best at sameina bæði.', 'Thus, in my opinion, it is best to combine both.']] },
});
