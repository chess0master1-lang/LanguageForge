import { advBlock } from './_adv.js';

// Breton B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BR_2 = advBlock('br', 40, [
 {
  "level": "A2",
  "title": "Informal dit and polite deoc'h: register when saying you",
  "goal": "Choose between the friendly dit and the polite or group deoc'h when you thank or speak to someone.",
  "can": [
   "I can thank a friend with Mersi dit !",
   "I can say Aesoc'h e vo an traoù deoc'h to a stranger or a group.",
   "I can ask a friend Bet out e Paris ur wezh bennak?"
  ],
  "words": [
   [
    "Mersi dit",
    "thank you (to a friend)",
    "phrase"
   ],
   [
    "Mil bennozh",
    "many thanks",
    "phrase"
   ],
   [
    "dit",
    "to you (one friend)",
    "phrase"
   ],
   [
    "deoc'h",
    "to you (polite or plural)",
    "phrase"
   ],
   [
    "out",
    "you are (to a friend)",
    "phrase"
   ],
   [
    "Aesoc'h",
    "easier",
    "adj"
   ],
   [
    "traoù",
    "things",
    "n"
   ],
   [
    "Diwallit",
    "watch out",
    "phrase"
   ],
   [
    "Dihunet",
    "awake",
    "adj"
   ],
   [
    "Bet",
    "been",
    "v"
   ],
   [
    "ur wezh bennak",
    "at some time, ever",
    "phrase"
   ],
   [
    "N'ouzon ket",
    "I do not know",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Dit for a friend, deoc'h for a stranger or a group",
   "summary": "Mersi dit ! (Thank you!) uses the friendly dit; Aesoc'h e vo an traoù deoc'h (This will be easier for you) uses the polite or group deoc'h.",
   "body": [
    "Breton, like many languages, has two ways of saying you to one person (WALS records a binary politeness distinction). With a friend, a child or a relative you use the friendly forms: **dit** (to you) and **out** (you are). The example **Mersi dit !** (Thank you!) and **Petra 'zo c'hoarvezet dit?** (What happened to you?) are both friendly.",
    "With a stranger, an older person, an official or a whole group you use **deoc'h** instead of dit, as in **Aesoc'h e vo an traoù deoc'h.** (This will be easier for you.). This course already teaches deoc'h and oc'h as the polite and group forms, so here you practise choosing between them.",
    "The question about a friend's experience uses **out**: **Bet out e Paris ur wezh bennak?** (Have you ever been to Paris?). Thanks can be made warmer without changing register: **Mil bennozh.** (Many thanks.)",
    "Rule of thumb: ask yourself who you are speaking to. One close person: dit and out. A stranger or several people: deoc'h and oc'h."
   ],
   "ex": [
    [
     "Mersi dit !",
     "Thank you!"
    ],
    [
     "Petra 'zo c'hoarvezet dit?",
     "What happened to you?"
    ],
    [
     "Aesoc'h e vo an traoù deoc'h.",
     "This will be easier for you."
    ],
    [
     "Bet out e Paris ur wezh bennak?",
     "Have you ever been to Paris?"
    ],
    [
     "Mil bennozh.",
     "Many thanks."
    ]
   ],
   "drills": [
    [
     "Say in Breton, to a close friend: Thank you!",
     [
      "Mersi dit !",
      "Mersi dit"
     ]
    ],
    [
     "Say in Breton, to a close friend: What happened to you?",
     [
      "Petra 'zo c'hoarvezet dit?"
     ]
    ],
    [
     "Say in Breton, to a stranger or a group: This will be easier for you.",
     [
      "Aesoc'h e vo an traoù deoc'h."
     ]
    ],
    [
     "Ask a friend in Breton: Have you ever been to Paris?",
     [
      "Bet out e Paris ur wezh bennak?"
     ]
    ],
    [
     "Say in Breton: Many thanks.",
     [
      "Mil bennozh."
     ]
    ]
   ],
   "mistake": [
    "Aesoc'h e vo an traoù dit.",
    "Aesoc'h e vo an traoù deoc'h.",
    "Said to a stranger or a group, the friendly dit sounds too familiar; use deoc'h."
   ]
  },
  "dialogue": {
   "title": "Between friends",
   "lines": [
    [
     "A",
     "Bet out e Paris ur wezh bennak?",
     "Have you ever been to Paris?"
    ],
    [
     "B",
     "N'ouzon ket.",
     "I do not know."
    ],
    [
     "A",
     "Petra 'zo c'hoarvezet dit?",
     "What happened to you?"
    ],
    [
     "B",
     "Dav din mont.",
     "I have to leave."
    ],
    [
     "A",
     "Mersi dit !",
     "Thank you!"
    ],
    [
     "B",
     "Mil bennozh.",
     "Many thanks."
    ]
   ],
   "qs": [
    {
     "q": "Which word for you does A use for a friend?",
     "a": [
      "dit",
      "out"
     ]
    },
    {
     "q": "What does B say when asked about Paris?",
     "a": [
      "I do not know",
      "N'ouzon ket"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note in two parts. First thank a close friend who helped you. Then write one line to a shop assistant, a stranger, telling them that things will be easier for them. Keep the friendly dit for your friend and the polite deoc'h for the stranger. Add a word of warm thanks. About 80 words are expected in your own language notes; in Breton use only forms from this unit.",
   "sub": "Uses dit with the friend, deoc'h with the stranger, and thanks with Mersi or Mil bennozh.",
   "use": [
    "Mersi dit",
    "deoc'h",
    "Mil bennozh"
   ],
   "model": [
    "Mersi dit ! Mil bennozh. Petra 'zo c'hoarvezet dit? Aesoc'h e vo an traoù deoc'h. Diwallit!",
    "Friendly dit for the friend, polite deoc'h for the stranger."
   ]
  },
  "situations": [
   {
    "prompt": "Your close friend Yannig has helped you. Thank him in one short sentence.",
    "criteria": [
     "Uses the friendly dit",
     "Does not use deoc'h"
    ],
    "model": [
     "Mersi dit !",
     "Thank you!"
    ],
    "evidence": [
     "Mersi dit !",
     "Thank you!"
    ]
   },
   {
    "prompt": "You speak to a group of customers you do not know and tell them things will be easier for them.",
    "criteria": [
     "Uses deoc'h, not dit",
     "Keeps Aesoc'h e vo an traoù"
    ],
    "model": [
     "Aesoc'h e vo an traoù deoc'h.",
     "This will be easier for you."
    ],
    "evidence": [
     "Aesoc'h e vo an traoù deoc'h.",
     "This will be easier for you."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Informal out and polite oc'h: register with verbs and commands",
  "goal": "Address one friend with out and a stranger or group with oc'h, and give polite plural commands.",
  "can": [
   "I can ask a friend Ha jalous out?",
   "I can ask a stranger Un den a enor ez oc'h ?",
   "I can say Na gomzit ket din! with the plural or polite ending."
  ],
  "words": [
   [
    "oc'h",
    "you are (polite or plural)",
    "phrase"
   ],
   [
    "jalous",
    "jealous",
    "adj"
   ],
   [
    "enor",
    "honour",
    "n"
   ],
   [
    "Na gomzit ket",
    "do not speak (polite or plural)",
    "phrase"
   ],
   [
    "Na selaouit ket",
    "do not listen (polite or plural)",
    "phrase"
   ],
   [
    "din",
    "to me",
    "phrase"
   ],
   [
    "ac'hanon",
    "me",
    "phrase"
   ],
   [
    "C'hwi",
    "you (polite or plural)",
    "phrase"
   ],
   [
    "ho",
    "your (polite or plural)",
    "phrase"
   ],
   [
    "arc'hant",
    "money",
    "n"
   ],
   [
    "preudeur",
    "brothers",
    "n"
   ]
  ],
  "grammar": {
   "title": "Out and oc'h, singular and plural commands",
   "summary": "Ha jalous out? (Are you jealous?) is for a friend; Un den a enor ez oc'h ? (Are you an honorable man?) uses the polite or group oc'h.",
   "body": [
    "To one friend, 'you are' is **out**: **Ha jalous out?** (Are you jealous?). To a stranger, an elder, an official or a group it becomes **oc'h**: **Un den a enor ez oc'h ?** (Are you an honorable man?). The pair out and oc'h is the same choice as dit and deoc'h.",
    "The pronoun **C'hwi** (you, polite or plural) and the possessive **ho** (your) go with the polite or group forms: **C'hwi a yelo, pe e kavo Lan hoc'h arc'hant.** (You'll go or Lan will find your money.) and **Ho preudeur ne gavint labour ebet e Pariz.** (Your brothers will not find work in Paris.).",
    "Commands show the same split by their ending. The plural or polite imperative ends in **-it**: **Na gomzit ket din!** (Don't talk to me!) and **Na selaouit ket ac'hanon!** (Don't listen to me!). This ending is the one you use to a group or to someone you address politely.",
    "Practise by deciding first whom you speak to, then choose out or oc'h, and the -it ending for commands."
   ],
   "ex": [
    [
     "Ha jalous out?",
     "Are you jealous?"
    ],
    [
     "Un den a enor ez oc'h ?",
     "Are you an honorable man?"
    ],
    [
     "Na gomzit ket din!",
     "Don't talk to me!"
    ],
    [
     "Na selaouit ket ac'hanon!",
     "Don't listen to me!"
    ],
    [
     "C'hwi a yelo, pe e kavo Lan hoc'h arc'hant.",
     "You'll go or Lan will find your money."
    ]
   ],
   "drills": [
    [
     "Ask a close friend in Breton: Are you jealous?",
     [
      "Ha jalous out?"
     ]
    ],
    [
     "Ask a respected stranger in Breton: Are you an honorable man?",
     [
      "Un den a enor ez oc'h ?",
      "Un den a enor ez oc'h?"
     ]
    ],
    [
     "Say in Breton to a group or a polite stranger: Don't talk to me!",
     [
      "Na gomzit ket din!"
     ]
    ],
    [
     "Say in Breton to a group or a polite stranger: Don't listen to me!",
     [
      "Na selaouit ket ac'hanon!"
     ]
    ],
    [
     "Say in Breton to a polite or plural you: You'll go or Lan will find your money.",
     [
      "C'hwi a yelo, pe e kavo Lan hoc'h arc'hant."
     ]
    ]
   ],
   "mistake": [
    "Un den a enor ez out ?",
    "Un den a enor ez oc'h ?",
    "To a stranger or a group the verb form is oc'h, not the friendly out."
   ]
  },
  "dialogue": {
   "title": "Speaking politely to a stranger",
   "lines": [
    [
     "A",
     "Un den a enor ez oc'h ?",
     "Are you an honorable man?"
    ],
    [
     "B",
     "N'ouzon ket.",
     "I do not know."
    ],
    [
     "A",
     "Petra 'zo c'hoarvezet deoc'h?",
     "What happened to you?"
    ],
    [
     "B",
     "Dav din mont.",
     "I have to leave."
    ],
    [
     "A",
     "Diwallit!",
     "Watch out!"
    ],
    [
     "B",
     "Mil bennozh.",
     "Many thanks."
    ]
   ],
   "qs": [
    {
     "q": "Which form of you does A use to the stranger?",
     "a": [
      "oc'h",
      "deoc'h"
     ]
    },
    {
     "q": "What does B say he has to do?",
     "a": [
      "leave",
      "go",
      "Dav din mont"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short Breton lines. First ask a close friend whether he is jealous. Then address a stranger and a group politely: ask the stranger if he is an honorable man, and tell the group not to listen to you. Use out for the friend and oc'h and the -it ending for the others. About 80 words of planning are expected.",
   "sub": "Uses out with the friend and oc'h or the -it ending with the stranger and group.",
   "use": [
    "jalous",
    "oc'h",
    "Na selaouit ket"
   ],
   "model": [
    "Ha jalous out? Un den a enor ez oc'h ? Na selaouit ket ac'hanon! Na gomzit ket din! Mil bennozh.",
    "Friendly out for the friend, polite oc'h and the -it ending for the others."
   ]
  },
  "situations": [
   {
    "prompt": "You ask your close friend whether he is jealous.",
    "criteria": [
     "Uses out",
     "Does not use oc'h"
    ],
    "model": [
     "Ha jalous out?",
     "Are you jealous?"
    ],
    "evidence": [
     "Ha jalous out?",
     "Are you jealous?"
    ]
   },
   {
    "prompt": "You meet an elderly man you do not know and ask him whether he is an honorable man.",
    "criteria": [
     "Uses the polite oc'h",
     "Does not use out"
    ],
    "model": [
     "Un den a enor ez oc'h ?",
     "Are you an honorable man?"
    ],
    "evidence": [
     "Un den a enor ez oc'h ?",
     "Are you an honorable man?"
    ]
   },
   {
    "prompt": "You address a group of colleagues you do not know well and tell them you will not be listened to.",
    "criteria": [
     "Uses the plural or polite -it ending",
     "Includes Na selaouit ket"
    ],
    "model": [
     "Na selaouit ket ac'hanon!",
     "Don't listen to me!"
    ],
    "evidence": [
     "Na selaouit ket ac'hanon!",
     "Don't listen to me!"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Mar plij and polite requests: softened versus bare",
  "goal": "Turn a bare order into a polite request with mar plij and the -it ending.",
  "can": [
   "I can say Lavar-se en-dro, mar plij.",
   "I can give a bare order such as Galv ar polis.",
   "I can ask politely Mar plij, na zilezit ket ac'hanon."
  ],
  "words": [
   [
    "mar plij",
    "please",
    "phrase"
   ],
   [
    "Lavar-se en-dro",
    "say that again",
    "phrase"
   ],
   [
    "Galv ar polis",
    "call the police",
    "phrase"
   ],
   [
    "Debrit ar bara-se",
    "eat that bread",
    "phrase"
   ],
   [
    "Klaskit gwelet",
    "check, try to see",
    "phrase"
   ],
   [
    "reizh",
    "correct",
    "adj"
   ],
   [
    "ker-tremen",
    "password",
    "n"
   ],
   [
    "anv implijer",
    "username",
    "n"
   ],
   [
    "Me ho ped",
    "I beg you",
    "phrase"
   ],
   [
    "na zilezit ket",
    "do not leave (polite or plural)",
    "phrase"
   ],
   [
    "en-dro",
    "again",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Bare orders and softened requests",
   "summary": "Galv ar polis. (Call the police.) is a bare order; Lavar-se en-dro, mar plij. (Please say that again.) softens the request.",
   "body": [
    "A bare imperative simply gives an order: **Galv ar polis.** (Call the police.) and **Debrit ar bara-se!** (Eat that bread!). These suit emergencies and instructions.",
    "To ask for a favour you add **mar plij** (please): **Lavar-se en-dro, mar plij.** (Please say that again.). The word softens the request and makes it polite.",
    "Politeness can also come from the ending. **Klaskit gwelet hag-eñ eo reizh hoc'h anv implijer hag ho ker-tremen.** (Check that your username and password are correct.) uses the -it ending and ho, as does **Mar plij, na zilezit ket ac'hanon.** (Please don't leave me.), where mar plij and the polite ending combine.",
    "So choose: bare imperative for an order or emergency, mar plij for a polite request, and the -it ending when the person is a stranger or a group."
   ],
   "ex": [
    [
     "Lavar-se en-dro, mar plij.",
     "Please say that again."
    ],
    [
     "Galv ar polis.",
     "Call the police."
    ],
    [
     "Debrit ar bara-se!",
     "Eat that bread!"
    ],
    [
     "Me ho ped, va c'haredig... Mar plij, na zilezit ket ac'hanon.",
     "I beg you, my darling... Please don't leave me."
    ],
    [
     "Klaskit gwelet hag-eñ eo reizh hoc'h anv implijer hag ho ker-tremen.",
     "Check that your username and password are correct."
    ]
   ],
   "drills": [
    [
     "Ask a friend politely in Breton: Please say that again.",
     [
      "Lavar-se en-dro, mar plij."
     ]
    ],
    [
     "Give a bare order in Breton: Call the police.",
     [
      "Galv ar polis."
     ]
    ],
    [
     "Give a bare order in Breton: Eat that bread!",
     [
      "Debrit ar bara-se!"
     ]
    ],
    [
     "Ask politely in Breton: Please don't leave me.",
     [
      "Mar plij, na zilezit ket ac'hanon."
     ]
    ],
    [
     "Tell a group in Breton: Check that your username and password are correct.",
     [
      "Klaskit gwelet hag-eñ eo reizh hoc'h anv implijer hag ho ker-tremen."
     ]
    ]
   ],
   "mistake": [
    "Lavar-se en-dro.",
    "Lavar-se en-dro, mar plij.",
    "The bare order is blunt as a favour; add mar plij when you ask."
   ]
  },
  "dialogue": {
   "title": "An urgent request",
   "lines": [
    [
     "A",
     "Petra 'zo c'hoarvezet dit?",
     "What happened to you?"
    ],
    [
     "B",
     "Galv ar polis.",
     "Call the police."
    ],
    [
     "A",
     "Lavar-se en-dro, mar plij.",
     "Please say that again."
    ],
    [
     "B",
     "Galv ar polis!",
     "Call the police!"
    ],
    [
     "A",
     "Diwallit!",
     "Watch out!"
    ],
    [
     "B",
     "Mil bennozh.",
     "Many thanks."
    ]
   ],
   "qs": [
    {
     "q": "Which word makes A's request polite?",
     "a": [
      "mar plij",
      "please"
     ]
    },
    {
     "q": "What order does B give?",
     "a": [
      "Call the police",
      "Galv ar polis"
     ]
    }
   ]
  },
  "text": {
   "title": "Orders and requests",
   "kind": "Letter",
   "paras": [
    [
     "Galv ar polis. Lavar-se en-dro, mar plij.",
     "Call the police. Please say that again."
    ],
    [
     "Klaskit gwelet hag-eñ eo reizh hoc'h anv implijer hag ho ker-tremen. Debrit ar bara-se!",
     "Check that your username and password are correct. Eat that bread!"
    ],
    [
     "Me ho ped, va c'haredig... Mar plij, na zilezit ket ac'hanon.",
     "I beg you, my darling... Please don't leave me."
    ]
   ],
   "qs": [
    {
     "q": "Which phrase softens a request?",
     "a": [
      "mar plij",
      "please"
     ]
    },
    {
     "q": "Which sentence is a bare order in the first paragraph?",
     "a": [
      "Galv ar polis",
      "Call the police"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short Breton sentences. Give one bare order for an emergency, ask a friend politely to repeat something, and beg a person you address formally not to leave you. Use mar plij for the favours and the -it ending for the formal person. About 80 words of planning are expected.",
   "sub": "Uses a bare imperative for the emergency, mar plij for the favour, and the -it ending for the formal person.",
   "use": [
    "mar plij",
    "Galv ar polis",
    "na zilezit ket"
   ],
   "model": [
    "Galv ar polis. Lavar-se en-dro, mar plij. Mar plij, na zilezit ket ac'hanon. Debrit ar bara-se! Mil bennozh.",
    "Bare order for the emergency, mar plij for the polite requests."
   ]
  },
  "situations": [
   {
    "prompt": "You did not hear your friend and ask her politely to say it again.",
    "criteria": [
     "Adds mar plij",
     "Uses Lavar-se en-dro"
    ],
    "model": [
     "Lavar-se en-dro, mar plij.",
     "Please say that again."
    ],
    "evidence": [
     "Lavar-se en-dro, mar plij.",
     "Please say that again."
    ]
   },
   {
    "prompt": "You plead with a person you address formally not to leave you, and you soften it with please.",
    "criteria": [
     "Uses mar plij",
     "Uses the -it ending na zilezit"
    ],
    "model": [
     "Mar plij, na zilezit ket ac'hanon.",
     "Please don't leave me."
    ],
    "evidence": [
     "Me ho ped, va c'haredig... Mar plij, na zilezit ket ac'hanon.",
     "I beg you, my darling... Please don't leave me."
    ]
   },
   {
    "prompt": "You tell a group of users to check their username and password.",
    "criteria": [
     "Uses the -it ending Klaskit",
     "Uses ho and hoc'h for your"
    ],
    "model": [
     "Klaskit gwelet hag-eñ eo reizh hoc'h anv implijer hag ho ker-tremen.",
     "Check that your username and password are correct."
    ],
    "evidence": [
     "Klaskit gwelet hag-eñ eo reizh hoc'h anv implijer hag ho ker-tremen.",
     "Check that your username and password are correct."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Formal notices and titles: deoc'h, hoc'h and titles in formal register",
  "goal": "Recognise and write the formal address of notices, with deoc'h and ho, and a title after a name.",
  "can": [
   "I can write Ma fell deoc'h kemer perzh ... e c'hellit lakaat hoc'h anv.",
   "I can write Gellout a rit skrivañ e kement yezh ho peus c'hoant.",
   "I can introduce an official with a title: Kristian Troadeg, maer Karaez."
  ],
  "words": [
   [
    "Ma fell deoc'h",
    "if you wish",
    "phrase"
   ],
   [
    "kemer perzh",
    "take part",
    "phrase"
   ],
   [
    "c'hellit",
    "you can (polite or plural)",
    "phrase"
   ],
   [
    "hoc'h anv",
    "your name",
    "phrase"
   ],
   [
    "Gellout a rit",
    "you may",
    "phrase"
   ],
   [
    "ho peus c'hoant",
    "you want",
    "phrase"
   ],
   [
    "Grit anaoudegezh",
    "get to know",
    "phrase"
   ],
   [
    "Disklêriet en deus",
    "he said (formal)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The formal voice of notices and titles",
   "summary": "Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv (If you want to take part ... you can register) addresses readers politely.",
   "body": [
    "Notices and public texts address readers with the polite or plural forms, not the friendly dit and out. **Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv e-pad ur pennadig c'hoazh.** (If you want to participate in the Erer Yaouank you still have a short time to register.) uses **deoc'h**, **c'hellit** and **hoc'h**.",
    "The same voice gives permission and invitation: **Gellout a rit skrivañ e kement yezh ho peus c'hoant.** (You may write in any language you want.) with **ho peus c'hoant** (you want), and the polite command **Grit anaoudegezh gant istor an Hollved kontet deoc'h ...** (Discover the history of the Universe told to you ...).",
    "Formal register also names officials by title after the name: **Disklêriet en deus Kristian Troadeg, maer Karaez ha prezidant kuzul-verañ an ospital, e oa ret derc'hel gant ar stourm.** (Christian Troadec, mayor of Carhaix and chairman of the hospital board, said that the fight had to go on.). Compare the friendly **Petra 'zo c'hoarvezet dit?**, which would be out of place in such a text.",
    "In practice: for a public reader use deoc'h, ho, hoc'h and the -it or -in forms; for officials put the title after the name."
   ],
   "ex": [
    [
     "Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv e-pad ur pennadig c'hoazh.",
     "If you want to participate in the Erer Yaouank you still have a short time to register."
    ],
    [
     "Gellout a rit skrivañ e kement yezh ho peus c'hoant. E Tatoeba, an holl yezhoù a zo par an eil ouzh e-benn.",
     "You may write in any language you want. On Tatoeba, all languages are equal."
    ],
    [
     "Grit anaoudegezh gant istor an Hollved kontet deoc'h a-hed e bazennoù bras war-bouez gerioù eeun dalc'hmat.",
     "Discover the history of the Universe told in its main stages with a constant concern for simplicity."
    ],
    [
     "Disklêriet en deus Kristian Troadeg, maer Karaez ha prezidant kuzul-verañ an ospital, e oa ret derc'hel gant ar stourm.",
     "Christian Troadec, mayor of Carhaix and chairman of the hospital board, said the fight had to go on."
    ]
   ],
   "drills": [
    [
     "Say in Breton, to readers of a notice: If you want to participate, you can register.",
     [
      "Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv e-pad ur pennadig c'hoazh."
     ]
    ],
    [
     "Say in Breton, to readers: You may write in any language you want.",
     [
      "Gellout a rit skrivañ e kement yezh ho peus c'hoant."
     ]
    ],
    [
     "Tell readers in Breton to discover the history of the Universe.",
     [
      "Grit anaoudegezh gant istor an Hollved kontet deoc'h a-hed e bazennoù bras war-bouez gerioù eeun dalc'hmat."
     ]
    ],
    [
     "Report in Breton that the mayor of Carhaix said the fight had to go on.",
     [
      "Disklêriet en deus Kristian Troadeg, maer Karaez ha prezidant kuzul-verañ an ospital, e oa ret derc'hel gant ar stourm."
     ]
    ],
    [
     "Say in Breton, to readers: So you have a few months left.",
     [
      "Un nebeud mizioù a chom deoc'h neuze evit dont a-benn da vont e-barzh unan eus oberennoù pennañ istor ar rock."
     ]
    ]
   ],
   "mistake": [
    "Ma fell dit kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv.",
    "Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv.",
    "A public notice addresses readers politely, so deoc'h replaces the friendly dit."
   ]
  },
  "dialogue": {
   "title": "Reading a notice aloud",
   "lines": [
    [
     "A",
     "Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv e-pad ur pennadig c'hoazh.",
     "If you want to participate in the Erer Yaouank you still have a short time to register."
    ],
    [
     "B",
     "N'ouzon ket.",
     "I do not know."
    ],
    [
     "A",
     "Gellout a rit skrivañ e kement yezh ho peus c'hoant.",
     "You may write in any language you want."
    ],
    [
     "B",
     "Mil bennozh.",
     "Many thanks."
    ],
    [
     "A",
     "Un nebeud mizioù a chom deoc'h neuze evit dont a-benn da vont e-barzh unan eus oberennoù pennañ istor ar rock.",
     "So you have a few months left to succeed in integrating one of the main works in the history of rock."
    ],
    [
     "B",
     "Dav din mont.",
     "I have to leave."
    ]
   ],
   "qs": [
    {
     "q": "Which word for to you does the notice use?",
     "a": [
      "deoc'h"
     ]
    },
    {
     "q": "What may readers write in any language?",
     "a": [
      "anything they want",
      "they may write"
     ]
    }
   ]
  },
  "text": {
   "title": "Notices and officials",
   "kind": "Article",
   "paras": [
    [
     "Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv e-pad ur pennadig c'hoazh. Un nebeud mizioù a chom deoc'h neuze evit dont a-benn da vont e-barzh unan eus oberennoù pennañ istor ar rock.",
     "If you want to participate in the Erer Yaouank you still have a short time to register. So you have a few months left to succeed in integrating one of the main works in the history of rock."
    ],
    [
     "Gellout a rit skrivañ e kement yezh ho peus c'hoant. E Tatoeba, an holl yezhoù a zo par an eil ouzh e-benn.",
     "You may write in any language you want. On Tatoeba, all languages are equal."
    ],
    [
     "Disklêriet en deus Kristian Troadeg, maer Karaez ha prezidant kuzul-verañ an ospital, e oa ret derc'hel gant ar stourm. Grit anaoudegezh gant istor an Hollved kontet deoc'h a-hed e bazennoù bras war-bouez gerioù eeun dalc'hmat.",
     "Christian Troadec, mayor of Carhaix and chairman of the hospital board, said the fight had to go on. Discover the history of the Universe told in its main stages with a constant concern for simplicity."
    ]
   ],
   "qs": [
    {
     "q": "Who is Kristian Troadeg?",
     "a": [
      "mayor of Carhaix",
      "the mayor"
     ]
    },
    {
     "q": "Which word shows the notice addresses readers politely?",
     "a": [
      "deoc'h"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five Breton sentences as a short public notice. Invite readers politely to register, tell them they may write in any language, and name an official with his title after the name. Use deoc'h, ho and hoc'h for the readers. About 80 words of planning are expected.",
   "sub": "Addresses readers with deoc'h, ho and hoc'h, and puts the title after the name.",
   "use": [
    "kemer perzh",
    "c'hellit",
    "Gellout a rit"
   ],
   "model": [
    "Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv e-pad ur pennadig c'hoazh. Gellout a rit skrivañ e kement yezh ho peus c'hoant. Disklêriet en deus Kristian Troadeg, maer Karaez ha prezidant kuzul-verañ an ospital, e oa ret derc'hel gant ar stourm.",
    "Polite readers' forms and a title after the name."
   ]
  },
  "situations": [
   {
    "prompt": "You write a public notice inviting readers to register if they want to take part.",
    "criteria": [
     "Uses deoc'h and c'hellit",
     "Uses hoc'h anv for your name"
    ],
    "model": [
     "Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv e-pad ur pennadig c'hoazh.",
     "If you want to participate in the Erer Yaouank you still have a short time to register."
    ],
    "evidence": [
     "Ma fell deoc'h kemer perzh en Erer Yaouank e c'hellit lakaat hoc'h anv e-pad ur pennadig c'hoazh.",
     "If you want to participate in the Erer Yaouank you still have a short time to register."
    ]
   },
   {
    "prompt": "In a notice to unknown readers you tell them they may write in any language they like.",
    "criteria": [
     "Uses Gellout a rit",
     "Uses ho peus c'hoant"
    ],
    "model": [
     "Gellout a rit skrivañ e kement yezh ho peus c'hoant.",
     "You may write in any language you want."
    ],
    "evidence": [
     "Gellout a rit skrivañ e kement yezh ho peus c'hoant. E Tatoeba, an holl yezhoù a zo par an eil ouzh e-benn.",
     "You may write in any language you want. On Tatoeba, all languages are equal."
    ]
   },
   {
    "prompt": "In a news report you quote the mayor of Carhaix, with his title after his name, saying the fight had to go on.",
    "criteria": [
     "Puts maer Karaez after the name",
     "Uses Disklêriet en deus"
    ],
    "model": [
     "Disklêriet en deus Kristian Troadeg, maer Karaez ha prezidant kuzul-verañ an ospital, e oa ret derc'hel gant ar stourm.",
     "Christian Troadec, mayor of Carhaix and chairman of the hospital board, said the fight had to go on."
    ],
    "evidence": [
     "Disklêriet en deus Kristian Troadeg, maer Karaez ha prezidant kuzul-verañ an ospital, e oa ret derc'hel gant ar stourm.",
     "Christian Troadec, mayor of Carhaix and chairman of the hospital board, said the fight had to go on."
    ]
   }
  ]
 }
]);
