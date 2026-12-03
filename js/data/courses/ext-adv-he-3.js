import { advBlock } from './_adv.js';

// Hebrew (Modern) B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HE_3 = advBlock('he', 42, [
 {
  "level": "A2",
  "title": "Polite register: נא, אתה יכול and the bare imperative",
  "goal": "Choose between a bare command, a question about ability and a polite נא request.",
  "can": [
   "Give a plain order to a friend: שלח לי את זה.",
   "Ask politely with a question: אתה יכול להביא את זה?",
   "Make a polite written-style request with נא + infinitive: נא לשבת בין תום למרי."
  ],
  "words": [
   [
    "לשבת",
    "to sit",
    "v",
    "lashevet"
   ],
   [
    "שלח",
    "send (imperative)",
    "v",
    "shalákh"
   ],
   [
    "שכח",
    "forget (imperative)",
    "v",
    "shakhákh"
   ],
   [
    "כבד",
    "respect (imperative)",
    "v",
    "kabed"
   ],
   [
    "להביא",
    "to bring, fetch",
    "v",
    "lehavi"
   ],
   [
    "תני",
    "give (to a woman)",
    "v",
    "tni"
   ],
   [
    "תגידי",
    "tell (to a woman)",
    "v",
    "tagídi"
   ],
   [
    "עצה",
    "advice",
    "n",
    "etsá"
   ],
   [
    "בטח",
    "of course",
    "adv",
    "bétakh"
   ]
  ],
  "grammar": {
   "title": "Plain orders, polite questions and נא",
   "summary": "A bare imperative gives an order (שלח לי את זה. Send it to me.); a question with יכול or נא + infinitive is a more polite way to ask (נא לשבת בין תום למרי. Please sit between Tom and Mary.).",
   "body": [
    "A bare imperative is a plain order: **שלח לי את זה.** means Send it to me, and **שכח את תום.** means Forget Tom. Nothing in the sentence softens it, so use it with people close to you.",
    "To ask politely, you can turn the request into a question about ability: **אתה יכול להביא את זה?** Can you go get it? Here אתה is the masculine form for one man.",
    "**נא** followed by an infinitive gives a polite request: **נא לשבת בין תום למרי.** Please sit between Tom and Mary. The verb stays in the infinitive (לשבת), not in the imperative.",
    "Hebrew has no politeness distinction in pronouns, according to the brief's documented features, so politeness comes from these structures and not from a special polite pronoun. A woman is addressed with feminine forms such as **תני לי לתת לך עצה.** Let me give you a piece of advice."
   ],
   "ex": [
    [
     "שלח לי את זה.",
     "shlakh li et ze. — Send it to me."
    ],
    [
     "שכח את תום.",
     "shkakh et tom. — Forget Tom."
    ],
    [
     "אתה יכול להביא את זה?",
     "ata yakhol lehavi et ze? — Can you go get it?"
    ],
    [
     "נא לשבת בין תום למרי.",
     "na lashevet beyn tom le-miri. — Please sit between Tom and Mary."
    ],
    [
     "תני לי לתת לך עצה.",
     "tni li latet lakh etsa. — Let me give you a piece of advice."
    ],
    [
     "כבד את עצמך.",
     "kabed et atsmekha. — Respect yourself."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: Please sit between Tom and Mary.",
     [
      "נא לשבת בין תום למרי."
     ]
    ],
    [
     "Say in Hebrew as a plain order to a man: Send it to me.",
     [
      "שלח לי את זה."
     ]
    ],
    [
     "Say in Hebrew as a polite question to a man: Can you go get it?",
     [
      "אתה יכול להביא את זה?"
     ]
    ],
    [
     "Say in Hebrew as a plain order: Forget Tom.",
     [
      "שכח את תום."
     ]
    ],
    [
     "Say in Hebrew as a plain order: Respect yourself.",
     [
      "כבד את עצמך."
     ]
    ]
   ],
   "mistake": [
    "נא שלח לי את זה.",
    "שלח לי את זה.",
    "Use נא with an infinitive, as in נא לשבת בין תום למרי; for a bare order use the imperative שלח, without נא."
   ]
  },
  "dialogue": {
   "title": "Asking for things",
   "lines": [
    [
     "A",
     "נא לשבת בין תום למרי.",
     "na lashevet beyn tom le-miri. — Please sit between Tom and Mary."
    ],
    [
     "B",
     "בטח!",
     "betakh! — Of course!"
    ],
    [
     "A",
     "אתה יכול להביא את זה?",
     "ata yakhol lehavi et ze? — Can you go get it?"
    ],
    [
     "B",
     "זה יעשה השבוע.",
     "ze ye'ase hashavua. — That will be done this week."
    ],
    [
     "A",
     "שלח לי את זה.",
     "shlakh li et ze. — Send it to me."
    ],
    [
     "B",
     "בטח!",
     "betakh! — Of course!"
    ]
   ],
   "qs": [
    {
     "q": "Which line is a polite request starting with נא?",
     "a": [
      "Please sit between Tom and Mary",
      "The first line"
     ]
    },
    {
     "q": "What does A ask B to send?",
     "a": [
      "It",
      "This"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Imagine you are hosting guests and also working with a colleague. Write a few lines in which you politely ask the guests to sit, ask a man whether he can fetch something, and then plainly tell a friend to send something. Say which line is polite and which is a plain order, and why.",
   "sub": "Uses נא + infinitive and אתה יכול for the polite lines, and a bare imperative such as שלח for the plain order.",
   "use": [
    "שלח",
    "להביא"
   ],
   "model": [
    "נא לשבת בין תום למרי. אתה יכול להביא את זה? בטח! שלח לי את זה. שכח את תום. כבד את עצמך.",
    "The first two lines are polite (נא + infinitive, a question with יכול); the last lines are plain imperatives."
   ]
  },
  "situations": [
   {
    "prompt": "You are hosting a group of guests you do not know well. Politely ask them to sit between Tom and Mary.",
    "criteria": [
     "Uses the polite word נא",
     "Uses the infinitive לשבת",
     "Does not use a bare imperative"
    ],
    "model": [
     "נא לשבת בין תום למרי.",
     "na lashevet beyn tom le-miri. — Please sit between Tom and Mary."
    ],
    "evidence": [
     "נא לשבת בין תום למרי.",
     "na lashevet beyn tom le-miri. — Please sit between Tom and Mary."
    ]
   },
   {
    "prompt": "You are asking a man at work, whom you do not know well, to fetch something. Ask him politely.",
    "criteria": [
     "Asks a question with יכול",
     "Addresses a man with אתה"
    ],
    "model": [
     "אתה יכול להביא את זה?",
     "ata yakhol lehavi et ze? — Can you go get it?"
    ],
    "evidence": [
     "אתה יכול להביא את זה?",
     "ata yakhol lehavi et ze? — Can you go get it?"
    ]
   },
   {
    "prompt": "You are writing to a close friend and want him to send you something. Give the plain order.",
    "criteria": [
     "Uses a bare imperative",
     "Does not add the polite word נא"
    ],
    "model": [
     "שלח לי את זה.",
     "shlakh li et ze. — Send it to me."
    ],
    "evidence": [
     "שלח לי את זה.",
     "shlakh li et ze. — Send it to me."
    ]
   }
  ]
 }
]);
