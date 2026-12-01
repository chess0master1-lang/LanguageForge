import { V } from "./_make.js";

// Sudanese Arabic (Khartoum) B1 → C1: must and can, the progressive, conditionals, relative clauses, arguing and
// register, with role-plays at B1, B2 and C1 and a C1 reading text. Authored for LanguageForge (original);
// awaiting review by a native Sudanese speaker.
const B1 = { level: "B1", goal: "Explain a problem and agree what to do." };
const B2 = { level: "B2", goal: "Plan something that depends on conditions." };
const C1 = { level: "C1", goal: "Give a balanced opinion, answer an objection and propose a way forward." };

export const EXT_APD_C1 = {
  apd: {
    units: [
      { n: 7, level: "B1", title: "لازم وأقدر: must, can and want", goal: "Say what you have to, can and want to do.", can: ["Say لازم أمشي", "Say أقدر أساعدك / ما أقدر", "Say داير أشتري"] },
      { n: 8, level: "B1", title: "قاعد: what is going on", goal: "Describe what is happening now and what was happening.", can: ["Use قاعد + verb for now", "Use كنت قاعد for the past", "Use بـ for habits"] },
      { n: 9, level: "B2", title: "كان ولو: conditions", goal: "Talk about real and unreal conditions.", can: ["Use كان for real conditions", "Use لو … كان for unreal ones"] },
      { n: 10, level: "B2", title: "الـ / اللي: describing people and things", goal: "Add detail with relative clauses.", can: ["Use the relative الـ / اللي", "Describe a person you met"] },
      { n: 11, level: "C1", title: "Arguing in Sudanese: connectors", goal: "Give and defend an opinion in a discussion.", can: ["Use لكن, عشان كدا, مع إنو, بالنسبة لي", "Weigh two sides"] },
      { n: 12, level: "C1", title: "Register: Sudanese and Standard Arabic", goal: "Move between everyday Sudanese and the formal words of meetings and news.", can: ["Recognise Standard Arabic words in formal talk", "Know where English loans appear"] },
    ],
    vocab: [
      V("لازم", "must; it is necessary", "adj", "grammar", 7, { tr: "lāzim" }), V("أقدر", "I can", "v", "grammar", 7, { tr: "agdar" }), V("ساعد", "to help", "v", "essentials", 7, { tr: "sāʿad" }), V("تلفون", "telephone; mobile", "n", "technology", 7, { tr: "tilifōn" }), V("دكان", "small shop", "n", "shopping", 7, { tr: "dukkān" }),
      V("قاعد", "(doing) right now; sitting", "adj", "grammar", 8, { tr: "gāʿid" }), V("بشتغل", "I work (habitually)", "v", "work", 8, { tr: "bashtaghil" }), V("كنتا", "I was", "v", "grammar", 8, { tr: "kunta" }), V("الشغل", "work; the job", "n", "work", 8, { tr: "ish-shughul" }),
      V("كان", "if (real condition)", "conj", "grammar", 9, { tr: "kān" }), V("لو", "if (unreal condition)", "conj", "grammar", 9, { tr: "law" }), V("النيل", "the Nile", "n", "nature", 9, { tr: "an-nīl" }), V("مطرة", "rain", "n", "weather", 9, { tr: "maṭara" }),
      V("الـ", "who; which (relative)", "pron", "grammar", 10, { tr: "al" }), V("راجل", "man", "n", "family", 10, { tr: "rājil" }), V("مرة", "woman", "n", "family", 10, { tr: "mara" }), V("جار", "neighbour", "n", "home", 10, { tr: "jār" }),
      V("لكن", "but", "conj", "academic", 11, { tr: "lākin" }), V("عشان كدا", "that’s why", "phrase", "academic", 11, { tr: "ʿashān kida" }), V("مع إنو", "even though", "phrase", "academic", 11, { tr: "maʿa innu" }), V("بالنسبة لي", "in my view", "phrase", "academic", 11, { tr: "bin-nisba lēi" }), V("يعني", "I mean; that is", "phrase", "academic", 11, { tr: "yaʿni" }),
      V("الاجتماع", "the meeting", "n", "work", 12, { tr: "al-ijtimāʿ" }), V("المشروع", "the project", "n", "work", 12, { tr: "al-mashrūʿ" }), V("الميزانية", "the budget", "n", "work", 12, { tr: "al-mīzāniyya" }), V("ضروري", "necessary", "adj", "academic", 12, { tr: "ḍarūri" }),
    ],
    grammar: [
      { id: "apd-must-can", u: 7, level: "B1", title: "Must, can and want: لازم، أقدر، داير", summary: "لازم أمشي (lāzim amshi, I must go); أقدر أساعدك (agdar asāʿdak, I can help you); داير أشتري (dāyir ashtari, I want to buy).",
        body: ["**Must**: *لازم* + verb: *لازم أمشي* (I must go), *لازم تجي* (you must come).", "**Can**: *أقدر، تقدر، يقدر* + verb; negative *ما أقدر* (I can’t).", "**Want**: *داير / دايرة* (agreeing with the speaker) + verb: *داير أشتري تلفون*."],
        examples: [["لازم أمشي الشغل هسي.", "lāzim amshi ish-shughul hassi. — I have to go to work now."], ["ما أقدر أجي بكرة.", "mā agdar aji bukra. — I can’t come tomorrow."]],
        drills: [{ p: "I want (m): ___", a: ["داير", "dāyir", "dayir"] }, { p: "must: ___", a: ["لازم", "lāzim", "lazim"] }] },
      { id: "apd-progressive", u: 8, level: "B1", title: "Now, habits and was doing", summary: "قاعد أشتغل (gāʿid ashtaghil, I’m working now); بشتغل كل يوم (bashtaghil kull yōm, I work every day); كنتا قاعد (kunta gāʿid, I was …).",
        body: ["**Right now**: *قاعد / قاعدة* + verb: *قاعد أشتغل*.", "**Habits**: *بـ* + verb: *بشتغل كل يوم* (I work every day).", "**Was doing**: *كنتا قاعد* + verb (the past of *kān* for “I” is *kunta*)."],
        examples: [["قاعد أشتغل، حأكلمك بعدين.", "gāʿid ashtaghil, ḥakallimak baʿdēn. — I’m working; I’ll call you later."], ["كنتا قاعد أشوف التلفزيون لمن جيت.", "kunta gāʿid ashūf it-tilifizyōn lamman jīt. — I was watching TV when you came."]],
        drills: [{ p: "I was: ___", a: ["كنتا", "kunta"] }, { p: "work, the job: ___", a: ["الشغل", "ish-shughul", "shughul"] }] },
      { id: "apd-conditional", u: 9, level: "B2", title: "Conditions: كان and لو", summary: "كان ما جات المطرة، حنمشي النيل (if it doesn’t rain, we’ll go to the Nile); لو كنتا عارف كان قلتا ليك (if I’d known, I’d have told you).",
        body: ["**Real**: Sudanese uses *كان* (kān) for “if”: *كان ما جات المطرة، حنمشي النيل*.", "**Unreal**: *لو* … *كان*: *لو كنتا عارف كان قلتا ليك*.", "**Future**: *حـ* + verb: *حنمشي* (we’ll go)."],
        examples: [["كان ما جات المطرة، حنمشي النيل يوم الجمعة.", "kān mā jat al-maṭara, ḥanamshi an-nīl yōm al-jumʿa. — If it doesn’t rain, we’ll go to the Nile on Friday."], ["لو كنتا عارف كان قلتا ليك.", "law kunta ʿārif kān gulta lēk. — If I had known, I would have told you."]],
        drills: [{ p: "if (real, Sudanese): ___", a: ["كان", "kān", "kan"] }, { p: "if (unreal): ___", a: ["لو", "law"] }] },
      { id: "apd-relative", u: 10, level: "B2", title: "Relative clauses: الـ / اللي", summary: "الراجل الـ شفتو أمس (the man I saw yesterday); المرة الـ ساكنة جنبنا (the woman who lives next to us).",
        body: ["**Relative**: Sudanese often uses a short *الـ* (al), and *اللي* is also heard: *الراجل الـ شفتو أمس*.", "**Back-reference**: the verb keeps a pronoun for the object: *شفتو* (I saw him).", "**Very**: *شديد*: *حلو شديد* (very nice)."],
        examples: [["الراجل الـ شفتو أمس جارنا.", "ar-rājil al shuftu amis jārna. — The man I saw yesterday is our neighbour."], ["المرة الـ ساكنة جنبنا دكتورة.", "al-mara al sākna jambina daktōra. — The woman who lives next to us is a doctor."]],
        drills: [{ p: "man: ___", a: ["راجل", "rājil", "rajil"] }, { p: "neighbour: ___", a: ["جار", "jār", "jar"] }] },
      { id: "apd-arguing", u: 11, level: "C1", title: "Arguing in Sudanese: connectors", summary: "بالنسبة لي، الفكرة كويسة، لكن …; عشان كدا; مع إنو.",
        body: ["Connectors: *لكن* (but), *عشان كدا* (that’s why), *مع إنو* (even though), *بالنسبة لي* (in my view), *يعني* (I mean).", "**Softening**: *يمكن* (maybe), *أنا شايف إنو* (I think that).", "**Disagreeing politely**: *بحترم رأيك، لكن …*"],
        examples: [["بالنسبة لي، الفكرة كويسة، لكن لازم نفكر في السعر.", "bin-nisba lēi, al-fikra kwayyisa, lākin lāzim nfakkir fi s-siʿr. — In my view the idea is good, but we have to think about the price."], ["مع إنو غالي، حيفيد الناس كلهم.", "maʿa innu ghāli, ḥayfīd an-nās kulluhum. — Even though it’s expensive, it will help everybody."]],
        drills: [{ p: "but: ___", a: ["لكن", "lākin", "lakin"] }, { p: "that’s why: عشان ___", a: ["كدا", "kida"] }] },
      { id: "apd-register", u: 12, level: "C1", title: "Register: Sudanese and Standard Arabic", summary: "In meetings and news Sudanese speakers mix in Standard Arabic words (الاجتماع، المشروع، الميزانية، ضروري); English appears in technical fields.",
        body: ["**Formal words** come from Standard Arabic: *الاجتماع*, *المشروع*, *الميزانية*.", "**English** appears mainly in medicine, engineering and IT, from university teaching.", "**Reading**: news and official texts are in Standard Arabic; the Modern Standard Arabic course covers reading at C1."],
        examples: [["عندنا اجتماع بكرة عن ميزانية المشروع.", "ʿindana ijtimāʿ bukra ʿan mīzāniyyat al-mashrūʿ. — We have a meeting tomorrow about the project budget."]],
        drills: [{ p: "the meeting: ___", a: ["الاجتماع", "al-ijtimāʿ", "ijtima"] }, { p: "the budget: ___", a: ["الميزانية", "al-mīzāniyya", "mizaniya"] }] },
    ],
    scenarios: [
      { ...B1, title: "التلفون خربان", setting: "A phone shop in Khartoum.", turns: [
        { bot: ["أهلا، داير شنو؟", "ahlan, dāyir shinu? — Hello, what would you like?"], kw: [["خربان", "kharbān", "kharban"]], model: ["اشتريت التلفون دا أمس، لكن خربان.", "ishtarēt at-tilifōn da amis, lākin kharbān. — I bought this phone yesterday, but it’s broken."] },
        { bot: ["داير تلفون تاني ولا قروشك؟", "dāyir tilifōn tāni walla gurūshak? — Do you want another phone or your money?"], kw: [["داير", "dāyir", "dayir"]], model: ["داير تلفون تاني.", "dāyir tilifōn tāni. — I want another phone."] },
        { bot: ["تمام، بتقدر تجي بكرة؟", "tamām, bitagdar taji bukra? — OK, can you come tomorrow?"], kw: [["أقدر", "agdar"]], model: ["أيوا، أقدر أجي العصر.", "aywa, agdar aji al-ʿaṣur. — Yes, I can come in the afternoon."] },
      ] },
      { ...B2, title: "مشوار النيل", setting: "Two friends planning a Friday outing.", turns: [
        { bot: ["نمشي النيل يوم الجمعة؟", "namshi an-nīl yōm al-jumʿa? — Shall we go to the Nile on Friday?"], kw: [["كان", "kān", "kan"]], model: ["كان ما جات المطرة، نمشي.", "kān mā jat al-maṭara, namshi. — If it doesn’t rain, we’ll go."] },
        { bot: ["وكان جات؟", "w kān jat? — And if it does?"], kw: [["البيت", "al-bēt", "bet"]], model: ["نقعد في البيت.", "nagʿud fi l-bēt. — We’ll stay at home."] },
        { bot: ["منو حيجيب الأكل؟", "minu ḥayjīb al-akil? — Who will bring the food?"], kw: [["أنا", "ana"]], model: ["أنا حأجيب الأكل، وإنت جيب الشاي.", "ana ḥajīb al-akil, w inta jīb ash-shāy. — I’ll bring the food and you bring the tea."] },
      ] },
      { ...C1, title: "الجنينة الجديدة", setting: "A neighbourhood meeting about a new public garden.", turns: [
        { bot: ["رأيك شنو في الجنينة الجديدة؟", "raʾyak shinu fi l-jinēna l-jadīda? — What do you think of the new garden?"], kw: [["لكن", "lākin", "lakin"]], model: ["الفكرة كويسة، لكن لازم نفكر في الموية.", "al-fikra kwayyisa, lākin lāzim nfakkir fi l-mōya. — The idea is good, but we have to think about water."] },
        { bot: ["في ناس بقولوا إنها غالية شديد.", "fī nās bigūlu innaha ghālya shadīd. — Some people say it’s very expensive."], kw: [["مع إنو", "maʿa innu", "ma innu", "مع إنها", "maʿa innaha"]], model: ["مع إنها غالية، حتفيد الحلة كلها.", "maʿa innaha ghālya, ḥatfīd al-ḥilla kullaha. — Even though it’s expensive, it will help the whole neighbourhood."] },
        { bot: ["طيب، نعمل شنو؟", "ṭayyib, naʿmil shinu? — OK, so what do we do?"], kw: [["عشان كدا", "ʿashān kida", "ashan kida"]], model: ["عشان كدا لازم نكلم المحلية أول.", "ʿashān kida lāzim nkallim al-maḥalliyya awwal. — That’s why we have to talk to the local council first."] },
      ] },
    ],
    texts: [
      { title: "رأي في المشروع", level: "C1", kind: "Opinion", source: "Original (LanguageForge)", license: "Original work",
        paras: [["بالنسبة لي، مشروع الجنينة فكرة كويسة، عشان الحلة ما فيها مكان للشفع يلعبوا.", "bin-nisba lēi, mashrūʿ al-jinēna fikra kwayyisa, ʿashān al-ḥilla mā fīha makān lish-shufaʿ yalʿabu. — In my view the garden project is a good idea, because the neighbourhood has nowhere for children to play."], ["لكن الميزانية كبيرة، ومع إنها حتفيد الكل، لازم نشوف الجيران بقولوا شنو.", "lākin al-mīzāniyya kabīra, w maʿa innaha ḥatfīd al-kull, lāzim nshūf al-jīrān bigūlu shinu. — But the budget is large, and even though it will help everyone, we have to see what the neighbours say."], ["عشان كدا بقترح نعمل اجتماع قبل ما نقرر.", "ʿashān kida bagtariḥ naʿmil ijtimāʿ gabl mā ngarrir. — That’s why I suggest we hold a meeting before we decide."]],
        qs: [{ q: "What does the writer suggest before deciding?", a: ["a meeting", "meeting", "hold a meeting"] }] },
    ],
  },
};
