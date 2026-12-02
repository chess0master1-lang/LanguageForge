import { advBlock } from './_adv.js';

// South Levantine Arabic B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AJP = advBlock('ajp', 14, [
 {
  "level": "B1",
  "title": "حكى إنه: reporting what people said and think",
  "goal": "Report what people and organisations said, suggested or think, using a verb of saying plus إنه.",
  "can": [
   "I can report a statement with حكى / حكت / قالت + إنه.",
   "I can say what I think with بظنّ إنه and بفكّر إنه.",
   "I can attach the right pronoun to إنّ: إنه, إنها, إنهم, إنّي."
  ],
  "words": [
   [
    "حكى",
    "said, told (he)",
    "v",
    "ḥaka"
   ],
   [
    "حكت",
    "said (she, it)",
    "v",
    "ḥakat"
   ],
   [
    "قالت",
    "said (she, it; more news-like)",
    "v",
    "ʾālat"
   ],
   [
    "بظنّ",
    "I think, I suppose",
    "v",
    "bẓunn"
   ],
   [
    "بفكّر",
    "I think; he thinks",
    "v",
    "bfakkir"
   ],
   [
    "فكرت",
    "I thought",
    "v",
    "fakkart"
   ],
   [
    "إنه",
    "that (he, it) — introduces what was said",
    "conj",
    "innu"
   ],
   [
    "إنها",
    "that she, that it",
    "conj",
    "innha"
   ],
   [
    "إنهم",
    "that they",
    "conj",
    "innhum"
   ],
   [
    "اقترح",
    "suggested",
    "v",
    "iʾtaraḥ"
   ],
   [
    "بحكوا",
    "they say",
    "v",
    "biḥku"
   ],
   [
    "بشتبهوا",
    "they suspect",
    "v",
    "bishtibhu"
   ],
   [
    "الشرطة",
    "the police",
    "n",
    "ish-shurṭa"
   ],
   [
    "المحافظ",
    "the governor",
    "n",
    "il-muḥāfiẓ"
   ]
  ],
  "grammar": {
   "title": "Reporting speech and thought: حكى إنه",
   "summary": "Report what someone said or thinks with a verb plus إنه: بظنّ إنه سرقها (bẓunn innu saraʾha) — I think he stole them.",
   "body": [
    "To report what someone said, put the verb of saying first and the reported clause after **إنه** (innu, 'that'): **الشرطة حكت انه الجثة يبدو انها كانت هناك تقريبًا يوم** — 'police said that the body appeared to have been there for about a day'. The everyday verb is **حكى** (he said) / **حكت** (she said); **قالت** appears in more news-like sentences such as **وقالت البحرية الأمريكية إنها عم تحقق بالحادث**.",
    "**إنّ** takes pronoun endings for the subject of the reported clause: **إنه** (that he/it), **إنها** (that she/it), **إنهم** (that they), **إنّي** (that I). Compare **وقالت البحرية الأمريكية إنها عم تحقق** (the Navy said that it is investigating) with **الشرطة حكت إنهم بشتبهوا** (the police said that they suspect). The sources spell the word several ways, **إنه**, **انه**, **أنو**, **انو**: it is one word.",
    "Thoughts are reported the same way: **بظنّ إنه سرقها** — 'I think he stole them', and **أنا بفكّر إنّه توم بفكّر إنّي بفكّر هيك** — 'I think that Tom thinks that I think that': clauses can even be stacked. Negate the reporting verb with **ما**: **ما فكرت إنه كان عنده توم القوة عشان يعمل هادا بعد هيك** — 'I didn't think that Tom had the strength to do that anymore'.",
    "The reported clause keeps its own time reference, so a future stays a future with **رح**: **بيتمان اقترح انه الظروف ما رح تتحسن لحين الأسبوع الجاي** — 'Pittman suggested that conditions wouldn't improve until next week'. **إنه** can also be left out: **العلماء بحكوا الانفجار اللي سببته الضربة كان كبير** — 'scientists say the explosion caused by the collision was massive'."
   ],
   "ex": [
    [
     "بظنّ إنه سرقها.",
     "bẓunn innu saraʾha — I think he stole them."
    ],
    [
     "الشرطة حكت إنهم بشتبهوا بمسؤولية واحد من متمردين داعش عن الهجوم.",
     "ish-shurṭa ḥakat innhum bishtibhu b-masʾūliyyit wāḥad min mutamarridīn Dāʿish ʿan il-hujūm — Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "وقالت البحرية الأمريكية إنها عم تحقق بالحادث.",
     "w ʾālat il-baḥriyye il-amrīkiyye innha ʿam tḥaʾʾiʾ bil-ḥādis — The US Navy also said they were investigating the incident."
    ],
    [
     "أنا بفكّر إنّه توم بفكّر إنّي بفكّر هيك.",
     "ana bfakkir innu Tom bfakkir inni bfakkir hēk — I think that Tom thinks that I think that."
    ],
    [
     "ما فكرت إنه كان عنده توم القوة عشان يعمل هادا بعد هيك.",
     "ma fakkart innu kān ʿindu Tom il-ʾuwwe ʿashān yiʿmal hāda baʿd hēk — I didn't think that Tom had the strength to do that anymore."
    ],
    [
     "بيتمان اقترح انه الظروف ما رح تتحسن لحين الأسبوع الجاي.",
     "Pittman iʾtaraḥ innu iẓ-ẓurūf ma raḥ titḥassan la-ḥīn il-usbūʿ ij-jāy — Pittman suggested that conditions wouldn't improve until sometime next week."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: I think he stole them.",
     [
      "بظنّ إنه سرقها",
      "بظنّ إنه سرقهم",
      "بظنّ إنه سرقهن"
     ]
    ],
    [
     "Say in South Levantine Arabic: I think that Tom thinks that I think that.",
     [
      "أنا بفكّر إنّه توم بفكّر إنّي بفكّر هيك"
     ]
    ],
    [
     "Say in South Levantine Arabic: The US Navy said they were investigating the incident.",
     [
      "وقالت البحرية الأمريكية إنها عم تحقق بالحادث",
      "قالت البحرية الأمريكية إنها عم تحقق بالحادث"
     ]
    ],
    [
     "Say in South Levantine Arabic: Police said that the body appeared to have been there for about a day.",
     [
      "الشرطة حكت انه الجثة يبدو انها كانت هناك تقريبًا يوم"
     ]
    ],
    [
     "Say in South Levantine Arabic: I didn't think that Tom had the strength to do that anymore.",
     [
      "ما فكرت إنه كان عنده توم القوة عشان يعمل هادا بعد هيك"
     ]
    ],
    [
     "Say in South Levantine Arabic: Scientists say the explosion caused by the collision was massive.",
     [
      "العلماء بحكوا الانفجار اللي سببته الضربة كان كبير"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The news briefing",
   "lines": [
    [
     "A",
     "شو حكت الشرطة عن الهجوم؟",
     "shū ḥakat ish-shurṭa ʿan il-hujūm? — What did the police say about the attack?"
    ],
    [
     "B",
     "الشرطة حكت إنهم بشتبهوا بمسؤولية واحد من متمردين داعش عن الهجوم.",
     "ish-shurṭa ḥakat innhum bishtibhu b-masʾūliyyit wāḥad min mutamarridīn Dāʿish ʿan il-hujūm — Police said they suspect an alleged Daesh militant of responsibility for the attack."
    ],
    [
     "A",
     "شو قالت البحرية الأمريكية؟",
     "shū ʾālat il-baḥriyye il-amrīkiyye? — What did the US Navy say?"
    ],
    [
     "B",
     "وقالت البحرية الأمريكية إنها عم تحقق بالحادث.",
     "w ʾālat il-baḥriyye il-amrīkiyye innha ʿam tḥaʾʾiʾ bil-ḥādis — The US Navy also said they were investigating the incident."
    ],
    [
     "A",
     "شو حكى بيتمان؟",
     "shū ḥaka Pittman? — What did Pittman say?"
    ],
    [
     "B",
     "بيتمان اقترح انه الظروف ما رح تتحسن لحين الأسبوع الجاي.",
     "Pittman iʾtaraḥ innu iẓ-ẓurūf ma raḥ titḥassan la-ḥīn il-usbūʿ ij-jāy — Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "A",
     "شو حكى مكتب المحافظ؟",
     "shū ḥaka maktab il-muḥāfiẓ? — What did the governor's office say?"
    ],
    [
     "B",
     "مكتب المحافظ حكى ١٩ واحد من المصابين كانوا من ضباط الشرطة.",
     "maktab il-muḥāfiẓ ḥaka 19 wāḥad min il-muṣābīn kānu min ḍubbāṭ ish-shurṭa — The governor's office said nineteen of the injured were police officers."
    ]
   ],
   "qs": [
    {
     "q": "Whom do the police suspect of responsibility for the attack?",
     "a": [
      "A Daesh militant",
      "an alleged Daesh (ISIL) militant"
     ]
    },
    {
     "q": "What did the US Navy say?",
     "a": [
      "That it was investigating the incident",
      "they were investigating"
     ]
    },
    {
     "q": "How many of the injured were police officers?",
     "a": [
      "Nineteen",
      "19"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "عشان وبسبب: reasons and purposes",
  "goal": "Explain why something happens and what it is for, using عشان, بسبب, لأن, لهيك and من هداك الوقت.",
  "can": [
   "I can give a purpose with عشان + verb and a cause with بسبب + noun.",
   "I can give a reason clause with لأنهم and draw a result with لهيك.",
   "I can mark a starting point with من هداك الوقت and من لما."
  ],
  "words": [
   [
    "عشان",
    "so that, in order to",
    "conj",
    "ʿashān"
   ],
   [
    "بسبب",
    "because of",
    "prep",
    "bi-sabab"
   ],
   [
    "لأنهم",
    "because they",
    "conj",
    "liʾannhum"
   ],
   [
    "لهيك",
    "so, therefore",
    "conj",
    "la-hēk"
   ],
   [
    "من هداك الوقت",
    "since then",
    "phrase",
    "min hadāk il-waʾt"
   ],
   [
    "من لما",
    "since (the time when)",
    "conj",
    "min lamma"
   ],
   [
    "تضمن",
    "(you) ensure",
    "v",
    "tiḍman"
   ],
   [
    "سلامتك",
    "your safety",
    "n",
    "salāmtak"
   ],
   [
    "الضحية",
    "the victim",
    "n",
    "iḍ-ḍaḥiyye"
   ],
   [
    "لاموا",
    "they blamed",
    "v",
    "lāmu"
   ],
   [
    "خالفوا",
    "they broke (the law), violated",
    "v",
    "khālafu"
   ],
   [
    "القانون",
    "the law",
    "n",
    "il-qānūn"
   ],
   [
    "أميّز",
    "(I) tell apart, distinguish",
    "v",
    "amayyiz"
   ],
   [
    "تطفو",
    "floats",
    "v",
    "tiṭfu"
   ]
  ],
  "grammar": {
   "title": "Reasons and purposes: عشان, بسبب, لأن, لهيك",
   "summary": "Give a purpose with عشان + verb: عشان تضمن سلامتك (ʿashān tiḍman salāmtak) — to ensure your safety.",
   "body": [
    "Purpose ('so that, in order to') is **عشان** followed by a verb without the **ب-** prefix: **لازم أول شي تفحص الموقع عشان تضمن سلامتك** — 'you must first survey the scene to ensure your safety'; **فرنسيّتي مش منيحة كفاية عشان أميّز** — 'my French isn't good enough to tell'. The first sentence opens with another purpose pattern, **ل-** plus a noun: **لفحص الضحية** — 'to check the victim'.",
    "A cause that is a noun follows **بسبب** (because of): **تطفو الإبرة الفولاذية فوق الماء بسبب التوتر السطحي** — 'the steel needle floats on the water because of surface tension'. With **إلا** it means 'only because of': **وجودها مابيظهر إلا بسبب أثرها على توسع الكون**.",
    "A cause that is a whole clause follows **لأن**, which takes pronoun endings: **لاموا المتظاهرين من الجنوب لأنهم خالفوا القانون** — 'they blamed the protesters from the south because they broke the law'.",
    "To state a result, open the next clause with **لهيك** (so, therefore): **كان Mosasaurus هو المفترس الأقوى بعصره ، لهيك ماخاف من إشي** — 'Mosasaurus was the apex predator of its time, so it feared nothing'. **لهيك** can also open a conclusion: **لهيك ، احتمال انو ضافو الترميز ببساطة كتسمية** — 'so it is likely that the notation was added simply as a label'.",
    "For the starting point of a change, use **من هداك الوقت** (since then) or **من لما** + verb (since): **من هداك الوقت ، نما الحجم الاقتصادي للصين 90 مرة** — 'since then, China's economic size has grown by 90 times'; **من لما انتقل للعاصمة الكتلونية، فيدال لعب 49 مباراة للنادي** — 'since moving to the Catalan capital, Vidal had played 49 games for the club'."
   ],
   "ex": [
    [
     "لفحص الضحية ، لازم أول شي تفحص الموقع عشان تضمن سلامتك.",
     "la-faḥṣ iḍ-ḍaḥiyye, lāzim awwal shi tifḥaṣ il-mawqiʿ ʿashān tiḍman salāmtak — To check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "تطفو الإبرة الفولاذية فوق الماء بسبب التوتر السطحي.",
     "tiṭfu il-ibre il-fūlāziyye fōʾ il-māʾ bi-sabab it-tawattur is-saṭḥi — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "كثير من سكان بيشكيك لاموا المتظاهرين من الجنوب لأنهم خالفوا القانون",
     "kthīr min sukkān Bishkek lāmu il-mutaẓāhirīn min ij-janūb liʾannhum khālafu il-qānūn — Several Bishkek residents blamed protesters from the south because they broke the law."
    ],
    [
     "كان Mosasaurus هو المفترس الأقوى بعصره ، لهيك ماخاف من إشي ، عدا Mosasaurs الأخرى.",
     "kān Mosasaurus huwwe il-muftaris il-aʾwa b-ʿaṣru, la-hēk ma khāf min ishi, ʿada Mosasaurs il-ukhra — Mosasaurus was the apex predator of its time, so it feared nothing, except other mosasaurs."
    ],
    [
     "من لما انتقل للعاصمة الكتلونية، فيدال لعب 49 مباراة للنادي.",
     "min lamma intaʾal lil-ʿāṣime il-katalōniyye, Vidal liʿib 49 mubārā lin-nādi — Since moving to the Catalan capital, Vidal had played 49 games for the club."
    ],
    [
     "وجودها مابيظهر إلا بسبب أثرها على توسع الكون.",
     "wujūdha ma byiẓhar illa bi-sabab asarha ʿala tawassuʿ il-kōn — Its existence is known only because of its effects on the expansion of the universe."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: The steel needle floats on top of the water because of surface tension.",
     [
      "تطفو الإبرة الفولاذية فوق الماء بسبب التوتر السطحي"
     ]
    ],
    [
     "Say in South Levantine Arabic: My French isn't good enough to tell.",
     [
      "فرنسيّتي مش منيحة كفاية عشان أميّز"
     ]
    ],
    [
     "Say in South Levantine Arabic: Since then, China's economic size has grown by 90 times.",
     [
      "من هداك الوقت ، نما الحجم الاقتصادي للصين 90 مرة",
      "من هداك الوقت، نما الحجم الاقتصادي للصين 90 مرة"
     ]
    ],
    [
     "Say in South Levantine Arabic: Several Bishkek residents blamed protesters from the south because they broke the law.",
     [
      "كثير من سكان بيشكيك لاموا المتظاهرين من الجنوب لأنهم خالفوا القانون"
     ]
    ],
    [
     "Say in South Levantine Arabic: So, it is likely that the notation was added simply as a label.",
     [
      "لهيك ، احتمال انو ضافو الترميز ببساطة كتسمية",
      "لهيك، احتمال انو ضافو الترميز ببساطة كتسمية"
     ]
    ],
    [
     "Say in South Levantine Arabic: Its existence is known only because of its effects on the expansion of the universe.",
     [
      "وجودها مابيظهر إلا بسبب أثرها على توسع الكون"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking why",
   "lines": [
    [
     "A",
     "ليش لازم تفحص الموقع أول شي؟",
     "lēsh lāzim tifḥaṣ il-mawqiʿ awwal shi? — Why must you check the scene first?"
    ],
    [
     "B",
     "لفحص الضحية ، لازم أول شي تفحص الموقع عشان تضمن سلامتك.",
     "la-faḥṣ iḍ-ḍaḥiyye, lāzim awwal shi tifḥaṣ il-mawqiʿ ʿashān tiḍman salāmtak — To check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "A",
     "ليش لاموا سكان بيشكيك المتظاهرين؟",
     "lēsh lāmu sukkān Bishkek il-mutaẓāhirīn? — Why did Bishkek residents blame the protesters?"
    ],
    [
     "B",
     "كثير من سكان بيشكيك لاموا المتظاهرين من الجنوب لأنهم خالفوا القانون.",
     "kthīr min sukkān Bishkek lāmu il-mutaẓāhirīn min ij-janūb liʾannhum khālafu il-qānūn — Several Bishkek residents blamed protesters from the south because they broke the law."
    ],
    [
     "A",
     "ليش تطفو الإبرة فوق الماء؟",
     "lēsh tiṭfu il-ibre fōʾ il-māʾ? — Why does the needle float on the water?"
    ],
    [
     "B",
     "تطفو الإبرة الفولاذية فوق الماء بسبب التوتر السطحي.",
     "tiṭfu il-ibre il-fūlāziyye fōʾ il-māʾ bi-sabab it-tawattur is-saṭḥi — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "A",
     "هل هاي قصيدة؟",
     "hal hāy ʾaṣīde? — Is this a poem?"
    ],
    [
     "B",
     "فرنسيّتي مش منيحة كفاية عشان أميّز.",
     "faransiyyti mish mnīḥa kfāye ʿashān amayyiz — My French isn't good enough to tell."
    ]
   ],
   "qs": [
    {
     "q": "Why must you check the scene first?",
     "a": [
      "To ensure your safety",
      "for your safety"
     ]
    },
    {
     "q": "Why does the steel needle float?",
     "a": [
      "Because of surface tension",
      "surface tension"
     ]
    },
    {
     "q": "Why can't B tell whether it is a poem?",
     "a": [
      "Their French isn't good enough",
      "B's French is not good enough"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "لما وبعدين: telling events in order",
  "goal": "Narrate past events in sequence with لما, قبل, بعد, بالأول, بعدين and حتى.",
  "can": [
   "I can link two past events with لما (when).",
   "I can order events with قبل, بعد, بالأول and بعدين.",
   "I can close a period with حتى (until)."
  ],
  "words": [
   [
    "لما",
    "when",
    "conj",
    "lamma"
   ],
   [
    "قبل",
    "before",
    "prep",
    "ʾabl"
   ],
   [
    "بعد",
    "after",
    "prep",
    "baʿd"
   ],
   [
    "بالأول",
    "at first, initially",
    "adv",
    "bil-awwal"
   ],
   [
    "بعدين",
    "later, afterwards, then",
    "adv",
    "baʿdēn"
   ],
   [
    "حتى",
    "until",
    "prep",
    "ḥatta"
   ],
   [
    "وصل",
    "arrived",
    "v",
    "wiṣil"
   ],
   [
    "انفجرت",
    "exploded (she, it)",
    "v",
    "infajarat"
   ],
   [
    "التحق",
    "joined",
    "v",
    "iltaḥaʾ"
   ],
   [
    "بقي",
    "stayed",
    "v",
    "biʾi"
   ],
   [
    "انطرد",
    "was sacked, was thrown out",
    "v",
    "inṭarad"
   ],
   [
    "اشتغل",
    "worked",
    "v",
    "ishtaghal"
   ],
   [
    "الشقة",
    "the apartment",
    "n",
    "ish-shaʾʾa"
   ],
   [
    "حدا",
    "anyone, someone",
    "n",
    "ḥada"
   ]
  ],
  "grammar": {
   "title": "Time clauses: لما, قبل, بعد, حتى",
   "summary": "Link two past events with لما: لما وصل المسؤول ، انفجرت الشقة (lamma wiṣil il-masʾūl, infajarat ish-shaʾʾa) — When the official arrived, the apartment exploded.",
   "body": [
    "**لما** + a past verb sets one event against another: **لما وصل المسؤول ، انفجرت الشقة** — 'when the official arrived, the apartment exploded'. With **كانت** + a present verb it gives the background action: **حريق مركبة مطار قلبت لما كانت تستجيب** — 'an airport fire vehicle rolled over while responding'.",
    "**قبل** (before) and **بعد** (after) take a noun directly: **قبل عائلة سمبسون ، سيمون اشتغل في عدة عروض** — 'before The Simpsons Simon had worked on several shows'; **بيكيه جيه ار. انطرد بعد جائزة هنغاريا الكبرى 2009** — 'Piquet Jr. was sacked after the 2009 Hungarian Grand Prix'.",
    "To put steps in order, mark the first with **بالأول** (first, initially) and a later one with **بعدين** (then, later): **ونقلوه بالأول لمستشفى جيمس باجيت** — 'he was initially hospitalised in the James Paget Hospital'; **التلويث أولاً والتنظيف بعدين** — 'polluting first and cleaning up later'. In the reading below: **بعدين ، بعد وفاة الإسكندر ، انبنى المعبد مرة ثانية** — 'later, after Alexander died, the temple was rebuilt'.",
    "**حتى** (until) closes a period: **التحق فيهم بسنة 1945 وبقي حتى سنة 1958** — 'he joined them in 1945 and stayed until 1958'; **كان المفروض أنو تعمل فرقة الروك جولة بالولايات المتحدة وكندا حتى 16 ايلول** — 'the rock band was due to tour the United States and Canada until September 16'."
   ],
   "ex": [
    [
     "لما وصل المسؤول ، انفجرت الشقة.",
     "lamma wiṣil il-masʾūl, infajarat ish-shaʾʾa — When the official arrived, the apartment exploded."
    ],
    [
     "التحق فيهم بسنة 1945 وبقي حتى سنة 1958.",
     "iltaḥaʾ fīhum b-sanat 1945 w biʾi ḥatta sanat 1958 — He joined them in 1945 and stayed until 1958."
    ],
    [
     "قبل عائلة سمبسون ، سيمون اشتغل في عدة عروض في مواقف مختلفة.",
     "ʾabl ʿēlat Simpson, Simon ishtaghal fi ʿiddit ʿurūḍ fi mawāʾif mukhtalfe — Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "بيكيه جيه ار. انطرد بعد جائزة هنغاريا الكبرى 2009.",
     "Piquet Jr. inṭarad baʿd jāʾizit Hungārya il-kubra 2009 — Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "ونقلوه بالأول لمستشفى جيمس باجيت في غريت يارماوث.",
     "w naʾalūh bil-awwal la-mustashfa James Paget fi Great Yarmouth — He was initially hospitalised in the James Paget Hospital in Great Yarmouth."
    ],
    [
     "الإعلام المحلي خبّر عن حريق مركبة مطار قلبت لما كانت تستجيب.",
     "il-iʿlām il-maḥalli khabbar ʿan ḥarīʾ markabit maṭār ʾalabat lamma kānat tistajīb — Local media reports an airport fire vehicle rolled over while responding."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: When the official arrived, the apartment exploded.",
     [
      "لما وصل المسؤول ، انفجرت الشقة",
      "لما وصل المسؤول، انفجرت الشقة"
     ]
    ],
    [
     "Say in South Levantine Arabic: He joined them in 1945 and stayed until 1958.",
     [
      "التحق فيهم بسنة 1945 وبقي حتى سنة 1958"
     ]
    ],
    [
     "Say in South Levantine Arabic: Piquet Jr. was sacked after the 2009 Hungarian Grand Prix.",
     [
      "بيكيه جيه ار. انطرد بعد جائزة هنغاريا الكبرى 2009"
     ]
    ],
    [
     "Say in South Levantine Arabic: Before The Simpsons, Simon had worked on several shows in various positions.",
     [
      "قبل عائلة سمبسون ، سيمون اشتغل في عدة عروض في مواقف مختلفة",
      "قبل عائلة سمبسون، سيمون اشتغل في عدة عروض في مواقف مختلفة"
     ]
    ],
    [
     "Say in South Levantine Arabic: He was initially hospitalised in the James Paget Hospital in Great Yarmouth.",
     [
      "ونقلوه بالأول لمستشفى جيمس باجيت في غريت يارماوث"
     ]
    ],
    [
     "Say in South Levantine Arabic: The rock band was due to tour the United States and Canada until September 16.",
     [
      "كان المفروض أنو تعمل فرقة الروك جولة بالولايات المتحدة وكندا حتى 16 ايلول"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What happened next?",
   "lines": [
    [
     "A",
     "شو صار لما وصل المسؤول؟",
     "shū ṣār lamma wiṣil il-masʾūl? — What happened when the official arrived?"
    ],
    [
     "B",
     "لما وصل المسؤول ، انفجرت الشقة.",
     "lamma wiṣil il-masʾūl, infajarat ish-shaʾʾa — When the official arrived, the apartment exploded."
    ],
    [
     "A",
     "كان في حدا داخل الشقة؟",
     "kān fī ḥada dākhil ish-shaʾʾa? — Was anyone inside the apartment?"
    ],
    [
     "B",
     "ما كان في حدا داخل الشقة.",
     "ma kān fī ḥada dākhil ish-shaʾʾa — No one was inside the apartment."
    ],
    [
     "A",
     "شو عمل سيمون قبل عائلة سمبسون؟",
     "shū ʿimil Simon ʾabl ʿēlat Simpson? — What did Simon do before The Simpsons?"
    ],
    [
     "B",
     "قبل عائلة سمبسون ، سيمون اشتغل في عدة عروض في مواقف مختلفة.",
     "ʾabl ʿēlat Simpson, Simon ishtaghal fi ʿiddit ʿurūḍ fi mawāʾif mukhtalfe — Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "A",
     "إمتى انطرد بيكيه جيه ار؟",
     "imta inṭarad Piquet Jr.? — When was Piquet Jr. sacked?"
    ],
    [
     "B",
     "بيكيه جيه ار. انطرد بعد جائزة هنغاريا الكبرى 2009.",
     "Piquet Jr. inṭarad baʿd jāʾizit Hungārya il-kubra 2009 — Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ]
   ],
   "qs": [
    {
     "q": "What happened when the official arrived?",
     "a": [
      "The apartment exploded",
      "the flat exploded"
     ]
    },
    {
     "q": "Was anyone inside the apartment?",
     "a": [
      "No",
      "no one was inside"
     ]
    },
    {
     "q": "When was Piquet Jr. sacked?",
     "a": [
      "After the 2009 Hungarian Grand Prix",
      "after the Hungarian Grand Prix"
     ]
    }
   ]
  },
  "text": {
   "title": "Temples of the ancient world",
   "kind": "Article",
   "paras": [
    [
     "بنى البابليون لكل آلهتهم معبد رئيسي كان يعتبر موطن للإله. كان الجزء اللي فوق بالبرج مكان خاص للإله.",
     "bana il-bābiliyyūn la-kull āliht-hum maʿbad raʾīsi kān yuʿtabar mawṭin lil-ilāh. kān ij-juzʾ illi fōʾ bil-burj makān khāṣ lil-ilāh — The Babylonians built each of their gods a primary temple that was considered the home of the god. The top of the tower was a special sanctuary for the god."
    ],
    [
     "تدمر معبد أرتميس في أفسس في 21 يوليو 356 قبل الميلاد في حريق متعمد ارتكبه هيروستراتس. عرض الإسكندر ، كملك ، أنه يدفع حق إعادة بناء الهيكل ، بس عرضه انرفض.",
     "tdammar maʿbad Artemis fi Afasus fi 21 yūlyu 356 ʾabl il-milād fi ḥarīʾ mutaʿammad irtakabo Herostratus. ʿaraḍ il-Iskandar, ka-malik, innu yidfaʿ ḥaʾʾ iʿādit bināʾ il-haykal, bas ʿarḍu inrafaḍ — The temple of Artemis at Ephesus was destroyed on July 21, 356 BCE in an act of arson committed by Herostratus. Alexander, as king, offered to pay to rebuild the temple, but his offer was denied."
    ],
    [
     "بعدين ، بعد وفاة الإسكندر ، انبنى المعبد مرة ثانية في 323 قبل الميلاد.",
     "baʿdēn, baʿd wafāt il-Iskandar, inbana il-maʿbad marra tānye fi 323 ʾabl il-milād — Later, after Alexander died, the temple was rebuilt in 323 BCE."
    ]
   ],
   "qs": [
    {
     "q": "Who set fire to the temple of Artemis?",
     "a": [
      "Herostratus"
     ]
    },
    {
     "q": "What did Alexander offer?",
     "a": [
      "To pay to rebuild the temple",
      "to pay for rebuilding the temple"
     ]
    },
    {
     "q": "When was the temple rebuilt?",
     "a": [
      "In 323 BCE",
      "323 BCE",
      "after Alexander died"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "لهلأ وما عمرنا: experiences and results so far",
  "goal": "Talk about results so far, things that happened a while ago and things never experienced before.",
  "can": [
   "I can give a running total with لهلأ (so far).",
   "I can say 'since' and 'ago' with من + a time.",
   "I can say 'never (ever)' with ما عمرنا + past verb + من قبل."
  ],
  "words": [
   [
    "لهلأ",
    "so far, until now",
    "adv",
    "la-halla"
   ],
   [
    "ما عمرنا",
    "we have never (ever)",
    "phrase",
    "ma ʿumurna"
   ],
   [
    "شفناها",
    "we saw them",
    "v",
    "shufnāha"
   ],
   [
    "من قبل",
    "before (ever)",
    "adv",
    "min ʾabl"
   ],
   [
    "قبل هيك",
    "before that, already",
    "adv",
    "ʾabl hēk"
   ],
   [
    "فاز",
    "won",
    "v",
    "fāz"
   ],
   [
    "باللقب",
    "the title, the trophy (after فاز: won the title)",
    "n",
    "bil-laʾab"
   ],
   [
    "أسبوعين",
    "two weeks",
    "n",
    "usbūʿēn"
   ],
   [
    "عانت",
    "suffered (she, it)",
    "v",
    "ʿānat"
   ],
   [
    "تأكد",
    "was confirmed",
    "v",
    "taʾakkad"
   ],
   [
    "الرهائن",
    "the hostages",
    "n",
    "ir-rahāʾin"
   ],
   [
    "بتذكره",
    "I remember it",
    "v",
    "batzakkaru"
   ],
   [
    "بالحقيقة",
    "in reality, actually",
    "adv",
    "bil-ḥaʾīʾa"
   ],
   [
    "خمستعش",
    "fifteen",
    "n",
    "khamstaʿsh"
   ]
  ],
  "grammar": {
   "title": "Experiences and results so far: لهلأ, من, ما عمر",
   "summary": "Give a result so far with لهلأ: وتأكد وفاة ستة على الاقل لهلأ (w taʾakkad wafāt sitte ʿala l-aʾall la-halla) — and at least six have been confirmed dead so far.",
   "body": [
    "In the attested sentences the plain past verb also covers English 'has/have done'; the time words around it decide the meaning. **ولعت النار بسجن أبو غريب العراقي خلال الشغب** is 'Iraq's Abu Ghraib prison has been set alight during a riot', and **مولدوفا جمهورية متعددة الأعراق عانت من صراع عرقي** is 'Moldova is a multi-ethnic republic that has suffered from ethnic conflict'.",
    "**لهلأ** (so far, up to now) marks a running total: **وانقذنا عدد كويس من الرهائن وتأكد وفاة ستة على الاقل لهلأ** — 'several hostages have been rescued and at least six have been confirmed dead so far'.",
    "**من** + a point in time means 'since'; **من** + a length of time means 'ago': **وكانت العاصمة الرسمية لساموا من سنة 1959** — 'and has been the official capital of Samoa since 1959'; **اللي فاز باللقب من أسبوعين** — 'who had won the trophy two weeks ago'; **بس بالحقيقة كان من خمستعش سنة** — 'but in reality it was fifteen years ago'.",
    "For 'never (ever)', use **ما عمر** + a pronoun ending + a past verb: **هياكل وعمليات الدماغ ما عمرنا شفناها من قبل** — 'brain structures and processes (that) we have never seen before'. **من قبل** and **قبل هيك** add 'before, already': **وهي عنجد التغت قبل هيك** — 'and it had already aborted once before'."
   ],
   "ex": [
    [
     "وانقذنا عدد كويس من الرهائن وتأكد وفاة ستة على الاقل لهلأ.",
     "w anqazna ʿadad kwayyis min ir-rahāʾin w taʾakkad wafāt sitte ʿala l-aʾall la-halla — Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "كانت المباراة النهائية للأول بلاكس ، اللي فاز باللقب من أسبوعين.",
     "kānat il-mubārā in-nihāʾiyye lil-All Blacks, illi fāz bil-laʾab min usbūʿēn — It was the final match for the All Blacks, who had already won the trophy two weeks ago."
    ],
    [
     "أنا بتذكره كأنه مبارح، بس بالحقيقة كان من خمستعش سنة.",
     "ana batzakkaru kaʾinnu mbāriḥ, bas bil-ḥaʾīʾa kān min khamstaʿsh sene — I remember it as if it were yesterday, but in reality it was fifteen years ago."
    ],
    [
     "ظهور التقنيات الجديدة بسمحلنا نشوف ونفحص هياكل وعمليات الدماغ ما عمرنا شفناها من قبل.",
     "ẓuhūr it-taʾniyyāt ij-jdīde bisammiḥilna nshūf w nifḥaṣ hayākil w ʿamaliyyāt id-dimāgh ma ʿumurna shufnāha min ʾabl — The rise of new technologies allows us to see and investigate brain structures and processes never seen before."
    ],
    [
     "مولدوفا جمهورية متعددة الأعراق عانت من صراع عرقي.",
     "Moldova jumhūriyye mutaʿaddidit il-aʿrāʾ ʿānat min ṣirāʿ ʿirʾi — Moldova is a multi-ethnic republic that has suffered from ethnic conflict."
    ],
    [
     "تأسست أبيا في خمسينات القرن التاسع عشر وكانت العاصمة الرسمية لساموا من سنة 1959.",
     "taʾassasat Apia fi khamsīnāt il-qarn it-tāsiʿ ʿashar w kānat il-ʿāṣime ir-rasmiyye la-Samoa min sanat 1959 — Apia was founded in the 1850s and has been the official capital of Samoa since 1959."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: Several hostages have been rescued and at least six have been confirmed dead so far.",
     [
      "وانقذنا عدد كويس من الرهائن وتأكد وفاة ستة على الاقل لهلأ"
     ]
    ],
    [
     "Say in South Levantine Arabic: It was the final match for the All Blacks, who had won the trophy two weeks ago.",
     [
      "كانت المباراة النهائية للأول بلاكس ، اللي فاز باللقب من أسبوعين",
      "كانت المباراة النهائية للأول بلاكس، اللي فاز باللقب من أسبوعين"
     ]
    ],
    [
     "Say in South Levantine Arabic: I remember it as if it were yesterday, but in reality it was fifteen years ago.",
     [
      "أنا بتذكره كأنه مبارح، بس بالحقيقة كان من خمستعش سنة"
     ]
    ],
    [
     "Say in South Levantine Arabic: Moldova is a multi-ethnic republic that has suffered from ethnic conflict.",
     [
      "مولدوفا جمهورية متعددة الأعراق عانت من صراع عرقي"
     ]
    ],
    [
     "Say in South Levantine Arabic: Apia was founded in the 1850s and has been the official capital of Samoa since 1959.",
     [
      "تأسست أبيا في خمسينات القرن التاسع عشر وكانت العاصمة الرسمية لساموا من سنة 1959"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Catching up",
   "lines": [
    [
     "A",
     "شو صار مع الرهائن؟",
     "shū ṣār maʿ ir-rahāʾin? — What has happened with the hostages?"
    ],
    [
     "B",
     "وانقذنا عدد كويس من الرهائن وتأكد وفاة ستة على الاقل لهلأ.",
     "w anqazna ʿadad kwayyis min ir-rahāʾin w taʾakkad wafāt sitte ʿala l-aʾall la-halla — Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "A",
     "مين فاز باللقب؟",
     "mīn fāz bil-laʾab? — Who won the title?"
    ],
    [
     "B",
     "كانت المباراة النهائية للأول بلاكس ، اللي فاز باللقب من أسبوعين.",
     "kānat il-mubārā in-nihāʾiyye lil-All Blacks, illi fāz bil-laʾab min usbūʿēn — It was the final match for the All Blacks, who had already won the trophy two weeks ago."
    ],
    [
     "A",
     "شو بسمحلنا ظهور التقنيات الجديدة؟",
     "shū bisammiḥilna ẓuhūr it-taʾniyyāt ij-jdīde? — What does the rise of new technologies allow us to do?"
    ],
    [
     "B",
     "ظهور التقنيات الجديدة بسمحلنا نشوف ونفحص هياكل وعمليات الدماغ ما عمرنا شفناها من قبل.",
     "ẓuhūr it-taʾniyyāt ij-jdīde bisammiḥilna nshūf w nifḥaṣ hayākil w ʿamaliyyāt id-dimāgh ma ʿumurna shufnāha min ʾabl — The rise of new technologies allows us to see and investigate brain structures and processes never seen before."
    ]
   ],
   "qs": [
    {
     "q": "How many hostages have been confirmed dead so far?",
     "a": [
      "At least six",
      "six"
     ]
    },
    {
     "q": "When did the All Blacks win the trophy?",
     "a": [
      "Two weeks ago",
      "two weeks before the final match"
     ]
    },
    {
     "q": "What can new technologies let us see?",
     "a": [
      "Brain structures and processes never seen before",
      "brain structures and processes"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news round-up (80–150 words) of results so far: what has been confirmed up to now, what a place or country has been through, since when something has been the case, and something that has never been seen before.",
   "sub": "A good answer uses لهلأ for a running total, the plain past for 'has happened', من + a year for 'since', and ما عمرنا … من قبل for 'never before'.",
   "use": [
    "لهلأ",
    "ما عمرنا",
    "عانت"
   ],
   "model": [
    "وانقذنا عدد كويس من الرهائن وتأكد وفاة ستة على الاقل لهلأ. مولدوفا جمهورية متعددة الأعراق عانت من صراع عرقي. تأسست أبيا في خمسينات القرن التاسع عشر وكانت العاصمة الرسمية لساموا من سنة 1959. ظهور التقنيات الجديدة بسمحلنا نشوف ونفحص هياكل وعمليات الدماغ ما عمرنا شفناها من قبل.",
    "The model moves from a running total (لهلأ) to past experience (عانت), a 'since' phrase (من سنة 1959) and a 'never before' clause (ما عمرنا شفناها من قبل)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "انعمل وتم: passive and impersonal statements",
  "goal": "Describe what was done without naming who did it, using ان- verbs, تم + verbal noun, participles and impersonal 'they'.",
  "can": [
   "I can use ان- passives such as انحكم, انعمل and انرفض.",
   "I can recognise and use formal تم + verbal noun (تم العثور على…).",
   "I can describe a resulting state with مكتوبة or معروفة and use impersonal 'they'."
  ],
  "words": [
   [
    "انعمل",
    "was made, was set up",
    "v",
    "inʿamal"
   ],
   [
    "انحكم",
    "was convicted, was sentenced",
    "v",
    "inḥakam"
   ],
   [
    "انرفض",
    "was refused, was denied",
    "v",
    "inrafaḍ"
   ],
   [
    "انبنى",
    "was built",
    "v",
    "inbana"
   ],
   [
    "تم",
    "was done (formal passive helper)",
    "v",
    "tamm"
   ],
   [
    "العثور",
    "finding, the discovery",
    "n",
    "il-ʿusūr"
   ],
   [
    "مكتوبة",
    "written",
    "adj",
    "maktūbe"
   ],
   [
    "معروفة",
    "known",
    "adj",
    "maʿrūfe"
   ],
   [
    "متوقعين",
    "(they) expect; it is expected",
    "adj",
    "mitwaʾʾʿīn"
   ],
   [
    "استفسار",
    "inquiry",
    "n",
    "istifsār"
   ],
   [
    "الحطام",
    "the wreck, the wreckage",
    "n",
    "il-ḥuṭām"
   ],
   [
    "حرام",
    "forbidden",
    "adj",
    "ḥarām"
   ],
   [
    "بالدم",
    "in blood",
    "n",
    "bid-damm"
   ]
  ],
  "grammar": {
   "title": "Passive and impersonal: ان-, تم and participles",
   "summary": "Make a passive with ان-: استفسار كان انعمل للتحقيق (istifsār kān inʿamal lit-taḥʾīʾ) — An inquiry was established to investigate.",
   "body": [
    "A common passive puts **ان-** in front of a past verb: **انحكم** (was convicted), **انعمل** (was made, set up), **انرفض** (was refused), **انبنى** (was built). Examples: **و انحكم بليك بمحاولة إفساد مسار العدالة** — 'Blake was also convicted of attempting to pervert the course of justice'; **استفسار كان انعمل للتحقيق** — 'an inquiry was established to investigate'; **بس عرضه انرفض** — 'but his offer was denied'.",
    "In formal reports you also meet **تم** + a verbal noun, as in Standard Arabic: **تم العثور على الحطام** — 'the wreck was found'; **تم تصميم هي الطلبات** — 'these requirements are designed'. The negative is **ما تم**: **ما تم الإبلاغ عن أي أضرار** — 'no damage has been reported'.",
    "A participle describes the resulting state: **قوانين السلامة مكتوبة بالدم** — 'safety regulations are written in blood'; **الجداريات أو الخربشة اللي مش مرغوبة معروفة باسم الجرافيتي** — 'unwanted murals or scribble is known as graffiti'. A plain adjective can do the same job: **لحم الخنزير حرام بالإسلام** — 'pork is forbidden in Islam'.",
    "Often no passive form is used at all: an impersonal 'they' does the work. **معظم أجهزة التلفزيون بيعملوها بطريقة ترضي عامة الناس** is literally 'they make most televisions in a way that pleases the general public', i.e. 'most televisions are made…'; **متوقعين انه يترشح للرئاسة في 2016** is 'they expect him to run', i.e. 'he is speculated to make a run for president in 2016'."
   ],
   "ex": [
    [
     "قوانين السلامة مكتوبة بالدم.",
     "ʾawānīn is-salāme maktūbe bid-damm — Safety regulations are written in blood."
    ],
    [
     "استفسار كان انعمل للتحقيق.",
     "istifsār kān inʿamal lit-taḥʾīʾ — An inquiry was established to investigate."
    ],
    [
     "و انحكم بليك بمحاولة إفساد مسار العدالة.",
     "w inḥakam Blake b-muḥāwalit ifsād masār il-ʿadāle — Blake was also convicted of attempting to pervert the course of justice."
    ],
    [
     "بعد رسم خرائط لقاع البحر ، تم العثور على الحطام باستخدام ROV.",
     "baʿd rasm kharāʾiṭ la-ʾāʿ il-baḥr, tamm il-ʿusūr ʿala l-ḥuṭām b-istikhdām ROV — Following seabed mapping the wreck was found using an ROV."
    ],
    [
     "الجداريات أو الخربشة اللي مش مرغوبة معروفة باسم الجرافيتي.",
     "ij-jidāriyyāt aw il-kharbasha illi mish marghūbe maʿrūfe b-ism il-grāfīti — Unwanted murals or scribble is known as graffiti."
    ],
    [
     "متوقعين انه يترشح للرئاسة في 2016.",
     "mitwaʾʾʿīn innu yitrashshaḥ lir-riʾāse fi 2016 — He is speculated to make a run for president in 2016."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: Safety regulations are written in blood.",
     [
      "قوانين السلامة مكتوبة بالدم",
      "تعليمات السلامة مكتوبة بالدم"
     ]
    ],
    [
     "Say in South Levantine Arabic: An inquiry was established to investigate.",
     [
      "استفسار كان انعمل للتحقيق"
     ]
    ],
    [
     "Say in South Levantine Arabic: Blake was also convicted of attempting to pervert the course of justice.",
     [
      "و انحكم بليك بمحاولة إفساد مسار العدالة",
      "وانحكم بليك بمحاولة إفساد مسار العدالة"
     ]
    ],
    [
     "Say in South Levantine Arabic: Pork is forbidden in Islam.",
     [
      "لحم الخنزير حرام بالإسلام"
     ]
    ],
    [
     "Say in South Levantine Arabic: Unwanted murals or scribble is known as graffiti.",
     [
      "الجداريات أو الخربشة اللي مش مرغوبة معروفة باسم الجرافيتي"
     ]
    ],
    [
     "Say in South Levantine Arabic: Most televisions are made in a way to please the general public.",
     [
      "معظم أجهزة التلفزيون بيعملوها بطريقة ترضي عامة الناس"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What was done",
   "lines": [
    [
     "A",
     "شو صار مع بليك؟",
     "shū ṣār maʿ Blake? — What happened with Blake?"
    ],
    [
     "B",
     "و انحكم بليك بمحاولة إفساد مسار العدالة.",
     "w inḥakam Blake b-muḥāwalit ifsād masār il-ʿadāle — Blake was also convicted of attempting to pervert the course of justice."
    ],
    [
     "A",
     "انعمل استفسار؟",
     "inʿamal istifsār? — Was an inquiry set up?"
    ],
    [
     "B",
     "استفسار كان انعمل للتحقيق.",
     "istifsār kān inʿamal lit-taḥʾīʾ — An inquiry was established to investigate."
    ],
    [
     "A",
     "كيف تم العثور على الحطام؟",
     "kīf tamm il-ʿusūr ʿala l-ḥuṭām? — How was the wreck found?"
    ],
    [
     "B",
     "بعد رسم خرائط لقاع البحر ، تم العثور على الحطام باستخدام ROV.",
     "baʿd rasm kharāʾiṭ la-ʾāʿ il-baḥr, tamm il-ʿusūr ʿala l-ḥuṭām b-istikhdām ROV — Following seabed mapping the wreck was found using an ROV."
    ],
    [
     "A",
     "ليش قوانين السلامة مهمة؟",
     "lēsh ʾawānīn is-salāme muhimme? — Why are safety regulations important?"
    ],
    [
     "B",
     "قوانين السلامة مكتوبة بالدم.",
     "ʾawānīn is-salāme maktūbe bid-damm — Safety regulations are written in blood."
    ]
   ],
   "qs": [
    {
     "q": "What was Blake convicted of?",
     "a": [
      "Attempting to pervert the course of justice",
      "perverting the course of justice"
     ]
    },
    {
     "q": "How was the wreck found?",
     "a": [
      "Using an ROV after seabed mapping",
      "with an ROV"
     ]
    },
    {
     "q": "Why are safety regulations important, according to B?",
     "a": [
      "They are written in blood",
      "because they are written in blood"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short incident report (80–150 words) in which you never name who did the actions: say what was set up, what was found, what someone was convicted of, and what the rules say.",
   "sub": "A good answer uses at least one ان- passive (انعمل, انحكم), one formal تم + verbal noun, and one participle such as مكتوبة.",
   "use": [
    "انعمل",
    "تم",
    "مكتوبة"
   ],
   "model": [
    "استفسار كان انعمل للتحقيق. بعد رسم خرائط لقاع البحر ، تم العثور على الحطام باستخدام ROV. و انحكم بليك بمحاولة إفساد مسار العدالة. قوانين السلامة مكتوبة بالدم.",
    "The model keeps the agent out of every sentence by mixing ان- passives, تم + verbal noun and a participle."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ومع هيك: concession and contrast",
  "goal": "Concede a point and then contrast it, using ومع هيك, بالرغم من … إلا إنو and لسا.",
  "can": [
   "I can open a contrasting sentence with ومع هيك (however, even so).",
   "I can concede with بالرغم من and answer with إلا إنو.",
   "I can say 'still' with لسا, لسه and لسّاتي."
  ],
  "words": [
   [
    "ومع هيك",
    "however, even so, still",
    "phrase",
    "w maʿ hēk"
   ],
   [
    "بالرغم من",
    "despite, although",
    "prep",
    "bir-raghm min"
   ],
   [
    "إلا إنو",
    "yet, all the same (answering بالرغم من)",
    "conj",
    "illa innu"
   ],
   [
    "لسا",
    "still",
    "adv",
    "lissa"
   ],
   [
    "لسّاتي",
    "I'm still",
    "adv",
    "lissāti"
   ],
   [
    "صامد",
    "standing, surviving",
    "adj",
    "ṣāmid"
   ],
   [
    "الوحيد",
    "the only one",
    "adj",
    "il-waḥīd"
   ],
   [
    "مستعمرات",
    "colonies",
    "n",
    "mustaʿmarāt"
   ],
   [
    "السايق",
    "the driver",
    "n",
    "is-sāyiʾ"
   ],
   [
    "بجروح",
    "with injuries",
    "n",
    "bi-jrūḥ"
   ],
   [
    "خطيرة",
    "serious, dangerous",
    "adj",
    "khaṭīra"
   ],
   [
    "دير بالك",
    "watch out, be careful",
    "phrase",
    "dīr bālak"
   ],
   [
    "مزعجة",
    "annoying, irritating",
    "adj",
    "muzʿije"
   ],
   [
    "صالحة",
    "fit, safe (for use)",
    "adj",
    "ṣālḥa"
   ]
  ],
  "grammar": {
   "title": "Concession and contrast: ومع هيك, بالرغم من, لسا",
   "summary": "Concede and contrast with ومع هيك: مع هيك السايق انصاب بجروح خطيرة براسه (maʿ hēk is-sāyiʾ inṣāb bi-jrūḥ khaṭīra b-rāsu) — However, the driver sustained serious injuries to the head.",
   "body": [
    "**ومع هيك** (or **مع هيك**) at the start of a sentence means 'however, even so, still': it accepts the previous point and adds something that runs against it. **مع هيك السايق انصاب بجروح خطيرة براسه** — 'however, the driver sustained serious injuries to the head'; **ومع هيك ، اطلب المشورة من السلطات** — 'still, take advice from the authorities'.",
    "**بالرغم من** (despite, although) introduces the conceded fact, and the main clause often answers with **إلا إنو** ('yet, all the same'): **بالرغم من انو حجمها اصغر ، إلا إنو بيذكر بعض الزائرين الكبار بالعمر في هاواي قبل ما تصير دولة** — 'though smaller, it reminds some elderly visitors of Hawaii before statehood'. **إلا أنهم** can also turn a sentence on its own: **دمرها البرتغاليون وأعادوا بنائها تحت اسم كازا برانكا ، إلا أنهم تركوها بعد زلزال عام 1755** — '…only to abandon it after an earthquake in 1755'.",
    "**لسا** (also spelled **لسه**) means 'still': **إسبانيا لسا عندها مستعمرات بأفريقيا** — 'Spain still has colonies in Africa'; **اللي لسه صامد حتى اليوم** — 'that is still standing today'. It can take a pronoun ending, as in **لسّاتي** (I'm still): **ومع هيك، لِسّاتي عندي بارانويا** — 'even so, I'm still paranoid'.",
    "Inside a single sentence, **بس** after a conceded point gives the contrast, as in the reading below: **مزعجة بشكل واضح بس مش خطيرة كتير** — 'distinctly annoying but not really dangerous'; **مع أنها مابتنقل أي أمراض ،بس ممكن تكون مزعجة** — 'although they do not transmit any diseases, they can be irritating'."
   ],
   "ex": [
    [
     "مع هيك السايق انصاب بجروح خطيرة براسه.",
     "maʿ hēk is-sāyiʾ inṣāb bi-jrūḥ khaṭīra b-rāsu — However, the driver sustained serious injuries to the head."
    ],
    [
     "إسبانيا لسا عندها مستعمرات بأفريقيا.",
     "Isbānya lissa ʿindha mustaʿmarāt b-Afrīqya — Spain still has colonies in Africa."
    ],
    [
     "ومع هيك، لِسّاتي عندي بارانويا.",
     "w maʿ hēk, lissāti ʿindi bāranōya — Even so, I'm still paranoid."
    ],
    [
     "الهرم الأكبر في الجيزة هو الوحيد من العجائب السبعة اللي لسه صامد حتى اليوم.",
     "il-haram il-akbar fil-Jīze huwwe il-waḥīd min il-ʿajāʾib is-sabʿa illi lissa ṣāmid ḥatta l-yōm — The Great Pyramid at Giza is the only one of the seven wonders that is still standing today."
    ],
    [
     "بالرغم من انو حجمها اصغر ، إلا إنو بيذكر بعض الزائرين الكبار بالعمر في هاواي قبل ما تصير دولة بدون كل الفنادق السياحية الكبيرة وغيرها من التطورات.",
     "bir-raghm min innu ḥajmha aṣghar, illa innu bizakkir baʿḍ iz-zāʾirīn il-kbār bil-ʿumr b-Hawaii ʾabl ma tṣīr dawle bidūn kull il-fanādiq is-siyāḥiyye il-kbīre w ghērha min it-taṭawwurāt — Though smaller, it reminds some elderly visitors of Hawaii before statehood without all the large tourist hotels and other development."
    ],
    [
     "دمرها البرتغاليون وأعادوا بنائها تحت اسم كازا برانكا ، إلا أنهم تركوها بعد زلزال عام 1755.",
     "dammarha il-burtughāliyyūn w aʿādu bināʾha taḥt ism Casa Branca, illa annahum tarakūha baʿd zilzāl ʿām 1755 — The Portuguese destroyed it and rebuilt it under the name Casa Branca, only to abandon it after an earthquake in 1755."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: However, the driver sustained serious injuries to the head.",
     [
      "مع هيك السايق انصاب بجروح خطيرة براسه",
      "ومع هيك السايق انصاب بجروح خطيرة براسه"
     ]
    ],
    [
     "Say in South Levantine Arabic: Spain still has colonies in Africa.",
     [
      "إسبانيا لسا عندها مستعمرات بأفريقيا"
     ]
    ],
    [
     "Say in South Levantine Arabic (one word for 'I'm still', no connector): I'm still paranoid.",
     [
      "لسّاتي عندي بارانويا"
     ]
    ],
    [
     "Say in South Levantine Arabic: The Great Pyramid at Giza is the only one of the seven wonders that is still standing today.",
     [
      "الهرم الأكبر في الجيزة هو الوحيد من العجائب السبعة اللي لسه صامد حتى اليوم"
     ]
    ],
    [
     "Say in South Levantine Arabic: Still, take advice from authorities, obey all signs, and pay close attention to safety warnings.",
     [
      "ومع هيك ، اطلب المشورة من السلطات ، والتزم بكل الإشارات ، وانتبه منيح لتحذيرات السلامة",
      "ومع هيك، اطلب المشورة من السلطات، والتزم بكل الإشارات، وانتبه منيح لتحذيرات السلامة"
     ]
    ],
    [
     "Say in South Levantine Arabic: The Portuguese destroyed it and rebuilt it under the name Casa Branca, only to abandon it after an earthquake in 1755.",
     [
      "دمرها البرتغاليون وأعادوا بنائها تحت اسم كازا برانكا ، إلا أنهم تركوها بعد زلزال عام 1755"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Travel nerves",
   "lines": [
    [
     "A",
     "إسبانيا لسا عندها مستعمرات بأفريقيا؟",
     "Isbānya lissa ʿindha mustaʿmarāt b-Afrīqya? — Does Spain still have colonies in Africa?"
    ],
    [
     "B",
     "آه، إسبانيا لسا عندها مستعمرات بأفريقيا.",
     "āh, Isbānya lissa ʿindha mustaʿmarāt b-Afrīqya — Yes, Spain still has colonies in Africa."
    ],
    [
     "A",
     "شو لسه صامد من العجائب السبعة؟",
     "shū lissa ṣāmid min il-ʿajāʾib is-sabʿa? — What is still standing of the seven wonders?"
    ],
    [
     "B",
     "الهرم الأكبر في الجيزة هو الوحيد من العجائب السبعة اللي لسه صامد حتى اليوم.",
     "il-haram il-akbar fil-Jīze huwwe il-waḥīd min il-ʿajāʾib is-sabʿa illi lissa ṣāmid ḥatta l-yōm — The Great Pyramid at Giza is the only one of the seven wonders that is still standing today."
    ],
    [
     "A",
     "ومع هيك، لِسّاتي عندي بارانويا.",
     "w maʿ hēk, lissāti ʿindi bāranōya — Even so, I'm still paranoid."
    ],
    [
     "B",
     "ومع هيك ، اطلب المشورة من السلطات ، والتزم بكل الإشارات ، وانتبه منيح لتحذيرات السلامة.",
     "w maʿ hēk, uṭlub il-mashūra min is-sulṭāt, w iltazim b-kull il-ishārāt, w intabih mnīḥ la-taḥzīrāt is-salāme — Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ]
   ],
   "qs": [
    {
     "q": "Where does Spain still have colonies?",
     "a": [
      "In Africa",
      "Africa"
     ]
    },
    {
     "q": "Which of the seven wonders is still standing?",
     "a": [
      "The Great Pyramid at Giza",
      "the Great Pyramid"
     ]
    },
    {
     "q": "What does B advise?",
     "a": [
      "Take advice from the authorities, obey the signs and heed safety warnings",
      "follow the authorities and safety warnings"
     ]
    }
   ]
  },
  "text": {
   "title": "Annoying, but not dangerous",
   "kind": "Article",
   "paras": [
    [
     "خلال فصل الصيف ، دير بالك كمان من الناموس الاسكندنافي. مع أنها مابتنقل أي أمراض ،بس ممكن تكون مزعجة.",
     "khilāl faṣl iṣ-ṣēf, dīr bālak kamān min in-nāmūs il-iskandināvi. maʿ annha ma btinʾul ayy amrāḍ, bas mumkin tkūn muzʿije — During the summer, also watch out for the Nordic mosquitoes. Although they do not transmit any diseases, they can be irritating."
    ],
    [
     "نفس الإشي مع مشاكل الجهاز التنفسي في المناخات الباردة ، فالمشاكل المعوية في المناخات الحارة منتشرة وفي أغلب الحالات بتكون مزعجة بشكل واضح بس مش خطيرة كتير.",
     "nafs il-ishi maʿ mashākil ij-jihāz it-tanaffusi fil-manākhāt il-bārde, fa-l-mashākil il-miʿawiyye fil-manākhāt il-ḥārre muntashire w fi aghlab il-ḥālāt btkūn muzʿije b-shakl wāḍiḥ bas mish khaṭīra ktīr — As with respiratory problems in colder climates, intestinal problems in hot climates are fairly common and in most cases are distinctly annoying but not really dangerous."
    ],
    [
     "مية الحنفية المحليّة صالحة تماماً للشرب، بس قزايز الميه سهل تلاقيها إذا كنت خايف.",
     "mayyit il-ḥanafiyye il-maḥalliyye ṣālḥa tamāman lish-shurb, bas ʾazāyiz il-mayye sahl tlāʾīha iza kunt khāyif — The local tap water is perfectly safe to drink, but bottled water is easy to find if you are fearful."
    ]
   ],
   "qs": [
    {
     "q": "Do Nordic mosquitoes transmit diseases?",
     "a": [
      "No",
      "no, but they can be irritating"
     ]
    },
    {
     "q": "Are intestinal problems in hot climates usually dangerous?",
     "a": [
      "No, they are annoying but not really dangerous",
      "not really dangerous"
     ]
    },
    {
     "q": "Is the local tap water safe to drink?",
     "a": [
      "Yes",
      "yes, perfectly safe"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ممكن وعلى الأرجح: hedging and degrees of certainty",
  "goal": "Grade how certain a claim is, from أكيد through على الأرجح and محتمل to ممكن and يمكن, and distance yourself from claims.",
  "can": [
   "I can state a firm conclusion with أكيد and a probable one with على الأرجح or محتمل.",
   "I can soften a claim with ممكن + verb and يمكن.",
   "I can mark a claim as someone else's with ادعى أنه and الادعاء."
  ],
  "words": [
   [
    "أكيد",
    "certainly",
    "adv",
    "akīd"
   ],
   [
    "على الأرجح",
    "most likely",
    "phrase",
    "ʿala l-arjaḥ"
   ],
   [
    "من المحتمل",
    "it is likely",
    "phrase",
    "min il-muḥtamal"
   ],
   [
    "محتمل",
    "likely, probable",
    "adj",
    "muḥtamal"
   ],
   [
    "يمكن",
    "perhaps, maybe",
    "adv",
    "yimkin"
   ],
   [
    "ممكن",
    "may, could, possibly",
    "adv",
    "mumkin"
   ],
   [
    "ادعى",
    "claimed, alleged",
    "v",
    "iddaʿa"
   ],
   [
    "الادعاء",
    "the claim",
    "n",
    "il-iddiʿāʾ"
   ],
   [
    "منطقي",
    "logical, sensible",
    "adj",
    "manṭiʾi"
   ],
   [
    "عدل",
    "fair, just",
    "adj",
    "ʿadl"
   ],
   [
    "متعود",
    "used to, accustomed",
    "adj",
    "mitʿawwid"
   ],
   [
    "النظرية",
    "the theory",
    "n",
    "in-naẓariyye"
   ],
   [
    "بتعارض",
    "contradicts",
    "v",
    "bitʿāriḍ"
   ],
   [
    "كهوف",
    "caves",
    "n",
    "kuhūf"
   ]
  ],
  "grammar": {
   "title": "Hedging and degrees of certainty: أكيد, على الأرجح, ممكن",
   "summary": "Soften a claim with ممكن + verb: ممكن تكون متعود سواقة سيارتك (mumkin tkūn mitʿawwid swāʾit sayyārtak) — You are probably already familiar with driving your car.",
   "body": [
    "Mark how sure you are with a small set of words, from strongest to weakest. **أكيد** (certainly) states a firm conclusion: **هالشي مش منطقي بالنسبة إلي ؛ أكيد هاد مش عدل** — 'that didn't make sense to me; it certainly wasn't fair'.",
    "**على الأرجح** (most likely) and **من المحتمل** / **محتمل** (likely, probably) weigh the evidence: **إن انتشار المرض كان على الأرجح بسبب قوات حفظ السلام** — 'the outbreak was likely caused by the peacekeepers'; **عم تورجينا أنها من المحتمل أنها كهوف** — 'show that they are likely caves'; **ومحتمل انك تلاقي كتير من الأنواع في منطقتك** — 'and you can probably find many types in your home region'.",
    "**ممكن** + verb (may, could, probably) softens a claim without withdrawing it: **ممكن تكون رحلات السفاري هيه أكبر عامل جذب سياحي بإفريقيا** — 'safaris are perhaps the greatest tourism draw in Africa'; **ممكن تكون متعود سواقة سيارتك** — 'you are probably already familiar with driving your car'. **يمكن** at the head of a sentence means 'perhaps': **يمكن يكون أكثر أنواع السياحة منتشرة هو اللي معظم الناس بحبوه بالسفر** — 'perhaps the most common type of tourism is what most people associate with traveling'.",
    "To keep your distance from a claim, present it as a claim: **ادعى أنه الزلمة ساق سيارة بثلث دواليب ملغمة بمتفجرات** — 'the man allegedly drove a three-wheeled vehicle armed with explosives'; **بتعارض هاي النظرية الادعاء بأنو القمر ما فيو أي نشاط جيولوجي** — 'this theory contradicts the claim that the moon is completely devoid of geologic activity'. Attributing a view to the people who hold it also hedges: **كثير من علماء الأحافير اليوم بيحكو أنه…** — 'many paleontologists today believe that…'."
   ],
   "ex": [
    [
     "هالشي مش منطقي بالنسبة إلي ؛ أكيد هاد مش عدل.",
     "hash-shi mish manṭiʾi bin-nisbe ili; akīd hād mish ʿadl — That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "وقالت دانييل لانتاني ، خبيرة الأمم المتحدة في هذا المرض ، إن انتشار المرض كان على الأرجح بسبب قوات حفظ السلام.",
     "w ʾālat Danielle Lantagne, khabīrit il-umam il-muttaḥide fi hāza il-maraḍ, inn intishār il-maraḍ kān ʿala l-arjaḥ bi-sabab ʾuwwāt ḥifẓ is-salām — Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "ممكن تكون رحلات السفاري هيه أكبر عامل جذب سياحي بإفريقيا والأهم بالنسبة لكثير من الزوار.",
     "mumkin tkūn riḥlāt is-safāri hiyye akbar ʿāmil jazb siyāḥi b-Ifrīqya wil-ahamm bin-nisbe la-kthīr min iz-zuwwār — Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors."
    ],
    [
     "يمكن يكون أكثر أنواع السياحة منتشرة هو اللي معظم الناس بحبوه بالسفر: السياحة الترفيهية.",
     "yimkin ykūn aktar anwāʿ is-siyāḥa muntashira huwwe illi muʿẓam in-nās biḥibbūh bis-safar: is-siyāḥa it-tarfīhiyye — Perhaps the most common type of tourism is what most people associate with traveling: recreation tourism."
    ],
    [
     "القهوة هيه وحدة من أكتر الأصناف تداول في العالم ، ومحتمل انك تلاقي كتير من الأنواع في منطقتك.",
     "il-ʾahwe hiyye waḥde min aktar il-aṣnāf tadāwul fil-ʿālam, w muḥtamal innak tlāʾi ktīr min il-anwāʿ fi manṭiʾtak — Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "بتعارض هاي النظرية الادعاء بأنو القمر ما فيو أي نشاط جيولوجي.",
     "bitʿāriḍ hāy in-naẓariyye il-iddiʿāʾ b-innu il-ʾamar ma fīh ayy nashāṭ jiyōlōji — This theory contradicts the claim that the moon is completely devoid of geologic activity."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations.",
     [
      "بعكس السيارات الكبيرة ، ممكن تكون متعود سواقة سيارتك وبتعرف حدودها",
      "بعكس السيارات الكبيرة، ممكن تكون متعود سواقة سيارتك وبتعرف حدودها"
     ]
    ],
    [
     "Say in South Levantine Arabic: That didn't seem to make sense to me; it certainly wasn't fair.",
     [
      "هالشي مش منطقي بالنسبة إلي ؛ أكيد هاد مش عدل",
      "هالشي مش منطقي بالنسبة إلي؛ أكيد هاد مش عدل"
     ]
    ],
    [
     "Say in South Levantine Arabic: Coffee is one of the world's most traded commodities, and you can probably find many types in your home region.",
     [
      "القهوة هيه وحدة من أكتر الأصناف تداول في العالم ، ومحتمل انك تلاقي كتير من الأنواع في منطقتك"
     ]
    ],
    [
     "Say in South Levantine Arabic: Perhaps the most common type of tourism is what most people associate with traveling: recreation tourism.",
     [
      "يمكن يكون أكثر أنواع السياحة منتشرة هو اللي معظم الناس بحبوه بالسفر: السياحة الترفيهية"
     ]
    ],
    [
     "Say in South Levantine Arabic: This theory contradicts the claim that the moon is completely devoid of geologic activity.",
     [
      "بتعارض هاي النظرية الادعاء بأنو القمر ما فيو أي نشاط جيولوجي"
     ]
    ],
    [
     "Say in South Levantine Arabic: Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors.",
     [
      "ممكن تكون رحلات السفاري هيه أكبر عامل جذب سياحي بإفريقيا والأهم بالنسبة لكثير من الزوار"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planning a trip, carefully",
   "lines": [
    [
     "A",
     "شو أكبر عامل جذب سياحي بإفريقيا؟",
     "shū akbar ʿāmil jazb siyāḥi b-Ifrīqya? — What is the greatest tourism draw in Africa?"
    ],
    [
     "B",
     "ممكن تكون رحلات السفاري هيه أكبر عامل جذب سياحي بإفريقيا والأهم بالنسبة لكثير من الزوار.",
     "mumkin tkūn riḥlāt is-safāri hiyye akbar ʿāmil jazb siyāḥi b-Ifrīqya wil-ahamm bin-nisbe la-kthīr min iz-zuwwār — Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors."
    ],
    [
     "A",
     "شو أكثر أنواع السياحة منتشرة؟",
     "shū aktar anwāʿ is-siyāḥa muntashira? — What is the most common type of tourism?"
    ],
    [
     "B",
     "يمكن يكون أكثر أنواع السياحة منتشرة هو اللي معظم الناس بحبوه بالسفر: السياحة الترفيهية.",
     "yimkin ykūn aktar anwāʿ is-siyāḥa muntashira huwwe illi muʿẓam in-nās biḥibbūh bis-safar: is-siyāḥa it-tarfīhiyye — Perhaps the most common type of tourism is what most people associate with traveling: recreation tourism."
    ],
    [
     "A",
     "شو عن القهوة؟",
     "shū ʿan il-ʾahwe? — What about coffee?"
    ],
    [
     "B",
     "القهوة هيه وحدة من أكتر الأصناف تداول في العالم ، ومحتمل انك تلاقي كتير من الأنواع في منطقتك.",
     "il-ʾahwe hiyye waḥde min aktar il-aṣnāf tadāwul fil-ʿālam, w muḥtamal innak tlāʾi ktīr min il-anwāʿ fi manṭiʾtak — Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ]
   ],
   "qs": [
    {
     "q": "How sure is B that safaris are Africa's greatest tourism draw?",
     "a": [
      "Not certain: 'perhaps' (ممكن)",
      "B says perhaps"
     ]
    },
    {
     "q": "What type of tourism does B suggest is the most common?",
     "a": [
      "Recreation tourism",
      "recreational tourism"
     ]
    },
    {
     "q": "What does B say you can probably find in your home region?",
     "a": [
      "Many types of coffee",
      "many kinds of coffee"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion paragraph (80–150 words) about travel in which you grade your certainty: state what is only possible, what is perhaps true, what is probable and what you are certain of.",
   "sub": "A good answer moves through at least three degrees of certainty (ممكن, يمكن, محتمل, أكيد) and keeps each hedge attached to a specific claim.",
   "use": [
    "ممكن",
    "يمكن",
    "أكيد"
   ],
   "model": [
    "ممكن تكون رحلات السفاري هيه أكبر عامل جذب سياحي بإفريقيا والأهم بالنسبة لكثير من الزوار. يمكن يكون أكثر أنواع السياحة منتشرة هو اللي معظم الناس بحبوه بالسفر: السياحة الترفيهية. القهوة هيه وحدة من أكتر الأصناف تداول في العالم ، ومحتمل انك تلاقي كتير من الأنواع في منطقتك. هالشي مش منطقي بالنسبة إلي ؛ أكيد هاد مش عدل.",
    "The model grades its claims from 'perhaps' (ممكن, يمكن) through 'probably' (محتمل) to a firm verdict (أكيد)."
   ]
  }
 },
 {
  "level": "C1",
  "title": "حوالي وأكتر من: describing data and trends",
  "goal": "Describe figures, thresholds, percentages and changes precisely, using حوالي, أكتر من, مش أقل من, نما and انخفض.",
  "can": [
   "I can approximate with حوالي and تقريبًا and set thresholds with أكتر من and مش أقل من.",
   "I can describe a rise or fall with نما, انخفض … بشكل كبير and متوقع أنو يرتفع.",
   "I can rank with أصغر and أقل and give shares with بالمية."
  ],
  "words": [
   [
    "حوالي",
    "about, around",
    "adv",
    "ḥawāli"
   ],
   [
    "تقريبًا",
    "approximately, roughly",
    "adv",
    "taʾrīban"
   ],
   [
    "أكتر من",
    "more than",
    "phrase",
    "aktar min"
   ],
   [
    "مش أقل من",
    "no fewer than, at least",
    "phrase",
    "mish aʾall min"
   ],
   [
    "نما",
    "grew",
    "v",
    "nama"
   ],
   [
    "انخفض",
    "fell, decreased",
    "v",
    "inkhafaḍ"
   ],
   [
    "بشكل كبير",
    "significantly, greatly",
    "phrase",
    "b-shakl kbīr"
   ],
   [
    "يرتفع",
    "to rise",
    "v",
    "yirtifiʿ"
   ],
   [
    "عدد سكان",
    "population (number of inhabitants)",
    "n",
    "ʿadad sukkān"
   ],
   [
    "أصغر",
    "smallest, smaller",
    "adj",
    "aṣghar"
   ],
   [
    "بالمية",
    "percent",
    "n",
    "bil-miyye"
   ],
   [
    "المتوفين",
    "the dead",
    "n",
    "il-mitwaffīn"
   ],
   [
    "طول",
    "length",
    "n",
    "ṭūl"
   ],
   [
    "عرضها",
    "its width",
    "n",
    "ʿarḍha"
   ]
  ],
  "grammar": {
   "title": "Describing data and trends: حوالي, أكتر من, نما, انخفض",
   "summary": "Round a figure with حوالي: عدد سكان مدينة الفاتيكان حوالي 800 (ʿadad sukkān madīnit il-Vatikān ḥawāli 800) — Vatican City's population is around 800.",
   "body": [
    "Round a figure with **حوالي** (about) before the number or **تقريبًا** (roughly) after the description: **عدد سكان مدينة الفاتيكان حوالي 800** — 'Vatican City's population is around 800'; **مع شكل مستطيل تقريبًا** — 'with a roughly rectangular shape'.",
    "Set a threshold with **أكتر من** (more than) and **مش أقل من** (no fewer than): **طول الأراضي التركية أكتر من 1600 كيلومتر** — 'the territory of Turkey is more than 1,600 kilometres long'; **عدد المتوفين مش أقل من 15** — 'the death toll is at least 15'. For a share, say **بالمية** (percent) or write %: **انفرضت ضرايب على تمانين بالمية من بضاعتنا** — 'eighty percent of our goods were taxed'; **80% من دخله الأجنبي** — '80% of its foreign income'.",
    "Describe change with a verb and, where useful, its size: **نما الحجم الاقتصادي للصين 90 مرة** — 'China's economic size has grown by 90 times'; **انخفض عدد سكان تاينوس بشكل كبير** — 'the population of Tainos had been significantly reduced'. For a forecast: **وهالرقم متوقع أنو يرتفع** — 'a figure which is expected to rise'.",
    "Rank with the comparative form placed before the noun: **وهيه أصغر دولة مستقلة بالعالم وأقل عدد سكان** — 'it is the smallest independent country in the world and the country with the lowest population'. Give a total and a subset with **بما في ذلك** (including): **في بالعالم أكتر من 5000 لغة مختلفة ، بما في ذلك أكتر من عشرين لغة مع 50 مليون أو أكتر من المتحدثين**."
   ],
   "ex": [
    [
     "عدد سكان مدينة الفاتيكان حوالي 800. وهيه أصغر دولة مستقلة بالعالم وأقل عدد سكان.",
     "ʿadad sukkān madīnit il-Vatikān ḥawāli 800. w hiyye aṣghar dawle mustaʾille bil-ʿālam w aʾall ʿadad sukkān — Vatican City's population is around 800. It is the smallest independent country in the world and the country with the lowest population."
    ],
    [
     "عدد المتوفين مش أقل من 15 ، وهالرقم متوقع أنو يرتفع.",
     "ʿadad il-mitwaffīn mish aʾall min 15, w har-raqam mitwaʾʾaʿ innu yirtifiʿ — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "من هداك الوقت ، نما الحجم الاقتصادي للصين 90 مرة.",
     "min hadāk il-waʾt, nama il-ḥajm il-iqtiṣādi liṣ-Ṣīn 90 marra — Since then, China's economic size has grown by 90 times."
    ],
    [
     "بعد كم سنة من وصول المستكشفين الأوروبيين ، انخفض عدد سكان تاينوس بشكل كبير بسبب الغزاة الأسبان",
     "baʿd kam sane min wuṣūl il-mustakshifīn il-ūrubbiyyīn, inkhafaḍ ʿadad sukkān Taino b-shakl kbīr bi-sabab il-ghuzāt il-asbān — Within a few short years following the arrival of European explorers, the population of Tainos had significantly been reduced by the Spanish conquerors."
    ],
    [
     "طول الأراضي التركية أكتر من 1600 كيلومتر (1،000 ميل) وعرضها 800 كيلومتر (500 ميل) ، مع شكل مستطيل تقريبًا.",
     "ṭūl il-arāḍi it-turkiyye aktar min 1600 kīlōmitr (1,000 mīl) w ʿarḍha 800 kīlōmitr (500 mīl), maʿ shakl mustaṭīl taʾrīban — The territory of Turkey is more than 1,600 kilometres (1,000 mi) long and 800 km (500 mi) wide, with a roughly rectangular shape."
    ],
    [
     "ومع هيك ، انفرضت ضرايب على تمانين بالمية من بضاعتنا من عند التعريفات الجمركية ببلدان أمريكا الوسطى.",
     "w maʿ hēk, infaraḍat ḍarāyib ʿala tamānīn bil-miyye min biḍāʿitna min ʿind it-taʿrīfāt ij-jumrukiyye b-buldān Amrīka il-wusṭa — Yet eighty percent of our goods were taxed through tariffs in Central American countries."
    ]
   ],
   "drills": [
    [
     "Say in South Levantine Arabic: Vatican City's population is around 800.",
     [
      "عدد سكان مدينة الفاتيكان حوالي 800"
     ]
    ],
    [
     "Say in South Levantine Arabic: The death toll is at least 15, a figure which is expected to rise.",
     [
      "عدد المتوفين مش أقل من 15 ، وهالرقم متوقع أنو يرتفع",
      "عدد المتوفين مش أقل من 15، وهالرقم متوقع أنو يرتفع"
     ]
    ],
    [
     "Say in South Levantine Arabic: Since then, China's economic size has grown by 90 times.",
     [
      "من هداك الوقت ، نما الحجم الاقتصادي للصين 90 مرة",
      "من هداك الوقت، نما الحجم الاقتصادي للصين 90 مرة"
     ]
    ],
    [
     "Say in South Levantine Arabic: Within a few years of the arrival of European explorers, the population of Tainos fell significantly because of the Spanish conquerors.",
     [
      "بعد كم سنة من وصول المستكشفين الأوروبيين ، انخفض عدد سكان تاينوس بشكل كبير بسبب الغزاة الأسبان"
     ]
    ],
    [
     "Say in South Levantine Arabic: The world has over 5,000 different languages, including more than twenty with 50 million or more speakers.",
     [
      "في بالعالم أكتر من 5000 لغة مختلفة ، بما في ذلك أكتر من عشرين لغة مع 50 مليون أو أكتر من المتحدثين"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking the figures",
   "lines": [
    [
     "A",
     "قديش نما الحجم الاقتصادي للصين؟",
     "ʾaddēsh nama il-ḥajm il-iqtiṣādi liṣ-Ṣīn? — By how much has China's economic size grown?"
    ],
    [
     "B",
     "من هداك الوقت ، نما الحجم الاقتصادي للصين 90 مرة.",
     "min hadāk il-waʾt, nama il-ḥajm il-iqtiṣādi liṣ-Ṣīn 90 marra — Since then, China's economic size has grown by 90 times."
    ],
    [
     "A",
     "قديش طول الأراضي التركية؟",
     "ʾaddēsh ṭūl il-arāḍi it-turkiyye? — How long is the territory of Turkey?"
    ],
    [
     "B",
     "طول الأراضي التركية أكتر من 1600 كيلومتر (1،000 ميل) وعرضها 800 كيلومتر (500 ميل) ، مع شكل مستطيل تقريبًا.",
     "ṭūl il-arāḍi it-turkiyye aktar min 1600 kīlōmitr (1,000 mīl) w ʿarḍha 800 kīlōmitr (500 mīl), maʿ shakl mustaṭīl taʾrīban — The territory of Turkey is more than 1,600 kilometres (1,000 mi) long and 800 km (500 mi) wide, with a roughly rectangular shape."
    ],
    [
     "A",
     "قديش عدد المتوفين؟",
     "ʾaddēsh ʿadad il-mitwaffīn? — What is the death toll?"
    ],
    [
     "B",
     "عدد المتوفين مش أقل من 15 ، وهالرقم متوقع أنو يرتفع.",
     "ʿadad il-mitwaffīn mish aʾall min 15, w har-raqam mitwaʾʾaʿ innu yirtifiʿ — The death toll is at least 15, a figure which is expected to rise."
    ]
   ],
   "qs": [
    {
     "q": "By how much has China's economic size grown?",
     "a": [
      "90 times",
      "by 90 times"
     ]
    },
    {
     "q": "How wide is the territory of Turkey?",
     "a": [
      "800 km",
      "800 kilometres (500 miles)"
     ]
    },
    {
     "q": "Is the death toll expected to stay at 15?",
     "a": [
      "No, it is expected to rise",
      "no"
     ]
    }
   ]
  },
  "text": {
   "title": "Counting people and languages",
   "kind": "Article",
   "paras": [
    [
     "تعداد السكان هو مجموعة الكائنات الحية من نوع معين داخل منطقة جغرافية معينة. عدد سكان مدينة الفاتيكان حوالي 800. وهيه أصغر دولة مستقلة بالعالم وأقل عدد سكان.",
     "taʿdād is-sukkān huwwe majmūʿit il-kāʾināt il-ḥayye min nōʿ muʿayyan dākhil manṭiʾa jughrāfiyye muʿayyane. ʿadad sukkān madīnit il-Vatikān ḥawāli 800. w hiyye aṣghar dawle mustaʾille bil-ʿālam w aʾall ʿadad sukkān — A population is the collection of organisms of a particular species within a given geographic area. Vatican City's population is around 800. It is the smallest independent country in the world and the country with the lowest population."
    ],
    [
     "بعد كم سنة من وصول المستكشفين الأوروبيين ، انخفض عدد سكان تاينوس بشكل كبير بسبب الغزاة الأسبان.",
     "baʿd kam sane min wuṣūl il-mustakshifīn il-ūrubbiyyīn, inkhafaḍ ʿadad sukkān Taino b-shakl kbīr bi-sabab il-ghuzāt il-asbān — Within a few short years following the arrival of European explorers, the population of Tainos had significantly been reduced by the Spanish conquerors."
    ],
    [
     "في بالعالم أكتر من 5000 لغة مختلفة ، بما في ذلك أكتر من عشرين لغة مع 50 مليون أو أكتر من المتحدثين.",
     "fī bil-ʿālam aktar min 5000 lugha mukhtalfe, bima fi zālik aktar min ʿishrīn lugha maʿ 50 malyōn aw aktar min il-mutaḥaddithīn — The world has over 5,000 different languages, including more than twenty with 50 million or more speakers."
    ]
   ],
   "qs": [
    {
     "q": "About how many people live in Vatican City?",
     "a": [
      "About 800",
      "800"
     ]
    },
    {
     "q": "Why did the Taino population fall?",
     "a": [
      "Because of the Spanish conquerors",
      "the Spanish conquerors"
     ]
    },
    {
     "q": "How many languages have 50 million or more speakers?",
     "a": [
      "More than twenty",
      "over twenty"
     ]
    }
   ]
  }
 }
]);
