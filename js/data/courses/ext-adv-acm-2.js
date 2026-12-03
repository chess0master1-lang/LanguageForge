import { advBlock } from './_adv.js';

// Iraqi Arabic B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ACM_2 = advBlock('acm', 31, [
 {
  "level": "A1",
  "title": "Describing things: كبيرة, زغيرة, سهل",
  "goal": "Describe a place, a language or a period of time with an adjective placed after the noun.",
  "can": [
   "Put an adjective after its noun: تاريخ طويل, مجموعات كبيرة",
   "Use كلش and نسبياً to say very and relatively",
   "Read a short text about languages and countries"
  ],
  "words": [
   [
    "كبيرة",
    "big (feminine)",
    "adj",
    "kabīra"
   ],
   [
    "زغيرة",
    "small (feminine)",
    "adj",
    "zghayra"
   ],
   [
    "طويلة",
    "long (feminine)",
    "adj",
    "ṭawīla"
   ],
   [
    "طويل",
    "long (masculine)",
    "adj",
    "ṭawīl"
   ],
   [
    "سهل",
    "easy",
    "adj",
    "sahl"
   ],
   [
    "سهلة",
    "easy (feminine)",
    "adj",
    "sahla"
   ],
   [
    "قريب",
    "near, close",
    "adj",
    "qarīb"
   ],
   [
    "مختلفة",
    "different (feminine)",
    "adj",
    "muxtalifa"
   ],
   [
    "نسبياً",
    "relatively",
    "adv",
    "nisbiyyan"
   ]
  ],
  "grammar": {
   "title": "Adjectives come after the noun",
   "summary": "The adjective follows the noun: تاريخ طويل (tārīkh ṭawīl) means a long history.",
   "body": [
    "In Iraqi Arabic the adjective stands **after** the noun it describes, as the documented word order (Noun-Adjective) says. Example 1 shows **قواعد سهلة** (qawāʿid sahla, easy rules) and example 2 shows **تاريخ طويل** (tārīkh ṭawīl, a long history).",
    "The adjective changes its ending for a feminine noun. Compare **تاريخ طويل** (masculine) with **فترة طويلة** (fatra ṭawīla, a long period, example 4): the feminine form ends in ـة. Example 5 shows the same ـة ending with a plural noun: **مجموعات كبيرة** (large groups).",
    "**نسبياً** (nisbiyyan) means relatively and follows the adjective: **سهلة نسبياً** (relatively easy, example 1). **كلش** (kulliš, very) is found in a sentence such as كلش ناصي وضيق (very low and narrow); it can stand before or after the adjective.",
    "Note that several of these sentences come from translated articles and mix everyday Iraqi words with Standard Arabic words; the content awaits native-speaker review."
   ],
   "ex": [
    [
     "اللغة الفارسية بيها قواعد سهلة نسبياً وغالباً مألوفة.",
     "il-lugha il-fārisiyya bīha qawāʿid sahla nisbiyyan w-ghālban maʾlūfa — Persian has a relatively easy and mostly regular grammar."
    ],
    [
     "لوكسمبورغ عدها تاريخ طويل ولكن استقلالها يرجع لعام 1839.",
     "luksumburgh ʿidha tārīkh ṭawīl walākin istiqlālha yirjaʿ li-ʿām 1839 — Luxembourg has a long history but its independence dates from 1839."
    ],
    [
     "تشبه هذي النباتات شجرة نخيل زغيرة ذات تاج من الأوراق الحادة والشائكة.",
     "tishbih hādhi in-nabātāt shajarat nakhīl zghayra dhāt tāj min il-awrāq il-ḥādda wish-shāʾika — These plants look like a small palm tree with a crown of sharp, spiky leaves."
    ],
    [
     "وقد شهدت انكلترا فترة طويلة من السّلام بعد غزو دانلو.",
     "wa-qad shahidat inkiltra fatra ṭawīla min is-salām baʿad ghazw dānlū — England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "الأسود هي أكثر القطط اجتماعية وتعيش بمجموعات كبيرة يسموها قطعان.",
     "il-asūd hiyya akthar il-quṭaṭ ijtimāʿiyya w-tʿīsh bi-mjmūʿāt kabīra ysammūha qiṭʿān — Lions are the most social cats, living in large groups called prides."
    ]
   ],
   "drills": [
    [
     "Say in Iraqi Arabic: 'a long period'",
     [
      "فترة طويلة"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'large groups'",
     [
      "مجموعات كبيرة"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'a long history'",
     [
      "تاريخ طويل"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'Persian has a relatively easy and mostly regular grammar.'",
     [
      "اللغة الفارسية بيها قواعد سهلة نسبياً وغالباً مألوفة"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'England had experienced a long period of peace after the reconquest of the Danelaw.'",
     [
      "وقد شهدت انكلترا فترة طويلة من السّلام بعد غزو دانلو"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Is the city big?",
   "lines": [
    [
     "A",
     "المدينة كبيرة؟",
     "il-madīna kabīra? — Is the city big?"
    ],
    [
     "B",
     "لا، المدينة زغيرة.",
     "lā, il-madīna zghayra. — No, the city is small."
    ],
    [
     "A",
     "وعدها تاريخ طويل؟",
     "w-ʿidha tārīkh ṭawīl? — And does it have a long history?"
    ],
    [
     "B",
     "إي، عدها تاريخ طويل.",
     "ī, ʿidha tārīkh ṭawīl. — Yes, it has a long history."
    ],
    [
     "A",
     "وأكو مكان قريب؟",
     "w-aku makān qarīb? — And is there a place nearby?"
    ],
    [
     "B",
     "إي، أكو مكان قريب.",
     "ī, aku makān qarīb. — Yes, there is a place nearby."
    ]
   ],
   "qs": [
    {
     "q": "Is the city big?",
     "a": [
      "No, it is small",
      "small"
     ]
    },
    {
     "q": "What does the city have?",
     "a": [
      "a long history",
      "history"
     ]
    }
   ]
  },
  "text": {
   "title": "Languages and countries",
   "kind": "Article",
   "paras": [
    [
     "اللغة الفارسية بيها قواعد سهلة نسبياً وغالباً مألوفة.",
     "il-lugha il-fārisiyya bīha qawāʿid sahla nisbiyyan w-ghālban maʾlūfa — Persian has a relatively easy and mostly regular grammar."
    ],
    [
     "النطق باللغة الإيطالية سهل نسبياً لأن تُنطق أغلب الكلمات مثل ما تنكتب بالضبط.",
     "in-nuṭq bil-lugha il-iṭāliyya sahl nisbiyyan li-an tinṭaq aghlab il-kalimāt mithil ma tinkitib bid-ḍabṭ — Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written."
    ],
    [
     "لوكسمبورغ عدها تاريخ طويل ولكن استقلالها يرجع لعام 1839.",
     "luksumburgh ʿidha tārīkh ṭawīl walākin istiqlālha yirjaʿ li-ʿām 1839 — Luxembourg has a long history but its independence dates from 1839."
    ]
   ],
   "qs": [
    {
     "q": "Which language has a relatively easy and mostly regular grammar?",
     "a": [
      "Persian"
     ]
    },
    {
     "q": "Why is Italian pronunciation relatively easy?",
     "a": [
      "most words are pronounced as they are written",
      "words are pronounced exactly as written"
     ]
    },
    {
     "q": "From which year does Luxembourg's independence date?",
     "a": [
      "1839"
     ]
    }
   ]
  },
  "writing": null
 },
 {
  "level": "A1",
  "title": "Having things: عدها, عنده, بيها",
  "goal": "Say that someone or something has a thing, and that it does not.",
  "can": [
   "Say has with عدها, عنده, عندك, عدنا",
   "Say has no with ما عنده دماغ",
   "Say a language or place has something with بيها"
  ],
  "words": [
   [
    "عدها",
    "she/it has",
    "phrase",
    "ʿidha"
   ],
   [
    "عنده",
    "he/it has",
    "phrase",
    "ʿinda"
   ],
   [
    "عندك",
    "you have",
    "phrase",
    "ʿindak"
   ],
   [
    "عدنا",
    "we have",
    "phrase",
    "ʿidna"
   ],
   [
    "بيها",
    "in it, it has",
    "phrase",
    "bīha"
   ],
   [
    "تاريخ",
    "history",
    "n",
    "tārīkh"
   ],
   [
    "قواعد",
    "rules, grammar",
    "n",
    "qawāʿid"
   ],
   [
    "دماغ",
    "brain",
    "n",
    "dimāgh"
   ],
   [
    "أدمغة",
    "brains",
    "n",
    "admigha"
   ],
   [
    "مشاكل",
    "problems",
    "n",
    "mashākil"
   ],
   [
    "مشكلة",
    "a problem",
    "n",
    "mushkila"
   ],
   [
    "سيارة",
    "car",
    "n",
    "sayyāra"
   ]
  ],
  "grammar": {
   "title": "Having: عد- and بيها",
   "summary": "Iraqi attaches a pronoun to عد- for has: لوكسمبورغ عدها تاريخ طويل (Luxembourg has a long history).",
   "body": [
    "To say that someone has something, Iraqi puts a pronoun ending on **عد-**: **عدها** (ʿidha, she/it has), **عنده** (ʿinda, he/it has), **عندك** (ʿindak, you have), **عدنا** (ʿidna, we have). In example 1 the ending ـها points back to Luxembourg: **لوكسمبورغ عدها تاريخ طويل**. Both the عد- and the عند- spelling appear in these examples.",
    "Example 2 uses the same **عدها** after a plural subject, **الحيوانات عدها أدمغة** (animals have brains), and negates with **ما** placed in front: **ما عنده دماغ** (he/it has no brain).",
    "**بيها** (bīha) is built from ب (in) and ها (it) and is used when a language or place contains something: **اللغة الفارسية بيها قواعد سهلة** (example 3, Persian has easy rules).",
    "In example 4, **إذا كان عندك** means if you have: the ending ـك is you."
   ],
   "ex": [
    [
     "لوكسمبورغ عدها تاريخ طويل ولكن استقلالها يرجع لعام 1839.",
     "luksumburgh ʿidha tārīkh ṭawīl walākin istiqlālha yirjaʿ li-ʿām 1839 — Luxembourg has a long history but its independence dates from 1839."
    ],
    [
     "الحيوانات عدها أدمغة (على الرغم من إنو مو كل الحيوانات عدها أدمغة؛ قنديل البحر، على سبيل المثال، ما عنده دماغ).",
     "il-ḥayawānāt ʿidha admigha (ʿala r-raghm min innu mū kull il-ḥayawānāt ʿidha admigha; qindīl il-baḥr, ʿala sabīl il-mithāl, mā ʿinda dimāgh) — Only animals have brains (though not even all animals do; jellyfish, for example, do not have brains)."
    ],
    [
     "اللغة الفارسية بيها قواعد سهلة نسبياً وغالباً مألوفة.",
     "il-lugha il-fārisiyya bīha qawāʿid sahla nisbiyyan w-ghālban maʾlūfa — Persian has a relatively easy and mostly regular grammar."
    ],
    [
     "تكَدر تخيم بالسيارة إذا كان عندك ميني فان كبيرة أو سيارة دفعٍ رباعي أو سيدان أو سيارة ستيشن بمقاعد قابلة للطي.",
     "tigdar tkhayyim bis-sayyāra idha kān ʿindak mīnī fān kabīra aw sayyārat daf ʿin rubāʿī aw sīdān aw sayyārat stēshin bi-maqāʿid qābila lil-ṭayy — Car camping is possible if you have a large minivan, SUV, Sedan or Station Wagon with seats that lay down."
    ]
   ],
   "drills": [
    [
     "Say in Iraqi Arabic: 'It (the city) has a long history.'",
     [
      "عدها تاريخ طويل"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'He has no brain.'",
     [
      "ما عنده دماغ"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'Do you have a car?'",
     [
      "عندك سيارة؟"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'We have a car.'",
     [
      "عدنا سيارة"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'Persian has relatively easy rules.' (use بيها)",
     [
      "اللغة الفارسية بيها قواعد سهلة نسبياً",
      "بيها قواعد سهلة نسبياً"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'Luxembourg has a long history but its independence dates from 1839.'",
     [
      "لوكسمبورغ عدها تاريخ طويل ولكن استقلالها يرجع لعام 1839"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What do you have?",
   "lines": [
    [
     "A",
     "شنو عندك؟",
     "shinu ʿindak? — What do you have?"
    ],
    [
     "B",
     "عدنا سيارة.",
     "ʿidna sayyāra. — We have a car."
    ],
    [
     "A",
     "كبيرة؟",
     "kabīra? — Is it big?"
    ],
    [
     "B",
     "لا، زغيرة، وما عدها مشكلة.",
     "lā, zghayra, w-mā ʿidha mushkila. — No, small, and it has no problem."
    ],
    [
     "A",
     "وبيها مكان؟",
     "w-bīha makān? — And is there space in it?"
    ],
    [
     "B",
     "إي، بيها مكان.",
     "ī, bīha makān. — Yes, there is space in it."
    ]
   ],
   "qs": [
    {
     "q": "What do they have?",
     "a": [
      "a car"
     ]
    },
    {
     "q": "Does the car have a problem?",
     "a": [
      "No",
      "no problem"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences about a city or country you know: say whether it is big or small, what history it has, and what it has. Use the words below.",
   "sub": "A good answer uses an adjective after its noun (المدينة كبيرة), عدها for has, and بيها for what is in it.",
   "use": [
    "عدها",
    "بيها"
   ],
   "model": [
    "المدينة كبيرة وزينة. عدها تاريخ طويل. بيها مكان قريب. عدنا سيارة زغيرة وما عدنا مشكلة.",
    "The model puts adjectives after their nouns and uses عدها, بيها and عدنا for has."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and formal: هوايه and العديد",
  "goal": "Choose between the everyday هوايه and the formal العديد for a lot and many, and between همين and أيضاً for also.",
  "can": [
   "Say many with هوايه (everyday) and العديد (formal)",
   "Say also with همين (everyday) and أيضاً (formal)",
   "Use غالباً ما and عادة ما for often and usually"
  ],
  "words": [
   [
    "هوايه",
    "a lot, many (everyday)",
    "adv",
    "hawāya"
   ],
   [
    "العديد",
    "many (formal)",
    "n",
    "il-ʿadīd"
   ],
   [
    "معظم",
    "most",
    "n",
    "muʿẓam"
   ],
   [
    "أغلب",
    "most, the majority of",
    "adj",
    "aghlab"
   ],
   [
    "بعض",
    "some",
    "n",
    "baʿaḍ"
   ],
   [
    "أحياناً",
    "sometimes",
    "adv",
    "aḥyānan"
   ],
   [
    "غالباً",
    "often",
    "adv",
    "ghālban"
   ],
   [
    "دائماً",
    "always",
    "adv",
    "dāʾiman"
   ],
   [
    "عادة",
    "usually",
    "adv",
    "ʿāda"
   ],
   [
    "همين",
    "also (everyday)",
    "adv",
    "hamīn"
   ],
   [
    "أيضاً",
    "also (formal)",
    "adv",
    "ayḍan"
   ],
   [
    "الناس",
    "the people",
    "n",
    "in-nās"
   ]
  ],
  "grammar": {
   "title": "Everyday and formal ways to say many and also",
   "summary": "Say many people either everyday, هواية من الناس, or formally, العديد من الناس.",
   "body": [
    "Everyday Iraqi says a lot or many with **هوايه** (hawāya). It follows a noun in **مشاكل هواية** (many problems, example 3) and stands before من in **لهواية من الناس** (to many people, example 1). Both spellings, هوايه and هواية, appear in the corpus.",
    "Written and news style says many with **العديد** (il-ʿadīd): **للعديد من العائلات الأمريكية** (for many American families, example 2). Compare لهواية من الناس with للعديد من العائلات: both put **من** and a plural noun after the word for many. Use هوايه when talking and العديد in a report or formal letter.",
    "For also, the corpus has the formal **أيضاً** (ayḍan), as in كَالت البحرية الأمريكية أيضاً (example 4), and the everyday **همين** (hamīn), as in أكو همين بعض المخاطر (there is also some risk).",
    "For often and usually, a time word comes first and is followed by ما: **غالباً ما يتم استخدام …** (example 5) and **عادة ما تكون أكو أجور …** (example 6). Example 6 mixes the formal frame عادة ما تكون with the everyday أكو (there is), which shows that written Iraqi blends both levels. The tone of each choice awaits native-speaker review."
   ],
   "ex": [
    [
     "وبعدين، كان القلم الرصاص صديق جيد لهواية من الناس لمن ظهر.",
     "w-baʿdēn, kān il-qalam ir-raṣāṣ ṣadīq jayyid li-hawāya min in-nās la-mn ẓahar — Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "يعد السفر إلى عالم والت ديزني رحلة رئيسية مقدسة للعديد من العائلات الأمريكية.",
     "yaʿidd is-safar ila ʿālam wālt dīzni riḥla raʾīsiyya muqaddasa lil-ʿadīd min il-ʿāʾilāt il-amrīkiyya — Traveling to Walt Disney World represents a major pilgrimage for many American families."
    ],
    [
     "وخلال سفرته، واجه إيواساكي مشاكل هواية.",
     "w-khilāl safirta, wājah īwāsākī mashākil hawāya — During his trip, Iwasaki ran into trouble on many occasions."
    ],
    [
     "كَالت البحرية الأمريكية أيضاً أنها تحقق بالحادثِ.",
     "gālat il-baḥriyya il-amrīkiyya ayḍan annha tḥaqqiq bil-ḥādith — The US Navy also said they were investigating the incident."
    ],
    [
     "غالباً ما يتم استخدام الهانجي لطبخ عشا تقليدي مشوي.",
     "ghālban ma yitimm istikhdām il-hānjī li-ṭabkh ʿasha taqlīdī mashwī — The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "عادة ما تكون أكو أجور للتسجيل بهاي البرامج التعليمية.",
     "ʿāda ma tkūn aku ujūr lit-tasjīl bi-hāy il-barāmij it-taʿlīmiyya — Typically there will be a tuition fee to enroll in these educational programs."
    ]
   ],
   "drills": [
    [
     "Say in Iraqi Arabic (everyday): 'During his trip, Iwasaki ran into trouble on many occasions.'",
     [
      "وخلال سفرته، واجه إيواساكي مشاكل هواية"
     ]
    ],
    [
     "Say in Iraqi Arabic (formal): 'for many American families'",
     [
      "للعديد من العائلات الأمريكية"
     ]
    ],
    [
     "Say in Iraqi Arabic (everyday): 'to many people'",
     [
      "لهواية من الناس",
      "لهوايه من الناس"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'The hangi is often used to cook a traditional roast style dinner.'",
     [
      "غالباً ما يتم استخدام الهانجي لطبخ عشا تقليدي مشوي"
     ]
    ],
    [
     "Say in Iraqi Arabic (everyday, one word): 'also'",
     [
      "همين"
     ]
    ],
    [
     "Say in Iraqi Arabic (formal, one word): 'also'",
     [
      "أيضاً"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Problems on the trip",
   "lines": [
    [
     "A",
     "شنو صار بالرحلة؟",
     "shinu ṣār bir-riḥla? — What happened on the trip?"
    ],
    [
     "B",
     "واجهت مشاكل هوايه.",
     "wājahit mashākil hawāya. — I ran into lots of problems."
    ],
    [
     "A",
     "غالباً ما تصير مشاكل بالرحلة؟",
     "ghālban ma tṣīr mashākil bir-riḥla? — Do problems often happen on a trip?"
    ],
    [
     "B",
     "إي، وأحياناً هوايه من الناس يتأخرون.",
     "ī, w-aḥyānan hawāya min in-nās yitʾakhkharūn — Yes, and sometimes many people are late."
    ],
    [
     "A",
     "وأنت همين تأخرت؟",
     "w-inta hamīn tʾakhkharit? — And were you late too?"
    ],
    [
     "B",
     "لا، ما تأخرت.",
     "lā, mā tʾakhkharit. — No, I was not late."
    ]
   ],
   "qs": [
    {
     "q": "What did the speaker run into on the trip?",
     "a": [
      "lots of problems",
      "problems"
     ]
    },
    {
     "q": "Was the speaker late?",
     "a": [
      "No",
      "not late"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences about a trip you made. Say that you ran into many problems (everyday style), that many people were late, and that you were late too. Use the words below.",
   "sub": "A good answer uses هوايه for many in an everyday way, العديد for many in a formal way, and همين for also.",
   "use": [
    "هوايه",
    "العديد"
   ],
   "model": [
    "واجهت مشاكل هوايه بالرحلة. غالباً ما تصير مشاكل بالرحلة. والعديد من الناس يتأخرون أحياناً. وأنا همين تأخرت.",
    "The model uses هوايه for many in the first sentence and العديد for many people, and closes with همين for also."
   ]
  },
  "situations": [
   {
    "prompt": "You are talking with a neighbour and say, in everyday speech, that the pencil was a good friend to many people when it came out.",
    "criteria": [
     "Uses هواية for many",
     "Says it was a good friend to many people",
     "Does not use العديد"
    ],
    "model": [
     "وبعدين، كان القلم الرصاص صديق جيد لهواية من الناس لمن ظهر.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    "evidence": [
     "وبعدين، كان القلم الرصاص صديق جيد لهواية من الناس لمن ظهر.",
     "Thus, the pencil was a good friend to many people when it came out."
    ]
   },
   {
    "prompt": "You are writing a news feature saying that travelling to Walt Disney World is a major pilgrimage for many American families.",
    "criteria": [
     "Uses العديد for many",
     "Follows it with من and a plural noun",
     "Does not use هواية"
    ],
    "model": [
     "يعد السفر إلى عالم والت ديزني رحلة رئيسية مقدسة للعديد من العائلات الأمريكية.",
     "Traveling to Walt Disney World represents a major pilgrimage for many American families."
    ],
    "evidence": [
     "يعد السفر إلى عالم والت ديزني رحلة رئيسية مقدسة للعديد من العائلات الأمريكية.",
     "Traveling to Walt Disney World represents a major pilgrimage for many American families."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal and informal reporting: كَال and صرح",
  "goal": "Report what someone said in an everyday way with كَال and in a formal news way with صرح, أعلن or أكد.",
  "can": [
   "Report speech with كَال + إنو",
   "Report official statements with صرح, أعلن and أكد + أن",
   "Spot the mixing of both styles inside one sentence"
  ],
  "words": [
   [
    "كَال",
    "said",
    "v",
    "gāl"
   ],
   [
    "صرح",
    "stated",
    "v",
    "ṣarraḥ"
   ],
   [
    "أعلن",
    "announced",
    "v",
    "aʿlan"
   ],
   [
    "أكد",
    "confirmed",
    "v",
    "akkad"
   ],
   [
    "أضاف",
    "added",
    "v",
    "aḍāf"
   ],
   [
    "اقترح",
    "suggested",
    "v",
    "iqtaraḥ"
   ],
   [
    "إنو",
    "that (everyday)",
    "conj",
    "innu"
   ],
   [
    "أنو",
    "that (everyday)",
    "conj",
    "annu"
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
   ],
   [
    "تقرير",
    "a report",
    "n",
    "taqrīr"
   ]
  ],
  "grammar": {
   "title": "Everyday and formal reporting verbs",
   "summary": "Everyday كَال … إنو and formal صرح … أن both introduce what was said.",
   "body": [
    "To say what someone said in an everyday way, Iraqi uses **كَال** (gāl, said) and joins the report with **إنو** or **إن**: **كَال رجل اسمه أرسطرخس إنو النظام الشمسي يدور حول الشمس** (example 1). The verb takes a feminine ending after a feminine subject: **وكَالت الشرطة إنها تشتبه …** (example 2), where إنها is إن with the pronoun ـها.",
    "News and official style prefers **صرح** (stated), **أعلن** (announced) and **أكد** (confirmed), followed by **أن**: **صرح مكتب إدارة الطوارئ بشمال ماريانا أنه ما تم الإبلاغ عن أي أضرار** (example 3) and **أعلن أن سبب الوفاة …** (example 4). The corpus also has وأكد همينه أنه يؤمن … (he also confirmed that he believed …).",
    "The two levels often mix inside one sentence. Example 5 begins with the formal **صرح بأن** and then continues with the everyday **أنو** and **يكَدر**. Learn the pairs كَال + إنو (talk) and صرح + أن (formal), and expect to meet blends. The tone of each choice awaits native-speaker review."
   ],
   "ex": [
    [
     "من آلاف السنين، كَال رجل اسمه أرسطرخس إنو النظام الشمسي يدور حول الشمس.",
     "min ālāf is-sinīn, gāl rijjāl ismah arisṭarkhus innu in-niẓām ish-shamsi ydūr ḥawl ish-shams — Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun."
    ],
    [
     "وكَالت الشرطة إنها تشتبه بمسؤولية أحد مقاتلي داعش عن الهجوم.",
     "w-gālat ish-shurṭa innha tishtabih bi-masʾūliyyat aḥad muqātilī dāʿish ʿan il-hujūm — Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "صرح مكتب إدارة الطوارئ بشمال ماريانا أنه ما تم الإبلاغ عن أي أضرار بالبلاد.",
     "ṣarraḥ maktab idārat iṭ-ṭawāriʾ bi-shimāl mariyāna annuh mā tamm il-iblāgh ʿan ayy aḍrār bil-bilād — The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "أعلن أن سبب الوفاة سرطان القناة الصفراء داخل الكبد.",
     "aʿlan inn sabab il-wafāh sarṭān il-qanāh iṣ-ṣafrāʾ dākhil il-kabid — The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "صرح بأن بعض الدراسات تشير إلى أنو المرض لازم يصير أقل شدة قبل أن يكَدر يتسبب بوباء عالمي.",
     "ṣarraḥ bi-ann baʿaḍ id-dirāsāt tshīr ila annu il-maraḍ lāzim yṣīr aqall shidda gabl an ygdar yitsabbab bi-wabāʾ ʿālamī — Some studies suggest that the disease must become less lethal before it can cause a global epidemic, he noted."
    ]
   ],
   "drills": [
    [
     "Say in Iraqi Arabic: 'Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun.'",
     [
      "من آلاف السنين، كَال رجل اسمه أرسطرخس إنو النظام الشمسي يدور حول الشمس"
     ]
    ],
    [
     "Say in Iraqi Arabic (everyday, feminine verb): 'And the police said'",
     [
      "وكَالت الشرطة"
     ]
    ],
    [
     "Say in Iraqi Arabic (formal): 'The cause of death was announced as intrahepatic bile duct cancer.'",
     [
      "أعلن أن سبب الوفاة سرطان القناة الصفراء داخل الكبد"
     ]
    ],
    [
     "Say in Iraqi Arabic (formal): 'The Northern Marianas emergency management office said that there were no damages reported in the nation.'",
     [
      "صرح مكتب إدارة الطوارئ بشمال ماريانا أنه ما تم الإبلاغ عن أي أضرار بالبلاد"
     ]
    ],
    [
     "Say in Iraqi Arabic (everyday): 'he said that'",
     [
      "كَال إنه"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did they say?",
   "lines": [
    [
     "A",
     "شنو كَالت الشرطة؟",
     "shinu gālat ish-shurṭa? — What did the police say?"
    ],
    [
     "B",
     "وكَالت الشرطة إنها تشتبه بمسؤولية أحد مقاتلي داعش عن الهجوم.",
     "w-gālat ish-shurṭa innha tishtabih bi-masʾūliyyat aḥad muqātilī dāʿish ʿan il-hujūm — Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "A",
     "وشنو كَال المحافظ؟",
     "w-shinu gāl il-muḥāfiẓ? — And what did the governor say?"
    ],
    [
     "B",
     "كَال إنو تم التعرف على أطفال بعمر المدرسة.",
     "gāl innu tamm it-taʿarruf ʿala aṭfāl bi-ʿumr il-madrasa — He said children of school age were identified."
    ],
    [
     "A",
     "وشنو صرح المكتب؟",
     "w-shinu ṣarraḥ il-maktab? — And what did the office state?"
    ],
    [
     "B",
     "صرح مكتب إدارة الطوارئ بشمال ماريانا أنه ما تم الإبلاغ عن أي أضرار بالبلاد.",
     "ṣarraḥ maktab idārat iṭ-ṭawāriʾ bi-shimāl mariyāna annuh mā tamm il-iblāgh ʿan ayy aḍrār bil-bilād — The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ]
   ],
   "qs": [
    {
     "q": "What did the police say they suspect?",
     "a": [
      "a Daesh militant of responsibility for the attack",
      "a militant is responsible for the attack"
     ]
    },
    {
     "q": "Which verb does the office use?",
     "a": [
      "صرح",
      "stated"
     ]
    }
   ]
  },
  "writing": null,
  "situations": [
   {
    "prompt": "You are telling a friend over tea, in everyday speech, that the police said they suspect a militant of responsibility for the attack.",
    "criteria": [
     "Uses كَال with a feminine ending for police",
     "Joins the report with إن plus a pronoun",
     "Does not use صرح"
    ],
    "model": [
     "وكَالت الشرطة إنها تشتبه بمسؤولية أحد مقاتلي داعش عن الهجوم.",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    "evidence": [
     "وكَالت الشرطة إنها تشتبه بمسؤولية أحد مقاتلي داعش عن الهجوم.",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ]
   },
   {
    "prompt": "You are writing an official news report: the emergency management office stated that no damage was reported in the nation.",
    "criteria": [
     "Uses صرح for stated",
     "Joins the report with أن",
     "Does not use كَال"
    ],
    "model": [
     "صرح مكتب إدارة الطوارئ بشمال ماريانا أنه ما تم الإبلاغ عن أي أضرار بالبلاد.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    "evidence": [
     "صرح مكتب إدارة الطوارئ بشمال ماريانا أنه ما تم الإبلاغ عن أي أضرار بالبلاد.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal concession: ذلك and هالشي",
  "goal": "Say despite that and still in the formal way (ذلك) and the everyday way (هالشي), and contrast with إلا أنه.",
  "can": [
   "Say وبالرغم من ذلك (formal) and وبالرغم من هالشي (everyday)",
   "Say مع هذا and إلا أنه for still and yet",
   "Recognise هالشي as the everyday form of هذا الشي"
  ],
  "words": [
   [
    "بالرغم",
    "despite",
    "prep",
    "bir-raghm"
   ],
   [
    "الرغم",
    "the despite (in على الرغم)",
    "n",
    "ar-raghm"
   ],
   [
    "ذلك",
    "that (formal)",
    "pron",
    "dhālik"
   ],
   [
    "الشي",
    "the thing",
    "n",
    "ish-shay"
   ],
   [
    "ونظراً",
    "and given, owing to",
    "adv",
    "wa-naẓaran"
   ],
   [
    "صعب",
    "difficult",
    "adj",
    "ṣaʿb"
   ],
   [
    "شائعة",
    "widespread (feminine)",
    "adj",
    "shāʾiʿa"
   ],
   [
    "الإسبانية",
    "Spanish",
    "n",
    "il-isbāniyya"
   ],
   [
    "أبداً",
    "never, at all",
    "adv",
    "abadan"
   ]
  ],
  "grammar": {
   "title": "Formal and informal despite: ذلك and هالشي",
   "summary": "Despite that is formal وبالرغم من ذلك and everyday وبالرغم من هالشي.",
   "body": [
    "Iraqi writing opens a contrasting sentence with despite that. The formal form is **وبالرغم من ذلك** (example 1); the everyday form is **وبالرغم من هالشي** (example 2) and **وعلى الرغم من هالشي** (example 3). The frame is identical, only **ذلك** (dhālik, that) is replaced by **هالشي**.",
    "**هالشي** reads as the spoken contraction of **هذا الشي** (this thing), which appears in full in example 6: **هذا الشي أبداً مو منطقي**. **ذلك** is the formal pointer, and **مع هذا** (example 4) uses the plain هذا to say still.",
    "**إلا أنه** (illa annuh) gives yet or but it: in example 5, the first clause says time affects everything, and **إلا أنه صعب الفهم** adds that it is difficult to understand.",
    "As a guide, use هالشي when retelling in speech and ذلك or مع ذلك in a report or formal letter; a reader meets both in the same article. The tone of each choice awaits native-speaker review."
   ],
   "ex": [
    [
     "وبالرغم من ذلك، الإسبانية شائعة الاستخدام بالمواصلات العامة ومرافق أخرى.",
     "wa-bir-raghm min dhālik, il-isbāniyya shāʾiʿat il-istikhdām bil-muwāṣalāt il-ʿāmma w-marāfiq ukhra — Yet, Spanish is also widely used in public transport and other facilities."
    ],
    [
     "وبالرغم من هالشي، تُفرض ضرائب على ثمانين بالمية من صادرتنا من البضائع عبر تعريفات جمركية بدول أمريكا الوسطى.",
     "wa-bir-raghm min hāsh-shay, tūfraḍ ḍarāʾib ʿala thamānīn bil-māya min ṣādirātna min il-biḍāʿa ʿabr taʿrīfāt jumrukiyya bi-duwal amrīka l-wusṭa — Yet eighty percent of our goods were taxed through tariffs in Central American countries."
    ],
    [
     "وعلى الرغم من هالشي، ونظراً لبطء قنوات التواصل، تتأخر الأنماط بالغرب بما يقارب 25 إلى 30 سنة.",
     "wa-ʿala r-raghm min hāsh-shay, wa-naẓaran li-buṭʾ qanawāt it-tawāṣul, tatʾakhkhar il-anmāṭ bil-gharb bi-mā yuqārib 25 ila 30 sana — However, due to the slow communication channels, styles in the west could lag behind by 25 to 30 years."
    ],
    [
     "مع هذا، اطلب النصائح من السلطات، وانتبه لجميع الإشارات، وتحذيرات السلامة.",
     "maʿ hādhā, uṭlub in-naṣāʾiḥ min is-sulṭāt, wa-intabih li-jamīʿ il-ishārāt, wa-taḥdhīrāt is-salāma — Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "الوقت هو عامل يحيط بنا ويأثر على كلشي نسوي، إلا أنه صعب الفهم.",
     "il-waqt huwa ʿāmil yuḥīṭ bina w-yaʾthir ʿala kullshi niswwi, illa annuh ṣaʿb il-fahm — Time is something that is all around us, and affects everything we do, yet is difficult to understand."
    ],
    [
     "هذا الشي أبداً مو منطقي ؛ وطبعاً مو عادل.",
     "hādha sh-shay abadan mū manṭiqī; w-ṭabʿan mū ʿādil — That didn't seem to make sense to me; it certainly wasn't fair."
    ]
   ],
   "drills": [
    [
     "Say in Iraqi Arabic (formal): 'Yet, Spanish is also widely used in public transport and other facilities.'",
     [
      "وبالرغم من ذلك، الإسبانية شائعة الاستخدام بالمواصلات العامة ومرافق أخرى"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'Still, take advice from authorities, obey all signs, and pay close attention to safety warnings.'",
     [
      "مع هذا، اطلب النصائح من السلطات، وانتبه لجميع الإشارات، وتحذيرات السلامة"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'Time is something that is all around us, and affects everything we do, yet is difficult to understand.'",
     [
      "الوقت هو عامل يحيط بنا ويأثر على كلشي نسوي، إلا أنه صعب الفهم"
     ]
    ],
    [
     "Say in Iraqi Arabic (formal): 'and despite that'",
     [
      "وبالرغم من ذلك"
     ]
    ],
    [
     "Say in Iraqi Arabic (everyday): 'and despite this thing'",
     [
      "وبالرغم من هالشي"
     ]
    ],
    [
     "Say in Iraqi Arabic: 'That didn't seem to make sense to me; it certainly wasn't fair.'",
     [
      "هذا الشي أبداً مو منطقي ؛ وطبعاً مو عادل"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Is Spanish hard?",
   "lines": [
    [
     "A",
     "الإسبانية صعبة؟",
     "il-isbāniyya ṣaʿba? — Is Spanish hard?"
    ],
    [
     "B",
     "إي، هذا الشي أبداً مو سهل.",
     "ī, hādha sh-shay abadan mū sahl. — Yes, this thing is never easy."
    ],
    [
     "A",
     "وبالرغم من هالشي، الإسبانية شائعة الاستخدام.",
     "wa-bir-raghm min hāsh-shay, il-isbāniyya shāʾiʿat il-istikhdām. — Despite that, Spanish is widely used."
    ],
    [
     "B",
     "إي، بالمواصلات العامة ومرافق أخرى.",
     "ī, bil-muwāṣalāt il-ʿāmma w-marāfiq ukhra. — Yes, in public transport and other facilities."
    ],
    [
     "A",
     "وبالرغم من ذلك، الوقت صعب.",
     "wa-bir-raghm min dhālik, il-waqt ṣaʿb. — And despite that, time is difficult."
    ],
    [
     "B",
     "أكيد.",
     "akīd. — Certainly."
    ]
   ],
   "qs": [
    {
     "q": "Where is Spanish widely used?",
     "a": [
      "public transport and other facilities",
      "in public transport"
     ]
    },
    {
     "q": "Which two phrases mean despite that?",
     "a": [
      "وبالرغم من ذلك and وبالرغم من هالشي",
      "ذلك and هالشي"
     ]
    }
   ]
  },
  "writing": null,
  "situations": [
   {
    "prompt": "You are retelling something in speech and want to open a sentence with despite that, noting that eighty percent of goods were taxed through tariffs.",
    "criteria": [
     "Opens with وبالرغم من هالشي",
     "Does not use ذلك",
     "Mentions the tariffs on goods"
    ],
    "model": [
     "وبالرغم من هالشي، تُفرض ضرائب على ثمانين بالمية من صادرتنا من البضائع عبر تعريفات جمركية بدول أمريكا الوسطى.",
     "Yet eighty percent of our goods were taxed through tariffs in Central American countries."
    ],
    "evidence": [
     "وبالرغم من هالشي، تُفرض ضرائب على ثمانين بالمية من صادرتنا من البضائع عبر تعريفات جمركية بدول أمريكا الوسطى.",
     "Yet eighty percent of our goods were taxed through tariffs in Central American countries."
    ]
   },
   {
    "prompt": "You are writing a formal report and open a sentence with despite that, noting that Spanish is widely used in public transport.",
    "criteria": [
     "Opens with وبالرغم من ذلك",
     "Does not use هالشي",
     "Mentions Spanish in public transport"
    ],
    "model": [
     "وبالرغم من ذلك، الإسبانية شائعة الاستخدام بالمواصلات العامة ومرافق أخرى.",
     "Yet, Spanish is also widely used in public transport and other facilities."
    ],
    "evidence": [
     "وبالرغم من ذلك، الإسبانية شائعة الاستخدام بالمواصلات العامة ومرافق أخرى.",
     "Yet, Spanish is also widely used in public transport and other facilities."
    ]
   }
  ]
 }
]);
