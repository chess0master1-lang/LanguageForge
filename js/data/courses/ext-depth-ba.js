import { depthBlock } from './_depth.js';

// Bashkir B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text; romanisation follows the
// main course (ś for ҫ, ð for ҙ). Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_BA = depthBlock('ba', 11, {
  conn: { label: 'Ҡарамаҫтан, өсөн, шуға күрә', can: ['Use -ıwına qaramaśtan and + dative qaramaśtan', 'Use -maś öśön for purpose', 'Use şuğa kürä, läkin, unan tış'],
    words: [ ['унан тыш', 'besides that', 'phrase', 'unan tış']],
    summary: 'Ямғыр яуыуына ҡарамаҫтан, беҙ йөрөргә сыҡтыҡ (although it was raining, we went for a walk); Ямғырға ҡарамаҫтан, уйын булды (despite the rain the match took place).',
    body: ['**Although / despite**: verb + *-ыуына ҡарамаҫтан*, or noun + dative + *ҡарамаҫтан*.', '**Purpose**: *-маҫ өсөн* (so as not to): *Һуңға ҡалмаҫ өсөн иртә торам*.', '**Linking**: *шуға күрә* (that is why), *ләкин* (but), *унан тыш* (besides).'],
    ex: [['Ямғыр яуыуына ҡарамаҫтан, беҙ йөрөргә сыҡтыҡ.', 'Yamğır yawıwına qaramaśtan, beð yörörgä sıqtıq. — Although it was raining, we went for a walk.'], ['Ямғырға ҡарамаҫтан, уйын булды.', 'Yamğırğa qaramaśtan, uyın buldı. — Despite the rain, the match took place.'], ['Һуңға ҡалмаҫ өсөн иртә торам.', 'Huñğa qalmaś öśön irtä toram. — I get up early so as not to be late.']],
    drills: [['despite: ___', ['ҡарамаҫтан', 'qaramaśtan', 'qaramastan']], ['but: ___', ['ләкин', 'läkin', 'lakin']]] },
  arg: { can: ['Use ber yaqtan … ikense yaqtan', 'Use mineñsä, qıśqahı'],
    words: [['бер яҡтан', 'on the one hand', 'phrase', 'ber yaqtan'], ['икенсе яҡтан', 'on the other hand', 'phrase', 'ikense yaqtan'], ['минеңсә', 'in my opinion', 'adv', 'mineñsä'], ['ҡыҫҡаһы', 'in short', 'adv', 'qıśqahı']],
    summary: 'Беренсенән, икенсенән; бер яҡтан … икенсе яҡтан; минеңсә; шуға күрә; ҡыҫҡаһы.',
    body: ['**Ordering**: *беренсенән, икенсенән, унан тыш, аҙаҡ* (finally).', '**Balancing**: *бер яҡтан …, икенсе яҡтан …*.', '**Positioning**: *минеңсә* (in my opinion), *мәҫәлән*, *шуға күрә* (that is why), *ҡыҫҡаһы* (in short).'],
    ex: [['Бер яҡтан, ҙур ҡала эш тәҡдим итә, икенсе яҡтан, унда тормош ҡиммәт.', 'Ber yaqtan, ður qala eş täqdim itä, ikense yaqtan, unda tormoş qimmät. — On the one hand a big city offers work; on the other, life there is expensive.'], ['Минеңсә, белем иң мөһиме.', 'Mineñsä, belem iñ möhime. — In my opinion, education matters most.']],
    drills: [['in my opinion: ___', ['минеңсә', 'mineñsä', 'minensa']], ['in short: ___', ['ҡыҫҡаһы', 'qıśqahı']]] },
  hedge: { label: 'Бәлки, ахырыһы, тиҙәр', can: ['Use bälki and axırıhı', 'Use … kewek and … tiðär'],
    words: [['бәлки', 'perhaps', 'adv', 'bälki'], ['ахырыһы', 'apparently', 'adv', 'axırıhı'], ['тиҙәр', 'they say', 'v', 'tiðär']],
    summary: 'Бәлки (perhaps), ахырыһы (apparently); … тиҙәр (they say …).',
    body: ['**Probability**: *һис шикһеҙ* (undoubtedly), *ахырыһы* (apparently), *бәлки* (perhaps).', '**Seeming**: verb + *кеүек* (it seems).', '**Hearsay**: *… тиҙәр* (they say).'],
    ex: [['Йыйылыш кисектереләсәк кеүек.', 'Yıyılış kisektereläsäk kewek. — It seems the meeting will be postponed.'], ['Был мәсеткә мең йыл тиҙәр.', 'Bıl mäsetkä meñ yıl tiðär. — They say this mosque is a thousand years old.']],
    drills: [['perhaps: ___', ['бәлки', 'bälki', 'balki']], ['they say: ___', ['тиҙәр', 'tiðär']]] },
  dis: { label: 'Дөрөҫ … ләкин', can: ['Concede with döröś … läkin', 'Disagree with tulıhınsa kileşmäyem'],
    words: [['килешеү', 'to agree; agreement', 'v', 'kileşew']],
    summary: 'Дөрөҫ, ҡиммәт, ләкин уға тора (true, it’s expensive, but it’s worth it); Мин һеҙҙең менән тулыһынса килешмәйем (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Дөрөҫ, …, ләкин …*.', '**Disagree politely**: *Мин тулыһынса килешмәйем*.', '**Steer the discussion**: *Төп темаға ҡайтайыҡ* (let’s return to the main topic).'],
    ex: [['Дөрөҫ, ҡиммәт, ләкин уға тора.', 'Döröś, qimmät, läkin uğa tora. — True, it’s expensive, but it’s worth it.'], ['Мин һеҙҙең менән тулыһынса килешмәйем.', 'Min heððeñ menän tulıhınsa kileşmäyem. — I don’t entirely agree with you.']],
    drills: [['true: ___', ['дөрөҫ', 'döröś']]] },
  text: { title: 'Алыҫтан уҡытыу: фекер', paras: [
    ['Бер яҡтан, алыҫтан уҡытыу ауыл уҡыусыларына яңы мөмкинлектәр бирҙе, икенсе яҡтан, һәр өйҙә яҡшы интернет юҡ.', 'Ber yaqtan, alıśtan uqıtıw awıl uqıwsılarına yañı mömkinlektär birðe, ikense yaqtan, här öyðä yaqşı internet yuq. — On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'],
    ['Видеоларҙан күп нәмә өйрәнергә мөмкин булһа ла, уҡытыусыны бер нәмә лә алмаштырмай.', 'Videolarðan küp nämä öyränergä mömkin bulha la, uqıtıwsını ber nämä lä almaştırmay. — Although much can be learned from videos, nothing replaces the teacher.'],
    ['Шуға күрә, минеңсә, икеһен берләштереү иң яҡшыһы.', 'Şuğa kürä, mineñsä, ikehen berläşterew iñ yaqşıhı. — That is why, in my opinion, combining both is best.']] },
});
