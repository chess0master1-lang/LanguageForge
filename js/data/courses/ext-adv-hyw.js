import { advBlock } from './_adv.js';

// Western Armenian B1–C2 depth block: 10 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HYW = advBlock('hyw', 18, [
 {
  "level": "A1",
  "title": "Saying where: մէջ and կը բնակի",
  "goal": "Say where you were born, where someone lives and where someone goes.",
  "can": [
   "Say where I was born with Թոքիոյի մէջ ծնայ",
   "Say where someone lives with Սան Տիէկօ կը բնակի",
   "Name a school as a destination with դպրոց"
  ],
  "words": [
   [
    "Թոքիոյի",
    "of Tokyo",
    "n",
    "tokioyi"
   ],
   [
    "մէջ",
    "in",
    "prep",
    "mech"
   ],
   [
    "ծնայ",
    "I was born",
    "v",
    "dzna"
   ],
   [
    "Սան Տիէկօ",
    "San Diego",
    "n",
    "san diego"
   ],
   [
    "բնակի",
    "he or she lives",
    "v",
    "pnagi"
   ],
   [
    "կոր",
    "particle after the verb, here with is living",
    "particle",
    "gor"
   ],
   [
    "Թոմը",
    "Tom",
    "n",
    "tomë"
   ],
   [
    "Եղբայրս",
    "my brother",
    "n",
    "yeghpayrs"
   ]
  ],
  "grammar": {
   "title": "Places: մէջ after the place name",
   "summary": "To say where something happened, put the place before մէջ, as in Թոքիոյի մէջ ծնայ (I was born in Tokyo).",
   "body": [
    "Western Armenian uses postpositions, so the word for in comes after the place name. In **Թոքիոյի մէջ ծնայ** the place **Թոքիոյի** comes first, then **մէջ**, then the verb **ծնայ** at the end of the sentence.",
    "The place name takes an ending before the postposition: **Թոքիոյի** has the ending -յի. The verb stays last, as in the basic order subject, object, verb that the course documents.",
    "With the verb for living the place stands before the verb and the sentence uses **կը**: **Եղբայրս Սան Տիէկօ կը բնակի կոր** means My brother is living in San Diego. The gloss shows that **կոր** after the verb goes with the sense is living.",
    "For going to a place the destination stands directly before the verb, with no postposition: **Թոմը չգնաց դպրոց** means Tom didn't go to school, and **Դպրոց երթալ չեմ ուզեր** means I don't want to go to school."
   ],
   "ex": [
    [
     "Թոքիոյի մէջ ծնայ։",
     "tokioyi mech dzna. — I was born in Tokyo."
    ],
    [
     "Եղբայրս Սան Տիէկօ կը բնակի կոր։",
     "yeghpayrs san diego gë pnagi gor. — My brother is living in San Diego."
    ],
    [
     "Թոմը չգնաց դպրոց։",
     "tomë chknats tprots. — Tom didn't go to school."
    ],
    [
     "Դպրոց երթալ չեմ ուզեր։",
     "tprots yertal chem uzer. — I don't want to go to school."
    ]
   ],
   "drills": [
    [
     "Say in Western Armenian: I was born in Tokyo.",
     [
      "Թոքիոյի մէջ ծնայ։"
     ]
    ],
    [
     "Say in Western Armenian: My brother is living in San Diego.",
     [
      "Եղբայրս Սան Տիէկօ կը բնակի կոր։"
     ]
    ],
    [
     "Say in Western Armenian: Tom didn't go to school.",
     [
      "Թոմը չգնաց դպրոց։"
     ]
    ],
    [
     "Say in Western Armenian: I don't want to go to school.",
     [
      "Դպրոց երթալ չեմ ուզեր։"
     ]
    ],
    [
     "Which word means in and comes after the place name? Answer in Western Armenian.",
     [
      "մէջ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where from",
   "lines": [
    [
     "A",
     "Թոքիոյի մէջ ծնայ։",
     "tokioyi mech dzna. — I was born in Tokyo."
    ],
    [
     "B",
     "Եղբայրս Սան Տիէկօ կը բնակի կոր։",
     "yeghpayrs san diego gë pnagi gor. — My brother is living in San Diego."
    ],
    [
     "A",
     "Թոմը չգնաց դպրոց։",
     "tomë chknats tprots. — Tom didn't go to school."
    ],
    [
     "B",
     "Դպրոց երթալ չեմ ուզեր։",
     "tprots yertal chem uzer. — I don't want to go to school."
    ],
    [
     "A",
     "Լաւ։",
     "lav. — Good."
    ],
    [
     "B",
     "Լաւ։",
     "lav. — Good."
    ]
   ],
   "qs": [
    {
     "q": "Where was A born?",
     "a": [
      "Tokyo",
      "in Tokyo"
     ]
    },
    {
     "q": "Where is B's brother living?",
     "a": [
      "San Diego",
      "in San Diego"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Asking questions: Ո՞վ and the question mark",
  "goal": "Ask a yes or no question and ask who with Ո՞վ.",
  "can": [
   "Ask Գողը տեսա՞ր to check whether someone saw the thief",
   "Ask who with Ո՞վ գիտէ",
   "Ask politely for repetition with Հաճիս ատիկա կրնա՞ս կրկնել"
  ],
  "words": [
   [
    "Ո՞վ",
    "who",
    "phrase",
    "vov"
   ],
   [
    "գիտէ",
    "he or she knows",
    "v",
    "kide"
   ],
   [
    "Գողը",
    "the thief",
    "n",
    "koghë"
   ],
   [
    "բա",
    "what about",
    "particle",
    "pa"
   ],
   [
    "որոնք",
    "which, what (plural)",
    "phrase",
    "voronk"
   ],
   [
    "ինչերեն",
    "in what language",
    "adv",
    "incheren"
   ],
   [
    "ինչպիսի",
    "what kind of",
    "phrase",
    "inchbisi"
   ],
   [
    "որպիսի",
    "what, what kind of, such",
    "phrase",
    "vorbisi"
   ],
   [
    "որերորդ",
    "what number, which in a series",
    "adv",
    "vorerort"
   ]
  ],
  "grammar": {
   "title": "Questions: intonation and Ո՞վ",
   "summary": "A yes or no question keeps the word order of a statement and changes only the intonation, as in Գողը տեսա՞ր (Did you see the thief?).",
   "body": [
    "The course documents that yes or no questions in Western Armenian use interrogative intonation only. **Գողը տեսա՞ր** means Did you see the thief? and has no special question word; the question mark ՞ sits on the stressed syllable of **տեսա՞ր**.",
    "The mark can stand on another word. In **Հաճիս ատիկա կրնա՞ս կրկնել** (Say that again, please) it sits on **կրնա՞ս**, the word being questioned.",
    "A question with a question word keeps the verb last. **Ո՞վ գիտէ** means Who knows? and **Ո՞վ** is the subject, so the order is subject then verb.",
    "Compare statements: **Ես քեզ կը սիրեմ** (I love you) and **Դուն չես գիտեր** (You don't know) are not questions, and nothing else changes except the intonation and the mark."
   ],
   "ex": [
    [
     "Գողը տեսա՞ր։",
     "koghë desar. — Did you see the thief?"
    ],
    [
     "Ո՞վ գիտէ։",
     "vov kide. — Who knows?"
    ],
    [
     "Հաճիս ատիկա կրնա՞ս կրկնել։",
     "hajis adiga krnas krknel. — Say that again, please."
    ],
    [
     "Ես քեզ կը սիրեմ:",
     "yes kez gë sirem. — I love you."
    ],
    [
     "Դուն չես գիտեր։",
     "tun ches kider. — You don't know."
    ]
   ],
   "drills": [
    [
     "Ask in Western Armenian: Did you see the thief?",
     [
      "Գողը տեսա՞ր։"
     ]
    ],
    [
     "Say in Western Armenian: Who knows?",
     [
      "Ո՞վ գիտէ։"
     ]
    ],
    [
     "Ask in Western Armenian: Say that again, please.",
     [
      "Հաճիս ատիկա կրնա՞ս կրկնել։"
     ]
    ],
    [
     "Say in Western Armenian: I love you.",
     [
      "Ես քեզ կը սիրեմ:"
     ]
    ],
    [
     "Say in Western Armenian: You don't know.",
     [
      "Դուն չես գիտեր։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who knows",
   "lines": [
    [
     "A",
     "Գողը տեսա՞ր։",
     "koghë desar. — Did you see the thief?"
    ],
    [
     "B",
     "Ո՞վ գիտէ։",
     "vov kide. — Who knows?"
    ],
    [
     "A",
     "Հաճիս ատիկա կրնա՞ս կրկնել։",
     "hajis adiga krnas krknel. — Say that again, please."
    ],
    [
     "B",
     "Լաւ։",
     "lav. — Good."
    ],
    [
     "A",
     "Դուն չես գիտեր։",
     "tun ches kider. — You don't know."
    ],
    [
     "B",
     "Ես չգիտեմ։",
     "yes chkidem. — I don't know."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B at the start?",
     "a": [
      "whether B saw the thief",
      "Did you see the thief"
     ]
    },
    {
     "q": "What does B say at the end?",
     "a": [
      "I don't know"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short lines to a friend. Ask whether the friend saw the thief, ask who knows, say that you love the friend and say Good. Use the sentences from this unit. Write about 20 words.",
   "sub": "One yes or no question with the question mark, one question with Ո՞վ, and two short statements.",
   "use": [
    "Գողը",
    "գիտէ"
   ],
   "model": [
    "Գողը տեսա՞ր։ Ո՞վ գիտէ։ Ես քեզ կը սիրեմ: Հաճիս ատիկա կրնա՞ս կրկնել։ Դուն չես գիտեր։ Լաւ։",
    "It asks a yes or no question, asks who with Ո՞վ and ends with two short statements."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and polite address: one person or several",
  "goal": "Address one person or several people with the matching command and pronoun forms.",
  "can": [
   "Tell one person Գրէ՛ and Խօսէ՛",
   "Tell several people Գրեցէ՛ք and Խօսեցէ՛ք",
   "Tell the difference between քեզ and ձեզ, and between դու and դուք"
  ],
  "words": [
   [
    "Գրէ",
    "write (to one person)",
    "v",
    "kre"
   ],
   [
    "Խօսէ",
    "speak (to one person)",
    "v",
    "khose"
   ],
   [
    "դու",
    "you (one person)",
    "phrase",
    "tu"
   ],
   [
    "դուք",
    "you (several people)",
    "phrase",
    "tuk"
   ],
   [
    "քո",
    "your (one person)",
    "phrase",
    "ko"
   ],
   [
    "ձեր",
    "your (several people)",
    "phrase",
    "tser"
   ],
   [
    "ձեզ",
    "you, object form (several people)",
    "phrase",
    "tsez"
   ],
   [
    "դուն",
    "you (one person), Western form of դու",
    "phrase",
    "tun"
   ],
   [
    "իմ",
    "my",
    "phrase",
    "im"
   ]
  ],
  "grammar": {
   "title": "Singular and plural address",
   "summary": "Commands to one person and to a group differ in their ending, as in Գրէ՛ (Write!) and Գրեցէ՛ք (Write!).",
   "body": [
    "The attested commands come in pairs. To one person: **Գրէ՛** and **Խօսէ՛**, both glossed Write! and Speak!. To several people: **Գրեցէ՛ք** and **Խօսեցէ՛ք**, with the longer ending **-եցէ՛ք**.",
    "The pronouns follow the same split. The course lists **դու** for one person and **դուք** for several, and Western Armenian also uses **դուն**, as in **Դուն չես գիտեր** (You don't know).",
    "The object pronouns split too: **քեզ** is you for one person, as in **Ես քեզ կը սիրեմ** (I love you), and **ձեզ** is the form for several people. The possessives are **քո** for one owner and **ձեր** for several.",
    "Choosing a form is how you choose a register, because you decide whom you address. The corpus does not label any form as formal, so for one person you do not know ask a native speaker which form is expected."
   ],
   "ex": [
    [
     "Գրէ՛։",
     "kre. — Write!"
    ],
    [
     "Գրեցէ՛ք։",
     "kretsek. — Write!"
    ],
    [
     "Խօսէ՛։",
     "khose. — Speak!"
    ],
    [
     "Խօսեցէ՛ք։",
     "khosetsek. — Speak!"
    ],
    [
     "Ես քեզ կը սիրեմ:",
     "yes kez gë sirem. — I love you."
    ],
    [
     "Ես ձեզ կը սիրեմ։",
     "yes tsez gë sirem. — I love you (several people)."
    ]
   ],
   "drills": [
    [
     "Tell one person in Western Armenian: Write!",
     [
      "Գրէ՛։"
     ]
    ],
    [
     "Tell several people in Western Armenian: Write!",
     [
      "Գրեցէ՛ք։"
     ]
    ],
    [
     "Tell one person in Western Armenian: Speak!",
     [
      "Խօսէ՛։"
     ]
    ],
    [
     "Tell several people in Western Armenian: Speak!",
     [
      "Խօսեցէ՛ք։"
     ]
    ],
    [
     "Say to one person in Western Armenian: I love you.",
     [
      "Ես քեզ կը սիրեմ:"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "One or many",
   "lines": [
    [
     "A",
     "Խօսէ՛։",
     "khose. — Speak!"
    ],
    [
     "B",
     "Հայերէն չեմ խօսիր։",
     "hayeren chem khosir. — I do not speak Armenian."
    ],
    [
     "A",
     "Գրէ՛։",
     "kre. — Write!"
    ],
    [
     "B",
     "Լաւ։",
     "lav. — Good."
    ],
    [
     "A",
     "Գրեցէ՛ք։",
     "kretsek. — Write!"
    ],
    [
     "B",
     "Լաւ։",
     "lav. — Good."
    ]
   ],
   "qs": [
    {
     "q": "Which of A's lines is addressed to several people?",
     "a": [
      "the last one",
      "Գրեցէ՛ք"
     ]
    },
    {
     "q": "What does B say about Armenian?",
     "a": [
      "B does not speak Armenian",
      "I do not speak Armenian"
     ]
    }
   ]
  },
  "text": {
   "title": "Writing and speaking",
   "kind": "Story",
   "paras": [
    [
     "Գրէ՛։ Խօսէ՛։",
     "kre. khose. — Write! Speak!"
    ],
    [
     "Գրեցէ՛ք։ Խօսեցէ՛ք։",
     "kretsek. khosetsek. — Write! Speak!"
    ],
    [
     "Ես քեզ կը սիրեմ: Քեզ կը սպասեմ անհամբեր:",
     "yes kez gë sirem. kez gë sbasem anhamper. — I love you. I wait for you anxiously."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph gives commands to several people?",
     "a": [
      "the second",
      "the second paragraph"
     ]
    },
    {
     "q": "How does the speaker wait for you?",
     "a": [
      "anxiously"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five short lines. Give two commands to one person, give two commands to several people and say that you love someone. Use the sentences from this unit and keep each form for the right number of people. Write about 20 words.",
   "sub": "Two singular commands, two plural commands and one sentence with քեզ.",
   "use": [
    "Գրէ",
    "Խօսէ"
   ],
   "model": [
    "Գրէ՛։ Խօսէ՛։ Գրեցէ՛ք։ Խօսեցէ՛ք։ Ես քեզ կը սիրեմ: Քեզ կը սպասեմ անհամբեր: Դուն չես գիտեր։ Լաւ։",
    "The model gives the singular pair, then the plural pair, then a sentence with քեզ."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Requests: Հաճիս and կրնալ",
  "goal": "Make a request with Հաճիս and ask whether someone can do something.",
  "can": [
   "Ask Հաճիս ատիկա կրնա՞ս կրկնել to have something repeated",
   "Give a short instruction such as Դուռը բաց",
   "Reply with Լաւ"
  ],
  "words": [
   [
    "հաճիս",
    "please",
    "particle",
    "hajis"
   ],
   [
    "ատիկա",
    "that",
    "phrase",
    "adiga"
   ],
   [
    "կրկնել",
    "to repeat",
    "v",
    "krknel"
   ],
   [
    "կրնալ",
    "can, to be able to",
    "v",
    "krnal"
   ],
   [
    "կարողանալ",
    "to be able to, to know how to",
    "v",
    "karoghanal"
   ],
   [
    "համբերել",
    "to be patient",
    "v",
    "hamperel"
   ],
   [
    "արագ",
    "quick, quickly",
    "adv",
    "arak"
   ],
   [
    "բաց",
    "open",
    "adj",
    "pats"
   ],
   [
    "դուռը",
    "the door",
    "n",
    "turë"
   ],
   [
    "լաւ",
    "good",
    "adj",
    "lav"
   ]
  ],
  "grammar": {
   "title": "Polite requests with հաճիս",
   "summary": "Add հաճիս to a request and use կրնալ to ask whether someone can, as in Հաճիս ատիկա կրնա՞ս կրկնել (Say that again, please).",
   "body": [
    "The word **հաճիս** means please. **Հաճիս ատիկա կրնա՞ս կրկնել** begins with **հաճիս**, then **ատիկա** (that), then **կրնա՞ս** (can you) and the verb **կրկնել** (to repeat) at the end.",
    "The request is built with **կրնալ**, which the course lists as can, with the neighbouring verb **կարողանալ** (to be able to). Because yes or no questions use intonation only, the question mark falls on **կրնա՞ս**.",
    "A bare instruction is shorter: **Դուռը բաց** means Open the door, and **Արագ եկո՛ւր** means Come quick! Both are direct commands, so they are the plain way to ask.",
    "A reply of agreement can be **Լաւ** (Good). The patient verb **համբերել** is on the word list because it helps when a request is slow to be met."
   ],
   "ex": [
    [
     "Հաճիս ատիկա կրնա՞ս կրկնել։",
     "hajis adiga krnas krknel. — Say that again, please."
    ],
    [
     "Դուռը բաց։",
     "turë pats. — Open the door."
    ],
    [
     "Արագ եկո՛ւր։",
     "arak yegur. — Come quick!"
    ],
    [
     "Լաւ։",
     "lav. — Good."
    ]
   ],
   "drills": [
    [
     "Say in Western Armenian: Say that again, please.",
     [
      "Հաճիս ատիկա կրնա՞ս կրկնել։"
     ]
    ],
    [
     "Say in Western Armenian: Open the door.",
     [
      "Դուռը բաց։"
     ]
    ],
    [
     "Say in Western Armenian: Come quick!",
     [
      "Արագ եկո՛ւր։"
     ]
    ],
    [
     "Say in Western Armenian: Good.",
     [
      "Լաւ։"
     ]
    ],
    [
     "Which word means please? Answer in Western Armenian.",
     [
      "հաճիս"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the door",
   "lines": [
    [
     "A",
     "Արագ եկո՛ւր։",
     "arak yegur. — Come quick!"
    ],
    [
     "B",
     "Դուռը բաց։",
     "turë pats. — Open the door."
    ],
    [
     "A",
     "Լաւ։",
     "lav. — Good."
    ],
    [
     "B",
     "Հաճիս ատիկա կրնա՞ս կրկնել։",
     "hajis adiga krnas krknel. — Say that again, please."
    ],
    [
     "A",
     "Դուռը բաց։",
     "turë pats. — Open the door."
    ],
    [
     "B",
     "Լաւ։",
     "lav. — Good."
    ]
   ],
   "qs": [
    {
     "q": "What does A tell B to do first?",
     "a": [
      "to come quick",
      "Come quick"
     ]
    },
    {
     "q": "What does B ask A to do?",
     "a": [
      "to say it again",
      "repeat it"
     ]
    }
   ]
  },
  "text": {
   "title": "Come in",
   "kind": "Story",
   "paras": [
    [
     "Արագ եկո՛ւր։ Դուռը բաց։",
     "arak yegur. turë pats. — Come quick! Open the door."
    ],
    [
     "Հաճիս ատիկա կրնա՞ս կրկնել։ Լաւ։",
     "hajis adiga krnas krknel. lav. — Say that again, please. Good."
    ],
    [
     "Ես քեզ կը սիրեմ: Քեզ կը սպասեմ անհամբեր:",
     "yes kez gë sirem. kez gë sbasem anhamper. — I love you. I wait for you anxiously."
    ]
   ],
   "qs": [
    {
     "q": "What is the request in the second paragraph?",
     "a": [
      "to say it again",
      "to repeat it"
     ]
    },
    {
     "q": "How is the person waited for in the last paragraph?",
     "a": [
      "anxiously"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You did not catch what a person said and want to ask them courteously to repeat it.",
    "criteria": [
     "Includes the polite word հաճիս",
     "Asks whether the listener can repeat it, with կրնա՞ս"
    ],
    "model": [
     "Հաճիս ատիկա կրնա՞ս կրկնել։",
     "Say that again, please."
    ],
    "evidence": [
     "Հաճիս ատիկա կրնա՞ս կրկնել։",
     "Say that again, please."
    ]
   },
   {
    "prompt": "You are carrying heavy bags and need someone to let you in. Give a short, bare instruction with no softener.",
    "criteria": [
     "A short direct command",
     "No polite word հաճիս",
     "Tells the listener to open the door"
    ],
    "model": [
     "Դուռը բաց։",
     "Open the door."
    ],
    "evidence": [
     "Դուռը բաց։",
     "Open the door."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Reporting: Ես ըսի անոր",
  "goal": "Say what you told someone and place the person you speak to.",
  "can": [
   "Say Ես ըսի անոր to report what I told him or her",
   "Use ան, նա and ինքը for he or she",
   "Say I and you with ես and քեզ"
  ],
  "words": [
   [
    "ըսի",
    "I told",
    "v",
    "ësi"
   ],
   [
    "անոր",
    "to him or her, his, her",
    "phrase",
    "anor"
   ],
   [
    "ան",
    "he, she",
    "phrase",
    "an"
   ],
   [
    "ինքը",
    "he, she, it; himself, herself",
    "phrase",
    "inkë"
   ],
   [
    "նա",
    "he, she; that",
    "phrase",
    "na"
   ],
   [
    "ինձ",
    "me",
    "phrase",
    "ints"
   ],
   [
    "մենք",
    "we",
    "phrase",
    "menk"
   ],
   [
    "գիտեմ",
    "I know",
    "v",
    "kidem"
   ]
  ],
  "grammar": {
   "title": "Reporting with ըսի and անոր",
   "summary": "Say who you told with ըսի and անոր, as in Ես ըսի անոր (I told him).",
   "body": [
    "To say what you told someone, use **ըսի** for I told and **անոր** for the person. **Ես ըսի անոր** means I told him. The gloss of **անոր** in the course is his, her, its, and here it names the person told.",
    "The person told stands after the verb in **Ես ըսի անոր**. The order differs from **Ես քեզ կը սիրեմ** (I love you), where **քեզ** stands before the verb. Both orders appear in the attested sentences.",
    "Third persons are **ան** and **նա** (he or she) and **ինքը** (he himself, she herself). The first person plural is **մենք**, and **ինձ** means me.",
    "Questions about what others know use the same pieces: **Ո՞վ գիտէ** means Who knows? and **Դուն չես գիտեր** means You don't know."
   ],
   "ex": [
    [
     "Ես ըսի անոր։",
     "yes ësi anor. — I told him."
    ],
    [
     "Ես քեզ կը սիրեմ:",
     "yes kez gë sirem. — I love you."
    ],
    [
     "Քեզ կը սպասեմ անհամբեր:",
     "kez gë sbasem anhamper. — I wait for you anxiously."
    ],
    [
     "Ո՞վ գիտէ։",
     "vov kide. — Who knows?"
    ],
    [
     "Դուն չես գիտեր։",
     "tun ches kider. — You don't know."
    ]
   ],
   "drills": [
    [
     "Say in Western Armenian: I told him.",
     [
      "Ես ըսի անոր։"
     ]
    ],
    [
     "Say in Western Armenian: I love you.",
     [
      "Ես քեզ կը սիրեմ:"
     ]
    ],
    [
     "Say in Western Armenian: I wait for you anxiously.",
     [
      "Քեզ կը սպասեմ անհամբեր:"
     ]
    ],
    [
     "Say in Western Armenian: Who knows?",
     [
      "Ո՞վ գիտէ։"
     ]
    ],
    [
     "Say in Western Armenian: You don't know.",
     [
      "Դուն չես գիտեր։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "I told him",
   "lines": [
    [
     "A",
     "Գողը տեսա՞ր։",
     "koghë desar. — Did you see the thief?"
    ],
    [
     "B",
     "Ես ըսի անոր։",
     "yes ësi anor. — I told him."
    ],
    [
     "A",
     "Ո՞վ գիտէ։",
     "vov kide. — Who knows?"
    ],
    [
     "B",
     "Դուն չես գիտեր։",
     "tun ches kider. — You don't know."
    ],
    [
     "A",
     "Ես քեզ կը սիրեմ:",
     "yes kez gë sirem. — I love you."
    ],
    [
     "B",
     "Քեզ կը սպասեմ անհամբեր:",
     "kez gë sbasem anhamper. — I wait for you anxiously."
    ]
   ],
   "qs": [
    {
     "q": "What does B say about the thief?",
     "a": [
      "I told him",
      "B told him"
     ]
    },
    {
     "q": "How does B wait for A?",
     "a": [
      "anxiously"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short lines. Say that you told him, ask who knows, say that you love the reader and say that you wait anxiously. Use the sentences from this unit. Write about 20 words.",
   "sub": "A sentence with ըսի and անոր, a question with Ո՞վ, and two sentences with քեզ.",
   "use": [
    "ըսի",
    "անոր"
   ],
   "model": [
    "Ես ըսի անոր։ Ո՞վ գիտէ։ Ես քեզ կը սիրեմ: Քեզ կը սպասեմ անհամբեր: Գողը տեսա՞ր։ Լաւ։",
    "The model reports what was told, asks a question and uses քեզ twice."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal and informal register: դուն, քեզ and ձեզ",
  "goal": "Choose between the one-person and several-people forms of you.",
  "can": [
   "Use դուն and քեզ for one person",
   "Use ձեզ for several people",
   "Say I wait for you with Քեզ կը սպասեմ"
  ],
  "words": [
   [
    "քեզ",
    "you, object form (one person)",
    "phrase",
    "kez"
   ],
   [
    "սիրեմ",
    "I love",
    "v",
    "sirem"
   ],
   [
    "սպասեմ",
    "I wait",
    "v",
    "sbasem"
   ],
   [
    "անհամբեր",
    "anxiously",
    "adv",
    "anhamper"
   ],
   [
    "չես",
    "you are not",
    "v",
    "ches"
   ],
   [
    "գիտեր",
    "you know",
    "v",
    "kider"
   ],
   [
    "սա",
    "this",
    "phrase",
    "sa"
   ],
   [
    "ասիկա",
    "this",
    "phrase",
    "asiga"
   ],
   [
    "այսպես",
    "so, this way",
    "adv",
    "aysbes"
   ]
  ],
  "grammar": {
   "title": "Choosing the form of you",
   "summary": "Choose քեզ for one person and ձեզ for several, as in Ես քեզ կը սիրեմ (I love you).",
   "body": [
    "For one person the attested forms are **դուն** and **քեզ**. **Դուն չես գիտեր** means You don't know, and **Ես քեզ կը սիրեմ** means I love you. The course gives **դուն** as the Western Armenian form of **դու**.",
    "The object can come first. In **Քեզ կը սպասեմ անհամբեր** (I wait for you anxiously) **քեզ** opens the sentence, the verb **կը սպասեմ** follows and the adverb **անհամբեր** closes it.",
    "For several people the course lists **դուք** (you) and **ձեզ** (you, object). Replacing **քեզ** with **ձեզ** gives **Ես ձեզ կը սիրեմ**, the same sentence for a group.",
    "Which form to use for one person you do not know well is a matter of register. The corpus does not label any form as formal or informal, so ask a native speaker before relying on a choice."
   ],
   "ex": [
    [
     "Դուն չես գիտեր։",
     "tun ches kider. — You don't know."
    ],
    [
     "Ես քեզ կը սիրեմ:",
     "yes kez gë sirem. — I love you."
    ],
    [
     "Քեզ կը սպասեմ անհամբեր:",
     "kez gë sbasem anhamper. — I wait for you anxiously."
    ],
    [
     "Ես ձեզ կը սիրեմ։",
     "yes tsez gë sirem. — I love you (several people)."
    ]
   ],
   "drills": [
    [
     "Say to one person in Western Armenian: You don't know.",
     [
      "Դուն չես գիտեր։"
     ]
    ],
    [
     "Say to one person in Western Armenian: I love you.",
     [
      "Ես քեզ կը սիրեմ:"
     ]
    ],
    [
     "Say to one person in Western Armenian: I wait for you anxiously.",
     [
      "Քեզ կը սպասեմ անհամբեր:"
     ]
    ],
    [
     "Say in Western Armenian: Did you see the thief?",
     [
      "Գողը տեսա՞ր։"
     ]
    ],
    [
     "Say in Western Armenian: Who knows?",
     [
      "Ո՞վ գիտէ։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Waiting",
   "lines": [
    [
     "A",
     "Գողը տեսա՞ր։",
     "koghë desar. — Did you see the thief?"
    ],
    [
     "B",
     "Դուն չես գիտեր։",
     "tun ches kider. — You don't know."
    ],
    [
     "A",
     "Ես քեզ կը սիրեմ:",
     "yes kez gë sirem. — I love you."
    ],
    [
     "B",
     "Քեզ կը սպասեմ անհամբեր:",
     "kez gë sbasem anhamper. — I wait for you anxiously."
    ],
    [
     "A",
     "Լաւ։",
     "lav. — Good."
    ],
    [
     "B",
     "Լաւ։",
     "lav. — Good."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does A use for B?",
     "a": [
      "քեզ",
      "kez"
     ]
    },
    {
     "q": "What does B say about the waiting?",
     "a": [
      "B waits anxiously",
      "anxiously"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Narrating: endings for who did it",
  "goal": "Tell what happened in the past and show who did it with the verb ending.",
  "can": [
   "Say I was born with ծնայ and I told with ըսի",
   "Say she wrote with գրեց and he did not go with չգնաց",
   "Ask Did you see with տեսա՞ր"
  ],
  "words": [
   [
    "գրեց",
    "he or she wrote",
    "v",
    "krets"
   ],
   [
    "բազմաթիւ",
    "many",
    "adj",
    "pazmativ"
   ],
   [
    "նախադասութիւններ",
    "sentences",
    "n",
    "nakhadasutiunner"
   ],
   [
    "գնանք",
    "let's go",
    "phrase",
    "knank"
   ],
   [
    "գնացինք",
    "let's go, hurry up",
    "phrase",
    "knatsink"
   ],
   [
    "ճաշել",
    "to dine, to have dinner",
    "v",
    "jashel"
   ],
   [
    "նախաճաշել",
    "to have breakfast",
    "v",
    "nakhajashel"
   ],
   [
    "վիճել",
    "to argue",
    "v",
    "vijel"
   ],
   [
    "անել",
    "to do",
    "v",
    "anel"
   ],
   [
    "կատարել",
    "to do, to perform",
    "v",
    "gadarel"
   ]
  ],
  "grammar": {
   "title": "Past forms and who did it",
   "summary": "The ending of a past verb shows who did it, as in Թոքիոյի մէջ ծնայ (I was born in Tokyo) and Բազմաթիւ նախադասութիւններ գրեց (She wrote many sentences).",
   "body": [
    "The course documents subject affixes on the verb, so the ending shows the doer. **ծնայ** (I was born) and **ըսի** (I told) both have an ending for I, as in **Թոքիոյի մէջ ծնայ** and **Ես ըսի անոր** (I told him).",
    "For you the ending is different: **Գողը տեսա՞ր** means Did you see the thief? and the verb **տեսար** closes the sentence with -ր.",
    "For he, she or a named person the verb ends in -ց: **Բազմաթիւ նախադասութիւններ գրեց** means She wrote many sentences, and **Թոմը չգնաց դպրոց** means Tom didn't go to school.",
    "The verb is last in all four sentences, as the basic word order SOV predicts, and the object **բազմաթիւ նախադասութիւններ** stands before **գրեց**."
   ],
   "ex": [
    [
     "Թոքիոյի մէջ ծնայ։",
     "tokioyi mech dzna. — I was born in Tokyo."
    ],
    [
     "Ես ըսի անոր։",
     "yes ësi anor. — I told him."
    ],
    [
     "Գողը տեսա՞ր։",
     "koghë desar. — Did you see the thief?"
    ],
    [
     "Բազմաթիւ նախադասութիւններ գրեց։",
     "pazmativ nakhadasutiunner krets. — She wrote many sentences."
    ],
    [
     "Թոմը չգնաց դպրոց։",
     "tomë chknats tprots. — Tom didn't go to school."
    ]
   ],
   "drills": [
    [
     "Say in Western Armenian: I was born in Tokyo.",
     [
      "Թոքիոյի մէջ ծնայ։"
     ]
    ],
    [
     "Say in Western Armenian: I told him.",
     [
      "Ես ըսի անոր։"
     ]
    ],
    [
     "Ask in Western Armenian: Did you see the thief?",
     [
      "Գողը տեսա՞ր։"
     ]
    ],
    [
     "Say in Western Armenian: She wrote many sentences.",
     [
      "Բազմաթիւ նախադասութիւններ գրեց։"
     ]
    ],
    [
     "Say in Western Armenian: Tom didn't go to school.",
     [
      "Թոմը չգնաց դպրոց։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What happened",
   "lines": [
    [
     "A",
     "Թոքիոյի մէջ ծնայ։",
     "tokioyi mech dzna. — I was born in Tokyo."
    ],
    [
     "B",
     "Ես ըսի անոր։",
     "yes ësi anor. — I told him."
    ],
    [
     "A",
     "Գողը տեսա՞ր։",
     "koghë desar. — Did you see the thief?"
    ],
    [
     "B",
     "Բազմաթիւ նախադասութիւններ գրեց։",
     "pazmativ nakhadasutiunner krets. — She wrote many sentences."
    ],
    [
     "A",
     "Թոմը չգնաց դպրոց։",
     "tomë chknats tprots. — Tom didn't go to school."
    ],
    [
     "B",
     "Լաւ։",
     "lav. — Good."
    ]
   ],
   "qs": [
    {
     "q": "What did she write?",
     "a": [
      "many sentences"
     ]
    },
    {
     "q": "Who did not go to school?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal register: thanks and handing over",
  "goal": "Hand something over and thank someone with forms for one person or several.",
  "can": [
   "Hand something over with Ստացիր to one person and Ստացեք to several",
   "Say thanks with Մերսի",
   "Wish Happy New Year with Շնորհավոր Նոր Տարի"
  ],
  "words": [
   [
    "ստացիր",
    "here you are, to one person",
    "phrase",
    "sdatsir"
   ],
   [
    "ստացեք",
    "here you are, to several people",
    "phrase",
    "sdatsek"
   ],
   [
    "մերսի",
    "thanks, thank you",
    "particle",
    "mersi"
   ],
   [
    "շնորհավոր",
    "happy, congratulations",
    "adj",
    "shnorhavor"
   ],
   [
    "նոր",
    "new",
    "adj",
    "nor"
   ],
   [
    "տարի",
    "year",
    "n",
    "dari"
   ],
   [
    "դավայ",
    "let's, let us go",
    "particle",
    "tavay"
   ],
   [
    "հայտէ",
    "come on, let's go",
    "particle",
    "hayde"
   ],
   [
    "կտեսնվենք",
    "see you later",
    "phrase",
    "gdesnvenk"
   ]
  ],
  "grammar": {
   "title": "Handing over and thanking",
   "summary": "Hand something over with Ստացիր to one person and Ստացեք to several, and thank with Մերսի.",
   "body": [
    "When you hand something over, the course lists two forms of here you are: **ստացիր** for one person and **ստացեք** for several. They follow the same split as the commands **Գրէ՛** and **Գրեցէ՛ք** (Write!), which end in -ի and -եցէ՛ք.",
    "To thank someone the course gives **մերսի**, glossed thanks and thank you, next to **շնորհակալ եմ** which the first unit taught. Both mean thanks, but the corpus does not say which is more formal.",
    "A set phrase for the new year is **Շնորհավոր Նոր Տարի՛** (Happy New Year!), with the exclamation mark on **Տարի՛**.",
    "Register here means choosing the singular or plural form for the person you hand something to. The corpus does not label forms as formal, so listen to which form a native speaker uses with you."
   ],
   "ex": [
    [
     "Շնորհավոր Նոր Տարի՛։",
     "shnorhavor nor dari. — Happy New Year!"
    ],
    [
     "Գրէ՛։",
     "kre. — Write!"
    ],
    [
     "Գրեցէ՛ք։",
     "kretsek. — Write!"
    ],
    [
     "Ես քեզ կը սիրեմ:",
     "yes kez gë sirem. — I love you."
    ],
    [
     "Ստացիր։",
     "sdatsir. — Here you are (to one person)."
    ],
    [
     "Ստացեք։",
     "sdatsek. — Here you are (to several people)."
    ]
   ],
   "drills": [
    [
     "Say in Western Armenian: Happy New Year!",
     [
      "Շնորհավոր Նոր Տարի՛։"
     ]
    ],
    [
     "Tell one person in Western Armenian: Write!",
     [
      "Գրէ՛։"
     ]
    ],
    [
     "Tell several people in Western Armenian: Write!",
     [
      "Գրեցէ՛ք։"
     ]
    ],
    [
     "Say to one person in Western Armenian: I love you.",
     [
      "Ես քեզ կը սիրեմ:"
     ]
    ],
    [
     "Which word means thanks? Answer in Western Armenian.",
     [
      "մերսի"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "New Year gifts",
   "lines": [
    [
     "A",
     "Շնորհավոր Նոր Տարի՛։",
     "shnorhavor nor dari. — Happy New Year!"
    ],
    [
     "B",
     "Շնորհավոր Նոր Տարի՛։",
     "shnorhavor nor dari. — Happy New Year!"
    ],
    [
     "A",
     "Ստացիր։",
     "sdatsir. — Here you are."
    ],
    [
     "B",
     "Մերսի։",
     "mersi. — Thanks."
    ],
    [
     "A",
     "Ստացեք։",
     "sdatsek. — Here you are."
    ],
    [
     "B",
     "Մերսի։",
     "mersi. — Thanks."
    ]
   ],
   "qs": [
    {
     "q": "What do A and B wish each other?",
     "a": [
      "Happy New Year"
     ]
    },
    {
     "q": "How does B answer when A hands something over?",
     "a": [
      "Thanks",
      "with mersi"
     ]
    }
   ]
  },
  "text": {
   "title": "New Year",
   "kind": "Letter",
   "paras": [
    [
     "Շնորհավոր Նոր Տարի՛։ Լո՜յս բարի։",
     "shnorhavor nor dari. luys pari. — Happy New Year! Goodnight!"
    ],
    [
     "Ստացիր։ Մերսի։",
     "sdatsir. mersi. — Here you are. Thanks."
    ],
    [
     "Ստացեք։ Մերսի։ Գիշե՜ր բարի։",
     "sdatsek. mersi. kisher pari. — Here you are. Thanks. Goodnight!"
    ]
   ],
   "qs": [
    {
     "q": "What is wished in the first paragraph?",
     "a": [
      "Happy New Year",
      "a happy new year"
     ]
    },
    {
     "q": "Which paragraph hands something to several people?",
     "a": [
      "the third",
      "the third paragraph"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Verb or noun: ցաւի and ցաւ",
  "goal": "Say the same thing with a verb or with a noun, and say what you have.",
  "can": [
   "Say Ստամոքսս կը ցաւի with a verb",
   "Say Ստամոքսի ցաւ ունիմ with a noun",
   "Say what you or we have with ունիմ and ունինք"
  ],
  "words": [
   [
    "ստամոքսս",
    "my stomach",
    "n",
    "sdamokss"
   ],
   [
    "ստամոքսի",
    "of the stomach",
    "n",
    "sdamoksi"
   ],
   [
    "ցաւ",
    "pain",
    "n",
    "tsav"
   ],
   [
    "ցաւի",
    "it hurts",
    "v",
    "tsavi"
   ],
   [
    "թշնամիներ",
    "enemies",
    "n",
    "tshnaminer"
   ],
   [
    "գետնախնձոր",
    "potato",
    "n",
    "ketnakhntsor"
   ],
   [
    "հայերէն",
    "Armenian",
    "n",
    "hayeren"
   ],
   [
    "խօսիր",
    "you speak, I speak",
    "v",
    "khosir"
   ],
   [
    "ուզեր",
    "wanting",
    "v",
    "uzer"
   ]
  ],
  "grammar": {
   "title": "Say it with a noun: ցաւ ունիմ",
   "summary": "The same fact can use a verb or a noun, as in Ստամոքսս կը ցաւի and Ստամոքսի ցաւ ունիմ, both meaning I have a stomachache.",
   "body": [
    "A pain can be reported with a verb: **Ստամոքսս կը ցաւի** has the verb **ցաւի** with **կը** and the ending -ս on the noun for my stomach. The gloss in the course is I have a stomachache.",
    "The same pain can be reported with a noun: **Ստամոքսի ցաւ ունիմ** has the noun **ցաւ** and the verb **ունիմ** (I have). The gloss is again I have a stomachache.",
    "In the noun version the owner stands before the noun, **ստամոքսի ցաւ** (the stomach's pain), which matches the documented order Genitive then Noun.",
    "The verb for having works with other nouns: **Թշնամիներ չունիմ** means I do not have enemies, and **Գետնախնձոր մ'ունինք** means We've got a potato, with **ունինք** for we have."
   ],
   "ex": [
    [
     "Ստամոքսս կը ցաւի։",
     "sdamokss gë tsavi. — I have a stomachache."
    ],
    [
     "Ստամոքսի ցաւ ունիմ:",
     "sdamoksi tsav unim. — I have a stomachache."
    ],
    [
     "Թշնամիներ չունիմ։",
     "tshnaminer chunim. — I do not have enemies."
    ],
    [
     "Գետնախնձոր մ'ունինք։",
     "ketnakhntsor m'unink. — We've got a potato."
    ]
   ],
   "drills": [
    [
     "Say with a verb in Western Armenian: I have a stomachache.",
     [
      "Ստամոքսս կը ցաւի։"
     ]
    ],
    [
     "Say with a noun in Western Armenian: I have a stomachache.",
     [
      "Ստամոքսի ցաւ ունիմ:"
     ]
    ],
    [
     "Say in Western Armenian: I do not have enemies.",
     [
      "Թշնամիներ չունիմ։"
     ]
    ],
    [
     "Say in Western Armenian: We've got a potato.",
     [
      "Գետնախնձոր մ'ունինք։"
     ]
    ],
    [
     "Say in Western Armenian: I do not speak Armenian.",
     [
      "Հայերէն չեմ խօսիր։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A stomachache",
   "lines": [
    [
     "A",
     "Ստամոքսս կը ցաւի։",
     "sdamokss gë tsavi. — I have a stomachache."
    ],
    [
     "B",
     "Ստամոքսի ցաւ ունիմ:",
     "sdamoksi tsav unim. — I have a stomachache."
    ],
    [
     "A",
     "Գետնախնձոր մ'ունինք։",
     "ketnakhntsor m'unink. — We've got a potato."
    ],
    [
     "B",
     "Լաւ։",
     "lav. — Good."
    ],
    [
     "A",
     "Հայերէն չեմ խօսիր։",
     "hayeren chem khosir. — I do not speak Armenian."
    ],
    [
     "B",
     "Լաւ։",
     "lav. — Good."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with A?",
     "a": [
      "a stomachache",
      "A has a stomachache"
     ]
    },
    {
     "q": "What do A and B have?",
     "a": [
      "a potato"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five short lines. Say that you have a stomachache with a verb, say it again with a noun, say that you have no enemies, say that you have a potato and say that you do not speak Armenian. Use the sentences from this unit. Write about 25 words.",
   "sub": "One sentence with ցաւի, one with ցաւ ունիմ, and three sentences with ունիմ, ունինք or չեմ.",
   "use": [
    "ցաւ",
    "ստամոքսի"
   ],
   "model": [
    "Ստամոքսս կը ցաւի։ Ստամոքսի ցաւ ունիմ: Թշնամիներ չունիմ։ Գետնախնձոր մ'ունինք։ Հայերէն չեմ խօսիր։",
    "The model says the stomachache twice, once with a verb and once with a noun, then adds what is had and not spoken."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Fixed expressions: Գիշե՜ր բարի and Ո՞վ գիտէ",
  "goal": "Use set phrases for the night, the new year and not knowing.",
  "can": [
   "Say goodnight with Լո՜յս բարի and Գիշե՜ր բարի",
   "Wish Happy New Year with Շնորհավոր Նոր Տարի",
   "Answer with Ո՞վ գիտէ or Եսիմ when you do not know"
  ],
  "words": [
   [
    "գիշեր",
    "night",
    "n",
    "kisher"
   ],
   [
    "եսիմ",
    "I don't know, who knows",
    "phrase",
    "yesim"
   ],
   [
    "աջաբ",
    "I wonder",
    "particle",
    "achap"
   ],
   [
    "իմա",
    "that is",
    "particle",
    "ima"
   ],
   [
    "լուռ",
    "silent",
    "adj",
    "lur"
   ],
   [
    "անզգույշ",
    "careless, indiscreet",
    "adj",
    "anzkuysh"
   ],
   [
    "չգիտեմ",
    "I don't know",
    "phrase",
    "chkidem"
   ],
   [
    "կան",
    "there are",
    "v",
    "gan"
   ],
   [
    "աջ",
    "right, not left",
    "adj",
    "ach"
   ]
  ],
  "grammar": {
   "title": "Fixed expressions",
   "summary": "Fixed expressions are learned whole, as in Գիշե՜ր բարի (Goodnight!).",
   "body": [
    "Two attested expressions mean goodnight: **Լո՜յս բարի** and **Գիշե՜ր բարի**. Each has a short noun, **լոյս** (light) or **գիշեր** (night), then **բարի** (good), and the exclamation mark sits on the first word.",
    "The set phrase for the new year is **Շնորհավոր Նոր Տարի՛**, with **շնորհավոր**, **նոր** (new) and **տարի** (year).",
    "To say that you do not know there are several expressions in the course. **Ո՞վ գիտէ** means Who knows?, **եսիմ** means I don't know or who knows, **չգիտեմ** means I don't know, and **աջաբ** means I wonder.",
    "Learn each expression as one block and do not change its parts. The corpus shows the forms only in these blocks, so only the blocks are safe to use."
   ],
   "ex": [
    [
     "Լո՜յս բարի։",
     "luys pari. — Goodnight!"
    ],
    [
     "Գիշե՜ր բարի։",
     "kisher pari. — Goodnight!"
    ],
    [
     "Շնորհավոր Նոր Տարի՛։",
     "shnorhavor nor dari. — Happy New Year!"
    ],
    [
     "Ո՞վ գիտէ։",
     "vov kide. — Who knows?"
    ],
    [
     "Դուն չես գիտեր։",
     "tun ches kider. — You don't know."
    ]
   ],
   "drills": [
    [
     "Say goodnight in Western Armenian with the word for light.",
     [
      "Լո՜յս բարի։"
     ]
    ],
    [
     "Say goodnight in Western Armenian with the word for night.",
     [
      "Գիշե՜ր բարի։"
     ]
    ],
    [
     "Say in Western Armenian: Happy New Year!",
     [
      "Շնորհավոր Նոր Տարի՛։"
     ]
    ],
    [
     "Say in Western Armenian: Who knows?",
     [
      "Ո՞վ գիտէ։"
     ]
    ],
    [
     "Say in Western Armenian: You don't know.",
     [
      "Դուն չես գիտեր։"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Goodnight",
   "lines": [
    [
     "A",
     "Լո՜յս բարի։",
     "luys pari. — Goodnight!"
    ],
    [
     "B",
     "Գիշե՜ր բարի։",
     "kisher pari. — Goodnight!"
    ],
    [
     "A",
     "Ո՞վ գիտէ։",
     "vov kide. — Who knows?"
    ],
    [
     "B",
     "Աջաբ։",
     "achap. — I wonder."
    ],
    [
     "A",
     "Շնորհավոր Նոր Տարի՛։",
     "shnorhavor nor dari. — Happy New Year!"
    ],
    [
     "B",
     "Շնորհավոր Նոր Տարի՛։",
     "shnorhavor nor dari. — Happy New Year!"
    ]
   ],
   "qs": [
    {
     "q": "How does B answer Լո՜յս բարի?",
     "a": [
      "with Գիշե՜ր բարի",
      "Goodnight"
     ]
    },
    {
     "q": "What does B say after Who knows?",
     "a": [
      "I wonder"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note of five lines for the end of the year. Wish the reader Happy New Year, say goodnight twice with both expressions, ask who knows and say that you love the reader. Use the sentences from this unit. Write about 25 words.",
   "sub": "The new year wish, both goodnight expressions, the question Ո՞վ գիտէ and a sentence with քեզ.",
   "use": [
    "գիշեր"
   ],
   "model": [
    "Շնորհավոր Նոր Տարի՛։ Լո՜յս բարի։ Գիշե՜ր բարի։ Ո՞վ գիտէ։ Ես քեզ կը սիրեմ: Դուն չես գիտեր։ Քեզ կը սպասեմ անհամբեր:",
    "The model joins the new year wish and both goodnight expressions with a question and a sentence of affection."
   ]
  }
 }
]);
