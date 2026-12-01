import { V } from "./_make.js";

// Gulf Arabic (Khaleeji: Kuwait, Bahrain, Qatar, UAE) B1 → C1: conditionals, relative clauses, arguing and register,
// with role-plays at B1, B2 and C1 and a C1 reading text. Authored for LanguageForge (original); awaiting review by
// a native Gulf speaker. Gulf varieties differ (e.g. ج as j or y, ك as k or ch); the course follows common Kuwaiti-
// Emirati usage as in its base file.
const B1 = { level: "B1", goal: "Explain a problem and agree what to do." };
const B2 = { level: "B2", goal: "Plan something that depends on conditions." };
const C1 = { level: "C1", goal: "Give a balanced opinion, answer an objection and propose a way forward." };

export const EXT_AFB_C1 = {
  afb: {
    units: [
      { n: 18, level: "B2", title: "إذا ولو: conditions", goal: "Talk about real and unreal conditions.", can: ["Use إذا for real conditions", "Use لو … چان for unreal ones"] },
      { n: 19, level: "B2", title: "اللي: describing people and things", goal: "Add detail with relative clauses.", can: ["Use اللي (who, which, that)", "Describe a person you met"] },
      { n: 20, level: "C1", title: "Arguing in Khaleeji: connectors", goal: "Give and defend an opinion in a discussion.", can: ["Use بس, عشان چذي, مع إنه, بالنسبة لي", "Weigh two sides"] },
      { n: 21, level: "C1", title: "Register: Khaleeji, Standard Arabic and English", goal: "Move between everyday Gulf Arabic and the formal words of meetings and news.", can: ["Recognise Standard Arabic words in formal talk", "Notice English loans at work"] },
    ],
    vocab: [
      V("إذا", "if (real condition)", "conj", "grammar", 18, { tr: "idha" }), V("لو", "if (unreal condition)", "conj", "grammar", 18, { tr: "law" }), V("چان", "was; would have (with لو)", "v", "grammar", 18, { tr: "chān" }), V("الشاليه", "the beach chalet", "n", "leisure", 18, { tr: "ish-shālēh" }),
      V("اللي", "who; which; that", "pron", "grammar", 19, { tr: "illi" }), V("ريّال", "man", "n", "family", 19, { tr: "rayyāl" }), V("يار", "neighbour", "n", "home", 19, { tr: "yār" }), V("ساكن", "living (somewhere)", "adj", "home", 19, { tr: "sākin" }),
      V("بس", "but; only", "conj", "academic", 20, { tr: "bas" }), V("عشان چذي", "that’s why", "phrase", "academic", 20, { tr: "ʿashān chidhi" }), V("مع إنه", "even though", "phrase", "academic", 20, { tr: "maʿa innah" }), V("بالنسبة لي", "in my view", "phrase", "academic", 20, { tr: "bin-nisba li" }), V("الرأي", "opinion", "n", "academic", 20, { tr: "ir-raʾy" }),
      V("الاجتماع", "the meeting", "n", "work", 21, { tr: "il-ijtimāʿ" }), V("المشروع", "the project", "n", "work", 21, { tr: "il-mashrūʿ" }), V("الميزانية", "the budget", "n", "work", 21, { tr: "il-mīzāniyya" }), V("ضروري", "necessary", "adj", "academic", 21, { tr: "ḍarūri" }),
    ],
    grammar: [
      { id: "afb-conditional", u: 18, level: "B2", title: "Conditions: إذا and لو", summary: "إذا ما مطرت، بنروح الشاليه (if it doesn’t rain, we’ll go to the chalet); لو دريت چان قلت لك (if I’d known, I’d have told you).",
        body: ["**Real**: *إذا* + past: *إذا ما مطرت، بنروح الشاليه*; *بـ* marks the future: *بنروح* (we’ll go).", "**Unreal**: *لو* … *چان*: *لو دريت چان قلت لك*.", "**Spelling**: many Gulf speakers say *چ* (ch) where Standard Arabic has ك, as in *چان* (kān)."],
        examples: [["إذا ما مطرت، بنروح الشاليه يوم الجمعة.", "idha mā maṭarat, binrūḥ ish-shālēh yōm il-jumʿa. — If it doesn’t rain, we’ll go to the chalet on Friday."], ["لو دريت چان قلت لك.", "law dirēt chān gilt lak. — If I had known, I would have told you."]],
        drills: [{ p: "if (real): ___", a: ["إذا", "idha"] }, { p: "if (unreal): ___", a: ["لو", "law"] }] },
      { id: "afb-relative", u: 19, level: "B2", title: "Relative clauses: اللي", summary: "الريّال اللي شفته أمس (the man I saw yesterday); يارنا اللي ساكن جدامنا (our neighbour who lives opposite us).",
        body: ["**اللي** joins a description to a noun: *الريّال اللي شفته أمس*.", "**Back-reference**: the verb keeps a pronoun for the object: *شفته* (I saw him).", "**ي for ج**: in much of the Gulf *ج* becomes *ي*: *ريّال* (man), *يار* (neighbour)."],
        examples: [["الريّال اللي شفته أمس يارنا.", "ir-rayyāl illi shiftah ams yārna. — The man I saw yesterday is our neighbour."], ["البنت اللي ساكنة يمّنا دكتورة.", "il-bint illi sākna yammna daktōra. — The girl who lives next to us is a doctor."]],
        drills: [{ p: "who, which: ___", a: ["اللي", "illi"] }, { p: "neighbour: ___", a: ["يار", "yār", "yar"] }] },
      { id: "afb-arguing", u: 20, level: "C1", title: "Arguing in Khaleeji: connectors", summary: "بالنسبة لي، الفكرة زينة، بس …; عشان چذي; مع إنه; وايد.",
        body: ["Connectors: *بس* (but), *عشان چذي* (that’s why), *مع إنه* (even though), *بالنسبة لي* (in my view), *من صوب … ومن صوب ثاني* (on the one hand … on the other).", "**Softening**: *يمكن* (maybe), *أشوف إن* (I think that).", "**Very / a lot**: *وايد*: *وايد غالي* (very expensive)."],
        examples: [["بالنسبة لي، الفكرة زينة، بس لازم نفكر في السعر.", "bin-nisba li, il-fikra zēna, bas lāzim nfakkir fi s-siʿr. — In my view the idea is good, but we have to think about the price."], ["مع إنه وايد غالي، بيفيد الكل.", "maʿa innah wāyid ghāli, biyfīd il-kil. — Even though it’s very expensive, it will help everyone."]],
        drills: [{ p: "that’s why: عشان ___", a: ["چذي", "chidhi", "chidi"] }, { p: "even though: مع ___", a: ["إنه", "innah", "inna"] }] },
      { id: "afb-register", u: 21, level: "C1", title: "Register: Khaleeji, Standard Arabic and English", summary: "In meetings and news Gulf speakers mix in Standard Arabic words (الاجتماع، المشروع، الميزانية، ضروري); at work English is everywhere.",
        body: ["**Formal words** come from Standard Arabic: *الاجتماع*, *المشروع*, *الميزانية*.", "**English** is common in Gulf offices and is often mixed into Arabic sentences.", "**Reading**: news and official texts are in Standard Arabic; the Modern Standard Arabic course covers reading at C1."],
        examples: [["عندنا اجتماع باچر عن ميزانية المشروع.", "ʿindana ijtimāʿ bāchir ʿan mīzāniyyat il-mashrūʿ. — We have a meeting tomorrow about the project budget."]],
        drills: [{ p: "the meeting: ___", a: ["الاجتماع", "il-ijtimāʿ", "ijtima"] }, { p: "necessary: ___", a: ["ضروري", "ḍarūri", "daruri"] }] },
    ],
    scenarios: [
      { ...B1, title: "التلفون خربان", setting: "A phone shop in a Kuwait City mall.", turns: [
        { bot: ["هلا، شنو أقدر أخدمك؟", "hala, shinu agdar akhdimak? — Hello, how can I help you?"], kw: [["خربان", "kharbān", "kharban"]], model: ["شريت هالتلفون أمس، بس خربان.", "shirēt hat-tilifōn ams, bas kharbān. — I bought this phone yesterday, but it’s broken."] },
        { bot: ["تبي تلفون ثاني ولا فلوسك؟", "tabi tilifōn thāni walla flūsak? — Do you want another phone or your money?"], kw: [["أبي", "abi"]], model: ["أبي تلفون ثاني.", "abi tilifōn thāni. — I want another phone."] },
        { bot: ["زين، تقدر تيي باچر؟", "zēn, tigdar tiyi bāchir? — OK, can you come tomorrow?"], kw: [["أقدر", "agdar"]], model: ["إي، أقدر أيي العصر.", "ē, agdar ayi il-ʿaṣr. — Yes, I can come in the afternoon."] },
      ] },
      { ...B2, title: "طلعة الشاليه", setting: "Two friends planning a weekend at a beach chalet.", turns: [
        { bot: ["نروح الشاليه يوم الجمعة؟", "nrūḥ ish-shālēh yōm il-jumʿa? — Shall we go to the chalet on Friday?"], kw: [["إذا", "idha"]], model: ["إذا ما مطرت، نروح.", "idha mā maṭarat, nrūḥ. — If it doesn’t rain, we’ll go."] },
        { bot: ["وإذا مطرت؟", "w idha maṭarat? — And if it rains?"], kw: [["البيت", "il-bēt", "bet"]], model: ["نقعد في البيت.", "nugʿud fi l-bēt. — We’ll stay at home."] },
        { bot: ["منو بيسوق؟", "minu biysūg? — Who’s going to drive?"], kw: [["أنا", "ana"]], model: ["أنا بسوق، وإنت ييب الأكل.", "ana basūg, w inta yīb il-akil. — I’ll drive, and you bring the food."] },
      ] },
      { ...C1, title: "الحديقة اليديدة", setting: "A neighbourhood meeting about a new park.", turns: [
        { bot: ["شنو رأيك في الحديقة اليديدة؟", "shinu raʾyak fi l-ḥadīga l-yidīda? — What do you think of the new park?"], kw: [["بس", "bas"]], model: ["الفكرة زينة، بس لازم نفكر في المواقف.", "il-fikra zēna, bas lāzim nfakkir fi l-mawāgif. — The idea is good, but we have to think about parking."] },
        { bot: ["في ناس يقولون إنها وايد غالية.", "fī nās ygūlūn innaha wāyid ghālya. — Some people say it’s very expensive."], kw: [["مع إنه", "maʿa innah", "ma innah", "مع إنها", "maʿa innaha"]], model: ["مع إنها غالية، بتفيد المنطقة كلها.", "maʿa innaha ghālya, bitfīd il-manṭiga killaha. — Even though it’s expensive, it will help the whole area."] },
        { bot: ["زين، شنو نسوي؟", "zēn, shinu nsawwi? — OK, so what do we do?"], kw: [["عشان چذي", "ʿashān chidhi", "ashan chidi"]], model: ["عشان چذي لازم نكلم البلدية أول.", "ʿashān chidhi lāzim nkallim il-baladiyya awwal. — That’s why we have to talk to the municipality first."] },
      ] },
    ],
    texts: [
      { title: "رأي في المشروع", level: "C1", kind: "Opinion", source: "Original (LanguageForge)", license: "Original work",
        paras: [["بالنسبة لي، مشروع الحديقة فكرة زينة، عشان المنطقة ما فيها مكان للياهل يلعبون.", "bin-nisba li, mashrūʿ il-ḥadīga fikra zēna, ʿashān il-manṭiga mā fīha makān lil-yāhil yilʿabūn. — In my view the park project is a good idea, because the area has nowhere for children to play."], ["بس الميزانية وايد كبيرة، ومع إنها بتفيد الكل، لازم نشوف شنو يقولون اليران.", "bas il-mīzāniyya wāyid kibīra, w maʿa innaha bitfīd il-kil, lāzim nshūf shinu ygūlūn il-yīrān. — But the budget is very large, and even though it will help everyone, we have to see what the neighbours say."], ["عشان چذي أقترح نسوي اجتماع قبل لا نقرر.", "ʿashān chidhi agtariḥ nsawwi ijtimāʿ gabl lā ngarrir. — That’s why I suggest we hold a meeting before we decide."]],
        qs: [{ q: "What does the writer suggest before deciding?", a: ["a meeting", "meeting", "hold a meeting"] }] },
    ],
  },
};
