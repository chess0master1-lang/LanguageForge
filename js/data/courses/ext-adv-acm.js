import { advBlock } from './_adv.js';

// Iraqi Arabic B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ACM = advBlock('acm', 24, [
 {
  "level": "B1",
  "title": "قبل، بعد، لمن: telling events in order",
  "goal": "Narrate a past event in order, saying what happened before, after, during and until.",
  "can": [
   "Order past events with قبل (before) and بعد (after)",
   "Say when something happened with لمن (when) and خلال (during)",
   "Give an end point with لحد (until) and move the story on with بعدين (then)"
  ],
  "words": [
   [
    "بعدين",
    "then, afterwards",
    "adv",
    "baʿdēn"
   ],
   [
    "قبل",
    "before",
    "prep",
    "gabul"
   ],
   [
    "بعد",
    "after",
    "prep",
    "baʿad"
   ],
   [
    "لمن",
    "when (conjunction)",
    "conj",
    "lamman"
   ],
   [
    "خلال",
    "during",
    "prep",
    "khilāl"
   ],
   [
    "لحد",
    "until, up to",
    "prep",
    "li-ḥadd"
   ],
   [
    "فترة",
    "period (of time)",
    "n",
    "fatra"
   ],
   [
    "موعد",
    "appointment, scheduled time",
    "n",
    "mawʿid"
   ],
   [
    "صارت",
    "took place, happened; became (she/it)",
    "v",
    "ṣārat"
   ],
   [
    "انتهت",
    "ended (she/it)",
    "v",
    "intihat"
   ],
   [
    "بده",
    "started (he/it)",
    "v",
    "bida"
   ],
   [
    "اختفت",
    "disappeared (she/it)",
    "v",
    "ikhtifat"
   ],
   [
    "زلزال",
    "earthquake",
    "n",
    "zilzāl"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events: قبل, بعد, لمن, لحد",
   "summary": "Put events in order with قبل and بعد, as in بعد غزو دانلو (baʿad ghazw dānlo) — after the reconquest of the Danelaw.",
   "body": [
    "A story in the past is a chain of past-tense verbs, the forms you met at A2. Two verbs joined by **و** simply follow each other in time: **صارت** المحاكمة بمحكمة برمنغهام الملكية **وانتهت** بــ 3 آب — the trial took place and (then) ended on 3 August. Notice the feminine past ending **-at** on both verbs, because المحاكمة (the trial) is feminine.",
    "**قبل** (before) and **بعد** (after) are prepositions: put them straight in front of a noun. **قبل** \"ذا سيمبسونز\" اشتغل سايمون بعدة عروض — before The Simpsons Simon worked on several shows; شهدت انكلترا فترة طويلة من السّلام **بعد** غزو دانلو — after the reconquest of the Danelaw. **قبل** can also measure time before an event: اختفت **قبل** حوالي عشر دقائق من **موعد** وصولها — it disappeared about ten minutes before its scheduled landing.",
    "**لمن** (when) introduces a whole clause with its own verb: كان القلم الرصاص صديق جيد لهواية من الناس **لمن** ظهر — the pencil was a good friend to many people when it came out. The same word works for general statements in the present: **لمن** تتصل بشخص يبعد آلاف الأميال عنك — when you call someone thousands of miles away.",
    "**خلال** (during) and **لحد** (until) take a noun. أعلنت وسائل الإعلام المحلية انقلاب سيارة إطفاء **خلال** توجهها لإطفاء الحريق — during its trip to put out the fire; the band was due to tour **لحد** يوم 16 أيلول — until 16 September.",
    "To move a story on, start the next sentence with **بعدين** (then) or **وبعدين** (and then), as in the A2 taxi dialogue عدل، **وبعدين** يسرة. To ask for the next step, say **شنو صار بعدين؟** — what happened then?"
   ],
   "ex": [
    [
     "صارت المحاكمة بمحكمة برمنغهام الملكية وانتهت بــ 3 آب.",
     "ṣārat il-muḥākama b-maḥkamat birmingham il-malakiyya w-intihat b-3 āb — The trial took place at Birmingham Crown Court and concluded on August 3."
    ],
    [
     "قبل \"ذا سيمبسونز\" اشتغل سايمون بعدة عروض بشخصيات مختلفة.",
     "gabul \"ḏa simpsons\" ishtighal sāymon b-ʿiddat ʿurūḍ b-shakhṣiyyāt mukhtalifa — Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "وقد شهدت انكلترا فترة طويلة من السّلام بعد غزو دانلو.",
     "w-qad shihdat inkiltra fatra ṭawīla min is-salām baʿad ghazw dānlo — England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "وبعدين، كان القلم الرصاص صديق جيد لهواية من الناس لمن ظهر.",
     "w-baʿdēn, chān il-qalam ir-raṣāṣ ṣadīq jayyid l-hwāya min in-nās lamman ḏ̣ihar — Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "اختفت قبل حوالي عشر دقائق من موعد وصولها للأرض عند اقترابها الثاني.",
     "ikhtifat gabul ḥawāli ʿashir daqāyiq min mawʿid wuṣūlha lil-arḍ ʿind iqtirābha ith-thāni — About ten minutes before it was due to land from its second approach it disappeared."
    ],
    [
     "كان من المقرر لفريق موسيقى الروك القيام بجولة بكل من الولايات المتحدة الأمريكية وكندا لحد يوم 16 أيلول.",
     "chān min il-muqarrar l-farīq mūsīqa ir-rok il-qiyām b-jawla b-kull min il-wilāyāt il-muttaḥida il-amrīkiyya w-kanada li-ḥadd yōm 16 aylūl — The rock band was due to tour the United States and Canada until September 16."
    ]
   ],
   "drills": [
    [
     "Say in Iraqi Arabic: The program started at 08:30 local time.",
     [
      "بده البرنامج بـ 08:30 بالتوقيت المحلي."
     ]
    ],
    [
     "Say in Iraqi Arabic: England experienced a long period of peace after the reconquest of the Danelaw.",
     [
      "شهدت انكلترا فترة طويلة من السّلام بعد غزو دانلو."
     ]
    ],
    [
     "Ask in Iraqi Arabic: What happened then?",
     [
      "شنو صار بعدين؟"
     ]
    ],
    [
     "Ask in Iraqi Arabic: When did the program start?",
     [
      "شوكت بده البرنامج؟"
     ]
    ],
    [
     "Say in Iraqi Arabic: Before The Simpsons, Simon worked on several shows.",
     [
      "قبل ذا سيمبسونز اشتغل سايمون بعدة عروض."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What happened today?",
   "lines": [
    [
     "A",
     "شنو صار اليوم؟",
     "shinu ṣār il-yōm? — What happened today?"
    ],
    [
     "B",
     "ضرب زلزال متوسط القوة مونتانا الغربية الساعة ١٠:٠٨ مساءً.",
     "ḍirab zilzāl mutawassiṭ il-quwwa montana il-gharbiyya is-sāʿa 10:08 masāʾan — A moderate earthquake shook western Montana at 10:08 p.m."
    ],
    [
     "A",
     "شنو صار بعدين؟",
     "shinu ṣār baʿdēn? — What happened then?"
    ],
    [
     "B",
     "تم إخلاء حوالي 100 من سكان المنطقة بوقتها.",
     "tamm ikhlāʾ ḥawāli 100 min sukkān il-manṭiqa b-waqitha — At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "A",
     "و شنو صار بعدين؟",
     "w-shinu ṣār baʿdēn? — And what happened after that?"
    ],
    [
     "B",
     "تم فتح تحقيق للتحري.",
     "tamm fatḥ taḥqīq lit-taḥarri — An inquiry was opened to investigate."
    ]
   ],
   "qs": [
    {
     "q": "At what time did the earthquake hit?",
     "a": [
      "At 10:08 p.m.",
      "10:08 pm"
     ]
    },
    {
     "q": "What happened to about 100 residents?",
     "a": [
      "They were evacuated",
      "evacuated"
     ]
    }
   ]
  },
  "text": {
   "title": "News in brief",
   "kind": "Article",
   "paras": [
    [
     "بده البرنامج بـ 08:30 بالتوقيت المحلي (15،00 UTC). وبالاخير، قدمت فرقة رقص \"نيران الأناضول\" التركية عرض تحت اسم \"طروادة\".",
     "bida il-barnāmij b-08:30 bit-tawqīt il-maḥalli (15:00 UTC). w-bil-akhīr, qaddamat firqat raqiṣ \"nīrān il-anāḍūl\" it-turkiyya ʿariḍ taḥt isim \"ṭurwāda\" — The program started at 8:30 p.m. local time (15.00 UTC). To finish, Turkish dance group Fire of Anatolia performed the show \"Troy\"."
    ],
    [
     "ضرب زلزال متوسط القوة مونتانا الغربية الساعة ١٠:٠٨ مساءً. يوم الإثنين. قدمت مجموعة دراسة العراق تقريرها الساعة ١٢:٠٠ بتوقيت جرينتش اليوم.",
     "ḍirab zilzāl mutawassiṭ il-quwwa montana il-gharbiyya is-sāʿa 10:08 masāʾan. yōm il-ithnēn. qaddamat majmūʿat dirāsat il-ʿirāq taqrīrha is-sāʿa 12:00 b-tawqīt grīnitsh il-yōm — A moderate earthquake shook western Montana at 10:08 p.m. on Monday. The Iraq Study Group presented its report at 12.00 GMT today."
    ],
    [
     "قبل \"ذا سيمبسونز\" اشتغل سايمون بعدة عروض بشخصيات مختلفة. وخلال الثمانينيات من القرن الماضي، اشتغل بإعمال مثل تاكسي و تشيرز وذا تريسي أولمان شو.",
     "gabul \"ḏa simpsons\" ishtighal sāymon b-ʿiddat ʿurūḍ b-shakhṣiyyāt mukhtalifa. w-khilāl ith-thamānīniyyāt min il-qarn il-māḍi, ishtighal b-aʿmāl mithil taxi w-cheers w-ḏa tracy ullman show — Before The Simpsons Simon had worked on several shows in various positions. During the 1980s he worked on shows such as Taxi, Cheers, and The Tracy Ullman Show."
    ]
   ],
   "qs": [
    {
     "q": "What show did the Turkish dance group perform at the end?",
     "a": [
      "Troy",
      "the show Troy"
     ]
    },
    {
     "q": "Where did the earthquake hit?",
     "a": [
      "western Montana",
      "Montana"
     ]
    },
    {
     "q": "Name one show Simon worked on during the 1980s.",
     "a": [
      "Taxi",
      "Cheers",
      "The Tracy Ullman Show"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news report (80–150 words) about an event, telling what happened in the order it happened. Use time words such as قبل, بعد, خلال and لحد.",
   "sub": "A good answer gives the time and place of the event, two or three things that happened in order, and one detail introduced with خلال, بعد or لحد.",
   "use": [
    "زلزال",
    "خلال"
   ],
   "model": [
    "ضرب زلزال متوسط القوة مونتانا الغربية الساعة ١٠:٠٨ مساءً. يوم الإثنين. تم إخلاء حوالي 100 من سكان المنطقة بوقتها. أعلنت وسائل الإعلام المحلية انقلاب سيارة إطفاء خلال توجهها لإطفاء الحريق. تم فتح تحقيق للتحري.",
    "The model gives the time first, then lists what followed in order, and uses خلال to place one event inside another."
   ]
  }
 },
 {
  "level": "B1",
  "title": "اللي: the one who, the thing that",
  "goal": "Describe people, places and things with relative clauses built on اللي.",
  "can": [
   "Add a relative clause after a definite noun with اللي: القلب اللي يضخ الدم",
   "Attach a clause directly to an indefinite noun and point back with a pronoun: كهف … لازم تعبر من خلاله",
   "Use اللي on its own for 'what' and 'the one who'"
  ],
  "words": [
   [
    "اللي",
    "who, which, that (relative)",
    "particle",
    "illi"
   ],
   [
    "عضو",
    "member; organ",
    "n",
    "ʿuḍu"
   ],
   [
    "مؤسس",
    "founding; founder",
    "adj",
    "muʾassis"
   ],
   [
    "منظمة",
    "organisation",
    "n",
    "munaḏ̣ḏ̣ama"
   ],
   [
    "القلب",
    "the heart",
    "n",
    "il-qalb"
   ],
   [
    "يضخ",
    "pumps",
    "v",
    "yḍukh"
   ],
   [
    "الدم",
    "the blood",
    "n",
    "id-damm"
   ],
   [
    "اللاعب",
    "the player",
    "n",
    "il-lāʿib"
   ],
   [
    "يفوز",
    "wins",
    "v",
    "yfūz"
   ],
   [
    "كهف",
    "cave",
    "n",
    "kahaf"
   ],
   [
    "ضيق",
    "narrow, tight",
    "adj",
    "ḍayyiq"
   ],
   [
    "ناصي",
    "low",
    "adj",
    "nāṣi"
   ],
   [
    "القمة",
    "the top, the summit",
    "n",
    "il-qimma"
   ]
  ],
  "grammar": {
   "title": "Relative clauses with اللي",
   "summary": "Put اللي after a definite noun to describe it, as in القلب اللي يضخ الدم (il-qalb illi yḍukh id-damm) — the heart, which pumps the blood.",
   "body": [
    "In Iraqi Arabic the relative clause comes after the noun it describes (the WALS feature list gives the order Noun–Relative clause). After a definite noun the clause starts with **اللي**, which does not change for gender or number: **القلب اللي يضخ الدم** — the heart that pumps the blood; **المنظمة اللي تعرف اليوم بالاتحاد الأوروبي** — the organisation which is known today as the European Union.",
    "The clause after **اللي** is a full clause with its own verb, and the verb agrees with the noun: **اللاعب اللي يقوم** بأقل عدد من الضربات … **يفوز** — the player who takes the fewest strokes wins. Here the whole phrase اللاعب اللي … is the subject, and the main verb **يفوز** only comes at the end.",
    "When the noun is indefinite, the attested sentences attach the clause directly, without **اللي**: أكو **كهف صغير** قريب من القمة **لازم تعبر من خلاله** — there's a small cave near the top that you must pass through; وهو **رقم من المتوقع أن يستمر بالارتفاع** — a figure which is expected to rise.",
    "Inside the clause a pronoun ending often points back to the noun: in **من خلاله** (through it) the **-ه** refers to كهف, and in **الطريقة اللي يسير بيها العالم** (the way in which the world works) **بيها** (in it) refers to الطريقة.",
    "**اللي** can also stand without a noun, meaning 'what' or 'the one who': لمن تم سؤالها عن **اللي كَاله الأب** — when she was asked about what the father said; حتى تشكل **اللي نشوفه** — to form what we see."
   ],
   "ex": [
    [
     "العضو الرئيسي للجهاز الدوري هو القلب اللي يضخ الدم.",
     "il-ʿuḍu ir-raʾīsi lil-jihāz id-dawri huwa il-qalb illi yḍukh id-damm — The major organ of the circulatory system is the heart, which pumps the blood."
    ],
    [
     "اللاعب اللي يقوم بأقل عدد من الضربات، أو التلويحات بالمضرب، لإكمال الدورة يفوز.",
     "il-lāʿib illi yqūm b-aqall ʿadad min iḍ-ḍarbāt, aw it-talwīḥāt bil-miḍrab, l-ikmāl id-dawra yfūz — The player who takes the fewest strokes, or swings of the club, to complete the course wins."
    ],
    [
     "بعام 1957 صارت لوكسمبورغ عضو مؤسس بالمنظمة اللي تعرف اليوم بالاتحاد الأوروبي.",
     "b-ʿām 1957 ṣārat luksemburg ʿuḍu muʾassis bil-munaḏ̣ḏ̣ama illi tuʿraf il-yōm bil-ittiḥād il-ūrubbi — In 1957 Luxembourg became a founding member of the organization which is today known as the European Union."
    ],
    [
     "أكو كهف صغير قريب من القمة لازم تعبر من خلاله، ويكون كلش ناصي وضيق.",
     "aku kahaf ṣaghīr qarīb min il-qimma lāzim tiʿbur min khilāla, w-ykūn kulliš nāṣi w-ḍayyiq — There's a tiny cave near the top that must be passed through, it is quite low and a rather tight squeeze."
    ],
    [
     "وصل عدد القتلى 15 على الأقل، وهو رقم من المتوقع أن يستمر بالارتفاع.",
     "wuṣal ʿadad il-qatla 15 ʿal-aqall, w-huwa raqam min il-mutawaqqaʿ an yistimirr bil-irtifāʿ — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "الهدف الرئيسي للعلم هو معرفة الطريقة اللي يسير بيها العالم من خلال منهجٍ علميٍ.",
     "il-hadaf ir-raʾīsi lil-ʿilim huwa maʿrifat iṭ-ṭarīqa illi ysīr bīha il-ʿālam min khilāl manhaj ʿilmi — Science's main goal is to figure out the way the world works through the scientific method."
    ]
   ],
   "drills": [
    [
     "Say in Iraqi Arabic: the heart, which pumps the blood",
     [
      "القلب اللي يضخ الدم"
     ]
    ],
    [
     "Say in Iraqi Arabic: the meteorite shower that happened last July",
     [
      "وابل الشهب اللي صار بتموز الماضي"
     ]
    ],
    [
     "Say in Iraqi Arabic: There's a small cave near the top that you must pass through.",
     [
      "أكو كهف صغير قريب من القمة لازم تعبر من خلاله."
     ]
    ],
    [
     "Say in Iraqi Arabic: The player who takes the fewest strokes wins.",
     [
      "اللاعب اللي يقوم بأقل عدد من الضربات يفوز."
     ]
    ],
    [
     "Ask in Iraqi Arabic: What is the main organ of the circulatory system?",
     [
      "شنو هو العضو الرئيسي للجهاز الدوري؟"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A science and history quiz",
   "lines": [
    [
     "A",
     "السؤال الأول: شنو هو العضو الرئيسي للجهاز الدوري؟",
     "is-suʾāl il-awwal: shinu huwa il-ʿuḍu ir-raʾīsi lil-jihāz id-dawri? — First question: what is the main organ of the circulatory system?"
    ],
    [
     "B",
     "القلب اللي يضخ الدم.",
     "il-qalb illi yḍukh id-damm — The heart, which pumps the blood."
    ],
    [
     "A",
     "صحيح! و شنو هي أصغر الأجزاء بالكائنات الحية؟",
     "ṣaḥīḥ! w-shinu hiya aṣghar il-ajzāʾ bil-kāʾināt il-ḥayya? — Correct! And what are the smallest parts of living organisms?"
    ],
    [
     "B",
     "الخلية هي أصغر الأجزاء البنيوية والوظيفية بالكائنات الحية.",
     "il-khaliyya hiya aṣghar il-ajzāʾ il-binyawiyya wil-waḏ̣īfiyya bil-kāʾināt il-ḥayya — The cell is the smallest structural and functional unit of living organisms."
    ],
    [
     "A",
     "بعام 1957، شنو صارت لوكسمبورغ؟",
     "b-ʿām 1957, shinu ṣārat luksemburg? — In 1957, what did Luxembourg become?"
    ],
    [
     "B",
     "عضو مؤسس بالمنظمة اللي تعرف اليوم بالاتحاد الأوروبي.",
     "ʿuḍu muʾassis bil-munaḏ̣ḏ̣ama illi tuʿraf il-yōm bil-ittiḥād il-ūrubbi — A founding member of the organisation that is known today as the European Union."
    ],
    [
     "A",
     "شكراً. هذا كلش زين.",
     "shukran. hāḏa kulliš zēn — Thanks. That's very good."
    ]
   ],
   "qs": [
    {
     "q": "What does the heart do, according to B?",
     "a": [
      "It pumps the blood",
      "pumps blood"
     ]
    },
    {
     "q": "What did Luxembourg become in 1957?",
     "a": [
      "A founding member of the organisation now known as the EU",
      "a founding member of the EU"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "لأن، بسبب، حتى: reasons and purposes",
  "goal": "Give reasons and purposes for actions and events with لأن, بسبب, حتى, لذا and علمود.",
  "can": [
   "Give a reason with a clause (لأن) or a noun (بسبب)",
   "Say what something is for with حتى + present verb",
   "State a result with لذا and a purpose with علمود"
  ],
  "words": [
   [
    "لأن",
    "because",
    "conj",
    "li-ann"
   ],
   [
    "بسبب",
    "because of, due to",
    "prep",
    "b-sabab"
   ],
   [
    "حتى",
    "so that, in order to",
    "conj",
    "ḥatta"
   ],
   [
    "لذا",
    "so, therefore",
    "conj",
    "liḏa"
   ],
   [
    "علمود",
    "for, for the sake of",
    "prep",
    "ʿalmūd"
   ],
   [
    "سعيد",
    "happy",
    "adj",
    "saʿīd"
   ],
   [
    "مستعدين",
    "willing, ready (plural)",
    "adj",
    "mustaʿiddīn"
   ],
   [
    "تسرب",
    "leak",
    "n",
    "tasarrub"
   ],
   [
    "شقة",
    "apartment, flat",
    "n",
    "shiqqa"
   ],
   [
    "انفجرت",
    "exploded (she/it)",
    "v",
    "infijrat"
   ],
   [
    "ثقة",
    "trust",
    "n",
    "thiqa"
   ],
   [
    "نجاح",
    "success",
    "n",
    "najāḥ"
   ]
  ],
  "grammar": {
   "title": "Reason and purpose: لأن, بسبب, حتى, لذا",
   "summary": "Give a reason with لأن plus a clause, as in آني سعيد لأن أكو ناس مستعدين لمساعدتي (āni saʿīd li-ann aku nās mustaʿiddīn l-musāʿadti) — I am happy because there are people willing to help me.",
   "body": [
    "**لأن** (because) is followed by a whole clause: آني سعيد **لأن أكو ناس** مستعدين لمساعدتي — I am happy because there are people willing to help me. The reason clause comes after the main statement.",
    "**بسبب** (because of) is followed by a noun, not a clause: شقة بشارع مكبيث انفجرت **بسبب تسرب الغاز** — an apartment exploded because of a gas leak; تطوف الإبرة الفولاذيّة على المي **بسبب الشد السطحي** — because of surface tension. It can also open the sentence: **بسبب نجاح** الألمان بتصنيع الغواصات، ما كانو محل ثقة … — because of the Germans' success with submarines, they weren't trusted.",
    "**حتى** + a present verb gives the purpose, 'so that / in order to': ما كانو محل ثقة **حتى يشترون** منهم — they weren't trusted (enough) for (others) to buy from them; لازم نفهم السياق … **حتى نستوعب** فرسان المعبد — we must understand the context in order to understand the Templars. The verb after حتى carries its normal person prefix (**ي**شترون, **ن**ستوعب).",
    "**لذا** (so, therefore) introduces a result after a comma: بحيرة أونجا متصلة أيضاً بفولجا، **لذا** فالوصول من بحر قزوين … بعده ممكن — Lake Onega is connected to the Volga, so coming from the Caspian is still possible. **علمود** (for, for the sake of) is followed by a noun: الأموال النقدية للكنيسة موجودة خصوصاً **علمود هذا السبب** — the church's funds are there specifically for that reason."
   ],
   "ex": [
    [
     "آني سعيد لأن أكو ناس مستعدين لمساعدتي.",
     "āni saʿīd li-ann aku nās mustaʿiddīn l-musāʿadti — I am happy that there are people willing to support me."
    ],
    [
     "وبحسب بعض التقارير، فإن شقة بشارع مكبيث انفجرت بسبب تسرب الغاز.",
     "w-b-ḥasab baʿḍ it-taqārīr, fa-inna shiqqa b-shāriʿ makbeth infijrat b-sabab tasarrub il-ghāz — According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "تطوف الإبرة الفولاذيّة على المي بسبب الشد السطحي.",
     "tṭūf il-ibra il-fūlāḏiyya ʿal-mayy b-sabab ish-shadd is-saṭḥi — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "بسبب نجاح الألمان بتصنيع الغواصات، ما كانو محل ثقة حتى يشترون منهم بعد الحرب.",
     "b-sabab najāḥ il-almān b-taṣnīʿ il-ghawwāṣāt, mā chānaw maḥall thiqa ḥatta yishtirūn minhum baʿad il-ḥarb — Because of their success with submarines, after the war Germans aren't trusted to have many of them."
    ],
    [
     "كما أن بحيرة أونجا متصلة أيضاً بفولجا، لذا فالوصول من بحر قزوين عن طريق روسيا بعده ممكن.",
     "kamā anna buḥayrat onega muttaṣila ayḍan b-volga, liḏa fal-wuṣūl min baḥr qazwīn ʿan ṭarīq rūsya baʿda mumkin — Lake Onega is also connected to Volga, so coming from the Caspian Sea through Russia is still possible."
    ],
    [
     "من بين المبادئ المسيحية الرئيسية إنو الثروة لازم تُستخدم لتخفيف المعاناة والفقر، وإنو الأموال النقدية للكنيسة موجودة خصوصاً علمود هذا السبب.",
     "min bēn il-mabādiʾ il-masīḥiyya ir-raʾīsiyya innu ith-tharwa lāzim tustakhdam l-takhfīf il-muʿānāt wil-faqur, w-innu il-amwāl in-naqdiyya lil-kanīsa mawjūda khuṣūṣan ʿalmūd hāḏa is-sabab — One of the main Christian tenets is that wealth should be used to alleviate suffering and poverty and that the monetary funds of the church are there specifically for that reason."
    ]
   ],
   "drills": [
    [
     "Say in Iraqi Arabic: I am happy because there are people willing to help me.",
     [
      "آني سعيد لأن أكو ناس مستعدين لمساعدتي."
     ]
    ],
    [
     "Say in Iraqi Arabic: An apartment on Macbeth Street exploded because of a gas leak.",
     [
      "شقة بشارع مكبيث انفجرت بسبب تسرب الغاز."
     ]
    ],
    [
     "Ask a friend in Iraqi Arabic: Why are you happy today?",
     [
      "ليش إنت سعيد اليوم؟"
     ]
    ],
    [
     "Answer in Iraqi Arabic: Because this case is serious.",
     [
      "لأن هذي القضية خطيرة."
     ]
    ],
    [
     "Say in Iraqi Arabic: The steel needle floats on the water because of surface tension.",
     [
      "تطوف الإبرة الفولاذيّة على المي بسبب الشد السطحي."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Good news and bad news",
   "lines": [
    [
     "A",
     "ليش إنت سعيد اليوم؟",
     "lēsh inta saʿīd il-yōm? — Why are you happy today?"
    ],
    [
     "B",
     "آني سعيد لأن أكو ناس مستعدين لمساعدتي.",
     "āni saʿīd li-ann aku nās mustaʿiddīn l-musāʿadti — I am happy because there are people willing to help me."
    ],
    [
     "A",
     "زين. و شنو صار بشارع مكبيث؟",
     "zēn. w-shinu ṣār b-shāriʿ makbeth? — Good. And what happened on Macbeth Street?"
    ],
    [
     "B",
     "شقة بشارع مكبيث انفجرت بسبب تسرب الغاز.",
     "shiqqa b-shāriʿ makbeth infijrat b-sabab tasarrub il-ghāz — An apartment on Macbeth Street exploded because of a gas leak."
    ],
    [
     "A",
     "و الشرطة شنو كَالت؟",
     "w-ish-shurṭa shinu gālat? — And what did the police say?"
    ],
    [
     "B",
     "تم فتح تحقيق للتحري.",
     "tamm fatḥ taḥqīq lit-taḥarri — An inquiry was opened to investigate."
    ],
    [
     "A",
     "ليش؟",
     "lēsh? — Why?"
    ],
    [
     "B",
     "لأن هذي القضية خطيرة.",
     "li-ann hāḏi il-qaḍiyya khaṭīra — Because this case is serious."
    ]
   ],
   "qs": [
    {
     "q": "Why is B happy?",
     "a": [
      "Because people are willing to help them",
      "people are willing to help"
     ]
    },
    {
     "q": "Why did the apartment explode?",
     "a": [
      "Because of a gas leak",
      "a gas leak"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "أكثر، أصغر، مثل: comparing",
  "goal": "Compare and describe animals, places and things with comparative and superlative forms and مثل.",
  "can": [
   "Compare two things with the أفعل pattern + من: أبرد من السطح",
   "Name the most or the best with أكثر, أصغر, أفضل before a noun",
   "Say what something is like with مثل"
  ],
  "words": [
   [
    "أكثر",
    "more; most",
    "adj",
    "akthar"
   ],
   [
    "أصغر",
    "smaller; smallest",
    "adj",
    "aṣghar"
   ],
   [
    "أبرد",
    "colder, cooler",
    "adj",
    "abrad"
   ],
   [
    "أفضل",
    "better; best",
    "adj",
    "afḍal"
   ],
   [
    "أسرع",
    "faster",
    "adj",
    "asraʿ"
   ],
   [
    "أخف",
    "lighter",
    "adj",
    "akhaff"
   ],
   [
    "مثل",
    "like, such as",
    "prep",
    "mithil"
   ],
   [
    "القطط",
    "the cats",
    "n",
    "il-qiṭaṭ"
   ],
   [
    "اجتماعية",
    "social (feminine / plural)",
    "adj",
    "ijtimāʿiyya"
   ],
   [
    "النمر",
    "the tiger",
    "n",
    "in-nimir"
   ],
   [
    "عدوانية",
    "aggressive (feminine / plural)",
    "adj",
    "ʿudwāniyya"
   ]
  ],
  "grammar": {
   "title": "Comparatives and superlatives: أفعل, أكثر, مثل",
   "summary": "Compare with the أفعل pattern and من, as in هي أبرد من السطح (hiya abrad min is-saṭḥ) — they are colder than the surface.",
   "body": [
    "Many adjectives have a comparative on the pattern **aCCaC**, written **أفعل**: **أبرد** (colder), **أخف** (lighter), **أسرع** (faster), **أصغر** (smaller). 'Than' is **من**: هي **أبرد من** السطح المحيط بالنهار — they are cooler than the surrounding surface by day.",
    "The same form placed before a plural noun means 'the most …': **أصغر الأجزاء** (the smallest parts), **أفضل فرق** (the best teams): تشتهر الأرجنتين بوجود **أفضل فرق** ولاعبي البولو بالعالم. With **أكثر** + noun + adjective you get 'the most …' for any adjective: الأسود هي **أكثر القطط اجتماعية** — lions are the most social cats.",
    "**أكثر** also makes comparatives from adjectives that have no أفعل form of their own: ثقافة العمل اليابانية **أكثر هرمية ورسمية** مما اعتاد عليه الغربيون — more hierarchical and formal than what Westerners are used to. Several comparatives can be listed together: **أخف** وزناً **وأسرع وأكثر** استعداداً — lighter, faster and better prepared.",
    "To say what something is like, use **مثل** + noun: تمشي على سيقانها الخلفية **مثل التيرانوصور** — they walk on their back legs like a T-Rex; كانت إيطاليا **مثل** \"الأخ الأصغر\" لألمانيا واليابان — Italy was like the 'little brother' of Germany and Japan."
   ],
   "ex": [
    [
     "هي أبرد من السطح المحيط بالنهار وأدفى منه بالليل.",
     "hiya abrad min is-saṭḥ il-muḥīṭ bin-nahār w-adfa minna bil-lēl — They are cooler than the surrounding surface in the day and warmer at night."
    ],
    [
     "الأسود هي أكثر القطط اجتماعية وتعيش بمجموعات كبيرة يسموها قطعان.",
     "il-usūd hiya akthar il-qiṭaṭ ijtimāʿiyya w-tʿīsh b-majmūʿāt kabīra ysammūha quṭʿān — Lions are the most social cats, living in large groups called prides."
    ],
    [
     "ثقافة العمل اليابانية أكثر هرمية ورسمية مما اعتاد عليه الغربيون.",
     "thaqāfat il-ʿamal il-yābāniyya akthar haramiyya w-rasmiyya mimmā iʿtād ʿalē il-gharbiyyūn — Japanese work culture is more hierarchical and formal than what Westerners may be used to."
    ],
    [
     "تشتهر الأرجنتين بوجود أفضل فرق ولاعبي البولو بالعالم.",
     "tishtahir il-arjantīn b-wujūd afḍal firaq w-lāʿibī il-polo bil-ʿālam — Argentina is well known for having one of the best polo teams and players in the world."
    ],
    [
     "كَدر اختراع العجلات (التايرات)  ذات العوارض أن يخلي العربات الآشورية أخف وزناً وأسرع وأكثر استعداداً لتجاوز الجنود والعربات الأخرى.",
     "gidar ikhtirāʿ il-ʿajalāt (it-tāyarāt) ḏāt il-ʿawāriḍ an ykhalli il-ʿarabāt il-āshūriyya akhaff waznan w-asraʿ w-akthar istiʿdādan l-tajāwuz ij-jinūd wil-ʿarabāt il-ukhra — The invention of spoke wheels made Assyrian chariots lighter, faster, and better prepared to outrun soldiers and other chariots."
    ],
    [
     "عدها رجلين ذات طبقات حماية خارجية ومخالب، وتبيض، وتمشي على سيقانها الخلفية مثل التيرانوصور.",
     "ʿidha rijlēn ḏāt ṭabaqāt ḥimāya khārijiyya w-makhālib, w-tbīḍ, w-timshi ʿala sīqānha il-khalfiyya mithil it-tīrānōṣōr — They have feet with scales and claws, they lay eggs, and they walk on their two back legs like a T-Rex."
    ]
   ],
   "drills": [
    [
     "Say in Iraqi Arabic: Lions are the most social cats.",
     [
      "الأسود هي أكثر القطط اجتماعية."
     ]
    ],
    [
     "Say in Iraqi Arabic: colder than the surface",
     [
      "أبرد من السطح"
     ]
    ],
    [
     "Ask in Iraqi Arabic: Which are the most social cats?",
     [
      "شنو أكثر القطط اجتماعية؟"
     ]
    ],
    [
     "Say in Iraqi Arabic: The tiger can swim and leap long distances.",
     [
      "النمر يكَدر يسبح ويكَمز لمسافات طويلة."
     ]
    ],
    [
     "Say in Iraqi Arabic: Italy was like the little brother of Germany and Japan.",
     [
      "كانت إيطاليا مثل الأخ الأصغر لألمانيا واليابان."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Watching a nature programme",
   "lines": [
    [
     "A",
     "شنو أكثر القطط اجتماعية؟",
     "shinu akthar il-qiṭaṭ ijtimāʿiyya? — Which are the most social cats?"
    ],
    [
     "B",
     "الأسود هي أكثر القطط اجتماعية وتعيش بمجموعات كبيرة يسموها قطعان.",
     "il-usūd hiya akthar il-qiṭaṭ ijtimāʿiyya w-tʿīsh b-majmūʿāt kabīra ysammūha quṭʿān — Lions are the most social cats, living in large groups called prides."
    ],
    [
     "A",
     "و النمر؟ شنو يكَدر يسوي؟",
     "w-in-nimir? shinu yigdar ysawwi? — And the tiger? What can it do?"
    ],
    [
     "B",
     "النمر يكَدر يسبح ويكَمز لمسافات طويلة.",
     "in-nimir yigdar yisbaḥ w-yugmuz l-masāfāt ṭawīla — The tiger can swim and leap long distances."
    ],
    [
     "A",
     "حيوانات الموظ عدوانية؟",
     "ḥaywānāt il-mūḏ̣ ʿudwāniyya? — Are moose aggressive?"
    ],
    [
     "B",
     "حيوانات الموظ (اللي تُعرف أيضاً بالإلكة) مو عدوانية بطبعها، بس راح تدافع عن نفسها إذا حست بالخطر.",
     "ḥaywānāt il-mūḏ̣ (illi tuʿraf ayḍan bil-ilka) mū ʿudwāniyya b-ṭabʿha, bass raḥ tdāfiʿ ʿan nafisha iḏa ḥassat bil-khaṭar — Moose (also known as elk) aren't inherently aggressive, but will defend themselves if they perceive a threat."
    ],
    [
     "A",
     "أكو حيوانات خطرة هنا؟",
     "aku ḥaywānāt khaṭira hnā? — Are there dangerous animals here?"
    ],
    [
     "B",
     "ممكن تكون الحيوانات البرية إما خجولة أو عدوانية.",
     "mumkin tkūn il-ḥaywānāt il-barriyya immā khajūla aw ʿudwāniyya — Wild animals might either be shy or aggressive."
    ]
   ],
   "qs": [
    {
     "q": "Which are the most social cats?",
     "a": [
      "Lions",
      "the lions"
     ]
    },
    {
     "q": "Are moose aggressive by nature?",
     "a": [
      "No",
      "No, but they defend themselves"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "تم and تنطبخ: passive and impersonal",
  "goal": "Describe processes and report events without naming who did them, using تم/يتم, the n- passive and يسموه.",
  "can": [
   "Report a completed action with تم + verbal noun: تم فتح تحقيق",
   "Describe a process with يتم and with n- passives such as تنطبخ and تنلعب",
   "Say what something is called with يسموه / يسموها"
  ],
  "words": [
   [
    "تم",
    "was done (passive auxiliary, past)",
    "v",
    "tamm"
   ],
   [
    "يتم",
    "is done (passive auxiliary, present)",
    "v",
    "yitimm"
   ],
   [
    "تنطبخ",
    "is cooked (she/it)",
    "v",
    "tinṭubukh"
   ],
   [
    "تنلعب",
    "is played (she/it)",
    "v",
    "tinliʿib"
   ],
   [
    "ينشال",
    "is removed, is cut back",
    "v",
    "yinshāl"
   ],
   [
    "يسموه",
    "they call it",
    "v",
    "ysammūh"
   ],
   [
    "حفرة",
    "pit, hole",
    "n",
    "ḥufra"
   ],
   [
    "العشب",
    "the grass",
    "n",
    "il-ʿushub"
   ],
   [
    "تقليدي",
    "traditional",
    "adj",
    "taqlīdi"
   ],
   [
    "إخلاء",
    "evacuation",
    "n",
    "ikhlāʾ"
   ],
   [
    "تسخين",
    "heating",
    "n",
    "taskhīn"
   ],
   [
    "منح",
    "giving, granting",
    "n",
    "manḥ"
   ]
  ],
  "grammar": {
   "title": "Passive and impersonal: تم, يتم, the n- passive, يسموه",
   "summary": "Report an action without its doer with تم + verbal noun, as in تم فتح تحقيق للتحري (tamm fatḥ taḥqīq lit-taḥarri) — an inquiry was opened to investigate.",
   "body": [
    "The most frequent passive in the attested sentences is **تم** (past) or **يتم** (present) followed by a verbal noun: **تم فتح** تحقيق — an inquiry was opened (literally 'the opening of an inquiry was completed'); **تم إخلاء** حوالي 100 من سكان المنطقة — about 100 residents were evacuated; **يتم تسخين** الحفرة بالحجر — the pit is heated with stones. **تم** and **يتم** stay in this form whatever the noun; the doer is simply not mentioned. These forms appear above all in news and descriptions.",
    "Spoken Iraqi also has a passive made with **n-** after the person prefix: **تنطبخ** 'is cooked', **تنلعب** 'is played', **تنكتب** 'is written', **ينشال** 'is removed'. **تنطبخ** \"وجبة هانجي\" بحفرة حارة بالأرض — a hangi meal is cooked in a hot pit in the ground; **تنلعب** اللعبة على العشب — the game is played on grass. The prefix agrees with the noun: **ت-** for a feminine noun such as وجبة or اللعبة, **ي-** for a masculine one such as العشب.",
    "A third way to avoid naming the doer is the impersonal 'they': **يسموه** / **يسموها** 'they call it': والعشب المحيط بالحفرة ينشال **ويسموه** \"الخضراء\" — the grass around the hole is cut and called 'the green'; الأسود … تعيش بمجموعات كبيرة **يسموها** قطعان.",
    "In written Iraqi you will also meet the Standard Arabic internal passive, made by changing the vowels: **أُنشئت** طرق العربات بإنكَلترا — wagonways were built in England; **تُعتبر** أرض إلسوورث هي المنطقة الواقعة جنوب بينينسولا — Ellsworth Land is considered the region south of the Peninsula. Recognise these when reading; for everyday description the attested sentences prefer يتم or the n- forms.",
    "For scheduled events, **من المقرر أن** 'it is scheduled that' + present verb works impersonally too: **من المقرر أن** ترجع رياضات الغولف والركبي إلى الألعاب الأولمبية — golf and rugby are set to return to the Olympic Games."
   ],
   "ex": [
    [
     "تم فتح تحقيق للتحري.",
     "tamm fatḥ taḥqīq lit-taḥarri — An inquiry was established to investigate."
    ],
    [
     "تنطبخ \"وجبة هانجي\" بحفرة حارة بالأرض.",
     "tinṭubukh \"wajbat hāngi\" b-ḥufra ḥārra bil-arḍ — A Hangi Meal is cooked in a hot pit in the ground."
    ],
    [
     "تنلعب اللعبة على العشب، والعشب المحيط بالحفرة ينشال ويسموه \"الخضراء\".",
     "tinliʿib il-liʿba ʿal-ʿushub, wil-ʿushub il-muḥīṭ bil-ḥufra yinshāl w-ysammūh \"il-khaḍrāʾ\" — The game is played on grass, and the grass around the hole is mown shorter and called the green."
    ],
    [
     "يتم تسخين الحفرة بالحجر الي يكون محمي على النار، أو ببعض الأماكن تخلي الطاقة الحرارية الأرضية مناطق من الأرض حارة بشكل طبيعي.",
     "yitimm taskhīn il-ḥufra bil-ḥajar illi ykūn maḥmi ʿan-nār, aw b-baʿḍ il-amākin tkhalli iṭ-ṭāqa il-ḥarāriyya il-arḍiyya manāṭiq min il-arḍ ḥārra b-shakil ṭabīʿi — The pit is either heated with hot stones from a fire, or in some places geothermal heat makes areas of ground naturally hot."
    ],
    [
     "تم إخلاء حوالي 100 من سكان المنطقة بوقتها.",
     "tamm ikhlāʾ ḥawāli 100 min sukkān il-manṭiqa b-waqitha — At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "أُنشئت طرق العربات بإنكَلترا بوقت يرجع إلى القرن السادس عشر.",
     "unshiʾat ṭuruq il-ʿarabāt b-ingiltra b-waqt yirjaʿ ila il-qarn is-sādis ʿashar — Wagonways were built in England as early as the 16th Century."
    ]
   ],
   "drills": [
    [
     "Say in Iraqi Arabic, without naming who did it: An inquiry was opened.",
     [
      "تم فتح تحقيق"
     ]
    ],
    [
     "Say in Iraqi Arabic with the n- passive: A Hangi meal is cooked in a hot pit in the ground.",
     [
      "تنطبخ وجبة هانجي بحفرة حارة بالأرض."
     ]
    ],
    [
     "Say in Iraqi Arabic with the n- passive: The game is played on grass.",
     [
      "تنلعب اللعبة على العشب."
     ]
    ],
    [
     "Ask in Iraqi Arabic: How is a Hangi meal cooked?",
     [
      "شلون تنطبخ وجبة هانجي؟"
     ]
    ],
    [
     "Say in Iraqi Arabic with تم: The passengers were given water during the wait.",
     [
      "تم منح المسافرين الماء خلال الانتظار"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "How is a hangi cooked?",
   "lines": [
    [
     "A",
     "شلون تنطبخ وجبة هانجي؟",
     "shlōn tinṭubukh wajbat hāngi? — How is a Hangi meal cooked?"
    ],
    [
     "B",
     "تنطبخ وجبة هانجي بحفرة حارة بالأرض.",
     "tinṭubukh wajbat hāngi b-ḥufra ḥārra bil-arḍ — A Hangi meal is cooked in a hot pit in the ground."
    ],
    [
     "A",
     "و شلون يتم تسخين الحفرة؟",
     "w-shlōn yitimm taskhīn il-ḥufra? — And how is the pit heated?"
    ],
    [
     "B",
     "يتم تسخين الحفرة بالحجر الي يكون محمي على النار.",
     "yitimm taskhīn il-ḥufra bil-ḥajar illi ykūn maḥmi ʿan-nār — The pit is heated with stones that have been made hot on the fire."
    ],
    [
     "A",
     "وليش يستخدمون الهانجي؟",
     "w-lēsh yistakhdimūn il-hāngi? — And why do they use the hangi?"
    ],
    [
     "B",
     "غالباً ما يتم استخدام الهانجي لطبخ عشا تقليدي مشوي.",
     "ghāliban mā yitimm istikhdām il-hāngi l-ṭabikh ʿasha taqlīdi mashwi — The hangi is often used to cook a traditional roast-style dinner."
    ],
    [
     "A",
     "شكراً. هذا كلش زين.",
     "shukran. hāḏa kulliš zēn — Thanks. That's very good."
    ]
   ],
   "qs": [
    {
     "q": "Where is a hangi meal cooked?",
     "a": [
      "In a hot pit in the ground",
      "in a pit in the ground"
     ]
    },
    {
     "q": "What is the hangi often used to cook?",
     "a": [
      "A traditional roast dinner",
      "a traditional roast-style dinner"
     ]
    }
   ]
  },
  "text": {
   "title": "Golf: how the game is played",
   "kind": "Article",
   "paras": [
    [
     "تنلعب اللعبة على العشب، والعشب المحيط بالحفرة ينشال ويسموه \"الخضراء\". يتم التنقل بين 18 حفرة خلال الجولة العادية، و يبدون اللاعبين عادةً من أول حفرة بالملعب وينتهون بالـ 18.",
     "tinliʿib il-liʿba ʿal-ʿushub, wil-ʿushub il-muḥīṭ bil-ḥufra yinshāl w-ysammūh \"il-khaḍrāʾ\". yitimm it-tanaqqul bēn 18 ḥufra khilāl ij-jawla il-ʿādiyya, w-yibdūn il-lāʿibīn ʿādatan min awwal ḥufra bil-malʿab w-yintihūn bil-18 — The game is played on grass, and the grass around the hole is mown shorter and called the green. Eighteen holes are played during a regular round, with players usually starting on the first hole on the course and finishing on the eighteenth."
    ],
    [
     "اللاعب اللي  يقوم بأقل عدد من الضربات، أو التلويحات بالمضرب، لإكمال الدورة يفوز. من المقرر أن ترجع رياضات الغولف والركبي إلى الألعاب الأولمبية.",
     "il-lāʿib illi yqūm b-aqall ʿadad min iḍ-ḍarbāt, aw it-talwīḥāt bil-miḍrab, l-ikmāl id-dawra yfūz. min il-muqarrar an tirjaʿ riyāḍāt il-golf wir-rugbi ila il-alʿāb il-olimbiyya — The player who takes the fewest strokes, or swings of the club, to complete the course wins. Both golf and rugby are set to return to the Olympic Games."
    ],
    [
     "بعدها مصادقة اللجنة الأولمبية الدولية كاملة على التصويت واجبة باجتماعها بشهر تشرين الأول بمدينة كوبنهاجن.",
     "baʿadha muṣādaqat il-lajna il-olimbiyya id-dawliyya kāmla ʿala it-taṣwīt wājba b-ijtimāʿha b-shahar tishrīn il-awwal b-madīnat kobenhāgen — The vote must still be ratified by the full IOC at its October meeting in Copenhagen."
    ]
   ],
   "qs": [
    {
     "q": "What is the grass around the hole called?",
     "a": [
      "The green",
      "green"
     ]
    },
    {
     "q": "How many holes are played in a regular round?",
     "a": [
      "18",
      "eighteen"
     ]
    },
    {
     "q": "Who wins?",
     "a": [
      "The player who takes the fewest strokes",
      "fewest strokes"
     ]
    },
    {
     "q": "Where will the IOC ratify the vote?",
     "a": [
      "In Copenhagen",
      "at its October meeting in Copenhagen"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe how a traditional dish is cooked or a game is played (80–150 words), without saying who does each step. Use تم or يتم and at least one n- passive such as تنطبخ or تنلعب.",
   "sub": "A good answer names the dish or game, describes two or three steps in order with passive forms, and says what it is used for or what something is called (يسموه).",
   "use": [
    "تنطبخ",
    "يتم",
    "تقليدي"
   ],
   "model": [
    "تنطبخ \"وجبة هانجي\" بحفرة حارة بالأرض. يتم تسخين الحفرة بالحجر الي يكون محمي على النار، أو ببعض الأماكن تخلي الطاقة الحرارية الأرضية مناطق من الأرض حارة بشكل طبيعي. غالباً ما يتم استخدام \"الهانجي\" لطبخ عشا تقليدي مشوي.",
    "The model never names a cook: it combines the n- passive (تنطبخ) with يتم + verbal noun (يتم تسخين, يتم استخدام)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "بعد بناء السد: verbal nouns",
  "goal": "Pack actions into nouns: use verbal nouns after prepositions, in noun chains and in lists.",
  "can": [
   "Replace a clause with a verbal noun after بعد / قبل: بعد بناء السد",
   "Build noun chains such as منع شراء طيارات جديدة",
   "Use abstract pairs like نهاية / بداية and تحسن / نمو"
  ],
  "words": [
   [
    "بناء",
    "building, construction",
    "n",
    "bināʾ"
   ],
   [
    "نهاية",
    "end",
    "n",
    "nihāya"
   ],
   [
    "بداية",
    "beginning",
    "n",
    "bidāya"
   ],
   [
    "زيارة",
    "visit, visiting",
    "n",
    "ziyāra"
   ],
   [
    "تصوير",
    "photographing, filming",
    "n",
    "taṣwīr"
   ],
   [
    "معرفة",
    "knowing, learning about",
    "n",
    "maʿrifa"
   ],
   [
    "إلغاء",
    "cancellation",
    "n",
    "ilghāʾ"
   ],
   [
    "شراء",
    "buying, purchase",
    "n",
    "shirāʾ"
   ],
   [
    "منع",
    "ban, prevention",
    "n",
    "manʿ"
   ],
   [
    "الوصول",
    "the arrival",
    "n",
    "il-wuṣūl"
   ],
   [
    "تحسن",
    "improvement",
    "n",
    "taḥassun"
   ]
  ],
  "grammar": {
   "title": "Verbal nouns and abstract nouns",
   "summary": "A verbal noun after بعد replaces a whole clause, as in بعد بناء السد (baʿad bināʾ is-sadd) — after the dam was built.",
   "body": [
    "Every verb has a **verbal noun** that names the action: **بناء** 'building', **زيارة** 'visiting', **شراء** 'buying', **إلغاء** 'cancelling', **منع** 'banning'. After a preposition such as **بعد** it does the work of a whole clause: **بعد بناء السد** عام 1963، توقفت الفيضانات الموسمية — after the dam was built in 1963, the seasonal floods stopped. Compare the B1 unit, where بعد was followed by an ordinary noun.",
    "Verbal nouns join the following noun directly, the possessor coming second (WALS: Noun–Genitive): **منع شراء طيارات جديدة** — a ban on (the) buying (of) new aircraft, a chain of three nouns: تشمل العقوبات الدولية منع شراء طيارات جديدة. The same pattern gives **بعد الوصول** 'after arrival' and **زيارة أفريقيا** 'visiting Africa'.",
    "Several verbal nouns can be listed with **و** where English uses a string of -ing words: مثال على هذا هو **زيارة وتصوير ومعرفة** المعلومات عن هذا النوع من القردة ببورنيو — visiting, photographing and learning about this kind of ape in Borneo.",
    "With **قام ب-** 'carried out' a verbal noun makes a formal statement of an action: قامت فرقة إيروشميث **بإلغاء** حفلاتهم المتبقية — Aerosmith cancelled their remaining concerts. Abstract nouns such as **تحسن** (improvement), **نهاية** (end) and **بداية** (beginning) let you talk about change itself: شهدت مدارس أتلانتا … **تحسن كبير** بنتائج الامتحانات; هذا هو **نهاية** فصل **وبداية** فصل جديد."
   ],
   "ex": [
    [
     "بعد بناء السد عام 1963، توقفت الفيضانات الموسمية اللي كانت تنشر الرواسب بجميع أنحاء النهر.",
     "baʿad bināʾ is-sadd ʿām 1963, tawaqqafat il-fayaḍānāt il-mawsimiyya illi chānat tunshur ir-rawāsib b-jamīʿ anḥāʾ in-nahar — After the dam was built in 1963, the seasonal floods that would spread sediment throughout the river were halted."
    ],
    [
     "تشمل العقوبات الدولية منع شراء طيارات جديدة.",
     "tashmal il-ʿuqūbāt id-dawliyya manʿ shirāʾ ṭayyārāt jdīda — International sanctions have meant that new aircraft cannot be purchased."
    ],
    [
     "هذا ما راح يكون وداع. هذا هو نهاية فصل وبداية فصل جديد.",
     "hāḏa mā raḥ ykūn wadāʿ. hāḏa huwa nihāyat faṣil w-bidāyat faṣil jdīd — This is not going to be goodbye. This is the closing of one chapter and the opening of a new one."
    ],
    [
     "مثال على هذا هو زيارة وتصوير ومعرفة المعلومات عن هذا النوع من القردة ببورنيو.",
     "mithāl ʿala hāḏa huwa ziyāra w-taṣwīr w-maʿrifat il-maʿlūmāt ʿan hāḏa in-nōʿ min il-qirada b-borneo — An example is visiting, photographing, and learning about this kind of ape in Borneo."
    ],
    [
     "شهدت مدارس أتلانتا بوقت الجائزة تحسن كبير بنتائج الامتحانات.",
     "shihdat madāris atlanta b-waqt ij-jāyza taḥassun kabīr b-natāyij il-imtiḥānāt — At the time of the award, Atlanta schools had seen a large improvement on test scores."
    ],
    [
     "قامت فرقة إيروشميث بإلغاء حفلاتهم المتبقية بجولتهم الموسيقية.",
     "qāmat firqat aerosmith b-ilghāʾ ḥaflāthum il-mutabaqqiya b-jawlathum il-mūsīqiyya — Aerosmith have cancelled their remaining concerts on their tour."
    ]
   ],
   "drills": [
    [
     "Say in Iraqi Arabic with a verbal noun: after the dam was built",
     [
      "بعد بناء السد"
     ]
    ],
    [
     "Say in Iraqi Arabic: This is the end of one chapter and the beginning of a new one.",
     [
      "هذا هو نهاية فصل وبداية فصل جديد."
     ]
    ],
    [
     "Say in Iraqi Arabic: International sanctions include a ban on buying new aircraft.",
     [
      "تشمل العقوبات الدولية منع شراء طيارات جديدة."
     ]
    ],
    [
     "Say in Iraqi Arabic with a verbal noun: I want to visit Africa. What must I do?",
     [
      "أريد زيارة أفريقيا. شنو لازم أسوي؟"
     ]
    ],
    [
     "Ask in Iraqi Arabic with a verbal noun: After arrival, what do I do?",
     [
      "بعد الوصول شنو أسوي؟"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planning a trip to Africa",
   "lines": [
    [
     "A",
     "أريد زيارة أفريقيا. شنو لازم أسوي؟",
     "arīd ziyārat afrīqya. shinu lāzim asawwi? — I want to visit Africa. What do I have to do?"
    ],
    [
     "B",
     "بكل الأحوال، لازم تحجز بالتليفون مباشرة ويه شركة الطيران.",
     "b-kull il-aḥwāl, lāzim tiḥjiz bit-talifōn mubāshara wiyya sharikat iṭ-ṭayarān — In all cases, you must book by phone directly with the airline."
    ],
    [
     "A",
     "و أجرة السفر؟",
     "w-ujrat is-safar? — And the fare?"
    ],
    [
     "B",
     "إن كان عندك وقت إضافي خلال السفر، فقارن بين إجمالي سعر أجرة السفر الخاص بيك إلى أفريقيا بالنسبة لأجرة سفرك حول العالم.",
     "in chān ʿindak waqt iḍāfi khilāl is-safar, fa-qārin bēn ijmāli siʿr ujrat is-safar il-khāṣṣ bīk ila afrīqya bin-nisba l-ujrat safrak ḥawl il-ʿālam — If you have additional travel time, compare your total fare to Africa with a round-the-world fare."
    ],
    [
     "A",
     "بعد الوصول شنو أسوي؟",
     "baʿad il-wuṣūl shinu asawwi? — After arrival, what do I do?"
    ],
    [
     "B",
     "وخاصةً بأيامك الأولى، فكر بالصرف على الفنادق ذات الطراز الغربي والجودة العالية والغذاء والخدمات للمساعدة على التأقلم.",
     "w-khāṣṣatan b-ayyāmak il-ūla, fakkir biṣ-ṣaruf ʿala il-fanādiq ḏāt iṭ-ṭirāz il-gharbi wij-jawda il-ʿālya wil-ghiḏāʾ wil-khadamāt lil-musāʿada ʿala it-taʾaqlum — Especially in your first days, consider splurging on Western-style, high-quality hotels, food and services to help you acclimatise."
    ],
    [
     "A",
     "شكراً. هذا كلش زين.",
     "shukran. hāḏa kulliš zēn — Thanks. That's very good."
    ]
   ],
   "qs": [
    {
     "q": "How must A book the flight?",
     "a": [
      "By phone, directly with the airline",
      "by phone"
     ]
    },
    {
     "q": "What should A spend money on in the first days?",
     "a": [
      "Western-style hotels, food and services",
      "good hotels"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "هالشي، من ناحية أخرى: cohesion across paragraphs",
  "goal": "Link sentences and paragraphs into a coherent argument by referring back with هالشي and signposting with من ناحية أخرى, بالنهاية, وبالتالي and مع هذا.",
  "can": [
   "Refer back to a whole idea with هالشي: وهالشي يقود إلى …",
   "Open a contrasting paragraph with من ناحية أخرى or من جهة ثانية",
   "Signpost examples, results and conclusions with على سبيل المثال, وبالتالي, بالنهاية and مع هذا"
  ],
  "words": [
   [
    "هالشي",
    "this (thing), this fact",
    "phrase",
    "hāsh-shi"
   ],
   [
    "من ناحية أخرى",
    "on the other hand",
    "phrase",
    "min nāḥiya ukhra"
   ],
   [
    "من جهة ثانية",
    "on the other hand, from another side",
    "phrase",
    "min jiha thānya"
   ],
   [
    "بالنهاية",
    "eventually, in the end",
    "adv",
    "bin-nihāya"
   ],
   [
    "وبالتالي",
    "and hence, and consequently",
    "adv",
    "w-bit-tāli"
   ],
   [
    "على سبيل المثال",
    "for example",
    "phrase",
    "ʿala sabīl il-mithāl"
   ],
   [
    "مع هذا",
    "still, that said",
    "phrase",
    "maʿa hāḏa"
   ],
   [
    "بنفس الطريقة",
    "in the same way, similarly",
    "phrase",
    "b-nafs iṭ-ṭarīqa"
   ],
   [
    "وأخيراً",
    "and finally",
    "adv",
    "w-akhīran"
   ],
   [
    "على وجه الخصوص",
    "in particular",
    "phrase",
    "ʿala wajh il-khuṣūṣ"
   ],
   [
    "يقود إلى",
    "leads to",
    "v",
    "yqūd ila"
   ]
  ],
  "grammar": {
   "title": "Cohesion: referring back and signposting",
   "summary": "Refer back to a whole idea with هالشي, as in وهالشي يقود إلى ابتكار تقنيات جديدة (w-hāsh-shi yqūd ila ibtikār taqniyyāt jdīda) — and this leads to the invention of new techniques.",
   "body": [
    "**هالشي** (this thing) is the Iraqi way to pick up a whole previous statement and carry it into the next clause: الامتلاك الجماعي للسيارات أيضاً يسبب ارتفاع معدل الحوادث على الطرق، **وهالشي يقود إلى** ابتكار تقنيات جديدة — mass car ownership raises the accident rate, and this leads to new techniques. The same device appears with other verbs: **وهالشي ينطيك** شعور غريب (and this gives you a strange feeling), **وهالشي يدل على** أنو … (and this indicates that …), **هالشي يخالف** تقارير سابقة (this contradicts earlier reports).",
    "To open the other side of an argument, start the sentence or paragraph with **من ناحية أخرى** or **ومن جهة ثانية** (on the other hand): **من ناحية أخرى**، تعتبر الظروف الجليدية والثلجية طبيعية بالعديد من البلدان — on the other hand, icy and snowy conditions are normal in many countries. The marker is followed by a comma and a complete statement.",
    "Signposts for the shape of a text: **على سبيل المثال** (for example) introduces evidence: **على سبيل المثال**، ما كان عدهم ذرة، أو طماطة … ; **على وجه الخصوص** (in particular) narrows the point; **وأخيراً** (and finally) adds the last item; **بالنهاية** (eventually) gives the end of a long process: **بالنهاية**، بعد آلاف أو حتى ملايين السنين، راح تظهر المجموعتين مختلفتين.",
    "Result and similarity: **وبالتالي** (and hence) states a consequence and **بنفس الطريقة** (in the same way) draws a parallel. Both appear in one attested sentence: **وبنفس الطريقة**، من خلال الحصول على فيزا شنغن، مراح تكون أكو حاجة تقدم طلب منفصل … **وبالتالي** توفر الوقت والمال والمعاملات.",
    "**مع هذا** (still, that said) grants what came before and then moves to what matters: **مع هذا**، اطلب النصائح من السلطات، وانتبه لجميع الإشارات — still, take advice from the authorities and obey all signs. It works well as the opening of a closing paragraph."
   ],
   "ex": [
    [
     "الامتلاك الجماعي للسيارات أيضاً يسبب ارتفاع معدل الحوادث على الطرق، وهالشي يقود إلى ابتكار تقنيات جديدة بالرعاية الصحية لعلاج الأجسام المتضررة.",
     "il-imtilāk ij-jamāʿi lis-sayyārāt ayḍan ysabbib irtifāʿ muʿaddal il-ḥawādith ʿala iṭ-ṭuruq, w-hāsh-shi yqūd ila ibtikār taqniyyāt jdīda bir-riʿāya iṣ-ṣiḥḥiyya l-ʿilāj il-ajsām il-mutaḍarrira — Mass car ownership also leads to a higher incidence of accidents on the roads, which leads to the invention of new techniques in healthcare for repairing damaged bodies."
    ],
    [
     "من ناحية أخرى، تعتبر الظروف الجليدية والثلجية طبيعية بالعديد من البلدان، وتستمر حركة المرور على الأغلب دون انقطاع على مدار السنة.",
     "min nāḥiya ukhra, tuʿtabar iḏ̣-ḏ̣urūf ij-jalīdiyya wath-thaljiyya ṭabīʿiyya bil-ʿadīd min il-buldān, w-tistamirr ḥarakat il-murūr ʿal-aghlab dūn inqiṭāʿ ʿala madār is-sana — On the other hand, icy and snowy conditions are normal in many countries, and traffic goes on mostly uninterrupted all year round."
    ],
    [
     "بالنهاية، بعد آلاف أو حتى ملايين السنين، راح تظهر المجموعتين مختلفتين إلى الحد اللي إنو ما ممكن نسميهم نفس النوع.",
     "bin-nihāya, baʿad ālāf aw ḥatta malāyīn is-sinīn, raḥ tiḏ̣har il-majmūʿtēn mukhtalifatēn ila il-ḥadd illi innu mā mumkin nsammīhum nafs in-nōʿ — Eventually, after thousands or even millions of years, the two populations will look so different that they can't be called the same species."
    ],
    [
     "ومن جهة ثانية، يتحول الفرد إلى شخص ثاني يحس إنو لازم عليه/عليها تغيير كلشي كان الفريق يسوي ويمتلكهم.",
     "w-min jiha thānya, yitḥawwal il-fard ila shakhṣ thāni yḥiss innu lāzim ʿalē/ʿalēha taghyīr kullshi chān il-farīq ysawwi w-yimtilikhum — At the other end of the spectrum, one morphs into an unrecognizable individual that feels he or she must change everything the team has been doing and make it their own."
    ],
    [
     "وبنفس الطريقة، من خلال الحصول على فيزا شنغن، مراح تكون أكو حاجة تقدم طلب منفصل حتى تحصل على فيزا لكل دولة من الدول الأعضاء بشنغن، وبالتالي توفر الوقت والمال والمعاملات.",
     "w-b-nafs iṭ-ṭarīqa, min khilāl il-ḥuṣūl ʿala fīza shengen, ma-raḥ tkūn aku ḥāja tqaddim ṭalab munfaṣil ḥatta tiḥṣal ʿala fīza l-kull dawla min id-duwal il-aʿḍāʾ b-shengen, w-bit-tāli twaffir il-waqt wil-māl wil-muʿāmalāt — Similarly, by having a Schengen visa, you do not need to apply for visas to each of the Schengen member countries separately, hence saving time, money and paperwork."
    ],
    [
     "مع هذا، اطلب النصائح من السلطات، وانتبه لجميع الإشارات، وتحذيرات السلامة.",
     "maʿa hāḏa, uṭlub in-naṣāyiḥ min is-sulṭāt, w-intibih l-jamīʿ il-ishārāt, w-taḥḏīrāt is-salāma — Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ]
   ],
   "drills": [
    [
     "Say in Iraqi Arabic, referring back with one word: This contradicts earlier reports.",
     [
      "هالشي يخالف تقارير سابقة."
     ]
    ],
    [
     "Say in Iraqi Arabic: On the other hand, icy and snowy conditions are normal in many countries.",
     [
      "من ناحية أخرى، تعتبر الظروف الجليدية والثلجية طبيعية بالعديد من البلدان."
     ]
    ],
    [
     "Say in Iraqi Arabic: For example, they didn't have corn, nor tomatoes, nor potatoes.",
     [
      "على سبيل المثال، ما كان عدهم ذرة، أو طماطة، أو بتيتة."
     ]
    ],
    [
     "Say in Iraqi Arabic: Finally, there are many small cats that eat small prey such as insects.",
     [
      "وأخيراً، أكو هوايه من القطط الزغيرة تاكل الفرائس الزغيرة مثل الحشرات."
     ]
    ],
    [
     "Say in Iraqi Arabic: In particular, the pronunciation of some words is slightly different.",
     [
      "على وجه الخصوص، نطق بعض الكلمات يختلف اختلاف طفيف."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Advice for a trip to Victoria Falls",
   "lines": [
    [
     "A",
     "أريد أروح إلى شلالات فيكتوريا.",
     "arīd arūḥ ila shallālāt viktorya — I want to go to Victoria Falls."
    ],
    [
     "B",
     "راح تبلل ملابسك بكل تأكيد إذا عبرت الجسر أو تمشيت على طول الطرق الملتوية بالقرب من شلالات فيكتوريا.",
     "raḥ tballil malābsak b-kull taʾkīd iḏa ʿabart ij-jisir aw tmashshēt ʿala ṭūl iṭ-ṭuruq il-multawya bil-qurb min shallālāt viktorya — You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ],
    [
     "A",
     "هالكلام يبين منطقي.",
     "hal-kalām ybayyin manṭiqi — That sounds sensible."
    ],
    [
     "B",
     "ومن ناحية أخرى، يصير هالشي تحديداً لأن حجم الماء مرتفع كلش بحيث متكدر تشوف الشلالات الفعلية بسبب كثرة المياه!",
     "w-min nāḥiya ukhra, yṣīr hāsh-shi taḥdīdan li-ann ḥajm il-māy murtafiʿ kulliš b-ḥēth ma-tigdar tshūf ish-shallālāt il-fiʿliyya b-sabab kathrat il-miyāh! — On the other hand, it is precisely because the volume of water is so high that your view of the actual Falls will be obscured, by all the water!"
    ],
    [
     "A",
     "زين. و شنو بعد؟",
     "zēn. w-shinu baʿad? — Good. And what else?"
    ],
    [
     "B",
     "مع هذا، اطلب النصائح من السلطات، وانتبه لجميع الإشارات.",
     "maʿa hāḏa, uṭlub in-naṣāyiḥ min is-sulṭāt, w-intibih l-jamīʿ il-ishārāt — Still, take advice from the authorities and pay attention to all the signs."
    ],
    [
     "A",
     "شكراً. هذا كلش زين.",
     "shukran. hāḏa kulliš zēn — Thanks. That's very good."
    ]
   ],
   "qs": [
    {
     "q": "What will happen if you cross the bridge?",
     "a": [
      "You will get wet",
      "get wet"
     ]
    },
    {
     "q": "Why might you not see the actual Falls well?",
     "a": [
      "Because there is so much water",
      "the volume of water is so high"
     ]
    }
   ]
  },
  "text": {
   "title": "Cars, roads and winter",
   "kind": "Article",
   "paras": [
    [
     "بوسيلة النقل المفعمة بالحيوية هذي ، يدعم كل شخص ويرتبط نوعاً ما بمنظومة نقل أساسها السيارات الخاصّة. الامتلاك الجماعي للسيارات أيضاً يسبب ارتفاع معدل الحوادث على الطرق، وهالشي يقود إلى ابتكار تقنيات جديدة بالرعاية الصحية لعلاج الأجسام المتضررة.",
     "b-wasīlat in-naql il-mufʿama bil-ḥayawiyya hāḏi, yidʿam kull shakhṣ w-yirtibiṭ nawʿan mā b-manḏ̣ūmat naql asāsha is-sayyārāt il-khāṣṣa. il-imtilāk ij-jamāʿi lis-sayyārāt ayḍan ysabbib irtifāʿ muʿaddal il-ḥawādith ʿala iṭ-ṭuruq, w-hāsh-shi yqūd ila ibtikār taqniyyāt jdīda bir-riʿāya iṣ-ṣiḥḥiyya l-ʿilāj il-ajsām il-mutaḍarrira — In this dynamic transport shuttle everyone is somehow connected with, and supporting, a transport system based on private cars. Mass car ownership also leads to a higher incidence of accidents on the roads, which leads to the invention of new techniques in healthcare for repairing damaged bodies."
    ],
    [
     "السبب الأكثر شيوعاً للحوادث بالشتا هو الطرق الزلقة والأرصفة (الأرضيات المرصوفة) والسلالم الخاصة. من ناحية أخرى، تعتبر الظروف الجليدية والثلجية طبيعية بالعديد من البلدان، وتستمر حركة المرور على الأغلب دون انقطاع على مدار السنة.",
     "is-sabab il-akthar shuyūʿan lil-ḥawādith bish-shita huwa iṭ-ṭuruq iz-zalqa wil-arṣifa (il-arḍiyyāt il-marṣūfa) wis-salālim il-khāṣṣa. min nāḥiya ukhra, tuʿtabar iḏ̣-ḏ̣urūf ij-jalīdiyya wath-thaljiyya ṭabīʿiyya bil-ʿadīd min il-buldān, w-tistamirr ḥarakat il-murūr ʿal-aghlab dūn inqiṭāʿ ʿala madār is-sana — The most common cause for accidents in winter is slippery roads, pavements (sidewalks) and especially steps. On the other hand, icy and snowy conditions are normal in many countries, and traffic goes on mostly uninterrupted all year round."
    ],
    [
     "على عكس السيارات الكبيرة، ممكن تكون عندك دراية بالفعل بسياقة سيارتك ومعرفة إمكانياتها. مع هذا، اطلب النصائح من السلطات، وانتبه لجميع الإشارات، وتحذيرات السلامة.",
     "ʿala ʿakis is-sayyārāt il-kabīra, mumkin tkūn ʿindak dirāya bil-fiʿil b-siyāqat sayyārtak w-maʿrifat imkāniyyātha. maʿa hāḏa, uṭlub in-naṣāyiḥ min is-sulṭāt, w-intibih l-jamīʿ il-ishārāt, w-taḥḏīrāt is-salāma — Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations. Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ]
   ],
   "qs": [
    {
     "q": "What does mass car ownership lead to, according to the first paragraph?",
     "a": [
      "More accidents on the roads",
      "a higher incidence of accidents"
     ]
    },
    {
     "q": "What is the most common cause of accidents in winter?",
     "a": [
      "Slippery roads, pavements and steps",
      "slippery roads"
     ]
    },
    {
     "q": "Which phrase opens the contrasting point in the second paragraph?",
     "a": [
      "من ناحية أخرى",
      "on the other hand"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short argument of two or three linked paragraphs (80–150 words) about cars, roads or travel. Refer back to an earlier idea with هالشي, open a contrasting point with من ناحية أخرى, and close with مع هذا.",
   "sub": "A good answer states a problem, shows its consequence with هالشي يقود إلى, gives the other side with من ناحية أخرى, and ends with practical advice introduced by مع هذا.",
   "use": [
    "يقود إلى",
    "من ناحية أخرى",
    "مع هذا"
   ],
   "model": [
    "الامتلاك الجماعي للسيارات أيضاً يسبب ارتفاع معدل الحوادث على الطرق، وهالشي يقود إلى ابتكار تقنيات جديدة بالرعاية الصحية. من ناحية أخرى، تعتبر الظروف الجليدية والثلجية طبيعية بالعديد من البلدان، وتستمر حركة المرور على الأغلب دون انقطاع على مدار السنة. مع هذا، اطلب النصائح من السلطات، وانتبه لجميع الإشارات، وتحذيرات السلامة.",
    "The model moves from a cause to its consequence (هالشي يقود إلى), turns to the other side (من ناحية أخرى) and closes with advice (مع هذا)."
   ]
  }
 }
]);
