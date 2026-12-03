import { advBlock } from './_adv.js';

// Luganda B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LG_3 = advBlock('lg', 36, [
 {
  "level": "C1",
  "title": "Polite requests and bare commands: register under pressure",
  "goal": "Choose a request softened with mwattu, bambi or osobola over a bare command, and switch between them within one task.",
  "can": [
   "I can soften a request with Mwattu ggalawo oluggi! and Bambi mbuulira erinnya lyo.",
   "I can greet a person of rank with Gyebale ko Ssebo!",
   "I can recognise the bare commands Genda eri., Genda mpola mpola. and Mpuliriza ko! and switch from one register to the other."
  ],
  "words": [
   [
    "mwattu",
    "please (polite request)",
    "particle"
   ],
   [
    "bambi",
    "please; sorry",
    "particle"
   ],
   [
    "ggalawo",
    "to close",
    "v"
   ],
   [
    "oluggi",
    "door",
    "n"
   ],
   [
    "ssebo",
    "sir",
    "n"
   ],
   [
    "okumpumuzamu",
    "to give me a break",
    "v"
   ],
   [
    "mpola",
    "slowly",
    "adv"
   ],
   [
    "eri",
    "away, there",
    "adv"
   ],
   [
    "mbuulira",
    "tell me",
    "v"
   ],
   [
    "mpuliriza",
    "listen to me",
    "v"
   ],
   [
    "gyebale",
    "hello (greeting)",
    "phrase"
   ],
   [
    "buli",
    "every",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Please-words against bare commands",
   "summary": "Mwattu ggalawo oluggi! (Please close the door!) is softened; Genda eri. (Go away.) is a bare command.",
   "body": [
    "The course already taught that a question such as **Osobola okunyamba?** (Can you help me?) is softer than a bare command. Here you apply that contrast to new sentences. A request is softened by a please-word: **Mwattu ggalawo oluggi!** (Please close the door!) and **Bambi mbuulira erinnya lyo.** (Please tell me your name.).",
    "A request can also be a question with **bambi**: **Osobola okumpumuzamu bambi?** (Can you give me a break?). A person of rank is greeted with **Gyebale ko Ssebo!** (Hello sir!), where ssebo is the respectful word for sir.",
    "Bare commands have no softener and are for those who are close, or for a sharp moment: **Genda eri.** (Go away.), **Genda mpola mpola.** (Slow down.) and **Mpuliriza ko!** (Listen to me!). To a stranger or an elder use the please-word or the question form instead.",
    "Switching within one task means choosing for each listener: **Mpuliriza ko!** to a friend who is not listening, then **Mwattu ggalawo oluggi!** to the visitor at the door."
   ],
   "ex": [
    [
     "Mwattu ggalawo oluggi!",
     "Please close the door!"
    ],
    [
     "Bambi mbuulira erinnya lyo.",
     "Please tell me your name."
    ],
    [
     "Osobola okumpumuzamu bambi?",
     "Can you give me a break?"
    ],
    [
     "Gyebale ko Ssebo!",
     "Hello sir!"
    ],
    [
     "Genda mpola mpola.",
     "Slow down."
    ],
    [
     "Mpuliriza ko!",
     "Listen to me!"
    ]
   ],
   "drills": [
    [
     "Ask a visitor politely to close the door.",
     [
      "Mwattu ggalawo oluggi!"
     ]
    ],
    [
     "Politely ask a stranger to tell you their name.",
     [
      "Bambi mbuulira erinnya lyo."
     ]
    ],
    [
     "Ask politely, as a question, for a break.",
     [
      "Osobola okumpumuzamu bambi?"
     ]
    ],
    [
     "Greet a man of rank respectfully.",
     [
      "Gyebale ko Ssebo!"
     ]
    ],
    [
     "Tell a friend bluntly to slow down.",
     [
      "Genda mpola mpola."
     ]
    ],
    [
     "Tell a friend bluntly to listen to you.",
     [
      "Mpuliriza ko!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A visitor at the door",
   "lines": [
    [
     "A",
     "Gyebale ko Ssebo!",
     "Hello sir!"
    ],
    [
     "B",
     "Bambi mbuulira erinnya lyo.",
     "Please tell me your name."
    ],
    [
     "A",
     "Mwattu ggalawo oluggi!",
     "Please close the door!"
    ],
    [
     "B",
     "Mpuliriza ko!",
     "Listen to me!"
    ],
    [
     "A",
     "Genda mpola mpola.",
     "Slow down."
    ],
    [
     "B",
     "Genda eri.",
     "Go away."
    ]
   ],
   "qs": [
    {
     "q": "Which line greets the visitor respectfully?",
     "a": [
      "Gyebale ko Ssebo",
      "the first line"
     ]
    },
    {
     "q": "Which lines are bare commands?",
     "a": [
      "Mpuliriza ko, Genda mpola mpola and Genda eri",
      "the last three lines"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A stranger has come in and you want the door shut; ask politely.",
    "criteria": [
     "Uses mwattu",
     "Does not use a bare command"
    ],
    "model": [
     "Mwattu ggalawo oluggi!",
     "Please close the door!"
    ],
    "evidence": [
     "Mwattu ggalawo oluggi!",
     "Please close the door!"
    ]
   },
   {
    "prompt": "You meet an unfamiliar man of rank on the road; greet him respectfully.",
    "criteria": [
     "Uses gyebale ko",
     "Uses ssebo"
    ],
    "model": [
     "Gyebale ko Ssebo!",
     "Hello sir!"
    ],
    "evidence": [
     "Gyebale ko Ssebo!",
     "Hello sir!"
    ]
   },
   {
    "prompt": "Greet the man of rank respectfully, then tell your friend bluntly to listen to you.",
    "criteria": [
     "Uses Ssebo for the man",
     "Uses the bare command for the friend",
     "Switches register within the task"
    ],
    "model": [
     "Gyebale ko Ssebo! Mpuliriza ko!",
     "Hello sir! Listen to me!"
    ],
    "evidence": [
     "Gyebale ko Ssebo!",
     "Hello sir!"
    ]
   }
  ]
 }
]);
