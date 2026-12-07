import { advBlock } from './_adv.js';

// Tagalog B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TL_2 = advBlock('tl', 35, [
 {
  "level": "B1",
  "title": "Informal ka / mo and polite kayo / ninyo + po: asking for help",
  "goal": "Ask for help and give requests in the informal ka / mo form or the respectful kayo / ninyo form with po.",
  "can": [
   "Ask a friend Maaari mo ba akong tulungan?",
   "Ask someone you respect Maaari po ba ninyo akong tulungan?",
   "Switch huwag kang to huwag kayong and tulungan mo to tulungan niyo po"
  ],
  "words": [
   [
    "tulungan",
    "help (object focus)",
    "v"
   ],
   [
    "matutulungan",
    "able to be helped",
    "v"
   ],
   [
    "maaari",
    "may, can",
    "adv"
   ],
   [
    "alagaan",
    "take care of",
    "v"
   ],
   [
    "mag-alaga",
    "look after",
    "v"
   ],
   [
    "batang",
    "child (with linker)",
    "n"
   ],
   [
    "sumabat",
    "interrupt",
    "v"
   ],
   [
    "pakiusap",
    "please, request",
    "n"
   ],
   [
    "numero",
    "number",
    "n"
   ],
   [
    "magandang",
    "good (with linker)",
    "adj"
   ],
   [
    "ninyo",
    "your (polite or plural)",
    "pron"
   ],
   [
    "niyo",
    "your (polite or plural, spoken)",
    "pron"
   ],
   [
    "kayong",
    "you (polite or plural) + linker",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Ka / mo for friends, kayo / ninyo + po for respect",
   "summary": "Maaari mo ba akong tulungan? is informal and Maaari po ba ninyo akong tulungan? is respectful; both mean “Can you help me?”",
   "body": [
    "Tagalog has an informal “you” (**ka**, **mo**) and a respectful “you” (**kayo**, **ninyo**, spoken **niyo**) that is usually used with **po**. The corpus gives the same request in both forms: **Maaari mo ba akong tulungan?** and **Maaari po ba ninyo akong tulungan?** (both “Can you help me?”).",
    "The pair also shows in commands: **Tulungan mo akong alagaan ang mga batang ito** (informal) and **Tulungan niyo po akong mag-alaga sa mga batang ito** (respectful), both “Help me take care of these children.” The respectful form adds **niyo** and **po**.",
    "In prohibitions, **huwag kang** goes with the informal form and **huwag kayong** with the plural or respectful one: **Pakiusap, huwag kang sumabat sa akin** and **Pakiusap, huwag kayong sumabat** (“Please don’t interrupt”).",
    "Service staff use the respectful forms to guests: **Ang numero ng kuwarto ninyo, po** (“Your room number, please”). Because Tagalog has several politeness levels in its pronouns, choose the form that matches the listener."
   ],
   "ex": [
    [
     "Maaari mo ba akong tulungan?",
     "Can you help me?"
    ],
    [
     "Maaari po ba ninyo akong tulungan?",
     "Can you help me?"
    ],
    [
     "Tulungan mo akong alagaan ang mga batang ito.",
     "Help me take care of these children."
    ],
    [
     "Tulungan niyo po akong mag-alaga sa mga batang ito.",
     "Help me take care of these children."
    ],
    [
     "Pakiusap, huwag kang sumabat sa akin.",
     "Please don't interrupt me."
    ],
    [
     "Ang numero ng kuwarto ninyo, po.",
     "Your room number, please."
    ]
   ],
   "drills": [
    [
     "Ask a friend: Can you help me?",
     [
      "Maaari mo ba akong tulungan?"
     ]
    ],
    [
     "Ask a teacher you respect: Can you help me?",
     [
      "Maaari po ba ninyo akong tulungan?",
      "Maaari niyo po ba akong tulungan?"
     ]
    ],
    [
     "Tell a friend: Help me take care of these children.",
     [
      "Tulungan mo akong alagaan ang mga batang ito."
     ]
    ],
    [
     "Tell an elder: Help me take care of these children.",
     [
      "Tulungan niyo po akong mag-alaga sa mga batang ito."
     ]
    ],
    [
     "Tell a friend: Please don't interrupt me.",
     [
      "Pakiusap, huwag kang sumabat sa akin."
     ]
    ],
    [
     "Ask a hotel guest for: Your room number, please.",
     [
      "Ang numero ng kuwarto ninyo, po."
     ]
    ]
   ],
   "mistake": [
    "Tulungan mo po akong mag-alaga sa mga batang ito.",
    "Tulungan niyo po akong mag-alaga sa mga batang ito.",
    "In this unit’s pairs, po goes with respectful niyo / ninyo and informal mo appears without po; keep each set together."
   ]
  },
  "dialogue": {
   "title": "Sa hotel",
   "lines": [
    [
     "A",
     "Magandang umaga po.",
     "Good morning."
    ],
    [
     "B",
     "Magandang umaga po. Maaari po ba ninyo akong tulungan?",
     "Good morning. Can you help me?"
    ],
    [
     "A",
     "Opo. Ano po ang kailangan ninyo?",
     "Yes. What do you need?"
    ],
    [
     "B",
     "Tulungan niyo po akong mag-alaga sa mga batang ito.",
     "Help me take care of these children."
    ],
    [
     "A",
     "Opo. Ang numero ng kuwarto ninyo, po.",
     "Yes. Your room number, please."
    ],
    [
     "B",
     "Salamat po.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does B ask A to help with?",
     "a": [
      "taking care of the children",
      "the children"
     ]
    },
    {
     "q": "What does A ask for at the end?",
     "a": [
      "the room number",
      "B's room number"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You ask your elderly neighbour whom you respect to help you. Use the respectful form.",
    "criteria": [
     "Uses the marker po",
     "Uses ninyo, not mo"
    ],
    "model": [
     "Maaari po ba ninyo akong tulungan?",
     "Can you help me?"
    ],
    "evidence": [
     "Maaari po ba ninyo akong tulungan?",
     "Can you help me?"
    ]
   },
   {
    "prompt": "You ask a close friend to help you. Use the informal form.",
    "criteria": [
     "Uses the pronoun mo",
     "Does not use po"
    ],
    "model": [
     "Maaari mo ba akong tulungan?",
     "Can you help me?"
    ],
    "evidence": [
     "Maaari mo ba akong tulungan?",
     "Can you help me?"
    ]
   },
   {
    "prompt": "You work at a hotel desk and ask a guest for their room number politely.",
    "criteria": [
     "Uses ninyo",
     "Ends with po"
    ],
    "model": [
     "Ang numero ng kuwarto ninyo, po.",
     "Your room number, please."
    ],
    "evidence": [
     "Ang numero ng kuwarto ninyo, po.",
     "Your room number, please."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite register: po, inyo and ninyo in greetings, thanks and apologies",
  "goal": "Choose respectful forms with po, inyo and ninyo or the plain informal forms for greetings, thanks, apologies and requests.",
  "can": [
   "Greet an elder with Magandang umaga po",
   "Thank and apologise with po and ninyo",
   "Ask for permission with Maaari ko po bang …"
  ],
  "words": [
   [
    "magpasalamat",
    "to thank",
    "v"
   ],
   [
    "naitulong",
    "helped (completed)",
    "v"
   ],
   [
    "nasuka",
    "vomited",
    "v"
   ],
   [
    "kotse",
    "car",
    "n"
   ],
   [
    "walis",
    "broom",
    "n"
   ],
   [
    "hiramin",
    "borrow",
    "v"
   ],
   [
    "sandali",
    "a moment",
    "adv"
   ],
   [
    "maipaglilingkod",
    "can serve",
    "v"
   ],
   [
    "pagpasensiyahan",
    "to bear with",
    "v"
   ],
   [
    "paliwanag",
    "explanation",
    "n"
   ],
   [
    "gamitin",
    "use",
    "v"
   ],
   [
    "maleta",
    "suitcase",
    "n"
   ],
   [
    "ibababa",
    "will put down",
    "v"
   ],
   [
    "inyo",
    "you (polite or plural)",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Register: po, inyo and ninyo",
   "summary": "Pasensiya na is plain; Pasensiya na po at nasuka po ako sa loob ng kotse ninyo is respectful and addresses the owner with ninyo.",
   "body": [
    "Respectful Tagalog marks the listener with **po** and the polite pronouns **inyo** and **ninyo**. Greetings show it directly: **Magandang umaga po** is respectful, while **Magandang araw, Tom** is a plain greeting to a person called by name.",
    "Apologies and thanks differ in the same way. A plain apology is **Pasensiya na**, but with respect it becomes **Pasensiya na po at nasuka po ako sa loob ng kotse ninyo** (“I’m sorry I threw up in your car”). Compare **Salamat sa iyong paliwanag** (informal) with **Gusto ko pong magpasalamat sa inyo sa lahat po ng naitulong ninyo** (respectful).",
    "Requests copy the pattern: **Maaari ko bang gamitin ito?** is plain and **Maaari ko po bang hiramin nang sandali ang walis na ito?** is respectful. Offers of service use **inyo**: **Sabihin po ninyo sa amin kung ano ang maipaglilingkod namin sa inyo**, in contrast to **Sabihin mo sa akin kung saan kong ibababa itong maleta ko.**",
    "Remember the pairs: **mo / iyong / iyo** informal, **ninyo / inyo** respectful. Pair them with **po** when you speak to elders, strangers or customers."
   ],
   "ex": [
    [
     "Magandang umaga po.",
     "Good morning."
    ],
    [
     "Magandang araw, Tom.",
     "Hello, Tom."
    ],
    [
     "Pasensiya na.",
     "Sorry."
    ],
    [
     "Pasensiya na po at nasuka po ako sa loob ng kotse ninyo.",
     "I'm sorry I threw up in your car."
    ],
    [
     "Maaari ko po bang hiramin nang sandali ang walis na ito?",
     "May I borrow this broom for a while?"
    ],
    [
     "Sabihin po ninyo sa amin kung ano ang maipaglilingkod namin sa inyo.",
     "Let us know how we can be of service."
    ]
   ],
   "drills": [
    [
     "Greet an elder in the morning.",
     [
      "Magandang umaga po."
     ]
    ],
    [
     "Apologise plainly to a friend: Sorry.",
     [
      "Pasensiya na."
     ]
    ],
    [
     "Apologise respectfully to the car owner: I'm sorry I threw up in your car.",
     [
      "Pasensiya na po at nasuka po ako sa loob ng kotse ninyo."
     ]
    ],
    [
     "Politely ask: May I borrow this broom for a while?",
     [
      "Maaari ko po bang hiramin nang sandali ang walis na ito?"
     ]
    ],
    [
     "Politely say to customers: Let us know how we can be of service.",
     [
      "Sabihin po ninyo sa amin kung ano ang maipaglilingkod namin sa inyo."
     ]
    ],
    [
     "Say to a friend: Tell Tom I’ll sign the contract.",
     [
      "Sabihin mo kay Tom na pipirmahan ko ang kontrata."
     ]
    ]
   ],
   "mistake": [
    "Sabihin po mo sa amin kung ano ang maipaglilingkod namin.",
    "Sabihin po ninyo sa amin kung ano ang maipaglilingkod namin sa inyo.",
    "In this unit’s pairs, po goes with ninyo / inyo and mo belongs to the informal set; keep each set together."
   ]
  },
  "dialogue": {
   "title": "Sa tindahan",
   "lines": [
    [
     "A",
     "Magandang umaga po.",
     "Good morning."
    ],
    [
     "B",
     "Magandang umaga po. Sabihin po ninyo sa amin kung ano ang maipaglilingkod namin sa inyo.",
     "Good morning. Let us know how we can be of service."
    ],
    [
     "A",
     "Maaari ko po bang hiramin nang sandali ang walis na ito?",
     "May I borrow this broom for a while?"
    ],
    [
     "B",
     "Opo.",
     "Yes."
    ],
    [
     "A",
     "Gusto ko pong magpasalamat sa inyo sa lahat po ng naitulong ninyo.",
     "I want to thank you for all your help."
    ],
    [
     "B",
     "Magandang araw po.",
     "Have a good day."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to borrow?",
     "a": [
      "a broom",
      "the broom"
     ]
    },
    {
     "q": "What does A want to do at the end?",
     "a": [
      "thank B",
      "thank them for their help"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet your grandmother in the morning. Greet her respectfully.",
    "criteria": [
     "Uses the marker po",
     "Greets with Magandang umaga"
    ],
    "model": [
     "Magandang umaga po.",
     "Good morning."
    ],
    "evidence": [
     "Magandang umaga po.",
     "Good morning."
    ]
   },
   {
    "prompt": "You ask a shop owner you do not know to lend you a broom for a moment.",
    "criteria": [
     "Uses po in the request",
     "Uses maaari"
    ],
    "model": [
     "Maaari ko po bang hiramin nang sandali ang walis na ito?",
     "May I borrow this broom for a while?"
    ],
    "evidence": [
     "Maaari ko po bang hiramin nang sandali ang walis na ito?",
     "May I borrow this broom for a while?"
    ]
   },
   {
    "prompt": "You apologise to the owner of a car that you threw up in. Be respectful.",
    "criteria": [
     "Uses Pasensiya na po",
     "Uses ninyo for their car"
    ],
    "model": [
     "Pasensiya na po at nasuka po ako sa loob ng kotse ninyo.",
     "I'm sorry I threw up in your car."
    ],
    "evidence": [
     "Pasensiya na po at nasuka po ako sa loob ng kotse ninyo.",
     "I'm sorry I threw up in your car."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Mahalaga, klaro, mabuti: stating importance and judgement",
  "goal": "State importance and judgement with Mahalaga ang …, Klaro na … and Mabuti na ….",
  "can": [
   "Say what matters with Mahalaga ang …",
   "Say it is evident with Klaro na …",
   "Say it is good that with Mabuti na …"
  ],
  "words": [
   [
    "mahalaga",
    "important",
    "adj"
   ],
   [
    "klaro",
    "clear, evident",
    "adj"
   ],
   [
    "wika",
    "language",
    "n"
   ],
   [
    "pag-asenso",
    "progress, growth",
    "n"
   ],
   [
    "papel",
    "role, paper",
    "n"
   ],
   [
    "ginagampanang",
    "played (with linker)",
    "v"
   ],
   [
    "pagrerespetuhan",
    "mutual respect",
    "n"
   ],
   [
    "mali",
    "wrong",
    "adj"
   ],
   [
    "lalaki",
    "man",
    "n"
   ],
   [
    "pumunta",
    "went",
    "v"
   ],
   [
    "pera",
    "money",
    "n"
   ],
   [
    "paraan",
    "way, method",
    "n"
   ]
  ],
  "grammar": {
   "title": "Judgement statements: Mahalaga ang, Klaro na, Mabuti na",
   "summary": "Mahalaga ang wika means “Language is important”, and Klaro na mali ang lalaki means “It is evident that the man is wrong.”",
   "body": [
    "To say what matters, put the adjective **mahalaga** first and the thing after **ang**: **Mahalaga ang wika** (“Language is important”) and **Mahalaga ang pag-asenso** (“Growth is important”). A longer subject also follows ang: **Mahalaga ang ginagampanang papel ng pagrerespetuhan**.",
    "To give a judgement about a whole fact, put the adjective first and the clause after **na**: **Klaro na mali ang lalaki** (“It is evident that the man is wrong”) and **Mabuti na hindi ka pumunta** (“It was good that you didn’t go”).",
    "To describe how something came about, use **Sa ganitong paraan** before the result: **Sa ganitong paraan nawala ang lahat ng pera niya** (“Thus he lost all of his money”).",
    "These patterns do not use the verb “to be”: the adjective itself opens the sentence, so state the judgement first and the fact second."
   ],
   "ex": [
    [
     "Mahalaga ang wika.",
     "Language is important."
    ],
    [
     "Mahalaga ang pag-asenso.",
     "Growth is important."
    ],
    [
     "Mahalaga ang ginagampanang papel ng pagrerespetuhan.",
     "Mutual respect plays a key role."
    ],
    [
     "Klaro na mali ang lalaki.",
     "It is evident that the man is wrong."
    ],
    [
     "Mabuti na hindi ka pumunta.",
     "It was good that you didn't go."
    ],
    [
     "Sa ganitong paraan nawala ang lahat ng pera niya.",
     "Thus he lost all of his money."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog: Language is important.",
     [
      "Mahalaga ang wika."
     ]
    ],
    [
     "Say in Tagalog: Growth is important.",
     [
      "Mahalaga ang pag-asenso."
     ]
    ],
    [
     "Say in Tagalog: It is evident that the man is wrong.",
     [
      "Klaro na mali ang lalaki."
     ]
    ],
    [
     "Say in Tagalog: It was good that you didn't go.",
     [
      "Mabuti na hindi ka pumunta."
     ]
    ],
    [
     "Say in Tagalog: Thus he lost all of his money.",
     [
      "Sa ganitong paraan nawala ang lahat ng pera niya."
     ]
    ]
   ],
   "mistake": [
    "Mahalaga wika.",
    "Mahalaga ang wika.",
    "Put the marker ang between the adjective and the thing that is important."
   ]
  },
  "dialogue": {
   "title": "Ano ang mahalaga?",
   "lines": [
    [
     "A",
     "Mahalaga ba talaga iyan?",
     "Does that truly matter?"
    ],
    [
     "B",
     "Mahalaga ang wika.",
     "Language is important."
    ],
    [
     "A",
     "Mabuti na hindi ka pumunta.",
     "It was good that you didn't go."
    ],
    [
     "B",
     "Klaro na mali ang lalaki.",
     "It is evident that the man is wrong."
    ],
    [
     "A",
     "Sa ganitong paraan nawala ang lahat ng pera niya.",
     "Thus he lost all of his money."
    ],
    [
     "B",
     "Mahalaga ang pag-asenso.",
     "Growth is important."
    ]
   ],
   "qs": [
    {
     "q": "What does B say is important at the start?",
     "a": [
      "language",
      "Language"
     ]
    },
    {
     "q": "What is evident according to B?",
     "a": [
      "that the man is wrong",
      "the man is wrong"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six sentences stating what matters and what is evident or good. Use Mahalaga ang …, Klaro na … and Mabuti na …. Aim for 80 to 150 words if you can add your own attested sentences.",
   "sub": "A good answer uses mahalaga with ang, and klaro or mabuti with na and a full clause.",
   "use": [
    "mahalaga",
    "klaro"
   ],
   "model": [
    "Mahalaga ang wika, lalo na sa isang pamilyang nakatira sa ibang bansa, at mahalaga rin ang pag-asenso, ngunit hindi kailangang kalimutan ang sariling wika upang umasenso. May mga nagsasabing malilito ang bata kapag dalawang wika ang ginagamit sa bahay. Para sa akin, klaro na mali sila: Ingles ang wika ng mga pamangkin ko sa paaralan at Tagalog naman sa bahay, at hindi sila nahihirapan. Mabuti na sinimulan ito ng kanilang mga magulang noong maliliit pa sila, at mabuti rin na mahilig magkuwento ang kanilang lola, dahil sa ganitong paraan ay natututo sila habang nakikinig. Klaro na kailangan ng tiyaga, sapagkat walang natututo ng wika sa loob ng isang araw. Sa huli, mas mahalaga ang araw-araw na pag-uusap kaysa sa mamahaling mga libro.",
    "The model states importance with mahalaga ang, gives judgements with klaro na and mabuti na plus a full clause, and supports each one with a reason or an example."
   ]
  }
 }
]);
