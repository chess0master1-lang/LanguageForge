import { advBlock } from './_adv.js';

// Occitan B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_OC_3 = advBlock('oc', 34, [
 {
  "level": "A1",
  "title": "Cada jorn: my day and how often",
  "goal": "Say what you do every day and how often you do it.",
  "can": [
   "Say Bevi de cafè cada matin",
   "Use sovent, totjorn and de temps en temps"
  ],
  "words": [
   [
    "cada",
    "every, each",
    "adj"
   ],
   [
    "jorn",
    "day",
    "n"
   ],
   [
    "matin",
    "morning",
    "n"
   ],
   [
    "ser",
    "evening",
    "n"
   ],
   [
    "setmana",
    "week",
    "n"
   ],
   [
    "sovent",
    "often",
    "adv"
   ],
   [
    "totjorn",
    "always",
    "adv"
   ],
   [
    "de temps en temps",
    "from time to time",
    "phrase"
   ],
   [
    "lièch",
    "bed",
    "n"
   ],
   [
    "jornal",
    "newspaper",
    "n"
   ],
   [
    "bevi",
    "I drink",
    "v"
   ],
   [
    "mangi",
    "I eat",
    "v"
   ]
  ],
  "grammar": {
   "title": "Saying how often",
   "summary": "Bevi de cafè cada matin means “I drink coffee every morning”.",
   "body": [
    "**Cada** means “every”. It never changes: **cada jorn** (every day), **cada matin** (every morning). Look at *Parli anglés cada jorn*.",
    "**Sovent** (often) and **totjorn** (always) come after the verb: *I anam sovent* (we go there often), *Es totjorn ocupat* (he is always busy).",
    "**De temps en temps** means “from time to time”. It can come at the end of the sentence: *Lo vesi de temps en temps*.",
    "With food and drink, put **de** before the noun: *Mangi **de** pan*, *Bevi **de** cafè*."
   ],
   "ex": [
    [
     "Parli anglés cada jorn.",
     "I speak English daily."
    ],
    [
     "Mangi de pan cada jorn.",
     "I eat bread every day."
    ],
    [
     "Bevi de cafè cada matin.",
     "I drink coffee every morning."
    ],
    [
     "I anam sovent.",
     "We go there often."
    ],
    [
     "Es totjorn ocupat.",
     "He is always busy."
    ],
    [
     "Lo vesi de temps en temps.",
     "I see him from time to time."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: I speak English every day.",
     [
      "Parli anglés cada jorn.",
      "Cada jorn parli anglés."
     ]
    ],
    [
     "Say in Occitan: I drink coffee every morning.",
     [
      "Bevi de cafè cada matin.",
      "Cada matin bevi de cafè."
     ]
    ],
    [
     "Say in Occitan: I eat bread every day.",
     [
      "Mangi de pan cada jorn.",
      "Cada jorn mangi de pan."
     ]
    ],
    [
     "Say in Occitan: We go there often.",
     [
      "I anam sovent."
     ]
    ],
    [
     "Say in Occitan: I see him from time to time.",
     [
      "Lo vesi de temps en temps.",
      "De temps en temps lo vesi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Al cafè",
   "lines": [
    [
     "A",
     "Bevi de cafè cada matin. E tu ?",
     "I drink coffee every morning. And you?"
    ],
    [
     "B",
     "Bevi de tè.",
     "I drink tea."
    ],
    [
     "A",
     "Mangi de pan cada jorn.",
     "I eat bread every day."
    ],
    [
     "B",
     "Ieu tanben. M'agrada lo pan.",
     "Me too. I like bread."
    ],
    [
     "A",
     "Vas sovent al cinèma ?",
     "Do you often go to the cinema?"
    ],
    [
     "B",
     "De temps en temps.",
     "From time to time."
    ],
    [
     "A",
     "I vas anar uèi ?",
     "Are you going to go today?"
    ],
    [
     "B",
     "Non, uèi ai pas lo temps.",
     "No, today I don't have the time."
    ]
   ],
   "qs": [
    {
     "q": "What does A drink every morning?",
     "a": [
      "coffee"
     ]
    },
    {
     "q": "How often does B go to the cinema?",
     "a": [
      "from time to time",
      "sometimes"
     ]
    }
   ]
  },
  "text": {
   "title": "Lo jorn de Maria",
   "kind": "Story",
   "paras": [
    [
     "Maria demòra a Tolosa amb sa maire. Cada matin, Maria beu un cafè e legís lo jornal.",
     "Maria lives in Toulouse with her mother. Every morning Maria drinks a coffee and reads the newspaper."
    ],
    [
     "Va a l'escòla en bus. Parla francés e anglés cada jorn.",
     "She goes to school by bus. She speaks French and English every day."
    ],
    [
     "Lo ser, manja a l'ostal. De temps en temps, va al cinèma amb un amic. A dètz oras, es al lièch.",
     "In the evening she eats at home. From time to time she goes to the cinema with a friend. At ten o'clock she is in bed."
    ]
   ],
   "qs": [
    {
     "q": "How does Maria go to school?",
     "a": [
      "by bus",
      "bus"
     ]
    },
    {
     "q": "Where is she at ten o'clock?",
     "a": [
      "in bed",
      "bed"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about your day: what you drink and eat in the morning, how you travel, what you do in the evening and when you are in bed.",
   "sub": "A good answer uses cada, the I-form of the verb without a pronoun, and de temps en temps.",
   "use": [
    "cada",
    "ser",
    "de temps en temps"
   ],
   "model": [
    "Cada matin, bevi de cafè e mangi de pan. Vau al trabalh en bus. Parli francés cada jorn. Lo ser, mangi a l'ostal. De temps en temps, vau al cinèma amb un amic. A dètz oras, soi al lièch.",
    "Short sentences in the order of the day, each with the verb in the I-form and no pronoun."
   ]
  }
 },
 {
  "level": "A2",
  "title": "M'estimi mai lo tren: preferences",
  "goal": "Say what you prefer, compare two choices and buy a ticket.",
  "can": [
   "Say M'estimi mai lo cafè and M'estimi mai anar …",
   "Use mai, mens and melhor to compare",
   "Ask Anar e tornar o anar simple ?"
  ],
  "words": [
   [
    "m'estimi mai",
    "I prefer",
    "phrase"
   ],
   [
    "melhor",
    "better",
    "adj"
   ],
   [
    "mens",
    "less",
    "adv"
   ],
   [
    "tren",
    "train",
    "n"
   ],
   [
    "bus",
    "bus",
    "n"
   ],
   [
    "estiu",
    "summer",
    "n"
   ],
   [
    "caud",
    "hot, warm",
    "adj"
   ],
   [
    "castèl",
    "castle",
    "n"
   ],
   [
    "luènh",
    "far",
    "adv"
   ],
   [
    "prèp",
    "near",
    "adv"
   ],
   [
    "d'ora",
    "early",
    "adv"
   ],
   [
    "anar e tornar",
    "round trip, return ticket",
    "phrase"
   ],
   [
    "anar simple",
    "one-way ticket",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Preferring: m'estimi mai",
   "summary": "M'estimi mai lo cafè means “I prefer coffee”.",
   "body": [
    "To say what you prefer, use **m'estimi mai** with a noun: *M'estimi mai lo cafè*. With another person the verb and pronoun change: **s'estima mai** (he or she prefers).",
    "With an action, use the infinitive: *M'estimi mai **anar** al lièch d'ora* (I prefer to go to bed early).",
    "**Mai** before an adjective means “more” and **mens** means “less”: *Sembla mai vièlha* (she looks older), *Los vòls de nuèch son mens cars* (night flights are cheaper).",
    "**Melhor** means “better”, and “than” is **que**, or **qu'** before a vowel: *Un can viu es melhor qu'un leon mòrt*."
   ],
   "ex": [
    [
     "M'estimi mai lo cafè.",
     "I prefer coffee."
    ],
    [
     "M'estimi mai anar al lièch d'ora.",
     "I prefer to go to bed early."
    ],
    [
     "Sembla mai vièlha.",
     "She looks older."
    ],
    [
     "Los vòls de nuèch son mens cars.",
     "Night flights are cheaper."
    ],
    [
     "Un can viu es melhor qu'un leon mòrt.",
     "A living dog is better than a dead lion."
    ],
    [
     "Anar e tornar o anar simple ?",
     "Round trip or one-way?"
    ]
   ],
   "drills": [
    [
     "Say in Occitan: I prefer coffee.",
     [
      "M'estimi mai lo cafè."
     ]
    ],
    [
     "Say in Occitan: I prefer to go to bed early.",
     [
      "M'estimi mai anar al lièch d'ora."
     ]
    ],
    [
     "Say in Occitan: She looks older.",
     [
      "Sembla mai vièlha."
     ]
    ],
    [
     "Ask at the ticket office: Round trip or one-way?",
     [
      "Anar e tornar o anar simple ?"
     ]
    ],
    [
     "Say in Occitan: It's very near.",
     [
      "Es plan prèp."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Un viatge a Barcelona",
   "lines": [
    [
     "A",
     "Vòls anar a Barcelona ?",
     "Do you want to go to Barcelona?"
    ],
    [
     "B",
     "Òc ! Vòls anar en tren o en bus ?",
     "Yes! Do you want to go by train or by bus?"
    ],
    [
     "A",
     "M'estimi mai lo tren.",
     "I prefer the train."
    ],
    [
     "B",
     "Anar e tornar o anar simple ?",
     "Round trip or one-way?"
    ],
    [
     "A",
     "Anar e tornar.",
     "Round trip."
    ],
    [
     "B",
     "Los tiquets son cars.",
     "The tickets are expensive."
    ],
    [
     "A",
     "Lo bus es mens car, mas lo tren es melhor.",
     "The bus is less expensive, but the train is better."
    ],
    [
     "B",
     "Soi plan d'acòrd amb tu.",
     "I really agree with you."
    ]
   ],
   "qs": [
    {
     "q": "How does A prefer to travel?",
     "a": [
      "by train",
      "train"
     ]
    },
    {
     "q": "What kind of ticket do they want?",
     "a": [
      "round trip",
      "return"
     ]
    }
   ]
  },
  "text": {
   "title": "Dos amics, dos viatges",
   "kind": "Story",
   "paras": [
    [
     "Joan e Maria son amics. Joan s'estima mai lo tren, mas Maria s'estima mai la veitura.",
     "Joan and Maria are friends. Joan prefers the train, but Maria prefers the car."
    ],
    [
     "D'estiu fa plan caud al sud d'Espanha. Joan vòl veire un castèl. Maria s'estima mai anar nadar.",
     "In summer it is very hot in the south of Spain. Joan wants to see a castle. Maria prefers to go swimming."
    ],
    [
     "Fin finala, van a una plaja en tren. Lo castèl es luènh, mas la plaja es plan prèp.",
     "In the end, they go to a beach by train. The castle is far away, but the beach is very near."
    ]
   ],
   "qs": [
    {
     "q": "What does Maria prefer to do?",
     "a": [
      "go swimming",
      "swim"
     ]
    },
    {
     "q": "Where do they go in the end?",
     "a": [
      "to a beach",
      "the beach"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are planning a trip with a friend who likes different things. Write six to eight sentences: where you want to go, how each of you prefers to travel, what is better or less expensive, and what you will do there.",
   "sub": "A good answer uses m'estimi mai and s'estima mai, one comparison with mai, mens or melhor, and one sentence about the future.",
   "use": [
    "m'estimi mai",
    "tren",
    "prèp"
   ],
   "model": [
    "Vòli anar a Barcelona amb un amic. Mon amic s'estima mai lo bus, mas ieu m'estimi mai lo tren. Lo bus es mens car, mas lo tren es melhor. D'estiu fa plan caud e vòli anar nadar. La plaja es plan prèp. Lo ser, anarem al restaurant. M'estimi mai anar al lièch d'ora, mas mon amic vòl anar dançar. Serà un polit viatge !",
    "Contrasts two people’s preferences and ends with the future."
   ]
  }
 },
 {
  "level": "A2",
  "title": "At the desk and with friends: polite vòstre and informal ton",
  "goal": "Speak politely to a visitor and informally to a friend in the same place.",
  "can": [
   "Contrast Esperatz dins mon burèu (polite) with Espèra dins mon burèu (informal)",
   "Use vòstre with vos and ton with tu",
   "Ask De qué vos agrada ? or De qué t’agrada ?"
  ],
  "words": [
   [
    "vòstre",
    "your (polite or plural)",
    "adj"
   ],
   [
    "ton",
    "your (informal)",
    "adj"
   ],
   [
    "espèra",
    "wait (informal)",
    "v"
   ],
   [
    "esperatz",
    "wait (polite or plural)",
    "v"
   ],
   [
    "burèu",
    "office, desk",
    "n"
   ],
   [
    "quicòm",
    "something",
    "pron"
   ],
   [
    "demandar",
    "to ask",
    "v"
   ],
   [
    "luòc",
    "place",
    "n"
   ],
   [
    "reünion",
    "meeting",
    "n"
   ],
   [
    "messatge",
    "message",
    "n"
   ],
   [
    "telefòn",
    "telephone",
    "n"
   ],
   [
    "filh",
    "son",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal vòstre, informal ton",
   "summary": "Vòstre passapòrt, se vos plai is polite; Mòstra-me ton passapòrt is informal.",
   "body": [
    "You already know **tu** and **vos**. The word for “your” has to match. With a friend it is **ton**: *Mòstra-me **ton** passapòrt*. With a stranger it is **vòstre**: ***Vòstre** passapòrt, se vos plai*.",
    "A command changes too. To a friend: ***Espèra** dins mon burèu*. To a visitor, or to several people: ***Esperatz** dins mon burèu*.",
    "The small pronoun also matches: *De qué **t'**agrada ?* to a friend, *De qué **vos** agrada ?* to a customer.",
    "Do not mix the two with one person. If you start with **vos**, keep **vòstre** and the **-tz** ending: *Trabalhi amb vòstre filh* is said to somebody you call **vos**."
   ],
   "ex": [
    [
     "Espèra dins mon burèu.",
     "Wait in my office. (informal)"
    ],
    [
     "Esperatz dins mon burèu.",
     "Wait in my office. (polite or plural)"
    ],
    [
     "De qué t'agrada ?",
     "What do you like? (informal)"
    ],
    [
     "De qué vos agrada ?",
     "What do you like? (polite or plural)"
    ],
    [
     "Mòstra-me ton passapòrt.",
     "Show me your passport. (informal)"
    ],
    [
     "Vòstre passapòrt, se vos plai.",
     "Your passport, please. (polite)"
    ]
   ],
   "drills": [
    [
     "Say to a friend: Wait in my office.",
     [
      "Espèra dins mon burèu."
     ]
    ],
    [
     "Say to a visitor you do not know: Wait in my office.",
     [
      "Esperatz dins mon burèu."
     ]
    ],
    [
     "Ask a friend: What do you like?",
     [
      "De qué t'agrada ?"
     ]
    ],
    [
     "Ask a customer: What do you like?",
     [
      "De qué vos agrada ?"
     ]
    ],
    [
     "Say politely to a traveller: Your passport, please.",
     [
      "Vòstre passapòrt, se vos plai."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Al burèu",
   "lines": [
    [
     "A",
     "Bonjorn. De qué volètz ?",
     "Good morning. What would you like?"
    ],
    [
     "B",
     "Voliái demandar quicòm.",
     "I wanted to ask something."
    ],
    [
     "B",
     "Ont es lo luòc de la reünion ?",
     "Where is the venue for the meeting?"
    ],
    [
     "A",
     "Es aquí. Vòstre nom, se vos plai ?",
     "It is here. Your name, please?"
    ],
    [
     "B",
     "Mon nom es Ricardo.",
     "My name is Ricardo."
    ],
    [
     "A",
     "Esperatz dins mon burèu, se vos plai.",
     "Wait in my office, please."
    ],
    [
     "C",
     "Adieu, Maria ! As mon telefòn ?",
     "Hi, Maria! Do you have my phone?"
    ],
    [
     "A",
     "Òc. Espèra dins mon burèu.",
     "Yes. Wait in my office."
    ]
   ],
   "qs": [
    {
     "q": "What does Ricardo ask about?",
     "a": [
      "the place of the meeting",
      "where the meeting is"
     ]
    },
    {
     "q": "Who hears the informal espèra, Ricardo or the friend?",
     "a": [
      "the friend",
      "friend",
      "C"
     ]
    }
   ]
  },
  "text": {
   "title": "Dos messatges",
   "kind": "Letter",
   "paras": [
    [
     "Bonjorn, sénher Martin. Avètz un messatge novèl. Vòstre passapòrt es dins mon burèu.",
     "Good morning, Mr Martin. You have a new message. Your passport is in my office."
    ],
    [
     "Adieu, Maria ! As un messatge novèl. Ton telefòn es dins mon burèu.",
     "Hi, Maria! You have a new message. Your phone is in my office."
    ],
    [
     "Lo sénher Martin es un client. Maria es una amiga. Al sénher Martin, li disi « vos ». A Maria, li disi « tu ».",
     "Mr Martin is a customer. Maria is a friend. I say “vos” to Mr Martin. I say “tu” to Maria."
    ]
   ],
   "qs": [
    {
     "q": "What is in the office for Mr Martin?",
     "a": [
      "his passport",
      "passport"
     ]
    },
    {
     "q": "Why does the writer say tu to Maria?",
     "a": [
      "she is a friend",
      "Maria is a friend"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at a reception desk. A visitor you have never met arrives early for a meeting. Ask him to wait in your office.",
    "criteria": [
     "Uses the polite command esperatz",
     "Does not use tu, ton or te"
    ],
    "model": [
     "Esperatz dins mon burèu.",
     "Wait in my office. (polite or plural)"
    ],
    "evidence": [
     "Esperatz dins mon burèu.",
     "Wait in my office. (polite or plural)"
    ]
   },
   {
    "prompt": "You are choosing music with a close friend at home. Ask your friend what he or she likes.",
    "criteria": [
     "Uses the informal t'",
     "Keeps the question short and friendly"
    ],
    "model": [
     "De qué t'agrada ?",
     "What do you like? (informal)"
    ],
    "evidence": [
     "De qué t'agrada ?",
     "What do you like? (informal)"
    ]
   },
   {
    "prompt": "You are having dinner with your colleague's elderly mother for the first time. Ask her what she likes.",
    "criteria": [
     "Uses the polite vos",
     "Does not switch to t’ or te"
    ],
    "model": [
     "De qué vos agrada ?",
     "What do you like? (polite or plural)"
    ],
    "evidence": [
     "De qué vos agrada ?",
     "What do you like? (polite or plural)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Prenguèri lo tren: telling a story in the preterite",
  "goal": "Tell a short story about a finished day, event after event.",
  "can": [
   "Use the preterite: prenguèri, anèt, prenguèron",
   "Order events with puèi",
   "Ask Qué faguères ?"
  ],
  "words": [
   [
    "prenguèri",
    "I took",
    "v"
   ],
   [
    "anèt",
    "he or she went",
    "v"
   ],
   [
    "vegèri",
    "I saw",
    "v"
   ],
   [
    "crompèri",
    "I bought",
    "v"
   ],
   [
    "partiguèt",
    "he, she or it left",
    "v"
   ],
   [
    "escriguèri",
    "I wrote",
    "v"
   ],
   [
    "perdèrem",
    "we lost",
    "v"
   ],
   [
    "faguères",
    "you did (informal)",
    "v"
   ],
   [
    "puèi",
    "then, next",
    "adv"
   ],
   [
    "aprèp",
    "after, afterwards",
    "prep"
   ],
   [
    "camin",
    "way, path",
    "n"
   ],
   [
    "partida",
    "game, match",
    "n"
   ],
   [
    "gara",
    "station",
    "n"
   ],
   [
    "content",
    "happy, pleased",
    "adj"
   ]
  ],
  "grammar": {
   "title": "The preterite in stories",
   "summary": "Prenguèri lo mètro ièr means “I took the subway yesterday”.",
   "body": [
    "Occitan often tells finished events with one verb form, without *ai* or *soi*. Regular **-ar** verbs take **-èri** for “I” and **-èt** for “he” or “she”: *Cromp**èri** un capèl novèl ièr*, *An**èt** a la bibliotèca*.",
    "Many other verbs add **-gu-** before the ending: *Pren**guèri** lo mètro ièr*, *Lo tren parti**guèt***, *Escri**guèri** una letra*.",
    "“They” ends in **-èron** and “we” in **-èrem**: *Prengu**èron** lo mètro*, *Perd**èrem** la partida*. The informal “you” ends in **-ères**: *Perqué digu**ères** pas res ?*",
    "**Pas** still follows the verb: *Vegèri **pas** degun sul camin de l’ostal* (I met nobody on my way home). Link the events with **puèi** (then)."
   ],
   "ex": [
    [
     "Prenguèri lo mètro ièr.",
     "I took the subway yesterday."
    ],
    [
     "Crompèri un capèl novèl ièr.",
     "I bought a new hat yesterday."
    ],
    [
     "Anèt a la bibliotèca.",
     "He went to the library."
    ],
    [
     "Prenguèron lo mètro.",
     "They took the subway."
    ],
    [
     "Perdèrem la partida.",
     "We lost the game."
    ],
    [
     "Vegèri pas degun sul camin de l'ostal.",
     "I met nobody on my way home."
    ]
   ],
   "drills": [
    [
     "Say in Occitan with the preterite: I took the subway yesterday.",
     [
      "Prenguèri lo mètro ièr.",
      "Ièr prenguèri lo mètro."
     ]
    ],
    [
     "Say in Occitan with the preterite: He went to the library.",
     [
      "Anèt a la bibliotèca."
     ]
    ],
    [
     "Say in Occitan with the preterite: The train left.",
     [
      "Lo tren partiguèt.",
      "Partiguèt lo tren."
     ]
    ],
    [
     "Say in Occitan with the preterite: They took the subway.",
     [
      "Prenguèron lo mètro."
     ]
    ],
    [
     "Say in Occitan with the preterite: I wrote a letter.",
     [
      "Escriguèri una letra."
     ]
    ],
    [
     "Say in Occitan with the preterite: We lost the game.",
     [
      "Perdèrem la partida."
     ]
    ]
   ],
   "mistake": [
    "Ièr, ai prenguèri lo mètro.",
    "Prenguèri lo mètro ièr.",
    "The preterite stands alone: do not put ai before it."
   ]
  },
  "dialogue": {
   "title": "Qué faguères ?",
   "lines": [
    [
     "A",
     "Qué faguères aprèp dinnar ?",
     "What did you do after lunch?"
    ],
    [
     "B",
     "Anèri a la bibliotèca.",
     "I went to the library."
    ],
    [
     "A",
     "E puèi ?",
     "And then?"
    ],
    [
     "B",
     "Puèi prenguèri lo mètro.",
     "Then I took the subway."
    ],
    [
     "A",
     "Perqué diguères pas res ?",
     "Why didn't you say anything?"
    ],
    [
     "B",
     "Mon telefòn aviá pas mai de batariá.",
     "My phone was out of battery."
    ],
    [
     "A",
     "E vegères Maria ?",
     "And did you see Maria?"
    ],
    [
     "B",
     "Non. Vegèri pas degun sul camin de l'ostal.",
     "No. I met nobody on my way home."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go after lunch?",
     "a": [
      "to the library",
      "the library"
     ]
    },
    {
     "q": "Why did B say nothing?",
     "a": [
      "the phone was out of battery",
      "no battery"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about a day out that did not go as planned. Tell the events in order with the preterite.",
   "sub": "A good answer uses I-, we- and he/she-forms of the preterite, puèi or aprèp to order events, and the imperfect èra for one description.",
   "use": [
    "puèi",
    "gara",
    "content"
   ],
   "model": [
    "Dissabte passat, anèri a Marselha amb un amic. Prenguèri lo tren a uèch oras del matin. Mon amic arribèt tard a la gara, e lo tren partiguèt sens el ! A Marselha, esperèri mon amic pendent una ora. Puèi, arribèt amb lo tren de nòu oras. Anèrem a la plaja, mas l'aiga èra plan freja. Aprèp, manjèrem dins un pichon restaurant. Mon amic crompèt un capèl novèl, e ieu crompèri un libre en occitan. Lo ser, prenguèrem lo tren ensemble. Arribèri a l'ostal a dètz oras, fatigat mas content.",
    "Keeps the events in order in the preterite and uses èra only for the description of the water."
   ]
  }
 },
 {
  "level": "B1",
  "title": "At the gate: polite and informal requests in public places",
  "goal": "Ask people to show, wait, turn or stay out in the right register.",
  "can": [
   "Make a polite request with mercés de + infinitive",
   "Contrast podètz and viratz (polite) with pòdes and vira (informal)"
  ],
  "words": [
   [
    "bilhet",
    "ticket",
    "n"
   ],
   [
    "mercés de",
    "please (followed by an infinitive)",
    "phrase"
   ],
   [
    "mostrar",
    "to show",
    "v"
   ],
   [
    "validar",
    "to validate",
    "v"
   ],
   [
    "podètz",
    "you can (polite or plural)",
    "v"
   ],
   [
    "pòdes",
    "you can (informal)",
    "v"
   ],
   [
    "viratz",
    "turn (polite or plural)",
    "v"
   ],
   [
    "vira",
    "turn (informal)",
    "v"
   ],
   [
    "a man dreta",
    "to the right",
    "phrase"
   ],
   [
    "a man esquèrra",
    "to the left",
    "phrase"
   ],
   [
    "sens",
    "without",
    "prep"
   ],
   [
    "estadi",
    "stadium",
    "n"
   ],
   [
    "maquina",
    "machine",
    "n"
   ],
   [
    "fòra de servici",
    "out of order",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Formal mercés de, informal commands",
   "summary": "Mercés de mostrar vòstre tiquet means “Please show your ticket”.",
   "body": [
    "Staff often make a request with **mercés de** and an infinitive. It sounds polite because it gives no direct command: *Mercés de mostrar vòstre tiquet*, *Mercés de validar aqueste tiquet*.",
    "A direct command must match the person. To a stranger, use **-atz**: *Viratz a man dreta*. To a friend, use the short form: *Vira a man dreta*.",
    "To refuse, use **podètz pas** with strangers and **pòdes pas** with friends: *Podètz pas dintrar amb aquò*; *Pòdes pas dintrar dins l'estadi*.",
    "You can also soften a refusal by speaking about yourself: *Vos pòdi pas daissar dintrar sens bilhet* (I can’t let you in without a ticket). **Vos** keeps it polite."
   ],
   "ex": [
    [
     "Mercés de mostrar vòstre tiquet.",
     "Please show your ticket."
    ],
    [
     "Mercés de validar aqueste tiquet.",
     "Please validate this ticket."
    ],
    [
     "Viratz a man dreta.",
     "Turn to the right. (polite or plural)"
    ],
    [
     "Vira a man dreta.",
     "Turn to the right. (informal)"
    ],
    [
     "Podètz pas dintrar amb aquò.",
     "You can't go in with this. (polite or plural)"
    ],
    [
     "Vos pòdi pas daissar dintrar sens bilhet.",
     "I can't let you in without a ticket."
    ]
   ],
   "drills": [
    [
     "Say politely to a passenger, with mercés de: Please show your ticket.",
     [
      "Mercés de mostrar vòstre tiquet."
     ]
    ],
    [
     "Say politely to a passenger, with mercés de: Please validate this ticket.",
     [
      "Mercés de validar aqueste tiquet."
     ]
    ],
    [
     "Say to a driver you do not know: Turn to the right.",
     [
      "Viratz a man dreta."
     ]
    ],
    [
     "Say to a friend who is driving: Turn to the left.",
     [
      "Vira a man esquèrra."
     ]
    ],
    [
     "Say to a stranger at the door: You can't go in with this.",
     [
      "Podètz pas dintrar amb aquò."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A la gara",
   "lines": [
    [
     "A",
     "Bonjorn. Mercés de mostrar vòstre tiquet.",
     "Good morning. Please show your ticket."
    ],
    [
     "B",
     "Vaquí mon tiquet.",
     "Here is my ticket."
    ],
    [
     "A",
     "Mercés de validar aqueste tiquet.",
     "Please validate this ticket."
    ],
    [
     "B",
     "Aquesta maquina es fòra de servici.",
     "This machine is out of order."
    ],
    [
     "A",
     "I a una autra maquina. Viratz a man dreta.",
     "There is another machine. Turn to the right."
    ],
    [
     "B",
     "Mon amic a pas de bilhet.",
     "My friend doesn't have a ticket."
    ],
    [
     "A",
     "Pòt pas dintrar sens bilhet.",
     "He can't go in without a ticket."
    ],
    [
     "B",
     "Paul, vira a man dreta e crompa un bilhet !",
     "Paul, turn to the right and buy a ticket!"
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the first machine?",
     "a": [
      "it is out of order",
      "out of order"
     ]
    },
    {
     "q": "What must Paul do?",
     "a": [
      "buy a ticket",
      "turn right and buy a ticket"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You check tickets on a train. A passenger you do not know has not shown you a ticket yet. Ask for it.",
    "criteria": [
     "Uses mercés de with an infinitive",
     "Uses vòstre, not ton"
    ],
    "model": [
     "Mercés de mostrar vòstre tiquet.",
     "Please show your ticket."
    ],
    "evidence": [
     "Mercés de mostrar vòstre tiquet.",
     "Please show your ticket."
    ]
   },
   {
    "prompt": "A close friend is driving you home and the next turn is on the right. Give the direction.",
    "criteria": [
     "Uses the informal vira",
     "Does not use viratz"
    ],
    "model": [
     "Vira a man dreta.",
     "Turn to the right. (informal)"
    ],
    "evidence": [
     "Vira a man dreta.",
     "Turn to the right. (informal)"
    ]
   },
   {
    "prompt": "You work at the gate of a stadium. First stop a stranger who is carrying a large box; then stop your little brother, who is walking towards the same gate.",
    "criteria": [
     "Uses podètz pas with the stranger",
     "Switches to pòdes pas with the brother",
     "Does not mix the two forms with one person"
    ],
    "model": [
     "Podètz pas dintrar amb aquò. Pòdes pas dintrar dins l'estadi.",
     "You can't go in with this. (to the stranger) You can't go into the stadium. (to your brother)"
    ],
    "evidence": [
     "Podètz pas dintrar amb aquò.",
     "You can’t go in with this. (polite)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Vòli que tòrnes: wanting somebody else to act",
  "goal": "Say what you want, hope or are glad that another person does.",
  "can": [
   "Use vòli que + subjunctive: Vòli que tòrnes",
   "Use the subjunctive after feelings: Soi susprés qu’ajas apelat"
  ],
  "words": [
   [
    "tòrnes",
    "you come back (subjunctive)",
    "v"
   ],
   [
    "venga",
    "I come, he or she comes (subjunctive)",
    "v"
   ],
   [
    "fagas",
    "you do (subjunctive)",
    "v"
   ],
   [
    "lave",
    "I wash, he or she washes (subjunctive)",
    "v"
   ],
   [
    "pèrdan",
    "they lose (subjunctive)",
    "v"
   ],
   [
    "pagues",
    "you pay (subjunctive)",
    "v"
   ],
   [
    "ajude",
    "I help, he or she helps (subjunctive)",
    "v"
   ],
   [
    "siá",
    "he, she or it is (subjunctive)",
    "v"
   ],
   [
    "aja",
    "he, she or it has (subjunctive)",
    "v"
   ],
   [
    "foguèsse",
    "he, she or it were (past subjunctive)",
    "v"
   ],
   [
    "me triga",
    "I can’t wait",
    "phrase"
   ],
   [
    "susprés",
    "surprised",
    "adj"
   ],
   [
    "qualqu'un",
    "somebody",
    "pron"
   ],
   [
    "poton",
    "kiss",
    "n"
   ],
   [
    "especial",
    "special",
    "adj"
   ],
   [
    "divendres",
    "Friday",
    "n"
   ]
  ],
  "grammar": {
   "title": "Vòli que with the subjunctive",
   "summary": "Vòli que pèrdan means “I want them to lose”.",
   "body": [
    "When you want to do something yourself, use the infinitive: *Vòli anar pescar*. When you want **another person** to do it, use **que** and the subjunctive: *Vòli que pèrdan*.",
    "Verbs in **-ar** take **e** in the subjunctive: *Vòli sonque que tòrn**es***, *Vòli que lav**e** la veitura*, *Espèri que qualqu'un m'ajud**e***.",
    "Other verbs take **a**, often with a changed stem: *Diga-me quand vòls que **venga***, *Vòli que **fagas** aquò amb ieu*, *Vòli que **pèrdan***.",
    "The same form follows feelings: *Me triga que **siá** divendres*; *Soi susprés qu'**ajas** apelat*. After a past verb, use the past subjunctive: *Voliái que mon primièr poton **foguèsse** especial*."
   ],
   "ex": [
    [
     "Vòli sonque que tòrnes.",
     "I just want you back."
    ],
    [
     "Vòli que pèrdan.",
     "I want them to lose."
    ],
    [
     "Diga-me quand vòls que venga.",
     "Tell me when you want me to come."
    ],
    [
     "Vòli pas que pagues per aquò.",
     "I don't want you to pay for it."
    ],
    [
     "Me triga que siá divendres.",
     "I can't wait for Friday to come."
    ],
    [
     "Soi susprés qu'ajas apelat.",
     "I'm surprised you called."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: I want them to lose.",
     [
      "Vòli que pèrdan."
     ]
    ],
    [
     "Say to a friend: I want you to do that with me.",
     [
      "Vòli que fagas aquò amb ieu."
     ]
    ],
    [
     "Say to a friend: I don't want you to pay for it.",
     [
      "Vòli pas que pagues per aquò."
     ]
    ],
    [
     "Say in Occitan, with me triga: I can't wait for Friday to come.",
     [
      "Me triga que siá divendres."
     ]
    ],
    [
     "Say to a friend: Tell me when you want me to come.",
     [
      "Diga-me quand vòls que venga."
     ]
    ],
    [
     "Say to a friend: I'm surprised you called.",
     [
      "Soi susprés qu'ajas apelat."
     ]
    ]
   ],
   "mistake": [
    "Vòli te tornar.",
    "Vòli que tòrnes.",
    "Two different people are involved (I want, you return), so Occitan needs que and the subjunctive."
   ]
  },
  "dialogue": {
   "title": "Lo sopar de divendres",
   "lines": [
    [
     "A",
     "Vòls que venga divendres ?",
     "Do you want me to come on Friday?"
    ],
    [
     "B",
     "Òc, vòli que vengas amb Maria.",
     "Yes, I want you to come with Maria."
    ],
    [
     "A",
     "Pòdi crompar lo vin ?",
     "Can I buy the wine?"
    ],
    [
     "B",
     "Non, vòli pas que pagues lo vin.",
     "No, I don't want you to pay for the wine."
    ],
    [
     "A",
     "Cal que venga d'ora ?",
     "Do I have to come early?"
    ],
    [
     "B",
     "Non, cal que siás aquí a uèch oras.",
     "No, you have to be here at eight o'clock."
    ],
    [
     "A",
     "Me triga que siá divendres !",
     "I can't wait for Friday to come!"
    ],
    [
     "B",
     "Soi content que vengas.",
     "I'm glad you are coming."
    ]
   ],
   "qs": [
    {
     "q": "Who should come with A?",
     "a": [
      "Maria"
     ]
    },
    {
     "q": "What time should A be there?",
     "a": [
      "eight o'clock",
      "eight",
      "8"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Devi aver somiat: deductions and possibilities",
  "goal": "Draw conclusions about what must, may or could have happened.",
  "can": [
   "Use deure + infinitive and deure aver + participle",
   "Use auriam pogut for what could have happened"
  ],
  "words": [
   [
    "somiat",
    "dreamed",
    "v"
   ],
   [
    "deu",
    "must, has to (he, she, it)",
    "v"
   ],
   [
    "devi",
    "I must",
    "v"
   ],
   [
    "devon",
    "they must",
    "v"
   ],
   [
    "mancat",
    "missed",
    "v"
   ],
   [
    "mancar",
    "to miss",
    "v"
   ],
   [
    "poiriá",
    "could, might (he, she, it)",
    "v"
   ],
   [
    "auriam pogut",
    "we could have",
    "phrase"
   ],
   [
    "imagini",
    "I imagine",
    "v"
   ],
   [
    "fatigat",
    "tired",
    "adj"
   ],
   [
    "probable",
    "likely",
    "adj"
   ],
   [
    "pròva",
    "proof",
    "n"
   ],
   [
    "rumor",
    "rumour",
    "n"
   ],
   [
    "dificil",
    "difficult",
    "adj"
   ],
   [
    "batariá",
    "battery",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deductions with deure and poder",
   "summary": "Devi aver somiat means “I must have been dreaming”.",
   "body": [
    "For a conclusion about now, use **deure** and an infinitive: ***Deu** èsser el* (it must be him), *Aquò **deu** èsser dificil* (that must be hard).",
    "For a conclusion about the past, use **deure**, **aver** and a participle: ***Devi aver** somiat* (I must have been dreaming).",
    "**Poiriá** shows a weaker guess: *Aquò **poiriá** èsser un caval*. For something that was possible but did not happen, use **auriam pogut** and an infinitive: ***Auriam pogut** mancar lo bus*.",
    "**Benlèu** can stand between the auxiliary and the participle: *A **benlèu** mancat lo tren*. **Probablament** stands before **pas** here: *Foncionarà **probablament** pas*. With **imagini que** you guess how somebody feels: ***Imagini que** siás plan fatigat*."
   ],
   "ex": [
    [
     "Devi aver somiat.",
     "I must have been dreaming."
    ],
    [
     "Deu èsser el.",
     "It must be him."
    ],
    [
     "Aquò deu èsser dificil.",
     "That must be hard."
    ],
    [
     "Aquò poiriá èsser un caval.",
     "This could be a horse."
    ],
    [
     "Auriam pogut mancar lo bus.",
     "We could've missed the bus."
    ],
    [
     "A benlèu mancat lo tren.",
     "She might have missed the train."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: I must have been dreaming.",
     [
      "Devi aver somiat."
     ]
    ],
    [
     "Say in Occitan: It must be him.",
     [
      "Deu èsser el."
     ]
    ],
    [
     "Say in Occitan: That must be hard.",
     [
      "Aquò deu èsser dificil."
     ]
    ],
    [
     "Say in Occitan: We could have missed the bus.",
     [
      "Auriam pogut mancar lo bus."
     ]
    ],
    [
     "Say in Occitan, with benlèu: She might have missed the train.",
     [
      "A benlèu mancat lo tren.",
      "Benlèu a mancat lo tren."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ont es Paul ?",
   "lines": [
    [
     "A",
     "Paul es pas encara aquí.",
     "Paul is not here yet."
    ],
    [
     "B",
     "A benlèu mancat lo tren.",
     "He might have missed the train."
    ],
    [
     "A",
     "L'ai sonat, mas respond pas.",
     "I called him, but he doesn't answer."
    ],
    [
     "B",
     "Son telefòn deu pas aver de batariá.",
     "His phone must be out of battery."
    ],
    [
     "A",
     "Poiriá èsser malaut.",
     "He could be ill."
    ],
    [
     "B",
     "Non, l'ai vist aqueste matin.",
     "No, I saw him this morning."
    ],
    [
     "A",
     "Agacha ! Qual es aquel òme ?",
     "Look! Who is that man?"
    ],
    [
     "B",
     "Deu èsser el.",
     "It must be him."
    ]
   ],
   "qs": [
    {
     "q": "Why does B think Paul does not answer?",
     "a": [
      "his phone is out of battery",
      "no battery"
     ]
    },
    {
     "q": "When did B see Paul?",
     "a": [
      "this morning"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Pelatz, botatz, remenatz: explaining a procedure",
  "goal": "Explain how to make or use something, step by step.",
  "can": [
   "Give steps with -atz and d’en primièr … puèi",
   "Understand label style: Legir las instruccions",
   "Use impersonal se: Se fornirà lo material"
  ],
  "words": [
   [
    "d'en primièr",
    "first of all",
    "phrase"
   ],
   [
    "pelatz",
    "peel (polite or plural)",
    "v"
   ],
   [
    "botatz",
    "put (polite or plural)",
    "v"
   ],
   [
    "remenatz",
    "stir (polite or plural)",
    "v"
   ],
   [
    "aplicatz",
    "apply (polite or plural)",
    "v"
   ],
   [
    "passadoira",
    "strainer, colander",
    "n"
   ],
   [
    "legums",
    "vegetables",
    "n"
   ],
   [
    "pomada",
    "ointment",
    "n"
   ],
   [
    "un còp per jorn",
    "once a day",
    "phrase"
   ],
   [
    "instruccions",
    "instructions",
    "n"
   ],
   [
    "utilizacion",
    "use",
    "n"
   ],
   [
    "moderacion",
    "moderation",
    "n"
   ],
   [
    "còire",
    "to cook",
    "v"
   ],
   [
    "sopa",
    "soup",
    "n"
   ],
   [
    "pebre",
    "pepper",
    "n"
   ],
   [
    "burre",
    "butter",
    "n"
   ]
  ],
  "grammar": {
   "title": "Steps, labels and impersonal se",
   "summary": "Botatz los legums dins la passadoira means “Put the vegetables in the strainer”.",
   "body": [
    "Recipes and medical advice use the **vos** command in **-atz**: *Pel**atz** l'irange*, *Aplic**atz** aquesta pomada un còp per jorn*.",
    "Labels often use the infinitive, because they speak to nobody in particular: ***Legir** las instruccions abans utilizacion*.",
    "With **se**, the text does not say who acts: ***Se fornirà** lo material* (materials will be provided). *Lo pan **es fach** amb de farina* says what something is made from.",
    "Order the steps with **d'en primièr** (first) and **puèi** (then). To say how long something takes, you can use **pren**: *Pren mai de 40 minutas per còire un uòu d'emó*."
   ],
   "ex": [
    [
     "Pelatz l'irange.",
     "Peel the orange."
    ],
    [
     "Botatz los legums dins la passadoira.",
     "Put the vegetables in the strainer."
    ],
    [
     "Aplicatz aquesta pomada un còp per jorn.",
     "Apply this ointment once a day."
    ],
    [
     "Utilizatz lo burre amb moderacion.",
     "Use butter in moderation."
    ],
    [
     "Legir las instruccions abans utilizacion.",
     "Read instructions before use."
    ],
    [
     "Se fornirà lo material.",
     "Materials will be provided."
    ]
   ],
   "drills": [
    [
     "Give the recipe step (vos): Peel the orange.",
     [
      "Pelatz l'irange."
     ]
    ],
    [
     "Give the recipe step (vos): Put the vegetables in the strainer.",
     [
      "Botatz los legums dins la passadoira."
     ]
    ],
    [
     "Tell a patient (vos): Apply this ointment once a day.",
     [
      "Aplicatz aquesta pomada un còp per jorn."
     ]
    ],
    [
     "Write the label with an infinitive: Read instructions before use.",
     [
      "Legir las instruccions abans utilizacion."
     ]
    ],
    [
     "Say in Occitan, with se: Materials will be provided.",
     [
      "Se fornirà lo material."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Un cors de cosina",
   "lines": [
    [
     "A",
     "Uèi, fasèm una sopa de legums.",
     "Today we are making a vegetable soup."
    ],
    [
     "B",
     "Qué fasèm d'en primièr ?",
     "What do we do first?"
    ],
    [
     "A",
     "D'en primièr, lavatz los legums.",
     "First, wash the vegetables."
    ],
    [
     "B",
     "E puèi ?",
     "And then?"
    ],
    [
     "A",
     "Botatz los legums dins la passadoira.",
     "Put the vegetables in the strainer."
    ],
    [
     "B",
     "Quant de temps cal per còire la sopa ?",
     "How long does it take to cook the soup?"
    ],
    [
     "A",
     "Cal mai de 40 minutas.",
     "It takes more than 40 minutes."
    ],
    [
     "B",
     "E lo pebre ?",
     "And the pepper?"
    ],
    [
     "A",
     "A la fin. Utilizatz lo pebre amb moderacion.",
     "At the end. Use pepper in moderation."
    ]
   ],
   "qs": [
    {
     "q": "What do they wash first?",
     "a": [
      "the vegetables",
      "vegetables"
     ]
    },
    {
     "q": "When does the pepper go in?",
     "a": [
      "at the end"
     ]
    }
   ]
  },
  "text": {
   "title": "Una sopa simpla",
   "kind": "Article",
   "paras": [
    [
     "Per far aquesta sopa, vos cal de legums, d'aiga, de burre e un pauc de pebre. D'en primièr, lavatz los legums e botatz-los dins la passadoira.",
     "To make this soup you need vegetables, water, butter and a little pepper. First, wash the vegetables and put them in the strainer."
    ],
    [
     "Puèi, copatz los legums e fasètz-los còire dins l'aiga pendent 40 minutas. Remenatz la sopa de temps en temps.",
     "Then cut the vegetables and cook them in the water for 40 minutes. Stir the soup from time to time."
    ],
    [
     "A la fin, botatz lo burre e lo pebre dins la sopa, mas utilizatz lo burre amb moderacion. La sopa se manja plan cauda, amb de pan.",
     "At the end, put the butter and the pepper in the soup, but use butter in moderation. The soup is eaten very hot, with bread."
    ]
   ],
   "qs": [
    {
     "q": "How long do the vegetables cook?",
     "a": [
      "40 minutes",
      "forty minutes"
     ]
    },
    {
     "q": "What should you use in moderation?",
     "a": [
      "butter",
      "the butter"
     ]
    },
    {
     "q": "What is the soup eaten with?",
     "a": [
      "bread",
      "with bread"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words explaining to a group of adults how to prepare a simple dish. Address them as vos, put the steps in order and end with how it is served.",
   "sub": "A good answer uses vos commands throughout, d'en primièr and puèi, one reason with perque and one impersonal sentence with se.",
   "use": [
    "d'en primièr",
    "pelatz",
    "botatz"
   ],
   "model": [
    "Uèi, vos vau explicar cossí se fa una ensalada de frucha per quatre personas. Vos cal doas pomas, doas bananas, dos iranges, un pauc de sucre e lo chuc d'un citron. D'en primièr, lavatz-vos plan las mans. Puèi, lavatz las pomas e pelatz los iranges e las bananas. Aprèp, copatz tota la frucha e botatz-la dins un saladièr. Versatz lo chuc de citron sus la frucha, perque las pomas venon negras quand demòran a l'aire. Utilizatz lo sucre amb moderacion, perque la frucha es ja doça. Remenatz doçament. A la fin, botatz lo saladièr al refregidor pendent una ora. Aquesta ensalada se manja freja, aprèp lo repais. Se la frucha es plan madura, es encara melhor. Bon apetit !",
    "Keeps the vos command in every step, explains two steps with perque and closes with the impersonal se manja."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Work messages: formal request, informal text",
  "goal": "Choose the right register for an official, an employer and a friend.",
  "can": [
   "Write formally with mercé de m’indicar se …",
   "Write informally with ten-me al fial",
   "Contrast Podètz èsser mai concrèts ? with Pòdes èsser mai concrèt ?"
  ],
  "words": [
   [
    "concrèt",
    "concrete, specific",
    "adj"
   ],
   [
    "collègas",
    "colleagues",
    "n"
   ],
   [
    "nom de familha",
    "surname",
    "phrase"
   ],
   [
    "títol",
    "title",
    "n"
   ],
   [
    "documents",
    "documents",
    "n"
   ],
   [
    "oficials",
    "official (plural)",
    "adj"
   ],
   [
    "pòst",
    "position, post",
    "n"
   ],
   [
    "plan segur",
    "of course",
    "phrase"
   ],
   [
    "ocupat",
    "busy; filled, taken",
    "adj"
   ],
   [
    "ten-me al fial",
    "keep me updated (informal)",
    "phrase"
   ],
   [
    "necessari",
    "necessary",
    "adj"
   ],
   [
    "emplenar",
    "to fill in",
    "v"
   ],
   [
    "formulari",
    "form",
    "n"
   ],
   [
    "presentacion",
    "presentation",
    "n"
   ],
   [
    "mai tard",
    "later",
    "phrase"
   ],
   [
    "mandarai",
    "I will send",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal and informal messages at work",
   "summary": "Ten-me al fial se te plai is for a friend; Mercé de m’indicar se … is for an employer.",
   "body": [
    "In some workplaces people keep their distance: *los collègas se sonan per lor nom de familha o per lor títol de foncion* (coworkers call each other by their family names or by job titles). In such a place, use **vos**.",
    "A formal request avoids the direct command: ***Mercé de m'indicar se** lo pòst de charcutièr es ja ocupat* (please let me know if the butcher position is already filled).",
    "An informal message uses the short command: ***Ten-me al fial** se te plai*, ***Ten-nos al fial***, and *te* for “you”: ***Te** mandarai lo PDF de ma presentacion mai tard*.",
    "The same question exists in both registers: *Pòdes èsser mai concrèt ?* to a friend, and *Podètz èsser mai concrèts ?* to several people. To one official, say **podètz** with a singular adjective: *Podètz èsser mai concrèt ?*"
   ],
   "ex": [
    [
     "Mercé de m'indicar se lo pòst de charcutièr es ja ocupat.",
     "Please let me know if the butcher position is already filled."
    ],
    [
     "Ten-me al fial se te plai.",
     "Please keep me updated."
    ],
    [
     "Te mandarai lo PDF de ma presentacion mai tard.",
     "I'll send you a PDF of my presentation later."
    ],
    [
     "Vos cal de documents oficials.",
     "You need official documents."
    ],
    [
     "Pòdes èsser mai concrèt ?",
     "Could you be more specific? (informal)"
    ],
    [
     "Podètz èsser mai concrèts ?",
     "Could you be more specific? (to several people)"
    ]
   ],
   "drills": [
    [
     "Text a friend: Please keep me updated.",
     [
      "Ten-me al fial se te plai."
     ]
    ],
    [
     "Tell an applicant politely: You need official documents.",
     [
      "Vos cal de documents oficials."
     ]
    ],
    [
     "Ask a friend (a man): Could you be more specific?",
     [
      "Pòdes èsser mai concrèt ?"
     ]
    ],
    [
     "Ask several officials: Could you be more specific?",
     [
      "Podètz èsser mai concrèts ?"
     ]
    ],
    [
     "Text a colleague who is a friend: I'll send you a PDF of my presentation later.",
     [
      "Te mandarai lo PDF de ma presentacion mai tard."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Doas telefonadas",
   "lines": [
    [
     "A",
     "Bonjorn, sénher. Vos cal de documents oficials.",
     "Good morning, sir. You need official documents."
    ],
    [
     "B",
     "Podètz èsser mai concrèt ?",
     "Could you be more specific?"
    ],
    [
     "A",
     "Es necessari d'emplenar aqueste formulari.",
     "It is necessary to fill in this form."
    ],
    [
     "B",
     "Mercé de m'indicar se lo pòst es ja ocupat.",
     "Please let me know if the position is already filled."
    ],
    [
     "A",
     "Non, lo pòst es encara liure.",
     "No, the position is still open."
    ],
    [
     "B",
     "Paul ? Me cal de documents oficials. Me pòdes ajudar ?",
     "Paul? I need official documents. Can you help me?"
    ],
    [
     "C",
     "Plan segur. Ten-me al fial, se te plai.",
     "Of course. Keep me updated, please."
    ]
   ],
   "qs": [
    {
     "q": "What does B have to fill in?",
     "a": [
      "a form",
      "the form"
     ]
    },
    {
     "q": "Which person does B call informally?",
     "a": [
      "Paul"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are on the phone to a male official who has given you a very vague answer. Ask him to be more specific.",
    "criteria": [
     "Uses the polite podètz",
     "Does not use pòdes or te"
    ],
    "model": [
     "Podètz èsser mai concrèt ?",
     "Could you be more specific? (polite, to one man)"
    ],
    "evidence": [
     "Podètz èsser mai concrèts ?",
     "Could you be more specific? (to several people)"
    ]
   },
   {
    "prompt": "A friend is waiting for exam results. Text your friend and ask for news as it comes in.",
    "criteria": [
     "Uses the informal command ten-me",
     "Uses se te plai, not se vos plai"
    ],
    "model": [
     "Ten-me al fial se te plai.",
     "Please keep me updated."
    ],
    "evidence": [
     "Ten-me al fial se te plai.",
     "Please keep me updated."
    ]
   },
   {
    "prompt": "You saw an advertisement for a butcher position. Write one line to the owner, whom you do not know, to find out if it is still open; then text a friend who has applied too and ask to be kept informed.",
    "criteria": [
     "Uses mercé de m'indicar se with the owner",
     "Switches to ten-me with the friend",
     "Does not use a direct command with the owner"
    ],
    "model": [
     "Mercé de m'indicar se lo pòst de charcutièr es ja ocupat. Ten-me al fial se te plai.",
     "Please let me know if the butcher position is already filled. (to the owner) Please keep me updated. (to the friend)"
    ],
    "evidence": [
     "Mercé de m'indicar se lo pòst de charcutièr es ja ocupat.",
     "Please let me know if the butcher position is already filled."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Ni carn ni peis: idioms and fixed expressions",
  "goal": "Understand and use common Occitan idioms with the right tone.",
  "can": [
   "Use costar los uèlhs del cap and ni carn ni peis",
   "Recognise which idioms are colloquial"
  ],
  "words": [
   [
    "ni carn ni peis",
    "neither one thing nor the other",
    "phrase"
   ],
   [
    "los uèlhs del cap",
    "an arm and a leg (a very high price)",
    "phrase"
   ],
   [
    "cat en sac",
    "a pig in a poke",
    "phrase"
   ],
   [
    "figas d'un autre panièr",
    "another matter altogether",
    "phrase"
   ],
   [
    "las mans voidas",
    "empty-handed",
    "phrase"
   ],
   [
    "salve e segur",
    "safe and sound",
    "phrase"
   ],
   [
    "venir craba",
    "to go nuts (colloquial)",
    "phrase"
   ],
   [
    "n'ai sadol",
    "I am fed up",
    "phrase"
   ],
   [
    "sul pic",
    "right away, on the spot",
    "phrase"
   ],
   [
    "mot per mot",
    "word for word",
    "phrase"
   ],
   [
    "la santa vertat",
    "the gospel truth",
    "phrase"
   ],
   [
    "un molon de",
    "a lot of",
    "phrase"
   ],
   [
    "trenca",
    "breaks",
    "v"
   ],
   [
    "d'un còp",
    "suddenly",
    "phrase"
   ],
   [
    "paciéncia",
    "patience",
    "n"
   ]
  ],
  "grammar": {
   "title": "Idioms that keep their shape",
   "summary": "Nòstra nòva television nos costèt los uèlhs del cap means “Our new TV cost us an arm and a leg”.",
   "body": [
    "An idiom keeps its nouns, but the verb changes with person and tense. *Nòstra nòva television nos **costèt** los uèlhs del cap* says literally “cost us the eyes of the head”.",
    "Some idioms use food. ***Ni carn ni peis*** (neither meat nor fish) describes something hard to classify. *Son **figas d'un autre panièr*** (they are figs from another basket) means it is a different matter.",
    "Tone matters. *Los esquiròls me fan **venir craba*** (squirrels drive me nuts; literally “make me become a goat”) and ***N'ai sadol** d'esperar !* (I'm fed up of waiting!) are for friends, not for a formal letter.",
    "Others are neutral and fit almost anywhere: *Devèm tractar lo problèma **sul pic*** (right away), *Arribèt **salve e segur*** (safe and sound), *Soi pas vengut **las mans voidas*** (empty-handed)."
   ],
   "ex": [
    [
     "Nòstra nòva television nos costèt los uèlhs del cap.",
     "Our new TV cost us an arm and a leg."
    ],
    [
     "Son figas d'un autre panièr.",
     "That's another matter altogether."
    ],
    [
     "Es ni carn ni peis.",
     "It's neither fish nor fowl."
    ],
    [
     "Los esquiròls me fan venir craba.",
     "Squirrels drive me nuts."
    ],
    [
     "Soi pas vengut las mans voidas.",
     "I did not come empty handed."
    ],
    [
     "Devèm tractar lo problèma sul pic.",
     "We must deal with this problem right away."
    ]
   ],
   "drills": [
    [
     "Say with an idiom: It's neither fish nor fowl.",
     [
      "Es ni carn ni peis."
     ]
    ],
    [
     "Say with an idiom: That's another matter altogether.",
     [
      "Son figas d'un autre panièr."
     ]
    ],
    [
     "Say with an idiom: I did not come empty-handed.",
     [
      "Soi pas vengut las mans voidas."
     ]
    ],
    [
     "Say with an idiom: He arrived safe and sound.",
     [
      "Arribèt salve e segur."
     ]
    ],
    [
     "Say with an idiom: We must deal with this problem right away.",
     [
      "Devèm tractar lo problèma sul pic."
     ]
    ],
    [
     "Say with an idiom: I'm fed up of waiting!",
     [
      "N'ai sadol d'esperar !"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Una veitura novèla",
   "lines": [
    [
     "A",
     "Ma veitura novèla me costèt los uèlhs del cap.",
     "My new car cost me an arm and a leg."
    ],
    [
     "B",
     "E fonciona plan ?",
     "And does it work well?"
    ],
    [
     "A",
     "Non. S'arrestèt d'un còp sul camin de l'ostal.",
     "No. It suddenly stopped on the way home."
    ],
    [
     "B",
     "As crompat cat en sac !",
     "You bought a pig in a poke!"
    ],
    [
     "A",
     "Aquò me trenca lo còr.",
     "This breaks my heart."
    ],
    [
     "B",
     "Devèm tractar lo problèma sul pic.",
     "We must deal with this problem right away."
    ],
    [
     "A",
     "E mon argent ?",
     "And my money?"
    ],
    [
     "B",
     "Aquò, son figas d'un autre panièr.",
     "That is another matter altogether."
    ]
   ],
   "qs": [
    {
     "q": "What happened on the way home?",
     "a": [
      "the car stopped",
      "the car suddenly stopped"
     ]
    },
    {
     "q": "Which idiom tells you that A bought without checking?",
     "a": [
      "cat en sac",
      "a pig in a poke",
      "as crompat cat en sac"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Un tèrç, la majoritat, aperaquí: describing data",
  "goal": "Describe proportions, estimates and trends precisely.",
  "can": [
   "Report shares with per cent, un tèrç and la majoritat",
   "Report a trend with creis and s’es multiplicada per",
   "Give a range with van de … a …"
  ],
  "words": [
   [
    "un tèrç",
    "a third",
    "phrase"
   ],
   [
    "la majoritat",
    "the majority",
    "phrase"
   ],
   [
    "la màger part",
    "most, the greater part",
    "phrase"
   ],
   [
    "per cent",
    "per cent",
    "phrase"
   ],
   [
    "estimacions",
    "estimates",
    "n"
   ],
   [
    "s'estima",
    "it is estimated",
    "phrase"
   ],
   [
    "aperaquí",
    "approximately",
    "adv"
   ],
   [
    "a l'entorn de",
    "around",
    "phrase"
   ],
   [
    "almens",
    "at least",
    "adv"
   ],
   [
    "milions",
    "millions",
    "n"
   ],
   [
    "nombre",
    "number",
    "n"
   ],
   [
    "creis",
    "grows, is rising",
    "v"
   ],
   [
    "multiplicada",
    "multiplied (feminine)",
    "v"
   ],
   [
    "locutors",
    "speakers",
    "n"
   ],
   [
    "compausada",
    "made up (feminine)",
    "adj"
   ],
   [
    "sondatge",
    "survey, poll",
    "n"
   ]
  ],
  "grammar": {
   "title": "Proportions, estimates and trends",
   "summary": "La bièrra es compausada de 90% d’aiga means “Beer consists of 90% water”.",
   "body": [
    "State what something is made of with **compausat de**: *La bièrra es **compausada de** 90% d'aiga*. The participle agrees with the subject (*la bièrra* … *compausada*).",
    "Watch the verb. After **un tèrç** it is singular in this example: ***Un tèrç** de las selvas pluvialas del mond **se tròba** en Brasil*. After **la majoritat de** with a plural noun it is plural here: ***La majoritat** de las personas **son** drechièras*.",
    "For a range, use **van de … a …**: *Las estimacions **van de** 340 milions **a** 500 milions de locutors*. To show that a figure is not exact, use **aperaquí** or **a l’entorn de**.",
    "For a trend, use **creis**: *Lo nombre de cases de cacarucha **creis** aquestas darrièras annadas*. For a factor, use **multiplicar per**: *la talha economica de China **s'es multiplicada per** 90*."
   ],
   "ex": [
    [
     "La bièrra es compausada de 90% d'aiga.",
     "Beer consists of 90% water."
    ],
    [
     "Un tèrç de las selvas pluvialas del mond se tròba en Brasil.",
     "A third of the world's rainforests are found in Brazil."
    ],
    [
     "La majoritat de las personas son drechièras.",
     "Most people are right-handed."
    ],
    [
     "Lo nombre de cases de cacarucha creis aquestas darrièras annadas.",
     "The number of cases of whooping cough is on the rise in the last years."
    ],
    [
     "Dempuèi aquel moment, la talha economica de China s'es multiplicada per 90.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Las estimacions van de 340 milions a 500 milions de locutors, e fins a 800 milions de personas pòdon comprendre la lenga.",
     "Estimates range from 340 million to 500 million speakers, and as many as 800 million people can understand the language."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: Beer consists of 90% water.",
     [
      "La bièrra es compausada de 90% d'aiga."
     ]
    ],
    [
     "Say in Occitan, with la majoritat: Most people are right-handed.",
     [
      "La majoritat de las personas son drechièras."
     ]
    ],
    [
     "Say in Occitan: a third of the people",
     [
      "un tèrç de las personas"
     ]
    ],
    [
     "Say in Occitan: a third of the world's rainforests",
     [
      "un tèrç de las selvas pluvialas del mond"
     ]
    ],
    [
     "Say in Occitan, with creis: The number of speakers is rising.",
     [
      "Lo nombre de locutors creis."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Lo sondatge",
   "lines": [
    [
     "A",
     "Quantas personas an respondut al sondatge ?",
     "How many people answered the survey?"
    ],
    [
     "B",
     "Aperaquí cent personas.",
     "Approximately a hundred people."
    ],
    [
     "A",
     "E quantas parlan occitan ?",
     "And how many speak Occitan?"
    ],
    [
     "B",
     "Un tèrç, mas la majoritat lo compren.",
     "A third, but the majority understands it."
    ],
    [
     "A",
     "Lo nombre d'estudiants creis ?",
     "Is the number of students rising?"
    ],
    [
     "B",
     "Òc, creis aquestas darrièras annadas.",
     "Yes, it has been rising in recent years."
    ],
    [
     "A",
     "As una chifra oficiala ?",
     "Do you have an official figure?"
    ],
    [
     "B",
     "Non, es sonque una estimacion.",
     "No, it is only an estimate."
    ]
   ],
   "qs": [
    {
     "q": "What share of the people in the survey speak Occitan?",
     "a": [
      "a third",
      "one third"
     ]
    },
    {
     "q": "Is the figure official?",
     "a": [
      "no",
      "no, it is an estimate"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Pas que, quitament, levat: nuance and understatement",
  "goal": "Limit, intensify or play down a statement with small words.",
  "can": [
   "Limit a statement with pas que: Vòli pas que la vertat",
   "Intensify with amai and quitament",
   "Make an exception with levat"
  ],
  "words": [
   [
    "pas que",
    "only, nothing but",
    "phrase"
   ],
   [
    "quitament",
    "even",
    "adv"
   ],
   [
    "amai",
    "even; in addition to",
    "adv"
   ],
   [
    "e mai se",
    "even if, although",
    "phrase"
   ],
   [
    "levat",
    "except",
    "prep"
   ],
   [
    "degun",
    "nobody",
    "pron"
   ],
   [
    "enlòc mai",
    "anywhere else",
    "phrase"
   ],
   [
    "simplament",
    "simply, just",
    "adv"
   ],
   [
    "vertadièrament",
    "really, truly",
    "adv"
   ],
   [
    "gaire",
    "hardly, not much (with pas)",
    "adv"
   ],
   [
    "miratges",
    "mirages",
    "n"
   ],
   [
    "supersticion",
    "superstition",
    "n"
   ],
   [
    "vertat",
    "truth",
    "n"
   ],
   [
    "fadas",
    "fairies",
    "n"
   ],
   [
    "contes",
    "tales",
    "n"
   ],
   [
    "enquèsta",
    "investigation, inquiry",
    "n"
   ]
  ],
  "grammar": {
   "title": "Only, even and except",
   "summary": "Aquò es pas que de supersticion means “That’s just superstition”.",
   "body": [
    "**Pas que** means “only” and stands after the verb, before the thing you limit: *Vòli **pas que** la vertat*. It plays a thing down: *L'infèrn e lo cèl son **pas que** de miratges*.",
    "**Amai** puts an unexpected thing first: ***Amai** lo chocolat conten de vitaminas* (even chocolate contains vitamins). **Quitament** strengthens a negative: *L'enquèsta a pas progressat **quitament** un pas* (not even one step).",
    "**Levat** makes an exception: *Tot lo monde venguèt **levat** tu* (everyone came except you).",
    "For understatement, **pas gaire** says less than you mean: *Mon anglés es **pas gaire** bon* is gentler than saying that it is bad. **E mai se** concedes a whole clause: ***E mai se** son estat fisic pòt cambiar, son estat quimic demòra lo meteis*."
   ],
   "ex": [
    [
     "L'infèrn e lo cèl son pas que de miratges.",
     "Heaven and hell are only mirages."
    ],
    [
     "Aquò es pas que de supersticion.",
     "That's just superstition."
    ],
    [
     "Amai lo chocolat conten de vitaminas.",
     "Even chocolate contains vitamins."
    ],
    [
     "L'enquèsta a pas progressat quitament un pas.",
     "The investigation hasn't progressed even one step."
    ],
    [
     "Tot lo monde venguèt levat tu.",
     "Everyone came except you."
    ],
    [
     "Mon anglés es pas gaire bon.",
     "My English is not very good."
    ]
   ],
   "drills": [
    [
     "Say in Occitan, with pas que: I just want the truth.",
     [
      "Vòli pas que la vertat."
     ]
    ],
    [
     "Say in Occitan, with pas que: That's just superstition.",
     [
      "Aquò es pas que de supersticion."
     ]
    ],
    [
     "Say in Occitan, with amai: Even chocolate contains vitamins.",
     [
      "Amai lo chocolat conten de vitaminas."
     ]
    ],
    [
     "Say to a friend, with levat: Everyone came except you.",
     [
      "Tot lo monde venguèt levat tu."
     ]
    ],
    [
     "Say in Occitan, with gaire: My English is not very good.",
     [
      "Mon anglés es pas gaire bon."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Las fadas",
   "lines": [
    [
     "A",
     "Cresi pas a las fadas.",
     "I don't believe in fairies."
    ],
    [
     "A",
     "Aquò es pas que de supersticion.",
     "That's just superstition."
    ],
    [
     "B",
     "Pasmens, ma grand-maire i cresiá.",
     "However, my grandmother believed in them."
    ],
    [
     "A",
     "Vòli pas que la vertat.",
     "I just want the truth."
    ],
    [
     "B",
     "Degun la sap pas, levat las fadas !",
     "Nobody knows it, except the fairies!"
    ],
    [
     "A",
     "Alara, son pas que de contes.",
     "So they are only tales."
    ],
    [
     "B",
     "E mai se son pas que de contes, m'agradan.",
     "Even if they are only tales, I like them."
    ],
    [
     "A",
     "M'agradan los contes de fadas.",
     "I like fairy tales."
    ]
   ],
   "qs": [
    {
     "q": "What does A call the belief in fairies?",
     "a": [
      "superstition",
      "just superstition"
     ]
    },
    {
     "q": "Do both of them like fairy tales?",
     "a": [
      "yes"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal letters: complaints, thanks and conditions",
  "goal": "Write a polite but firm formal letter about a lease, a booking or an insurance policy.",
  "can": [
   "Thank formally with mercejar per aver + participle",
   "State a requirement with es necessari de + infinitive",
   "Soften a request with se possible, m’agradariá de …"
  ],
  "words": [
   [
    "mercejar",
    "to thank",
    "v"
   ],
   [
    "avís",
    "notice",
    "n"
   ],
   [
    "anticipat",
    "early, in advance",
    "adj"
   ],
   [
    "paginas",
    "pages",
    "n"
   ],
   [
    "candidatura",
    "application",
    "n"
   ],
   [
    "polissa",
    "(insurance) policy",
    "n"
   ],
   [
    "assegurador",
    "insurer",
    "n"
   ],
   [
    "exemplars",
    "copies",
    "n"
   ],
   [
    "detalhs",
    "details",
    "n"
   ],
   [
    "reservar",
    "to book",
    "v"
   ],
   [
    "dirèctament",
    "directly",
    "adv"
   ],
   [
    "malastrosament",
    "unfortunately",
    "adv"
   ],
   [
    "balh",
    "lease",
    "n"
   ],
   [
    "loguièr",
    "rent",
    "n"
   ],
   [
    "renovar",
    "to renew",
    "v"
   ],
   [
    "expirar",
    "to expire",
    "v"
   ],
   [
    "se possible",
    "if possible",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Requirements, thanks and polite wishes in letters",
   "summary": "Los vòli mercejar per aver donat un avís anticipat means “I want to thank them for giving early notice”.",
   "body": [
    "Thank somebody for something already done with **mercejar per aver** and a participle: *Los vòli **mercejar per aver donat** un avís anticipat*.",
    "State a rule without giving an order: ***Es necessari d'emplenar** totas las paginas del formulari de candidatura*. **Vos cal** is also polite, but more direct: *Dins totes los cases, **vos cal** reservar per telefòn dirèctament amb la companhiá aeriana*.",
    "Soften your own wish with **se possible** and the conditional: ***Se possible, m'agradariá** de lo veire*. A plain *vòli* would sound like a demand.",
    "**Èsser per** and an infinitive says that something is about to happen: *Lo balh **es per expirar*** (the lease is due to expire). Put bad news behind **malastrosament**: *Malastrosament, o sabi pas*."
   ],
   "ex": [
    [
     "Los vòli mercejar per aver donat un avís anticipat.",
     "I want to thank them for giving early notice."
    ],
    [
     "Es necessari d'emplenar totas las paginas del formulari de candidatura.",
     "It is necessary to complete all pages of the application form."
    ],
    [
     "Dins totes los cases, vos cal reservar per telefòn dirèctament amb la companhiá aeriana.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Vos cal far e emportar d'exemplars de vòstra polissa e los detalhs de contacte de vòstre assegurador amb vos.",
     "Make and carry copies of your policy and your insurer's contact details with you."
    ],
    [
     "Se possible, m'agradariá de lo veire.",
     "If possible, I'd like to see him."
    ],
    [
     "Lo balh es per expirar.",
     "The lease is due to expire."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: The lease is due to expire.",
     [
      "Lo balh es per expirar."
     ]
    ],
    [
     "Say in Occitan: If possible, I'd like to see him.",
     [
      "Se possible, m'agradariá de lo veire."
     ]
    ],
    [
     "Write formally: I want to thank them for giving early notice.",
     [
      "Los vòli mercejar per aver donat un avís anticipat."
     ]
    ],
    [
     "Write formally, with es necessari: It is necessary to complete all pages of the application form.",
     [
      "Es necessari d'emplenar totas las paginas del formulari de candidatura."
     ]
    ],
    [
     "Write to a customer: Don't hesitate to complain.",
     [
      "Esitetz pas de vos plànher.",
      "Trantalhetz pas de vos plànher."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "La polissa",
   "lines": [
    [
     "A",
     "Bonjorn. Vos telefoni a prepaus de ma polissa.",
     "Good morning. I am calling you about my policy."
    ],
    [
     "B",
     "Avètz los detalhs de contacte de vòstre assegurador ?",
     "Do you have your insurer's contact details?"
    ],
    [
     "A",
     "Òc, e ai tanben dos exemplars de ma polissa.",
     "Yes, and I also have two copies of my policy."
    ],
    [
     "B",
     "Es necessari d'emplenar totas las paginas del formulari.",
     "It is necessary to complete all pages of the form."
    ],
    [
     "A",
     "Malastrosament, ai perdut una pagina.",
     "Unfortunately, I have lost a page."
    ],
    [
     "B",
     "Vos mandarai un formulari novèl.",
     "I will send you a new form."
    ],
    [
     "A",
     "Vos vòli mercejar per aver ajudat ma familha.",
     "I want to thank you for having helped my family."
    ],
    [
     "B",
     "Esitetz pas de telefonar.",
     "Don't hesitate to call."
    ]
   ],
   "qs": [
    {
     "q": "What has A lost?",
     "a": [
      "a page",
      "a page of the form"
     ]
    },
    {
     "q": "What will B send?",
     "a": [
      "a new form"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal letter of 120–150 words to the owner of your apartment. Your lease is about to expire. Say that you would like to renew it, describe two problems that have not been solved, and ask for a solution by a certain day.",
   "sub": "A good answer keeps vos throughout, opens with the reason for writing, stays polite but firm, uses malastrosament or se possible, and closes with thanks.",
   "use": [
    "balh",
    "malastrosament",
    "mercejar"
   ],
   "model": [
    "Sénher, vos escrivi a prepaus del balh de mon apartament, qu'es per expirar a la fin del mes. M'agradariá de lo renovar, mas d'en primièr vos vòli parlar de dos problèmas. D'un costat, lo caufatge fonciona pas dempuèi tres setmanas, e fa plan freg dins las cambras. De l'autre costat, la fenèstra de la cosina es copada, e l'aiga dintra quand plòu. Vos ai ja sonat dos còps, mas malastrosament degun es pas vengut. Ai totjorn pagat lo loguièr, e pensi pas que los problèmas sián ma fauta. Vos demandi de mandar qualqu'un abans dissabte. Se possible, m'agradariá tanben de vos veire per signar lo balh novèl. Soi a l'ostal cada ser aprèp sièis oras. Vos vòli mercejar per aver legit aquesta letra, e espèri vòstra responsa.",
    "Opens with the subject, presents the two problems in parallel, sets a clear date and closes with formal thanks."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Auriái degut te dire abans: moving between times in a story",
  "goal": "Move backwards and forwards in time inside one narrative.",
  "can": [
   "Use aviá + participle for what had happened before",
   "Use èra a + infinitive for what was going on",
   "Use S’aviái parlat …, seriá estat … for what did not happen"
  ],
  "words": [
   [
    "un còp èra",
    "once upon a time",
    "phrase"
   ],
   [
    "rei",
    "king",
    "n"
   ],
   [
    "filhas",
    "daughters",
    "n"
   ],
   [
    "auratjosa",
    "stormy (feminine)",
    "adj"
   ],
   [
    "escura",
    "dark (feminine)",
    "adj"
   ],
   [
    "coma de costuma",
    "as usual",
    "phrase"
   ],
   [
    "veni de",
    "I have just (done something)",
    "phrase"
   ],
   [
    "corrent",
    "(electric) current, power",
    "n"
   ],
   [
    "copat",
    "cut; broken",
    "adj"
   ],
   [
    "la velha",
    "the day before",
    "phrase"
   ],
   [
    "mai lèu",
    "sooner",
    "phrase"
   ],
   [
    "resultat",
    "result",
    "n"
   ],
   [
    "diferent",
    "different",
    "adj"
   ],
   [
    "periòde",
    "period",
    "n"
   ],
   [
    "fanal",
    "lantern",
    "n"
   ],
   [
    "conegut",
    "known, experienced",
    "v"
   ]
  ],
  "grammar": {
   "title": "Background, earlier events and what might have been",
   "summary": "S’aviái parlat mai lèu, lo resultat seriá estat diferent? means “If I’d spoken up sooner, would the result have been different?”",
   "body": [
    "For an action in progress, use **èra a** and an infinitive: ***Èra a legir** un libre, coma de costuma* (he was reading a book, as usual). For a setting, use the imperfect: ***Èra** una nuèch escura e auratjosa*. A tale opens with **un còp èra**: ***Un còp èra** un rei qu'aviá tres filhas*.",
    "To step back to an earlier event, use **aviá** or **èra** and a participle: *Anglatèrra **aviá conegut** un long periòde de patz*; *Lo corrent **èra estat copat*** (the power had been cut).",
    "For something that happened a moment ago, use **venir de** and an infinitive: ***Veni d’anonciar** la bona novèla a tot lo monde* (I just told everybody the good news).",
    "To look back with regret, use **auriái degut** and an infinitive: ***Auriái degut** te dire abans*. To imagine another past, use **s'aviái** … **seriá estat**: ***S'aviái parlat** mai lèu, lo resultat **seriá estat** diferent?*"
   ],
   "ex": [
    [
     "Èra a legir un libre, coma de costuma.",
     "He was reading a book, as usual."
    ],
    [
     "Èra una nuèch escura e auratjosa.",
     "It was a dark and stormy night."
    ],
    [
     "Lo corrent èra estat copat.",
     "The power had been cut."
    ],
    [
     "Veni d'anonciar la bona novèla a tot lo monde.",
     "I just told everybody the good news."
    ],
    [
     "Auriái degut te dire abans.",
     "I should've told you before."
    ],
    [
     "S'aviái parlat mai lèu, lo resultat seriá estat diferent?",
     "If I'd spoken up sooner, would the result have been different?"
    ]
   ],
   "drills": [
    [
     "Say in Occitan: He was reading a book, as usual.",
     [
      "Èra a legir un libre, coma de costuma."
     ]
    ],
    [
     "Say in Occitan: It was a dark and stormy night.",
     [
      "Èra una nuèch escura e auratjosa.",
      "Èra una nuèch escura e tempestosa."
     ]
    ],
    [
     "Say in Occitan: The power had been cut.",
     [
      "Lo corrent èra estat copat."
     ]
    ],
    [
     "Say to a friend: I should have told you before.",
     [
      "Auriái degut te dire abans."
     ]
    ],
    [
     "Say in Occitan, with venir de: I just told everybody the good news.",
     [
      "Veni d'anonciar la bona novèla a tot lo monde."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "La nuèch passada",
   "lines": [
    [
     "A",
     "Qué fasiás quand lo corrent foguèt copat ?",
     "What were you doing when the power was cut?"
    ],
    [
     "B",
     "Èri a legir un libre, coma de costuma.",
     "I was reading a book, as usual."
    ],
    [
     "A",
     "E Paul ?",
     "And Paul?"
    ],
    [
     "B",
     "Veniá d'arribar a l'ostal. Aviá ja manjat.",
     "He had just arrived home. He had already eaten."
    ],
    [
     "A",
     "Auriái degut te dire de crompar un fanal.",
     "I should have told you to buy a lantern."
    ],
    [
     "B",
     "As rason.",
     "You are right."
    ],
    [
     "A",
     "S'aviái parlat mai lèu, lo resultat seriá estat diferent?",
     "If I'd spoken up sooner, would the result have been different?"
    ],
    [
     "B",
     "Qual sap !",
     "Who knows?"
    ]
   ],
   "qs": [
    {
     "q": "What was B doing when the power was cut?",
     "a": [
      "reading a book",
      "reading"
     ]
    },
    {
     "q": "What should B have bought?",
     "a": [
      "a lantern",
      "lantern"
     ]
    }
   ]
  },
  "text": {
   "title": "Una nuèch auratjosa",
   "kind": "Story",
   "paras": [
    [
     "Èra una nuèch escura e auratjosa. Lo vent bufava. Maria èra a legir un libre, coma de costuma.",
     "It was a dark and stormy night. The wind was blowing. Maria was reading a book, as usual."
    ],
    [
     "D'un còp, vegèt pas res : lo corrent èra estat copat. Son paire li aviá dich la velha : « Se i a un problèma, sona los vesins. » Mas los vesins èran partits lo matin.",
     "Suddenly she saw nothing: the power had been cut. Her father had told her the day before: “If there is a problem, call the neighbours.” But the neighbours had left in the morning."
    ],
    [
     "Maria prenguèt un fanal e dobriguèt la pòrta. I aviá un òme defòra. Èra son paire, que veniá d'arribar. « Auriái degut te dire abans que veniái », diguèt.",
     "Maria took a lantern and opened the door. There was a man outside. It was her father, who had just arrived. “I should have told you before that I was coming,” he said."
    ]
   ],
   "qs": [
    {
     "q": "Why could Maria not call the neighbours?",
     "a": [
      "they had left",
      "they had left in the morning"
     ]
    },
    {
     "q": "Who was outside the door?",
     "a": [
      "her father",
      "Maria's father"
     ]
    },
    {
     "q": "What does her father regret?",
     "a": [
      "not telling her he was coming",
      "not telling her before"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Se sona, significa, consistís: defining and classifying",
  "goal": "Define a term, name a thing and explain what it is made of in an academic style.",
  "can": [
   "Name things with se sona",
   "Explain with çò que significa and es a dire",
   "Define an activity with consistís a + infinitive"
  ],
  "words": [
   [
    "significa",
    "means",
    "v"
   ],
   [
    "significacion",
    "meaning",
    "n"
   ],
   [
    "se sona",
    "is called",
    "phrase"
   ],
   [
    "consistís",
    "consists",
    "v"
   ],
   [
    "es a dire",
    "that is to say",
    "phrase"
   ],
   [
    "tèrmes",
    "terms",
    "n"
   ],
   [
    "glossari",
    "glossary",
    "n"
   ],
   [
    "bilingüe",
    "bilingual",
    "adj"
   ],
   [
    "susfàcia",
    "surface",
    "n"
   ],
   [
    "jaç",
    "layer",
    "n"
   ],
   [
    "ròcs",
    "rocks",
    "n"
   ],
   [
    "posca",
    "dust",
    "n"
   ],
   [
    "l'apetís",
    "appetite",
    "n"
   ],
   [
    "desir",
    "desire",
    "n"
   ],
   [
    "liquid",
    "liquid",
    "n"
   ],
   [
    "activitat",
    "activity",
    "n"
   ]
  ],
  "grammar": {
   "title": "Definitions and classification",
   "summary": "L'apetís es lo desir de manjar means “Appetite is the desire to eat”.",
   "body": [
    "The simplest definition is **X es Y**, with a noun that names the class: *L'apetís **es lo desir** de manjar*; *L'aiga **es un liquid** incolòr*.",
    "To give a name, use **se sona**: *Lo jaç exterior de la Luna **se sona** la crosta* (the outer layer of the Moon is called the crust).",
    "To define an activity, use **que consistís a** and an infinitive: *La caminada es una activitat exteriora **que consistís a** caminar dins d’environas naturalas*.",
    "Add an explanation with **çò que significa** (*se sona la fotosfèra, **çò que significa** “bola de lutz”*) or with **es a dire** (*que los umans exalan, **es a dire** expiran*). To say what a thing is made of, use **fach de**: *La susfàcia de la Luna es **facha de** ròcs e de posca*."
   ],
   "ex": [
    [
     "L'apetís es lo desir de manjar.",
     "Appetite is the desire to eat."
    ],
    [
     "L'aiga es un liquid incolòr.",
     "Water is a colourless liquid."
    ],
    [
     "La susfàcia de la Luna es facha de ròcs e de posca. Lo jaç exterior de la Luna se sona la crosta.",
     "The surface of the Moon is made of rocks and dust. The outer layer of the Moon is called the crust."
    ],
    [
     "La part exteriora que vesèm quand agacham lo Solelh se sona la fotosfèra, çò que significa \"bola de lutz\".",
     "The outer-part we see when we look at the Sun is called the photosphere, which means \"ball of light\"."
    ],
    [
     "La caminada es una activitat exteriora que consistís a caminar dins d'environas naturalas, sovent sus de pistas per caminar.",
     "Hiking is an outdoor activity which consists of walking in natural environments, often on hiking trails."
    ],
    [
     "Aqueste glossari bilingüe conten de milièrs de tèrmes.",
     "This bilingual glossary contains thousands of terms."
    ]
   ],
   "drills": [
    [
     "Say in Occitan: Appetite is the desire to eat.",
     [
      "L'apetís es lo desir de manjar."
     ]
    ],
    [
     "Say in Occitan: Water is a colourless liquid.",
     [
      "L'aiga es un liquid incolòr."
     ]
    ],
    [
     "Say in Occitan, with se sona: The outer layer of the Moon is called the crust.",
     [
      "Lo jaç exterior de la Luna se sona la crosta."
     ]
    ],
    [
     "Say in Occitan: Here's the meaning of the sentence.",
     [
      "Vaquí la significacion de la frasa."
     ]
    ],
    [
     "Say in Occitan: This bilingual glossary contains thousands of terms.",
     [
      "Aqueste glossari bilingüe conten de milièrs de tèrmes."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Lo glossari",
   "lines": [
    [
     "A",
     "Qué significa lo mot « apetís » ?",
     "What does the word “apetís” mean?"
    ],
    [
     "B",
     "L'apetís es lo desir de manjar.",
     "Appetite is the desire to eat."
    ],
    [
     "A",
     "E cossí se sona lo jaç exterior de la Luna ?",
     "And what is the outer layer of the Moon called?"
    ],
    [
     "B",
     "Se sona la crosta.",
     "It is called the crust."
    ],
    [
     "A",
     "De qué es facha la susfàcia ?",
     "What is the surface made of?"
    ],
    [
     "B",
     "Es facha de ròcs e de posca.",
     "It is made of rocks and dust."
    ],
    [
     "A",
     "Aquestes tèrmes son dins lo glossari ?",
     "Are these terms in the glossary?"
    ],
    [
     "B",
     "Òc. Aqueste glossari bilingüe conten de milièrs de tèrmes.",
     "Yes. This bilingual glossary contains thousands of terms."
    ]
   ],
   "qs": [
    {
     "q": "What is the Moon's surface made of?",
     "a": [
      "rocks and dust"
     ]
    },
    {
     "q": "In how many languages is the glossary?",
     "a": [
      "two",
      "it is bilingual"
     ]
    }
   ]
  }
 }
]);
