import { depthBlock } from './_depth.js';

// Guadeloupean Creole B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_GCF = depthBlock('gcf', 28, {
  conn: { label: 'Menm si, malgré, pou', can: ['Use menm si and malgré', 'Use pou + verb for purpose', 'Use kidonk, okontrè, anplis'],
    words: [['menm si', 'even though; even if', 'conj'], ['malgré', 'despite', 'prep'], ['anplis', 'moreover', 'adv']],
    summary: 'Menm si lapli té ka tonbé, nou alé maché (even though it was raining, we went for a walk); Malgré lapli, match-la fèt (despite the rain the match took place).',
    body: ['**Even though**: *menm si* + clause; **despite**: *malgré* + noun.', '**Purpose**: *pou* + verb: *An ka lévé bonnè pou pa rivé an rèta*.', '**Linking**: *kidonk* (so), *okontrè* (on the contrary), *anplis* (moreover).'],
    ex: [['Menm si lapli té ka tonbé, nou alé maché.', 'Even though it was raining, we went for a walk.'], ['Malgré lapli, match-la fèt.', 'Despite the rain, the match took place.'], ['An ka lévé bonnè pou pa rivé an rèta.', 'I get up early so as not to arrive late.']],
    drills: [['so, therefore: ___', ['kidonk']], ['despite: ___', ['malgré', 'malgre']]] },
  arg: { can: ['Use on bò … lòt bò', 'Use dapré mwen, an rézimé'],
    words: [['on bò', 'on the one hand', 'phrase'], ['lòt bò', 'on the other hand', 'phrase'], ['dapré mwen', 'in my opinion', 'phrase']],
    summary: 'Anprèmyé; on bò … lòt bò; dapré mwen; kidonk; an rézimé.',
    body: ['**Ordering**: *anprèmyé, apré sa, anplis, pou fini*.', '**Balancing**: *on bò …, lòt bò …*.', '**Positioning**: *dapré mwen* (in my opinion), *pa ègzanp*, *kidonk* (so), *an rézimé* (in short).'],
    ex: [['On bò, gran vil-la ka bay travay; lòt bò, lavi chè la.', 'On the one hand the big town offers work; on the other, life is expensive there.'], ['Dapré mwen, lédikasyon sé sa ki pi enpòtan.', 'In my opinion, education is what matters most.']],
    drills: [['in my opinion: dapré ___', ['mwen']], ['on the other hand: ___ bò', ['lòt', 'lot']]] },
  hedge: { label: 'Pétèt, i sanblé, yo di', can: ['Use pétèt', 'Use i sanblé ki and yo di ki'],
    words: [['pétèt', 'perhaps', 'adv'], ['yo di ki', 'they say that', 'phrase']],
    summary: 'Pétèt (perhaps); I sanblé ki … (it seems that …); Yo di ki … (they say that …).',
    body: ['**Probability**: *sèten* (surely), *pétèt* (perhaps).', '**Seeming**: *i sanblé ki …*.', '**Hearsay**: *yo di ki …* (they say that).'],
    ex: [['I sanblé ki yo ké ranvwayé rényon-la.', 'It seems they will postpone the meeting.'], ['Yo di ki légliz-lasa ni mil lanné.', 'They say this church is a thousand years old.']],
    drills: [['perhaps: ___', ['pétèt', 'petet']], ['they say that: yo ___ ki', ['di']]] },
  dis: { label: 'Sé vré … men', can: ['Concede with sé vré ki … men', 'Disagree with an pa tou-afè dakò'],
    words: [['dakò', 'in agreement', 'adj']],
    summary: 'Sé vré ki i chè, men i vo lapenn (it’s true it’s expensive, but it’s worth it); An pa tou-afè dakò (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Sé vré ki …, men …*, *Ou ni rézon, men …*.', '**Disagree politely**: *An pa tou-afè dakò*, *An ka vwè sa on ti jan diféran*.', '**Steer the discussion**: *Annou rouvin asi sijé-la* (let’s get back to the topic).'],
    ex: [['Sé vré ki i chè, men i vo lapenn.', 'It’s true it’s expensive, but it’s worth it.'], ['An pa tou-afè dakò épi’w.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['dakò', 'dako']], ['but: ___', ['men']]] },
  text: { title: 'Lékòl asi entènèt: on lopinyon', paras: [
    ['On bò, lékòl asi entènèt bay timoun a lakanpay on chans pou aprann; lòt bò, sé pa tout kaz ki ni on bon konègsyon.', 'On the one hand, school over the internet gave children in the countryside a chance to learn; on the other, not every house has a good connection.'],
    ['Menm si nou pé aprann onlo bagay an vidéyo, pon bagay pa ka ranplasé on mèt-lékòl.', 'Even though we can learn a lot from videos, nothing replaces a teacher.'],
    ['Kidonk, dapré mwen, sa ki pi bon sé mété dé-la ansanm.', 'So, in my opinion, the best thing is to put the two together.']] },
});
