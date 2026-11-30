import { V } from "./_make.js";

// Moroccan Darija B1 → C1: obligation and ability, conditionals, arguing and register, with role-plays at B1, B2 and C1.
// Authored for LanguageForge (original); awaiting review by a native Moroccan speaker.
const B1 = { level: "B1", goal: "Explain a problem with something you bought and choose a solution." };
const B2 = { level: "B2", goal: "Make a plan that depends on conditions and share out the tasks." };
const C1 = { level: "C1", goal: "Give a balanced opinion, answer an objection and propose a way forward." };

export const EXT_ARY_C1 = {
  ary: {
    units: [
      { n: 18, level: "B1", title: "خاصني، نقدر: must and can", goal: "Say what you have to do, can and can’t do.", can: ["Say خاصني نمشي", "Say نقدر نعاونك / ما نقدرش"] },
      { n: 19, level: "B2", title: "إلا و كون: conditionals", goal: "Talk about real and unreal conditions.", can: ["Use إلا for real conditions", "Use كون … كون for unreal ones"] },
      { n: 20, level: "C1", title: "Arguing in Darija: connectors and register", goal: "Give and defend an opinion in a discussion.", can: ["Use ولكن, داكشي علاش, بالنسبة ليا", "Move between Darija, Standard Arabic and French words"] },
    ],
    vocab: [
      V("خاص", "must; it is necessary (+ suffix)", "v", "grammar", 18, { tr: "khāṣṣ" }), V("قدر", "to be able", "v", "grammar", 18, { tr: "qdər" }), V("عاون", "to help", "v", "essentials", 18, { tr: "ʿāwn" }), V("ضروري", "necessary", "adj", "grammar", 18, { tr: "ḍarūri" }), V("تيليفون", "telephone", "n", "technology", 18, { tr: "tilifūn" }),
      V("إلا", "if (real condition)", "conj", "grammar", 19, { tr: "īla" }), V("كون", "if (unreal condition); would", "conj", "grammar", 19, { tr: "kūn" }), V("طاح", "to fall", "v", "essentials", 19, { tr: "ṭāḥ" }), V("ساق", "to drive", "v", "travel", 19, { tr: "sāq" }),
      V("ولكن", "but", "conj", "academic", 20, { tr: "walākin" }), V("داكشي علاش", "that’s why", "phrase", "academic", 20, { tr: "dākshi ʿlāsh" }), V("بالنسبة ليا", "in my view; as for me", "phrase", "academic", 20, { tr: "bənnisba līya" }), V("الرأي", "opinion", "n", "academic", 20, { tr: "rraʾy" }), V("الفكرة", "the idea", "n", "academic", 20, { tr: "lfikra" }), V("تاجر", "trader; shopkeeper", "n", "work", 20, { tr: "tājər" }), V("استافد", "to benefit", "v", "academic", 20, { tr: "stāfəd" }),
    ],
    grammar: [
      { id: "ary-must-can", u: 18, level: "B1", title: "Must and can: خاص، قدر", summary: "خاصني نمشي (khāṣṣni nmshi, I have to go); نقدر نعاونك (I can help you); ما نقدرش نجي (I can’t come).",
        body: ["**Must**: *خاص* + a pronoun ending + the verb: *خاصني نمشي* (I must go), *خاصك تجي* (you must come), *خاصنا نخدمو* (we must work).", "**Can**: *قدر* conjugated + the verb: *نقدر نعاونك* (I can help you); negative *ما نقدرش* (I can’t).", "**Want**: *بغيت* + the verb in the same person: *بغيت نشري تيليفون* (I want to buy a phone)."],
        examples: [["خاصني نمشي للخدمة دابا.", "khāṣṣni nmshi lləkhdma dāba. — I have to go to work now."], ["ما نقدرش نجي غدا.", "ma nqdərsh nji ghədda. — I can’t come tomorrow."]],
        drills: [{ p: "I must go: ___ نمشي", a: ["خاصني", "khāṣṣni", "khassni"] }, { p: "I can: ___", a: ["نقدر", "nqdər", "nqder", "nqdar"] }] },
      { id: "ary-conditionals", u: 19, level: "B2", title: "Conditionals: إلا and كون", summary: "إلا طاحت الشتا غدا، غادي نبقاو فالدار (if it rains tomorrow, we’ll stay home); كون كان عندي الوقت، كون جيت (if I had had time, I would have come).",
        body: ["**Real**: *إلا* (īla) + past or present: *إلا طاحت الشتا غدا، غادي نبقاو فالدار*.", "**Unreal**: *كون* in both halves: *كون كان عندي الوقت، كون جيت*.", "**Even if**: *واخا* (wākha, also “OK”): *واخا طاحت الشتا، غادي نخرج* (even if it rains, I’ll go out)."],
        examples: [["إلا طاحت الشتا غدا، غادي نبقاو فالدار.", "īla ṭāḥt shshta ghədda, ghādi nbqāw fddār. — If it rains tomorrow, we’ll stay at home."]],
        drills: [{ p: "if (real): ___", a: ["إلا", "īla", "ila"] }, { p: "if (unreal): ___", a: ["كون", "kūn", "kun", "kon"] }] },
      { id: "ary-arguing", u: 20, level: "C1", title: "Arguing in Darija: connectors and register", summary: "بالنسبة ليا، الفكرة مزيانة، ولكن …; داكشي علاش; واخا; Darija, Standard Arabic and French.",
        body: ["Connectors: *ولكن* (walākin, but), *داكشي علاش* (dākshi ʿlāsh, that’s why), *واخا* (wākha, even though), *بالنسبة ليا* (bənnisba līya, in my view), *من جهة … ومن جهة أخرى* (on the one hand … on the other).", "**Register**: in formal talk Moroccans borrow Standard Arabic words (*الرأي, الفكرة, ضروري*); in business, science and administration French words are common; a radio debate moves between all three.", "**Writing**: Darija has no official spelling. It is written in Arabic script and, online, often in Latin letters with digits (3 for ʿ, 7 for ḥ, 9 for q)."],
        examples: [["بالنسبة ليا، الفكرة مزيانة، ولكن خاصنا نفكرو فالثمن.", "bənnisba līya, lfikra mzyāna, walākin khāṣṣna nfəkkru fəttaman. — In my view the idea is good, but we have to think about the price."]],
        drills: [{ p: "that’s why: ___ علاش", a: ["داكشي", "dākshi", "dakshi"] }, { p: "but: ___", a: ["ولكن", "walākin", "walakin"] }] },
    ],
    scenarios: [
      { ...B1, title: "التيليفون ما خدامش", setting: "A phone shop in Casablanca.", turns: [
        { bot: ["مرحبا، شنو نقدر ندير ليك؟", "mrḥba, shnu nqdər ndīr līk? — Welcome, what can I do for you?"], kw: [["شريت", "shrīt", "shrit"], ["ما خدامش", "ma khddāmsh", "khddamsh", "خدامش"]], model: ["شريت هاد التيليفون البارح، ولكن ما خدامش.", "shrīt hād ttilifūn lbārəḥ, walākin ma khddāmsh. — I bought this phone yesterday, but it doesn’t work."] },
        { bot: ["إمتى شريتيه؟", "īmta shrītīh? — When did you buy it?"], kw: [["البارح", "lbārəḥ", "lbareh", "lbarah"]], model: ["البارح.", "lbārəḥ. — Yesterday."] },
        { bot: ["بغيتي تيليفون جديد ولا فلوسك؟", "bghīti tilifūn jdīd wla flūsək? — Do you want a new phone or your money?"], kw: [["جديد", "jdīd", "jdid", "فلوس", "flūs", "flus"]], model: ["بغيت تيليفون جديد.", "bghīt tilifūn jdīd. — I want a new phone."] },
      ] },
      { ...B2, title: "خرجة للبحر", setting: "Two friends planning a day at the beach near Rabat.", turns: [
        { bot: ["نمشيو للبحر نهار السبت؟", "nmshīw lləbḥər nhār ssbt? — Shall we go to the beach on Saturday?"], kw: [["إلا", "īla", "ila"]], model: ["إلا ما طاحتش الشتا، نمشيو.", "īla ma ṭāḥtsh shshta, nmshīw. — If it doesn’t rain, we’ll go."] },
        { bot: ["وإلا طاحت؟", "w īla ṭāḥt? — And if it does?"], kw: [["الدار", "ddār", "dar"]], model: ["نبقاو فالدار.", "nbqāw fddār. — We’ll stay at home."] },
        { bot: ["شكون غادي يسوق؟", "shkūn ghādi ysūq? — Who’s going to drive?"], kw: [["أنا", "ana"]], model: ["أنا غادي نسوق، ونتا جيب الماكلة.", "ana ghādi nsūq, w nta jīb lmākla. — I’ll drive, and you bring the food."] },
      ] },
      { ...C1, title: "السوق الجديد", setting: "A neighbourhood meeting about a new covered market.", turns: [
        { bot: ["شنو رأيك فالسوق الجديد؟", "shnu raʾyək fəssūq jjdīd? — What do you think of the new market?"], kw: [["ولكن", "walākin", "walakin"]], model: ["الفكرة مزيانة، ولكن خاصنا نفكرو حتى فالتجار الصغار.", "lfikra mzyāna, walākin khāṣṣna nfəkkru ḥtta fəttujjār ṣṣghār. — The idea is good, but we also have to think about the small traders."] },
        { bot: ["كاينين اللي كيقولو راه غالي بزاف.", "kāynīn lli kayqūlu rāh ghāli bzzāf. — Some people say it’s far too expensive."], kw: [["واخا", "wākha", "wakha"]], model: ["واخا غالي، المدينة كاملة غادي تستافد.", "wākha ghāli, lmdīna kāmla ghādi tstāfəd. — Even though it’s expensive, the whole city will benefit."] },
        { bot: ["إيوا، شنو نديرو؟", "īwa, shnu ndīru? — So, what do we do?"], kw: [["داكشي علاش", "dākshi ʿlāsh", "dakshi 3lash", "dakshi lash"]], model: ["داكشي علاش خاصنا نهضرو مع التجار هوما اللولين.", "dākshi ʿlāsh khāṣṣna nhḍru mʿa ttujjār huma llwlīn. — That’s why we have to talk to the traders first."] },
      ] },
    ],
  },
};
