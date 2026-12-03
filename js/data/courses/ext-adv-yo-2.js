import { advBlock } from './_adv.js';

// Yoruba B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_YO_2 = advBlock('yo', 32, [
 {
  "level": "A1",
  "title": "Ẹṣin jẹ́ funfun and kìí ṣe: describing and denying",
  "goal": "Say what something is like with jẹ́ and say it is not so with kìí ṣe, with this and that.",
  "can": [
   "Say Ẹṣin jẹ́ funfun (The horse is white)",
   "Say Ẹṣin kìí ṣe funfun (The horse is not white)",
   "Point with yìí (this) and náà (that): Ẹṣin yìí, Ẹṣin náà"
  ],
  "words": [
   [
    "ẹṣin",
    "horse",
    "n"
   ],
   [
    "funfun",
    "white",
    "adj"
   ],
   [
    "titun",
    "new",
    "adj"
   ],
   [
    "jẹ́",
    "be; is",
    "v"
   ],
   [
    "kìí ṣe",
    "is not",
    "v"
   ],
   [
    "yìí",
    "this",
    "pron"
   ],
   [
    "náà",
    "that; the",
    "pron"
   ],
   [
    "wahála",
    "problem; trouble",
    "n"
   ],
   [
    "ọmọ ilẹ̀ Potogí",
    "Portuguese person",
    "n"
   ],
   [
    "kò sí",
    "there is no",
    "v"
   ],
   [
    "ọ̀rọ̀",
    "word; matter",
    "n"
   ],
   [
    "gbólóhùn",
    "sentence",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing with jẹ́ and denying with kìí ṣe",
   "summary": "Ẹṣin jẹ́ funfun means The horse is white; Ẹṣin kìí ṣe funfun means The horse is not white.",
   "body": [
    "To say what a thing is like, the corpus uses **jẹ́** between the thing and the description: **Ẹṣin jẹ́ funfun.** (The horse is white). The same frame is used for a nationality: **Ó jẹ́ ọmọ ilẹ̀ Potogí.** (He is Portuguese).",
    "To deny, **kìí ṣe** replaces **jẹ́**: **Ẹṣin kìí ṣe funfun.** (The horse is not white) and **Ìwé kìí ṣe titun.** (The book isn't new).",
    "Add **yìí** (this) or **náà** (that) right after the noun to point: **Ẹṣin yìí jẹ́ funfun.** (This horse is white), **Ẹṣin náà jẹ́ funfun.** (That horse is white) and in the negative **Ẹṣin yìí kìí ṣe funfun.** (This horse is not white).",
    "To say that something does not exist or that there is no trouble, use **kò sí**: **kò sí wahála.** (There is no problem)."
   ],
   "ex": [
    [
     "Ẹṣin jẹ́ funfun.",
     "The horse is white."
    ],
    [
     "Ẹṣin náà jẹ́ funfun.",
     "That horse is white."
    ],
    [
     "Ẹṣin yìí jẹ́ funfun.",
     "This horse is white."
    ],
    [
     "Ẹṣin kìí ṣe funfun.",
     "The horse is not white."
    ],
    [
     "Ẹṣin yìí kìí ṣe funfun.",
     "This horse is not white."
    ],
    [
     "Ìwé kìí ṣe titun.",
     "The book isn't new."
    ]
   ],
   "drills": [
    [
     "Say in Yoruba: The horse is white.",
     [
      "Ẹṣin jẹ́ funfun."
     ]
    ],
    [
     "Say in Yoruba: That horse is white.",
     [
      "Ẹṣin náà jẹ́ funfun."
     ]
    ],
    [
     "Say in Yoruba: This horse is not white.",
     [
      "Ẹṣin yìí kìí ṣe funfun."
     ]
    ],
    [
     "Say in Yoruba: The book isn't new.",
     [
      "Ìwé kìí ṣe titun."
     ]
    ],
    [
     "Say in Yoruba: There is no problem.",
     [
      "kò sí wahála."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ẹṣin yìí",
   "lines": [
    [
     "A",
     "Ẹṣin yìí jẹ́ funfun.",
     "This horse is white."
    ],
    [
     "B",
     "Ẹṣin náà kìí ṣe funfun.",
     "That horse is not white."
    ],
    [
     "A",
     "Ìwé kìí ṣe titun.",
     "The book isn't new."
    ],
    [
     "B",
     "kò sí wahála.",
     "There is no problem."
    ],
    [
     "A",
     "Ṣé ó yé ọ?",
     "Do you understand?"
    ],
    [
     "B",
     "Bẹ́ẹ̀ni.",
     "Yes."
    ]
   ],
   "qs": [
    {
     "q": "Which horse is not white?",
     "a": [
      "that horse"
     ]
    },
    {
     "q": "Is the book new?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Yoruba that say what things are like and what they are not like. Say that one thing is white, that another thing is not white, that something is not new, and that there is no problem. Use only the patterns from this unit.",
   "sub": "At least one sentence with jẹ́, two with kìí ṣe, one with yìí or náà and one with kò sí.",
   "use": [
    "funfun",
    "titun",
    "wahála"
   ],
   "model": [
    "Ẹṣin jẹ́ funfun. Ẹṣin yìí kìí ṣe funfun. Ìwé kìí ṣe titun. Ẹṣin náà jẹ́ funfun. Ó jẹ́ ọmọ ilẹ̀ Potogí. kò sí wahála.",
    "The model describes with jẹ́, denies with kìí ṣe, points with yìí and náà, and closes with kò sí."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite and informal address: Káǎrọ̀, Ẹ káǎrọ̀ and Arákùnrin",
  "goal": "Greet and address people more informally or more respectfully, with and without ẹ and with a title.",
  "can": [
   "Greet informally with Káǎrọ̀ and respectfully with Ẹ káǎrọ̀",
   "Be polite with Ẹ rọra and Ẹ ṣé",
   "Name a person with a title, as in Arákùnrin Costello sọ wípé …"
  ],
  "words": [
   [
    "káǎrọ̀",
    "good morning (informal)",
    "phrase"
   ],
   [
    "ẹ káǎrọ̀",
    "good morning (respectful)",
    "phrase"
   ],
   [
    "ẹ rọra",
    "be careful (respectful)",
    "phrase"
   ],
   [
    "arákùnrin",
    "Mr; brother",
    "n"
   ],
   [
    "wípé",
    "that (introducing speech)",
    "conj"
   ],
   [
    "ìwọ",
    "you (emphatic)",
    "pron"
   ],
   [
    "ṣé ó yé ọ",
    "do you understand",
    "phrase"
   ],
   [
    "ọ",
    "you (object)",
    "pron"
   ],
   [
    "ẹ́",
    "you",
    "pron"
   ],
   [
    "yín",
    "you (plural or respectful)",
    "pron"
   ],
   [
    "kí l'o fẹ́",
    "what do you want",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Polite and informal address",
   "summary": "Káǎrọ̀. and Ẹ káǎrọ̀. both mean Good morning; the form with ẹ addresses someone respectfully.",
   "body": [
    "The same greeting can be said with or without **ẹ**: **Káǎrọ̀.** (Good morning) and **Ẹ káǎrọ̀.** (Good morning). The shorter form is informal; the form with **ẹ** is respectful. The corpus gives both with the same gloss.",
    "Other respectful sentences also begin with **ẹ**: **Ẹ rọra.** (Be careful) and **Ẹ ṣé!** (Thanks!). With a friend you can ask a short, direct question: **Kí l'o fẹ́?** (What do you want?), where **o** is the informal 'you'.",
    "In reports a title is placed before the name: **Arákùnrin Costello sọ wípé bí ìran alágbára ohun ìjagun apanirun bá di kòseémàní ọrọ̀ ajé, ó yẹ kí ilẹ̀ Australia lè gbá tẹ̀le ìlò rẹ̀.** (Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use).",
    "The emphatic **ìwọ** (you) appears in **Ìwọ ta ni?** (Who is it?). This unit is awaiting native-speaker review on how strongly each form is felt as informal or respectful."
   ],
   "ex": [
    [
     "Káǎrọ̀.",
     "Good morning."
    ],
    [
     "Ẹ káǎrọ̀.",
     "Good morning."
    ],
    [
     "Ẹ rọra.",
     "Be careful."
    ],
    [
     "Ẹ ṣé!",
     "Thanks!"
    ],
    [
     "Kí l'o fẹ́?",
     "What do you want?"
    ],
    [
     "Arákùnrin Costello sọ wípé bí ìran alágbára ohun ìjagun apanirun bá di kòseémàní ọrọ̀ ajé, ó yẹ kí ilẹ̀ Australia lè gbá tẹ̀le ìlò rẹ̀.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ]
   ],
   "drills": [
    [
     "Say in Yoruba, informally: Good morning.",
     [
      "Káǎrọ̀."
     ]
    ],
    [
     "Say in Yoruba, respectfully with ẹ: Good morning.",
     [
      "Ẹ káǎrọ̀."
     ]
    ],
    [
     "Say in Yoruba, respectfully: Be careful.",
     [
      "Ẹ rọra."
     ]
    ],
    [
     "Say in Yoruba, respectfully: Thanks!",
     [
      "Ẹ ṣé!"
     ]
    ],
    [
     "Say in Yoruba, informally: What do you want?",
     [
      "Kí l'o fẹ́?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Greeting with respect",
   "lines": [
    [
     "A",
     "Káǎrọ̀.",
     "Good morning."
    ],
    [
     "B",
     "Káǎrọ̀.",
     "Good morning."
    ],
    [
     "A",
     "Kí l'o fẹ́?",
     "What do you want?"
    ],
    [
     "B",
     "Mo fẹ́ rà ìwé.",
     "I want to buy a book."
    ],
    [
     "A",
     "Ẹ káǎrọ̀.",
     "Good morning (to an elder)."
    ],
    [
     "B",
     "Ẹ ṣé!",
     "Thanks!"
    ]
   ],
   "qs": [
    {
     "q": "What does B want to buy?",
     "a": [
      "a book"
     ]
    },
    {
     "q": "Which greeting does A use to an elder?",
     "a": [
      "Ẹ káǎrọ̀"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You greet your grandfather's elderly friend when you meet him early in the morning.",
    "criteria": [
     "Greets with the ẹ form",
     "Does not use the short informal greeting"
    ],
    "model": [
     "Ẹ káǎrọ̀.",
     "Good morning."
    ],
    "evidence": [
     "Ẹ káǎrọ̀.",
     "Good morning."
    ]
   },
   {
    "prompt": "You greet your classmate of the same age early in the morning on the way to school.",
    "criteria": [
     "Uses the short greeting without ẹ",
     "Does not add the respectful ẹ"
    ],
    "model": [
     "Káǎrọ̀.",
     "Good morning."
    ],
    "evidence": [
     "Káǎrọ̀.",
     "Good morning."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: announcing with kéde, fi síta and sọ ọ́ di mímọ̀",
  "goal": "Recognise and use the formal verbs of official announcement and contrast them with everyday sọ pé.",
  "can": [
   "Report an announcement with wọ́n kéde pé",
   "Report a statement released to the public with fi síta wípé",
   "Use sọ ọ́ di mímọ̀ wípé for an official statement, and tell it from sọ pé"
  ],
  "words": [
   [
    "fi síta",
    "publish; put out",
    "v"
   ],
   [
    "sọ ọ́ di mímọ̀",
    "make known",
    "v"
   ],
   [
    "ọ́fìsì",
    "office",
    "n"
   ],
   [
    "àkọsílẹ̀",
    "record",
    "n"
   ],
   [
    "ìbàjẹ́",
    "damage",
    "n"
   ],
   [
    "oníròyìn",
    "media; journalist",
    "n"
   ],
   [
    "ìṣẹ̀lẹ̀",
    "event; incident",
    "n"
   ],
   [
    "ikú",
    "death",
    "n"
   ],
   [
    "jẹjẹrẹ",
    "cancer",
    "n"
   ],
   [
    "fọkànbalẹ̀",
    "rest assured",
    "v"
   ],
   [
    "ètò",
    "system; plan",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal announcements",
   "summary": "Jẹjẹrẹ òróòro ni wọn kéde pé ó fa ikú náà means The cause of death was announced as intrahepatic bile duct cancer.",
   "body": [
    "Plain reporting uses **sọ pé**: **Ọmo ogun US tún sọ pé wọ́n ṣe ìwádìí ìṣẹ̀lẹ̀ náà.** (The US Navy also said they were investigating the incident). Official announcements in the corpus use other verbs.",
    "**kéde pé** (announce that) appears with an impersonal **wọ́n/wọn** subject: **Jẹjẹrẹ òróòro ni wọn kéde pé ó fa ikú náà.** (The cause of death was announced as intrahepatic bile duct cancer).",
    "**fi síta wípé** (put out that) is used for what the media report: **Ilé isé oníròyìn abẹ́lé́ fi síta wípé ọkọ̀ panápaná ilé isé ọkọ̀ òfuurufú subú nígbà tí o ń sisẹ́.** (Local media reports an airport fire vehicle rolled over while responding).",
    "**sọ ọ́ di mímọ̀ wípé** (made it known that) is used for an office's statement: **Ọ́fìsì tó ń rísí ìsàkósó ìṣẹ̀lẹ̀ pàjáwìrì fún ẹkùn Northern Marianas ti sọ ọ́ di mímọ̀ wípé kò sí àkọsílẹ̀ ìbàjẹ́ kankan ní orílẹ̀èdè náà.** (The Northern Marianas emergency management office said that there were no damages reported in the nation). The contrast between sọ pé and these verbs is drawn from where the sentences occur; this unit is awaiting native-speaker review on how strongly each is felt as formal."
   ],
   "ex": [
    [
     "Ọmo ogun US tún sọ pé wọ́n ṣe ìwádìí ìṣẹ̀lẹ̀ náà.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Jẹjẹrẹ òróòro ni wọn kéde pé ó fa ikú náà.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "Ilé isé oníròyìn abẹ́lé́ fi síta wípé ọkọ̀ panápaná ilé isé ọkọ̀ òfuurufú subú nígbà tí o ń sisẹ́.",
     "Local media reports an airport fire vehicle rolled over while responding."
    ],
    [
     "Ọ́fìsì tó ń rísí ìsàkósó ìṣẹ̀lẹ̀ pàjáwìrì fún ẹkùn Northern Marianas ti sọ ọ́ di mímọ̀ wípé kò sí àkọsílẹ̀ ìbàjẹ́ kankan ní orílẹ̀èdè náà.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "Àwọn ọlọ́pàá sọ pé ó dàbí ẹni wípé ara náà ti wà níbẹ̀ fún bí i ọjọ́ kan.",
     "Police said that the body appeared to have been there for about a day."
    ]
   ],
   "drills": [
    [
     "Say in Yoruba, with kéde pé: The cause of death was announced as intrahepatic bile duct cancer.",
     [
      "Jẹjẹrẹ òróòro ni wọn kéde pé ó fa ikú náà."
     ]
    ],
    [
     "Say in Yoruba, with fi síta wípé: Local media reports an airport fire vehicle rolled over while responding.",
     [
      "Ilé isé oníròyìn abẹ́lé́ fi síta wípé ọkọ̀ panápaná ilé isé ọkọ̀ òfuurufú subú nígbà tí o ń sisẹ́."
     ]
    ],
    [
     "Say in Yoruba, with sọ ọ́ di mímọ̀ wípé: The Northern Marianas emergency management office said that there were no damages reported in the nation.",
     [
      "Ọ́fìsì tó ń rísí ìsàkósó ìṣẹ̀lẹ̀ pàjáwìrì fún ẹkùn Northern Marianas ti sọ ọ́ di mímọ̀ wípé kò sí àkọsílẹ̀ ìbàjẹ́ kankan ní orílẹ̀èdè náà."
     ]
    ],
    [
     "Say in Yoruba, with plain sọ pé: The US Navy also said they were investigating the incident.",
     [
      "Ọmo ogun US tún sọ pé wọ́n ṣe ìwádìí ìṣẹ̀lẹ̀ náà."
     ]
    ],
    [
     "Say in Yoruba, with plain sọ pé: Police said that the body appeared to have been there for about a day.",
     [
      "Àwọn ọlọ́pàá sọ pé ó dàbí ẹni wípé ara náà ti wà níbẹ̀ fún bí i ọjọ́ kan."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The news",
   "lines": [
    [
     "A",
     "Kí ló dé?",
     "What happened?"
    ],
    [
     "B",
     "Ilé isé oníròyìn abẹ́lé́ fi síta wípé ọkọ̀ panápaná ilé isé ọkọ̀ òfuurufú subú nígbà tí o ń sisẹ́.",
     "Local media reports an airport fire vehicle rolled over while responding."
    ],
    [
     "A",
     "Ṣé ó yé ọ?",
     "Do you understand?"
    ],
    [
     "B",
     "Bẹ́ẹ̀ni.",
     "Yes."
    ],
    [
     "A",
     "Jẹjẹrẹ òróòro ni wọn kéde pé ó fa ikú náà.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "B",
     "Ó yà mí l'ẹ́nu.",
     "It surprises me."
    ]
   ],
   "qs": [
    {
     "q": "What did local media report?",
     "a": [
      "an airport fire vehicle rolled over"
     ]
    },
    {
     "q": "How does B react to the news of the cause of death?",
     "a": [
      "It surprises me",
      "surprised"
     ]
    }
   ]
  },
  "text": {
   "title": "Announcements",
   "kind": "Article",
   "paras": [
    [
     "Ọ́fìsì tó ń rísí ìsàkósó ìṣẹ̀lẹ̀ pàjáwìrì fún ẹkùn Northern Marianas ti sọ ọ́ di mímọ̀ wípé kò sí àkọsílẹ̀ ìbàjẹ́ kankan ní orílẹ̀èdè náà.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "Ilé isé oníròyìn abẹ́lé́ fi síta wípé ọkọ̀ panápaná ilé isé ọkọ̀ òfuurufú subú nígbà tí o ń sisẹ́. Jẹjẹrẹ òróòro ni wọn kéde pé ó fa ikú náà.",
     "Local media reports an airport fire vehicle rolled over while responding. The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "Ọmo ogun US tún sọ pé wọ́n ṣe ìwádìí ìṣẹ̀lẹ̀ náà. Àwọn ọlọ́pàá sọ pé ó dàbí ẹni wípé ara náà ti wà níbẹ̀ fún bí i ọjọ́ kan.",
     "The US Navy also said they were investigating the incident. Police said that the body appeared to have been there for about a day."
    ]
   ],
   "qs": [
    {
     "q": "Who reported that no damages were reported?",
     "a": [
      "the Northern Marianas emergency management office"
     ]
    },
    {
     "q": "What did the police say?",
     "a": [
      "that the body appeared to have been there for about a day"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are a news reader and state that the cause of a death was formally announced as bile duct cancer.",
    "criteria": [
     "Uses the announcing verb kéde pé",
     "Uses the impersonal subject wọn"
    ],
    "model": [
     "Jẹjẹrẹ òróòro ni wọn kéde pé ó fa ikú náà.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    "evidence": [
     "Jẹjẹrẹ òróòro ni wọn kéde pé ó fa ikú náà.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ]
   },
   {
    "prompt": "You report in plain wording that the police said the body seemed to have been there for about a day.",
    "criteria": [
     "Uses the plain reporting verb sọ pé",
     "Names the police (àwọn ọlọ́pàá) as the speaker"
    ],
    "model": [
     "Àwọn ọlọ́pàá sọ pé ó dàbí ẹni wípé ara náà ti wà níbẹ̀ fún bí i ọjọ́ kan.",
     "Police said that the body appeared to have been there for about a day."
    ],
    "evidence": [
     "Àwọn ọlọ́pàá sọ pé ó dàbí ẹni wípé ara náà ti wà níbẹ̀ fún bí i ọjọ́ kan.",
     "Police said that the body appeared to have been there for about a day."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Ní láti and nílò: stating requirements in writing",
  "goal": "State what is required with ní láti and nílò, and give advisable steps with ó dárá láti.",
  "can": [
   "Say what must be done with o ní láti …",
   "Say what is needed with a nílò fún …",
   "Give advice with ó dárá láti …"
  ],
  "words": [
   [
    "ní láti",
    "have to; must",
    "v"
   ],
   [
    "nílò",
    "need; require",
    "v"
   ],
   [
    "ìforúkọsílẹ̀",
    "registration",
    "n"
   ],
   [
    "forúkọsílẹ̀",
    "register",
    "v"
   ],
   [
    "àfikún",
    "addition; extra",
    "n"
   ],
   [
    "ìṣètò",
    "arrangement; procedure",
    "n"
   ],
   [
    "àdírẹ́sì",
    "address",
    "n"
   ],
   [
    "ipò àṣẹ",
    "position of authority",
    "n"
   ],
   [
    "síwáájú",
    "in advance",
    "adv"
   ],
   [
    "ìgbanilááyè",
    "permission; permit",
    "n"
   ],
   [
    "dárá",
    "good; advisable",
    "adj"
   ],
   [
    "ìṣẹ́dá",
    "creation",
    "n"
   ]
  ],
  "grammar": {
   "title": "Stating requirements",
   "summary": "O ní láti forúkọsílẹ̀ means You must register.",
   "body": [
    "Written requirements use **ní láti** ('have to') after the person: **o ní láti forúkọsílẹ̀ fún wíwá rẹ àti àdírẹ́sì ibi tí ò ń gbé** (you must register your presence and the address where you are staying). The same frame is used for understanding: **Láti lè jẹ́ kí Templers yé ọ o ní láti mọ ǹkan tó fa ìṣẹ́dá náà.** (To understand the Templars one must understand the context that prompted the creation of the order).",
    "To say what is needed, use **nílò**: **Ìforúkọsílẹ̀ jẹ́ àfikún tí a nílò fún ìṣètò visa.** (Registration is an additional requirement for the visa process). Here **tí a nílò** is a relative clause, 'that is needed'.",
    "For advice rather than a requirement the corpus uses **ó dárá láti** ('it is advisable to'): **Gẹ́gẹ́ bí àwọn ọkọ̀ akérò làti ẹkùn kan sí òmíràn se ma ń kún lọ́pọ́ ìgbà, ó dárá láti ra tíkẹ̀ẹ̀tì ní ọjọ́ díẹ̀ sílẹ̀.** (As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance).",
    "Compare the older **gbọ́dọ̀** form for strict rules: **Ní gbogbo igba o gbodo gbàyè sílẹ̀ pẹ̀lú ilé ise ofurufu lórí ago.** (In all cases, you must book by phone directly with the airline)."
   ],
   "ex": [
    [
     "Ìforúkọsílẹ̀ jẹ́ àfikún tí a nílò fún ìṣètò visa. Ní àwọn orílẹ̀ èdè kànkan, o ní láti forúkọsílẹ̀ fún wíwá rẹ àti àdírẹ́sì ibi tí ò ń gbé fún àwọn tó wà ní ipò àṣẹ sílẹ̀.",
     "Registration is an additional requirement for the visa process. In some countries, you must register your presence and address where you are staying with the local authorities."
    ],
    [
     "Láti lè jẹ́ kí Templers yé ọ o ní láti mọ ǹkan tó fa ìṣẹ́dá náà.",
     "To understand the Templars one must understand the context that prompted the creation of the order."
    ],
    [
     "Gẹ́gẹ́ bí àwọn ọkọ̀ akérò làti ẹkùn kan sí òmíràn se ma ń kún lọ́pọ́ ìgbà, ó dárá láti ra tíkẹ̀ẹ̀tì ní ọjọ́ díẹ̀ sílẹ̀.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance."
    ],
    [
     "Ní gbogbo igba o gbodo gbàyè sílẹ̀ pẹ̀lú ilé ise ofurufu lórí ago.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Àwọn ìwé ìgbanilááyè gbodọ ti wà ní ìsẹ̀tò síwáájú. O gbodò ní ìgbanilááyè láti dúró mọ́jú ní Sirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ]
   ],
   "drills": [
    [
     "Say in Yoruba: To understand the Templars one must understand the context that prompted the creation of the order.",
     [
      "Láti lè jẹ́ kí Templers yé ọ o ní láti mọ ǹkan tó fa ìṣẹ́dá náà."
     ]
    ],
    [
     "Say in Yoruba: As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance.",
     [
      "Gẹ́gẹ́ bí àwọn ọkọ̀ akérò làti ẹkùn kan sí òmíràn se ma ń kún lọ́pọ́ ìgbà, ó dárá láti ra tíkẹ̀ẹ̀tì ní ọjọ́ díẹ̀ sílẹ̀."
     ]
    ],
    [
     "Say in Yoruba: In all cases, you must book by phone directly with the airline.",
     [
      "Ní gbogbo igba o gbodo gbàyè sílẹ̀ pẹ̀lú ilé ise ofurufu lórí ago."
     ]
    ],
    [
     "Say in Yoruba: Permits must be reserved in advance. You must have a permit to stay overnight at Sirena.",
     [
      "Àwọn ìwé ìgbanilááyè gbodọ ti wà ní ìsẹ̀tò síwáájú. O gbodò ní ìgbanilááyè láti dúró mọ́jú ní Sirena."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ìforúkọsílẹ̀",
   "lines": [
    [
     "A",
     "Kí ni a nílò fún ìṣètò visa?",
     "What is needed for the visa process?"
    ],
    [
     "B",
     "Ìforúkọsílẹ̀ jẹ́ àfikún tí a nílò fún ìṣètò visa.",
     "Registration is an additional requirement for the visa process."
    ],
    [
     "A",
     "Ṣé ó yé ọ?",
     "Do you understand?"
    ],
    [
     "B",
     "Bẹ́ẹ̀ni.",
     "Yes."
    ],
    [
     "A",
     "O ní láti forúkọsílẹ̀.",
     "You have to register."
    ],
    [
     "B",
     "kò sí wahála.",
     "There is no problem."
    ]
   ],
   "qs": [
    {
     "q": "What is needed for the visa process?",
     "a": [
      "registration"
     ]
    },
    {
     "q": "What does A say B has to do?",
     "a": [
      "register"
     ]
    }
   ]
  },
  "text": {
   "title": "Requirements for visitors",
   "kind": "Article",
   "paras": [
    [
     "Ìforúkọsílẹ̀ jẹ́ àfikún tí a nílò fún ìṣètò visa. Ní àwọn orílẹ̀ èdè kànkan, o ní láti forúkọsílẹ̀ fún wíwá rẹ àti àdírẹ́sì ibi tí ò ń gbé fún àwọn tó wà ní ipò àṣẹ sílẹ̀.",
     "Registration is an additional requirement for the visa process. In some countries, you must register your presence and address where you are staying with the local authorities."
    ],
    [
     "Gẹ́gẹ́ bí àwọn ọkọ̀ akérò làti ẹkùn kan sí òmíràn se ma ń kún lọ́pọ́ ìgbà, ó dárá láti ra tíkẹ̀ẹ̀tì ní ọjọ́ díẹ̀ sílẹ̀.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance."
    ],
    [
     "Ní gbogbo igba o gbodo gbàyè sílẹ̀ pẹ̀lú ilé ise ofurufu lórí ago.",
     "In all cases, you must book by phone directly with the airline."
    ]
   ],
   "qs": [
    {
     "q": "What is advisable because inter-district buses are often full?",
     "a": [
      "to buy a ticket a few days in advance"
     ]
    },
    {
     "q": "What must you do in all cases with the airline?",
     "a": [
      "book by phone directly"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short notice of four or five sentences in Yoruba for visitors. Say what is required for the visa process, what visitors have to do, and one piece of advice. Use ní láti, nílò and ó dárá láti.",
   "sub": "At least one sentence with a nílò, one with ní láti and one with ó dárá láti, in a formal, impersonal style.",
   "use": [
    "ní láti",
    "nílò",
    "ìforúkọsílẹ̀"
   ],
   "model": [
    "Ìforúkọsílẹ̀ jẹ́ àfikún tí a nílò fún ìṣètò visa. Ní àwọn orílẹ̀ èdè kànkan, o ní láti forúkọsílẹ̀ fún wíwá rẹ àti àdírẹ́sì ibi tí ò ń gbé fún àwọn tó wà ní ipò àṣẹ sílẹ̀. Ó dárá láti ra tíkẹ̀ẹ̀tì ní ọjọ́ díẹ̀ sílẹ̀.",
    "The model states what is needed, what visitors have to do, and one piece of advice, with nílò, ní láti and ó dárá láti."
   ]
  }
 }
]);
