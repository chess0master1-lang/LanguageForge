import { depthBlock } from './_depth.js';

// Crimean Tatar (Latin) B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_CRH = depthBlock('crh', 14, {
  conn: { label: 'Baqmadan, içün, bunıñ içün', can: ['Use -ğanına baqmadan and + dative baqmadan', 'Use -mamaq içün for purpose', 'Use bunıñ içün, aksine, bundan ğayrı'],
    words: [['baqmadan', 'despite; although', 'postp'], ['aksine', 'on the contrary', 'adv'], ['bundan ğayrı', 'moreover; besides', 'phrase']],
    summary: 'Yağmur yağğanına baqmadan, gezmege çıqtıq (although it was raining, we went for a walk); Yağmurğa baqmadan, oyun olıp keçti (despite the rain the match took place).',
    body: ['**Although / despite**: verb + *-ğanına baqmadan*, or noun + dative + *baqmadan*.', '**Purpose**: *-mamaq içün* (so as not to) / *-maq içün*: *Keç qalmamaq içün erte turam*.', '**Linking**: *bunıñ içün* (that is why), *aksine* (on the contrary), *bundan ğayrı* (moreover).'],
    ex: [['Yağmur yağğanına baqmadan, gezmege çıqtıq.', 'Although it was raining, we went for a walk.'], ['Yağmurğa baqmadan, oyun olıp keçti.', 'Despite the rain, the match took place.'], ['Keç qalmamaq içün erte turam.', 'I get up early so as not to be late.']],
    drills: [['despite the rain: yağmurğa ___', ['baqmadan']], ['so as not to be late: keç qalmamaq ___', ['içün']]] },
  arg: { can: ['Use bir taraftan … diger taraftan', 'Use menim fikirimce, demek, qısqası'],
    words: [['bir taraftan', 'on the one hand', 'phrase'], ['diger taraftan', 'on the other hand', 'phrase'], ['menim fikirimce', 'in my opinion', 'phrase'], ['qısqası', 'in short', 'adv']],
    summary: 'Birinciden, ekinciden; bir taraftan … diger taraftan; menim fikirimce; demek; qısqası.',
    body: ['**Ordering**: *birinciden, ekinciden, bundan ğayrı, soñunda* (finally).', '**Balancing**: *bir taraftan …, diger taraftan …*.', '**Positioning**: *menim fikirimce* (in my opinion), *meselâ*, *demek* (so), *qısqası* (in short).'],
    ex: [['Bir taraftan, büyük şeer iş teklif ete, diger taraftan, anda ayat paalı.', 'On the one hand a big city offers work; on the other, life there is expensive.'], ['Menim fikirimce, bilgi eñ müimdir.', 'In my opinion, education matters most.']],
    drills: [['in my opinion: menim ___', ['fikirimce']], ['in short: ___', ['qısqası', 'qisqasi']]] },
  hedge: { label: 'Belki, ğaliba, deyler', can: ['Use belki and ğaliba', 'Use … kibi körüne and … deyler'],
    words: [['ğaliba', 'probably; apparently', 'adv'], ['deyler', 'they say', 'v']],
    summary: 'Belki (perhaps), ğaliba (probably); … kibi körüne (it seems …); … deyler (they say …).',
    body: ['**Probability**: *mutlaqa* (certainly), *ğaliba* (probably), *belki* (perhaps).', '**Seeming**: verb + *kibi körüne*.', '**Hearsay**: *… deyler* (they say).'],
    ex: [['Toplaşuv keçiktirilecek kibi körüne.', 'It seems the meeting will be postponed.'], ['Bu camige biñ yıl deyler.', 'They say this mosque is a thousand years old.']],
    drills: [['probably: ___', ['ğaliba', 'galiba']], ['they say: ___', ['deyler']]] },
  dis: { label: 'Doğru … amma', can: ['Concede with doğru … amma', 'Disagree with tamamen razı degilim'],
    words: [['razı', 'in agreement; content', 'adj'], ['itiraz', 'objection', 'n']],
    summary: 'Doğru, paalı, amma buña degerdir (true, it’s expensive, but it’s worth it); Men sizinen tamamen razı degilim (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Doğru, …, amma …*, *Siz aqlısıñız, lâkin …*.', '**Disagree politely**: *Men tamamen razı degilim*, *Men buña biraz başqa türlü baqam*.', '**Steer the discussion**: *Esas mevzuğa qaytayıq* (let’s return to the main topic).'],
    ex: [['Doğru, paalı, amma buña degerdir.', 'True, it’s expensive, but it’s worth it.'], ['Men sizinen tamamen razı degilim.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['razı', 'razi']], ['but: ___', ['amma', 'lâkin']]] },
  text: { title: 'Uzaqtan oquv: fikir', paras: [
    ['Bir taraftan, uzaqtan oquv köy talebelerine yañı imkânlar berdi, diger taraftan, er evde yahşı internet yoq.', 'On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'],
    ['Videolardan çoq şey ögrenmek mümkün olğanına baqmadan, ocanıñ yerini iç bir şey tutamay.', 'Although much can be learned from videos, nothing can take the teacher’s place.'],
    ['Demek, menim fikirimce, ekisini birleştirmek eñ yahşısı.', 'So, in my opinion, combining the two is best.']] },
});
