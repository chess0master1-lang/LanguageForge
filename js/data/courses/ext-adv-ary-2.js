import { advBlock } from './_adv.js';

// Moroccan Darija B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ARY_2 = advBlock('ary', 31, [
 {
  "level": "A1",
  "title": "ما فهمتش: understanding and asking to repeat",
  "goal": "Say that you understand or do not, and ask someone to repeat or speak more slowly.",
  "can": [
   "Say فهمت and ما فهمتش.",
   "Ask عودها عفاك to have something repeated.",
   "Ask تكلم بشوية عفاك to have someone slow down."
  ],
  "words": [
   [
    "فهمت",
    "I understood",
    "v",
    "fhemt"
   ],
   [
    "فهمتيني",
    "did you understand me",
    "v",
    "fhemtini"
   ],
   [
    "ما فهمتش",
    "I don't understand",
    "phrase",
    "ma fhemtsh"
   ],
   [
    "عودها",
    "say it again",
    "v",
    "ʿawdha"
   ],
   [
    "عفاك",
    "please",
    "phrase",
    "ʿafak"
   ],
   [
    "تكلم",
    "speak",
    "v",
    "tkellem"
   ],
   [
    "بشوية",
    "slowly, a little",
    "adv",
    "bshwiya"
   ],
   [
    "ممكن",
    "possible",
    "adj",
    "mumkin"
   ],
   [
    "تحدر",
    "you speak (talk)",
    "v",
    "tḥedder"
   ],
   [
    "أشنو",
    "what",
    "pron",
    "ashnu"
   ],
   [
    "ڭلتي",
    "you said",
    "v",
    "gelti"
   ]
  ],
  "grammar": {
   "title": "Saying you understand, and asking to repeat",
   "summary": "ما فهمتش means \"I don't understand\".",
   "body": [
    "To say you understand, use the past form of the verb: **فهمت.** (I understand.) To say you do not understand, wrap the verb in ما ... ش, the documented double negation: **ما فهمتش** (I don't understand).",
    "To check that someone follows you, ask **فهمتيني؟** (Do you understand me?) The ending -ني means me.",
    "To ask for repetition use **عودها عفاك** (Say that again, please.) The word عفاك makes the request polite.",
    "To ask someone to slow down use **تكلم بشوية عفاك!** (Speak more slowly, please!) or the question form **واش ممكن تحدر بشوية!** (Speak more slowly, please!) Darija marks yes/no questions with the particle واش."
   ],
   "ex": [
    [
     "فهمت.",
     "fhemt. — I understand."
    ],
    [
     "ما فهمتش",
     "ma fhemtsh — I don't understand."
    ],
    [
     "فهمتيني؟",
     "fhemtini? — Do you understand me?"
    ],
    [
     "عودها عفاك",
     "ʿawdha ʿafak — Say that again, please."
    ],
    [
     "تكلم بشوية عفاك!",
     "tkellem bshwiya ʿafak! — Speak more slowly, please!"
    ],
    [
     "واش ممكن تحدر بشوية!",
     "wash mumkin tḥedder bshwiya! — Speak more slowly, please!"
    ]
   ],
   "drills": [
    [
     "Say in Darija: I understand.",
     [
      "فهمت."
     ]
    ],
    [
     "Say in Darija: I don't understand.",
     [
      "ما فهمتش"
     ]
    ],
    [
     "Ask in Darija: Do you understand me?",
     [
      "فهمتيني؟"
     ]
    ],
    [
     "Say in Darija: Say that again, please.",
     [
      "عودها عفاك"
     ]
    ],
    [
     "Say in Darija: Speak more slowly, please!",
     [
      "تكلم بشوية عفاك!"
     ]
    ],
    [
     "Ask in Darija, with واش: Can you speak more slowly, please?",
     [
      "واش ممكن تحدر بشوية!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ما فهمتش",
   "lines": [
    [
     "A",
     "سمح ليا.",
     "semmeḥ liya. — Excuse me."
    ],
    [
     "B",
     "أشنو؟",
     "ashnu? — What?"
    ],
    [
     "A",
     "ما فهمتش",
     "ma fhemtsh — I don't understand."
    ],
    [
     "B",
     "فهمتيني؟",
     "fhemtini? — Do you understand me?"
    ],
    [
     "A",
     "تكلم بشوية عفاك!",
     "tkellem bshwiya ʿafak! — Speak more slowly, please!"
    ],
    [
     "B",
     "واخا.",
     "wakha. — Okay."
    ],
    [
     "A",
     "فهمت.",
     "fhemt. — I understand."
    ]
   ],
   "qs": [
    {
     "q": "What does A not understand?",
     "a": [
      "What B said",
      "B"
     ]
    },
    {
     "q": "What does A ask B to do?",
     "a": [
      "Speak more slowly"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "واش كتعرف العربية؟ Do you speak a language?",
  "goal": "Ask whether someone speaks a language and say where you or they are from.",
  "can": [
   "Ask واش كتعرف العربية؟",
   "Say ما كنهضرش العربية.",
   "Ask منين انت؟ and منين انتم؟"
  ],
  "words": [
   [
    "كتعرف",
    "you know",
    "v",
    "katʿref"
   ],
   [
    "العربية",
    "Arabic",
    "n",
    "l-ʿarbiya"
   ],
   [
    "نجليزية",
    "English",
    "n",
    "nglīziya"
   ],
   [
    "كنهضرش",
    "I don't speak",
    "v",
    "kanhḍersh"
   ],
   [
    "منين",
    "from where",
    "adv",
    "mnin"
   ],
   [
    "انت",
    "you (one person)",
    "pron",
    "nta"
   ],
   [
    "انتم",
    "you (several people)",
    "pron",
    "ntuma"
   ],
   [
    "حاجة",
    "thing",
    "n",
    "ḥāja"
   ],
   [
    "كنفكر",
    "I think",
    "v",
    "kanfekker"
   ],
   [
    "شي",
    "some, a",
    "det",
    "shi"
   ],
   [
    "مشكل",
    "problem",
    "n",
    "mushkil"
   ]
  ],
  "grammar": {
   "title": "Asking what languages people speak",
   "summary": "واش كتعرف العربية؟ means \"Do you speak Arabic?\".",
   "body": [
    "A yes/no question starts with the particle **واش**, as documented for Darija: **واش كتعرف العربية؟** (Do you speak Arabic?) and **واش كتعرف نجليزية؟** (Do you speak English?) Literally the verb is كتعرف, you know.",
    "To say no, the verb takes ما ... ش: **ما كنهضرش العربية** (I don't speak Arabic). The negative wraps around the verb in the same way as ما فهمتش.",
    "To ask where someone is from use **منين**: **منين انت؟** (Where are you from?) to one person and **منين انتم؟** (Where are you from?) to several people.",
    "A thought can be introduced with the verb of thinking: **كنفكر ف شي حاجة.** (I'm thinking about something.)"
   ],
   "ex": [
    [
     "واش كتعرف العربية؟",
     "wash katʿref l-ʿarbiya? — Do you speak Arabic?"
    ],
    [
     "واش كتعرف نجليزية؟",
     "wash katʿref nglīziya? — Do you speak English?"
    ],
    [
     "ما كنهضرش العربية",
     "ma kanhḍersh l-ʿarbiya — I don't speak Arabic."
    ],
    [
     "منين انت؟",
     "mnin nta? — Where are you from?"
    ],
    [
     "منين انتم؟",
     "mnin ntuma? — Where are you from?"
    ]
   ],
   "drills": [
    [
     "Ask in Darija: Do you speak Arabic?",
     [
      "واش كتعرف العربية؟"
     ]
    ],
    [
     "Ask in Darija: Do you speak English?",
     [
      "واش كتعرف نجليزية؟"
     ]
    ],
    [
     "Say in Darija: I don't speak Arabic.",
     [
      "ما كنهضرش العربية"
     ]
    ],
    [
     "Ask one person in Darija: Where are you from?",
     [
      "منين انت؟"
     ]
    ],
    [
     "Ask several people in Darija: Where are you from?",
     [
      "منين انتم؟"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "اللغات",
   "lines": [
    [
     "A",
     "واش كتعرف العربية؟",
     "wash katʿref l-ʿarbiya? — Do you speak Arabic?"
    ],
    [
     "B",
     "ما كنهضرش العربية",
     "ma kanhḍersh l-ʿarbiya — I don't speak Arabic."
    ],
    [
     "A",
     "واش كتعرف نجليزية؟",
     "wash katʿref nglīziya? — Do you speak English?"
    ],
    [
     "B",
     "عودها عفاك",
     "ʿawdha ʿafak — Say that again, please."
    ],
    [
     "A",
     "واش كتعرف نجليزية؟",
     "wash katʿref nglīziya? — Do you speak English?"
    ],
    [
     "B",
     "واخا.",
     "wakha. — Okay."
    ]
   ],
   "qs": [
    {
     "q": "Does B speak Arabic?",
     "a": [
      "No"
     ]
    },
    {
     "q": "What does B ask A to do?",
     "a": [
      "Say it again",
      "Repeat the question"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a few short sentences about languages. Ask someone whether they speak Arabic and English, say that you do not speak Arabic, and ask where they are from. Use only the sentences you have studied. As much as you can say, up to 80 words.",
   "sub": "A واش question, a ما ... ش negative and a منين question.",
   "use": [
    "كتعرف",
    "العربية"
   ],
   "model": [
    "واش كتعرف العربية؟ ما كنهضرش العربية. منين انت؟ واش كتعرف نجليزية؟ كنفكر ف شي حاجة.",
    "Uses the واش question, the double negation and منين."
   ]
  }
 },
 {
  "level": "A1",
  "title": "عندي مشكلة: problems and offers of help",
  "goal": "Say you have a problem, say you have no money, and ask for or offer help.",
  "can": [
   "Say عندي مشكلة and ما عنديش الفلوس.",
   "Ask هل يمكنك مساعدتي؟ and offer هل يمكننى مساعدتك؟"
  ],
  "words": [
   [
    "مشكلة",
    "problem",
    "n",
    "mushkila"
   ],
   [
    "خليت",
    "I left",
    "v",
    "khellit"
   ],
   [
    "البزطام",
    "the wallet",
    "n",
    "l-bezṭām"
   ],
   [
    "ف",
    "in",
    "prep",
    "f"
   ],
   [
    "هل",
    "question word (formal)",
    "particle",
    "hal"
   ],
   [
    "يمكنك",
    "you can",
    "v",
    "yumkinuk"
   ],
   [
    "مساعدتي",
    "helping me",
    "n",
    "musāʿadati"
   ],
   [
    "مساعدتك",
    "helping you",
    "n",
    "musāʿadatuk"
   ],
   [
    "سمح",
    "excuse (me)",
    "v",
    "semmeḥ"
   ]
  ],
  "grammar": {
   "title": "Problems and help: عندي and هل يمكنك",
   "summary": "عندي مشكلة means \"I have a problem\".",
   "body": [
    "To say you have something, use **عندي**: **عندي مشكلة** (I have a problem). The negative wraps around it: **ما عنديش الفلوس** (I don't have any money).",
    "To say where you left something, use the past verb and ف (in): **خليت البزطام ف الدار.** (I left my wallet in the house.)",
    "To ask for help politely use **هل يمكنك مساعدتي؟** (Can you help me?) To offer help, **هل يمكننى مساعدتك؟** (Can I help you?) The word هل opens a question.",
    "To get someone's attention first, say **سمح ليا.** (Excuse me.)"
   ],
   "ex": [
    [
     "عندي مشكلة",
     "ʿndi mushkila — I have a problem."
    ],
    [
     "ما عنديش الفلوس",
     "ma ʿndīsh l-flūs — I don't have any money."
    ],
    [
     "خليت البزطام ف الدار.",
     "khellit l-bezṭām f d-dār. — I left my wallet in the house."
    ],
    [
     "هل يمكنك مساعدتي؟",
     "hal yumkinuk musāʿadati? — Can you help me?"
    ],
    [
     "هل يمكننى مساعدتك؟",
     "hal yumkinunī musāʿadatuk? — Can I help you?"
    ],
    [
     "سمح ليا.",
     "semmeḥ liya. — Excuse me."
    ]
   ],
   "drills": [
    [
     "Say in Darija: I have a problem.",
     [
      "عندي مشكلة"
     ]
    ],
    [
     "Say in Darija: I don't have any money.",
     [
      "ما عنديش الفلوس"
     ]
    ],
    [
     "Say in Darija: I left my wallet in the house.",
     [
      "خليت البزطام ف الدار."
     ]
    ],
    [
     "Ask in Darija: Can you help me?",
     [
      "هل يمكنك مساعدتي؟"
     ]
    ],
    [
     "Offer in Darija: Can I help you?",
     [
      "هل يمكننى مساعدتك؟"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "عندي مشكلة",
   "lines": [
    [
     "A",
     "سمح ليا.",
     "semmeḥ liya. — Excuse me."
    ],
    [
     "B",
     "أشنو؟",
     "ashnu? — What?"
    ],
    [
     "A",
     "عندي مشكلة",
     "ʿndi mushkila — I have a problem."
    ],
    [
     "B",
     "هل يمكننى مساعدتك؟",
     "hal yumkinunī musāʿadatuk? — Can I help you?"
    ],
    [
     "A",
     "خليت البزطام ف الدار.",
     "khellit l-bezṭām f d-dār. — I left my wallet in the house."
    ],
    [
     "B",
     "ماشي مشكل.",
     "mashi mushkil. — It's okay."
    ],
    [
     "A",
     "ما عنديش الفلوس",
     "ma ʿndīsh l-flūs — I don't have any money."
    ],
    [
     "B",
     "واخا.",
     "wakha. — Okay."
    ]
   ],
   "qs": [
    {
     "q": "What did A leave at home?",
     "a": [
      "A wallet",
      "The wallet"
     ]
    },
    {
     "q": "What does B offer?",
     "a": [
      "Help"
     ]
    }
   ]
  },
  "text": {
   "title": "رسالة قصيرة",
   "kind": "Letter",
   "paras": [
    [
     "عندي مشكلة. ما عنديش الفلوس.",
     "ʿndi mushkila. ma ʿndīsh l-flūs. — I have a problem. I don't have any money."
    ],
    [
     "خليت البزطام ف الدار. سمح ليا.",
     "khellit l-bezṭām f d-dār. semmeḥ liya. — I left my wallet in the house. Excuse me."
    ],
    [
     "هل يمكنك مساعدتي؟ واخا.",
     "hal yumkinuk musāʿadati? wakha. — Can you help me? Okay."
    ]
   ],
   "qs": [
    {
     "q": "What is the writer's problem?",
     "a": [
      "No money",
      "The writer has no money"
     ]
    },
    {
     "q": "Where is the wallet?",
     "a": [
      "In the house"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal and informal questions: واش and هل",
  "goal": "Choose between the everyday Darija question particle واش and the formal هل, and between سمح ليا and اسمح لي.",
  "can": [
   "Ask informally with واش and formally with هل.",
   "Say سمح ليا informally and اسمح لي formally.",
   "Write a short polite request."
  ],
  "words": [
   [
    "اسمح",
    "excuse (formal)",
    "v",
    "ismaḥ"
   ],
   [
    "تعرفني",
    "you know me",
    "v",
    "tʿerfni"
   ],
   [
    "وحدك",
    "alone (you)",
    "adv",
    "waḥdek"
   ],
   [
    "أنت",
    "you (formal)",
    "pron",
    "anta"
   ],
   [
    "أين",
    "where (formal)",
    "adv",
    "ayna"
   ],
   [
    "هذا",
    "this (formal)",
    "pron",
    "hādhā"
   ],
   [
    "يمكنني",
    "I can",
    "v",
    "yumkinunī"
   ],
   [
    "ترجم",
    "translate",
    "v",
    "tarjim"
   ],
   [
    "الكلمة",
    "the word",
    "n",
    "l-kalima"
   ],
   [
    "متشرفين",
    "pleased to meet you",
    "phrase",
    "mtsherrfin"
   ],
   [
    "أتذكرها",
    "I remember it",
    "v",
    "atadhakkaruhā"
   ]
  ],
  "grammar": {
   "title": "Informal and formal register: واش and هل",
   "summary": "واش كتعرف العربية؟ is informal and هل تعرفني؟ is formal.",
   "body": [
    "Darija uses واش to start a yes/no question in everyday speech: **واش كتعرف العربية؟** (Do you speak Arabic?) and **واش ممكن تحدر بشوية!** (Speak more slowly, please!) These are informal.",
    "A more formal register uses **هل** instead: **هل تعرفني؟** (Do you know me?) and **هل يمكنك مساعدتي؟** (Can you help me?) The formal forms also use يمكنك for you can.",
    "The same split shows when excusing yourself. **سمح ليا.** (Excuse me.) is the everyday Darija form, while **اسمح لي!** (Excuse me.) is the formal form.",
    "Use واش and سمح ليا with friends and in daily life; use هل and اسمح لي with strangers, officials or in writing."
   ],
   "ex": [
    [
     "واش كتعرف العربية؟",
     "wash katʿref l-ʿarbiya? — Do you speak Arabic?"
    ],
    [
     "هل تعرفني؟",
     "hal taʿrifunī? — Do you know me?"
    ],
    [
     "هل يمكنك مساعدتي؟",
     "hal yumkinuk musāʿadati? — Can you help me?"
    ],
    [
     "واش ممكن تحدر بشوية!",
     "wash mumkin tḥedder bshwiya! — Speak more slowly, please!"
    ],
    [
     "سمح ليا.",
     "semmeḥ liya. — Excuse me."
    ],
    [
     "اسمح لي!",
     "ismaḥ lī! — Excuse me."
    ]
   ],
   "drills": [
    [
     "Ask informally, in Darija: Do you speak Arabic?",
     [
      "واش كتعرف العربية؟"
     ]
    ],
    [
     "Ask formally: Do you know me?",
     [
      "هل تعرفني؟"
     ]
    ],
    [
     "Ask formally: Can you help me?",
     [
      "هل يمكنك مساعدتي؟"
     ]
    ],
    [
     "Ask informally with واش: Can you speak more slowly, please?",
     [
      "واش ممكن تحدر بشوية!"
     ]
    ],
    [
     "Say informally, in Darija: Excuse me.",
     [
      "سمح ليا."
     ]
    ],
    [
     "Say formally: Excuse me.",
     [
      "اسمح لي!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "سؤال مؤدب",
   "lines": [
    [
     "A",
     "اسمح لي!",
     "ismaḥ lī! — Excuse me."
    ],
    [
     "B",
     "هل تعرفني؟",
     "hal taʿrifunī? — Do you know me?"
    ],
    [
     "A",
     "هل أنت وحدك؟",
     "hal anta waḥdak? — Are you alone?"
    ],
    [
     "B",
     "هل يمكنك مساعدتي؟",
     "hal yumkinuk musāʿadati? — Can you help me?"
    ],
    [
     "A",
     "واش كتعرف العربية؟",
     "wash katʿref l-ʿarbiya? — Do you speak Arabic?"
    ],
    [
     "B",
     "واخا.",
     "wakha. — Okay."
    ]
   ],
   "qs": [
    {
     "q": "Which word does A use first to excuse himself, formal or informal?",
     "a": [
      "Formal",
      "اسمح لي"
     ]
    },
    {
     "q": "What does B ask for?",
     "a": [
      "Help"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short polite note to a stranger. Excuse yourself formally, ask whether they can help you, say you have a problem and say you do not have any money. Use the formal هل and اسمح لي. As much as you can say, up to 80 words.",
   "sub": "Formal register throughout: اسمح لي and هل.",
   "use": [
    "اسمح"
   ],
   "model": [
    "اسمح لي! هل تعرفني؟ هل يمكنك مساعدتي؟ عندي مشكلة. ما عنديش الفلوس. هل أنت وحدك؟ أين هو؟",
    "Keeps the formal هل and اسمح لي and adds the problem and the missing money."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a government office and need help from an official you do not know. Ask whether the official can help you, in the formal register.",
    "criteria": [
     "Uses هل, not واش",
     "Uses يمكنك for you can",
     "Asks for help with مساعدتي"
    ],
    "model": [
     "هل يمكنك مساعدتي؟",
     "Can you help me?"
    ],
    "evidence": [
     "هل يمكنك مساعدتي؟",
     "Can you help me?"
    ]
   },
   {
    "prompt": "You are chatting with a friend and want to ask whether the friend speaks Arabic.",
    "criteria": [
     "Uses واش to open the question",
     "Does not use هل",
     "Asks about speaking Arabic"
    ],
    "model": [
     "واش كتعرف العربية؟",
     "Do you speak Arabic?"
    ],
    "evidence": [
     "واش كتعرف العربية؟",
     "Do you speak Arabic?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal and informal opinions: كيبان لي and في نظري",
  "goal": "Give an opinion in everyday Darija with كيبان لي and in a formal register with في نظري.",
  "can": [
   "Say كيبان لي informally and في نظري formally.",
   "Ask أشنو بان ليك؟ to get someone's opinion.",
   "Say يمكنني أن اسمعه formally."
  ],
  "words": [
   [
    "كيبان",
    "it seems",
    "v",
    "kayban"
   ],
   [
    "نظري",
    "my view",
    "n",
    "naẓari"
   ],
   [
    "بان",
    "appeared, seemed",
    "v",
    "bān"
   ],
   [
    "ليك",
    "to you",
    "prep",
    "līk"
   ],
   [
    "خاصّك",
    "you must, you ought to",
    "v",
    "khāṣṣek"
   ],
   [
    "تخلّي",
    "you let",
    "v",
    "tkhellī"
   ],
   [
    "يمشي",
    "he goes",
    "v",
    "imshī"
   ],
   [
    "أستطيع",
    "I am able",
    "v",
    "astaṭīʿ"
   ],
   [
    "الاستماع",
    "listening",
    "n",
    "l-istimāʿ"
   ]
  ],
  "grammar": {
   "title": "Opinions: informal and formal",
   "summary": "كيبان لي، خاصّك تخلّي توم يمشي is the informal way to say \"In my opinion, you ought to let Tom go\".",
   "body": [
    "The corpus gives the same sentence in two registers. The informal Darija form is **كيبان لي، خاصّك تخلّي توم يمشي.** (In my opinion, you ought to let Tom go.)",
    "The formal form replaces the opening: **في نظري، خاصّك تخلّي توم يمشي.** (In my opinion, you ought to let Tom go.) The rest of the sentence stays the same.",
    "To ask someone's opinion informally, use **أشنو بان ليك؟** (What do you think?) For something obvious, say **راه باين بزاف دابا.** (It's so obvious now.)",
    "The formal register also shows in the verb for being able: **يمكنني أن اسمعه.** (I can hear it.) and **أستطيع الاستماع إلي ذلك.** (I can hear it.) Both are formal ways to say I can."
   ],
   "ex": [
    [
     "كيبان لي، خاصّك تخلّي توم يمشي.",
     "kayban liya, khāṣṣek tkhellī Tom imshī. — In my opinion, you ought to let Tom go."
    ],
    [
     "في نظري، خاصّك تخلّي توم يمشي.",
     "fī naẓarī, khāṣṣek tkhellī Tom imshī. — In my opinion, you ought to let Tom go."
    ],
    [
     "أشنو بان ليك؟",
     "ashnu bān līk? — What do you think?"
    ],
    [
     "راه باين بزاف دابا.",
     "rāh bāyn bezzāf dābā. — It's so obvious now."
    ],
    [
     "يمكنني أن اسمعه.",
     "yumkinunī an asmaʿahu. — I can hear it."
    ],
    [
     "أستطيع الاستماع إلي ذلك.",
     "astaṭīʿ l-istimāʿ ilā dhālik. — I can hear it."
    ]
   ],
   "drills": [
    [
     "Say informally, in Darija: In my opinion, you ought to let Tom go.",
     [
      "كيبان لي، خاصّك تخلّي توم يمشي."
     ]
    ],
    [
     "Say formally: In my opinion, you ought to let Tom go.",
     [
      "في نظري، خاصّك تخلّي توم يمشي."
     ]
    ],
    [
     "Ask informally: What do you think?",
     [
      "أشنو بان ليك؟"
     ]
    ],
    [
     "Say in Darija: It's so obvious now.",
     [
      "راه باين بزاف دابا."
     ]
    ],
    [
     "Say formally: I can hear it.",
     [
      "يمكنني أن اسمعه.",
      "أستطيع الاستماع إلي ذلك."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "أشنو بان ليك؟",
   "lines": [
    [
     "A",
     "أشنو بان ليك؟",
     "ashnu bān līk? — What do you think?"
    ],
    [
     "B",
     "كيبان لي، خاصّك تخلّي توم يمشي.",
     "kayban liya, khāṣṣek tkhellī Tom imshī. — In my opinion, you ought to let Tom go."
    ],
    [
     "A",
     "فهمتيني؟",
     "fhemtini? — Do you understand me?"
    ],
    [
     "B",
     "فهمت.",
     "fhemt. — I understand."
    ],
    [
     "A",
     "في نظري، خاصّك تخلّي توم يمشي.",
     "fī naẓarī, khāṣṣek tkhellī Tom imshī. — In my opinion, you ought to let Tom go."
    ],
    [
     "B",
     "راه باين بزاف دابا.",
     "rāh bāyn bezzāf dābā. — It's so obvious now."
    ]
   ],
   "qs": [
    {
     "q": "What is the opinion about Tom?",
     "a": [
      "He should be let go",
      "Let Tom go"
     ]
    },
    {
     "q": "Which speaker uses the formal opening?",
     "a": [
      "A"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are talking with a friend and give your opinion in everyday speech: you ought to let Tom go.",
    "criteria": [
     "Opens with كيبان لي",
     "Does not use في نظري",
     "Says you ought to let Tom go"
    ],
    "model": [
     "كيبان لي، خاصّك تخلّي توم يمشي.",
     "In my opinion, you ought to let Tom go."
    ],
    "evidence": [
     "كيبان لي، خاصّك تخلّي توم يمشي.",
     "In my opinion, you ought to let Tom go."
    ]
   },
   {
    "prompt": "You are writing a formal letter to a manager and give your opinion that Tom should be let go.",
    "criteria": [
     "Opens with في نظري",
     "Does not use كيبان لي",
     "Says you ought to let Tom go"
    ],
    "model": [
     "في نظري، خاصّك تخلّي توم يمشي.",
     "In my opinion, you ought to let Tom go."
    ],
    "evidence": [
     "في نظري، خاصّك تخلّي توم يمشي.",
     "In my opinion, you ought to let Tom go."
    ]
   }
  ]
 }
]);
