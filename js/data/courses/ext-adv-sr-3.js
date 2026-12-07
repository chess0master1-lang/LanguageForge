import { advBlock } from './_adv.js';

// Serbian B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SR_3 = advBlock('sr', 40, [
 {
  "level": "C1",
  "title": "Register: ti or Vi in longer questions, commands and offers",
  "goal": "Keep ti or Vi consistent through the pronoun, the verb ending and the command in longer sentences.",
  "can": [
   "Say Reci mi šta si napisao to a friend and Recite mi šta ste napisali politely",
   "Choose Pogledaj / Pogledajte, dođi / dođite, treba ti / treba Vam",
   "Switch register inside one task"
  ],
  "words": [
   [
    "napisao",
    "wrote (masculine)",
    "v"
   ],
   [
    "napisali",
    "wrote (plural, polite)",
    "v"
   ],
   [
    "pojeo",
    "ate (masculine)",
    "v"
   ],
   [
    "jeli",
    "ate (plural, polite)",
    "v"
   ],
   [
    "pozovite",
    "call (polite command)",
    "v"
   ],
   [
    "pogledajte",
    "look (polite command)",
    "v"
   ],
   [
    "opet",
    "again",
    "adv"
   ],
   [
    "pričali",
    "talked (plural, polite)",
    "v"
   ],
   [
    "svima",
    "to all",
    "pron"
   ],
   [
    "nešto",
    "something",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Ti or Vi through questions, commands and thanks",
   "summary": "A friend hears Reci mi šta si napisao; a person you address as Vi hears Recite mi šta ste napisali (Tell me what you wrote).",
   "body": [
    "The course already teaches ti and Vi. Here the register must run through the whole sentence. Compare **Reci mi šta si napisao** with **Recite mi šta ste napisali**: the command (reci / recite), the auxiliary (si / ste) and the participle (napisao / napisali) all change together.",
    "Questions with da li show the same split: **Da li si pojeo nešto?** (friend) and **Da li ste jeli nešto?** (polite). Offers do too: **Ako ti treba pomoć, reci mi** to a friend, **Pozovite me ako Vam treba još nešto** to someone you address as Vi.",
    "Short commands: **Pogledaj opet** and **Molim te, dođi** for ti; **Pogledajte opet** and **Molim vas, dođite** for Vi. The same applies to **Samo mi reci da si dobro** and **Samo mi reci da ste dobro**.",
    "Thanks follow the pronoun: **Hvala ti puno!** to a friend, **Hvala vam svima na tome** politely. In a task with two people, keep each person's forms apart."
   ],
   "ex": [
    [
     "Reci mi šta si napisao.",
     "Tell me what you wrote."
    ],
    [
     "Recite mi šta ste napisali.",
     "Tell me what you wrote."
    ],
    [
     "Da li si pojeo nešto?",
     "Have you eaten anything?"
    ],
    [
     "Da li ste jeli nešto?",
     "Have you eaten anything?"
    ],
    [
     "Ako ti treba pomoć, reci mi.",
     "If you need help, let me know."
    ],
    [
     "Pozovite me ako Vam treba još nešto.",
     "Call me again if you need more help."
    ]
   ],
   "drills": [
    [
     "Say in Serbian (to a friend): Tell me what you wrote.",
     [
      "Reci mi šta si napisao."
     ]
    ],
    [
     "Say in Serbian (politely): Tell me what you wrote.",
     [
      "Recite mi šta ste napisali."
     ]
    ],
    [
     "Say in Serbian (to a friend): Check again.",
     [
      "Pogledaj opet."
     ]
    ],
    [
     "Say in Serbian (politely): Check again.",
     [
      "Pogledajte opet."
     ]
    ],
    [
     "Say in Serbian (to a friend): Please come.",
     [
      "Molim te, dođi."
     ]
    ],
    [
     "Say in Serbian (politely): Please come.",
     [
      "Molim vas, dođite."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend and a guest",
   "lines": [
    [
     "A",
     "Da li si pojeo nešto?",
     "Have you eaten anything?"
    ],
    [
     "B",
     "Da li ste jeli nešto?",
     "Have you eaten anything?"
    ],
    [
     "A",
     "Ako ti treba pomoć, reci mi.",
     "If you need help, let me know."
    ],
    [
     "B",
     "Pozovite me ako Vam treba još nešto.",
     "Call me again if you need more help."
    ],
    [
     "A",
     "Molim te, dođi.",
     "Please come."
    ],
    [
     "B",
     "Molim vas, dođite.",
     "Please come."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does A use in the first line?",
     "a": [
      "ti (informal)",
      "si"
     ]
    },
    {
     "q": "What does B use in the second line?",
     "a": [
      "The polite form (ste)",
      "Vi"
     ]
    }
   ]
  },
  "text": {
   "title": "Ti and Vi in a letter",
   "kind": "Letter",
   "paras": [
    [
     "Reci mi šta si napisao. Pogledaj opet.",
     "Tell me what you wrote. Check again."
    ],
    [
     "Recite mi šta ste napisali. Pogledajte opet.",
     "Tell me what you wrote. Check again."
    ],
    [
     "Hvala ti puno! Hvala vam svima na tome.",
     "Thank you very much! Thank you all for that."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses the polite plural command?",
     "a": [
      "The second",
      "recite"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 120–150 words in two short messages about texts for a school magazine: ask a friend what they wrote and ask them to look again (ti forms), then ask a guest you address politely what they wrote and ask them to look again (Vi forms).",
   "sub": "Friend part uses ti forms; guest part uses Vi forms; no mixing.",
   "use": [
    "pogledajte",
    "opet",
    "napisali"
   ],
   "model": [
    "Zdravo, Marko! Reci mi šta si napisao za naš časopis. Pročitala sam prvu stranu i mnogo mi se sviđa, ali mislim da si na kraju napravio grešku. Pogledaj opet poslednju rečenicu, molim te. Ako ti treba pomoć, pozovi me večeras. Možeš i da dođeš kod mene, pa ćemo zajedno da završimo tvoj tekst. Ponesi svoj računar, jer moj ne radi. Vidimo se! Dobar dan, gospodine Petroviću! Hvala Vam što ste pisali za naš časopis. Molim Vas, recite mi šta ste napisali na drugoj strani, jer ne mogu da pročitam dve reči. Pogledajte opet i datum: da li ste mislili na maj ili na mart? Ako Vam treba još vremena, slobodno mi javite. Ako ste u petak slobodni, dođite u školu da zajedno pogledamo Vaš tekst. Bila bih Vam veoma zahvalna. Doviđenja!",
    "The first message keeps ti forms (reci, pogledaj, ti, tvoj), the second keeps Vi forms (recite, pogledajte, Vam, Vaš) with a capital letter, and the greetings and farewells match: zdravo and vidimo se, dobar dan and doviđenja."
   ]
  },
  "situations": [
   {
    "prompt": "You ask a guest, whom you address as Vi, to tell you what they wrote.",
    "criteria": [
     "Uses Recite, not Reci",
     "Uses ste napisali, not si napisao"
    ],
    "model": [
     "Recite mi šta ste napisali.",
     "Tell me what you wrote."
    ],
    "evidence": [
     "Recite mi šta ste napisali.",
     "Tell me what you wrote."
    ]
   },
   {
    "prompt": "You ask your close friend to tell you what they wrote.",
    "criteria": [
     "Uses Reci, not Recite",
     "Uses si napisao"
    ],
    "model": [
     "Reci mi šta si napisao.",
     "Tell me what you wrote."
    ],
    "evidence": [
     "Reci mi šta si napisao.",
     "Tell me what you wrote."
    ]
   },
   {
    "prompt": "You offer a hotel guest, whom you address as Vi, further help.",
    "criteria": [
     "Uses Pozovite, not Pozovi",
     "Uses Vam, not ti"
    ],
    "model": [
     "Pozovite me ako Vam treba još nešto.",
     "Call me again if you need more help."
    ],
    "evidence": [
     "Pozovite me ako Vam treba još nešto.",
     "Call me again if you need more help."
    ]
   },
   {
    "prompt": "You offer your friend help if they need it.",
    "criteria": [
     "Uses ti treba",
     "Uses the command reci"
    ],
    "model": [
     "Ako ti treba pomoć, reci mi.",
     "If you need help, let me know."
    ],
    "evidence": [
     "Ako ti treba pomoć, reci mi.",
     "If you need help, let me know."
    ]
   },
   {
    "prompt": "In one task: ask your friend to check again, then ask a stranger whom you address as Vi whether they can give you a hand.",
    "criteria": [
     "Friend part uses Pogledaj",
     "Stranger part uses Možete li",
     "Does not mix the two registers"
    ],
    "model": [
     "Pogledaj opet. Možete li da nam pomognete?",
     "Check again. Can you give us a hand?"
    ],
    "evidence": [
     "Možete li da nam pomognete?",
     "Can you give us a hand?"
    ]
   }
  ]
 }
]);
