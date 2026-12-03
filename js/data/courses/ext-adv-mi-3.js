import { advBlock } from './_adv.js';

// Māori B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MI_3 = advBlock('mi', 44, [
 {
  "level": "A2",
  "title": "Formal and informal naming: titles versus bare names",
  "goal": "Introduce someone with a title such as Tākuta and talk about a friend by bare name.",
  "can": [
   "I can announce Ka tae mai a Tākuta Rueda.",
   "I can speak of a friend by name: I toro a Tom i tētahi hoa.",
   "I can explain that a is placed before a personal name."
  ],
  "words": [
   [
    "tae mai",
    "arrive",
    "v"
   ],
   [
    "toro",
    "visit",
    "v"
   ],
   [
    "a Tom",
    "Tom (name after a)",
    "phrase"
   ],
   [
    "rangatira",
    "owner, chief",
    "n"
   ],
   [
    "Nau mai",
    "welcome",
    "phrase"
   ],
   [
    "Rueda",
    "Rueda (family name)",
    "n"
   ],
   [
    "Bob",
    "Bob (name)",
    "n"
   ],
   [
    "Emiri",
    "Emily (name)",
    "n"
   ],
   [
    "paingia",
    "be liked, be popular",
    "v"
   ],
   [
    "tētahi",
    "a, some, one",
    "phrase"
   ],
   [
    "tino",
    "very, really",
    "adv"
   ],
   [
    "tana",
    "his, her",
    "phrase"
   ],
   [
    "E mōhio ana ahau",
    "I know",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Titles and bare names",
   "summary": "Ka tae mai a Tākuta Rueda (Dr. Rueda arrives) uses a title; I toro a Tom i tētahi hoa (Tom visited a friend) uses a bare name.",
   "body": [
    "Māori pronouns show no politeness distinction (WALS lists none), so the difference between formal and informal talk about people shows in how they are named. Before a personal name the particle **a** is used.",
    "For someone with a title, the title comes after a and before the family name: **Ka tae mai a Tākuta Rueda.** (Dr. Rueda arrives.). This is the way to announce a doctor.",
    "For a friend or a classmate the bare name follows a: **I toro a Tom i tētahi hoa.** (Tom visited a friend.) and **E paingia ana a Bob ki te kura.** (Bob is popular at school.). Nothing is added before the name.",
    "The word **rangatira** (owner, chief) also names a person of standing, as in **E mōhio ana ahau ki te rangatira.** (I know the owner.). Choose the title for someone you announce formally and the bare name for a friend."
   ],
   "ex": [
    [
     "Ka tae mai a Tākuta Rueda.",
     "Dr. Rueda arrives."
    ],
    [
     "I toro a Tom i tētahi hoa.",
     "Tom visited a friend."
    ],
    [
     "E paingia ana a Bob ki te kura.",
     "Bob is popular at school."
    ],
    [
     "He tino pukumahi a Tom ki tana mahi.",
     "Tom is really good at his job."
    ],
    [
     "E mōhio ana ahau ki te rangatira.",
     "I know the owner."
    ]
   ],
   "drills": [
    [
     "Announce in Māori: Dr. Rueda arrives.",
     [
      "Ka tae mai a Tākuta Rueda."
     ]
    ],
    [
     "Say in Māori, about a friend by his bare name: Tom visited a friend.",
     [
      "I toro a Tom i tētahi hoa."
     ]
    ],
    [
     "Say in Māori, about a classmate by name: Bob is popular at school.",
     [
      "E paingia ana a Bob ki te kura."
     ]
    ],
    [
     "Say in Māori, about Tom by name: Tom is really good at his job.",
     [
      "He tino pukumahi a Tom ki tana mahi."
     ]
    ],
    [
     "Say in Māori: I know the owner.",
     [
      "E mōhio ana ahau ki te rangatira."
     ]
    ]
   ],
   "mistake": [
    "Ka tae mai a Rueda.",
    "Ka tae mai a Tākuta Rueda.",
    "In the attested announcement the title Tākuta stands before the name Rueda; keep it when you announce the doctor."
   ]
  },
  "dialogue": {
   "title": "Names and titles",
   "lines": [
    [
     "A",
     "Nau mai ki Tatoeba!",
     "Welcome to Tatoeba!"
    ],
    [
     "B",
     "Ko Emiri tōku ingoa.",
     "My name is Emily."
    ],
    [
     "A",
     "Ka tae mai a Tākuta Rueda.",
     "Dr. Rueda arrives."
    ],
    [
     "B",
     "E mōhio ana ahau ki te rangatira.",
     "I know the owner."
    ],
    [
     "A",
     "I toro a Tom i tētahi hoa.",
     "Tom visited a friend."
    ],
    [
     "B",
     "He tino pukumahi a Tom ki tana mahi.",
     "Tom is really good at his job."
    ]
   ],
   "qs": [
    {
     "q": "Which person is announced with a title?",
     "a": [
      "Dr. Rueda",
      "Tākuta Rueda"
     ]
    },
    {
     "q": "Who visited a friend?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short Māori sentences. Announce a doctor with the title Tākuta, then say something about a friend by his bare name. Give your own name too. Use the particle a before the names. About 80 words of planning are expected.",
   "sub": "Uses Tākuta with the doctor and a bare name with the friend, always after a.",
   "use": [
    "Rueda"
   ],
   "model": [
    "Ka tae mai a Tākuta Rueda. I toro a Tom i tētahi hoa. He tino pukumahi a Tom ki tana mahi. Ko Emiri tōku ingoa.",
    "Title for the doctor, bare name for the friend."
   ]
  },
  "situations": [
   {
    "prompt": "You announce to a meeting that Dr. Rueda has arrived.",
    "criteria": [
     "Uses the title Tākuta",
     "Puts a before the title"
    ],
    "model": [
     "Ka tae mai a Tākuta Rueda.",
     "Dr. Rueda arrives."
    ],
    "evidence": [
     "Ka tae mai a Tākuta Rueda.",
     "Dr. Rueda arrives."
    ]
   },
   {
    "prompt": "You tell a classmate, by his bare name only, that Tom visited a friend.",
    "criteria": [
     "Uses a Tom with no title",
     "Keeps I toro"
    ],
    "model": [
     "I toro a Tom i tētahi hoa.",
     "Tom visited a friend."
    ],
    "evidence": [
     "I toro a Tom i tētahi hoa.",
     "Tom visited a friend."
    ]
   },
   {
    "prompt": "You tell a friend, by bare name, that Bob is popular at school.",
    "criteria": [
     "Uses a Bob with no title",
     "Keeps E paingia ana"
    ],
    "model": [
     "E paingia ana a Bob ki te kura.",
     "Bob is popular at school."
    ],
    "evidence": [
     "E paingia ana a Bob ki te kura.",
     "Bob is popular at school."
    ]
   }
  ]
 }
]);
