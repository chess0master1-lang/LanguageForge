import { advBlock } from './_adv.js';

// Bosnian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BOS_3 = advBlock('bos', 30, [
 {
  "level": "A2",
  "title": "Register in practice: ti for a friend, vi for a stranger",
  "goal": "Pick ti or vi forms for new situations: a phone offered to a friend, a mask requested of strangers.",
  "can": [
   "Offer something to a friend with a ti form such as Možeš koristiti ovaj telefon",
   "Ask strangers politely with Molim vas and the vi imperative",
   "Tell a friend you are glad with te"
  ],
  "words": [
   [
    "sretna",
    "happy (said by a woman)",
    "adj"
   ],
   [
    "slatka",
    "sweet",
    "adj"
   ],
   [
    "vidim",
    "I see",
    "v"
   ],
   [
    "priču",
    "story",
    "n"
   ],
   [
    "penija",
    "pennies",
    "n"
   ],
   [
    "šale",
    "jokes",
    "n"
   ],
   [
    "smiješne",
    "funny",
    "adj"
   ],
   [
    "ispričati",
    "to tell (a story)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Matching the form of you to the person",
   "summary": "With a friend you say Možeš koristiti ovaj telefon; with strangers you say Molim vas nosite masku.",
   "body": [
    "With a friend or someone close you use the ti forms: **Možeš koristiti ovaj telefon** (You can use this phone). The verb ending -š and the object **te** belong to this register: **Tako sam sretna što te vidim** (I'm so happy to see you again).",
    "The possessive follows the same choice: **Tvoje šale nisu smiješne** (Your jokes aren't funny) uses **tvoje**, the friendly your.",
    "With strangers or a group you switch to the polite forms **vas** and **vam**: **Molim vas nosite masku** (Please wear a mask), and **Neka djeca će vam za nekoliko penija ispričati priču** (For a few pennies some children will tell you the story).",
    "The choice depends on who listens, not on what you say: the same wish to help is Možeš koristiti ovaj telefon for a friend and a form with vas or vam for a stranger."
   ],
   "ex": [
    [
     "Možeš koristiti ovaj telefon.",
     "You can use this phone."
    ],
    [
     "Tako sam sretna što te vidim.",
     "I'm so happy to see you again."
    ],
    [
     "Tvoje šale nisu smiješne.",
     "Your jokes aren't funny."
    ],
    [
     "Neka djeca će vam za nekoliko penija ispričati priču.",
     "For a few pennies some children will tell you the story."
    ],
    [
     "Molim vas nosite masku.",
     "Please wear a mask."
    ]
   ],
   "drills": [
    [
     "Say to a friend: You can use this phone.",
     [
      "Možeš koristiti ovaj telefon."
     ]
    ],
    [
     "Say to a friend: I'm so happy to see you again.",
     [
      "Tako sam sretna što te vidim."
     ]
    ],
    [
     "Say to a friend: Your jokes aren't funny.",
     [
      "Tvoje šale nisu smiješne."
     ]
    ],
    [
     "Say to strangers: Please wear a mask.",
     [
      "Molim vas nosite masku."
     ]
    ],
    [
     "Say to a reader you address politely: For a few pennies some children will tell you the story.",
     [
      "Neka djeca će vam za nekoliko penija ispričati priču."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend, then strangers",
   "lines": [
    [
     "A",
     "Tako sam sretna što te vidim.",
     "I'm so happy to see you again."
    ],
    [
     "B",
     "Hvala.",
     "Thank you."
    ],
    [
     "A",
     "Možeš koristiti ovaj telefon.",
     "You can use this phone."
    ],
    [
     "B",
     "Hvala.",
     "Thank you."
    ],
    [
     "A",
     "Molim vas nosite masku.",
     "Please wear a mask."
    ],
    [
     "B",
     "Hvala.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Which line is said to a friend about a phone?",
     "a": [
      "Možeš koristiti ovaj telefon",
      "the phone line"
     ]
    },
    {
     "q": "Which line is said to strangers?",
     "a": [
      "Molim vas nosite masku",
      "the mask line"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note with two parts. First tell a friend that you are glad to see them and that they can use your phone. Then write a notice for strangers asking them politely to wear a mask. Use only the sentences and patterns of this unit and let each part show the right form of you.",
   "sub": "A good answer uses te and možeš for the friend, and molim vas with the polite command for the strangers.",
   "use": [
    "sretna",
    "vidim"
   ],
   "model": [
    "Tako sam sretna što te vidim. Možeš koristiti ovaj telefon. Molim vas nosite masku.",
    "The model uses ti forms for the friend and a vas form for the strangers."
   ]
  },
  "situations": [
   {
    "prompt": "A friend needs to make a call. Offer your phone using the friendly form of you.",
    "criteria": [
     "Uses the ti form možeš",
     "Does not use vas or vam"
    ],
    "model": [
     "Možeš koristiti ovaj telefon.",
     "You can use this phone."
    ],
    "evidence": [
     "Možeš koristiti ovaj telefon.",
     "You can use this phone."
    ]
   },
   {
    "prompt": "You meet a close friend after a long time. Say you are happy to see them.",
    "criteria": [
     "Uses te as the friendly object form",
     "Does not use vas"
    ],
    "model": [
     "Tako sam sretna što te vidim.",
     "I'm so happy to see you again."
    ],
    "evidence": [
     "Tako sam sretna što te vidim.",
     "I'm so happy to see you again."
    ]
   },
   {
    "prompt": "You work at an entrance and ask a group of strangers to wear masks. Use the polite form.",
    "criteria": [
     "Uses Molim vas",
     "Uses the polite command nosite"
    ],
    "model": [
     "Molim vas nosite masku.",
     "Please wear a mask."
    ],
    "evidence": [
     "Molim vas nosite masku.",
     "Please wear a mask."
    ]
   }
  ]
 }
]);
