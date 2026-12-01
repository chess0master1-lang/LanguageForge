import { depthBlock } from './_depth.js';

// Tok Pisin B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_TPI = depthBlock('tpi', 21, {
  conn: { label: 'Maski, nogut, olsem na', can: ['Use maski for “although”', 'Use bai and nogut for purpose and “lest”', 'Use olsem na and na tu'],
    words: [ ['nogut', 'lest; so that … not', 'conj'],],
    summary: 'Maski ren i pundaun, mipela i go wokabaut (although it was raining, we went for a walk); Mi kirap long moning tru, nogut mi kam lait (I get up very early so I won’t be late).',
    body: ['**Although**: *maski* + clause.', '**Purpose**: *bai* (so that) and *nogut* (lest, so as not to): *Mi kirap long moning tru, nogut mi kam lait*.', '**Linking**: *olsem na* (therefore), *tasol* (but), *na tu* (and also).'],
    ex: [['Maski ren i pundaun, mipela i go wokabaut.', 'Although it was raining, we went for a walk.'], ['Maski ren i pundaun, ol i pilai yet.', 'Even though it was raining, they still played.'], ['Mi kirap long moning tru, nogut mi kam lait.', 'I get up very early so that I won’t be late.']],
    drills: [['although: ___', ['maski']], ['so as not to: ___', ['nogut']]] },
  arg: { can: ['Use long wanpela sait … long narapela sait', 'Use long tingting bilong mi and long sotpela tok'],
    words: [],
    summary: 'Namba wan, namba tu; long wanpela sait … long narapela sait; long tingting bilong mi; olsem na; long sotpela tok.',
    body: ['**Ordering**: *namba wan, namba tu, na tu, laspela* (finally).', '**Balancing**: *long wanpela sait …, long narapela sait …*.', '**Positioning**: *long tingting bilong mi* (in my opinion), *olsem*, *olsem na* (therefore), *long sotpela tok* (in short).'],
    ex: [['Long wanpela sait, biktaun i gat wok; long narapela sait, laip long hap i dia tumas.', 'On the one hand the big town has work; on the other, life there is very expensive.'], ['Long tingting bilong mi, skul em i bikpela samting.', 'In my opinion, education is the main thing.']],
    drills: [['on the other hand: long ___ sait', ['narapela']], ['in my opinion: long tingting ___ mi', ['bilong']]] },
  hedge: { label: 'Ating, i luk olsem, ol i tok', can: ['Use ating (perhaps)', 'Use i luk olsem and ol i tok'],
    words: [['ating', 'perhaps; I think', 'adv'], ['i luk olsem', 'it looks like', 'phrase']],
    summary: 'Ating (perhaps); I luk olsem … (it looks like …); Ol i tok … (they say …).',
    body: ['**Probability**: *tru tru* (really, surely), *ating* (perhaps, I think).', '**Seeming**: *i luk olsem …*.', '**Hearsay**: *ol i tok …* (they say), *mi harim olsem …* (I hear that).'],
    ex: [['I luk olsem ol bai putim miting i go bihain.', 'It looks like they will postpone the meeting.'], ['Ol i tok dispela haus lotu i gat wan tausen yia.', 'They say this church is a thousand years old.']],
    drills: [['perhaps: ___', ['ating']], ['it looks like: i luk ___', ['olsem']]] },
  dis: { label: 'Tru … tasol', can: ['Concede with tru, … tasol', 'Disagree with mi no wanbel olgeta'],
    words: [['wanbel', 'in agreement; united', 'adj']],
    summary: 'Tru, em i dia, tasol em i gutpela (true, it’s expensive, but it’s good); Mi no wanbel olgeta long tingting bilong yu (I don’t fully agree with your view).',
    body: ['**Concede, then counter**: *Tru, …, tasol …*.', '**Disagree politely**: *Mi no wanbel olgeta*, *Mi lukim narapela kain liklik*.', '**Steer the discussion**: *Yumi go bek long bikpela tok* (let’s go back to the main point).'],
    ex: [['Tru, em i dia, tasol em i gutpela.', 'True, it’s expensive, but it’s good.'], ['Mi no wanbel olgeta long tingting bilong yu.', 'I don’t fully agree with your view.']],
    drills: [['in agreement: ___', ['wanbel']], ['but: ___', ['tasol']]] },
  text: { title: 'Skul long intanet: tingting bilong mi', paras: [
    ['Long wanpela sait, skul long intanet i givim ol sumatin long ples sans long lain; long narapela sait, i no olgeta haus i gat gutpela intanet.', 'On the one hand, school over the internet gave students in villages a chance to learn; on the other, not every house has good internet.'],
    ['Maski yu ken lainim planti samting long ol video, i no gat wanpela samting i ken senisim tisa.', 'Although you can learn many things from videos, nothing can replace a teacher.'],
    ['Olsem na, long tingting bilong mi, gutpela moa long bungim tupela.', 'Therefore, in my opinion, it is better to combine the two.']] },
});
