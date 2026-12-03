import { advBlock } from './_adv.js';

// Lingua Franca Nova B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LFN_2 = advBlock('lfn', 27, [
 {
  "level": "A1",
  "title": "Describing things: es + adjective",
  "goal": "Describe a thing with es and an adjective, and strengthen the adjective with vera, multe, tan or tro.",
  "can": [
   "Say what a thing is like with es, as in Esta poma es roja.",
   "Strengthen an adjective with vera, multe and tan",
   "Read a short text that describes a house, an apple and a cat"
  ],
  "words": [
   [
    "roja",
    "red",
    "adj"
   ],
   [
    "vera",
    "really",
    "adv"
   ],
   [
    "dulse",
    "sweet, cute",
    "adj"
   ],
   [
    "alta",
    "tall",
    "adj"
   ],
   [
    "tan",
    "so",
    "adv"
   ],
   [
    "joven",
    "young",
    "adj"
   ],
   [
    "gato",
    "cat",
    "n"
   ],
   [
    "fem",
    "woman",
    "n"
   ]
  ],
  "grammar": {
   "title": "Saying what something is like",
   "summary": "To describe a thing, put es between the thing and the adjective, as in Esta poma es roja (This apple is red).",
   "body": [
    "Use **es** to join a thing to its quality. In **Esta poma es roja** the thing is **esta poma** and the quality is **roja**. The same shape gives **La casa es fria** (The house is cold) and **Esta casa es grande** (That house is big).",
    "To make the quality stronger, put a small word before the adjective. **Mea casa es vera grande** means My house is really big, and **Acel gato es tan dulse!** means That cat is so cute! The word **multe** works the same way: **Lo es un libro multe vea** means It's a very old book.",
    "When there is a noun after **un**, the adjective can follow the noun. **Tu es un fem alta** means You're a tall woman, with the adjective **alta** after **fem**. Compare **Tom es tro joven per acel** (Tom is too young for that), where **tro** means too.",
    "The verb does not change for a plural thing: **Oranias es orania** (Oranges are orange) and **Gatetas es adorable** (Kittens are adorable) both keep **es**."
   ],
   "ex": [
    [
     "Esta poma es roja.",
     "This apple is red."
    ],
    [
     "La casa es fria.",
     "The house is cold."
    ],
    [
     "Mea casa es vera grande.",
     "My house is really big."
    ],
    [
     "Lo es un libro multe vea.",
     "It's a very old book."
    ],
    [
     "Acel gato es tan dulse!",
     "That cat is so cute!"
    ],
    [
     "Tu es un fem alta.",
     "You're a tall woman."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova: This apple is red.",
     [
      "Esta poma es roja."
     ]
    ],
    [
     "Say in Lingua Franca Nova: The house is cold.",
     [
      "La casa es fria."
     ]
    ],
    [
     "Say in Lingua Franca Nova: My house is really big.",
     [
      "Mea casa es vera grande."
     ]
    ],
    [
     "Say in Lingua Franca Nova: It's a very old book.",
     [
      "Lo es un libro multe vea."
     ]
    ],
    [
     "Say in Lingua Franca Nova: That cat is so cute!",
     [
      "Acel gato es tan dulse!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "La casa",
   "lines": [
    [
     "A",
     "Esta casa es grande.",
     "That house is big."
    ],
    [
     "B",
     "Mea casa es vera grande.",
     "My house is really big."
    ],
    [
     "A",
     "Esce la casa es fria?",
     "Is the house cold?"
    ],
    [
     "B",
     "La casa es fria.",
     "The house is cold."
    ],
    [
     "A",
     "Esce tu vole un poma?",
     "Want an apple?"
    ],
    [
     "B",
     "Esta poma es roja.",
     "This apple is red."
    ],
    [
     "A",
     "Acel gato es tan dulse!",
     "That cat is so cute!"
    ]
   ],
   "qs": [
    {
     "q": "Is B's house cold?",
     "a": [
      "yes",
      "yes, it is cold"
     ]
    },
    {
     "q": "What colour is the apple?",
     "a": [
      "red"
     ]
    }
   ]
  },
  "text": {
   "title": "Mea casa",
   "kind": "Story",
   "paras": [
    [
     "Mea casa es vera grande. La casa es fria.",
     "My house is really big. The house is cold."
    ],
    [
     "Esta poma es roja. Esce tu vole un poma?",
     "This apple is red. Want an apple?"
    ],
    [
     "Lo es un libro multe vea. Acel gato es tan dulse!",
     "It's a very old book. That cat is so cute!"
    ]
   ],
   "qs": [
    {
     "q": "How big is the house?",
     "a": [
      "really big",
      "very big"
     ]
    },
    {
     "q": "What is very old?",
     "a": [
      "the book",
      "a book"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write three or four short sentences that describe your house and one other thing, such as an apple, a book or a cat. Use es with an adjective in each sentence and strengthen at least one adjective with vera, multe or tan. Write about 50 to 80 words if you can.",
   "sub": "Sentences with es and an adjective, and at least one strengthening word.",
   "use": [
    "vera",
    "tan"
   ],
   "model": [
    "Mea casa es vera grande. La casa es fria. Esta poma es roja. Acel gato es tan dulse!",
    "Each sentence uses es and an adjective, and two of them strengthen it with vera and tan."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Informal and polite address: tu and vos",
  "goal": "Ask questions to one person with tu and to several people with vos.",
  "can": [
   "Ask one person with Cual tu desira? and Esce tu fumi?",
   "Ask several people with Cual vos desira? and Vos es amis?",
   "Use the group command Senta vos"
  ],
  "words": [
   [
    "vos",
    "you (several people)",
    "phrase"
   ],
   [
    "amis",
    "friends",
    "n"
   ],
   [
    "calda",
    "hot",
    "adj"
   ],
   [
    "arabi",
    "Arabic",
    "n"
   ],
   [
    "senta",
    "sit, take a seat",
    "v"
   ],
   [
    "fumi",
    "to smoke",
    "v"
   ],
   [
    "doman",
    "tomorrow",
    "adv"
   ],
   [
    "nos",
    "we",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Tu for one person, vos for several",
   "summary": "Choose the pronoun that fits who you are speaking to, as in Cual vos desira? (What would you like?) to a group.",
   "body": [
    "To speak to one person use **tu**. **Cual tu desira?** means What would you like? and **Tu es calda?** means Are you hot? **Esce tu fumi?** asks Do you smoke? The question can open with **esce** or without it.",
    "To speak to several people use **vos**. **Cual vos desira?** has the same shape as **Cual tu desira?** and only the pronoun changes. In **Vos es amis?** (Are y'all friends?) the noun **amis** is plural, as the English gloss shows.",
    "The verb does not change when the pronoun changes. In **Cual tu desira?** and **Cual vos desira?** the verb **desira** is the same, and **es** is the same in **Tu es calda?** and **Vos es amis?** So the choice of pronoun is the only thing you must get right.",
    "A command to a group uses **vos** too: **Senta vos** means Take your places. Choosing between **tu** and **vos** is the first step to speaking politely, because it shows that you notice whether you are talking to one person or to many."
   ],
   "ex": [
    [
     "Cual tu desira?",
     "What would you like?"
    ],
    [
     "Cual vos desira?",
     "What would you like?"
    ],
    [
     "Vos es amis?",
     "Are y'all friends?"
    ],
    [
     "Esce vos pote leje arabi?",
     "Can you read Arabic?"
    ],
    [
     "Tu es calda?",
     "Are you hot?"
    ],
    [
     "Esce tu fumi?",
     "Do you smoke?"
    ]
   ],
   "drills": [
    [
     "Ask one person: What would you like?",
     [
      "Cual tu desira?"
     ]
    ],
    [
     "Ask several people: What would you like?",
     [
      "Cual vos desira?"
     ]
    ],
    [
     "Ask a group: Are y'all friends?",
     [
      "Vos es amis?"
     ]
    ],
    [
     "Ask one person: Do you smoke?",
     [
      "Esce tu fumi?"
     ]
    ],
    [
     "Ask a group: Can you read Arabic?",
     [
      "Esce vos pote leje arabi?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Un amis",
   "lines": [
    [
     "A",
     "Cual tu desira?",
     "What would you like?"
    ],
    [
     "B",
     "Me desira un poma.",
     "I want an apple."
    ],
    [
     "A",
     "Esce tu fumi?",
     "Do you smoke?"
    ],
    [
     "B",
     "Me no fumi.",
     "I don't smoke."
    ],
    [
     "A",
     "Vos es amis?",
     "Are y'all friends?"
    ],
    [
     "B",
     "Si, nos es amis.",
     "Yes, we are friends."
    ],
    [
     "A",
     "Esce vos pote leje arabi?",
     "Can you read Arabic?"
    ],
    [
     "B",
     "Si, nos pote leje arabi.",
     "Yes, we can read Arabic."
    ]
   ],
   "qs": [
    {
     "q": "What does B want?",
     "a": [
      "an apple",
      "a apple"
     ]
    },
    {
     "q": "Does B smoke?",
     "a": [
      "no",
      "no, B does not smoke"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four questions. Two are to one person and use tu; two are to a group of people and use vos. Use the questions from this unit. Write about 40 to 60 words if you can.",
   "sub": "Two questions with tu and two questions with vos, with the right pronoun each time.",
   "use": [
    "vos",
    "amis"
   ],
   "model": [
    "Cual tu desira? Esce tu fumi? Cual vos desira? Vos es amis? Esce vos pote leje arabi?",
    "The first two questions speak to one person with tu and the last two to a group with vos."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal register: lasa and permete",
  "goal": "Ask to act or to disagree with lasa and permete.",
  "can": [
   "Ask to do something with Lasa me and Lasa ce me",
   "Disagree politely with Permete ce me contradise tu",
   "Say what someone let you do with lasa me"
  ],
  "words": [
   [
    "lasa",
    "let, allow",
    "v"
   ],
   [
    "permete",
    "allow, permit",
    "v"
   ],
   [
    "contradise",
    "to contradict",
    "v"
   ],
   [
    "responda",
    "answer",
    "v"
   ],
   [
    "ajusta",
    "to adjust",
    "v"
   ],
   [
    "cravata",
    "tie, necktie",
    "n"
   ],
   [
    "gania",
    "to win",
    "v"
   ],
   [
    "parolas",
    "words",
    "n"
   ]
  ],
  "grammar": {
   "title": "Lasa and permete: asking to act",
   "summary": "To ask to do something, use lasa or permete, as in Permete ce me contradise tu (Allow me to contradict you).",
   "body": [
    "The word **lasa** means let, and it comes before a person and a verb. **Lasa me ajusta tua cravata** means Let me adjust your tie. It can also take a **ce** clause: **Lasa ce me responda a tu** means Let me answer you.",
    "The word **permete** has the same shape with a **ce** clause: **Permete ce me contradise tu** means Allow me to contradict you. The English glosses Let me and Allow me show the difference in tone: use **lasa** in everyday speech and **permete** when you want to sound more formal.",
    "The pronoun does not change between the two. **Lasa ce me responda a tu** and **Permete ce me contradise tu** both use **tu**, so the difference between informal and formal lies in the verb.",
    "**Lasa** also reports what someone allowed. **Tom ia lasa me gania** means Tom let me win, with **ia** for the past. The same **ce me** clause appears after **fa** in **Tua parolas ia fa ce me plora** (Your words made me cry)."
   ],
   "ex": [
    [
     "Lasa me ajusta tua cravata.",
     "Let me adjust your tie."
    ],
    [
     "Lasa ce me responda a tu.",
     "Let me answer you."
    ],
    [
     "Permete ce me contradise tu.",
     "Allow me to contradict you."
    ],
    [
     "Tom ia lasa me gania.",
     "Tom let me win."
    ],
    [
     "Tua parolas ia fa ce me plora.",
     "Your words made me cry."
    ]
   ],
   "drills": [
    [
     "Say in Lingua Franca Nova (informal): Let me adjust your tie.",
     [
      "Lasa me ajusta tua cravata."
     ]
    ],
    [
     "Say in Lingua Franca Nova (informal): Let me answer you.",
     [
      "Lasa ce me responda a tu."
     ]
    ],
    [
     "Say in Lingua Franca Nova (more formal): Allow me to contradict you.",
     [
      "Permete ce me contradise tu."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Tom let me win.",
     [
      "Tom ia lasa me gania."
     ]
    ],
    [
     "Say in Lingua Franca Nova: Your words made me cry.",
     [
      "Tua parolas ia fa ce me plora."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Un discute",
   "lines": [
    [
     "A",
     "Me no pensa ce acel es un bon investi.",
     "I don't think that that's a good investment."
    ],
    [
     "B",
     "Permete ce me contradise tu.",
     "Allow me to contradict you."
    ],
    [
     "A",
     "Lasa ce me responda a tu.",
     "Let me answer you."
    ],
    [
     "B",
     "Esce tu es serta?",
     "Are you sure?"
    ],
    [
     "A",
     "Me no es tan serta.",
     "I'm not so sure."
    ],
    [
     "B",
     "Cisa tu es coreta.",
     "Maybe you're right."
    ]
   ],
   "qs": [
    {
     "q": "What does B ask permission to do?",
     "a": [
      "to contradict A",
      "contradict A"
     ]
    },
    {
     "q": "How does B end the exchange?",
     "a": [
      "by saying maybe A is right",
      "Maybe you're right"
     ]
    }
   ]
  },
  "text": {
   "title": "Lasa e permete",
   "kind": "Opinion",
   "paras": [
    [
     "Me no pensa ce acel es un bon investi. Cisa tu es coreta.",
     "I don't think that that's a good investment. Maybe you're right."
    ],
    [
     "Lasa ce me responda a tu. Permete ce me contradise tu.",
     "Let me answer you. Allow me to contradict you."
    ],
    [
     "Tom ia lasa me gania. Tua parolas ia fa ce me plora.",
     "Tom let me win. Your words made me cry."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer not think is a good investment?",
     "a": [
      "that",
      "acel"
     ]
    },
    {
     "q": "What did Tom let the writer do?",
     "a": [
      "win"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences for a polite disagreement. Start with a statement of your opinion, then use lasa to ask to answer and permete to ask to contradict. End by conceding with cisa. Write about 60 to 80 words if you can.",
   "sub": "An opinion, a request with lasa, a request with permete, and a concession.",
   "use": [
    "lasa",
    "permete"
   ],
   "model": [
    "Me no pensa ce acel es un bon investi. Lasa ce me responda a tu. Permete ce me contradise tu. Cisa tu es coreta.",
    "The model states an opinion, asks to answer with lasa, asks to contradict with permete and ends by conceding."
   ]
  },
  "situations": [
   {
    "prompt": "You are chatting with a close friend who is struggling with something small. Offer, in everyday speech, to fix their tie for them.",
    "criteria": [
     "Uses the everyday verb lasa (not permete)",
     "Says the speaker will adjust the tie"
    ],
    "model": [
     "Lasa me ajusta tua cravata.",
     "Let me adjust your tie."
    ],
    "evidence": [
     "Lasa me ajusta tua cravata.",
     "Let me adjust your tie."
    ]
   },
   {
    "prompt": "In a courteous formal debate you want to politely signal that you are about to disagree with the other person.",
    "criteria": [
     "Uses the more formal verb permete with a ce clause",
     "Says the speaker will contradict the listener"
    ],
    "model": [
     "Permete ce me contradise tu.",
     "Allow me to contradict you."
    ],
    "evidence": [
     "Permete ce me contradise tu.",
     "Allow me to contradict you."
    ]
   }
  ]
 }
]);
