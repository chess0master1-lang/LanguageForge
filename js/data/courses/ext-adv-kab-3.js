import { advBlock } from './_adv.js';

// Kabyle B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KAB_3 = advBlock('kab', 32, [
 {
  "level": "C1",
  "title": "Register under pressure: polite requests versus bare commands",
  "goal": "Choose between a polite request marked with ttxil-m or di leɛnaya-nwen and a bare command, and switch between them in one task.",
  "can": [
   "I can make a request to a clerk polite with Atiki, ttxil-m and to a group with Di leɛnaya-nwen xedmem-t.",
   "I can recognise the bare commands Rju, Ɣiwel ugar! and Ɛiwed-as tikkelt-nnayeḍ as unsoftened.",
   "I can switch from a bare command to a polite request within one task."
  ],
  "words": [
   [
    "ḥṛes",
    "to shake",
    "v"
   ],
   [
    "kemmel",
    "to keep going",
    "v"
   ],
   [
    "asleɣmu",
    "practice",
    "n"
   ],
   [
    "ssizdget",
    "to clean up",
    "v"
   ],
   [
    "ɛiwed",
    "to repeat",
    "v"
   ],
   [
    "taxxamt",
    "room",
    "n"
   ],
   [
    "allen",
    "eyes",
    "n"
   ],
   [
    "ldimt",
    "open (to several women)",
    "v"
   ],
   [
    "akka",
    "like that",
    "adv"
   ],
   [
    "tikkelt-nnayeḍ",
    "another time",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Softened requests and bare commands under pressure",
   "summary": "Atiki, ttxil-m. (Ticket, please.) marks a polite request; Rju. (Wait.) is a bare command.",
   "body": [
    "The course already taught that a request becomes polite with a word for please: **ttxil-m** to one person and **di leɛnaya-nwen** to several. Example: **Atiki, ttxil-m.** (Ticket, please.) and **Di leɛnaya-nwen xedmem-t.** (Please do that.). Here you apply them where the situation is harder: a stranger, a clerk, a group.",
    "A bare command carries no such word. **Rju.** (Wait.), **Ɣiwel ugar!** (Faster!) and **Ɛiwed-as tikkelt-nnayeḍ.** (Do it again!) are plain imperatives, fine for someone close or for an emergency, but they give the listener no softening. The same is true of **Ssizdget taxxamt-nwen.** (Clean up your room.), which is an instruction to someone whose room it is.",
    "A question can soften as well. **Ad tesweḍ cwiṭ n lqahwa?** (Would you like some coffee?) offers where Zemreɣ ad fakkeɣ? (Can I finish?) asks leave, and neither is a command. A request to a stranger therefore takes ttxil-m, di leɛnaya-nwen or a question, not a bare imperative.",
    "Switching inside one task means choosing the frame for each listener. To a friend in the queue you may say **Ɣiwel ugar!**; to the clerk you then say **Atiki, ttxil-m.** The sentences themselves show the difference: one has a please-word, the other does not."
   ],
   "ex": [
    [
     "Atiki, ttxil-m.",
     "Ticket, please."
    ],
    [
     "Di leɛnaya-nwen xedmem-t.",
     "Please do that."
    ],
    [
     "Ad tesweḍ cwiṭ n lqahwa?",
     "Would you like some coffee?"
    ],
    [
     "Rju.",
     "Wait."
    ],
    [
     "Ɣiwel ugar!",
     "Faster!"
    ],
    [
     "Ɛiwed-as tikkelt-nnayeḍ.",
     "Do it again!"
    ]
   ],
   "drills": [
    [
     "Ask a clerk politely for a ticket (one person).",
     [
      "Atiki, ttxil-m."
     ]
    ],
    [
     "Ask a group politely to do that.",
     [
      "Di leɛnaya-nwen xedmem-t."
     ]
    ],
    [
     "Offer someone a little coffee as a polite question.",
     [
      "Ad tesweḍ cwiṭ n lqahwa?"
     ]
    ],
    [
     "Tell a friend plainly, with no please-word, to wait.",
     [
      "Rju."
     ]
    ],
    [
     "Tell a friend plainly to hurry.",
     [
      "Ɣiwel ugar!"
     ]
    ],
    [
     "Tell a close friend plainly to do it again.",
     [
      "Ɛiwed-as tikkelt-nnayeḍ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the queue",
   "lines": [
    [
     "A",
     "Ɣiwel ugar!",
     "Faster!"
    ],
    [
     "B",
     "Rju.",
     "Wait."
    ],
    [
     "A",
     "Atiki, ttxil-m.",
     "Ticket, please."
    ],
    [
     "B",
     "Ata wayen i d-tessutreḍ.",
     "Here's your order."
    ],
    [
     "A",
     "Di leɛnaya-nwen xedmem-t.",
     "Please do that."
    ],
    [
     "B",
     "Ɛiwed-as tikkelt-nnayeḍ.",
     "Do it again!"
    ]
   ],
   "qs": [
    {
     "q": "Which line asks the clerk politely for a ticket?",
     "a": [
      "Atiki, ttxil-m",
      "the third line"
     ]
    },
    {
     "q": "Which lines are bare commands?",
     "a": [
      "Ɣiwel ugar and Rju",
      "Ɣiwel ugar!, Rju."
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at the counter and ask the clerk, a stranger, politely for a ticket.",
    "criteria": [
     "Uses ttxil-m",
     "Names the ticket (atiki)"
    ],
    "model": [
     "Atiki, ttxil-m.",
     "Ticket, please."
    ],
    "evidence": [
     "Atiki, ttxil-m.",
     "Ticket, please."
    ]
   },
   {
    "prompt": "You ask a group of guests politely to do that.",
    "criteria": [
     "Uses di leɛnaya-nwen",
     "Uses the plural command xedmem-t"
    ],
    "model": [
     "Di leɛnaya-nwen xedmem-t.",
     "Please do that."
    ],
    "evidence": [
     "Di leɛnaya-nwen xedmem-t.",
     "Please do that."
    ]
   },
   {
    "prompt": "In the queue, tell your friend plainly to hurry, then ask the clerk politely for a ticket.",
    "criteria": [
     "Uses the bare command for the friend",
     "Uses ttxil-m for the clerk",
     "Switches register within the task"
    ],
    "model": [
     "Ɣiwel ugar! Atiki, ttxil-m.",
     "Faster! Ticket, please."
    ],
    "evidence": [
     "Atiki, ttxil-m.",
     "Ticket, please."
    ]
   }
  ]
 }
]);
