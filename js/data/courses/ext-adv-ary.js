import { advBlock } from './_adv.js';

// Moroccan Darija B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ARY = advBlock('ary', 24, [
 {
  "level": "B1",
  "title": "أولاً، من بعد: telling what happened in order",
  "goal": "Tell a past story as a sequence, marking what came first, what followed, and when one event met another.",
  "can": [
   "Open and continue a sequence with أولاً and من بعد / ومن بعد",
   "Use من بعد ما and قبل ما before a clause, and bare من بعد / قبل before a noun",
   "Place one past event at the moment of another with فاش and close it with حتى and فترة"
  ],
  "words": [
   [
    "أولاً",
    "first, firstly",
    "adv",
    "awwalan"
   ],
   [
    "من بعد",
    "afterwards, then",
    "adv",
    "mn baʿd"
   ],
   [
    "من بعد ما",
    "after (before a clause)",
    "conj",
    "mn baʿd ma"
   ],
   [
    "قبل ما",
    "before (before a clause)",
    "conj",
    "qbəl ma"
   ],
   [
    "فاش",
    "when, at the time that",
    "conj",
    "fāsh"
   ],
   [
    "بدا",
    "he began, he started",
    "v",
    "bda"
   ],
   [
    "تسالات",
    "it ended, it was over (f.)",
    "v",
    "tsālāt"
   ],
   [
    "ولى",
    "he became",
    "v",
    "wlla"
   ],
   [
    "انتقل",
    "he moved (to a place)",
    "v",
    "ntaqal"
   ],
   [
    "بقى",
    "he stayed, he remained",
    "v",
    "bqa"
   ],
   [
    "سجل",
    "he scored, he recorded",
    "v",
    "səjjəl"
   ],
   [
    "فترة",
    "period, spell of time",
    "n",
    "fatra"
   ],
   [
    "مباشرة",
    "directly, straight",
    "adv",
    "mubāsharatan"
   ],
   [
    "حتى",
    "until; even",
    "prep",
    "ḥtta"
   ]
  ],
  "grammar": {
   "title": "Narrating past events in sequence",
   "summary": "Order past events with أولاً, من بعد (ما), قبل (ما) and فاش: فاش تسالات لمعركة فرنسا، بدات ألمانيا كتوجد راسها — when the battle for France ended, Germany began getting ready.",
   "body": [
    "Darija strings past events together with a handful of signposts. **أولاً** (first) opens a sequence, and **من بعد** or **ومن بعد** (then, afterwards) carries it on: في عام 1956 انتقل سلانيا إلى السويد وبدا الخدمة مع مكتب البريد السويدي بعد ثلاث سنين، **ومن بعد** ولى المسؤول على تصميم ونقش القطع النقدية — 'in 1956 Słania moved to Sweden and began work with the Swedish Post Office three years later, and then became the one in charge of designing and engraving coins'. Each event is a plain past-tense verb (**انتقل، بدا، ولى**), and the order of the verbs is the order of the events.",
    "**من بعد** goes straight before a noun: **من بعد السباق** (after the race), **من بعد الغزو** ديال دانلو (after the reconquest of the Danelaw). When what follows is a whole clause with its own verb, Darija inserts **ما**: **من بعد ما** تبنى السد عام 1963، توقفت الفيضانات الموسمية — 'after the dam was built in 1963, the seasonal floods stopped'. The same ما appears in the fused spelling **من بعدما** يسالي القرايا (after he finishes his studies).",
    "'Before' works the same way: **قبل** + noun, as in **قبل** عائلة سمبسون، سيمون خدم في بزاف ديال العروض (before The Simpsons, Simon worked on many shows), but **قبل ما** + verb: عشرة ديال الدقائق **قبل ما يوصل** للأرض — 'ten minutes before it reached the ground'. Notice that the verb after قبل ما is in the prefix form **يوصل**, not the past.",
    "**فاش** (when) places one past event at the moment of another: **فاش تسالات** لمعركة فرنسا، **بدات** ألمانيا كتوجد راسها باش تستعمر جزيرة بريطانيا — 'when the battle for France ended, Germany began getting ready to invade Britain'. Both main verbs are past; **بدات كتوجد** (began getting ready) shows a past verb followed by a ka- verb for the action that was then under way.",
    "To close a sequence, say how long something lasted or when it stopped: دخل معاهم في عام 1945 **وبقى حتى** لعام 1958 — 'he joined them in 1945 and stayed until 1958'; انكلترا عاشت **فترة طويلة** من السلام — 'England lived through a long period of peace'. **حتى** marks the endpoint and **فترة** names the stretch of time."
   ],
   "ex": [
    [
     "في عام 1956 انتقل سلانيا إلى السويد وبدا الخدمة مع مكتب البريد السويدي بعد ثلاث سنين، ومن بعد ولى المسؤول على تصميم ونقش القطع النقدية.",
     "f ʿām 1956 ntaqal Slania ila s-Swīd w bda l-khidma mʿa mktab l-barīd s-swīdi bʿd tlāt snīn, w mn baʿd wlla l-masʾūl ʿla taṣmīm w naqsh l-qiṭaʿ n-naqdiyya — In 1956 Słania moved to Sweden and began work with the Swedish Post Office three years later, and then became the one in charge of designing and engraving coins."
    ],
    [
     "دخل معاهم في عام 1945 وبقى حتى لعام 1958.",
     "dkhəl mʿāhum f ʿām 1945 w bqa ḥtta l-ʿām 1958 — He joined them in 1945 and stayed until 1958."
    ],
    [
     "من بعد ما تبنى السد عام 1963، توقفت الفيضانات الموسمية اللي كان ممكن تنشر الرواسب ف الواد كلو.",
     "mn baʿd ma tbna s-sadd ʿām 1963, twaqqfat l-fayaḍānāt l-mawsimiyya lli kān mumkin tnshər r-rawāsib f l-wād kullu — After the dam was built in 1963, the seasonal floods that used to spread sediment through the whole river stopped."
    ],
    [
     "قبل عائلة سمبسون، سيمون خدم في بزاف ديال العروض في مواقف مختلفة.",
     "qbəl ʿāʾilat Simpson, Simon khdəm f bzzāf dyāl l-ʿurūḍ f mawāqif mukhtalifa — Before The Simpsons, Simon worked on many shows in various positions."
    ],
    [
     "فاش تسالات لمعركة فرنسا، بدات ألمانيا كتوجد راسها باش تستعمر جزيرة بريطانيا.",
     "fāsh tsālāt l-maʿraka Fransa, bdāt Almānya ktwjjd rāsha bāsh tstaʿmar jazīrat Brīṭānya — When the battle for France ended, Germany began getting ready to invade the island of Britain."
    ],
    [
     "انكلترا عاشت فترة طويلة من السّلام من بعد الغزو ديال دانلو.",
     "Ingiltra ʿāshət fatra ṭwīla mn s-salām mn baʿd l-ghazw dyāl Danelaw — England lived through a long period of peace after the reconquest of the Danelaw."
    ]
   ],
   "drills": [
    [
     "Say in Moroccan Darija: He joined them in 1945 and stayed until 1958.",
     [
      "دخل معاهم في عام 1945 وبقى حتى لعام 1958."
     ]
    ],
    [
     "Say in Moroccan Darija: Before The Simpsons, Simon worked on many shows in various positions.",
     [
      "قبل عائلة سمبسون، سيمون خدم في بزاف ديال العروض في مواقف مختلفة."
     ]
    ],
    [
     "Say in Moroccan Darija: England lived through a long period of peace after the reconquest of the Danelaw.",
     [
      "انكلترا عاشت فترة طويلة من السّلام من بعد الغزو ديال دانلو.",
      "انكلترا عاشت فترة طويلة من السلام من بعد الغزو ديال دانلو."
     ]
    ],
    [
     "Say in Moroccan Darija: When the battle for France ended, Germany began getting ready to invade the island of Britain.",
     [
      "فاش تسالات لمعركة فرنسا، بدات ألمانيا كتوجد راسها باش تستعمر جزيرة بريطانيا."
     ]
    ],
    [
     "Say in Moroccan Darija: After the dam was built in 1963, the seasonal floods stopped.",
     [
      "من بعد ما تبنى السد عام 1963، توقفت الفيضانات الموسمية."
     ]
    ],
    [
     "Say in Moroccan Darija: The programme started at 8:30 in the evening, local time.",
     [
      "بدا لبرنامج مع 8:30 دلعشية بالتوقيت لمحلي."
     ]
    ]
   ],
   "mistake": [
    "من بعد تبنى السد، توقفت الفيضانات",
    "من بعد ما تبنى السد، توقفت الفيضانات",
    "Before a clause with a verb, من بعد takes ما: من بعد ما تبنى السد (after the dam was built). Bare من بعد goes before a noun or stands alone: من بعد السباق."
   ]
  },
  "dialogue": {
   "title": "A career, step by step",
   "lines": [
    [
     "A",
     "شنو وقع في عام 1956؟",
     "shnu wqaʿ f ʿām 1956? — What happened in 1956?"
    ],
    [
     "B",
     "في عام 1956 انتقل سلانيا إلى السويد.",
     "f ʿām 1956 ntaqal Slania ila s-Swīd — In 1956 Słania moved to Sweden."
    ],
    [
     "A",
     "وإمتى بدا الخدمة مع مكتب البريد؟",
     "w imta bda l-khidma mʿa mktab l-barīd? — And when did he begin work with the post office?"
    ],
    [
     "B",
     "بدا الخدمة مع مكتب البريد السويدي بعد ثلاث سنين، ومن بعد ولى المسؤول على تصميم ونقش القطع النقدية.",
     "bda l-khidma mʿa mktab l-barīd s-swīdi bʿd tlāt snīn, w mn baʿd wlla l-masʾūl ʿla taṣmīm w naqsh l-qiṭaʿ n-naqdiyya — He began work with the Swedish Post Office three years later, and then became the one in charge of designing and engraving coins."
    ],
    [
     "A",
     "وقبل ما يمشي للسويد، فين كان خدام؟",
     "w qbəl ma ymshi l-s-Swīd, fīn kān khddām? — And before he went to Sweden, where was he working?"
    ],
    [
     "B",
     "قبل، خدم في بلاد أخرى.",
     "qbəl, khdəm f blād ukhra — Before that, he worked in another country."
    ],
    [
     "A",
     "وبقى في السويد فترة طويلة؟",
     "w bqa f s-Swīd fatra ṭwīla? — And did he stay in Sweden a long time?"
    ],
    [
     "B",
     "إيه، بقى تما فترة طويلة.",
     "īh, bqa tmma fatra ṭwīla — Yes, he stayed there a long time."
    ]
   ],
   "qs": [
    {
     "q": "Where did Słania move in 1956?",
     "a": [
      "Sweden",
      "To Sweden"
     ]
    },
    {
     "q": "What did he become after starting at the post office?",
     "a": [
      "The person in charge of designing and engraving coins",
      "Chief engraver"
     ]
    },
    {
     "q": "Where did he work before Sweden?",
     "a": [
      "In another country",
      "Another country"
     ]
    }
   ]
  },
  "text": {
   "title": "An engraver's life",
   "kind": "Story",
   "paras": [
    [
     "في عام 1956 انتقل سلانيا إلى السويد وبدا الخدمة مع مكتب البريد السويدي بعد ثلاث سنين، ومن بعد ولى المسؤول على تصميم ونقش القطع النقدية. كتتميز أعماله بجودة وتفاصيل مميزة.",
     "f ʿām 1956 ntaqal Slania ila s-Swīd w bda l-khidma mʿa mktab l-barīd s-swīdi bʿd tlāt snīn, w mn baʿd wlla l-masʾūl ʿla taṣmīm w naqsh l-qiṭaʿ n-naqdiyya. kttmayyaz aʿmāluh b-jawda w tafāṣīl mumayyaza — In 1956 Słania moved to Sweden and began work with the Swedish Post Office three years later, and then became the one in charge of designing and engraving coins. His work is distinguished by its quality and distinctive detail."
    ],
    [
     "بعض الناس تخصصوا في جمع أعماله فقط. من بعد، ولى واحد من \"الأسماء المعروفة\" القليلة للغاية من بين هواة جمع الطوابع.",
     "baʿḍ n-nās takhaṣṣaṣu f jamʿ aʿmāluh faqaṭ. mn baʿd, wlla wāḥd mn l-asmāʾ l-maʿrūfa l-qalīla li-l-ghāya mn bīn huwāt jamʿ ṭ-ṭawābiʿ — Some people specialise in collecting his work alone. Afterwards, he became one of the very few household names among stamp collectors."
    ],
    [
     "قبل ما يمشي للسويد، خدم في بلاد أخرى، وبقى تما فترة طويلة. فاش تسالات هاد الفترة، بدا حياة جديدة في السويد.",
     "qbəl ma ymshi l-s-Swīd, khdəm f blād ukhra, w bqa tmma fatra ṭwīla. fāsh tsālāt hād l-fatra, bda ḥayāt jdīda f s-Swīd — Before he went to Sweden, he worked in another country and stayed there a long time. When that period ended, he began a new life in Sweden."
    ]
   ],
   "qs": [
    {
     "q": "In which year did he move to Sweden?",
     "a": [
      "1956",
      "In 1956"
     ]
    },
    {
     "q": "What is his work known for?",
     "a": [
      "Its quality and distinctive detail",
      "Quality and detail"
     ]
    },
    {
     "q": "What did he do before moving to Sweden?",
     "a": [
      "He worked in another country for a long time",
      "Worked in another country"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "اللي: the one who, the thing that",
  "goal": "Describe people and things with a relative clause introduced by اللي, including clauses that need a pronoun pointing back to the noun.",
  "can": [
   "Attach a relative clause to a noun with اللي / لي",
   "Keep a resumptive pronoun inside the clause (الدولة اللي مشالها)",
   "Use اللي on its own: هاداك لّي, كاع الي, هو اللي"
  ],
  "words": [
   [
    "اللي",
    "who, which, that (relative)",
    "particle",
    "lli"
   ],
   [
    "لي",
    "who, which (variant of اللي)",
    "particle",
    "li"
   ],
   [
    "هاداك لّي",
    "the one who",
    "phrase",
    "hādāk lli"
   ],
   [
    "اللاعب",
    "the player",
    "n",
    "l-lāʿib"
   ],
   [
    "المنظمة",
    "the organisation",
    "n",
    "l-munaḏḏama"
   ],
   [
    "معروفة",
    "known, well-known (f.)",
    "adj",
    "maʿrūfa"
   ],
   [
    "عضو",
    "member",
    "n",
    "ʿuḍw"
   ],
   [
    "الشيفور",
    "the driver",
    "n",
    "sh-shīfūr"
   ],
   [
    "الشاحنة",
    "the truck, the lorry",
    "n",
    "sh-shāḥina"
   ],
   [
    "جروح",
    "wounds, injuries",
    "n",
    "jrūḥ"
   ],
   [
    "الحادث",
    "the accident",
    "n",
    "l-ḥādit"
   ],
   [
    "ضربات",
    "strokes, blows",
    "n",
    "ḍarbāt"
   ],
   [
    "المجلات",
    "the magazines",
    "n",
    "l-majallāt"
   ],
   [
    "موجودة",
    "present, available, found (f.)",
    "adj",
    "mawjūda"
   ]
  ],
  "grammar": {
   "title": "Relative clauses with اللي",
   "summary": "One invariable word, اللي, introduces every relative clause: الشيفور ديال الشاحنة لي عندو 64 عام ماتصابش جروح — the truck driver who is 64 was not injured.",
   "body": [
    "Darija builds a relative clause with a single word, **اللي** (also spelt **لي** or **لّي**), placed after the noun it describes, in line with the Noun–Relative clause order WALS documents for the language. It never changes for gender or number: الشيفور ديال الشاحنة **لي** عندو 64 عام (the truck driver who is 64), المنظمة **اللي** معروفة اليوم بالاتحاد الأوروبي (the organisation which is known today as the European Union), لبيسي ولبورطابل **اللي** تسرقو (the laptop and phone that were stolen).",
    "Inside the clause the verb agrees with the noun just as it would in an ordinary sentence: اللعاب **اللي تياخد** ضربات قلال ... **تيربح** — 'the player who takes the fewest strokes wins'; الكتب والمجلات **اللي كتهضر** على البقاء على قيد الحياة في البرية موجودة فكل بلاصة — 'the books and magazines that talk about survival in the wild are found everywhere'. The ka-/ta- present is kept inside the clause.",
    "When the noun is not the subject of the clause but something the clause points to, Darija keeps a pronoun inside the clause that refers back to it: الدولة **اللي مشالها** لمسافر — 'the country that the traveller went to (literally: went to-it)'; فهاذ الفترة **اللي دوزها** مع الفريق، سجل 403 هدف — 'in this period that he spent (it) with the team, he scored 403 goals'. English drops that pronoun; Darija needs it.",
    "**اللي** can also stand without a noun, meaning 'the one who' or 'whatever': **هاداك لّي** كيشد الحُكم كيمشي مباشره للجيش — 'the one who takes the throne goes straight into the army'; **كاع الي** كنقوله للناس هو أنك تعاملنا بنفس الطريقة — 'all that I say to people is that you treat us the same way'. The same word builds the focusing pattern X **هو اللي**: لعضو الرئيسي نتاع نظم دوران الدم هو القلب، **وهو اللي** تيضخ الدم — 'the main organ of the circulatory system is the heart, and it is the one that pumps the blood'."
   ],
   "ex": [
    [
     "اللعاب اللي تياخد ضربات قلال، ولا تيجري باش يمكل الدورة، تيربح.",
     "l-laʿʿāb lli tyākhud ḍarbāt qlāl, wlla tyjri bāsh ykəmməl d-dawra, tyrbəḥ — The player who takes the fewest strokes, or swings, to complete the course wins."
    ],
    [
     "في عام 1957 ولات لوكسمبورغ عضو مؤسس في المنظمة اللي معروفة اليوم بالاتحاد الأوروبي.",
     "f ʿām 1957 wlāt Luksumbūrg ʿuḍw muʾassis f l-munaḏḏama lli maʿrūfa l-yūm b-l-ittiḥād l-ʾūrubbi — In 1957 Luxembourg became a founding member of the organisation which is today known as the European Union."
    ],
    [
     "الشيفور ديال الشاحنة لي عندو 64رَبْعَة أو ستين عام ماتصابش جروح فْ الحادث.",
     "sh-shīfūr dyāl sh-shāḥina li ʿndu rbʿa w sttīn ʿām ma-tṣābsh jrūḥ f l-ḥādit — The truck driver, who is 64 years old, was not injured in the accident."
    ],
    [
     "رجعو لبوليس نتاع مادهيا براديش لبيسي ولبورطابل اللي تسرقو.",
     "rjjʿu l-būlīs ntāʿ Madhya Pradesh l-pīsī w l-būrṭābl lli tsərqu — The Madhya Pradesh police recovered the laptop and mobile phone that were stolen."
    ],
    [
     "لعضو الرئيسي نتاع نظم دوران الدم هو القلب، وهو اللي تيضخ الدم.",
     "l-ʿuḍw r-raʾīsi ntāʿ nuḏum dawarān d-damm huwa l-qalb, w huwa lli tyḍukhkh d-damm — The main organ of the circulatory system is the heart, and it is the one that pumps the blood."
    ],
    [
     "هاد لإجراءات كتعتامد على شنو هي الدولة اللي مشالها ولا غيمشيلها لمسافر.",
     "hād l-ijrāʾāt ktaʿtāmad ʿla shnu hiya d-dawla lli mshālha wlla ghaymshīlha l-musāfir — These requirements depend on which country the traveller has gone to or will go to."
    ]
   ],
   "drills": [
    [
     "Say in Moroccan Darija: The player who takes the fewest strokes wins.",
     [
      "اللعاب اللي تياخد ضربات قلال تيربح."
     ]
    ],
    [
     "Say in Moroccan Darija: The truck driver, who is 64 years old, was not injured in the accident.",
     [
      "الشيفور ديال الشاحنة لي عندو 64 عام ماتصابش جروح فْ الحادث.",
      "الشيفور ديال الشاحنة لي عندو 64 عام ماتصابش جروح ف الحادث."
     ]
    ],
    [
     "Say in Moroccan Darija: The police recovered the laptop and the mobile phone that were stolen.",
     [
      "رجعو لبوليس لبيسي ولبورطابل اللي تسرقو."
     ]
    ],
    [
     "Say in Moroccan Darija: In 1957 Luxembourg became a founding member of the organisation which is today known as the European Union.",
     [
      "في عام 1957 ولات لوكسمبورغ عضو مؤسس في المنظمة اللي معروفة اليوم بالاتحاد الأوروبي."
     ]
    ],
    [
     "Say in Moroccan Darija: Books and magazines that talk about survival in the wild are found everywhere.",
     [
      "الكتب والمجلات اللي كتهضر على البقاء على قيد الحياة في البرية موجودة فكل بلاصة."
     ]
    ],
    [
     "Say in Moroccan Darija: The heart is the one that pumps the blood.",
     [
      "القلب هو اللي تيضخ الدم."
     ]
    ]
   ],
   "mistake": [
    "الدولة اللي مشا لمسافر",
    "الدولة اللي مشالها لمسافر",
    "When the described noun is the place or object inside the clause, Darija keeps a pronoun pointing back to it: مشالها 'went to it'. Without -ها the clause no longer refers to الدولة."
   ]
  },
  "dialogue": {
   "title": "Who did what?",
   "lines": [
    [
     "A",
     "شكون هو اللاعب ديال هاد اليوم؟",
     "shkūn huwa l-lāʿib dyāl hād l-yūm? — Who is today's player?"
    ],
    [
     "B",
     "اللاعب ديال هاد اليوم هو أليكس اوفيتشكين من واشنطن العاصمة.",
     "l-lāʿib dyāl hād l-yūm huwa Alex Ovechkin mn Washington l-ʿāṣima — Today's player is Alex Ovechkin of the Washington Capitals."
    ],
    [
     "A",
     "وهو اللي سجل 403 هدف؟",
     "w huwa lli səjjəl 403 hadaf? — And is he the one who scored 403 goals?"
    ],
    [
     "B",
     "لا، هاداك لّي سجل 403 هدف في 468 مباراة واحد آخر.",
     "lā, hādāk lli səjjəl 403 hadaf f 468 mubārāt wāḥd ākhar — No, the one who scored 403 goals in 468 games is someone else."
    ],
    [
     "A",
     "والشيفور لي كان فالحادث؟",
     "w sh-shīfūr li kān f l-ḥādit? — And the driver who was in the accident?"
    ],
    [
     "B",
     "الشيفور ديال الشاحنة لي عندو 64 عام ماتصابش جروح فْ الحادث.",
     "sh-shīfūr dyāl sh-shāḥina li ʿndu 64 ʿām ma-tṣābsh jrūḥ f l-ḥādit — The truck driver, who is 64 years old, was not injured in the accident."
    ],
    [
     "A",
     "مزيان. لبيسي اللي تسرقو؟",
     "mzyān. l-pīsī lli tsərqu? — Good. The laptop that was stolen?"
    ],
    [
     "B",
     "رجعو لبوليس لبيسي ولبورطابل اللي تسرقو.",
     "rjjʿu l-būlīs l-pīsī w l-būrṭābl lli tsərqu — The police recovered the laptop and the phone that were stolen."
    ]
   ],
   "qs": [
    {
     "q": "Who is today's player?",
     "a": [
      "Alex Ovechkin",
      "Alex Ovechkin of Washington"
     ]
    },
    {
     "q": "Was the truck driver hurt?",
     "a": [
      "No",
      "No, he was not injured"
     ]
    },
    {
     "q": "What did the police recover?",
     "a": [
      "The stolen laptop and mobile phone",
      "The laptop and the phone"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "باش و بسباب: saying why and what for",
  "goal": "Give the purpose of an action with باش and its reason with بسباب, لاحقاش, حيت or على ود, and ask what something is for.",
  "can": [
   "State a purpose with باش + bare prefix verb",
   "Give a reason with بسباب / على ود + noun, or لاحقاش / حيت / لأن + clause",
   "Ask what something is for with لاش and answer with a reason"
  ],
  "words": [
   [
    "باش",
    "so that, in order to",
    "conj",
    "bāsh"
   ],
   [
    "بسباب",
    "because of",
    "prep",
    "b-sbāb"
   ],
   [
    "بسبب",
    "because of (variant spelling)",
    "prep",
    "b-sabab"
   ],
   [
    "لاحقاش",
    "because",
    "conj",
    "lāḥqāsh"
   ],
   [
    "حيت",
    "because, since",
    "conj",
    "ḥīt"
   ],
   [
    "لأن",
    "because (formal)",
    "conj",
    "liʾanna"
   ],
   [
    "على ود",
    "because of, on account of",
    "prep",
    "ʿla wədd"
   ],
   [
    "السبب",
    "the reason, the cause",
    "n",
    "s-sabab"
   ],
   [
    "رخصة",
    "permit, licence",
    "n",
    "rukhṣa"
   ],
   [
    "يتفرجو",
    "they watch",
    "v",
    "ytfərrju"
   ],
   [
    "يحتفلوا",
    "they celebrate",
    "v",
    "yḥtaflu"
   ],
   [
    "الحفلة",
    "the party, the celebration",
    "n",
    "l-ḥafla"
   ],
   [
    "الذكرى",
    "the anniversary",
    "n",
    "d-dikra"
   ],
   [
    "لاش",
    "what for, why",
    "adv",
    "lāsh"
   ]
  ],
  "grammar": {
   "title": "Purpose and reason: باش, بسباب, لاحقاش",
   "summary": "باش introduces a purpose and بسباب a cause: خاصك رخصة باش تدوز اليلة ف سيرينا — you need a permit in order to spend the night at Sirena.",
   "body": [
    "Purpose is **باش** + a verb in its bare prefix form, without ka-: خاصك رخصة **باش تدوز** اليلة ف سيرينا — 'you need a permit to spend the night at Sirena'; الهرم الأعظم تدار **باش يكرم** الفرعون خوفو — 'the great pyramid was made to honour Pharaoh Khufu'. The subject of the باش-verb may differ from the main clause: بزاف دالشاشات لكبيرة تدارت فبلايص مختلفة فروما **باش الناس يتفرجو** فالاحتفال — 'many large screens were set up around Rome so that people could watch the ceremony'.",
    "A reason that is a thing or an event is introduced with **بسباب** (also spelt **بسبب**) followed by a noun: كتعوم ليبرة دلحديد فوق لما **بسباب التوتر السطحي** — 'the steel needle floats on the water because of surface tension'; ويستلر غالية ولكن معروفة **بسباب الألعاب الأولمبية** الشتوية نتاع 2010 — 'Whistler is expensive but well known because of the 2010 Winter Olympics'. **على ود** does the same job: **على ود** نجحوا في تصنيع الغواصات، من بعد الحرب، الألمان مكانوش ثايقين ياخذوا بزاف منها — 'because of their success in building submarines, after the war the Germans were not trusted to have many'.",
    "A reason that is a full clause with its own verb takes **لاحقاش**, **حيت** or the more formal **لأن**: الأسود هي أكثر القطط اجتماعية **لاحقاش تيعيشو** فمجموعات — 'lions are the most social cats because they live in groups'; شي رهبان ألمانيين ختارعو اللغة الإستونية الحرفية **لاحقاش بغاو** يقربو الله من الناس الأصليين — 'some German monks invented written Estonian because they wanted to bring God closer to the native people'; هادشي تيبان منطقي **لأن** الأرض ما كتحسش أنها كتحرك — 'this seems logical because the Earth does not feel as if it is moving'. Here the verb keeps its normal tense and its ka-/ta- prefix (**تيعيشو**).",
    "To ask what something is for, Darija has **لاش** beside the familiar **علاش**: السفاري هي اللي كتجبد السياحة فأفريقيا بشكل كبير وهي **لاش** كيمشيو بزاف دالسياح — 'the safari is what draws tourism to Africa, and it is what many tourists go for'. A reason can also point back to a whole previous sentence with **على ذاكشي السبب** — 'for that reason'."
   ],
   "ex": [
    [
     "خاصك رخصة باش تدوز اليلة ف سيرينا.",
     "khaṣṣk rukhṣa bāsh ddūz l-līla f Sirena — You need a permit to spend the night at Sirena."
    ],
    [
     "بزاف دالشاشات لكبيرة تدارت فبلايص مختلفة فروما باش الناس يتفرجو فالاحتفال.",
     "bzzāf d-sh-shāshāt l-kbīra tdārt f blāyṣ mukhtalifa f Rūma bāsh n-nās ytfərrju f l-iḥtifāl — Several large screens were installed in various places in Rome so that people could watch the ceremony."
    ],
    [
     "كتعوم ليبرة دلحديد فوق لما بسباب التوتر السطحي.",
     "ktʿūm l-ibra d-l-ḥdīd fūq l-ma b-sbāb t-tawattur s-saṭḥi — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "الأسود هي أكثر القطط اجتماعية لاحقاش تيعيشو فمجموعات تيتسماو الزمرة.",
     "l-usūd hiya aktar l-qṭaṭ ijtimāʿiyya lāḥqāsh tyʿīshu f majmūʿāt tytsammāw z-zumra — Lions are the most social cats because they live in groups called prides."
    ],
    [
     "ويستلر غالية ولكن معروفة بسباب الألعاب الأولمبية الشتوية نتاع 2010.",
     "Whistler ghālya walākin maʿrūfa b-sbāb l-alʿāb l-ūlimbiyya sh-shitwiyya ntāʿ 2010 — Whistler is expensive but well known because of the 2010 Winter Olympics."
    ],
    [
     "الحفلة حضر فيها على الأقل شي 100 واحد باش يحتفلوا بالذكرى السنوية الأولى ديال راجل ومراته.",
     "l-ḥafla ḥḍər fīha ʿla l-aqall shi 100 wāḥd bāsh yḥtaflu b-d-dikra s-sanawiyya l-ūla dyāl rājl w mrātu — At least 100 people came to the party to celebrate the first anniversary of a husband and wife."
    ]
   ],
   "drills": [
    [
     "Say in Moroccan Darija: You need a permit to spend the night at Sirena.",
     [
      "خاصك رخصة باش تدوز اليلة ف سيرينا."
     ]
    ],
    [
     "Say in Moroccan Darija: The steel needle floats on top of the water because of surface tension.",
     [
      "كتعوم ليبرة دلحديد فوق لما بسباب التوتر السطحي."
     ]
    ],
    [
     "Say in Moroccan Darija: Lions are the most social cats because they live in groups.",
     [
      "الأسود هي أكثر القطط اجتماعية لاحقاش تيعيشو فمجموعات."
     ]
    ],
    [
     "Say in Moroccan Darija: Whistler is expensive but well known because of the 2010 Winter Olympics.",
     [
      "ويستلر غالية ولكن معروفة بسباب الألعاب الأولمبية الشتوية نتاع 2010."
     ]
    ],
    [
     "Say in Moroccan Darija: Many large screens were installed in Rome so that people could watch the ceremony.",
     [
      "بزاف دالشاشات لكبيرة تدارت فروما باش الناس يتفرجو فالاحتفال."
     ]
    ],
    [
     "Say in Moroccan Darija: The great pyramid was made in order to honour the Pharaoh Khufu.",
     [
      "الهرم الأعظم تدار باش يكرم الفرعون خوفو."
     ]
    ]
   ],
   "mistake": [
    "خاصك رخصة بسباب تدوز اليلة",
    "خاصك رخصة باش تدوز اليلة",
    "بسباب takes a noun (بسباب التوتر السطحي). Before a verb that states a purpose you need باش: باش تدوز اليلة."
   ]
  },
  "dialogue": {
   "title": "Why do I need that?",
   "lines": [
    [
     "A",
     "علاش خاصني رخصة؟",
     "ʿlāsh khaṣṣni rukhṣa? — Why do I need a permit?"
    ],
    [
     "B",
     "خاصك رخصة باش تدوز اليلة ف سيرينا. التراخيص كتحجز مسبقا.",
     "khaṣṣk rukhṣa bāsh ddūz l-līla f Sirena. t-tarākhīṣ ktḥjəz musabbaqan — You need a permit to spend the night at Sirena. Permits are booked in advance."
    ],
    [
     "A",
     "وعلاش ويستلر غالية بزاف؟",
     "w ʿlāsh Whistler ghālya bzzāf? — And why is Whistler so expensive?"
    ],
    [
     "B",
     "ويستلر غالية ولكن معروفة بسباب الألعاب الأولمبية الشتوية نتاع 2010.",
     "Whistler ghālya walākin maʿrūfa b-sbāb l-alʿāb l-ūlimbiyya sh-shitwiyya ntāʿ 2010 — Whistler is expensive but well known because of the 2010 Winter Olympics."
    ],
    [
     "A",
     "وعلاش الحفلة كبيرة هكاك؟",
     "w ʿlāsh l-ḥafla kbīra hakkāk? — And why is the party so big?"
    ],
    [
     "B",
     "الحفلة حضر فيها على الأقل شي 100 واحد باش يحتفلوا بالذكرى السنوية الأولى ديال راجل ومراته.",
     "l-ḥafla ḥḍər fīha ʿla l-aqall shi 100 wāḥd bāsh yḥtaflu b-d-dikra s-sanawiyya l-ūla dyāl rājl w mrātu — At least 100 people came to the party to celebrate a couple's first anniversary."
    ],
    [
     "A",
     "فهمت. وعلاش كاين بزاف دالسياح فأفريقيا؟",
     "fhəmt. w ʿlāsh kāyn bzzāf d-s-suyyāḥ f Ifrīqya? — I see. And why are there so many tourists in Africa?"
    ],
    [
     "B",
     "السفاري هي اللي كتجبد السياحة فأفريقيا بشكل كبير، وهي لاش كيمشيو بزاف دالسياح.",
     "s-safāri hiya lli ktjbəd s-siyāḥa f Ifrīqya b-shakl kbīr, w hiya lāsh kaymshīw bzzāf d-s-suyyāḥ — The safari is what draws tourism to Africa in a big way, and it is what many tourists go for."
    ]
   ],
   "qs": [
    {
     "q": "Why does A need a permit?",
     "a": [
      "To spend the night at Sirena",
      "To stay overnight at Sirena"
     ]
    },
    {
     "q": "Why is Whistler well known?",
     "a": [
      "Because of the 2010 Winter Olympics",
      "The Winter Olympics"
     ]
    },
    {
     "q": "What draws tourists to Africa?",
     "a": [
      "The safari",
      "Safaris"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words in Moroccan Darija about a trip you want to make. Explain why you want to go there (at least two reasons, with بسباب or لاحقاش) and what you have to arrange before you leave and what each step is for (at least two purposes with باش).",
   "sub": "A good answer names the place, gives two reasons using بسباب + noun or لاحقاش + clause, and states two preparations each followed by باش + bare prefix verb; it closes with one sentence of advice using خاصك.",
   "use": [
    "باش",
    "بسباب",
    "لاحقاش"
   ],
   "model": [
    "كاين بزاف دلحوايج خاصك تضربلها لحساب قبل ماتسافر لشي بلاصة. أولاً، خاصك رخصة باش تدوز اليلة ف سيرينا. التراخيص كتحجز مسبقا. ويستلر غالية ولكن معروفة بسباب الألعاب الأولمبية الشتوية نتاع 2010. أنا بغيت نمشي لاحقاش بغيت نشوف السفاري، وهي لاش كيمشيو بزاف دالسياح. وفي جميع الظروف، خاصك تريزيرفي بالتيليفون مباشرة مع شركة الطيران.",
    "Opens with the general point, then gives a purpose with باش, a cause with بسباب + noun and a reason with لاحقاش + clause, and ends with practical advice."
   ]
  }
 },
 {
  "level": "B1",
  "title": "كبر من، أقل، بحال: comparing people, places and things",
  "goal": "Compare two things with adjective + من, pick out the biggest or the most with the elative forms, and say that two things are alike.",
  "can": [
   "Compare with the plain adjective + من (كبر من, غلى من اللازم) and 'even' with حتى من",
   "Use the elative forms أكبر, أكثر, أقل, أقوى for comparatives and superlatives",
   "Express likeness with بحال and نفس, and frame a comparison with بالمقارنة مع"
  ],
  "words": [
   [
    "كبر من",
    "bigger than",
    "phrase",
    "kbər mn"
   ],
   [
    "صغار",
    "small (plural)",
    "adj",
    "ṣghār"
   ],
   [
    "حتى من",
    "even (smaller, bigger) than",
    "phrase",
    "ḥtta mn"
   ],
   [
    "غلى من اللازم",
    "more expensive than necessary",
    "phrase",
    "ghla mn l-lāzim"
   ],
   [
    "الأكبر",
    "the biggest",
    "adj",
    "l-akbar"
   ],
   [
    "أكثر",
    "more; the most",
    "adj",
    "aktar"
   ],
   [
    "أقل",
    "less, fewer",
    "adj",
    "aqall"
   ],
   [
    "أقوى",
    "stronger",
    "adj",
    "aqwa"
   ],
   [
    "بحال",
    "like, just as",
    "prep",
    "bḥāl"
   ],
   [
    "نفس",
    "the same",
    "adj",
    "nafs"
   ],
   [
    "تماما",
    "completely, exactly",
    "adv",
    "tamāman"
   ],
   [
    "الأخرى",
    "the other (f.)",
    "adj",
    "l-ukhra"
   ],
   [
    "بالمقارنة مع",
    "compared with",
    "phrase",
    "b-l-muqārana mʿa"
   ],
   [
    "مختلفة",
    "different, various (f.)",
    "adj",
    "mukhtalifa"
   ]
  ],
  "grammar": {
   "title": "Comparing: adjective + من, the elative, بحال",
   "summary": "A plain adjective plus من makes a comparison: الفوتونات صغار حتى من المادة اللي كتكون الذرات — photons are even smaller than the stuff that makes up atoms.",
   "body": [
    "The everyday comparative keeps the plain adjective and adds **من** (than): ممكن يولي الناتج المحلي الإجمالي للصين **كبر من** ديال امريكا ف عشرين عام — 'China's GDP could become bigger than America's within twenty years'; هاد لختيار غيكون **غلى من اللازم** — 'this option will be more expensive than necessary'. Note **من ديال** for 'than that of': the thing you compare against is simply ديال + its owner.",
    "To say 'even ... than', slip **حتى** in front of من: الفوتونات **صغار حتى من** المادة اللي كتكون الذرات! — 'photons are even smaller than the stuff that makes up atoms!'. The adjective still agrees with its noun (**صغار** is plural, matching الفوتونات), as the Noun–Adjective pattern WALS lists for Darija leads you to expect.",
    "Beside this, Darija uses the Arabic elative forms **أكبر، أكثر، أقل، أقوى، أسهل**: on their own, or after a noun with the article, they are superlatives, and with من they are comparatives. هاذ هي عملية الاستحواذ **الأكبر** في تاريخ إيباي — 'it is the biggest acquisition in eBay's history'; الأسود هي **أكثر** القطط اجتماعية — 'lions are the most social cats'; خدمة لبورطابل **أقوى هنا من** بزاف ديال المناطق **الأخرى** — 'phone service is stronger here than in many other areas'; النظارات دالشمس تكون **أقل** سعراً في البلاد الأجنبية — 'sunglasses are cheaper abroad'. With a pronoun suffix, **أكبرها** means 'the biggest of them': أكبرها جزيرة الملك جورج.",
    "Likeness uses **بحال** (like) and **نفس** (the same), and a whole comparison can be framed with **بالمقارنة مع**: هي شفافة **تماما بحال** الما — 'it is completely transparent, just like water'; أنك تعاملنا **بنفس الطريقة** اللي كنتعاملوا بها معك — 'that you treat us the same way we treat you'; **بالمقارنة مع** معظم المقابر الملكية **الأخرى**، لقبر نتاع توت عنخ آمون ... صغير بزاف — 'compared with most other royal tombs, Tutankhamun's tomb is very small'."
   ],
   "ex": [
    [
     "الفوتونات صغار حتى من المادة اللي كتكون الذرات!",
     "l-fūtūnāt ṣghār ḥtta mn l-mādda lli tkūn d-darrāt — Photons are even smaller than the stuff that makes up atoms!"
    ],
    [
     "ممكن يولي الناتج المحلي الإجمالي للصين كبر من ديال امريكا ف عشرين عام.",
     "mumkin ywlli n-nātij l-maḥalli l-ijmāli l-ṣ-Ṣīn kbər mn dyāl Amrīka f ʿshrīn ʿām — China's GDP could become bigger than America's within twenty years."
    ],
    [
     "هاذ هي عملية الاستحواذ الأكبر في تاريخ إيباي.",
     "hādi hiya ʿamaliyyat l-istiḥwād l-akbar f tārīkh eBay — It is the biggest acquisition in eBay's history."
    ],
    [
     "كتزاد طريفة السفر لكتر من جوج دلمسافرين، إذا هاد لختيار غيكون غلى من اللازم.",
     "ktzād ṭarīfa s-safar l-ktər mn jūj d-l-msāfrīn, ida hād l-khtiyār ghaykūn ghla mn l-lāzim — The fare goes up for more than two passengers, so this option will be more expensive than necessary."
    ],
    [
     "خدمة لبورطابل أقوى هنا من بزاف ديال المناطق الأخرى.",
     "khidmat l-būrṭābl aqwa hna mn bzzāf dyāl l-manāṭiq l-ukhra — Mobile phone service is stronger here than in many other areas."
    ],
    [
     "غادير لحال سلوك دالما. هي شفافة تماما بحال الما.",
     "ghādi ddīr l-ḥāl slūk d-l-ma. hiya shaffāfa tamāman bḥāl l-ma — It is going to behave like water. It is completely transparent, just like water."
    ]
   ],
   "drills": [
    [
     "Say in Moroccan Darija: Photons are even smaller than the stuff that makes up atoms!",
     [
      "الفوتونات صغار حتى من المادة اللي كتكون الذرات!"
     ]
    ],
    [
     "Say in Moroccan Darija: China's GDP could become bigger than America's within twenty years.",
     [
      "ممكن يولي الناتج المحلي الإجمالي للصين كبر من ديال امريكا ف عشرين عام."
     ]
    ],
    [
     "Say in Moroccan Darija: It is the biggest acquisition in eBay's history.",
     [
      "هاذ هي عملية الاستحواذ الأكبر في تاريخ إيباي."
     ]
    ],
    [
     "Say in Moroccan Darija: Lions are the most social cats.",
     [
      "الأسود هي أكثر القطط اجتماعية."
     ]
    ],
    [
     "Say in Moroccan Darija: It is completely transparent, just like water.",
     [
      "هي شفافة تماما بحال الما."
     ]
    ],
    [
     "Say in Moroccan Darija: Mobile phone service is stronger here than in many other areas.",
     [
      "خدمة لبورطابل أقوى هنا من بزاف ديال المناطق الأخرى."
     ]
    ]
   ],
   "mistake": [
    "الناتج ديال الصين كبر ديال امريكا",
    "الناتج ديال الصين كبر من ديال امريكا",
    "The thing you compare against always follows من; 'than America's' is من ديال امريكا, as in كبر من ديال امريكا."
   ]
  },
  "dialogue": {
   "title": "Which is bigger?",
   "lines": [
    [
     "A",
     "ويستلر غالية ولا رخيصة؟",
     "Whistler ghālya wlla rkhīṣa? — Is Whistler expensive or cheap?"
    ],
    [
     "B",
     "غالية. هاد لختيار غيكون غلى من اللازم.",
     "ghālya. hād l-khtiyār ghaykūn ghla mn l-lāzim — Expensive. This option will be more expensive than necessary."
    ],
    [
     "A",
     "وخدمة لبورطابل، مزيانة؟",
     "w khidmat l-būrṭābl, mzyāna? — And phone service, is it good?"
    ],
    [
     "B",
     "خدمة لبورطابل أقوى هنا من بزاف ديال المناطق الأخرى.",
     "khidmat l-būrṭābl aqwa hna mn bzzāf dyāl l-manāṭiq l-ukhra — Phone service is stronger here than in many other areas."
    ],
    [
     "A",
     "والنظارات دالشمس، غالية حتى هي؟",
     "w n-nḏāḏar d-sh-shəms, ghālya ḥtta hiya? — And sunglasses, are they expensive too?"
    ],
    [
     "B",
     "لا، ممكن أن النظارات دالشمس تكون أقل سعراً في البلاد الأجنبية.",
     "lā, mumkin anna n-nḏāḏar d-sh-shəms tkūn aqall siʿran f l-blād l-ajnabiyya — No, sunglasses can be cheaper in foreign countries."
    ],
    [
     "A",
     "وشنو هي أكبر جزيرة؟",
     "w shnu hiya akbar jazīra? — And what is the biggest island?"
    ],
    [
     "B",
     "أكبرها جزيرة الملك جورج. هي كبيرة بزاف بالمقارنة مع الجزر الأخرى.",
     "akbarha jazīrat l-malik George. hiya kbīra bzzāf b-l-muqārana mʿa l-juzur l-ukhra — The biggest of them is King George Island. It is very big compared with the other islands."
    ]
   ],
   "qs": [
    {
     "q": "Is Whistler cheap?",
     "a": [
      "No, it is expensive",
      "No"
     ]
    },
    {
     "q": "Where are sunglasses cheaper?",
     "a": [
      "In foreign countries",
      "Abroad"
     ]
    },
    {
     "q": "Which is the biggest island?",
     "a": [
      "King George Island"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "تدارت، كيتسمى: the passive with t-",
  "goal": "Report what was done, built, stolen or published without naming who did it, using the t- passive and the impersonal frames of news Darija.",
  "can": [
   "Form the passive with the t- prefix and make it agree with the thing acted on (تدارت, تبناو)",
   "Use the habitual and future passive (كتحجز, كيتسمى, غادي تنشر)",
   "Use impersonal frames: يمكن اعتبار, تم + verbal noun, كيدار ليها"
  ],
  "words": [
   [
    "تدارت",
    "was made, was done (f.)",
    "v",
    "tdārt"
   ],
   [
    "تبنات",
    "was built (f.)",
    "v",
    "tbnāt"
   ],
   [
    "تبناو",
    "were built (pl.)",
    "v",
    "tbnāw"
   ],
   [
    "تسرقو",
    "were stolen",
    "v",
    "tsərqu"
   ],
   [
    "تحيدات",
    "was removed, was taken away (f.)",
    "v",
    "tḥaydāt"
   ],
   [
    "كيتسمى",
    "is called",
    "v",
    "kaytsəmma"
   ],
   [
    "تيتسماو",
    "are called",
    "v",
    "tytsammāw"
   ],
   [
    "كتحجز",
    "are reserved, get booked",
    "v",
    "ktḥjəz"
   ],
   [
    "كتتسخدم",
    "are used",
    "v",
    "kttstkhdəm"
   ],
   [
    "تعطى",
    "was given",
    "v",
    "tʿṭa"
   ],
   [
    "تدمر",
    "was destroyed",
    "v",
    "tdəmmər"
   ],
   [
    "تصممات",
    "was designed (f.)",
    "v",
    "tṣammāt"
   ],
   [
    "يمكن اعتبار",
    "can be considered",
    "phrase",
    "yumkin iʿtibār"
   ],
   [
    "مسبقا",
    "in advance, beforehand",
    "adv",
    "musabbaqan"
   ]
  ],
  "grammar": {
   "title": "Passive and impersonal constructions",
   "summary": "A t- prefix turns a verb passive and the doer drops out: السيارة تحيدات من بلاصة الكسيدة — the car was removed from the scene of the accident.",
   "body": [
    "Darija turns a verb passive by putting **t-** in front of it (written **ت** or **تّ**): دار 'did, made' becomes **تدار** 'was made'; بنى 'built' becomes **تبنات** 'was built'; سرق 'stole' becomes **تسرقو** 'were stolen'; حيد 'removed' becomes **تحيدات** 'was removed'. The agent is simply left out: السيارة **تحيدات** من بلاصة الكسيدة — 'the car was removed from the scene of the accident'; رجعو لبوليس لبيسي ولبورطابل اللي **تسرقو** — 'the police recovered the laptop and phone that were stolen'.",
    "The passive verb agrees with the thing acted on, which now carries the subject marking WALS notes on the Darija verb: **تدارت** الإصلاحات لقتصادية اللولة فلوقت نتاع دينغ شياوبينغ — feminine singular with الإصلاحات, 'the first economic reforms were made under Deng Xiaoping'; لقبور والمعابد **تبناو** باش يكرمو عيالات خوفو — plural, 'the tombs and temples were built to honour Khufu's wives'; واغونوايز **تّبنات** فالنّكليز — 'wagonways were built in England'.",
    "For a habitual or general passive, the ka-/ta- present prefix goes in front of the t-: التراخيص **كتحجز** مسبقا — 'permits are reserved in advance'; **كتتسخدم** لبيسيات اليوم باش تعالج التصاور والفيديوات — 'computers today are used to process pictures and videos'; فمجموعات **تيتسماو** الزمرة — 'in groups that are called prides'; **كيتسمى** لخضر — 'it is called the green'. The future takes غادي: نتائج التخطيط التحليلي **غادي تنشر** فالسيت العمومي — 'the results of the analysis will be published on the public website'.",
    "Where no doer is named at all, Darija also has impersonal frames: **يمكن اعتبار** الذرة واحدة من الأساسيات لكل مادة — 'the atom can be considered one of the basic building blocks of all matter'; 1,400 دلأشخاص اللي **تم استطلاعهم** — '1,400 people who were surveyed' (**تم** + verbal noun, a formal newsroom pattern); **كيدار ليها الكود** — 'they are encrypted', literally 'the code is done to them'. The Standard Arabic internal passive, as in **خُلِق** كل شيء في الكون من مادة ('everything in the universe was created from matter'), belongs to formal written passages."
   ],
   "ex": [
    [
     "واغونوايز تّبنات فالنّكليز فاللّول ديال القرن سطاش (16).",
     "Wagonways tbnāt f n-Nglīz f l-lūl dyāl l-qarn sṭāsh — Wagonways were built in England as early as the 16th century."
    ],
    [
     "تدارت الإصلاحات لقتصادية اللولة فلوقت نتاع دينغ شياوبينغ.",
     "tdārt l-iṣlāḥāt l-qtiṣādiyya l-lūla f l-wqt ntāʿ Deng Xiaoping — The first economic reforms were made in Deng Xiaoping's time."
    ],
    [
     "كتتسخدم لبيسيات اليوم باش تعالج التصاور والفيديوات.",
     "kttstkhdəm l-pīsiyāt l-yūm bāsh tʿālj t-tṣāwr w l-vidyuwāt — Computers today are used to process pictures and videos."
    ],
    [
     "السيارة تحيدات من بلاصة الكسيدة في نفس اليوم.",
     "s-sayyāra tḥaydāt mn blāṣa l-ksīda f nafs l-yūm — The car was removed from the scene of the accident on the same day."
    ],
    [
     "نتائج التخطيط التحليلي غادي تنشر فالسيت العمومي.",
     "natāʾij t-takhṭīṭ t-taḥlīli ghādi tnshər f s-sīt l-ʿumūmi — The results of the plotting analysis will be published on the public website."
    ],
    [
     "يمكن اعتبار الذرة واحدة من الأساسيات لكل مادة.",
     "yumkin iʿtibār d-darra wāḥda mn l-asāsiyāt l-kull mādda — The atom can be considered one of the fundamental building blocks of all matter."
    ]
   ],
   "drills": [
    [
     "Say in Moroccan Darija: Wagonways were built in England in the 16th century.",
     [
      "واغونوايز تّبنات فالنّكليز فاللّول ديال القرن سطاش.",
      "واغونوايز تبنات فالنكليز فاللول ديال القرن سطاش."
     ]
    ],
    [
     "Say in Moroccan Darija: The first economic reforms were made in Deng Xiaoping's time.",
     [
      "تدارت الإصلاحات لقتصادية اللولة فلوقت نتاع دينغ شياوبينغ."
     ]
    ],
    [
     "Say in Moroccan Darija: Computers today are used to process pictures and videos.",
     [
      "كتتسخدم لبيسيات اليوم باش تعالج التصاور والفيديوات."
     ]
    ],
    [
     "Say in Moroccan Darija: The car was removed from the scene of the accident.",
     [
      "السيارة تحيدات من بلاصة الكسيدة."
     ]
    ],
    [
     "Say in Moroccan Darija: Permits are reserved in advance.",
     [
      "التراخيص كتحجز مسبقا."
     ]
    ],
    [
     "Say in Moroccan Darija: The atom can be considered one of the fundamental building blocks of all matter.",
     [
      "يمكن اعتبار الذرة واحدة من الأساسيات لكل مادة."
     ]
    ]
   ],
   "mistake": [
    "الإصلاحات دارت فلوقت نتاع دينغ",
    "الإصلاحات تدارت فلوقت نتاع دينغ",
    "Without the t- prefix, دارت means 'she did/made'. The passive 'were made' needs t-: تدارت."
   ]
  },
  "dialogue": {
   "title": "What was done about it?",
   "lines": [
    [
     "A",
     "والسيارة، فين هي دابا؟",
     "w s-sayyāra, fīn hiya dāba? — And the car, where is it now?"
    ],
    [
     "B",
     "السيارة تحيدات من بلاصة الكسيدة في نفس اليوم.",
     "s-sayyāra tḥaydāt mn blāṣa l-ksīda f nafs l-yūm — The car was removed from the scene of the accident the same day."
    ],
    [
     "A",
     "لبيسي ولبورطابل؟",
     "l-pīsī w l-būrṭābl? — The laptop and the phone?"
    ],
    [
     "B",
     "تسرقو، ولكن رجعو لبوليس لبيسي ولبورطابل اللي تسرقو.",
     "tsərqu, walākin rjjʿu l-būlīs l-pīsī w l-būrṭābl lli tsərqu — They were stolen, but the police recovered the laptop and phone that were stolen."
    ],
    [
     "A",
     "وفين غادي تنشر النتائج؟",
     "w fīn ghādi tnshər n-natāʾij? — And where will the results be published?"
    ],
    [
     "B",
     "نتائج التخطيط التحليلي غادي تنشر فالسيت العمومي.",
     "natāʾij t-takhṭīṭ t-taḥlīli ghādi tnshər f s-sīt l-ʿumūmi — The results of the analysis will be published on the public website."
    ],
    [
     "A",
     "والتراخيص؟ كيفاش كتحجز؟",
     "w t-tarākhīṣ? kīfāsh ktḥjəz? — And the permits? How are they booked?"
    ],
    [
     "B",
     "التراخيص كتحجز مسبقا.",
     "t-tarākhīṣ ktḥjəz musabbaqan — Permits are booked in advance."
    ]
   ],
   "qs": [
    {
     "q": "What happened to the car?",
     "a": [
      "It was removed from the scene of the accident",
      "It was taken away"
     ]
    },
    {
     "q": "Did the police get the stolen laptop back?",
     "a": [
      "Yes",
      "Yes, they recovered it"
     ]
    },
    {
     "q": "How are permits booked?",
     "a": [
      "In advance",
      "They are reserved in advance"
     ]
    }
   ]
  },
  "text": {
   "title": "Built, destroyed, used",
   "kind": "Article",
   "paras": [
    [
     "الهرم الأكبر اللي بناه المصريين في القرن الثالث قبل الميلاد هو واحد من بزاف ديال الهياكل الهرمية الكبيرة اللي تبنات على ود تكريم الفرعون الميت. الهرم الأعظم تدار باش يكرم الفرعون خوفو وبزاف دلأهرام الصغار ولقبور والمعابد تبناو باش يكرمو عيالات خوفو والعائلة ديالو.",
     "l-haram l-akbar lli bnāh l-maṣriyyīn f l-qarn t-tālit qbəl l-mīlād huwa wāḥd mn bzzāf dyāl l-hayākil l-haramiyya l-kbīra lli tbnāt ʿla wədd takrīm l-firʿawn l-mayyit. l-haram l-aʿḏam tdār bāsh ykərrem l-firʿawn Khūfū w bzzāf d-l-ahrām ṣ-ṣghār w l-qbūr w l-maʿābid tbnāw bāsh ykərrmu ʿyālāt Khūfū w l-ʿāʾila dyālu — The Great Pyramid, which the Egyptians built in the third century BCE, is one of many large pyramid structures that were built to honour a dead Pharaoh. The great pyramid was made to honour Pharaoh Khufu, and many smaller pyramids, tombs and temples were built to honour Khufu's wives and family."
    ],
    [
     "ولكن واش لمخيلة ديالنا مبنية على الواقع؟ وعلاش تبنات لقلاع ف الأصل؟ وكيفاش تصممات وتبنات؟",
     "walākin wāsh l-mkhayyla dyālna mbniyya ʿla l-wāqiʿ? w ʿlāsh tbnāt l-qlāʿ f l-aṣl? w kīfāsh tṣammāt w tbnāt? — But is our imagination built on reality? Why were castles built in the first place? And how were they designed and built?"
    ],
    [
     "واغونوايز تّبنات فالنّكليز فاللّول ديال القرن سطاش. تدمر لمعبد نتاع أرتيميس اللي كاين ف إيفيسوس ف 21 يوليوز 356 قبل لميلاد بسباب لعافية اللي شعلها هيروستراتوس. كتتسخدم لبيسيات اليوم باش تعالج التصاور والفيديوات.",
     "Wagonways tbnāt f n-Nglīz f l-lūl dyāl l-qarn sṭāsh. tdəmmər l-maʿbad ntāʿ Artemis lli kāyn f Ephesus f 21 yūlyūz 356 qbəl l-mīlād b-sbāb l-ʿāfya lli shʿəlha Herostratus. kttstkhdəm l-pīsiyāt l-yūm bāsh tʿālj t-tṣāwr w l-vidyuwāt — Wagonways were built in England in the 16th century. The temple of Artemis at Ephesus was destroyed on 21 July 356 BCE because of a fire that Herostratus lit. Computers today are used to process pictures and videos."
    ]
   ],
   "qs": [
    {
     "q": "Why were the smaller pyramids, tombs and temples built?",
     "a": [
      "To honour Khufu's wives and family",
      "For Khufu's family"
     ]
    },
    {
     "q": "What destroyed the temple of Artemis?",
     "a": [
      "A fire lit by Herostratus",
      "Arson by Herostratus"
     ]
    },
    {
     "q": "Where were wagonways built in the 16th century?",
     "a": [
      "In England",
      "England"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "واخا … فـ: although, even though, however",
  "goal": "Concede a point and then push back, using واخا clauses, the anaphoric وواخا هكاك, and the formal connectors of written Darija.",
  "can": [
   "Open a concession with واخا / واخا أن and answer it with a ف- clause",
   "Refer back to a whole sentence with وواخا هكاك / وواخا داكشي",
   "Recognise the formal alternatives بالرغم من أن, رغم, ومع ذلك, ومن جهة أخرى, على عكس"
  ],
  "words": [
   [
    "واخا أن",
    "although, even though",
    "conj",
    "wākha anna"
   ],
   [
    "وواخا هكاك",
    "however, nevertheless",
    "phrase",
    "w wākha hakkāk"
   ],
   [
    "وواخا داكشي",
    "even so, still",
    "phrase",
    "w wākha dākshi"
   ],
   [
    "بالرغم من أن",
    "despite the fact that",
    "conj",
    "b-r-raghm mn anna"
   ],
   [
    "رغم",
    "despite, although",
    "prep",
    "raghm"
   ],
   [
    "على الرغم من",
    "in spite of",
    "prep",
    "ʿla r-raghm mn"
   ],
   [
    "ومع ذلك",
    "nevertheless, and yet (formal)",
    "phrase",
    "w maʿa dālik"
   ],
   [
    "ومن جهة أخرى",
    "on the other hand",
    "phrase",
    "w mn jiha ukhra"
   ],
   [
    "على عكس",
    "unlike, contrary to",
    "prep",
    "ʿla ʿaks"
   ],
   [
    "لكن",
    "but (variant of ولكن)",
    "conj",
    "lākin"
   ],
   [
    "مزالة",
    "still, yet (f.)",
    "adv",
    "mazāla"
   ],
   [
    "اختلافات",
    "differences",
    "n",
    "ikhtilāfāt"
   ],
   [
    "معقدة",
    "complicated (f.)",
    "adj",
    "muʿaqqada"
   ],
   [
    "صعيب",
    "difficult, hard",
    "adj",
    "ṣʿīb"
   ]
  ],
  "grammar": {
   "title": "Concession and contrast with واخا",
   "summary": "واخا opens the concession and ف- introduces the answer: واخا كاينة شي حاجة مكتوبة على الظهر دالمستند، فهو ماشي خريطة د لكنز — although something is written on the back of the document, it is not a treasure map.",
   "body": [
    "A concession ('although ...') opens with **واخا** (also **واخّا**), optionally followed by **أن**, and the main clause that answers it is often introduced by **ف-**: **واخا** كاينة شي حاجة مكتوبة على الظهر دالمستند، **فهو** ماشي خريطة د لكنز — 'although something is written on the back of the document, it is not a treasure map'; **واخّا أن** كاع الدول كانت اسكندنافية، **فراه** كانو اختلافات كبيره — 'though all the countries were Scandinavian, there were big differences'.",
    "The واخا-clause may also follow the main statement as an afterthought: يمكن نقولو أنه كيسهل لقراية، **واخا أن** الكتابة معقدة إلى حد ما — 'we can say it makes reading easier, though writing is somewhat complicated'; غير الحيوانات اللي عندها الدماغ (**واخا** ماشي كاع الحيوانات عندهم) — 'only animals have brains (though not all animals do)'.",
    "To concede a whole previous sentence, Darija points back at it with **هكاك** or **داكشي**: **وواخا هكاك**، فنظرا لبطء قنوات التواصل، تقد تتعطل الأنماط في الغرب — 'however, given the slow channels of communication, styles in the West could lag'; **وواخا داكشي**، خود النصيحة من السلطات — 'still, take advice from the authorities'; صعيب باش نفهموه **واخّا هاكاك** — 'yet it is difficult to understand'. Plain contrast between two clauses is **ولكن** or **لكن**: تيخرجو القروش **ولكن** قليل فين تيهاجمو البشر — 'sharks exist, but they rarely attack humans'; والسبانية **مزالة** كتتخد فترونسبور لعمومي — 'yet Spanish is still used on public transport'.",
    "In more formal, news-style Darija the same work is done with Arabic connectors: **بالرغم من أنهم** كيعرفو أنه من مجموعة الإيغور العرقية — 'although they know he is from the Uighur ethnic group'; **رغم انو** جمعة امن تقريبا — 'although Goma is reasonably safe'; **ومع ذلك**، ففي سنة 991 تواجهات إيذلريد بواحد أسطول الفايكينغ — 'however, in 991 Ethelred faced a Viking fleet'; **ومن جهة أخرى** كتكون ظروف الجليد والثلج عادية فبزاف دالدول — 'on the other hand, icy and snowy conditions are normal in many countries'; **على عكس** الطوموبيلات الكبار — 'unlike large vehicles'. Use واخا in speech and these in writing."
   ],
   "ex": [
    [
     "لكن هاشي ماشي صحيح. واخا كاينة شي حاجة مكتوبة على الظهر دالمستند، فهو ماشي خريطة د لكنز.",
     "lākin hāshi māshi ṣḥīḥ. wākha kāyna shi ḥāja mktūba ʿla ḏ-ḏhar d-l-mustanad, f-huwa māshi kharīṭa d l-kanz — But that is not true. Although there is something written on the back of the document, it is not a treasure map."
    ],
    [
     "واخّا أن كاع الدول كانت اسكندنافية، فراه كانو اختلافات كبيره بِين الناس و الملوك و العادات و التاريخ.",
     "wākha anna kāʿ d-duwal kānt skandināwiyya, f-rāh kānu ikhtilāfāt kbīra bīn n-nās w l-mulūk w l-ʿādāt w t-tārīkh — Though all the countries were Scandinavian, there were big differences between the people, the kings, the customs and the history."
    ],
    [
     "يمكن نقولو أنه كيسهل لقراية، واخا أن الكتابة معقدة إلى حد ما.",
     "yumkin nqūlu annahu kaysəhhl l-qrāya, wākha anna l-kitāba muʿaqqada ila ḥadd ma — We can say that it makes reading easier, though writing is somewhat complicated."
    ],
    [
     "وواخا داكشي، خود النصيحة من السلطات، وتبع كاع الإشارات، وانتبه مزيان لتحذيرات السلامة.",
     "w wākha dākshi, khūd n-naṣīḥa mn s-sulṭāt, w tbbəʿ kāʿ l-ishārāt, w ntabeh mzyān l-taḥdīrāt s-salāma — Still, take advice from the authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "تيخرجو القروش ولكن قليل فين تيهاجمو البشر. أغلب القروش تيخافو من البشر وتيعومو بعيد.",
     "tykhurju l-qurūsh walākin qlīl fīn tyhājmu l-bashar. aghlab l-qurūsh tykhāfu mn l-bashar w tyʿūmu bʿīd — Sharks do exist, but they rarely attack humans. Most sharks are afraid of humans and swim away."
    ],
    [
     "ومعرفاتش السلطات سميتو حتى دابا، بالرغم من أنهم كيعرفو أنه من مجموعة الإيغور العرقية.",
     "w ma-ʿrfātsh s-sulṭāt smiytu ḥtta dāba, b-r-raghm mn annahum kayʿrfu annahu mn majmūʿat l-Īghūr l-ʿirqiyya — The authorities still do not know his name, although they know he is from the Uighur ethnic group."
    ]
   ],
   "drills": [
    [
     "Say in Moroccan Darija: Although there is something written on the back of the document, it is not a treasure map.",
     [
      "واخا كاينة شي حاجة مكتوبة على الظهر دالمستند، فهو ماشي خريطة د لكنز."
     ]
    ],
    [
     "Say in Moroccan Darija: Though all the countries were Scandinavian, there were big differences.",
     [
      "واخّا أن كاع الدول كانت اسكندنافية، فراه كانو اختلافات كبيره.",
      "واخا أن كاع الدول كانت اسكندنافية، فراه كانو اختلافات كبيره."
     ]
    ],
    [
     "Say in Moroccan Darija: Still, take advice from the authorities and obey all signs.",
     [
      "وواخا داكشي، خود النصيحة من السلطات، وتبع كاع الإشارات."
     ]
    ],
    [
     "Say in Moroccan Darija: Sharks do exist, but they rarely attack humans.",
     [
      "تيخرجو القروش ولكن قليل فين تيهاجمو البشر."
     ]
    ],
    [
     "Say in Moroccan Darija: Time is all around us wherever you go, yet it is difficult to understand.",
     [
      "الوقت كابنا فينما مشيتي، واخّا هاكاك صعيب باش نفهموه.",
      "الوقت كابنا فينما مشيتي، واخا هاكاك صعيب باش نفهموه."
     ]
    ],
    [
     "Say in Moroccan Darija: The authorities still do not know his name, although they know he is from the Uighur ethnic group.",
     [
      "ومعرفاتش السلطات سميتو حتى دابا، بالرغم من أنهم كيعرفو أنه من مجموعة الإيغور العرقية."
     ]
    ]
   ],
   "mistake": [
    "واخا كاينة شي حاجة مكتوبة، ولكن هو ماشي خريطة د لكنز",
    "واخا كاينة شي حاجة مكتوبة، فهو ماشي خريطة د لكنز",
    "In the attested pattern the clause that answers واخا is introduced by ف- (فهو، فراه), not by a second contrast word; واخا already carries the 'although'."
   ]
  },
  "dialogue": {
   "title": "Is it a treasure map?",
   "lines": [
    [
     "A",
     "واش هادي خريطة د لكنز؟",
     "wāsh hādi kharīṭa d l-kanz? — Is this a treasure map?"
    ],
    [
     "B",
     "لا. واخا كاينة شي حاجة مكتوبة على الظهر دالمستند، فهو ماشي خريطة د لكنز.",
     "lā. wākha kāyna shi ḥāja mktūba ʿla ḏ-ḏhar d-l-mustanad, f-huwa māshi kharīṭa d l-kanz — No. Although something is written on the back of the document, it is not a treasure map."
    ],
    [
     "A",
     "ولكن كاينة شي حاجة مكتوبة!",
     "walākin kāyna shi ḥāja mktūba! — But there is something written!"
    ],
    [
     "B",
     "إيه، ولكن كتهضر على شي حاجة أخرى.",
     "īh, walākin kthḍər ʿla shi ḥāja ukhra — Yes, but it talks about something else."
    ],
    [
     "A",
     "وواش القروش خطيرة فهاد البحر؟",
     "w wāsh l-qurūsh khaṭīra f hād l-bḥar? — And are the sharks dangerous in this sea?"
    ],
    [
     "B",
     "تيخرجو القروش ولكن قليل فين تيهاجمو البشر. أغلب القروش تيخافو من البشر.",
     "tykhurju l-qurūsh walākin qlīl fīn tyhājmu l-bashar. aghlab l-qurūsh tykhāfu mn l-bashar — Sharks do exist, but they rarely attack humans. Most sharks are afraid of humans."
    ],
    [
     "A",
     "يعني ما كاين حتى خطر؟",
     "yaʿni ma kāyn ḥtta khaṭar? — So there is no danger at all?"
    ],
    [
     "B",
     "وواخا داكشي، خود النصيحة من السلطات، وتبع كاع الإشارات.",
     "w wākha dākshi, khūd n-naṣīḥa mn s-sulṭāt, w tbbəʿ kāʿ l-ishārāt — Even so, take advice from the authorities and obey all the signs."
    ]
   ],
   "qs": [
    {
     "q": "Is the document a treasure map?",
     "a": [
      "No",
      "No, although something is written on the back"
     ]
    },
    {
     "q": "Do sharks often attack humans?",
     "a": [
      "No, rarely",
      "Rarely"
     ]
    },
    {
     "q": "What does B advise in the end?",
     "a": [
      "Take advice from the authorities and obey all signs",
      "Follow the authorities' advice"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–150 words in Moroccan Darija weighing up a place you know well: what is good about it and what is not. Use at least two concessive sentences with واخا or واخا أن (each answered by a ف- clause), one sentence that refers back with وواخا هكاك, and one plain contrast with ولكن.",
   "sub": "A good answer names the place, states one advantage and one drawback in واخا … فـ sentences, mentions a difference with اختلافات, and ends with a balanced conclusion introduced by وواخا هكاك.",
   "use": [
    "واخا أن",
    "وواخا هكاك",
    "اختلافات"
   ],
   "model": [
    "ويستلر غالية ولكن معروفة بسباب الألعاب الأولمبية الشتوية نتاع 2010. واخا أن كاع الدول كانت اسكندنافية، فراه كانو اختلافات كبيره بِين الناس و الملوك و العادات و التاريخ. والغريب أنه باين أن خدمة لبورطابل أقوى هنا من بزاف ديال المناطق الأخرى. وواخا هكاك، خود النصيحة من السلطات، وتبع كاع الإشارات. تيخرجو القروش ولكن قليل فين تيهاجمو البشر.",
    "Alternates advantage and drawback, uses واخا أن with a ف- answer, points back to the whole argument with وواخا هكاك, and keeps ولكن for simple contrast."
   ]
  },
  "situations": [
   {
    "prompt": "You are chatting with a friend and want to concede a point in speech: although all the countries were Scandinavian, there were big differences.",
    "criteria": [
     "Uses واخا أن in speech",
     "Introduces the main clause with ف-",
     "Says there were big differences"
    ],
    "model": [
     "واخّا أن كاع الدول كانت اسكندنافية، فراه كانو اختلافات كبيره بِين الناس و الملوك و العادات و التاريخ.",
     "Though all the countries were Scandinavian, there were big differences between the people, the kings, the customs and the history."
    ],
    "evidence": [
     "واخّا أن كاع الدول كانت اسكندنافية، فراه كانو اختلافات كبيره بِين الناس و الملوك و العادات و التاريخ.",
     "Though all the countries were Scandinavian, there were big differences between the people, the kings, the customs and the history."
    ]
   },
   {
    "prompt": "You are writing a news report saying the authorities still do not know a man's name, although they know he is from the Uighur ethnic group. Use the written connector.",
    "criteria": [
     "Uses بالرغم من أنهم, not واخا",
     "Says the authorities do not know his name",
     "Says they know his ethnic group"
    ],
    "model": [
     "ومعرفاتش السلطات سميتو حتى دابا، بالرغم من أنهم كيعرفو أنه من مجموعة الإيغور العرقية.",
     "The authorities still do not know his name, although they know he is from the Uighur ethnic group."
    ],
    "evidence": [
     "ومعرفاتش السلطات سميتو حتى دابا، بالرغم من أنهم كيعرفو أنه من مجموعة الإيغور العرقية.",
     "The authorities still do not know his name, although they know he is from the Uighur ethnic group."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "بنسبة، بمعدل، كلما: describing numbers and trends precisely",
  "goal": "Report quantities, rates, changes and correlations with the precision of a news or research text, naming the source and the uncertainty of each figure.",
  "can": [
   "Give exact and approximate quantities with تقريبا, شي, على الأقل, كتر من, زايدة على",
   "State the size and baseline of a change with بنسبة … فالمية, بضعف, على سنة, من ديك لوقت",
   "Express rates with بسرعة and على بعد, correlations with كلما … كلما, and sources with قدّرت and كتشير التقديرات"
  ],
  "words": [
   [
    "بنسبة",
    "by (a proportion of), by … per cent",
    "prep",
    "b-nisbat"
   ],
   [
    "فالمية",
    "per cent",
    "phrase",
    "f-l-miya"
   ],
   [
    "بمعدل",
    "at an average of, at a rate of",
    "prep",
    "b-muʿaddal"
   ],
   [
    "بضعف",
    "by a factor of, -fold",
    "prep",
    "b-ḍuʿf"
   ],
   [
    "كلما",
    "the more …; whenever",
    "conj",
    "kullama"
   ],
   [
    "على الأقل",
    "at least",
    "phrase",
    "ʿla l-aqall"
   ],
   [
    "كتر من",
    "more than",
    "phrase",
    "ktər mn"
   ],
   [
    "زايدة على",
    "exceeding, over (f.)",
    "phrase",
    "zāyda ʿla"
   ],
   [
    "على بعد",
    "at a distance of",
    "prep",
    "ʿla buʿd"
   ],
   [
    "بسرعة",
    "at a speed of",
    "prep",
    "b-surʿat"
   ],
   [
    "كبر",
    "grew, increased",
    "v",
    "kbər"
   ],
   [
    "وصت",
    "reached (f.)",
    "v",
    "wṣət"
   ],
   [
    "قدّرت",
    "estimated (f.)",
    "v",
    "qaddrat"
   ],
   [
    "التقديرات",
    "the estimates",
    "n",
    "t-taqdīrāt"
   ],
   [
    "عدد",
    "number, count",
    "n",
    "ʿadad"
   ]
  ],
  "grammar": {
   "title": "Precise description of data and trends",
   "summary": "A change is measured with بـ and set against a baseline with على سنة: كبر عدد المعارضين بنسبة 8 فالمية على سنة 2008 — the number of opponents grew by 8 per cent compared with 2008.",
   "body": [
    "A precise figure sits directly before its noun, in the Numeral–Noun order WALS records for Darija: 15 جزيرة, 120 كم, 6500 متظاهراً. Approximation is layered on with **تقريبا**, **شي** or both: قتلوا **تقريبا شي** 100,000 من شعب التاينوس — 'they killed around 100,000 Taíno'; كانت عين موراكوت بعيدة **بشي** سبعين كيلومتر — 'the eye of Morakot was about seventy kilometres away'; عالمياً، كاين **تقريباً** 200 منظمة سياحية عاملة — 'worldwide there are roughly 200 tour organisations in operation'. Bounds are **على الأقل** (at least), **كتر من** (more than) and **زايدة على** (exceeding): مساحة **زايدة على** 2.2 مليون كيلومتر مربع — 'an area of over 2.2 million square kilometres'; كيبلغ طول أراضي تركيا **كتر من** 1600 كيلومتر — 'Turkey is more than 1,600 km long'.",
    "The size of a change is attached with **بـ**: **كبر** عدد المعارضين **بنسبة** 8 **فالمية** على سنة 2008 — 'the number of opponents grew by 8 per cent compared with 2008'; من ديك لوقت كبر لقتصاد نتاع الصين **بضعف** تسعين مرة — 'since then China's economy has grown ninety-fold'; الشتا اللي طاحت **بمعدل** 6.34 إنش — 'the rain, which fell at an average of 6.34 inches'. The baseline of a comparison follows **على سنة** (relative to the year …), and the starting point of a trend is **من ديك لوقت** (since then) or **من نهار** + event: لعب فيدال 49 مبارات فالنادي **من نهار** انتقل للعاصمة الكتلانية — 'Vidal has played 49 games for the club since moving to the Catalan capital'.",
    "Rates and positions use **بسرعة** (at a speed of) and **على بعد** (at a distance of), with the unit of time after **ف-** or **في**: غادي يمشي القمر الصناعي **بسرعة** 12.8 كيلومطر **فالثانية** — 'the capsule will travel at 12.8 km per second'; السرعة ديال الريح **وصت** حاليا **لـ** 105 ميل **في الساعة** — 'the wind speed has now reached 105 miles per hour'; كاين الأرخبيل **على بعد** 120 كم شمال شبه الجزيرة — 'the archipelago lies 120 km north of the peninsula'. **وصت لـ** marks the level a measurement has reached.",
    "A relationship between two quantities is a paired **كلما … كلما …**: **كلما** كان رقم نتاع روسبي صغير، **كلما** كانت النجمة أقل نشاط — 'the smaller the Rossby number, the less active the star'. Both halves take كان / كانت plus the adjective, and the second half states the consequence.",
    "Serious description names its source and its uncertainty: **قدّرت** الشرطة **عدد** المتظاهرين **بـ** 6500 متظاهراً — 'police estimated the number of demonstrators at 6,500'; **كتشير التقديرات باللي** الإعصار كيتحرك نحو الصين بسرعة حْداش كيلومتر فالساعة — 'estimates indicate the typhoon is moving towards China at eleven kph'; **على حسب** الراهب بارتولومي دي لاس كاساس — 'according to Friar Bartolomé de las Casas'. A figure that may still move is flagged: عَلْ الأقل 15 واحد لي ماتو، وهاد العدد **يقدر يزيد** — 'at least 15 died, and this number may rise'."
   ],
   "ex": [
    [
     "من بين 1,400 دلأشخاص اللي تم استطلاعهم قبل الانتخابات الفدرالية نتاع 2010، كبر عدد المعارضين لأن أستراليا تولي جمهورية بنسبة 8 فالمية على سنة 2008.",
     "mn bīn 1,400 d-l-ashkhāṣ lli tmm istiṭlāʿhum qbəl l-intikhābāt l-fidirāliyya ntāʿ 2010, kbər ʿadad l-muʿāriḍīn li-anna Ustrālya twlli jumhūriyya b-nisbat 8 f-l-miya ʿla sanat 2008 — Of 1,400 people polled before the 2010 federal election, the number opposing Australia becoming a republic grew by 8 per cent compared with 2008."
    ],
    [
     "من ديك لوقت كبر لقتصاد نتاع الصين بضعف تسعين مرة.",
     "mn dīk l-wqt kbər l-qtiṣād ntāʿ ṣ-Ṣīn b-ḍuʿf tsʿīn marra — Since then, China's economy has grown ninety-fold."
    ],
    [
     "قدّرت الشرطة عدد المتظاهرين بـ 6500 متظاهراً في برلين.",
     "qaddrat sh-shurṭa ʿadad l-mutaḏāhirīn b 6500 mutaḏāhir f Berlīn — In Berlin, police estimated the number of demonstrators at 6,500."
    ],
    [
     "كلما كان رقم نتاع روسبي صغير، كلما كانت النجمة أقل نشاط من حيت لنقلابات لمغناطيسية.",
     "kullama kān raqm ntāʿ Rossby ṣghīr, kullama kānt n-najma aqall nashāṭ mn ḥīt l-nqilābāt l-maghnāṭīsiyya — The smaller the Rossby number, the less active the star is with respect to magnetic reversals."
    ],
    [
     "هو أرخبيل فيه 15 جزيرة منتشرين على مساحة زايدة على 2.2 مليون كيلومتر مربع من المحيط.",
     "huwa arkhabīl fīh 15 jazīra mntashrīn ʿla masāḥa zāyda ʿla 2.2 malyūn kīlūmitr murabbaʿ mn l-muḥīṭ — It is an archipelago of 15 islands spread over an area of more than 2.2 million square kilometres of ocean."
    ],
    [
     "دابا السرعة ديال الريح ديال إعصار فريد وصت حاليا لـ 105 ميل في الساعة (165 كم/ساعة) وراه غادي جهة الشمال الغربي.",
     "dāba s-surʿa dyāl r-rīḥ dyāl iʿṣār Fred wṣət ḥāliyyan l 105 mīl f s-sāʿa (165 km/sāʿa) w rāh ghādi jihat sh-shamāl l-gharbi — Hurricane Fred's wind speed has now reached 105 miles per hour (165 km/h), and it is heading north-west."
    ]
   ],
   "drills": [
    [
     "Say in Moroccan Darija: The number of opponents grew by 8 per cent compared with 2008.",
     [
      "كبر عدد المعارضين بنسبة 8 فالمية على سنة 2008."
     ]
    ],
    [
     "Say in Moroccan Darija: Since then, China's economy has grown ninety-fold.",
     [
      "من ديك لوقت كبر لقتصاد نتاع الصين بضعف تسعين مرة."
     ]
    ],
    [
     "Say in Moroccan Darija: In Berlin, police estimated the number of demonstrators at 6,500.",
     [
      "قدّرت الشرطة عدد المتظاهرين بـ 6500 متظاهراً في برلين.",
      "قدرت الشرطة عدد المتظاهرين بـ 6500 متظاهراً في برلين."
     ]
    ],
    [
     "Say in Moroccan Darija: The smaller the Rossby number, the less active the star.",
     [
      "كلما كان رقم نتاع روسبي صغير، كلما كانت النجمة أقل نشاط."
     ]
    ],
    [
     "Say in Moroccan Darija: The archipelago lies 120 km north of the peninsula.",
     [
      "كاين الأرخبيل على بعد 120 كم شمال شبه الجزيرة."
     ]
    ],
    [
     "Say in Moroccan Darija: At least 15 people died, and this number may rise.",
     [
      "عَلْ الأقل 15 واحد لي ماتو، وهاد العدد يقدر يزيد.",
      "على الأقل 15 واحد لي ماتو، وهاد العدد يقدر يزيد."
     ]
    ]
   ],
   "mistake": [
    "كبر عدد المعارضين 8 فالمية",
    "كبر عدد المعارضين بنسبة 8 فالمية",
    "The size of a change is introduced with بـ: بنسبة 8 فالمية, بضعف تسعين مرة. A bare percentage after the verb is not how the attested sentences do it."
   ]
  },
  "dialogue": {
   "title": "Checking the figures",
   "lines": [
    [
     "A",
     "شحال من واحد مات؟",
     "shḥāl mn wāḥd māt? — How many people died?"
    ],
    [
     "B",
     "عَلْ الأقل 15 واحد لي ماتو، وهاد العدد يقدر يزيد.",
     "ʿl l-aqall 15 wāḥd li mātu, w hād l-ʿadad yqdar yzīd — At least 15 died, and this number may rise."
    ],
    [
     "A",
     "وشحال كانو المتظاهرين في برلين؟",
     "w shḥāl kānu l-mutaḏāhirīn f Berlīn? — And how many demonstrators were there in Berlin?"
    ],
    [
     "B",
     "قدّرت الشرطة عدد المتظاهرين بـ 6500 متظاهراً.",
     "qaddrat sh-shurṭa ʿadad l-mutaḏāhirīn b 6500 mutaḏāhir — Police estimated the number of demonstrators at 6,500."
    ],
    [
     "A",
     "والسرعة ديال الريح؟",
     "w s-surʿa dyāl r-rīḥ? — And the wind speed?"
    ],
    [
     "B",
     "السرعة ديال الريح وصت حاليا لـ 105 ميل في الساعة، وراه غادي جهة الشمال الغربي.",
     "s-surʿa dyāl r-rīḥ wṣət ḥāliyyan l 105 mīl f s-sāʿa, w rāh ghādi jihat sh-shamāl l-gharbi — The wind speed has now reached 105 miles per hour, and it is heading north-west."
    ],
    [
     "A",
     "وعدد المعارضين، كبر ولا نقص؟",
     "w ʿadad l-muʿāriḍīn, kbər wlla nqəṣ? — And the number of opponents, did it grow or shrink?"
    ],
    [
     "B",
     "كبر بنسبة 8 فالمية على سنة 2008.",
     "kbər b-nisbat 8 f-l-miya ʿla sanat 2008 — It grew by 8 per cent compared with 2008."
    ]
   ],
   "qs": [
    {
     "q": "How many people died, according to B?",
     "a": [
      "At least 15",
      "15 or more"
     ]
    },
    {
     "q": "Who estimated the number of demonstrators?",
     "a": [
      "The police",
      "Police"
     ]
    },
    {
     "q": "By how much did the number of opponents grow?",
     "a": [
      "By 8 per cent compared with 2008",
      "8 per cent"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures from the news",
   "kind": "Article",
   "paras": [
    [
     "من بين 1,400 دلأشخاص اللي تم استطلاعهم قبل الانتخابات الفدرالية نتاع 2010، كبر عدد المعارضين لأن أستراليا تولي جمهورية بنسبة 8 فالمية على سنة 2008. من ديك لوقت كبر لقتصاد نتاع الصين بضعف تسعين مرة، وممكن يولي الناتج المحلي الإجمالي للصين كبر من ديال امريكا ف عشرين عام.",
     "mn bīn 1,400 d-l-ashkhāṣ lli tmm istiṭlāʿhum qbəl l-intikhābāt l-fidirāliyya ntāʿ 2010, kbər ʿadad l-muʿāriḍīn li-anna Ustrālya twlli jumhūriyya b-nisbat 8 f-l-miya ʿla sanat 2008. mn dīk l-wqt kbər l-qtiṣād ntāʿ ṣ-Ṣīn b-ḍuʿf tsʿīn marra, w mumkin ywlli n-nātij l-maḥalli l-ijmāli l-ṣ-Ṣīn kbər mn dyāl Amrīka f ʿshrīn ʿām — Of 1,400 people polled before the 2010 federal election, the number opposing Australia becoming a republic grew by 8 per cent compared with 2008. Since then China's economy has grown ninety-fold, and China's GDP could become bigger than America's within twenty years."
    ],
    [
     "هو أرخبيل فيه 15 جزيرة منتشرين على مساحة زايدة على 2.2 مليون كيلومتر مربع من المحيط. كاين الأرخبيل على بعد 120 كم شمال شبه الجزيرة، وأكبرها جزيرة الملك جورج.",
     "huwa arkhabīl fīh 15 jazīra mntashrīn ʿla masāḥa zāyda ʿla 2.2 malyūn kīlūmitr murabbaʿ mn l-muḥīṭ. kāyn l-arkhabīl ʿla buʿd 120 km shamāl shibh l-jazīra, w akbarha jazīrat l-malik George — It is an archipelago of 15 islands spread over an area of more than 2.2 million square kilometres of ocean. The archipelago lies 120 km north of the peninsula, and the largest of them is King George Island."
    ],
    [
     "دابا السرعة ديال الريح ديال إعصار فريد وصت حاليا لـ 105 ميل في الساعة (165 كم/ساعة) وراه غادي جهة الشمال الغربي. كتشير التقديرات باللي الإعصار كيتحرك نحو الصين بسرعة حْداش كيلومتر فالساعة. اعتبارًا من ليلة 9 غشت، كانت عين موراكوت بعيدة بشي سبعين كيلومتر على مقاطعة فوجيان الصينية.",
     "dāba s-surʿa dyāl r-rīḥ dyāl iʿṣār Fred wṣət ḥāliyyan l 105 mīl f s-sāʿa (165 km/sāʿa) w rāh ghādi jihat sh-shamāl l-gharbi. ktshīr t-taqdīrāt b-lli l-iʿṣār kaytḥarrak naḥw ṣ-Ṣīn b-surʿat ḥḍāsh kīlūmitr f s-sāʿa. iʿtibāran mn līlat 9 ghusht, kānt ʿīn Morakot bʿīda b-shi sbʿīn kīlūmitr ʿla muqāṭaʿat Fujian ṣ-ṣīniyya — Hurricane Fred's wind speed has now reached 105 miles per hour (165 km/h) and it is heading north-west. Estimates indicate the typhoon is moving towards China at eleven kilometres per hour. As of the night of 9 August, the eye of Morakot was about seventy kilometres from China's Fujian province."
    ]
   ],
   "qs": [
    {
     "q": "By how much did opposition to an Australian republic grow, and against which year?",
     "a": [
      "By 8 per cent compared with 2008",
      "8 per cent since 2008"
     ]
    },
    {
     "q": "How far north of the peninsula does the archipelago lie?",
     "a": [
      "120 km",
      "About 120 kilometres"
     ]
    },
    {
     "q": "How fast is the typhoon moving towards China?",
     "a": [
      "Eleven kilometres per hour",
      "11 kph"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 120–150 words in Moroccan Darija presenting three figures about your town or country (for example population, prices, distances or speeds). For each, say exactly how much, how it has changed and compared with when, and finish with one relationship stated as كلما … كلما. Flag at least one figure as an estimate or as likely to change.",
   "sub": "A good answer gives three quantified statements with units, measures at least one change with بنسبة … فالمية or بضعف against an على سنة baseline, uses على الأقل or تقريبا for uncertainty, names a source with قدّرت or على حسب, and closes with a كلما … كلما sentence.",
   "use": [
    "بنسبة",
    "على الأقل",
    "كلما"
   ],
   "model": [
    "عالمياً، كاين تقريباً 200 منظمة سياحية عاملة، معظمها كاخدم باستقلالية. كبر عدد المعارضين بنسبة 8 فالمية على سنة 2008، وهاد العدد يقدر يزيد. الحفلة حضر فيها على الأقل شي 100 واحد. كيبلغ طول أراضي تركيا كتر من 1600 كيلومتر و العرض ديالها 800 كيلومتر، على شكل مستطيل تقريبًا. كلما كان رقم نتاع روسبي صغير، كلما كانت النجمة أقل نشاط.",
    "Every figure carries a unit and a hedge (تقريباً, على الأقل), the change is measured with بنسبة against an على سنة baseline, and the closing كلما … كلما sentence turns two numbers into a trend."
   ]
  }
 }
]);
