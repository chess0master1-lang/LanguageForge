import { advBlock } from './_adv.js';

// Friulian B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FUR = advBlock('fur', 18, [
 {
  "level": "A1",
  "title": "Bisugne e covente: needs and likes",
  "goal": "Say that you need something, that something is or is not necessary, and that something pleases someone.",
  "can": [
   "Say what someone needs with âs bisugne di",
   "Say what is or is not necessary with al covente and nol covente",
   "Say that something pleased someone with i plaseve"
  ],
  "words": [
   [
    "bisugne",
    "need",
    "n"
   ],
   [
    "covente",
    "is needed",
    "v"
   ],
   [
    "coventave",
    "was needed",
    "v"
   ],
   [
    "plaseve",
    "pleased, was liked",
    "v"
   ],
   [
    "cjalave",
    "watched",
    "v"
   ],
   [
    "sivile",
    "whistle (command)",
    "v"
   ],
   [
    "par fuarce",
    "necessarily",
    "phrase"
   ],
   [
    "lâts",
    "lakes",
    "n"
   ],
   [
    "arcipelacs",
    "archipelagos",
    "n"
   ],
   [
    "intaiât",
    "carved, inscribed",
    "adj"
   ],
   [
    "statût",
    "charter, statute",
    "n"
   ],
   [
    "insediament",
    "settlement",
    "n"
   ],
   [
    "viodi",
    "to see",
    "v"
   ]
  ],
  "grammar": {
   "title": "Saying what you need and what pleases you",
   "summary": "To say that someone needs something, use avê bisugne di: Se tu âs bisugne di alc, sivile (If you need anything, just whistle).",
   "body": [
    "Friulian says “to need” as “to have need of”: the verb avê plus **bisugne di** plus the thing. The inscription in the example reads **Se tu âs bisugne di alc, sivile**: tu âs is “you have”, bisugne di alc is “need of something”, and sivile is a command, “whistle”.",
    "When you want to say that something is necessary without naming who needs it, use **al covente** (it is needed). The needed thing comes after the verb: **Intai arcipelacs e intai lâts nol covente par fuarce un yacht** means “in the archipelagos and lakes you do not necessarily need a yacht”. Here **nol** is no plus the clitic al, and **par fuarce** means “necessarily”.",
    "The same verb in the past is **al coventave** (it was needed). In the example about towns, **al coventave un statût reâl** means “a royal charter was required”.",
    "To say that someone likes something, Friulian turns the sentence round, as Italian does with piacere: the thing liked pleases the person. In **plui i plaseve**, i means “to him” and plaseve means “pleased”, so the phrase means “the more he liked her”. The sentence also shows **plui che … plui** for “the more … the more”."
   ],
   "ex": [
    [
     "Al jere intaiât: “Se tu âs bisugne di alc, sivile.”",
     "On it was inscribed: If you want anything, just whistle."
    ],
    [
     "Intai arcipelacs e intai lâts nol covente par fuarce un yacht.",
     "In the archipelagos and lakes you do not necessarily need a yacht."
    ],
    [
     "Secont ce che al vigneve contât cun plui che Lloyd al cjalave Davis, plui i plaseve.",
     "Reportedly, the more Lloyd watched Davis the more he liked her."
    ],
    [
     "Par che un insediament al deventàs une citât, al coventave un statût reâl che al garantis il dirit di cumierç e pal cumierç internazionâl al coventave un statût reâl pai dirits tai terminai portuai.",
     "In order for a settlement to become a city, a royal charter granting market right was required, and foreign trade required royally chartered staple port rights."
    ]
   ],
   "drills": [
    [
     "Say in Friulian: If you need anything, whistle.",
     [
      "Se tu âs bisugne di alc, sivile."
     ]
    ],
    [
     "Say in Friulian: You need something. (use tu âs bisugne)",
     [
      "Tu âs bisugne di alc."
     ]
    ],
    [
     "Say in Friulian: In the archipelagos and lakes you do not necessarily need a yacht.",
     [
      "Intai arcipelacs e intai lâts nol covente par fuarce un yacht."
     ]
    ],
    [
     "Say in Friulian: You do not necessarily need a yacht. (start with Nol)",
     [
      "Nol covente par fuarce un yacht."
     ]
    ],
    [
     "Say in Friulian: The more Lloyd watched Davis, the more he liked her. (start with Plui che)",
     [
      "Plui che Lloyd al cjalave Davis, plui i plaseve."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the lakes",
   "lines": [
    [
     "A",
     "O vuei viodi i lâts.",
     "I want to see the lakes."
    ],
    [
     "B",
     "Intai arcipelacs e intai lâts nol covente par fuarce un yacht.",
     "In the archipelagos and lakes you do not necessarily need a yacht."
    ],
    [
     "A",
     "Nol covente un yacht?",
     "A yacht is not needed?"
    ],
    [
     "B",
     "No. Se tu âs bisugne di alc, sivile.",
     "No. If you need anything, whistle."
    ],
    [
     "A",
     "Graciis, mandi!",
     "Thanks, bye!"
    ],
    [
     "B",
     "Mandi!",
     "Bye!"
    ]
   ],
   "qs": [
    {
     "q": "What does B say you do not necessarily need on the lakes?",
     "a": [
      "a yacht",
      "yacht"
     ]
    },
    {
     "q": "What should A do if A needs anything?",
     "a": [
      "whistle",
      "just whistle"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a visitor who wants to see the lakes. Tell them what they want to do, what is not necessarily needed, and what to do if they need anything. Aim for 80 to 150 words in English planning, using the Friulian sentences of this unit.",
   "sub": "A good answer states a wish with O vuei, uses nol covente for something unnecessary, and uses Se tu âs bisugne di alc for an offer of help.",
   "use": [
    "bisugne",
    "covente"
   ],
   "model": [
    "O vuei viodi i lâts. Intai arcipelacs e intai lâts nol covente par fuarce un yacht. Se tu âs bisugne di alc, sivile. Graciis, mandi!",
    "The model combines a wish, a statement of what is not necessary, and an offer of help, all from attested sentences."
   ]
  }
 },
 {
  "level": "A1",
  "title": "Ise? Isal? Asking questions",
  "goal": "Ask simple questions with the inverted forms ise and isal and the question words cuâl and cuale.",
  "can": [
   "Ask yes or no questions such as Ise la Lune abitade?",
   "Ask which or what with cuâl isal (masculine) and cuale ise (feminine)"
  ],
  "words": [
   [
    "ise",
    "is she, is it (feminine)",
    "v"
   ],
   [
    "isal",
    "is he, is it (masculine)",
    "v"
   ],
   [
    "cuâl",
    "which, what (masculine)",
    "adj"
   ],
   [
    "cuale",
    "which, what (feminine)",
    "adj"
   ],
   [
    "spiegazion",
    "explanation",
    "n"
   ],
   [
    "ûs",
    "use",
    "n"
   ],
   [
    "Lune",
    "Moon",
    "n"
   ],
   [
    "abitade",
    "inhabited",
    "adj"
   ],
   [
    "domandis",
    "questions",
    "n"
   ],
   [
    "siôr",
    "sir, gentleman",
    "n"
   ],
   [
    "nassût",
    "born",
    "adj"
   ],
   [
    "rispuindût",
    "answered",
    "v"
   ],
   [
    "paradòs",
    "paradox",
    "n"
   ]
  ],
  "grammar": {
   "title": "Questions with ise and isal",
   "summary": "In a question the verb comes first and the subject clitic is attached to it: Ise la Lune abitade? (Is the Moon inhabited?)",
   "body": [
    "A Friulian statement has a subject clitic before the verb: **e je** (she is, it is, feminine) and **al è** (he is, it is, masculine). In a question the order turns round and the clitic is joined to the end of the verb: **ise** and **isal**. The article title in the example is **Ise la Lune abitade?**, “Is the Moon inhabited?”; Lune is feminine, so the form is ise.",
    "To ask “which” or “what”, use **cuâl** before a masculine noun and **cuale** before a feminine one, followed by the inverted verb. **Cuâl isal l’ûs di un frut a pene nassût?** asks “what is the use of a new-born child?” (ûs is masculine). **Cuale ise la spiegazion pal paradòs di Fermi?** asks “what is the explanation for the Fermi paradox?” (spiegazion is feminine).",
    "You already know a question built the same way: **Trop costial?** (How much does it cost?) is coste plus the masculine clitic. The pattern is the same: verb first, clitic attached.",
    "When a question is reported inside a statement, the order goes back to normal: **ce che al intindeve** means “what he meant”, with the clitic al before the verb, as in the example about interpretations."
   ],
   "ex": [
    [
     "Une des primis domandis sientifichis intal argoment e compâr intun articul dal Sientific American dal 1878 cul titul “Ise la Lune abitade?”",
     "One of the early scientific inquiries into the topic appeared in an 1878 Scientific American article entitled Is the Moon Inhabited?"
    ],
    [
     "lui al à rispuindût: “Siôr, cuâl isal l’ûs di un frut a pene nassût?”",
     "he responded: Sir, what is the use of a new-born child?"
    ],
    [
     "Se e je cussì, cuale ise la spiegazion pal paradòs di Fermi?",
     "If so, what is the explanation for the Fermi paradox?"
    ],
    [
     "Lis interpretazions a si distachin su ce che al intindeve.",
     "Interpretations differ as to what he meant."
    ]
   ],
   "drills": [
    [
     "Ask in Friulian: Is the Moon inhabited?",
     [
      "Ise la Lune abitade?"
     ]
    ],
    [
     "Ask in Friulian: Sir, what is the use of a new-born child?",
     [
      "Siôr, cuâl isal l’ûs di un frut a pene nassût?",
      "Cuâl isal l’ûs di un frut a pene nassût?"
     ]
    ],
    [
     "Ask in Friulian: If so, what is the explanation for the Fermi paradox?",
     [
      "Se e je cussì, cuale ise la spiegazion pal paradòs di Fermi?"
     ]
    ],
    [
     "Ask in Friulian: What is the explanation? (spiegazion is feminine)",
     [
      "Cuale ise la spiegazion?"
     ]
    ],
    [
     "Ask in Friulian: What is the use? (ûs is masculine)",
     [
      "Cuâl isal l’ûs?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A question after the talk",
   "lines": [
    [
     "A",
     "Cuale ise la tô domande?",
     "What is your question?"
    ],
    [
     "B",
     "Ise la Lune abitade?",
     "Is the Moon inhabited?"
    ],
    [
     "A",
     "E je une buine domande.",
     "That is a good question."
    ],
    [
     "B",
     "E se no je abitade, cuale ise la spiegazion pal paradòs di Fermi?",
     "And if it is not inhabited, what is the explanation for the Fermi paradox?"
    ],
    [
     "A",
     "Cuâl isal il paradòs di Fermi?",
     "What is the Fermi paradox?"
    ],
    [
     "B",
     "E je une domande sientifiche.",
     "It is a scientific question."
    ]
   ],
   "qs": [
    {
     "q": "What is B's first question?",
     "a": [
      "Is the Moon inhabited?",
      "whether the Moon is inhabited"
     ]
    },
    {
     "q": "Which paradox does B mention?",
     "a": [
      "the Fermi paradox",
      "Fermi"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Nadâ al è sigûr: travel advice",
  "goal": "Give simple travel advice using an infinitive as the subject of a sentence.",
  "can": [
   "Use an infinitive as a subject: Nadâ al è sigûr",
   "Say that something is a good way to travel: al è un biel mût di viodi …",
   "Read a short travel article"
  ],
  "words": [
   [
    "nadâ",
    "to swim",
    "v"
   ],
   [
    "sigûr",
    "safe, sure",
    "adj"
   ],
   [
    "splazis",
    "beaches",
    "n"
   ],
   [
    "buteghis",
    "shops",
    "n"
   ],
   [
    "cueste",
    "coast",
    "n"
   ],
   [
    "tende",
    "tent",
    "n"
   ],
   [
    "auto",
    "car",
    "n"
   ],
   [
    "viaç",
    "trip, journey",
    "n"
   ],
   [
    "strade",
    "road",
    "n"
   ],
   [
    "vacance",
    "holiday",
    "n"
   ],
   [
    "bielece",
    "beauty",
    "n"
   ],
   [
    "organizâ",
    "to organise",
    "v"
   ]
  ],
  "grammar": {
   "title": "An infinitive as the subject",
   "summary": "An infinitive can be the subject of a sentence and takes the masculine clitic al: Nadâ al è sigûr (Swimming is safe).",
   "body": [
    "Where English uses an -ing form as a subject (“swimming is safe”), Friulian uses the **infinitive**. The beach description ends with **Nadâ al è sigûr**, “Swimming is safe”. The infinitive nadâ is the subject and the verb has the masculine clitic **al**.",
    "The infinitive can bring its own words with it. **Doprâ la proprie auto al è un biel mût par fâ un viaç par strade** means “using your own car is a great way to take a road trip”: the whole phrase doprâ la proprie auto is the subject, and again the verb is **al è**.",
    "Another useful frame is **al è un biel mût di** + infinitive, “it is a great way to”. **Jentrâ in Sud Afriche in machine al è un biel mût di viodi dute la bielece de regjon** says that entering Southern Africa by car is a great way to see the region's beauty.",
    "The subject infinitive also works with other verbs: **Tirâ sù une tende … al pues atrai … atenzions no voludis**, “setting up a tent can attract unwanted attention”, uses al pues (it can). Infinitives in these examples end in **-â** (nadâ, doprâ, jentrâ, tirâ) or **-i** (viodi, atrai)."
   ],
   "ex": [
    [
     "Chestis a son splazis pes fameis, cualchi volte plenis di int, cuntune buine varietât di buteghis dilunc de cueste. Nadâ al è sigûr.",
     "These are sometimes-crowded family beaches with a good range of shops lining the shore. Swimming is safe."
    ],
    [
     "In curt, doprâ la proprie auto al è un biel mût par fâ un viaç par strade, ma di râr un mût par fâ camping.",
     "In short, using your car is a great way to take a road trip but seldom in itself a way to camp."
    ],
    [
     "Jentrâ in Sud Afriche in machine al è un biel mût di viodi dute la bielece de regjon, e par lâ intai puescj fûr dai normâi itineraris turistics.",
     "Entering Southern Africa by car is an amazing way to see all the region's beauty as well as to get to places off the normal tourist routes."
    ],
    [
     "Tirâ sù une tende intune proprietât privade o intune citât di cualsisei dimension al pues atrai cun facilitât atenzions no voludis.",
     "Setting up a tent on private property or in a town of any size can easily attract unwanted attention."
    ],
    [
     "Lis viis di aghe internis a puedin jessi une buine idee par organizâ une vacance.",
     "Inland waterways can be a good theme to base a holiday around."
    ]
   ],
   "drills": [
    [
     "Say in Friulian: Swimming is safe.",
     [
      "Nadâ al è sigûr."
     ]
    ],
    [
     "Say in Friulian: Using your own car is a great way to take a road trip.",
     [
      "Doprâ la proprie auto al è un biel mût par fâ un viaç par strade."
     ]
    ],
    [
     "Say in Friulian: Entering Southern Africa by car is a great way to see the region.",
     [
      "Jentrâ in Sud Afriche in machine al è un biel mût di viodi la regjon."
     ]
    ],
    [
     "Say in Friulian: Setting up a tent can attract unwanted attention.",
     [
      "Tirâ sù une tende al pues atrai atenzions no voludis."
     ]
    ],
    [
     "Say in Friulian: Inland waterways can be a good idea for organising a holiday.",
     [
      "Lis viis di aghe internis a puedin jessi une buine idee par organizâ une vacance."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planning a holiday",
   "lines": [
    [
     "A",
     "O vuei organizâ une vacance.",
     "I want to organise a holiday."
    ],
    [
     "B",
     "Lis viis di aghe internis a puedin jessi une buine idee par organizâ une vacance.",
     "Inland waterways can be a good idea for organising a holiday."
    ],
    [
     "A",
     "E la cueste?",
     "And the coast?"
    ],
    [
     "B",
     "Chestis a son splazis pes fameis, cualchi volte plenis di int, cuntune buine varietât di buteghis dilunc de cueste. Nadâ al è sigûr.",
     "These are sometimes-crowded family beaches with a good range of shops along the coast. Swimming is safe."
    ],
    [
     "A",
     "E in machine?",
     "And by car?"
    ],
    [
     "B",
     "In curt, doprâ la proprie auto al è un biel mût par fâ un viaç par strade, ma di râr un mût par fâ camping.",
     "In short, using your own car is a great way to take a road trip, but seldom a way to camp."
    ]
   ],
   "qs": [
    {
     "q": "What does B say about swimming on the coast?",
     "a": [
      "it is safe",
      "swimming is safe",
      "safe"
     ]
    },
    {
     "q": "According to B, what is a car seldom good for?",
     "a": [
      "camping",
      "for camping"
     ]
    }
   ]
  },
  "text": {
   "title": "Three ways to travel",
   "kind": "Article",
   "paras": [
    [
     "Lis viis di aghe internis a puedin jessi une buine idee par organizâ une vacance. Intai arcipelacs e intai lâts nol covente par fuarce un yacht.",
     "Inland waterways can be a good theme to base a holiday around. In the archipelagos and lakes you do not necessarily need a yacht."
    ],
    [
     "Jentrâ in Sud Afriche in machine al è un biel mût di viodi dute la bielece de regjon, e par lâ intai puescj fûr dai normâi itineraris turistics. In curt, doprâ la proprie auto al è un biel mût par fâ un viaç par strade, ma di râr un mût par fâ camping.",
     "Entering Southern Africa by car is an amazing way to see all the region's beauty as well as to get to places off the normal tourist routes. In short, using your car is a great way to take a road trip but seldom in itself a way to camp."
    ],
    [
     "Tirâ sù une tende intune proprietât privade o intune citât di cualsisei dimension al pues atrai cun facilitât atenzions no voludis. Lis plantis si mostrin pal miôr tal lôr ambient naturâl, duncje si à di resisti ae tentazion di cjapâ sù parfin “un sôl” esemplâr.",
     "Setting up a tent on private property or in a town of any size can easily attract unwanted attention. Plants look their best when in a natural environment, so resist the temptation to remove even just one specimen."
    ]
   ],
   "qs": [
    {
     "q": "What can be a good idea for organising a holiday?",
     "a": [
      "inland waterways",
      "waterways"
     ]
    },
    {
     "q": "What can setting up a tent in a town attract?",
     "a": [
      "unwanted attention",
      "attention"
     ]
    },
    {
     "q": "What temptation should you resist with plants?",
     "a": [
      "taking even one specimen",
      "picking even one",
      "removing even one specimen"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is planning a holiday. Write them a short piece of advice: say what you want to do, suggest a good way to travel, and say what is safe. Plan 80 to 150 words in English, then write your Friulian sentences from this unit.",
   "sub": "A good answer uses at least two infinitives as subjects with al è, and names a kind of holiday or trip.",
   "use": [
    "nadâ",
    "vacance",
    "viaç"
   ],
   "model": [
    "O vuei organizâ une vacance. Lis viis di aghe internis a puedin jessi une buine idee par organizâ une vacance. Doprâ la proprie auto al è un biel mût par fâ un viaç par strade. Nadâ al è sigûr.",
    "The model uses two subject infinitives (doprâ, nadâ) and links advice to a holiday plan."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Al à dit che: reporting what was said",
  "goal": "Report statements and suggestions with al à dit che, al dîs che and al à sugjerît che.",
  "can": [
   "Report a statement with al à dit che and e à dit che",
   "Report a present statement with al dîs che",
   "Report a prediction with al à sugjerît che and the conditional"
  ],
  "words": [
   [
    "polizie",
    "police",
    "n"
   ],
   [
    "marine",
    "navy",
    "n"
   ],
   [
    "investigazion",
    "investigation",
    "n"
   ],
   [
    "incident",
    "incident, accident",
    "n"
   ],
   [
    "zornade",
    "day",
    "n"
   ],
   [
    "sugjerît",
    "suggested",
    "v"
   ],
   [
    "cundizions",
    "conditions",
    "n"
   ],
   [
    "setemane",
    "week",
    "n"
   ],
   [
    "menace",
    "threat",
    "n"
   ],
   [
    "indicazions",
    "indications, signs",
    "n"
   ],
   [
    "zimulis",
    "twin girls",
    "n"
   ],
   [
    "nassudis",
    "born (feminine plural)",
    "adj"
   ],
   [
    "dit",
    "said",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reporting what someone said",
   "summary": "Report a statement with dî che: La polizie e à dit che … (Police said that …).",
   "body": [
    "The basic frame is the perfect of **dî** (to say) followed by **che** (that) and the reported clause. The subject clitic agrees with the speaker: a feminine speaker takes **e à dit**, as in **La polizie e à dit che …**, and a masculine one takes **al à dit**, as in **Ancje il Centri di alarme pai tsunami dal Pacific al à dit che …**.",
    "When the speaker is still saying it now, use the present **al dîs che**: **Il Centri nazionâl pai uragans (NHC) al dîs che a chest pont Jerry nol è une menace pe tiere ferme.**",
    "The reported clause moves into the past when the reporting is in the past. The Navy's words come out as **e stave fasint une investigazion**, “they were investigating”, with stâ plus the gerund fasint.",
    "A prediction reported in the past uses the conditional: **Pittman al à sugjerît che lis cundizions no saressin mioradis fin ae setemane dopo**, “conditions would not improve until the next week”. Other reporting verbs such as **sugjerî** (suggest) use the same che clause."
   ],
   "ex": [
    [
     "Ancje la marine americane e à dit che e stave fasint une investigazion sul incident.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "La polizie e à dit che al someave che il cuarp al fos restât culì par cirche une zornade.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Ancje il Centri di alarme pai tsunami dal Pacific al à dit che no jerin indicazions di tsunami.",
     "Also the Pacific Tsunami Warning Center said that there was no tsunami indication."
    ],
    [
     "Il Centri nazionâl pai uragans (NHC) al dîs che a chest pont Jerry nol è une menace pe tiere ferme.",
     "The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "Pittman al à sugjerît che lis cundizions no saressin mioradis fin ae setemane dopo.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "Lui al à dite che dôs zimulis, Lulu e Nana, a son nassudis cualchi setemane prime.",
     "He said that twin girls, Lulu and Nana, had been born a few weeks earlier."
    ]
   ],
   "drills": [
    [
     "Report in Friulian: Police said that the body appeared to have been there for about a day.",
     [
      "La polizie e à dit che al someave che il cuarp al fos restât culì par cirche une zornade."
     ]
    ],
    [
     "Report in Friulian: The US Navy also said they were investigating the incident.",
     [
      "Ancje la marine americane e à dit che e stave fasint une investigazion sul incident."
     ]
    ],
    [
     "Report in Friulian, present tense: The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land.",
     [
      "Il Centri nazionâl pai uragans (NHC) al dîs che a chest pont Jerry nol è une menace pe tiere ferme."
     ]
    ],
    [
     "Report in Friulian: Pittman suggested that conditions wouldn't improve until the next week.",
     [
      "Pittman al à sugjerît che lis cundizions no saressin mioradis fin ae setemane dopo."
     ]
    ],
    [
     "Report in Friulian: The Pacific Tsunami Warning Center also said that there was no tsunami indication.",
     [
      "Ancje il Centri di alarme pai tsunami dal Pacific al à dit che no jerin indicazions di tsunami."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The storm report",
   "lines": [
    [
     "A",
     "Il Centri nazionâl pai uragans (NHC) al dîs che a chest pont Jerry nol è une menace pe tiere ferme.",
     "The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "B",
     "E il tsunami?",
     "And the tsunami?"
    ],
    [
     "A",
     "Ancje il Centri di alarme pai tsunami dal Pacific al à dit che no jerin indicazions di tsunami.",
     "The Pacific Tsunami Warning Center also said that there was no tsunami indication."
    ],
    [
     "B",
     "E lis cundizions?",
     "And the conditions?"
    ],
    [
     "A",
     "Pittman al à sugjerît che lis cundizions no saressin mioradis fin ae setemane dopo.",
     "Pittman suggested that conditions would not improve until the next week."
    ],
    [
     "B",
     "Graciis, mandi.",
     "Thanks, bye."
    ]
   ],
   "qs": [
    {
     "q": "According to the NHC, is Jerry a threat to land at this point?",
     "a": [
      "no",
      "it is not"
     ]
    },
    {
     "q": "When did Pittman suggest conditions might improve?",
     "a": [
      "not until the next week",
      "next week"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news summary of 80 to 150 words in which you report what three different sources said about a storm or an incident. Use a different reporting verb or tense for at least one source.",
   "sub": "A good answer uses al à dit che or e à dit che, the present al dîs che, and al à sugjerît che with a conditional.",
   "use": [
    "dit",
    "sugjerît",
    "cundizions"
   ],
   "model": [
    "Il Centri nazionâl pai uragans (NHC) al dîs che a chest pont Jerry nol è une menace pe tiere ferme. Ancje il Centri di alarme pai tsunami dal Pacific al à dit che no jerin indicazions di tsunami. Pittman al à sugjerît che lis cundizions no saressin mioradis fin ae setemane dopo.",
    "The model reports three sources with three frames: present al dîs che, perfect al à dit che and al à sugjerît che with a conditional."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Za, di chê volte: results so far",
  "goal": "Talk about results up to now with the perfect and the phrases za, di chê volte and pe prime volte.",
  "can": [
   "Say what has changed since then with di chê volte and di in chê volte",
   "Say what had already happened with za",
   "Say that something happened for the first time with pe prime volte"
  ],
  "words": [
   [
    "cressude",
    "grown (feminine)",
    "adj"
   ],
   [
    "sparît",
    "disappeared",
    "v"
   ],
   [
    "za",
    "already",
    "adv"
   ],
   [
    "vinçude",
    "won (feminine)",
    "v"
   ],
   [
    "cope",
    "cup, trophy",
    "n"
   ],
   [
    "partide",
    "match, game",
    "n"
   ],
   [
    "espuartât",
    "exported",
    "v"
   ],
   [
    "secul",
    "century",
    "n"
   ],
   [
    "bateris",
    "bacteria",
    "n"
   ],
   [
    "agriculture",
    "agriculture",
    "n"
   ],
   [
    "voltis",
    "times",
    "n"
   ],
   [
    "foncs",
    "fungi",
    "n"
   ],
   [
    "modificâts",
    "modified (masculine plural)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Results so far: za, di chê volte, pe prime volte",
   "summary": "Use di chê volte for “since then”: Il parasit S. heamatobium al è sparît di chê volte (S. haematobium has since disappeared altogether).",
   "body": [
    "**Di chê volte** and **di in chê volte** mean “since then” and go with the perfect to describe a result that holds up to now. **Di in chê volte la economie cinese e je cressude di 90 voltis**: “since then China's economy has grown by 90 times”.",
    "Verbs of change such as cressi (grow) and sparî (disappear) form the perfect with **jessi**, and the participle agrees with the subject: **la economie … e je cressude** (feminine), **il parasit … al è sparît** (masculine), **a son passâts** (masculine plural).",
    "**Za** means “already”. In **a vevin za vinçude la cope dôs setemanis prin**, the pluperfect a vevin vinçude says the All Blacks had already won the trophy two weeks before; note the participle vinçude agreeing with la cope.",
    "**Pe prime volte** means “for the first time”: **Pe prime volte, l’an passât la Cine e à espuartât plui machinis de Gjermanie**. A duration up to now is given with **par plui di** + time: **Par plui di un secul i bateris a son stâts doprâts inte agriculture**."
   ],
   "ex": [
    [
     "Di in chê volte la economie cinese e je cressude di 90 voltis.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Il parasit S. heamatobium al è sparît di chê volte.",
     "S. haematobium has since disappeared altogether."
    ],
    [
     "Dopo di in chê volte a son passâts al metodi standard.",
     "They have since shifted to the standard approach."
    ],
    [
     "Cheste e jere la ultime partide pai All Blacks, che a vevin za vinçude la cope dôs setemanis prin.",
     "It was the final match for the All Blacks, who had already won the trophy two weeks ago."
    ],
    [
     "Pe prime volte, l’an passât la Cine e à espuartât plui machinis de Gjermanie e e à passât i Stâts Unîts come marcjât plui grant in cheste industrie.",
     "For the first time, last year China exported more cars than Germany and surpassed the United States as the biggest market for this industry."
    ],
    [
     "Par plui di un secul i bateris a son stâts doprâts inte agriculture.",
     "For over a century bacteria have been used in agriculture."
    ]
   ],
   "drills": [
    [
     "Say in Friulian: Since then, China's economy has grown by 90 times.",
     [
      "Di in chê volte la economie cinese e je cressude di 90 voltis."
     ]
    ],
    [
     "Say in Friulian: S. haematobium has since disappeared.",
     [
      "Il parasit S. heamatobium al è sparît di chê volte."
     ]
    ],
    [
     "Say in Friulian: They have since shifted to the standard approach.",
     [
      "Dopo di in chê volte a son passâts al metodi standard."
     ]
    ],
    [
     "Say in Friulian: For over a century bacteria have been used in agriculture.",
     [
      "Par plui di un secul i bateris a son stâts doprâts inte agriculture."
     ]
    ],
    [
     "Say in Friulian: For the first time, last year China exported more cars than Germany.",
     [
      "Pe prime volte, l’an passât la Cine e à espuartât plui machinis de Gjermanie."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Engineered organisms",
   "lines": [
    [
     "A",
     "Par plui di un secul i bateris a son stâts doprâts inte agriculture.",
     "For over a century bacteria have been used in agriculture."
    ],
    [
     "B",
     "E i foncs?",
     "And fungi?"
    ],
    [
     "A",
     "I foncs a son stâts modificâts cul stes obietîf.",
     "Fungi have been engineered with much the same goals."
    ],
    [
     "B",
     "E il vier cjan?",
     "And the bristle worm?"
    ],
    [
     "A",
     "Il vier cjan, un anelide di mâr, al è stât modificât.",
     "The bristle worm, a marine annelid, has been modified."
    ],
    [
     "B",
     "Duncje i sienziâts a àn za modificât tancj organisims.",
     "So scientists have already modified many organisms."
    ]
   ],
   "qs": [
    {
     "q": "For how long have bacteria been used in agriculture?",
     "a": [
      "for over a century",
      "over a century",
      "more than a century"
     ]
    },
    {
     "q": "What kind of animal is the bristle worm?",
     "a": [
      "a marine annelid",
      "an annelid"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Cuant che, prin di, fin che: telling a story in order",
  "goal": "Narrate past events in sequence with cuant che, prin di, fin che, dopo and daspò.",
  "can": [
   "Link two past events with cuant che (when)",
   "Say what happened before or after with prin di + infinitive, dopo and daspò",
   "Say how long something lasted with fin che (until)"
  ],
  "words": [
   [
    "cuant che",
    "when",
    "conj"
   ],
   [
    "prin di",
    "before",
    "prep"
   ],
   [
    "fin che",
    "until",
    "conj"
   ],
   [
    "uficiâl",
    "official, officer",
    "n"
   ],
   [
    "murì",
    "died",
    "v"
   ],
   [
    "lavorà",
    "worked",
    "v"
   ],
   [
    "scomençâts",
    "begun (masculine plural)",
    "v"
   ],
   [
    "viazât",
    "travelled",
    "v"
   ],
   [
    "globi",
    "globe",
    "n"
   ],
   [
    "licenziât",
    "dismissed, sacked",
    "v"
   ],
   [
    "distancis",
    "distances",
    "n"
   ],
   [
    "apartament",
    "apartment",
    "n"
   ],
   [
    "cutuardis",
    "fourteen",
    "num"
   ]
  ],
  "grammar": {
   "title": "Time clauses: cuant che, prin di, fin che",
   "summary": "Use cuant che to link two past events: Il pari di Nielsen al murì cuant che jê e veve cutuardis agns (Nielsen's father died when she was fourteen).",
   "body": [
    "**Cuant che** (when) introduces a full clause with its own subject clitic: **Cuant che l’uficiâl al è rivât, l’apartament al è tonât.** The when-clause can come first, as here, or second, as in **Il pari di Nielsen al murì cuant che jê e veve cutuardis agns**.",
    "**Prin di** (before) is followed by an infinitive, not a clause: **Prin di meti dongje il globi Behaim al veve viazât in mût larc**, “before constructing the globe, Behaim had travelled extensively”. The pluperfect **al veve viazât** places the travelling earlier than the building.",
    "**Fin che** (until) introduces a clause: **Jê e lavorà in cines todescs fin che a son scomençâts i cines sonôrs**, “she worked in German films until the start of sound movies”.",
    "To place an event after a named event or year, use **dopo** or **daspò dal** + noun: **dopo il Grant premi di Ongjarie dal 2009**, **daspò dal 1790**. Written narrative often uses the simple past, as in **al murì**, **e lavorà** and **a jentrarin** in these examples."
   ],
   "ex": [
    [
     "Cuant che l’uficiâl al è rivât, l’apartament al è tonât.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Il pari di Nielsen al murì cuant che jê e veve cutuardis agns.",
     "Nielsen's father died when she was fourteen years old."
    ],
    [
     "Prin di meti dongje il globi Behaim al veve viazât in mût larc.",
     "Before constructing the globe, Behaim had traveled extensively."
    ],
    [
     "Jê e lavorà in cines todescs fin che a son scomençâts i cines sonôrs.",
     "She worked in German films until the start of sound movies."
    ],
    [
     "Piquet Jr. al è stât licenziât dopo il Grant premi di Ongjarie dal 2009.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "Lis distancis lunârs a jentrarin tal ûs gjenerâl daspò dal 1790.",
     "Lunar distances came into general use after 1790."
    ]
   ],
   "drills": [
    [
     "Say in Friulian: When the official arrived, the apartment exploded.",
     [
      "Cuant che l’uficiâl al è rivât, l’apartament al è tonât."
     ]
    ],
    [
     "Say in Friulian: Nielsen's father died when she was fourteen years old.",
     [
      "Il pari di Nielsen al murì cuant che jê e veve cutuardis agns."
     ]
    ],
    [
     "Say in Friulian: Before constructing the globe, Behaim had travelled extensively.",
     [
      "Prin di meti dongje il globi Behaim al veve viazât in mût larc."
     ]
    ],
    [
     "Say in Friulian: She worked in German films until the start of sound movies.",
     [
      "Jê e lavorà in cines todescs fin che a son scomençâts i cines sonôrs."
     ]
    ],
    [
     "Say in Friulian: Lunar distances came into general use after 1790.",
     [
      "Lis distancis lunârs a jentrarin tal ûs gjenerâl daspò dal 1790."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An actress's life",
   "lines": [
    [
     "A",
     "Il pari di Nielsen al murì cuant che jê e veve cutuardis agns.",
     "Nielsen's father died when she was fourteen years old."
    ],
    [
     "B",
     "E dopo?",
     "And afterwards?"
    ],
    [
     "A",
     "Jê e lavorà in cines todescs fin che a son scomençâts i cines sonôrs.",
     "She worked in German films until the start of sound movies."
    ],
    [
     "B",
     "A jerin lis venditis internazionâls dai cines che a furnivin Union di vot cines di Nielsen al an.",
     "It was international film sales that provided Union with eight Nielsen films per year."
    ],
    [
     "A",
     "Vot cines al an!",
     "Eight films a year!"
    ],
    [
     "B",
     "Une vore di lavôr.",
     "A lot of work."
    ]
   ],
   "qs": [
    {
     "q": "How old was Nielsen when her father died?",
     "a": [
      "fourteen",
      "14"
     ]
    },
    {
     "q": "Until when did she work in German films?",
     "a": [
      "until sound films started",
      "until the start of sound movies"
     ]
    }
   ]
  },
  "text": {
   "title": "How the idea of evolution grew",
   "kind": "Article",
   "paras": [
    [
     "I argoments classics a forin reintrodots tal secul diesim otâf di bande di Pierre Louis Maupertuis e altris, includût il nono di Darwin, Erasmus Darwin. Lamarck al crodeve che chestis carateristichis acuisidis a podevin jessi trasmetudis ai piçui dal animâl, che a li varessin svilupadis e perfezionadis ancjemò di plui.",
     "The classical arguments were reintroduced in the 18th century by Pierre Louis Maupertuis and others, including Darwin's grandfather, Erasmus Darwin. Lamarck believed that these acquired traits could then be passed on to the animal's offspring, who would further develop and perfect them."
    ],
    [
     "Darwin al svilupà la sô teorie de “selezion naturâl” dal 1838 indevant e al jere daûr a scrivi il so “grant libri” su la materie cuant che Alfred Russel Wallace i mandà une version che in sostance e jere la stesse teorie tal 1858.",
     "Darwin developed his theory of natural selection from 1838 onwards and was writing up his big book on the subject when Alfred Russel Wallace sent him a version of virtually the same theory in 1858."
    ],
    [
     "Cheste impression e fo une vore slargjade tal secul vincjesim midiant de gjenetiche e de ecologjie de popolazion. La evoluzion e sucêt cuant che i procès evolutîfs tant che la selezion naturâl (includint la selezion sessuâl) e la derive gjenetiche a agjissin su cheste variazion, cul risultât che cierts caratars a deventin plui comuns o plui rârs dentri di une popolazion.",
     "That understanding was greatly extended in the 20th century through genetics and population ecology. Evolution occurs when evolutionary processes such as natural selection (including sexual selection) and genetic drift act on this variation, resulting in certain characteristics becoming more common or rare within a population."
    ]
   ],
   "qs": [
    {
     "q": "From which year did Darwin develop his theory of natural selection?",
     "a": [
      "1838",
      "from 1838"
     ]
    },
    {
     "q": "Who sent Darwin a version of virtually the same theory in 1858?",
     "a": [
      "Alfred Russel Wallace",
      "Wallace"
     ]
    },
    {
     "q": "Which two fields extended the understanding in the 20th century?",
     "a": [
      "genetics and population ecology",
      "genetics and ecology"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Parcè che, stant che: giving reasons",
  "goal": "Give reasons with parcè che (because) and stant che (since), and tell parcè che “because” from parcè che “why”.",
  "can": [
   "Give a reason after the main clause with parcè che",
   "Start with a known fact using stant che",
   "Report a why-question with parcè che"
  ],
  "words": [
   [
    "parcè che",
    "because; why (in reported questions)",
    "conj"
   ],
   [
    "stant che",
    "since, given that",
    "conj"
   ],
   [
    "leçs",
    "laws",
    "n"
   ],
   [
    "politics",
    "politicians",
    "n"
   ],
   [
    "pâr",
    "even (number)",
    "adj"
   ],
   [
    "intîr",
    "integer, whole number",
    "n"
   ],
   [
    "dividi",
    "to divide",
    "v"
   ],
   [
    "cirît",
    "tried",
    "v"
   ],
   [
    "spiegâ",
    "to explain",
    "v"
   ],
   [
    "crodìn",
    "we believe, we think",
    "v"
   ],
   [
    "sistematic",
    "systematic",
    "adj"
   ],
   [
    "discuviertis",
    "findings, discoveries",
    "n"
   ],
   [
    "reson",
    "reason",
    "n"
   ]
  ],
  "grammar": {
   "title": "Giving reasons with parcè che and stant che",
   "summary": "Give a reason with parcè che: Lis leçs a son politichis parcè che a lis fasin i politics (Laws are politics, because politicians create them).",
   "body": [
    "**Parcè che** means “because” and usually follows the main statement: **Lis leçs a son politichis parcè che a lis fasin i politics**. The reason clause has its own subject clitic (a) and here also the object pronoun lis (them) before the verb.",
    "**Stant che** means “since, given that” and typically opens the sentence with a fact the listener accepts, followed by the conclusion: **Stant che c je pâr, dividi c par 2 al prodûs un intîr**, “since c is even, dividing c by 2 yields an integer”.",
    "A reason can also be attached to a single word or phrase: **Sistematic parcè che a àn cirît di universalizâ lis lôr discuviertis**, “systematic because they tried to universalize their findings”.",
    "Be careful: after verbs such as spiegâ (explain), **parcè che** means “why”, introducing a reported question: **Al à cirît di spiegâ parcè che o crodìn che svariâts ogjets inesistents a esistin**, “he tried to explain why we think various non-existent objects exist”."
   ],
   "ex": [
    [
     "Lis leçs a son politichis parcè che a lis fasin i politics.",
     "Laws are politics, because politicians create them."
    ],
    [
     "Stant che c je pâr, dividi c par 2 al prodûs un intîr.",
     "Since c is even, dividing c by 2 yields an integer."
    ],
    [
     "Stant che b2 je pâr, b al à di jessi pâr.",
     "Since b2 is even, b must be even."
    ],
    [
     "Sistematic parcè che a àn cirît di universalizâ lis lôr discuviertis.",
     "Systematic because they tried to universalize their findings."
    ],
    [
     "Al à cirît di spiegâ parcè che o crodìn che svariâts ogjets inesistents a esistin.",
     "He tried to explain why we think various non-existent objects exist."
    ]
   ],
   "drills": [
    [
     "Say in Friulian: Laws are politics, because politicians create them.",
     [
      "Lis leçs a son politichis parcè che a lis fasin i politics."
     ]
    ],
    [
     "Say in Friulian, starting with stant che: Since c is even, dividing c by 2 yields an integer.",
     [
      "Stant che c je pâr, dividi c par 2 al prodûs un intîr."
     ]
    ],
    [
     "Say in Friulian, starting with stant che: Since b2 is even, b must be even.",
     [
      "Stant che b2 je pâr, b al à di jessi pâr."
     ]
    ],
    [
     "Say in Friulian: Systematic because they tried to universalize their findings.",
     [
      "Sistematic parcè che a àn cirît di universalizâ lis lôr discuviertis."
     ]
    ],
    [
     "Say in Friulian: He tried to explain why we think various non-existent objects exist.",
     [
      "Al à cirît di spiegâ parcè che o crodìn che svariâts ogjets inesistents a esistin."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who makes the laws?",
   "lines": [
    [
     "A",
     "Lis leçs a son politichis parcè che a lis fasin i politics.",
     "Laws are politics, because politicians create them."
    ],
    [
     "B",
     "No soi dal dut dacuardi.",
     "I don't entirely agree."
    ],
    [
     "A",
     "Parcè?",
     "Why?"
    ],
    [
     "B",
     "Il Dirit di Ribelion a nol è codificât in nissune leç uficiâl.",
     "The Right of Rebellion is not coded into any official law."
    ],
    [
     "A",
     "Al è vêr, ma lis leçs a son fatis dai politics.",
     "That is true, but laws are made by politicians."
    ],
    [
     "B",
     "Par dî il vêr, o pensi che tu âs reson.",
     "To tell the truth, I think you are right."
    ]
   ],
   "qs": [
    {
     "q": "Why, according to A, are laws politics?",
     "a": [
      "because politicians create them",
      "politicians make them"
     ]
    },
    {
     "q": "What example does B give of a right not coded in law?",
     "a": [
      "the Right of Rebellion",
      "right of rebellion"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "E je clamade, al ven doprât: passive and impersonal",
  "goal": "Describe how things are named, used and regarded with passive and impersonal constructions.",
  "can": [
   "Form the passive with jessi + participle: e je clamade",
   "Form the process passive with vignî + participle: al ven doprât",
   "Use impersonal si: si clamin"
  ],
  "words": [
   [
    "clamade",
    "called (feminine)",
    "adj"
   ],
   [
    "clamadis",
    "called (feminine plural)",
    "adj"
   ],
   [
    "ven",
    "is (in the process passive), comes",
    "v"
   ],
   [
    "doprât",
    "used",
    "adj"
   ],
   [
    "cognossûts",
    "known (masculine plural)",
    "adj"
   ],
   [
    "considerât",
    "regarded, considered",
    "adj"
   ],
   [
    "tiermin",
    "term",
    "n"
   ],
   [
    "interazion",
    "interaction",
    "n"
   ],
   [
    "simbiosi",
    "symbiosis",
    "n"
   ],
   [
    "etnografiis",
    "ethnographies",
    "n"
   ],
   [
    "etnograf",
    "ethnographer",
    "n"
   ],
   [
    "antropologjie",
    "anthropology",
    "n"
   ],
   [
    "studie",
    "studies",
    "v"
   ]
  ],
  "grammar": {
   "title": "Passive and impersonal constructions",
   "summary": "Form the passive with jessi and a participle that agrees: Une interazion di lunc periodi e je clamade simbiosi (A long-term interaction is called a symbiosis).",
   "body": [
    "The most common passive is **jessi + past participle**, and the participle agrees with the subject: **Une interazion di lunc periodi e je clamade simbiosi** (feminine singular), **I murâls o i sghiribiçs no volûts a son cognossûts come grafîts** (masculine plural), **Il rûl al è considerât come un dai miôrs di Brando** (masculine singular).",
    "A second passive uses **vignî + past participle**, which presents the action as a process or a habit: **Il tiermin pudiese al ven doprât dai entomolics in sens formâl par chest grup di insets**. The agent, the people who do the action, is introduced with **di/dai**: dai entomolics, “by entomologists”.",
    "Friulian also uses **si** with a third-person verb so that no doer is named: **Chescj supuarts a la mnemonizazion si clamin mnemonics**, “such memorization aids are called mnemonics”. The verb agrees with the plural subject (si clamin).",
    "In a definition the passive often comes with **come** (as): **a son cognossûts come grafîts**, **al è considerât come un dai miôrs**."
   ],
   "ex": [
    [
     "Une interazion di lunc periodi e je clamade simbiosi.",
     "A long-term interaction is called a symbiosis."
    ],
    [
     "Il tiermin pudiese al ven doprât dai entomolics in sens formâl par chest grup di insets.",
     "The term bug is used by entomologists in a formal sense for this group of insects."
    ],
    [
     "Chescj supuarts a la mnemonizazion si clamin mnemonics.",
     "Such memorization aids are called mnemonics."
    ],
    [
     "I murâls o i sghiribiçs no volûts a son cognossûts come grafîts.",
     "Unwanted murals or scribble is known as graffiti."
    ],
    [
     "Il rûl al è considerât come un dai miôrs di Brando.",
     "The role is regarded as one of Brando's greatest."
    ]
   ],
   "drills": [
    [
     "Say in Friulian: A long-term interaction is called a symbiosis.",
     [
      "Une interazion di lunc periodi e je clamade simbiosi."
     ]
    ],
    [
     "Say in Friulian with vignî: The term bug is used by entomologists in a formal sense for this group of insects.",
     [
      "Il tiermin pudiese al ven doprât dai entomolics in sens formâl par chest grup di insets."
     ]
    ],
    [
     "Say in Friulian with si: Such memorization aids are called mnemonics.",
     [
      "Chescj supuarts a la mnemonizazion si clamin mnemonics."
     ]
    ],
    [
     "Say in Friulian: Unwanted murals or scribble are known as graffiti.",
     [
      "I murâls o i sghiribiçs no volûts a son cognossûts come grafîts."
     ]
    ],
    [
     "Say in Friulian: The role is regarded as one of Brando's greatest.",
     [
      "Il rûl al è considerât come un dai miôrs di Brando."
     ]
    ],
    [
     "Say in Friulian: Ethnographies are also sometimes called case studies.",
     [
      "Lis etnografiis, cualchi volte, a son clamadis ancje “câs di studi”."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Terms in anthropology",
   "lines": [
    [
     "A",
     "Ce ise la paleoantropologjie?",
     "What is palaeoanthropology?"
    ],
    [
     "B",
     "La paleoantropologjie e je il studi des testemoneancis fossilis de evoluzion umane.",
     "Palaeoanthropology is the study of fossil evidence for human evolution."
    ],
    [
     "A",
     "E lis etnografiis?",
     "And ethnographies?"
    ],
    [
     "B",
     "Lis etnografiis, cualchi volte, a son clamadis ancje “câs di studi”.",
     "Ethnographies are also sometimes called case studies."
    ],
    [
     "A",
     "E l’etnograf?",
     "And the ethnographer?"
    ],
    [
     "B",
     "L’identitât da l’etnograf e determine, in grande misure, ce che lui o je a scrivaran rispiet a culture, parcè che ogni etnograf al è influençât par la sô viodude.",
     "Who the ethnographer is largely determines what he or she will write about a culture, because each ethnographer is influenced by his or her own perspective."
    ]
   ],
   "qs": [
    {
     "q": "What are ethnographies sometimes called?",
     "a": [
      "case studies"
     ]
    },
    {
     "q": "By what is each ethnographer influenced?",
     "a": [
      "their own perspective",
      "his or her own perspective",
      "their point of view"
     ]
    }
   ]
  },
  "text": {
   "title": "What anthropology studies",
   "kind": "Article",
   "paras": [
    [
     "La antropologjie biologjiche o fisiche e studie il disvilup biologjic dai umans. La paleoantropologjie e je il studi des testemoneancis fossilis de evoluzion umane, fate soredut doprânt rescj di ominidis estints e di altris speciis di primats par determinâ i cambiaments morfologjics e comportamentâi inte dissendence umane, e ancje l'ambient dulà che la evoluzion e je avignude.",
     "Biological or physical anthropology studies the biological development of humans. Paleoanthropology is the study of fossil evidence for human evolution, mainly using remains from extinct hominin and other primate species to determine the morphological and behavioral changes in the human lineage, as well as the environment in which human evolution occurred."
    ],
    [
     "Lis etnografiis, cualchi volte, a son clamadis ancje “câs di studi”. L’identitât da l’etnograf e determine, in grande misure, ce che lui o je a scrivaran rispiet a culture, parcè che ogni etnograf al è influençât par la sô viodude.",
     "Ethnographies are also sometimes called case studies. Who the ethnographer is has a lot to do with what he or she will eventually write about a culture, because each researcher is influenced by his or her own perspective."
    ],
    [
     "Par dî il vêr, un etnograf al pierdarà simpri cualchi aspiet parcè che al no à il don da onisience. Storie culturâl: il studi de culture tal passât.",
     "In reality, an ethnographer will always miss some aspect because of lacking omniscience. Cultural history: the study of culture in the past."
    ]
   ],
   "qs": [
    {
     "q": "What does biological or physical anthropology study?",
     "a": [
      "the biological development of humans",
      "human biological development"
     ]
    },
    {
     "q": "Why will an ethnographer always miss some aspect?",
     "a": [
      "because they lack omniscience",
      "lack of omniscience",
      "they are not omniscient"
     ]
    },
    {
     "q": "What is cultural history?",
     "a": [
      "the study of culture in the past",
      "study of past culture"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short glossary entry of 80 to 150 words for a field you know. Define at least three terms, saying what each is called, how a term is used, and how something is regarded.",
   "sub": "A good answer uses jessi + participle with agreement, at least one vignî passive with an agent (dai …), and one impersonal si.",
   "use": [
    "clamade",
    "doprât",
    "considerât"
   ],
   "model": [
    "Une interazion di lunc periodi e je clamade simbiosi. Il tiermin pudiese al ven doprât dai entomolics in sens formâl par chest grup di insets. Chescj supuarts a la mnemonizazion si clamin mnemonics. Il rûl al è considerât come un dai miôrs di Brando.",
    "The model uses all three passive patterns: jessi + participle, vignî + participle with an agent, and impersonal si."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Chest al puarte a: cause and effect",
  "goal": "Link causes and effects across sentences with chest al puarte a, par vie di, par cheste reson and come risultât.",
  "can": [
   "Name a cause with par vie di and par colpe di",
   "Point back to a previous sentence with chest al puarte a and par cheste reson",
   "State a consequence with come risultât"
  ],
  "words": [
   [
    "puarte",
    "leads, brings",
    "v"
   ],
   [
    "puartà",
    "led, brought",
    "v"
   ],
   [
    "puartât",
    "led, brought",
    "v"
   ],
   [
    "concentrazions",
    "concentrations",
    "n"
   ],
   [
    "tossine",
    "toxin",
    "n"
   ],
   [
    "muerin",
    "die",
    "v"
   ],
   [
    "risultât",
    "result",
    "n"
   ],
   [
    "cressite",
    "growth",
    "n"
   ],
   [
    "pôre",
    "fear",
    "n"
   ],
   [
    "mancjance",
    "lack",
    "n"
   ],
   [
    "traspuarts",
    "transport",
    "n"
   ],
   [
    "nobiltât",
    "nobility",
    "n"
   ],
   [
    "influence",
    "influence",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "Point back to what you have just said with chest al puarte a: Chest al puarte a une classe di metodi ripetitîfs (This leads to the class of iterative methods).",
   "body": [
    "**Chest al puarte a** + noun means “this leads to”. Chest picks up the whole previous sentence as its subject: **Chest al puarte a une classe di metodi ripetitîfs**. In the past it is **al puartà** or **e à puartât**: **La pôre de mancjance di traspuarts e à puartât ae ipotesi che …**, “fears of lack of transport raised the possibility that …”.",
    "**Puartâ** can also take a person or group and **a** + infinitive, “to make someone do or have something”: **Chest al puartà la alte nobiltât a vê une grande influence ta politiche**, “this resulted in great political influence for the higher nobility”.",
    "To name a cause inside a sentence, use **par vie di** + noun: **I pes spes a muerin par vie des altis concentrazions de tossine tes aghis**. A similar phrase is **par colpe di**: **Chest par colpe da anession …**, “this is due to annexation …”.",
    "Two connectors open a sentence that follows from the one before: **Par cheste reson** (for this reason) and **Come risultât** (as a result). **Come risultât, i ambients umits a permetin la cressite di une vegjetazion di grant vivôr.**"
   ],
   "ex": [
    [
     "Chest al puarte a une classe di metodi ripetitîfs.",
     "This leads to the class of iterative methods."
    ],
    [
     "Chest al puartà la alte nobiltât a vê une grande influence ta politiche.",
     "This resulted in great political influence for the higher nobility."
    ],
    [
     "I pes spes a muerin par vie des altis concentrazions de tossine tes aghis.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Par cheste reson, lis pieris verdis ciertis voltis a son tignudis tant che prove de subduzion vie pal Archean.",
     "For this reason, greenstones are sometimes seen as evidence for subduction during the Archean."
    ],
    [
     "Come risultât, i ambients umits a permetin la cressite di une vegjetazion di grant vivôr.",
     "As a result, wet environments allow for lush vegetation to grow."
    ],
    [
     "La pôre de mancjance di traspuarts e à puartât ae ipotesi che la partide si scugnarès zuiâle a puartis sieradis cence i tifôs de scuadre.",
     "Fears of lack of transportation raised the possibility that the game would be forced to play behind closed doors without the team's supporters."
    ]
   ],
   "drills": [
    [
     "Say in Friulian: This leads to the class of iterative methods.",
     [
      "Chest al puarte a une classe di metodi ripetitîfs."
     ]
    ],
    [
     "Say in Friulian: This resulted in great political influence for the higher nobility.",
     [
      "Chest al puartà la alte nobiltât a vê une grande influence ta politiche."
     ]
    ],
    [
     "Say in Friulian with par vie di: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "I pes spes a muerin par vie des altis concentrazions de tossine tes aghis."
     ]
    ],
    [
     "Say in Friulian, starting with come risultât: As a result, wet environments allow lush vegetation to grow.",
     [
      "Come risultât, i ambients umits a permetin la cressite di une vegjetazion di grant vivôr."
     ]
    ],
    [
     "Say in Friulian: Fears of lack of transport raised the possibility that the game would be played behind closed doors without the team's supporters.",
     [
      "La pôre de mancjance di traspuarts e à puartât ae ipotesi che la partide si scugnarès zuiâle a puartis sieradis cence i tifôs de scuadre."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Dead fish in the river",
   "lines": [
    [
     "A",
     "I pes spes a muerin tes aghis dal flum.",
     "Fish often die in the waters of the river."
    ],
    [
     "B",
     "Parcè?",
     "Why?"
    ],
    [
     "A",
     "Par vie des altis concentrazions de tossine tes aghis.",
     "Because of the high concentrations of the toxin in the waters."
    ],
    [
     "B",
     "Duncje nadâ nol è sigûr.",
     "So swimming is not safe."
    ],
    [
     "A",
     "Al è vêr. Chest al puarte a une grande pôre tra la int.",
     "That is true. This leads to great fear among people."
    ],
    [
     "B",
     "Par cheste reson, la int no va tal flum.",
     "For this reason, people do not go into the river."
    ]
   ],
   "qs": [
    {
     "q": "Why do the fish die?",
     "a": [
      "because of high concentrations of the toxin",
      "toxin in the water",
      "the toxin"
     ]
    },
    {
     "q": "What does B conclude about swimming?",
     "a": [
      "it is not safe",
      "swimming is not safe"
     ]
    }
   ]
  }
 }
]);
