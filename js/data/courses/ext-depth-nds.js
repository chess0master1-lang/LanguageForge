import { depthBlock } from './_depth.js';

// Low German (North Low Saxon, Sass spelling) B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1
// opinion text. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_NDS = depthBlock('nds', 11, {
  conn: { label: 'Ofschoonst, trotz, dat', can: ['Use ofschoonst and trotz', 'Use dat + clause for purpose', 'Use dorüm, aver, baven dat'],
    words: [ ['trotz', 'despite', 'prep'], ['baven dat', 'on top of that', 'phrase']],
    summary: 'Ofschoonst dat regen dä, sünd wi spazeern gahn (although it was raining, we went for a walk); Ik stah fröh op, dat ik nich to laat kaam (I get up early so I’m not late).',
    body: ['**Although**: *ofschoonst* sends the verb to the end; **despite**: *trotz* + noun.', '**Purpose**: *dat* + clause, or *üm … to* + infinitive.', '**Linking**: *dorüm* (that is why), *aver* (but), *baven dat* (on top of that).'],
    ex: [['Ofschoonst dat regen dä, sünd wi spazeern gahn.', 'Although it was raining, we went for a walk.'], ['Trotz den Regen is dat Speel speelt worrn.', 'Despite the rain, the match was played.'], ['Ik stah fröh op, dat ik nich to laat kaam.', 'I get up early so that I’m not late.']],
    drills: [['although: ___', ['ofschoonst']], ['that is why: ___', ['dorüm', 'dorum']]] },
  arg: { can: ['Use op de een Siet … op de anner Siet', 'Use na mien Menen, kort seggt'],
    words: [['op de een Siet', 'on the one hand', 'phrase'], ['op de anner Siet', 'on the other hand', 'phrase'], ['na mien Menen', 'in my opinion', 'phrase'], ['kort seggt', 'in short', 'phrase']],
    summary: 'Toeerst, denn; op de een Siet … op de anner Siet; na mien Menen; dorüm; kort seggt.',
    body: ['**Ordering**: *toeerst, denn, baven dat, toletzt* (finally).', '**Balancing**: *op de een Siet …, op de anner Siet …*.', '**Positioning**: *na mien Menen* (in my opinion), *to’n Bispeel*, *dorüm* (that is why), *kort seggt* (in short).'],
    ex: [['Op de een Siet gifft dat in de grote Stadt Arbeit, op de anner Siet is dat Leven dor düer.', 'On the one hand there is work in the big city; on the other, life there is expensive.'], ['Na mien Menen is Bildung dat Wichtigste.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: na mien ___', ['Menen', 'menen']], ['in short: kort ___', ['seggt']]] },
  hedge: { label: 'Villicht, wohrschienlich, schall', can: ['Use villicht and wohrschienlich', 'Use dat süht so ut, as … and reportative schall'],
    words: [['villicht', 'perhaps', 'adv'], ['wohrschienlich', 'probably', 'adv']],
    summary: 'Villicht (perhaps), wohrschienlich (probably); Dat süht so ut, as wenn … (it looks as if …); He schall riek wesen (he is said to be rich).',
    body: ['**Probability**: *seker* (surely), *wohrschienlich* (probably), *villicht* (perhaps).', '**Seeming**: *dat süht so ut, as wenn …*.', '**Hearsay**: *schall* + infinitive: *He schall riek wesen*.'],
    ex: [['Dat süht so ut, as wenn de Versammlung verschoven warrt.', 'It looks as if the meeting is being postponed.'], ['He schall bannig riek wesen.', 'He is said to be very rich.']],
    drills: [['perhaps: ___', ['villicht']], ['probably: ___', ['wohrschienlich']]] },
  dis: { label: 'Dat is wohr … aver', can: ['Concede with dat is wohr, … aver', 'Disagree with ik bün dor nich ganz mit enverstahn'],
    words: [['enverstahn', 'in agreement', 'adj']],
    summary: 'Dat is wohr, dat is düer, aver dat lohnt sik (true, it’s expensive, but it pays off); Ik bün dor nich ganz mit enverstahn (I don’t quite agree with that).',
    body: ['**Concede, then counter**: *Dat is wohr, …, aver …*.', '**Disagree politely**: *Ik bün dor nich ganz mit enverstahn*, *Ik seh dat en beten anners*.', '**Steer the discussion**: *Laat uns to dat Thema torüchkamen*.'],
    ex: [['Dat is wohr, dat is düer, aver dat lohnt sik.', 'True, it’s expensive, but it pays off.'], ['Ik bün dor nich ganz mit enverstahn.', 'I don’t quite agree with that.']],
    drills: [['in agreement: ___', ['enverstahn']], ['but: ___', ['aver']]] },
  text: { title: 'Lehren över dat Internet: en Menen', paras: [
    ['Op de een Siet hett dat Lehren över dat Internet de Kinner op’n Land ne’e Mööglichkeiten geven, op de anner Siet hett nich elkeen Huus goot Internet.', 'On the one hand, learning over the internet gave country children new possibilities; on the other, not every house has good internet.'],
    ['Ofschoonst een veel ut Videos lehren kann, kann nix en Schoolmeister ersetten.', 'Although one can learn a lot from videos, nothing can replace a teacher.'],
    ['Dorüm is dat na mien Menen dat Beste, beides tosamen to bruken.', 'That is why, in my opinion, it is best to use both together.']] },
});
