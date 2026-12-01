import { depthBlock } from './_depth.js';

// Tatar B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text; romanisation in Zamanälif
// like the main course. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_TT = depthBlock('tt', 21, {
  conn: { label: 'Карамастан, өчен, шуңа күрә', can: ['Use -ğanına qaramastan and + dative qaramastan', 'Use -mas öçen for purpose', 'Use şuña kürä, kiresençä, monnan tış'],
    words: [ ['киресенчә', 'on the contrary', 'adv', 'kiresençä'],],
    summary: 'Яңгыр яуганына карамастан, без йөрергә чыктык (although it was raining, we went for a walk); Яңгырга карамастан, уен булды (despite the rain the match took place).',
    body: ['**Although / despite**: verb + *-ганына карамастан*, or noun + dative + *карамастан*.', '**Purpose**: *-мас өчен* (so as not to) / *-у өчен*: *Соңга калмас өчен иртә торам*.', '**Linking**: *шуңа күрә* (that is why), *киресенчә* (on the contrary), *моннан тыш* (moreover).'],
    ex: [['Яңгыр яуганына карамастан, без йөрергә чыктык.', 'Yañğır yawğanına qaramastan, bez yörergä çıqtıq. — Although it was raining, we went for a walk.'], ['Яңгырга карамастан, уен булды.', 'Yañğırğa qaramastan, uyın buldı. — Despite the rain, the match took place.'], ['Соңга калмас өчен иртә торам.', 'Soñğa qalmas öçen irtä toram. — I get up early so as not to be late.']],
    drills: [['despite: ___', ['карамастан', 'qaramastan']], ['that is why: шуңа ___', ['күрә', 'kürä']]] },
  arg: { can: ['Use ber yaqtan … ikençe yaqtan', 'Use minemçä, dimäk, qısqası'],
    words: [['бер яктан', 'on the one hand', 'phrase', 'ber yaqtan'], ['икенче яктан', 'on the other hand', 'phrase', 'ikençe yaqtan'], ['минемчә', 'in my opinion', 'adv', 'minemçä'], ['кыскасы', 'in short', 'adv', 'qısqası']],
    summary: 'Беренчедән, икенчедән; бер яктан … икенче яктан; минемчә; димәк; кыскасы.',
    body: ['**Ordering**: *беренчедән, икенчедән, моннан тыш, ахырда* (finally).', '**Balancing**: *бер яктан …, икенче яктан …*.', '**Positioning**: *минемчә* (in my opinion), *мәсәлән*, *димәк* (so), *кыскасы* (in short).'],
    ex: [['Бер яктан, зур шәһәр эш тәкъдим итә, икенче яктан, анда тормыш кыйммәт.', 'Ber yaqtan, zur şähär eş täqdim itä, ikençe yaqtan, anda tormış qıymmät. — On the one hand a big city offers work; on the other, life there is expensive.'], ['Минемчә, белем иң мөһиме.', 'Minemçä, belem iñ möhime. — In my opinion, education matters most.']],
    drills: [['in my opinion: ___', ['минемчә', 'minemçä', 'minemcha']], ['in short: ___', ['кыскасы', 'qısqası']]] },
  hedge: { label: 'Бәлки, ахрысы, диләр', can: ['Use bälki and axrısı', 'Use … kebek and … dilär'],
    words: [['бәлки', 'perhaps', 'adv', 'bälki'], ['ахрысы', 'apparently; probably', 'adv', 'axrısı'], ['диләр', 'they say', 'v', 'dilär']],
    summary: 'Бәлки (perhaps), ахрысы (apparently); … кебек (it seems …); … диләр (they say …).',
    body: ['**Probability**: *һичшиксез* (undoubtedly), *ахрысы* (apparently, probably), *бәлки* (perhaps).', '**Seeming**: verb + *кебек*: *кичектереләчәк кебек*.', '**Hearsay**: *… диләр* (they say).'],
    ex: [['Җыелыш кичектереләчәк кебек.', 'Cıyılış kiçektereläçäk kebek. — It seems the meeting will be postponed.'], ['Бу мәчеткә мең ел диләр.', 'Bu mäçetkä meñ yıl dilär. — They say this mosque is a thousand years old.']],
    drills: [['perhaps: ___', ['бәлки', 'bälki', 'balki']], ['they say: ___', ['диләр', 'dilär', 'dilar']]] },
  dis: { label: 'Дөрес … ләкин', can: ['Concede with döres … läkin', 'Disagree with tulısınça kileşmim'],
    words: [['килешү', 'to agree; agreement', 'v', 'kileşü'], ['каршылык', 'objection', 'n', 'qarşılıq']],
    summary: 'Дөрес, кыйммәт, ләкин ул шуңа тора (true, it’s expensive, but it’s worth it); Мин сезнең белән тулысынча килешмим (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Дөрес, …, ләкин …*, *Сез хаклы, әмма …*.', '**Disagree politely**: *Мин тулысынча килешмим*, *Мин моңа бераз башкача карыйм*.', '**Steer the discussion**: *Төп темага кайтыйк* (let’s return to the main topic).'],
    ex: [['Дөрес, кыйммәт, ләкин ул шуңа тора.', 'Döres, qıymmät, läkin ul şuña tora. — True, it’s expensive, but it’s worth it.'], ['Мин сезнең белән тулысынча килешмим.', 'Min sezneñ belän tulısınça kileşmim. — I don’t entirely agree with you.']],
    drills: [['true: ___', ['дөрес', 'döres', 'dores']], ['but: ___', ['ләкин', 'läkin', 'lakin']]] },
  text: { title: 'Ераклыктан укыту: фикер', paras: [
    ['Бер яктан, ераклыктан укыту авыл укучыларына яңа мөмкинлекләр бирде, икенче яктан, һәр өйдә яхшы интернет юк.', 'Ber yaqtan, yıraqlıqtan uqıtu awıl uquçılarına yaña mömkinleklär birde, ikençe yaqtan, här öydä yaxşı internet yuq. — On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'],
    ['Видеолардан күп нәрсә өйрәнергә мөмкин булса да, укытучыны бернәрсә дә алыштырмый.', 'Videolardan küp närsä öyränergä mömkin bulsa da, uqıtuçını bernärsä dä alıştırmıy. — Although much can be learned from videos, nothing replaces the teacher.'],
    ['Димәк, минемчә, икесен берләштерү иң яхшысы.', 'Dimäk, minemçä, ikesen berläşterü iñ yaxşısı. — So, in my opinion, combining the two is best.']] },
});
