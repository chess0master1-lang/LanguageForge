import { depthBlock } from './_depth.js';

// Khmer B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples authored
// for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_KM = depthBlock('km', 21, {
  conn: { label: 'ទោះបី … ក៏ដោយ, ដើម្បី, ដូច្នេះ', can: ['Use tus bei … kor doy', 'Use daembei for purpose', 'Use dauchneh, pontae, leus pi nih'],
    words: [['ទោះបី', 'although; even if', 'conj', 'tus bei'], ['ដើម្បី', 'in order to', 'conj', 'daembei'],],
    summary: 'ទោះបីភ្លៀងក៏ដោយ យើងនៅតែទៅដើរលេង (although it was raining, we still went for a walk); ខ្ញុំក្រោកពីព្រលឹម ដើម្បីកុំឲ្យយឺត (I get up early so as not to be late).',
    body: ['**Although**: *ទោះបី … ក៏ដោយ*, with *នៅតែ* (still) in the main clause.', '**Purpose**: *ដើម្បី* + verb; *ដើម្បីកុំឲ្យ* (so as not to).', '**Linking**: *ដូច្នេះ* (therefore), *ប៉ុន្តែ* (but), *លើសពីនេះ* (moreover).'],
    ex: [['ទោះបីភ្លៀងក៏ដោយ យើងនៅតែទៅដើរលេង។', 'tus bei phlieng kor doy, yeung nov tae tov dae leng. — Although it was raining, we still went for a walk.'], ['ខ្ញុំក្រោកពីព្រលឹម ដើម្បីកុំឲ្យយឺត។', 'khnhom kraok pi prolim daembei kom aoy yeut. — I get up early so as not to be late.']],
    drills: [['in order to: ___', ['ដើម្បី', 'daembei']], ['therefore: ___', ['ដូច្នេះ', 'dauchneh']]] },
  arg: { can: ['Use mkhang … mkhang tiet', 'Use tam kumnit khnhom, sarob mok'],
    words: [['ម្ខាង', 'on one side', 'phrase', 'mkhang'], ['ម្ខាងទៀត', 'on the other side', 'phrase', 'mkhang tiet'], ['តាមគំនិតខ្ញុំ', 'in my opinion', 'phrase', 'tam kumnit khnhom'], ['សរុបមក', 'in sum', 'phrase', 'sarob mok']],
    summary: 'ទីមួយ, ទីពីរ; ម្ខាង … ម្ខាងទៀត; តាមគំនិតខ្ញុំ; ដូច្នេះ; សរុបមក.',
    body: ['**Ordering**: *ទីមួយ, ទីពីរ, លើសពីនេះ, ចុងក្រោយ* (finally).', '**Balancing**: *ម្ខាង …, ម្ខាងទៀត …*.', '**Positioning**: *តាមគំនិតខ្ញុំ* (in my opinion), *ឧទាហរណ៍*, *ដូច្នេះ* (therefore), *សរុបមក* (in sum).'],
    ex: [['ម្ខាង ទីក្រុងធំមានការងារ ម្ខាងទៀត ការរស់នៅទីនោះថ្លៃ។', 'mkhang tikrong thom mean kar ngear, mkhang tiet kar ruos nov ti noh thlai. — On the one hand the big city has work; on the other, living there is expensive.'], ['តាមគំនិតខ្ញុំ ការអប់រំសំខាន់ជាងគេ។', 'tam kumnit khnhom kar abrum samkhan cheang ke. — In my opinion, education matters most.']],
    drills: [['in my opinion: តាម___ខ្ញុំ', ['គំនិត', 'kumnit']], ['in sum: ___', ['សរុបមក', 'sarob mok']]] },
  hedge: { label: 'ប្រហែល, ហាក់ដូចជា, គេថា', can: ['Use prohael (perhaps)', 'Use hak doch chea and ke tha'],
    words: [['ប្រហែល', 'perhaps; about', 'adv', 'prohael'], ['ហាក់ដូចជា', 'it seems', 'phrase', 'hak doch chea'], ['គេថា', 'they say', 'phrase', 'ke tha']],
    summary: 'ប្រហែល (perhaps); ហាក់ដូចជា … (it seems …); គេថា … (they say …).',
    body: ['**Probability**: *ច្បាស់ជា* (certainly), *ប្រហែល* (perhaps).', '**Seeming**: *ហាក់ដូចជា …*.', '**Hearsay**: *គេថា …* (they say), *ឮថា …* (I heard that).'],
    ex: [['ហាក់ដូចជាការប្រជុំនឹងត្រូវពន្យារពេល។', 'hak doch chea kar prochum nueng trov ponyea pel. — It seems the meeting will be postponed.'], ['គេថាវត្តនេះមានអាយុមួយពាន់ឆ្នាំ។', 'ke tha voat nih mean ayu muoy poan chnam. — They say this temple is a thousand years old.']],
    drills: [['perhaps: ___', ['ប្រហែល', 'prohael']], ['they say: ___', ['គេថា', 'ke tha']]] },
  dis: { label: 'ពិតមែន … ប៉ុន្តែ', can: ['Concede with pit men … pontae', 'Disagree with min yol srob teang srong te'],
    words: [['យល់ស្រប', 'to agree', 'v', 'yol srob']],
    summary: 'ពិតមែនហើយថាវាថ្លៃ ប៉ុន្តែវាសមនឹងតម្លៃ (it’s true it’s expensive, but it’s worth it); ខ្ញុំមិនយល់ស្របទាំងស្រុងទេ (I don’t fully agree).',
    body: ['**Concede, then counter**: *ពិតមែនហើយថា …, ប៉ុន្តែ …*.', '**Disagree politely**: *ខ្ញុំមិនយល់ស្របទាំងស្រុងទេ*, *ខ្ញុំមើលឃើញខុសគ្នាបន្តិច*.', '**Steer the discussion**: *យើងត្រឡប់ទៅប្រធានបទវិញ* (let’s get back to the topic).'],
    ex: [['ពិតមែនហើយថាវាថ្លៃ ប៉ុន្តែវាសមនឹងតម្លៃ។', 'pit men haey tha vea thlai, pontae vea som nueng tamlai. — It’s true it’s expensive, but it’s worth it.'], ['ខ្ញុំមិនយល់ស្របទាំងស្រុងទេ។', 'khnhom min yol srob teang srong te. — I don’t fully agree.']],
    drills: [['to agree: ___', ['យល់ស្រប', 'yol srob']], ['but: ___', ['ប៉ុន្តែ', 'pontae']]] },
  text: { title: 'ការសិក្សាតាមអនឡាញ៖ មតិមួយ', paras: [
    ['ម្ខាង ការសិក្សាតាមអនឡាញបានផ្តល់ឱកាសដល់សិស្សនៅជនបទ ម្ខាងទៀត មិនមែនគ្រប់ផ្ទះសុទ្ធតែមានអ៊ីនធឺណិតល្អទេ។', 'mkhang kar seksa tam online ban phtal aokas dol sers nov chunabot, mkhang tiet min men krob phteah sot tae mean internet laor te. — On the one hand, online study gave rural students an opportunity; on the other, not every home has good internet.'],
    ['ទោះបីយើងអាចរៀនបានច្រើនពីវីដេអូក៏ដោយ ក៏គ្មានអ្វីអាចជំនួសគ្រូបានដែរ។', 'tus bei yeung ach rien ban chraen pi video kor doy, kor kmean avei ach chumnuos kru ban dae. — Although we can learn a lot from videos, nothing can replace a teacher.'],
    ['ដូច្នេះ តាមគំនិតខ្ញុំ ការផ្សំទាំងពីរល្អបំផុត។', 'dauchneh, tam kumnit khnhom kar phsam teang pir laor bamphot. — Therefore, in my opinion, combining both is best.']] },
});
