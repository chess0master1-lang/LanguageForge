import { advBlock } from './_adv.js';

// Friulian B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FUR_2 = advBlock('fur', 27, [
 {
  "level": "A2",
  "title": "Register: tu to one person, si to everyone",
  "goal": "Tell one person what to do with tu, and state a general instruction with impersonal si.",
  "can": [
   "Address one reader directly with tu âs prime di",
   "State a general rule with si scuen and si varès di"
  ],
  "words": [
   [
    "prenotâ",
    "to book",
    "v"
   ],
   [
    "biliet",
    "ticket",
    "n"
   ],
   [
    "compagnie",
    "company, airline",
    "n"
   ],
   [
    "svol",
    "flight",
    "n"
   ],
   [
    "sigurece",
    "safety",
    "n"
   ],
   [
    "analizâ",
    "to survey, to analyse",
    "v"
   ],
   [
    "garantî",
    "to ensure",
    "v"
   ],
   [
    "sene",
    "scene",
    "n"
   ],
   [
    "vitime",
    "victim",
    "n"
   ],
   [
    "atenzion",
    "care, attention",
    "n"
   ],
   [
    "dret",
    "direct, straight",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Speaking to one person or to everyone",
   "summary": "Tu âs prime di analizâ la sene tells one person what to do first, while si scuen prenotâ states a rule for anyone.",
   "body": [
    "Friulian can address one reader directly with the subject clitic **tu** and a second-person verb. In **Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece** the reader is called 'you', and **tô** is the matching 'your'.",
    "The same kind of instruction can be given with no 'you' at all, using impersonal **si**: **Dut câs si scuen prenotâ il biliet par telefon dret cu la compagnie di svol**. Nobody is addressed; the rule applies to anyone.",
    "A third example, **Si varès di sielzi cun atenzion il program fedeltât cuntune compagnie di svol che e fâs part di une aleance**, also uses **si** and gives advice in a general way. In these examples tu appears where one person is addressed and si where nobody is."
   ],
   "ex": [
    [
     "Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "Dut câs si scuen prenotâ il biliet par telefon dret cu la compagnie di svol",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Se tu ti fasis mâl cirint di judâ, tu finissis par coventâ dome par fâ lâ in piês lis robis.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "Si varès di sielzi cun atenzion il program fedeltât cuntune compagnie di svol che e fâs part di une aleance.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ]
   ],
   "drills": [
    [
     "Say in Friulian, to one person: To check the victim, you must first survey the scene to ensure your safety.",
     [
      "Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece."
     ]
    ],
    [
     "Say in Friulian, with nobody addressed: In all cases, you must book by phone directly with the airline.",
     [
      "Dut câs si scuen prenotâ il biliet par telefon dret cu la compagnie di svol"
     ]
    ],
    [
     "Say in Friulian: Choices must be made between desirable yet mutually exclusive actions.",
     [
      "Si à di sielzi tra azions vantazosis ma che a si escludin une cun chê altre."
     ]
    ],
    [
     "Say in Friulian, to one person: If you get hurt trying to help, you may only serve to make matters worse.",
     [
      "Se tu ti fasis mâl cirint di judâ, tu finissis par coventâ dome par fâ lâ in piês lis robis."
     ]
    ],
    [
     "Say in Friulian: You should choose your Frequent Flyer airline in an alliance carefully.",
     [
      "Si varès di sielzi cun atenzion il program fedeltât cuntune compagnie di svol che e fâs part di une aleance."
     ]
    ]
   ],
   "mistake": [
    "Dut câs tu scuen prenotâ il biliet par telefon dret cu la compagnie di svol",
    "Dut câs si scuen prenotâ il biliet par telefon dret cu la compagnie di svol",
    "In the attested rule scuen goes with si, which addresses nobody, not with tu."
   ]
  },
  "dialogue": {
   "title": "Booking a flight",
   "lines": [
    [
     "A",
     "Bundì!",
     "Hello!"
    ],
    [
     "A",
     "Dut câs si scuen prenotâ il biliet par telefon dret cu la compagnie di svol",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "B",
     "Si varès di sielzi cun atenzion il program fedeltât cuntune compagnie di svol che e fâs part di une aleance.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "A",
     "Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "B",
     "Se tu ti fasis mâl cirint di judâ, tu finissis par coventâ dome par fâ lâ in piês lis robis.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "A",
     "Graciis!",
     "Thank you!"
    ],
    [
     "B",
     "Mandi!",
     "Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "How must the ticket be booked?",
     "a": [
      "by phone",
      "by phone directly with the airline"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words of advice to a friend who is about to book a flight. Tell your friend directly what to do, then add one general rule that anyone should follow.",
   "sub": "One instruction addressed to tu, one general rule with si, and a closing greeting.",
   "use": [
    "biliet",
    "compagnie",
    "atenzion"
   ],
   "model": [
    "Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece. Dut câs si scuen prenotâ il biliet par telefon dret cu la compagnie di svol Si varès di sielzi cun atenzion il program fedeltât cuntune compagnie di svol che e fâs part di une aleance. Graciis! Mandi!",
    "Mixes a direct tu instruction with general si rules."
   ]
  },
  "situations": [
   {
    "prompt": "You are coaching one first-aid learner directly. Tell that person what they must do first at the scene.",
    "criteria": [
     "Addresses the learner directly with the clitic tu and a second-person verb",
     "Uses the matching possessive tô for their safety"
    ],
    "model": [
     "Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ],
    "evidence": [
     "Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ]
   },
   {
    "prompt": "You are writing a general travel notice that applies to anyone and addresses nobody in particular: tickets must be booked by phone directly with the airline.",
    "criteria": [
     "Uses impersonal si, with no tu",
     "States the rule for anyone, about booking the ticket by phone"
    ],
    "model": [
     "Dut câs si scuen prenotâ il biliet par telefon dret cu la compagnie di svol",
     "In all cases, you must book by phone directly with the airline."
    ],
    "evidence": [
     "Dut câs si scuen prenotâ il biliet par telefon dret cu la compagnie di svol",
     "In all cases, you must book by phone directly with the airline."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal register: a di jessi + participle",
  "goal": "State an obligation in formal, impersonal style with à di jessi and a participle, and contrast it with a direct tu instruction.",
  "can": [
   "Say that something must be done with à di jessi + participle",
   "Contrast the formal si à di with the informal tu âs prime di"
  ],
  "words": [
   [
    "doprade",
    "used (feminine)",
    "adj"
   ],
   [
    "estese",
    "extended (feminine)",
    "adj"
   ],
   [
    "rapresentâ",
    "to represent",
    "v"
   ],
   [
    "operazion",
    "operation",
    "n"
   ],
   [
    "linee",
    "line",
    "n"
   ],
   [
    "latitudin",
    "latitude",
    "n"
   ],
   [
    "gjeografiche",
    "geographic",
    "adj"
   ],
   [
    "sintiment",
    "feeling, care",
    "n"
   ],
   [
    "azions",
    "actions",
    "n"
   ],
   [
    "escludin",
    "exclude",
    "v"
   ],
   [
    "vantazosis",
    "advantageous",
    "adj"
   ],
   [
    "aleance",
    "alliance",
    "n"
   ]
  ],
  "grammar": {
   "title": "Obligation in formal style",
   "summary": "La linee à di jessi estese says that the line must be extended, with no one addressed.",
   "body": [
    "In formal, written Friulian an obligation is often stated about a thing rather than a person. In **La latitudin gjeografiche e à di jessi doprade cun sintiment** the subject is the latitude, and the verb phrase is **à di jessi** plus a participle, **doprade**, which agrees with the feminine subject.",
    "The same pattern appears in **Par rapresentâ cheste operazion, la linee à di jessi estese**. Again the subject is a thing, and the participle **estese** is feminine to match **linee**.",
    "A general rule with no subject at all uses impersonal **si**: **Si à di sielzi tra azions vantazosis ma che a si escludin une cun chê altre**.",
    "The informal alternative speaks to the reader: **Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece**. Compare tu âs prime di with the formal à di jessi and si à di."
   ],
   "ex": [
    [
     "La latitudin gjeografiche e à di jessi doprade cun sintiment.",
     "Geographic latitude must be used with care."
    ],
    [
     "Par rapresentâ cheste operazion, la linee à di jessi estese.",
     "To represent such an operation, the line must be extended."
    ],
    [
     "Si à di sielzi tra azions vantazosis ma che a si escludin une cun chê altre.",
     "Choices must be made between desirable yet mutually exclusive actions."
    ],
    [
     "Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ]
   ],
   "drills": [
    [
     "Say in Friulian: Geographic latitude must be used with care.",
     [
      "La latitudin gjeografiche e à di jessi doprade cun sintiment."
     ]
    ],
    [
     "Say in Friulian: To represent such an operation, the line must be extended.",
     [
      "Par rapresentâ cheste operazion, la linee à di jessi estese."
     ]
    ],
    [
     "Say in Friulian, with nobody addressed: Choices must be made between desirable yet mutually exclusive actions.",
     [
      "Si à di sielzi tra azions vantazosis ma che a si escludin une cun chê altre."
     ]
    ],
    [
     "Say in Friulian, to one person: To check the victim, you must first survey the scene to ensure your safety.",
     [
      "Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece."
     ]
    ],
    [
     "Say in Friulian: You should choose your Frequent Flyer airline in an alliance carefully.",
     [
      "Si varès di sielzi cun atenzion il program fedeltât cuntune compagnie di svol che e fâs part di une aleance."
     ]
    ]
   ],
   "mistake": [
    "La latitudin gjeografiche e à di jessi doprât cun sintiment",
    "La latitudin gjeografiche e à di jessi doprade cun sintiment.",
    "The participle must agree with the feminine subject latitudin, so doprade, not doprât."
   ]
  },
  "dialogue": {
   "title": "Two ways to give a rule",
   "lines": [
    [
     "A",
     "Par rapresentâ cheste operazion, la linee à di jessi estese.",
     "To represent such an operation, the line must be extended."
    ],
    [
     "B",
     "Si à di sielzi tra azions vantazosis ma che a si escludin une cun chê altre.",
     "Choices must be made between desirable yet mutually exclusive actions."
    ],
    [
     "A",
     "La latitudin gjeografiche e à di jessi doprade cun sintiment.",
     "Geographic latitude must be used with care."
    ],
    [
     "B",
     "Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "A",
     "Si varès di sielzi cun atenzion il program fedeltât cuntune compagnie di svol che e fâs part di une aleance.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "B",
     "Se tu ti fasis mâl cirint di judâ, tu finissis par coventâ dome par fâ lâ in piês lis robis.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ]
   ],
   "qs": [
    {
     "q": "Which sentence speaks directly to the reader?",
     "a": [
      "the one with tu âs prime di",
      "tu âs prime di analizâ la sene"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words giving two rules for careful travel planning, once in a formal impersonal style and once speaking directly to a friend.",
   "sub": "One formal rule with à di jessi or si à di, one informal instruction with tu, and a brief contrast.",
   "use": [
    "sintiment"
   ],
   "model": [
    "La latitudin gjeografiche e à di jessi doprade cun sintiment. Si à di sielzi tra azions vantazosis ma che a si escludin une cun chê altre. Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece.",
    "Gives a formal rule, a general rule and a direct instruction."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal technical text and must state that a line has to be extended, speaking about the thing, not a person.",
    "criteria": [
     "Subject is the line, not an addressed person",
     "Uses à di jessi plus the agreeing feminine participle"
    ],
    "model": [
     "Par rapresentâ cheste operazion, la linee à di jessi estese.",
     "To represent such an operation, the line must be extended."
    ],
    "evidence": [
     "Par rapresentâ cheste operazion, la linee à di jessi estese.",
     "To represent such an operation, the line must be extended."
    ]
   },
   {
    "prompt": "You are talking informally to one reader and telling them what they must do before checking a victim.",
    "criteria": [
     "Speaks to one person with tu",
     "Uses tu âs prime di, not à di jessi"
    ],
    "model": [
     "Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ],
    "evidence": [
     "Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Informal tu and formal register",
  "goal": "Choose between direct tu advice and impersonal, formal statements, and label a use as formal with in sens formâl.",
  "can": [
   "Give informal advice with tu and an imperative such as va",
   "Label a formal use with in sens formâl",
   "Write impersonal statements with an infinitive subject"
  ],
  "words": [
   [
    "formâl",
    "formal",
    "adj"
   ],
   [
    "entomolics",
    "entomologists",
    "n"
   ],
   [
    "insets",
    "insects",
    "n"
   ],
   [
    "cuartîrs",
    "neighbourhoods",
    "n"
   ],
   [
    "frecuentis",
    "you frequent",
    "v"
   ],
   [
    "privade",
    "private",
    "adj"
   ],
   [
    "proprietât",
    "property",
    "n"
   ],
   [
    "tentazion",
    "temptation",
    "n"
   ],
   [
    "onisience",
    "omniscience",
    "n"
   ]
  ],
  "grammar": {
   "title": "Informal tu versus formal statements",
   "summary": "Va in bar e pub speaks to one friend, while al ven doprât in sens formâl describes a formal use.",
   "body": [
    "Direct, informal advice uses **tu** and an imperative: **Se tu vivis intune citât cuntune culture di bevi varie, va in bar e pub intai cuartîrs che no tu frecuentis**. The clitic **tu** appears twice, and **va** is the command.",
    "Formal, descriptive style names the register itself. **Il tiermin pudiese al ven doprât dai entomolics in sens formâl par chest grup di insets** says the term is used by specialists in a formal sense, with **ven doprât** as the passive.",
    "A general statement can start with an infinitive and leave the person out: **Tirâ sù une tende intune proprietât privade o intune citât di cualsisei dimension al pues atrai cun facilitât atenzions no voludis**.",
    "A formal writer can also step back to a general view, as in **Par dî il vêr, un etnograf al pierdarà simpri cualchi aspiet parcè che al no à il don da onisience**, where nobody is addressed."
   ],
   "ex": [
    [
     "Se tu vivis intune citât cuntune culture di bevi varie, va in bar e pub intai cuartîrs che no tu frecuentis.",
     "If you live in a city with a varied drinking culture, go to bars or pubs in neighborhoods you don't frequent."
    ],
    [
     "Il tiermin pudiese al ven doprât dai entomolics in sens formâl par chest grup di insets.",
     "The term bug is used by entomologists in a formal sense for this group of insects."
    ],
    [
     "Tirâ sù une tende intune proprietât privade o intune citât di cualsisei dimension al pues atrai cun facilitât atenzions no voludis.",
     "Setting up a tent on private property or in a town of any size can easily attract unwanted attention."
    ],
    [
     "Par dî il vêr, un etnograf al pierdarà simpri cualchi aspiet parcè che al no à il don da onisience.",
     "In reality, an ethnographer will always miss some aspect because of lacking omniscience."
    ]
   ],
   "drills": [
    [
     "Say in Friulian, to one friend: If you live in a city with a varied drinking culture, go to bars or pubs in neighborhoods you don't frequent.",
     [
      "Se tu vivis intune citât cuntune culture di bevi varie, va in bar e pub intai cuartîrs che no tu frecuentis."
     ]
    ],
    [
     "Say in Friulian: The term bug is used by entomologists in a formal sense for this group of insects.",
     [
      "Il tiermin pudiese al ven doprât dai entomolics in sens formâl par chest grup di insets."
     ]
    ],
    [
     "Say in Friulian: Setting up a tent on private property or in a town of any size can easily attract unwanted attention.",
     [
      "Tirâ sù une tende intune proprietât privade o intune citât di cualsisei dimension al pues atrai cun facilitât atenzions no voludis."
     ]
    ],
    [
     "Say in Friulian: In reality, an ethnographer will always miss some aspect because of lacking omniscience.",
     [
      "Par dî il vêr, un etnograf al pierdarà simpri cualchi aspiet parcè che al no à il don da onisience."
     ]
    ],
    [
     "Say in Friulian, to one person: If you get hurt trying to help, you may only serve to make matters worse.",
     [
      "Se tu ti fasis mâl cirint di judâ, tu finissis par coventâ dome par fâ lâ in piês lis robis."
     ]
    ]
   ],
   "mistake": [
    "Il tiermin pudiese al ven doprade dai entomolics in sens formâl par chest grup di insets",
    "Il tiermin pudiese al ven doprât dai entomolics in sens formâl par chest grup di insets.",
    "With ven the participle stays doprât, agreeing with the masculine tiermin."
   ]
  },
  "dialogue": {
   "title": "Advice for a traveller",
   "lines": [
    [
     "A",
     "Se tu vivis intune citât cuntune culture di bevi varie, va in bar e pub intai cuartîrs che no tu frecuentis.",
     "If you live in a city with a varied drinking culture, go to bars or pubs in neighborhoods you don't frequent."
    ],
    [
     "B",
     "Tirâ sù une tende intune proprietât privade o intune citât di cualsisei dimension al pues atrai cun facilitât atenzions no voludis.",
     "Setting up a tent on private property or in a town of any size can easily attract unwanted attention."
    ],
    [
     "A",
     "Par dî il vêr, un etnograf al pierdarà simpri cualchi aspiet parcè che al no à il don da onisience.",
     "In reality, an ethnographer will always miss some aspect because of lacking omniscience."
    ],
    [
     "B",
     "Il tiermin pudiese al ven doprât dai entomolics in sens formâl par chest grup di insets.",
     "The term bug is used by entomologists in a formal sense for this group of insects."
    ],
    [
     "A",
     "Par controlâ la vitime, tu âs prime di analizâ la sene par garantî la tô sigurece.",
     "To Check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "B",
     "Dut câs si scuen prenotâ il biliet par telefon dret cu la compagnie di svol",
     "In all cases, you must book by phone directly with the airline."
    ]
   ],
   "qs": [
    {
     "q": "Where does the first speaker say to go?",
     "a": [
      "to bars and pubs",
      "bars and pubs in neighbourhoods you do not usually visit"
     ]
    }
   ]
  },
  "text": {
   "title": "Speaking to you and speaking in general",
   "kind": "Article",
   "paras": [
    [
     "Il tiermin pudiese al ven doprât dai entomolics in sens formâl par chest grup di insets. Par dî il vêr, un etnograf al pierdarà simpri cualchi aspiet parcè che al no à il don da onisience.",
     "The term bug is used by entomologists in a formal sense for this group of insects. In reality, an ethnographer will always miss some aspect because of lacking omniscience."
    ],
    [
     "Se tu vivis intune citât cuntune culture di bevi varie, va in bar e pub intai cuartîrs che no tu frecuentis. Tirâ sù une tende intune proprietât privade o intune citât di cualsisei dimension al pues atrai cun facilitât atenzions no voludis.",
     "If you live in a city with a varied drinking culture, go to bars or pubs in neighborhoods you don't frequent. Setting up a tent on private property or in a town of any size can easily attract unwanted attention."
    ],
    [
     "Chestis a son splazis pes fameis, cualchi volte plenis di int, cuntune buine varietât di buteghis dilunc de cueste. Nadâ al è sigûr.",
     "These are sometimes-crowded family beaches with a good range of shops lining the shore. Swimming is safe."
    ]
   ],
   "qs": [
    {
     "q": "What is said about the beaches?",
     "a": [
      "swimming is safe",
      "they are family beaches"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words of advice about visiting a new city. Speak to a friend with tu and an imperative, then add one formal, general statement.",
   "sub": "One tu plus imperative sentence, one impersonal statement, and a clear difference in tone.",
   "use": [
    "cuartîrs",
    "proprietât"
   ],
   "model": [
    "Se tu vivis intune citât cuntune culture di bevi varie, va in bar e pub intai cuartîrs che no tu frecuentis. Tirâ sù une tende intune proprietât privade o intune citât di cualsisei dimension al pues atrai cun facilitât atenzions no voludis. Par dî il vêr, un etnograf al pierdarà simpri cualchi aspiet parcè che al no à il don da onisience.",
    "Moves from direct tu advice to general, impersonal statements."
   ]
  },
  "situations": [
   {
    "prompt": "You are giving friendly advice to one friend who lives in a city with a varied drinking culture: encourage them to visit bars in neighbourhoods they do not usually go to.",
    "criteria": [
     "Uses informal tu twice",
     "Gives a direct command with va"
    ],
    "model": [
     "Se tu vivis intune citât cuntune culture di bevi varie, va in bar e pub intai cuartîrs che no tu frecuentis.",
     "If you live in a city with a varied drinking culture, go to bars or pubs in neighborhoods you don't frequent."
    ],
    "evidence": [
     "Se tu vivis intune citât cuntune culture di bevi varie, va in bar e pub intai cuartîrs che no tu frecuentis.",
     "If you live in a city with a varied drinking culture, go to bars or pubs in neighborhoods you don't frequent."
    ]
   },
   {
    "prompt": "In a formal descriptive text, state that specialists use a term in a formal sense for a group of insects, addressing nobody.",
    "criteria": [
     "Descriptive passive ven doprât",
     "Names the register (in sens formâl)",
     "No tu or command"
    ],
    "model": [
     "Il tiermin pudiese al ven doprât dai entomolics in sens formâl par chest grup di insets.",
     "The term bug is used by entomologists in a formal sense for this group of insects."
    ],
    "evidence": [
     "Il tiermin pudiese al ven doprât dai entomolics in sens formâl par chest grup di insets.",
     "The term bug is used by entomologists in a formal sense for this group of insects."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Vâl a dî, ae fin, infin: restating and closing",
  "goal": "Restate a point with vâl a dî and close a list of points with ae fin or infin, and write a short summary.",
  "can": [
   "Restate an idea with vâl a dî",
   "Close a sequence with ae fin",
   "Close a summary with infin"
  ],
  "words": [
   [
    "pragmatiche",
    "pragmatics",
    "n"
   ],
   [
    "lengaç",
    "language",
    "n"
   ],
   [
    "azion",
    "action",
    "n"
   ],
   [
    "lee",
    "links",
    "v"
   ],
   [
    "protiscj",
    "protists",
    "n"
   ],
   [
    "mitocondris",
    "mitochondria",
    "n"
   ],
   [
    "fluits",
    "fluids",
    "n"
   ],
   [
    "iperosmotics",
    "hyperosmotic",
    "adj"
   ],
   [
    "gjenome",
    "genome",
    "n"
   ],
   [
    "progjet",
    "project",
    "n"
   ],
   [
    "obietîf",
    "goal",
    "n"
   ],
   [
    "scjale",
    "scale",
    "n"
   ],
   [
    "comprension",
    "understanding",
    "n"
   ]
  ],
  "grammar": {
   "title": "Restating and closing",
   "summary": "Vâl a dî restates a point, while ae fin and infin close it.",
   "body": [
    "**Vâl a dî** restates what has just been said in other words. In **Vâl a dî, la pragmatiche e lee il lengaç ae azion** it opens a sentence and is followed by a comma.",
    "**Ae fin** marks the last point in a sequence. In **Ae fin si scuvierzerin cierts protiscj cence mitocondris** it begins the clause, and in **Ae fin, i animâi di aghe dolce a àn i fluits dal cuarp che a son iperosmotics ae aghe dolce** it is followed by a comma.",
    "**Infin** also closes a list of points, as in **Infin, il Progjet pal Gjenome Uman al fo fat partî intal 1990 cun l'obietîf di mapâ il gjenome uman gjenerâl**.",
    "A summary can stack these markers: restate with vâl a dî, then end with ae fin or infin."
   ],
   "ex": [
    [
     "Vâl a dî, la pragmatiche e lee il lengaç ae azion.",
     "In other words, pragmatics link language to action."
    ],
    [
     "Ae fin si scuvierzerin cierts protiscj cence mitocondris.",
     "Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "Ae fin, i animâi di aghe dolce a àn i fluits dal cuarp che a son iperosmotics ae aghe dolce.",
     "Finally, freshwater animals have body fluids that are hyperosmotic to fresh water."
    ],
    [
     "Infin, il Progjet pal Gjenome Uman al fo fat partî intal 1990 cun l'obietîf di mapâ il gjenome uman gjenerâl.",
     "Finally, the Human Genome Project was launched in 1990 with the goal of mapping the general human genome."
    ],
    [
     "Ae fin, chest ultin al è impuartant pe comprension de struture a scjale grande dal cosmi.",
     "Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ]
   ],
   "drills": [
    [
     "Say in Friulian: In other words, pragmatics link language to action.",
     [
      "Vâl a dî, la pragmatiche e lee il lengaç ae azion."
     ]
    ],
    [
     "Say in Friulian: Finally, some protists lacking mitochondria were discovered.",
     [
      "Ae fin si scuvierzerin cierts protiscj cence mitocondris."
     ]
    ],
    [
     "Say in Friulian: Finally, freshwater animals have body fluids that are hyperosmotic to fresh water.",
     [
      "Ae fin, i animâi di aghe dolce a àn i fluits dal cuarp che a son iperosmotics ae aghe dolce."
     ]
    ],
    [
     "Say in Friulian: Finally, the Human Genome Project was launched in 1990 with the goal of mapping the general human genome.",
     [
      "Infin, il Progjet pal Gjenome Uman al fo fat partî intal 1990 cun l'obietîf di mapâ il gjenome uman gjenerâl."
     ]
    ],
    [
     "Say in Friulian: Finally, the latter is important for the understanding of the large-scale structure of the cosmos.",
     [
      "Ae fin, chest ultin al è impuartant pe comprension de struture a scjale grande dal cosmi."
     ]
    ]
   ],
   "mistake": [
    "Vâl dî, la pragmatiche e lee il lengaç ae azion.",
    "Vâl a dî, la pragmatiche e lee il lengaç ae azion.",
    "The restating phrase is vâl a dî, with a, as in the attested sentence."
   ]
  },
  "dialogue": {
   "title": "Summing up",
   "lines": [
    [
     "A",
     "Vâl a dî, la pragmatiche e lee il lengaç ae azion.",
     "In other words, pragmatics link language to action."
    ],
    [
     "B",
     "Ae fin si scuvierzerin cierts protiscj cence mitocondris.",
     "Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "A",
     "Ae fin, i animâi di aghe dolce a àn i fluits dal cuarp che a son iperosmotics ae aghe dolce.",
     "Finally, freshwater animals have body fluids that are hyperosmotic to fresh water."
    ],
    [
     "B",
     "Infin, il Progjet pal Gjenome Uman al fo fat partî intal 1990 cun l'obietîf di mapâ il gjenome uman gjenerâl.",
     "Finally, the Human Genome Project was launched in 1990 with the goal of mapping the general human genome."
    ],
    [
     "A",
     "Ae fin, chest ultin al è impuartant pe comprension de struture a scjale grande dal cosmi.",
     "Finally, the latter is important for the understanding of the large-scale structure of the cosmos."
    ],
    [
     "B",
     "Vâl a dî, la pragmatiche e lee il lengaç ae azion.",
     "In other words, pragmatics link language to action."
    ]
   ],
   "qs": [
    {
     "q": "What is said to link language to action?",
     "a": [
      "pragmatics",
      "la pragmatiche"
     ]
    }
   ]
  },
  "text": {
   "title": "Closing an explanation",
   "kind": "Article",
   "paras": [
    [
     "Vâl a dî, la pragmatiche e lee il lengaç ae azion. Ae fin si scuvierzerin cierts protiscj cence mitocondris.",
     "In other words, pragmatics link language to action. Finally, some protists lacking mitochondria were discovered."
    ],
    [
     "Ae fin, i animâi di aghe dolce a àn i fluits dal cuarp che a son iperosmotics ae aghe dolce.",
     "Finally, freshwater animals have body fluids that are hyperosmotic to fresh water."
    ],
    [
     "Ae fin, chest ultin al è impuartant pe comprension de struture a scjale grande dal cosmi. Infin, il Progjet pal Gjenome Uman al fo fat partî intal 1990 cun l'obietîf di mapâ il gjenome uman gjenerâl.",
     "Finally, the latter is important for the understanding of the large-scale structure of the cosmos. Finally, the Human Genome Project was launched in 1990 with the goal of mapping the general human genome."
    ]
   ],
   "qs": [
    {
     "q": "What was launched in 1990?",
     "a": [
      "the Human Genome Project",
      "the genome project"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a summary of 80 to 150 words of a scientific topic. Restate your main idea with vâl a dî and close it with ae fin or infin.",
   "sub": "A restated main point, a clear closing marker, and at least two of the unit's words.",
   "use": [
    "pragmatiche",
    "gjenome",
    "progjet"
   ],
   "model": [
    "Vâl a dî, la pragmatiche e lee il lengaç ae azion. Ae fin, i animâi di aghe dolce a àn i fluits dal cuarp che a son iperosmotics ae aghe dolce. Infin, il Progjet pal Gjenome Uman al fo fat partî intal 1990 cun l'obietîf di mapâ il gjenome uman gjenerâl.",
    "Restates a point, then closes with ae fin and infin."
   ]
  }
 }
]);
