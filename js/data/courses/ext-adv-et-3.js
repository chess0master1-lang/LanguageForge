import { advBlock } from './_adv.js';

// Estonian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ET_3 = advBlock('et', 41, [
 {
  "level": "C1",
  "title": "Register at C1: sa, sind and su against te, teid and teie in questions, thanks and apologies",
  "goal": "Keep sa forms with a friend and te forms with a stranger through questions about talk and clothes, requests, thanks and apologies, and switch between them in one task.",
  "can": [
   "I can ask a friend Kellest sa räägid? and a stranger Mis filmist te räägite?",
   "I can ask a friend Palun ulata mulle ülemiselt riiulilt maapähklivõi. and a guest Palun võtke kingad jalast.",
   "I can thank a friend Tänan sind otsekohesuse eest. and apologise to a stranger Palun vabandust, kui teid solvasin."
  ],
  "words": [
   [
    "ulata",
    "pass (to a friend)",
    "v"
   ],
   [
    "kasutage",
    "use (polite)",
    "v"
   ],
   [
    "allkorruse",
    "of the lower floor",
    "adj"
   ],
   [
    "otsekohesuse",
    "of frankness, candor",
    "n"
   ],
   [
    "solvasin",
    "I offended",
    "v"
   ],
   [
    "otsustasite",
    "you (polite) decided",
    "v"
   ],
   [
    "kandideerinud",
    "applied",
    "v"
   ],
   [
    "saite",
    "you (polite) got",
    "v"
   ],
   [
    "ülemiselt",
    "from the top",
    "adj"
   ],
   [
    "riiulilt",
    "from the shelf",
    "n"
   ],
   [
    "maapähklivõi",
    "peanut butter",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register at C1: sa and te through questions, requests, thanks and apologies",
   "summary": "The same sentence takes sa with a friend and te with a stranger: Kellest sa räägid? against Mis filmist te räägite?",
   "body": [
    "The A2 and B1 units taught sa with the ending -d or a bare verb, and te with -te, and the object forms sind and teid. At C1 you keep the match across longer questions and requests and choose it from the listener. A friend is asked **Kellest sa räägid?** (Who are you talking about?), a stranger **Mis filmist te räägite?** (What movie are you talking about?). The pronoun and the verb ending change together: räägid and räägite.",
    "Requests follow the same split. The informal form is the bare imperative with palun: **Palun ulata mulle ülemiselt riiulilt maapähklivõi.** (Could you please get the jar of peanut butter from the top shelf for me?). The polite form ends in -ge: **Palun võtke kingad jalast.** (Please take off your shoes.) and **Palun kasutage allkorruse vannituba.** (Please use the bathroom downstairs.).",
    "Thanks and apologies use the object forms. To a friend: **Tänan sind otsekohesuse eest.** (Thank you for your candor.). To a stranger: **Palun vabandust, kui teid solvasin.** (I apologize if I offended you.). Past questions follow the same rule: **Kust te need riided saite?** (Where did you get these clothes?) is polite, **Tom, mida sa vaatasid?** (Tom, what were you looking at?) is informal.",
    "Do not mix the two sets inside one sentence. In a task with two listeners, such as a guest and your friend Tom, use te forms for the first and sa forms for the second."
   ],
   "ex": [
    [
     "Kellest sa räägid?",
     "Who are you talking about?"
    ],
    [
     "Mis filmist te räägite?",
     "What movie are you talking about?"
    ],
    [
     "Palun ulata mulle ülemiselt riiulilt maapähklivõi.",
     "Could you please get the jar of peanut butter from the top shelf for me?"
    ],
    [
     "Palun võtke kingad jalast.",
     "Please take off your shoes."
    ],
    [
     "Tänan sind otsekohesuse eest.",
     "Thank you for your candor."
    ],
    [
     "Palun vabandust, kui teid solvasin.",
     "I apologize if I offended you."
    ]
   ],
   "drills": [
    [
     "Ask a friend who he is talking about.",
     [
      "Kellest sa räägid?"
     ]
    ],
    [
     "Ask a stranger what movie he is talking about.",
     [
      "Mis filmist te räägite?"
     ]
    ],
    [
     "Ask a friend to pass you the peanut butter from the top shelf.",
     [
      "Palun ulata mulle ülemiselt riiulilt maapähklivõi."
     ]
    ],
    [
     "Politely ask a guest to take off the shoes.",
     [
      "Palun võtke kingad jalast."
     ]
    ],
    [
     "Thank a friend for his candor.",
     [
      "Tänan sind otsekohesuse eest."
     ]
    ],
    [
     "Apologise to a stranger in case you offended him.",
     [
      "Palun vabandust, kui teid solvasin."
     ]
    ]
   ],
   "mistake": [
    "Palun võta kingad jalast. (to a guest you do not know)",
    "Palun võtke kingad jalast.",
    "The bare imperative belongs to a friend; a guest you do not know gets the polite -ge form."
   ]
  },
  "dialogue": {
   "title": "A guest, a host and a friend",
   "lines": [
    [
     "A",
     "Palun võtke kingad jalast.",
     "Please take off your shoes."
    ],
    [
     "B",
     "Palun vabandust, kui teid solvasin.",
     "I apologize if I offended you."
    ],
    [
     "A",
     "Mis filmist te räägite?",
     "What movie are you talking about?"
    ],
    [
     "B",
     "Tom, mida sa vaatasid?",
     "Tom, what were you looking at?"
    ],
    [
     "A",
     "Kust te need riided saite?",
     "Where did you get these clothes?"
    ],
    [
     "B",
     "Palun kasutage allkorruse vannituba.",
     "Please use the bathroom downstairs."
    ]
   ],
   "qs": [
    {
     "q": "Whom does B address with sa?",
     "a": [
      "Tom",
      "a friend"
     ]
    },
    {
     "q": "Which line asks the guest to take off shoes?",
     "a": [
      "the first",
      "line 1",
      "Palun võtke kingad jalast"
     ]
    }
   ]
  },
  "text": {
   "title": "Notes to a guest and to a friend",
   "kind": "Letter",
   "paras": [
    [
     "Palun võtke kingad jalast. Palun kasutage allkorruse vannituba.",
     "Please take off your shoes. Please use the bathroom downstairs."
    ],
    [
     "Palun ulata mulle ülemiselt riiulilt maapähklivõi. Tänan sind otsekohesuse eest.",
     "Could you please get the jar of peanut butter from the top shelf for me? Thank you for your candor."
    ],
    [
     "Mis filmist te räägite? Kellest sa räägid?",
     "What movie are you talking about? Who are you talking about?"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is addressed to a friend?",
     "a": [
      "the second",
      "second"
     ]
    },
    {
     "q": "What is the polite request in the first paragraph about?",
     "a": [
      "shoes",
      "taking off shoes",
      "the bathroom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note in two parts. First write to a guest you do not know: politely ask him to take off his shoes and apologise in case you offended him. Use te forms and the -ge imperative. Then write two lines to your friend with sa forms: ask him who he is talking about and thank him for his candor. Keep te forms in the first part and sa forms in the second and do not mix them inside one sentence. Write about four short sentences using frames from this unit and the examples. A good answer chooses the frame from the listener.",
   "sub": "Uses palun with -ge and teid for the guest, and sa and sind for the friend.",
   "use": [
    "solvasin",
    "otsekohesuse"
   ],
   "model": [
    "Palun võtke kingad jalast. Palun vabandust, kui teid solvasin. Kellest sa räägid? Tänan sind otsekohesuse eest.",
    "The model uses the polite -ge imperative and teid for the guest and sa and sind for the friend."
   ]
  },
  "situations": [
   {
    "prompt": "A guest you do not know arrives at your door. Politely ask him to take off his shoes.",
    "criteria": [
     "Uses palun",
     "Uses the polite -ge ending (võtke)"
    ],
    "model": [
     "Palun võtke kingad jalast.",
     "Please take off your shoes."
    ],
    "evidence": [
     "Palun võtke kingad jalast.",
     "Please take off your shoes."
    ]
   },
   {
    "prompt": "You think a stranger on the bus may have felt offended by something you said. Apologise politely.",
    "criteria": [
     "Opens with Palun vabandust",
     "Uses the polite object teid"
    ],
    "model": [
     "Palun vabandust, kui teid solvasin.",
     "I apologize if I offended you."
    ],
    "evidence": [
     "Palun vabandust, kui teid solvasin.",
     "I apologize if I offended you."
    ]
   },
   {
    "prompt": "You overhear a stranger and then your friend Tom talk. Ask the stranger what movie he is talking about, then ask your friend who he is talking about.",
    "criteria": [
     "Uses te and räägite for the stranger",
     "Uses sa and räägid for the friend",
     "Switches pronoun and verb ending between the two questions"
    ],
    "model": [
     "Mis filmist te räägite? Kellest sa räägid?",
     "What movie are you talking about? Who are you talking about?"
    ],
    "evidence": [
     "Mis filmist te räägite?",
     "What movie are you talking about?"
    ]
   }
  ]
 }
]);
