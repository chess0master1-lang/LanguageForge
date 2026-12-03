import { advBlock } from './_adv.js';

// Norwegian Nynorsk B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NNO_3 = advBlock('nno', 30, [
 {
  "level": "B2",
  "title": "Register in practice: bare command, ver snill og and kunne du",
  "goal": "Choose a bare command, a softened command or a polite question depending on whom you address, and switch between them in one task.",
  "can": [
   "I can give a bare command to a friend: Vent eit minutt. and Kom hit fort.",
   "I can soften it: Ver snill og vent på meg. and Skund deg, er du snill.",
   "I can ask politely: Kunne du teke hand om det? and Kan du ta meg med dit?"
  ],
  "words": [
   [
    "snill",
    "kind",
    "adj"
   ],
   [
    "skund",
    "hurry",
    "v"
   ],
   [
    "vask",
    "wash",
    "v"
   ],
   [
    "hendene",
    "the hands",
    "n"
   ],
   [
    "svara",
    "to answer",
    "v"
   ],
   [
    "minutt",
    "minute",
    "n"
   ],
   [
    "fort",
    "fast, quickly",
    "adv"
   ],
   [
    "teke",
    "taken",
    "v"
   ],
   [
    "hand",
    "hand",
    "n"
   ],
   [
    "banken",
    "the bank",
    "n"
   ],
   [
    "ute",
    "outside",
    "adv"
   ],
   [
    "berre",
    "only, just",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Softening a command: ver snill og, er du snill, kunne du",
   "summary": "Vent eit minutt is a bare command; Ver snill og vent på meg is the softened version.",
   "body": [
    "A bare command is the short verb: **Vent eit minutt.** and **Kom hit fort.** Among friends this is natural, but to someone you owe a favour it can sound abrupt.",
    "To soften it, put **ver snill og** before the verb: **Ver snill og vent på meg.**, **Ver snill og vask hendene.**, **Ver snill å svara meg.** The same softening can follow the command: **Skund deg, er du snill.**",
    "A question with **kan du** or **kunne du** is a further step: **Kan du ta meg med dit?** (Can you take me there?) and **Kunne du teke hand om det?** (Could you take care of it?).",
    "Switching register inside one task means choosing for each listener: Vent eit minutt to a friend, Ver snill og vent på meg or Kunne du … to someone you ask a favour."
   ],
   "ex": [
    [
     "Vent eit minutt.",
     "Wait a minute."
    ],
    [
     "Kom hit fort.",
     "Come here quickly."
    ],
    [
     "Ver snill og vent på meg.",
     "Please wait for me."
    ],
    [
     "Ver snill og vask hendene.",
     "Please wash your hands."
    ],
    [
     "Skund deg, er du snill.",
     "Hurry up, please."
    ],
    [
     "Kunne du teke hand om det?",
     "Could you take care of it?"
    ]
   ],
   "drills": [
    [
     "Tell a friend bluntly: Wait a minute.",
     [
      "Vent eit minutt."
     ]
    ],
    [
     "Ask someone softly: Please wait for me.",
     [
      "Ver snill og vent på meg."
     ]
    ],
    [
     "Ask someone to wash their hands, with ver snill og.",
     [
      "Ver snill og vask hendene."
     ]
    ],
    [
     "Say Hurry up, please, with er du snill.",
     [
      "Skund deg, er du snill."
     ]
    ],
    [
     "Ask politely whether someone could take care of it.",
     [
      "Kunne du teke hand om det?"
     ]
    ],
    [
     "Ask someone whether they can take you there.",
     [
      "Kan du ta meg med dit?"
     ]
    ]
   ],
   "mistake": [
    "Vent eit minutt. (to someone you ask a favour)",
    "Ver snill og vent på meg.",
    "The bare command is for friends; for a favour add ver snill og."
   ]
  },
  "dialogue": {
   "title": "Asking and telling",
   "lines": [
    [
     "A",
     "Kom hit fort.",
     "Come here quickly."
    ],
    [
     "B",
     "Vent eit minutt.",
     "Wait a minute."
    ],
    [
     "A",
     "Ver snill og vent på meg.",
     "Please wait for me."
    ],
    [
     "B",
     "Kan du ta meg med dit?",
     "Can you take me there?"
    ],
    [
     "A",
     "Kunne du teke hand om det?",
     "Could you take care of it?"
    ],
    [
     "B",
     "Ver snill og vask hendene.",
     "Please wash your hands."
    ]
   ],
   "qs": [
    {
     "q": "Which line is a bare command?",
     "a": [
      "Kom hit fort",
      "Vent eit minutt"
     ]
    },
    {
     "q": "Which phrase softens a command?",
     "a": [
      "ver snill og"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Your friend is slow. Tell him bluntly to come here quickly.",
    "criteria": [
     "Uses a bare command",
     "No ver snill"
    ],
    "model": [
     "Kom hit fort.",
     "Come here quickly."
    ],
    "evidence": [
     "Kom hit fort.",
     "Come here quickly."
    ]
   },
   {
    "prompt": "You ask a neighbour for a favour: ask softly that they wait for you.",
    "criteria": [
     "Uses ver snill og",
     "Asks them to wait"
    ],
    "model": [
     "Ver snill og vent på meg.",
     "Please wait for me."
    ],
    "evidence": [
     "Ver snill og vent på meg.",
     "Please wait for me."
    ]
   },
   {
    "prompt": "Tell your friend to wait a minute, then ask a colleague politely whether she could take care of it.",
    "criteria": [
     "Uses a bare command for the friend",
     "Uses kunne du for the colleague",
     "Switches register between the two sentences"
    ],
    "model": [
     "Vent eit minutt. Kunne du teke hand om det?",
     "Wait a minute. Could you take care of it?"
    ],
    "evidence": [
     "Kunne du teke hand om det?",
     "Could you take care of it?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Register in practice: thanks, apology and courteous closing",
  "goal": "Match thanks, apology and closing formulas to a friend or to a formal exchange.",
  "can": [
   "I can thank briefly: Takk for hjelpa. and warmly: Tusen takk for hjelpa.",
   "I can apologise: Unnskyld for at det tok så lang tid.",
   "I can close courteously: Det har vore ei glede å snakka med dykk."
  ],
  "words": [
   [
    "glede",
    "joy, pleasure",
    "n"
   ],
   [
    "unnskyld",
    "sorry, excuse",
    "v"
   ],
   [
    "tusen",
    "thousand",
    "num"
   ],
   [
    "hjelpa",
    "the help",
    "n"
   ],
   [
    "lang",
    "long",
    "adj"
   ],
   [
    "spurde",
    "asked",
    "v"
   ],
   [
    "høfleg",
    "polite",
    "adj"
   ],
   [
    "stolt",
    "proud",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Thanks, apology and courteous closing across registers",
   "summary": "Takk for hjelpa is plain thanks; Det har vore ei glede å snakka med dykk is a courteous closing.",
   "body": [
    "Plain thanks are short: **Takk for hjelpa.** and warmer **Tusen takk for hjelpa.** To a friend you add the reason with du: **Takk for at du spurde.**",
    "An apology for a delay is **Unnskyld for at det tok så lang tid.**",
    "A courteous closing uses a fuller sentence: **Det har vore ei glede å snakka med dykk.** (It has been a pleasure to speak with you.) and the greeting **Eg ynskjer dykk eit godt nyttår.**",
    "To rewrite for another reader, keep the content and choose the frame: Takk for at du spurde becomes the longer formula when closing a formal exchange."
   ],
   "ex": [
    [
     "Takk for hjelpa.",
     "Thanks for the help."
    ],
    [
     "Tusen takk for hjelpa.",
     "Thank you very much for the help."
    ],
    [
     "Takk for at du spurde.",
     "Thanks for asking."
    ],
    [
     "Unnskyld for at det tok så lang tid.",
     "Sorry that it took so long."
    ],
    [
     "Det har vore ei glede å snakka med dykk.",
     "It has been a pleasure to speak with you."
    ],
    [
     "Eg ynskjer dykk eit godt nyttår.",
     "I wish you a happy new year."
    ]
   ],
   "drills": [
    [
     "Thank someone briefly for the help.",
     [
      "Takk for hjelpa."
     ]
    ],
    [
     "Thank someone warmly for the help.",
     [
      "Tusen takk for hjelpa."
     ]
    ],
    [
     "Apologise that it took so long.",
     [
      "Unnskyld for at det tok så lang tid."
     ]
    ],
    [
     "Close courteously: it has been a pleasure to speak with you.",
     [
      "Det har vore ei glede å snakka med dykk."
     ]
    ],
    [
     "Thank a friend for asking.",
     [
      "Takk for at du spurde."
     ]
    ]
   ],
   "mistake": [
    "Takk for hjelpa. (as the closing of a formal meeting)",
    "Det har vore ei glede å snakka med dykk.",
    "The short thanks is everyday; a courteous closing uses the fuller sentence."
   ]
  },
  "dialogue": {
   "title": "After a long wait",
   "lines": [
    [
     "A",
     "Unnskyld for at det tok så lang tid.",
     "Sorry that it took so long."
    ],
    [
     "B",
     "Takk for hjelpa.",
     "Thanks for the help."
    ],
    [
     "A",
     "Tusen takk for hjelpa.",
     "Thank you very much for the help."
    ],
    [
     "B",
     "Takk for at du spurde.",
     "Thanks for asking."
    ],
    [
     "A",
     "Det har vore ei glede å snakka med dykk.",
     "It has been a pleasure to speak with you."
    ],
    [
     "B",
     "Eg ynskjer dykk eit godt nyttår.",
     "I wish you a happy new year."
    ]
   ],
   "qs": [
    {
     "q": "Which line is the courteous closing?",
     "a": [
      "Det har vore ei glede å snakka med dykk"
     ]
    },
    {
     "q": "What does the first speaker apologise for?",
     "a": [
      "taking so long",
      "that it took so long"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A colleague helped you. Thank them briefly.",
    "criteria": [
     "Uses takk for hjelpa",
     "Keeps it short"
    ],
    "model": [
     "Takk for hjelpa.",
     "Thanks for the help."
    ],
    "evidence": [
     "Takk for hjelpa.",
     "Thanks for the help."
    ]
   },
   {
    "prompt": "You kept a client waiting. Apologise for it.",
    "criteria": [
     "Uses unnskyld for at",
     "Mentions the long time"
    ],
    "model": [
     "Unnskyld for at det tok så lang tid.",
     "Sorry that it took so long."
    ],
    "evidence": [
     "Unnskyld for at det tok så lang tid.",
     "Sorry that it took so long."
    ]
   },
   {
    "prompt": "Close a formal conversation courteously, then thank a friend warmly for the help.",
    "criteria": [
     "Uses the courteous closing",
     "Uses tusen takk for the friend",
     "Switches register between the two sentences"
    ],
    "model": [
     "Det har vore ei glede å snakka med dykk. Tusen takk for hjelpa.",
     "It has been a pleasure to speak with you. Thank you very much for the help."
    ],
    "evidence": [
     "Det har vore ei glede å snakka med dykk.",
     "It has been a pleasure to speak with you."
    ]
   }
  ]
 }
]);
