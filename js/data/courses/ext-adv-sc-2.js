import { advBlock } from './_adv.js';

// Sardinian B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SC_2 = advBlock('sc', 27, [
 {
  "level": "A2",
  "title": "Informal register: depes, ti and tua to one person",
  "goal": "Give an instruction to one person with depes, ti and tua, and contrast it with a statement about a group with depent.",
  "can": [
   "Say 'you must' to one person with depes",
   "Refer to the listener with ti and tua",
   "Contrast depes with depent for a group"
  ],
  "words": [
   [
    "prenotare",
    "to book",
    "v"
   ],
   [
    "telèfonu",
    "telephone",
    "n"
   ],
   [
    "cumpangia",
    "airline, company",
    "n"
   ],
   [
    "iscena",
    "scene",
    "n"
   ],
   [
    "seguresa",
    "safety",
    "n"
   ],
   [
    "garantire",
    "to ensure",
    "v"
   ],
   [
    "vìtima",
    "victim",
    "n"
   ],
   [
    "contare",
    "to tell",
    "v"
   ]
  ],
  "grammar": {
   "title": "Speaking to one person",
   "summary": "Depes prenotare means 'you must book', said to one person.",
   "body": [
    "To tell one person what they must do, Sardinian uses **depes**: **In cada casu, depes prenotare pro telèfonu deretu cun sa cumpangia**. The verb is followed by an infinitive.",
    "The same **depes** appears in **Pro controllare sa vìtima, in antis depes esaminare s'iscena pro garantire sa seguresa tua**, where **tua** means 'your' and follows its noun.",
    "The listener is also marked by **ti**: **Si ti ingolles proende a agiudare, dias pòdere isceti serbire a fàghere peus sas cosas** and **Pro pagos soddos carchi pitzinnu t'at a contare s'istòria**, where **t'** means 'to you'.",
    "A statement about a group looks different. In **Sos ingegneris genèticos depent isolare su gene chi bolent insertare in s'organismu retzidore** the verb is **depent** and no ti or tua appears, because nobody is addressed."
   ],
   "ex": [
    [
     "In cada casu, depes prenotare pro telèfonu deretu cun sa cumpangia.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Pro controllare sa vìtima, in antis depes esaminare s’iscena pro garantire sa seguresa tua.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "Si ti ingolles proende a agiudare, dias pòdere isceti serbire a fàghere peus sas cosas.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "Pro pagos soddos carchi pitzinnu t’at a contare s’istòria.",
     "For a few pennies some children will tell you the story."
    ],
    [
     "Sos ingegneris genèticos depent isolare su gene chi bolent insertare in s’organismu retzidore.",
     "Genetic engineers must isolate the gene they wish to insert into the host organism."
    ]
   ],
   "drills": [
    [
     "Say in Sardinian, to one person: In all cases, you must book by phone directly with the airline.",
     [
      "In cada casu, depes prenotare pro telèfonu deretu cun sa cumpangia."
     ]
    ],
    [
     "Say in Sardinian, to one person: To check the victim, you must first survey the scene to ensure your safety.",
     [
      "Pro controllare sa vìtima, in antis depes esaminare s’iscena pro garantire sa seguresa tua."
     ]
    ],
    [
     "Say in Sardinian, to one person: If you get hurt trying to help, you may only serve to make matters worse.",
     [
      "Si ti ingolles proende a agiudare, dias pòdere isceti serbire a fàghere peus sas cosas."
     ]
    ],
    [
     "Say in Sardinian: For a few pennies some children will tell you the story.",
     [
      "Pro pagos soddos carchi pitzinnu t’at a contare s’istòria."
     ]
    ],
    [
     "Say in Sardinian, about a group: Genetic engineers must isolate the gene they wish to insert into the host organism.",
     [
      "Sos ingegneris genèticos depent isolare su gene chi bolent insertare in s’organismu retzidore."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Advice to a friend",
   "lines": [
    [
     "A",
     "In cada casu, depes prenotare pro telèfonu deretu cun sa cumpangia.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "B",
     "Pro controllare sa vìtima, in antis depes esaminare s’iscena pro garantire sa seguresa tua.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "A",
     "Si ti ingolles proende a agiudare, dias pòdere isceti serbire a fàghere peus sas cosas.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "B",
     "Pro pagos soddos carchi pitzinnu t’at a contare s’istòria.",
     "For a few pennies some children will tell you the story."
    ],
    [
     "A",
     "Sa latitùdine geogràfica tocat de l’usare cun coidadu.",
     "Geographic latitude must be used with care."
    ],
    [
     "B",
     "Pro rapresentare custa operatzione, sa lìnia depet èssere estèndida.",
     "To represent such an operation, the line must be extended."
    ]
   ],
   "qs": [
    {
     "q": "How must the booking be made?",
     "a": [
      "by phone",
      "by phone directly with the airline"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words of advice to one friend about booking a flight and staying safe. Speak directly to your friend.",
   "sub": "Use depes at least once, plus ti or tua, and finish with a general statement.",
   "use": [
    "prenotare",
    "cumpangia",
    "seguresa"
   ],
   "model": [
    "In cada casu, depes prenotare pro telèfonu deretu cun sa cumpangia. Pro controllare sa vìtima, in antis depes esaminare s’iscena pro garantire sa seguresa tua. Pro pagos soddos carchi pitzinnu t’at a contare s’istòria.",
    "Speaks directly to one person with depes, ti and tua."
   ]
  },
  "situations": [
   {
    "prompt": "You are instructing one trainee directly: tell them that to check a victim they must first survey the scene to be safe.",
    "criteria": [
     "Addresses one person with depes",
     "Uses the matching possessive tua after its noun"
    ],
    "model": [
     "Pro controllare sa vìtima, in antis depes esaminare s’iscena pro garantire sa seguresa tua.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ],
    "evidence": [
     "Pro controllare sa vìtima, in antis depes esaminare s’iscena pro garantire sa seguresa tua.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ]
   },
   {
    "prompt": "In a general statement about a group of professionals, say what they must do, addressing nobody.",
    "criteria": [
     "Third-person plural verb depent",
     "No ti or tua; nobody addressed"
    ],
    "model": [
     "Sos ingegneris genèticos depent isolare su gene chi bolent insertare in s’organismu retzidore.",
     "Genetic engineers must isolate the gene they wish to insert into the host organism."
    ],
    "evidence": [
     "Sos ingegneris genèticos depent isolare su gene chi bolent insertare in s’organismu retzidore.",
     "Genetic engineers must isolate the gene they wish to insert into the host organism."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal register: depet èssere and tocat de",
  "goal": "State a formal obligation about a thing with depet èssere and tocat de, and contrast it with softer advice to one person.",
  "can": [
   "Say what must be done with tocat de + infinitive",
   "Say a thing must be done with depet èssere + participle",
   "Give softer advice with dias dèpere"
  ],
  "words": [
   [
    "tocat de",
    "it is necessary to",
    "phrase"
   ],
   [
    "coidadu",
    "care",
    "n"
   ],
   [
    "rapresentare",
    "to represent",
    "v"
   ],
   [
    "operatzione",
    "operation",
    "n"
   ],
   [
    "lìnia",
    "line",
    "n"
   ],
   [
    "estèndida",
    "extended",
    "adj"
   ],
   [
    "issèberos",
    "choices",
    "n"
   ],
   [
    "atziones",
    "actions",
    "n"
   ],
   [
    "desideràbiles",
    "desirable",
    "adj"
   ],
   [
    "seberare",
    "to choose",
    "v"
   ],
   [
    "atentzione",
    "attention",
    "n"
   ],
   [
    "alleàntzia",
    "alliance",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal obligation about things",
   "summary": "Sa lìnia depet èssere estèndida means 'the line must be extended'.",
   "body": [
    "In formal, written Sardinian an obligation is often stated about a thing rather than a person. **Sa latitùdine geogràfica tocat de l'usare cun coidadu** uses **tocat de** plus an infinitive to say that latitude must be used with care.",
    "Another pattern is **depet èssere** plus a participle: **Pro rapresentare custa operatzione, sa lìnia depet èssere estèndida**. The participle **estèndida** agrees with the feminine **lìnia**.",
    "With a plural subject the verb is **devent**: **Sos issèberos devent èssere fatos intre atziones desideràbiles ma chi s'escludent a pare**. The participle **fatos** is masculine plural.",
    "Advice to one reader is softer: **Dias dèpere seberare cun atentzione sa cumpangia aèrea Frequent Flyer in un'alleàntzia** says 'you should choose', and nothing in the sentence names the thing that must be done as its subject."
   ],
   "ex": [
    [
     "Sa latitùdine geogràfica tocat de l’usare cun coidadu.",
     "Geographic latitude must be used with care."
    ],
    [
     "Pro rapresentare custa operatzione, sa lìnia depet èssere estèndida.",
     "To represent such an operation, the line must be extended."
    ],
    [
     "Sos issèberos devent èssere fatos intre atziones desideràbiles ma chi s'escludent a pare.",
     "Choices must be made between desirable yet mutually exclusive actions."
    ],
    [
     "Dias dèpere seberare cun atentzione sa cumpangia aèrea Frequent Flyer in un’alleàntzia.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "Pro controllare sa vìtima, in antis depes esaminare s’iscena pro garantire sa seguresa tua.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ]
   ],
   "drills": [
    [
     "Say in Sardinian: Geographic latitude must be used with care.",
     [
      "Sa latitùdine geogràfica tocat de l’usare cun coidadu."
     ]
    ],
    [
     "Say in Sardinian: To represent such an operation, the line must be extended.",
     [
      "Pro rapresentare custa operatzione, sa lìnia depet èssere estèndida."
     ]
    ],
    [
     "Say in Sardinian: Choices must be made between desirable yet mutually exclusive actions.",
     [
      "Sos issèberos devent èssere fatos intre atziones desideràbiles ma chi s'escludent a pare."
     ]
    ],
    [
     "Say in Sardinian, as soft advice: You should choose your Frequent Flyer airline in an alliance carefully.",
     [
      "Dias dèpere seberare cun atentzione sa cumpangia aèrea Frequent Flyer in un’alleàntzia."
     ]
    ],
    [
     "Say in Sardinian, to one person (informal): To check the victim, you must first survey the scene to ensure your safety.",
     [
      "Pro controllare sa vìtima, in antis depes esaminare s’iscena pro garantire sa seguresa tua."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Rules and advice",
   "lines": [
    [
     "A",
     "Sa latitùdine geogràfica tocat de l’usare cun coidadu.",
     "Geographic latitude must be used with care."
    ],
    [
     "B",
     "Dias dèpere seberare cun atentzione sa cumpangia aèrea Frequent Flyer in un’alleàntzia.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "A",
     "Pro rapresentare custa operatzione, sa lìnia depet èssere estèndida.",
     "To represent such an operation, the line must be extended."
    ],
    [
     "B",
     "In cada casu, depes prenotare pro telèfonu deretu cun sa cumpangia.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "A",
     "Sos issèberos devent èssere fatos intre atziones desideràbiles ma chi s'escludent a pare.",
     "Choices must be made between desirable yet mutually exclusive actions."
    ],
    [
     "B",
     "Pro controllare sa vìtima, in antis depes esaminare s’iscena pro garantire sa seguresa tua.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ]
   ],
   "qs": [
    {
     "q": "What must be used with care?",
     "a": [
      "geographic latitude",
      "latitude"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words of rules for a technical manual. State two obligations about things in a formal style, then give one piece of softer advice.",
   "sub": "One tocat de sentence, one depet èssere sentence and one dias dèpere sentence.",
   "use": [
    "coidadu",
    "lìnia",
    "atentzione"
   ],
   "model": [
    "Sa latitùdine geogràfica tocat de l’usare cun coidadu. Pro rapresentare custa operatzione, sa lìnia depet èssere estèndida. Dias dèpere seberare cun atentzione sa cumpangia aèrea Frequent Flyer in un’alleàntzia.",
    "Gives two formal obligations and one piece of softer advice."
   ]
  },
  "situations": [
   {
    "prompt": "In a formal written text, state that a line has to be extended to represent an operation, naming the thing rather than a person.",
    "criteria": [
     "The line (a thing) is the subject",
     "Uses depet èssere plus the agreeing feminine participle"
    ],
    "model": [
     "Pro rapresentare custa operatzione, sa lìnia depet èssere estèndida.",
     "To represent such an operation, the line must be extended."
    ],
    "evidence": [
     "Pro rapresentare custa operatzione, sa lìnia depet èssere estèndida.",
     "To represent such an operation, the line must be extended."
    ]
   },
   {
    "prompt": "You give advice to one reader on how to choose a frequent-flyer airline carefully, in a softer, personal tone.",
    "criteria": [
     "Advice to one reader with dias dèpere",
     "Does not make the thing that must be done the subject"
    ],
    "model": [
     "Dias dèpere seberare cun atentzione sa cumpangia aèrea Frequent Flyer in un’alleàntzia.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    "evidence": [
     "Dias dèpere seberare cun atentzione sa cumpangia aèrea Frequent Flyer in un’alleàntzia.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Informal register: bare imperatives and tuos, tou",
  "goal": "Give informal advice to one person with bare imperatives and postposed tuos and tou, and contrast it with a formal requirement.",
  "can": [
   "Give an informal command with Controlla and Pensa",
   "Say 'your' with tuos and tou after a noun",
   "Contrast with a formal rule using sunt obligados a"
  ],
  "words": [
   [
    "tuos",
    "your (masculine plural)",
    "adj"
   ],
   [
    "tou",
    "your (masculine)",
    "adj"
   ],
   [
    "ammenta",
    "remember",
    "v"
   ],
   [
    "controlla",
    "check",
    "v"
   ],
   [
    "pensa",
    "think",
    "v"
   ],
   [
    "obligados",
    "required",
    "adj"
   ],
   [
    "bestire",
    "to wear",
    "v"
   ],
   [
    "pantalones",
    "trousers",
    "n"
   ],
   [
    "benujos",
    "knees",
    "n"
   ],
   [
    "lapis",
    "pencil",
    "n"
   ],
   [
    "eticheta",
    "label",
    "n"
   ],
   [
    "situ",
    "website",
    "n"
   ]
  ],
  "grammar": {
   "title": "Informal advice and formal requirements",
   "summary": "Controlla s'eticheta means 'check the label', a bare imperative to one person.",
   "body": [
    "Informal advice to one person is a bare imperative: **Controlla s'eticheta pro sas istrutziones pretzisas de primu agiudu pro cussu velenu ispetzìficu** and **Pensa a sos percursos de iscì comente percursos sìmiles a sos escursionìsticos**. There is no subject.",
    "The same voice appears in **Intende·ti lìberu de marcare sos sinnos tuos cun su lapis, ma ammenta chi sos sinnos de inchinu imprentados nche sunt in cue pro una resone musicale, tando a su sòlitu tocat de los rispetare**. Here **ammenta** is 'remember' and **tuos** is 'your', placed after the noun.",
    "Singular follows the same order: **Cando as a èssere de àju cun sa formatatzione e s'editing in ìnternet, tando a pustis dias pòdere creare su situ tou**. Here **tou** ('your') follows **situ**.",
    "The formal alternative states a requirement about a group: **Segundu sa matessi lìnia, sos òmines sunt obligados a bestire cun pantalones chi coberrent sos benujos**. The participle **obligados** is masculine plural, and nobody is addressed."
   ],
   "ex": [
    [
     "Controlla s’eticheta pro sas istrutziones pretzisas de primu agiudu pro cussu velenu ispetzìficu.",
     "Check the label for specific first aid instructions for that specific poison."
    ],
    [
     "Pensa a sos percursos de iscì comente percursos sìmiles a sos escursionìsticos.",
     "Think of the skiing route as of a similar hiking route."
    ],
    [
     "Intende·ti lìberu de marcare sos sinnos tuos cun su lapis, ma ammenta chi sos sinnos de inchinu imprentados nche sunt in cue pro una resone musicale, tando a su sòlitu tocat de los rispetare.",
     "Feel free to pencil in your own marks, but remember the printed bowing marks are there for a musical reason, so they should usually be respected."
    ],
    [
     "Cando as a èssere de àju cun sa formatatzione e s’editing in ìnternet, tando a pustis dias pòdere creare su situ tou.",
     "After you become comfortable with formatting and editing on the web, then later, you might create your own website."
    ],
    [
     "Segundu sa matessi lìnia, sos òmines sunt obligados a bestire cun pantalones chi coberrent sos benujos.",
     "Along the same line, men are required to wear trousers covering the knees."
    ]
   ],
   "drills": [
    [
     "Say in Sardinian, to one person: Check the label for specific first aid instructions for that specific poison.",
     [
      "Controlla s’eticheta pro sas istrutziones pretzisas de primu agiudu pro cussu velenu ispetzìficu."
     ]
    ],
    [
     "Say in Sardinian, to one person: Think of the skiing route as of a similar hiking route.",
     [
      "Pensa a sos percursos de iscì comente percursos sìmiles a sos escursionìsticos."
     ]
    ],
    [
     "Say in Sardinian, to one person: Feel free to pencil in your own marks, but remember the printed bowing marks are there for a musical reason, so they should usually be respected.",
     [
      "Intende·ti lìberu de marcare sos sinnos tuos cun su lapis, ma ammenta chi sos sinnos de inchinu imprentados nche sunt in cue pro una resone musicale, tando a su sòlitu tocat de los rispetare."
     ]
    ],
    [
     "Say in Sardinian, to one person: After you become comfortable with formatting and editing on the web, then later, you might create your own website.",
     [
      "Cando as a èssere de àju cun sa formatatzione e s’editing in ìnternet, tando a pustis dias pòdere creare su situ tou."
     ]
    ],
    [
     "Say in Sardinian, as a formal rule: Along the same line, men are required to wear trousers covering the knees.",
     [
      "Segundu sa matessi lìnia, sos òmines sunt obligados a bestire cun pantalones chi coberrent sos benujos."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Advice and rules",
   "lines": [
    [
     "A",
     "Controlla s’eticheta pro sas istrutziones pretzisas de primu agiudu pro cussu velenu ispetzìficu.",
     "Check the label for specific first aid instructions for that specific poison."
    ],
    [
     "B",
     "Segundu sa matessi lìnia, sos òmines sunt obligados a bestire cun pantalones chi coberrent sos benujos.",
     "Along the same line, men are required to wear trousers covering the knees."
    ],
    [
     "A",
     "Pensa a sos percursos de iscì comente percursos sìmiles a sos escursionìsticos.",
     "Think of the skiing route as of a similar hiking route."
    ],
    [
     "B",
     "Cando as a èssere de àju cun sa formatatzione e s’editing in ìnternet, tando a pustis dias pòdere creare su situ tou.",
     "After you become comfortable with formatting and editing on the web, then later, you might create your own website."
    ],
    [
     "A",
     "Intende·ti lìberu de marcare sos sinnos tuos cun su lapis, ma ammenta chi sos sinnos de inchinu imprentados nche sunt in cue pro una resone musicale, tando a su sòlitu tocat de los rispetare.",
     "Feel free to pencil in your own marks, but remember the printed bowing marks are there for a musical reason, so they should usually be respected."
    ],
    [
     "B",
     "Pro controllare sa vìtima, in antis depes esaminare s’iscena pro garantire sa seguresa tua.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ]
   ],
   "qs": [
    {
     "q": "What are men required to wear?",
     "a": [
      "trousers",
      "trousers covering the knees"
     ]
    }
   ]
  },
  "text": {
   "title": "Advice to you and rules for everyone",
   "kind": "Article",
   "paras": [
    [
     "Controlla s’eticheta pro sas istrutziones pretzisas de primu agiudu pro cussu velenu ispetzìficu. Pensa a sos percursos de iscì comente percursos sìmiles a sos escursionìsticos.",
     "Check the label for specific first aid instructions for that specific poison. Think of the skiing route as of a similar hiking route."
    ],
    [
     "Intende·ti lìberu de marcare sos sinnos tuos cun su lapis, ma ammenta chi sos sinnos de inchinu imprentados nche sunt in cue pro una resone musicale, tando a su sòlitu tocat de los rispetare.",
     "Feel free to pencil in your own marks, but remember the printed bowing marks are there for a musical reason, so they should usually be respected."
    ],
    [
     "Cando as a èssere de àju cun sa formatatzione e s’editing in ìnternet, tando a pustis dias pòdere creare su situ tou. Segundu sa matessi lìnia, sos òmines sunt obligados a bestire cun pantalones chi coberrent sos benujos.",
     "After you become comfortable with formatting and editing on the web, then later, you might create your own website. Along the same line, men are required to wear trousers covering the knees."
    ]
   ],
   "qs": [
    {
     "q": "What should you check the label for?",
     "a": [
      "first aid instructions",
      "specific first aid instructions"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words of advice to a friend, using bare imperatives and your-forms, then add one formal rule about what people are required to do.",
   "sub": "Two imperatives, one tuos or tou, and one formal sentence with sunt obligados a.",
   "use": [
    "controlla",
    "pensa",
    "lapis"
   ],
   "model": [
    "Controlla s’eticheta pro sas istrutziones pretzisas de primu agiudu pro cussu velenu ispetzìficu. Pensa a sos percursos de iscì comente percursos sìmiles a sos escursionìsticos. Intende·ti lìberu de marcare sos sinnos tuos cun su lapis, ma ammenta chi sos sinnos de inchinu imprentados nche sunt in cue pro una resone musicale, tando a su sòlitu tocat de los rispetare. Segundu sa matessi lìnia, sos òmines sunt obligados a bestire cun pantalones chi coberrent sos benujos.",
    "Gives informal imperatives with tuos, then a formal requirement."
   ]
  },
  "situations": [
   {
    "prompt": "Give friendly informal advice to one person about reading the label on a poison container for first aid instructions.",
    "criteria": [
     "A bare imperative with no subject",
     "Mentions checking the label (s’eticheta)"
    ],
    "model": [
     "Controlla s’eticheta pro sas istrutziones pretzisas de primu agiudu pro cussu velenu ispetzìficu.",
     "Check the label for specific first aid instructions for that specific poison."
    ],
    "evidence": [
     "Controlla s’eticheta pro sas istrutziones pretzisas de primu agiudu pro cussu velenu ispetzìficu.",
     "Check the label for specific first aid instructions for that specific poison."
    ]
   },
   {
    "prompt": "In a formal notice, state a dress requirement for men (trousers covering the knees) without addressing anyone.",
    "criteria": [
     "Requirement about a group in the third person",
     "Uses sunt obligados with the plural participle"
    ],
    "model": [
     "Segundu sa matessi lìnia, sos òmines sunt obligados a bestire cun pantalones chi coberrent sos benujos.",
     "Along the same line, men are required to wear trousers covering the knees."
    ],
    "evidence": [
     "Segundu sa matessi lìnia, sos òmines sunt obligados a bestire cun pantalones chi coberrent sos benujos.",
     "Along the same line, men are required to wear trousers covering the knees."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Si podet puru nàrrere, a ùrtimu, a s'agabbu: restating and closing",
  "goal": "Restate a point with si podet puru nàrrere chi and close a sequence with a ùrtimu, a s'agabbu and in fines, then write a summary.",
  "can": [
   "Restate an idea with si podet puru nàrrere chi",
   "Close a sequence with a ùrtimu and a s'agabbu",
   "Close a summary with in fines"
  ],
  "words": [
   [
    "prammàtica",
    "pragmatics",
    "n"
   ],
   [
    "collegat",
    "links",
    "v"
   ],
   [
    "protistas",
    "protists",
    "n"
   ],
   [
    "mitocòndrios",
    "mitochondria",
    "n"
   ],
   [
    "flùidos",
    "fluids",
    "n"
   ],
   [
    "iperosmòticos",
    "hyperosmotic",
    "adj"
   ],
   [
    "genoma",
    "genome",
    "n"
   ],
   [
    "progetu",
    "project",
    "n"
   ],
   [
    "obietivu",
    "goal",
    "n"
   ],
   [
    "mapare",
    "to map",
    "v"
   ],
   [
    "istrutura",
    "structure",
    "n"
   ],
   [
    "iscala",
    "scale",
    "n"
   ],
   [
    "cosmu",
    "cosmos",
    "n"
   ]
  ],
  "grammar": {
   "title": "Restating and closing",
   "summary": "A ùrtimu opens the last point and si podet puru nàrrere chi restates one.",
   "body": [
    "**Si podet puru nàrrere chi** restates an idea in other words: **Si podet puru nàrrere chi sa prammàtica collegat la limba a s'atzione**.",
    "**A ùrtimu** marks the last point in a sequence and is followed by a comma: **A ùrtimu, aiant iscobertu unos cantos protistas chi lis mancant sos mitocòndrios** and **A ùrtimu, sos animales de abba durche giughent sos flùidos de su corpus chi sunt iperosmòticos a s'abba frisca**.",
    "**A s'agabbu** also closes a list: **A s'agabbu, su progetu genoma umanu l'ant aviadu in su 1990 cun s'obietivu de mapare su genoma umanu generale**.",
    "**In fines** closes in the same way: **In fines, s'ùrtimu est de importu pro cumprèndere s'istrutura a ampra iscala de su cosmu**. A summary can restate with si podet puru nàrrere chi and end with one of these."
   ],
   "ex": [
    [
     "Si podet puru nàrrere chi sa prammàtica collegat la limba a s’atzione.",
     "In other words, pragmatics link language to action."
    ],
    [
     "A ùrtimu, aiant iscobertu unos cantos protistas chi lis mancant sos mitocòndrios.",
     "Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "A ùrtimu, sos animales de abba durche giughent sos flùidos de su corpus chi sunt iperosmòticos a s’abba frisca.",
     "Finally, freshwater animals have body fluids that are hyperosmotic to fresh water."
    ],
    [
     "A s’agabbu, su progetu genoma umanu l’ant aviadu in su 1990 cun s’obietivu de mapare su genoma umanu generale.",
     "Finally, the Human Genome Project was launched in 1990 with the goal of mapping the general human genome."
    ],
    [
     "In fines, s’ùrtimu est de importu pro cumprèndere s’istrutura a ampra iscala de su cosmu.",
     "Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ]
   ],
   "drills": [
    [
     "Say in Sardinian: In other words, pragmatics link language to action.",
     [
      "Si podet puru nàrrere chi sa prammàtica collegat la limba a s’atzione."
     ]
    ],
    [
     "Say in Sardinian: Finally, some protists lacking mitochondria were discovered.",
     [
      "A ùrtimu, aiant iscobertu unos cantos protistas chi lis mancant sos mitocòndrios."
     ]
    ],
    [
     "Say in Sardinian: Finally, freshwater animals have body fluids that are hyperosmotic to fresh water.",
     [
      "A ùrtimu, sos animales de abba durche giughent sos flùidos de su corpus chi sunt iperosmòticos a s’abba frisca."
     ]
    ],
    [
     "Say in Sardinian: Finally, the Human Genome Project was launched in 1990 with the goal of mapping the general human genome.",
     [
      "A s’agabbu, su progetu genoma umanu l’ant aviadu in su 1990 cun s’obietivu de mapare su genoma umanu generale."
     ]
    ],
    [
     "Say in Sardinian: Finally, the latter is important for the understanding of the large-scale structure of the cosmos.",
     [
      "In fines, s’ùrtimu est de importu pro cumprèndere s’istrutura a ampra iscala de su cosmu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Summing up",
   "lines": [
    [
     "A",
     "Si podet puru nàrrere chi sa prammàtica collegat la limba a s’atzione.",
     "In other words, pragmatics link language to action."
    ],
    [
     "B",
     "A ùrtimu, aiant iscobertu unos cantos protistas chi lis mancant sos mitocòndrios.",
     "Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "A",
     "A ùrtimu, sos animales de abba durche giughent sos flùidos de su corpus chi sunt iperosmòticos a s’abba frisca.",
     "Finally, freshwater animals have body fluids that are hyperosmotic to fresh water."
    ],
    [
     "B",
     "A s’agabbu, su progetu genoma umanu l’ant aviadu in su 1990 cun s’obietivu de mapare su genoma umanu generale.",
     "Finally, the Human Genome Project was launched in 1990 with the goal of mapping the general human genome."
    ],
    [
     "A",
     "In fines, s’ùrtimu est de importu pro cumprèndere s’istrutura a ampra iscala de su cosmu.",
     "Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "B",
     "Si podet puru nàrrere chi sa prammàtica collegat la limba a s’atzione.",
     "In other words, pragmatics link language to action."
    ]
   ],
   "qs": [
    {
     "q": "When was the genome project started?",
     "a": [
      "in 1990",
      "1990"
     ]
    }
   ]
  },
  "text": {
   "title": "Closing an explanation",
   "kind": "Article",
   "paras": [
    [
     "Si podet puru nàrrere chi sa prammàtica collegat la limba a s’atzione. A ùrtimu, aiant iscobertu unos cantos protistas chi lis mancant sos mitocòndrios.",
     "In other words, pragmatics link language to action. Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "A ùrtimu, sos animales de abba durche giughent sos flùidos de su corpus chi sunt iperosmòticos a s’abba frisca. In fines, s’ùrtimu est de importu pro cumprèndere s’istrutura a ampra iscala de su cosmu.",
     "Finally, freshwater animals have body fluids that are hyperosmotic to fresh water. Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "A s’agabbu, su progetu genoma umanu l’ant aviadu in su 1990 cun s’obietivu de mapare su genoma umanu generale.",
     "Finally, the Human Genome Project was launched in 1990 with the goal of mapping the general human genome."
    ]
   ],
   "qs": [
    {
     "q": "What lacks mitochondria?",
     "a": [
      "some protists",
      "protists"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a summary of 80 to 150 words of a scientific topic. Restate your main idea with si podet puru nàrrere chi and close it with a ùrtimu or a s'agabbu.",
   "sub": "A restated point, a closing marker, and at least two of the unit's words.",
   "use": [
    "prammàtica",
    "protistas",
    "genoma"
   ],
   "model": [
    "Si podet puru nàrrere chi sa prammàtica collegat la limba a s’atzione. A ùrtimu, aiant iscobertu unos cantos protistas chi lis mancant sos mitocòndrios. A s’agabbu, su progetu genoma umanu l’ant aviadu in su 1990 cun s’obietivu de mapare su genoma umanu generale.",
    "Restates a point, then closes with a ùrtimu and a s'agabbu."
   ]
  }
 }
]);
