import { advBlock } from './_adv.js';

// Igbo B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_IG_3 = advBlock('ig', 37, [
 {
  "level": "C1",
  "title": "Register in practice: plain commands and polite requests in one exchange",
  "goal": "Choose between a plain command and a request softened with Biko, thank and apologise with Daalụ and Ndo, and switch register inside one task.",
  "can": [
   "I can say Nọdụ ala. as a plain command and Biko, bịa nọdụ ala. as a polite request.",
   "I can ask Daalụ, enwere m ike ịjụ gị ajụjụ ọzọ? and close with Ndo, ka emesịa.",
   "I can switch between plain and polite wording inside one task."
  ],
  "words": [
   [
    "ịjụ",
    "to ask",
    "v"
   ],
   [
    "ọzọ",
    "another, other",
    "adj"
   ],
   [
    "enwere",
    "there is, has",
    "v"
   ],
   [
    "webụsaịtị",
    "website",
    "n"
   ],
   [
    "ụgbọ elu",
    "aeroplane",
    "n"
   ],
   [
    "mkpịsị akwụkwọ",
    "pen",
    "n"
   ],
   [
    "enyemeaka",
    "help, assistance",
    "n"
   ],
   [
    "chere",
    "wait",
    "v"
   ],
   [
    "ozugbo",
    "at once",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Plain command or polite request: choosing the register of an order",
   "summary": "Nọdụ ala. is a plain command, while Biko, bịa nọdụ ala. is a polite request.",
   "body": [
    "The course already teaches **Biko**, **Daalụ** and **Ndo** and the plain commands. This unit applies them to a whole exchange, where you decide how direct to be. Compare **Nọdụ ala.** (Sit down.), which is the verb alone, with **Biko, bịa nọdụ ala.** (Please come and sit down.), which opens with Biko.",
    "Requests for things work the same way: **Biko, nye m kọfị na achịcha.** (Please give me coffee and bread.) and **Biko nyefee m mkpịsị akwụkwọ ahụ.** (Please hand that pen to me.) both open with Biko. A written instruction for readers stays plain, as in **Gaa na webụsaịtị ụgbọ elu.** (Go to the airline website.).",
    "Thanks and apology belong to the polite register: **Daalụ, enwere m ike ịjụ gị ajụjụ ọzọ?** (Thank you, may I ask you another question?) joins thanks to a polite question, and **Ndo, ka emesịa.** (Sorry. See you later.) apologises and parts.",
    "When one task has two listeners, choose the wording for each sentence: Biko and Daalụ for an older stranger or a seller, a plain command for a reader or a child."
   ],
   "ex": [
    [
     "Nọdụ ala.",
     "Sit down. (plain command)"
    ],
    [
     "Biko, bịa nọdụ ala.",
     "Please come and sit down. (with Biko)"
    ],
    [
     "Biko, nye m kọfị na achịcha.",
     "Please give me coffee and bread. (with Biko)"
    ],
    [
     "Gaa na webụsaịtị ụgbọ elu.",
     "Go to the airline website. (plain written instruction)"
    ],
    [
     "Daalụ, enwere m ike ịjụ gị ajụjụ ọzọ?",
     "Thank you, may I ask you another question?"
    ],
    [
     "Ndo, ka emesịa.",
     "Sorry. See you later."
    ]
   ],
   "drills": [
    [
     "Give a plain command: Sit down.",
     [
      "Nọdụ ala."
     ]
    ],
    [
     "Ask politely, with Biko: Please come and sit down.",
     [
      "Biko, bịa nọdụ ala."
     ]
    ],
    [
     "Ask a seller politely for coffee and bread.",
     [
      "Biko, nye m kọfị na achịcha."
     ]
    ],
    [
     "Ask politely for the pen: Please hand that pen to me.",
     [
      "Biko nyefee m mkpịsị akwụkwọ ahụ."
     ]
    ],
    [
     "Thank someone and ask politely whether you may ask another question.",
     [
      "Daalụ, enwere m ike ịjụ gị ajụjụ ọzọ?"
     ]
    ],
    [
     "Apologise and part: Sorry. See you later.",
     [
      "Ndo, ka emesịa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At a small shop",
   "lines": [
    [
     "A",
     "Biko, nye m kọfị na achịcha.",
     "Please give me coffee and bread. (with Biko)"
    ],
    [
     "B",
     "Biko, bịa nọdụ ala.",
     "Please come and sit down. (with Biko)"
    ],
    [
     "A",
     "Daalụ, enwere m ike ịjụ gị ajụjụ ọzọ?",
     "Thank you, may I ask you another question?"
    ],
    [
     "B",
     "Ee.",
     "Yes."
    ],
    [
     "A",
     "Biko nyefee m mkpịsị akwụkwọ ahụ.",
     "Please hand that pen to me."
    ],
    [
     "B",
     "Ndo, ka emesịa.",
     "Sorry. See you later."
    ],
    [
     "A",
     "Daalụ!",
     "Thanks!"
    ]
   ],
   "qs": [
    {
     "q": "Which word does the customer use to order politely?",
     "a": [
      "Biko",
      "biko"
     ]
    },
    {
     "q": "What does the customer thank the seller for before asking a question?",
     "a": [
      "for the invitation to sit down",
      "daalụ"
     ]
    }
   ]
  },
  "text": {
   "title": "Three short notes: an instruction, a request and a thank-you",
   "kind": "Letter",
   "paras": [
    [
     "Nọdụ ala. Gaa na webụsaịtị ụgbọ elu.",
     "Sit down. (plain command) Go to the airline website. (plain written instruction)"
    ],
    [
     "Biko, bịa nọdụ ala. Biko, nye m kọfị na achịcha.",
     "Please come and sit down. (with Biko) Please give me coffee and bread. (with Biko)"
    ],
    [
     "Daalụ, enwere m ike ịjụ gị ajụjụ ọzọ? Ndo, ka emesịa.",
     "Thank you, may I ask you another question? Sorry. See you later."
    ]
   ],
   "qs": [
    {
     "q": "Which note has plain commands?",
     "a": [
      "the first",
      "the first note"
     ]
    },
    {
     "q": "Which word opens the polite requests in the second note?",
     "a": [
      "Biko"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences for a small shop. Ask politely for coffee and bread, invite someone to sit down, ask whether you may ask another question, and part politely.",
   "sub": "A good answer opens the requests with Biko, uses Daalụ and Ndo, and does not use bare commands to a stranger.",
   "use": [
    "ịjụ"
   ],
   "model": [
    "Biko, nye m kọfị na achịcha. Biko, bịa nọdụ ala. Daalụ, enwere m ike ịjụ gị ajụjụ ọzọ? Ndo, ka emesịa.",
    "It softens each request with Biko, thanks with Daalụ and parts with Ndo, ka emesịa."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a stall and speak to the seller, whom you do not know. Ask politely for coffee and bread.",
    "criteria": [
     "Opens the request with Biko",
     "Does not use a bare command"
    ],
    "model": [
     "Biko, nye m kọfị na achịcha.",
     "Please give me coffee and bread. (with Biko)"
    ],
    "evidence": [
     "Biko, nye m kọfị na achịcha.",
     "Please give me coffee and bread. (with Biko)"
    ]
   },
   {
    "prompt": "You write a short instruction for readers of a travel page. Tell them to go to the airline website.",
    "criteria": [
     "Uses a plain command",
     "Does not add Biko"
    ],
    "model": [
     "Gaa na webụsaịtị ụgbọ elu.",
     "Go to the airline website. (plain written instruction)"
    ],
    "evidence": [
     "Gaa na webụsaịtị ụgbọ elu.",
     "Go to the airline website. (plain written instruction)"
    ]
   },
   {
    "prompt": "Thank an older helper and ask politely whether you may ask another question, then tell a child plainly to sit down.",
    "criteria": [
     "Uses Daalụ and a polite question for the helper",
     "Uses a plain command for the child",
     "Switches register between the two sentences"
    ],
    "model": [
     "Daalụ, enwere m ike ịjụ gị ajụjụ ọzọ? Nọdụ ala.",
     "Thank you, may I ask you another question? Sit down. (plain command)"
    ],
    "evidence": [
     "Daalụ, enwere m ike ịjụ gị ajụjụ ọzọ? Nọdụ ala.",
     "Thank you, may I ask you another question? Sit down. (plain command)"
    ]
   }
  ]
 }
]);
