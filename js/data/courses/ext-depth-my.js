import { depthBlock } from './_depth.js';

// Burmese B2 → C1 depth (connectors, argument, hedging with the hearsay particle တဲ့, disagreement) with a C1 opinion
// text, in colloquial style. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_MY = depthBlock('my', 21, {
  conn: { label: 'ပေမဲ့၊ -အောင်၊ ဒါကြောင့်', can: ['Use -bay meh (although, but)', 'Use -aung for “so that”', 'Use da gyaung, da bay meh, da apyin'],
    words: [ ['ဒါ့အပြင်', 'besides that', 'phrase', 'da apyin']],
    summary: 'မိုးရွာနေပေမဲ့ ကျွန်တော်တို့ လမ်းလျှောက်ထွက်ခဲ့တယ် (although it was raining, we went for a walk); နောက်မကျအောင် စောစောထတယ် (I get up early so as not to be late).',
    body: ['**Although**: verb + *ပေမဲ့* (colloquial; formal *သော်လည်း*).', '**Purpose**: verb + *အောင်* (so that): *နောက်မကျအောင်*.', '**Linking**: *ဒါကြောင့်* (therefore), *ဒါပေမဲ့* (but), *ဒါ့အပြင်* (besides that).'],
    ex: [['မိုးရွာနေပေမဲ့ ကျွန်တော်တို့ လမ်းလျှောက်ထွက်ခဲ့တယ်။', 'mo ywa nay bay meh, kyanaw doh lan shauk htwet keh deh. — Although it was raining, we went for a walk.'], ['နောက်မကျအောင် စောစောထတယ်။', 'nauk ma kya aung saw saw hta deh. — I get up early so as not to be late.']],
    drills: [['therefore: ___', ['ဒါကြောင့်', 'da gyaung']], ['but: ___', ['ဒါပေမဲ့', 'da bay meh']]] },
  arg: { can: ['Use ta bet hma … nauk ta bet hma', 'Use kyanaw amyin hma, achoke a phyint'],
    words: [['တစ်ဖက်မှာ', 'on the one hand', 'phrase', 'ta bet hma'], ['ကျွန်တော့်အမြင်မှာ', 'in my view (male speaker)', 'phrase', 'kyanaw amyin hma'], ['အချုပ်အားဖြင့်', 'in short', 'phrase', 'achoke a phyint']],
    summary: 'ပထမ၊ ဒုတိယ; တစ်ဖက်မှာ … နောက်တစ်ဖက်မှာ; ကျွန်တော့်အမြင်မှာ; ဒါကြောင့်; အချုပ်အားဖြင့်.',
    body: ['**Ordering**: *ပထမ, ဒုတိယ, ဒါ့အပြင်, နောက်ဆုံး* (finally).', '**Balancing**: *တစ်ဖက်မှာ …, နောက်တစ်ဖက်မှာ …*.', '**Positioning**: *ကျွန်တော့်အမြင်မှာ* / female *ကျွန်မအမြင်မှာ* (in my view), *ဥပမာ*, *ဒါကြောင့်* (therefore), *အချုပ်အားဖြင့်* (in short).'],
    ex: [['တစ်ဖက်မှာ မြို့ကြီးမှာ အလုပ်ရှိတယ်၊ နောက်တစ်ဖက်မှာ အဲဒီမှာ နေရတာ ဈေးကြီးတယ်။', 'ta bet hma myo gyi hma alote shi deh, nauk ta bet hma ae di hma nay ya da zay gyi deh. — On the one hand the big city has work; on the other, living there is expensive.'], ['ကျွန်တော့်အမြင်မှာ ပညာရေးက အရေးအကြီးဆုံးပါ။', 'kyanaw amyin hma pyinnya yay ga ayay agyi zone ba. — In my view, education is the most important.']],
    drills: [['for example: ___', ['ဥပမာ', 'u pa ma', 'upama']], ['on the one hand: တစ်ဖက်___', ['မှာ', 'hma']]] },
  hedge: { label: 'ဖြစ်နိုင်တယ်၊ ထင်တယ်၊ တဲ့', can: ['Use phyit naing deh and htin deh', 'Report hearsay with the particle တဲ့'],
    words: [['ဖြစ်နိုင်တယ်', 'it is possible; maybe', 'phrase', 'phyit naing deh'], ['ထင်တယ်', 'I think; it seems', 'v', 'htin deh'], ['တဲ့', 'reportedly (hearsay particle)', 'part', 'deh']],
    summary: 'ဖြစ်နိုင်တယ် (maybe); … ထင်တယ် (I think, it seems …); … တဲ့ (reportedly, they say).',
    body: ['**Probability**: *သေချာတယ်* (it’s certain), *ဖြစ်နိုင်တယ်* (it’s possible).', '**Seeming**: … *ထင်တယ်* (I think, it seems).', '**Hearsay**: sentence-final *တဲ့* marks what others said.'],
    ex: [['အစည်းအဝေး ရွှေ့မယ် ထင်တယ်။', 'asi awe shway meh htin deh. — I think the meeting will be moved.'], ['ဒီဘုရားက နှစ်တစ်ထောင် ရှိပြီတဲ့။', 'di hpaya ga hnit ta htaung shi bi deh. — They say this pagoda is a thousand years old.']],
    drills: [['reportedly (particle): ___', ['တဲ့', 'deh']], ['I think: ___', ['ထင်တယ်', 'htin deh']]] },
  dis: { label: 'မှန်ပါတယ် … ဒါပေမဲ့', can: ['Concede with … hman ba deh, da bay meh', 'Disagree with apyei awa thabaw ma tu ba bu'],
    words: [['သဘောတူ', 'to agree', 'v', 'thabaw tu']],
    summary: 'ဈေးကြီးတာ မှန်ပါတယ်၊ ဒါပေမဲ့ တန်ပါတယ် (it’s true it’s expensive, but it’s worth it); ကျွန်တော် အပြည့်အဝ သဘောမတူပါဘူး (I don’t fully agree).',
    body: ['**Concede, then counter**: *… မှန်ပါတယ်၊ ဒါပေမဲ့ …*.', '**Disagree politely**: *အပြည့်အဝ သဘောမတူပါဘူး*, *ကျွန်တော် နည်းနည်း တခြားလို မြင်တယ်*.', '**Steer the discussion**: *အဓိကအကြောင်းကို ပြန်ပြောရအောင်* (let’s get back to the main point).'],
    ex: [['ဈေးကြီးတာ မှန်ပါတယ်၊ ဒါပေမဲ့ တန်ပါတယ်။', 'zay gyi da hman ba deh, da bay meh tan ba deh. — It’s true it’s expensive, but it’s worth it.'], ['ကျွန်တော် အပြည့်အဝ သဘောမတူပါဘူး။', 'kyanaw apyei awa thabaw ma tu ba bu. — I don’t fully agree.']],
    drills: [['to agree: ___', ['သဘောတူ', 'thabaw tu']]] },
  text: { title: 'အွန်လိုင်းပညာရေး: အမြင်တစ်ခု', paras: [
    ['တစ်ဖက်မှာ အွန်လိုင်းပညာရေးက ကျေးရွာက ကျောင်းသားတွေကို စာသင်ခွင့် ပေးတယ်၊ နောက်တစ်ဖက်မှာ အိမ်တိုင်းမှာ အင်တာနက် ကောင်းကောင်း မရှိဘူး။', 'ta bet hma online pyinnya yay ga kyay ywa ga kyaung tha dway go sa thin gwin pay deh, nauk ta bet hma ein daing hma internet kaung gaung ma shi bu. — On the one hand, online learning gave village students a chance to study; on the other, not every home has good internet.'],
    ['ဗီဒီယိုကနေ အများကြီး သင်လို့ရပေမဲ့ ဆရာ့နေရာကို ဘယ်အရာမှ အစားမထိုးနိုင်ဘူး။', 'video ga nay amya gyi thin loh ya bay meh, saya nay ya go beh aya hma asa ma htoe naing bu. — Although you can learn a lot from videos, nothing can take the teacher’s place.'],
    ['ဒါကြောင့် ကျွန်တော့်အမြင်မှာ နှစ်ခုလုံးကို ပေါင်းစပ်တာ အကောင်းဆုံးပါ။', 'da gyaung kyanaw amyin hma hnit khu lone go paung sat da akaung zone ba. — So, in my view, combining both is best.']] },
});
