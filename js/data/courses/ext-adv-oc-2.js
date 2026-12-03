import { advBlock } from './_adv.js';

// Occitan B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_OC_2 = advBlock('oc', 33, [
 {
  "level": "C1",
  "title": "Polite vos and informal tu: register under pressure",
  "goal": "Keep vos with strangers and officials and tu with friends across requests, offers and apologies, and switch between them within one task.",
  "can": [
   "I can ask an official politely with se vos plai and vos, and a friend with se te plai and te.",
   "I can offer and ask with the polite Volètz … ? and Avètz … ? and with the informal Pòdes … ?.",
   "I can switch from vos to tu inside one task."
  ],
  "words": [
   [
    "passapòrt",
    "passport",
    "n"
   ],
   [
    "tiquet",
    "ticket",
    "n"
   ],
   [
    "desolat",
    "sorry, regretful",
    "adj"
   ],
   [
    "massatge",
    "massage",
    "n"
   ],
   [
    "mapa",
    "map",
    "n"
   ],
   [
    "mètro",
    "subway",
    "n"
   ],
   [
    "pastís",
    "cake",
    "n"
   ],
   [
    "pagar",
    "to pay",
    "v"
   ],
   [
    "daissar",
    "to let, to allow",
    "v"
   ],
   [
    "dintrar",
    "to enter",
    "v"
   ],
   [
    "traduire",
    "to translate",
    "v"
   ],
   [
    "pauc",
    "a little",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Vos and tu in harder situations",
   "summary": "Passapòrt, se vos plai. (Passport, please.) is polite; Daissa-me pagar se te plai. (Please let me pay.) is the informal version.",
   "body": [
    "The course already taught that **vos** with verb forms such as **avètz** and **volètz** address a stranger or an official politely, while **te**, **pòdes** and **siás** address a friend. Here the same contrast meets new sentences: **Passapòrt, se vos plai.** (Passport, please.) is a request to a stranger, and **Daissa-me pagar se te plai.** (Please let me pay.) is the informal request to a friend.",
    "Polite questions use the vos verb: **Avètz una mapa del mètro ?** (Do you have a subway map?), **Volètz un pauc de pastís ?** (Won't you have some cake?), **Volètz un massatge ?** (Do you want a massage?). The informal question to a friend uses the tu verb: **Pòdes traduire ?** (Can you translate?), **Pòdes esperar fins deman ?** (Can you wait until tomorrow?).",
    "Apologies and refusals to a stranger keep vos as well: **Sèm desolat de vos poder pas ajudar.** (We are sorry we can't help you.) and **Vos pòdi pas daissar dintrar sens tiquet.** (I can't let you in without a ticket.). To a friend the object pronoun becomes te: **Te pòdi ajudar d'un cèrt biais ?** (Can I help you in some way?).",
    "Switching in one task means choosing for each listener: se vos plai to the official, se te plai to the friend beside you. The sentences show the difference through vos/volètz/avètz versus te/pòdes."
   ],
   "ex": [
    [
     "Passapòrt, se vos plai.",
     "Passport, please."
    ],
    [
     "Daissa-me pagar se te plai.",
     "Please let me pay."
    ],
    [
     "Avètz una mapa del mètro ?",
     "Do you have a subway map?"
    ],
    [
     "Pòdes traduire ?",
     "Can you translate?"
    ],
    [
     "Sèm desolat de vos poder pas ajudar.",
     "We are sorry we can't help you."
    ],
    [
     "Te pòdi ajudar d'un cèrt biais ?",
     "Can I help you in some way?"
    ]
   ],
   "drills": [
    [
     "Ask an official for the passport, politely.",
     [
      "Passapòrt, se vos plai."
     ]
    ],
    [
     "Ask a friend, informally, to let you pay.",
     [
      "Daissa-me pagar se te plai."
     ]
    ],
    [
     "Ask a stranger politely whether they have a subway map.",
     [
      "Avètz una mapa del mètro ?"
     ]
    ],
    [
     "Ask a friend informally whether they can translate.",
     [
      "Pòdes traduire ?"
     ]
    ],
    [
     "Tell a stranger politely that you cannot let them in without a ticket.",
     [
      "Vos pòdi pas daissar dintrar sens tiquet."
     ]
    ],
    [
     "Offer a guest cake with the polite verb.",
     [
      "Volètz un pauc de pastís ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the border and with a friend",
   "lines": [
    [
     "A",
     "Passapòrt, se vos plai.",
     "Passport, please."
    ],
    [
     "B",
     "Avètz una mapa del mètro ?",
     "Do you have a subway map?"
    ],
    [
     "A",
     "Sèm desolat de vos poder pas ajudar.",
     "We are sorry we can't help you."
    ],
    [
     "B",
     "Pòdes traduire ?",
     "Can you translate?"
    ],
    [
     "A",
     "Daissa-me pagar se te plai.",
     "Please let me pay."
    ],
    [
     "B",
     "Volètz un pauc de pastís ?",
     "Won't you have some cake?"
    ]
   ],
   "qs": [
    {
     "q": "Which line is the polite request for a passport?",
     "a": [
      "Passapòrt, se vos plai",
      "the first line"
     ]
    },
    {
     "q": "Which line asks a friend informally to let you pay?",
     "a": [
      "Daissa-me pagar se te plai",
      "the fifth line"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "At the border an official, a stranger, asks for your passport and you hand it over; ask the official politely for a subway map.",
    "criteria": [
     "Uses the polite vos verb avètz",
     "Does not use tu forms"
    ],
    "model": [
     "Avètz una mapa del mètro ?",
     "Do you have a subway map?"
    ],
    "evidence": [
     "Avètz una mapa del mètro ?",
     "Do you have a subway map?"
    ]
   },
   {
    "prompt": "You are with a close friend and want to ask whether they can translate for you, informally.",
    "criteria": [
     "Uses the informal tu verb pòdes",
     "Does not use vos or volètz"
    ],
    "model": [
     "Pòdes traduire ?",
     "Can you translate?"
    ],
    "evidence": [
     "Pòdes traduire ?",
     "Can you translate?"
    ]
   },
   {
    "prompt": "At the station you ask a stranger politely for a passport check, then tell your friend informally to let you pay.",
    "criteria": [
     "Uses se vos plai for the stranger",
     "Uses se te plai for the friend",
     "Switches register within the task"
    ],
    "model": [
     "Passapòrt, se vos plai. Daissa-me pagar se te plai.",
     "Passport, please. Please let me pay."
    ],
    "evidence": [
     "Passapòrt, se vos plai.",
     "Passport, please."
    ]
   }
  ]
 }
]);
