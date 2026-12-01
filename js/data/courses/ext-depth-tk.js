import { depthBlock } from './_depth.js';

// Turkmen B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_TK = depthBlock('tk', 21, {
  conn: { label: 'Garamazdan, üçin, şonuň üçin', can: ['Use -ýandygyna garamazdan and + dative garamazdan', 'Use -mazlyk üçin for purpose', 'Use şonuň üçin, tersine, mundan başga'],
    words: [ ['tersine', 'on the contrary', 'adv'],],
    summary: 'Ýagyş ýagýandygyna garamazdan, gezelenje çykdyk (although it was raining, we went for a walk); Ýagyşa garamazdan, oýun geçirildi (despite the rain the match was held).',
    body: ['**Although / despite**: verb + *-ýandygyna / -andygyna garamazdan*, or noun + dative + *garamazdan*.', '**Purpose**: *-mazlyk üçin* (so as not to) / *-mak üçin*: *Gijä galmazlyk üçin ir turýaryn*.', '**Linking**: *şonuň üçin* (that is why), *tersine* (on the contrary), *mundan başga* (moreover).'],
    ex: [['Ýagyş ýagýandygyna garamazdan, gezelenje çykdyk.', 'Although it was raining, we went for a walk.'], ['Ýagyşa garamazdan, oýun geçirildi.', 'Despite the rain, the match was held.'], ['Gijä galmazlyk üçin ir turýaryn.', 'I get up early so as not to be late.']],
    drills: [['despite the rain: ýagyşa ___', ['garamazdan']], ['that is why: şonuň ___', ['üçin']]] },
  arg: { can: ['Use bir tarapdan … beýleki tarapdan', 'Use meniň pikirimçe, diýmek, gysgaça'],
    words: [['bir tarapdan', 'on the one hand', 'phrase'], ['beýleki tarapdan', 'on the other hand', 'phrase'], ['meniň pikirimçe', 'in my opinion', 'phrase'], ['gysgaça', 'in short', 'adv']],
    summary: 'Birinjiden, ikinjiden; bir tarapdan … beýleki tarapdan; meniň pikirimçe; diýmek; gysgaça.',
    body: ['**Ordering**: *birinjiden, ikinjiden, mundan başga, ahyrynda* (finally).', '**Balancing**: *bir tarapdan …, beýleki tarapdan …*.', '**Positioning**: *meniň pikirimçe* (in my opinion), *meselem*, *diýmek* (so), *gysgaça* (in short).'],
    ex: [['Bir tarapdan, uly şäher iş hödürleýär, beýleki tarapdan, ol ýerde durmuş gymmat.', 'On the one hand a big city offers work; on the other, life there is expensive.'], ['Meniň pikirimçe, bilim iň möhümidir.', 'In my opinion, education matters most.']],
    drills: [['in my opinion: meniň ___', ['pikirimçe']], ['in short: ___', ['gysgaça']]] },
  hedge: { label: 'Belki, ýaly görünýär, diýýärler', can: ['Use belki and ähtimal', 'Use … ýaly görünýär and … diýýärler'],
    words: [['ähtimal', 'probably', 'adv'], ['ýaly görünýär', 'it seems', 'phrase'], ['diýýärler', 'they say', 'v']],
    summary: 'Belki (perhaps), ähtimal (probably); … ýaly görünýär (it seems …); … diýýärler (they say …).',
    body: ['**Probability**: *hökman* (certainly), *ähtimal* (probably), *belki* (perhaps).', '**Seeming**: verb + *ýaly görünýär*.', '**Hearsay**: *… diýýärler* / *… aýdýarlar* (they say).'],
    ex: [['Ýygnak yza süýşüriljek ýaly görünýär.', 'It seems the meeting will be postponed.'], ['Bu metjidiň müň ýyllykdygyny aýdýarlar.', 'They say this mosque is a thousand years old.']],
    drills: [['probably: ___', ['ähtimal']], ['it seems: … ýaly ___', ['görünýär']]] },
  dis: { label: 'Dogry … emma', can: ['Concede with dogry … emma', 'Disagree with doly ylalaşmaýaryn'],
    words: [['ylalaşmak', 'to agree', 'v'], ['garşylyk', 'objection', 'n']],
    summary: 'Dogry, gymmat, emma oňa degýär (true, it’s expensive, but it’s worth it); Men siziň bilen doly ylalaşmaýaryn (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Dogry, …, emma …*, *Siz haklysyňyz, ýöne …*.', '**Disagree politely**: *Men doly ylalaşmaýaryn*, *Men muňa biraz başgaça garaýaryn*.', '**Steer the discussion**: *Esasy tema dolanalyň* (let’s return to the main topic).'],
    ex: [['Dogry, gymmat, emma oňa degýär.', 'True, it’s expensive, but it’s worth it.'], ['Men siziň bilen doly ylalaşmaýaryn.', 'I don’t entirely agree with you.']],
    drills: [['true: ___', ['dogry']], ['but: ___', ['emma', 'ýöne']]] },
  text: { title: 'Uzakdan okuw: pikir', paras: [
    ['Bir tarapdan, uzakdan okuw oba okuwçylaryna täze mümkinçilikler berdi, beýleki tarapdan, her öýde gowy internet ýok.', 'On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'],
    ['Wideolardan köp zat öwrenip bolýandygyna garamazdan, mugallymyň ornuny hiç zat tutup bilmeýär.', 'Although much can be learned from videos, nothing can take the teacher’s place.'],
    ['Diýmek, meniň pikirimçe, ikisini utgaşdyrmak iň gowusy.', 'So, in my opinion, combining the two is best.']] },
});
