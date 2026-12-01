import { V } from "./_make.js";

// Hijazi Arabic (urban Jeddah / Mecca) B1 → C1: must and can, the progressive, conditionals, relative clauses,
// arguing and register, with role-plays at B1, B2 and C1 and a C1 reading text. Authored for LanguageForge
// (original); awaiting review by a native Hijazi speaker.
const B1 = { level: "B1", goal: "Explain a problem and agree what to do." };
const B2 = { level: "B2", goal: "Plan something that depends on conditions." };
const C1 = { level: "C1", goal: "Give a balanced opinion, answer an objection and propose a way forward." };

export const EXT_ACW_C1 = {
  acw: {
    units: [
      { n: 7, level: "B1", title: "لازم وأقدر: must, can and want", goal: "Say what you have to, can and want to do.", can: ["Say لازم أروح", "Say أقدر أساعدك / ما أقدر", "Say أبغى أشتري"] },
      { n: 8, level: "B1", title: "قاعد: what is going on", goal: "Describe what is happening now and what was happening.", can: ["Use قاعد + verb for now", "Use كنت قاعد for the past"] },
      { n: 9, level: "B2", title: "إذا ولو: conditions", goal: "Talk about real and unreal conditions.", can: ["Use إذا for real conditions", "Use لو … كان for unreal ones"] },
      { n: 10, level: "B2", title: "اللي: describing people and things", goal: "Add detail with relative clauses.", can: ["Use اللي (who, which, that)", "Describe a person you met"] },
      { n: 11, level: "C1", title: "Arguing in Hijazi: connectors", goal: "Give and defend an opinion in a discussion.", can: ["Use بس, عشان كدا, مع إنو, بالنسبة لي, يعني", "Weigh two sides"] },
      { n: 12, level: "C1", title: "Register: Hijazi, Standard Arabic and English", goal: "Move between everyday Hijazi and the formal words of meetings and news.", can: ["Recognise Standard Arabic words in formal talk", "Notice English loans at work"] },
    ],
    vocab: [
      V("لازم", "must; it is necessary", "adj", "grammar", 7, { tr: "lāzim" }), V("أقدر", "I can", "v", "grammar", 7, { tr: "agdar" }), V("ساعد", "to help", "v", "essentials", 7, { tr: "sāʿad" }), V("أشتري", "I buy", "v", "shopping", 7, { tr: "ashtari" }), V("جوال", "mobile phone", "n", "technology", 7, { tr: "jawwāl" }),
      V("قاعد", "(doing) right now; sitting", "adj", "grammar", 8, { tr: "gāʿid" }), V("أشتغل", "I work", "v", "work", 8, { tr: "ashtaghil" }), V("أتفرج", "I watch", "v", "leisure", 8, { tr: "atfarraj" }), V("الدوام", "working hours; the office", "n", "work", 8, { tr: "id-dawām" }),
      V("إذا", "if (real condition)", "conj", "grammar", 9, { tr: "iza" }), V("لو", "if (unreal condition)", "conj", "grammar", 9, { tr: "law" }), V("البحر", "the sea", "n", "nature", 9, { tr: "il-baḥar" }), V("مطرت", "it rained", "v", "weather", 9, { tr: "maṭarat" }),
      V("اللي", "who; which; that", "pron", "grammar", 10, { tr: "illi" }), V("رجّال", "man", "n", "family", 10, { tr: "rijjāl" }), V("حرمة", "woman", "n", "family", 10, { tr: "ḥurma" }), V("جار", "neighbour", "n", "home", 10, { tr: "jār" }),
      V("بس", "but; only", "conj", "academic", 11, { tr: "bas" }), V("عشان كدا", "that’s why", "phrase", "academic", 11, { tr: "ʿashān kida" }), V("مع إنو", "even though", "phrase", "academic", 11, { tr: "maʿa innu" }), V("بالنسبة لي", "in my view", "phrase", "academic", 11, { tr: "bin-nisba lī" }), V("يعني", "I mean; that is", "phrase", "academic", 11, { tr: "yaʿni" }),
      V("الاجتماع", "the meeting", "n", "work", 12, { tr: "il-ijtimāʿ" }), V("المشروع", "the project", "n", "work", 12, { tr: "il-mashrūʿ" }), V("الميزانية", "the budget", "n", "work", 12, { tr: "il-mīzāniyya" }), V("ضروري", "necessary", "adj", "academic", 12, { tr: "ḍarūri" }),
    ],
    grammar: [
      { id: "acw-must-can", u: 7, level: "B1", title: "Must, can and want: لازم، أقدر، أبغى", summary: "لازم أروح (lāzim arūḥ, I must go); أقدر أساعدك (agdar asāʿdak, I can help you); أبغى أشتري (abgha ashtari, I want to buy).",
        body: ["**Must**: *لازم* + the verb in the right person: *لازم أروح*, *لازم تجي* (you must come).", "**Can**: *أقدر، تقدر، يقدر* + verb; negative *ما أقدر* (I can’t).", "**Want**: *أبغى، تبغى، يبغى* + verb: *أبغى أشتري جوال*."],
        examples: [["لازم أروح الدوام دحين.", "lāzim arūḥ id-dawām daḥīn. — I have to go to work now."], ["ما أقدر أجي بكرة.", "mā agdar aji bukra. — I can’t come tomorrow."]],
        drills: [{ p: "I want: ___", a: ["أبغى", "abgha"] }, { p: "must: ___", a: ["لازم", "lāzim", "lazim"] }] },
      { id: "acw-progressive", u: 8, level: "B1", title: "The progressive: قاعد", summary: "قاعد أشتغل (gāʿid ashtaghil, I’m working); كنت قاعد أتفرج (kunt gāʿid atfarraj, I was watching).",
        body: ["**Right now**: *قاعد / قاعدة* + verb: *قاعد أشتغل*, *قاعدة تطبخ* (she is cooking).", "**Was doing**: *كنت قاعد* + verb.", "**Future**: *حـ* or *راح* + verb: *حروح* (I’ll go), *راح أكلمك* (I’ll call you)."],
        examples: [["قاعد أشتغل، حكلمك بعدين.", "gāʿid ashtaghil, ḥakallimak baʿdēn. — I’m working; I’ll call you later."], ["كنت قاعد أتفرج على التلفزيون لما جيت.", "kunt gāʿid atfarraj ʿala t-tilifizyōn lamman jīt. — I was watching TV when you came."]],
        drills: [{ p: "I’m working: ___ أشتغل", a: ["قاعد", "gāʿid", "gaid"] }, { p: "I watch: ___", a: ["أتفرج", "atfarraj"] }] },
      { id: "acw-conditional", u: 9, level: "B2", title: "Conditions: إذا and لو", summary: "إذا ما مطرت، حنروح الكورنيش (if it doesn’t rain, we’ll go to the Corniche); لو كنت عارف كان قلت لك (if I’d known, I’d have told you).",
        body: ["**Real**: *إذا* (iza) + past: *إذا ما مطرت، حنروح الكورنيش*.", "**Unreal**: *لو* … *كان*: *لو كنت عارف كان قلت لك*.", "**Jeddah’s Corniche** runs for kilometres along the Red Sea."],
        examples: [["إذا ما مطرت، حنروح الكورنيش يوم الجمعة.", "iza mā maṭarat, ḥanrūḥ il-kurnīsh yōm il-jumʿa. — If it doesn’t rain, we’ll go to the Corniche on Friday."], ["لو كنت عارف كان قلت لك.", "law kunt ʿārif kān gultallak. — If I had known, I would have told you."]],
        drills: [{ p: "if (real): ___", a: ["إذا", "iza", "idha"] }, { p: "if (unreal): ___", a: ["لو", "law"] }] },
      { id: "acw-relative", u: 10, level: "B2", title: "Relative clauses: اللي", summary: "الرجال اللي شفته أمس (the man I saw yesterday); الحرمة اللي ساكنة جنبنا (the woman who lives next to us).",
        body: ["**اللي** joins a description to a noun: *الرجّال اللي شفته أمس*.", "**Back-reference**: the verb keeps a pronoun for the object: *شفته* (I saw him).", "**Very**: Hijazi often says *مرة*: *مرة حلو* (very nice)."],
        examples: [["الرجّال اللي شفته أمس جارنا.", "ir-rijjāl illi shuftu ams jārna. — The man I saw yesterday is our neighbour."], ["الحرمة اللي ساكنة جنبنا دكتورة.", "il-ḥurma illi sākna jambina daktōra. — The woman who lives next to us is a doctor."]],
        drills: [{ p: "who, which: ___", a: ["اللي", "illi"] }, { p: "neighbour: ___", a: ["جار", "jār", "jar"] }] },
      { id: "acw-arguing", u: 11, level: "C1", title: "Arguing in Hijazi: connectors", summary: "بالنسبة لي، الفكرة حلوة، بس …; عشان كدا; مع إنو; يعني.",
        body: ["Connectors: *بس* (but), *عشان كدا* (that’s why), *مع إنو* (even though), *بالنسبة لي* (in my view), *يعني* (I mean).", "**Softening**: *يمكن* (maybe), *أشوف إنو* (I think that).", "**Disagreeing politely**: *أحترم رأيك، بس …*"],
        examples: [["بالنسبة لي، الفكرة حلوة، بس لازم نفكر في السعر.", "bin-nisba lī, il-fikra ḥilwa, bas lāzim nfakkir fi s-siʿr. — In my view the idea is nice, but we have to think about the price."], ["مع إنو غالي، حيفيد الكل.", "maʿa innu ghāli, ḥayfīd il-kull. — Even though it’s expensive, it will help everyone."]],
        drills: [{ p: "that’s why: عشان ___", a: ["كدا", "kida"] }, { p: "I mean: ___", a: ["يعني", "yaʿni", "yani"] }] },
      { id: "acw-register", u: 12, level: "C1", title: "Register: Hijazi, Standard Arabic and English", summary: "In meetings and news Hijazi speakers mix in Standard Arabic words (الاجتماع، المشروع، الميزانية، ضروري); at work English loans are common.",
        body: ["**Formal words** come from Standard Arabic: *الاجتماع*, *المشروع*, *الميزانية*.", "**Code-mixing**: office speech borrows English words alongside the Arabic ones.", "**Reading**: news, signs and official texts are in Standard Arabic; the Modern Standard Arabic course covers reading at C1."],
        examples: [["عندنا اجتماع بكرة عن ميزانية المشروع.", "ʿindana ijtimāʿ bukra ʿan mīzāniyyat il-mashrūʿ. — We have a meeting tomorrow about the project budget."]],
        drills: [{ p: "the project: ___", a: ["المشروع", "il-mashrūʿ", "mashru"] }, { p: "necessary: ___", a: ["ضروري", "ḍarūri", "daruri"] }] },
    ],
    scenarios: [
      { ...B1, title: "الجوال خربان", setting: "A phone shop in Jeddah.", turns: [
        { bot: ["أهلين، إيش أقدر أخدمك؟", "ahlēn, ēsh agdar akhdimak? — Hello, how can I help you?"], kw: [["خربان", "kharbān", "kharban"]], model: ["اشتريت الجوال دا أمس، بس خربان.", "ishtarēt il-jawwāl da ams, bas kharbān. — I bought this phone yesterday, but it’s broken."] },
        { bot: ["تبغى جوال تاني ولا فلوسك؟", "tibgha jawwāl tāni walla flūsak? — Do you want another phone or your money?"], kw: [["أبغى", "abgha"]], model: ["أبغى جوال تاني.", "abgha jawwāl tāni. — I want another phone."] },
        { bot: ["تمام، تقدر تجي بكرة؟", "tamām, tigdar tiji bukra? — OK, can you come tomorrow?"], kw: [["أقدر", "agdar"]], model: ["إيوه، أقدر أجي العصر.", "aywa, agdar aji il-ʿaṣr. — Yes, I can come in the afternoon."] },
      ] },
      { ...B2, title: "مشوار الكورنيش", setting: "Two friends planning an evening out.", turns: [
        { bot: ["نروح الكورنيش يوم الجمعة؟", "nrūḥ il-kurnīsh yōm il-jumʿa? — Shall we go to the Corniche on Friday?"], kw: [["إذا", "iza", "idha"]], model: ["إذا ما مطرت، نروح.", "iza mā maṭarat, nrūḥ. — If it doesn’t rain, we’ll go."] },
        { bot: ["وإذا مطرت؟", "w iza maṭarat? — And if it rains?"], kw: [["البيت", "il-bēt", "bet"]], model: ["نقعد في البيت.", "nugʿud fi l-bēt. — We’ll stay at home."] },
        { bot: ["مين حيسوق؟", "mīn ḥaysūg? — Who’s going to drive?"], kw: [["أنا", "ana"]], model: ["أنا حسوق، وانت جيب الأكل.", "ana ḥasūg, w inta jīb il-akl. — I’ll drive, and you bring the food."] },
      ] },
      { ...C1, title: "الحديقة الجديدة", setting: "A neighbourhood meeting about a new park.", turns: [
        { bot: ["إيش رأيك في الحديقة الجديدة؟", "ēsh raʾyak fi l-ḥadīga l-jdīda? — What do you think of the new park?"], kw: [["بس", "bas"]], model: ["الفكرة حلوة، بس لازم نفكر في المواقف.", "il-fikra ḥilwa, bas lāzim nfakkir fi l-mawāgif. — The idea is nice, but we have to think about parking."] },
        { bot: ["فيه ناس يقولوا إنها غالية مرة.", "fī nās yigūlu innaha ghālya marra. — Some people say it’s very expensive."], kw: [["مع إنو", "maʿa innu", "ma innu", "مع إنها", "maʿa innaha"]], model: ["مع إنها غالية، حتفيد الحارة كلها.", "maʿa innaha ghālya, ḥatfīd il-ḥāra kullaha. — Even though it’s expensive, it will help the whole neighbourhood."] },
        { bot: ["طيب، إيش نسوي؟", "ṭayyib, ēsh nsawwi? — OK, so what do we do?"], kw: [["عشان كدا", "ʿashān kida", "ashan kida"]], model: ["عشان كدا لازم نكلم البلدية أول.", "ʿashān kida lāzim nkallim il-baladiyya awwal. — That’s why we have to talk to the municipality first."] },
      ] },
    ],
    texts: [
      { title: "رأي في المشروع", level: "C1", kind: "Opinion", source: "Original (LanguageForge)", license: "Original work",
        paras: [["بالنسبة لي، مشروع الحديقة فكرة حلوة، عشان الحارة ما فيها مكان للبزورة يلعبوا.", "bin-nisba lī, mashrūʿ il-ḥadīga fikra ḥilwa, ʿashān il-ḥāra mā fīha makān lil-bazūra yilʿabu. — In my view the park project is a good idea, because the neighbourhood has nowhere for children to play."], ["بس الميزانية كبيرة، ومع إنها حتفيد الكل، لازم نشوف إيش يقولوا الجيران.", "bas il-mīzāniyya kbīra, w maʿa innaha ḥatfīd il-kull, lāzim nshūf ēsh yigūlu l-jīrān. — But the budget is large, and even though it will help everyone, we have to see what the neighbours say."], ["عشان كدا أقترح نسوي اجتماع قبل ما نقرر.", "ʿashān kida agtariḥ nsawwi ijtimāʿ gabl mā ngarrir. — That’s why I suggest we hold a meeting before we decide."]],
        qs: [{ q: "What does the writer suggest before deciding?", a: ["a meeting", "meeting", "hold a meeting"] }] },
    ],
  },
};
