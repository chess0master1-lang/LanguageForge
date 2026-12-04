import { advBlock } from './_adv.js';

// Spanish B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ES_3 = advBlock('es', 44, [
 {
  "level": "C2",
  "title": "Formal and informal register under pressure: tú and usted",
  "goal": "Keep one register through a whole demanding exchange, and switch cleanly between tú and usted when the audience changes.",
  "can": [
   "Make a polite request with the conditional and usted: ¿Sería usted tan amable de abrirme la puerta?",
   "Write a formal formula with le and a subjunctive reply request: Agradecería que me respondiera tan pronto como le sea posible",
   "Repair a register slip by changing every marker at once: te debo to le debo"
  ],
  "words": [
   [
    "disculpe",
    "excuse me (formal command)",
    "phrase"
   ],
   [
    "permítame",
    "allow me (formal)",
    "phrase"
   ],
   [
    "agradecería",
    "I would appreciate",
    "v"
   ],
   [
    "quisiera",
    "I would like",
    "v"
   ],
   [
    "querría",
    "I would like, would want",
    "v"
   ],
   [
    "sería",
    "would be",
    "v"
   ],
   [
    "amable",
    "kind",
    "adj"
   ],
   [
    "molesta",
    "bothers",
    "v"
   ],
   [
    "explicación",
    "explanation",
    "n"
   ],
   [
    "disculpa",
    "apology",
    "n"
   ],
   [
    "abogado",
    "lawyer",
    "n"
   ],
   [
    "información",
    "information",
    "n"
   ],
   [
    "respondiera",
    "you would answer (subjunctive)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Switching register: tú and usted under pressure",
   "summary": "The same request changes in every marker when the person changes: ¿Serías tan amable de abrirme la puerta? to a friend, ¿Sería usted tan amable de abrirme la puerta? to an official.",
   "body": [
    "The course already taught tú and usted. At mastery level the skill is to change **every** marker together. Compare **¿Qué quieres desayunar?** (tú, friend) with **¿Qué quiere usted desayunar?** (usted, formal): the verb ending changes from -es to -e, and the pronoun **usted** may be added.",
    "Politeness is added on top of the person. The conditional softens a request, and it shows the person too. The same sentence appears in both registers: **¿Serías tan amable de abrirme la puerta?** (tú, informal) and **¿Sería usted tan amable de abrirme la puerta?** (usted, formal). Likewise **¿Querrías hablar con un abogado?** (tú) and **¿Querría hablar con un abogado?** (usted).",
    "Object pronouns switch with the person: **Te debo una gran disculpa.** is to a friend (te), **Le debo una gran disculpa.** is to a person addressed as usted (le). Imperatives switch too: **Espera un minuto.** (tú) and **Espere usted un minuto.** (usted).",
    "Formal written formulas use the conditional of a verb of thanks and the le form: **Agradecería que me respondiera tan pronto como le sea posible.** (formal: me, le and the subjunctive respondiera). The informal version of the same stance shows tú forms: **Agradecería cualquier información que puedas enviarnos.** (informal: puedas is the tú form).",
    "A register slip is repaired by redoing the whole phrase, not one word. If you start with te debo to an official, restart with le debo and usted-forms; do not mix a tú ending such as -ías with usted."
   ],
   "ex": [
    [
     "¿Serías tan amable de abrirme la puerta?",
     "Would you be so kind as to open the door for me? (tú, informal)"
    ],
    [
     "¿Sería usted tan amable de abrirme la puerta?",
     "Would you be so kind as to open the door for me? (usted, formal)"
    ],
    [
     "¿Querría hablar con un abogado?",
     "Would you like to talk to a lawyer? (usted, formal)"
    ],
    [
     "Te debo una gran disculpa.",
     "I owe you a big apology. (tú, informal)"
    ],
    [
     "Le debo una gran disculpa.",
     "I owe you a big apology. (usted, formal)"
    ],
    [
     "Agradecería que me respondiera tan pronto como le sea posible.",
     "I would appreciate a reply as soon as possible. (formal written request with le)"
    ]
   ],
   "drills": [
    [
     "Say in Spanish, politely to a stranger at a counter (usted): Would you be so kind as to open the door for me?",
     [
      "¿Sería usted tan amable de abrirme la puerta?"
     ]
    ],
    [
     "Say in Spanish, to a close friend (tú): Would you be so kind as to open the door for me?",
     [
      "¿Serías tan amable de abrirme la puerta?"
     ]
    ],
    [
     "Say in Spanish, to a friend (tú): I owe you a big apology.",
     [
      "Te debo una gran disculpa."
     ]
    ],
    [
     "Say in Spanish, to an official you address as usted: I owe you a big apology.",
     [
      "Le debo una gran disculpa."
     ]
    ],
    [
     "Say in Spanish, to an official you address as usted: Would you like to talk to a lawyer?",
     [
      "¿Querría hablar con un abogado?"
     ]
    ],
    [
     "Say in Spanish, to a friend (tú): Wait a minute.",
     [
      "Espera un minuto."
     ]
    ],
    [
     "Say in Spanish, to a stranger (usted): Wait a minute.",
     [
      "Espere usted un minuto."
     ]
    ]
   ],
   "mistake": [
    "¿Serías usted tan amable de abrirme la puerta?",
    "¿Sería usted tan amable de abrirme la puerta?",
    "Serías is the tú form; with usted the verb must be sería. Mixing a tú ending with usted is a register slip, so change the verb together with the pronoun."
   ]
  },
  "dialogue": {
   "title": "A formal complaint at the office",
   "lines": [
    [
     "A",
     "Quisiera discutir algo con usted.",
     "I would like to discuss something with you. (formal)"
    ],
    [
     "B",
     "Espere usted un minuto.",
     "Wait a minute. (formal)"
    ],
    [
     "A",
     "Agradecería que me respondiera tan pronto como le sea posible.",
     "I would appreciate a reply as soon as possible. (formal)"
    ],
    [
     "B",
     "Le debo una gran disculpa.",
     "I owe you a big apology. (formal)"
    ],
    [
     "A",
     "No quiero una disculpa. Quiero una explicación.",
     "I don't want an apology. I want an explanation."
    ],
    [
     "B",
     "Estoy de acuerdo con usted.",
     "I agree with you. (formal)"
    ],
    [
     "A",
     "¿Me entiende usted?",
     "Do you understand me? (formal)"
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does A use to address the official?",
     "a": [
      "usted",
      "you formal"
     ]
    },
    {
     "q": "What does A ask for instead of an apology?",
     "a": [
      "an explanation",
      "explanation"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal letter of complaint to a company manager you do not know. Ask politely, using the conditional and the formal pronoun le, for a reply as soon as possible.",
    "criteria": [
     "Uses the conditional Agradecería",
     "Uses the formal le and a subjunctive respondiera, not te or puedas",
     "Contains no tú forms"
    ],
    "model": [
     "Agradecería que me respondiera tan pronto como le sea posible.",
     "I would appreciate a reply as soon as possible."
    ],
    "evidence": [
     "Agradecería que me respondiera tan pronto como le sea posible.",
     "I would appreciate a reply as soon as possible. (formal)"
    ]
   },
   {
    "prompt": "In a negotiation with a senior official you address as usted, open by saying politely that you would like to discuss something with them.",
    "criteria": [
     "Uses the polite quisiera instead of a bare quiero",
     "Uses usted after con",
     "Contains no tú forms"
    ],
    "model": [
     "Quisiera discutir algo con usted.",
     "I would like to discuss something with you. (formal)"
    ],
    "evidence": [
     "Quisiera discutir una cosa con usted.",
     "I'd like to discuss something with you. (formal)"
    ]
   },
   {
    "prompt": "At a counter you ask the clerk, whom you address as usted, to open the door for you. Then you turn to your friend, whom you address as tú and have kept waiting, and say you owe them a big apology. Use the right register for each person.",
    "criteria": [
     "Uses sería with usted for the clerk, not serías",
     "Uses te debo for the friend, not le debo",
     "Keeps each register consistent within its own sentence"
    ],
    "model": [
     "¿Sería usted tan amable de abrirme la puerta? Te debo una gran disculpa.",
     "Would you be so kind as to open the door for me? I owe you a big apology."
    ],
    "evidence": [
     "Te debo una gran disculpa.",
     "I owe you a big apology. (informal)"
    ]
   }
  ]
 }
]);
