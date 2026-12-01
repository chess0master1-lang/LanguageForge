import { V } from './_make.js';

// Turkish B2 → C1 depth: indirect speech with -dığını / -eceğini and diye, connectors, hedging and polite
// disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_TR = {
  tr: {
    units: [
      { n: 25, level: 'B2', title: 'Geleceğini söyledi: indirect speech', goal: 'Report statements and questions.', can: ['Use -dığını / -eceğini söyledi', 'Report yes/no questions with -ip -mediğini sordu', 'Use diye'] },
      { n: 26, level: 'B2', title: 'Rağmen, için, oysa: connectors', goal: 'Link ideas: concession, cause, purpose and contrast.', can: ['Use -mesine rağmen and + dative rağmen', 'Use -diği için and -mek için', 'Use oysa and bu yüzden'] },
      { n: 27, level: 'C1', title: 'Galiba, herhalde, düşünülüyor: hedging', goal: 'Express degrees of certainty.', can: ['Use galiba, herhalde, muhtemelen', 'Use -dığı düşünülüyor for formal distance'] },
      { n: 28, level: 'C1', title: 'Size katılmıyorum: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with haklısınız ama', 'Disagree with size katılmıyorum, farklı düşünüyorum'] },
    ],
    vocab: [
      V('sormak', 'to ask', 'v', 'essentials', 25), V('diye', 'saying; (quotes words or intentions)', 'conj', 'grammar', 25),
      V('oysa', 'whereas; yet', 'conj', 'academic', 26), V('bu yüzden', 'that’s why; therefore', 'phrase', 'academic', 26),
      V('galiba', 'apparently; I think', 'adv', 'academic', 27), V('herhalde', 'probably; I suppose', 'adv', 'academic', 27), V('muhtemelen', 'probably', 'adv', 'academic', 27), V('düşünülmek', 'to be thought', 'v', 'academic', 27),
      V('katılmak', 'to agree (with: -e); to join', 'v', 'academic', 28), V('haklı', 'right (having a point)', 'adj', 'academic', 28), V('itiraz', 'objection', 'n', 'academic', 28),
    ],
    grammar: [
      { id: 'tr-depth-reported', u: 25, level: 'B2', title: 'Indirect speech: -dığını, -eceğini, diye', summary: 'Yarın geleceğini söyledi (he said he would come tomorrow); Türkçe konuşup konuşmadığımı sordu (she asked whether I speak Turkish).',
        body: ['**Statements** become a nominalised clause in the accusative: past/present → *-dığını*, future → *-eceğini*: *Yorgun olduğunu söyledi*, *Yarın geleceğini söyledi*.', '**Yes/no questions**: *-ip -mediğini sordu*: *Türkçe konuşup konuşmadığımı sordu*. Question words stay: *Nerede oturduğunu bilmiyorum*.', '**diye** quotes words or intentions directly: *“Yarın gelirim” diye söz verdi* (he promised, saying “I’ll come tomorrow”).'],
        examples: [['Yarın geleceğini söyledi.', 'He said that he would come tomorrow.'], ['Türkçe konuşup konuşmadığımı sordu.', 'She asked whether I speak Turkish.'], ['Nerede oturduğunu bilmiyorum.', 'I don’t know where he lives.']],
        drills: [{ p: 'He said he would come: Geleceğini ___', a: ['söyledi'] }, { p: 'She asked whether I speak: konuşup ___ sordu', a: ['konuşmadığımı'] }],
        mistakes: [{ wrong: 'Yarın gelecek söyledi.', right: 'Yarın geleceğini söyledi.', why: 'The reported clause needs the nominalised form with possessive and accusative: geleceğini.' }] },
      { id: 'tr-depth-connectors', u: 26, level: 'B2', title: 'Concession, cause, purpose and contrast', summary: 'Yağmur yağmasına rağmen yürüyüşe çıktık (although it was raining, we went for a walk); Hasta olduğu için gelmedi (he didn’t come because he was ill).',
        body: ['**Although / despite**: verb + *-mesine rağmen*, or noun + dative + *rağmen*: *yağmura rağmen* (despite the rain).', '**Because**: *-diği için*; **in order to**: *-mek için*: *Geç kalmamak için erken kalkıyorum*.', '**Contrast and result**: *oysa* (whereas, yet), *bu yüzden* (that’s why), *ayrıca* (moreover).'],
        examples: [['Yağmur yağmasına rağmen yürüyüşe çıktık.', 'Although it was raining, we went for a walk.'], ['Hasta olduğu için gelmedi.', 'He didn’t come because he was ill.'], ['Meşgul olduğunu söyledi, oysa evdeydi.', 'He said he was busy, yet he was at home.']],
        drills: [{ p: 'despite the rain: yağmura ___', a: ['rağmen'] }, { p: 'so as not to be late: geç kalmamak ___', a: ['için'] }],
        mistakes: [{ wrong: 'Yağmur rağmen maç oynandı.', right: 'Yağmura rağmen maç oynandı.', why: 'A noun before rağmen takes the dative: yağmura.' }] },
      { id: 'tr-depth-hedging', u: 27, level: 'C1', title: 'Hedging and degrees of certainty', summary: 'Galiba yağmur yağacak (it looks like it’s going to rain); Herhalde evdedir (he’s probably at home); … olduğu düşünülüyor (it is thought that …).',
        body: ['**Probability**: *kesinlikle* (definitely), *muhtemelen* (probably), *belki* (perhaps), *pek sanmıyorum* (I hardly think so).', '**Guessing**: *galiba*, *sanırım* (I think), *herhalde* + *-dir*: *Herhalde evdedir*.', '**Formal distance**: *-dığı düşünülüyor / tahmin ediliyor*: *Bu kilisenin bin yıllık olduğu düşünülüyor*.'],
        examples: [['Galiba yağmur yağacak.', 'It looks like it’s going to rain.'], ['Herhalde evdedir.', 'He’s probably at home.'], ['Bu kilisenin bin yıllık olduğu düşünülüyor.', 'This church is thought to be a thousand years old.']],
        drills: [{ p: 'probably: ___', a: ['muhtemelen', 'herhalde'] }, { p: 'it is thought: ___', a: ['düşünülüyor'] }] },
      { id: 'tr-depth-disagree', u: 28, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Haklısınız, pahalı ama buna değer (you’re right, it’s expensive, but it’s worth it); Size katılmıyorum (I don’t agree with you).',
        body: ['**Concede, then counter**: *Haklısınız ama …*, *Tabii ki …, ancak …*.', '**Disagree politely**: *Size pek katılmıyorum*, *Kusura bakmayın ama ben farklı düşünüyorum* (forgive me, but I think differently).', '**Steer the discussion**: *Asıl konuya dönelim* (let’s get back to the main point).'],
        examples: [['Haklısınız, pahalı ama buna değer.', 'You’re right, it’s expensive, but it’s worth it.'], ['Kusura bakmayın ama ben farklı düşünüyorum.', 'Forgive me, but I see it differently.']],
        drills: [{ p: 'I don’t agree with you: Size ___', a: ['katılmıyorum'] }, { p: 'you’re right: ___', a: ['haklısınız', 'haklısın'] }] },
    ],
    texts: [
      { title: 'Uzaktan eğitim: bir görüş', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Uzaktan eğitim köylerdeki öğrencilere yeni fırsatlar sundu; oysa her evde iyi bir internet bağlantısı yok.', 'Distance learning offered pupils in villages new opportunities; yet not every home has a good internet connection.'], ['Videolardan çok şey öğrenilebilmesine rağmen hiçbir şey öğretmenin yerini tutamaz.', 'Although much can be learned from videos, nothing can take the place of a teacher.'], ['Bu yüzden bence en iyisi ikisini birleştirmek.', 'That’s why, in my view, the best thing is to combine the two.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine the two', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
