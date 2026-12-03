import { advBlock } from './_adv.js';

// Latvian B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LV_2 = advBlock('lv', 35, [
 {
  "level": "A1",
  "title": "Family and friends: Mans brālis dzīvo Spānijā",
  "goal": "Talk about your family and friends: who they are, where they live and what they are like.",
  "can": [
   "Name family members: tēvs, māte, brālis, vecāki, draugs",
   "Say whose relative someone is with a name in the genitive: Toma tēvs",
   "Describe a person with būt: Mans tēvs ir vecmodīgs"
  ],
  "words": [
   [
    "vecāki",
    "parents",
    "n"
   ],
   [
    "ģimene",
    "family",
    "n"
   ],
   [
    "vectēvs",
    "grandfather",
    "n"
   ],
   [
    "zemnieks",
    "farmer",
    "n"
   ],
   [
    "vecmodīgs",
    "old-fashioned",
    "adj"
   ],
   [
    "stingrs",
    "strict",
    "adj"
   ],
   [
    "Spānijā",
    "in Spain",
    "n"
   ],
   [
    "pilsētā",
    "in the city",
    "n"
   ]
  ],
  "grammar": {
   "title": "Family and friends: who is whose",
   "summary": "Name a relative and say where they live or what they are like: Mans brālis dzīvo Spānijā.",
   "body": [
    "Start with the family word and the possessive you know, then say something about the person: **Mans brālis dzīvo Spānijā.** (My brother lives in Spain.) and **Mana ģimene dzīvo pilsētā.** (My family lives in the city.) The possessive is **mans** with a masculine noun and **mana** with a feminine noun.",
    "To say whose relative someone is, put the name in the genitive before the family word: **Toma tēvs ir ļoti stingrs.** (Tom's father is very strict.) The same works for friends: **Marijas draugs ir Toms.** (Mary's friend is Tom.)",
    "To describe someone, use **ir** or **bija** with a describing word: **Toms ir labs draugs.** (Tom is a good friend.) and **Mans vectēvs bija zemnieks.** (My grandfather was a farmer.)"
   ],
   "ex": [
    [
     "Mans brālis dzīvo Spānijā.",
     "My brother lives in Spain."
    ],
    [
     "Mana ģimene dzīvo pilsētā.",
     "My family lives in the city."
    ],
    [
     "Toma tēvs ir ļoti stingrs.",
     "Tom's father is very strict."
    ],
    [
     "Toms ir labs draugs.",
     "Tom is a good friend."
    ],
    [
     "Mans vectēvs bija zemnieks.",
     "My grandfather was a farmer."
    ]
   ],
   "drills": [
    [
     "Say in Latvian: My brother lives in Spain.",
     [
      "Mans brālis dzīvo Spānijā."
     ]
    ],
    [
     "Say in Latvian: My family lives in the city.",
     [
      "Mana ģimene dzīvo pilsētā."
     ]
    ],
    [
     "Say in Latvian: Tom's father is very strict.",
     [
      "Toma tēvs ir ļoti stingrs."
     ]
    ],
    [
     "Say in Latvian: Tom is a good friend.",
     [
      "Toms ir labs draugs."
     ]
    ],
    [
     "Say in Latvian: My grandfather was a farmer.",
     [
      "Mans vectēvs bija zemnieks."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Talking about family",
   "lines": [
    [
     "A",
     "Vai tev ir brālis?",
     "Do you have a brother?"
    ],
    [
     "B",
     "Jā, mans brālis dzīvo Spānijā.",
     "Yes, my brother lives in Spain."
    ],
    [
     "A",
     "Un tavi vecāki?",
     "And your parents?"
    ],
    [
     "B",
     "Mana ģimene dzīvo pilsētā.",
     "My family lives in the city."
    ],
    [
     "A",
     "Kāds ir tavs tēvs?",
     "What is your father like?"
    ],
    [
     "B",
     "Mans tēvs ir vecmodīgs.",
     "My father is old-fashioned."
    ]
   ],
   "qs": [
    {
     "q": "Where does B's brother live?",
     "a": [
      "In Spain",
      "Spain"
     ]
    },
    {
     "q": "What is B's father like?",
     "a": [
      "Old-fashioned",
      "he is old-fashioned"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences about your family or a friend: who they are, where they live and what they are like.",
   "sub": "A good answer names relatives with mans or mana, says where they live and describes one person with ir or bija.",
   "use": [],
   "model": [
    "Mans brālis dzīvo Spānijā. Mana ģimene dzīvo pilsētā. Mans tēvs ir vecmodīgs. Mans vectēvs bija zemnieks. Toms ir labs draugs.",
    "The model names relatives, says where they live and describes them, using only attested sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: tu or jūs, informal and polite you",
  "goal": "Choose between informal tu and polite jūs, with the matching verb endings.",
  "can": [
   "Ask a friend Vai tu runā angliski? and a stranger Vai jūs runājat angliski?",
   "Use esi with tu and esat with jūs",
   "Tell whether jūs means one person or several from the adjective: neticams or neticami"
  ],
  "words": [
   [
    "tu",
    "you (informal, one person)",
    "pron"
   ],
   [
    "jūs",
    "you (polite, or several people)",
    "pron"
   ],
   [
    "runā",
    "speaks, you speak (with tu)",
    "v"
   ],
   [
    "runājat",
    "you speak (with jūs)",
    "v"
   ],
   [
    "dzīvo",
    "lives, you live (with tu)",
    "v"
   ],
   [
    "dzīvojat",
    "you live (with jūs)",
    "v"
   ],
   [
    "esi",
    "you are (with tu)",
    "v"
   ],
   [
    "esat",
    "you are (with jūs)",
    "v"
   ],
   [
    "zini",
    "you know (with tu)",
    "v"
   ],
   [
    "zināt",
    "you know (with jūs)",
    "v"
   ],
   [
    "neticams",
    "incredible",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register: informal tu and polite jūs",
   "summary": "Use tu with friends and jūs to be polite: Vai tu runā angliski? versus Vai jūs runājat angliski?",
   "body": [
    "Latvian has two words for you. **tu** is informal and goes with short verb forms: **Vai tu runā angliski?** (Do you speak English?), **Vai tu dzīvo Japānā?** (Do you live in Japan?), **Tu esi pacietīgs.** (You're patient.)",
    "**jūs** is polite and takes longer endings: **Vai jūs runājat angliski?**, **Vai jūs dzīvojat Japānā?**, **Jūs esat pacietīgs.** The same pairs show **zini** and **zināt**: **Vai tu zini Duolingo?** and **Vai jūs zināt Duolingo?** (Do you know Duolingo?)",
    "**jūs** is also the plural you. The adjective tells you which: **Jūs esat neticams.** is said to one man, and **Jūs esat neticami.** to several people. Some written variants capitalise the polite word, as in **Kā Jūs sauc?** (What is your name?), while the informal version is **Kā tevi sauc?**"
   ],
   "ex": [
    [
     "Vai tu runā angliski?",
     "Do you speak English?"
    ],
    [
     "Vai jūs runājat angliski?",
     "Do you speak English?"
    ],
    [
     "Vai tu dzīvo Japānā?",
     "Do you live in Japan?"
    ],
    [
     "Vai jūs dzīvojat Japānā?",
     "Do you live in Japan?"
    ],
    [
     "Tu esi pacietīgs.",
     "You're patient."
    ],
    [
     "Jūs esat pacietīgs.",
     "You're patient."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Latvian: Do you speak English?",
     [
      "Vai tu runā angliski?"
     ]
    ],
    [
     "Ask a stranger politely in Latvian: Do you speak English?",
     [
      "Vai jūs runājat angliski?"
     ]
    ],
    [
     "Ask a friend in Latvian: Do you live in Japan?",
     [
      "Vai tu dzīvo Japānā?"
     ]
    ],
    [
     "Ask a stranger politely in Latvian: Do you live in Japan?",
     [
      "Vai jūs dzīvojat Japānā?"
     ]
    ],
    [
     "Tell a friend in Latvian: You're patient.",
     [
      "Tu esi pacietīgs."
     ]
    ],
    [
     "Tell an older man politely in Latvian: You're patient.",
     [
      "Jūs esat pacietīgs."
     ]
    ]
   ],
   "mistake": [
    "Vai jūs runā angliski?",
    "Vai jūs runājat angliski?",
    "With the polite jūs the verb takes the longer ending -āt (runājat), not the short tu form runā."
   ]
  },
  "dialogue": {
   "title": "Asking a stranger",
   "lines": [
    [
     "A",
     "Labdien! Vai jūs runājat angliski?",
     "Good day! Do you speak English?"
    ],
    [
     "B",
     "Jā, es runāju angliski.",
     "Yes, I speak English."
    ],
    [
     "A",
     "Vai jūs dzīvojat Japānā?",
     "Do you live in Japan?"
    ],
    [
     "B",
     "Nē, es dzīvoju Rīgā.",
     "No, I live in Riga."
    ],
    [
     "A",
     "Kā jūs sauc?",
     "What is your name?"
    ],
    [
     "B",
     "Mani sauc Toms.",
     "My name is Tom."
    ]
   ],
   "qs": [
    {
     "q": "Does A use tu or jūs?",
     "a": [
      "jūs",
      "jūs, the polite form"
     ]
    },
    {
     "q": "Where does B live?",
     "a": [
      "In Riga",
      "Riga"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are chatting with a friend your own age and want to know whether he speaks English. Ask him in the informal way.",
    "criteria": [
     "Uses the informal tu",
     "Uses the short verb form runā"
    ],
    "model": [
     "Vai tu runā angliski?",
     "Do you speak English?"
    ],
    "evidence": [
     "Vai tu runā angliski?",
     "Do you speak English?"
    ]
   },
   {
    "prompt": "You are at a hotel desk and the receptionist is a stranger. Politely ask whether she speaks English.",
    "criteria": [
     "Uses the polite jūs",
     "Uses the longer verb form runājat"
    ],
    "model": [
     "Vai jūs runājat angliski?",
     "Do you speak English?"
    ],
    "evidence": [
     "Vai jūs runājat angliski?",
     "Do you speak English?"
    ]
   },
   {
    "prompt": "You are talking to an older male teacher you respect. Tell him politely that he is patient.",
    "criteria": [
     "Uses the polite jūs with esat",
     "Uses the singular masculine adjective pacietīgs"
    ],
    "model": [
     "Jūs esat pacietīgs.",
     "You're patient."
    ],
    "evidence": [
     "Jūs esat pacietīgs.",
     "You're patient."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: tev or jums, tavs or jūsu",
  "goal": "Use the informal and polite forms of you in the dative, accusative and possessive: tev, tevi, tavs versus jums, jūs, jūsu.",
  "can": [
   "Ask a friend Vai tev ir māja? and a stranger Vai jums ir māja?",
   "Say Man prieks tevi satikt or Man prieks jūs satikt",
   "Use tavs or jūsu for your: Tavs viedoklis ir svarīgs, Jūsu viedoklis ir svarīgs"
  ],
  "words": [
   [
    "tev",
    "to you (informal)",
    "pron"
   ],
   [
    "jums",
    "to you (polite or plural)",
    "pron"
   ],
   [
    "tevi",
    "you (object, informal)",
    "pron"
   ],
   [
    "jūsu",
    "your (polite or plural)",
    "pron"
   ],
   [
    "palīdzēt",
    "to help",
    "v"
   ],
   [
    "satikt",
    "to meet",
    "v"
   ],
   [
    "viedoklis",
    "opinion",
    "n"
   ],
   [
    "svarīgs",
    "important",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register in cases and possessives: tev or jums",
   "summary": "Each form of tu has a polite partner from jūs: Vai tev ir māja? and Vai jums ir māja?",
   "body": [
    "The dative and accusative follow the tu or jūs choice. For having: **Vai tev ir māja?** (informal) and **Vai jums ir māja?** (polite) both mean Do you have a house? For helping: **Kā es varu tev palīdzēt?** and **Kā es varu jums palīdzēt?** (How can I help you?) For liking: **Vai tev patika tā grāmata?** and **Vai jums patika tā grāmata?**",
    "As an object, **tevi** is informal and **jūs** is polite: **Man prieks tevi satikt.** and **Man prieks jūs satikt.** (I'm glad to meet you.) The name question is **Kā tevi sauc?** informally and **Kā Jūs sauc?** politely.",
    "For your, **tavs** (informal) is the pair of **jūsu** (polite): **Tavs viedoklis ir svarīgs.** and **Jūsu viedoklis ir svarīgs.** (Your opinion is important.) The form **jūsu** does not change, as you learned at A1."
   ],
   "ex": [
    [
     "Vai tev ir māja?",
     "Do you have a house?"
    ],
    [
     "Vai jums ir māja?",
     "Do you have a house?"
    ],
    [
     "Kā es varu jums palīdzēt?",
     "How can I help you?"
    ],
    [
     "Vai tev patika tā grāmata?",
     "Did you like that book?"
    ],
    [
     "Man prieks jūs satikt.",
     "I'm glad to meet you."
    ],
    [
     "Jūsu viedoklis ir svarīgs.",
     "Your opinion is important."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Latvian: Do you have a house?",
     [
      "Vai tev ir māja?"
     ]
    ],
    [
     "Ask a stranger politely in Latvian: Do you have a house?",
     [
      "Vai jums ir māja?"
     ]
    ],
    [
     "Offer help politely in Latvian: How can I help you?",
     [
      "Kā es varu jums palīdzēt?"
     ]
    ],
    [
     "Ask a friend in Latvian: Did you like that book?",
     [
      "Vai tev patika tā grāmata?"
     ]
    ],
    [
     "Tell a friend in Latvian: Your opinion is important.",
     [
      "Tavs viedoklis ir svarīgs."
     ]
    ],
    [
     "Tell a client politely in Latvian: Your opinion is important.",
     [
      "Jūsu viedoklis ir svarīgs."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting someone",
   "lines": [
    [
     "A",
     "Man prieks jūs satikt.",
     "I'm glad to meet you."
    ],
    [
     "B",
     "Man arī. Kā es varu jums palīdzēt?",
     "Me too. How can I help you?"
    ],
    [
     "A",
     "Vai jums ir māja?",
     "Do you have a house?"
    ],
    [
     "B",
     "Jā, man ir māja.",
     "Yes, I have a house."
    ],
    [
     "A",
     "Jūsu viedoklis ir svarīgs.",
     "Your opinion is important."
    ],
    [
     "B",
     "Paldies.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Do the speakers use tev or jums?",
     "a": [
      "jums",
      "jums, the polite form"
     ]
    },
    {
     "q": "What does A say is important?",
     "a": [
      "B's opinion",
      "your opinion"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at a friend's flat and want to know whether he has a house of his own. Ask him in the informal way.",
    "criteria": [
     "Uses the informal tev",
     "Does not use jums"
    ],
    "model": [
     "Vai tev ir māja?",
     "Do you have a house?"
    ],
    "evidence": [
     "Vai tev ir māja?",
     "Do you have a house?"
    ]
   },
   {
    "prompt": "You work at a counter and a stranger has come to you. Politely ask how you can help.",
    "criteria": [
     "Uses the polite jums",
     "Does not use tev"
    ],
    "model": [
     "Kā es varu jums palīdzēt?",
     "How can I help you?"
    ],
    "evidence": [
     "Kā es varu jums palīdzēt?",
     "How can I help you?"
    ]
   },
   {
    "prompt": "You are talking to your manager, whom you address politely. Tell her that her opinion is important.",
    "criteria": [
     "Uses the polite jūsu",
     "Does not use tavs"
    ],
    "model": [
     "Jūsu viedoklis ir svarīgs.",
     "Your opinion is important."
    ],
    "evidence": [
     "Jūsu viedoklis ir svarīgs.",
     "Your opinion is important."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: informal and polite requests",
  "goal": "Make requests in the informal or the polite register: Vai tu varētu … versus Vai jūs varētu …, Izvēlies versus Izvēlieties.",
  "can": [
   "Ask Vai tu varētu runāt klusāk? or Vai jūs varētu runāt klusāk?",
   "Use the informal imperative izvēlies, ļauj or the polite -iet form izvēlieties, ļaujiet",
   "Say Es atvainojos politely"
  ],
  "words": [
   [
    "varētu",
    "could",
    "v"
   ],
   [
    "klusāk",
    "more quietly",
    "adv"
   ],
   [
    "durvis",
    "door",
    "n"
   ],
   [
    "izvēlies",
    "choose (informal)",
    "v"
   ],
   [
    "izvēlieties",
    "choose (polite or plural)",
    "v"
   ],
   [
    "ļauj",
    "let (informal)",
    "v"
   ],
   [
    "atbildēt",
    "to answer",
    "v"
   ],
   [
    "atvainojos",
    "I apologise",
    "v"
   ],
   [
    "kleitu",
    "dress (object)",
    "n"
   ],
   [
    "drīkstu",
    "may I",
    "v"
   ],
   [
    "pavadīt",
    "to accompany",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register in requests: varētu, ļauj and ļaujiet",
   "summary": "Soften a request with varētu, and choose the pronoun and imperative by register: Vai tu varētu runāt klusāk? versus Vai jūs varētu runāt klusāk?",
   "body": [
    "A question with **varētu** (could) is a polite request in both registers, and the pronoun carries the register: **Vai tu varētu runāt klusāk?** (Could you lower your voice?) and **Vai jūs varētu runāt klusāk?** Likewise **Vai jūs varētu atvērt man šīs durvis?** (Could you open this door for me?) in the polite form.",
    "Orders also split. The informal imperative is short: **Izvēlies kleitu, kas tev patīk.** and **Ļauj man tev atbildēt.** The polite or plural imperative ends in -iet: **Izvēlieties kleitu, kas jums patīk.** (Choose a dress you like.) and **Ļaujiet man jums atbildēt.** (Let me answer you.)",
    "To ask permission politely, use **drīkstu** with jūs: **Vai es drīkstu jūs pavadīt?** (May I go with you?) To apologise formally: **Es atvainojos, es nesapratu jūsu teikto.** (I'm sorry, I didn't understand what you said.)"
   ],
   "ex": [
    [
     "Vai tu varētu runāt klusāk?",
     "Could you lower your voice?"
    ],
    [
     "Vai jūs varētu runāt klusāk?",
     "Could you lower your voice?"
    ],
    [
     "Vai jūs varētu atvērt man šīs durvis?",
     "Could you open this door for me?"
    ],
    [
     "Izvēlies kleitu, kas tev patīk.",
     "Choose a dress you like."
    ],
    [
     "Izvēlieties kleitu, kas jums patīk.",
     "Choose a dress you like."
    ],
    [
     "Ļaujiet man jums atbildēt.",
     "Let me answer you."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Latvian: Could you lower your voice?",
     [
      "Vai tu varētu runāt klusāk?"
     ]
    ],
    [
     "Ask a stranger politely in Latvian: Could you lower your voice?",
     [
      "Vai jūs varētu runāt klusāk?"
     ]
    ],
    [
     "Ask a stranger politely in Latvian: Could you open this door for me?",
     [
      "Vai jūs varētu atvērt man šīs durvis?"
     ]
    ],
    [
     "Tell a friend in Latvian: Choose a dress you like.",
     [
      "Izvēlies kleitu, kas tev patīk."
     ]
    ],
    [
     "Tell a customer politely in Latvian: Choose a dress you like.",
     [
      "Izvēlieties kleitu, kas jums patīk."
     ]
    ],
    [
     "Say politely to a teacher in Latvian: Let me answer you.",
     [
      "Ļaujiet man jums atbildēt."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking for a favour",
   "lines": [
    [
     "A",
     "Vai jūs varētu atvērt man šīs durvis?",
     "Could you open this door for me?"
    ],
    [
     "B",
     "Jā, protams.",
     "Yes, of course."
    ],
    [
     "A",
     "Vai es drīkstu jūs pavadīt?",
     "May I go with you?"
    ],
    [
     "B",
     "Jā, lūdzu.",
     "Yes, please."
    ],
    [
     "A",
     "Es atvainojos, es nesapratu jūsu teikto.",
     "I'm sorry, I didn't understand what you said."
    ],
    [
     "B",
     "Vai jūs varētu runāt klusāk?",
     "Could you lower your voice?"
    ]
   ],
   "qs": [
    {
     "q": "What does A first ask B to do?",
     "a": [
      "Open the door",
      "to open this door"
     ]
    },
    {
     "q": "Do the speakers use tu or jūs?",
     "a": [
      "jūs",
      "jūs, the polite form"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are in a cafe with a friend who is speaking too loudly. Ask her in the informal way to lower her voice.",
    "criteria": [
     "Uses the informal tu",
     "Softens the request with varētu"
    ],
    "model": [
     "Vai tu varētu runāt klusāk?",
     "Could you lower your voice?"
    ],
    "evidence": [
     "Vai tu varētu runāt klusāk?",
     "Could you lower your voice?"
    ]
   },
   {
    "prompt": "You are on a bus and a stranger stands by the door. Politely ask the stranger to open the door for you.",
    "criteria": [
     "Uses the polite jūs",
     "Softens the request with varētu"
    ],
    "model": [
     "Vai jūs varētu atvērt man šīs durvis?",
     "Could you open this door for me?"
    ],
    "evidence": [
     "Vai jūs varētu atvērt man šīs durvis?",
     "Could you open this door for me?"
    ]
   },
   {
    "prompt": "A teacher you respect has asked you a question and you wish to reply. Politely ask to be allowed to answer.",
    "criteria": [
     "Uses the polite imperative ending -iet",
     "Uses the polite dative jums"
    ],
    "model": [
     "Ļaujiet man jums atbildēt.",
     "Let me answer you."
    ],
    "evidence": [
     "Ļaujiet man jums atbildēt.",
     "Let me answer you."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing places and things: Argentīnas galvaspilsēta",
  "goal": "State facts about places and things with a genitive: Buenosairesa ir Argentīnas galvaspilsēta.",
  "can": [
   "Name a capital with the country in the genitive: Argentīnas galvaspilsēta",
   "Describe someone's features with a genitive: Marijas garie melnie mati",
   "State a change with a past form: Vērtība divkāršojās"
  ],
  "words": [
   [
    "galvaspilsēta",
    "capital city",
    "n"
   ],
   [
    "Argentīnas",
    "of Argentina",
    "n"
   ],
   [
    "Ziemeļmaķedonijas",
    "of North Macedonia",
    "n"
   ],
   [
    "vērtība",
    "value",
    "n"
   ],
   [
    "divkāršojās",
    "doubled",
    "v"
   ],
   [
    "mati",
    "hair",
    "n"
   ],
   [
    "garie",
    "long (plural)",
    "adj"
   ],
   [
    "melnie",
    "black (plural)",
    "adj"
   ],
   [
    "Marijas",
    "of Mary",
    "n"
   ],
   [
    "Japānu",
    "Japan (object)",
    "n"
   ],
   [
    "pametam",
    "we leave",
    "v"
   ],
   [
    "obligāta",
    "compulsory",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Facts about places and things: the genitive",
   "summary": "Put the country or owner in the genitive before the noun: Buenosairesa ir Argentīnas galvaspilsēta.",
   "body": [
    "To name a capital, put the country in the genitive before **galvaspilsēta**: **Buenosairesa ir Argentīnas galvaspilsēta.** (Buenos Aires is the capital of Argentina.) and **Skopje ir Ziemeļmaķedonijas galvaspilsēta.** (Skopje is the capital of North Macedonia.) In these examples the genitive ends in -as: Argentīnas, Ziemeļmaķedonijas.",
    "The same genitive in front of a noun marks the owner: **Tomam patīk Marijas garie melnie mati.** (Tom likes Mary's long black hair.) The describing words garie and melnie stand between the owner and the noun and agree with mati in the plural.",
    "To state a change, use a short past form: **Vērtība divkāršojās.** (The value doubled.) A fact can also be put in the negative: **Piedalīšanās nav obligāta.** (Participation isn't compulsory.)"
   ],
   "ex": [
    [
     "Buenosairesa ir Argentīnas galvaspilsēta.",
     "Buenos Aires is the capital of Argentina."
    ],
    [
     "Skopje ir Ziemeļmaķedonijas galvaspilsēta.",
     "Skopje is the capital of North Macedonia."
    ],
    [
     "Tomam patīk Marijas garie melnie mati.",
     "Tom likes Mary's long black hair."
    ],
    [
     "Vērtība divkāršojās.",
     "The value doubled."
    ],
    [
     "Piedalīšanās nav obligāta.",
     "Participation isn't compulsory."
    ]
   ],
   "drills": [
    [
     "Say in Latvian: Buenos Aires is the capital of Argentina.",
     [
      "Buenosairesa ir Argentīnas galvaspilsēta."
     ]
    ],
    [
     "Say in Latvian: Skopje is the capital of North Macedonia.",
     [
      "Skopje ir Ziemeļmaķedonijas galvaspilsēta."
     ]
    ],
    [
     "Say in Latvian: Tom likes Mary's long black hair.",
     [
      "Tomam patīk Marijas garie melnie mati."
     ]
    ],
    [
     "Say in Latvian: The value doubled.",
     [
      "Vērtība divkāršojās."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Capital cities",
   "lines": [
    [
     "A",
     "Kas ir Buenosairesa?",
     "What is Buenos Aires?"
    ],
    [
     "B",
     "Buenosairesa ir Argentīnas galvaspilsēta.",
     "Buenos Aires is the capital of Argentina."
    ],
    [
     "A",
     "Un Skopje?",
     "And Skopje?"
    ],
    [
     "B",
     "Skopje ir Ziemeļmaķedonijas galvaspilsēta.",
     "Skopje is the capital of North Macedonia."
    ],
    [
     "A",
     "Kas notika ar vērtību?",
     "What happened to the value?"
    ],
    [
     "B",
     "Vērtība divkāršojās.",
     "The value doubled."
    ]
   ],
   "qs": [
    {
     "q": "What is Skopje?",
     "a": [
      "The capital of North Macedonia",
      "a capital"
     ]
    },
    {
     "q": "What happened to the value?",
     "a": [
      "It doubled",
      "doubled"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences stating facts: name two capital cities, describe someone's hair and say that something doubled.",
   "sub": "A good answer names capitals with a genitive country, uses a genitive owner, and states one change.",
   "use": [
    "galvaspilsēta",
    "vērtība"
   ],
   "model": [
    "Buenosairesa ir Argentīnas galvaspilsēta. Skopje ir Ziemeļmaķedonijas galvaspilsēta. Tomam patīk Marijas garie melnie mati. Vērtība divkāršojās.",
    "The model states two facts with genitive countries, one with a genitive owner, and one change."
   ]
  }
 }
]);
