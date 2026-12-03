import { advBlock } from './_adv.js';

// Papiamento B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PAP_3 = advBlock('pap', 41, [
 {
  "level": "C1",
  "title": "Polite requests and bare commands: register in switching tasks",
  "goal": "Choose por fabor, a polite question or a bare command by listener, and switch between them within one task.",
  "can": [
   "I can make requests polite with por fabor, as in Para aki, por fabor.",
   "I can ask politely with Mi por haña bo number? and answer thanks with Di nada.",
   "I can tell a bare command such as Kita bo sapatu from a polite request and switch between them in one task."
  ],
  "words": [
   [
    "laba",
    "to wash",
    "v"
   ],
   [
    "number",
    "number",
    "n"
   ],
   [
    "telefòn",
    "telephone",
    "n"
   ],
   [
    "haña",
    "to get, to find",
    "v"
   ],
   [
    "otro",
    "other, another",
    "adj"
   ],
   [
    "nada",
    "nothing",
    "pron"
   ],
   [
    "kuidou",
    "care",
    "n"
   ],
   [
    "tene kuidou",
    "be careful",
    "phrase"
   ],
   [
    "bèk",
    "back",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Por fabor against the bare command",
   "summary": "Para aki, por fabor. (Stop here, please.) is polite; Kita bo sapatu. (Take off your shoes.) is a bare command.",
   "body": [
    "The course already taught **por fabor** as the word that makes a request polite. You meet it in **Mi ke un kòfi i pan, por fabor.** (I'd like a coffee and bread, please.) and **Para aki, por fabor.** (Stop here, please.). Here you apply it to a harder case, where you must decide for yourself whether the listener is a stranger or someone close.",
    "A bare command has no por fabor: **Kita bo sapatu.** (Take off your shoes.) and **Laba bo man promé ku bo kome.** (Wash your hands before you eat.). These are instructions given to someone you are looking after; with a stranger the same instruction would take por fabor.",
    "A question is another polite frame: **Mi por haña bo number?** (Can I have your number?) asks leave instead of giving an order. A thank-you is answered with **Di nada.** (You're welcome.).",
    "Switching in one task means choosing for each listener: **Laba bo man promé ku bo kome.** to a child, then **Mi ke un kòfi i pan, por fabor.** to the waiter."
   ],
   "ex": [
    [
     "Mi ke un kòfi i pan, por fabor.",
     "I'd like a coffee and bread, please."
    ],
    [
     "Para aki, por fabor.",
     "Stop here, please."
    ],
    [
     "Mi por haña bo number?",
     "Can I have your number?"
    ],
    [
     "Kita bo sapatu.",
     "Take off your shoes."
    ],
    [
     "Laba bo man promé ku bo kome.",
     "Wash your hands before you eat."
    ],
    [
     "Di nada.",
     "You're welcome."
    ]
   ],
   "drills": [
    [
     "Ask a waiter politely for coffee and bread.",
     [
      "Mi ke un kòfi i pan, por fabor."
     ]
    ],
    [
     "Ask a taxi driver politely to stop here.",
     [
      "Para aki, por fabor."
     ]
    ],
    [
     "Ask someone politely, as a question, for their number.",
     [
      "Mi por haña bo number?"
     ]
    ],
    [
     "Tell a child plainly, with no por fabor, to take off shoes.",
     [
      "Kita bo sapatu."
     ]
    ],
    [
     "Tell a child plainly to wash hands before eating.",
     [
      "Laba bo man promé ku bo kome."
     ]
    ],
    [
     "Answer someone who has thanked you.",
     [
      "Di nada."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In a taxi and at home",
   "lines": [
    [
     "A",
     "Para aki, por fabor.",
     "Stop here, please."
    ],
    [
     "B",
     "Masha danki.",
     "Thank you so much!"
    ],
    [
     "A",
     "Di nada.",
     "You're welcome."
    ],
    [
     "B",
     "Kita bo sapatu.",
     "Take off your shoes."
    ],
    [
     "A",
     "Laba bo man promé ku bo kome.",
     "Wash your hands before you eat."
    ],
    [
     "B",
     "Mi ke un kòfi i pan, por fabor.",
     "I'd like a coffee and bread, please."
    ]
   ],
   "qs": [
    {
     "q": "Which line politely asks the driver to stop?",
     "a": [
      "Para aki, por fabor",
      "the first line"
     ]
    },
    {
     "q": "Which lines are bare commands?",
     "a": [
      "Kita bo sapatu and Laba bo man",
      "lines four and five"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are in a taxi and want to stop; ask the driver, a stranger, politely.",
    "criteria": [
     "Uses por fabor",
     "Does not use a bare command"
    ],
    "model": [
     "Para aki, por fabor.",
     "Stop here, please."
    ],
    "evidence": [
     "Para aki, por fabor.",
     "Stop here, please."
    ]
   },
   {
    "prompt": "You want to ask a new acquaintance for her number, politely, as a question.",
    "criteria": [
     "Uses mi por haña",
     "Mentions bo number"
    ],
    "model": [
     "Mi por haña bo number?",
     "Can I have your number?"
    ],
    "evidence": [
     "Mi por haña bo number?",
     "Can I have your number?"
    ]
   },
   {
    "prompt": "At the table tell the child plainly to wash hands before eating, then ask the waiter politely for coffee and bread.",
    "criteria": [
     "Uses the bare command for the child",
     "Uses por fabor for the waiter",
     "Switches register within the task"
    ],
    "model": [
     "Laba bo man promé ku bo kome. Mi ke un kòfi i pan, por fabor.",
     "Wash your hands before you eat. I'd like a coffee and bread, please."
    ],
    "evidence": [
     "Mi ke un kòfi i pan, por fabor.",
     "I'd like a coffee and bread, please."
    ]
   }
  ]
 }
]);
