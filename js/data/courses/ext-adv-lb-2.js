import { advBlock } from './_adv.js';

// Luxembourgish B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LB_2 = advBlock('lb', 31, [
 {
  "level": "A1",
  "title": "Saying no: net, kee and keng",
  "goal": "Deny a verb or adjective with net, and deny a noun with kee or keng.",
  "can": [
   "Say Ech iessen net (I am not eating) and Et ass net schlëmm (It is not bad) with net",
   "Say Dat ass kee Problem (That is no problem) and Ech hu keng Anung (I have no idea) with kee and keng",
   "Ask Ass et net schwaarz? (Is it not black?) and answer Jo, firwat net?"
  ],
  "words": [
   [
    "net",
    "not",
    "adv"
   ],
   [
    "kee",
    "no, not a (before a masculine or neuter noun)",
    "det"
   ],
   [
    "keng",
    "no, not a (before a feminine noun)",
    "det"
   ],
   [
    "Anung",
    "idea, clue",
    "n"
   ],
   [
    "schlëmm",
    "bad",
    "adj"
   ],
   [
    "reliéis",
    "religious",
    "adj"
   ],
   [
    "schwaarz",
    "black",
    "adj"
   ],
   [
    "Fra",
    "woman, wife",
    "n"
   ],
   [
    "verstinn",
    "understand",
    "v"
   ]
  ],
  "grammar": {
   "title": "Saying no: net, kee and keng",
   "summary": "Luxembourgish denies with net after the verb or adjective, as in Et ass net schlëmm (It is not bad), and with kee or keng instead of an article, as in Dat ass kee Problem (That is no problem).",
   "body": [
    "Use **net** to deny a verb or a description. It follows the verb or the word it denies: **Ech iessen net.** (I am not eating.), **Et ass net schlëmm.** (It is not bad.) and **Ech sinn net reliéis.** (I'm not religious.) In **Ech verstinn dech net.** (I do not understand you.) net comes after the object pronoun.",
    "Use **kee** or **keng** instead of an article when you deny a noun: **Dat ass kee Problem.** (That's no problem.) and **Ech hu keng Anung.** (I have no idea.) The corpus shows kee with Problem and keng with Anung and Fra, as in **Du bass keng Fra.** (You're not a woman.), so the ending follows the noun, not the speaker.",
    "A negative question puts net after the subject: **Ass et net schwaarz?** (Is it not black?) A short answer can repeat net: **Jo, firwat net?** (Yes, why not?) The A2 lesson on commands taught net and keng for \"don't\"; here they negate statements.",
    "These sentences come from the corpus and await native-speaker review; learn the patterns above rather than inventing new noun forms for kee and keng."
   ],
   "ex": [
    [
     "Ech iessen net.",
     "I am not eating."
    ],
    [
     "Et ass net schlëmm.",
     "It is not bad."
    ],
    [
     "Ech sinn net reliéis.",
     "I'm not religious."
    ],
    [
     "Dat ass kee Problem.",
     "That's no problem."
    ],
    [
     "Ech hu keng Anung.",
     "I have no idea."
    ],
    [
     "Du bass keng Fra.",
     "You're not a woman."
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish: I am not eating.",
     [
      "Ech iessen net.",
      "Ech iessen net"
     ]
    ],
    [
     "Say in Luxembourgish: It is not bad.",
     [
      "Et ass net schlëmm.",
      "Et ass net schlëmm"
     ]
    ],
    [
     "Say in Luxembourgish: I'm not religious.",
     [
      "Ech sinn net reliéis.",
      "Ech sinn net reliéis"
     ]
    ],
    [
     "Say in Luxembourgish: That's no problem.",
     [
      "Dat ass kee Problem.",
      "Dat ass kee Problem"
     ]
    ],
    [
     "Say in Luxembourgish: I have no idea.",
     [
      "Ech hu keng Anung.",
      "Ech hu keng Anung"
     ]
    ],
    [
     "Say in Luxembourgish: You're not a woman.",
     [
      "Du bass keng Fra.",
      "Du bass keng Fra"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Jo, firwat net?",
   "lines": [
    [
     "A",
     "Ech iessen net.",
     "I am not eating."
    ],
    [
     "B",
     "Jo, firwat net?",
     "Yes, why not?"
    ],
    [
     "A",
     "Ech hu keng Anung.",
     "I have no idea."
    ],
    [
     "B",
     "Dat ass kee Problem.",
     "That's no problem."
    ],
    [
     "A",
     "Ass et net schwaarz?",
     "Is it not black?"
    ],
    [
     "B",
     "Et ass net schlëmm.",
     "It is not bad."
    ]
   ],
   "qs": [
    {
     "q": "What is A not doing?",
     "a": [
      "eating"
     ]
    },
    {
     "q": "What does A not have?",
     "a": [
      "an idea",
      "any idea",
      "no idea"
     ]
    },
    {
     "q": "What is not bad, according to B?",
     "a": [
      "it"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in which you say no. Say one thing you are not doing, say one thing that is not bad, say that you are not religious or not a certain person, say that something is no problem, and say that you have no idea. Use net after the verb or adjective, kee before Problem, and keng before Anung, and copy the word order of the sentences in the lesson. Do not invent a new noun with kee or keng.",
   "sub": "A good answer uses net, kee and keng correctly in four or five short sentences.",
   "use": [
    "Anung",
    "schlëmm"
   ],
   "model": [
    "Ech iessen net. Et ass net schlëmm. Ech sinn net reliéis. Dat ass kee Problem. Ech hu keng Anung.",
    "Model: net follows the verb and the adjective, kee goes with Problem and keng with Anung."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: deng, däin and Är — informal and formal “your”",
  "goal": "Choose between informal deng or däin and formal Är for “your”, and recognise the informal dative denger and dengem.",
  "can": [
   "Ask Wéi ass deng Telefonsnummer? to a friend and Wéi ass Är Telefonsnummer? to someone you address formally",
   "Say Wat ass däin Numm? and Hei ass däin Kaffi with däin",
   "Ask Wéi geet et denger Famill? and Wéi geet et dengem Mann? in the informal register"
  ],
  "words": [
   [
    "deng",
    "your (informal, with feminine nouns)",
    "det"
   ],
   [
    "däin",
    "your (informal, with Numm and Kaffi)",
    "det"
   ],
   [
    "denger",
    "your (informal, dative feminine)",
    "det"
   ],
   [
    "dengem",
    "your (informal, dative masculine)",
    "det"
   ],
   [
    "Telefonsnummer",
    "phone number",
    "n"
   ],
   [
    "E-Mail-Adress",
    "email address",
    "n"
   ],
   [
    "Frëndin",
    "girlfriend, female friend",
    "n"
   ],
   [
    "Handysnummer",
    "mobile number",
    "n"
   ],
   [
    "Duechter",
    "daughter",
    "n"
   ],
   [
    "Ënnerstëtzung",
    "support",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register: deng, däin and Är",
   "summary": "The informal “your” is deng or däin, and the formal one is Är: Wéi ass deng Telefonsnummer? asks a friend, and Wéi ass Är Telefonsnummer? asks someone you address as Dir.",
   "body": [
    "The corpus has the same question in both registers. To a friend: **Wéi ass deng Telefonsnummer?** and **Wéi ass deng E-Mail-Adress?** (What's your phone number? / What's your e-mail address?). To someone you address formally: **Wéi ass Är Telefonsnummer?** and **Wéi ass Är E-Mail-Adress?** The only change is deng against Är.",
    "The same switch works with other nouns: **Wéi heescht deng Frëndin?** against **Wéi heescht Är Frëndin?** (What's your girlfriend's name?). The formal Är stays the same in these sentences, also in **Hutt Dir Är Kofferen scho gepaakt?** (Have you packed your bags yet?) and **Ech freeë mech iwwer Är Ënnerstëtzung.** (I am glad to receive your support.)",
    "The informal word changes with the noun. The corpus has **däin** with Numm and Kaffi: **Wat ass däin Numm?** and **Hei ass däin Kaffi.** It has **deng** with Telefonsnummer, E-Mail-Adress, Handysnummer, Frëndin and Duechter: **Wéi ass deng Duechter?** After **Wéi geet et** the informal word is dative and changes again: **Wéi geet et denger Famill?**, **Wéi geet et denger Fra?** and **Wéi geet et dengem Mann?** The formal question uses Iech: **Moie Madame Schneider, wéi geet et Iech?**",
    "Use deng, däin and denger with people you call du, and Är with people you call Dir. The corpus mixes the two in a few lines, so native-speaker review is pending for finer rules."
   ],
   "ex": [
    [
     "Wéi ass deng Telefonsnummer?",
     "What's your phone number?"
    ],
    [
     "Wéi ass Är Telefonsnummer?",
     "What's your phone number?"
    ],
    [
     "Wéi heescht deng Frëndin?",
     "What's your girlfriend's name?"
    ],
    [
     "Wéi heescht Är Frëndin?",
     "What's your girlfriend's name?"
    ],
    [
     "Wat ass däin Numm?",
     "What's your name?"
    ],
    [
     "Wéi geet et denger Famill?",
     "How is your family doing?"
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish, informal: What's your phone number?",
     [
      "Wéi ass deng Telefonsnummer?",
      "Wéi ass deng Telefonsnummer"
     ]
    ],
    [
     "Say in Luxembourgish, formal: What's your phone number?",
     [
      "Wéi ass Är Telefonsnummer?",
      "Wéi ass Är Telefonsnummer"
     ]
    ],
    [
     "Say in Luxembourgish, informal: What's your girlfriend's name?",
     [
      "Wéi heescht deng Frëndin?",
      "Wéi heescht deng Frëndin"
     ]
    ],
    [
     "Say in Luxembourgish, formal: What's your girlfriend's name?",
     [
      "Wéi heescht Är Frëndin?",
      "Wéi heescht Är Frëndin"
     ]
    ],
    [
     "Say in Luxembourgish, informal: What's your name?",
     [
      "Wat ass däin Numm?",
      "Wat ass däin Numm"
     ]
    ],
    [
     "Say in Luxembourgish, informal: How is your family doing?",
     [
      "Wéi geet et denger Famill?",
      "Wéi geet et denger Famill"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Wéi geet et denger Famill?",
   "lines": [
    [
     "A",
     "Wéi geet et denger Famill?",
     "How is your family doing?"
    ],
    [
     "B",
     "Wéi geet et dengem Mann?",
     "How is your husband doing?"
    ],
    [
     "A",
     "Wéi ass deng Duechter?",
     "How is your daughter?"
    ],
    [
     "B",
     "Wéi heescht deng Frëndin?",
     "What's your girlfriend's name?"
    ],
    [
     "A",
     "Wéi ass deng Telefonsnummer?",
     "What's your phone number?"
    ],
    [
     "B",
     "Wéi ass deng E-Mail-Adress?",
     "What's your e-mail address?"
    ]
   ],
   "qs": [
    {
     "q": "Which word for “your” do both speakers use?",
     "a": [
      "deng",
      "denger and deng"
     ]
    },
    {
     "q": "Are the speakers addressing each other as du or Dir?",
     "a": [
      "du",
      "informally"
     ]
    }
   ]
  },
  "text": {
   "title": "Formal and informal questions",
   "kind": "Article",
   "paras": [
    [
     "Moie Madame Schneider, wéi geet et Iech? Ech freeë mech iwwer Är Ënnerstëtzung.",
     "Hello Madame Schneider, how are you doing? I am glad to receive your support."
    ],
    [
     "Wéi ass Är Telefonsnummer? Wéi ass Är E-Mail-Adress? Wéi heescht Är Frëndin?",
     "What's your phone number? What's your email address? What's your girlfriend's name?"
    ],
    [
     "Wat ass däin Numm? Wéi ass deng Telefonsnummer? Wéi ass deng E-Mail-Adress?",
     "What's your name? What's your phone number? What's your e-mail address?"
    ]
   ],
   "qs": [
    {
     "q": "Which word for “your” is used in the second paragraph?",
     "a": [
      "är"
     ]
    },
    {
     "q": "Which word for “your” is used in the third paragraph for a phone number?",
     "a": [
      "deng"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short questions about contact details. First ask a friend for a phone number and a girlfriend's name with the informal word, then ask a person you address formally for a phone number and an e-mail address with the formal word. Copy the structure of the lesson questions, use deng or däin for the friend and Är for the formal person, and do not mix the informal and formal word within one question.",
   "sub": "A good answer asks the friend with deng or däin and the formal person with Är, in four or five short questions.",
   "use": [
    "deng",
    "Telefonsnummer"
   ],
   "model": [
    "Wéi ass deng Telefonsnummer? Wéi heescht deng Frëndin? Wéi ass Är Telefonsnummer? Wéi ass Är E-Mail-Adress?",
    "Model: deng is for the friend, Är for the person addressed with Dir."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a hotel desk and ask a guest you address as Dir what his phone number is.",
    "criteria": [
     "Uses the formal Är",
     "Does not use deng",
     "Asks for the phone number"
    ],
    "model": [
     "Wéi ass Är Telefonsnummer?",
     "What's your phone number?"
    ],
    "evidence": [
     "Wéi ass Är Telefonsnummer?",
     "What's your phone number?"
    ]
   },
   {
    "prompt": "You are with a close friend you call du and ask for her phone number.",
    "criteria": [
     "Uses the informal deng",
     "Does not use Är",
     "Asks for the phone number"
    ],
    "model": [
     "Wéi ass deng Telefonsnummer?",
     "What's your phone number?"
    ],
    "evidence": [
     "Wéi ass deng Telefonsnummer?",
     "What's your phone number?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: dech and dir versus Iech — informal and formal “you” as object",
  "goal": "Use dech and dir for an informal “you” as object, and Iech for a formal one.",
  "can": [
   "Say Kann ech dir hëllefen? to a friend and Kann ech Iech hëllefen? formally",
   "Say Kann ech dech eppes froen? informally and Kann ech Iech eppes froen? formally",
   "Say Ech hunn dech am Park gesinn and Ech hunn Iech am Park gesinn"
  ],
  "words": [
   [
    "dech",
    "you (informal, direct object)",
    "pron"
   ],
   [
    "hëllefen",
    "help",
    "v"
   ],
   [
    "froen",
    "ask",
    "v"
   ],
   [
    "eppes",
    "something",
    "pron"
   ],
   [
    "gesinn",
    "seen",
    "v"
   ],
   [
    "Park",
    "park",
    "n"
   ],
   [
    "Plaz",
    "place, seat",
    "n"
   ],
   [
    "presentéieren",
    "introduce",
    "v"
   ],
   [
    "Madame",
    "Madame",
    "n"
   ],
   [
    "geet",
    "goes",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register: dech and dir versus Iech",
   "summary": "The informal object pronouns are dech and dir, and the formal one is Iech: Kann ech dir hëllefen? and Kann ech Iech hëllefen? both mean “Can I help you?”",
   "body": [
    "The corpus offers the same questions informally and formally. **Kann ech dir hëllefen?** (Can I help you?) is informal; **Kann ech Iech hëllefen?** is the formal version. The same holds for **Wéi kann ech dir hëllefen?** and **Wéi kann ech Iech hëllefen?** (How can I help you?).",
    "With a different verb the informal pronoun is different: **Kann ech dech eppes froen?** (Can I ask you something?) uses **dech**, and the formal version **Kann ech Iech eppes froen?** uses Iech. So the informal register separates dir after hëllefen from dech after froen, while the formal Iech stays the same in both.",
    "The same goes for sentences about seeing: **Ech hunn dech am Park gesinn.** (I saw you at the park.) and **Ech hunn Iech am Park gesinn.** Further formal sentences with Iech are **Huelt Iech Plaz.** (Have a seat.), **Ech presentéieren Iech meng Fra.** (This is my wife.) and **Moie Madame Schneider, wéi geet et Iech?** (Hello Madame Schneider, how are you doing?)",
    "Use dech and dir with people you call du, and Iech with people you call Dir. The corpus does not show which verbs take dech and which take dir beyond these examples, so learn the pairs above and leave other verbs to native-speaker review."
   ],
   "ex": [
    [
     "Kann ech dir hëllefen?",
     "Can I help you?"
    ],
    [
     "Kann ech Iech hëllefen?",
     "Can I help you?"
    ],
    [
     "Kann ech dech eppes froen?",
     "Can I ask you something?"
    ],
    [
     "Kann ech Iech eppes froen?",
     "Can I ask you something?"
    ],
    [
     "Ech hunn dech am Park gesinn.",
     "I saw you at the park."
    ],
    [
     "Ech hunn Iech am Park gesinn.",
     "I saw you at the park."
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish, informal: Can I help you?",
     [
      "Kann ech dir hëllefen?",
      "Kann ech dir hëllefen"
     ]
    ],
    [
     "Say in Luxembourgish, formal: Can I help you?",
     [
      "Kann ech Iech hëllefen?",
      "Kann ech Iech hëllefen"
     ]
    ],
    [
     "Say in Luxembourgish, informal: Can I ask you something?",
     [
      "Kann ech dech eppes froen?",
      "Kann ech dech eppes froen"
     ]
    ],
    [
     "Say in Luxembourgish, formal: Can I ask you something?",
     [
      "Kann ech Iech eppes froen?",
      "Kann ech Iech eppes froen"
     ]
    ],
    [
     "Say in Luxembourgish, informal: I saw you at the park.",
     [
      "Ech hunn dech am Park gesinn.",
      "Ech hunn dech am Park gesinn"
     ]
    ],
    [
     "Say in Luxembourgish, formal: I saw you at the park.",
     [
      "Ech hunn Iech am Park gesinn.",
      "Ech hunn Iech am Park gesinn"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Wéi kann ech Iech hëllefen?",
   "lines": [
    [
     "A",
     "Moie Madame Schneider, wéi geet et Iech?",
     "Hello Madame Schneider, how are you doing?"
    ],
    [
     "B",
     "Wéi kann ech Iech hëllefen?",
     "How can I help you?"
    ],
    [
     "A",
     "Kann ech Iech eppes froen?",
     "Can I ask you something?"
    ],
    [
     "B",
     "Huelt Iech Plaz.",
     "Have a seat."
    ],
    [
     "A",
     "Ech hunn Iech am Park gesinn.",
     "I saw you at the park."
    ],
    [
     "B",
     "Ech presentéieren Iech meng Fra.",
     "This is my wife."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun for “you” do both speakers use?",
     "a": [
      "iech"
     ]
    },
    {
     "q": "Where did A see B?",
     "a": [
      "at the park",
      "in the park"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work in a shop and offer to help an older customer you address formally.",
    "criteria": [
     "Uses the formal Iech",
     "Does not use dir or dech",
     "Offers help with Kann ech"
    ],
    "model": [
     "Kann ech Iech hëllefen?",
     "Can I help you?"
    ],
    "evidence": [
     "Kann ech Iech hëllefen?",
     "Can I help you?"
    ]
   },
   {
    "prompt": "You want to ask a close friend something. Ask permission in the informal register.",
    "criteria": [
     "Uses the informal dech",
     "Does not use Iech",
     "Asks if you can ask something"
    ],
    "model": [
     "Kann ech dech eppes froen?",
     "Can I ask you something?"
    ],
    "evidence": [
     "Kann ech dech eppes froen?",
     "Can I ask you something?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Wärend and andeem: contrast and means in long sentences",
  "goal": "Build long sentences with wärend for contrast or time and andeem for means.",
  "can": [
   "Contrast two situations with wärend, as in Den Edgar Veguilla gouf … verletzt, wärend de Kristoffer Schneider …",
   "Open a sentence with Wärend … and continue with the main clause",
   "Say how something was done with andeem and the verb at the end"
  ],
  "words": [
   [
    "wärend",
    "while, whereas",
    "conj"
   ],
   [
    "andeem",
    "by (doing)",
    "conj"
   ],
   [
    "verletzt",
    "injured",
    "adj"
   ],
   [
    "Operatioun",
    "operation",
    "n"
   ],
   [
    "Mutatiounen",
    "mutations",
    "n"
   ],
   [
    "weiderverierft",
    "passed on, inherited",
    "v"
   ],
   [
    "Autoritéit",
    "authority",
    "n"
   ],
   [
    "Presenz",
    "presence",
    "n"
   ],
   [
    "Griewer",
    "tombs, graves",
    "n"
   ],
   [
    "ausgeraibert",
    "robbed",
    "adj"
   ],
   [
    "ongestéiert",
    "undisturbed",
    "adj"
   ],
   [
    "Geisele",
    "hostage",
    "n"
   ],
   [
    "entféiert",
    "hijacked, kidnapped",
    "v"
   ],
   [
    "Polizist",
    "policeman",
    "n"
   ]
  ],
  "grammar": {
   "title": "Wärend and andeem: long sentences with the verb at the end",
   "summary": "Wärend sets two situations side by side, and andeem says how something was done; both send the verb to the end of their clause.",
   "body": [
    "**Wärend** can contrast two situations in one sentence: **Den Edgar Veguilla gouf um Aarm an um Kifer verletzt, wärend de Kristoffer Schneider eng rekonstruktiv Operatioun am Gesiicht néideg hat.** (Edgar Veguilla received arm and jaw wounds while Kristoffer Schneider was left requiring reconstructive surgery for his face.) The verb **hat** stands at the end of the wärend clause.",
    "The contrast can be general: **Just Mutatiounen a Keimbunnzelle kënnen u Kanner weiderverierft ginn, wärend Mutatiounen un anere Plazen den Zelldoud oder Kriibs zur Folleg hu kënnen.** (Only mutations in germ-line cells can be passed on to children, while mutations elsewhere can cause cell-death or cancer.) The same happens in the political example with **wärend d'palästinensesch Autoritéit dës Presenz nëmme fir fënnef Joer zouloosse wëllt**, where the wärend clause ends in the verbs zouloosse wëllt.",
    "A wärend clause can also come first: **Wärend vill Griewer aus der Vergaangenheet ausgeraibert goufen, war dëst Graf praktesch ongestéiert gelooss ginn.** (While many tombs of the past were robbed, this tomb was left virtually undisturbed.) After the fronted clause the main-clause verb **war** comes first.",
    "**Andeem** introduces the means: **E fréiere philippinnesche Polizist huet Touristen aus Hongkong als Geisele geholl, andeem en hire Bus zu Manila, der philippinnescher Haaptstad, entféiert huet.** (A former Filipino policeman has kept Hong Kong tourists hostage by hijacking their bus in Manila, the capital of the Philippines.) The andeem clause ends with the verbs entféiert huet.",
    "These are written, news-style sentences from the corpus; their wording awaits native-speaker review."
   ],
   "ex": [
    [
     "Den Edgar Veguilla gouf um Aarm an um Kifer verletzt, wärend de Kristoffer Schneider eng rekonstruktiv Operatioun am Gesiicht néideg hat.",
     "Edgar Veguilla received arm and jaw wounds while Kristoffer Schneider was left requiring reconstructive surgery for his face."
    ],
    [
     "Just Mutatiounen a Keimbunnzelle kënnen u Kanner weiderverierft ginn, wärend Mutatiounen un anere Plazen den Zelldoud oder Kriibs zur Folleg hu kënnen.",
     "Only mutations in germ-line cells can be passed on to children, while mutations elsewhere can cause cell-death or cancer."
    ],
    [
     "Israel fuerdert eng stänneg militäresch Presenz fir zéng Joer am Dall, esoubal en Ofkommes ënnerzeechent gëtt, wärend d'palästinensesch Autoritéit dës Presenz nëmme fir fënnef Joer zouloosse wëllt.",
     "Israel demands an ongoing military presence in the valley for ten years once an agreement is signed while the PA agrees to leave such presence only for five years."
    ],
    [
     "Awer d'Entdeckung vu sengem Graf am Joer 1922 huet hien zu enger Berüümtheet gemaach. Wärend vill Griewer aus der Vergaangenheet ausgeraibert goufen, war dëst Graf praktesch ongestéiert gelooss ginn.",
     "However, the discovery of his tomb in 1922 made him a celebrity. While many tombs of the past were robbed, this tomb was left virtually undisturbed."
    ],
    [
     "E fréiere philippinnesche Polizist huet Touristen aus Hongkong als Geisele geholl, andeem en hire Bus zu Manila, der philippinnescher Haaptstad, entféiert huet.",
     "A former Filipino policeman has kept Hong Kong tourists hostage by hijacking their bus in Manila, the capital of the Philippines."
    ]
   ],
   "drills": [
    [
     "Say in Luxembourgish: Edgar Veguilla received arm and jaw wounds while Kristoffer Schneider was left requiring reconstructive surgery for his face.",
     [
      "Den Edgar Veguilla gouf um Aarm an um Kifer verletzt, wärend de Kristoffer Schneider eng rekonstruktiv Operatioun am Gesiicht néideg hat.",
      "Den Edgar Veguilla gouf um Aarm an um Kifer verletzt, wärend de Kristoffer Schneider eng rekonstruktiv Operatioun am Gesiicht néideg hat"
     ]
    ],
    [
     "Say in Luxembourgish: Only mutations in germ-line cells can be passed on to children, while mutations elsewhere can cause cell-death or cancer.",
     [
      "Just Mutatiounen a Keimbunnzelle kënnen u Kanner weiderverierft ginn, wärend Mutatiounen un anere Plazen den Zelldoud oder Kriibs zur Folleg hu kënnen.",
      "Just Mutatiounen a Keimbunnzelle kënnen u Kanner weiderverierft ginn, wärend Mutatiounen un anere Plazen den Zelldoud oder Kriibs zur Folleg hu kënnen"
     ]
    ],
    [
     "Say in Luxembourgish: Israel demands an ongoing military presence in the valley for ten years once an agreement is signed while the PA agrees to leave such presence only for five years.",
     [
      "Israel fuerdert eng stänneg militäresch Presenz fir zéng Joer am Dall, esoubal en Ofkommes ënnerzeechent gëtt, wärend d'palästinensesch Autoritéit dës Presenz nëmme fir fënnef Joer zouloosse wëllt.",
      "Israel fuerdert eng stänneg militäresch Presenz fir zéng Joer am Dall, esoubal en Ofkommes ënnerzeechent gëtt, wärend d'palästinensesch Autoritéit dës Presenz nëmme fir fënnef Joer zouloosse wëllt"
     ]
    ],
    [
     "Say in Luxembourgish, two sentences, the second starting with wärend: However, the discovery of his tomb in 1922 made him a celebrity. While many tombs of the past were robbed, this tomb was left virtually undisturbed.",
     [
      "Awer d'Entdeckung vu sengem Graf am Joer 1922 huet hien zu enger Berüümtheet gemaach. Wärend vill Griewer aus der Vergaangenheet ausgeraibert goufen, war dëst Graf praktesch ongestéiert gelooss ginn.",
      "Awer d'Entdeckung vu sengem Graf am Joer 1922 huet hien zu enger Berüümtheet gemaach. Wärend vill Griewer aus der Vergaangenheet ausgeraibert goufen, war dëst Graf praktesch ongestéiert gelooss ginn"
     ]
    ],
    [
     "Say in Luxembourgish, with andeem: A former Filipino policeman has kept Hong Kong tourists hostage by hijacking their bus in Manila, the capital of the Philippines.",
     [
      "E fréiere philippinnesche Polizist huet Touristen aus Hongkong als Geisele geholl, andeem en hire Bus zu Manila, der philippinnescher Haaptstad, entféiert huet.",
      "E fréiere philippinnesche Polizist huet Touristen aus Hongkong als Geisele geholl, andeem en hire Bus zu Manila, der philippinnescher Haaptstad, entféiert huet"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Wat ass geschitt?",
   "lines": [
    [
     "A",
     "Wat ass lass?",
     "What is wrong?"
    ],
    [
     "B",
     "Den Edgar Veguilla gouf um Aarm an um Kifer verletzt, wärend de Kristoffer Schneider eng rekonstruktiv Operatioun am Gesiicht néideg hat.",
     "Edgar Veguilla received arm and jaw wounds while Kristoffer Schneider was left requiring reconstructive surgery for his face."
    ],
    [
     "A",
     "Wat ass geschitt?",
     "What happened?"
    ],
    [
     "B",
     "E fréiere philippinnesche Polizist huet Touristen aus Hongkong als Geisele geholl, andeem en hire Bus zu Manila, der philippinnescher Haaptstad, entféiert huet.",
     "A former Filipino policeman has kept Hong Kong tourists hostage by hijacking their bus in Manila, the capital of the Philippines."
    ],
    [
     "A",
     "Wéi ass et mat de Griewer?",
     "What about the tombs?"
    ],
    [
     "B",
     "Awer d'Entdeckung vu sengem Graf am Joer 1922 huet hien zu enger Berüümtheet gemaach. Wärend vill Griewer aus der Vergaangenheet ausgeraibert goufen, war dëst Graf praktesch ongestéiert gelooss ginn.",
     "However, the discovery of his tomb in 1922 made him a celebrity. While many tombs of the past were robbed, this tomb was left virtually undisturbed."
    ]
   ],
   "qs": [
    {
     "q": "Who was injured on the arm and jaw?",
     "a": [
      "edgar veguilla"
     ]
    },
    {
     "q": "How did the policeman take the tourists hostage?",
     "a": [
      "by hijacking their bus",
      "by hijacking the bus"
     ]
    },
    {
     "q": "What was left undisturbed?",
     "a": [
      "the tomb",
      "this tomb"
     ]
    }
   ]
  },
  "text": {
   "title": "Contrasts and means in the news",
   "kind": "Article",
   "paras": [
    [
     "Den Edgar Veguilla gouf um Aarm an um Kifer verletzt, wärend de Kristoffer Schneider eng rekonstruktiv Operatioun am Gesiicht néideg hat. Just Mutatiounen a Keimbunnzelle kënnen u Kanner weiderverierft ginn, wärend Mutatiounen un anere Plazen den Zelldoud oder Kriibs zur Folleg hu kënnen.",
     "Edgar Veguilla received arm and jaw wounds while Kristoffer Schneider was left requiring reconstructive surgery for his face. Only mutations in germ-line cells can be passed on to children, while mutations elsewhere can cause cell-death or cancer."
    ],
    [
     "Israel fuerdert eng stänneg militäresch Presenz fir zéng Joer am Dall, esoubal en Ofkommes ënnerzeechent gëtt, wärend d'palästinensesch Autoritéit dës Presenz nëmme fir fënnef Joer zouloosse wëllt. Awer d'Entdeckung vu sengem Graf am Joer 1922 huet hien zu enger Berüümtheet gemaach. Wärend vill Griewer aus der Vergaangenheet ausgeraibert goufen, war dëst Graf praktesch ongestéiert gelooss ginn.",
     "Israel demands an ongoing military presence in the valley for ten years once an agreement is signed while the PA agrees to leave such presence only for five years. However, the discovery of his tomb in 1922 made him a celebrity. While many tombs of the past were robbed, this tomb was left virtually undisturbed."
    ],
    [
     "E fréiere philippinnesche Polizist huet Touristen aus Hongkong als Geisele geholl, andeem en hire Bus zu Manila, der philippinnescher Haaptstad, entféiert huet.",
     "A former Filipino policeman has kept Hong Kong tourists hostage by hijacking their bus in Manila, the capital of the Philippines."
    ]
   ],
   "qs": [
    {
     "q": "Which word introduces the contrast in the first paragraph?",
     "a": [
      "wärend"
     ]
    },
    {
     "q": "Which word introduces how the hostages were taken?",
     "a": [
      "andeem"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news-style review of past events (100–130 words). Contrast two situations with wärend, start one sentence with Wärend, and say how something was done with andeem. Keep the verb at the end of each wärend or andeem clause, as in the examples from the lesson, and keep each sentence close to the model sentences so that you do not invent forms. Give each sentence its own subject so that the contrast is clear to the reader.",
   "sub": "A good answer uses wärend in mid-sentence and sentence-initial position, and andeem for means, with verbs at the end of each clause.",
   "use": [
    "wärend",
    "andeem",
    "verletzt"
   ],
   "model": [
    "Dëse Réckbléck weist, wéi verschidden d'Noriichte kënne sinn. De Pharao Tutenchamun gouf an der Antik net als esou wichteg ugesinn. D'Entdeckung vu sengem Graf am Joer 1922 huet hien awer zu enger Berüümtheet gemaach. Wärend vill Griewer aus der Vergaangenheet ausgeraibert goufen, war dëst Graf praktesch ongestéiert gelooss ginn. Den Apple-CEO Steve Jobs huet den iPhone enthüllt, andeem hien op d'Bün komm ass an den Apparat aus senger Täsch geholl huet. E fréiere philippinnesche Polizist huet Touristen aus Hongkong als Geisele geholl, andeem en hire Bus zu Manila, der philippinnescher Haaptstad, entféiert huet. Bei engem aneren Ugrëff goufen zwee Männer verletzt. Esou verschidde Geschichte stinn an deem selwechte Réckbléck. Si weisen, datt eng Noriicht aus der Vergaangenheet haut nach ëmmer interessant ka sinn.",
    "Model: wärend contrasts two situations, once at the start and once mid-sentence, and andeem gives the means; each subordinate clause ends with its verbs. The events come from the news sentences of the lesson material."
   ]
  }
 }
]);
