import { advBlock } from './_adv.js';

// Assamese B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AS_2 = advBlock('as', 32, [
 {
  "level": "A1",
  "title": "Liking and needing: ভাল পাওঁ and লাগে",
  "goal": "Say what you or others like and love with ভাল পাওঁ and ভাল পায়, ask ড্ৰিংক লাগে?, and say what you want to do.",
  "can": [
   "Say মই তোমাক ভাল পাওঁ and মই গৰুৰ মাংস ভাল পাওঁ",
   "Say তাই চাহ ভাল পায় and সিহঁতে ডিমৰু ভাল পায় with the verb ending matching the subject",
   "Ask ড্ৰিংক লাগে? and say মই এৰিব বিচাৰোঁ"
  ],
  "words": [
   [
    "ভাল পাওঁ",
    "I like, I love",
    "phrase",
    "bhal paon"
   ],
   [
    "ভাল পায়",
    "he or she likes, loves",
    "phrase",
    "bhal pai"
   ],
   [
    "লাগে",
    "is needed, is wanted",
    "v",
    "lage"
   ],
   [
    "ডিমৰু",
    "figs",
    "n",
    "dimoru"
   ],
   [
    "মাংস",
    "meat",
    "n",
    "maṅxo"
   ],
   [
    "গৰুৰ",
    "of the cow (beef)",
    "n",
    "gorur"
   ],
   [
    "সিহঁতে",
    "they",
    "pron",
    "xihote"
   ],
   [
    "তাই",
    "she",
    "pron",
    "tai"
   ],
   [
    "ড্ৰিংক",
    "drink",
    "n",
    "drink"
   ],
   [
    "এৰিব",
    "to quit",
    "v",
    "erib"
   ],
   [
    "তোমাক",
    "you (object)",
    "pron",
    "tümak"
   ],
   [
    "সেইটো",
    "that",
    "pron",
    "xeitü"
   ],
   [
    "মোক",
    "me (object)",
    "pron",
    "mük"
   ]
  ],
  "grammar": {
   "title": "Liking and needing: ভাল পাওঁ and লাগে",
   "summary": "Say what you love with ভাল পাওঁ: মই তোমাক ভাল পাওঁ। (moi tomak bhal paon — I love you.)",
   "body": [
    "To say you like or love something, put the thing before **ভাল পাওঁ**: **মই গৰুৰ মাংস ভাল পাওঁ।** (I love beef.) The person loved takes the ending -ক: **মই তোমাক ভাল পাওঁ।** (I love you.)",
    "The verb carries the subject: with মই it ends in -ওঁ (পাওঁ), with তাই or সিহঁতে it is **পায়**: **তাই চাহ ভাল পায়।** (She loves tea.) and **সিহঁতে ডিমৰু ভাল পায়।** (They love figs.)",
    "To ask whether someone wants something, use **লাগে**: **ড্ৰিংক লাগে?** (Want a drink?) The wanter appears as মোক in মোক সেইটো লাগে (I want that).",
    "To say you want to do something, put the verb stem with -ব before **বিচাৰোঁ**: **মই এৰিব বিচাৰোঁ।** (I want to quit.)"
   ],
   "ex": [
    [
     "মই তোমাক ভাল পাওঁ।",
     "moi tomak bhal paon — I love you."
    ],
    [
     "মই গৰুৰ মাংস ভাল পাওঁ।",
     "moi gorur mangxo bhal paon — I love beef."
    ],
    [
     "তাই চাহ ভাল পায়।",
     "tai sah bhal pai — She loves tea."
    ],
    [
     "সিহঁতে ডিমৰু ভাল পায়।",
     "xihote dimoru bhal pai — They love figs."
    ],
    [
     "ড্ৰিংক লাগে?",
     "drink lage? — Want a drink?"
    ],
    [
     "মই এৰিব বিচাৰোঁ।",
     "moi erib bisaron — I want to quit."
    ]
   ],
   "drills": [
    [
     "Say in Assamese: I love you.",
     [
      "মই তোমাক ভাল পাওঁ।"
     ]
    ],
    [
     "Say in Assamese: I love beef.",
     [
      "মই গৰুৰ মাংস ভাল পাওঁ।"
     ]
    ],
    [
     "Say in Assamese: She loves tea.",
     [
      "তাই চাহ ভাল পায়।"
     ]
    ],
    [
     "Say in Assamese: They love figs.",
     [
      "সিহঁতে ডিমৰু ভাল পায়।"
     ]
    ],
    [
     "Ask in Assamese: Want a drink?",
     [
      "ড্ৰিংক লাগে?"
     ]
    ],
    [
     "Say in Assamese: I want to quit.",
     [
      "মই এৰিব বিচাৰোঁ।"
     ]
    ]
   ],
   "mistake": [
    "মই চাহ ভাল পায়।",
    "তাই চাহ ভাল পায়।",
    "পায় goes with তাই or সিহঁতে; with মই the verb ends in -ওঁ: পাওঁ."
   ]
  },
  "dialogue": {
   "title": "A drink?",
   "lines": [
    [
     "A",
     "ড্ৰিংক লাগে?",
     "drink lage? — Want a drink?"
    ],
    [
     "B",
     "নালাগে, ধন্যবাদ।",
     "nalage, dhonyobad. — No, thanks."
    ],
    [
     "A",
     "তাই চাহ ভাল পায়।",
     "tai sah bhal pai. — She loves tea."
    ],
    [
     "B",
     "মই চাহ ভাল পাওঁ।",
     "moi sah bhal paon. — I love tea."
    ],
    [
     "A",
     "সিহঁতে ডিমৰু ভাল পায়।",
     "xihote dimoru bhal pai. — They love figs."
    ],
    [
     "B",
     "মই গৰুৰ মাংস ভাল পাওঁ।",
     "moi gorur mangxo bhal paon. — I love beef."
    ]
   ],
   "qs": [
    {
     "q": "What does A offer first?",
     "a": [
      "A drink"
     ]
    },
    {
     "q": "What does B love?",
     "a": [
      "Tea",
      "Tea and beef"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five short sentences about what you and other people love: say whom you love, one food you love, what she loves, what they love, and one thing you want to quit.",
   "sub": "ভাল পাওঁ with মই, ভাল পায় with তাই or সিহঁতে, and a verb stem in -ব before বিচাৰোঁ.",
   "use": [
    "ডিমৰু",
    "এৰিব"
   ],
   "model": [
    "মই তোমাক ভাল পাওঁ। মই গৰুৰ মাংস ভাল পাওঁ। তাই চাহ ভাল পায়। সিহঁতে ডিমৰু ভাল পায়। মই এৰিব বিচাৰোঁ।",
    "The model uses ভাল পাওঁ with মই, ভাল পায় with তাই and সিহঁতে, and finishes with বিচাৰোঁ."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Informal and formal address: তই, তুমি and আপুনি",
  "goal": "Choose between intimate তই, familiar তুমি and formal আপুনি, with the verb endings that go with each.",
  "can": [
   "Say How are you? as তই ভালে আছনে?, তুমি ভালে আছানে? and আপুনি ভালে আছে নে?",
   "Ask Did you nod? in the intimate and the formal form",
   "Use আপোনাৰ and তোমাৰ as formal and familiar your"
  ],
  "words": [
   [
    "তই",
    "you (intimate)",
    "pron",
    "toi"
   ],
   [
    "আপোনাৰ",
    "your (formal)",
    "det",
    "aponar"
   ],
   [
    "তোমাৰ",
    "your (familiar)",
    "det",
    "tümar"
   ],
   [
    "আপোনাক",
    "you (formal, object)",
    "pron",
    "aponak"
   ],
   [
    "তোক",
    "you (intimate, object)",
    "pron",
    "tok"
   ],
   [
    "ভালে",
    "well",
    "adv",
    "bhale"
   ],
   [
    "আছনে",
    "are you (to তই)?",
    "v",
    "asone"
   ],
   [
    "আছানে",
    "are you (to তুমি)?",
    "v",
    "asane"
   ],
   [
    "জিকিলিনে",
    "did you win (to তই)?",
    "v",
    "zikiline"
   ],
   [
    "শিকায়নে",
    "do you teach (to আপুনি)?",
    "v",
    "xikayne"
   ],
   [
    "জন্মদিন",
    "birthday",
    "n",
    "zonmodin"
   ],
   [
    "পালে",
    "arrived (formal past)",
    "v",
    "pale"
   ],
   [
    "দুপিয়াইছেনে",
    "did you nod (to আপুনি)?",
    "v",
    "dupiyaisene"
   ],
   [
    "দুপিয়াইছনে",
    "did you nod (to তই)?",
    "v",
    "dupiyaisone"
   ]
  ],
  "grammar": {
   "title": "Informal and formal address: তই, তুমি and আপুনি",
   "summary": "The same question in three registers: তই ভালে আছনে? (toi bhale asone? — How are you?, intimate), তুমি ভালে আছানে? (familiar), আপুনি ভালে আছে নে? (formal).",
   "body": [
    "Assamese has three words for you. **তই** is intimate, **তুমি** familiar and **আপুনি** formal. The corpus gives the same question How are you? in all three: **তই ভালে আছনে?**, **তুমি ভালে আছানে?** and **আপুনি ভালে আছে নে?**",
    "The verb ending follows the pronoun: -নে after আছ for তই, আছা for তুমি, আছে for আপুনি. The same pattern appears in Did you nod?: **তই মূৰ দুপিয়াইছনে?** and **আপুনি মূৰ দুপিয়াইছেনে?** and in the past: **আপুনি কেতিয়া আহি পালে?** (When did you arrive?)",
    "The possessive changes too: **আপোনাৰ ভাল নে?** is the formal How are you? with আপোনাৰ, while **তোমাৰ জন্মদিন কেতিয়া?** (When is your birthday?) uses the familiar তোমাৰ. Likewise **মই তোমাক এদিন বিচাৰি পাম।** (Someday I'll find you.) has the familiar object তোমাক.",
    "So use আপুনি for strangers, elders and formal situations, তুমি for friends and equals, and তই only with someone very close or a child."
   ],
   "ex": [
    [
     "তই ভালে আছনে?",
     "toi bhale asone? — How are you? (intimate)"
    ],
    [
     "তুমি ভালে আছানে?",
     "tumi bhale asane? — How are you? (familiar)"
    ],
    [
     "আপুনি ভালে আছে নে?",
     "apuni bhale ase ne? — How are you? (formal)"
    ],
    [
     "তই মূৰ দুপিয়াইছনে?",
     "toi mur dupiyaisone? — Did you nod? (intimate)"
    ],
    [
     "আপুনি মূৰ দুপিয়াইছেনে?",
     "apuni mur dupiyaisene? — Did you nod? (formal)"
    ],
    [
     "আপুনি কেতিয়া আহি পালে?",
     "apuni ketiya ahi pale? — When did you arrive?"
    ]
   ],
   "drills": [
    [
     "Ask an intimate friend: How are you?",
     [
      "তই ভালে আছনে?"
     ]
    ],
    [
     "Ask a friend, in the familiar form: How are you?",
     [
      "তুমি ভালে আছানে?"
     ]
    ],
    [
     "Ask formally: How are you?",
     [
      "আপুনি ভালে আছে নে?",
      "আপোনাৰ ভাল নে?"
     ]
    ],
    [
     "Ask an intimate friend: Did you nod?",
     [
      "তই মূৰ দুপিয়াইছনে?"
     ]
    ],
    [
     "Ask formally: Did you nod?",
     [
      "আপুনি মূৰ দুপিয়াইছেনে?"
     ]
    ],
    [
     "Ask formally: When did you arrive?",
     [
      "আপুনি কেতিয়া আহি পালে?"
     ]
    ]
   ],
   "mistake": [
    "আপুনি ভালে আছনে?",
    "আপুনি ভালে আছে নে?",
    "আছনে is the ending that goes with তই; with আপুনি the verb is আছে."
   ]
  },
  "dialogue": {
   "title": "A formal welcome",
   "lines": [
    [
     "A",
     "আপুনি ভালে আছে নে?",
     "apuni bhale ase ne? — How are you?"
    ],
    [
     "B",
     "মই ভালে আছোঁ।",
     "moi bhale ason. — I am well."
    ],
    [
     "A",
     "আপুনি কেতিয়া আহি পালে?",
     "apuni ketiya ahi pale? — When did you arrive?"
    ],
    [
     "B",
     "মই এইমাত্ৰ আহি পালোঁ।",
     "moi eimatro ahi palon. — I have just arrived."
    ],
    [
     "A",
     "চাহ খাওকচোন।",
     "sah khaokson. — Please drink tea."
    ],
    [
     "B",
     "ধন্যবাদ।",
     "dhonyobad. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does A use for B?",
     "a": [
      "আপুনি",
      "apuni",
      "The formal one"
     ]
    },
    {
     "q": "What does A offer B?",
     "a": [
      "Tea"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an elderly stranger and ask politely how he is.",
    "criteria": [
     "Uses the formal আপুনি",
     "Uses the verb ending আছে",
     "Does not use তই or তুমি"
    ],
    "model": [
     "আপুনি ভালে আছে নে?",
     "How are you? (formal)"
    ],
    "evidence": [
     "আপুনি ভালে আছে নে?",
     "How are you? (formal)"
    ]
   },
   {
    "prompt": "You ask your very close childhood friend how he is, in the most intimate form.",
    "criteria": [
     "Uses the intimate pronoun তই",
     "Uses the verb ending -নে after আছ",
     "Does not use আপুনি"
    ],
    "model": [
     "তই ভালে আছনে?",
     "How are you? (intimate)"
    ],
    "evidence": [
     "তই ভালে আছনে?",
     "How are you? (intimate)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: honorific তেওঁ, এগৰাকী and আপোনাৰ",
  "goal": "Speak respectfully about a third person with তেওঁ and গৰাকী, and wish someone well in the formal or familiar form.",
  "can": [
   "Say নহয়, তেওঁ কৰা নাই for a respected person and নহয়, সি কৰা নাই for a plain he",
   "Choose এগৰাকী (respectful) or এজন for a person",
   "Wish তোমাক শুভকামনা জনালোঁ (familiar) or আপোনাৰ অপাৰ সফলতাৰ কামনা কৰিলোঁ (formal)"
  ],
  "words": [
   [
    "এগৰাকী",
    "one person (respectful)",
    "num",
    "egoraki"
   ],
   [
    "শিল্পী",
    "artist",
    "n",
    "xilpi"
   ],
   [
    "শুভকামনা",
    "good wishes",
    "n",
    "xubhokamona"
   ],
   [
    "জনালোঁ",
    "I conveyed",
    "v",
    "zonalon"
   ],
   [
    "অপাৰ",
    "boundless, great",
    "adj",
    "apar"
   ],
   [
    "সফলতাৰ",
    "of success",
    "n",
    "xofolotar"
   ],
   [
    "কামনা",
    "wish",
    "n",
    "kamona"
   ],
   [
    "তেওঁলোকে",
    "they (respectful)",
    "pron",
    "teuloke"
   ],
   [
    "জানে",
    "knows",
    "v",
    "zane"
   ],
   [
    "ৰেষ্টুৰেণ্টখনৰ",
    "of the restaurant",
    "n",
    "restorentkhonor"
   ],
   [
    "জেনেৰেল",
    "general",
    "n",
    "zeneral"
   ],
   [
    "পঢ়ায়",
    "teaches",
    "v",
    "porhai"
   ]
  ],
  "grammar": {
   "title": "Formal register: respectful তেওঁ and এগৰাকী",
   "summary": "The corpus pairs a plain and a respectful he: নহয়, সি কৰা নাই। (nohoy, xi kora nai. — No, he didn't.) and নহয়, তেওঁ কৰা নাই।",
   "body": [
    "For a third person the plain pronouns are **সি** (he) and **তাই** (she); the respectful one is **তেওঁ**. The corpus gives the same reply in both: **নহয়, সি কৰা নাই।** and **নহয়, তেওঁ কৰা নাই।** (No, he didn't.)",
    "The classifier changes with the respect: **এটা অৰ্থত সি এজন শিল্পী।** uses জন, **এটা অৰ্থত তেওঁ এগৰাকী শিল্পী।** uses গৰাকী. Both mean He is an artist in a sense.",
    "The respectful pronoun takes the usual endings: **আমি তেওঁক ধন্যবাদ জনোৱা উচিত!** (We should thank her!) has তেওঁক as the object.",
    "The same split shows in wishes: familiar **তোমাক শুভকামনা জনালোঁ।** (I wish you good luck.) against formal **আপোনাৰ অপাৰ সফলতাৰ কামনা কৰিলোঁ।** (I wish you great success.)"
   ],
   "ex": [
    [
     "নহয়, সি কৰা নাই।",
     "nohoy, xi kora nai. — No, he didn't. (plain)"
    ],
    [
     "নহয়, তেওঁ কৰা নাই।",
     "nohoy, teu kora nai. — No, he didn't. (respectful)"
    ],
    [
     "এটা অৰ্থত সি এজন শিল্পী।",
     "eta orthot xi ejon xilpi. — He is an artist in a sense. (plain)"
    ],
    [
     "এটা অৰ্থত তেওঁ এগৰাকী শিল্পী।",
     "eta orthot teu egoraki xilpi. — He is an artist in a sense. (respectful)"
    ],
    [
     "তোমাক শুভকামনা জনালোঁ।",
     "tomak xubhokamona zonalon. — I wish you good luck. (familiar)"
    ],
    [
     "আপোনাৰ অপাৰ সফলতাৰ কামনা কৰিলোঁ।",
     "aponar apar xofolotar kamona korilon. — I wish you great success. (formal)"
    ]
   ],
   "drills": [
    [
     "Answer plainly: No, he didn't.",
     [
      "নহয়, সি কৰা নাই।"
     ]
    ],
    [
     "Answer respectfully about an elder: No, he didn't.",
     [
      "নহয়, তেওঁ কৰা নাই।"
     ]
    ],
    [
     "Say of a plain he: He is an artist in a sense.",
     [
      "এটা অৰ্থত সি এজন শিল্পী।"
     ]
    ],
    [
     "Say respectfully: He is an artist in a sense.",
     [
      "এটা অৰ্থত তেওঁ এগৰাকী শিল্পী।"
     ]
    ],
    [
     "Wish a friend, in the familiar form: I wish you good luck.",
     [
      "তোমাক শুভকামনা জনালোঁ।"
     ]
    ],
    [
     "Wish someone formally: I wish you great success.",
     [
      "আপোনাৰ অপাৰ সফলতাৰ কামনা কৰিলোঁ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "About the chef",
   "lines": [
    [
     "A",
     "তেওঁ ৰেষ্টুৰেণ্টখনৰ হেড চেফ।",
     "teu restorentkhonor hed sef. — He is the head chef of the restaurant."
    ],
    [
     "B",
     "এটা অৰ্থত তেওঁ এগৰাকী শিল্পী।",
     "eta orthot teu egoraki xilpi. — He is an artist in a sense."
    ],
    [
     "A",
     "তেওঁ জাৰ্মান আৰু ফৰাচী ভাষা জানে নেকি?",
     "teu zarman aru forasi bhaxa zane neki? — Does he know German and French?"
    ],
    [
     "B",
     "হয়, তেওঁ জাৰ্মান আৰু ফৰাচী ভাষা জানে।",
     "hoy, teu zarman aru forasi bhaxa zane. — Yes, he knows German and French."
    ],
    [
     "A",
     "আমি তেওঁক ধন্যবাদ জনোৱা উচিত!",
     "ami teuk dhonyobad zonowa uxit! — We should thank him!"
    ],
    [
     "B",
     "হয়, আমি তেওঁক ধন্যবাদ জনাওঁ।",
     "hoy, ami teuk dhonyobad zonaon. — Yes, let us thank him."
    ]
   ],
   "qs": [
    {
     "q": "What is the man's job?",
     "a": [
      "Head chef"
     ]
    },
    {
     "q": "Which two languages does he know?",
     "a": [
      "German and French"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You say of a respected woman that she is an artist in a sense, with the respectful pronoun and classifier.",
    "criteria": [
     "Uses the respectful তেওঁ",
     "Uses the classifier এগৰাকী",
     "Says she is an artist"
    ],
    "model": [
     "এটা অৰ্থত তেওঁ এগৰাকী শিল্পী।",
     "He is an artist in a sense. (respectful)"
    ],
    "evidence": [
     "এটা অৰ্থত তেওঁ এগৰাকী শিল্পী।",
     "He is an artist in a sense. (respectful)"
    ]
   },
   {
    "prompt": "You wish a formal guest great success in a written note.",
    "criteria": [
     "Uses আপোনাৰ",
     "Does not use তোমাক",
     "Wishes great success"
    ],
    "model": [
     "আপোনাৰ অপাৰ সফলতাৰ কামনা কৰিলোঁ।",
     "I wish you great success. (formal)"
    ],
    "evidence": [
     "আপোনাৰ অপাৰ সফলতাৰ কামনা কৰিলোঁ।",
     "I wish you great success. (formal)"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Organising a narrative: অৱশেষত and তদুপৰি",
  "goal": "Mark the end of a sequence with অৱশেষত and add a further point with তদুপৰি.",
  "can": [
   "Open a sentence with অৱশেষত: অৱশেষত বৰষুণ এৰিলে",
   "Place অৱশেষত after the subject: মই অৱশেষত মোৰ ৰাষ্ট্ৰীয় বীমা লাভ কৰিলোঁ",
   "Add a point with তদুপৰি after a semicolon"
  ],
  "words": [
   [
    "উভতি",
    "back, returning",
    "adv",
    "ubhoti"
   ],
   [
    "জীৱনত",
    "in life",
    "n",
    "zibonot"
   ],
   [
    "এযোৰ",
    "a pair",
    "num",
    "eyor"
   ],
   [
    "সঠিক",
    "right, correct",
    "adj",
    "xothik"
   ],
   [
    "মানুহজনক",
    "the person (object)",
    "n",
    "manuhzonok"
   ],
   [
    "বিচাৰি",
    "searching, looking for",
    "v",
    "bisari"
   ],
   [
    "লাভ",
    "gain, receipt",
    "n",
    "labh"
   ],
   [
    "কবি",
    "poet",
    "n",
    "kobi"
   ]
  ],
  "grammar": {
   "title": "Organising a narrative: অৱশেষত and তদুপৰি",
   "summary": "Mark the end of a sequence with অৱশেষত: অৱশেষত বৰষুণ এৰিলে। (owoxexot borxun erile. — The rain finally stopped.)",
   "body": [
    "**অৱশেষত** means finally and often opens the sentence: **অৱশেষত বৰষুণ এৰিলে।** (The rain finally stopped.) and **অৱশেষত টম্ অষ্ট্ৰেলিয়াৰ পৰা উভতি আহিছে।** (Tom is finally back from Australia.)",
    "It can also stand right after the subject: **জুলিয়াই অৱশেষত তাইৰ ভাললগা জোতা এযোৰ পালে।** (Julia finally found a shoe she likes.) and **মই অৱশেষত মোৰ ৰাষ্ট্ৰীয় বীমা লাভ কৰিলোঁ!** (I finally received my National Insurance!)",
    "It goes with several tenses: the simple past (এৰিলে, পালে), the present perfect (আহিছে) and the past perfect: **অৱশেষত মেৰীয়ে সঠিক মানুহজনক বিচাৰি পাইছিল।** (Mary had finally found Mr. Right.)",
    "To add a further point, use **তদুপৰি** after a semicolon: **তেওঁ এগৰাকী ডাক্তৰ আছিল; তদুপৰি এগৰাকী কবি।** (He was a doctor; moreover, a poet.)"
   ],
   "ex": [
    [
     "অৱশেষত বৰষুণ এৰিলে।",
     "owoxexot borxun erile. — The rain finally stopped."
    ],
    [
     "অৱশেষত টম্ অষ্ট্ৰেলিয়াৰ পৰা উভতি আহিছে।",
     "owoxexot tom ostreliyar pora ubhoti ahise. — Tom is finally back from Australia."
    ],
    [
     "জুলিয়াই অৱশেষত তাইৰ ভাললগা জোতা এযোৰ পালে।",
     "zuliyai owoxexot tair bhalloga zuta eyor pale. — Julia finally found a shoe she likes."
    ],
    [
     "মই অৱশেষত মোৰ ৰাষ্ট্ৰীয় বীমা লাভ কৰিলোঁ!",
     "moi owoxexot mor rastriyo bima labh korilon! — I finally received my National Insurance!"
    ],
    [
     "অৱশেষত মেৰীয়ে সঠিক মানুহজনক বিচাৰি পাইছিল।",
     "owoxexot meriye xothik manuhzonok bisari paisil. — Mary had finally found Mr. Right."
    ],
    [
     "তেওঁ এগৰাকী ডাক্তৰ আছিল; তদুপৰি এগৰাকী কবি।",
     "teu egoraki daktor asil; todupori egoraki kobi. — He was a doctor; moreover, a poet."
    ]
   ],
   "drills": [
    [
     "Say in Assamese: The rain finally stopped.",
     [
      "অৱশেষত বৰষুণ এৰিলে।"
     ]
    ],
    [
     "Say in Assamese: Tom is finally back from Australia.",
     [
      "অৱশেষত টম্ অষ্ট্ৰেলিয়াৰ পৰা উভতি আহিছে।"
     ]
    ],
    [
     "Say in Assamese: Julia finally found a shoe she likes.",
     [
      "জুলিয়াই অৱশেষত তাইৰ ভাললগা জোতা এযোৰ পালে।"
     ]
    ],
    [
     "Say in Assamese: I finally received my National Insurance!",
     [
      "মই অৱশেষত মোৰ ৰাষ্ট্ৰীয় বীমা লাভ কৰিলোঁ!"
     ]
    ],
    [
     "Say in Assamese: Mary had finally found Mr. Right.",
     [
      "অৱশেষত মেৰীয়ে সঠিক মানুহজনক বিচাৰি পাইছিল।"
     ]
    ],
    [
     "Say in Assamese: He was a doctor; moreover, a poet.",
     [
      "তেওঁ এগৰাকী ডাক্তৰ আছিল; তদুপৰি এগৰাকী কবি।"
     ]
    ]
   ],
   "mistake": [
    "তেওঁ এগৰাকী ডাক্তৰ আছিল তদুপৰি এগৰাকী কবি।",
    "তেওঁ এগৰাকী ডাক্তৰ আছিল; তদুপৰি এগৰাকী কবি।",
    "The corpus separates the two statements with a semicolon before তদুপৰি."
   ]
  },
  "dialogue": {
   "title": "Finally back",
   "lines": [
    [
     "A",
     "আপুনি কেতিয়া আহি পালে?",
     "apuni ketiya ahi pale? — When did you arrive?"
    ],
    [
     "B",
     "অৱশেষত মই আহি পালোঁ।",
     "owoxexot moi ahi palon. — I finally arrived."
    ],
    [
     "A",
     "টম্ অষ্ট্ৰেলিয়াৰ পৰা উভতি আহিছে নেকি?",
     "tom ostreliyar pora ubhoti ahise neki? — Is Tom back from Australia?"
    ],
    [
     "B",
     "হয়, অৱশেষত টম্ অষ্ট্ৰেলিয়াৰ পৰা উভতি আহিছে।",
     "hoy, owoxexot tom ostreliyar pora ubhoti ahise. — Yes, Tom is finally back from Australia."
    ],
    [
     "A",
     "অৱশেষত বৰষুণ এৰিলে।",
     "owoxexot borxun erile. — The rain finally stopped."
    ],
    [
     "B",
     "অৱশেষত মই নগৰীয়া জীৱনত অভ্যস্ত হৈ পৰিলোঁ।",
     "owoxexot moi nogoriya zibonot obhyosto hoi porilon. — I've finally got used to urban life."
    ]
   ],
   "qs": [
    {
     "q": "Where is Tom back from?",
     "a": [
      "Australia"
     ]
    },
    {
     "q": "What has B finally got used to?",
     "a": [
      "Urban life"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about things that finally happened: the rain stopped, Tom came back, you got used to city life, Julia found shoes, and add one extra fact with তদুপৰি.",
   "sub": "অৱশেষত opening a sentence or following the subject, and তদুপৰি after a semicolon.",
   "use": [
    "উভতি"
   ],
   "model": [
    "অৱশেষত বৰষুণ এৰিলে। অৱশেষত টম্ অষ্ট্ৰেলিয়াৰ পৰা উভতি আহিছে। অৱশেষত মই নগৰীয়া জীৱনত অভ্যস্ত হৈ পৰিলোঁ। জুলিয়াই অৱশেষত তাইৰ ভাললগা জোতা এযোৰ পালে। তেওঁ এগৰাকী ডাক্তৰ আছিল; তদুপৰি এগৰাকী কবি।",
    "The model strings together several final events with অৱশেষত and closes with a তদুপৰি addition."
   ]
  }
 }
]);
