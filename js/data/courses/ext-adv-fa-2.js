import { advBlock } from './_adv.js';

// Persian (Farsi) B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FA_2 = advBlock('fa', 38, [
 {
  "level": "A1",
  "title": "عاشق هستم، احتیاج دارم: loving and needing",
  "goal": "Say what you love, like and need with عاشق … هستم, را دوست دارم and به … احتیاج دارم.",
  "can": [
   "Say من عاشق گربه ها هستم for I love cats",
   "Say من موسیقی را دوست دارم with را after the thing liked",
   "Say من به یک بغل احتیاج دارم for a need"
  ],
  "words": [
   [
    "عاشق",
    "in love, lover",
    "adj",
    "āšeq"
   ],
   [
    "احتیاج",
    "need",
    "n",
    "ehtiyāj"
   ],
   [
    "دوست",
    "friend, dear (as in دوست دارم)",
    "n",
    "dust"
   ],
   [
    "گربه",
    "cat",
    "n",
    "gorbe"
   ],
   [
    "موسیقی",
    "music",
    "n",
    "musiqi"
   ],
   [
    "بغل",
    "hug, embrace",
    "n",
    "baqal"
   ],
   [
    "همه",
    "all, everything",
    "pron",
    "hame"
   ],
   [
    "چیز",
    "thing",
    "n",
    "čiz"
   ],
   [
    "ترا",
    "you (object)",
    "pron",
    "to-rā"
   ],
   [
    "دارم",
    "I have",
    "v",
    "dāram"
   ],
   [
    "هستم",
    "I am",
    "v",
    "hastam"
   ]
  ],
  "grammar": {
   "title": "Loving and needing",
   "summary": "Name the thing before را + دوست دارم, or use عاشق … هستم and به … احتیاج دارم: من موسیقی را دوست دارم means I like music.",
   "body": [
    "To say you like or love something, put the thing first, add the object marker **را** and end with **دوست دارم**: **من گربه ها را دوست دارم** (I like cats) and **من موسیقی را دوست دارم** (I like music). The pronoun من can be dropped: **موسیقی را دوست دارم**.",
    "A stronger love uses **عاشق … هستم**: **من عاشق گربه ها هستم** (I love cats). To say you love a person, the attested sentence is **من ترا دوست دارم** (I love you).",
    "To say you need something use **به … احتیاج دارم**: **من به یک بغل احتیاج دارم** (I need a hug). The thing needed follows به, with no را."
   ],
   "ex": [
    [
     "من عاشق گربه ها هستم.",
     "man āšeq-e gorbehā hastam. — I love cats."
    ],
    [
     "من گربه ها را دوست دارم.",
     "man gorbehā rā dust dāram. — I like cats."
    ],
    [
     "من موسیقی را دوست دارم.",
     "man musiqi rā dust dāram. — I like music."
    ],
    [
     "موسیقی را دوست دارم.",
     "musiqi rā dust dāram. — I like music."
    ],
    [
     "من به یک بغل احتیاج دارم.",
     "man be yek baqal ehtiyāj dāram. — I need a hug."
    ],
    [
     "من ترا دوست دارم.",
     "man torā dust dāram. — I love you."
    ]
   ],
   "drills": [
    [
     "Say in Persian: I love cats (use عاشق).",
     [
      "من عاشق گربه ها هستم."
     ]
    ],
    [
     "Say in Persian: I like cats.",
     [
      "من گربه ها را دوست دارم."
     ]
    ],
    [
     "Say in Persian: I like music.",
     [
      "من موسیقی را دوست دارم.",
      "موسیقی را دوست دارم."
     ]
    ],
    [
     "Say in Persian: I need a hug.",
     [
      "من به یک بغل احتیاج دارم."
     ]
    ],
    [
     "Say in Persian: I love you.",
     [
      "من ترا دوست دارم."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "چه دوست داری؟",
   "lines": [
    [
     "A",
     "آیا تو همه چیز داری؟",
     "Do you have everything?"
    ],
    [
     "B",
     "من به یک بغل احتیاج دارم.",
     "I need a hug."
    ],
    [
     "A",
     "من گربه ها را دوست دارم.",
     "I like cats."
    ],
    [
     "B",
     "من عاشق گربه ها هستم.",
     "I love cats."
    ],
    [
     "A",
     "من موسیقی را دوست دارم.",
     "I like music."
    ],
    [
     "B",
     "من ترا دوست دارم.",
     "I love you."
    ]
   ],
   "qs": [
    {
     "q": "What does B need?",
     "a": [
      "a hug"
     ]
    },
    {
     "q": "What does A like?",
     "a": [
      "cats",
      "music"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about what you love, like and need. Use عاشق … هستم, را دوست دارم and احتیاج دارم. Short sentences are fine.",
   "sub": "A good answer puts را after the thing liked and به before the thing needed.",
   "use": [
    "عاشق",
    "موسیقی",
    "احتیاج"
   ],
   "model": [
    "من عاشق گربه ها هستم. من یک گربه‌ی سفید دارم. من موسیقی را دوست دارم. من چای را هم دوست دارم. امروز خسته هستم و به یک بغل احتیاج دارم. مادر، من تو را خیلی دوست دارم.",
    "The model uses عاشق, را دوست دارم and به احتیاج دارم exactly as in the unit."
   ]
  }
 },
 {
  "level": "A2",
  "title": "تماس گرفتن، آشنا شدن: calling, writing and meeting",
  "goal": "Talk about calling someone, mailing a letter and meeting people with تماس گرفتن, آشنا شدن and پست کردن.",
  "can": [
   "Say من فراموش کردم که با شما تماس بگیرم",
   "Say خوشحالم که توانستم با شما آشنا شوم",
   "Say لطفا این نامه را برای من پست کن"
  ],
  "words": [
   [
    "تماس",
    "contact, call",
    "n",
    "tamās"
   ],
   [
    "آشنا",
    "acquainted",
    "adj",
    "āšnā"
   ],
   [
    "نامه",
    "letter",
    "n",
    "nāme"
   ],
   [
    "پست",
    "post, mail",
    "n",
    "post"
   ],
   [
    "پاسخ",
    "answer",
    "n",
    "pāsox"
   ],
   [
    "سوال",
    "question",
    "n",
    "soāl"
   ],
   [
    "تشکر",
    "thanks",
    "n",
    "tašakkor"
   ],
   [
    "کمک",
    "help",
    "n",
    "komak"
   ],
   [
    "فراموش",
    "forgotten",
    "adj",
    "farāmuš"
   ],
   [
    "یادم",
    "my memory",
    "n",
    "yādam"
   ],
   [
    "بزرگ",
    "big",
    "adj",
    "bozorg"
   ],
   [
    "خوشحالم",
    "I am glad",
    "adj",
    "xošhālam"
   ]
  ],
  "grammar": {
   "title": "Calling, writing and meeting",
   "summary": "Use با … تماس گرفتن and با … آشنا شدن with the subjunctive after که: خوشحالم که توانستم با شما آشنا شوم means I'm glad to have met you.",
   "body": [
    "To say you contacted someone use **با … تماس گرفتن**. After **که** the verb is in the subjunctive: **من فراموش کردم که با شما تماس بگیرم** (I forgot to call you) and **از یادم رفت که با شما تماس بگیرم** (It slipped my mind to call you).",
    "To say you were glad to meet someone use **با … آشنا شدن**: **خوشحالم که توانستم با شما آشنا شوم** (I'm glad to have met you). The verb شوم is in the subjunctive after توانستم.",
    "For a request with a thing use را and the imperative: **لطفا این نامه را برای من پست کن** (Please mail this letter for me). Answers and thanks use به for the question and the possessive شما: **من نمی‌توانم به سوال شما پاسخ دهم** (I cannot answer your question) and **یک تشکر بزرگ برای کمک شما** (A big thanks for your help)."
   ],
   "ex": [
    [
     "من فراموش کردم که با شما تماس بگیرم.",
     "man farāmuš kardam ke bā šomā tamās begiram. — I forgot to call you."
    ],
    [
     "از یادم رفت که با شما تماس بگیرم.",
     "az yādam raft ke bā šomā tamās begiram. — It slipped my mind to call you."
    ],
    [
     "خوشحالم که توانستم با شما آشنا شوم.",
     "xošhālam ke tavānestam bā šomā āšnā šavam. — I'm glad to have met you."
    ],
    [
     "لطفا این نامه را برای من پست کن.",
     "lotfan in nāme rā barāye man post kon. — Please mail this letter for me."
    ],
    [
     "من نمی‌توانم به سوال شما پاسخ دهم.",
     "man nemitavānam be soāl-e šomā pāsox daham. — I cannot answer your question."
    ],
    [
     "یک تشکر بزرگ برای کمک شما.",
     "yek tašakkor-e bozorg barāye komak-e šomā. — A big thanks for your help."
    ]
   ],
   "drills": [
    [
     "Say in Persian: I forgot to call you.",
     [
      "من فراموش کردم که با شما تماس بگیرم."
     ]
    ],
    [
     "Say in Persian: It slipped my mind to call you.",
     [
      "از یادم رفت که با شما تماس بگیرم."
     ]
    ],
    [
     "Say in Persian: I'm glad to have met you.",
     [
      "خوشحالم که توانستم با شما آشنا شوم."
     ]
    ],
    [
     "Say in Persian: Please mail this letter for me.",
     [
      "لطفا این نامه را برای من پست کن."
     ]
    ],
    [
     "Say in Persian: I cannot answer your question.",
     [
      "من نمی‌توانم به سوال شما پاسخ دهم."
     ]
    ],
    [
     "Say in Persian: A big thanks for your help.",
     [
      "یک تشکر بزرگ برای کمک شما."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "بعد از جلسه",
   "lines": [
    [
     "A",
     "خوشحالم که توانستم با شما آشنا شوم.",
     "I'm glad to have met you."
    ],
    [
     "B",
     "من فراموش کردم که با شما تماس بگیرم.",
     "I forgot to call you."
    ],
    [
     "A",
     "از یادم رفت که با شما تماس بگیرم.",
     "It slipped my mind to call you."
    ],
    [
     "B",
     "لطفا این نامه را برای من پست کن.",
     "Please mail this letter for me."
    ],
    [
     "A",
     "یک تشکر بزرگ برای کمک شما.",
     "A big thanks for your help."
    ],
    [
     "B",
     "من نمی‌توانم به سوال شما پاسخ دهم.",
     "I cannot answer your question."
    ]
   ],
   "qs": [
    {
     "q": "What did both speakers forget?",
     "a": [
      "to call"
     ]
    },
    {
     "q": "What does B ask A to mail?",
     "a": [
      "a letter"
     ]
    }
   ]
  },
  "text": {
   "title": "یک نامه",
   "kind": "Letter",
   "paras": [
    [
     "من فراموش کردم که با شما تماس بگیرم. از یادم رفت که با شما تماس بگیرم.",
     "I forgot to call you. It slipped my mind to call you."
    ],
    [
     "خوشحالم که توانستم با شما آشنا شوم. یک تشکر بزرگ برای کمک شما.",
     "I'm glad to have met you. A big thanks for your help."
    ],
    [
     "لطفا این نامه را برای من پست کن. من نمی‌توانم به سوال شما پاسخ دهم.",
     "Please mail this letter for me. I cannot answer your question."
    ]
   ],
   "qs": [
    {
     "q": "What is the writer sorry about?",
     "a": [
      "forgetting to call"
     ]
    },
    {
     "q": "What does the writer thank the reader for?",
     "a": [
      "help"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to someone you met. Say you are glad to have met them, apologise for forgetting to call, thank them and ask them to mail a letter. Write 6–8 sentences; short sentences are fine.",
   "sub": "A good answer uses با شما تماس بگیرم, آشنا شوم and پست کنید, the polite request that goes with شما.",
   "use": [
    "تماس",
    "آشنا",
    "نامه"
   ],
   "model": [
    "خانم احمدی عزیز، سلام! خوشحالم که توانستم با شما آشنا شوم. ببخشید، من فراموش کردم که با شما تماس بگیرم. این هفته خیلی کار داشتم. از کمک شما خیلی ممنونم. کتاب شما هم خیلی جالب است. لطفاً این نامه را برای من پست کنید. فردا با شما تماس می‌گیرم.",
    "The model uses the subjunctive after که (آشنا شوم، تماس بگیرم). Because the note says شما, the request is پست کنید; to a friend you call تو it is پست کن."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Informal and formal you: تو and شما",
  "goal": "Choose between informal تو and polite شما, and between the imperatives کن and کنید, according to the person you address.",
  "can": [
   "Address one person politely: شما تام هستید",
   "Speak to a friend: تو می‌دانی … and لطفاً مرا بغل کن",
   "Make a polite request: لطفاً این میز را برایمان رزرو کنید"
  ],
  "words": [
   [
    "شما",
    "you (polite)",
    "pron",
    "šomā"
   ],
   [
    "تو",
    "you (informal)",
    "pron",
    "to"
   ],
   [
    "هستید",
    "you are (polite)",
    "v",
    "hastid"
   ],
   [
    "می‌دانی",
    "you know (informal)",
    "v",
    "midāni"
   ],
   [
    "کنید",
    "do (polite command)",
    "v",
    "konid"
   ],
   [
    "کن",
    "do (informal command)",
    "v",
    "kon"
   ],
   [
    "بنشینید",
    "sit (polite command)",
    "v",
    "benešinid"
   ],
   [
    "میز",
    "table",
    "n",
    "miz"
   ],
   [
    "رزرو",
    "reservation",
    "n",
    "rezerv"
   ],
   [
    "مسئولیت",
    "responsibility",
    "n",
    "mas'ūliyyat"
   ]
  ],
  "grammar": {
   "title": "Informal and polite you: تو and شما",
   "summary": "Use تو with -ی and imperative کن to a friend, and شما with -ید and کنید to a person you address politely: شما تام هستید and لطفاً مرا بغل کنید.",
   "body": [
    "Persian has a binary politeness distinction in its pronouns. To a friend use **تو** with the verb ending -ی: **تو می‌دانی که این مسئولیت تو است** (You know this is your responsibility). To a person you address politely use **شما** with the ending -ید: **شما تام هستید. این طور نیست؟** (You're Tom, aren't you?). Because the sentence names one person, Tom, شما here is not plural.",
    "Imperatives follow the same split. The attested pairs show the informal **لطفاً مرا بغل کن** and the polite **لطفاً مرا بغل کنید** (both: Please give me a hug), and **لطفاً این میز را برای ما رزرو کن** beside **لطفاً این میز را برایمان رزرو کنید** (Please reserve this table for us).",
    "A host invites a guest with **بفرمایید بنشینید** (Please, have a seat), which also ends in -ید. Pick the form from the relationship, not from the number of people."
   ],
   "ex": [
    [
     "شما تام هستید. این طور نیست؟",
     "šomā tām hastid. in towr nist? — You're Tom, aren't you?"
    ],
    [
     "تو می‌دانی که این مسئولیت تو است.",
     "to midāni ke in mas'uliyat-e to ast. — You know this is your responsibility."
    ],
    [
     "لطفاً مرا بغل کن.",
     "lotfan marā baqal kon. — Please give me a hug."
    ],
    [
     "لطفاً مرا بغل کنید.",
     "lotfan marā baqal konid. — Please give me a hug."
    ],
    [
     "لطفاً این میز را برای ما رزرو کن.",
     "lotfan in miz rā barāye mā rezerv kon. — Please reserve this table for us."
    ],
    [
     "لطفاً این میز را برایمان رزرو کنید.",
     "lotfan in miz rā barāyemān rezerv konid. — Please reserve this table for us."
    ],
    [
     "بفرمایید بنشینید.",
     "befarmāyid benešinid. — Please, have a seat."
    ]
   ],
   "drills": [
    [
     "Say in Persian to a stranger named Tom: You're Tom, aren't you?",
     [
      "شما تام هستید. این طور نیست؟"
     ]
    ],
    [
     "Say in Persian to a friend: You know this is your responsibility.",
     [
      "تو می‌دانی که این مسئولیت تو است."
     ]
    ],
    [
     "Say in Persian to a close friend: Please give me a hug.",
     [
      "لطفاً مرا بغل کن."
     ]
    ],
    [
     "Say in Persian politely: Please give me a hug.",
     [
      "لطفاً مرا بغل کنید."
     ]
    ],
    [
     "Say in Persian politely to a host: Please reserve this table for us.",
     [
      "لطفاً این میز را برایمان رزرو کنید."
     ]
    ],
    [
     "Say in Persian to invite a guest: Please, have a seat.",
     [
      "بفرمایید بنشینید."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "در رستوران",
   "lines": [
    [
     "A",
     "شما تام هستید. این طور نیست؟",
     "You're Tom, aren't you?"
    ],
    [
     "B",
     "لطفاً این میز را برایمان رزرو کنید.",
     "Please reserve this table for us."
    ],
    [
     "A",
     "بفرمایید بنشینید.",
     "Please, have a seat."
    ],
    [
     "B",
     "تو می‌دانی که این مسئولیت تو است.",
     "You know this is your responsibility."
    ],
    [
     "A",
     "لطفاً مرا بغل کن.",
     "Please give me a hug."
    ],
    [
     "B",
     "لطفاً مرا بغل کنید.",
     "Please give me a hug."
    ]
   ],
   "qs": [
    {
     "q": "What does B ask the host to do?",
     "a": [
      "reserve the table"
     ]
    },
    {
     "q": "Which two forms of Please give me a hug appear?",
     "a": [
      "کن and کنید"
     ]
    }
   ]
  },
  "text": {
   "title": "تو یا شما",
   "kind": "Opinion",
   "paras": [
    [
     "شما تام هستید. این طور نیست؟ تو می‌دانی که این مسئولیت تو است.",
     "You're Tom, aren't you? You know this is your responsibility."
    ],
    [
     "لطفاً مرا بغل کن. لطفاً مرا بغل کنید. بفرمایید بنشینید.",
     "Please give me a hug. Please give me a hug. Please, have a seat."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun goes with می‌دانی?",
     "a": [
      "تو"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write three short parts (80–100 words in all): ask a stranger politely to reserve a table, invite a guest to sit, and speak to a friend with تو. Use شما or -ید for the stranger and the guest and تو or کن for the friend.",
   "sub": "A good answer keeps شما with -ید forms and تو with -ی or کن forms, and does not mix them in one sentence.",
   "use": [
    "شما",
    "رزرو",
    "بنشینید"
   ],
   "model": [
    "به کارمند رستوران: سلام، روز شما بخیر. لطفاً این میز کنار پنجره را برای امشب ساعت هشت برایمان رزرو کنید. ما چهار نفر هستیم. اگر ممکن است، اسم مرا هم بنویسید.\nبه مهمان: شما آقای کریمی هستید، این طور نیست؟ خیلی خوش آمدید. بفرمایید بنشینید. چای میل دارید یا قهوه؟ ببخشید که کمی منتظر ماندید.\nبه دوستم: سلام سارا، چرا این قدر دیر آمدی؟ تو می‌دانی که دعوت مهمان‌ها مسئولیت تو است. عیبی ندارد، بیا کنار من بنشین. از دیدن تو خیلی خوشحالم. لطفاً مرا بغل کن و بعد با من به آشپزخانه بیا.",
    "The model uses شما with -ید forms (رزرو کنید، بنشینید) for the stranger and the guest, and تو with -ی, بیا, بنشین and کن for the friend."
   ]
  },
  "situations": [
   {
    "prompt": "You meet a man you do not know at a conference and want to confirm that he is Tom. Say it politely.",
    "criteria": [
     "Uses شما, not تو",
     "Uses the polite verb هستید"
    ],
    "model": [
     "شما تام هستید. این طور نیست؟",
     "šomā tām hastid. in towr nist? — You're Tom, aren't you?"
    ],
    "evidence": [
     "شما تام هستید. این طور نیست؟",
     "šomā tām hastid. in towr nist? — You're Tom, aren't you?"
    ]
   },
   {
    "prompt": "You are with a close friend who is sad. Ask her informally for a hug.",
    "criteria": [
     "Uses the informal imperative کن",
     "Does not use the polite ending کنید"
    ],
    "model": [
     "لطفاً مرا بغل کن.",
     "lotfan marā baqal kon. — Please give me a hug."
    ],
    "evidence": [
     "لطفاً مرا بغل کن.",
     "lotfan marā baqal kon. — Please give me a hug."
    ]
   },
   {
    "prompt": "You are in a restaurant and ask the host, whom you do not know, to reserve this table for you. Ask politely.",
    "criteria": [
     "Uses the polite imperative کنید",
     "Begins with لطفاً"
    ],
    "model": [
     "لطفاً این میز را برایمان رزرو کنید.",
     "lotfan in miz rā barāyemān rezerv konid. — Please reserve this table for us."
    ],
    "evidence": [
     "لطفاً این میز را برایمان رزرو کنید.",
     "lotfan in miz rā barāyemān rezerv konid. — Please reserve this table for us."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "تأکید: focus with بود که and never-commands",
  "goal": "Put a time or thing in focus with ... بود که / ... است که and give strong warnings with هرگز and هیچ‌وقت.",
  "can": [
   "Say در سال ۱۹۸۹ بود که دیوار برلین برچیده شد",
   "Say در یک راه نا هموار است که … for a focused thing",
   "Warn with هرگز … ندهید and هیچ گاه … نکن"
  ],
  "words": [
   [
    "هیچوقت",
    "never",
    "adv",
    "hič-vaqt"
   ],
   [
    "فرصت",
    "chance",
    "n",
    "forsat"
   ],
   [
    "خفه",
    "quiet, choked",
    "adj",
    "xafe"
   ],
   [
    "دست",
    "hand",
    "n",
    "dast"
   ],
   [
    "ندهید",
    "do not give (polite command)",
    "v",
    "nadahid"
   ],
   [
    "صداقت",
    "honesty",
    "n",
    "sadāqat"
   ],
   [
    "تصور",
    "imagining",
    "n",
    "tasavvor"
   ],
   [
    "جنگ",
    "war",
    "n",
    "jang"
   ],
   [
    "سال",
    "year",
    "n",
    "sāl"
   ],
   [
    "دیوار",
    "wall",
    "n",
    "divār"
   ],
   [
    "هموار",
    "smooth",
    "adj",
    "hamvār"
   ]
  ],
  "grammar": {
   "title": "Focus with بود که and never-commands",
   "summary": "Put the focused phrase first and add بود که or است که: در سال ۱۹۸۹ بود که دیوار برلین برچیده شد means It was in 1989 that the Berlin Wall was taken down.",
   "body": [
    "To stress when or where something happened, put that phrase first, then the verb **بود** (past) or **است** (present), then **که**: **در سال ۱۹۸۹ بود که دیوار برلین برچیده شد** (It was in 1989 that the Berlin Wall was taken down) and **در یک راه نا هموار است که به بلندای عظمت منتهی می‌شود** (It is a rough road that leads to the heights of greatness).",
    "For a strong warning start with **هرگز** or **هیچ‌وقت** and use the negative imperative with the prefix **نـ**: **هرگز فرصت خفه شدن را از دست ندهید** (Never miss a good chance to shut up) and **هیچوقت به افرادی که لیاقتش را ندارند صداقت نورزید** (Never tell the truth to people who are not worthy of it).",
    "The same frame works with a friend: **هیچ گاه تصور نکن که جنگ … جنایت محسوب نمی گردد** (Never think that war … is not a crime). Compare the polite -ید of ندهید and نورزید with the informal نکن."
   ],
   "ex": [
    [
     "در سال ۱۹۸۹ بود که دیوار برلین برچیده شد.",
     "dar sāl-e 1989 bud ke divār-e berlin barčide šod. — It was in 1989 that the Berlin Wall was taken down."
    ],
    [
     "در یک راه نا هموار است که به بلندای عظمت منتهی می‌شود.",
     "dar yek rāh-e nā hamvār ast ke be bolandā-ye azamat montahi mišavad. — It is a rough road that leads to the heights of greatness."
    ],
    [
     "هرگز فرصت خفه شدن را از دست ندهید.",
     "hargez forsat-e xafe šodan rā az dast nadahid. — Never miss a good chance to shut up."
    ],
    [
     "هیچوقت به افرادی که لیاقتش را ندارند صداقت نورزید.",
     "hičvaqt be afrādi ke liyāqataš rā nadārand sedāqat narzid. — Never tell the truth to people who are not worthy of it."
    ],
    [
     "هیچ گاه تصور نکن که جنگ هر چند که ضروری یا موجه باشد، جنایت محسوب نمی گردد.",
     "hič gāh tasavvor nakon ke jang har čand ke zaruri yā mowjah bāšad, jenāyat mahsub nemigardad. — Never think that war, no matter how necessary, nor how justified, is not a crime."
    ]
   ],
   "drills": [
    [
     "Say in Persian: It was in 1989 that the Berlin Wall was taken down.",
     [
      "در سال ۱۹۸۹ بود که دیوار برلین برچیده شد."
     ]
    ],
    [
     "Say in Persian: It is a rough road that leads to the heights of greatness.",
     [
      "در یک راه نا هموار است که به بلندای عظمت منتهی می‌شود."
     ]
    ],
    [
     "Say in Persian politely: Never miss a good chance to shut up.",
     [
      "هرگز فرصت خفه شدن را از دست ندهید."
     ]
    ],
    [
     "Say in Persian politely: Never tell the truth to people who are not worthy of it.",
     [
      "هیچوقت به افرادی که لیاقتش را ندارند صداقت نورزید."
     ]
    ],
    [
     "Say in Persian to a friend: Never think that war, no matter how necessary, nor how justified, is not a crime.",
     [
      "هیچ گاه تصور نکن که جنگ هر چند که ضروری یا موجه باشد، جنایت محسوب نمی گردد."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "پند و تاریخ",
   "lines": [
    [
     "A",
     "هرگز فرصت خفه شدن را از دست ندهید.",
     "Never miss a good chance to shut up."
    ],
    [
     "B",
     "هیچوقت به افرادی که لیاقتش را ندارند صداقت نورزید.",
     "Never tell the truth to people who are not worthy of it."
    ],
    [
     "A",
     "اشکالی ندارد. همه می توانند اشتباه کنند.",
     "Never mind. Anyone can make mistakes."
    ],
    [
     "B",
     "در سال ۱۹۸۹ بود که دیوار برلین برچیده شد.",
     "It was in 1989 that the Berlin Wall was taken down."
    ],
    [
     "A",
     "در یک راه نا هموار است که به بلندای عظمت منتهی می‌شود.",
     "It is a rough road that leads to the heights of greatness."
    ],
    [
     "B",
     "هیچ گاه تصور نکن که جنگ هر چند که ضروری یا موجه باشد، جنایت محسوب نمی گردد.",
     "Never think that war, no matter how necessary, nor how justified, is not a crime."
    ]
   ],
   "qs": [
    {
     "q": "Which year is mentioned?",
     "a": [
      "1989"
     ]
    },
    {
     "q": "What fell in that year?",
     "a": [
      "the Berlin Wall"
     ]
    }
   ]
  },
  "text": {
   "title": "چند اصل",
   "kind": "Opinion",
   "paras": [
    [
     "هرگز فرصت خفه شدن را از دست ندهید. هیچوقت به افرادی که لیاقتش را ندارند صداقت نورزید.",
     "Never miss a good chance to shut up. Never tell the truth to people who are not worthy of it."
    ],
    [
     "در سال ۱۹۸۹ بود که دیوار برلین برچیده شد. در یک راه نا هموار است که به بلندای عظمت منتهی می‌شود.",
     "It was in 1989 that the Berlin Wall was taken down. It is a rough road that leads to the heights of greatness."
    ]
   ],
   "qs": [
    {
     "q": "Which warning is about honesty?",
     "a": [
      "the second one",
      "never tell the truth to unworthy people"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text of advice and history (100–130 words). Use هرگز or هیچوقت with a negative imperative, and one focus sentence with بود که.",
   "sub": "A good answer uses a negative imperative after هرگز or هیچوقت and a time phrase before بود که.",
   "use": [
    "هیچوقت",
    "سال"
   ],
   "model": [
    "پدربزرگم معلم تاریخ بود و همیشه با یک مثال نصیحت می‌کرد. می‌گفت: «هرگز نگو که هیچ چیز تغییر نمی‌کند. مردم برلین بیست و هشت سال با یک دیوار زندگی کردند و بسیاری فکر می‌کردند که این دیوار همیشه می‌ماند. اما در سال ۱۹۸۹ بود که دیوار برلین فرو ریخت.» من از این داستان چند درس گرفتم. هیچوقت به خاطر یک شکست امیدتان را از دست ندهید. هرگز فکر نکنید که فردا درست مثل امروز خواهد بود. هیچوقت تاریخ را فقط برای امتحان نخوانید؛ آن را بخوانید تا امروز را بهتر بفهمید. و هرگز فرصت گوش دادن به پدربزرگ‌ها و مادربزرگ‌ها را از دست ندهید، زیرا آنها چیزهایی را دیده‌اند که ما فقط در کتاب‌ها می‌خوانیم.",
    "The model puts the year in focus with در سال ۱۹۸۹ بود که and draws its advice from it with never-commands (هرگز / هیچوقت + negative imperative). The grandfather is invented."
   ]
  }
 }
]);
