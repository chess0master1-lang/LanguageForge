import { depthBlock } from './_depth.js';

// Somali B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_SO = depthBlock('so', 21, {
  conn: { label: 'In kasta oo, si … u, sidaas darteed', can: ['Use in kasta oo for “although”', 'Use si … u for purpose', 'Use sidaas darteed, laakiin, intaa waxaa dheer'],
    words: [['in kasta oo', 'although; even though', 'conj'],],
    summary: 'In kasta oo roob da’ayay, waan socod tagnay (although it was raining, we went for a walk); Waxaan kacaa goor hore si aanan u daahin (I get up early so as not to be late).',
    body: ['**Although**: *in kasta oo* + clause.', '**Purpose**: *si … u* + verb: *si aanan u daahin* (so that I am not late).', '**Linking**: *sidaas darteed* (therefore), *laakiin* (but), *intaa waxaa dheer* (moreover).'],
    ex: [['In kasta oo roob da’ayay, waan socod tagnay.', 'Although it was raining, we went for a walk.'], ['In kasta oo roobku da’ayay, ciyaartii waa la qabtay.', 'Although it was raining, the match was held.'], ['Waxaan kacaa goor hore si aanan u daahin.', 'I get up early so as not to be late.']],
    drills: [['therefore: sidaas ___', ['darteed']], ['but: ___', ['laakiin']]] },
  arg: { can: ['Use dhinac … dhinaca kale', 'Use aniga ahaan and kooban'],
    words: [['dhinaca kale', 'on the other hand', 'phrase'], ['aniga ahaan', 'as for me; in my view', 'phrase']],
    summary: 'Marka hore, marka labaad; dhinac … dhinaca kale; aniga ahaan; sidaas darteed; si kooban.',
    body: ['**Ordering**: *marka hore, marka labaad, intaa waxaa dheer, ugu dambayn* (finally).', '**Balancing**: *dhinac …, dhinaca kale …*.', '**Positioning**: *aniga ahaan / ra’yigayga* (in my view), *tusaale ahaan*, *sidaas darteed* (therefore), *si kooban* (in short).'],
    ex: [['Dhinac, magaalada weyn waxay bixisaa shaqo; dhinaca kale, noloshu halkaas waa qaali.', 'On the one hand the big city provides work; on the other, life there is expensive.'], ['Aniga ahaan, waxbarashadu waa waxa ugu muhiimsan.', 'In my view, education is the most important thing.']],
    drills: [['first: marka ___', ['hore']], ['on the other hand: dhinaca ___', ['kale']]] },
  hedge: { label: 'Malaha, waxay u egtahay, waxaa la sheegaa', can: ['Use malaha (perhaps)', 'Use waxay u egtahay and waxaa la sheegaa'],
    words: [['malaha', 'perhaps', 'adv'], ['waxaa la sheegaa', 'it is said', 'phrase']],
    summary: 'Malaha (perhaps); Waxay u egtahay in … (it seems that …); Waxaa la sheegaa in … (it is said that …).',
    body: ['**Probability**: *hubaal* (certainly), *malaha* (perhaps).', '**Seeming**: *waxay u egtahay in …*.', '**Hearsay**: *waxaa la sheegaa in …* (it is said that).'],
    ex: [['Waxay u egtahay in kulanka dib loo dhigi doono.', 'It seems the meeting will be postponed.'], ['Waxaa la sheegaa in masaajidkan uu jiray kun sano.', 'It is said that this mosque has stood for a thousand years.']],
    drills: [['perhaps: ___', ['malaha']], ['it is said: waxaa la ___', ['sheegaa']]] },
  dis: { label: 'Waa run … laakiin', can: ['Concede with waa run … laakiin', 'Disagree with si buuxda kuuguma raacsani'],
    words: [['raacsan', 'agreeing; in agreement', 'adj']],
    summary: 'Waa run inuu qaali yahay, laakiin wuu istaahilaa (it’s true it’s expensive, but it’s worth it); Si buuxda kuuguma raacsani (I don’t fully agree with you).',
    body: ['**Concede, then counter**: *Waa run in …, laakiin …*.', '**Disagree politely**: *Si buuxda kuuguma raacsani*, *Anigu si kale ayaan u arkaa*.', '**Steer the discussion**: *Aan ku noqonno mawduuca* (let’s return to the topic).'],
    ex: [['Waa run inuu qaali yahay, laakiin wuu istaahilaa.', 'It’s true it’s expensive, but it’s worth it.'], ['Si buuxda kuuguma raacsani.', 'I don’t fully agree with you.']],
    drills: [['it’s true: waa ___', ['run']], ['but: ___', ['laakiin']]] },
  text: { title: 'Waxbarashada internetka: ra’yi', paras: [
    ['Dhinac, waxbarashada internetku waxay fursad siisay ardayda miyiga; dhinaca kale, guri kastaa ma laha internet wanaagsan.', 'On the one hand, online learning gave rural students an opportunity; on the other, not every home has good internet.'],
    ['In kasta oo wax badan laga baran karo muuqaallada, waxba ma beddeli karaan macallinka.', 'Although a lot can be learned from videos, nothing can replace the teacher.'],
    ['Sidaas darteed, aniga ahaan, waxa ugu fiican waa in labada la isku daro.', 'Therefore, in my view, the best thing is to combine the two.']] },
});
