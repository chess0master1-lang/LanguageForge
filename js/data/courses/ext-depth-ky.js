import { depthBlock } from './_depth.js';

// Kyrgyz B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_KY = depthBlock('ky', 21, {
  conn: { label: 'Карабастан, үчүн, ошондуктан', can: ['Use -ganyna karabastan and + dative karabastan', 'Use -bash üchün for purpose', 'Use oshonduktan, teskerisinche, andan tyshkary'],
    words: [ ['тескерисинче', 'on the contrary', 'adv', 'teskerisinche'],],
    summary: 'Жамгыр жааганына карабастан, сейилдегени чыктык (although it was raining, we went for a walk); Жамгырга карабастан, оюн өттү (despite the rain the match took place).',
    body: ['**Although / despite**: verb + *-ганына карабастан*, or noun + dative + *карабастан*.', '**Purpose**: *-баш үчүн* (so as not to) / *-уу үчүн*: *Кечикпеш үчүн эрте турам*.', '**Linking**: *ошондуктан* (that is why), *тескерисинче* (on the contrary), *андан тышкары* (moreover).'],
    ex: [['Жамгыр жааганына карабастан, сейилдегени чыктык.', 'Jamgyr jaaganyna karabastan, seyildegeni chyktyk. — Although it was raining, we went for a walk.'], ['Жамгырга карабастан, оюн өттү.', 'Jamgyrga karabastan, oyun öttü. — Despite the rain, the match took place.'], ['Кечикпеш үчүн эрте турам.', 'Kechikpesh üchün erte turam. — I get up early so as not to be late.']],
    drills: [['despite: ___', ['карабастан', 'karabastan']], ['that is why: ___', ['ошондуктан', 'oshonduktan']]] },
  arg: { can: ['Use bir jagynan … ekinchi jagynan', 'Use menin oyumcha, demek, kyskasy'],
    words: [['бир жагынан', 'on the one hand', 'phrase', 'bir jagynan'], ['экинчи жагынан', 'on the other hand', 'phrase', 'ekinchi jagynan'], ['менин оюмча', 'in my opinion', 'phrase', 'menin oyumcha'], ['кыскасы', 'in short', 'adv', 'kyskasy']],
    summary: 'Биринчиден, экинчиден; бир жагынан … экинчи жагынан; менин оюмча; демек; кыскасы.',
    body: ['**Ordering**: *биринчиден, экинчиден, андан тышкары, акырында* (finally).', '**Balancing**: *бир жагынан …, экинчи жагынан …*.', '**Positioning**: *менин оюмча* (in my opinion), *мисалы*, *демек* (so), *кыскасы* (in short).'],
    ex: [['Бир жагынан, чоң шаар жумуш сунуштайт, экинчи жагынан, ал жакта жашоо кымбат.', 'Bir jagynan, chong shaar jumush sunushtayt, ekinchi jagynan, al jakta jashoo kymbat. — On the one hand a big city offers work; on the other, life there is expensive.'], ['Менин оюмча, билим эң маанилүү.', 'Menin oyumcha, bilim eñ maanilüü. — In my opinion, education matters most.']],
    drills: [['in my opinion: менин ___', ['оюмча', 'oyumcha']], ['in short: ___', ['кыскасы', 'kyskasy']]] },
  hedge: { label: 'Балким, окшойт, деп айтышат', can: ['Use balkim and syyagy', 'Use … okshoyt and … dep aytyshat'],
    words: [['балким', 'perhaps', 'adv', 'balkim'], ['окшойт', 'it seems', 'v', 'okshoyt'], ['деп айтышат', 'they say', 'phrase', 'dep aytyshat']],
    summary: 'Балким (perhaps); … окшойт (it seems …); … деп айтышат (they say …).',
    body: ['**Probability**: *сөзсүз* (certainly), *сыягы* (apparently, probably), *балким* (perhaps).', '**Seeming**: verb + *окшойт*: *жылдырылат окшойт*.', '**Hearsay**: *… деп айтышат* (they say), and the evidential *-ыптыр* from unit 10.'],
    ex: [['Жыйын жылдырылат окшойт.', 'Jyyyn jyldyrylat okshoyt. — It seems the meeting will be postponed.'], ['Бул мечит миң жылдык деп айтышат.', 'Bul mechit miñ jyldyk dep aytyshat. — They say this mosque is a thousand years old.']],
    drills: [['perhaps: ___', ['балким', 'balkim']], ['it seems: … ___', ['окшойт', 'okshoyt']]] },
  dis: { label: 'Туура … бирок', can: ['Concede with tuura … birok', 'Disagree with toluk makul emesmin'],
    words: [['макул', 'in agreement; OK', 'adj', 'makul'], ['каршылык', 'objection', 'n', 'karshylyk']],
    summary: 'Туура, кымбат, бирок ага татыктуу (true, it’s expensive, but it’s worth it); Мен сиз менен толук макул эмесмин (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Туура, …, бирок …*, *Сиз туура айтасыз, бирок …*.', '**Disagree politely**: *Мен толук макул эмесмин*, *Мен буга бир аз башкача карайм*.', '**Steer the discussion**: *Негизги темага кайтып келели* (let’s return to the main topic).'],
    ex: [['Туура, кымбат, бирок ага татыктуу.', 'Tuura, kymbat, birok aga tatyktuu. — True, it’s expensive, but it’s worth it.'], ['Мен сиз менен толук макул эмесмин.', 'Men siz menen toluk makul emesmin. — I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['макул', 'makul']], ['but: ___', ['бирок', 'birok']]] },
  text: { title: 'Аралыктан окутуу: пикир', paras: [
    ['Бир жагынан, аралыктан окутуу айыл окуучуларына жаңы мүмкүнчүлүктөрдү берди, экинчи жагынан, ар бир үйдө жакшы интернет жок.', 'Bir jagynan, aralyktan okutuu ayyl okuuchularyna jañy mümkünchülüktördü berdi, ekinchi jagynan, ar bir üydö jakshy internet jok. — On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'],
    ['Видеолордон көп нерсе үйрөнсө болгону менен, мугалимдин ордун эч нерсе баса албайт.', 'Videolordon köp nerse üyrönsö bolgonu menen, mugalimdin ordun ech nerse basa albayt. — Although much can be learned from videos, nothing can take the teacher’s place.'],
    ['Демек, менин оюмча, экөөн айкалыштыруу эң жакшы.', 'Demek, menin oyumcha, eköön aykalyshtyruu eñ jakshy. — So, in my opinion, combining the two is best.']] },
});
