import { advBlock } from './_adv.js';

// Latvian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LV_3 = advBlock('lv', 40, [
 {
  "level": "C1",
  "title": "Register at C1: tu, tev, tevi against jūs, jums, jūsu with -iet commands and longer statements",
  "goal": "Keep tu forms with a friend and jūs forms with a stranger through longer statements, appreciation and commands, and switch between them in one task.",
  "can": [
   "I can say Ir pagājis ilgs laiks, kopš esmu tevi redzējis. to a friend and Ir pagājis ilgs laiks, kopš esmu jūs redzējis. politely.",
   "I can tell a friend Netici visam, ko Toms tev saka. and a customer Izvēlieties kleitu, kas jums patīk.",
   "I can ask Vai jūs šeit dzīvojat jau ilgi? and say Es novērtēju jūsu godīgumu. to a stranger."
  ],
  "words": [
   [
    "godīgumu",
    "honesty",
    "n"
   ],
   [
    "pārliecību",
    "conviction, confidence",
    "n"
   ],
   [
    "iepazīstināt",
    "to introduce",
    "v"
   ],
   [
    "klāja",
    "of the deck",
    "n"
   ],
   [
    "pildspalvu",
    "pen",
    "n"
   ],
   [
    "paskaidro",
    "explain",
    "v"
   ],
   [
    "ziņā",
    "charge, care",
    "n"
   ],
   [
    "akcents",
    "accent",
    "n"
   ],
   [
    "izruna",
    "pronunciation",
    "n"
   ],
   [
    "nogalē",
    "at the end",
    "n"
   ],
   [
    "pacietīga",
    "patient",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register at C1: tu forms and jūs forms in longer statements and commands",
   "summary": "Ir pagājis ilgs laiks, kopš esmu tevi redzējis. to a friend becomes ... jūs redzējis. to a stranger; the command Netici becomes Izvēlieties.",
   "body": [
    "The A2 and B1 units taught tu with esi and jūs with esat, tev against jums, tavs against jūsu, and the imperative -iet. At C1 you keep the match across longer statements with subordinate clauses and choose it from the listener. A near minimal pair shows it: **Ir pagājis ilgs laiks, kopš esmu tevi redzējis.** to a friend and **Ir pagājis ilgs laiks, kopš esmu jūs redzējis.** to a stranger (It's been a long time since I've seen you). Only the object form changes.",
    "Appreciation and questions to a stranger use jūs and jūsu: **Es novērtēju jūsu godīgumu.** (I appreciate your honesty.), **Es apbrīnoju jūsu pārliecību.** (I admire your conviction.) and **Vai jūs šeit dzīvojat jau ilgi?** (Have you lived here long?). With a friend the same kinds of question take tu: **Kur tu devies pagājušās nedēļas nogalē?** (Where did you go last weekend?).",
    "Commands carry the register too. A friend gets the bare imperative: **Netici visam, ko Toms tev saka.** (Don't believe everything Tom tells you.). A stranger gets the -iet form: **Izvēlieties kleitu, kas jums patīk.** (Choose a dress you like.). Note that the relative clause inside the sentence also changes: tev against jums.",
    "Do not mix the two sets in one sentence. In a task with two listeners, such as your friend Tom and a customer, use tu, tev, tevi for the first and jūs, jums, jūsu for the second."
   ],
   "ex": [
    [
     "Ir pagājis ilgs laiks, kopš esmu tevi redzējis.",
     "It's been a long time since I've seen you."
    ],
    [
     "Ir pagājis ilgs laiks, kopš esmu jūs redzējis.",
     "It's been a long time since I've seen you."
    ],
    [
     "Netici visam, ko Toms tev saka.",
     "Don't believe everything Tom tells you."
    ],
    [
     "Izvēlieties kleitu, kas jums patīk.",
     "Choose a dress you like."
    ],
    [
     "Vai jūs šeit dzīvojat jau ilgi?",
     "Have you lived here long?"
    ],
    [
     "Kur tu devies pagājušās nedēļas nogalē?",
     "Where did you go last weekend?"
    ]
   ],
   "drills": [
    [
     "Tell a friend that it has been a long time since you saw him.",
     [
      "Ir pagājis ilgs laiks, kopš esmu tevi redzējis."
     ]
    ],
    [
     "Tell a stranger politely that it has been a long time since you saw him.",
     [
      "Ir pagājis ilgs laiks, kopš esmu jūs redzējis."
     ]
    ],
    [
     "Tell a friend not to believe everything Tom tells him.",
     [
      "Netici visam, ko Toms tev saka."
     ]
    ],
    [
     "Tell a customer politely to choose a dress she likes.",
     [
      "Izvēlieties kleitu, kas jums patīk."
     ]
    ],
    [
     "Ask a stranger politely whether he has lived here long.",
     [
      "Vai jūs šeit dzīvojat jau ilgi?"
     ]
    ],
    [
     "Tell a stranger you appreciate his honesty.",
     [
      "Es novērtēju jūsu godīgumu."
     ]
    ]
   ],
   "mistake": [
    "Netici kleitu, kas jums patīk. (to a customer)",
    "Izvēlieties kleitu, kas jums patīk.",
    "A customer you do not know gets the -iet command and jums; the bare imperative is for a friend."
   ]
  },
  "dialogue": {
   "title": "A stranger, a friend and a customer",
   "lines": [
    [
     "A",
     "Vai jūs šeit dzīvojat jau ilgi?",
     "Have you lived here long?"
    ],
    [
     "B",
     "Ir pagājis ilgs laiks, kopš esmu jūs redzējis.",
     "It's been a long time since I've seen you."
    ],
    [
     "A",
     "Es novērtēju jūsu godīgumu.",
     "I appreciate your honesty."
    ],
    [
     "B",
     "Tom, vai tu guli?",
     "Are you sleeping, Tom?"
    ],
    [
     "A",
     "Izvēlieties kleitu, kas jums patīk.",
     "Choose a dress you like."
    ],
    [
     "B",
     "Netici visam, ko Toms tev saka.",
     "Don't believe everything Tom tells you."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does B use to Tom?",
     "a": [
      "tu",
      "the informal one"
     ]
    },
    {
     "q": "What does A appreciate in line 3?",
     "a": [
      "honesty",
      "B's honesty"
     ]
    }
   ]
  },
  "text": {
   "title": "Two short notes",
   "kind": "Letter",
   "paras": [
    [
     "Es novērtēju jūsu godīgumu. Es apbrīnoju jūsu pārliecību.",
     "I appreciate your honesty. I admire your conviction."
    ],
    [
     "Tavs kaķis ir pārāk resns. Es tev piezvanīšu no rīta.",
     "Your cat is too fat. I'll give you a call in the morning."
    ],
    [
     "Izvēlieties kleitu, kas jums patīk. Netici visam, ko Toms tev saka.",
     "Choose a dress you like. Don't believe everything Tom tells you."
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
     "q": "Which paragraph uses jūsu?",
     "a": [
      "the first",
      "first"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note in two parts. First write to a stranger: ask whether he has lived here long, say you appreciate his honesty and that you admire his conviction, using jūs and jūsu. Then write two lines to your friend Tom with tu: ask him whether he is sleeping and say you will call him in the morning. Keep jūs forms in the first part and tu forms in the second, and do not mix them inside one sentence. Write about four or five short sentences using frames from this unit and the examples. A good answer chooses the frame from the listener.",
   "sub": "Uses jūs, jūsu for the stranger and tu, tev for Tom.",
   "use": [
    "godīgumu",
    "pārliecību"
   ],
   "model": [
    "Vai jūs šeit dzīvojat jau ilgi? Es novērtēju jūsu godīgumu. Es apbrīnoju jūsu pārliecību. Tom, vai tu guli? Es tev piezvanīšu no rīta.",
    "The model uses jūs and jūsu for the stranger and tu and tev for Tom."
   ]
  },
  "situations": [
   {
    "prompt": "At a meeting a colleague you hardly know has told you the truth. Tell him politely that you appreciate his honesty.",
    "criteria": [
     "Uses jūsu, not tavu",
     "Names the honesty (godīgumu)"
    ],
    "model": [
     "Es novērtēju jūsu godīgumu.",
     "I appreciate your honesty."
    ],
    "evidence": [
     "Es novērtēju jūsu godīgumu.",
     "I appreciate your honesty."
    ]
   },
   {
    "prompt": "You work in a dress shop and a customer you do not know is looking around. Politely tell her to choose a dress she likes.",
    "criteria": [
     "Uses the polite command ending -ieties (izvēlieties)",
     "Uses jums in the relative clause"
    ],
    "model": [
     "Izvēlieties kleitu, kas jums patīk.",
     "Choose a dress you like."
    ],
    "evidence": [
     "Izvēlieties kleitu, kas jums patīk.",
     "Choose a dress you like."
    ]
   },
   {
    "prompt": "Your friend is about to repeat gossip and a stranger stands next to you. Tell the friend not to believe everything Tom tells him, then ask the stranger politely whether he has lived here long.",
    "criteria": [
     "Uses the bare imperative and tev for the friend",
     "Uses jūs for the stranger",
     "Switches forms between the two sentences"
    ],
    "model": [
     "Netici visam, ko Toms tev saka. Vai jūs šeit dzīvojat jau ilgi?",
     "Don't believe everything Tom tells you. Have you lived here long?"
    ],
    "evidence": [
     "Vai jūs šeit dzīvojat jau ilgi?",
     "Have you lived here long?"
    ]
   }
  ]
 }
]);
