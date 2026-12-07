import { advBlock } from './_adv.js';

// Xhosa B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_XH_3 = advBlock('xh', 35, [
 {
  "level": "C1",
  "title": "Formal and informal register under pressure: switching between a friend and Mr Smith",
  "goal": "Choose between the plain request to a friend and the softened, titled request to a stranger or senior person, and switch between them within one task.",
  "can": [
   "Ask a friend directly with Ndingathetha nawe? or Ndingathetha noMike, nceda and a stranger with Uxolo! Ndingavula ifestile na?",
   "Soften a request with Nceda, Khawu- or Ndicela, and use a title as in noMnumzana Smith",
   "Switch register inside one phone call or one scene"
  ],
  "words": [
   [
    "ndingavula",
    "may I open",
    "v"
   ],
   [
    "mfazi",
    "woman",
    "n"
   ],
   [
    "ungubani",
    "who are you",
    "phrase"
   ],
   [
    "ukukubona",
    "to see you",
    "v"
   ],
   [
    "noMike",
    "with Mike",
    "phrase"
   ],
   [
    "noBill",
    "with Bill",
    "phrase"
   ],
   [
    "noMichael",
    "with Michael",
    "phrase"
   ],
   [
    "noMnumzana",
    "with Mr",
    "phrase"
   ],
   [
    "njalo",
    "continuing; still",
    "adv"
   ],
   [
    "ngelinye",
    "at another",
    "phrase"
   ],
   [
    "enye",
    "another; more",
    "adj"
   ],
   [
    "nawe",
    "with you",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Choosing the plain or the softened request",
   "summary": "A friend gets the plain Ndingathetha nawe? (May I speak with you?), a senior person gets a title and a softener: Ndingathetha noMnumzana Johnson, nceda?",
   "body": [
    "With someone you know, the course shows the plain forms: **Ndingathetha nawe?** (May I speak with you?) and **Ndingathetha noBill?** (May I speak to Bill?). The first name stands alone, without any softening word.",
    "A formal or distant request adds a title and a softener. The sentence **Molo. Ndingathetha noMnumzana Johnson, nceda?** (Hello. May I speak to Mr Johnson, please?) greets first, uses the title **Mnumzana** and ends with **nceda** (please). In **\"Ndingathetha noMnumzana Smith?\" \"Khawubambe njalo.\"** the answer is a polite request to hold the line.",
    "Strangers are approached with **Uxolo** (excuse me): **Uxolo! Ndingavula ifestile na?** (Excuse me! May I open the window?) and **Uxolo, ngubani ixesha?** (Excuse me, what time is it?). Requests to do something use **Nceda** or **Khawu-**: **Nceda uvale ifestile** and **Khawuvale ifestile** both mean 'Please close the window', and **Nceda, ndifuna ukukubona** (I'd like to see you, please) softens a want with **Nceda**.",
    "In a harder task you move between both. In **Molo. NguJoe Carlton lo. Ndingathetha noMichael?** the caller identifies himself and asks for a first-name person; with Mr Smith the same question gets the title. Pick the form from who you address, then keep it for the whole turn."
   ],
   "ex": [
    [
     "Ndingathetha nawe?",
     "May I speak with you?"
    ],
    [
     "Molo. Ndingathetha noMnumzana Johnson, nceda?",
     "Hello. May I speak to Mr Johnson, please?"
    ],
    [
     "Uxolo! Ndingavula ifestile na?",
     "Excuse me! May I open the window?"
    ],
    [
     "Nceda uvale ifestile.",
     "Please close the window."
    ],
    [
     "Nceda, ndifuna ukukubona.",
     "I'd like to see you, please."
    ],
    [
     "Molo. NguJoe Carlton lo. Ndingathetha noMichael?",
     "Hello. This is Joe Carlton. May I speak to Michael?"
    ]
   ],
   "drills": [
    [
     "Say to a friend: May I speak with you?",
     [
      "Ndingathetha nawe?"
     ]
    ],
    [
     "Say on the phone, politely, asking for Mr Johnson: Hello. May I speak to Mr Johnson, please?",
     [
      "Molo. Ndingathetha noMnumzana Johnson, nceda?"
     ]
    ],
    [
     "Say to a stranger: Excuse me! May I open the window?",
     [
      "Uxolo! Ndingavula ifestile na?"
     ]
    ],
    [
     "Say: Please close the window (using Nceda).",
     [
      "Nceda uvale ifestile."
     ]
    ],
    [
     "Say to a stranger: Excuse me, what time is it?",
     [
      "Uxolo, ngubani ixesha?"
     ]
    ],
    [
     "Say politely: I'd like to see you, please.",
     [
      "Nceda, ndifuna ukukubona."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A phone call to a friend and to Mr Smith",
   "lines": [
    [
     "A",
     "Molo. NguJoe Carlton lo. Ndingathetha noMichael?",
     "Hello. This is Joe Carlton. May I speak to Michael?"
    ],
    [
     "B",
     "\"Ndingathetha noMnumzana Smith?\" \"Khawubambe njalo.\"",
     "\"May I speak to Mr Smith?\" \"Will you hold the line?\""
    ],
    [
     "A",
     "Ndingathetha noBill?",
     "May I speak to Bill?"
    ],
    [
     "B",
     "Uxolo! Ndingavula ifestile na?",
     "Excuse me! May I open the window?"
    ],
    [
     "A",
     "Nceda unditsalele ngelinye ixesha.",
     "Please phone later."
    ],
    [
     "B",
     "Uxolo, ngubani ixesha?",
     "Excuse me, what time is it?"
    ]
   ],
   "qs": [
    {
     "q": "Which line asks for a person with a title?",
     "a": [
      "Ndingathetha noMnumzana Smith",
      "the one with Mnumzana"
     ]
    },
    {
     "q": "Which line is addressed to a stranger with Uxolo?",
     "a": [
      "Uxolo! Ndingavula ifestile na",
      "Excuse me, may I open the window"
     ]
    }
   ]
  },
  "text": {
   "title": "Who do you ask, and how?",
   "kind": "Article",
   "paras": [
    [
     "Ndingathetha nawe? Ndingathetha noBill?",
     "May I speak with you? May I speak to Bill?"
    ],
    [
     "Molo. Ndingathetha noMnumzana Johnson, nceda? \"Ndingathetha noMnumzana Smith?\" \"Khawubambe njalo.\"",
     "Hello. May I speak to Mr Johnson, please? \"May I speak to Mr Smith?\" \"Will you hold the line?\""
    ],
    [
     "Uxolo! Ndingavula ifestile na? Uxolo, ngubani ixesha?",
     "Excuse me! May I open the window? Excuse me, what time is it?"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph asks for a first-name person without a softener?",
     "a": [
      "the first"
     ]
    },
    {
     "q": "Which paragraph uses Uxolo?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short phone scene with two parts (120–150 words in all). First you phone a friend and ask to speak with him plainly. Then you phone a senior person with a title and ask politely, using a softener. Finish with a polite request to a stranger. Keep each register apart.",
   "sub": "A good answer uses the plain Ndingathetha form for the friend, Mnumzana plus nceda for the senior person, and Uxolo for the stranger.",
   "use": [
    "noMnumzana",
    "ndingavula"
   ],
   "model": [
    "1) Molo! NguJoe lo. Ndingathetha noBill? – Molo, Joe! NguBill lo. Unjani? – Ndiphilile, enkosi. Mamela, ndifuna ukubona umdlalo ngomso. Uyeza? – Ewe! Uqala nini umdlalo? – Uqala emva kwemini, kwaye umhlobo wam uJohn naye uza kuba lapho. Masidibane kwisitishi sebhasi. Ungalibali imali yokutya! – Kulungile, sobonana ngomso! 2) Molo. NguJoe Carlton lo. Ndingathetha noMnumzana Johnson, nceda? – Khawubambe njalo. – Molo, nguJohnson lo. Ndingakunceda ngantoni? – Molo, Mnumzana Johnson. Ndicela ukuthetha nawe malunga nomsebenzi, ukuba unexesha. Ndifunde ileta yakho izolo. Ndingeza kwiofisi yakho ngoLwesibini, nceda? – Uxolo, ndixakeke kakhulu ngoLwesibini. Ungeza ngoLwesithathu kusasa. – Enkosi kakhulu, Mnumzana. Ndiza kufika ngexesha. – Kulungile, sobonana ngoLwesithathu. 3) Uxolo! Kushushu kakhulu apha. Ndingavula ifestile na? – Ewe, ungayivula. – Enkosi kakhulu. Uxolo kwakhona! Ngoku kuyabanda kakhulu, kwaye umntwana wam uyagula. Nceda uvale ifestile. – Kulungile. – Enkosi ngoncedo lwakho. Ube nosuku oluhle!",
    "The model keeps the friend plain (Ndingathetha noBill?, Mamela), gives the senior person a title, nceda and Ndicela, and opens with Uxolo for the stranger. The people are invented."
   ]
  },
  "situations": [
   {
    "prompt": "You phone an old friend, Bill, at home and ask to speak to him. Keep it plain.",
    "criteria": [
     "Asks with Ndingathetha",
     "Names Bill without a title",
     "No softener added"
    ],
    "model": [
     "Ndingathetha noBill?",
     "May I speak to Bill?"
    ],
    "evidence": [
     "Ndingathetha noBill?",
     "May I speak to Bill?"
    ]
   },
   {
    "prompt": "You phone an office and ask for Mr Johnson, a senior person, politely.",
    "criteria": [
     "Greets with Molo",
     "Uses the title Mnumzana",
     "Ends with nceda"
    ],
    "model": [
     "Molo. Ndingathetha noMnumzana Johnson, nceda?",
     "Hello. May I speak to Mr Johnson, please?"
    ],
    "evidence": [
     "Molo. Ndingathetha noMnumzana Johnson, nceda?",
     "Hello. May I speak to Mr Johnson, please?"
    ]
   },
   {
    "prompt": "You are on a bus. First ask a stranger for the time, then ask the stranger if you may open the window.",
    "criteria": [
     "Opens each with Uxolo",
     "Uses Ndingavula for the window request",
     "Keeps both requests polite"
    ],
    "model": [
     "Uxolo! Ndingavula ifestile na?",
     "Excuse me! May I open the window?"
    ],
    "evidence": [
     "Uxolo, ngubani ixesha?",
     "Excuse me, what time is it?"
    ]
   },
   {
    "prompt": "You phone Mr Smith, but a friend, Mike, answers. Ask the friend plainly, then Mr Smith politely, in one call.",
    "criteria": [
     "Asks Mike with Ndingathetha noMike",
     "Uses Mnumzana for Mr Smith",
     "Switches register inside the task"
    ],
    "model": [
     "Ndingathetha noMike, nceda.",
     "May I speak to Mike, please?"
    ],
    "evidence": [
     "\"Ndingathetha noMnumzana Smith?\" \"Khawubambe njalo.\"",
     "\"May I speak to Mr Smith?\" \"Will you hold the line?\""
    ]
   }
  ]
 }
]);
