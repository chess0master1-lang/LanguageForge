import { depthBlock } from './_depth.js';

// Albanian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_SQ = depthBlock('sq', 21, {
  conn: { label: 'Megjithëse, pavarësisht, që të', can: ['Use megjithëse and pavarësisht', 'Use që të + subjunctive for purpose', 'Use prandaj, nga ana tjetër, përveç kësaj'],
    words: [['megjithëse', 'although', 'conj'], ['pavarësisht', 'despite; regardless of', 'prep'], ['përveç kësaj', 'besides; moreover', 'phrase']],
    summary: 'Megjithëse binte shi, dolëm shëtitje (although it was raining, we went for a walk); Pavarësisht shiut, ndeshja u zhvillua (despite the rain the match took place).',
    body: ['**Although**: *megjithëse / ndonëse* + clause; **despite**: *pavarësisht* + noun (*pavarësisht shiut*).', '**Purpose**: *që të* + subjunctive: *Ngrihem herët që të mos vonohem*.', '**Linking**: *prandaj* (that is why), *nga ana tjetër* (on the other hand), *përveç kësaj* (moreover).'],
    ex: [['Megjithëse binte shi, dolëm shëtitje.', 'Although it was raining, we went for a walk.'], ['Pavarësisht shiut, ndeshja u zhvillua.', 'Despite the rain, the match took place.'], ['Ngrihem herët që të mos vonohem.', 'I get up early so as not to be late.']],
    drills: [['although: ___', ['megjithëse', 'ndonëse']], ['so that: që ___', ['të']]] },
  arg: { can: ['Use nga njëra anë … nga ana tjetër', 'Use sipas mendimit tim, pra, me pak fjalë'],
    words: [ ['sipas mendimit tim', 'in my opinion', 'phrase'], ['me pak fjalë', 'in short', 'phrase']],
    summary: 'Së pari, së dyti; nga njëra anë … nga ana tjetër; sipas mendimit tim; pra; me pak fjalë.',
    body: ['**Ordering**: *së pari, së dyti, përveç kësaj, së fundi* (finally).', '**Balancing**: *nga njëra anë …, nga ana tjetër …*.', '**Positioning**: *sipas mendimit tim* (in my opinion), *për shembull*, *pra* (so), *me pak fjalë* (in short).'],
    ex: [['Nga njëra anë, qyteti i madh ofron punë, nga ana tjetër, jeta atje është e shtrenjtë.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Sipas mendimit tim, arsimi është më i rëndësishmi.', 'In my opinion, education matters most.']],
    drills: [['firstly: së ___', ['pari']], ['in short: me pak ___', ['fjalë', 'fjale']]] },
  hedge: { label: 'Ndoshta, duket, gjoja', can: ['Use ndoshta, me siguri', 'Use duket se, mendohet se and gjoja'],
    words: [['ndoshta', 'perhaps', 'adv'], ['duket se', 'it seems that', 'phrase'], ['mendohet se', 'it is thought that', 'phrase'],],
    summary: 'Ndoshta (perhaps), me siguri (surely, most likely); Duket se … (it seems that …); Mendohet se … (it is thought that …); gjoja (supposedly).',
    body: ['**Probability**: *me siguri* (surely; often “most likely”), *ndoshta* (perhaps), *vështirë se* (hardly).', '**Seeming**: *duket se …*.', '**Distance and hearsay**: *mendohet se …*, *gjoja* (supposedly). The admirative from unit 10 also marks surprise or reported facts.'],
    ex: [['Duket se mbledhja do të shtyhet.', 'It seems the meeting will be postponed.'], ['Mendohet se kjo kishë është një mijë vjeçare.', 'This church is thought to be a thousand years old.']],
    drills: [['perhaps: ___', ['ndoshta']], ['supposedly: ___', ['gjoja']]] },
  dis: { label: 'Është e vërtetë … por', can: ['Concede with është e vërtetë që … por', 'Disagree with nuk jam plotësisht dakord'],
    words: [['dakord', 'in agreement', 'adj'], ['kundërshtim', 'objection', 'n']],
    summary: 'Është e vërtetë që është shtrenjtë, por ia vlen (it’s true it’s expensive, but it’s worth it); Nuk jam plotësisht dakord me ju (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Është e vërtetë që …, por …*, *Keni të drejtë, megjithatë …*.', '**Disagree politely**: *Nuk jam plotësisht dakord*, *Unë e shoh pak ndryshe*.', '**Steer the discussion**: *Le të kthehemi te tema* (let’s get back to the topic).'],
    ex: [['Është e vërtetë që është shtrenjtë, por ia vlen.', 'It’s true it’s expensive, but it’s worth it.'], ['Nuk jam plotësisht dakord me ju.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['dakord']], ['entirely: ___', ['plotësisht', 'plotesisht']]] },
  text: { title: 'Mësimi në distancë: një mendim', paras: [
    ['Nga njëra anë, mësimi në distancë u dha nxënësve të fshatrave mundësi të reja, nga ana tjetër, jo çdo shtëpi ka internet të mirë.', 'On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'],
    ['Megjithëse nga videot mund të mësosh shumë, asgjë nuk e zëvendëson mësuesin.', 'Although you can learn a lot from videos, nothing replaces the teacher.'],
    ['Pra, sipas mendimit tim, më mirë është t’i kombinojmë të dyja.', 'So, in my opinion, it is best to combine the two.']] },
});
