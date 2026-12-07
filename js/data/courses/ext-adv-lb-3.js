import { advBlock } from './_adv.js';

// Luxembourgish B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LB_3 = advBlock('lb', 35, [
 {
  "level": "C1",
  "title": "Register in practice: du and formal Dir across a whole exchange",
  "goal": "Keep du or formal Dir consistent in pronoun, verb form, possessive and object through a whole exchange, and switch when the listener changes.",
  "can": [
   "I can ask Wou bass du gebuer? to a friend and Wou sidd Dir gebuer? formally.",
   "I can ask Hues du däi Koffer scho gepaakt? and Hutt Dir Äre Koffer scho gepaak? with matching forms.",
   "I can say Ech hunn dech am Park gesinn and Ech hunn Iech am Park gesinn, and switch inside one task."
  ],
  "words": [
   [
    "Koffer",
    "suitcase",
    "n"
   ],
   [
    "gebuer",
    "born",
    "adj"
   ],
   [
    "gepaak",
    "packed (after Dir)",
    "v"
   ],
   [
    "iwwerhaapt",
    "at all, anyway",
    "adv"
   ],
   [
    "schwätzt",
    "you speak (formal)",
    "v"
   ],
   [
    "braucht",
    "you need (formal)",
    "v"
   ],
   [
    "mengt",
    "you think (formal)",
    "v"
   ],
   [
    "Zäit",
    "time",
    "n"
   ]
  ],
  "grammar": {
   "title": "Choosing du or formal Dir across a whole exchange",
   "summary": "Wou bass du gebuer? asks a friend and Wou sidd Dir gebuer? asks someone you address formally.",
   "body": [
    "The course already teaches informal **du** and formal **Dir**. This unit applies the pair to longer exchanges, where the pronoun, the verb form, the possessive and the object must agree with the listener. Compare **Wou bass du gebuer?** (Where were you born?, to a friend) with **Wou sidd Dir gebuer?** (the same question, formal): bass goes with du and sidd goes with Dir.",
    "The possessive and the object follow the pronoun. **Hues du däi Koffer scho gepaakt?** (Have you packed your suitcase yet?) uses däi with du, while **Hutt Dir Äre Koffer scho gepaak?** uses Äre with Dir. In the same way **Ech hunn dech am Park gesinn.** (I saw you in the park.) becomes **Ech hunn Iech am Park gesinn.** for the formal listener.",
    "Formal questions keep Dir after the verb and use the -t ending: **Schwätzt Dir Lëtzebuergesch?** (Do you speak Luxembourgish?), **Braucht Dir méi Zäit?** (Do you need more time?), **Wéi mengt Dir dat?** (What do you think of that?). A formal helper asks **Wéi kann ech Iech hëllefen?** (How can I help you?), against **Wéi kann ech dir hëllefen?** to a friend.",
    "When one task has two listeners, choose the form for each sentence and do not mix them: **Ech verstinn Iech net.** (I do not understand you.) is formal, **Bass du scho fäerdeg?** (Are you finished already?) is for a friend."
   ],
   "ex": [
    [
     "Wou bass du gebuer?",
     "Where were you born? (to a friend)"
    ],
    [
     "Wou sidd Dir gebuer?",
     "Where were you born? (formal)"
    ],
    [
     "Hues du däi Koffer scho gepaakt?",
     "Have you packed your suitcase yet? (to a friend)"
    ],
    [
     "Hutt Dir Äre Koffer scho gepaak?",
     "Have you packed your suitcase yet? (formal)"
    ],
    [
     "Ech hunn dech am Park gesinn.",
     "I saw you in the park. (to a friend)"
    ],
    [
     "Ech hunn Iech am Park gesinn.",
     "I saw you in the park. (formal)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: Where were you born?",
     [
      "Wou bass du gebuer?"
     ]
    ],
    [
     "Ask someone you address formally: Where were you born?",
     [
      "Wou sidd Dir gebuer?"
     ]
    ],
    [
     "Ask a friend whether he has packed his suitcase yet.",
     [
      "Hues du däi Koffer scho gepaakt?"
     ]
    ],
    [
     "Ask someone formally whether she has packed her suitcase yet.",
     [
      "Hutt Dir Äre Koffer scho gepaak?"
     ]
    ],
    [
     "Tell someone you address formally that you saw them in the park.",
     [
      "Ech hunn Iech am Park gesinn."
     ]
    ],
    [
     "Ask someone formally: Do you speak Luxembourgish?",
     [
      "Schwätzt Dir Lëtzebuergesch?"
     ]
    ]
   ],
   "mistake": [
    "Wou sidd du gebuer?",
    "Wou bass du gebuer?",
    "The verb must match the pronoun: bass goes with du, sidd goes with Dir."
   ]
  },
  "dialogue": {
   "title": "Two adults meet in the park",
   "lines": [
    [
     "A",
     "Moien! Ech hunn Iech am Park gesinn.",
     "Hello! I saw you in the park."
    ],
    [
     "B",
     "Moien. Wunnt Dir hei?",
     "Hello. Do you live here?"
    ],
    [
     "A",
     "Jo. Ech wunnen zu Esch.",
     "Yes. I live in Esch."
    ],
    [
     "B",
     "Wou sidd Dir gebuer?",
     "Where were you born?"
    ],
    [
     "A",
     "Ech sinn zu Esch gebuer.",
     "I was born in Esch."
    ],
    [
     "B",
     "Schwätzt Dir Lëtzebuergesch?",
     "Do you speak Luxembourgish?"
    ],
    [
     "A",
     "Jo, ech schwätzen Lëtzebuergesch.",
     "Yes, I speak Luxembourgish."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun do both speakers use for each other?",
     "a": [
      "Dir",
      "the formal Dir"
     ]
    },
    {
     "q": "Where does the second speaker live?",
     "a": [
      "in Esch",
      "Esch"
     ]
    }
   ]
  },
  "text": {
   "title": "Two cards before a trip: a friend and a guest",
   "kind": "Letter",
   "paras": [
    [
     "Wou bass du gebuer? Hues du däi Koffer scho gepaakt?",
     "Where were you born? Have you packed your suitcase yet? (to a friend)"
    ],
    [
     "Wou sidd Dir gebuer? Hutt Dir Äre Koffer scho gepaak?",
     "Where were you born? Have you packed your suitcase yet? (formal)"
    ],
    [
     "Wéi kann ech Iech hëllefen? Braucht Dir méi Zäit?",
     "How can I help you? Do you need more time? (formal)"
    ]
   ],
   "qs": [
    {
     "q": "Which card uses däi?",
     "a": [
      "the first",
      "the first card"
     ]
    },
    {
     "q": "Which word shows the formal possessive on the second card?",
     "a": [
      "Äre"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write what you say to two travellers (100–130 words in all). First ask a friend where he was born and whether he has packed his suitcase, using du forms. Then ask someone you address formally the same questions with Dir forms, and offer help.",
   "sub": "A good answer keeps du, bass, hues and däi for the friend, uses Dir, sidd, hutt and Äre for the formal listener, and does not mix the two.",
   "use": [
    "gebuer",
    "Koffer"
   ],
   "model": [
    "Moien Tom! Wéi geet et dir? Wouhi gees du? Wou bass du gebuer, zu Lëtzebuerg oder an der Belsch? Hues du däi Koffer scho gepaakt? Vergiess däi Pass net! Mäin Zuch fiert an zéng Minutten. Kënns du mat? Hues du Honger? Da kënne mir am Zuch eppes iessen. Gudde Moien, Madame Schneider! Wéi geet et Iech? Wouhi gitt Dir? Wou sidd Dir gebuer? Hutt Dir Äre Koffer scho gepaakt? Vergiesst wannechgelift Äre Pass net. Hutt Dir schonn en Ticket oder soll ech Iech ee kafen? Äre Bus ass nach net do, Dir hutt also nach Zäit. Wëllt Dir e Kaffi drénken? Wann Dir midd sidd, kann ech Äre Koffer droen. Wéi kann ech Iech soss nach hëllefen?",
    "It asks the same questions twice, first with du forms and then with the matching formal Dir forms, and offers help only in the polite part."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older conference guest you do not know. Ask her formally where she was born.",
    "criteria": [
     "Uses Dir with sidd",
     "Does not use du or bass"
    ],
    "model": [
     "Wou sidd Dir gebuer?",
     "Where were you born?"
    ],
    "evidence": [
     "Wou sidd Dir gebuer?",
     "Where were you born?"
    ]
   },
   {
    "prompt": "Your friend is leaving on a trip. Ask him whether he has packed his suitcase yet.",
    "criteria": [
     "Uses du with hues",
     "Uses däi, not Äre"
    ],
    "model": [
     "Hues du däi Koffer scho gepaakt?",
     "Have you packed your suitcase yet?"
    ],
    "evidence": [
     "Hues du däi Koffer scho gepaakt?",
     "Have you packed your suitcase yet?"
    ]
   },
   {
    "prompt": "Tell a stranger that you saw them in the park, then ask your friend where he was born.",
    "criteria": [
     "Uses Iech for the stranger",
     "Uses du and bass for the friend",
     "Switches register between the two sentences"
    ],
    "model": [
     "Ech hunn Iech am Park gesinn. Wou bass du gebuer?",
     "I saw you in the park. Where were you born?"
    ],
    "evidence": [
     "Ech hunn Iech am Park gesinn. Wou bass du gebuer?",
     "I saw you in the park. Where were you born?"
    ]
   }
  ]
 }
]);
