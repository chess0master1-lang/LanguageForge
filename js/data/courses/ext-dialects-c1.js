import { V } from "./_make.js";

// Iraqi (Baghdadi) and Tunisian Arabic B1 → C1: must and can, conditionals, arguing and register, role-plays at B1, B2 and C1.
// Authored for LanguageForge (original); awaiting review by native Baghdadi and Tunisian speakers.
const B1 = { level: "B1", goal: "Explain a problem with something you bought and choose a solution." };
const B2 = { level: "B2", goal: "Make a plan that depends on conditions and share out the tasks." };
const C1 = { level: "C1", goal: "Give a balanced opinion, answer an objection and propose a way forward." };

export const EXT_DIALECTS_C1 = {
  acm: {
    units: [
      { n: 18, level: "B1", title: "لازم، أگدر: must and can", goal: "Say what you have to do, can and can’t do.", can: ["Say لازم أروح", "Say أگدر أساعدك / ما أگدر"] },
      { n: 19, level: "B2", title: "إذا و لو: conditionals", goal: "Talk about real and unreal conditions.", can: ["Use إذا for real conditions", "Use لو … چان for unreal ones"] },
      { n: 20, level: "C1", title: "Arguing in Iraqi: connectors and register", goal: "Give and defend an opinion in a discussion.", can: ["Use بس, لهذا, رغم, بالنسبة إلي", "Recognise Standard Arabic, Turkish and Persian layers"] },
    ],
    vocab: [
      V("لازم", "must; necessary", "adj", "grammar", 18, { tr: "lāzim" }), V("گدر", "to be able (agdar, I can)", "v", "grammar", 18, { tr: "gidar" }), V("ساعد", "to help", "v", "essentials", 18, { tr: "sāʿad" }), V("تلفون", "telephone", "n", "technology", 18, { tr: "talafōn" }),
      V("إذا", "if (real condition)", "conj", "grammar", 19, { tr: "idha" }), V("لو", "if (unreal); or", "conj", "grammar", 19, { tr: "lō" }), V("ساق", "to drive", "v", "travel", 19, { tr: "sāg" }), V("سفرة", "trip; outing", "n", "travel", 19, { tr: "safra" }),
      V("لهذا", "that’s why; so", "adv", "academic", 20, { tr: "li-hādha" }), V("رغم", "despite; although", "prep", "academic", 20, { tr: "raghum" }), V("رأي", "opinion", "n", "academic", 20, { tr: "raʾy" }), V("فكرة", "idea", "n", "academic", 20, { tr: "fikra" }), V("منطقة", "area; district", "n", "academic", 20, { tr: "manṭiqa" }), V("استفاد", "to benefit", "v", "academic", 20, { tr: "istifād" }),
    ],
    grammar: [
      { id: "acm-must-can", u: 18, level: "B1", title: "Must and can: لازم، گدر", summary: "لازم أروح (lāzim arūḥ, I have to go); أگدر أساعدك (I can help you); ما أگدر أجي (I can’t come).",
        body: ["**Must**: *لازم* + the verb: *لازم أروح* (I must go), *لازم تجي* (you must come).", "**Can**: *گدر*: *أگدر أساعدك* (I can help you); negative *ما أگدر* (I can’t).", "**Want**: *أريد* + the verb: *أريد أشتري تلفون* (I want to buy a phone)."],
        examples: [["لازم أروح للشغل هسه.", "lāzim arūḥ lish-shughul hassa. — I have to go to work now."], ["ما أگدر أجي باچر.", "ma agdar aji bāchir. — I can’t come tomorrow."]],
        drills: [{ p: "must: ___", a: ["لازم", "lāzim", "lazim"] }, { p: "I can: ___", a: ["أگدر", "اگدر", "agdar"] }] },
      { id: "acm-conditionals", u: 19, level: "B2", title: "Conditionals: إذا and لو", summary: "إذا صار مطر باچر، راح نبقى بالبيت (if it rains tomorrow, we’ll stay home); لو چان عندي وكت، چان إجيت (if I had had time, I would have come).",
        body: ["**Real**: *إذا* (idha) + past or present, *راح* (rāḥ) for the future: *إذا صار مطر باچر، راح نبقى بالبيت*.", "**Unreal**: *لو* … *چان*: *لو چان عندي وكت، چان إجيت*.", "**Or**: in Iraqi *لو* also means “or”: *تريد چاي لو گهوة؟* (do you want tea or coffee?)."],
        examples: [["إذا صار مطر باچر، راح نبقى بالبيت.", "idha ṣār muṭar bāchir, rāḥ nibqa bil-bēt. — If it rains tomorrow, we’ll stay at home."]],
        drills: [{ p: "if (real): ___", a: ["إذا", "اذا", "idha", "iza"] }, { p: "if (unreal) / or: ___", a: ["لو", "lō", "lo"] }] },
      { id: "acm-arguing", u: 20, level: "C1", title: "Arguing in Iraqi: connectors and register", summary: "بالنسبة إلي، الفكرة زينة، بس …; لهذا; رغم إنه …; Iraqi, Standard Arabic and older loanwords.",
        body: ["Connectors: *بس* (bass, but), *لهذا* (li-hādha, that’s why), *رغم إنه* (raghum innah, although), *بالنسبة إلي* (bin-nisba ili, in my view), *هم* (hamm, also).", "**Register**: formal speech borrows Standard Arabic words (*رأي, فكرة, منطقة*); everyday Baghdadi keeps many older Turkish and Persian loanwords, such as *خاشوگة* (khāshūga, spoon).", "**Writing**: Iraqis write the dialect with *چ* (ch) and *گ* (g), letters Standard Arabic does not use."],
        examples: [["بالنسبة إلي، الفكرة زينة، بس لازم نفكر بالسعر.", "bin-nisba ili, il-fikra zēna, bass lāzim nfakkir bis-siʿir. — In my view the idea is good, but we have to think about the price."]],
        drills: [{ p: "that’s why: ___", a: ["لهذا", "li-hādha", "lihadha", "lihatha"] }, { p: "but: ___", a: ["بس", "bass", "bas"] }] },
    ],
    scenarios: [
      { ...B1, title: "التلفون ما يشتغل", setting: "A phone shop in Baghdad’s Karrada.", turns: [
        { bot: ["هلا، شكو؟", "hala, shaku? — Hi, what’s up?"], kw: [["اشتريت", "ishtarēt", "ishtaret"], ["ما يشتغل", "ma yishtughul", "yishtughul", "ما"]], model: ["اشتريت هالتلفون البارحة، بس ما يشتغل.", "ishtarēt hat-talafōn il-bārḥa, bass ma yishtughul. — I bought this phone yesterday, but it doesn’t work."] },
        { bot: ["شوكت اشتريته؟", "shwakit ishtarēta? — When did you buy it?"], kw: [["البارحة", "il-bārḥa", "il-barha", "barha"]], model: ["البارحة.", "il-bārḥa. — Yesterday."] },
        { bot: ["تريد تلفون جديد لو فلوسك؟", "trīd talafōn jidīd lō flūsak? — Do you want a new phone or your money?"], kw: [["جديد", "jidīd", "jidid", "فلوس", "flūs", "flus"]], model: ["أريد تلفون جديد.", "arīd talafōn jidīd. — I want a new phone."] },
      ] },
      { ...B2, title: "سفرة يوم الجمعة", setting: "Two friends planning a Friday outing out of Baghdad.", turns: [
        { bot: ["نطلع سفرة يوم الجمعة؟", "nuṭlaʿ safra yōm ij-jumʿa? — Shall we go on a trip on Friday?"], kw: [["إذا", "اذا", "idha", "iza"]], model: ["إذا ما صار مطر، نطلع.", "idha ma ṣār muṭar, nuṭlaʿ. — If it doesn’t rain, we’ll go."] },
        { bot: ["وإذا صار؟", "w idha ṣār? — And if it does?"], kw: [["البيت", "bēt", "bet", "il-bēt"]], model: ["نبقى بالبيت.", "nibqa bil-bēt. — We’ll stay at home."] },
        { bot: ["منو يسوق؟", "minu ysūg? — Who’s driving?"], kw: [["آني", "اني", "āni", "ani"]], model: ["آني أسوق، وإنت جيب الأكل.", "āni asūg, w inta jīb il-akil. — I’ll drive, and you bring the food."] },
      ] },
      { ...C1, title: "السوگ الجديد", setting: "A neighbourhood meeting about a new market.", turns: [
        { bot: ["شنو رأيك بالسوگ الجديد؟", "shinu raʾyak bis-sūg ij-jidīd? — What do you think of the new market?"], kw: [["بس", "bass", "bas"]], model: ["الفكرة زينة، بس لازم نفكر هم بأصحاب المحلات الصغار.", "il-fikra zēna, bass lāzim nfakkir hamm b-aṣḥāb il-maḥallāt iṣ-ṣighār. — The idea is good, but we also have to think about the small shop owners."] },
        { bot: ["أكو ناس يگولون هواية غالي.", "aku nās ygūlūn hwāya ghāli. — Some people say it’s far too expensive."], kw: [["رغم", "raghum", "حتى لو", "ḥatta lō", "hatta lo"]], model: ["رغم إنه غالي، كل المنطقة راح تستفاد.", "raghum innah ghāli, kull il-manṭiqa rāḥ tistifād. — Although it’s expensive, the whole area will benefit."] },
        { bot: ["زين، شنسوي هسه؟", "zēn, sh-nsawwi hassa? — Fine, so what do we do now?"], kw: [["لهذا", "li-hādha", "lihadha", "lihatha"]], model: ["لهذا أول شي لازم نحچي ويا أصحاب المحلات.", "li-hādha awwal shī lāzim niḥchi wiyya aṣḥāb il-maḥallāt. — That’s why first we have to talk with the shop owners."] },
      ] },
    ],
  },
  aeb: {
    units: [
      { n: 18, level: "B1", title: "لازم، نجّم: must and can", goal: "Say what you have to do, can and can’t do.", can: ["Say لازمني نمشي", "Say نجّم نعاونك / ما نجّمش"] },
      { n: 19, level: "B2", title: "كان و لوكان: conditionals", goal: "Talk about real and unreal conditions.", can: ["Use كان for real conditions", "Use لوكان … كنت for unreal ones"] },
      { n: 20, level: "C1", title: "Arguing in Tounsi: connectors and register", goal: "Give and defend an opinion in a discussion.", can: ["Use أما, على خاطر, معناها, بالنسبة ليّا", "Move between Tounsi, Standard Arabic and French"] },
    ],
    vocab: [
      V("لازم", "must; necessary", "adj", "grammar", 18, { tr: "lāzem" }), V("نجّم", "I can (najjem)", "v", "grammar", 18, { tr: "najjem" }), V("عاون", "to help", "v", "essentials", 18, { tr: "ʿāwen" }), V("تلفون", "telephone", "n", "technology", 18, { tr: "tilifūn" }),
      V("لوكان", "if (unreal condition)", "conj", "grammar", 19, { tr: "lūkān" }), V("ساق", "to drive", "v", "travel", 19, { tr: "sāq" }),
      V("أما", "but", "conj", "academic", 20, { tr: "ama" }), V("على خاطر", "because", "conj", "academic", 20, { tr: "ʿla khāṭer" }), V("معناها", "so; that means", "adv", "academic", 20, { tr: "maʿnāha" }), V("خمّم", "to think", "v", "academic", 20, { tr: "khammem" }), V("زادة", "also; too", "adv", "academic", 20, { tr: "zāda" }), V("رأي", "opinion", "n", "academic", 20, { tr: "raʾy" }),
    ],
    grammar: [
      { id: "aeb-must-can", u: 18, level: "B1", title: "Must and can: لازم، نجّم", summary: "لازمني نمشي (lāzemni nemshi, I have to go); نجّم نعاونك (I can help you); ما نجّمش نجي (I can’t come).",
        body: ["**Must**: *لازم* + a pronoun ending + the verb: *لازمني نمشي* (I must go), *لازمك تجي* (you must come), *لازمنا نخدمو* (we must work).", "**Can**: *نجّم* (najjem): *نجّم نعاونك* (I can help you); negative *ما نجّمش* (I can’t).", "**Want**: *نحب* + the verb: *نحب نشري تلفون* (I want to buy a phone)."],
        examples: [["لازمني نمشي للخدمة توّا.", "lāzemni nemshi lil-khedma tawwa. — I have to go to work now."], ["ما نجّمش نجي غدوة.", "ma najjemsh nji ghodwa. — I can’t come tomorrow."]],
        drills: [{ p: "I must: ___ نمشي", a: ["لازمني", "lāzemni", "lazemni"] }, { p: "I can: ___", a: ["نجّم", "نجم", "najjem", "najem"] }] },
      { id: "aeb-conditionals", u: 19, level: "B2", title: "Conditionals: كان and لوكان", summary: "كان صبّت المطر غدوة، نقعدو في الدار (if it rains tomorrow, we’ll stay home); لوكان عندي الوقت، كنت جيت (if I had had time, I would have come).",
        body: ["**Real**: in Tounsi *كان* (kān) means “if”: *كان صبّت المطر غدوة، نقعدو في الدار*.", "**Unreal**: *لوكان* … *كنت*: *لوكان عندي الوقت، كنت جيت*.", "**Even if**: *حتى كان*: *حتى كان غالي، نشريه* (even if it’s expensive, I’ll buy it). **Future**: *باش* + verb: *باش نمشي* (I will go)."],
        examples: [["كان صبّت المطر غدوة، نقعدو في الدار.", "kān ṣabbet il-mṭar ghodwa, noqʿdu fid-dār. — If it rains tomorrow, we’ll stay at home."]],
        drills: [{ p: "if (real): ___", a: ["كان", "kān", "kan"] }, { p: "if (unreal): ___", a: ["لوكان", "lūkān", "lukan", "loukan"] }] },
      { id: "aeb-arguing", u: 20, level: "C1", title: "Arguing in Tounsi: connectors and register", summary: "بالنسبة ليّا، الفكرة باهية، أما …; على خاطر; معناها; Tounsi, Standard Arabic and French.",
        body: ["Connectors: *أما* (ama, but), *على خاطر* (ʿla khāṭer, because), *معناها* (maʿnāha, so, that means), *بالنسبة ليّا* (bin-nisba liyya, in my view), *زادة* (zāda, also).", "**Register**: Tunisians switch between Tounsi, Standard Arabic (news, formal speeches) and French (business, medicine, much of higher education); a single sentence often mixes them.", "**Writing**: there is no official spelling; online, Tounsi is often written in Latin letters with digits (3 for ʿ, 7 for ḥ, 9 for q)."],
        examples: [["بالنسبة ليّا، الفكرة باهية، أما لازمنا نخمّمو في السوم.", "bin-nisba liyya, il-fikra bāhya, ama lāzemna nkhammu fis-sūm. — In my view the idea is good, but we have to think about the price."]],
        drills: [{ p: "because: على ___", a: ["خاطر", "khāṭer", "khater"] }, { p: "but: ___", a: ["أما", "اما", "ama"] }] },
    ],
    scenarios: [
      { ...B1, title: "التلفون ما يخدمش", setting: "A phone shop in central Tunis.", turns: [
        { bot: ["عسلامة، آش نجّم نعملك؟", "ʿaslāma, āsh najjem naʿmlek? — Hello, what can I do for you?"], kw: [["شريت", "shrīt", "shrit"], ["ما يخدمش", "ma yekhdemsh", "yekhdemsh", "ما"]], model: ["شريت هالتلفون البارح، أما ما يخدمش.", "shrīt hat-tilifūn il-bāreḥ, ama ma yekhdemsh. — I bought this phone yesterday, but it doesn’t work."] },
        { bot: ["وقتاش شريتو؟", "waqtāsh shrītu? — When did you buy it?"], kw: [["البارح", "il-bāreḥ", "bareh", "lbareh"]], model: ["البارح.", "il-bāreḥ. — Yesterday."] },
        { bot: ["تحب تلفون جديد ولا فلوسك؟", "tḥebb tilifūn jdīd walla flūsek? — Do you want a new phone or your money?"], kw: [["جديد", "jdīd", "jdid", "فلوس", "flūs", "flus"]], model: ["نحب تلفون جديد.", "nḥebb tilifūn jdīd. — I want a new phone."] },
      ] },
      { ...B2, title: "خرجة للبحر", setting: "Two friends planning a day at the beach in La Marsa.", turns: [
        { bot: ["نمشيو للبحر نهار السبت؟", "nemshīw lil-baḥr nhār is-sebt? — Shall we go to the beach on Saturday?"], kw: [["كان", "kān", "kan"]], model: ["كان ما صبّتش المطر، نمشيو.", "kān ma ṣabbetsh il-mṭar, nemshīw. — If it doesn’t rain, we’ll go."] },
        { bot: ["وكان صبّت؟", "w kān ṣabbet? — And if it does?"], kw: [["الدار", "dār", "dar"]], model: ["نقعدو في الدار.", "noqʿdu fid-dār. — We’ll stay at home."] },
        { bot: ["شكون باش يسوق؟", "shkūn bāsh ysūq? — Who’s going to drive?"], kw: [["أنا", "انا", "āna", "ana"]], model: ["أنا باش نسوق، وإنتي جيب الماكلة.", "āna bāsh nsūq, w inti jīb il-mākla. — I’ll drive, and you bring the food."] },
      ] },
      { ...C1, title: "السوق الجديد", setting: "A neighbourhood meeting about a new covered market.", turns: [
        { bot: ["شنوّة رأيك في السوق الجديد؟", "shnuwwa raʾyek fis-sūq ij-jdīd? — What do you think of the new market?"], kw: [["أما", "اما", "ama"]], model: ["الفكرة باهية، أما لازمنا نخمّمو زادة في التجّار الصغار.", "il-fikra bāhya, ama lāzemna nkhammu zāda fit-tujjār iṣ-ṣghār. — The idea is good, but we also have to think about the small traders."] },
        { bot: ["فمّا شكون يقول غالي برشا.", "famma shkūn yqūl ghāli barsha. — Some people say it’s far too expensive."], kw: [["حتى كان", "ḥatta kān", "hatta kan"]], model: ["حتى كان غالي، المدينة الكل باش تستفاد.", "ḥatta kān ghāli, il-mdīna il-kull bāsh testfād. — Even if it’s expensive, the whole city will benefit."] },
        { bot: ["معناها شنوّة نعملو؟", "maʿnāha shnuwwa naʿmlu? — So what do we do?"], kw: [["معناها", "maʿnāha", "maanaha", "على خاطر", "ʿla khāṭer"]], model: ["معناها لازمنا نحكيو مع التجّار هوما الأوّلين.", "maʿnāha lāzemna neḥkīw maʿa it-tujjār hūma il-awwlīn. — So we have to talk with the traders first."] },
      ] },
    ],
  },
};
