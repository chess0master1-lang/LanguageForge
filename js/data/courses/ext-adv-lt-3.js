import { advBlock } from './_adv.js';

// Lithuanian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LT_3 = advBlock('lt', 41, [
 {
  "level": "C1",
  "title": "Register at C1: tu forms and jūs forms in requests, offers and conditional questions",
  "goal": "Keep tu forms with a friend and jūs forms with a stranger through conditional requests, imperatives and questions, and switch between them in one task.",
  "can": [
   "I can ask a stranger Atsiprašau, ar galėtumėte atidaryti langą? and tell a friend Aš būčiau labai dėkingas jei tu man padėtum.",
   "I can ask a stranger Prašau atidarykite šią dėžę. and a friend Pasakyk man savo tikrą vardą.",
   "I can ask a stranger Ar Jūs ieškote darbo? and Kur yra jūsų raktai? and a friend Koks tavo telefono numeris?"
  ],
  "words": [
   [
    "galėtumėte",
    "you (polite) could",
    "v"
   ],
   [
    "atidarykite",
    "open (polite)",
    "v"
   ],
   [
    "padėtum",
    "you (friend) would help",
    "v"
   ],
   [
    "ieškote",
    "you (polite) look for",
    "v"
   ],
   [
    "raktai",
    "keys",
    "n"
   ],
   [
    "vardą",
    "name",
    "n"
   ],
   [
    "langą",
    "window",
    "n"
   ],
   [
    "piniginę",
    "wallet",
    "n"
   ],
   [
    "numeris",
    "number",
    "n"
   ],
   [
    "nuomonės",
    "of the opinion",
    "n"
   ],
   [
    "savaitgalį",
    "weekend",
    "n"
   ],
   [
    "tikrą",
    "real",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register at C1: conditional requests and commands with tu and jūs",
   "summary": "Atsiprašau, ar galėtumėte atidaryti langą? is polite; Aš būčiau labai dėkingas jei tu man padėtum. is said to a friend.",
   "body": [
    "The A2 and B1 units taught tu with esi and jūs with esate, tau against jums, tavo against jūsų, and pasakyk against pasakykite. At C1 you use the contrast in conditional requests and in commands and keep one level throughout. A polite request to a stranger is **Atsiprašau, ar galėtumėte atidaryti langą?** (Excuse me, but would you please open the window?), with the ending -tumėte. To a friend the same wish is a conditional with tu: **Aš būčiau labai dėkingas jei tu man padėtum.** (I'd be very grateful if you'd help me.).",
    "Commands split the same way. A stranger or a group gets the -kite ending: **Prašau atidarykite šią dėžę.** (Please open this box.). A friend gets the bare stem: **Pasakyk man savo tikrą vardą.** (Tell me your real name.). The word prašau marks the polite request to strangers.",
    "Questions and possessives follow the pronoun: **Ar Jūs ieškote darbo?** (Are you looking for a job?) and **Kur yra jūsų raktai?** (Where are your keys?) are polite, **Koks tavo telefono numeris?** (What's your phone number?) is informal. Jūs is written with a capital in some sentences, which marks the same polite pronoun.",
    "Do not mix the two sets inside one sentence. In a task with two listeners, such as your friend and a stranger at the desk, use tu, tau, tavo and the bare stem for the first and jūs, jums, jūsų and -kite for the second."
   ],
   "ex": [
    [
     "Atsiprašau, ar galėtumėte atidaryti langą?",
     "Excuse me, but would you please open the window?"
    ],
    [
     "Aš būčiau labai dėkingas jei tu man padėtum.",
     "I'd be very grateful if you'd help me."
    ],
    [
     "Prašau atidarykite šią dėžę.",
     "Please open this box."
    ],
    [
     "Pasakyk man savo tikrą vardą.",
     "Tell me your real name."
    ],
    [
     "Ar Jūs ieškote darbo?",
     "Are you looking for a job?"
    ],
    [
     "Koks tavo telefono numeris?",
     "What's your phone number?"
    ]
   ],
   "drills": [
    [
     "Ask a stranger politely whether he could open the window.",
     [
      "Atsiprašau, ar galėtumėte atidaryti langą?"
     ]
    ],
    [
     "Tell a friend you would be very grateful if he helped you.",
     [
      "Aš būčiau labai dėkingas jei tu man padėtum."
     ]
    ],
    [
     "Politely ask someone to open this box.",
     [
      "Prašau atidarykite šią dėžę."
     ]
    ],
    [
     "Tell a friend to tell you his real name.",
     [
      "Pasakyk man savo tikrą vardą."
     ]
    ],
    [
     "Ask a stranger politely whether he is looking for a job.",
     [
      "Ar Jūs ieškote darbo?"
     ]
    ],
    [
     "Ask a stranger where his keys are.",
     [
      "Kur yra jūsų raktai?"
     ]
    ]
   ],
   "mistake": [
    "Pasakyk man savo tikrą vardą. (to a stranger)",
    "Pasakykite man savo tikrą vardą.",
    "The bare stem pasakyk is for a friend; a stranger gets the -kite form."
   ]
  },
  "dialogue": {
   "title": "An office and a friend",
   "lines": [
    [
     "A",
     "Ar Jūs ieškote darbo?",
     "Are you looking for a job?"
    ],
    [
     "B",
     "Atsiprašau, ar galėtumėte atidaryti langą?",
     "Excuse me, but would you please open the window?"
    ],
    [
     "A",
     "Prašau atidarykite šią dėžę.",
     "Please open this box."
    ],
    [
     "B",
     "Kur yra jūsų raktai?",
     "Where are your keys?"
    ],
    [
     "A",
     "Pasakyk man savo tikrą vardą.",
     "Tell me your real name."
    ],
    [
     "B",
     "Aš būčiau labai dėkingas jei tu man padėtum.",
     "I'd be very grateful if you'd help me."
    ]
   ],
   "qs": [
    {
     "q": "Which line asks someone politely to open a window?",
     "a": [
      "line 2",
      "the second",
      "Atsiprašau, ar galėtumėte atidaryti langą"
     ]
    },
    {
     "q": "Which line is a bare command to a friend?",
     "a": [
      "line 5",
      "the fifth",
      "Pasakyk man savo tikrą vardą"
     ]
    }
   ]
  },
  "text": {
   "title": "Notes to a stranger and to a friend",
   "kind": "Letter",
   "paras": [
    [
     "Atsiprašau, ar galėtumėte atidaryti langą? Prašau atidarykite šią dėžę.",
     "Excuse me, but would you please open the window? Please open this box."
    ],
    [
     "Pasakyk man savo tikrą vardą. Koks tavo telefono numeris?",
     "Tell me your real name. What's your phone number?"
    ],
    [
     "Ar Jūs ieškote darbo? Kur yra jūsų raktai?",
     "Are you looking for a job? Where are your keys?"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is addressed to a friend?",
     "a": [
      "the second",
      "second"
     ]
    },
    {
     "q": "Which paragraph uses jūsų?",
     "a": [
      "the third",
      "third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a note of 120–150 words in two parts. First write to a stranger at an office: ask politely whether he could open the window, ask him to open this box and ask whether he is looking for a job. Use galėtumėte, atidarykite and Jūs. Then write to a friend with tu and the bare command: ask him to tell you his real name and say that you would be very grateful if he helped you. Keep the polite level for the stranger and the informal level for the friend and do not mix them inside one sentence. A good answer chooses the level from the listener.",
   "sub": "Uses galėtumėte, atidarykite and Jūs for the stranger and the bare command and tu for the friend.",
   "use": [
    "ieškote",
    "langą"
   ],
   "model": [
    "Laba diena! Atsiprašau, kad trukdau. Šiandien biure labai karšta, o aš sėdžiu toli nuo lango. Ar galėtumėte atidaryti langą? Ant Jūsų stalo stovi dėžė su dokumentais. Prašau, atidarykite šią dėžę ir patikrinkite, ar joje yra visos formos. Dar norėčiau Jūsų kai ko paklausti. Ar Jūs ieškote darbo? Mums reikia žmogaus, kuris kalbėtų angliškai, todėl, jei norite, galite rytoj ateiti pasikalbėti su vadovu. Iš anksto Jums dėkoju. O dabar keli žodžiai tau, drauge. Visi čia tave vadina Maiku, bet aš žinau, kad tai ne tavo vardas. Pasakyk man savo tikrą vardą! Pažadu, kad niekam jo nesakysiu. Ir dar vienas dalykas: šeštadienį persikeliu į naują butą, o vienas visko nepanešiu. Aš būčiau labai dėkingas, jei tu man padėtum. Ateik dešimtą valandą ir pasiimk brolį, jei jis laisvas. Po darbo kartu pavalgysime. Iki!",
    "The model uses galėtumėte, atidarykite and Jūs for the stranger and the bare command and tu for the friend."
   ]
  },
  "situations": [
   {
    "prompt": "You are in an office and want a stranger beside the window to open it. Ask him politely whether he could open the window.",
    "criteria": [
     "Uses atsiprašau",
     "Uses the polite ending galėtumėte"
    ],
    "model": [
     "Atsiprašau, ar galėtumėte atidaryti langą?",
     "Excuse me, but would you please open the window?"
    ],
    "evidence": [
     "Atsiprašau, ar galėtumėte atidaryti langą?",
     "Excuse me, but would you please open the window?"
    ]
   },
   {
    "prompt": "A man you do not know comes to your office desk. Politely ask whether he is looking for a job.",
    "criteria": [
     "Uses the polite pronoun Jūs, not tu",
     "Uses the polite verb ending ieškote"
    ],
    "model": [
     "Ar Jūs ieškote darbo?",
     "Are you looking for a job?"
    ],
    "evidence": [
     "Ar Jūs ieškote darbo?",
     "Are you looking for a job?"
    ]
   },
   {
    "prompt": "A friend and then a stranger stand at your door. Tell your friend to tell you his real name, then politely ask the stranger to open this box.",
    "criteria": [
     "Uses the bare command pasakyk for the friend",
     "Uses prašau and atidarykite for the stranger",
     "Switches level between the two sentences"
    ],
    "model": [
     "Pasakyk man savo tikrą vardą. Prašau atidarykite šią dėžę.",
     "Tell me your real name. Please open this box."
    ],
    "evidence": [
     "Prašau atidarykite šią dėžę.",
     "Please open this box."
    ]
   }
  ]
 }
]);
