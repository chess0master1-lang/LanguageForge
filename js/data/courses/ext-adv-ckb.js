import { advBlock } from './_adv.js';

// Kurdish (Sorani) B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CKB = advBlock('ckb', 25, [
 {
  "level": "A2",
  "title": "تەلەفۆن و نامە: phone calls, messages and letters",
  "goal": "Phone someone, leave and take a message, and write a short letter asking a friend to keep in touch.",
  "can": [
   "Say تەلەفۆنت بۆ دەکەم (I'll phone you) and پەیوەندیم پێوە بکە (call me)",
   "Take a message: پێی بڵێ تەلەفۆن دەکەمەوە",
   "Write نامەیەکم بۆ بنووسە (write me a letter)"
  ],
  "words": [
   [
    "تەلەفۆن",
    "telephone; phone call",
    "n",
    "telefon"
   ],
   [
    "نامە",
    "letter",
    "n",
    "name"
   ],
   [
    "پەیام",
    "message",
    "n",
    "peyam"
   ],
   [
    "ژمارە",
    "number",
    "n",
    "jimare"
   ],
   [
    "مۆبایل",
    "mobile phone",
    "n",
    "mobayl"
   ],
   [
    "پەیوەندی",
    "contact; call",
    "n",
    "peywendî"
   ],
   [
    "وەڵام",
    "answer, reply",
    "n",
    "wełam"
   ],
   [
    "فڕۆکەخانە",
    "airport",
    "n",
    "fřokexane"
   ],
   [
    "دوودڵ",
    "hesitant",
    "adj",
    "dûdił"
   ],
   [
    "هەر کاتێک",
    "whenever",
    "conj",
    "her katêk"
   ],
   [
    "هەر کە",
    "as soon as",
    "conj",
    "her ke"
   ],
   [
    "تەلەفۆن دەکەمەوە",
    "I'll call back",
    "phrase",
    "telefon dekemewe"
   ]
  ],
  "grammar": {
   "title": "Phoning, calling back and writing to someone",
   "summary": "To phone someone is تەلەفۆن بۆ کردن: تەلەفۆنت بۆ دەکەم (telefonit bo dekem, I'll phone you).",
   "body": [
    "**To phone someone** is *تەلەفۆن بۆ کردن*. The person is a small ending on **تەلەفۆن**; in the present tense it is the person you call: **تەلەفۆنت بۆ دەکەم** 'I'll phone you', as in **هەر کە گەیشتمە فڕۆکەخانە تەلەفۆنت بۆ دەکەم** (I'll phone you as soon as I get to the airport).",
    "In the past tense the same small ending names the caller, exactly as in **کارم کرد** (I worked) from the past-tense unit: **تەلەفۆنت بۆ کرد؟** 'Did you phone him?'. Writing works the same way: **دوێنێ شەو نامەیەکم نووسی** (Last night I wrote a letter), where -م on **نامەیەک** means 'I'.",
    "**Call me / contact me** is the fixed phrase **پەیوەندیم پێوە بکە**, with -م 'me' on **پەیوەندی**: **پەیوەندیم پێوە بکە ئەگەر شتێک ڕووی دا** (Call me if something happens). An everyday alternative is **بانگم بکە**: بانگم بکە ئەگەر شتێک قەوما.",
    "**Answering and calling back**: to answer the phone is **وەڵامی تەلەفۆن دانەوە**: **تۆم وەڵامی تەلەفۆنەکەی دایەوە** (Tom answered the phone). Compare **تەلەفۆن دەکەم** with **تەلەفۆن دەکەمەوە** 'I'll call back': **پێیان بڵێ تەلەفۆن دەکەمەوە** (Tell them I'll call back). To ask for a letter: **نامەیەکم بۆ بنووسە** (write me a letter)."
   ],
   "ex": [
    [
     "هەر کە گەیشتمە فڕۆکەخانە تەلەفۆنت بۆ دەکەم.",
     "her ke geyştime fřokexane telefonit bo dekem. — I'll phone you as soon as I get to the airport."
    ],
    [
     "تەلەفۆنت بۆ کرد؟",
     "telefonit bo kird? — Did you phone him?"
    ],
    [
     "پەیوەندیم پێوە بکە ئەگەر شتێک ڕووی دا.",
     "peywendîm pêwe bike eger ştêk řûy da. — Call me if something happens."
    ],
    [
     "دوێنێ شەو نامەیەکم نووسی.",
     "dwênê şew nameyekim nûsî. — Last night I wrote a letter."
    ],
    [
     "تۆم وەڵامی تەلەفۆنەکەی دایەوە و ماری بوو.",
     "tom wełamî telefonekey dayewe û marî bû. — Tom answered the phone and it was Mary."
    ],
    [
     "زەنگی مۆبایلەکەم لێ دەدات.",
     "zengî mobaylekem lê dedat. — My phone's ringing."
    ]
   ],
   "drills": [
    [
     "Say in Kurdish (Sorani): What is your phone number?",
     [
      "ژمارەی تەلەفۆنت چەندە؟",
      "ژمارە تەلەفۆنت چەندە؟"
     ]
    ],
    [
     "Say in Kurdish (Sorani): Call me if something happens.",
     [
      "پەیوەندیم پێوە بکە ئەگەر شتێک ڕووی دا.",
      "بانگم بکە ئەگەر شتێک قەوما."
     ]
    ],
    [
     "Say in Kurdish (Sorani): Last night I wrote a letter.",
     [
      "دوێنێ شەو نامەیەکم نووسی."
     ]
    ],
    [
     "Say in Kurdish (Sorani): Did you phone him?",
     [
      "تەلەفۆنت بۆ کرد؟",
      "تەلەفۆنت بۆ کردووە؟"
     ]
    ],
    [
     "Say in Kurdish (Sorani): Tell them I'll call back.",
     [
      "پێیان بڵێ تەلەفۆن دەکەمەوە."
     ]
    ],
    [
     "Say in Kurdish (Sorani): You have three messages.",
     [
      "سێ پەیامت بۆ هاتووە."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mary isn't home",
   "lines": [
    [
     "B",
     "سڵاو، ماری لێرەیە؟",
     "sław, marî lêreye? — Hello, is Mary here?"
    ],
    [
     "A",
     "نا، لە ماڵ نییە. ئایا دەتوانم پەیامێکی پێ بدەم؟",
     "na, le mał nîye. aya detwanim peyamêkî pê bidem? — No, she isn't home. Can I give her a message?"
    ],
    [
     "B",
     "بەڵێ، تکایە. پێی بڵێ تەلەفۆن دەکەمەوە.",
     "bełê, tikaye. pêy biłê telefon dekemewe. — Yes, please. Tell her I'll call back."
    ],
    [
     "A",
     "ژمارەی تەلەفۆنت چەندە؟",
     "jimarey telefonit çende? — What is your phone number?"
    ],
    [
     "B",
     "پێویست ناکات. ئەو دەزانێت.",
     "pêwîst nakat. ew dezanêt. — No need. She knows."
    ],
    [
     "A",
     "باشە، ئەوەی پێ دەڵێم.",
     "başe, ewey pê dełêm. — OK, I'll tell her that."
    ],
    [
     "B",
     "زۆر سپاس.",
     "zor spas. — Thanks very much."
    ]
   ],
   "qs": [
    {
     "q": "Who does the caller want to speak to?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "What message does the caller leave?",
     "a": [
      "He'll call back",
      "That he will call back",
      "I'll call back"
     ]
    }
   ]
  },
  "text": {
   "title": "نامەیەک: a letter",
   "kind": "Letter",
   "paras": [
    [
     "سوپاس بۆ نامەکەت. پێرێ نامەکەتم پێ گەیشت.",
     "supas bo nameket. pêrê nameketim pê geyşt. — Thank you for your letter. I received your letter the day before yesterday."
    ],
    [
     "هەر کە گەیشتمە فڕۆکەخانە تەلەفۆنت بۆ دەکەم. ژمارەی تەلەفۆنت چەندە؟",
     "her ke geyştime fřokexane telefonit bo dekem. jimarey telefonit çende? — I'll phone you as soon as I get to the airport. What is your phone number?"
    ],
    [
     "تکایە هەر کاتێک تووشی کێشە بوویت نامەیەکم بۆ بنووسە. دوودڵ مەبە لەوەی پەیوەندیم پێوە بکەیت!",
     "tikaye her katêk tûşî kêşe bûyt nameyekim bo binûse. dûdił mebe lewey peywendîm pêwe bikeyt! — Please write me a letter whenever you run into trouble. Don't hesitate to give me a call!"
    ]
   ],
   "qs": [
    {
     "q": "When did the writer receive the letter?",
     "a": [
      "The day before yesterday",
      "Two days ago"
     ]
    },
    {
     "q": "When will the writer phone?",
     "a": [
      "As soon as they get to the airport",
      "At the airport",
      "When they arrive at the airport"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Reply to a friend's letter: thank them for writing, say you are happy they may visit soon, tell them to call you if they need help, and ask who will phone whom.",
   "sub": "A greeting, thanks for the letter, one sentence about the visit, an offer of help with پەیوەندیم پێوە بکە, and a question about phoning.",
   "use": [
    "نامە",
    "پەیوەندی",
    "تەلەفۆن"
   ],
   "model": [
    "سڵاو تۆم. سوپاس بۆ نامەکەت. دڵخۆشم کە ڕەنگە بەم زووانە بێیتە بۆستن. پەیوەندیم پێوە بکە ئەگەر پێویستت بە یارمەتیی منە. من تەلەفۆنت بۆ بکەم یان تۆ بۆم دەکەیت؟",
    "The model thanks, reacts to news, offers help with پەیوەندیم پێوە بکە and ends with a real question about phoning."
   ]
  }
 },
 {
  "level": "B1",
  "title": "گوتی کە …: reporting what people said",
  "goal": "Report what someone said, told you, asked you to do or asked you.",
  "can": [
   "Report statements with گوتی (کە) … and پێی گوتم …",
   "Report requests with داوای لێ کردم + subjunctive and commands with پێی گوتم بە کەس مەڵێ",
   "Report a question with پرسیاری لە … کرد ئایا …"
  ],
  "words": [
   [
    "گوتی",
    "he/she said",
    "v",
    "gutî"
   ],
   [
    "گوتیان",
    "they said",
    "v",
    "gutyan"
   ],
   [
    "پێی گوتم",
    "he/she told me",
    "phrase",
    "pêy gutim"
   ],
   [
    "پێیان گوتم",
    "they told me",
    "phrase",
    "pêyan gutim"
   ],
   [
    "داوای لێ کردم",
    "he/she asked me (to)",
    "phrase",
    "dawây lê kirdim"
   ],
   [
    "پرسیار",
    "question",
    "n",
    "pirsyar"
   ],
   [
    "زویر",
    "offended",
    "adj",
    "zwîr"
   ],
   [
    "تینوو",
    "thirsty",
    "adj",
    "tînû"
   ],
   [
    "پارێزەر",
    "lawyer",
    "n",
    "parêzer"
   ],
   [
    "حاڵ",
    "state, condition",
    "n",
    "ḧał"
   ],
   [
    "دڵنیا",
    "sure",
    "adj",
    "dilnya"
   ],
   [
    "پلان",
    "plan",
    "n",
    "plan"
   ],
   [
    "وابزانم",
    "I think so; I believe",
    "phrase",
    "wabizanim"
   ]
  ],
  "grammar": {
   "title": "Reported speech: statements, requests and questions",
   "summary": "Report a statement with گوتی: تۆم گوتی کە سبەی یارمەتیمان دەدات (tom gutî ke sibey yarmetîman dedat, Tom said that he'd help us tomorrow).",
   "body": [
    "To report a statement, use **گوتی** (he/she said) or **گوتیان** (they said), optionally followed by **کە** (that): **تۆم گوتی کە سبەی یارمەتیمان دەدات** (Tom said that he'd help us tomorrow). The reported verb keeps the tense of the original words: Tom's present-tense **دەدات** stays as it was.",
    "Sorani can even keep the speaker's own person, like a quotation without quotation marks: **گوتی تینوو بووم**, literally 'he said: I was thirsty', means 'He said that he was thirsty'. To name the listener, use **پێی گوتم** (he/she told me) or **پێیان گوتم** (they told me): **پێیان گوتم کە ئەوان زویر بوون** (They told me that they were offended).",
    "Reported commands and requests take the subjunctive (the form with بـ-): **پێی گوتم پەنجەرەکە بە کراوەیی بهێڵمەوە** (He told me to leave the window open); **داوای لێ کردم ئەمەی بۆ بکەم** (She asked me to do this for him). A reported 'don't' keeps the مە- form: **پێی گوتم بە کەس مەڵێ، بۆیە نەمگوت** (She told me not to tell anyone, so I didn't).",
    "A reported yes/no question uses **پرسیاری لە … کرد** (asked …) with **ئایا** (whether): **تۆم پرسیاری لە ماری کرد ئایا دڵخۆشە** (Tom asked Mary if she was happy). Note the present **دڵخۆشە**: as with statements, the original tense is kept."
   ],
   "ex": [
    [
     "تۆم گوتی کە سبەی یارمەتیمان دەدات.",
     "tom gutî ke sibey yarmetîman dedat. — Tom said that he'd help us tomorrow."
    ],
    [
     "گوتی تینوو بووم.",
     "gutî tînû bûm. — He said that he was thirsty."
    ],
    [
     "پێیان گوتم کە ئەوان زویر بوون.",
     "pêyan gutim ke ewan zwîr bûn. — They told me that they were offended."
    ],
    [
     "پێی گوتم پەنجەرەکە بە کراوەیی بهێڵمەوە.",
     "pêy gutim pencereke be krawey bihêłmewe. — He told me to leave the window open."
    ],
    [
     "داوای لێ کردم ئەمەی بۆ بکەم.",
     "dawây lê kirdim emey bo bikem. — She asked me to do this for him."
    ],
    [
     "تۆم پرسیاری لە ماری کرد ئایا دڵخۆشە.",
     "tom pirsyarî le marî kird aya dilxoşe. — Tom asked Mary if she was happy."
    ]
   ],
   "drills": [
    [
     "Say in Kurdish (Sorani): He said that he was thirsty.",
     [
      "گوتی تینوو بووم."
     ]
    ],
    [
     "Say in Kurdish (Sorani): They told me that they were offended.",
     [
      "پێیان گوتم کە ئەوان زویر بوون."
     ]
    ],
    [
     "Say in Kurdish (Sorani): She told me not to tell anyone, so I didn't.",
     [
      "پێی گوتم بە کەس مەڵێ، بۆیە نەمگوت."
     ]
    ],
    [
     "Say in Kurdish (Sorani): Tom asked Mary if she was happy.",
     [
      "تۆم پرسیاری لە ماری کرد ئایا دڵخۆشە."
     ]
    ],
    [
     "Say in Kurdish (Sorani): She asked me to do this for him.",
     [
      "داوای لێ کردم ئەمەی بۆ بکەم."
     ]
    ],
    [
     "Say in Kurdish (Sorani): She said she wants to be a lawyer.",
     [
      "ئەو گوتی کە دەیەوێت ببێت بە پارێزەر."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did they say?",
   "lines": [
    [
     "A",
     "تۆم چی گوت؟",
     "tom çî gut? — What did Tom say?"
    ],
    [
     "B",
     "تۆم گوتی کە سبەی یارمەتیمان دەدات.",
     "tom gutî ke sibey yarmetîman dedat. — Tom said that he'd help us tomorrow."
    ],
    [
     "A",
     "ئەی ماری؟",
     "ey marî? — And Mary?"
    ],
    [
     "B",
     "ماری گوتی دەیەوێت لە ماڵەوە بمێنێتەوە.",
     "marî gutî deyewêt le małewe bimênêtewe. — Mary said she wanted to stay home."
    ],
    [
     "A",
     "بۆچی؟",
     "boçî? — Why?"
    ],
    [
     "B",
     "پێی گوتم کە حاڵی خراپە.",
     "pêy gutim ke ḧałî xirape. — She told me that she was feeling bad."
    ],
    [
     "A",
     "ئەوە ڕاستە؟",
     "ewe řaste? — Is that true?"
    ],
    [
     "B",
     "وابزانم. بەڵام پێی گوتم بە کەس مەڵێ.",
     "wabizanim. bełam pêy gutim be kes mełê. — I think so. But she told me not to tell anyone."
    ]
   ],
   "qs": [
    {
     "q": "What will Tom do tomorrow?",
     "a": [
      "Help them",
      "Help us"
     ]
    },
    {
     "q": "Why is Mary staying at home?",
     "a": [
      "She feels bad",
      "She is feeling bad",
      "She's not well"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Report a conversation with friends: write what each person said, what one of them asked you to do, and what you were told not to do.",
   "sub": "At least one گوتی (کە) statement, one پێی گوتم report, one داوای لێ کردم request and one reported 'don't' with مە-.",
   "use": [
    "گوتی",
    "پێی گوتم",
    "داوای لێ کردم"
   ],
   "model": [
    "تۆم گوتی کە دێت بۆ ئاهەنگەکە. پێی گوتم کە پلانی هەیە لە هاوینی داهاتوو بچێتە ئوسترالیا. ماری گوتی کە دڵنیا نییە. داوای لێ کردم ئەمەی بۆ بکەم. پێی گوتم بە کەس مەڵێ، بۆیە نەمگوت.",
    "The model reports statements with گوتی کە, a plan with پێی گوتم, a request with the subjunctive بکەم and a reported command with مەڵێ."
   ]
  }
 },
 {
  "level": "B1",
  "title": "قەت … بینیوە؟ experiences and results",
  "goal": "Ask and talk about experiences (ever, never, already, not yet) with the present perfect.",
  "can": [
   "Ask قەت … ؟ / تا ئێستا … ؟ (Have you ever …?) with the present perfect: قەت ئەوت بینیوە؟",
   "Say never and not yet: هەرگیز نەچوومەتە بۆستن, ھێشتا بڕیاری نەداوە",
   "Say already and so far with پێشتر and تا ئێستا"
  ],
  "words": [
   [
    "قەت",
    "ever (in questions); never (with a negative)",
    "adv",
    "qet"
   ],
   [
    "تا ئێستا",
    "so far; ever (in questions)",
    "phrase",
    "ta êsta"
   ],
   [
    "پێشتر",
    "before; already",
    "adv",
    "pêştir"
   ],
   [
    "هێشتا",
    "still; yet",
    "adv",
    "hêşta"
   ],
   [
    "هەرگیز",
    "never",
    "adv",
    "hergîz"
   ],
   [
    "بەناوبانگ",
    "famous",
    "adj",
    "benawbang"
   ],
   [
    "خوێن",
    "blood",
    "n",
    "xwên"
   ],
   [
    "زەڵاتە",
    "salad",
    "n",
    "zełate"
   ],
   [
    "بڕیار",
    "decision",
    "n",
    "biřyar"
   ],
   [
    "گۆیژ",
    "loquat",
    "n",
    "goyj"
   ],
   [
    "چەند جارێک",
    "several times",
    "phrase",
    "çend carêk"
   ],
   [
    "کەشتی",
    "ship",
    "n",
    "keştî"
   ]
  ],
  "grammar": {
   "title": "The present perfect: ever, never, already, yet",
   "summary": "Ask about experience with قەت and the present perfect: قەت ئەوت بینیوە؟ (qet ewit bînîwe?, Have you ever seen her?).",
   "body": [
    "The present perfect ('have done') is built on the past stem with **-وو-** (or **-و-** after ی) and **-ە**: **کردووە** (has done), **بینیوە** (has seen). With transitive verbs the doer is the same small ending as in the simple past: **پێشتر ئەوم بینیوە** (I have seen her before), where -م on **ئەو** means 'I'.",
    "Questions about experience open with **قەت** or **تا ئێستا** (ever, so far): **قەت ئەوت بینیوە؟** (Have you ever seen her?), **تا ئێستا خوێنت بەخشیوە؟** (Have you ever donated blood?). Here -ت means 'you'.",
    "'Never' and 'not yet' put the negative **نە-** on the perfect: **ھێشتا بڕیاری نەداوە** (He hasn't made up his mind yet), **تا ئێستا داوای یارمەتیم لە کەس نەکردووە** (I haven't yet asked anyone for help). With an intransitive verb the person ending sits inside the form: **هەرگیز نەچوومەتە بۆستن** (I have never been to Boston).",
    "'Already' and 'so far' use **پێشتر** and **تا ئێستا** in statements: **پێشتر چەند جارێک ئەمەم کردووە** (I have already done this several times); **تا ئێستا باش ڕۆیشتووە** (It's been great so far)."
   ],
   "ex": [
    [
     "پێشتر ئەوم بینیوە.",
     "pêştir ewim bînîwe. — I have seen her before."
    ],
    [
     "قەت ئەوت بینیوە؟",
     "qet ewit bînîwe? — Have you ever seen her?"
    ],
    [
     "تا ئێستا خوێنت بەخشیوە؟",
     "ta êsta xwênit bexşîwe? — Have you ever donated blood?"
    ],
    [
     "ھێشتا بڕیاری نەداوە.",
     "hêşta biřyarî nedawe. — He hasn't made up his mind yet."
    ],
    [
     "هەرگیز نەچوومەتە بۆستن.",
     "hergîz neçûmete bostin. — I have never been to Boston."
    ],
    [
     "پێشتر چەند جارێک ئەمەم کردووە.",
     "pêştir çend carêk emem kirdûe. — I have already done this several times."
    ]
   ],
   "drills": [
    [
     "Say in Kurdish (Sorani): Have you ever seen her?",
     [
      "قەت ئەوت بینیوە؟"
     ]
    ],
    [
     "Say in Kurdish (Sorani): I have never been to Boston.",
     [
      "هەرگیز نەچوومەتە بۆستن."
     ]
    ],
    [
     "Say in Kurdish (Sorani): He hasn't made up his mind yet.",
     [
      "ھێشتا بڕیاری نەداوە."
     ]
    ],
    [
     "Say in Kurdish (Sorani), speaking to one person: Have you ever donated blood?",
     [
      "تا ئێستا خوێنت بەخشیوە؟"
     ]
    ],
    [
     "Say in Kurdish (Sorani): It's been great so far.",
     [
      "تا ئێستا باش ڕۆیشتووە."
     ]
    ],
    [
     "Say in Kurdish (Sorani): I have already done this several times.",
     [
      "پێشتر چەند جارێک ئەمەم کردووە."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Have you tried it?",
   "lines": [
    [
     "A",
     "تا ئێستا ئەم زەڵاتە نوێیەت تاقیکردووەتەوە؟",
     "ta êsta em zełate nwêyet taqîkirdûetewe? — Have you tried this new salad yet?"
    ],
    [
     "B",
     "نا. هێشتا هیچ کاممان نانمان نەخواردووە.",
     "na. hêşta hîç kamman naman nexwardûe. — No. None of us have eaten yet."
    ],
    [
     "A",
     "تا ئێستا گۆیژی ژاپۆنیت خواردووە؟",
     "ta êsta goyjî japonît xwardûe? — Have you ever eaten a loquat?"
    ],
    [
     "B",
     "نا، هەرگیز. باشە؟",
     "na, hergîz. başe? — No, never. Is it good?"
    ],
    [
     "A",
     "زۆر باشە. دەتەوێت تاقی بکەیتەوە؟",
     "zor başe. detewêt taqî bikeytewe? — It's very good. Do you want to try it?"
    ],
    [
     "B",
     "بەڵێ، با تاقی بکەمەوە.",
     "bełê, ba taqî bikemewe. — Yes, let me try it."
    ],
    [
     "A",
     "پێشتر چەند جارێک ئەمەم کردووە.",
     "pêştir çend carêk emem kirdûe. — I have already made this several times."
    ],
    [
     "B",
     "زۆر باشە!",
     "zor başe! — It's very good!"
    ]
   ],
   "qs": [
    {
     "q": "Has B ever eaten a loquat?",
     "a": [
      "No",
      "No, never"
     ]
    },
    {
     "q": "Has A made this dish before?",
     "a": [
      "Yes",
      "Yes, several times"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "کاتێک، پێش ئەوەی، دوای: telling events in order",
  "goal": "Tell a short story in order, linking events with when, before, after, first, later and in the end.",
  "can": [
   "Link events with کاتێک (when), پێش ئەوەی + subjunctive (before) and دوای (after)",
   "Contrast background دەژیا with the event دەستی پێ کرد, and use کردبوو (had done)",
   "Order a story with سەرەتا، دواتر، لە کۆتاییدا"
  ],
  "words": [
   [
    "کاتێک",
    "when",
    "conj",
    "katêk"
   ],
   [
    "پێش ئەوەی",
    "before (+ subjunctive)",
    "conj",
    "pêş ewey"
   ],
   [
    "دوای",
    "after",
    "prep",
    "dway"
   ],
   [
    "سەرەتا",
    "first; at first",
    "adv",
    "sereta"
   ],
   [
    "دواتر",
    "later; then; next",
    "adv",
    "dwatir"
   ],
   [
    "لە کۆتاییدا",
    "in the end, eventually",
    "phrase",
    "le kotayîda"
   ],
   [
    "هەواڵ",
    "news",
    "n",
    "hewał"
   ],
   [
    "جەنگ",
    "war",
    "n",
    "ceng"
   ],
   [
    "نیوەشەو",
    "midnight",
    "n",
    "nîweşew"
   ],
   [
    "هەڵپەڕکێکە",
    "the dance",
    "n",
    "hełpeřkêke"
   ],
   [
    "گەیشت",
    "arrived",
    "v",
    "geyşt"
   ],
   [
    "ڕای گۆڕی",
    "changed his/her mind",
    "phrase",
    "řay gořî"
   ]
  ],
  "grammar": {
   "title": "Time clauses and sequencing a story",
   "summary": "Link two past events with کاتێک: کاتێک هەواڵەکەی بیست، ڕەنگی سپی بوو (katêk hewałekey bîst, řengî spî bû, When he heard the news, he turned pale).",
   "body": [
    "**کاتێک** (when) introduces a time clause, which can come before or after the main clause: **کاتێک هەواڵەکەی بیست، ڕەنگی سپی بوو** (When he heard the news, he turned pale); **سەردانی تۆمم کرد کاتێک لە بۆستن بووم** (I visited Tom when I was in Boston).",
    "For the background, use the past with **دە-** (was doing); for the event that happens, use the simple past: **لە ئینگلتەرا دەژیا کاتێک جەنگ دەستی پێ کرد** (She was living in England when the war started). For something that had already happened, the verb takes **-بوو**: **کاتێک گەیشتمە ئەوێ، هەڵپەڕکێکە دەستی پێ کردبوو** (The dance had already started when I got there).",
    "**پێش ئەوەی** (before) is followed by the subjunctive even in a past story: **تۆم پێش ئەوەی بچێتە بۆستن لێرە دەژیا** (Tom lived here before he moved to Boston): **بچێتە**, not a past form. **دوای** (after) takes a noun: **تۆم دوای نیوەشەو گەیشت** (Tom arrived after midnight), and **دوای ئەوە** is 'after that': **ماری بۆ ماوەی دوو ڕۆژ دوای ئەوە گریا** (Mary cried for two days after that).",
    "To order the steps of a story, use **سەرەتا** (first): **سەرەتا، دەبێت لە فەرهەنگ بۆی بگەڕێیت** (First of all, you have to look it up in the dictionary); **دواتر** (later, then): **با دواتر باس لەو کێشەیە بکەین** (Let's discuss that problem later); and **لە کۆتاییدا** (in the end): **لە کۆتاییدا، ڕای گۆڕی** (Eventually, he changed his mind)."
   ],
   "ex": [
    [
     "کاتێک هەواڵەکەی بیست، ڕەنگی سپی بوو.",
     "katêk hewałekey bîst, řengî spî bû. — When he heard the news, he turned pale."
    ],
    [
     "لە ئینگلتەرا دەژیا کاتێک جەنگ دەستی پێ کرد.",
     "le înglitera dejya katêk ceng destî pê kird. — She was living in England when the war started."
    ],
    [
     "کاتێک گەیشتمە ئەوێ، هەڵپەڕکێکە دەستی پێ کردبوو.",
     "katêk geyştime ewê, hełpeřkêke destî pê kirdbû. — The dance had already started when I got there."
    ],
    [
     "تۆم پێش ئەوەی بچێتە بۆستن لێرە دەژیا.",
     "tom pêş ewey biçête bostin lêre dejya. — Tom lived here before he moved to Boston."
    ],
    [
     "تۆم دوای نیوەشەو گەیشت.",
     "tom dway nîweşew geyşt. — Tom arrived after midnight."
    ],
    [
     "لە کۆتاییدا، ڕای گۆڕی.",
     "le kotayîda, řay gořî. — Eventually, he changed his mind."
    ]
   ],
   "drills": [
    [
     "Say in Kurdish (Sorani): When he heard the news, he turned pale.",
     [
      "کاتێک هەواڵەکەی بیست، ڕەنگی سپی بوو."
     ]
    ],
    [
     "Say in Kurdish (Sorani): The dance had already started when I got there.",
     [
      "کاتێک گەیشتمە ئەوێ، هەڵپەڕکێکە دەستی پێ کردبوو."
     ]
    ],
    [
     "Say in Kurdish (Sorani): Tom lived here before he moved to Boston.",
     [
      "تۆم پێش ئەوەی بچێتە بۆستن لێرە دەژیا."
     ]
    ],
    [
     "Say in Kurdish (Sorani): Tom arrived after midnight.",
     [
      "تۆم دوای نیوەشەو گەیشت."
     ]
    ],
    [
     "Say in Kurdish (Sorani): Eventually, he changed his mind.",
     [
      "لە کۆتاییدا، ڕای گۆڕی."
     ]
    ],
    [
     "Say in Kurdish (Sorani): She was living in England when the war started.",
     [
      "لە ئینگلتەرا دەژیا کاتێک جەنگ دەستی پێ کرد.",
      "کاتێک جەنگ دەستی پێ کرد لە ئینگلتەرا دەژیا."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Last night",
   "lines": [
    [
     "A",
     "دوێنێ شەو چیت کرد؟",
     "dwênê şew çît kird? — What did you do last night?"
    ],
    [
     "B",
     "سەرەتا چووم بۆ ماڵی هاوڕێیەکم.",
     "sereta çûm bo małî hawřêyekim. — First I went to a friend's house."
    ],
    [
     "A",
     "ئەی دواتر؟",
     "ey dwatir? — And then?"
    ],
    [
     "B",
     "دواتر چووم بۆ ئاهەنگەکە. کاتێک گەیشتمە ئەوێ، هەڵپەڕکێکە دەستی پێ کردبوو.",
     "dwatir çûm bo ahengeke. katêk geyştime ewê, hełpeřkêke destî pê kirdbû. — Then I went to the party. When I got there, the dance had already started."
    ],
    [
     "A",
     "تۆم لەوێ بوو؟",
     "tom lewê bû? — Was Tom there?"
    ],
    [
     "B",
     "نا. تۆم دوای نیوەشەو گەیشت.",
     "na. tom dway nîweşew geyşt. — No. Tom arrived after midnight."
    ],
    [
     "A",
     "ئەی ماری؟",
     "ey marî? — And Mary?"
    ],
    [
     "B",
     "ماری سەرەتا ویستی بێت، بەڵام لە کۆتاییدا ڕای گۆڕی.",
     "marî sereta wîstî bêt, bełam le kotayîda řay gořî. — At first Mary wanted to come, but in the end she changed her mind."
    ]
   ],
   "qs": [
    {
     "q": "When did Tom arrive?",
     "a": [
      "After midnight"
     ]
    },
    {
     "q": "Had the dance started when B arrived?",
     "a": [
      "Yes",
      "Yes, it had already started"
     ]
    },
    {
     "q": "Did Mary come?",
     "a": [
      "No",
      "No, she changed her mind"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "جاران و ئێستا: habits and change",
  "goal": "Describe past habits, compare them with the present, and say how people and things have changed.",
  "can": [
   "Describe past habits with دە- + past: لە بانکێک کارم دەکرد",
   "Compare with وەک جاران and say 'not any more' with ئیتر / چیتر",
   "Say 'became' with بوو بە and 'will become' with دەبێتە"
  ],
  "words": [
   [
    "جاران",
    "in the past, as before",
    "adv",
    "caran"
   ],
   [
    "ئیتر",
    "any more (with a negative)",
    "adv",
    "îtir"
   ],
   [
    "چیتر",
    "any more (with a negative)",
    "adv",
    "çîtir"
   ],
   [
    "بوو بە",
    "became",
    "phrase",
    "bû be"
   ],
   [
    "دەبێتە",
    "will become",
    "v",
    "debête"
   ],
   [
    "گۆرانیبێژ",
    "singer",
    "n",
    "goranîbêj"
   ],
   [
    "ناودار",
    "famous",
    "adj",
    "nawdar"
   ],
   [
    "گەنج",
    "young",
    "adj",
    "genc"
   ],
   [
    "جار جار",
    "from time to time",
    "adv",
    "car car"
   ],
   [
    "ڕۆژ بە ڕۆژ",
    "day by day",
    "adv",
    "řoj be řoj"
   ],
   [
    "دەوڵەمەند",
    "rich",
    "adj",
    "dewłemend"
   ],
   [
    "بانک",
    "bank",
    "n",
    "bank"
   ]
  ],
  "grammar": {
   "title": "Past habits and change: used to, not any more, become",
   "summary": "Compare then and now with وەک جاران: تۆم وەک جاران دڵخۆش نییە (tom wek caran dilxoş nîye, Tom isn't as happy as he used to be).",
   "body": [
    "A past habit ('used to') uses the past with **دە-**: **پێشتر لە بانکێک کارم دەکرد کاتێک لە لەندەن دەژیام** (I used to work in a bank when I lived in London); **کاتێک گەنج بوو زوو لە خەو هەڵدەستا** (He used to get up early when he was young). **پێشتر** (before, formerly) often marks it.",
    "To compare with the past, use **وەک جاران** or **ئەوەندەی جاران** (as … as before) with a negative: **تۆم وەک جاران دڵخۆش نییە** (Tom isn't as happy as he used to be); **ئەوەندەی جاران دەوڵەمەند نییە** (She isn't as rich as she used to be).",
    "'Not any more' is **ئیتر** or **چیتر** with a negative verb: **ئەو چیتر لەوێ ناژی** (He doesn't live there anymore); **ئیتر قسە لەگەڵ یەکتر ناکەن** (They don't talk to each other anymore).",
    "'Become' is **بوو بە** + noun in the past and **دەبێتە** for the future: **بۆب بوو بە ئەندازیار** (Bob became an engineer), **تۆم دەبێتە دکتۆر** (Tom will become a doctor). Gradual change uses **ڕۆژ بە ڕۆژ** with **دەبێت**: **ڕۆژ بە ڕۆژ باشتر دەبێت** (He is getting better day by day)."
   ],
   "ex": [
    [
     "پێشتر لە بانکێک کارم دەکرد کاتێک لە لەندەن دەژیام.",
     "pêştir le bankêk karim dekird katêk le lenden dejyam. — I used to work in a bank when I lived in London."
    ],
    [
     "کاتێک گەنج بوو زوو لە خەو هەڵدەستا.",
     "katêk genc bû zû le xew hełdesta. — He used to get up early when he was young."
    ],
    [
     "تۆم وەک جاران دڵخۆش نییە.",
     "tom wek caran dilxoş nîye. — Tom isn't as happy as he used to be."
    ],
    [
     "ئەو چیتر لەوێ ناژی.",
     "ew çîtir lewê najî. — He doesn't live there anymore."
    ],
    [
     "بۆب بوو بە ئەندازیار.",
     "bob bû be endazyar. — Bob became an engineer."
    ],
    [
     "ڕۆژ بە ڕۆژ باشتر دەبێت.",
     "řoj be řoj baştir debêt. — He is getting better day by day."
    ]
   ],
   "drills": [
    [
     "Say in Kurdish (Sorani): I used to work in a bank when I lived in London.",
     [
      "پێشتر لە بانکێک کارم دەکرد کاتێک لە لەندەن دەژیام."
     ]
    ],
    [
     "Say in Kurdish (Sorani): Tom isn't as happy as he used to be.",
     [
      "تۆم وەک جاران دڵخۆش نییە."
     ]
    ],
    [
     "Say in Kurdish (Sorani): He doesn't live there anymore.",
     [
      "ئەو چیتر لەوێ ناژی."
     ]
    ],
    [
     "Say in Kurdish (Sorani): Bob became an engineer.",
     [
      "بۆب بوو بە ئەندازیار."
     ]
    ],
    [
     "Say in Kurdish (Sorani): He is getting better day by day.",
     [
      "ڕۆژ بە ڕۆژ باشتر دەبێت."
     ]
    ],
    [
     "Say in Kurdish (Sorani): They don't talk to each other anymore.",
     [
      "ئیتر قسە لەگەڵ یەکتر ناکەن."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What happened to Tom?",
   "lines": [
    [
     "A",
     "تۆم چۆنە؟",
     "tom çone? — How is Tom?"
    ],
    [
     "B",
     "تۆم بوو بە گۆرانیبێژێکی ناودار.",
     "tom bû be goranîbêjêkî nawdar. — Tom became a famous singer."
    ],
    [
     "A",
     "بەڕاستی؟ پێشتر لە بانکێک کاری دەکرد.",
     "beřastî? pêştir le bankêk karî dekird. — Really? He used to work in a bank."
    ],
    [
     "B",
     "بەڵێ، بەڵام ئێستا هەموو شتێک جیاوازە.",
     "bełê, bełam êsta hemû ştêk cyawaze. — Yes, but everything is different now."
    ],
    [
     "A",
     "هێشتا لە بۆستن دەژی؟",
     "hêşta le bostin dejî? — Is he still living in Boston?"
    ],
    [
     "B",
     "نا، ئەو چیتر لەوێ ناژی.",
     "na, ew çîtir lewê najî. — No, he doesn't live there anymore."
    ],
    [
     "A",
     "دڵخۆشە؟",
     "dilxoşe? — Is he happy?"
    ],
    [
     "B",
     "وەک جاران دڵخۆش نییە، بەڵام ڕۆژ بە ڕۆژ باشتر دەبێت.",
     "wek caran dilxoş nîye, bełam řoj be řoj baştir debêt. — He isn't as happy as he used to be, but he's getting better day by day."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom become?",
     "a": [
      "A famous singer",
      "A singer"
     ]
    },
    {
     "q": "Where did Tom use to work?",
     "a": [
      "In a bank",
      "At a bank"
     ]
    }
   ]
  },
  "text": {
   "title": "تۆم، جاران و ئێستا",
   "kind": "Story",
   "paras": [
    [
     "تۆم پێش ئەوەی بچێتە بۆستن لێرە دەژیا. کاتێک گەنج بوو زوو لە خەو هەڵدەستا. زۆری دەخوێندەوە.",
     "tom pêş ewey biçête bostin lêre dejya. katêk genc bû zû le xew hełdesta. zorî dexwêndewe. — Tom lived here before he moved to Boston. He used to get up early when he was young. He used to read a lot."
    ],
    [
     "دواتر تۆم بوو بە گۆرانیبێژێکی ناودار. ئێستا هەمووان باسی دەکەن.",
     "dwatir tom bû be goranîbêjêkî nawdar. êsta hemûan basî deken. — Later Tom became a famous singer. Now everybody is talking about him."
    ],
    [
     "بەڵام تۆم وەک جاران دڵخۆش نییە. جار جار، بیر لە دایکی دەکاتەوە کە چیتر لە ژیاندا نییە.",
     "bełam tom wek caran dilxoş nîye. car car, bîr le daykî dekatewe ke çîtir le jiyanda nîye. — But Tom isn't as happy as he used to be. From time to time he thinks about his mother, who is no longer living."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom do a lot when he was young?",
     "a": [
      "He read a lot",
      "Read",
      "He got up early"
     ]
    },
    {
     "q": "Who does Tom think about from time to time?",
     "a": [
      "His mother",
      "His mum"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "خۆزگە، دەبوایە: wishes and regrets",
  "goal": "Express wishes about the present and past, say what should or should not have happened, and voice regret.",
  "can": [
   "Wish with خۆزگە + past-form verb: خۆزگە دەمتوانی زیاتر بمێنمەوە",
   "Say should have / shouldn't have with دەبوایە … بکردایە and نەدەبوو …",
   "Express regret with پەشیمانم کە …"
  ],
  "words": [
   [
    "خۆزگە",
    "I wish; if only",
    "particle",
    "xozge"
   ],
   [
    "دەبوایە",
    "should have; had to",
    "v",
    "debwaye"
   ],
   [
    "نەدەبوو",
    "should not have",
    "v",
    "nedebû"
   ],
   [
    "پەشیمان",
    "sorry, regretful",
    "adj",
    "peşîman"
   ],
   [
    "متمانە",
    "trust",
    "n",
    "mitmane"
   ],
   [
    "بێهیوا",
    "disappointed",
    "adj",
    "bêhîwa"
   ],
   [
    "پیرۆزبایی",
    "congratulations",
    "n",
    "pîrozbayî"
   ],
   [
    "ئاهەنگ",
    "party, celebration",
    "n",
    "aheng"
   ],
   [
    "هیوا",
    "hope; wish",
    "n",
    "hîwa"
   ],
   [
    "ئایسکرێم",
    "ice cream",
    "n",
    "ayskrêm"
   ],
   [
    "زووتر",
    "sooner, earlier",
    "adv",
    "zûtir"
   ],
   [
    "هاوسەرگیری",
    "marriage, wedding",
    "n",
    "hawsergîrî"
   ]
  ],
  "grammar": {
   "title": "Wishes and regrets: خۆزگە، دەبوایە، نەدەبوو",
   "summary": "Wish with خۆزگە and a past-form verb: خۆزگە دەمتوانی زیاتر بمێنمەوە (xozge demtwanî zyatir bimênmewe, I wish I could stay longer).",
   "body": [
    "A wish about the present uses **خۆزگە** with a past-form verb, often ending in **-ایە**: **خۆزگە ئەوەندەی تۆ پارەم هەبوایە** (I wish I had as much money as you), from هەیە 'there is / have'. 'I wish I could' is **خۆزگە دەمتوانی** + subjunctive: **خۆزگە دەمتوانی زیاتر بمێنمەوە** (I wish I could stay longer).",
    "A wish about someone else's habit uses the past with دە-: **خۆزگە ئەوەندە تەماشای تەلەڤیزیۆنتان نەدەکرد** (I wish you wouldn't watch so much TV). A wish about a finished past action uses the form in **-با**: **خۆزگە ئەوەت کردبا کە داوام لێکردی بیکەی** (I wish you had done what I asked you to do).",
    "'Should have' is **دەبوایە** (or **دەبوو**) with a verb in **-ایە** or **-با**: **دەبوایە زووتر ئەوەم بکردایە** (I should have done that sooner), **دەبوایە دوێنێ ئەم نامەیەم بنووسیبا** (I should have written this letter yesterday). 'Shouldn't have' is **نەدەبوو**: **نەدەبوو متمانەم پێت بکردایە** (I should not have trusted you); **بەڕاستی نەدەبوو ئەوەندە ئایسکرێم بخۆم** (I really shouldn't have eaten so much ice cream).",
    "Regret is **پەشیمانم کە …** (I regret that …): **پەشیمانم کە پێم گوتیت** (I regret that I told you). A proverb-like sentence sums it up: **باشترە لەوەی کردووتە پەشیمان بیتەوە نەک لەوەی کە نەتکردووە** (It's better to regret what you've done than what you haven't)."
   ],
   "ex": [
    [
     "خۆزگە ئەوەندەی تۆ پارەم هەبوایە.",
     "xozge ewendey to parem hebwaye. — I wish I had as much money as you."
    ],
    [
     "خۆزگە دەمتوانی زیاتر بمێنمەوە.",
     "xozge demtwanî zyatir bimênmewe. — I wish I could stay longer."
    ],
    [
     "خۆزگە ئەوەت کردبا کە داوام لێکردی بیکەی.",
     "xozge ewet kirdba ke dawam lêkirdî bîkey. — I wish you had done what I asked you to do."
    ],
    [
     "دەبوایە زووتر ئەوەم بکردایە.",
     "debwaye zûtir ewem bikirdaye. — I should have done that sooner."
    ],
    [
     "نەدەبوو متمانەم پێت بکردایە.",
     "nedebû mitmanem pêt bikirdaye. — I should not have trusted you."
    ],
    [
     "پەشیمانم کە پێم گوتیت.",
     "peşîmanim ke pêm gutît. — I regret that I told you."
    ]
   ],
   "drills": [
    [
     "Say in Kurdish (Sorani): I wish I could stay longer.",
     [
      "خۆزگە دەمتوانی زیاتر بمێنمەوە."
     ]
    ],
    [
     "Say in Kurdish (Sorani): I wish I had as much money as you.",
     [
      "خۆزگە ئەوەندەی تۆ پارەم هەبوایە."
     ]
    ],
    [
     "Say in Kurdish (Sorani): I should have done that sooner.",
     [
      "دەبوایە زووتر ئەوەم بکردایە."
     ]
    ],
    [
     "Say in Kurdish (Sorani): I should not have trusted you.",
     [
      "نەدەبوو متمانەم پێت بکردایە."
     ]
    ],
    [
     "Say in Kurdish (Sorani): I regret that I told you.",
     [
      "پەشیمانم کە پێم گوتیت."
     ]
    ],
    [
     "Say in Kurdish (Sorani), speaking to several people: You should have waited for us.",
     [
      "دەبوایە چاوەڕێی ئێمەتان بکردایە."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Too much ice cream",
   "lines": [
    [
     "A",
     "چی بووە؟",
     "çî bûe? — What's wrong?"
    ],
    [
     "B",
     "بەڕاستی نەدەبوو ئەوەندە ئایسکرێم بخۆم.",
     "beřastî nedebû ewende ayskrêm bixom. — I really shouldn't have eaten so much ice cream."
    ],
    [
     "A",
     "دەبوایە بڵێیت نەخێر.",
     "debwaye biłêyt nexêr. — You should have said no."
    ],
    [
     "B",
     "ڕاستە. خۆزگە ئەو ئازارە نەدەما.",
     "řaste. xozge ew azare nedema. — True. I wish the pain would go away."
    ],
    [
     "A",
     "دەبوو لە ماڵەوە بمێنیتەوە.",
     "debû le małewe bimênîtewe. — You should have stayed at home."
    ],
    [
     "B",
     "دەزانم. پەشیمانم کە هاتم.",
     "dezanim. peşîmanim ke hatim. — I know. I regret that I came."
    ],
    [
     "A",
     "باشترە بڕۆین.",
     "baştire biřoyn. — We'd better leave."
    ],
    [
     "B",
     "بەڵێ، با بڕۆین.",
     "bełê, ba biřoyn. — Yes, let's go."
    ]
   ],
   "qs": [
    {
     "q": "What did B eat too much of?",
     "a": [
      "Ice cream"
     ]
    },
    {
     "q": "What does B regret?",
     "a": [
      "Coming",
      "That he came",
      "That she came"
     ]
    }
   ]
  },
  "text": {
   "title": "دوای ئاهەنگی هاوسەرگیری",
   "kind": "Letter",
   "paras": [
    [
     "پیرۆزبایی ڕۆژی هاوسەرگیریتان لێدەکەین، و هیوای باشترینتان بۆ دەخوازین. دەبوایە دوێنێ ئەم نامەیەم بنووسیبا.",
     "pîrozbayî řojî hawsergîrîtan lêdekeyn, û hîway baştirîntan bo dexwazîn. debwaye dwênê em nameyem binûsîba. — We congratulate you on your wedding day and wish you all the best. I should have written this letter yesterday."
    ],
    [
     "بەڕاستی کاتێکی خۆشم بەسەر برد. خۆزگە دەمتوانی زیاتر بمێنمەوە.",
     "beřastî katêkî xoşim beser bird. xozge demtwanî zyatir bimênmewe. — I really had a good time. I wish I could stay longer."
    ],
    [
     "خۆزگە دەمتوانی ناو و دەموچاوی خەڵکم بیربکەوێتەوە. پەیوەندیتان پێوە دەکەم.",
     "xozge demtwanî naw û demuçawî xełkim bîrbikewêtewe. peywendîtan pêwe dekem. — I wish I could remember people's names and faces. I will get in touch with you."
    ]
   ],
   "qs": [
    {
     "q": "What are the writers congratulating the couple on?",
     "a": [
      "Their wedding",
      "Their wedding day"
     ]
    },
    {
     "q": "What should the writer have done yesterday?",
     "a": [
      "Written the letter",
      "Write this letter"
     ]
    },
    {
     "q": "What does the writer wish he or she could remember?",
     "a": [
      "People's names and faces",
      "Names and faces"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note of regret to a friend after a disagreement: say what you should have done, what you regret, and what you wish.",
   "sub": "At least one دەبوایە sentence, one پەشیمانم کە sentence and one خۆزگە wish, ending with a general reflection.",
   "use": [
    "دەبوایە",
    "پەشیمان",
    "خۆزگە"
   ],
   "model": [
    "دەبوایە دوێنێ ئەم نامەیەم بنووسیبا. پەشیمانم کە پێم گوتیت. دەبوایە بڵێم نەخێر. خۆزگە دەمتوانی بیر لە وەڵامێکی باش بکەمەوە. باشترە لەوەی کردووتە پەشیمان بیتەوە نەک لەوەی کە نەتکردووە.",
    "The model moves from a late apology (دەبوایە … بنووسیبا) to regret (پەشیمانم کە), a wish (خۆزگە دەمتوانی) and a closing reflection."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ئەوە … بوو کە: emphasis and focus",
  "goal": "Put a time, a person, a reason or an idea in focus with cleft sentences and emphatic frames.",
  "can": [
   "Front a focused element with … بوو کە: پار بوو کە تۆم ئەوەی کرد",
   "Use ئەوە ئەو شتەیە کە …, ئەو کەسەیە کە … and لەبەر ئەوەیە …",
   "Use تاکە شتێک کە … ئەوەیە … and هیچ سەیر نییە کە …"
  ],
  "words": [
   [
    "ڕێک",
    "exactly",
    "adv",
    "řêk"
   ],
   [
    "تاکە",
    "only, sole",
    "adj",
    "take"
   ],
   [
    "سەیر",
    "strange; surprising",
    "adj",
    "seyr"
   ],
   [
    "سەرکەوتوو",
    "successful",
    "adj",
    "serkewtû"
   ],
   [
    "پار",
    "last year",
    "adv",
    "par"
   ],
   [
    "لەبەر ئەوەیە",
    "that's why",
    "phrase",
    "leber eweye"
   ],
   [
    "مەبەست",
    "meaning; intention",
    "n",
    "mebest"
   ],
   [
    "چاوەڕوان",
    "waiting",
    "adj",
    "çaweřwan"
   ],
   [
    "هەمیشە",
    "always",
    "adv",
    "hemîşe"
   ],
   [
    "خەڵک",
    "people",
    "n",
    "xełk"
   ],
   [
    "شکاند",
    "broke",
    "v",
    "şikand"
   ],
   [
    "دەزانیت",
    "you know",
    "v",
    "dezanît"
   ]
  ],
  "grammar": {
   "title": "Clefts and emphatic frames",
   "summary": "Front what you want to stress and add بوو کە: پار بوو کە تۆم ئەوەی کرد (par bû ke tom ewey kird, It was last year that Tom did that).",
   "body": [
    "Sorani's basic order puts the verb last (SOV): **تۆم ئەوەی کرد** (Tom did that). To put one element in the spotlight, move it to the front, follow it with a form of 'to be' and **کە**, and let the rest of the sentence follow: **پار بوو کە تۆم ئەوەی کرد** (It was last year that Tom did that).",
    "'That's what …' uses **ئەوە** + a noun with **-ە / -یە** (is) + **کە**: **ئەوە ئەو شتەیە کە خەڵک هەمیشە دەیڵێن** (That's what people always say); compare the plain sentence **خەڵک هەمیشە ئەوە دەڵێن**. **ڕێک** (exactly) sharpens the focus: **ئەمە ڕێک ئەوە بوو کە ویستم ڕوو بدات** (That's exactly what I wanted to happen); **ڕێک مەبەستی ئەوەیە!** (That's exactly what it means!).",
    "A person in focus uses **ئەو کەسەیە کە**: **تۆم ئەو کەسەیە کە پەنجەرەکەی شکاند** (Tom's the one who broke the window). A reason in focus uses **لەبەر ئەوەیە** (that's why): **لەبەر ئەوەیە کەس نایەوێت کارت لەگەڵ بکات** (That's why no one wants to work with you).",
    "Two more emphatic frames: **تاکە شتێک کە … ئەوەیە …** (the only thing … is …): **تاکە شتێک کە پێویستە بیکەیت ئەوەیە چاوەڕوان بیت** (The only thing you need to do is wait); and **هیچ سەیر نییە کە …** (it's no wonder that …): **هیچ سەیر نییە کە ئەو سەرکەوتوو بوو** (It is no wonder that he has succeeded)."
   ],
   "ex": [
    [
     "پار بوو کە تۆم ئەوەی کرد.",
     "par bû ke tom ewey kird. — It was last year that Tom did that."
    ],
    [
     "ئەمە ڕێک ئەوە بوو کە ویستم ڕوو بدات.",
     "eme řêk ewe bû ke wîstim řû bidat. — That's exactly what I wanted to happen."
    ],
    [
     "ئەوە ئەو شتەیە کە خەڵک هەمیشە دەیڵێن.",
     "ewe ew şteye ke xełk hemîşe deyłên. — That's what people always say."
    ],
    [
     "لەبەر ئەوەیە کەس نایەوێت کارت لەگەڵ بکات.",
     "leber eweye kes nayewêt karit legeł bikat. — That's why no one wants to work with you."
    ],
    [
     "تاکە شتێک کە پێویستە بیکەیت ئەوەیە چاوەڕوان بیت.",
     "take ştêk ke pêwîste bîkeyt eweye çaweřwan bît. — The only thing you need to do is wait."
    ],
    [
     "هیچ سەیر نییە کە ئەو سەرکەوتوو بوو.",
     "hîç seyr nîye ke ew serkewtû bû. — It is no wonder that he has succeeded."
    ]
   ],
   "drills": [
    [
     "Say in Kurdish (Sorani): It was last year that Tom did that.",
     [
      "پار بوو کە تۆم ئەوەی کرد."
     ]
    ],
    [
     "Say in Kurdish (Sorani): That's exactly what I wanted to happen.",
     [
      "ئەمە ڕێک ئەوە بوو کە ویستم ڕوو بدات."
     ]
    ],
    [
     "Say in Kurdish (Sorani): That's why no one wants to work with you.",
     [
      "لەبەر ئەوەیە کەس نایەوێت کارت لەگەڵ بکات.",
      "لەبەر ئەوەیە کەس نایەوێت کار لەگەڵ ئێوە بکات."
     ]
    ],
    [
     "Say in Kurdish (Sorani): The only thing you need to do is wait.",
     [
      "تاکە شتێک کە پێویستە بیکەیت ئەوەیە چاوەڕوان بیت."
     ]
    ],
    [
     "Say in Kurdish (Sorani): It is no wonder that he has succeeded.",
     [
      "هیچ سەیر نییە کە ئەو سەرکەوتوو بوو."
     ]
    ],
    [
     "Say in Kurdish (Sorani), with the cleft ئەو کەسەیە کە: Tom's the one who broke the window.",
     [
      "تۆم ئەو کەسەیە کە پەنجەرەکەی شکاند."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The broken window",
   "lines": [
    [
     "A",
     "دەزانیت کێ پەنجەرەکەی شکاند؟",
     "dezanît kê pencerekey şikand? — Do you know who broke the window?"
    ],
    [
     "B",
     "تۆم ئەو کەسەیە کە پەنجەرەکەی شکاند.",
     "tom ew keseye ke pencerekey şikand. — Tom's the one who broke the window."
    ],
    [
     "A",
     "کەی؟",
     "key? — When?"
    ],
    [
     "B",
     "پار بوو کە تۆم ئەوەی کرد.",
     "par bû ke tom ewey kird. — It was last year that Tom did that."
    ],
    [
     "A",
     "ئێستا چی بکەین؟",
     "êsta çî bikeyn? — What shall we do now?"
    ],
    [
     "B",
     "تاکە شتێک کە پێویستە بیکەیت ئەوەیە چاوەڕوان بیت.",
     "take ştêk ke pêwîste bîkeyt eweye çaweřwan bît. — The only thing you need to do is wait."
    ],
    [
     "A",
     "ئەوە ئەو شتەیە کە خەڵک هەمیشە دەیڵێن.",
     "ewe ew şteye ke xełk hemîşe deyłên. — That's what people always say."
    ]
   ],
   "qs": [
    {
     "q": "Who broke the window?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "When did it happen?",
     "a": [
      "Last year"
     ]
    },
    {
     "q": "What does B advise?",
     "a": [
      "To wait",
      "Wait"
     ]
    }
   ]
  }
 }
]);
