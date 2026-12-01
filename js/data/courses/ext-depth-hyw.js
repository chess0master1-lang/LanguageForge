import { depthBlock } from './_depth.js';

// Western Armenian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text, in classical
// orthography with Western pronunciation in the romanisation. Original examples authored for LanguageForge; awaiting
// native-speaker review.
export const EXT_DEPTH_HYW = depthBlock('hyw', 14, {
  conn: { label: 'Թէեւ, հակառակ, որպէսզի', can: ['Use teev (although) and hagarag (despite)', 'Use vorbeszi + subjunctive for purpose', 'Use ador hamar, payts, adge zad'],
    words: [ ['հակառակ', 'despite (after dative)', 'postp', 'hagarag'], ['ատոր համար', 'that is why', 'phrase', 'ador hamar'], ['ատկէ զատ', 'besides that', 'phrase', 'adge zad']],
    summary: 'Թէեւ անձրեւ կու գար, քալելու գացինք (although it was raining, we went for a walk); Կանուխ կ՚արթննամ, որպէսզի չուշանամ (I get up early so as not to be late).',
    body: ['**Although**: *թէեւ …*; **despite**: dative + *հակառակ* (*անձրեւին հակառակ*).', '**Purpose**: *որպէսզի* + subjunctive: *որպէսզի չուշանամ*.', '**Linking**: *ատոր համար* (that is why), *բայց* (but), *ատկէ զատ* (besides).'],
    ex: [['Թէեւ անձրեւ կու գար, քալելու գացինք։', 'teev antsrev gu kar, kalelu katsink. — Although it was raining, we went for a walk.'], ['Անձրեւին հակառակ՝ խաղը տեղի ունեցաւ։', 'antsrevin hagarag, khaghë deghi unetsav. — Despite the rain, the match took place.'], ['Կանուխ կ՚արթննամ, որպէսզի չուշանամ։', 'ganukh gartnnam, vorbeszi chushanam. — I get up early so as not to be late.']],
    drills: [['although: ___', ['թէեւ', 'teev']], ['so that: ___', ['որպէսզի', 'vorbeszi']]] },
  arg: { can: ['Use meg goghme … myus goghme', 'Use im gartsikov, garj ësadz'],
    words: [['մէկ կողմէ', 'on the one hand', 'phrase', 'meg goghme'], ['միւս կողմէ', 'on the other hand', 'phrase', 'myus goghme'], ['իմ կարծիքով', 'in my opinion', 'phrase', 'im gartsikov']],
    summary: 'Նախ, երկրորդ. մէկ կողմէ … միւս կողմէ. իմ կարծիքով. ատոր համար. կարճ ըսած։',
    body: ['**Ordering**: *նախ, երկրորդ, ատկէ զատ, վերջապէս* (finally).', '**Balancing**: *մէկ կողմէ …, միւս կողմէ …*.', '**Positioning**: *իմ կարծիքով* (in my opinion), *օրինակ*, *ատոր համար* (that is why), *կարճ ըսած* (in short).'],
    ex: [['Մէկ կողմէ մեծ քաղաքը գործ կու տայ, միւս կողմէ հոն կեանքը սուղ է։', 'meg goghme medz kaghakë kordz gu da, myus goghme hon gyankë sugh e. — On the one hand the big city gives work; on the other, life there is expensive.'], ['Իմ կարծիքով կրթութիւնը ամենէն կարեւորն է։', 'im gartsikov grtutyunë amenen garevorn e. — In my opinion, education matters most.']],
    drills: [['in my opinion: իմ ___', ['կարծիքով', 'gartsikov']], ['on the other hand: ___ կողմէ', ['միւս', 'myus']]] },
  hedge: { label: 'Թերեւս, կարծես, կ՚ըսեն', can: ['Use terevs (perhaps)', 'Use gartses and gësen'],
    words: [['թերեւս', 'perhaps', 'adv', 'terevs'], ['կարծես', 'it seems; as if', 'adv', 'gartses'], ['կ՚ըսեն', 'they say', 'v', 'gësen']],
    summary: 'Թերեւս (perhaps); Կարծես … (it seems …); Կ՚ըսեն, որ … (they say that …).',
    body: ['**Probability**: *անպայման* (certainly), *թերեւս* (perhaps).', '**Seeming**: *կարծես …*.', '**Hearsay**: *կ՚ըսեն, որ …* (they say that).'],
    ex: [['Կարծես հանդիպումը պիտի յետաձգուի։', 'gartses hantibumë bidi hedatsgvi. — It seems the meeting will be postponed.'], ['Կ՚ըսեն, որ այս եկեղեցին հազար տարեկան է։', 'gësen, vor ays yegeghetsin hazar daregan e. — They say this church is a thousand years old.']],
    drills: [['perhaps: ___', ['թերեւս', 'terevs']], ['they say: ___', ['կ՚ըսեն', 'gësen', 'gesen']]] },
  dis: { label: 'Ճիշդ է … բայց', can: ['Concede with jishd e … payts', 'Disagree with amboghchutyamp hamatsayn chem'],
    words: [['համաձայն', 'in agreement', 'adj', 'hamatsayn']],
    summary: 'Ճիշդ է, սուղ է, բայց կ՚արժէ (true, it’s expensive, but it’s worth it); Ամբողջութեամբ համաձայն չեմ (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Ճիշդ է, …, բայց …*.', '**Disagree politely**: *Ամբողջութեամբ համաձայն չեմ*, *Ես զայն քիչ մը տարբեր կերպով կը տեսնեմ*.', '**Steer the discussion**: *Վերադառնանք նիւթին* (let’s return to the subject).'],
    ex: [['Ճիշդ է, սուղ է, բայց կ՚արժէ։', 'jishd e, sugh e, payts garzhe. — True, it’s expensive, but it’s worth it.'], ['Ամբողջութեամբ համաձայն չեմ։', 'amboghchutyamp hamatsayn chem. — I don’t entirely agree.']],
    drills: [['in agreement: ___', ['համաձայն', 'hamatsayn']], ['but: ___', ['բայց', 'payts']]] },
  text: { title: 'Առցանց ուսում. կարծիք մը', paras: [
    ['Մէկ կողմէ առցանց ուսումը գիւղերու աշակերտներուն սորվելու առիթ տուաւ, միւս կողմէ ամէն տուն լաւ համացանց չունի։', 'meg goghme artsants usumë kyughweru ashagerdnerun sorvelu arit dvav, myus goghme amen dun lav hamatsants chuni. — On the one hand, online study gave village pupils a chance to learn; on the other, not every home has good internet.'],
    ['Թէեւ տեսերիզներէն շատ բան կարելի է սորվիլ, բայց ոչինչ ուսուցիչին տեղը չի բռներ։', 'teev deserizneren shad pan gareli e sorvil, payts vochinch usutsichin deghë chi prner. — Although a lot can be learned from videos, nothing takes the teacher’s place.'],
    ['Ատոր համար իմ կարծիքով լաւագոյնը երկուքը միացնելն է։', 'ador hamar im gartsikov lavaguynë yergukë miatsnelën e. — That is why, in my opinion, combining the two is best.']] },
});
