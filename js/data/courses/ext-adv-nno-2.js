import { advBlock } from './_adv.js';

// Norwegian Nynorsk B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NNO_2 = advBlock('nno', 27, [
 {
  "level": "A2",
  "title": "Du and de: informal you, singular and plural",
  "goal": "Use du for one person and de for several people, with ditt and dykk to match.",
  "can": [
   "Speak to one person with du: Du er ein sann krigar",
   "Speak to several people with de: Er de piratar?",
   "Recognise ditt and dykk"
  ],
  "words": [
   [
    "klarer",
    "manage, can",
    "v"
   ],
   [
    "piratar",
    "pirates",
    "n"
   ],
   [
    "krigar",
    "warrior",
    "n"
   ],
   [
    "sann",
    "true",
    "adj"
   ],
   [
    "plagar",
    "bothers, torments",
    "v"
   ],
   [
    "bestemte",
    "decided",
    "v"
   ],
   [
    "kort",
    "card",
    "n"
   ],
   [
    "ditt",
    "your (neuter, du form)",
    "det"
   ],
   [
    "glupare",
    "smarter",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Du for one, de for more than one",
   "summary": "Du addresses one person, Du er ein sann krigar (You are a true warrior), and de addresses several, Er de piratar? (Are you pirates?).",
   "body": [
    "To one person the corpus uses **du**: **Du er ein sann krigar.** (You are a true warrior.) and **Kvifor plagar du meg med det?** (Why are you tormenting me with that?). The possessive that goes with it is **ditt**: **Er dette ditt kort?** (Is this your card?).",
    "To several people it uses **de**: **Er de piratar?** (Are you pirates?). The noun piratar is plural, which shows that de means more than one person. The same holds for **Klarer de det?** (Can you do that?) and **Når bestemte de dette?** (When did you decide this?).",
    "After a preposition or comparison the plural you is **dykk**: **Me er glupare enn dykk.** (We're smarter than you.)."
   ],
   "ex": [
    [
     "Du er ein sann krigar.",
     "You are a true warrior."
    ],
    [
     "Kvifor plagar du meg med det?",
     "Why are you tormenting me with that?"
    ],
    [
     "Er dette ditt kort?",
     "Is this your card?"
    ],
    [
     "Er de piratar?",
     "Are you pirates?"
    ],
    [
     "Klarer de det?",
     "Can you do that?"
    ],
    [
     "Når bestemte de dette?",
     "When did you decide this?"
    ]
   ],
   "drills": [
    [
     "Say in Nynorsk, to one person: You are a true warrior.",
     [
      "Du er ein sann krigar."
     ]
    ],
    [
     "Say in Nynorsk, to one person: Why are you tormenting me with that?",
     [
      "Kvifor plagar du meg med det?"
     ]
    ],
    [
     "Say in Nynorsk, to one person: Is this your card?",
     [
      "Er dette ditt kort?"
     ]
    ],
    [
     "Say in Nynorsk, to several people: Are you pirates?",
     [
      "Er de piratar?"
     ]
    ],
    [
     "Say in Nynorsk, to several people: Can you do that?",
     [
      "Klarer de det?"
     ]
    ],
    [
     "Say in Nynorsk, to several people: When did you decide this?",
     [
      "Når bestemte de dette?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Talking to a group",
   "lines": [
    [
     "A",
     "Er de piratar?",
     "Are you pirates?"
    ],
    [
     "B",
     "Nei.",
     "No."
    ],
    [
     "A",
     "Klarer de det?",
     "Can you do that?"
    ],
    [
     "B",
     "Det kan me gjera.",
     "We can do that."
    ],
    [
     "A",
     "Er dette ditt kort?",
     "Is this your card?"
    ],
    [
     "B",
     "Nei.",
     "No."
    ]
   ],
   "qs": [
    {
     "q": "Is A talking to one person or several in the first line?",
     "a": [
      "several"
     ]
    },
    {
     "q": "What can B's group do?",
     "a": [
      "do that"
     ]
    },
    {
     "q": "Which word for your does A use in the last question?",
     "a": [
      "ditt"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short exchange. Ask a group of people two questions with de, ask one person about their card with du and ditt, and compare yourselves to them with dykk. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer keeps de and dykk for the group and du and ditt for the single person.",
   "use": [
    "klarer",
    "ditt"
   ],
   "model": [
    "Er de piratar? Klarer de det? Er dette ditt kort? Du er ein sann krigar. Me er glupare enn dykk.",
    "The model uses de and dykk for the group and du and ditt for one person."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite and direct: commands, burde and kan nokon",
  "goal": "Tell a direct command from advice with burde and a polite request with kan nokon.",
  "can": [
   "Give a direct command like Kast terningane",
   "Ask politely with Kan nokon seia meg kva som skjer?",
   "Advise with Du burde sova"
  ],
  "words": [
   [
    "kast",
    "throw (imperative)",
    "v"
   ],
   [
    "terningane",
    "the dice",
    "n"
   ],
   [
    "tak",
    "take (imperative)",
    "v"
   ],
   [
    "dusj",
    "shower",
    "n"
   ],
   [
    "vær",
    "be (imperative)",
    "v"
   ],
   [
    "høflege",
    "polite (plural)",
    "adj"
   ],
   [
    "burde",
    "should",
    "v"
   ],
   [
    "nokon",
    "somebody, anybody",
    "pron"
   ],
   [
    "seia",
    "to say, to tell",
    "v"
   ],
   [
    "sova",
    "to sleep",
    "v"
   ]
  ],
  "grammar": {
   "title": "Direct commands, advice and polite requests",
   "summary": "A command is direct, Kast terningane (Throw the dice), advice uses burde, Du burde sova (You should sleep), and a polite request is a question, Kan nokon seia meg kva som skjer?",
   "body": [
    "A bare command uses the imperative: **Kast terningane.** (Throw the dice.) and **Tak deg ein dusj.** (Take a shower.). These are direct.",
    "A command can ask for manners: **Vær høflege!** (Be polite!). The adjective høflege is plural, so the speaker addresses a group.",
    "Advice uses **burde**: **Du burde sova.** (You should sleep.) and **Vi burde gå.** (We should leave.). A polite request is a question with kan: **Kan nokon seia meg kva som skjer?** (Can somebody tell me what's going on?).",
    "To say something is not required, use **treng ikkje**: **Du treng ikkje å gjera det her.** (You don't have to do that here.)."
   ],
   "ex": [
    [
     "Kast terningane.",
     "Throw the dice."
    ],
    [
     "Tak deg ein dusj.",
     "Take a shower."
    ],
    [
     "Vær høflege!",
     "Be polite!"
    ],
    [
     "Du burde sova.",
     "You should sleep."
    ],
    [
     "Kan nokon seia meg kva som skjer?",
     "Can somebody tell me what's going on?"
    ],
    [
     "Du treng ikkje å gjera det her.",
     "You don't have to do that here."
    ]
   ],
   "drills": [
    [
     "Say in Nynorsk, as a direct command: Throw the dice.",
     [
      "Kast terningane."
     ]
    ],
    [
     "Say in Nynorsk, as a direct command: Take a shower.",
     [
      "Tak deg ein dusj."
     ]
    ],
    [
     "Say in Nynorsk, to a group: Be polite!",
     [
      "Vær høflege!"
     ]
    ],
    [
     "Say in Nynorsk, as advice: You should sleep.",
     [
      "Du burde sova."
     ]
    ],
    [
     "Say in Nynorsk, as a polite request: Can somebody tell me what's going on?",
     [
      "Kan nokon seia meg kva som skjer?"
     ]
    ],
    [
     "Say in Nynorsk: You don't have to do that here.",
     [
      "Du treng ikkje å gjera det her."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking and advising",
   "lines": [
    [
     "A",
     "Kan nokon seia meg kva som skjer?",
     "Can somebody tell me what's going on?"
    ],
    [
     "B",
     "Vi burde gå.",
     "We should leave."
    ],
    [
     "A",
     "Du treng ikkje å gjera det her.",
     "You don't have to do that here."
    ],
    [
     "B",
     "Du burde sova.",
     "You should sleep."
    ],
    [
     "A",
     "Vær høflege!",
     "Be polite!"
    ],
    [
     "B",
     "Greitt.",
     "Fine."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask first?",
     "a": [
      "what is going on"
     ]
    },
    {
     "q": "What does B advise A to do?",
     "a": [
      "sleep"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short exchange with a polite request, a piece of advice, a reminder that something is not required and a direct command. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer separates the polite question, the burde advice and the direct command.",
   "use": [
    "burde",
    "vær",
    "tak"
   ],
   "model": [
    "Vær høflege! Kan nokon seia meg kva som skjer? Du burde sova. Tak deg ein dusj. Du treng ikkje å gjera det her.",
    "The model contrasts commands, a polite question and advice."
   ]
  },
  "situations": [
   {
    "prompt": "You are playing a board game with friends and need someone to roll. Give a short, direct order.",
    "criteria": [
     "Bare imperative with no softener",
     "Tells the listener to throw the dice"
    ],
    "model": [
     "Kast terningane.",
     "Throw the dice."
    ],
    "evidence": [
     "Kast terningane.",
     "Throw the dice."
    ]
   },
   {
    "prompt": "Something odd is going on in a room and you politely ask whoever is there to explain, as a question to anyone.",
    "criteria": [
     "Polite request as a question with kan",
     "Asks someone to tell you what is going on"
    ],
    "model": [
     "Kan nokon seia meg kva som skjer?",
     "Can somebody tell me what's going on?"
    ],
    "evidence": [
     "Kan nokon seia meg kva som skjer?",
     "Can somebody tell me what's going on?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "I tillegg, dermed, til slutt: linking sentences",
  "goal": "Add points with i tillegg til, draw results with dermed and close with endeleg or til slutt.",
  "can": [
   "Add a point with I tillegg til ...",
   "Show a result with Og dermed ...",
   "Close with Endeleg or Til slutt"
  ],
  "words": [
   [
    "i tillegg til",
    "in addition to",
    "phrase"
   ],
   [
    "dermed",
    "thus",
    "adv"
   ],
   [
    "til slutt",
    "in the end, finally",
    "phrase"
   ],
   [
    "endeleg",
    "finally",
    "adv"
   ],
   [
    "flittig",
    "diligent",
    "adj"
   ],
   [
    "knusande",
    "crushing",
    "adj"
   ],
   [
    "redningsaksjonen",
    "the rescue effort",
    "n"
   ],
   [
    "signert",
    "signed",
    "adj"
   ],
   [
    "kontrakten",
    "the contract",
    "n"
   ],
   [
    "klikka",
    "snapped",
    "v"
   ],
   [
    "hindra",
    "hampered",
    "v"
   ]
  ],
  "grammar": {
   "title": "Linking points, results and endings",
   "summary": "I tillegg til adds a point, as in I tillegg til å vera ein god lærar, var ho òg ein flittig student (In addition to being a good teacher, she was a great scholar).",
   "body": [
    "**I tillegg til** adds a second point to the first: **I tillegg til å vera ein god lærar, var ho òg ein flittig student.** (In addition to being a good teacher, she was a great scholar.) and **I tillegg til den knusande isen, har ekstreme verforhold hindra redningsaksjonen.** (In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.).",
    "**Dermed** marks a result: **Og dermed kan ein få turistmage, Faraos forbanning, Montezumas hemn eller liknande.** (Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends.).",
    "**Til slutt** and **endeleg** close a sequence: **Til slutt så klikka det for Tom.** (Tom finally snapped.), **Endeleg vart eg ferdig med arbeidet.** (I finished the work finally.), **Kontrakten er endeleg signert.** (The contract is finally signed.)."
   ],
   "ex": [
    [
     "I tillegg til å vera ein god lærar, var ho òg ein flittig student.",
     "In addition to being a good teacher, she was a great scholar."
    ],
    [
     "I tillegg til den knusande isen, har ekstreme verforhold hindra redningsaksjonen.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "Og dermed kan ein få turistmage, Faraos forbanning, Montezumas hemn eller liknande.",
     "Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends."
    ],
    [
     "Til slutt så klikka det for Tom.",
     "Tom finally snapped."
    ],
    [
     "Endeleg vart eg ferdig med arbeidet.",
     "I finished the work finally."
    ],
    [
     "Kontrakten er endeleg signert.",
     "The contract is finally signed."
    ]
   ],
   "drills": [
    [
     "Say in Nynorsk: In addition to being a good teacher, she was a great scholar.",
     [
      "I tillegg til å vera ein god lærar, var ho òg ein flittig student."
     ]
    ],
    [
     "Say in Nynorsk: In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.",
     [
      "I tillegg til den knusande isen, har ekstreme verforhold hindra redningsaksjonen."
     ]
    ],
    [
     "Say in Nynorsk, with dermed: Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends.",
     [
      "Og dermed kan ein få turistmage, Faraos forbanning, Montezumas hemn eller liknande."
     ]
    ],
    [
     "Say in Nynorsk: Tom finally snapped.",
     [
      "Til slutt så klikka det for Tom."
     ]
    ],
    [
     "Say in Nynorsk: I finished the work finally.",
     [
      "Endeleg vart eg ferdig med arbeidet."
     ]
    ],
    [
     "Say in Nynorsk: The contract is finally signed.",
     [
      "Kontrakten er endeleg signert."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Finishing the work",
   "lines": [
    [
     "A",
     "Endeleg vart eg ferdig med arbeidet.",
     "I finished the work finally."
    ],
    [
     "B",
     "Kontrakten er endeleg signert.",
     "The contract is finally signed."
    ],
    [
     "A",
     "Til slutt så klikka det for Tom.",
     "Tom finally snapped."
    ],
    [
     "B",
     "I tillegg til å vera ein god lærar, var ho òg ein flittig student.",
     "In addition to being a good teacher, she was a great scholar."
    ],
    [
     "A",
     "I tillegg til den knusande isen, har ekstreme verforhold hindra redningsaksjonen.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "B",
     "Greitt.",
     "Fine."
    ]
   ],
   "qs": [
    {
     "q": "What is finally signed?",
     "a": [
      "the contract"
     ]
    },
    {
     "q": "What happened to Tom in the end?",
     "a": [
      "he snapped"
     ]
    }
   ]
  },
  "text": {
   "title": "Adding, concluding",
   "kind": "Opinion",
   "paras": [
    [
     "I tillegg til å vera ein god lærar, var ho òg ein flittig student. Endeleg vart eg ferdig med arbeidet.",
     "In addition to being a good teacher, she was a great scholar. I finished the work finally."
    ],
    [
     "I tillegg til den knusande isen, har ekstreme verforhold hindra redningsaksjonen. Til slutt så klikka det for Tom.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts. Tom finally snapped."
    ],
    [
     "Kontrakten er endeleg signert. Og dermed kan ein få turistmage, Faraos forbanning, Montezumas hemn eller liknande.",
     "The contract is finally signed. Thus the scourges of Delhi Belly, the Pharaoh's Curse, Montezuma's Revenge, and their many friends."
    ]
   ],
   "qs": [
    {
     "q": "Which phrase adds a second point in the first paragraph?",
     "a": [
      "i tillegg til"
     ]
    },
    {
     "q": "Which word marks a result in the last paragraph?",
     "a": [
      "dermed"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short piece that adds a point with i tillegg til, shows a result with dermed and closes with endeleg or til slutt. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer uses an additive phrase, a result word and a closing word in order.",
   "use": [
    "i tillegg til",
    "endeleg",
    "til slutt"
   ],
   "model": [
    "I tillegg til å vera ein god lærar, var ho òg ein flittig student. Endeleg vart eg ferdig med arbeidet. Kontrakten er endeleg signert. Til slutt så klikka det for Tom.",
    "The model adds a point first and then closes with endeleg and til slutt."
   ]
  }
 }
]);
