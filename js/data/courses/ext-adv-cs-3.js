import { advBlock } from './_adv.js';

// Czech B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CS_3 = advBlock('cs', 39, [
 {
  "level": "C1",
  "title": "Informal and formal register: ty and vy in advice, offers and commands",
  "goal": "Keep ty (jsi, -š, -i) or vy (jste, -te) consistent through advice, offers and commands in longer sentences.",
  "can": [
   "Say S Tomem jsi mluvit neměl to a friend and S Tomem jste mluvit neměli politely",
   "Choose Řekni / Řekněte, chceš / chcete, můžeš / můžete",
   "Switch register inside one task"
  ],
  "words": [
   [
    "chyba",
    "mistake",
    "n"
   ],
   [
    "zůstat",
    "to stay",
    "v"
   ],
   [
    "noc",
    "night",
    "n"
   ],
   [
    "vzít",
    "to take",
    "v"
   ],
   [
    "potřebuješ",
    "you need (informal)",
    "v"
   ],
   [
    "ihned",
    "immediately",
    "adv"
   ],
   [
    "přijít",
    "to come",
    "v"
   ],
   [
    "pravdu",
    "truth (accusative)",
    "n"
   ],
   [
    "nechali",
    "left (plural, polite)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Ty and vy: advice, permission and commands",
   "summary": "A friend hears S Tomem jsi mluvit neměl; someone you address as vy hears S Tomem jste mluvit neměli (You shouldn't have talked to Tom).",
   "body": [
    "The course already teaches ty and vy, the -te imperative and byste. Here the register runs through longer sentences. Compare **S Tomem jsi mluvit neměl** with **S Tomem jste mluvit neměli**: the auxiliary (jsi / jste) and the participle (neměl / neměli) change together. Likewise **Měl jsi přijít včera** and **Neměli jste to Tomovi dělat**.",
    "Questions and permission follow: **Kam chceš jít?** and **Chceš vědět, kdo to udělal?** to a friend; **Kam chcete jet?** and **Chcete mluvit?** to vy. **Můžeš si vzít Tomovo auto** (informal) against **Můžete tady zůstat přes noc** (polite).",
    "Commands change ending: **Řekni Tomovi, co potřebuješ** and **Prosím, řekni mi pravdu** for ty; **Řekněte jim, že to byla chyba** and **Ihned mi to dejte** for vy. A request to vy is often softened with prosím: **Můžete mi prosím říct proč?**.",
    "Short questions show jsi and jste: **Řekni mi, kde jsi** against **Odkud jste?**. In a task with two people, keep each person's forms apart."
   ],
   "ex": [
    [
     "S Tomem jsi mluvit neměl.",
     "You shouldn't have talked to Tom."
    ],
    [
     "S Tomem jste mluvit neměli.",
     "You shouldn't have talked to Tom."
    ],
    [
     "Kam chceš jít?",
     "Where do you want to go?"
    ],
    [
     "Kam chcete jet?",
     "Where do you want to go?"
    ],
    [
     "Řekni Tomovi, co potřebuješ.",
     "Tell Tom what you need."
    ],
    [
     "Řekněte jim, že to byla chyba.",
     "Tell them it was a mistake."
    ]
   ],
   "drills": [
    [
     "Say in Czech (to a friend): You shouldn't have talked to Tom.",
     [
      "S Tomem jsi mluvit neměl."
     ]
    ],
    [
     "Say in Czech (politely): You shouldn't have talked to Tom.",
     [
      "S Tomem jste mluvit neměli."
     ]
    ],
    [
     "Say in Czech (to a friend): Where do you want to go?",
     [
      "Kam chceš jít?"
     ]
    ],
    [
     "Say in Czech (politely): Where do you want to go?",
     [
      "Kam chcete jet?"
     ]
    ],
    [
     "Say in Czech (to a friend): Tell Tom what you need.",
     [
      "Řekni Tomovi, co potřebuješ."
     ]
    ],
    [
     "Say in Czech (politely): Tell them it was a mistake.",
     [
      "Řekněte jim, že to byla chyba."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend and a stranger",
   "lines": [
    [
     "A",
     "Kam chceš jít?",
     "Where do you want to go?"
    ],
    [
     "B",
     "Měl jsi přijít včera, ne dnes.",
     "You were supposed to come yesterday, not today."
    ],
    [
     "A",
     "Prosím, řekni mi pravdu.",
     "Tell me the truth, please."
    ],
    [
     "B",
     "Můžete mi prosím říct proč?",
     "Can you please tell me why?"
    ],
    [
     "A",
     "Odkud jste?",
     "Where are you from?"
    ],
    [
     "B",
     "Můžete tady zůstat přes noc.",
     "You can stay here for the night."
    ]
   ],
   "qs": [
    {
     "q": "Which verb form does A use in the first line?",
     "a": [
      "chceš (informal)",
      "ty"
     ]
    },
    {
     "q": "Which question does B ask politely?",
     "a": [
      "Can you please tell me why?",
      "Můžete mi prosím říct proč"
     ]
    }
   ]
  },
  "text": {
   "title": "Ty and vy",
   "kind": "Letter",
   "paras": [
    [
     "S Tomem jsi mluvit neměl. Řekni Tomovi, co potřebuješ.",
     "You shouldn't have talked to Tom. Tell Tom what you need."
    ],
    [
     "S Tomem jste mluvit neměli. Řekněte jim, že to byla chyba.",
     "You shouldn't have talked to Tom. Tell them it was a mistake."
    ],
    [
     "Můžeš si vzít Tomovo auto. Můžete tady zůstat přes noc.",
     "You can take Tom's car. You can stay here for the night."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses the polite plural participle?",
     "a": [
      "The second",
      "neměli"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six sentences: tell a friend what they should not have done and ask where they want to go (ty forms), then do the same for a guest you address as vy.",
   "sub": "Friend part uses ty forms; guest part uses vy forms; no mixing.",
   "use": [
    "pravdu",
    "zůstat",
    "chyba"
   ],
   "model": [
    "S Tomem jsi mluvit neměl. Kam chceš jít? Prosím, řekni mi pravdu. S Tomem jste mluvit neměli. Kam chcete jet? Můžete tady zůstat přes noc. Řekněte jim, že to byla chyba.",
    "You shouldn't have talked to Tom. Where do you want to go? Tell me the truth, please. You shouldn't have talked to Tom. Where do you want to go? You can stay here for the night. Tell them it was a mistake. (The model gives the friend ty forms and the guest vy forms)"
   ]
  },
  "situations": [
   {
    "prompt": "You tell someone you address as vy that they should not have talked to Tom.",
    "criteria": [
     "Uses jste and neměli",
     "Does not use jsi or neměl"
    ],
    "model": [
     "S Tomem jste mluvit neměli.",
     "You shouldn't have talked to Tom."
    ],
    "evidence": [
     "S Tomem jste mluvit neměli.",
     "You shouldn't have talked to Tom."
    ]
   },
   {
    "prompt": "You tell your close friend that they should not have talked to Tom.",
    "criteria": [
     "Uses jsi and neměl",
     "Does not use jste"
    ],
    "model": [
     "S Tomem jsi mluvit neměl.",
     "You shouldn't have talked to Tom."
    ],
    "evidence": [
     "S Tomem jsi mluvit neměl.",
     "You shouldn't have talked to Tom."
    ]
   },
   {
    "prompt": "You ask a visitor you address as vy where they want to go.",
    "criteria": [
     "Uses chcete, not chceš",
     "Asks Kam"
    ],
    "model": [
     "Kam chcete jet?",
     "Where do you want to go?"
    ],
    "evidence": [
     "Kam chcete jet?",
     "Where do you want to go?"
    ]
   },
   {
    "prompt": "You ask your friend to tell the truth, please.",
    "criteria": [
     "Uses the command řekni, not řekněte",
     "Uses prosím"
    ],
    "model": [
     "Prosím, řekni mi pravdu.",
     "Tell me the truth, please."
    ],
    "evidence": [
     "Prosím, řekni mi pravdu.",
     "Tell me the truth, please."
    ]
   },
   {
    "prompt": "In one task: ask your friend to tell you the truth, please, then ask a stranger whom you address as vy whether they can please tell you why.",
    "criteria": [
     "Friend part uses řekni",
     "Stranger part uses Můžete",
     "Does not mix the two registers"
    ],
    "model": [
     "Prosím, řekni mi pravdu. Můžete mi prosím říct proč?",
     "Tell me the truth, please. Can you please tell me why?"
    ],
    "evidence": [
     "Můžete mi prosím říct proč?",
     "Can you please tell me why?"
    ]
   }
  ]
 }
]);
