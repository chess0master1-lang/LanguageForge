import { V } from "./_make.js";

// Najdi Arabic (urban Riyadh) B1 → C1: must and can, the progressive, conditionals, relative clauses, arguing and
// register, with role-plays at B1, B2 and C1 and a C1 reading text. Authored for LanguageForge (original);
// awaiting review by a native Najdi speaker. Features kept to those described for urban Najdi (Ingham 1994).
const B1 = { level: "B1", goal: "Explain a problem and agree what to do." };
const B2 = { level: "B2", goal: "Plan something that depends on conditions." };
const C1 = { level: "C1", goal: "Give a balanced opinion, answer an objection and propose a way forward." };

export const EXT_ARS_C1 = {
  ars: {
    units: [
      { n: 7, level: "B1", title: "لازم وأقدر: must, can and want", goal: "Say what you have to, can and want to do.", can: ["Say لازم أروح", "Say أقدر أساعدك / ما أقدر", "Say أبي أشتري"] },
      { n: 8, level: "B1", title: "قاعد: what is going on", goal: "Describe what is happening now and what was happening.", can: ["Use قاعد + verb for now", "Use كنت قاعد for the past"] },
      { n: 9, level: "B2", title: "إذا ولو: conditions", goal: "Talk about real and unreal conditions.", can: ["Use إذا for real conditions", "Use لو … كان for unreal ones"] },
      { n: 10, level: "B2", title: "اللي: describing people and things", goal: "Add detail with relative clauses.", can: ["Use اللي (who, which, that)", "Describe a person you met"] },
      { n: 11, level: "C1", title: "Arguing in Najdi: connectors", goal: "Give and defend an opinion in a discussion.", can: ["Use بس, عشان كذا, مع إنه, بالنسبة لي", "Weigh two sides"] },
      { n: 12, level: "C1", title: "Register: Najdi, Standard Arabic and English", goal: "Move between everyday Najdi and the formal words of meetings and news.", can: ["Recognise Standard Arabic words in formal talk", "Notice English loans at work"] },
    ],
    vocab: [
      V("لازم", "must; it is necessary", "adj", "grammar", 7, { tr: "lāzim" }), V("أقدر", "I can", "v", "grammar", 7, { tr: "agdar" }), V("ساعد", "to help", "v", "essentials", 7, { tr: "sāʿad" }), V("أشتري", "I buy", "v", "shopping", 7, { tr: "ashtari" }), V("جوال", "mobile phone", "n", "technology", 7, { tr: "jawwāl" }),
      V("قاعد", "(doing) right now; sitting", "adj", "grammar", 8, { tr: "gāʿid" }), V("أشتغل", "I work", "v", "work", 8, { tr: "ashtaghil" }), V("أطالع", "I watch; I look", "v", "essentials", 8, { tr: "aṭāliʿ" }), V("الدوام", "working hours; the office", "n", "work", 8, { tr: "id-dawām" }),
      V("إذا", "if (real condition)", "conj", "grammar", 9, { tr: "idhā" }), V("لو", "if (unreal condition)", "conj", "grammar", 9, { tr: "law" }), V("مطر", "rain", "n", "weather", 9, { tr: "maṭar" }), V("البر", "the desert (for outings)", "n", "leisure", 9, { tr: "il-barr" }),
      V("اللي", "who; which; that", "pron", "grammar", 10, { tr: "illi" }), V("رجال", "man", "n", "family", 10, { tr: "rajjāl" }), V("حرمة", "woman", "n", "family", 10, { tr: "ḥurma" }), V("جار", "neighbour", "n", "home", 10, { tr: "jār" }),
      V("بس", "but; only", "conj", "academic", 11, { tr: "bas" }), V("عشان كذا", "that’s why", "phrase", "academic", 11, { tr: "ʿashān kidha" }), V("مع إنه", "even though", "phrase", "academic", 11, { tr: "maʿ innah" }), V("بالنسبة لي", "in my view", "phrase", "academic", 11, { tr: "bin-nisba li" }), V("الرأي", "opinion", "n", "academic", 11, { tr: "ir-raʾy" }),
      V("الاجتماع", "the meeting", "n", "work", 12, { tr: "il-ijtimāʿ" }), V("المشروع", "the project", "n", "work", 12, { tr: "il-mashrūʿ" }), V("الميزانية", "the budget", "n", "work", 12, { tr: "il-mīzāniyya" }), V("ضروري", "necessary", "adj", "academic", 12, { tr: "ḍarūri" }),
    ],
    grammar: [
      { id: "ars-must-can", u: 7, level: "B1", title: "Must, can and want: لازم، أقدر، أبي", summary: "لازم أروح (lāzim arūḥ, I must go); أقدر أساعدك (agdar asāʿdak, I can help you); أبي أشتري (abī ashtari, I want to buy).",
        body: ["**Must**: *لازم* + the verb in the right person: *لازم أروح* (I must go), *لازم تجي* (you must come).", "**Can**: *أقدر، تقدر، يقدر* + verb: *أقدر أساعدك*; negative *ما أقدر* (I can’t).", "**Want**: *أبي، تبي، يبي* + verb: *أبي أشتري جوال* (I want to buy a phone)."],
        examples: [["لازم أروح الدوام الحين.", "lāzim arūḥ id-dawām il-ḥīn. — I have to go to work now."], ["ما أقدر أجي بكرة.", "mā agdar ajī bukra. — I can’t come tomorrow."]],
        drills: [{ p: "I can: ___", a: ["أقدر", "agdar"] }, { p: "must: ___", a: ["لازم", "lāzim", "lazim"] }] },
      { id: "ars-progressive", u: 8, level: "B1", title: "The progressive: قاعد", summary: "قاعد أشتغل (gāʿid ashtaghil, I’m working); كنت قاعد أطالع (kint gāʿid aṭāliʿ, I was watching).",
        body: ["**Right now**: *قاعد / قاعدة* (agreeing with the speaker) + verb: *قاعد أشتغل*, *قاعدة تطبخ* (she is cooking).", "**Was doing**: *كنت قاعد* + verb: *كنت قاعد أطالع التلفزيون*.", "**Habits** use the bare verb: *أشتغل كل يوم* (I work every day)."],
        examples: [["قاعد أشتغل، أكلمك بعدين.", "gāʿid ashtaghil, akallmak baʿdēn. — I’m working; I’ll call you later."], ["كنت قاعد أطالع التلفزيون لما جيت.", "kint gāʿid aṭāliʿ it-tilifizyōn lamma jīt. — I was watching TV when you came."]],
        drills: [{ p: "I’m working: ___ أشتغل", a: ["قاعد", "gāʿid", "gaid"] }, { p: "working hours: ___", a: ["الدوام", "id-dawām", "dawam"] }] },
      { id: "ars-conditional", u: 9, level: "B2", title: "Conditions: إذا and لو", summary: "إذا ما جا المطر، بنطلع البر (if it doesn’t rain, we’ll go out to the desert); لو أدري كان قلت لك (if I’d known, I would have told you).",
        body: ["**Real**: *إذا* + past or present: *إذا ما جا المطر، بنطلع البر*; *ب-* marks the future: *بنطلع* (we’ll go out).", "**Unreal**: *لو* … *كان*: *لو أدري كان قلت لك*.", "**The desert outing** (*البر*) is a favourite winter weekend in Najd."],
        examples: [["إذا ما جا المطر، بنطلع البر يوم الجمعة.", "idhā mā jā il-maṭar, binṭlaʿ il-barr yōm il-jumʿa. — If it doesn’t rain, we’ll go out to the desert on Friday."], ["لو أدري كان قلت لك.", "law adri kān gilt lak. — If I had known, I would have told you."]],
        drills: [{ p: "if (real): ___", a: ["إذا", "idhā", "idha"] }, { p: "if (unreal): ___", a: ["لو", "law"] }] },
      { id: "ars-relative", u: 10, level: "B2", title: "Relative clauses: اللي", summary: "الرجال اللي شفته أمس (the man I saw yesterday); الحرمة اللي ساكنة جنبنا (the woman who lives next to us).",
        body: ["**اللي** joins a description to a noun: *الرجال اللي شفته أمس*.", "**Back-reference**: the verb keeps a pronoun for the object: *شفته* (I saw him).", "**Neighbours**: *جارنا اللي ساكن جنبنا* (our neighbour who lives next to us)."],
        examples: [["الرجال اللي شفته أمس جارنا.", "ir-rajjāl illi shiftah ams jārna. — The man I saw yesterday is our neighbour."], ["الحرمة اللي ساكنة جنبنا دكتورة.", "il-ḥurma illi sākna jambana daktōra. — The woman who lives next to us is a doctor."]],
        drills: [{ p: "who, which: ___", a: ["اللي", "illi"] }, { p: "neighbour: ___", a: ["جار", "jār", "jar"] }] },
      { id: "ars-arguing", u: 11, level: "C1", title: "Arguing in Najdi: connectors", summary: "بالنسبة لي، الفكرة زينة، بس …; عشان كذا; مع إنه.",
        body: ["Connectors: *بس* (but), *عشان كذا* (that’s why), *مع إنه* (even though), *بالنسبة لي* (in my view), *من جهة … ومن جهة ثانية* (on the one hand … on the other).", "**Softening**: *يمكن* (maybe), *أشوف إن* (I think that).", "**Agreeing**: *صح كلامك* (you’re right); **disagreeing politely**: *أحترم رأيك، بس …*"],
        examples: [["بالنسبة لي، الفكرة زينة، بس لازم نفكر في السعر.", "bin-nisba li, il-fikra zēna, bas lāzim nfakkir fi s-siʿr. — In my view the idea is good, but we have to think about the price."], ["مع إنه غالي، بيفيد الكل.", "maʿ innah ghāli, biyfīd il-kill. — Even though it’s expensive, it will help everyone."]],
        drills: [{ p: "that’s why: عشان ___", a: ["كذا", "kidha"] }, { p: "but: ___", a: ["بس", "bas"] }] },
      { id: "ars-register", u: 12, level: "C1", title: "Register: Najdi, Standard Arabic and English", summary: "In meetings and news Najdi speakers mix in Standard Arabic words (الاجتماع، المشروع، الميزانية، ضروري); at work English loans are common.",
        body: ["**Formal words** come from Standard Arabic: *الاجتماع* (the meeting), *المشروع* (the project), *الميزانية* (the budget).", "**Code-mixing**: office speech borrows English (*الميتنق* meeting, *الدِّدلاين* deadline) alongside the Arabic words.", "**Reading**: news, signs and official texts are in Standard Arabic; the Modern Standard Arabic course covers reading at C1."],
        examples: [["عندنا اجتماع بكرة عن ميزانية المشروع.", "ʿindana ijtimāʿ bukra ʿan mīzāniyyat il-mashrūʿ. — We have a meeting tomorrow about the project budget."]],
        drills: [{ p: "the meeting: ___", a: ["الاجتماع", "il-ijtimāʿ", "ijtima"] }, { p: "the budget: ___", a: ["الميزانية", "il-mīzāniyya", "mizaniya"] }] },
    ],
    scenarios: [
      { ...B1, title: "الجوال خربان", setting: "A phone shop in Riyadh.", turns: [
        { bot: ["هلا، وش أقدر أخدمك؟", "hala, wish agdar akhdimak? — Hello, how can I help you?"], kw: [["خربان", "kharbān", "kharban"]], model: ["شريت هالجوال أمس، بس خربان.", "shirēt hal-jawwāl ams, bas kharbān. — I bought this phone yesterday, but it’s broken."] },
        { bot: ["تبي جوال ثاني ولا فلوسك؟", "tabī jawwāl thāni walla flūsak? — Do you want another phone or your money?"], kw: [["أبي", "abī", "abi"]], model: ["أبي جوال ثاني.", "abī jawwāl thāni. — I want another phone."] },
        { bot: ["تمام، تقدر تجي بكرة؟", "tamām, tigdar tjī bukra? — OK, can you come tomorrow?"], kw: [["أقدر", "agdar"]], model: ["إيه، أقدر أجي العصر.", "ēh, agdar ajī il-ʿaṣr. — Yes, I can come in the afternoon."] },
      ] },
      { ...B2, title: "طلعة البر", setting: "Two friends planning a desert trip.", turns: [
        { bot: ["نطلع البر يوم الجمعة؟", "niṭlaʿ il-barr yōm il-jumʿa? — Shall we go out to the desert on Friday?"], kw: [["إذا", "idhā", "idha"]], model: ["إذا ما جا المطر، نطلع.", "idhā mā jā il-maṭar, niṭlaʿ. — If it doesn’t rain, we’ll go."] },
        { bot: ["وإذا جا؟", "w idhā jā? — And if it does?"], kw: [["البيت", "il-bēt", "bet"]], model: ["نقعد في البيت.", "nugʿud fi l-bēt. — We’ll stay at home."] },
        { bot: ["مين بيجيب الأكل؟", "mīn biyjīb il-akil? — Who will bring the food?"], kw: [["أنا", "ana"]], model: ["أنا بجيب الأكل، وإنت جيب الحطب.", "ana bajīb il-akil, w inta jīb il-ḥaṭab. — I’ll bring the food and you bring the firewood."] },
      ] },
      { ...C1, title: "الحديقة الجديدة", setting: "A neighbourhood meeting about a new park.", turns: [
        { bot: ["وش رأيك في الحديقة الجديدة؟", "wish raʾyak fi l-ḥadīga l-jdīda? — What do you think of the new park?"], kw: [["بس", "bas"]], model: ["الفكرة زينة، بس لازم نفكر في المواقف.", "il-fikra zēna, bas lāzim nfakkir fi l-mawāgif. — The idea is good, but we have to think about parking."] },
        { bot: ["فيه ناس يقولون إنها غالية حيل.", "fīh nās ygūlūn innaha ghālya ḥēl. — Some people say it’s very expensive."], kw: [["مع إنه", "maʿ innah", "ma innah", "مع إنها", "maʿ innaha"]], model: ["مع إنها غالية، بتفيد الحي كله.", "maʿ innaha ghālya, bitfīd il-ḥay killah. — Even though it’s expensive, it will help the whole neighbourhood."] },
        { bot: ["طيب، وش نسوي؟", "ṭayyib, wish nsawwi? — OK, so what do we do?"], kw: [["عشان كذا", "ʿashān kidha", "ashan kidha"]], model: ["عشان كذا لازم نكلم البلدية أول.", "ʿashān kidha lāzim nkallim il-baladiyya awwal. — That’s why we have to talk to the municipality first."] },
      ] },
    ],
    texts: [
      { title: "رأي في المشروع", level: "C1", kind: "Opinion", source: "Original (LanguageForge)", license: "Original work",
        paras: [["بالنسبة لي، مشروع الحديقة فكرة زينة، عشان الحي ما فيه مكان للعيال يلعبون.", "bin-nisba li, mashrūʿ il-ḥadīga fikra zēna, ʿashān il-ḥay mā fīh makān lil-ʿiyāl yilʿabūn. — In my view the park project is a good idea, because the neighbourhood has nowhere for children to play."], ["بس الميزانية كبيرة، ومع إنها بتفيد الكل، لازم نشوف وش يقول الجيران.", "bas il-mīzāniyya kbīra, w maʿ innaha bitfīd il-kill, lāzim nshūf wish ygūlūn il-jīrān. — But the budget is large, and even though it will help everyone, we have to see what the neighbours say."], ["عشان كذا أقترح نسوي اجتماع قبل لا نقرر.", "ʿashān kidha agtariḥ nsawwi ijtimāʿ gabl lā ngarrir. — That’s why I suggest we hold a meeting before we decide."]],
        qs: [{ q: "What does the writer suggest before deciding?", a: ["a meeting", "meeting", "hold a meeting"] }] },
    ],
  },
};
