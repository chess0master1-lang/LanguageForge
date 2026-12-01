import { depthBlock } from './_depth.js';

// Javanese B2 → C1 depth (connectors, argument, hedging with jaréné, disagreement) with a C1 opinion text, in ngoko
// with krama notes. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_JV = depthBlock('jv', 21, {
  conn: { label: 'Sanajan, supaya, mula', can: ['Use sanajan … tetep', 'Use supaya for purpose', 'Use mula, malah, saliyané iku'],
    words: [['sanajan', 'although; even though', 'conj'], ['supaya', 'so that', 'conj'], ['saliyané iku', 'besides that; moreover', 'phrase']],
    summary: 'Sanajan udan, aku tetep mlaku-mlaku (even though it was raining, I still went for a walk); Aku tangi esuk supaya ora telat (I get up early so as not to be late).',
    body: ['**Although**: *sanajan …, tetep …*.', '**Purpose**: *supaya / ben* + clause: *Aku tangi esuk supaya ora telat*. In krama: *supados*.', '**Linking**: *mula* (so), *malah* (instead, on the contrary), *saliyané iku* (moreover).'],
    ex: [['Sanajan udan, aku tetep mlaku-mlaku.', 'Even though it was raining, I still went for a walk.'], ['Sanajan udan, pertandhingané tetep dianakaké.', 'Despite the rain, the match still went ahead.'], ['Aku tangi esuk supaya ora telat.', 'I get up early so as not to be late.']],
    drills: [['although: ___', ['sanajan', 'senajan']], ['so that: ___', ['supaya', 'ben']]] },
  arg: { can: ['Use ing sisih siji … ing sisih liya', 'Use miturut aku, dadi, cekaké'],
    words: [['ing sisih siji', 'on the one hand', 'phrase'], ['ing sisih liya', 'on the other hand', 'phrase'], ['miturut aku', 'in my opinion', 'phrase'], ['cekaké', 'in short', 'adv']],
    summary: 'Kapisan, kapindho; ing sisih siji … ing sisih liya; miturut aku; dadi; cekaké.',
    body: ['**Ordering**: *kapisan, kapindho, saliyané iku, pungkasané* (finally).', '**Balancing**: *ing sisih siji …, ing sisih liya …*.', '**Positioning**: *miturut aku* (in my opinion; krama *miturut kula*), *upamané*, *dadi* (so), *cekaké* (in short).'],
    ex: [['Ing sisih siji, kutha gedhé nyedhiyakaké gawéan; ing sisih liya, urip ing kana larang.', 'On the one hand the big city provides work; on the other, life there is expensive.'], ['Miturut aku, pendhidhikan iku sing paling penting.', 'In my opinion, education is the most important.']],
    drills: [['in my opinion: ___ aku', ['miturut']], ['in short: ___', ['cekaké', 'cekake']]] },
  hedge: { label: 'Mbokmenawa, kayané, jaréné', can: ['Use mbokmenawa and kayané', 'Report hearsay with jaréné'],
    words: [['mbokmenawa', 'perhaps; probably', 'adv'], ['kayané', 'it seems', 'adv'], ['jaréné', 'reportedly; so they say', 'adv']],
    summary: 'Mbokmenawa (perhaps); Kayané … (it seems …); Jaréné … (reportedly …).',
    body: ['**Probability**: *mesthi* (surely), *mbokmenawa* (perhaps, probably).', '**Seeming**: *kayané …*.', '**Hearsay**: *jaréné …* (so they say); krama *criyosipun*.'],
    ex: [['Kayané rapaté arep diundur.', 'It seems the meeting will be postponed.'], ['Jaréné masjid iki wis umur sewu taun.', 'Reportedly this mosque is a thousand years old.']],
    drills: [['reportedly: ___', ['jaréné', 'jarene']], ['it seems: ___', ['kayané', 'kayane']]] },
  dis: { label: 'Pancen … nanging', can: ['Concede with pancen … nanging', 'Disagree with aku ora pati setuju'],
    words: [['setuju', 'to agree', 'v'], ['pancen', 'indeed; admittedly', 'adv']],
    summary: 'Pancen larang, nanging pantes (it’s expensive, admittedly, but worth it); Aku ora pati setuju (I don’t really agree).',
    body: ['**Concede, then counter**: *Pancen …, nanging …*.', '**Disagree politely**: *Aku ora pati setuju* (krama *Kula mboten patos sarujuk*), *Aku nduwé panemu liya*.', '**Steer the discussion**: *Ayo bali menyang perkara pokok*.'],
    ex: [['Pancen larang, nanging pantes.', 'It’s expensive, admittedly, but worth it.'], ['Aku ora pati setuju karo kowé.', 'I don’t really agree with you.']],
    drills: [['to agree: ___', ['setuju']], ['admittedly: ___', ['pancen']]] },
  text: { title: 'Sinau daring: panemu', paras: [
    ['Ing sisih siji, sinau daring mènèhi kesempatan marang bocah-bocah ing désa; ing sisih liya, ora kabèh omah duwé internet sing apik.', 'On the one hand, online learning gave village children a chance; on the other, not every house has good internet.'],
    ['Sanajan akèh sing bisa disinaoni saka vidéo, ora ana sing bisa ngganti guru.', 'Although much can be learned from videos, nothing can replace a teacher.'],
    ['Dadi, miturut aku, sing paling apik yaiku nggabungaké loro-loroné.', 'So, in my opinion, the best is to combine both.']] },
});
