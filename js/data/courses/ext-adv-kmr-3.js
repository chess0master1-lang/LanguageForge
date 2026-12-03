import { advBlock } from './_adv.js';

// Kurdish (Kurmanji) B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KMR_3 = advBlock('kmr', 35, [
 {
  "level": "A2",
  "title": "Polite register: ji kerema xwe and Min bibore?",
  "goal": "Choose between a bare command and a softened request in everyday situations.",
  "can": [
   "Give a plain order with a bare imperative: Porê xwe bişo.",
   "Soften a request with ji kerema xwe: Ji kerema xwe porê min jê bike.",
   "Ask permission politely with dikarim and get attention with Min bibore?"
  ],
  "words": [
   [
    "bibore",
    "excuse, forgive (imperative)",
    "v"
   ],
   [
    "bişo",
    "wash, brush (imperative)",
    "v"
   ],
   [
    "biparêze",
    "protect (imperative)",
    "v"
   ],
   [
    "bide",
    "give (imperative)",
    "v"
   ],
   [
    "jê bike",
    "cut off (imperative)",
    "phrase"
   ],
   [
    "hişyar be",
    "be alert, wake up",
    "phrase"
   ],
   [
    "xew xweş",
    "have a good sleep",
    "phrase"
   ],
   [
    "pîroz be",
    "happy, blessed be",
    "phrase"
   ],
   [
    "belê",
    "yes",
    "particle"
   ],
   [
    "niha",
    "now",
    "adv"
   ],
   [
    "gav bi gav",
    "step by step",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Plain commands versus softened requests",
   "summary": "A bare imperative gives an order (Porê xwe bişo. Brush your hair.); ji kerema xwe makes it a request (Ji kerema xwe porê min jê bike. Please cut my hair.).",
   "body": [
    "A bare imperative is a plain order. **Porê xwe bişo.** means Brush your hair, and **Çavên xwe biparêze.** means Protect your eyes. Nothing in the sentence marks it as polite, so use it with people close to you.",
    "To ask a favour of someone you do not know well, put **ji kerema xwe** (please) in front: **Ji kerema xwe porê min jê bike.** Please cut my hair. The same verb as in the plain command appears, but the request is now softened.",
    "A question with **dikarim** (I can) asks permission instead of giving an order: **Ez dikarim menûyê bibînim?** Can I see the menu? **Ez dikarim bi Piotr re biaxivim?** Can I talk to Piotr?",
    "To get someone's attention or say excuse me, use **Min bibore?** Excuse me? The brief documents no politeness distinction in pronouns for Kurmanji, so politeness here comes from these words and from questions, not from a special pronoun."
   ],
   "ex": [
    [
     "Porê xwe bişo.",
     "Brush your hair."
    ],
    [
     "Çavên xwe biparêze.",
     "Protect your eyes."
    ],
    [
     "Ji kerema xwe porê min jê bike.",
     "Please cut my hair."
    ],
    [
     "Ez dikarim menûyê bibînim?",
     "Can I see the menu?"
    ],
    [
     "Ez dikarim bi Piotr re biaxivim?",
     "Can I talk to Piotr?"
    ],
    [
     "Min bibore?",
     "Excuse me?"
    ]
   ],
   "drills": [
    [
     "Say in Kurdish (Kurmanji): Please cut my hair.",
     [
      "Ji kerema xwe porê min jê bike."
     ]
    ],
    [
     "Say in Kurdish (Kurmanji) as a plain order: Brush your hair.",
     [
      "Porê xwe bişo."
     ]
    ],
    [
     "Say in Kurdish (Kurmanji) to get attention: Excuse me?",
     [
      "Min bibore?"
     ]
    ],
    [
     "Say in Kurdish (Kurmanji) as a permission question: Can I see the menu?",
     [
      "Ez dikarim menûyê bibînim?"
     ]
    ],
    [
     "Say in Kurdish (Kurmanji) as a plain order: Protect your eyes.",
     [
      "Çavên xwe biparêze."
     ]
    ],
    [
     "Say in Kurdish (Kurmanji) as a permission question: Can I talk to Piotr?",
     [
      "Ez dikarim bi Piotr re biaxivim?"
     ]
    ]
   ],
   "mistake": [
    "Ji kerema xwe porê xwe bişo.",
    "Porê xwe bişo.",
    "Use the bare imperative for a plain order to someone close; add ji kerema xwe only when you are asking a favour, as in Ji kerema xwe porê min jê bike."
   ]
  },
  "dialogue": {
   "title": "At the hairdresser",
   "lines": [
    [
     "A",
     "Silav.",
     "Hello."
    ],
    [
     "B",
     "Silav.",
     "Hello."
    ],
    [
     "A",
     "Min bibore?",
     "Excuse me?"
    ],
    [
     "B",
     "Belê.",
     "Yes."
    ],
    [
     "A",
     "Ji kerema xwe porê min jê bike.",
     "Please cut my hair."
    ],
    [
     "B",
     "Belê.",
     "Yes."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask for?",
     "a": [
      "A haircut",
      "To have their hair cut"
     ]
    },
    {
     "q": "Which phrase makes the request polite?",
     "a": [
      "Ji kerema xwe",
      "Please"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are in a shop or at a hairdresser and do not know the person serving you. Write a few lines in which you get their attention, ask permission to see something, and politely ask for a favour. Then add one plain order you would only give to a friend. Explain which words make each line polite or plain.",
   "sub": "Uses Min bibore?, a dikarim question and ji kerema xwe for the polite lines, and a bare imperative for the plain one.",
   "use": [
    "bibore",
    "bişo"
   ],
   "model": [
    "Min bibore? Ez dikarim menûyê bibînim? Ji kerema xwe porê min jê bike. Porê xwe bişo.",
    "Polite lines use Min bibore?, a dikarim question and ji kerema xwe; the last line is a bare imperative."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a hairdresser you have never visited. Ask the hairdresser politely to cut your hair.",
    "criteria": [
     "Uses ji kerema xwe",
     "Uses a request about your own hair (porê min)",
     "Does not use a bare order alone"
    ],
    "model": [
     "Ji kerema xwe porê min jê bike.",
     "Please cut my hair."
    ],
    "evidence": [
     "Ji kerema xwe porê min jê bike.",
     "Please cut my hair."
    ]
   },
   {
    "prompt": "You are in a cafe and want to look at the menu. Politely ask whether you may see it.",
    "criteria": [
     "Asks a question with dikarim",
     "Mentions the menu (menûyê)"
    ],
    "model": [
     "Ez dikarim menûyê bibînim?",
     "Can I see the menu?"
    ],
    "evidence": [
     "Ez dikarim menûyê bibînim?",
     "Can I see the menu?"
    ]
   },
   {
    "prompt": "You are with your younger sibling and want to tell them plainly to brush their hair. Give the plain order.",
    "criteria": [
     "Uses a bare imperative",
     "Does not add ji kerema xwe"
    ],
    "model": [
     "Porê xwe bişo.",
     "Brush your hair."
    ],
    "evidence": [
     "Porê xwe bişo.",
     "Brush your hair."
    ]
   }
  ]
 }
]);
