import { advBlock } from './_adv.js';

// Asturian B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AST_2 = advBlock('ast', 27, [
 {
  "level": "A2",
  "title": "Informal and polite: inviting and refusing",
  "goal": "Invite a friend and refuse politely using the informal second-person forms.",
  "can": [
   "Invite someone with ¿Apetezte venir al baile?",
   "Refuse politely with Lo siento, nun pues quedar.",
   "Recognise informal tú forms such as tas, tienes and precises"
  ],
  "words": [
   [
    "Lo siento",
    "I'm sorry",
    "phrase"
   ],
   [
    "quedar",
    "to stay",
    "v"
   ],
   [
    "apetezte",
    "it appeals to you, used to invite someone",
    "v"
   ],
   [
    "baile",
    "dance",
    "n"
   ],
   [
    "venir",
    "to come",
    "v"
   ],
   [
    "daquién",
    "someone",
    "phrase"
   ],
   [
    "escribir",
    "to write",
    "v"
   ],
   [
    "opinión",
    "opinion",
    "n"
   ],
   [
    "traseru",
    "butt, back part",
    "n"
   ],
   [
    "benseique",
    "definitely",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Informal address and polite refusals",
   "summary": "Between friends Asturian uses the informal tú forms, as in ¿Tas fartu d'ello? (Are you sick of it?).",
   "body": [
    "When you talk to a friend you use the informal second person singular, the tú forms of the verb. The examples show **tas**, **tienes**, **precises**, **pues** and **vinisti**: **¿Tas fartu d'ello?** means Are you sick of it?",
    "An invitation to a friend can be softened with **apetezte**: **¿Apetezte venir al baile?** means How would you like to go to a dance? It asks what the other person wants instead of giving an order.",
    "To refuse politely, start with **Lo siento** (I'm sorry) and then give the reason: **Lo siento, nun pues quedar.** means I'm sorry, I can't stay. The sentence **Tienes que dir a chucate** shows a direct statement of obligation, which is natural between friends.",
    "Compare the blunt command **¡Llevanta'l traseru y fai daqué!** (Get off your butt and do something!). A bare command like this is a very familiar way of speaking; the invitation with **apetezte** and the apology with **Lo siento** are the gentler choices."
   ],
   "ex": [
    [
     "¿Tas fartu d'ello?",
     "Are you sick of it?"
    ],
    [
     "¿Apetezte venir al baile?",
     "How would you like to go to a dance?"
    ],
    [
     "Lo siento, nun pues quedar.",
     "I'm sorry, I can't stay."
    ],
    [
     "¡Llevanta'l traseru y fai daqué!",
     "Get off your butt and do something!"
    ],
    [
     "Tienes que dir a chucate.",
     "You need to get to bed."
    ],
    [
     "¿Vinisti equí con daquién?",
     "Did you come here with someone?"
    ]
   ],
   "drills": [
    [
     "Say in Asturian: Are you sick of it?",
     [
      "¿Tas fartu d'ello?"
     ]
    ],
    [
     "Invite a friend: How would you like to go to a dance?",
     [
      "¿Apetezte venir al baile?"
     ]
    ],
    [
     "Refuse politely: I'm sorry, I can't stay.",
     [
      "Lo siento, nun pues quedar."
     ]
    ],
    [
     "Ask a friend: Did you come here with someone?",
     [
      "¿Vinisti equí con daquién?"
     ]
    ],
    [
     "Tell a friend: You need to get to bed.",
     [
      "Tienes que dir a chucate."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Un baile",
   "lines": [
    [
     "A",
     "¿Apetezte venir al baile?",
     "How would you like to go to a dance?"
    ],
    [
     "B",
     "Lo siento. Tengo que escribir esto.",
     "I'm sorry. I need to write this."
    ],
    [
     "A",
     "¿Tas fartu d'ello?",
     "Are you sick of it?"
    ],
    [
     "B",
     "Nun yera una idea estúpida.",
     "It wasn't a stupid idea."
    ],
    [
     "A",
     "¡Llevanta'l traseru y fai daqué!",
     "Get off your butt and do something!"
    ],
    [
     "B",
     "Ye más fácil pasalo bien que trabayar.",
     "It's easier to have fun than to work."
    ],
    [
     "A",
     "¡Benseique!",
     "Definitely!"
    ]
   ],
   "qs": [
    {
     "q": "What does A invite B to?",
     "a": [
      "a dance",
      "to go to a dance"
     ]
    },
    {
     "q": "Why does B say sorry?",
     "a": [
      "B needs to write something",
      "has to write"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend. Invite the friend to a dance and then refuse politely another invitation, giving a reason. Use the informal tú forms and one polite phrase. Write about 80 words.",
   "sub": "An invitation with apetezte, a polite apology with Lo siento, and a reason.",
   "use": [
    "baile",
    "Lo siento"
   ],
   "model": [
    "¿Apetezte venir al baile? ¿Vinisti equí con daquién? Lo siento, nun pues quedar. Tengo que escribir esto.",
    "It invites with apetezte, asks a friendly question and refuses with Lo siento and a reason."
   ]
  },
  "situations": [
   {
    "prompt": "You want to ask a friend whether they would like to come to a dance, as a gentle question rather than an order.",
    "criteria": [
     "Uses the softened invitation apetezte",
     "Phrased as a question about what the friend wants"
    ],
    "model": [
     "¿Apetezte venir al baile?",
     "How would you like to go to a dance?"
    ],
    "evidence": [
     "¿Apetezte venir al baile?",
     "How would you like to go to a dance?"
    ]
   },
   {
    "prompt": "A friend asks you to stay, but you cannot. Decline politely, opening with an apology.",
    "criteria": [
     "Opens with Lo siento",
     "Then gives the refusal that you cannot stay"
    ],
    "model": [
     "Lo siento, nun pues quedar.",
     "I'm sorry, I can't stay."
    ],
    "evidence": [
     "Lo siento, nun pues quedar.",
     "I'm sorry, I can't stay."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: tú and the impersonal voice",
  "goal": "Choose between a direct informal address to the reader and a distant impersonal style.",
  "can": [
   "Address a reader directly with tú forms such as quies and puedes",
   "Write distantly with impersonal forms such as dizse and atopáronse",
   "Link formal sentences with Sicasí and Además"
  ],
  "words": [
   [
    "Sicasí",
    "however",
    "adv"
   ],
   [
    "Además",
    "also, besides",
    "adv"
   ],
   [
    "opciones",
    "options",
    "n"
   ],
   [
    "rexón",
    "region",
    "n"
   ],
   [
    "declaró",
    "declared",
    "v"
   ],
   [
    "restos",
    "remains",
    "n"
   ],
   [
    "firíes",
    "injuries, wounds",
    "n"
   ],
   [
    "graves",
    "serious",
    "adj"
   ],
   [
    "conmemorar",
    "to commemorate",
    "v"
   ],
   [
    "victoria",
    "victory",
    "n"
   ],
   [
    "asegúrate",
    "make sure",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register: speaking to you or about the facts",
   "summary": "Informal writing speaks to the reader, as in Si quies viaxar alredor del mundu (If you want to travel around the world), while formal writing states facts without a person, as in Dizse qu'en 1649 (It is said that in 1649).",
   "body": [
    "Informal register addresses the reader directly with tú forms. In **Si quies viaxar alredor del mundu nel Hemisferiu Sur, hai menos opciones de vuelos y destinos porque nun hai rutes tresoceániques** the writer says **quies** (you want). The example **puedes topalo de munchos tipos na to rexón** uses **puedes** and **to** (your) in the same way.",
    "Informal advice can also be a direct command: **asegúrate de pronunciar r y rr de manera distinta** (make sure to pronounce r and rr differently). Notice that this sentence still opens with the connector **Además**, so a friendly tone and a clear structure can go together.",
    "Formal register removes the person. **Atopáronse restos de sistemes d’alcantarelláu** (remains of sewage systems were found) and **Dizse qu'en 1649 Zhabdrung Ngawang Namgyel creó'l fuerte** (it is said that in 1649 ... created the fortress) use se with the verb and name no finder or speaker.",
    "Both registers use contrast connectors. **Sicasí, el conductor llevó firíes graves na cabeza** shows **Sicasí** opening a sentence to mark a contrast with what came before. Choose the register first, then keep it the same through the whole text."
   ],
   "ex": [
    [
     "Si quies viaxar alredor del mundu nel Hemisferiu Sur, hai menos opciones de vuelos y destinos porque nun hai rutes tresoceániques.",
     "If you want to fly around the world completely in the Southern Hemisphere, the choice of flights and destinations is limited due to the lack of transoceanic routes."
    ],
    [
     "El café ye ún de los bienes más comerciales, puedes topalo de munchos tipos na to rexón.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "Dizse qu'en 1649 Zhabdrung Ngawang Namgyel creó'l fuerte pa conmemorar la so victoria escontra les fuerces tibetano-mongoles.",
     "It is said that in 1649, Zhabdrung Ngawang Namgyel created the fortress to commemorate his victory against the Tibetan-Mongol forces."
    ],
    [
     "Atopáronse restos de sistemes d’alcantarelláu nes cases de les ciudaes minoiques de Creta y Santorini.",
     "Remains of sewage systems have been found in the houses of the Minoan cities of Crete and Santorini in Greece."
    ],
    [
     "Sicasí, el conductor llevó firíes graves na cabeza.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "Además, asegúrate de pronunciar r y rr de manera distinta: caro quier dicir querío y carro significa carru.",
     "Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot."
    ]
   ],
   "drills": [
    [
     "Say in Asturian: However, the driver sustained serious injuries to the head.",
     [
      "Sicasí, el conductor llevó firíes graves na cabeza."
     ]
    ],
    [
     "Say in Asturian (informal, to a reader): Coffee is one of the world's most traded commodities, and you can probably find many types in your home region.",
     [
      "El café ye ún de los bienes más comerciales, puedes topalo de munchos tipos na to rexón."
     ]
    ],
    [
     "Say in Asturian (impersonal, formal): Remains of sewage systems have been found in the houses of the Minoan cities of Crete and Santorini in Greece.",
     [
      "Atopáronse restos de sistemes d’alcantarelláu nes cases de les ciudaes minoiques de Creta y Santorini."
     ]
    ],
    [
     "Say in Asturian (impersonal, formal): It is said that in 1649, Zhabdrung Ngawang Namgyel created the fortress to commemorate his victory against the Tibetan-Mongol forces.",
     [
      "Dizse qu'en 1649 Zhabdrung Ngawang Namgyel creó'l fuerte pa conmemorar la so victoria escontra les fuerces tibetano-mongoles."
     ]
    ],
    [
     "Say in Asturian (informal advice): Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot.",
     [
      "Además, asegúrate de pronunciar r y rr de manera distinta: caro quier dicir querío y carro significa carru."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Dos voces",
   "lines": [
    [
     "A",
     "¿Qué escueyiesti?",
     "What did you choose?"
    ],
    [
     "B",
     "Si quies viaxar alredor del mundu nel Hemisferiu Sur, hai menos opciones de vuelos y destinos porque nun hai rutes tresoceániques.",
     "If you want to fly around the world completely in the Southern Hemisphere, the choice of flights and destinations is limited due to the lack of transoceanic routes."
    ],
    [
     "A",
     "Sicasí, sigue les recomendaciones, respeta les señales y tate sollerte coles midides de seguridá.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "B",
     "Además, asegúrate de pronunciar r y rr de manera distinta: caro quier dicir querío y carro significa carru.",
     "Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot."
    ],
    [
     "A",
     "Nun yera una idea estúpida.",
     "It wasn't a stupid idea."
    ],
    [
     "B",
     "¡Benseique!",
     "Definitely!"
    ]
   ],
   "qs": [
    {
     "q": "Does B speak to A in an informal or an impersonal way?",
     "a": [
      "informal",
      "informal, with tú forms"
     ]
    },
    {
     "q": "Which word opens A's warning about safety?",
     "a": [
      "Sicasí",
      "however"
     ]
    }
   ]
  },
  "text": {
   "title": "Dos maneres d'escribir",
   "kind": "Article",
   "paras": [
    [
     "Atopáronse restos de sistemes d’alcantarelláu nes cases de les ciudaes minoiques de Creta y Santorini. Sicasí, el conductor llevó firíes graves na cabeza.",
     "Remains of sewage systems have been found in the houses of the Minoan cities of Crete and Santorini in Greece. However, the driver sustained serious injuries to the head."
    ],
    [
     "Dizse qu'en 1649 Zhabdrung Ngawang Namgyel creó'l fuerte pa conmemorar la so victoria escontra les fuerces tibetano-mongoles.",
     "It is said that in 1649, Zhabdrung Ngawang Namgyel created the fortress to commemorate his victory against the Tibetan-Mongol forces."
    ],
    [
     "El café ye ún de los bienes más comerciales, puedes topalo de munchos tipos na to rexón. Además, asegúrate de pronunciar r y rr de manera distinta: caro quier dicir querío y carro significa carru.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region. Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph speaks to the reader directly?",
     "a": [
      "the third",
      "the third paragraph"
     ]
    },
    {
     "q": "What did Zhabdrung Ngawang Namgyel create in 1649?",
     "a": [
      "the fortress",
      "a fortress"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about travel twice. First write two or three sentences to a friend, speaking directly to them. Then write two or three sentences in an impersonal, formal style. Use at least one connector. Write about 80 to 100 words.",
   "sub": "One passage with tú forms, one passage with se and no person, and a connector such as Sicasí or Además.",
   "use": [
    "Sicasí",
    "Además",
    "opciones"
   ],
   "model": [
    "Si quies viaxar alredor del mundu nel Hemisferiu Sur, hai menos opciones de vuelos y destinos porque nun hai rutes tresoceániques. Además, asegúrate de pronunciar r y rr de manera distinta: caro quier dicir querío y carro significa carru. Atopáronse restos de sistemes d’alcantarelláu nes cases de les ciudaes minoiques de Creta y Santorini. Sicasí, el conductor llevó firíes graves na cabeza.",
    "The first two sentences address the reader with tú forms and Además; the last two are impersonal and use Sicasí."
   ]
  },
  "situations": [
   {
    "prompt": "In a friendly informal text addressed directly to the reader, say that coffee is one of the most traded goods and they can probably find many types in their home region.",
    "criteria": [
     "Addresses the reader with a tú form (puedes)",
     "Uses the possessive to for their region"
    ],
    "model": [
     "El café ye ún de los bienes más comerciales, puedes topalo de munchos tipos na to rexón.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    "evidence": [
     "El café ye ún de los bienes más comerciales, puedes topalo de munchos tipos na to rexón.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ]
   },
   {
    "prompt": "In a formal archaeological report, state impersonally that remains of sewage systems were found in the houses of Minoan cities.",
    "criteria": [
     "Uses se with the verb, naming no one",
     "No tú form"
    ],
    "model": [
     "Atopáronse restos de sistemes d’alcantarelláu nes cases de les ciudaes minoiques de Creta y Santorini.",
     "Remains of sewage systems have been found in the houses of the Minoan cities of Crete and Santorini in Greece."
    ],
    "evidence": [
     "Atopáronse restos de sistemes d’alcantarelláu nes cases de les ciudaes minoiques de Creta y Santorini.",
     "Remains of sewage systems have been found in the houses of the Minoan cities of Crete and Santorini in Greece."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing data and trends: figures and change",
  "goal": "Describe amounts, proportions and change over time with precise figures.",
  "can": [
   "Give an approximate figure with alredor de",
   "Describe growth with medró esponencialmente and a time frame such as nos últimos 20 años",
   "State a proportion with un terciu and el 93% de la población"
  ],
  "words": [
   [
    "alredor de",
    "about, around",
    "prep"
   ],
   [
    "medró",
    "grew",
    "v"
   ],
   [
    "esponencialmente",
    "exponentially",
    "adv"
   ],
   [
    "númberu",
    "number",
    "n"
   ],
   [
    "terciu",
    "third",
    "n"
   ],
   [
    "población",
    "population",
    "n"
   ],
   [
    "accesu",
    "access",
    "n"
   ],
   [
    "marcó",
    "scored, marked",
    "v"
   ],
   [
    "partíos",
    "matches",
    "n"
   ],
   [
    "llonxanu",
    "far, distant",
    "adj"
   ],
   [
    "área",
    "area",
    "n"
   ],
   [
    "dende entós",
    "since then",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Figures, proportions and trends",
   "summary": "Give an approximate figure with alredor de, as in La corteya tien alredor de 70 km d’espesor (The crust is about 70 km thick).",
   "body": [
    "Approximate figures use **alredor de** before the number: **La corteya tien alredor de 70 km d’espesor nel llau más cercanu y de 100 km nel más llonxanu** (about 70 km thick on the near side and 100 km on the far side). The second figure repeats **de** without repeating the verb.",
    "Change over a period is framed by **nos últimos 20 años** or **dende entós**, and the verb is in the simple past. **Nos últimos 20 años, el númberu d’opciones ... medró esponencialmente** says the number grew exponentially; **Dende entós, el brasileñu xugó 53 partíos ... y marcó 24 goles** counts two results since then.",
    "Proportions are expressed with a noun phrase. **un terciu** (one third) appears in **de la qu'un terciu correspuende a zones acuátiques o pantanoses**, and **el 93% de la población tien accesu a internet** gives a percentage of the population.",
    "A precise description combines a total, a part and a time frame. **Los Sundarbans estiéndense per un área de 3 850 km2** gives the total area, and the relative clause adds the part. Keep the figures exactly as they are in the source and add nothing the data do not show."
   ],
   "ex": [
    [
     "Nos últimos 20 años, el númberu d’opciones pa neños na zona de viviendes de Charlotte medró esponencialmente.",
     "In the past 20 years, the amount of child-friendly options in Uptown Charlotte has grown exponentially."
    ],
    [
     "La corteya tien alredor de 70 km d’espesor nel llau más cercanu y de 100 km nel más llonxanu.",
     "The crust is about 70 km thick on the near side and 100 km thick on the far side."
    ],
    [
     "Dende entós, el brasileñu xugó 53 partíos col equipu en toles competiciones y marcó 24 goles.",
     "Since then, the Brazilian has featured in 53 matches for the club in all competitions and has scored 24 goals."
    ],
    [
     "Gracies a los enllaces submarinos de cable de fibra óptico y al internet per satélite, Groenlandia ta bien conectada y el 93% de la población tien accesu a internet.",
     "Thanks to undersea fiber optic cable links to Europe and broadband satellite, Greenland is well connected with 93% of the population having internet access."
    ],
    [
     "Los Sundarbans estiéndense per un área de 3 850 km2, de la qu'un terciu correspuende a zones acuátiques o pantanoses.",
     "The Sundarbans cover an area of 3,850 km², of which about one-third is covered in water/marsh areas."
    ]
   ],
   "drills": [
    [
     "Say in Asturian: In the past 20 years, the amount of child-friendly options in Uptown Charlotte has grown exponentially.",
     [
      "Nos últimos 20 años, el númberu d’opciones pa neños na zona de viviendes de Charlotte medró esponencialmente."
     ]
    ],
    [
     "Say in Asturian: The crust is about 70 km thick on the near side and 100 km thick on the far side.",
     [
      "La corteya tien alredor de 70 km d’espesor nel llau más cercanu y de 100 km nel más llonxanu."
     ]
    ],
    [
     "Say in Asturian: Since then, the Brazilian has featured in 53 matches for the club in all competitions and has scored 24 goals.",
     [
      "Dende entós, el brasileñu xugó 53 partíos col equipu en toles competiciones y marcó 24 goles."
     ]
    ],
    [
     "Say in Asturian: The Sundarbans cover an area of 3,850 km², of which about one-third is covered in water/marsh areas.",
     [
      "Los Sundarbans estiéndense per un área de 3 850 km2, de la qu'un terciu correspuende a zones acuátiques o pantanoses."
     ]
    ],
    [
     "Say in Asturian: Thanks to undersea fiber optic cable links to Europe and broadband satellite, Greenland is well connected with 93% of the population having internet access.",
     [
      "Gracies a los enllaces submarinos de cable de fibra óptico y al internet per satélite, Groenlandia ta bien conectada y el 93% de la población tien accesu a internet."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Les cifres",
   "lines": [
    [
     "A",
     "¿Qué amosó l’informe?",
     "What did the report show?"
    ],
    [
     "B",
     "L’informe amosó que los resultaos de los test medraran a una velocidá improbable y argumentaron que la escuela detectara problemes internamente pero nun actuara.",
     "The report showed test scores had increased implausibly fast, and alleged the school internally detected problems but didn't act on the findings."
    ],
    [
     "A",
     "¿Qué marcó el brasileñu?",
     "What did the Brazilian score?"
    ],
    [
     "B",
     "Dende entós, el brasileñu xugó 53 partíos col equipu en toles competiciones y marcó 24 goles.",
     "Since then, the Brazilian has featured in 53 matches for the club in all competitions and has scored 24 goals."
    ],
    [
     "A",
     "¿Y Groenlandia?",
     "And Greenland?"
    ],
    [
     "B",
     "Gracies a los enllaces submarinos de cable de fibra óptico y al internet per satélite, Groenlandia ta bien conectada y el 93% de la población tien accesu a internet.",
     "Thanks to undersea fiber optic cable links to Europe and broadband satellite, Greenland is well connected with 93% of the population having internet access."
    ]
   ],
   "qs": [
    {
     "q": "How many goals did the Brazilian score?",
     "a": [
      "24",
      "24 goals"
     ]
    },
    {
     "q": "What share of Greenland's population has internet access?",
     "a": [
      "93%",
      "93 percent"
     ]
    }
   ]
  },
  "text": {
   "title": "Númberos y cambéu",
   "kind": "Article",
   "paras": [
    [
     "La corteya tien alredor de 70 km d’espesor nel llau más cercanu y de 100 km nel más llonxanu. Los Sundarbans estiéndense per un área de 3 850 km2, de la qu'un terciu correspuende a zones acuátiques o pantanoses.",
     "The crust is about 70 km thick on the near side and 100 km thick on the far side. The Sundarbans cover an area of 3,850 km², of which about one-third is covered in water/marsh areas."
    ],
    [
     "Nos últimos 20 años, el númberu d’opciones pa neños na zona de viviendes de Charlotte medró esponencialmente.",
     "In the past 20 years, the amount of child-friendly options in Uptown Charlotte has grown exponentially."
    ],
    [
     "Dende entós, el brasileñu xugó 53 partíos col equipu en toles competiciones y marcó 24 goles. Gracies a los enllaces submarinos de cable de fibra óptico y al internet per satélite, Groenlandia ta bien conectada y el 93% de la población tien accesu a internet.",
     "Since then, the Brazilian has featured in 53 matches for the club in all competitions and has scored 24 goals. Thanks to undersea fiber optic cable links to Europe and broadband satellite, Greenland is well connected with 93% of the population having internet access."
    ]
   ],
   "qs": [
    {
     "q": "How thick is the crust on the far side?",
     "a": [
      "100 km",
      "about 100 km"
     ]
    },
    {
     "q": "What grew exponentially in the past 20 years?",
     "a": [
      "the number of options for children in Charlotte",
      "the number of child-friendly options"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short data summary of 80 to 150 words. Give one approximate figure, one proportion and one change over a period of time, using the structures of this unit. Keep each figure exact.",
   "sub": "An approximate figure with alredor de, a proportion with terciu or a percentage, and a trend with medró and a time frame.",
   "use": [
    "alredor de",
    "medró",
    "población"
   ],
   "model": [
    "La corteya tien alredor de 70 km d’espesor nel llau más cercanu y de 100 km nel más llonxanu. Los Sundarbans estiéndense per un área de 3 850 km2, de la qu'un terciu correspuende a zones acuátiques o pantanoses. Nos últimos 20 años, el númberu d’opciones pa neños na zona de viviendes de Charlotte medró esponencialmente. Gracies a los enllaces submarinos de cable de fibra óptico y al internet per satélite, Groenlandia ta bien conectada y el 93% de la población tien accesu a internet.",
    "It gives an approximate figure, a proportion, a trend with a time frame and a percentage of the population."
   ]
  }
 }
]);
