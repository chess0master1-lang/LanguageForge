import { advBlock } from './_adv.js';

// Tajik B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TG_3 = advBlock('tg', 37, [
 {
  "level": "B1",
  "title": "Register in practice: switching ту and Шумо inside one task",
  "goal": "Ask questions and make requests with ту to a friend and with Шумо to a person you address politely, and switch between them in one task.",
  "can": [
   "I can ask Ту кӣ ҳастӣ? and Шумо кӣ ҳастед?.",
   "I can ask Оё ту оиладор ҳастӣ? and Оё шумо оиладор ҳастед?.",
   "I can ask for help: Лутфан ба ман кӯмак кун. and Лутфан ба ман кӯмак кунед."
  ],
  "words": [
   [
    "оиладор",
    "married, with a family",
    "adj",
    "oyilador"
   ],
   [
    "лутфан",
    "please",
    "particle",
    "lutfan"
   ],
   [
    "кӯмак",
    "help",
    "n",
    "kümak"
   ],
   [
    "мебахшед",
    "excuse me, forgive",
    "v",
    "mebaxšed"
   ],
   [
    "дер",
    "late",
    "adv",
    "der"
   ],
   [
    "нишинед",
    "sit down (polite)",
    "v",
    "nishined"
   ],
   [
    "ҳастӣ",
    "you are (informal)",
    "v",
    "hasti"
   ],
   [
    "донишҷӯед",
    "you are a student (polite)",
    "v",
    "donishjued"
   ],
   [
    "донишҷӯӣ",
    "you are a student (informal)",
    "v",
    "donišjüyi"
   ],
   [
    "чап",
    "left",
    "n",
    "čap"
   ],
   [
    "рост",
    "right",
    "n",
    "rost"
   ]
  ],
  "grammar": {
   "title": "One task, two addressees: ту forms and Шумо forms",
   "summary": "Ту кӣ ҳастӣ? asks a friend and Шумо кӣ ҳастед? asks a person addressed politely.",
   "body": [
    "You already know that ту goes with a friend and Шумо with a person you address politely. In this unit you switch between them inside one task. Compare **Ту кӣ ҳастӣ?** (Who are you?, to a friend) with **Шумо кӣ ҳастед?** (to a person addressed politely).",
    "Yes/no questions with оё show the same pairs: **Оё ту оиладор ҳастӣ?** and **Оё шумо оиладор ҳастед?** The verb ending changes with the pronoun: ҳастӣ with ту, ҳастед with шумо. In the same way the student question is **Оё ту донишҷӯӣ?** and **Оё шумо донишҷӯед?**",
    "Requests with **лутфан** follow the pronoun too: **Лутфан ба ман кӯмак кун.** to a friend and **Лутфан ба ман кӯмак кунед.** to a person addressed politely; **Лутфан нишинед.** uses the polite ending.",
    "An apology uses the polite form: **Мебахшед, ки дер кардам.** (Sorry that I am late.) When one task has two listeners, choose the form for each sentence."
   ],
   "ex": [
    [
     "Ту кӣ ҳастӣ?",
     "tu ki hasti? — Who are you? (to a friend)"
    ],
    [
     "Шумо кӣ ҳастед?",
     "shumo ki hasted? — Who are you? (polite)"
    ],
    [
     "Оё ту оиладор ҳастӣ?",
     "oyo tu oilador hasti? — Are you married? (to a friend)"
    ],
    [
     "Оё шумо оиладор ҳастед?",
     "oyo shumo oilador hasted? — Are you married? (polite)"
    ],
    [
     "Лутфан ба ман кӯмак кун.",
     "lutfan ba man kumak kun. — Please help me. (to a friend)"
    ],
    [
     "Лутфан ба ман кӯмак кунед.",
     "lutfan ba man kumak kuned. — Please help me. (polite)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: Who are you?",
     [
      "Ту кӣ ҳастӣ?"
     ]
    ],
    [
     "Ask a person politely: Who are you?",
     [
      "Шумо кӣ ҳастед?"
     ]
    ],
    [
     "Ask a friend whether he is married.",
     [
      "Оё ту оиладор ҳастӣ?"
     ]
    ],
    [
     "Ask a person politely whether he is married.",
     [
      "Оё шумо оиладор ҳастед?"
     ]
    ],
    [
     "Ask a friend: Please help me.",
     [
      "Лутфан ба ман кӯмак кун."
     ]
    ],
    [
     "Ask a person politely: Please help me.",
     [
      "Лутфан ба ман кӯмак кунед."
     ]
    ]
   ],
   "mistake": [
    "Оё шумо оиладор ҳастӣ?",
    "Оё шумо оиладор ҳастед?",
    "The ending must match the pronoun: шумо takes ҳастед, only ту takes ҳастӣ."
   ]
  },
  "dialogue": {
   "title": "A friend and a stranger",
   "lines": [
    [
     "A",
     "Мебахшед, ки дер кардам.",
     "mebakhshed, ki der kardam. — Sorry that I am late."
    ],
    [
     "B",
     "Лутфан нишинед.",
     "lutfan nishined. — Please sit down."
    ],
    [
     "A",
     "Шумо кӣ ҳастед?",
     "shumo ki hasted? — Who are you?"
    ],
    [
     "B",
     "Оё шумо оиладор ҳастед?",
     "oyo shumo oilador hasted? — Are you married?"
    ],
    [
     "A",
     "Оё ту донишҷӯӣ?",
     "oyo tu donishjui? — Are you a student? (to a friend)"
    ],
    [
     "B",
     "Лутфан ба ман кӯмак кун.",
     "lutfan ba man kumak kun. — Please help me."
    ]
   ],
   "qs": [
    {
     "q": "Which line is addressed to a friend with ту?",
     "a": [
      "Оё ту донишҷӯӣ",
      "Лутфан ба ман кӯмак кун"
     ]
    },
    {
     "q": "What does the first speaker apologise for?",
     "a": [
      "being late",
      "arriving late"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older stranger at a meeting. Ask politely who he is.",
    "criteria": [
     "Uses Шумо",
     "Uses ҳастед"
    ],
    "model": [
     "Шумо кӣ ҳастед?",
     "shumo ki hasted? — Who are you?"
    ],
    "evidence": [
     "Шумо кӣ ҳастед?",
     "shumo ki hasted? — Who are you?"
    ]
   },
   {
    "prompt": "Your friend sits beside you. Ask him whether he is a student.",
    "criteria": [
     "Uses the friend pronoun ту",
     "Uses донишҷӯӣ not донишҷӯед"
    ],
    "model": [
     "Оё ту донишҷӯӣ?",
     "oyo tu donishjui? — Are you a student?"
    ],
    "evidence": [
     "Оё ту донишҷӯӣ?",
     "oyo tu donishjui? — Are you a student?"
    ]
   },
   {
    "prompt": "Ask a person you address politely for help, then ask your friend whether he is married.",
    "criteria": [
     "Uses кунед for the polite request",
     "Uses ту and ҳастӣ for the friend",
     "Switches register between the two sentences"
    ],
    "model": [
     "Лутфан ба ман кӯмак кунед. Оё ту оиладор ҳастӣ?",
     "lutfan ba man kumak kuned. oyo tu oilador hasti? — Please help me. Are you married?"
    ],
    "evidence": [
     "Лутфан ба ман кӯмак кунед.",
     "lutfan ba man kumak kuned. — Please help me."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Register in practice: service formulas илтимос, марҳамат and лутфан",
  "goal": "Use the courteous formulas of service and directions, and switch to the friend form for a friend.",
  "can": [
   "I can order: Як чойник чой ва як табақ ош, илтимос.",
   "I can ask for the bill: Ҳисобро биёред, илтимос.",
   "I can welcome and direct: Марҳамат, дароед, шинед. and Лутфан ба чап тоб хӯред."
  ],
  "words": [
   [
    "марҳамат",
    "please, welcome (offering)",
    "phrase",
    "marhamat"
   ],
   [
    "ҳисоб",
    "bill, account",
    "n",
    "hisob"
   ],
   [
    "биёред",
    "bring (polite)",
    "v",
    "biyored"
   ],
   [
    "чойник",
    "teapot",
    "n",
    "čoynik"
   ],
   [
    "табақ",
    "plate",
    "n",
    "tabaq"
   ],
   [
    "дароед",
    "come in (polite)",
    "v",
    "daroed"
   ],
   [
    "тоб хӯред",
    "turn (polite)",
    "v",
    "tob khored"
   ],
   [
    "ғор",
    "cave",
    "n",
    "ġor"
   ],
   [
    "гузаред",
    "you pass (polite)",
    "v",
    "guzared"
   ]
  ],
  "grammar": {
   "title": "Courteous service formulas and directions",
   "summary": "Ҳисобро биёред, илтимос asks politely for the bill; Марҳамат, дароед, шинед welcomes a guest.",
   "body": [
    "In a restaurant the polite order ends in **илтимос**: **Як чойник чой ва як табақ ош, илтимос.** (A pot of tea and a plate of plov, please.) and **Ҳисобро биёред, илтимос.** (Bring the bill, please.) The verb **биёред** has the polite ending -ред.",
    "A host welcomes with **марҳамат**: **Марҳамат, дароед, шинед.** (Please, come in, sit down.) with the polite verbs дароед and шинед.",
    "Directions begin with **лутфан**: **Лутфан ба чап тоб хӯред.** (Please turn left.) and written instructions address the reader with шумо: **Шумо бояд аз ғор гузаред то ба боло расед.**",
    "A friend does not need these formulas: the corpus pairs the friend question Оё ту донишҷӯӣ? with the polite Оё шумо донишҷӯед?. Switching register in one task means choosing илтимос, марҳамат or лутфан for the guest and the ту form for the friend."
   ],
   "ex": [
    [
     "Як чойник чой ва як табақ ош, илтимос.",
     "yak choynik choy va yak tabaq osh, iltimos. — A pot of tea and a plate of plov, please."
    ],
    [
     "Ҳисобро биёред, илтимос.",
     "hisobro biyored, iltimos. — Bring the bill, please."
    ],
    [
     "Марҳамат, дароед, шинед.",
     "marhamat, daroed, shined. — Please, come in, sit down."
    ],
    [
     "Лутфан ба чап тоб хӯред.",
     "lutfan ba chap tob khored. — Please turn left."
    ],
    [
     "Шумо бояд аз ғор гузаред то ба боло расед.",
     "shumo boyad az ghor guzared to ba bolo rased. — You must pass through the cave to reach the top."
    ]
   ],
   "drills": [
    [
     "Order politely in a restaurant: a pot of tea and a plate of plov.",
     [
      "Як чойник чой ва як табақ ош, илтимос."
     ]
    ],
    [
     "Ask politely for the bill.",
     [
      "Ҳисобро биёред, илтимос."
     ]
    ],
    [
     "Welcome a guest: Please, come in, sit down.",
     [
      "Марҳамат, дароед, шинед."
     ]
    ],
    [
     "Give directions politely: Please turn left.",
     [
      "Лутфан ба чап тоб хӯред."
     ]
    ],
    [
     "Ask a friend whether he is a student.",
     [
      "Оё ту донишҷӯӣ?"
     ]
    ]
   ],
   "mistake": [
    "Лутфан ба рост тоб хӯрӣ.",
    "Лутфан ба рост тоб хӯред.",
    "Lutfan directions use the polite ending -ед, as in Лутфан ба чап тоб хӯред."
   ]
  },
  "dialogue": {
   "title": "In a restaurant",
   "lines": [
    [
     "A",
     "Марҳамат, дароед, шинед.",
     "marhamat, daroed, shined. — Please, come in, sit down."
    ],
    [
     "B",
     "Як чойник чой ва як табақ ош, илтимос.",
     "yak choynik choy va yak tabaq osh, iltimos. — A pot of tea and a plate of plov, please."
    ],
    [
     "A",
     "Оё шумо имрӯз вақт доред?",
     "oyo shumo imruz vaqt dored? — Do you have time today?"
    ],
    [
     "B",
     "Ҳисобро биёред, илтимос.",
     "hisobro biyored, iltimos. — Bring the bill, please."
    ],
    [
     "A",
     "Лутфан ба чап тоб хӯред.",
     "lutfan ba chap tob khored. — Please turn left."
    ],
    [
     "B",
     "Оё ту донишҷӯӣ?",
     "oyo tu donishjui? — Are you a student? (to a friend)"
    ]
   ],
   "qs": [
    {
     "q": "Which word ends the polite order?",
     "a": [
      "илтимос"
     ]
    },
    {
     "q": "Which line is spoken to a friend?",
     "a": [
      "Оё ту донишҷӯӣ",
      "the last line"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are the waiter. Welcome a guest and ask him to come in and sit down.",
    "criteria": [
     "Uses марҳамат",
     "Uses the polite verbs дароед and шинед"
    ],
    "model": [
     "Марҳамат, дароед, шинед.",
     "marhamat, daroed, shined. — Please, come in, sit down."
    ],
    "evidence": [
     "Марҳамат, дароед, шинед.",
     "marhamat, daroed, shined. — Please, come in, sit down."
    ]
   },
   {
    "prompt": "You are a customer. Ask politely for the bill.",
    "criteria": [
     "Uses биёред",
     "Ends with илтимос"
    ],
    "model": [
     "Ҳисобро биёред, илтимос.",
     "hisobro biyored, iltimos. — Bring the bill, please."
    ],
    "evidence": [
     "Ҳисобро биёред, илтимос.",
     "hisobro biyored, iltimos. — Bring the bill, please."
    ]
   },
   {
    "prompt": "Order a pot of tea and a plate of plov politely, then ask your friend whether he is a student.",
    "criteria": [
     "Uses илтимос for the order",
     "Uses ту for the friend",
     "Switches register between the two sentences"
    ],
    "model": [
     "Як чойник чой ва як табақ ош, илтимос. Оё ту донишҷӯӣ?",
     "yak choynik choy va yak tabaq osh, iltimos. oyo tu donishjui? — A pot of tea and a plate of plov, please. Are you a student?"
    ],
    "evidence": [
     "Як чойник чой ва як табақ ош, илтимос.",
     "yak choynik choy va yak tabaq osh, iltimos. — A pot of tea and a plate of plov, please."
    ]
   }
  ]
 }
]);
