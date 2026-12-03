import { advBlock } from './_adv.js';

// Kazakh B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KK_3 = advBlock('kk', 38, [
 {
  "level": "C1",
  "title": "Informal and polite register under pressure: friend, guest and clerk",
  "goal": "Choose between the informal сен / саған forms for a friend and the polite сіз / сізге forms for guests, clerks and strangers, and switch between them within one task.",
  "can": [
   "Say Бұл саған сыйлық. to a friend and Бұл сізге сыйлық. to a guest",
   "Offer help politely with Сізге жәрдем беруге бола ма? and ask Қайда жұмыс істейсіз?",
   "Close a visit with Қош бол! to a friend and Кешіріңіз... or Қош келдіңіздер to a polite listener, and switch within one task"
  ],
  "words": [
   [
    "сыйлық",
    "gift",
    "n"
   ],
   [
    "ережені",
    "the rule (object)",
    "n"
   ],
   [
    "түсіндіре",
    "explain (stem)",
    "v"
   ],
   [
    "танысқаныма",
    "my having met",
    "n"
   ],
   [
    "қуаныштымын",
    "I am glad",
    "adj"
   ],
   [
    "сізбен",
    "with you (polite)",
    "pron"
   ],
   [
    "кітабың",
    "your book (informal)",
    "n"
   ],
   [
    "бола",
    "be possible",
    "v"
   ]
  ],
  "grammar": {
   "title": "Saying the same thing to a friend and to a guest",
   "summary": "A friend gets Бұл саған сыйлық. and Қош бол!; a guest or stranger gets Бұл сізге сыйлық. and Сізге жәрдем беруге бола ма?",
   "body": [
    "The course teaches two 'you's: **сен** for friends, with **саған** (to you) and **сенің** (your), and **сіз** for polite address, with **сізге** and **сіздің**. The same sentence is said both ways: **Саған олар керек пе?** to a friend and **Сізге олар керек пе?** to someone you respect (both: Do you need them?).",
    "Longer sentences show the same pair. **Бұл саған сыйлық.** (This is a gift for you) and **Саған ережені түсіндіре алмаймын.** (I can't explain the rule to you) are informal. **Бұл сізге сыйлық.** and **Сізге ережені түсіндіре алмаймын.** are the polite counterparts. In **Сенің кітабың бар ма?** (Do you have a book?) the ending **-ың** goes with **сенің**.",
    "Polite service speech uses **сіз**-forms and polite endings: **Сізге жәрдем беруге бола ма?** (Can I help you?), **Қайда жұмыс істейсіз?** (Where do you work?), **Қаліңіз қалай?** (How are you?) and **Мен де сізбен танысқаныма қуаныштымын.** (I am glad to meet you too). **Кешіріңіз...** (Sorry...) opens a polite request, and **Қош келдіңіздер** (Welcome) carries the polite plural ending, whereas the friend is told **Қош бол!** (Goodbye!).",
    "A harder task changes the listener mid-turn: give the friend **саған** and **сен** forms, then turn to a guest and use **сізге** and **-іңіз**. Use the informal set only with friends, family and children; use the polite set with strangers, elders and clerks."
   ],
   "ex": [
    [
     "Саған олар керек пе?",
     "Do you need them? (informal, to a friend)"
    ],
    [
     "Сізге олар керек пе?",
     "Do you need them? (polite)"
    ],
    [
     "Бұл саған сыйлық.",
     "This is a gift for you. (informal саған)"
    ],
    [
     "Бұл сізге сыйлық.",
     "This is a gift for you. (polite сізге)"
    ],
    [
     "Сізге жәрдем беруге бола ма?",
     "Can I help you?"
    ],
    [
     "Мен де сізбен танысқаныма қуаныштымын.",
     "I am also pleased to meet you."
    ]
   ],
   "drills": [
    [
     "Say to a friend: This is a gift for you.",
     [
      "Бұл саған сыйлық."
     ]
    ],
    [
     "Say to a guest: This is a gift for you.",
     [
      "Бұл сізге сыйлық."
     ]
    ],
    [
     "Say to a friend: I can't explain the rule to you.",
     [
      "Саған ережені түсіндіре алмаймын."
     ]
    ],
    [
     "Say politely: I can't explain the rule to you.",
     [
      "Сізге ережені түсіндіре алмаймын."
     ]
    ],
    [
     "Say to a guest as a clerk: Can I help you?",
     [
      "Сізге жәрдем беруге бола ма?"
     ]
    ],
    [
     "Say politely: I am glad to meet you too.",
     [
      "Мен де сізбен танысқаныма қуаныштымын."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend and a guest",
   "lines": [
    [
     "A",
     "Қайда жұмыс істейсіз?",
     "Where do you work?"
    ],
    [
     "B",
     "Сізге жәрдем беруге бола ма?",
     "Can I help you?"
    ],
    [
     "A",
     "Қаліңіз қалай?",
     "How are you? (polite ending -іңіз)"
    ],
    [
     "B",
     "Бұл саған сыйлық.",
     "This is a gift for you. (informal саған)"
    ],
    [
     "A",
     "Бұл сізге сыйлық.",
     "This is a gift for you. (polite сізге)"
    ],
    [
     "B",
     "Қош бол!",
     "Goodbye! (to one friend)"
    ]
   ],
   "qs": [
    {
     "q": "Which line is a polite offer of help?",
     "a": [
      "Сізге жәрдем беруге бола ма?",
      "Can I help you"
     ]
    },
    {
     "q": "Which line says goodbye to a friend?",
     "a": [
      "Қош бол!",
      "Goodbye"
     ]
    }
   ]
  },
  "text": {
   "title": "Саған and сізге",
   "kind": "Article",
   "paras": [
    [
     "Саған олар керек пе? Сізге олар керек пе?",
     "Do you need them? (informal, to a friend) Do you need them? (polite)"
    ],
    [
     "Саған ережені түсіндіре алмаймын. Сізге ережені түсіндіре алмаймын.",
     "I can't explain the rule to you. (informal саған) I can't explain the rule to you. (polite сізге)"
    ],
    [
     "Бұл саған сыйлық. Бұл сізге сыйлық.",
     "This is a gift for you. (informal саған) This is a gift for you. (polite сізге)"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph contrasts informal and polite 'Do you need them?'?",
     "a": [
      "the first"
     ]
    },
    {
     "q": "Which paragraph contrasts the gift for a friend and the gift for a guest?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short scene in two parts. First offer help politely to a guest, ask how she is, and tell her the gift is for her. Then speak to a close friend, give him the gift and say goodbye. Keep the polite and informal forms apart.",
   "sub": "A good answer uses сізге and -іңіз for the guest, and саған and Қош бол! for the friend.",
   "use": [
    "сыйлық",
    "қуаныштымын"
   ],
   "model": [
    "Сізге жәрдем беруге бола ма? Қаліңіз қалай? Бұл сізге сыйлық. Бұл саған сыйлық. Қош бол! Мен де сізбен танысқаныма қуаныштымын.",
    "The model uses сізге for the guest, then саған and Қош бол! for the friend, and ends with a polite pleasantry."
   ]
  },
  "situations": [
   {
    "prompt": "A friend asks about a gift. Tell him it is for him, in the informal register.",
    "criteria": [
     "Uses саған",
     "Does not use сізге"
    ],
    "model": [
     "Бұл саған сыйлық.",
     "This is a gift for you. (informal саған)"
    ],
    "evidence": [
     "Бұл саған сыйлық.",
     "This is a gift for you. (informal саған)"
    ]
   },
   {
    "prompt": "You are a shop clerk and a stranger approaches. Offer to help politely.",
    "criteria": [
     "Uses сізге",
     "Uses the polite бола ма"
    ],
    "model": [
     "Сізге жәрдем беруге бола ма?",
     "Can I help you?"
    ],
    "evidence": [
     "Сізге жәрдем беруге бола ма?",
     "Can I help you?"
    ]
   },
   {
    "prompt": "You meet a new colleague's wife. Say politely that you are glad to meet her too.",
    "criteria": [
     "Uses сізбен",
     "Uses a polite ending"
    ],
    "model": [
     "Мен де сізбен танысқаныма қуаныштымын.",
     "I am also pleased to meet you."
    ],
    "evidence": [
     "Мен де сізбен танысқаныма қуаныштымын.",
     "I am also pleased to meet you."
    ]
   },
   {
    "prompt": "You give a gift to a guest and then say goodbye to a close friend in the same scene.",
    "criteria": [
     "Uses сізге for the guest",
     "Uses Қош бол! for the friend",
     "Switches register inside one task"
    ],
    "model": [
     "Бұл сізге сыйлық. Қош бол!",
     "This is a gift for you. (polite сізге) Goodbye! (to one friend)"
    ],
    "evidence": [
     "Бұл сізге сыйлық. Қош бол!",
     "This is a gift for you. (polite сізге) Goodbye! (to one friend)"
    ]
   }
  ]
 }
]);
