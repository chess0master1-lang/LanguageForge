import { advBlock } from './_adv.js';

// Venetian B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_VEC_2 = advBlock('vec', 27, [
 {
  "level": "A2",
  "title": "Informal and polite requests: Vołito, dime, Podaresselo",
  "goal": "I can ask for help and information in an informal way and in a longer, more polite-sounding way.",
  "can": [
   "I can offer a drink informally with Vołito bévar un got de vin?",
   "I can ask for directions with Par favor, dime come vago a'l aeroporto.",
   "I can make a longer request with Podaresselo indicarme n'ostaria bona par magnar?"
  ],
  "words": [
   [
    "par favor",
    "please",
    "phrase"
   ],
   [
    "dime",
    "tell me",
    "v"
   ],
   [
    "vago",
    "I go",
    "v"
   ],
   [
    "aeroporto",
    "airport",
    "n"
   ],
   [
    "n'ostaria",
    "a tavern",
    "n"
   ],
   [
    "bona",
    "good (feminine)",
    "adj"
   ],
   [
    "bévar",
    "to drink",
    "v"
   ],
   [
    "vin",
    "wine",
    "n"
   ],
   [
    "vołito",
    "do you want",
    "v"
   ],
   [
    "podaresselo",
    "can you",
    "v"
   ],
   [
    "indicarme",
    "to suggest to me",
    "v"
   ]
  ],
  "grammar": {
   "title": "Informal and polite register in requests",
   "summary": "Vołito bévar un got de vin? means Do you want to drink a glass of wine?",
   "body": [
    "Among friends the corpus uses short, direct forms. **Vołito bévar un got de vin?** (Do you want to drink a glass of wine?) puts the question as one word, **vołito**, followed by the infinitive **bévar**. Everyday questions are also direct: **Ndóe xeło el marcà?** (Where is the market?).",
    "A direct request uses the command form **dime** (tell me), softened with **Par favor**: **Par favor, dime come vago a'l aeroporto.** (Please tell me how to get to the airport.) The word **par favor** is what makes the command sound courteous.",
    "A longer request is attested as **Podaresselo indicarme n'ostaria bona par magnar?** (Can you suggest me a good tavern?). The verb **podaresselo** is a longer form than the plain question word and it is followed by an infinitive, **indicarme**. Learners can treat it as the more careful way to ask a stranger; this register judgement awaits native-speaker review.",
    "To compare the registers: **Vołito bévar...?** offers something to a friend, **dime** with **par favor** gives a courteous instruction, and **Podaresselo...?** asks a favour with a longer verb. Note that **Łora parché gheto dito a'l Tom de farlo?** (So why did you tell Tom to do it?) shows the informal question ending -to in gheto."
   ],
   "ex": [
    [
     "Vołito bévar un got de vin?",
     "Do you want to drink a glass of wine?"
    ],
    [
     "Par favor, dime come vago a'l aeroporto.",
     "Please tell me how to get to the airport."
    ],
    [
     "Podaresselo indicarme n'ostaria bona par magnar?",
     "Can you suggest me a good tavern?"
    ],
    [
     "Ndóe xeło el marcà?",
     "Where is the market?"
    ],
    [
     "Łora parché gheto dito a'l Tom de farlo?",
     "So why did you tell Tom to do it?"
    ]
   ],
   "drills": [
    [
     "Say in Venetian: Do you want to drink a glass of wine?",
     [
      "Vołito bévar un got de vin?",
      "Vołito bévar un got de vin"
     ]
    ],
    [
     "Say in Venetian: Please tell me how to get to the airport.",
     [
      "Par favor, dime come vago a'l aeroporto.",
      "Par favor, dime come vago a'l aeroporto"
     ]
    ],
    [
     "Say in Venetian: Can you suggest me a good tavern?",
     [
      "Podaresselo indicarme n'ostaria bona par magnar?",
      "Podaresselo indicarme n'ostaria bona par magnar"
     ]
    ],
    [
     "Say in Venetian: Where is the market?",
     [
      "Ndóe xeło el marcà?",
      "Ndóe xeło el marcà"
     ]
    ],
    [
     "Say in Venetian: So why did you tell Tom to do it?",
     [
      "Łora parché gheto dito a'l Tom de farlo?",
      "Łora parché gheto dito a'l Tom de farlo"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Un straniero in sità",
   "lines": [
    [
     "A",
     "Podaresselo indicarme n'ostaria bona par magnar?",
     "Can you suggest me a good tavern?"
    ],
    [
     "B",
     "Vołito bévar un got de vin?",
     "Do you want to drink a glass of wine?"
    ],
    [
     "A",
     "No manjo mìa pése.",
     "I don't eat fish."
    ],
    [
     "B",
     "Ndóe xeło el marcà?",
     "Where is the market?"
    ],
    [
     "A",
     "Par favor, dime come vago a'l aeroporto.",
     "Please tell me how to get to the airport."
    ],
    [
     "B",
     "Cuesto no'l canbiarà mai.",
     "This will never change."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask for first?",
     "a": [
      "A good tavern",
      "A tavern to eat in"
     ]
    },
    {
     "q": "What does A say about fish?",
     "a": [
      "A does not eat fish",
      "Does not eat fish"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are a visitor in a Venetian town. Write 4 to 5 short sentences in Venetian asking someone for help: ask politely where to eat, ask where the market is and ask how to get to the airport. Use the courteous forms from this unit and write 80 to 150 words only if you add English notes; in Venetian keep to the forms you have learnt.",
   "sub": "A good answer uses par favor with a command, at least one longer request with podaresselo, and one direct question about a place.",
   "use": [
    "par favor",
    "dime",
    "n'ostaria"
   ],
   "model": [
    "Podaresselo indicarme n'ostaria bona par magnar? Ndóe xeło el marcà? Par favor, dime come vago a'l aeroporto.",
    "The model asks a longer request first, a direct question second and a courteous command last."
   ]
  },
  "situations": [
   {
    "prompt": "You are with a friend at a table and want to offer them a glass of wine, using the short direct question form.",
    "criteria": [
     "Short direct question with vołito",
     "Followed by the infinitive bévar"
    ],
    "model": [
     "Vołito bévar un got de vin?",
     "Do you want to drink a glass of wine?"
    ],
    "evidence": [
     "Vołito bévar un got de vin?",
     "Do you want to drink a glass of wine?"
    ]
   },
   {
    "prompt": "You stop a stranger in the street and need directions to the airport. Ask courteously.",
    "criteria": [
     "Includes the courtesy marker Par favor",
     "Uses the command dime"
    ],
    "model": [
     "Par favor, dime come vago a'l aeroporto.",
     "Please tell me how to get to the airport."
    ],
    "evidence": [
     "Par favor, dime come vago a'l aeroporto.",
     "Please tell me how to get to the airport."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal and informal register in instructions",
  "goal": "I can tell the same obligation either directly to one person or in an impersonal, formal way.",
  "can": [
   "I can address one reader directly with ti ga da prenotar.",
   "I can give advice with Te dovarisi scegliar.",
   "I can write an impersonal instruction with se ga da slongar and ga da eser doparà."
  ],
  "words": [
   [
    "prenotar",
    "to book",
    "v"
   ],
   [
    "tełefono",
    "telephone",
    "n"
   ],
   [
    "diretamente",
    "directly",
    "adv"
   ],
   [
    "compagnia",
    "company, airline",
    "n"
   ],
   [
    "slongar",
    "to extend",
    "v"
   ],
   [
    "riga",
    "line",
    "n"
   ],
   [
    "operasión",
    "operation",
    "n"
   ],
   [
    "atension",
    "care",
    "n"
   ],
   [
    "scegliar",
    "to choose",
    "v"
   ],
   [
    "atentamente",
    "carefully",
    "adv"
   ],
   [
    "te dovarisi",
    "you should",
    "phrase"
   ],
   [
    "rapresentar",
    "to represent",
    "v"
   ]
  ],
  "grammar": {
   "title": "Direct advice versus impersonal instruction",
   "summary": "In ogni caso ti ga da prenotar par tełefono diretamente co ła compagnia means In all cases, you must book by phone directly with the airline.",
   "body": [
    "Informal, direct writing speaks to one reader with **ti ga da** or **te dovarisi**. In **In ogni caso ti ga da prenotar par tełefono diretamente co ła compagnia.** (In all cases, you must book by phone directly with the airline.) the reader is addressed as ti. The same direct style appears in **Te dovarisi scegliar el to programa aereo Frequent Flyer atentamente.** (You should choose your Frequent Flyer airline in an alliance carefully.)",
    "Formal, impersonal writing leaves the reader out. **Pa rapresentar na operasión del genere se ga da slongar ła riga.** (To represent such an operation, the line must be extended.) uses **se ga da** with an infinitive, so nobody is addressed. Another impersonal form puts the thing first: **El termine latitùdene giografica ga da eser doparà co atension.** (Geographic latitude must be used with care.)",
    "So the register choice is about who is the subject. Compare **ti ga da prenotar** (you must book, direct) with **se ga da slongar** (the line must be extended, impersonal). Manuals and reference texts in the corpus prefer the impersonal pattern; instructions to a traveller prefer the direct one. This register labelling awaits native-speaker review.",
    "Both patterns keep **ga da** plus an infinitive. A direct example with a purpose clause is **Par controłar a vitima, prima ti ga da far n’ispesion dea scena par star sicuri.** (To check the victim, you must first survey the scene to ensure your safety.)"
   ],
   "ex": [
    [
     "In ogni caso ti ga da prenotar par tełefono diretamente co ła compagnia.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Te dovarisi scegliar el to programa aereo Frequent Flyer atentamente.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "Pa rapresentar na operasión del genere se ga da slongar ła riga.",
     "To represent such an operation, the line must be extended."
    ],
    [
     "El termine latitùdene giografica ga da eser doparà co atension.",
     "Geographic latitude must be used with care."
    ],
    [
     "Par controłar a vitima, prima ti ga da far n’ispesion dea scena par star sicuri.",
     "To check the victim, you must first survey the scene to ensure your safety."
    ]
   ],
   "drills": [
    [
     "Say in Venetian: In all cases, you must book by phone directly with the airline.",
     [
      "In ogni caso ti ga da prenotar par tełefono diretamente co ła compagnia.",
      "In ogni caso ti ga da prenotar par tełefono diretamente co ła compagnia"
     ]
    ],
    [
     "Say in Venetian: You should choose your Frequent Flyer airline in an alliance carefully.",
     [
      "Te dovarisi scegliar el to programa aereo Frequent Flyer atentamente.",
      "Te dovarisi scegliar el to programa aereo Frequent Flyer atentamente"
     ]
    ],
    [
     "Say in Venetian: To represent such an operation, the line must be extended.",
     [
      "Pa rapresentar na operasión del genere se ga da slongar ła riga.",
      "Pa rapresentar na operasión del genere se ga da slongar ła riga"
     ]
    ],
    [
     "Say in Venetian: Geographic latitude must be used with care.",
     [
      "El termine latitùdene giografica ga da eser doparà co atension.",
      "El termine latitùdene giografica ga da eser doparà co atension"
     ]
    ],
    [
     "Say in Venetian: To check the victim, you must first survey the scene to ensure your safety.",
     [
      "Par controłar a vitima, prima ti ga da far n’ispesion dea scena par star sicuri.",
      "Par controłar a vitima, prima ti ga da far n’ispesion dea scena par star sicuri"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Cossa gò da far?",
   "lines": [
    [
     "A",
     "Creo che'l sipia cuel che gò da far.",
     "I guess it's what I have to do."
    ],
    [
     "B",
     "In ogni caso ti ga da prenotar par tełefono diretamente co ła compagnia.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "A",
     "Łora parché gheto dito a'l Tom de farlo?",
     "So why did you tell Tom to do it?"
    ],
    [
     "B",
     "Te dovarisi scegliar el to programa aereo Frequent Flyer atentamente.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "A",
     "El termine latitùdene giografica ga da eser doparà co atension.",
     "Geographic latitude must be used with care."
    ],
    [
     "B",
     "Par controłar a vitima, prima ti ga da far n’ispesion dea scena par star sicuri.",
     "To check the victim, you must first survey the scene to ensure your safety."
    ]
   ],
   "qs": [
    {
     "q": "How does B say the booking should be done?",
     "a": [
      "By phone directly with the airline",
      "By phone"
     ]
    },
    {
     "q": "What does B say to do carefully?",
     "a": [
      "Choose the Frequent Flyer programme",
      "Choose your airline programme"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short set of instructions in Venetian, 4 to 5 sentences, for a traveller. Address the traveller directly in some sentences and write others in an impersonal way. Say that the traveller must book by phone, should choose a programme carefully and that care is needed. A good answer of 80 to 150 words would also add English notes on register.",
   "sub": "A good answer uses ti ga da or te dovarisi for direct advice and ga da or se ga da for impersonal instruction.",
   "use": [
    "prenotar",
    "atension",
    "scegliar"
   ],
   "model": [
    "In ogni caso ti ga da prenotar par tełefono diretamente co ła compagnia. Te dovarisi scegliar el to programa aereo Frequent Flyer atentamente. El termine latitùdene giografica ga da eser doparà co atension.",
    "The model gives two direct instructions to the traveller and one impersonal instruction."
   ]
  },
  "situations": [
   {
    "prompt": "You write travel advice addressed directly to one traveller: in all cases they must book by phone directly with the airline.",
    "criteria": [
     "Addresses the reader with ti ga da",
     "Uses prenotar with the infinitive"
    ],
    "model": [
     "In ogni caso ti ga da prenotar par tełefono diretamente co ła compagnia.",
     "In all cases, you must book by phone directly with the airline."
    ],
    "evidence": [
     "In ogni caso ti ga da prenotar par tełefono diretamente co ła compagnia.",
     "In all cases, you must book by phone directly with the airline."
    ]
   },
   {
    "prompt": "In a reference text, state impersonally that the line must be extended to represent such an operation.",
    "criteria": [
     "Uses se ga da with an infinitive",
     "Nobody is addressed"
    ],
    "model": [
     "Pa rapresentar na operasión del genere se ga da slongar ła riga.",
     "To represent such an operation, the line must be extended."
    ],
    "evidence": [
     "Pa rapresentar na operasión del genere se ga da slongar ła riga.",
     "To represent such an operation, the line must be extended."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "In altre parołe: summarising and paraphrasing",
  "goal": "I can sum up a point and restate it with Quindi, In altre parołe, Infine and In breve.",
  "can": [
   "I can restate an idea with In altre parołe.",
   "I can mark a result with Quindi and Come risultato.",
   "I can close a text with Infine and In breve."
  ],
  "words": [
   [
    "quindi",
    "thus",
    "adv"
   ],
   [
    "in altre parołe",
    "in other words",
    "phrase"
   ],
   [
    "infine",
    "finally",
    "adv"
   ],
   [
    "in breve",
    "in short",
    "phrase"
   ],
   [
    "come risultato",
    "as a result",
    "phrase"
   ],
   [
    "par questo",
    "for this reason",
    "phrase"
   ],
   [
    "sotoinsieme",
    "subset",
    "n"
   ],
   [
    "vegetassion",
    "vegetation",
    "n"
   ],
   [
    "ambienti",
    "environments",
    "n"
   ],
   [
    "modo",
    "way",
    "n"
   ],
   [
    "viajo",
    "trip",
    "n"
   ]
  ],
  "grammar": {
   "title": "Connectors for summarising and paraphrasing",
   "summary": "In altre parołe, ła pragmatica ła conete linguajo e asión means In other words, pragmatics link language to action.",
   "body": [
    "To restate an idea, begin with **In altre parołe,** as in **In altre parołe, ła pragmatica ła conete linguajo e asión.** (In other words, pragmatics link language to action.) The phrase signals that what follows says the same thing in a clearer way.",
    "To draw a conclusion, use **quindi** or **come risultato**. **I numeri reałi quindi i xe un sotoinsieme dei numeri complesi.** (Thus the real numbers are a subset of the complex numbers.) shows quindi inside the clause, and **Come risultato, i ambienti umidi i ghe permete a na vegetassion łussuregiante de cressèr.** (As a result, wet environments allow for lush vegetation to grow.) opens with it.",
    "To give a reason, the corpus has **Par questo i ga studià matematica, fisica, chimica, biołogia e mecanica.** (Thus they studied mathematics, physics, chemistry, biology and mechanics.)",
    "To close, use **Infine** for the last item, as in **Infine l’ultimo xe inportante pa capìr a strutura a larga scała del cosmo.** (Finally, the latter is important for the understanding of the large-scale structure of the cosmos.) Use **In breve** for a short summing up: **In breve, doparar ła to machina xe un gran modo de far un viajo ma raramente un modo de “canpegiar”.** (In short, using your car is a great way to take a road trip but seldom in itself a way to camp.)"
   ],
   "ex": [
    [
     "In altre parołe, ła pragmatica ła conete linguajo e asión.",
     "In other words, pragmatics link language to action."
    ],
    [
     "I numeri reałi quindi i xe un sotoinsieme dei numeri complesi.",
     "Thus the real numbers are a subset of the complex numbers."
    ],
    [
     "Come risultato, i ambienti umidi i ghe permete a na vegetassion łussuregiante de cressèr.",
     "As a result, wet environments allow for lush vegetation to grow."
    ],
    [
     "Par questo i ga studià matematica, fisica, chimica, biołogia e mecanica.",
     "Thus they studied mathematics, physics, chemistry, biology and mechanics."
    ],
    [
     "Infine l’ultimo xe inportante pa capìr a strutura a larga scała del cosmo.",
     "Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "In breve, doparar ła to machina xe un gran modo de far un viajo ma raramente un modo de “canpegiar”.",
     "In short, using your car is a great way to take a road trip but seldom in itself a way to camp."
    ]
   ],
   "drills": [
    [
     "Say in Venetian: In other words, pragmatics link language to action.",
     [
      "In altre parołe, ła pragmatica ła conete linguajo e asión.",
      "In altre parołe, ła pragmatica ła conete linguajo e asión"
     ]
    ],
    [
     "Say in Venetian: Thus the real numbers are a subset of the complex numbers.",
     [
      "I numeri reałi quindi i xe un sotoinsieme dei numeri complesi.",
      "I numeri reałi quindi i xe un sotoinsieme dei numeri complesi"
     ]
    ],
    [
     "Say in Venetian: As a result, wet environments allow for lush vegetation to grow.",
     [
      "Come risultato, i ambienti umidi i ghe permete a na vegetassion łussuregiante de cressèr.",
      "Come risultato, i ambienti umidi i ghe permete a na vegetassion łussuregiante de cressèr"
     ]
    ],
    [
     "Say in Venetian: Thus they studied mathematics, physics, chemistry, biology and mechanics.",
     [
      "Par questo i ga studià matematica, fisica, chimica, biołogia e mecanica.",
      "Par questo i ga studià matematica, fisica, chimica, biołogia e mecanica"
     ]
    ],
    [
     "Say in Venetian: Finally, the latter is important for the understanding of the large-scale structure of the cosmos.",
     [
      "Infine l’ultimo xe inportante pa capìr a strutura a larga scała del cosmo.",
      "Infine l’ultimo xe inportante pa capìr a strutura a larga scała del cosmo"
     ]
    ],
    [
     "Say in Venetian: In short, using your car is a great way to take a road trip but seldom in itself a way to camp.",
     [
      "In breve, doparar ła to machina xe un gran modo de far un viajo ma raramente un modo de “canpegiar”.",
      "In breve, doparar ła to machina xe un gran modo de far un viajo ma raramente un modo de “canpegiar”"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Un riassunto",
   "lines": [
    [
     "A",
     "In altre parołe, ła pragmatica ła conete linguajo e asión.",
     "In other words, pragmatics link language to action."
    ],
    [
     "B",
     "I numeri reałi quindi i xe un sotoinsieme dei numeri complesi.",
     "Thus the real numbers are a subset of the complex numbers."
    ],
    [
     "A",
     "Come risultato, i ambienti umidi i ghe permete a na vegetassion łussuregiante de cressèr.",
     "As a result, wet environments allow for lush vegetation to grow."
    ],
    [
     "B",
     "Par questo i ga studià matematica, fisica, chimica, biołogia e mecanica.",
     "Thus they studied mathematics, physics, chemistry, biology and mechanics."
    ],
    [
     "A",
     "Infine l’ultimo xe inportante pa capìr a strutura a larga scała del cosmo.",
     "Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "B",
     "In breve, doparar ła to machina xe un gran modo de far un viajo ma raramente un modo de “canpegiar”.",
     "In short, using your car is a great way to take a road trip but seldom in itself a way to camp."
    ]
   ],
   "qs": [
    {
     "q": "What do wet environments allow?",
     "a": [
      "Lush vegetation to grow",
      "Lush vegetation"
     ]
    },
    {
     "q": "Which subjects did they study?",
     "a": [
      "Mathematics, physics, chemistry, biology and mechanics",
      "Maths, physics, chemistry, biology and mechanics"
     ]
    }
   ]
  },
  "text": {
   "title": "Un testo in tre parti",
   "kind": "Article",
   "paras": [
    [
     "In altre parołe, ła pragmatica ła conete linguajo e asión. Infine l’ultimo xe inportante pa capìr a strutura a larga scała del cosmo.",
     "In other words, pragmatics link language to action. Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "I numeri reałi quindi i xe un sotoinsieme dei numeri complesi. Come risultato, i ambienti umidi i ghe permete a na vegetassion łussuregiante de cressèr.",
     "Thus the real numbers are a subset of the complex numbers. As a result, wet environments allow for lush vegetation to grow."
    ],
    [
     "Par questo i ga studià matematica, fisica, chimica, biołogia e mecanica. In breve, doparar ła to machina xe un gran modo de far un viajo ma raramente un modo de “canpegiar”.",
     "Thus they studied mathematics, physics, chemistry, biology and mechanics. In short, using your car is a great way to take a road trip but seldom in itself a way to camp."
    ]
   ],
   "qs": [
    {
     "q": "What does pragmatics link?",
     "a": [
      "Language to action",
      "Language and action"
     ]
    },
    {
     "q": "What is the real numbers' relation to the complex numbers?",
     "a": [
      "A subset",
      "They are a subset"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short summary in Venetian of four to six sentences, 80 to 150 words if you add English notes, in which you restate one point, state a result and close the text. Use In altre parołe to restate, quindi or come risultato for the result, and infine or in breve to end.",
   "sub": "A good answer restates an idea with in altre parołe, marks a result and finishes with a closing connector.",
   "use": [
    "quindi",
    "infine",
    "in breve"
   ],
   "model": [
    "In altre parołe, ła pragmatica ła conete linguajo e asión. I numeri reałi quindi i xe un sotoinsieme dei numeri complesi. Come risultato, i ambienti umidi i ghe permete a na vegetassion łussuregiante de cressèr. Infine l’ultimo xe inportante pa capìr a strutura a larga scała del cosmo. In breve, doparar ła to machina xe un gran modo de far un viajo ma raramente un modo de “canpegiar”.",
    "The model restates, concludes, gives a result and closes with infine."
   ]
  }
 }
]);
