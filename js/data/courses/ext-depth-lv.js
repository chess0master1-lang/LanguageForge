import { depthBlock } from './_depth.js';

// Latvian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_LV = depthBlock('lv', 24, {
  conn: { label: 'Lai gan, neskatoties uz, lai', can: ['Use lai gan and neskatoties uz', 'Use lai for purpose', 'Use tāpēc, turpretī, turklāt'],
    words: [ ['neskatoties uz', 'despite', 'prep'], ['turpretī', 'whereas; in contrast', 'adv'],],
    summary: 'Lai gan lija, mēs devāmies pastaigā (although it rained, we went for a walk); Neskatoties uz lietu, spēle notika (despite the rain the match took place).',
    body: ['**Although**: *lai gan / kaut gan* + clause; **despite**: *neskatoties uz* + accusative (*uz lietu*).', '**Purpose**: *lai* + conditional: *Es ceļos agri, lai nenokavētu*.', '**Linking**: *tāpēc* (that is why), *turpretī* (whereas), *turklāt* (moreover).'],
    ex: [['Lai gan lija, mēs devāmies pastaigā.', 'Although it was raining, we went for a walk.'], ['Neskatoties uz lietu, spēle notika.', 'Despite the rain, the match took place.'], ['Es ceļos agri, lai nenokavētu.', 'I get up early so as not to be late.']],
    drills: [['although: ___ gan', ['lai', 'kaut']], ['so that: ___', ['lai']]] },
  arg: { can: ['Use no vienas puses … no otras puses', 'Use manuprāt, tātad, īsumā'],
    words: [ ['manuprāt', 'in my opinion', 'adv'], ['tātad', 'so; therefore', 'conj'], ['īsumā', 'in short', 'adv']],
    summary: 'Pirmkārt, otrkārt; no vienas puses … no otras puses; manuprāt; tātad; īsumā.',
    body: ['**Ordering**: *pirmkārt, otrkārt, turklāt, visbeidzot* (finally).', '**Balancing**: *no vienas puses …, no otras puses …*.', '**Positioning**: *manuprāt* (in my opinion), *piemēram*, *tātad* (so), *īsumā* (in short).'],
    ex: [['No vienas puses, lielpilsēta piedāvā darbu, no otras puses, dzīve tur ir dārga.', 'On the one hand a big city offers work; on the other, life there is expensive.'], ['Manuprāt, izglītība ir vissvarīgākā.', 'In my opinion, education matters most.']],
    drills: [['in my opinion: ___', ['manuprāt']], ['firstly: ___', ['pirmkārt']]] },
  hedge: { label: 'Droši vien, šķiet, it kā', can: ['Use droši vien, varbūt', 'Use šķiet, ka; tiek uzskatīts, ka and it kā'],
    words: [['droši vien', 'probably', 'phrase'], ['šķiet', 'it seems', 'v'], ['tiek uzskatīts', 'it is believed', 'phrase'],],
    summary: 'Droši vien (probably), varbūt (perhaps); Šķiet, ka … (it seems that …); Tiek uzskatīts, ka … (it is believed that …); it kā (supposedly).',
    body: ['**Probability**: *noteikti* (surely), *droši vien* (probably — despite the literal “safely”), *varbūt* (perhaps).', '**Seeming**: *šķiet, ka …*.', '**Distance and hearsay**: *tiek uzskatīts, ka …*, *it kā* (supposedly). Latvian also has the relative (oblique) mood from unit 9 for reported claims.'],
    ex: [['Šķiet, ka sanāksme tiks atlikta.', 'It seems the meeting will be postponed.'], ['Tiek uzskatīts, ka šai baznīcai ir tūkstoš gadu.', 'This church is believed to be a thousand years old.']],
    drills: [['probably: ___ vien', ['droši']], ['it seems: ___', ['šķiet']]] },
  dis: { label: 'Tiesa … bet', can: ['Concede with tiesa … bet', 'Disagree with es jums ne gluži piekrītu'],
    words: [['piekrist', 'to agree', 'v'], ['iebildums', 'objection', 'n']],
    summary: 'Tiesa, tas ir dārgi, bet tas atmaksāsies (admittedly it’s expensive, but it will pay off); Es jums ne gluži piekrītu (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Tiesa, …, bet …*, *Jums taisnība, tomēr …*.', '**Disagree politely**: *Es jums ne gluži piekrītu*, *Es to redzu mazliet citādi*.', '**Steer the discussion**: *Atgriezīsimies pie tēmas* (let’s get back to the topic).'],
    ex: [['Tiesa, tas ir dārgi, bet tas atmaksāsies.', 'Admittedly it’s expensive, but it will pay off.'], ['Es jums ne gluži piekrītu.', 'I don’t entirely agree with you.']],
    drills: [['to agree: ___', ['piekrist']], ['objection: ___', ['iebildums']]] },
  text: { title: 'Attālinātās mācības: viedoklis', paras: [
    ['No vienas puses, attālinātās mācības deva lauku skolēniem jaunas iespējas, no otras puses, ne visās mājās ir labs internets.', 'On the one hand, distance learning gave rural pupils new opportunities; on the other, not every home has good internet.'],
    ['Lai gan no video var daudz iemācīties, skolotāju nekas neaizstās.', 'Although you can learn a lot from videos, nothing will replace a teacher.'],
    ['Tātad, manuprāt, vislabāk ir apvienot abus veidus.', 'So, in my opinion, it is best to combine both approaches.']] },
});
