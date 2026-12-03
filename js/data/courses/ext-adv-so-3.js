import { advBlock } from './_adv.js';

// Somali B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SO_3 = advBlock('so', 37, [
 {
  "level": "C1",
  "title": "Register in practice: spoken orders, fadlan requests and formal wording",
  "goal": "Choose between a spoken order, a request softened with fadlan or a polite question, and formal written wording, and switch register inside one task.",
  "can": [
   "I can give a spoken order, Gurigaada joog., and ask politely with Shaah iyo rooti, fadlan. and Ma i caawin kartaa?",
   "I can state a written rule, Ogolaansha waa in codsadaa mar hore., and report a request with Waan ka codsaday inay i siiyaan ogolaansho.",
   "I can switch between spoken and formal wording inside one task."
  ],
  "words": [
   [
    "caawin",
    "to help",
    "v"
   ],
   [
    "codsaday",
    "requested",
    "v"
   ],
   [
    "taxaddar",
    "care, caution",
    "n"
   ],
   [
    "safrayso",
    "you travel",
    "v"
   ],
   [
    "mareegaha",
    "the websites",
    "n"
   ],
   [
    "waayo",
    "fail to, cannot",
    "v"
   ],
   [
    "wici",
    "to call",
    "v"
   ],
   [
    "mar hore",
    "in advance",
    "adv"
   ],
   [
    "siiyaan",
    "they give",
    "v"
   ]
  ],
  "grammar": {
   "title": "Spoken order, polite request or formal wording: choosing the register",
   "summary": "Gurigaada joog. is a spoken order, Shaah iyo rooti, fadlan. is a polite request, and Ogolaansha waa in codsadaa mar hore. is a written rule.",
   "body": [
    "The course already teaches the spoken order, **fadlan**, titles, and the formal written wording **waa in …**. This unit applies all three to one exchange, where you decide which register the situation needs. A spoken order is the bare verb, as in **Gurigaada joog.** (Stay home.).",
    "A request is softened with fadlan: **Shaah iyo rooti, fadlan.** (Tea and bread, please.) and **Biil ka i sii, fadlan.** (Give me the bill, please.). A question can also soften it: **Ma i caawin kartaa?** (Can you help me?).",
    "Formal wording belongs to rules and reports: **Ogolaansha waa in codsadaa mar hore.** (Permits must be reserved in advance.) states a written rule with waa in, and **Waan ka codsaday inay i siiyaan ogolaansho.** (I asked that they give me permission.) reports a request with inay. **Mahadsanid, haddii aan imaan waayo waan ku soo wici doonaa.** (Thank you; if I cannot come, I will call you.) closes a polite message.",
    "When one task has two listeners, choose the wording for each sentence: a spoken order for someone close, fadlan or a polite question for a seller or an official, waa in or inay for a rule or a report."
   ],
   "ex": [
    [
     "Gurigaada joog.",
     "Stay home. (spoken order)"
    ],
    [
     "Shaah iyo rooti, fadlan.",
     "Tea and bread, please. (with fadlan)"
    ],
    [
     "Biil ka i sii, fadlan.",
     "Give me the bill, please. (with fadlan)"
    ],
    [
     "Ma i caawin kartaa?",
     "Can you help me? (polite question)"
    ],
    [
     "Ogolaansha waa in codsadaa mar hore.",
     "Permits must be reserved in advance. (written rule)"
    ],
    [
     "Waan ka codsaday inay i siiyaan ogolaansho.",
     "I asked that they give me permission. (formal request)"
    ]
   ],
   "drills": [
    [
     "Give a spoken order: Stay home.",
     [
      "Gurigaada joog."
     ]
    ],
    [
     "Order politely, with fadlan: tea and bread.",
     [
      "Shaah iyo rooti, fadlan."
     ]
    ],
    [
     "Ask politely, with fadlan, for the bill.",
     [
      "Biil ka i sii, fadlan."
     ]
    ],
    [
     "Ask politely: Can you help me?",
     [
      "Ma i caawin kartaa?"
     ]
    ],
    [
     "State the written rule: Permits must be reserved in advance.",
     [
      "Ogolaansha waa in codsadaa mar hore."
     ]
    ],
    [
     "Report formally: I asked that they give me permission.",
     [
      "Waan ka codsaday inay i siiyaan ogolaansho."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At a tea stall",
   "lines": [
    [
     "A",
     "Shaah iyo rooti, fadlan.",
     "Tea and bread, please. (with fadlan)"
    ],
    [
     "B",
     "Haa.",
     "Yes."
    ],
    [
     "A",
     "Ma i caawin kartaa?",
     "Can you help me? (polite question)"
    ],
    [
     "B",
     "Haa.",
     "Yes."
    ],
    [
     "A",
     "Biil ka i sii, fadlan.",
     "Give me the bill, please. (with fadlan)"
    ],
    [
     "B",
     "Mahadsanid.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Which word does the customer use to order politely?",
     "a": [
      "fadlan"
     ]
    },
    {
     "q": "What does the customer ask for at the end?",
     "a": [
      "the bill",
      "biil"
     ]
    }
   ]
  },
  "text": {
   "title": "Three short notes: an order, a request and a report",
   "kind": "Letter",
   "paras": [
    [
     "Gurigaada joog. Ogolaansha waa in codsadaa mar hore.",
     "Stay home. (spoken order) Permits must be reserved in advance. (written rule)"
    ],
    [
     "Shaah iyo rooti, fadlan. Biil ka i sii, fadlan.",
     "Tea and bread, please. (with fadlan) Give me the bill, please. (with fadlan)"
    ],
    [
     "Waan ka codsaday inay i siiyaan ogolaansho. Mahadsanid, haddii aan imaan waayo waan ku soo wici doonaa.",
     "I asked that they give me permission. (formal request) Thank you; if I cannot come, I will call you."
    ]
   ],
   "qs": [
    {
     "q": "Which note gives a spoken order?",
     "a": [
      "the first",
      "the first note"
     ]
    },
    {
     "q": "Which word softens the requests in the second note?",
     "a": [
      "fadlan"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences. Order tea and bread politely, ask for help and the bill with fadlan or a polite question, say that you asked for permission, and thank the person.",
   "sub": "A good answer uses fadlan or a polite question for the requests, inay for the report, and ends with Mahadsanid.",
   "use": [
    "caawin"
   ],
   "model": [
    "Shaah iyo rooti, fadlan. Ma i caawin kartaa? Biil ka i sii, fadlan. Waan ka codsaday inay i siiyaan ogolaansho. Mahadsanid.",
    "It softens each request with fadlan or a question, reports the request with inay, and thanks."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a tea stall and speak to the seller, whom you do not know. Order tea and bread politely.",
    "criteria": [
     "Uses fadlan",
     "Does not give a bare order"
    ],
    "model": [
     "Shaah iyo rooti, fadlan.",
     "Tea and bread, please. (with fadlan)"
    ],
    "evidence": [
     "Shaah iyo rooti, fadlan.",
     "Tea and bread, please. (with fadlan)"
    ]
   },
   {
    "prompt": "Your small brother wants to go out. Tell him in a spoken order to stay home.",
    "criteria": [
     "Uses the bare spoken order",
     "Does not add fadlan"
    ],
    "model": [
     "Gurigaada joog.",
     "Stay home. (spoken order)"
    ],
    "evidence": [
     "Gurigaada joog.",
     "Stay home. (spoken order)"
    ]
   },
   {
    "prompt": "Tell your small brother to stay home, then ask the seller politely for tea and bread.",
    "criteria": [
     "Uses a bare order for the brother",
     "Uses fadlan for the seller",
     "Switches register between the two sentences"
    ],
    "model": [
     "Gurigaada joog. Shaah iyo rooti, fadlan.",
     "Stay home. (spoken order) Tea and bread, please. (with fadlan)"
    ],
    "evidence": [
     "Gurigaada joog. Shaah iyo rooti, fadlan.",
     "Stay home. (spoken order) Tea and bread, please. (with fadlan)"
    ]
   }
  ]
 }
]);
