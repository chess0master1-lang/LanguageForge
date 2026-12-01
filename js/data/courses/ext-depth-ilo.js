import { depthBlock } from './_depth.js';

// Ilocano B2 → C1 depth (connectors, argument, hedging with kano, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_ILO = depthBlock('ilo', 26, {
  conn: { label: 'Uray no, tapno, isu nga', can: ['Use uray no … latta', 'Use tapno for purpose', 'Use isu nga, ngem, maysa pay'],
    words: [ ['tapno', 'so that', 'conj'], ['maysa pay', 'moreover; furthermore', 'phrase']],
    summary: 'Uray no agtudtudo, nagpasiar kami latta (even though it was raining, we still went for a walk); Agbangonak a nasapa tapno saanak a maladaw (I get up early so I won’t be late).',
    body: ['**Even though**: *uray no …, (latta)*: *latta* means “still, anyway”.', '**Purpose**: *tapno* + clause: *tapno saanak a maladaw*.', '**Linking**: *isu nga* (so, that is why), *ngem* (but), *maysa pay* (moreover).'],
    ex: [['Uray no agtudtudo, nagpasiar kami latta.', 'Even though it was raining, we still went for a walk.'], ['Uray no agtudtudo, naituloy latta ti ay-ayam.', 'Even though it was raining, the game still went ahead.'], ['Agbangonak a nasapa tapno saanak a maladaw.', 'I get up early so that I won’t be late.']],
    drills: [['so that: ___', ['tapno']], ['so, that is why: isu ___', ['nga']]] },
  arg: { can: ['Use iti maysa a bangir … iti sabali a bangir', 'Use iti panagkunak'],
    words: [['iti maysa a bangir', 'on the one hand', 'phrase'], ['iti sabali a bangir', 'on the other hand', 'phrase'], ['iti panagkunak', 'in my opinion', 'phrase']],
    summary: 'Umuna, maikadua; iti maysa a bangir … iti sabali a bangir; iti panagkunak; isu nga; iti ababa a pannao.',
    body: ['**Ordering**: *umuna, maikadua, maysa pay, iti kamaudianan* (finally).', '**Balancing**: *iti maysa a bangir …, iti sabali a bangir …*.', '**Positioning**: *iti panagkunak* (in my opinion), *kas pagarigan*, *isu nga* (so), *iti ababa a pannao* (in short).'],
    ex: [['Iti maysa a bangir, ti dakkel a siudad ket mangted iti trabaho; iti sabali a bangir, nangina ti panagbiag sadiay.', 'On the one hand the big city gives work; on the other, living there is expensive.'], ['Iti panagkunak, ti edukasion ti kapatgan.', 'In my opinion, education is the most important.']],
    drills: [['in my opinion: iti ___', ['panagkunak']], ['for example: kas ___', ['pagarigan']]] },
  hedge: { label: 'Nalabit, kasla, kano', can: ['Use nalabit and ngata', 'Use kasla and the hearsay particle kano'],
    words: [['nalabit', 'probably', 'adv'], ['ngata', 'maybe; I wonder', 'part'], ['kano', 'reportedly; they say (particle)', 'part']],
    summary: 'Nalabit (probably), ngata (maybe); Kasla … (it seems …); … kano (reportedly).',
    body: ['**Probability**: *siguro* (surely), *nalabit* (probably), *ngata* (maybe).', '**Seeming**: *kasla …*.', '**Hearsay**: the particle *kano* marks reported information.'],
    ex: [['Kasla maitantan ti miting.', 'It seems the meeting will be postponed.'], ['Sangaribu kano a tawen ti edad daytoy a simbaan.', 'This church is reportedly a thousand years old.']],
    drills: [['reportedly (particle): ___', ['kano']], ['probably: ___', ['nalabit']]] },
  dis: { label: 'Pudno … ngem', can: ['Concede with pudno a … ngem', 'Disagree with saanak a naan-anay nga umanamong'],
    words: [['umanamong', 'to agree', 'v']],
    summary: 'Pudno a nangina, ngem maikari (it’s true it’s expensive, but it’s worth it); Saanak a naan-anay nga umanamong (I don’t fully agree).',
    body: ['**Concede, then counter**: *Pudno a …, ngem …*.', '**Disagree politely**: *Saanak a naan-anay nga umanamong*, *Sabali bassit ti panangkitak*.', '**Steer the discussion**: *Agsublitayo iti topiko* (let’s go back to the topic).'],
    ex: [['Pudno a nangina, ngem maikari.', 'It’s true it’s expensive, but it’s worth it.'], ['Saanak a naan-anay nga umanamong kenka.', 'I don’t fully agree with you.']],
    drills: [['to agree: ___', ['umanamong']], ['but: ___', ['ngem']]] },
  text: { title: 'Panagadal iti internet: maysa a kapanunotan', paras: [
    ['Iti maysa a bangir, ti panagadal iti internet ket nangted iti gundaway kadagiti estudiante iti away; iti sabali a bangir, saan amin a balay ti addaan iti nasayaat nga internet.', 'On the one hand, studying online gave students in rural areas a chance; on the other, not every house has good internet.'],
    ['Uray no adu ti maadal iti video, awan ti makasukat iti mestro.', 'Even though a lot can be learned from videos, nothing can replace a teacher.'],
    ['Isu nga, iti panagkunak, kasayaatan ti panangitipon iti dua.', 'So, in my opinion, the best is to combine the two.']] },
});
