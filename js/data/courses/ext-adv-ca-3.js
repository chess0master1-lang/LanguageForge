import { advBlock } from './_adv.js';

// Catalan B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CA_3 = advBlock('ca', 54, [
 {
  "level": "C1",
  "title": "Register at C1: informal and polite commands with si us plau, vostè and seu",
  "goal": "Choose the informal command and teu with a friend and the polite command, vostè and seu with a stranger in requests, wishes and questions, and switch between them in one task.",
  "can": [
   "I can ask a friend Si us plau, intenta recordar-ho. and a stranger Si us plau respongui un altre cop a la pregunta.",
   "I can tell a friend Aixeca't i presenta't, si us plau. and wish a stranger Passi-ho bé a la seva cita.",
   "I can ask a stranger Quant de temps passa vostè amb el seu cònjuge? and a friend Deixa'm el teu llibre, si us plau."
  ],
  "words": [
   [
    "intenta",
    "try (to a friend)",
    "v"
   ],
   [
    "recordar-ho",
    "to remember it",
    "v"
   ],
   [
    "respongui",
    "answer (polite)",
    "v"
   ],
   [
    "aixeca't",
    "stand up (to a friend)",
    "v"
   ],
   [
    "presenta't",
    "introduce yourself (to a friend)",
    "v"
   ],
   [
    "passi-ho",
    "have (polite)",
    "v"
   ],
   [
    "cita",
    "date, appointment",
    "n"
   ],
   [
    "pregunta",
    "question",
    "n"
   ],
   [
    "interpreta",
    "interpret (to a friend)",
    "v"
   ],
   [
    "somnis",
    "dreams",
    "n"
   ],
   [
    "estranys",
    "strange",
    "adj"
   ],
   [
    "ferida",
    "injured",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register at C1: informal and polite commands with si us plau",
   "summary": "Si us plau, intenta recordar-ho. to a friend becomes Si us plau respongui un altre cop a la pregunta. to a stranger.",
   "body": [
    "The A2 units taught tu against vostè, deixa against deixi, and seu against teu. At C1 you hold the level through longer requests, wishes and questions. A request to a friend is a bare command: **Si us plau, intenta recordar-ho.** (Please try to remember.), **Aixeca't i presenta't, si us plau.** (Stand up and introduce yourself, please.). To a stranger the verb takes the polite ending, as in **Si us plau respongui un altre cop a la pregunta.** (Please answer the question again.). Si us plau can come first or last in both.",
    "A wish to a stranger also takes the polite form and seu: **Passi-ho bé a la seva cita.** (Have a good time on your date.). Questions to a stranger use vostè with the third-person verb: **Quant de temps passa vostè amb el seu cònjuge?** (How much time do you spend with your spouse?) and **Vostè és una heroïna als meus ulls.** (You're a hero in my eyes.).",
    "With a friend the possessive is teu: **Deixa'm el teu llibre, si us plau.** (Lend me your book, please.). The command, the object pronoun and the possessive all keep to the informal side, just as respongui, vostè and seva keep to the polite side.",
    "Do not mix the two sets inside one sentence. In a task with two listeners, such as your friend and an interviewer, use bare commands and teu for the first and polite commands, vostè and seu for the second."
   ],
   "ex": [
    [
     "Si us plau, intenta recordar-ho.",
     "Please try to remember."
    ],
    [
     "Si us plau respongui un altre cop a la pregunta.",
     "Please answer the question again."
    ],
    [
     "Aixeca't i presenta't, si us plau.",
     "Stand up and introduce yourself, please."
    ],
    [
     "Passi-ho bé a la seva cita.",
     "Have a good time on your date."
    ],
    [
     "Quant de temps passa vostè amb el seu cònjuge?",
     "How much time do you spend with your spouse?"
    ],
    [
     "Deixa'm el teu llibre, si us plau.",
     "Lend me your book, please."
    ]
   ],
   "drills": [
    [
     "Ask a friend please to try to remember.",
     [
      "Si us plau, intenta recordar-ho."
     ]
    ],
    [
     "Politely ask a stranger to answer the question again.",
     [
      "Si us plau respongui un altre cop a la pregunta."
     ]
    ],
    [
     "Tell a friend to stand up and introduce himself, please.",
     [
      "Aixeca't i presenta't, si us plau."
     ]
    ],
    [
     "Wish a stranger a good time on her date.",
     [
      "Passi-ho bé a la seva cita."
     ]
    ],
    [
     "Ask a stranger how much time he spends with his spouse.",
     [
      "Quant de temps passa vostè amb el seu cònjuge?"
     ]
    ],
    [
     "Ask a friend to lend you his book, please.",
     [
      "Deixa'm el teu llibre, si us plau."
     ]
    ]
   ],
   "mistake": [
    "Si us plau respon un altre cop a la pregunta. (to a stranger)",
    "Si us plau respongui un altre cop a la pregunta.",
    "A stranger is addressed with the polite verb form (respongui) and vostè, not the bare command used with a friend."
   ]
  },
  "dialogue": {
   "title": "An interview and a friend",
   "lines": [
    [
     "A",
     "Quant de temps passa vostè amb el seu cònjuge?",
     "How much time do you spend with your spouse?"
    ],
    [
     "B",
     "Vostè és una heroïna als meus ulls.",
     "You're a hero in my eyes."
    ],
    [
     "A",
     "Si us plau respongui un altre cop a la pregunta.",
     "Please answer the question again."
    ],
    [
     "B",
     "Aixeca't i presenta't, si us plau.",
     "Stand up and introduce yourself, please."
    ],
    [
     "A",
     "Passi-ho bé a la seva cita.",
     "Have a good time on your date."
    ],
    [
     "B",
     "Deixa'm el teu llibre, si us plau.",
     "Lend me your book, please."
    ]
   ],
   "qs": [
    {
     "q": "Which line asks the other speaker politely to answer again?",
     "a": [
      "line 3",
      "the third",
      "Si us plau respongui un altre cop a la pregunta"
     ]
    },
    {
     "q": "Which possessive does the last line use?",
     "a": [
      "teu",
      "el teu"
     ]
    }
   ]
  },
  "text": {
   "title": "Notes to an interviewee and to a friend",
   "kind": "Letter",
   "paras": [
    [
     "Si us plau respongui un altre cop a la pregunta. Passi-ho bé a la seva cita.",
     "Please answer the question again. Have a good time on your date."
    ],
    [
     "Si us plau, intenta recordar-ho. Deixa'm el teu llibre, si us plau.",
     "Please try to remember. Lend me your book, please."
    ],
    [
     "Quant de temps passa vostè amb el seu cònjuge? Vostè és una heroïna als meus ulls.",
     "How much time do you spend with your spouse? You're a hero in my eyes."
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
     "q": "Which pronoun does the third paragraph use?",
     "a": [
      "vostè",
      "the polite one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a note in two parts (100–130 words in all). First write to an interviewee you do not know: ask politely that she answers the question again and wish her a good time on her date. Use si us plau, the polite command and la seva. Then write two or three lines to a friend with the bare command and teu: ask him to stand up and introduce himself and to lend you his book. Keep the polite level for the interviewee and the informal level for the friend and do not mix them inside one sentence. A good answer chooses the level from the listener.",
   "sub": "Uses respongui, passi-ho and seva for the stranger and the bare command and teu for the friend.",
   "use": [
    "cita",
    "pregunta"
   ],
   "model": [
    "Benvolguda senyora: Moltes gràcies per l'entrevista d'aquest matí. Malauradament, una part de la gravació no se sent bé i ens falta una de les seves respostes. Si us plau, respongui un altre cop a la pregunta sobre la seva feina. No cal que torni a l'oficina: pot escriure'ns o, si ho prefereix, trucar-nos demà al matí. Ja sé que aquesta tarda no té temps, perquè ens ha dit que té una cita. Passi-ho bé a la seva cita i disculpi les molèsties. Hola, Pol! Demà tenim un professor nou i vol conèixer tothom. Quan digui el teu nom, aixeca't i presenta't, si us plau. I deixa'm el teu llibre, que no trobo el meu. Fins demà!",
    "The model uses the polite command and seva for the interviewee and the bare command and teu for the friend."
   ]
  },
  "situations": [
   {
    "prompt": "You interview a woman you do not know and she did not answer clearly. Politely ask her to answer the question again.",
    "criteria": [
     "Uses si us plau",
     "Uses the polite verb form respongui"
    ],
    "model": [
     "Si us plau respongui un altre cop a la pregunta.",
     "Please answer the question again."
    ],
    "evidence": [
     "Si us plau respongui un altre cop a la pregunta.",
     "Please answer the question again."
    ]
   },
   {
    "prompt": "A stranger tells you she is going on a date this evening. Wish her a good time with the polite command and her date.",
    "criteria": [
     "Uses the polite command passi-ho",
     "Uses seva for her date"
    ],
    "model": [
     "Passi-ho bé a la seva cita.",
     "Have a good time on your date."
    ],
    "evidence": [
     "Passi-ho bé a la seva cita.",
     "Have a good time on your date."
    ]
   },
   {
    "prompt": "Your friend arrives first, then the interviewer you do not know. Tell your friend to stand up and introduce himself, then politely ask the interviewer to answer the question again.",
    "criteria": [
     "Uses the bare commands for the friend",
     "Uses the polite form respongui for the interviewer",
     "Switches level between the two sentences"
    ],
    "model": [
     "Aixeca't i presenta't, si us plau. Si us plau respongui un altre cop a la pregunta.",
     "Stand up and introduce yourself, please. Please answer the question again."
    ],
    "evidence": [
     "Si us plau respongui un altre cop a la pregunta.",
     "Please answer the question again."
    ]
   }
  ]
 }
]);
