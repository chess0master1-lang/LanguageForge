import { advBlock } from './_adv.js';

// Gujarati B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GU_3 = advBlock('gu', 36, [
 {
  "level": "C1",
  "title": "Informal and polite register under pressure: friend, stranger and interview",
  "goal": "Choose between the informal તું / તને forms for a friend and the polite તમે / તમને forms for strangers and interviewees, and switch between them within one task.",
  "can": [
   "Ask a friend તારું નામ શું છે? and a stranger તમારું નામ શું છે?",
   "Use the informal તને (હું તને પ્રેમ કરું છું) against the polite તમને (કેટલાક બાળકો તમને વાર્તા કહેશે)",
   "Ask a longer polite question such as તમે નાના હતા ત્યારે …? and switch within one task"
  ],
  "words": [
   [
    "તને",
    "you (informal, object)",
    "pron"
   ],
   [
    "તમને",
    "you (polite, object)",
    "pron"
   ],
   [
    "દિલગીર",
    "sorry",
    "adj"
   ],
   [
    "પ્રેમ",
    "love",
    "n"
   ],
   [
    "કરું",
    "I do",
    "v"
   ],
   [
    "સંબંધ",
    "relationship",
    "n"
   ],
   [
    "વાર્તા",
    "story",
    "n"
   ],
   [
    "બાળકો",
    "children",
    "n"
   ],
   [
    "કહેશે",
    "will tell",
    "v"
   ],
   [
    "ત્યારે",
    "then; when",
    "adv"
   ],
   [
    "કેવો",
    "how (of a masculine noun)",
    "adj"
   ],
   [
    "નાના",
    "small; young",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Informal તું and polite તમે in longer sentences",
   "summary": "A friend gets તારું નામ શું છે? and હું તને પ્રેમ કરું છું.; a stranger or interviewee gets તમારું નામ શું છે? and તમે નાના હતા ત્યારે … કેવો હતો?",
   "body": [
    "The course teaches the pair **તું / તારું / તારી** for one person you know and **તમે / તમારું / તમારી** for the polite 'you'. With a friend: **તારું નામ શું છે?** and **તું ક્યાં રહે છે?** With a stranger: **તમારું નામ શું છે?** and **તમે તુર્કીમાં ક્યાં રહો છો?** The verb changes too: **રહે છે** against **રહો છો**.",
    "The pair also shows in the object. In **હું તને પ્રેમ કરું છું.** (I love you) and **ખૂબ દિલગીર છું, હું તને વધુ નહીં કહી શકું.** (I'm sorry I can't tell you more) the sentence has **તને**, while **થોડા પૈસા માટે કેટલાક બાળકો તમને વાર્તા કહેશે.** (For a few pennies some children will tell you the story) has **તમને**. Both mean 'you'.",
    "A harder, more formal question stays in the polite register throughout: **તમે નાના હતા ત્યારે તમારા પિતા સાથે તમારો સંબંધ કેવો હતો?** (What was your relationship with your father like when you were a kid?). Here **તમે**, **તમારા** and **તમારો** all stay polite. Compare **તું સારો સહોદર છે.** (informal, to one person) with **તમે સારા ભાઈ-બહેન છો.** (polite).",
    "In one task you may turn from one listener to another: ask the friend with **તું / તારી**, the interviewee with **તમે / તમારી**. Use the informal forms only with friends and family; with strangers, older people and in interviews use the polite forms."
   ],
   "ex": [
    [
     "તારું નામ શું છે?",
     "What is your name? (informal, to a friend)"
    ],
    [
     "તમારું નામ શું છે?",
     "What is your name? (polite)"
    ],
    [
     "તમે તુર્કીમાં ક્યાં રહો છો?",
     "Where in Turkey do you live? (polite)"
    ],
    [
     "હું તને પ્રેમ કરું છું.",
     "I love you. (informal object તને)"
    ],
    [
     "થોડા પૈસા માટે કેટલાક બાળકો તમને વાર્તા કહેશે.",
     "For a few pennies some children will tell you the story. (polite object તમને)"
    ],
    [
     "તમે નાના હતા ત્યારે તમારા પિતા સાથે તમારો સંબંધ કેવો હતો?",
     "What was your relationship with your father like when you were a kid?"
    ]
   ],
   "drills": [
    [
     "Ask a friend: What is your name?",
     [
      "તારું નામ શું છે?"
     ]
    ],
    [
     "Ask a stranger: What is your name?",
     [
      "તમારું નામ શું છે?"
     ]
    ],
    [
     "Ask politely: Where in Turkey do you live?",
     [
      "તમે તુર્કીમાં ક્યાં રહો છો?"
     ]
    ],
    [
     "Say informally: I love you.",
     [
      "હું તને પ્રેમ કરું છું."
     ]
    ],
    [
     "Say to a polite 'you': For a few pennies some children will tell you the story.",
     [
      "થોડા પૈસા માટે કેટલાક બાળકો તમને વાર્તા કહેશે."
     ]
    ],
    [
     "Ask politely: What was your relationship with your father like when you were a kid?",
     [
      "તમે નાના હતા ત્યારે તમારા પિતા સાથે તમારો સંબંધ કેવો હતો?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend and an interview",
   "lines": [
    [
     "A",
     "તારું નામ શું છે?",
     "What is your name? (informal, to a friend)"
    ],
    [
     "B",
     "તું સારો સહોદર છે.",
     "You're a good sibling. (informal, to one person)"
    ],
    [
     "A",
     "તમારું નામ શું છે?",
     "What is your name? (polite)"
    ],
    [
     "B",
     "તમે સારા ભાઈ-બહેન છો.",
     "You're a good sibling. (polite)"
    ],
    [
     "A",
     "તારી ઉંમર કેટલી છે?",
     "What is your age? (informal)"
    ],
    [
     "B",
     "તમારી શાળા ક્યાં છે?",
     "Where is your school? (polite)"
    ]
   ],
   "qs": [
    {
     "q": "Which line is a polite question about a person's name?",
     "a": [
      "તમારું નામ શું છે?",
      "What is your name (polite)"
     ]
    },
    {
     "q": "Which line is informal and says 'You're a good sibling'?",
     "a": [
      "તું સારો સહોદર છે",
      "the one with તું"
     ]
    }
   ]
  },
  "text": {
   "title": "તું and તમે",
   "kind": "Article",
   "paras": [
    [
     "તારું નામ શું છે? તું ક્યાં રહે છે?",
     "What is your name? (informal, to a friend) Where do you live? (informal)"
    ],
    [
     "તમારું નામ શું છે? તમે તુર્કીમાં ક્યાં રહો છો?",
     "What is your name? (polite) Where in Turkey do you live? (polite)"
    ],
    [
     "તમે નાના હતા ત્યારે તમારા પિતા સાથે તમારો સંબંધ કેવો હતો?",
     "What was your relationship with your father like when you were a kid?"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is addressed to a friend?",
     "a": [
      "the first"
     ]
    },
    {
     "q": "Which paragraph is a polite interview question?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a scene (120–150 words) with two parts. First ask a friend his name and his age and tell him that you love him, using the informal forms. Then ask an interviewee politely where she lives and where her school is. Keep the two registers apart.",
   "sub": "A good answer uses તારું, તારી and તને for the friend and તમારું, તમે and તમારી for the interviewee.",
   "use": [
    "તને",
    "પ્રેમ"
   ],
   "model": [
    "1) ચાલ, આપણે એક રમત રમીએ. હું સવાલ પૂછીશ અને તું જવાબ આપજે. તારું નામ શું છે? મને ખબર છે, પણ તારે કહેવું પડશે! તારી ઉંમર કેટલી છે? તને શું ગમે છે, ક્રિકેટ કે ફૂટબોલ? તારો સૌથી સારો મિત્ર કોણ છે? હું? વાહ! હું પણ તને ખૂબ પ્રેમ કરું છું. હવે જા, હાથ ધોઈ આવ, પછી આપણે સાથે જમીશું. 2) નમસ્તે, બહેન. આવો, બેસો. તમે અમારા માટે સમય કાઢ્યો, તે માટે તમારો આભાર. તમે ક્યાં રહો છો? તમારી શાળા ક્યાં છે, અને તમે ત્યાં કેવી રીતે જાઓ છો? તમે કેટલા વર્ષથી બાળકોને ભણાવો છો? મેં સાંભળ્યું છે કે તમે શાળામાં એક નાનું પુસ્તકાલય શરૂ કર્યું છે. તમને આ વિચાર ક્યાંથી આવ્યો? માફ કરજો, મને તમારો જવાબ બરાબર સંભળાયો નહીં. કૃપા કરીને ફરીથી કહેશો? ઉતાવળ કરવાની જરૂર નથી; શાંતિથી વિચારીને જવાબ આપો. અંતે, તમે અમારા વાચકોને શું કહેવા માંગો છો?",
    "A game with a young friend stays informal (તું, તારું, તારી, તને, plain commands જા and આવ); the interview with a teacher stays polite (તમે, તમારી, આવો, કહેશો?). The standard spellings are તારું and તમારું, often written તારું and તમારું."
   ]
  },
  "situations": [
   {
    "prompt": "You meet a school friend and ask what his name is. Use the informal form.",
    "criteria": [
     "Uses તારું",
     "Uses informal તું forms"
    ],
    "model": [
     "તારું નામ શું છે?",
     "What is your name? (informal, to a friend)"
    ],
    "evidence": [
     "તારું નામ શું છે?",
     "What is your name? (informal, to a friend)"
    ]
   },
   {
    "prompt": "You interview an older stranger and ask politely what her name is.",
    "criteria": [
     "Uses તમારું",
     "Uses polite તમે forms"
    ],
    "model": [
     "તમારું નામ શું છે?",
     "What is your name? (polite)"
    ],
    "evidence": [
     "તમારું નામ શું છે?",
     "What is your name? (polite)"
    ]
   },
   {
    "prompt": "You are interviewing an adult and ask what his relationship with his father was like when he was a child. Stay polite throughout.",
    "criteria": [
     "Uses તમે",
     "Uses તમારા and તમારો",
     "Does not use તું"
    ],
    "model": [
     "તમે નાના હતા ત્યારે તમારા પિતા સાથે તમારો સંબંધ કેવો હતો?",
     "What was your relationship with your father like when you were a kid?"
    ],
    "evidence": [
     "તમે નાના હતા ત્યારે તમારા પિતા સાથે તમારો સંબંધ કેવો હતો?",
     "What was your relationship with your father like when you were a kid?"
    ]
   },
   {
    "prompt": "You speak first to a friend, then to a stranger. Ask the friend informally where he lives, then ask the stranger politely where in Turkey she lives.",
    "criteria": [
     "Uses તું ક્યાં રહે છે for the friend",
     "Uses તમે … રહો છો for the stranger",
     "Switches register inside one task"
    ],
    "model": [
     "તું ક્યાં રહે છે? તમે તુર્કીમાં ક્યાં રહો છો?",
     "Where do you live? (informal) Where in Turkey do you live? (polite)"
    ],
    "evidence": [
     "તું ક્યાં રહે છે? તમે તુર્કીમાં ક્યાં રહો છો?",
     "Where do you live? (informal) Where in Turkey do you live? (polite)"
    ]
   }
  ]
 }
]);
