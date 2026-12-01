import { depthBlock } from './_depth.js';

// Tetum (Tetun Dili) B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_TET = depthBlock('tet', 26, {
  conn: { label: 'Maski, atu, tan ne’e', can: ['Use maski for “although”', 'Use atu for purpose', 'Use tan ne’e, maibé, aleinde ne’e'],
    words: [['maski', 'although; even though', 'conj'], ['atu', 'so that; in order to', 'conj'], ['tan ne’e', 'therefore', 'phrase'], ['aleinde ne’e', 'besides this; moreover', 'phrase']],
    summary: 'Maski udan tau, ami la’o nafatin (even though it was raining, we still went for a walk); Ha’u hader sedu atu labele tarde (I get up early so as not to be late).',
    body: ['**Although**: *maski …, (nafatin)*: *nafatin* means “still”.', '**Purpose**: *atu* + clause: *atu labele tarde*.', '**Linking**: *tan ne’e* (therefore), *maibé* (but), *aleinde ne’e* (moreover).'],
    ex: [['Maski udan tau, ami la’o nafatin.', 'Even though it was raining, we still went for a walk.'], ['Maski udan tau, jogu la’o nafatin.', 'Even though it was raining, the match still went ahead.'], ['Ha’u hader sedu atu labele tarde.', 'I get up early so as not to be late.']],
    drills: [['although: ___', ['maski']], ['so that: ___', ['atu']]] },
  arg: { can: ['Use iha parte ida … iha parte seluk', 'Use tuir ha’u-nia hanoin'],
    words: [['iha parte ida', 'on the one hand', 'phrase'], ['iha parte seluk', 'on the other hand', 'phrase'], ['tuir ha’u-nia hanoin', 'in my opinion', 'phrase']],
    summary: 'Primeiru, segundu; iha parte ida … iha parte seluk; tuir ha’u-nia hanoin; tan ne’e.',
    body: ['**Ordering**: *primeiru, segundu, aleinde ne’e, ikus mai* (finally).', '**Balancing**: *iha parte ida …, iha parte seluk …*.', '**Positioning**: *tuir ha’u-nia hanoin* (in my opinion), *ezemplu*, *tan ne’e* (therefore).'],
    ex: [['Iha parte ida, sidade boot fó serbisu; iha parte seluk, moris iha ne’ebá karun.', 'On the one hand the big city gives work; on the other, life there is expensive.'], ['Tuir ha’u-nia hanoin, edukasaun mak importante liu.', 'In my opinion, education is the most important.']],
    drills: [['on the other hand: iha parte ___', ['seluk']], ['firstly: ___', ['primeiru']]] },
  hedge: { label: 'Karik, parese, ema dehan', can: ['Use karik (maybe)', 'Use parese and ema dehan'],
    words: [['karik', 'maybe; perhaps', 'adv'], ['parese', 'it seems', 'v'], ['ema dehan', 'people say', 'phrase']],
    summary: 'Karik (maybe); Parese … (it seems …); Ema dehan … (people say …).',
    body: ['**Probability**: *los duni* (certainly), *karik* (maybe).', '**Seeming**: *parese …*.', '**Hearsay**: *ema dehan …* (people say).'],
    ex: [['Parese sira sei adia enkontru.', 'It seems they will postpone the meeting.'], ['Ema dehan igreja ne’e iha tinan rihun ida ona.', 'People say this church is already a thousand years old.']],
    drills: [['maybe: ___', ['karik']], ['it seems: ___', ['parese']]] },
  dis: { label: 'Loos … maibé', can: ['Concede with loos duni … maibé', 'Disagree with ha’u la konkorda tomak'],
    words: [['konkorda', 'to agree', 'v']],
    summary: 'Loos duni karun, maibé folin (it’s true it’s expensive, but it’s worth it); Ha’u la konkorda tomak (I don’t fully agree).',
    body: ['**Concede, then counter**: *Loos duni …, maibé …*.', '**Disagree politely**: *Ha’u la konkorda tomak*, *Ha’u haree ida-ne’e ho maneira seluk*.', '**Steer the discussion**: *Mai ita fila ba asuntu* (let’s get back to the subject).'],
    ex: [['Loos duni karun, maibé folin.', 'It’s true it’s expensive, but it’s worth it.'], ['Ha’u la konkorda tomak ho ita.', 'I don’t fully agree with you.']],
    drills: [['to agree: ___', ['konkorda']], ['but: ___', ['maibé', 'maibe']]] },
  text: { title: 'Aprende liuhusi internet: hanoin ida', paras: [
    ['Iha parte ida, aprende liuhusi internet fó oportunidade ba estudante sira iha foho; iha parte seluk, la’ós uma hotu iha internet di’ak.', 'On the one hand, learning over the internet gave students in rural areas an opportunity; on the other, not every house has good internet.'],
    ['Maski ita bele aprende buat barak husi vídeu, buat ida la bele troka mestre.', 'Even though we can learn a lot from videos, nothing can replace a teacher.'],
    ['Tan ne’e, tuir ha’u-nia hanoin, di’ak liu mak kombina rua ne’e.', 'Therefore, in my opinion, the best is to combine the two.']] },
});
