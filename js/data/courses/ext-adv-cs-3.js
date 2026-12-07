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
   "prompt": "Write 100–130 words: tell a friend what they should not have done and ask where they want to go (ty forms), then do the same for a guest you address as vy.",
   "sub": "Friend part uses ty forms; guest part uses vy forms; no mixing.",
   "use": [
    "pravdu",
    "zůstat",
    "chyba"
   ],
   "model": [
    "Petře, s Tomem jsi včera mluvit neměl. Víš přece, že neumí mlčet. Teď už o naší oslavě ví celá firma a překvapení je pryč. Prosím, řekni mi pravdu: co všechno jsi mu řekl? No nic, už se na tebe nezlobím. Kam chceš jít na večeři? Vyber si restauraci, ty je tady znáš lépe než já.\n\nPane Nováku, omlouvám se, ale s Tomem jste o té smlouvě mluvit neměl. Nemohl jste to vědět, a proto to není vaše vina. Kdyby se vás na to někdo ptal, řekněte mu, prosím, že to byla chyba a že ještě není nic rozhodnuto. A teď něco příjemnějšího. Kam chcete jít dnes večer? Jestli jste unavený, můžete tady zůstat přes noc. Pokoj pro hosty je připravený.",
    "Petr, you shouldn't have talked to Tom yesterday. You know he can't keep quiet. Now the whole company knows about our party and the surprise is gone. Please tell me the truth: what exactly did you tell him? Never mind, I'm not angry with you any more. Where do you want to go for dinner? Choose a restaurant, you know them here better than I do. — Mr Novák, I'm sorry, but you shouldn't have talked to Tom about that contract. You couldn't have known, so it isn't your fault. If anyone asks you about it, please tell them that it was a mistake and that nothing has been decided yet. And now something more pleasant. Where do you want to go tonight? If you are tired, you can stay here for the night. The guest room is ready. (The model gives the friend ty forms and the guest vy forms; with one man, vy takes the singular participle: jste … neměl)"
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
