import { advBlock } from './_adv.js';

// Malagasy B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MG_3 = advBlock('mg', 35, [
 {
  "level": "C1",
  "title": "Register in practice: azafady, tompoko and plain words in one exchange",
  "goal": "Choose between a plain command or statement and a polite one with azafady or tompoko, pick the right greeting for a friend or a guest, and switch inside one task.",
  "can": [
   "I can order politely with Kafe iray sy mofo gasy, azafady. and ask Azafady, azo sotroina ve ny rano eto?",
   "I can invite with Mandrosoa tompoko ô! and greet a friend with Faly miarahaba anao, ra-namana!",
   "I can switch between friendly and polite wording inside one task."
  ],
  "words": [
   [
    "mofo gasy",
    "mofo gasy (Malagasy bread)",
    "n"
   ],
   [
    "hihaona",
    "to meet",
    "v"
   ],
   [
    "vaovao",
    "new",
    "adj"
   ],
   [
    "zava-drehetra",
    "everything",
    "n"
   ],
   [
    "mandry",
    "to sleep",
    "v"
   ],
   [
    "eto",
    "here",
    "adv"
   ],
   [
    "ramatoa",
    "Mrs, madam",
    "n"
   ],
   [
    "andriamatoa",
    "Mr, sir",
    "n"
   ],
   [
    "sakaiza",
    "friend",
    "n"
   ],
   [
    "mankasitraka",
    "to be grateful",
    "v"
   ],
   [
    "salama",
    "safe, well",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Plain or polite: azafady and tompoko inside one exchange",
   "summary": "Avia, mipetraha, azafady. adds azafady to plain commands, and Mandrosoa tompoko ô! invites a guest politely.",
   "body": [
    "The course already teaches the polite words **azafady** and **tompoko** and the friendly greetings. This unit applies them to a whole exchange, where you decide what to soften. **Avia, mipetraha, azafady.** (Come in and sit down, please.) adds azafady to two plain commands, **avia** and **mipetraha**, and **Kafe iray sy mofo gasy, azafady.** (One coffee and mofo gasy, please.) softens an order the same way.",
    "Azafady also opens a polite question to a stranger: **Azafady, azo sotroina ve ny rano eto?** (Excuse me, can the water here be drunk?). A guest is invited with **Mandrosoa tompoko ô!** (Come in!), which uses tompoko.",
    "Plain wording stays for reassurance and friendly talk: **Aza manahy, ho tsara ny zava-drehetra.** (Don’t worry, everything will be fine.). Friends are greeted with **Faly miarahaba anao, ra-namana!** (Hello, my friend!), while **Manao ahoana ny fahasalamanao?** (literally, how is your health?) is the fuller greeting.",
    "When one task has two listeners, choose the wording for each sentence: azafady and tompoko for the guest or stranger, the friendly greeting for the friend. A bare order such as **avia** or **mipetraha** is not softened until azafady is added."
   ],
   "ex": [
    [
     "Avia, mipetraha, azafady.",
     "Come in and sit down, please. (azafady)"
    ],
    [
     "Kafe iray sy mofo gasy, azafady.",
     "One coffee and mofo gasy, please. (azafady)"
    ],
    [
     "Azafady, azo sotroina ve ny rano eto?",
     "Excuse me, can the water here be drunk? (azafady)"
    ],
    [
     "Mandrosoa tompoko ô!",
     "Come in! (polite, with tompoko)"
    ],
    [
     "Aza manahy, ho tsara ny zava-drehetra.",
     "Don’t worry, everything will be fine. (plain reassurance)"
    ],
    [
     "Faly miarahaba anao, ra-namana!",
     "Hello, my friend! (friendly)"
    ]
   ],
   "drills": [
    [
     "Order politely with azafady: one coffee and mofo gasy.",
     [
      "Kafe iray sy mofo gasy, azafady."
     ]
    ],
    [
     "Invite a guest in politely with tompoko.",
     [
      "Mandrosoa tompoko ô!"
     ]
    ],
    [
     "Ask a stranger politely, with azafady, whether the water here can be drunk.",
     [
      "Azafady, azo sotroina ve ny rano eto?"
     ]
    ],
    [
     "Greet a friend warmly: Hello, my friend!",
     [
      "Faly miarahaba anao, ra-namana!"
     ]
    ],
    [
     "Reassure someone: Don’t worry, everything will be fine.",
     [
      "Aza manahy, ho tsara ny zava-drehetra."
     ]
    ],
    [
     "Say politely to a guest: Come in and sit down, please.",
     [
      "Avia, mipetraha, azafady."
     ]
    ]
   ],
   "mistake": [
    "Kafe iray sy mofo gasy.",
    "Kafe iray sy mofo gasy, azafady.",
    "Without azafady the order is bare; add azafady to ask politely."
   ]
  },
  "dialogue": {
   "title": "At a small café",
   "lines": [
    [
     "A",
     "Mandrosoa tompoko ô!",
     "Come in!"
    ],
    [
     "B",
     "Kafe iray sy mofo gasy, azafady.",
     "One coffee and mofo gasy, please."
    ],
    [
     "A",
     "Avia, mipetraha, azafady.",
     "Come in and sit down, please."
    ],
    [
     "B",
     "Azafady, azo sotroina ve ny rano eto?",
     "Excuse me, can the water here be drunk?"
    ],
    [
     "A",
     "Eny.",
     "Yes."
    ],
    [
     "B",
     "Misaotra betsaka!",
     "Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "Which word does the customer use to order politely?",
     "a": [
      "azafady"
     ]
    },
    {
     "q": "What does the customer ask about?",
     "a": [
      "the water",
      "whether the water can be drunk"
     ]
    }
   ]
  },
  "text": {
   "title": "Three short notes: a friend, a guest and a café",
   "kind": "Letter",
   "paras": [
    [
     "Faly miarahaba anao, ra-namana! Manao ahoana e!",
     "Hello, my friend! Good day! (to a friend)"
    ],
    [
     "Mandrosoa tompoko ô! Manao ahoana ny fahasalamanao?",
     "Come in! How are you? (polite, with tompoko)"
    ],
    [
     "Avia, mipetraha, azafady. Misaotra betsaka!",
     "Come in and sit down, please. Thank you very much! (polite)"
    ]
   ],
   "qs": [
    {
     "q": "Which note greets a friend?",
     "a": [
      "the first",
      "the first note"
     ]
    },
    {
     "q": "Which word makes the third note polite?",
     "a": [
      "azafady"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences for a small café. Greet a friend warmly, invite a guest in politely with tompoko, order politely with azafady and thank them.",
   "sub": "A good answer uses the friendly greeting for the friend, tompoko and azafady for the polite parts, and does not leave the order bare.",
   "use": [],
   "model": [
    "Faly miarahaba anao, ra-namana! Mandrosoa tompoko ô! Kafe iray sy mofo gasy, azafady. Misaotra betsaka!",
    "It greets the friend warmly, invites politely with tompoko, orders with azafady and thanks."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a café and speak to the waiter, whom you do not know. Order one coffee and mofo gasy politely.",
    "criteria": [
     "Uses azafady",
     "Does not give a bare order"
    ],
    "model": [
     "Kafe iray sy mofo gasy, azafady.",
     "One coffee and mofo gasy, please."
    ],
    "evidence": [
     "Kafe iray sy mofo gasy, azafady.",
     "One coffee and mofo gasy, please."
    ]
   },
   {
    "prompt": "You stop a stranger in the street. Ask politely whether the water here can be drunk.",
    "criteria": [
     "Opens with azafady",
     "Asks with ve"
    ],
    "model": [
     "Azafady, azo sotroina ve ny rano eto?",
     "Excuse me, can the water here be drunk?"
    ],
    "evidence": [
     "Azafady, azo sotroina ve ny rano eto?",
     "Excuse me, can the water here be drunk?"
    ]
   },
   {
    "prompt": "Greet your friend warmly, then invite a guest politely into the house.",
    "criteria": [
     "Uses the friendly greeting with anao and ra-namana",
     "Uses tompoko for the guest",
     "Switches register between the two sentences"
    ],
    "model": [
     "Faly miarahaba anao, ra-namana! Mandrosoa tompoko ô!",
     "Hello, my friend! Come in!"
    ],
    "evidence": [
     "Faly miarahaba anao, ra-namana! Mandrosoa tompoko ô!",
     "Hello, my friend! Come in!"
    ]
   }
  ]
 }
]);
