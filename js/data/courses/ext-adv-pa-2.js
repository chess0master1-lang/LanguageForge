import { advBlock } from './_adv.js';

// Punjabi B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PA_2 = advBlock('pa', 34, [
 {
  "level": "A1",
  "title": "Saying no: ਨਹੀਂ and ਕੁਝ ਨਹੀਂ",
  "goal": "Say no with ਨਹੀਂ and say nothing with ਕੁਝ ਨਹੀਂ.",
  "can": [
   "Say ਕੁਝ ਨਹੀਂ ਹੋਇਆ। (Nothing happened.)",
   "Say ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ। (I don't know.) before a question",
   "Say what you are not with … ਨਹੀਂ ਹਾਂ"
  ],
  "words": [
   [
    "ਖਰੀਦ",
    "buy",
    "v",
    "kharīd"
   ],
   [
    "ਖਤਮ",
    "finished, ended",
    "adj",
    "khatam"
   ],
   [
    "ਨੀਂਦ",
    "sleep",
    "n",
    "nīnd"
   ],
   [
    "ਪੂਰੀ",
    "complete, enough",
    "adj",
    "pūrī"
   ],
   [
    "ਪਤਾ",
    "known (as in ਪਤਾ ਨਹੀਂ, don't know)",
    "n",
    "patā"
   ],
   [
    "ਅਜ",
    "today",
    "adv",
    "aj"
   ],
   [
    "ਕਦੀ",
    "ever, never (with ਨਹੀਂ)",
    "adv",
    "kadī"
   ],
   [
    "ਕਹਾਂ",
    "I may say",
    "v",
    "kahā̃"
   ],
   [
    "ਆਦਮੀ",
    "man, kind of person",
    "n",
    "ādamī"
   ],
   [
    "ਕੁਝ",
    "something, anything",
    "pron",
    "kujh"
   ],
   [
    "ਹੁੰਦੀ",
    "happens (f.)",
    "v",
    "hundī"
   ],
   [
    "ਹੋਣਾ",
    "to be, to happen",
    "v",
    "hoṇā"
   ],
   [
    "ਓਦਾਂ",
    "like that",
    "adv",
    "oddā̃"
   ],
   [
    "ਰਹੇ",
    "(progressive, plural)",
    "v",
    "rahe"
   ]
  ],
  "grammar": {
   "title": "ਨਹੀਂ: saying no and nothing",
   "summary": "Punjabi puts ਨਹੀਂ before the verb, or before ਹਾਂ with a state: ਕੁਝ ਨਹੀਂ ਹੋਇਆ। (Nothing happened.) and ਮੈਂ ਓਦਾਂ ਦਾ ਅਾਦਮੀ ਨਹੀਂ ਹਾਂ । (I'm not that kind of guy.).",
   "body": [
    "**ਨਹੀਂ** makes a sentence negative. With ਕੁਝ (something) it means nothing: **ਕੁਝ ਨਹੀਂ** ਹੋਇਆ। (Nothing happened.) and ਅਜ ਅਸੀਂ **ਕੁਝ ਨਹੀਂ** ਖਰੀਦ ਰਹੇ। (We're not buying anything today.).",
    "With ਹਾਂ (am) the negative stands before the verb: ਮੈਂ ਓਦਾਂ ਦਾ ਅਾਦਮੀ **ਨਹੀਂ** ਹਾਂ । (I'm not that kind of guy.). With ਪਤਾ it says you do not know: ਮੈਨੂੰ **ਨਹੀਂ** ਪਤਾ ਮੈਂ ਕੀ ਕਹਾਂ। (I just don't know what to say.).",
    "With a habitual verb the negative also stands before it: ਮੇਰੀ ਨੀਂਦ ਪੂਰੀ **ਨਹੀਂ** ਹੁੰਦੀ । (I don't get enough sleep.). With a future form: ਇਹ ਤਾਂ ਕਦੀ ਖਤਮ **ਨਹੀਂ** ਹੋਣਾ। (This is never going to end.).",
    "So ਨਹੀਂ sits just before the verb at the end of the sentence, whatever the tense."
   ],
   "ex": [
    [
     "ਕੁਝ ਨਹੀਂ ਹੋਇਆ।",
     "kujh nahī̃ hoiā. — Nothing happened."
    ],
    [
     "ਮੈਂ ਓਦਾਂ ਦਾ ਅਾਦਮੀ ਨਹੀਂ ਹਾਂ ।",
     "maĩ odā̃ dā ādmī nahī̃ hā̃. — I'm not that kind of guy."
    ],
    [
     "ਅਜ ਅਸੀਂ ਕੁਝ ਨਹੀਂ ਖਰੀਦ ਰਹੇ।",
     "aj asī̃ kujh nahī̃ kharīd rahe. — We're not buying anything today."
    ],
    [
     "ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ ਮੈਂ ਕੀ ਕਹਾਂ।",
     "mainū̃ nahī̃ patā maĩ kī kahā̃. — I just don't know what to say."
    ],
    [
     "ਮੇਰੀ ਨੀਂਦ ਪੂਰੀ ਨਹੀਂ ਹੁੰਦੀ ।",
     "merī nī̃d pūrī nahī̃ hundī. — I don't get enough sleep."
    ],
    [
     "ਇਹ ਤਾਂ ਕਦੀ ਖਤਮ ਨਹੀਂ ਹੋਣਾ।",
     "ih tā̃ kadī khatam nahī̃ hoṇā. — This is never going to end."
    ]
   ],
   "drills": [
    [
     "Say in Punjabi: Nothing happened.",
     [
      "ਕੁਝ ਨਹੀਂ ਹੋਇਆ।"
     ]
    ],
    [
     "Say in Punjabi: I'm not that kind of guy.",
     [
      "ਮੈਂ ਓਦਾਂ ਦਾ ਅਾਦਮੀ ਨਹੀਂ ਹਾਂ ।"
     ]
    ],
    [
     "Say in Punjabi: We're not buying anything today.",
     [
      "ਅਜ ਅਸੀਂ ਕੁਝ ਨਹੀਂ ਖਰੀਦ ਰਹੇ।"
     ]
    ],
    [
     "Say in Punjabi: I just don't know what to say.",
     [
      "ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ ਮੈਂ ਕੀ ਕਹਾਂ।"
     ]
    ],
    [
     "Say in Punjabi: I don't get enough sleep.",
     [
      "ਮੇਰੀ ਨੀਂਦ ਪੂਰੀ ਨਹੀਂ ਹੁੰਦੀ ।"
     ]
    ],
    [
     "Say in Punjabi: This is never going to end.",
     [
      "ਇਹ ਤਾਂ ਕਦੀ ਖਤਮ ਨਹੀਂ ਹੋਣਾ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ਕੀ ਹੋਇਆ?",
   "lines": [
    [
     "A",
     "ਕੀ ਹੋਇਆ?",
     "kī hoiā? — What happened?"
    ],
    [
     "B",
     "ਕੁਝ ਨਹੀਂ ਹੋਇਆ।",
     "kujh nahī̃ hoiā. — Nothing happened."
    ],
    [
     "A",
     "ਕੀ ਤੁਸੀਂ ਕੁਝ ਖਰੀਦ ਰਹੇ ਹੋ?",
     "kī tusī̃ kujh kharīd rahe ho? — Are you buying anything?"
    ],
    [
     "B",
     "ਅਜ ਅਸੀਂ ਕੁਝ ਨਹੀਂ ਖਰੀਦ ਰਹੇ।",
     "aj asī̃ kujh nahī̃ kharīd rahe. — We're not buying anything today."
    ],
    [
     "A",
     "ਕੀ ਤੁਹਾਨੂੰ ਪਤਾ ਹੈ?",
     "kī tuhānū̃ patā hai? — Do you know?"
    ],
    [
     "B",
     "ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ ਮੈਂ ਕੀ ਕਹਾਂ।",
     "mainū̃ nahī̃ patā maĩ kī kahā̃. — I just don't know what to say."
    ]
   ],
   "qs": [
    {
     "q": "What happened?",
     "a": [
      "Nothing happened",
      "Nothing"
     ]
    },
    {
     "q": "Are they buying anything today?",
     "a": [
      "No",
      "They are not buying anything"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short sentences saying what is not so: that nothing happened, that you are not a certain kind of person, that you are not buying anything, and that you do not know what to say. Use ਨਹੀਂ before the verb in each sentence.",
   "sub": "A good answer uses ਨਹੀਂ in every sentence and ਕੁਝ ਨਹੀਂ at least once.",
   "use": [
    "ਖਰੀਦ",
    "ਪਤਾ",
    "ਕੁਝ"
   ],
   "model": [
    "ਕੁਝ ਨਹੀਂ ਹੋਇਆ। ਮੈਂ ਓਦਾਂ ਦਾ ਅਾਦਮੀ ਨਹੀਂ ਹਾਂ । ਅਜ ਅਸੀਂ ਕੁਝ ਨਹੀਂ ਖਰੀਦ ਰਹੇ। ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ ਮੈਂ ਕੀ ਕਹਾਂ।",
    "The model uses ਨਹੀਂ before the verb in all four sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: ਤੇਰਾ (familiar) and ਤੁਹਾਡਾ (polite) “your”",
  "goal": "Choose between the familiar ਤੇਰਾ and the polite ਤੁਹਾਡਾ when you speak to someone about their name, family or things.",
  "can": [
   "Ask ਤੇਰਾ ਨਾਮ ਕੀ ਹੈ? of a younger person and ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ? of an older one",
   "Use ਤੇਰਾ / ਤੇਰੀ with a familiar person and ਤੁਹਾਡਾ / ਤੁਹਾਡੀ / ਤੁਹਾਡੇ politely",
   "Match the possessive to the thing owned"
  ],
  "words": [
   [
    "ਤੇਰਾ",
    "your (familiar, m.)",
    "pron",
    "terā"
   ],
   [
    "ਤੇਰੀ",
    "your (familiar, f.)",
    "pron",
    "terī"
   ],
   [
    "ਤੁਹਾਡਾ",
    "your (polite, m.)",
    "pron",
    "tuhāḍā"
   ],
   [
    "ਤੁਹਾਡੀ",
    "your (polite, f.)",
    "pron",
    "tuhāḍī"
   ],
   [
    "ਤੁਹਾਡੇ",
    "your (polite, pl. or oblique)",
    "pron",
    "tuhāḍe"
   ],
   [
    "ਚਾਚਾ",
    "uncle (father's brother)",
    "n",
    "chāchā"
   ],
   [
    "ਉਡੀਕ",
    "waiting",
    "n",
    "uḍīk"
   ],
   [
    "ਨਜ਼ਰਿਆ",
    "view",
    "n",
    "nazariā"
   ],
   [
    "ਆਸ਼ਾਵਾਦੀ",
    "optimistic",
    "adj",
    "āśāvādī"
   ],
   [
    "ਕੈਨੇਡਾ",
    "Canada",
    "n",
    "kaineḍā"
   ],
   [
    "ਵਾਪਸ",
    "back",
    "adv",
    "vāpas"
   ],
   [
    "ਚੀਨੀ",
    "Chinese",
    "adj",
    "cīnī"
   ],
   [
    "ਸੁਣਿਆ",
    "heard",
    "v",
    "suṇiā"
   ]
  ],
  "grammar": {
   "title": "Familiar and polite “your”: ਤੇਰਾ and ਤੁਹਾਡਾ",
   "summary": "Punjabi has a familiar ਤੇਰਾ and a polite ਤੁਹਾਡਾ: ਤੇਰਾ ਨਾਮ ਕੀ ਹੈ? and ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ? both ask “What is your name?”.",
   "body": [
    "The earlier commands unit already called **ਤੂੰ** very familiar and **ਤੁਸੀਂ** polite and plural. Their possessives follow: familiar **ਤੇਰਾ** and polite **ਤੁਹਾਡਾ**. The corpus has the same question in both forms: **ਤੇਰਾ** ਨਾਮ ਕੀ ਹੈ? and **ਤੁਹਾਡਾ** ਨਾਮ ਕੀ ਹੈ? (What is your name?).",
    "Both change with the thing owned. Feminine: ਮੈਂ **ਤੇਰੀ** ਉਡੀਕ ਕਰ ਰਿਹਾ ਹਾਂ। (I am waiting for you.); polite feminine: **ਤੁਹਾਡੀ** ... Masculine plural or oblique: **ਤੁਹਾਡੇ** ਕਿੰਨੇ ਚੀਨੀ ਦੋਸਤ ਹਨ? (How many Chinese friends do you have?).",
    "A familiar example with a relative: ਸੁਣਿਆ ਹੈ ਕਿ **ਤੇਰਾ** ਚਾਚਾ ਕੈਨੇਡਾ ਤੋਂ ਵਾਪਸ ਆ ਰਿਹਾ ਹੈ। (I heard your uncle is coming back from Canada.). A polite statement: **ਤੁਹਾਡਾ** ਨਜ਼ਰਿਆ ਬਹੁਤ ਆਸ਼ਾਵਾਦੀ ਹੈ। (Your view is too optimistic.).",
    "So choose by who you are talking to: ਤੇਰਾ with a younger person or a close friend, ਤੁਹਾਡਾ with an older person or a stranger. Do not mix them in one sentence."
   ],
   "ex": [
    [
     "ਤੇਰਾ ਨਾਮ ਕੀ ਹੈ?",
     "terā nām kī hai? — What is your name? (familiar)"
    ],
    [
     "ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ?",
     "tuhāḍā nām kī hai? — What is your name? (polite)"
    ],
    [
     "ਸੁਣਿਆ ਹੈ ਕਿ ਤੇਰਾ ਚਾਚਾ ਕੈਨੇਡਾ ਤੋਂ ਵਾਪਸ ਆ ਰਿਹਾ ਹੈ।",
     "suṇiā hai ki terā chāchā kainaḍā tõ vāpas ā riā hai. — I heard your uncle is coming back from Canada."
    ],
    [
     "ਮੈਂ ਤੇਰੀ ਉਡੀਕ ਕਰ ਰਿਹਾ ਹਾਂ।",
     "maĩ terī uḍīk kar riā hā̃. — I am waiting for you."
    ],
    [
     "ਤੁਹਾਡੇ ਕਿੰਨੇ ਚੀਨੀ ਦੋਸਤ ਹਨ?",
     "tuhāḍe kinne chīnī dost han? — How many Chinese friends do you have?"
    ],
    [
     "ਤੁਹਾਡਾ ਨਜ਼ਰਿਆ ਬਹੁਤ ਆਸ਼ਾਵਾਦੀ ਹੈ।",
     "tuhāḍā nazariā bahut āśāvādī hai. — Your view is too optimistic."
    ]
   ],
   "drills": [
    [
     "Ask a child, using the familiar form: What is your name?",
     [
      "ਤੇਰਾ ਨਾਮ ਕੀ ਹੈ?"
     ]
    ],
    [
     "Ask an older stranger politely: What is your name?",
     [
      "ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ?"
     ]
    ],
    [
     "Say to a friend (familiar): I heard your uncle is coming back from Canada.",
     [
      "ਸੁਣਿਆ ਹੈ ਕਿ ਤੇਰਾ ਚਾਚਾ ਕੈਨੇਡਾ ਤੋਂ ਵਾਪਸ ਆ ਰਿਹਾ ਹੈ।"
     ]
    ],
    [
     "Say to a friend (familiar): I am waiting for you.",
     [
      "ਮੈਂ ਤੇਰੀ ਉਡੀਕ ਕਰ ਰਿਹਾ ਹਾਂ।"
     ]
    ],
    [
     "Ask politely: How many Chinese friends do you have?",
     [
      "ਤੁਹਾਡੇ ਕਿੰਨੇ ਚੀਨੀ ਦੋਸਤ ਹਨ?"
     ]
    ],
    [
     "Say politely: Your view is too optimistic.",
     [
      "ਤੁਹਾਡਾ ਨਜ਼ਰਿਆ ਬਹੁਤ ਆਸ਼ਾਵਾਦੀ ਹੈ।"
     ]
    ]
   ],
   "mistake": [
    "ਤੇਰਾ ਨਜ਼ਰਿਆ ਬਹੁਤ ਆਸ਼ਾਵਾਦੀ ਹੈ ਜੀ।",
    "ਤੁਹਾਡਾ ਨਜ਼ਰਿਆ ਬਹੁਤ ਆਸ਼ਾਵਾਦੀ ਹੈ।",
    "The familiar ਤੇਰਾ does not go with ਜੀ or with polite address; use ਤੁਹਾਡਾ."
   ]
  },
  "dialogue": {
   "title": "ਪਹਿਲੀ ਮੁਲਾਕਾਤ",
   "lines": [
    [
     "A",
     "ਸਤ ਸ੍ਰੀ ਅਕਾਲ।",
     "sat srī akāl. — Hello."
    ],
    [
     "B",
     "ਸਤ ਸ੍ਰੀ ਅਕਾਲ ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ?",
     "sat srī akāl, tuhāḍā nām kī hai? — Hello. What is your name? (younger B to older A)"
    ],
    [
     "A",
     "ਮੇਰਾ ਨਾਮ ਸੁਰਜੀਤ ਹੈ। ਤੇਰਾ ਨਾਮ ਕੀ ਹੈ?",
     "merā nām surjīt hai. terā nām kī hai? — My name is Surjit. What is your name? (older A to younger B)"
    ],
    [
     "B",
     "ਮੇਰਾ ਨਾਮ ਟੋਮ ਹੈ।",
     "merā nām ṭom hai. — My name is Tom."
    ],
    [
     "A",
     "ਸੁਣਿਆ ਹੈ ਕਿ ਤੇਰਾ ਚਾਚਾ ਕੈਨੇਡਾ ਤੋਂ ਵਾਪਸ ਆ ਰਿਹਾ ਹੈ।",
     "suṇiā hai ki terā chāchā kainaḍā tõ vāpas ā riā hai. — I heard your uncle is coming back from Canada."
    ],
    [
     "B",
     "ਹਾਂ ਜੀ।",
     "hā̃ jī. — Yes, sir."
    ]
   ],
   "qs": [
    {
     "q": "Which form of “your” does the younger person use?",
     "a": [
      "ਤੁਹਾਡਾ",
      "tuhāḍā",
      "The polite form"
     ]
    },
    {
     "q": "Where is Tom's uncle coming back from?",
     "a": [
      "Canada"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older stranger on a bus and ask his name. Use the polite form.",
    "criteria": [
     "Uses ਤੁਹਾਡਾ",
     "Does not use ਤੇਰਾ"
    ],
    "model": [
     "ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ?",
     "tuhāḍā nām kī hai? — What is your name?"
    ],
    "evidence": [
     "ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ?",
     "tuhāḍā nām kī hai? — What is your name? (polite)"
    ]
   },
   {
    "prompt": "Held back: you are talking to a close friend and tell him you heard his uncle is coming back from Canada.",
    "criteria": [
     "Uses ਤੇਰਾ",
     "Does not use ਤੁਹਾਡਾ"
    ],
    "model": [
     "ਸੁਣਿਆ ਹੈ ਕਿ ਤੇਰਾ ਚਾਚਾ ਕੈਨੇਡਾ ਤੋਂ ਵਾਪਸ ਆ ਰਿਹਾ ਹੈ।",
     "suṇiā hai ki terā chāchā kainaḍā tõ vāpas ā riā hai. — I heard your uncle is coming back from Canada."
    ],
    "evidence": [
     "ਸੁਣਿਆ ਹੈ ਕਿ ਤੇਰਾ ਚਾਚਾ ਕੈਨੇਡਾ ਤੋਂ ਵਾਪਸ ਆ ਰਿਹਾ ਹੈ।",
     "suṇiā hai ki terā chāchā kainaḍā tõ vāpas ā riā hai. — I heard your uncle is coming back from Canada."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: ਤੂੰ and ਤੁਸੀਂ with their verbs and objects (ਤੈਨੂੰ, ਤੁਹਾਨੂੰ)",
  "goal": "Use the familiar ਤੂੰ / ਤੈਨੂੰ or the polite ਤੁਸੀਂ / ਤੁਹਾਨੂੰ with the matching verb ending.",
  "can": [
   "Say ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ to a familiar person",
   "Say ਤੁਹਾਨੂੰ ਦਸ ਦੇਵਾਂਗਾ to a polite one",
   "Ask ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ? politely"
  ],
  "words": [
   [
    "ਤੈਨੂੰ",
    "you (familiar, object)",
    "pron",
    "tainū̃"
   ],
   [
    "ਤੁਹਾਨੂੰ",
    "you (polite, object)",
    "pron",
    "tuhānū̃"
   ],
   [
    "ਪਿਆਰ",
    "love",
    "n",
    "piāra"
   ],
   [
    "ਦਸ",
    "tell",
    "v",
    "das"
   ],
   [
    "ਦੇਵਾਂਗਾ",
    "I will give",
    "v",
    "devā̃gā"
   ],
   [
    "ਚਾਹੁੰਦੈਂ",
    "you (familiar) want",
    "v",
    "chāhundaĩ"
   ],
   [
    "ਆਇਆ",
    "came (m.)",
    "v",
    "āiā"
   ],
   [
    "ਬਿਮਾਰ",
    "ill",
    "adj",
    "bimār"
   ],
   [
    "ਰਹਿੰਦੇ",
    "live (polite plural)",
    "v",
    "rahinde"
   ],
   [
    "ਅੰਮ੍ਰਿਤਸਰ",
    "Amritsar",
    "n",
    "amritsar"
   ],
   [
    "ਆਖਿਆ",
    "said",
    "v",
    "ākhiā"
   ],
   [
    "ਦਸਣਾ",
    "to tell",
    "v",
    "dasṇā"
   ]
  ],
  "grammar": {
   "title": "ਤੂੰ and ਤੁਸੀਂ with their verbs: ਤੈਨੂੰ and ਤੁਹਾਨੂੰ",
   "summary": "The pronoun and the verb ending change together: ਤੂੰ ਕੱਲ੍ਹ ਕਿਉਂ ਨਹੀਂ ਆਇਆ? (familiar) and ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ? (polite).",
   "body": [
    "With the familiar **ਤੂੰ** the verb is singular: **ਤੂੰ** ਕੱਲ੍ਹ ਕਿਉਂ ਨਹੀਂ **ਆਇਆ**? (Why didn't you come yesterday?). The object form is **ਤੈਨੂੰ**: ਮੈਂ **ਤੈਨੂੰ** ਪਿਆਰ ਕਰਦਾ ਹਾਂ। (I love you.) and ਟੋਮ **ਤੈਨੂੰ** ਮਰੀ ਬਾਰੇ ਦਸਣਾ ਚਾਹਂਦਾ ਹੈ। (Tom wants to tell you about Mary.).",
    "With the polite **ਤੁਸੀਂ** the verb takes the plural ending with ਹੋ: **ਤੁਸੀਂ** ਕਿੱਥੇ ਰਹਿੰਦੇ **ਹੋ**? (Where do you live?) and ਤੁਸੀਂ ਕਿੱਥੋਂ ਹੋ? (Where are you from?). The object form is **ਤੁਹਾਨੂੰ**: ਜੇ ਮੈਂ ਜਾਣਾ ਹੋੲਿਅਾ ਤਾਂ **ਤੁਹਾਨੂੰ** ਦਸ ਦੇਵਾਂਗਾ । (If I want to go, I'll let you know.) and ਕੀ **ਤੁਹਾਨੂੰ** ਹੁਣ ਅਫ਼ਸੋਸ ਹੈ? (Do you feel regret now?).",
    "So ਤੂੰ goes with a singular verb and ਤੈਨੂੰ, ਤੁਸੀਂ with a plural verb ending and ਤੁਹਾਨੂੰ. The earlier unit explains that ਤੁਸੀਂ is both polite and plural.",
    "Do not mix: an object ਤੁਹਾਨੂੰ with a ਤੂੰ verb, or ਤੈਨੂੰ with ਹੋ, makes the register clash."
   ],
   "ex": [
    [
     "ਤੂੰ ਕੱਲ੍ਹ ਕਿਉਂ ਨਹੀਂ ਆਇਆ? ਕਿਉਂਕਿ ਮੈਂ ਬਿਮਾਰ ਸੀ।",
     "tū̃ kallh kiũ nahī̃ āiā? kiũki maĩ bimār sī. — Why didn't you come yesterday? Because I was ill."
    ],
    [
     "ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ? ਮੈਂ ਅੰਮ੍ਰਿਤਸਰ ਰਹਿੰਦਾ ਹਾਂ।",
     "tusī̃ kitthe rahinde ho? maĩ amritsar rahindā hā̃. — Where do you live? I live in Amritsar."
    ],
    [
     "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ।",
     "maĩ tainū̃ piār kardā hā̃. — I love you."
    ],
    [
     "ਟੋਮ ਤੈਨੂੰ ਮਰੀ ਬਾਰੇ ਦਸਣਾ ਚਾਹਂਦਾ ਹੈ।",
     "ṭom tainū̃ marī bāre dasṇā chāhundā hai. — Tom wants to tell you about Mary."
    ],
    [
     "ਜੇ ਮੈਂ ਜਾਣਾ ਹੋੲਿਅਾ ਤਾਂ ਤੁਹਾਨੂੰ ਦਸ ਦੇਵਾਂਗਾ ।",
     "je maĩ jāṇā hoiā tā̃ tuhānū̃ das devā̃gā. — If I want to go, I'll let you know."
    ],
    [
     "ਕੀ ਤੁਹਾਨੂੰ ਹੁਣ ਅਫ਼ਸੋਸ ਹੈ?",
     "kī tuhānū̃ huṇ afsos hai? — Do you feel regret now?"
    ]
   ],
   "drills": [
    [
     "Ask a familiar person: Why didn't you come yesterday? Because I was ill.",
     [
      "ਤੂੰ ਕੱਲ੍ਹ ਕਿਉਂ ਨਹੀਂ ਆਇਆ? ਕਿਉਂਕਿ ਮੈਂ ਬਿਮਾਰ ਸੀ।"
     ]
    ],
    [
     "Ask politely: Where do you live? I live in Amritsar.",
     [
      "ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ? ਮੈਂ ਅੰਮ੍ਰਿਤਸਰ ਰਹਿੰਦਾ ਹਾਂ।"
     ]
    ],
    [
     "Say to a familiar person: I love you.",
     [
      "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ।"
     ]
    ],
    [
     "Say to a familiar person: Tom wants to tell you about Mary.",
     [
      "ਟੋਮ ਤੈਨੂੰ ਮਰੀ ਬਾਰੇ ਦਸਣਾ ਚਾਹਂਦਾ ਹੈ।"
     ]
    ],
    [
     "Say politely: If I want to go, I'll let you know.",
     [
      "ਜੇ ਮੈਂ ਜਾਣਾ ਹੋੲਿਅਾ ਤਾਂ ਤੁਹਾਨੂੰ ਦਸ ਦੇਵਾਂਗਾ ।"
     ]
    ],
    [
     "Ask politely: Do you feel regret now?",
     [
      "ਕੀ ਤੁਹਾਨੂੰ ਹੁਣ ਅਫ਼ਸੋਸ ਹੈ?"
     ]
    ]
   ],
   "mistake": [
    "ਕੀ ਤੁਸੀਂ ਕੱਲ੍ਹ ਕਿਉਂ ਨਹੀਂ ਆਇਆ?",
    "ਤੂੰ ਕੱਲ੍ਹ ਕਿਉਂ ਨਹੀਂ ਆਇਆ?",
    "ਆਇਆ is the singular verb that goes with ਤੂੰ; with ਤੁਸੀਂ the verb takes a plural ending such as ਹੋ."
   ]
  },
  "dialogue": {
   "title": "ਦਫ਼ਤਰ ਵਿੱਚ",
   "lines": [
    [
     "A",
     "ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ?",
     "tusī̃ kitthe rahinde ho? — Where do you live? (to an older colleague)"
    ],
    [
     "B",
     "ਮੈਂ ਅੰਮ੍ਰਿਤਸਰ ਰਹਿੰਦਾ ਹਾਂ।",
     "maĩ amritsar rahindā hā̃. — I live in Amritsar."
    ],
    [
     "A",
     "ਕੀ ਤੁਹਾਨੂੰ ਹੁਣ ਅਫ਼ਸੋਸ ਹੈ?",
     "kī tuhānū̃ huṇ afsos hai? — Do you feel regret now?"
    ],
    [
     "B",
     "ਤੂੰ ਕੱਲ੍ਹ ਕਿਉਂ ਨਹੀਂ ਆਇਆ?",
     "tū̃ kallh kiũ nahī̃ āiā? — Why didn't you come yesterday? (to a younger colleague)"
    ],
    [
     "A",
     "ਕਿਉਂਕਿ ਮੈਂ ਬਿਮਾਰ ਸੀ।",
     "kiũki maĩ bimār sī. — Because I was ill."
    ],
    [
     "B",
     "ਜੇ ਮੈਂ ਜਾਣਾ ਹੋੲਿਅਾ ਤਾਂ ਤੁਹਾਨੂੰ ਦਸ ਦੇਵਾਂਗਾ ।",
     "je maĩ jāṇā hoiā tā̃ tuhānū̃ das devā̃gā. — If I want to go, I'll let you know."
    ]
   ],
   "qs": [
    {
     "q": "Where does B live?",
     "a": [
      "Amritsar",
      "In Amritsar"
     ]
    },
    {
     "q": "Why did A not come yesterday?",
     "a": [
      "A was ill",
      "Because A was ill"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You ask an older stranger where he lives, using the polite form.",
    "criteria": [
     "Uses ਤੁਸੀਂ",
     "Ends with ਰਹਿੰਦੇ ਹੋ"
    ],
    "model": [
     "ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ? ਮੈਂ ਅੰਮ੍ਰਿਤਸਰ ਰਹਿੰਦਾ ਹਾਂ।",
     "tusī̃ kitthe rahinde ho? maĩ amritsar rahindā hā̃. — Where do you live? I live in Amritsar."
    ],
    "evidence": [
     "ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ? ਮੈਂ ਅੰਮ੍ਰਿਤਸਰ ਰਹਿੰਦਾ ਹਾਂ।",
     "tusī̃ kitthe rahinde ho? maĩ amritsar rahindā hā̃. — Where do you live? I live in Amritsar."
    ]
   },
   {
    "prompt": "Held back: you tell a close friend, familiarly, that you love him.",
    "criteria": [
     "Uses ਤੈਨੂੰ",
     "Does not use ਤੁਹਾਨੂੰ"
    ],
    "model": [
     "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ।",
     "maĩ tainū̃ piār kardā hā̃. — I love you."
    ],
    "evidence": [
     "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ।",
     "maĩ tainū̃ piār kardā hā̃. — I love you."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: polite commands with ਕਿਰਪਾ ਕਰਕੇ and ਜੀ, and the plain stem",
  "goal": "Make a request with the polite -ੋ command, ਕਿਰਪਾ ਕਰਕੇ and ਜੀ, or the plain stem to a familiar person.",
  "can": [
   "Say ਚੁੱਪ ਕਰ to a familiar person and ਆਓ ਜੀ, ਬੈਠੋ! politely",
   "Add ਕਿਰਪਾ ਕਰਕੇ to a request",
   "Say ਮੈਨੂੰ ਤੌਲੀਆ ਦੇ ਦਿਓ and ਫ਼ਿਕਰ ਨਾ ਕਰੋ"
  ],
  "words": [
   [
    "ਕਿਰਪਾ",
    "kindness",
    "n",
    "kirpā"
   ],
   [
    "ਪੇਸ਼",
    "present",
    "adj",
    "peś"
   ],
   [
    "ਕਲੇਮ",
    "claim",
    "n",
    "kalem"
   ],
   [
    "ਟੈਗ",
    "tag",
    "n",
    "ṭaig"
   ],
   [
    "ਗਲਾਸ",
    "glasses",
    "n",
    "galās"
   ],
   [
    "ਸੇਬ",
    "apple",
    "n",
    "seb"
   ],
   [
    "ਰਸ",
    "juice",
    "n",
    "ras"
   ],
   [
    "ਤੌਲੀਆ",
    "towel",
    "n",
    "taulīā"
   ],
   [
    "ਦਿਓ",
    "give (polite)",
    "v",
    "dio"
   ],
   [
    "ਫ਼ਿਕਰ",
    "worry",
    "n",
    "fikar"
   ],
   [
    "ਉਰਲੇ",
    "this near side",
    "adj",
    "urle"
   ],
   [
    "ਚੁੱਪ",
    "quiet",
    "adj",
    "cuppă"
   ],
   [
    "ਆਪਣੇ",
    "one's own",
    "pron",
    "āpaṇe"
   ],
   [
    "ਆਇਆਂ",
    "those who have come",
    "v",
    "āiā̃"
   ]
  ],
  "grammar": {
   "title": "Polite and plain commands: -ੋ, ਜੀ, ਕਿਰਪਾ ਕਰਕੇ",
   "summary": "A familiar command is the bare stem (ਚੁੱਪ ਕਰ), a polite one ends in -ੋ and can take ਜੀ (ਆਓ ਜੀ, ਬੈਠੋ!), and ਕਿਰਪਾ ਕਰਕੇ makes the request courteous.",
   "body": [
    "The familiar command is the **bare stem**: ਚੁੱਪ **ਕਰ** (Be quiet). The earlier unit calls it the very familiar ਤੂੰ form.",
    "The polite command ends in **-ੋ** (or -ਓ): ਫ਼ਿਕਰ ਨਾ **ਕਰੋ।** (Don't worry.), ਮੈਨੂੰ ਤੌਲੀਆ ਦੇ **ਦਿਓ।** (Give me a towel.), ਉਰਲੇ ਪਾਸੇ ਆ **ਜਾਓ।** (Come over to this side.). Adding **ਜੀ** shows respect: **ਆਓ ਜੀ, ਬੈਠੋ!** (Please come in, sit down!), and ਧੰਨਵਾਦ, ਸਰਪੰਚ **ਜੀ।** (Thank you, Sarpanch ji.).",
    "**ਕਿਰਪਾ ਕਰਕੇ** (please) goes before the request: **ਕਿਰਪਾ ਕਰਕੇ** ਆਪਣੇ ਕਲੇਮ ਟੈਗ ਪੇਸ਼ **ਕਰੋ।** (Please present your claim tags.). When ordering, the infinitive can be used: **ਕਿਰਪਾ ਕਰਕੇ** ਦੋ ਸੇਬ ਰਸ ਦੇ ਗਲਾਸ **ਦੇਣਾ।** (Two glasses of apple juice, please.).",
    "So choose: stem for a familiar person, -ੋ (with ਜੀ or ਕਿਰਪਾ ਕਰਕੇ for more courtesy) for an elder, a stranger or a customer."
   ],
   "ex": [
    [
     "ਚੁੱਪ ਕਰ",
     "chupp kar. — Be quiet."
    ],
    [
     "ਆਓ ਜੀ, ਬੈਠੋ!",
     "āo jī, baiṭho! — Please come in, sit down!"
    ],
    [
     "ਫ਼ਿਕਰ ਨਾ ਕਰੋ।",
     "fikar nā karo. — Don't worry."
    ],
    [
     "ਮੈਨੂੰ ਤੌਲੀਆ ਦੇ ਦਿਓ।",
     "mainū̃ tauliā de dio. — Give me a towel."
    ],
    [
     "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਕਲੇਮ ਟੈਗ ਪੇਸ਼ ਕਰੋ।",
     "kirpā karke āpṇe kalem ṭaig peś karo. — Please present your claim tags."
    ],
    [
     "ਕਿਰਪਾ ਕਰਕੇ ਦੋ ਸੇਬ ਰਸ ਦੇ ਗਲਾਸ ਦੇਣਾ।",
     "kirpā karke do seb ras de galās deṇā. — Two glasses of apple juice, please."
    ]
   ],
   "drills": [
    [
     "Tell a child or close friend to be quiet.",
     [
      "ਚੁੱਪ ਕਰ"
     ]
    ],
    [
     "Welcome an older guest politely: Please come in, sit down!",
     [
      "ਆਓ ਜੀ, ਬੈਠੋ!"
     ]
    ],
    [
     "Say politely: Don't worry.",
     [
      "ਫ਼ਿਕਰ ਨਾ ਕਰੋ।"
     ]
    ],
    [
     "Ask politely: Give me a towel.",
     [
      "ਮੈਨੂੰ ਤੌਲੀਆ ਦੇ ਦਿਓ।"
     ]
    ],
    [
     "Say at a counter: Please present your claim tags.",
     [
      "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਕਲੇਮ ਟੈਗ ਪੇਸ਼ ਕਰੋ।"
     ]
    ],
    [
     "Order politely: Two glasses of apple juice, please.",
     [
      "ਕਿਰਪਾ ਕਰਕੇ ਦੋ ਸੇਬ ਰਸ ਦੇ ਗਲਾਸ ਦੇਣਾ।"
     ]
    ]
   ],
   "mistake": [
    "ਕਿਰਪਾ ਕਰਕੇ ਚੁੱਪ ਕਰ ਜੀ।",
    "ਕਿਰਪਾ ਕਰਕੇ ਚੁੱਪ ਕਰੋ।",
    "ਜੀ and ਕਿਰਪਾ ਕਰਕੇ belong with the polite -ੋ command, not with the bare familiar stem."
   ]
  },
  "dialogue": {
   "title": "ਘਰ ਵਿੱਚ",
   "lines": [
    [
     "A",
     "ਜੀ ਆਇਆਂ ਨੂੰ।",
     "jī āiā̃ nū̃. — Welcome."
    ],
    [
     "B",
     "ਧੰਨਵਾਦ ਜੀ।",
     "dhannvād jī. — Thank you."
    ],
    [
     "A",
     "ਆਓ ਜੀ, ਬੈਠੋ!",
     "āo jī, baiṭho! — Please come in, sit down!"
    ],
    [
     "B",
     "ਮੈਨੂੰ ਤੌਲੀਆ ਦੇ ਦਿਓ।",
     "mainū̃ tauliā de dio. — Give me a towel."
    ],
    [
     "A",
     "ਫ਼ਿਕਰ ਨਾ ਕਰੋ।",
     "fikar nā karo. — Don't worry."
    ],
    [
     "B",
     "ਕਿਰਪਾ ਕਰਕੇ ਦੋ ਸੇਬ ਰਸ ਦੇ ਗਲਾਸ ਦੇਣਾ।",
     "kirpā karke do seb ras de galās deṇā. — Two glasses of apple juice, please."
    ]
   ],
   "qs": [
    {
     "q": "What does A say to welcome B?",
     "a": [
      "ਜੀ ਆਇਆਂ ਨੂੰ",
      "Welcome"
     ]
    },
    {
     "q": "What does B ask for?",
     "a": [
      "A towel and two glasses of apple juice",
      "Towel and apple juice"
     ]
    }
   ]
  },
  "text": {
   "title": "ਸਵਾਗਤ",
   "kind": "Story",
   "paras": [
    [
     "ਜੀ ਆਇਆਂ ਨੂੰ। ਆਓ ਜੀ, ਬੈਠੋ!",
     "jī āiā̃ nū̃. āo jī, baiṭho! — Welcome. Please come in, sit down!"
    ],
    [
     "ਫ਼ਿਕਰ ਨਾ ਕਰੋ। ਮੈਨੂੰ ਤੌਲੀਆ ਦੇ ਦਿਓ।",
     "fikar nā karo. mainū̃ tauliā de dio. — Don't worry. Give me a towel."
    ],
    [
     "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਕਲੇਮ ਟੈਗ ਪੇਸ਼ ਕਰੋ। ਧੰਨਵਾਦ, ਸਰਪੰਚ ਜੀ।",
     "kirpā karke āpṇe kalem ṭaig peś karo. dhannvād, sarpañch jī. — Please present your claim tags. Thank you, Sarpanch ji."
    ]
   ],
   "qs": [
    {
     "q": "How is the guest welcomed?",
     "a": [
      "With ਜੀ ਆਇਆਂ ਨੂੰ",
      "Welcome"
     ]
    },
    {
     "q": "Who is thanked at the end?",
     "a": [
      "Sarpanch ji",
      "The sarpanch"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "An older guest arrives at your house. Invite them in and ask them to sit, respectfully.",
    "criteria": [
     "Uses the polite -ੋ command",
     "Adds the respectful ਜੀ"
    ],
    "model": [
     "ਆਓ ਜੀ, ਬੈਠੋ!",
     "āo jī, baiṭho! — Please come in, sit down!"
    ],
    "evidence": [
     "ਆਓ ਜੀ, ਬੈਠੋ!",
     "āo jī, baiṭho! — Please come in, sit down!"
    ]
   },
   {
    "prompt": "You tell a small child, familiarly, to be quiet.",
    "criteria": [
     "Uses the bare stem",
     "Does not use ਜੀ"
    ],
    "model": [
     "ਚੁੱਪ ਕਰ",
     "chupp kar. — Be quiet."
    ],
    "evidence": [
     "ਚੁੱਪ ਕਰ",
     "chupp kar. — Be quiet."
    ]
   },
   {
    "prompt": "Held back: you order politely at a counter two glasses of apple juice.",
    "criteria": [
     "Uses ਕਿਰਪਾ ਕਰਕੇ",
     "Names two glasses of apple juice"
    ],
    "model": [
     "ਕਿਰਪਾ ਕਰਕੇ ਦੋ ਸੇਬ ਰਸ ਦੇ ਗਲਾਸ ਦੇਣਾ।",
     "kirpā karke do seb ras de galās deṇā. — Two glasses of apple juice, please."
    ],
    "evidence": [
     "ਕਿਰਪਾ ਕਰਕੇ ਦੋ ਸੇਬ ਰਸ ਦੇ ਗਲਾਸ ਦੇਣਾ।",
     "kirpā karke do seb ras de galās deṇā. — Two glasses of apple juice, please."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Results and consequences: ਨਤੀਜੇ ਵਜੋਂ, ਇਸ ਤਰ੍ਹਾਂ, ਇਸ ਕਰਕੇ",
  "goal": "Link a cause to its consequence in formal writing with ਨਤੀਜੇ ਵਜੋਂ, ਇਸ ਤਰ੍ਹਾਂ and ਇਸ ਕਰਕੇ.",
  "can": [
   "Open a result with ਨਤੀਜੇ ਵਜੋਂ …",
   "Draw a conclusion with ਇਸ ਤਰ੍ਹਾਂ …",
   "Join a fact and its result with ਇਸ ਕਰਕੇ"
  ],
  "words": [
   [
    "ਇਸ ਤਰ੍ਹਾਂ",
    "thus",
    "phrase",
    "is tarhā̃"
   ],
   [
    "ਇਸ ਕਰਕੇ",
    "for this reason",
    "phrase",
    "is karke"
   ],
   [
    "ਪ੍ਰਜਾਤੀਆਂ",
    "species",
    "n",
    "prajātīā̃"
   ],
   [
    "ਅਲੋਪ",
    "extinct, vanished",
    "adj",
    "alop"
   ],
   [
    "ਖ਼ਤਰੇ",
    "danger",
    "n",
    "khatre"
   ],
   [
    "ਜੰਗਲ",
    "forest",
    "n",
    "jaṅgal"
   ],
   [
    "ਲੱਕੜ",
    "wood",
    "n",
    "lakkaṛ"
   ],
   [
    "ਮਹਿੰਗੀ",
    "expensive",
    "adj",
    "mahingī"
   ],
   [
    "ਸਮੁੰਦਰ",
    "sea",
    "n",
    "samundar"
   ],
   [
    "ਸੰਭਵ",
    "possible",
    "adj",
    "sambhav"
   ],
   [
    "ਉਪਲਬਧ",
    "available",
    "adj",
    "uplabdh"
   ],
   [
    "ਪਰਮਿਟ",
    "permit",
    "n",
    "parmiṭ"
   ],
   [
    "ਮੱਛੀਆਂ",
    "fish",
    "n",
    "machhīā̃"
   ]
  ],
  "grammar": {
   "title": "Linking result to cause: ਨਤੀਜੇ ਵਜੋਂ, ਇਸ ਤਰ੍ਹਾਂ, ਇਸ ਕਰਕੇ",
   "summary": "Formal Punjabi opens a result with ਨਤੀਜੇ ਵਜੋਂ (as a result) or ਇਸ ਤਰ੍ਹਾਂ (thus), and joins a fact to its result with ਇਸ ਕਰਕੇ (for this reason).",
   "body": [
    "**ਨਤੀਜੇ ਵਜੋਂ** begins the result sentence: **ਨਤੀਜੇ ਵਜੋਂ** ਮੱਛੀਆਂ ਦੀਆਂ ਦੋ ਪ੍ਰਜਾਤੀਆਂ ਅਲੋਪ ਹੋ ਗਈਆਂ ਹਨ ਅਤੇ ਹੰਪਬੈਕ ਚੱਬ ਸਮੇਤ ਦੋ ਹੋਰ ਖ਼ਤਰੇ ਵਿੱਚ ਹਨ। It can also follow a noun phrase as in … ਦੇ **ਨਤੀਜੇ ਵਜੋਂ** (as a result of …).",
    "**ਇਸ ਤਰ੍ਹਾਂ** (thus) gives a conclusion: **ਇਸ ਤਰ੍ਹਾਂ** ਮਈ ਵਿਚਲੀ ਕਿਸੀ ਵੀ ਸ਼ੁਰੁਆਤੀ ਤਾਰੀਖ਼ ਵਾਲਾ ਬੈਕਕੰਟਰੀ ਪਰਮਿਟ 1 ਜਨਵਰੀ ਨੂੰ ਉਪਲਬਧ ਹੋ ਜਾਂਦਾ ਹੈ। (Thus a backcountry permit for any start date in May becomes available on 1 January.).",
    "**ਇਸ ਕਰਕੇ** (for this reason) joins a fact to its consequence in one sentence: ਕੇਨਨ ਦੀ ਧਰਤੀ ਤੇ ਕੋਈ ਵੀ ਵੱਡਾ ਜੰਗਲ ਨਹੀਂ ਸੀ **ਇਸ ਕਰਕੇ** ਲੱਕੜ ਬਹੁਤ ਜ਼ਿਆਦਾ ਮਹਿੰਗੀ ਸੀ। (There was no big forest in the land of Canaan, so wood was very expensive.).",
    "The earlier unit taught ਇਸ ਲਈ and ਇਸ ਤੋਂ ਇਲਾਵਾ; ਇਸ ਕਰਕੇ is a close alternative to ਇਸ ਲਈ, while ਨਤੀਜੇ ਵਜੋਂ is the explicit “as a result” of written reports."
   ],
   "ex": [
    [
     "ਨਤੀਜੇ ਵਜੋਂ ਮੱਛੀਆਂ ਦੀਆਂ ਦੋ ਪ੍ਰਜਾਤੀਆਂ ਅਲੋਪ ਹੋ ਗਈਆਂ ਹਨ ਅਤੇ ਹੰਪਬੈਕ ਚੱਬ ਸਮੇਤ ਦੋ ਹੋਰ ਖ਼ਤਰੇ ਵਿੱਚ ਹਨ।",
     "natīje vjõ machhīā̃ dīā̃ do prajātīā̃ alop ho gaīā̃ han ate hampbaik chabb samet do hor khatre vicc han. — As a result, two species of fish have become extinct and two more, including the humpback chub, are in danger."
    ],
    [
     "ਪੜਾਅ ਵਿੱਚ ਤਬਦੀਲੀ ਦੇ ਨਤੀਜੇ ਵਜੋਂ ਭੂਚਾਲ ਦੀ ਮਹੱਤਵਪੂਰਨ ਗਤੀਵਿਧੀ 10 ਮਾਰਚ ਨੂੰ ਜਵਾਲਾਮੁਖੀ ਦੇ ਸਿਖਰ ਕੈਲਡੇਰਾ ਦੇ ਉੱਤਰ ਪੂਰਬ ਪਾਸੇ ਹੋਈ।",
     "paṛāa vicc tabdīlī de natīje vjõ bhūchāl dī mahattavpūraṇ gativiḍhī 10 mārach nū̃ javālāmukhī de sikhar kaiḍerā de uttar pūrab pāse hoī. — As a result of the change in phase, significant seismic activity occurred on 10 March on the north-east side of the volcano's summit caldera."
    ],
    [
     "ਇਸ ਤਰ੍ਹਾਂ ਮਈ ਵਿਚਲੀ ਕਿਸੀ ਵੀ ਸ਼ੁਰੁਆਤੀ ਤਾਰੀਖ਼ ਵਾਲਾ ਬੈਕਕੰਟਰੀ ਪਰਮਿਟ 1 ਜਨਵਰੀ ਨੂੰ ਉਪਲਬਧ ਹੋ ਜਾਂਦਾ ਹੈ।",
     "is tarhā̃ maī vichlī kisī vī śurūātī tārīkh vālā baikkanṭrī parmiṭ 1 janvarī nū̃ uplabadh ho jāndā hai. — Thus a backcountry permit for any start date in May becomes available on 1 January."
    ],
    [
     "ਲੇਕ ਓਨੇਗਾ ਵੋਲਗਾ ਨਾਲ ਵੀ ਜੁੜ੍ਹੀ ਹੋਈ ਹੈ ਇਸ ਕਰਕੇ ਕੈਸਪੀਅਨ ਸਮੁੰਦਰ ਰਾਹੀਂ ਰੂਸ ਵੱਲੋਂ ਆਉਣਾ ਹਾਲੇ ਵੀ ਸੰਭਵ ਹੈ।",
     "lek onegā volgā nāl vī juṛhī hoī hai is karke kaispīan samundar rāhī̃ rūs vallõ āuṇā hāle vī sambhav hai. — Lake Onega is also connected to the Volga, so it is still possible to come from Russia via the Caspian Sea."
    ],
    [
     "ਕੇਨਨ ਦੀ ਧਰਤੀ ਤੇ ਕੋਈ ਵੀ ਵੱਡਾ ਜੰਗਲ ਨਹੀਂ ਸੀ ਇਸ ਕਰਕੇ ਲੱਕੜ ਬਹੁਤ ਜ਼ਿਆਦਾ ਮਹਿੰਗੀ ਸੀ।",
     "kenan dī dhartī te koī vī vaḍḍā jangal nahī̃ sī is karke lakkaṛ bahut ziādā mahingī sī. — There was no big forest in the land of Canaan, so wood was very expensive."
    ]
   ],
   "drills": [
    [
     "Write the phrase meaning “as a result” that opens the sentence about two species of fish.",
     [
      "ਨਤੀਜੇ ਵਜੋਂ"
     ]
    ],
    [
     "Write the phrase meaning “thus” that opens the sentence about the backcountry permit.",
     [
      "ਇਸ ਤਰ੍ਹਾਂ"
     ]
    ],
    [
     "Write the phrase meaning “for this reason” in: ਕੋਈ ਵੀ ਵੱਡਾ ਜੰਗਲ ਨਹੀਂ ਸੀ ___ ਲੱਕੜ ਬਹੁਤ ਜ਼ਿਆਦਾ ਮਹਿੰਗੀ ਸੀ।",
     [
      "ਇਸ ਕਰਕੇ"
     ]
    ],
    [
     "Write in Punjabi: There was no big forest in the land of Canaan, so wood was very expensive.",
     [
      "ਕੇਨਨ ਦੀ ਧਰਤੀ ਤੇ ਕੋਈ ਵੀ ਵੱਡਾ ਜੰਗਲ ਨਹੀਂ ਸੀ ਇਸ ਕਰਕੇ ਲੱਕੜ ਬਹੁਤ ਜ਼ਿਆਦਾ ਮਹਿੰਗੀ ਸੀ।"
     ]
    ],
    [
     "Write in Punjabi: Lake Onega is also connected to the Volga, so it is still possible to come from Russia via the Caspian Sea.",
     [
      "ਲੇਕ ਓਨੇਗਾ ਵੋਲਗਾ ਨਾਲ ਵੀ ਜੁੜ੍ਹੀ ਹੋਈ ਹੈ ਇਸ ਕਰਕੇ ਕੈਸਪੀਅਨ ਸਮੁੰਦਰ ਰਾਹੀਂ ਰੂਸ ਵੱਲੋਂ ਆਉਣਾ ਹਾਲੇ ਵੀ ਸੰਭਵ ਹੈ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ਕਾਰਨ ਅਤੇ ਨਤੀਜਾ",
   "lines": [
    [
     "A",
     "ਕੇਨਨ ਦੀ ਧਰਤੀ ਤੇ ਕੋਈ ਵੀ ਵੱਡਾ ਜੰਗਲ ਨਹੀਂ ਸੀ।",
     "kenan dī dhartī te koī vī vaḍḍā jangal nahī̃ sī. — There was no big forest in the land of Canaan."
    ],
    [
     "B",
     "ਇਸ ਕਰਕੇ ਲੱਕੜ ਬਹੁਤ ਜ਼ਿਆਦਾ ਮਹਿੰਗੀ ਸੀ।",
     "is karke lakkaṛ bahut ziādā mahingī sī. — So wood was very expensive."
    ],
    [
     "A",
     "ਲੇਕ ਓਨੇਗਾ ਵੋਲਗਾ ਨਾਲ ਵੀ ਜੁੜ੍ਹੀ ਹੋਈ ਹੈ।",
     "lek onegā volgā nāl vī juṛhī hoī hai. — Lake Onega is also connected to the Volga."
    ],
    [
     "B",
     "ਇਸ ਕਰਕੇ ਕੈਸਪੀਅਨ ਸਮੁੰਦਰ ਰਾਹੀਂ ਰੂਸ ਵੱਲੋਂ ਆਉਣਾ ਹਾਲੇ ਵੀ ਸੰਭਵ ਹੈ।",
     "is karke kaispīan samundar rāhī̃ rūs vallõ āuṇā hāle vī sambhav hai. — So it is still possible to come from Russia via the Caspian Sea."
    ],
    [
     "A",
     "ਕੀ ਤੁਹਾਨੂੰ ਪਤਾ ਹੈ?",
     "kī tuhānū̃ patā hai? — Did you know that?"
    ],
    [
     "B",
     "ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ ਮੈਂ ਕੀ ਕਹਾਂ।",
     "mainū̃ nahī̃ patā maĩ kī kahā̃. — I just don't know what to say."
    ]
   ],
   "qs": [
    {
     "q": "Why was wood expensive?",
     "a": [
      "There was no big forest",
      "No big forest in Canaan"
     ]
    },
    {
     "q": "What is still possible via the Caspian Sea?",
     "a": [
      "To come from Russia",
      "Coming from Russia"
     ]
    }
   ]
  },
  "text": {
   "title": "ਨਤੀਜੇ",
   "kind": "Article",
   "paras": [
    [
     "ਨਤੀਜੇ ਵਜੋਂ ਮੱਛੀਆਂ ਦੀਆਂ ਦੋ ਪ੍ਰਜਾਤੀਆਂ ਅਲੋਪ ਹੋ ਗਈਆਂ ਹਨ ਅਤੇ ਹੰਪਬੈਕ ਚੱਬ ਸਮੇਤ ਦੋ ਹੋਰ ਖ਼ਤਰੇ ਵਿੱਚ ਹਨ।",
     "natīje vjõ machhīā̃ dīā̃ do prajātīā̃ alop ho gaīā̃ han ate hampbaik chabb samet do hor khatre vicc han. — As a result, two species of fish have become extinct and two more, including the humpback chub, are in danger."
    ],
    [
     "ਕੇਨਨ ਦੀ ਧਰਤੀ ਤੇ ਕੋਈ ਵੀ ਵੱਡਾ ਜੰਗਲ ਨਹੀਂ ਸੀ ਇਸ ਕਰਕੇ ਲੱਕੜ ਬਹੁਤ ਜ਼ਿਆਦਾ ਮਹਿੰਗੀ ਸੀ।",
     "kenan dī dhartī te koī vī vaḍḍā jangal nahī̃ sī is karke lakkaṛ bahut ziādā mahingī sī. — There was no big forest in the land of Canaan, so wood was very expensive."
    ],
    [
     "ਇਸ ਤਰ੍ਹਾਂ ਮਈ ਵਿਚਲੀ ਕਿਸੀ ਵੀ ਸ਼ੁਰੁਆਤੀ ਤਾਰੀਖ਼ ਵਾਲਾ ਬੈਕਕੰਟਰੀ ਪਰਮਿਟ 1 ਜਨਵਰੀ ਨੂੰ ਉਪਲਬਧ ਹੋ ਜਾਂਦਾ ਹੈ।",
     "is tarhā̃ maī vichlī kisī vī śurūātī tārīkh vālā baikkanṭrī parmiṭ 1 janvarī nū̃ uplabadh ho jāndā hai. — Thus a backcountry permit for any start date in May becomes available on 1 January."
    ]
   ],
   "qs": [
    {
     "q": "What has happened to two species of fish?",
     "a": [
      "They have become extinct",
      "Extinct"
     ]
    },
    {
     "q": "When does the permit become available?",
     "a": [
      "On 1 January",
      "1 January"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short sentences linking a cause to its result. Use ਨਤੀਜੇ ਵਜੋਂ to open a result, ਇਸ ਕਰਕੇ to join a fact to its consequence, and ਇਸ ਤਰ੍ਹਾਂ to draw a conclusion.",
   "sub": "A good answer uses ਨਤੀਜੇ ਵਜੋਂ, ਇਸ ਕਰਕੇ and ਇਸ ਤਰ੍ਹਾਂ at least once each.",
   "use": [
    "ਉਪਲਬਧ",
    "ਜੰਗਲ"
   ],
   "model": [
    "ਨਤੀਜੇ ਵਜੋਂ ਮੱਛੀਆਂ ਦੀਆਂ ਦੋ ਪ੍ਰਜਾਤੀਆਂ ਅਲੋਪ ਹੋ ਗਈਆਂ ਹਨ ਅਤੇ ਹੰਪਬੈਕ ਚੱਬ ਸਮੇਤ ਦੋ ਹੋਰ ਖ਼ਤਰੇ ਵਿੱਚ ਹਨ। ਕੇਨਨ ਦੀ ਧਰਤੀ ਤੇ ਕੋਈ ਵੀ ਵੱਡਾ ਜੰਗਲ ਨਹੀਂ ਸੀ ਇਸ ਕਰਕੇ ਲੱਕੜ ਬਹੁਤ ਜ਼ਿਆਦਾ ਮਹਿੰਗੀ ਸੀ। ਇਸ ਤਰ੍ਹਾਂ ਮਈ ਵਿਚਲੀ ਕਿਸੀ ਵੀ ਸ਼ੁਰੁਆਤੀ ਤਾਰੀਖ਼ ਵਾਲਾ ਬੈਕਕੰਟਰੀ ਪਰਮਿਟ 1 ਜਨਵਰੀ ਨੂੰ ਉਪਲਬਧ ਹੋ ਜਾਂਦਾ ਹੈ।",
    "The model uses ਨਤੀਜੇ ਵਜੋਂ, ਇਸ ਕਰਕੇ and ਇਸ ਤਰ੍ਹਾਂ to link results to causes."
   ]
  }
 }
]);
