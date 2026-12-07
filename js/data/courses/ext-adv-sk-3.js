import { advBlock } from './_adv.js';

// Slovak B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SK_3 = advBlock('sk', 41, [
 {
  "level": "C1",
  "title": "Formal and informal register: ty and vy in advice, offers and commands",
  "goal": "Keep ty or vy consistent through pronoun-free questions, verb endings and commands when a situation is more demanding.",
  "can": [
   "Ask Čo tým chceš povedať? to a friend and Čo tým chcete povedať? politely",
   "Choose povedz or povedzte, chceš or chcete, si or ste",
   "Switch register inside one task when you speak to two people"
  ],
  "words": [
   [
    "odísť",
    "to leave",
    "v"
   ],
   [
    "chýba",
    "is missing (I miss him)",
    "v"
   ],
   [
    "určite",
    "surely, for sure",
    "adv"
   ],
   [
    "vedieť",
    "to know",
    "v"
   ],
   [
    "celkom",
    "quite, entirely",
    "adv"
   ],
   [
    "povedala",
    "told (she)",
    "v"
   ],
   [
    "všetko",
    "everything",
    "n"
   ],
   [
    "sama",
    "alone (she)",
    "adj"
   ],
   [
    "mi",
    "to me",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Ty and vy: endings, commands and thanks in longer sentences",
   "summary": "A friend hears Čo tým chceš povedať?; a person you address as vy hears Čo tým chcete povedať? (What do you mean by that?).",
   "body": [
    "The course already teaches ty and vy. Here the choice runs through whole sentences. Compare **Čo tým chceš povedať?** with **Čo tým chcete povedať?** and **Môžeš ísť domov, ak chceš** with **Môžete ísť domov, ak chcete**: the ending changes twice, in the main and the if-clause.",
    "Commands show the same split. To a friend, **Povedz mu, že chceš odísť**; to someone you address as vy, **Povedzte mu všetko** and **Povedzte Tomovi, že mi chýba**, with -te added to the command.",
    "Thanks and states do the same. **Ďakujem, že si mi povedala pravdu** (to a friend, with si and the singular participle) becomes **Ďakujem, že ste mi povedali pravdu** (to vy, with ste and the plural participle povedali). Questions such as **Si tu celkom sama?** and **Ste hladný?** show si versus ste.",
    "In a task with two people, keep each person's forms: **Chceš kávu alebo čaj?** to a friend, **Chcete chlieb?** to a guest."
   ],
   "ex": [
    [
     "Čo tým chceš povedať?",
     "What do you mean by that?"
    ],
    [
     "Čo tým chcete povedať?",
     "What do you mean by that?"
    ],
    [
     "Môžeš ísť domov, ak chceš.",
     "You can go home if you like."
    ],
    [
     "Môžete ísť domov, ak chcete.",
     "You can go home if you like."
    ],
    [
     "Ďakujem, že si mi povedala pravdu.",
     "Thank you for telling me the truth."
    ],
    [
     "Ďakujem, že ste mi povedali pravdu.",
     "Thank you for telling me the truth."
    ]
   ],
   "drills": [
    [
     "Say in Slovak (to a friend): What do you mean by that?",
     [
      "Čo tým chceš povedať?"
     ]
    ],
    [
     "Say in Slovak (politely): What do you mean by that?",
     [
      "Čo tým chcete povedať?"
     ]
    ],
    [
     "Say in Slovak (to a friend): You can go home if you like.",
     [
      "Môžeš ísť domov, ak chceš."
     ]
    ],
    [
     "Say in Slovak (politely): You can go home if you like.",
     [
      "Môžete ísť domov, ak chcete."
     ]
    ],
    [
     "Say in Slovak (to a friend): Thank you for telling me the truth.",
     [
      "Ďakujem, že si mi povedala pravdu."
     ]
    ],
    [
     "Say in Slovak (politely): Thank you for telling me the truth.",
     [
      "Ďakujem, že ste mi povedali pravdu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A guest and a friend",
   "lines": [
    [
     "A",
     "Chcete kávu alebo čaj?",
     "Do you want coffee or tea?"
    ],
    [
     "B",
     "Chcete chlieb?",
     "Would you like bread?"
    ],
    [
     "A",
     "Ste hladný?",
     "Are you hungry?"
    ],
    [
     "B",
     "Čo tým chceš povedať?",
     "What do you mean by that?"
    ],
    [
     "A",
     "Povedz mu, že chceš odísť.",
     "Tell him you'd like to leave."
    ],
    [
     "B",
     "Chceš kávu alebo čaj?",
     "Do you want coffee or tea?"
    ]
   ],
   "qs": [
    {
     "q": "What does A first offer the guest?",
     "a": [
      "Coffee or tea",
      "Kávu alebo čaj"
     ]
    },
    {
     "q": "Which register does A use in the first line?",
     "a": [
      "Polite (vy)",
      "chcete"
     ]
    }
   ]
  },
  "text": {
   "title": "Two ways of asking",
   "kind": "Letter",
   "paras": [
    [
     "Ďakujem, že ste mi povedali pravdu. Povedzte mu všetko.",
     "Thank you for telling me the truth. Tell him everything."
    ],
    [
     "Ďakujem, že si mi povedala pravdu. Povedz mu, že chceš odísť.",
     "Thank you for telling me the truth. Tell him you'd like to leave."
    ],
    [
     "Určite to chcete vedieť? Môžete ísť domov, ak chcete.",
     "Are you sure you want to know? You can go home if you like."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer thank the polite reader for?",
     "a": [
      "For telling the truth",
      "The truth"
     ]
    },
    {
     "q": "Which paragraph uses the informal singular?",
     "a": [
      "The second",
      "p and c"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 120–150 words: a message to a friend (use ty forms) and a message to a guest or manager you address as vy. Offer something, ask what they want, and tell them something.",
   "sub": "Friend part uses ty forms (chceš, povedz); guest part uses vy forms (chcete, povedzte); no mixing.",
   "use": [
    "odísť",
    "všetko"
   ],
   "model": [
    "Ahoj Peter! Dnes večer som doma, tak príď ku mne. Chceš kávu alebo čaj? Mám aj koláč od mamy. Tom mi povedal, že v práci nie si šťastný. Ak chceš odísť, nečakaj a povedz to šéfovi hneď zajtra. Povedz mu pokojne, prečo chceš zmenu, a nehnevaj sa na neho. Ak budeš potrebovať pomoc, zavolaj mi. Tvoja Eva. Dobrý deň, pán Novák, vitajte v našom hoteli. Chcete kávu alebo si dáte radšej čaj? Môžem vám priniesť aj chlieb a syr. Vaša izba bude pripravená o desať minút. Ak chcete zajtra odísť skoro ráno, povedzte to, prosím, mojej kolegyni a ona vám zavolá taxík. Raňajky sú od siedmej. Môj kolega Tomáš vám rád pomôže, ak budete mať nejaký problém. Povedzte mu všetko, čo potrebujete. Prajem vám príjemný večer.",
    "The same acts in two registers: the friend gets chceš, povedz, zavolaj; the hotel guest gets chcete, povedzte, vám, with no mixing inside either message."
   ]
  },
  "situations": [
   {
    "prompt": "A guest you address as vy sits at your table. Ask whether they want coffee or tea.",
    "criteria": [
     "Uses chcete, not chceš",
     "Asks about kávu alebo čaj"
    ],
    "model": [
     "Chcete kávu alebo čaj?",
     "Do you want coffee or tea?"
    ],
    "evidence": [
     "Chcete kávu alebo čaj?",
     "Do you want coffee or tea?"
    ]
   },
   {
    "prompt": "Your close friend sits at your table. Ask whether they want coffee or tea.",
    "criteria": [
     "Uses chceš, not chcete",
     "Asks about kávu alebo čaj"
    ],
    "model": [
     "Chceš kávu alebo čaj?",
     "Do you want coffee or tea?"
    ],
    "evidence": [
     "Chceš kávu alebo čaj?",
     "Do you want coffee or tea?"
    ]
   },
   {
    "prompt": "You speak to your manager, whom you address as vy. Ask your manager to tell him everything.",
    "criteria": [
     "Uses the command with -te: Povedzte",
     "Does not use povedz"
    ],
    "model": [
     "Povedzte mu všetko.",
     "Tell him everything."
    ],
    "evidence": [
     "Povedzte mu všetko.",
     "Tell him everything."
    ]
   },
   {
    "prompt": "You speak to a friend. Say: Tell him you would like to leave.",
    "criteria": [
     "Uses povedz, not povedzte",
     "Uses chceš, not chcete"
    ],
    "model": [
     "Povedz mu, že chceš odísť.",
     "Tell him you'd like to leave."
    ],
    "evidence": [
     "Povedz mu, že chceš odísť.",
     "Tell him you'd like to leave."
    ]
   },
   {
    "prompt": "In one task: ask your friend whether they want coffee or tea, then ask a guest whom you address as vy whether they would like bread.",
    "criteria": [
     "Friend part uses chceš",
     "Guest part uses chcete",
     "Does not mix the two registers"
    ],
    "model": [
     "Chceš kávu alebo čaj? Chcete chlieb?",
     "Do you want coffee or tea? Would you like bread?"
    ],
    "evidence": [
     "Chcete chlieb?",
     "Would you like bread?"
    ]
   }
  ]
 }
]);
