import { advBlock } from './_adv.js';

// Nigerian Pidgin B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PCM_3 = advBlock('pcm', 36, [
 {
  "level": "B1",
  "title": "Register in practice: bare make-command, abeg and ma",
  "goal": "Choose a bare command, a command softened with abeg, or a respectful ma, depending on who you speak to.",
  "can": [
   "I can give a bare command: Make you leave matter for Mathias.",
   "I can soften a request: Abeg try small now.",
   "I can thank a woman respectfully: Thanks ma o."
  ],
  "words": [
   [
    "leave",
    "to leave, to let be",
    "v"
   ],
   [
    "matter",
    "matter, issue",
    "n"
   ],
   [
    "kind",
    "kind, sort",
    "n"
   ],
   [
    "thing",
    "thing",
    "n"
   ],
   [
    "try",
    "to try",
    "v"
   ],
   [
    "better",
    "better",
    "adj"
   ],
   [
    "food",
    "food",
    "n"
   ],
   [
    "next",
    "next",
    "adj"
   ],
   [
    "talk",
    "to talk",
    "v"
   ]
  ],
  "grammar": {
   "title": "Bare command, abeg and ma",
   "summary": "Make you leave matter for Mathias is a bare command; Abeg try small now is the softened version.",
   "body": [
    "A bare command uses **make you**: **Make you leave matter for Mathias.** and the negative **Make you no dey talk dat kind thing.** Among friends it is natural, but it is direct.",
    "To soften a request, put **abeg** in front: **Abeg try small now.** (Please try a little now.) and **Nna, abeg, come chop better food.** (My man, please come and eat better food.)",
    "To show respect to a woman, add **ma**: **Thanks ma o.** and address her as madam: **Madam, I wan make me and you go market next market day.**",
    "Switching register inside one task means choosing for each listener: make you for a friend you are scolding, abeg for a request, ma or madam for a woman you respect."
   ],
   "ex": [
    [
     "Make you leave matter for Mathias.",
     "Leave the matter with Mathias."
    ],
    [
     "Make you no dey talk dat kind thing.",
     "Do not talk that kind of thing."
    ],
    [
     "Abeg try small now.",
     "Please try a little now."
    ],
    [
     "Nna, abeg, come chop better food.",
     "My man, please come and eat better food."
    ],
    [
     "Thanks ma o.",
     "Thank you, ma."
    ],
    [
     "Madam, I wan make me and you go market next market day.",
     "Madam, I want you and me to go to the market next market day."
    ]
   ],
   "drills": [
    [
     "Tell a friend bluntly: Leave the matter with Mathias.",
     [
      "Make you leave matter for Mathias."
     ]
    ],
    [
     "Tell a friend bluntly: Do not talk that kind of thing.",
     [
      "Make you no dey talk dat kind thing."
     ]
    ],
    [
     "Ask softly: Please try a little now.",
     [
      "Abeg try small now."
     ]
    ],
    [
     "Thank a woman respectfully.",
     [
      "Thanks ma o."
     ]
    ],
    [
     "Address a woman and say you want you and her to go to the market next market day.",
     [
      "Madam, I wan make me and you go market next market day."
     ]
    ]
   ],
   "mistake": [
    "Make you try small now. (to a stranger you ask a favour)",
    "Abeg try small now.",
    "The bare make you is direct; a favour from someone you do not know is softened with abeg."
   ]
  },
  "dialogue": {
   "title": "A friend and a woman",
   "lines": [
    [
     "A",
     "Make you leave matter for Mathias.",
     "Leave the matter with Mathias."
    ],
    [
     "B",
     "Make you no dey talk dat kind thing.",
     "Do not talk that kind of thing."
    ],
    [
     "A",
     "Abeg try small now.",
     "Please try a little now."
    ],
    [
     "B",
     "Madam, I wan make me and you go market next market day.",
     "Madam, I want you and me to go to the market next market day."
    ],
    [
     "A",
     "Thanks ma o.",
     "Thank you, ma."
    ]
   ],
   "qs": [
    {
     "q": "Which line is a bare command?",
     "a": [
      "Make you leave matter for Mathias",
      "the first line"
     ]
    },
    {
     "q": "Which word softens the request?",
     "a": [
      "abeg"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Your friend keeps worrying about a quarrel. Tell him bluntly to leave the matter with Mathias.",
    "criteria": [
     "Uses make you",
     "Does not use abeg"
    ],
    "model": [
     "Make you leave matter for Mathias.",
     "Leave the matter with Mathias."
    ],
    "evidence": [
     "Make you leave matter for Mathias.",
     "Leave the matter with Mathias."
    ]
   },
   {
    "prompt": "A woman has helped you. Thank her respectfully.",
    "criteria": [
     "Uses the respectful ma",
     "Says thanks"
    ],
    "model": [
     "Thanks ma o.",
     "Thank you, ma."
    ],
    "evidence": [
     "Thanks ma o.",
     "Thank you, ma."
    ]
   },
   {
    "prompt": "Ask a stranger softly to try a little, then tell your friend bluntly not to talk that kind of thing.",
    "criteria": [
     "Uses abeg for the stranger",
     "Uses make you for the friend",
     "Switches register between the two sentences"
    ],
    "model": [
     "Abeg try small now. Make you no dey talk dat kind thing.",
     "Please try a little now. Do not talk that kind of thing."
    ],
    "evidence": [
     "Abeg try small now.",
     "Please try a little now."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Register in practice: oga, abeg and appeal across boss, friend and God",
  "goal": "Match address and appeal to the listener: a boss, a seller, a friend, and a prayer.",
  "can": [
   "I can address a boss: I say oga dis life you gats see.",
   "I can appeal to a friend: My brother abeg make we just relax.",
   "I can appeal in prayer: God abeg just try for me now."
  ],
  "words": [
   [
    "life",
    "life",
    "n"
   ],
   [
    "brother",
    "brother",
    "n"
   ],
   [
    "relax",
    "to relax",
    "v"
   ],
   [
    "forgive",
    "to forgive",
    "v"
   ],
   [
    "thirty",
    "thirty",
    "num"
   ],
   [
    "naira",
    "naira (money)",
    "n"
   ],
   [
    "god",
    "God",
    "n"
   ],
   [
    "something",
    "something",
    "pron"
   ],
   [
    "buy",
    "to buy",
    "v"
   ]
  ],
  "grammar": {
   "title": "Address and appeal: oga, brother, ma and God",
   "summary": "I say oga dis life you gats see addresses a boss; My brother abeg make we just relax appeals to a friend.",
   "body": [
    "To a boss or a man in authority, the speaker says **oga**: **I say oga dis life you gats see.** (I said, boss, this life you have to see.)",
    "To a friend, the speaker uses family words with abeg: **My brother abeg make we just relax.** (My brother, please let us just relax.) A bare friend-to-friend instruction is **Make I tell you something make you sabi small.**",
    "To a seller or a woman the speaker adds mah: **Mah make I buy am thirty naira.** (Ma, let me buy it for thirty naira.)",
    "The appeal can be doubled when the speaker begs: **Just forgive us abeg abeg.** (Just forgive us, please please.) and in prayer **God abeg just try for me now.** Switching register inside one task means choosing oga, brother, mah or God for each listener."
   ],
   "ex": [
    [
     "I say oga dis life you gats see.",
     "I said, boss, this life you have to see."
    ],
    [
     "My brother abeg make we just relax.",
     "My brother, please let us just relax."
    ],
    [
     "Mah make I buy am thirty naira.",
     "Ma, let me buy it for thirty naira."
    ],
    [
     "Make I tell you something make you sabi small.",
     "Let me tell you something so that you know a little."
    ],
    [
     "Just forgive us abeg abeg.",
     "Just forgive us, please please."
    ],
    [
     "God abeg just try for me now.",
     "God, please just try for me now."
    ]
   ],
   "drills": [
    [
     "Address a boss: I said, boss, this life you have to see.",
     [
      "I say oga dis life you gats see."
     ]
    ],
    [
     "Appeal to a friend: My brother, please let us just relax.",
     [
      "My brother abeg make we just relax."
     ]
    ],
    [
     "Say to a seller: Ma, let me buy it for thirty naira.",
     [
      "Mah make I buy am thirty naira."
     ]
    ],
    [
     "Appeal doubly: Just forgive us, please please.",
     [
      "Just forgive us abeg abeg."
     ]
    ],
    [
     "Appeal in prayer: God, please just try for me now.",
     [
      "God abeg just try for me now."
     ]
    ]
   ],
   "mistake": [
    "I say friend dis life you gats see. (to a boss)",
    "I say oga dis life you gats see.",
    "A boss is addressed as oga; a friend is addressed as my brother with abeg."
   ]
  },
  "dialogue": {
   "title": "Five listeners",
   "lines": [
    [
     "A",
     "I say oga dis life you gats see.",
     "I said, boss, this life you have to see."
    ],
    [
     "B",
     "My brother abeg make we just relax.",
     "My brother, please let us just relax."
    ],
    [
     "A",
     "Mah make I buy am thirty naira.",
     "Ma, let me buy it for thirty naira."
    ],
    [
     "B",
     "Just forgive us abeg abeg.",
     "Just forgive us, please please."
    ],
    [
     "A",
     "God abeg just try for me now.",
     "God, please just try for me now."
    ]
   ],
   "qs": [
    {
     "q": "Which word addresses the boss?",
     "a": [
      "oga"
     ]
    },
    {
     "q": "Which line is a prayer?",
     "a": [
      "God abeg just try for me now",
      "the last line"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Speak to your boss and say that this life you have to see.",
    "criteria": [
     "Uses oga",
     "Says dis life you gats see"
    ],
    "model": [
     "I say oga dis life you gats see.",
     "I said, boss, this life you have to see."
    ],
    "evidence": [
     "I say oga dis life you gats see.",
     "I said, boss, this life you have to see."
    ]
   },
   {
    "prompt": "Appeal to your brother in a friendly way that you should just relax.",
    "criteria": [
     "Uses my brother",
     "Uses abeg"
    ],
    "model": [
     "My brother abeg make we just relax.",
     "My brother, please let us just relax."
    ],
    "evidence": [
     "My brother abeg make we just relax.",
     "My brother, please let us just relax."
    ]
   },
   {
    "prompt": "Offer a seller thirty naira, then appeal in prayer.",
    "criteria": [
     "Uses mah for the seller",
     "Uses God abeg for the prayer",
     "Switches register between the two sentences"
    ],
    "model": [
     "Mah make I buy am thirty naira. God abeg just try for me now.",
     "Ma, let me buy it for thirty naira. God, please just try for me now."
    ],
    "evidence": [
     "Mah make I buy am thirty naira.",
     "Ma, let me buy it for thirty naira."
    ]
   }
  ]
 }
]);
