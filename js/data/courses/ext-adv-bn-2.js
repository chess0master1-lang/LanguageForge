import { advBlock } from './_adv.js';

// Bengali B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BN_2 = advBlock('bn', 34, [
 {
  "level": "A1",
  "title": "না and নই / নয়: saying no",
  "goal": "Say that something is not so with না after a verb and নই or নয় after a noun.",
  "can": [
   "I can say আমি কাঁদি না and আমি ওটা পছন্দ করি না.",
   "I can say আমি শিক্ষক নই and এটা আমার নয়.",
   "I can say আমি আসবো না."
  ],
  "words": [
   [
    "নই",
    "am not",
    "v",
    "noi"
   ],
   [
    "নয়",
    "is not",
    "v",
    "noẏ"
   ],
   [
    "কাঁদা",
    "to cry",
    "v",
    "kãda"
   ],
   [
    "পছন্দ করা",
    "to like",
    "v",
    "pochhondo kora"
   ],
   [
    "বন্ধু",
    "friend",
    "n",
    "bondhu"
   ],
   [
    "ভাষা",
    "language",
    "n",
    "bhaśa"
   ],
   [
    "লক্ষণ",
    "sign",
    "n",
    "lokkhon"
   ],
   [
    "মিথ্যা",
    "lie",
    "n",
    "mittha"
   ],
   [
    "নাচা",
    "to dance",
    "v",
    "naca"
   ]
  ],
  "grammar": {
   "title": "Negation: না, নই and নয়",
   "summary": "After a verb put না: আমি কাঁদি না means “I don’t cry”; after a noun use নই or নয়: আমি শিক্ষক নই.",
   "body": [
    "With a verb, **না** comes after it: **আমি কাঁদি না** (“I don’t cry”), **আমি ওটা পছন্দ করি না** (“I don’t like that”) and **টম কখনো এখানে আসে না** (“Tom never comes here”). The same order works in the future: **আমি আসবো না** (“I won’t come”) and **আমি মিথ্যা বলবো না** (“I won’t lie”).",
    "With **পারা** (“can”), না still goes last: **সে নাচতে পারে না** (“He can’t dance”).",
    "When the sentence says what someone or something is, Bengali uses **নই** for “I am not” and **নয়** for “is not”: **আমি শিক্ষক নই** (“I am not a teacher”), **আমি আপনার বন্ধু নই** (“I’m not your friend”), **এটা আমার নয়** (“This isn’t mine”) and **ফরাসি সহজ ভাষা নয়** (“French is not an easy language”).",
    "**এটা ভালো লক্ষণ নয়** (“This is not a good sign”) shows নয় after an adjective phrase. Notice that these sentences have no word for “is” at all, so **নই** / **নয়** carry the negative and the “to be” together."
   ],
   "ex": [
    [
     "আমি কাঁদি না।",
     "ami kãdi na. — I don't cry."
    ],
    [
     "আমি ওটা পছন্দ করি না।",
     "ami oṭa pochhondo kori na. — I don't like that."
    ],
    [
     "আমি আসবো না।",
     "ami asbo na. — I won't come."
    ],
    [
     "আমি শিক্ষক নই।",
     "ami shikkhok noi. — I am not a teacher."
    ],
    [
     "এটা আমার নয়।",
     "eṭa amar noy. — This isn't mine."
    ],
    [
     "ফরাসি সহজ ভাষা নয়।",
     "phorasi sohoj bhasha noy. — French is not an easy language."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: I don't cry.",
     [
      "আমি কাঁদি না।"
     ]
    ],
    [
     "Say in Bengali: I don't like that.",
     [
      "আমি ওটা পছন্দ করি না।"
     ]
    ],
    [
     "Say in Bengali: I won't come.",
     [
      "আমি আসবো না।"
     ]
    ],
    [
     "Say in Bengali: He can't dance.",
     [
      "সে নাচতে পারে না।"
     ]
    ],
    [
     "Say in Bengali: I am not a teacher.",
     [
      "আমি শিক্ষক নই।"
     ]
    ],
    [
     "Say in Bengali: This isn't mine.",
     [
      "এটা আমার নয়।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "না, না",
   "lines": [
    [
     "A",
     "আমি আসবো না।",
     "ami asbo na. — I won't come."
    ],
    [
     "B",
     "আমি শিক্ষক নই।",
     "ami shikkhok noi. — I am not a teacher."
    ],
    [
     "A",
     "আমি আপনার বন্ধু নই।",
     "ami apnar bondhu noi. — I'm not your friend."
    ],
    [
     "B",
     "এটা আমার নয়।",
     "eṭa amar noy. — This isn't mine."
    ],
    [
     "A",
     "সে নাচতে পারে না।",
     "se nachte pare na. — He can't dance."
    ],
    [
     "B",
     "আমি কাঁদি না।",
     "ami kãdi na. — I don't cry."
    ]
   ],
   "qs": [
    {
     "q": "What will the first speaker not do?",
     "a": [
      "come"
     ]
    },
    {
     "q": "Who cannot dance?",
     "a": [
      "he",
      "the third person"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences in Bengali using না, নই and নয়: say what you do not like, what you will not do, what you are not and what is not yours.",
   "sub": "Uses না after verbs and নই or নয় after nouns.",
   "use": [
    "নই"
   ],
   "model": [
    "আমি ওটা পছন্দ করি না। আমি আসবো না। আমি শিক্ষক নই। এটা আমার নয়। আমি কাঁদি না। সে নাচতে পারে না। আমি আপনার বন্ধু নই।",
    "The model uses না after verbs and নই / নয় after nouns."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite register: আপনি, তুমি and তুই",
  "goal": "Choose between আপনি, তুমি and তুই and make the verb ending agree with the one you choose.",
  "can": [
   "I can ask a respected person আপনি কী এনেছেন? and a friend তুমি কী এনেছো?",
   "I can ask তুমি কী খাবে? and recognise তুই কী খাবি?",
   "I can ask আপনি কি ক্লান্ত?"
  ],
  "words": [
   [
    "আপনি",
    "you (respectful)",
    "pron",
    "apni"
   ],
   [
    "তুমি",
    "you (familiar)",
    "pron",
    "tumi"
   ],
   [
    "তুই",
    "you (closest)",
    "pron",
    "tui"
   ],
   [
    "এনেছেন",
    "have brought (respectful)",
    "v",
    "enechhen"
   ],
   [
    "এনেছো",
    "have brought (familiar)",
    "v",
    "enechho"
   ],
   [
    "খাবে",
    "will eat (familiar)",
    "v",
    "khabe"
   ],
   [
    "খাবি",
    "will eat (closest)",
    "v",
    "khabi"
   ],
   [
    "এনেছে",
    "has brought",
    "v",
    "enechhe"
   ],
   [
    "কী",
    "what",
    "pron",
    "ki"
   ],
   [
    "কি",
    "yes/no marker",
    "particle",
    "ki"
   ]
  ],
  "grammar": {
   "title": "Register: three words for “you”",
   "summary": "Each “you” has its own verb ending: আপনি কী এনেছেন?, তুমি কী এনেছো? and তুই কী খাবি?",
   "body": [
    "Bengali has three words for “you”, and the verb ending changes with each. The respectful **আপনি** takes **-েন**: **আপনি কী এনেছেন?** (“What have you brought?”). The familiar **তুমি** takes **-ো**: **তুমি কী এনেছো?** (“What have you brought?”).",
    "The future shows the same pattern. With তুমি: **তুমি কী খাবে?** (“What would you like to eat?”). With the closest form **তুই**: **তুই কী খাবি?** (“What would you like to eat?”), where the verb ends in **-বি**.",
    "**তুই** and **তুমি** also differ in other sentences: **তুমি কোথায়?** and **তুই কোথায়?** both mean “Where are you?”. With আপনি, a yes/no question uses **কি**: **আপনি কি ক্লান্ত?** (“Are you tired?”) and **আপনি কি ডাক্তার?** (“Are you a doctor?”).",
    "Use **আপনি** with strangers, elders and in formal situations; use **তুমি** with friends and equals; recognise **তুই** when you hear it, but do not use it until you know the person very well."
   ],
   "ex": [
    [
     "আপনি কী এনেছেন?",
     "apni ki enechhen? — What have you brought?"
    ],
    [
     "তুমি কী এনেছো?",
     "tumi ki enechho? — What have you brought?"
    ],
    [
     "তুমি কী খাবে?",
     "tumi ki khabe? — What would you like to eat?"
    ],
    [
     "তুই কী খাবি?",
     "tui ki khabi? — What would you like to eat?"
    ],
    [
     "তুমি কোথায়?",
     "tumi kothay? — Where are you?"
    ],
    [
     "আপনি কি ক্লান্ত?",
     "apni ki klanto? — Are you tired?"
    ]
   ],
   "drills": [
    [
     "Ask a respected person in Bengali: What have you brought?",
     [
      "আপনি কী এনেছেন?"
     ]
    ],
    [
     "Ask a friend of your own age in Bengali: What have you brought?",
     [
      "তুমি কী এনেছো?"
     ]
    ],
    [
     "Ask a friend in Bengali (familiar): What would you like to eat?",
     [
      "তুমি কী খাবে?"
     ]
    ],
    [
     "Ask your closest friend in Bengali: What would you like to eat?",
     [
      "তুই কী খাবি?"
     ]
    ],
    [
     "Ask a respected person in Bengali: Are you tired?",
     [
      "আপনি কি ক্লান্ত?"
     ]
    ],
    [
     "Ask your closest friend in Bengali: Where are you?",
     [
      "তুই কোথায়?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "আপনি, তুমি, তুই",
   "lines": [
    [
     "A",
     "আপনি কি ক্লান্ত?",
     "apni ki klanto? — Are you tired?"
    ],
    [
     "B",
     "আপনি কী এনেছেন?",
     "apni ki enechhen? — What have you brought?"
    ],
    [
     "A",
     "তুমি কী এনেছো?",
     "tumi ki enechho? — What have you brought?"
    ],
    [
     "B",
     "তুমি কী খাবে?",
     "tumi ki khabe? — What would you like to eat?"
    ],
    [
     "A",
     "তুই কী খাবি?",
     "tui ki khabi? — What would you like to eat?"
    ],
    [
     "B",
     "তুই কোথায়?",
     "tui kothay? — Where are you?"
    ]
   ],
   "qs": [
    {
     "q": "Which line is addressed with the respectful pronoun?",
     "a": [
      "the first two lines",
      "the first line"
     ]
    },
    {
     "q": "What is asked in the last line?",
     "a": [
      "where you are"
     ]
    }
   ]
  },
  "text": {
   "title": "তিন রকম প্রশ্ন",
   "kind": "Story",
   "paras": [
    [
     "আপনি কি ক্লান্ত? আপনি কী এনেছেন?",
     "apni ki klanto? apni ki enechhen? — Are you tired? What have you brought?"
    ],
    [
     "তুমি কী এনেছো? তুমি কী খাবে?",
     "tumi ki enechho? tumi ki khabe? — What have you brought? What would you like to eat?"
    ],
    [
     "তুই কী খাবি? তুই কোথায়?",
     "tui ki khabi? tui kothay? — What would you like to eat? Where are you?"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses the respectful আপনি?",
     "a": [
      "the first one"
     ]
    },
    {
     "q": "What is the closest pronoun in the last paragraph?",
     "a": [
      "তুই"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five questions in Bengali: ask a respected person whether he is tired and what he has brought, then ask a friend the same and what he would like to eat.",
   "sub": "Uses আপনি with -েন and তুমি with -ো or -বে.",
   "use": [
    "আপনি",
    "তুমি"
   ],
   "model": [
    "আপনি কি ক্লান্ত? আপনি কী এনেছেন? আপনি কি ডাক্তার? তুমি কী এনেছো? তুমি কী খাবে? তুমি কোথায়?",
    "The model uses আপনি for the respected person and তুমি for the friend."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older man for the first time and ask whether he is tired.",
    "criteria": [
     "Uses the pronoun আপনি",
     "Uses কি for the question"
    ],
    "model": [
     "আপনি কি ক্লান্ত?",
     "apni ki klanto? — Are you tired?"
    ],
    "evidence": [
     "আপনি কি ক্লান্ত?",
     "apni ki klanto? — Are you tired?"
    ]
   },
   {
    "prompt": "You ask a friend of your own age what he would like to eat.",
    "criteria": [
     "Uses the pronoun তুমি",
     "Uses the verb খাবে"
    ],
    "model": [
     "তুমি কী খাবে?",
     "tumi ki khabe? — What would you like to eat?"
    ],
    "evidence": [
     "তুমি কী খাবে?",
     "tumi ki khabe? — What would you like to eat?"
    ]
   },
   {
    "prompt": "You ask your teacher what she has brought.",
    "criteria": [
     "Uses the pronoun আপনি",
     "Uses the ending -েন"
    ],
    "model": [
     "আপনি কী এনেছেন?",
     "apni ki enechhen? — What have you brought?"
    ],
    "evidence": [
     "আপনি কী এনেছেন?",
     "apni ki enechhen? — What have you brought?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: আপনার, তোমার, তোর and আপনারা, তোমরা, তোরা",
  "goal": "Choose the possessive and plural forms that match the register of the “you” you use.",
  "can": [
   "I can ask আপনার কি গাড়ি আছে? and তোর গাড়ি আছে?",
   "I can ask a group আপনারা কি বুঝতে পারছেন? and তোমরা কি আমার কথা বুঝতে পারছ?",
   "I can recognise তোরা কত রাত্রি থাকবি?"
  ],
  "words": [
   [
    "আপনার",
    "your (respectful)",
    "pron",
    "apnar"
   ],
   [
    "তোমার",
    "your (familiar)",
    "pron",
    "tomar"
   ],
   [
    "তোর",
    "your (closest)",
    "pron",
    "tor"
   ],
   [
    "আপনারা",
    "you all (respectful)",
    "pron",
    "apnara"
   ],
   [
    "তোমরা",
    "you all (familiar)",
    "pron",
    "tōmra"
   ],
   [
    "তোরা",
    "you all (closest)",
    "pron",
    "tora"
   ],
   [
    "গাড়ি",
    "car",
    "n",
    "gaṛi"
   ],
   [
    "রাত্রি",
    "night",
    "n",
    "ratri"
   ],
   [
    "থাকবি",
    "will stay (closest)",
    "v",
    "thakbi"
   ],
   [
    "থাকবে",
    "will stay (familiar)",
    "v",
    "thakbe"
   ],
   [
    "করছো",
    "are doing (familiar)",
    "v",
    "korchho"
   ]
  ],
  "grammar": {
   "title": "Register: your and you all",
   "summary": "The possessive and plural “you” follow the same three registers: আপনার, তোমার, তোর and আপনারা, তোমরা, তোরা.",
   "body": [
    "The possessive “your” has three forms. **আপনার** is respectful: **আপনার কি গাড়ি আছে?** (“Do you have a car?”) and **ওটা কি আপনার বই?** (“Is that your book?”). **তোমার** is familiar: **এই বইটা কি তোমার?** (“Is this book yours?”). **তোর** is the closest: **তোর গাড়ি আছে?** (“Do you have a car?”).",
    "The plural “you all” follows the pattern. **আপনারা** goes with the respectful verb: **আপনারা কি বুঝতে পারছেন?** (“Do you understand?”) and **আপনারা কী করছেন?** (“What are you doing?”). **তোমরা** goes with the familiar verb: **তোমরা কি আমার কথা বুঝতে পারছ?** (“Do you understand me?”).",
    "The closest plural, **তোরা**, takes the verb in **-বি**: **তোরা কত রাত্রি থাকবি?** (“How many nights will you stay?”), against **তোমরা কত রাত্রি থাকবে?** with **-বে**.",
    "Commands to a person or group follow the same choice: **আপনি আগে যান** (“You go first”) is addressed respectfully, while **তোমরা আগে যাও** (“You go first”) is addressed to friends. Pick the register once and keep it throughout."
   ],
   "ex": [
    [
     "আপনার কি গাড়ি আছে?",
     "apnar ki gaṛi achhe? — Do you have a car?"
    ],
    [
     "তোর গাড়ি আছে?",
     "tor gaṛi achhe? — Do you have a car?"
    ],
    [
     "আপনারা কি বুঝতে পারছেন?",
     "apnara ki bujhte parchhen? — Do you understand?"
    ],
    [
     "তোমরা কি আমার কথা বুঝতে পারছ?",
     "tomra ki amar kotha bujhte parochh? — Do you understand me?"
    ],
    [
     "তোমরা কত রাত্রি থাকবে?",
     "tomra koto ratri thakbe? — How many nights will you stay?"
    ],
    [
     "তোরা কত রাত্রি থাকবি?",
     "tora koto ratri thakbi? — How many nights will you stay?"
    ]
   ],
   "drills": [
    [
     "Ask a respected person in Bengali: Do you have a car?",
     [
      "আপনার কি গাড়ি আছে?"
     ]
    ],
    [
     "Ask your closest friend in Bengali: Do you have a car?",
     [
      "তোর গাড়ি আছে?"
     ]
    ],
    [
     "Ask a group of respected people in Bengali: Do you understand?",
     [
      "আপনারা কি বুঝতে পারছেন?"
     ]
    ],
    [
     "Ask a group of friends in Bengali: Do you understand me?",
     [
      "তোমরা কি আমার কথা বুঝতে পারছ?"
     ]
    ],
    [
     "Ask a group of friends in Bengali: How many nights will you stay?",
     [
      "তোমরা কত রাত্রি থাকবে?"
     ]
    ],
    [
     "Ask a group of your closest friends in Bengali: How many nights will you stay?",
     [
      "তোরা কত রাত্রি থাকবি?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "আপনার, তোমার, তোর",
   "lines": [
    [
     "A",
     "আপনার কি গাড়ি আছে?",
     "apnar ki gaṛi achhe? — Do you have a car?"
    ],
    [
     "B",
     "ওটা কি আপনার বই?",
     "oṭa ki apnar boi? — Is that your book?"
    ],
    [
     "A",
     "এই বইটা কি তোমার?",
     "ei boiṭa ki tomar? — Is this book yours?"
    ],
    [
     "B",
     "তোর গাড়ি আছে?",
     "tor gaṛi achhe? — Do you have a car?"
    ],
    [
     "A",
     "তোমরা কত রাত্রি থাকবে?",
     "tomra koto ratri thakbe? — How many nights will you stay?"
    ],
    [
     "B",
     "তোরা কত রাত্রি থাকবি?",
     "tora koto ratri thakbi? — How many nights will you stay?"
    ]
   ],
   "qs": [
    {
     "q": "Which line uses the closest pronoun for one person?",
     "a": [
      "the fourth one",
      "তোর গাড়ি আছে"
     ]
    },
    {
     "q": "What do the last two lines ask about?",
     "a": [
      "how many nights they will stay"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You ask an older neighbour, respectfully, whether he has a car.",
    "criteria": [
     "Uses আপনার",
     "Does not use তোর"
    ],
    "model": [
     "আপনার কি গাড়ি আছে?",
     "apnar ki gaṛi achhe? — Do you have a car?"
    ],
    "evidence": [
     "আপনার কি গাড়ি আছে?",
     "apnar ki gaṛi achhe? — Do you have a car?"
    ]
   },
   {
    "prompt": "You ask a group of your friends whether they understand you.",
    "criteria": [
     "Uses তোমরা",
     "Uses the ending -ছ"
    ],
    "model": [
     "তোমরা কি আমার কথা বুঝতে পারছ?",
     "tomra ki amar kotha bujhte parochh? — Do you understand me?"
    ],
    "evidence": [
     "তোমরা কি আমার কথা বুঝতে পারছ?",
     "tomra ki amar kotha bujhte parochh? — Do you understand me?"
    ]
   },
   {
    "prompt": "You ask a group of respected guests whether they understand.",
    "criteria": [
     "Addresses them respectfully",
     "Does not use তোমরা"
    ],
    "model": [
     "আপনারা কি বুঝতে পারছেন?",
     "apnara ki bujhte parchhen? — Do you understand?"
    ],
    "evidence": [
     "আপনারা কী করছেন?",
     "apnara ki korchhen? — What are you doing?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: অনুগ্রহ করে, দয়া করে and আপনি কি … পারবেন?",
  "goal": "Make a formal request with অনুগ্রহ করে or দয়া করে and আপনি কি … পারবেন?, and apologise with ক্ষমা করবেন.",
  "can": [
   "I can ask formally: আপনি কি অনুগ্রহ করে আরো ধীরে ধীরে কথা বলতে পারবেন?",
   "I can apologise formally: আমাকে ক্ষমা করবেন … and familiarly: আমাকে ক্ষমা করবে ….",
   "I can thank formally and familiarly: আপনাকে ছাড়া … and তোমাকে ছাড়া …."
  ],
  "words": [
   [
    "অনুগ্রহ করে",
    "kindly",
    "phrase",
    "onugroho kore"
   ],
   [
    "দয়া করে",
    "please",
    "phrase",
    "doya kore"
   ],
   [
    "ক্ষমা করবেন",
    "excuse me, forgive me",
    "phrase",
    "khoma korben"
   ],
   [
    "পারবেন",
    "will be able (respectful)",
    "v",
    "parben"
   ],
   [
    "ঠিকানা",
    "address",
    "n",
    "ṭhikana"
   ],
   [
    "সই করা",
    "to sign",
    "v",
    "soi kora"
   ],
   [
    "ধীরে",
    "slowly",
    "adv",
    "dhire"
   ],
   [
    "জোরে",
    "loudly",
    "adv",
    "jōre"
   ],
   [
    "অপেক্ষা",
    "waiting",
    "n",
    "opekkha"
   ],
   [
    "রেজিস্টার",
    "register",
    "n",
    "rejisṭar"
   ],
   [
    "ডাক্তারবাবু",
    "doctor (respectful)",
    "n",
    "ḍaktarbabu"
   ]
  ],
  "grammar": {
   "title": "Formal requests, apologies and thanks",
   "summary": "A formal request is a question with পারবেন: আপনি কি অনুগ্রহ করে আরো ধীরে ধীরে কথা বলতে পারবেন? means “Could you speak more slowly, please?”",
   "body": [
    "A formal request is phrased as a question about ability: **আপনি কি অনুগ্রহ করে আরো ধীরে ধীরে কথা বলতে পারবেন?** (“Could you speak more slowly, please?”), **আপনি কি দয়া করে ঠিকানাটা লিখে দিতে পারবেন?** (“Could you write down the address, please?”) and **আপনি কি দয়া করে রেজিস্টারটায় সই করতে পারবেন?** (“Could you please sign the register?”). The pieces are **আপনি কি**, **অনুগ্রহ করে** or **দয়া করে**, and the verb **পারবেন**.",
    "To apologise, the formal form is **ক্ষমা করবেন**: **আমাকে ক্ষমা করবেন আমি আপনাকে অপেক্ষা করিয়ে রেখেছিলাম** (“I’m sorry I kept you waiting”). The familiar version changes the verb and the pronoun: **আমাকে ক্ষমা করবে আমি তোমাকে অপেক্ষা করিয়ে রেখেছিলাম**.",
    "Thanks follow the same split: **আপনাকে ছাড়া এটা করতেই পারতাম না। ধন্যবাদ** and **তোমাকে ছাড়া এটা করতেই পারতাম না। ধন্যবাদ** both mean “I couldn’t have done it without you. Thank you.” The first uses **আপনাকে**, the second **তোমাকে**.",
    "Titles add respect to a name or a profession: **অনেক অনেক ধন্যবাদ, ডাক্তারবাবু** (“Thank you very much, doctor”) and **সুজুকি বাবু ফ্রান্স যাওয়ার আগে ফরাসি শিখেছিলেন** (“Mr. Suzuki studied French before he went to France”). Here **বাবু** follows the name or profession."
   ],
   "ex": [
    [
     "আপনি কি অনুগ্রহ করে আরো ধীরে ধীরে কথা বলতে পারবেন?",
     "apni ki onugroho kore aro dhire dhire kotha bolte parben? — Could you speak more slowly, please?"
    ],
    [
     "আপনি কি দয়া করে ঠিকানাটা লিখে দিতে পারবেন?",
     "apni ki doya kore ṭhikanaṭa likhe dite parben? — Could you write down the address, please?"
    ],
    [
     "আমাকে ক্ষমা করবেন আমি আপনাকে অপেক্ষা করিয়ে রেখেছিলাম।",
     "amake khoma korben ami apnake opekkha koriye rekhechhilam. — I'm sorry I kept you waiting."
    ],
    [
     "আমাকে ক্ষমা করবে আমি তোমাকে অপেক্ষা করিয়ে রেখেছিলাম।",
     "amake khoma korbe ami tomake opekkha koriye rekhechhilam. — I'm sorry I kept you waiting."
    ],
    [
     "আপনাকে ছাড়া এটা করতেই পারতাম না। ধন্যবাদ।",
     "apnake chhaṛa eṭa kortei partam na. dhonnobad. — I couldn't have done it without you. Thank you."
    ],
    [
     "তোমাকে ছাড়া এটা করতেই পারতাম না। ধন্যবাদ।",
     "tomake chhaṛa eṭa kortei partam na. dhonnobad. — I couldn't have done it without you. Thank you."
    ]
   ],
   "drills": [
    [
     "Ask a stranger formally in Bengali: Could you speak more slowly, please?",
     [
      "আপনি কি অনুগ্রহ করে আরো ধীরে ধীরে কথা বলতে পারবেন?"
     ]
    ],
    [
     "Ask an official formally in Bengali: Could you please sign the register?",
     [
      "আপনি কি দয়া করে রেজিস্টারটায় সই করতে পারবেন?"
     ]
    ],
    [
     "Apologise formally to a respected person in Bengali: I’m sorry I kept you waiting.",
     [
      "আমাকে ক্ষমা করবেন আমি আপনাকে অপেক্ষা করিয়ে রেখেছিলাম।"
     ]
    ],
    [
     "Apologise to a close friend in Bengali: I’m sorry I kept you waiting.",
     [
      "আমাকে ক্ষমা করবে আমি তোমাকে অপেক্ষা করিয়ে রেখেছিলাম।"
     ]
    ],
    [
     "Thank a respected person in Bengali: I couldn’t have done it without you. Thank you.",
     [
      "আপনাকে ছাড়া এটা করতেই পারতাম না। ধন্যবাদ।"
     ]
    ],
    [
     "Thank a close friend in Bengali: I couldn’t have done it without you. Thank you.",
     [
      "তোমাকে ছাড়া এটা করতেই পারতাম না। ধন্যবাদ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "অফিসে",
   "lines": [
    [
     "A",
     "আপনি কি দয়া করে ঠিকানাটা লিখে দিতে পারবেন?",
     "apni ki doya kore ṭhikanaṭa likhe dite parben? — Could you write down the address, please?"
    ],
    [
     "B",
     "আপনি কি দয়া করে রেজিস্টারটায় সই করতে পারবেন?",
     "apni ki doya kore rejisṭarṭay soi korte parben? — Could you please sign the register?"
    ],
    [
     "A",
     "আমাকে ক্ষমা করবেন আমি আপনাকে অপেক্ষা করিয়ে রেখেছিলাম।",
     "amake khoma korben ami apnake opekkha koriye rekhechhilam. — I'm sorry I kept you waiting."
    ],
    [
     "B",
     "আপনি কি অনুগ্রহ করে আরো ধীরে ধীরে কথা বলতে পারবেন?",
     "apni ki onugroho kore aro dhire dhire kotha bolte parben? — Could you speak more slowly, please?"
    ],
    [
     "A",
     "আপনাকে ছাড়া এটা করতেই পারতাম না। ধন্যবাদ।",
     "apnake chhaṛa eṭa kortei partam na. dhonnobad. — I couldn't have done it without you. Thank you."
    ],
    [
     "B",
     "অনেক অনেক ধন্যবাদ, ডাক্তারবাবু।",
     "onek onek dhonnobad, ḍaktarbabu. — Thank you very much, doctor."
    ]
   ],
   "qs": [
    {
     "q": "What is the first speaker asked to write down?",
     "a": [
      "the address"
     ]
    },
    {
     "q": "How is the doctor addressed in the last line?",
     "a": [
      "as ডাক্তারবাবু",
      "doctor"
     ]
    }
   ]
  },
  "text": {
   "title": "ভদ্র অনুরোধ",
   "kind": "Article",
   "paras": [
    [
     "আপনি কি অনুগ্রহ করে আরো ধীরে ধীরে কথা বলতে পারবেন? আপনি কি দয়া করে ঠিকানাটা লিখে দিতে পারবেন?",
     "apni ki onugroho kore aro dhire dhire kotha bolte parben? apni ki doya kore ṭhikanaṭa likhe dite parben? — Could you speak more slowly, please? Could you write down the address, please?"
    ],
    [
     "আমাকে ক্ষমা করবেন আমি আপনাকে অপেক্ষা করিয়ে রেখেছিলাম। আমাকে ক্ষমা করবে আমি তোমাকে অপেক্ষা করিয়ে রেখেছিলাম।",
     "amake khoma korben ami apnake opekkha koriye rekhechhilam. amake khoma korbe ami tomake opekkha koriye rekhechhilam. — I'm sorry I kept you waiting. I'm sorry I kept you waiting."
    ],
    [
     "আপনাকে ছাড়া এটা করতেই পারতাম না। ধন্যবাদ। তোমাকে ছাড়া এটা করতেই পারতাম না। ধন্যবাদ।",
     "apnake chhaṛa eṭa kortei partam na. dhonnobad. tomake chhaṛa eṭa kortei partam na. dhonnobad. — I couldn't have done it without you. Thank you. I couldn't have done it without you. Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph contrasts a formal and a familiar apology?",
     "a": [
      "the second one"
     ]
    },
    {
     "q": "What does the writer thank someone for in the last paragraph?",
     "a": [
      "for their help",
      "nothing could be done without them"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "At a government office you ask the clerk formally to write down the address.",
    "criteria": [
     "Uses আপনি কি",
     "Uses দয়া করে and পারবেন"
    ],
    "model": [
     "আপনি কি দয়া করে ঠিকানাটা লিখে দিতে পারবেন?",
     "apni ki doya kore ṭhikanaṭa likhe dite parben? — Could you write down the address, please?"
    ],
    "evidence": [
     "আপনি কি দয়া করে ঠিকানাটা লিখে দিতে পারবেন?",
     "apni ki doya kore ṭhikanaṭa likhe dite parben? — Could you write down the address, please?"
    ]
   },
   {
    "prompt": "You apologise formally to your manager for keeping them waiting.",
    "criteria": [
     "Uses ক্ষমা করবেন",
     "Uses আপনাকে"
    ],
    "model": [
     "আমাকে ক্ষমা করবেন আমি আপনাকে অপেক্ষা করিয়ে রেখেছিলাম।",
     "amake khoma korben ami apnake opekkha koriye rekhechhilam. — I'm sorry I kept you waiting."
    ],
    "evidence": [
     "আমাকে ক্ষমা করবেন আমি আপনাকে অপেক্ষা করিয়ে রেখেছিলাম।",
     "amake khoma korben ami apnake opekkha koriye rekhechhilam. — I'm sorry I kept you waiting."
    ]
   },
   {
    "prompt": "You thank a close friend, saying that you could not have done it without them.",
    "criteria": [
     "Uses তোমাকে",
     "Does not use আপনাকে"
    ],
    "model": [
     "তোমাকে ছাড়া এটা করতেই পারতাম না। ধন্যবাদ।",
     "tomake chhaṛa eṭa kortei partam na. dhonnobad. — I couldn't have done it without you. Thank you."
    ],
    "evidence": [
     "তোমাকে ছাড়া এটা করতেই পারতাম না। ধন্যবাদ।",
     "tomake chhaṛa eṭa kortei partam na. dhonnobad. — I couldn't have done it without you. Thank you."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "ফলে, কাজেই, এভাবে: result and consequence",
  "goal": "Link a consequence to what came before with ফলে and কাজেই and sum up with এভাবে.",
  "can": [
   "I can open a result clause with ফলে.",
   "I can draw a conclusion with কাজেই.",
   "I can sum up with এভাবে."
  ],
  "words": [
   [
    "ফলে",
    "as a result",
    "adv",
    "phole"
   ],
   [
    "কাজেই",
    "therefore",
    "adv",
    "kajei"
   ],
   [
    "এভাবে",
    "thus, in this way",
    "adv",
    "ebhabe"
   ],
   [
    "ক্রেতা",
    "buyer",
    "n",
    "kreta"
   ],
   [
    "স্বাভাবিকভাবে",
    "naturally",
    "adv",
    "shabhabikbhabe"
   ],
   [
    "রপ্তানি",
    "export",
    "n",
    "roptani"
   ],
   [
    "যথেষ্ট",
    "enough, ample",
    "adj",
    "jotheśṭo"
   ],
   [
    "পরিণত",
    "turned into",
    "adj",
    "porinoto"
   ],
   [
    "ছাড়াও",
    "in addition to",
    "prep",
    "chhaṛao"
   ],
   [
    "প্রচেষ্টা",
    "effort",
    "n",
    "procheshṭa"
   ]
  ],
  "grammar": {
   "title": "Result and consequence connectors",
   "summary": "ফলে opens a result: ফলে আমাদের জন্য বাংলাদেশ খুবই গুরুত্বপূর্ণ means “As a result, Bangladesh is very important for us”.",
   "body": [
    "**ফলে** (“as a result”) opens a sentence that states a consequence: **ফলে আমাদের জন্য বাংলাদেশ খুবই গুরুত্বপূর্ণ** (“As a result, Bangladesh is very important for us”) and **ফলে অনেক ক্রেতা স্বাভাবিকভাবেই বাংলাদেশে আসেন না** (“As a result, many buyers do not come to Bangladesh naturally”).",
    "**কাজেই** (“therefore”) draws a conclusion: **কাজেই বাংলাদেশ, নেপালসহ অন্য দেশগুলো তা করতে পারে** (“Therefore, other countries including Bangladesh and Nepal can do it”) and **কাজেই বাংলাদেশের সিমেন্ট রপ্তানি বৃদ্ধিরও যথেষ্ট সুযোগ ছিল** (“So there was ample opportunity to increase Bangladesh’s cement exports”).",
    "**এভাবে** (“thus”) sums up a process: **এভাবে কলম মানুষের কাছের বন্ধুতে পরিণত হল** (“Thus, the pencil became a close friend to many people”). The verb **পরিণত হওয়া** (“to turn into”) also appears in **সে সময় বাংলাদেশ মধ্যম আয়ের দেশেও পরিণত হবে** (“At that time, Bangladesh will become a middle income country too”).",
    "**ছাড়াও** adds a point before the main clause: **বরফ চূর্ণ ছাড়াও, খারাপ আবহাওয়া পরিস্থিতি উদ্ধারের প্রচেষ্টাকে ব্যাহত করে চলেছে** (“In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts”)."
   ],
   "ex": [
    [
     "ফলে আমাদের জন্য বাংলাদেশ খুবই গুরুত্বপূর্ণ।",
     "phole amader jonno bangladesh khubi gurutwopurno. — As a result, Bangladesh is very important for us."
    ],
    [
     "ফলে অনেক ক্রেতা স্বাভাবিকভাবেই বাংলাদেশে আসেন না।",
     "phole onek kreta shabhabikbhabei bangladeshe asen na. — As a result, many buyers do not come to Bangladesh naturally."
    ],
    [
     "কাজেই বাংলাদেশ, নেপালসহ অন্য দেশগুলো তা করতে পারে।",
     "kajei bangladesh, nepalsoh onno deshgulo ta korte pare. — Therefore, other countries including Bangladesh and Nepal can do that."
    ],
    [
     "কাজেই বাংলাদেশের সিমেন্ট রপ্তানি বৃদ্ধিরও যথেষ্ট সুযোগ ছিল।",
     "kajei bangladesher simenṭo roptani briddhiro jotheshṭo sujog chhil. — So there was ample opportunity to increase Bangladesh's cement exports."
    ],
    [
     "এভাবে কলম মানুষের কাছের বন্ধুতে পরিণত হল।",
     "ebhabe kolom manusher kachher bondhute porinoto hol. — Thus, the pencil became a close friend to many people."
    ],
    [
     "সে সময় বাংলাদেশ মধ্যম আয়ের দেশেও পরিণত হবে।",
     "se somoy bangladesh moddhom ayer desheo porinoto hobe. — At that time, Bangladesh will become a middle income country too."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: As a result, Bangladesh is very important for us.",
     [
      "ফলে আমাদের জন্য বাংলাদেশ খুবই গুরুত্বপূর্ণ।"
     ]
    ],
    [
     "Say in Bengali: As a result, many buyers do not come to Bangladesh naturally.",
     [
      "ফলে অনেক ক্রেতা স্বাভাবিকভাবেই বাংলাদেশে আসেন না।"
     ]
    ],
    [
     "Say in Bengali: Therefore, other countries including Bangladesh and Nepal can do that.",
     [
      "কাজেই বাংলাদেশ, নেপালসহ অন্য দেশগুলো তা করতে পারে।"
     ]
    ],
    [
     "Say in Bengali: So there was ample opportunity to increase Bangladesh's cement exports.",
     [
      "কাজেই বাংলাদেশের সিমেন্ট রপ্তানি বৃদ্ধিরও যথেষ্ট সুযোগ ছিল।"
     ]
    ],
    [
     "Say in Bengali: At that time, Bangladesh will become a middle income country too.",
     [
      "সে সময় বাংলাদেশ মধ্যম আয়ের দেশেও পরিণত হবে।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "কারণ ও ফল",
   "lines": [
    [
     "A",
     "ফলে আমাদের জন্য বাংলাদেশ খুবই গুরুত্বপূর্ণ।",
     "phole amader jonno bangladesh khubi gurutwopurno. — As a result, Bangladesh is very important for us."
    ],
    [
     "B",
     "ফলে অনেক ক্রেতা স্বাভাবিকভাবেই বাংলাদেশে আসেন না।",
     "phole onek kreta shabhabikbhabei bangladeshe asen na. — As a result, many buyers do not come to Bangladesh naturally."
    ],
    [
     "A",
     "কাজেই বাংলাদেশ, নেপালসহ অন্য দেশগুলো তা করতে পারে।",
     "kajei bangladesh, nepalsoh onno deshgulo ta korte pare. — Therefore, other countries including Bangladesh and Nepal can do that."
    ],
    [
     "B",
     "কাজেই বাংলাদেশের সিমেন্ট রপ্তানি বৃদ্ধিরও যথেষ্ট সুযোগ ছিল।",
     "kajei bangladesher simenṭo roptani briddhiro jotheshṭo sujog chhil. — So there was ample opportunity to increase Bangladesh's cement exports."
    ],
    [
     "A",
     "সে সময় বাংলাদেশ মধ্যম আয়ের দেশেও পরিণত হবে।",
     "se somoy bangladesh moddhom ayer desheo porinoto hobe. — At that time, Bangladesh will become a middle income country too."
    ]
   ],
   "qs": [
    {
     "q": "Which country is called important?",
     "a": [
      "Bangladesh"
     ]
    },
    {
     "q": "What did Bangladesh have ample opportunity to increase?",
     "a": [
      "cement exports"
     ]
    }
   ]
  },
  "text": {
   "title": "ফল ও সিদ্ধান্ত",
   "kind": "Article",
   "paras": [
    [
     "ফলে আমাদের জন্য বাংলাদেশ খুবই গুরুত্বপূর্ণ। ফলে অনেক ক্রেতা স্বাভাবিকভাবেই বাংলাদেশে আসেন না।",
     "phole amader jonno bangladesh khubi gurutwopurno. phole onek kreta shabhabikbhabei bangladeshe asen na. — As a result, Bangladesh is very important for us. As a result, many buyers do not come to Bangladesh naturally."
    ],
    [
     "কাজেই বাংলাদেশ, নেপালসহ অন্য দেশগুলো তা করতে পারে। কাজেই বাংলাদেশের সিমেন্ট রপ্তানি বৃদ্ধিরও যথেষ্ট সুযোগ ছিল।",
     "kajei bangladesh, nepalsoh onno deshgulo ta korte pare. kajei bangladesher simenṭo roptani briddhiro jotheshṭo sujog chhil. — Therefore, other countries including Bangladesh and Nepal can do that. So there was ample opportunity to increase Bangladesh's cement exports."
    ],
    [
     "এভাবে কলম মানুষের কাছের বন্ধুতে পরিণত হল। সে সময় বাংলাদেশ মধ্যম আয়ের দেশেও পরিণত হবে।",
     "ebhabe kolom manusher kachher bondhute porinoto hol. se somoy bangladesh moddhom ayer desheo porinoto hobe. — Thus, the pencil became a close friend to many people. At that time, Bangladesh will become a middle income country too."
    ]
   ],
   "qs": [
    {
     "q": "What word opens the second paragraph’s sentences?",
     "a": [
      "কাজেই",
      "kajei"
     ]
    },
    {
     "q": "What will Bangladesh become, according to the last paragraph?",
     "a": [
      "a middle income country"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 120–150 words in Bengali that link results to causes: state a result with ফলে, draw a conclusion with কাজেই and sum up with এভাবে.",
   "sub": "Uses ফলে for a result, কাজেই for a conclusion and এভাবে for a summary.",
   "use": [
    "ফলে",
    "কাজেই"
   ],
   "model": [
    "গত কয়েক বছরে আমাদের শহরে গাড়ির সংখ্যা অনেক বেড়েছে, অথচ রাস্তা একটুও চওড়া হয়নি। ফলে সকালে অফিসে পৌঁছাতে এখন আগের চেয়ে অনেক বেশি সময় লাগে। বাসও সময়মতো আসতে পারে না, তাই যাদের সামর্থ্য আছে তারা বাস ছেড়ে নিজের গাড়ি কিনছে। এতে রাস্তায় গাড়ি আরও বাড়ছে, আর শব্দ ও ধোঁয়ায় সবচেয়ে বেশি কষ্ট পাচ্ছে শিশু ও বয়স্ক মানুষ। অনেকে মনে করেন, নতুন রাস্তা তৈরি করলেই সমস্যার সমাধান হবে। কিন্তু রাস্তা বাড়লে মানুষ আরও গাড়ি কেনে, সমস্যার মূল কারণ থেকেই যায়। কাজেই গাড়ির জন্য জায়গা বাড়ানোর আগে বাসের সংখ্যা ও মান বাড়ানো দরকার। বাসের জন্য আলাদা পথ থাকলে বাস সময়মতো চলবে, ফলে মানুষ আবার বাসে উঠতে চাইবে। রাস্তার পাশে হাঁটার ভালো জায়গা থাকলে অনেকে কাছের পথটুকু হেঁটেই যাবে। এভাবে কয়েকটি ছোট সিদ্ধান্ত থেকে ধীরে ধীরে পুরো শহরের জীবন বদলে যেতে পারে।",
    "One chain of cause and effect about traffic in an unnamed town: ফলে states each result, কাজেই draws the conclusion and এভাবে sums up. The situation is invented for the exercise."
   ]
  }
 }
]);
