import { advBlock } from './_adv.js';

// Catalan B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CA_4 = advBlock('ca', 55, [
 {
  "level": "A1",
  "title": "Vull, necessito, voldria: wants and needs",
  "goal": "Say what you want, need, would like and prefer, and refuse politely.",
  "can": [
   "I can say what I want with vull + a noun or an infinitive: Vull aprendre l'esperanto.",
   "I can say what I need with necessito and ask softly with voldria.",
   "I can state a preference with prefereixo … al … and refuse with no vull."
  ],
  "words": [
   [
    "vull",
    "I want",
    "v"
   ],
   [
    "necessito",
    "I need",
    "v"
   ],
   [
    "prefereixo",
    "I prefer",
    "v"
   ],
   [
    "peix",
    "fish",
    "n"
   ],
   [
    "got",
    "glass (for drinking)",
    "n"
   ],
   [
    "cervesa",
    "beer",
    "n"
   ],
   [
    "llogar",
    "to rent",
    "v"
   ],
   [
    "diccionari",
    "dictionary",
    "n"
   ],
   [
    "préssec",
    "peach",
    "n"
   ],
   [
    "poma",
    "apple",
    "n"
   ],
   [
    "vi",
    "wine",
    "n"
   ]
  ],
  "grammar": {
   "title": "Wanting, needing and preferring",
   "summary": "Use **vull** + a noun or an infinitive to say what you want: Vull aprendre l'esperanto (I want to learn Esperanto).",
   "body": [
    "**Vull** means 'I want'. It can take a noun directly, as in **Vull peix.** (I want fish.), or an infinitive, as in **Vull aprendre l'esperanto.** (I want to learn Esperanto.) No extra word is needed between **vull** and the infinitive.",
    "**Necessito** means 'I need' and works the same way: **Necessito ajuda.** (I need help.) and **Necessito un got d'aigua.** (I need a glass of water.)",
    "**Voldria** is the softer 'I'd like', the form to use when you ask for something: **Voldria llogar un cotxe.** (I'd like to rent a car.)",
    "To say what you prefer, use **prefereixo** with the thing you like better, then **al** before the other one: **Prefereixo el cafè al te.** (I prefer coffee to tea.)",
    "Put **no** before the verb to refuse: **No vull sucre.** (I don't want sugar.) To offer something, use **vols** and a rising voice; Catalan yes/no questions are marked by intonation only: **Vols beure vi?** (Do you want to drink wine?)"
   ],
   "ex": [
    [
     "Vull aprendre l'esperanto.",
     "I want to learn Esperanto."
    ],
    [
     "Necessito ajuda.",
     "I need help."
    ],
    [
     "Voldria llogar un cotxe.",
     "I'd like to rent a car."
    ],
    [
     "Prefereixo el cafè al te.",
     "I prefer coffee to tea."
    ],
    [
     "No vull sucre.",
     "I don't want sugar."
    ],
    [
     "Vols beure vi?",
     "Do you want to drink wine?"
    ]
   ],
   "drills": [
    [
     "Say in Catalan: I need help.",
     [
      "Necessito ajuda."
     ]
    ],
    [
     "Say in Catalan: I want fish.",
     [
      "Vull peix."
     ]
    ],
    [
     "Say in Catalan: I'd like to rent a car.",
     [
      "Voldria llogar un cotxe."
     ]
    ],
    [
     "Say in Catalan: I prefer coffee to tea.",
     [
      "Prefereixo el cafè al te."
     ]
    ],
    [
     "Say in Catalan: I don't want sugar.",
     [
      "No vull sucre."
     ]
    ],
    [
     "Offer a friend a drink in Catalan: Do you want a beer?",
     [
      "Vols una cervesa?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Al bar",
   "lines": [
    [
     "A",
     "Vols una cervesa?",
     "Do you want a beer?"
    ],
    [
     "B",
     "No, gràcies. Necessito un got d'aigua.",
     "No, thanks. I need a glass of water."
    ],
    [
     "A",
     "Vols poma o préssec?",
     "Do you want apple or peach?"
    ],
    [
     "B",
     "Prefereixo el préssec.",
     "I prefer the peach."
    ],
    [
     "A",
     "Vull peix. I tu?",
     "I want fish. And you?"
    ],
    [
     "B",
     "No vull menjar. Voldria dormir una mica.",
     "I don't want to eat. I'd like to get some sleep."
    ]
   ],
   "qs": [
    {
     "q": "What does B need?",
     "a": [
      "a glass of water",
      "water"
     ]
    },
    {
     "q": "Which fruit does B prefer?",
     "a": [
      "the peach",
      "peach"
     ]
    },
    {
     "q": "What would B like to do?",
     "a": [
      "sleep",
      "get some sleep"
     ]
    }
   ]
  },
  "text": {
   "title": "Hola a tots",
   "kind": "Letter",
   "paras": [
    [
     "Hola a tots. El meu nom és Ricardo. Vull aprendre l'esperanto.",
     "Hi, everybody. My name is Ricardo. I want to learn Esperanto."
    ],
    [
     "Vull un bon diccionari. Necessito ajuda.",
     "I want a good dictionary. I need help."
    ],
    [
     "Prefereixo el cafè al te. Avui no tinc temps lliure. Fins demà.",
     "I prefer coffee to tea. Today, I have no free time. See you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What does Ricardo want to learn?",
     "a": [
      "Esperanto"
     ]
    },
    {
     "q": "What does he want to have?",
     "a": [
      "a good dictionary",
      "a dictionary"
     ]
    },
    {
     "q": "What does he prefer to tea?",
     "a": [
      "coffee"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to your new language class: introduce yourself, say what you want to learn, what you need and what you prefer to drink.",
   "sub": "A greeting, your name, one sentence with vull + infinitive, one with necessito, one with prefereixo … al …, and one thing you do not want.",
   "use": [
    "vull",
    "necessito",
    "prefereixo"
   ],
   "model": [
    "Hola a tots. El meu nom és Ricardo. Vull aprendre l'esperanto i vull un bon diccionari. Necessito ajuda. Prefereixo el cafè al te. No vull treballar avui.",
    "Each sentence does one job: name, want, need, preference and a refusal with no before the verb."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Anem a la platja? Invitations and arrangements",
  "goal": "Invite someone, accept or decline an invitation and fix when to meet.",
  "can": [
   "I can ask about plans with Què fas demà? and suggest Anem a la platja?",
   "I can invite with Vine amb nosaltres and Vine quan vulguis.",
   "I can accept with Moltes gràcies per la invitació and decline with Avui no tinc temps lliure."
  ],
  "words": [
   [
    "invitació",
    "invitation",
    "n"
   ],
   [
    "convido",
    "I invite",
    "v"
   ],
   [
    "platja",
    "beach",
    "n"
   ],
   [
    "nosaltres",
    "us, we",
    "phrase"
   ],
   [
    "tennis",
    "tennis",
    "n"
   ],
   [
    "quan vulguis",
    "whenever you like",
    "phrase"
   ],
   [
    "temps lliure",
    "free time",
    "phrase"
   ],
   [
    "anem",
    "let's go, shall we go",
    "v"
   ],
   [
    "acceptar",
    "to accept",
    "v"
   ],
   [
    "film",
    "film",
    "n"
   ],
   [
    "sortir",
    "to go out",
    "v"
   ]
  ],
  "grammar": {
   "title": "Inviting, accepting and declining",
   "summary": "Invite with a question about a shared plan: Anem a la platja? (Shall we go to the beach?)",
   "body": [
    "Start by asking about the other person's plans: **Què fas demà?** (What are you doing tomorrow?)",
    "To suggest doing something together, use **anem** with a rising voice: **Anem a la platja?** (Shall we go to the beach?) You can also ask **vols** + infinitive, **Vols jugar a tennis amb nosaltres?** (Do you want to play tennis with us?), or the softer **t'agradaria** + infinitive, **T'agradaria veure el film amb mi?** (Would you like to watch the film with me?)",
    "To invite directly, use the command **vine**: **Vine amb nosaltres.** (Come with us.) and **Vine quan vulguis.** (Come whenever you like.) When you are the one paying, say **Avui et convido jo a dinar.** (Today, I invite you to have dinner.)",
    "To accept, thank the person: **Moltes gràcies per la invitació.** (Thank you so much for inviting me.) To decline, give a reason: **Avui no tinc temps lliure.** (Today, I have no free time.) The past tense reports a refusal: **No vaig acceptar la invitació.** (I didn't accept the invitation.)"
   ],
   "ex": [
    [
     "Què fas demà?",
     "What are you doing tomorrow?"
    ],
    [
     "Anem a la platja?",
     "Shall we go to the beach?"
    ],
    [
     "Vols jugar a tennis amb nosaltres?",
     "Do you want to play tennis with us?"
    ],
    [
     "Vine quan vulguis.",
     "Come whenever you like."
    ],
    [
     "Avui et convido jo a dinar.",
     "Today, I invite you to have dinner."
    ],
    [
     "Moltes gràcies per la invitació.",
     "Thank you so much for inviting me."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Catalan: What are you doing tomorrow?",
     [
      "Què fas demà?"
     ]
    ],
    [
     "Suggest in Catalan: Shall we go to the beach?",
     [
      "Anem a la platja?"
     ]
    ],
    [
     "Tell a friend in Catalan: Come with us.",
     [
      "Vine amb nosaltres."
     ]
    ],
    [
     "Tell a friend in Catalan: Come whenever you like.",
     [
      "Vine quan vulguis."
     ]
    ],
    [
     "Accept an invitation in Catalan: Thank you so much for inviting me.",
     [
      "Moltes gràcies per la invitació."
     ]
    ],
    [
     "Ask a friend in Catalan: Would you like to watch the film with me?",
     [
      "T'agradaria veure el film amb mi?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Què fas demà?",
   "lines": [
    [
     "A",
     "Què fas demà?",
     "What are you doing tomorrow?"
    ],
    [
     "B",
     "Avui no tinc temps lliure, però demà sí.",
     "Today I have no free time, but tomorrow I do."
    ],
    [
     "A",
     "Demà farà bon temps. Anem a la platja?",
     "Tomorrow will be good weather. Shall we go to the beach?"
    ],
    [
     "B",
     "Moltes gràcies per la invitació.",
     "Thank you so much for inviting me."
    ],
    [
     "A",
     "Vols jugar a tennis amb nosaltres?",
     "Do you want to play tennis with us?"
    ],
    [
     "B",
     "Sí! A quina hora?",
     "Yes! At what time?"
    ],
    [
     "A",
     "Vine quan vulguis.",
     "Come whenever you like."
    ],
    [
     "B",
     "Fins demà.",
     "See you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Why can't B meet today?",
     "a": [
      "B has no free time today",
      "no free time"
     ]
    },
    {
     "q": "Where do they plan to go tomorrow?",
     "a": [
      "to the beach",
      "the beach"
     ]
    },
    {
     "q": "What game does A suggest?",
     "a": [
      "tennis"
     ]
    }
   ]
  },
  "text": {
   "title": "Una invitació",
   "kind": "Letter",
   "paras": [
    [
     "Hola a tots. Demà farà bon temps.",
     "Hi, everybody. Tomorrow will be good weather."
    ],
    [
     "Anem a la platja? Vols jugar a tennis amb nosaltres? Vine quan vulguis.",
     "Shall we go to the beach? Do you want to play tennis with us? Come whenever you like."
    ],
    [
     "Avui no tinc temps lliure, però demà sí. Fins demà.",
     "Today I have no free time, but tomorrow I do. See you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What will the weather be like tomorrow?",
     "a": [
      "good",
      "good weather"
     ]
    },
    {
     "q": "Which sport does the writer suggest?",
     "a": [
      "tennis"
     ]
    },
    {
     "q": "When can the reader come?",
     "a": [
      "whenever they like",
      "whenever you like"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has invited you to the beach tomorrow. Write a reply: thank them, say what you cannot do today, accept for tomorrow and suggest one more activity.",
   "sub": "Thanks with Moltes gràcies per la invitació, a reason with no tinc temps lliure, an acceptance, a suggestion with vols + infinitive, and a closing.",
   "use": [
    "invitació",
    "platja",
    "temps lliure"
   ],
   "model": [
    "Moltes gràcies per la invitació. Avui no tinc temps lliure, però demà vull anar a la platja amb vosaltres. Vols jugar a tennis amb nosaltres? Vine quan vulguis. Fins demà.",
    "It thanks, gives a reason, accepts and adds a new suggestion, in that order."
   ]
  }
 },
 {
  "level": "B1",
  "title": "La noia que toca el piano: relative clauses",
  "goal": "Identify and describe people and things with que, qui and el que clauses.",
  "can": [
   "I can add information after a noun with que: Tinc un amic que els coneix.",
   "I can say who does something with sóc qui: Jo sóc qui té la clau.",
   "I can say 'what' and 'everything that' with el que and tot el que."
  ],
  "words": [
   [
    "factures",
    "bills",
    "n"
   ],
   [
    "clau",
    "key",
    "n"
   ],
   [
    "noia",
    "girl",
    "n"
   ],
   [
    "noi",
    "boy",
    "n"
   ],
   [
    "piano",
    "piano",
    "n"
   ],
   [
    "admiració",
    "admiration",
    "n"
   ],
   [
    "mereix",
    "deserves, is worthy of",
    "v"
   ],
   [
    "flors",
    "flowers",
    "n"
   ],
   [
    "plora",
    "cries, is crying",
    "v"
   ],
   [
    "entenc",
    "I understand",
    "v"
   ],
   [
    "ball",
    "dance",
    "n"
   ],
   [
    "deixar",
    "to lend, to leave",
    "v"
   ]
  ],
  "grammar": {
   "title": "Relative clauses: que, qui and el que",
   "summary": "Use **que** to add information after a noun: La noia que toca el piano és ma germana (The girl that plays the piano is my sister).",
   "body": [
    "Catalan puts the relative clause after the noun it describes, and opens it with **que**: **Tinc un amic que els coneix.** (I have a friend who knows them.) Here **que** is the subject of **coneix**.",
    "The same **que** is used when the noun is the object inside the clause: **Aquest és el bolígraf que vaig perdre ahir.** (This is the pen that I lost yesterday.) It does not change for people or things: compare **la noia que toca el piano** with **el llibre que et vaig deixar**.",
    "Where English can leave out 'that', the Catalan sentences keep **que**: **Què li va passar al llibre que et vaig deixar?** (What happened to the book I lent you?)",
    "To pick out 'the one who', the corpus uses **qui** after a form of **ser**: **Jo sóc qui té la clau.** (I'm the one who has the key.) and **Jo sóc qui paga totes les factures.** (I'm the one who pays all the bills.)",
    "**El que** means 'what' or 'the thing that', and **tot el que** means 'everything that': **Entenc tot el que has dit.** (I understand everything you said.)"
   ],
   "ex": [
    [
     "Tinc un amic que els coneix.",
     "I have a friend who knows them."
    ],
    [
     "Aquest és el bolígraf que vaig perdre ahir.",
     "This is the pen that I lost yesterday."
    ],
    [
     "La noia que toca el piano és ma germana.",
     "The girl that plays the piano is my sister."
    ],
    [
     "Jo sóc qui té la clau.",
     "I'm the one who has the key."
    ],
    [
     "Entenc tot el que has dit.",
     "I understand everything you said."
    ],
    [
     "Què li va passar al llibre que et vaig deixar?",
     "What happened to the book I lent you?"
    ]
   ],
   "drills": [
    [
     "Say in Catalan: I have a friend who knows them.",
     [
      "Tinc un amic que els coneix.",
      "Tinc una amica que els coneix."
     ]
    ],
    [
     "Say in Catalan: This is the pen that I lost yesterday.",
     [
      "Aquest és el bolígraf que vaig perdre ahir."
     ]
    ],
    [
     "Say in Catalan: I'm the one who pays all the bills.",
     [
      "Jo sóc qui paga totes les factures."
     ]
    ],
    [
     "Say in Catalan: I understand everything you said.",
     [
      "Entenc tot el que has dit."
     ]
    ],
    [
     "Ask a friend in Catalan: Do you know the boy who is crying over there?",
     [
      "Coneixes el noi que plora allà?"
     ]
    ],
    [
     "Say in Catalan: She is a woman worthy of admiration.",
     [
      "És una dona que mereix admiració."
     ]
    ]
   ],
   "mistake": [
    "Què li va passar al llibre et vaig deixar?",
    "Què li va passar al llibre que et vaig deixar?",
    "Catalan keeps que where English can drop 'that'."
   ]
  },
  "dialogue": {
   "title": "Qui té la clau?",
   "lines": [
    [
     "A",
     "Qui té la clau?",
     "Who has the key?"
    ],
    [
     "B",
     "Jo sóc qui té la clau.",
     "I'm the one who has the key."
    ],
    [
     "A",
     "I aquest bolígraf?",
     "And this pen?"
    ],
    [
     "B",
     "Aquest és el bolígraf que vaig perdre ahir.",
     "This is the pen that I lost yesterday."
    ],
    [
     "A",
     "Vas rebre les flors que et vaig enviar l'altre dia?",
     "Did you get the flowers I sent the other day?"
    ],
    [
     "B",
     "Sí, moltes gràcies.",
     "Yes, thank you very much."
    ],
    [
     "A",
     "Coneixes el noi que plora allà?",
     "Do you know the boy who is crying over there?"
    ],
    [
     "B",
     "No. Però la noia que toca el piano és ma germana.",
     "No. But the girl that plays the piano is my sister."
    ]
   ],
   "qs": [
    {
     "q": "Who has the key?",
     "a": [
      "B",
      "B has the key"
     ]
    },
    {
     "q": "When did B lose the pen?",
     "a": [
      "yesterday"
     ]
    },
    {
     "q": "Who is B's sister?",
     "a": [
      "the girl who plays the piano",
      "the girl playing the piano"
     ]
    }
   ]
  },
  "text": {
   "title": "Una carta a un amic",
   "kind": "Letter",
   "paras": [
    [
     "Vas rebre les flors que et vaig enviar l'altre dia? Em va agradar molt el ball que vam veure ahir.",
     "Did you get the flowers I sent the other day? I really liked the dance that we saw yesterday."
    ],
    [
     "La noia que toca el piano és ma germana. És una dona que mereix admiració.",
     "The girl that plays the piano is my sister. She is a woman worthy of admiration."
    ],
    [
     "Què li va passar al llibre que et vaig deixar? Fins demà.",
     "What happened to the book I lent you? See you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What did the writer send?",
     "a": [
      "flowers"
     ]
    },
    {
     "q": "What did the writer like yesterday?",
     "a": [
      "the dance",
      "the dance they saw"
     ]
    },
    {
     "q": "What does the writer ask about at the end?",
     "a": [
      "the book they lent",
      "the book"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a new neighbour describing people and things in your home, using relative clauses: who plays an instrument, who pays the bills, what you lost.",
   "sub": "At least three que clauses after a noun, one sóc qui sentence, and one el que or tot el que.",
   "use": [
    "piano",
    "factures",
    "admiració"
   ],
   "model": [
    "Hola i benvinguda! Visc aquí amb ma germana i un amic. La noia que toca el piano cada tarda és ma germana. És una dona que mereix admiració, perquè també treballa de nit. L'amic que viu amb nosaltres fa el sopar, però jo sóc qui paga totes les factures. Ahir vaig perdre a l'escala un bolígraf que m'agrada molt. Si el trobes, truca a la porta, si us plau. Això és tot el que et volia dir!",
    "The que clauses add information after a noun, jo sóc qui picks out one person, tot el que closes the note, and que is never dropped."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Deu ser difícil: deduction and probability",
  "goal": "Draw conclusions from evidence and rate how likely something is.",
  "can": [
   "I can draw a conclusion with deu + infinitive: Això deu ser difícil.",
   "I can draw a conclusion about the past with deu haver + participle.",
   "I can hedge with potser and probablement."
  ],
  "words": [
   [
    "deu",
    "must (conclusion)",
    "v"
   ],
   [
    "potser",
    "maybe, perhaps",
    "adv"
   ],
   [
    "probablement",
    "probably",
    "adv"
   ],
   [
    "situació",
    "situation",
    "n"
   ],
   [
    "greu",
    "serious, bad",
    "adj"
   ],
   [
    "assistent",
    "assistant",
    "n"
   ],
   [
    "lloguer",
    "rent",
    "n"
   ],
   [
    "autobús",
    "bus",
    "n"
   ],
   [
    "perdut",
    "lost, missed",
    "adj"
   ],
   [
    "primer",
    "first",
    "adj"
   ],
   [
    "marxar",
    "to leave",
    "v"
   ],
   [
    "sala",
    "room, hall",
    "n"
   ],
   [
    "difícil",
    "hard, difficult",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Deduction and probability: deu, potser, probablement",
   "summary": "Use **deu** + infinitive for a conclusion drawn from evidence: Això deu ser difícil (That must be hard).",
   "body": [
    "**Deu** + infinitive marks a conclusion the speaker draws, like English 'must': **Això deu ser difícil.** (That must be hard.) and **La situació deu ser més greu del que us pensàveu.** (The situation must be worse than you thought.)",
    "For a conclusion about the past, use **deu haver** + past participle. The evidence often comes first: **El Jack no és aquí. Deu haver perdut l'autobús de cada dia.** (Jack isn't here. He may have missed his usual bus.)",
    "**Potser** (maybe) opens the sentence: **Potser necessito un nou assistent.** (Maybe I need a new assistant.) With **potser que** the corpus has a subjunctive verb: **Potser que el Tom no pugui pagar el lloguer del mes que ve.** (Tom may not be able to pay his rent next month.)",
    "**Probablement** (probably) can follow the subject or the verb: **En Tom probablement no és la persona més alta en aquesta sala.** and **El Tom serà probablement el primer a marxar.** (Tom will likely be the first person to leave.), where the future **serà** adds a prediction."
   ],
   "ex": [
    [
     "Això deu ser difícil.",
     "That must be hard."
    ],
    [
     "La situació deu ser més greu del que us pensàveu.",
     "The situation must be worse than you thought."
    ],
    [
     "El Jack no és aquí. Deu haver perdut l'autobús de cada dia.",
     "Jack isn't here. He may have missed his usual bus."
    ],
    [
     "Potser necessito un nou assistent.",
     "Maybe I need a new assistant."
    ],
    [
     "Potser que el Tom no pugui pagar el lloguer del mes que ve.",
     "Tom may not be able to pay his rent next month."
    ],
    [
     "El Tom serà probablement el primer a marxar.",
     "Tom will likely be the first person to leave."
    ]
   ],
   "drills": [
    [
     "Say in Catalan: That must be hard.",
     [
      "Això deu ser difícil."
     ]
    ],
    [
     "Say in Catalan: The situation must be worse than you thought.",
     [
      "La situació deu ser més greu del que us pensàveu."
     ]
    ],
    [
     "Say in Catalan: Maybe I need a new assistant.",
     [
      "Potser necessito un nou assistent."
     ]
    ],
    [
     "Say in Catalan: Tom will likely be the first person to leave.",
     [
      "El Tom serà probablement el primer a marxar."
     ]
    ],
    [
     "Say in Catalan: Maybe yes, maybe not.",
     [
      "Potser sí, potser no."
     ]
    ],
    [
     "Say in Catalan: Tom is probably not the tallest person in the room.",
     [
      "En Tom probablement no és la persona més alta en aquesta sala."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "On és el Jack?",
   "lines": [
    [
     "A",
     "El Jack no és aquí.",
     "Jack isn't here."
    ],
    [
     "B",
     "Deu haver perdut l'autobús de cada dia.",
     "He may have missed his usual bus."
    ],
    [
     "A",
     "Potser sí, potser no.",
     "Maybe yes, maybe not."
    ],
    [
     "B",
     "Potser que el Tom no pugui pagar el lloguer del mes que ve.",
     "Tom may not be able to pay his rent next month."
    ],
    [
     "A",
     "Això deu ser difícil.",
     "That must be hard."
    ],
    [
     "B",
     "La situació deu ser més greu del que us pensàveu.",
     "The situation must be worse than you thought."
    ],
    [
     "A",
     "El Tom serà probablement el primer a marxar.",
     "Tom will likely be the first person to leave."
    ]
   ],
   "qs": [
    {
     "q": "Why might Jack be absent?",
     "a": [
      "he missed his bus",
      "he may have missed his usual bus"
     ]
    },
    {
     "q": "What problem may Tom have next month?",
     "a": [
      "paying his rent",
      "he may not be able to pay his rent"
     ]
    },
    {
     "q": "Who will likely leave first?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "Un matí a l'oficina",
   "kind": "Story",
   "paras": [
    [
     "El Jack no és aquí. Deu haver perdut l'autobús de cada dia.",
     "Jack isn't here. He may have missed his usual bus."
    ],
    [
     "Potser que el Tom no pugui pagar el lloguer del mes que ve. La situació deu ser més greu del que us pensàveu.",
     "Tom may not be able to pay his rent next month. The situation must be worse than you thought."
    ],
    [
     "Potser necessito un nou assistent. El Tom serà probablement el primer a marxar.",
     "Maybe I need a new assistant. Tom will likely be the first person to leave."
    ]
   ],
   "qs": [
    {
     "q": "What conclusion does the narrator draw about Jack?",
     "a": [
      "he missed his bus",
      "he may have missed his usual bus"
     ]
    },
    {
     "q": "Is the situation better or worse than people thought?",
     "a": [
      "worse"
     ]
    },
    {
     "q": "What might the narrator need?",
     "a": [
      "a new assistant"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Deixa'm intentar-ho: letting, allowing and preventing",
  "goal": "Ask to be allowed to do something, say what is allowed and what prevented something.",
  "can": [
   "I can ask to do something with deixa'm + infinitive and deixa que + subjunctive.",
   "I can say what something allows with permet and se us permet.",
   "I can say what prevented something with ha impedit + infinitive."
  ],
  "words": [
   [
    "permet",
    "allows",
    "v"
   ],
   [
    "impedit",
    "prevented",
    "v"
   ],
   [
    "passejada",
    "walk, stroll",
    "n"
   ],
   [
    "botó",
    "button",
    "n"
   ],
   [
    "prémer",
    "to push, to press",
    "v"
   ],
   [
    "intentar",
    "to try",
    "v"
   ],
   [
    "prova",
    "test",
    "n"
   ],
   [
    "consultar",
    "to consult, to use (a reference)",
    "v"
   ],
   [
    "permetran",
    "they will allow",
    "v"
   ],
   [
    "ritme",
    "pace",
    "n"
   ],
   [
    "alumnes",
    "students, pupils",
    "n"
   ],
   [
    "estudiants",
    "learners, students",
    "n"
   ]
  ],
  "grammar": {
   "title": "Causing, letting and preventing",
   "summary": "Use **deixa'm** + infinitive to ask to be allowed to do something: Deixa'm intentar-ho (Let me try it).",
   "body": [
    "**Deixar** + infinitive means 'let'. The pronoun attaches to the command: **Deixa'm intentar-ho.** (Let me try it.) Addressing people politely, the corpus has **Deixin-me prémer el botó.** (Let me push the button.)",
    "**Deixa que** + subjunctive is another way to ask: **Deixa que vagi a comprar.** (Let me go shopping.) Note **vagi**, a subjunctive form after **que**.",
    "**Permetre** (allow) can take **que** + subjunctive, **Això permet que els alumnes treballin al seu propi ritme...** (It allows students the ability to work at their own pace...), or a person and an infinitive, **...ens permet veure i investigar...** With **se** it gives an impersonal permission: **Se us permet consultar un diccionari mentre feu la prova.** (You're allowed to use a dictionary while taking the test.)",
    "**Impedir** (prevent) takes the person and an infinitive in the same way: **La pluja ens ha impedit fer una passejada.** (Rain prevented us from taking a walk.)",
    "**Fer saber** means 'let someone know': **Li ho faran saber.** (They'll let her know.) In the future, **permetran que** + subjunctive gives a promise: **No permetran que res li succeeixi a en Tom.** (They're not going to let anything happen to Tom.)"
   ],
   "ex": [
    [
     "Deixa'm intentar-ho.",
     "Let me try it."
    ],
    [
     "Deixa que vagi a comprar.",
     "Let me go shopping."
    ],
    [
     "La pluja ens ha impedit fer una passejada.",
     "Rain prevented us from taking a walk."
    ],
    [
     "Se us permet consultar un diccionari mentre feu la prova.",
     "You're allowed to use a dictionary while taking the test."
    ],
    [
     "Li ho faran saber.",
     "They'll let her know."
    ],
    [
     "No permetran que res li succeeixi a en Tom.",
     "They're not going to let anything happen to Tom."
    ]
   ],
   "drills": [
    [
     "Say to a friend in Catalan: Let me try it.",
     [
      "Deixa'm intentar-ho."
     ]
    ],
    [
     "Say in Catalan: Rain prevented us from taking a walk.",
     [
      "La pluja ens ha impedit fer una passejada."
     ]
    ],
    [
     "Say in Catalan: They'll let her know.",
     [
      "Li ho faran saber."
     ]
    ],
    [
     "Say in Catalan, politely to several people: Let me push the button.",
     [
      "Deixin-me prémer el botó."
     ]
    ],
    [
     "Say in Catalan to a class: You're allowed to use a dictionary while taking the test.",
     [
      "Se us permet consultar un diccionari mentre feu la prova.",
      "Se us permet utilitzar un diccionari mentre feu la prova."
     ]
    ],
    [
     "Say in Catalan: They're not going to let anything happen to Tom.",
     [
      "No permetran que res li succeeixi a en Tom."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Abans de la prova",
   "lines": [
    [
     "A",
     "Se us permet consultar un diccionari mentre feu la prova.",
     "You're allowed to use a dictionary while taking the test."
    ],
    [
     "B",
     "I la Mary?",
     "And Mary?"
    ],
    [
     "A",
     "Li ho faran saber.",
     "They'll let her know."
    ],
    [
     "B",
     "Deixa'm intentar-ho.",
     "Let me try it."
    ],
    [
     "A",
     "Això permet que els alumnes treballin al seu propi ritme i que controlin del ritme de la informació instructiva.",
     "It allows students the ability to work at their own pace and control the pace of instructional information."
    ],
    [
     "B",
     "La pluja ens ha impedit fer una passejada.",
     "Rain prevented us from taking a walk."
    ]
   ],
   "qs": [
    {
     "q": "What are the students allowed to use?",
     "a": [
      "a dictionary"
     ]
    },
    {
     "q": "Who will tell Mary?",
     "a": [
      "they will",
      "they'll let her know"
     ]
    },
    {
     "q": "What did the rain prevent?",
     "a": [
      "a walk",
      "taking a walk"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (70–100 words) for a school newsletter explaining what students are allowed to use in tests and what modern tools allow learners to do.",
   "sub": "One impersonal permission with se us permet, one permet que + subjunctive, and one permet + infinitive.",
   "use": [
    "permet",
    "prova",
    "alumnes"
   ],
   "model": [
    "Se us permet consultar un diccionari mentre feu la prova, però no podeu fer servir el telèfon ni parlar amb els companys. Si acabeu abans d'hora, podeu sortir de l'aula en silenci. Fora dels exàmens, les eines modernes ofereixen moltes possibilitats. Internet permet als estudiants de tenir accés a la informació tothora, i els cursos en línia permeten que els alumnes treballin al seu propi ritme i que repeteixin les lliçons difícils. Tot i així, cap eina no permet aprendre sense esforç.",
    "It uses permetre three ways: impersonal se, que + subjunctive, and a person + infinitive."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Sí que ho vull: emphasis and focus",
  "goal": "Put weight on the part of a sentence that matters with sí que, el que, és … que and clefts.",
  "can": [
   "I can insist on a positive statement with sí que: Sí que ho vull.",
   "I can front or close a sentence with a headless relative: El que penses és irellevant.",
   "I can frame a judgement with És important que + subjunctive and focus a time with va ser … quan."
  ],
  "words": [
   [
    "sí que",
    "indeed, do (emphatic)",
    "phrase"
   ],
   [
    "irellevant",
    "irrelevant",
    "adj"
   ],
   [
    "important",
    "important",
    "adj"
   ],
   [
    "puntual",
    "on time, punctual",
    "adj"
   ],
   [
    "condemnar",
    "to condemn",
    "v"
   ],
   [
    "racisme",
    "racism",
    "n"
   ],
   [
    "prou",
    "enough",
    "adv"
   ],
   [
    "moment",
    "moment, time",
    "n"
   ],
   [
    "reiterar",
    "to reiterate",
    "v"
   ],
   [
    "afirmació",
    "statement",
    "n"
   ],
   [
    "útil",
    "useful",
    "adj"
   ],
   [
    "cal",
    "is needed, must be",
    "v"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus: sí que, el que, és … que",
   "summary": "Put **sí que** before the verb to insist on a positive statement: Sí que ho vull (I do want it).",
   "body": [
    "**Sí que** before the verb insists on the positive, like stressed English 'do': **Sí que ho vull.** (I do want it.) In formal reporting it corrects an expectation: **Sí que va reiterar, però, la seva afirmació anterior...** (He did, however, reiterate his earlier statement...)",
    "A headless relative with **el que** puts the highlighted element first, **El que penses és irellevant.** (What you think is irrelevant.), or last: **Els nuus són el que més m'agrada del cel.** (Clouds are what I most like about the sky.) **El que cal** is 'what is needed': **Ell sap el que cal fer.**",
    "**És** + adjective + **que** + subjunctive frames a judgement about someone's action: **És important que hi siguis puntual.** (It is important that you be exactly on time.) With no new subject, an infinitive follows: **És important condemnar el racisme, però amb això no n'hi ha prou.**",
    "A cleft with **va ser … quan** focuses a point in time: **Va ser en aquest moment quan el títol de capital de la moda se'n va anar de Constantinoble a París.** (It was at this time that the transfer of the title of Fashion Capital from Constantinople to Paris was made.)"
   ],
   "ex": [
    [
     "Sí que ho vull.",
     "I do want it."
    ],
    [
     "El que penses és irellevant.",
     "What you think is irrelevant."
    ],
    [
     "Els nuus són el que més m'agrada del cel.",
     "Clouds are what I most like about the sky."
    ],
    [
     "És important que hi siguis puntual.",
     "It is important that you be exactly on time."
    ],
    [
     "És important condemnar el racisme, però amb això no n'hi ha prou.",
     "It is important to condemn racism, but that alone is not enough."
    ],
    [
     "Va ser en aquest moment quan el títol de capital de la moda se'n va anar de Constantinoble a París.",
     "It was at this time that the transfer of the title of Fashion Capital from Constantinople to Paris was made."
    ]
   ],
   "drills": [
    [
     "Insist in Catalan: I do want it.",
     [
      "Sí que ho vull."
     ]
    ],
    [
     "Say in Catalan: What you think is irrelevant.",
     [
      "El que penses és irellevant."
     ]
    ],
    [
     "Say in Catalan: It is important that you be exactly on time.",
     [
      "És important que hi siguis puntual."
     ]
    ],
    [
     "Say in Catalan: He knows what needs to be done.",
     [
      "Ell sap el que cal fer."
     ]
    ],
    [
     "Say in Catalan: It is important to condemn racism, but that alone is not enough.",
     [
      "És important condemnar el racisme, però amb això no n'hi ha prou."
     ]
    ],
    [
     "Say in Catalan: Being able to speak French in Paris is useful.",
     [
      "És útil saber parlar francès a París."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "El concert",
   "lines": [
    [
     "A",
     "Vols venir al concert?",
     "Do you want to come to the concert?"
    ],
    [
     "B",
     "Sí que ho vull.",
     "I do want it."
    ],
    [
     "A",
     "És important que hi siguis puntual.",
     "It is important that you be exactly on time."
    ],
    [
     "B",
     "En Tom ens portarà. Ell sap el que cal fer.",
     "Tom will take us. He knows what needs to be done."
    ],
    [
     "A",
     "El que més m'agrada del concert és la música.",
     "What I like most about the concert is the music."
    ],
    [
     "B",
     "Els nuus són el que més m'agrada del cel.",
     "Clouds are what I most like about the sky."
    ]
   ],
   "qs": [
    {
     "q": "Does B want to go to the concert?",
     "a": [
      "yes",
      "yes, B insists on it"
     ]
    },
    {
     "q": "What does A say is important?",
     "a": [
      "being on time",
      "that B be on time"
     ]
    },
    {
     "q": "What does A like most about the concert?",
     "a": [
      "the music"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ara bé, de fet, en canvi: signposting an argument",
  "goal": "Guide a reader through an argument with markers that correct, contrast, exemplify and conclude.",
  "can": [
   "I can turn an argument with ara bé and concede with tot i això or no obstant això.",
   "I can strengthen a point with de fet and contrast with en canvi.",
   "I can give evidence with per exemple and draw a result with en conseqüència."
  ],
  "words": [
   [
    "de fet",
    "in fact, actually",
    "phrase"
   ],
   [
    "ara bé",
    "however",
    "phrase"
   ],
   [
    "en canvi",
    "in contrast",
    "phrase"
   ],
   [
    "per exemple",
    "for example",
    "phrase"
   ],
   [
    "en conseqüència",
    "as a result",
    "phrase"
   ],
   [
    "tot i això",
    "even so, however",
    "phrase"
   ],
   [
    "no obstant això",
    "however, nevertheless",
    "phrase"
   ],
   [
    "en general",
    "generally speaking",
    "phrase"
   ],
   [
    "cert",
    "true",
    "adj"
   ],
   [
    "conductor",
    "driver",
    "n"
   ],
   [
    "lesions",
    "injuries",
    "n"
   ],
   [
    "desenvolupament",
    "development",
    "n"
   ],
   [
    "descomptes",
    "discounts",
    "n"
   ]
  ],
  "grammar": {
   "title": "Signposting an argument: de fet, ara bé, en canvi, per exemple",
   "summary": "Open with **ara bé** to turn an argument: Ara bé, això no és cert (However, that is not true).",
   "body": [
    "**Ara bé** (however) turns against what came before, often followed by the corrected point: **Ara bé, això no és cert. Malgrat que hi ha alguna cosa escrita darrere el document, no és un mapa del tresor.** (However, that is not true. Although there is something written on the back of the document, it is not a treasure map.)",
    "**De fet** (in fact, actually) adds a stronger or more exact claim: **De fet, ell se'n va als Estats Units.** (Actually, he went to the United States.) **En canvi** (in contrast) sets a second case against the first: **En canvi, els aliments d'origen animal (formigues, tèrmits, ous) no només es digereixen fàcilment...**",
    "**Per exemple** introduces evidence for a general claim: **Per exemple, es podria dir que els cotxes a motor necessàriament porten al desenvolupament de les carreteres.** **En general** frames a rule of thumb: **En general, no té sentit cercar descomptes en seients business o primera classe en vols directes d'A a B.**",
    "**Tot i això** and **no obstant això** concede what was said and add a point that weighs against it: **Tot i això, el conductor va patir greus lesions al cap.** (However, the driver sustained serious injuries to the head.) **En conseqüència** draws a result: **En conseqüència, el treball conjunt d'una organització per a superar una adversitat pot portar a un procés innovador per a respondre a la necessitat del client.**",
    "All these markers stand at the start of the sentence, followed by a comma, as every example here shows."
   ],
   "ex": [
    [
     "De fet, ell se'n va als Estats Units.",
     "Actually, he went to the United States."
    ],
    [
     "Tot i això, el conductor va patir greus lesions al cap.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "Per exemple, es podria dir que els cotxes a motor necessàriament porten al desenvolupament de les carreteres.",
     "For example, one might say that the motor car necessarily leads to the development of roads."
    ],
    [
     "En general, no té sentit cercar descomptes en seients business o primera classe en vols directes d'A a B.",
     "Generally speaking, there is no point in even looking for discounts for business or first-class seats on direct flights from A to B."
    ],
    [
     "En conseqüència, el treball conjunt d'una organització per a superar una adversitat pot portar a un procés innovador per a respondre a la necessitat del client.",
     "As a result, the process of an organization working together to overcome an obstacle can lead to a new innovative process to serve the customer's need."
    ],
    [
     "Així, sembla que la notació es va afegir simplement com una etiqueta.",
     "So, it is likely that the notation was added simply as a label."
    ]
   ],
   "drills": [
    [
     "Say in Catalan, starting with de fet: Actually, he went to the United States.",
     [
      "De fet, ell se'n va als Estats Units."
     ]
    ],
    [
     "Say in Catalan, starting with tot i això: However, the driver sustained serious injuries to the head.",
     [
      "Tot i això, el conductor va patir greus lesions al cap."
     ]
    ],
    [
     "Say in Catalan, starting with ara bé: However, that is not true.",
     [
      "Ara bé, això no és cert."
     ]
    ],
    [
     "Say in Catalan, starting with així: So, it is likely that the notation was added simply as a label.",
     [
      "Així, sembla que la notació es va afegir simplement com una etiqueta."
     ]
    ],
    [
     "Say in Catalan, starting with per exemple: For example, one might say that the motor car necessarily leads to the development of roads.",
     [
      "Per exemple, es podria dir que els cotxes a motor necessàriament porten al desenvolupament de les carreteres."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Primera classe?",
   "lines": [
    [
     "A",
     "Vols viatjar en primera classe?",
     "Do you want to travel first class?"
    ],
    [
     "B",
     "Ara bé, això no és pas barat: per normal general, podeu esperar pagar fins a quatre vegades el preu de la tarifa econòmica per la classe business, i fins a onze vegades a la primera classe!",
     "However, this does not come cheap: as rough rules of thumb, you can expect to pay up to four times the normal economy fare for business, and eleven times for first class!"
    ],
    [
     "A",
     "En general, no té sentit cercar descomptes en seients business o primera classe en vols directes d'A a B.",
     "Generally speaking, there is no point in even looking for discounts for business or first-class seats on direct flights from A to B."
    ],
    [
     "B",
     "Per exemple, el tren és més barat.",
     "For example, the train is cheaper."
    ],
    [
     "A",
     "De fet, prefereixo el tren.",
     "In fact, I prefer the train."
    ],
    [
     "B",
     "Tot i això, el viatge és molt llarg.",
     "Even so, the journey is very long."
    ]
   ],
   "qs": [
    {
     "q": "How much more can first class cost than the economy fare?",
     "a": [
      "up to eleven times",
      "eleven times"
     ]
    },
    {
     "q": "Is it worth looking for first-class discounts on direct flights?",
     "a": [
      "no",
      "generally not"
     ]
    },
    {
     "q": "What is B's objection to the train?",
     "a": [
      "the journey is very long",
      "it is long"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short argued paragraph (100–130 words) about whether knowing one language makes it unnecessary to study a related one. Use at least three signposts.",
   "sub": "A claim, a turn with ara bé, a stronger point with de fet, and a conclusion with en conseqüència.",
   "use": [
    "ara bé",
    "de fet",
    "en conseqüència"
   ],
   "model": [
    "Saber una llengua ajuda a entendre'n una altra de la mateixa família: qui parla francès, per exemple, pot reconèixer moltes paraules en un diari italià. Ara bé, les persones que saben parlar una mica de castellà poden concloure precipitadament que el portuguès s'hi assembla tant que no cal estudiar-lo per separat. De fet, això no és cert. Moltes paraules s'escriuen gairebé igual, però la pronunciació és molt diferent, i n'hi ha que semblen les mateixes i volen dir una altra cosa. En canvi, qui estudia el portuguès des del principi aprèn a veure aquestes diferències i comet menys errors. En conseqüència, conèixer una llengua semblant pot estalviar-nos temps, però no ens estalvia pas l'estudi.",
    "The markers tell the reader how each step relates to the one before: ara bé turns, de fet corrects, en canvi contrasts and en conseqüència concludes."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Més de 5.000 llengües: figures and trends",
  "goal": "Report figures, proportions and change precisely, and mark which numbers are approximate.",
  "can": [
   "I can give proportions with per cent, % and un terç.",
   "I can mark approximation with aproximadament, devers and prop de, and limits with més de and menys de.",
   "I can describe change with augmentar."
  ],
  "words": [
   [
    "per cent",
    "percent",
    "phrase"
   ],
   [
    "terç",
    "third",
    "n"
   ],
   [
    "aproximadament",
    "approximately",
    "adv"
   ],
   [
    "devers",
    "about, some (approximately)",
    "adv"
   ],
   [
    "augmenten",
    "are rising, increase",
    "v"
   ],
   [
    "augmentat",
    "grown, increased",
    "v"
   ],
   [
    "taxa",
    "rate",
    "n"
   ],
   [
    "enquesta",
    "poll, survey",
    "n"
   ],
   [
    "nombre",
    "number",
    "n"
   ],
   [
    "nivell",
    "level, size",
    "n"
   ],
   [
    "llengües",
    "languages",
    "n"
   ],
   [
    "parlants",
    "speakers",
    "n"
   ],
   [
    "població",
    "population",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing figures, proportions and trends",
   "summary": "Give a proportion with **per cent** or %: El divuit per cent dels veneçolans es troben a l'atur (Eighteen percent of Venezuelans are unemployed).",
   "body": [
    "A percentage takes the article and is joined to the group with **de**: **el divuit per cent dels veneçolans**, **el 44% d'estatunidencs**. See **Segons una enquesta de Gallup, el 44% d'estatunidencs creu que el món té menys de 10.000 anys.** (According to a Gallup poll, 44% of Americans believe the world is less than 10,000 years old.)",
    "Mark approximate figures with **aproximadament** and **devers**: **S'ha informat que devers 9.400 cases de la zona romanen sense aigua i aproximadament 100, sense electricitat.** (It is reported that some 9400 homes in the region are without water and approximately 100 without electricity.)",
    "Set limits with **més de** and **menys de**, and give fractions with **un terç**: **Per primera vegada en més de 6 anys, la taxa d'atur està per davall del 6%.** and **Un terç de les selves tropicals del món es troben al Brasil.** (A third of the world's rainforests are found in Brazil.)",
    "Describe change with **augmentar**, in the present for a current trend, **Augmenten els accidents de trànsit.** (Traffic accidents are rising.), or the perfect for change up to now: **D'aleshores ençà, el nivell econòmic de la Xina ha augmentat 90 vegades.** (Since then, China's economic size has grown by 90 times.)"
   ],
   "ex": [
    [
     "Un terç de les selves tropicals del món es troben al Brasil.",
     "A third of the world's rainforests are found in Brazil."
    ],
    [
     "Augmenten els accidents de trànsit.",
     "Traffic accidents are rising."
    ],
    [
     "Per primera vegada en més de 6 anys, la taxa d'atur està per davall del 6%.",
     "For the first time in more than 6 years, the unemployment rate is below 6%."
    ],
    [
     "Segons una enquesta de Gallup, el 44% d'estatunidencs creu que el món té menys de 10.000 anys.",
     "According to a Gallup poll, 44% of Americans believe the world is less than 10,000 years old."
    ],
    [
     "S'ha informat que devers 9.400 cases de la zona romanen sense aigua i aproximadament 100, sense electricitat.",
     "It is reported that some 9400 homes in the region are without water and approximately 100 without electricity."
    ],
    [
     "D'aleshores ençà, el nivell econòmic de la Xina ha augmentat 90 vegades.",
     "Since then, China's economic size has grown by 90 times."
    ]
   ],
   "drills": [
    [
     "Say in Catalan: A third of the world's rainforests are found in Brazil.",
     [
      "Un terç de les selves tropicals del món es troben al Brasil."
     ]
    ],
    [
     "Say in Catalan: Traffic accidents are rising.",
     [
      "Augmenten els accidents de trànsit."
     ]
    ],
    [
     "Say in Catalan: I am 100% sure.",
     [
      "N'estic convençut al 100%."
     ]
    ],
    [
     "Say in Catalan: Since then, China's economic size has grown by 90 times.",
     [
      "D'aleshores ençà, el nivell econòmic de la Xina ha augmentat 90 vegades."
     ]
    ],
    [
     "Say in Catalan: The number of murders is increasing even in countries like Japan.",
     [
      "El nombre d'assassinats està augmentant fins i tot en països com el Japó."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Les xifres de les notícies",
   "lines": [
    [
     "A",
     "Per primera vegada en més de 6 anys, la taxa d'atur està per davall del 6%.",
     "For the first time in more than 6 years, the unemployment rate is below 6%."
    ],
    [
     "B",
     "N'estàs segur?",
     "Are you sure?"
    ],
    [
     "A",
     "N'estic convençut al 100%.",
     "I am 100% sure."
    ],
    [
     "B",
     "El divuit per cent dels veneçolans es troben a l'atur, i la majoria dels que tenen una feina treballen en l'economia submergida.",
     "Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy."
    ],
    [
     "A",
     "D'aleshores ençà, el nivell econòmic de la Xina ha augmentat 90 vegades.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "B",
     "Augmenten els accidents de trànsit.",
     "Traffic accidents are rising."
    ]
   ],
   "qs": [
    {
     "q": "What is the unemployment rate in A's news item?",
     "a": [
      "below 6%",
      "under six percent"
     ]
    },
    {
     "q": "What share of Venezuelans are unemployed?",
     "a": [
      "eighteen percent",
      "18%"
     ]
    },
    {
     "q": "By how much has China's economic size grown?",
     "a": [
      "90 times",
      "ninety times"
     ]
    }
   ]
  },
  "text": {
   "title": "Xifres del món",
   "kind": "Article",
   "paras": [
    [
     "Al món hi ha més de 5.000 llengües diferents, d'entre les quals més de vint amb 50 milions de parlants o més. El nombre de parlants nadius depèn de si es compten o no els dialectes similars.",
     "The world has over 5,000 different languages, including more than twenty with 50 million or more speakers. The number of native speakers varies depending on whether or not very closely related dialects are counted."
    ],
    [
     "El territori de Turquia fa més de 1.600 quilòmetres (1.000 milles) de llarg i 800 km (500 milles) d'ample, amb una forma més o menys rectangular. La Turquia europea (est de Tràcia o Rumèlia a la península dels Balcans) forma el 3% del país.",
     "The territory of Turkey is more than 1,600 kilometres (1,000 mi) long and 800 km (500 mi) wide, with a roughly rectangular shape. European Turkey (eastern Thrace or Rumelia in the Balkan peninsula) includes 3% of the country."
    ],
    [
     "El divuit per cent dels veneçolans es troben a l'atur, i la majoria dels que tenen una feina treballen en l'economia submergida. El petroli és una important indústria per als veneçolans, el país és un exportador net, tot i que només un u per cent de la població hi treballa.",
     "Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy. An important industry for Venezuelans is oil, where the country is a net exporter, even though only one percent work in the oil industry."
    ]
   ],
   "qs": [
    {
     "q": "How many languages have 50 million or more speakers?",
     "a": [
      "more than twenty",
      "over twenty"
     ]
    },
    {
     "q": "What does the number of native speakers depend on?",
     "a": [
      "whether closely related dialects are counted",
      "whether dialects are counted"
     ]
    },
    {
     "q": "What share of Turkey is European Turkey?",
     "a": [
      "3%",
      "three percent"
     ]
    },
    {
     "q": "What share of Venezuelans work in the oil industry?",
     "a": [
      "one percent",
      "1%"
     ]
    }
   ]
  }
 }
]);
