import { advBlock } from './_adv.js';

// Faroese B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FAO = advBlock('fao', 18, [
 {
  "level": "A1",
  "title": "Hvar er vesi? Asking questions",
  "goal": "Ask simple questions with question words and yes/no questions, and answer them.",
  "can": [
   "Ask where, why and what with hvar, hví and hvat",
   "Ask yes/no questions that start with the verb: Dugir tú føroyskt?",
   "Ask someone's age with Hvussu gamal / gomul ert tú?"
  ],
  "words": [
   [
    "hvar",
    "where",
    "adv"
   ],
   [
    "hví",
    "why",
    "adv"
   ],
   [
    "vesi",
    "toilet",
    "n"
   ],
   [
    "grætur",
    "cries, is crying",
    "v"
   ],
   [
    "leitar eftir",
    "looks for",
    "v"
   ],
   [
    "dugir",
    "can, knows (a language)",
    "v"
   ],
   [
    "duga",
    "can (plural, with polite tygum)",
    "v"
   ],
   [
    "tygum",
    "you (polite)",
    "pron"
   ],
   [
    "gomul",
    "old (feminine)",
    "adj"
   ],
   [
    "gamal",
    "old (masculine)",
    "adj"
   ],
   [
    "nokk",
    "enough",
    "adv"
   ],
   [
    "mist",
    "lost",
    "v"
   ],
   [
    "pengapung",
    "wallet",
    "n"
   ],
   [
    "løgreglan",
    "the police",
    "n"
   ]
  ],
  "grammar": {
   "title": "Question words and yes/no questions",
   "summary": "A question starts with a question word or with the verb: Hvar er vesi? means 'Where is the toilet?'",
   "body": [
    "A question with a question word puts that word first and the verb straight after it, then the subject: **Hvar er vesi?** (Where is the toilet?), **Hví grætur tú?** (Why are you crying?), **Hvat leitar tú eftir?** (What are you looking for?).",
    "A yes/no question has no question word: it simply starts with the verb, and the subject follows. **Dugir tú føroyskt?** (Do you speak Faroese?), **Er tað nokk?** (Is it enough?), **Ert tú inni?** (Are you at home?).",
    "**Hvussu** + an adjective asks 'how ...?'. The adjective matches the person asked: to a woman **Hvussu gomul ert tú?**, to a man **Hvussu gamal ert tú?** (both: How old are you?).",
    "The polite form **tygum** takes the plural form of the verb: compare **Dugir tú føroyskt?** with **Duga tygum føroyskt?**, and **Kunnu tygum vísa mær?** (Can you show me?)."
   ],
   "ex": [
    [
     "Hvar er vesi?",
     "Where is the toilet?"
    ],
    [
     "Hví grætur tú?",
     "Why are you crying?"
    ],
    [
     "Hvat leitar tú eftir?",
     "What are you looking for?"
    ],
    [
     "Dugir tú føroyskt?",
     "Do you speak Faroese?"
    ],
    [
     "Hvussu gomul ert tú?",
     "How old are you? (to a woman)"
    ],
    [
     "Duga tygum føroyskt?",
     "Do you speak Faroese? (polite)"
    ]
   ],
   "drills": [
    [
     "Ask in Faroese: Where is the toilet?",
     [
      "Hvar er vesi?"
     ]
    ],
    [
     "Ask a friend in Faroese: Why are you crying?",
     [
      "Hví grætur tú?"
     ]
    ],
    [
     "Ask a friend in Faroese: What are you looking for?",
     [
      "Hvat leitar tú eftir?"
     ]
    ],
    [
     "Ask politely, using tygum: Do you speak Faroese?",
     [
      "Duga tygum føroyskt?"
     ]
    ],
    [
     "Ask a woman in Faroese: How old are you?",
     [
      "Hvussu gomul ert tú?"
     ]
    ],
    [
     "Ask in Faroese: Is it enough?",
     [
      "Er tað nokk?"
     ]
    ]
   ],
   "mistake": [
    "Hvar vesi er?",
    "Hvar er vesi?",
    "In a question the verb comes straight after the question word."
   ]
  },
  "dialogue": {
   "title": "A child in the street",
   "lines": [
    [
     "A",
     "Hví grætur tú?",
     "Why are you crying?"
    ],
    [
     "B",
     "Eg havi mist min pengapung.",
     "I lost my wallet."
    ],
    [
     "A",
     "Hvussu eitur tú?",
     "What is your name?"
    ],
    [
     "B",
     "Eg eiti Lily.",
     "I am Lily."
    ],
    [
     "A",
     "Hvussu gomul ert tú?",
     "How old are you?"
    ],
    [
     "B",
     "Eg veit ikki.",
     "I don't know."
    ],
    [
     "A",
     "Eg veit hvar løgreglan er.",
     "I know where the police are."
    ]
   ],
   "qs": [
    {
     "q": "What has B lost?",
     "a": [
      "a wallet",
      "her wallet",
      "the wallet",
      "wallet"
     ]
    },
    {
     "q": "What is B's name?",
     "a": [
      "Lily"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Bilurin er reyður: colours and qualities",
  "goal": "Describe things by colour and quality, making the adjective match the noun.",
  "can": [
   "Say Bilurin er reyður, Blóman er reyð, Súreplið er reytt",
   "Describe people with høg, vøkur and ungur"
  ],
  "words": [
   [
    "reyður",
    "red (masculine)",
    "adj"
   ],
   [
    "reyð",
    "red (feminine)",
    "adj"
   ],
   [
    "reytt",
    "red (neuter)",
    "adj"
   ],
   [
    "bláur",
    "blue",
    "adj"
   ],
   [
    "grønur",
    "green (masculine)",
    "adj"
   ],
   [
    "grønt",
    "green (neuter)",
    "adj"
   ],
   [
    "hvítur",
    "white",
    "adj"
   ],
   [
    "blóma",
    "flower",
    "n"
   ],
   [
    "træið",
    "the tree",
    "n"
   ],
   [
    "súreplið",
    "the apple",
    "n"
   ],
   [
    "súreplatræ",
    "apple tree",
    "n"
   ],
   [
    "vøkur",
    "beautiful (feminine)",
    "adj"
   ],
   [
    "høg",
    "tall (feminine)",
    "adj"
   ],
   [
    "ungur",
    "young",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Adjective agreement with gender",
   "summary": "An adjective after er matches its noun: Bilurin er reyður means 'The car is red', Súreplið er reytt means 'The apple is red'.",
   "body": [
    "A Faroese adjective changes its ending to match the gender of the noun it describes. With a masculine noun such as **bilurin** the adjective ends in **-ur**: **Bilurin er reyður**, **Bilurin er grønur**, **Bilurin er hvítur**.",
    "With a feminine noun the **-ur** ending drops: **Blóman er reyð** (The flower is red), **Konan er høg** (The woman is tall). Some feminine forms change their vowel too: **Konan er ikki vøkur** (The woman is not beautiful).",
    "With a neuter noun the adjective ends in **-t**: **Súreplið er reytt**, **Træið er grønt**. Notice that **reyður** becomes **reytt**: the ð disappears before the t.",
    "To say what something is not, put **ikki** after **er**: **Maðurin er ikki ungur** (The man is not young)."
   ],
   "ex": [
    [
     "Bilurin er reyður.",
     "The car is red."
    ],
    [
     "Blóman er reyð.",
     "The flower is red."
    ],
    [
     "Súreplið er reytt.",
     "The apple is red."
    ],
    [
     "Træið er grønt.",
     "The tree is green."
    ],
    [
     "Bilurin er grønur.",
     "The car is green."
    ],
    [
     "Konan er høg.",
     "The woman is tall."
    ]
   ],
   "drills": [
    [
     "Say in Faroese: The car is red.",
     [
      "Bilurin er reyður."
     ]
    ],
    [
     "Say in Faroese: The flower is red.",
     [
      "Blóman er reyð."
     ]
    ],
    [
     "Say in Faroese: The apple is red.",
     [
      "Súreplið er reytt."
     ]
    ],
    [
     "Say in Faroese: The tree is green.",
     [
      "Træið er grønt."
     ]
    ],
    [
     "Say in Faroese: The man is not young.",
     [
      "Maðurin er ikki ungur."
     ]
    ],
    [
     "Say in Faroese: The car is white.",
     [
      "Bilurin er hvítur."
     ]
    ]
   ],
   "mistake": [
    "Súreplið er reyður.",
    "Súreplið er reytt.",
    "Súreplið is neuter, so the adjective takes the neuter ending -t."
   ]
  },
  "dialogue": {
   "title": "In the garden",
   "lines": [
    [
     "A",
     "Hvat sært tú?",
     "What do you see?"
    ],
    [
     "B",
     "Hetta er eitt súreplatræ.",
     "This is an apple tree."
    ],
    [
     "A",
     "Er súreplið reytt?",
     "Is the apple red?"
    ],
    [
     "B",
     "Ja, súreplið er reytt.",
     "Yes, the apple is red."
    ],
    [
     "A",
     "Rósa er ein vøkur blóma.",
     "A rose is a beautiful flower."
    ],
    [
     "B",
     "Blóman er reyð.",
     "The flower is red."
    ],
    [
     "A",
     "Mær dámar hesar.",
     "I like these."
    ]
   ],
   "qs": [
    {
     "q": "What kind of tree is it?",
     "a": [
      "an apple tree",
      "apple tree",
      "apple"
     ]
    },
    {
     "q": "What colour is the apple?",
     "a": [
      "red"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe four or five things you can see around you, such as a car, a tree or a flower, and say what colour they are and what they are like.",
   "sub": "Short sentences with er; each adjective matches its noun (-ur, no ending, -t); one sentence with ikki.",
   "use": [
    "bláur",
    "grønt",
    "vøkur"
   ],
   "model": [
    "Bilurin er bláur. Træið er grønt. Blóman er reyð. Rósa er ein vøkur blóma. Konan er høg, men maðurin er ikki ungur.",
    "Each adjective matches its noun: bláur (masculine), reyð (feminine), grønt (neuter)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Tann vakra konan: describing people and places",
  "goal": "Describe people and places with adjectives before and after the noun.",
  "can": [
   "Use the weak adjective after tann: tann vakra konan, tann vakri maðurin",
   "Describe a town: Býur mín er við sjógvin",
   "Use a neuter adjective after eitt: eitt gamalt land"
  ],
  "words": [
   [
    "býur",
    "town",
    "n"
   ],
   [
    "sjógvin",
    "the sea",
    "n"
   ],
   [
    "oyggjar",
    "islands",
    "n"
   ],
   [
    "land",
    "country",
    "n"
   ],
   [
    "gamalt",
    "old (neuter)",
    "adj"
   ],
   [
    "stór",
    "big (feminine)",
    "adj"
   ],
   [
    "vakra",
    "beautiful (weak form)",
    "adj"
   ],
   [
    "vakri",
    "handsome (weak masculine)",
    "adj"
   ],
   [
    "høga",
    "tall (weak form)",
    "adj"
   ],
   [
    "høgur",
    "tall (masculine)",
    "adj"
   ],
   [
    "fjøllunum",
    "the mountains",
    "n"
   ],
   [
    "fegin",
    "glad, happy",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Definite adjectives: tann vakra konan",
   "summary": "Before a definite noun the adjective takes a weak ending after tann: Tann vakra konan er høg means 'The beautiful woman is tall'.",
   "body": [
    "After **er** you use the ordinary (strong) adjective you already know: **Konan er høg**, **Maðurin er ikki ungur**.",
    "When the adjective stands before a definite noun, Faroese puts **tann** first and the adjective takes a short weak ending: **tann vakra konan** (feminine), **tann vakri maðurin** (masculine). The noun keeps its own article too: kon**an**, maður**in**.",
    "Compare the two positions in one sentence: **Tann høga konan er vøkur** (The tall woman is beautiful) and **Tann vakra konan er høg** (The beautiful woman is tall). Before the noun: **høga**; after er: **høg**. For a man: **Tann vakri maðurin er høgur**.",
    "With the indefinite article **eitt** the adjective keeps its strong neuter ending: **Grikkaland er eitt gamalt land**. A possessive comes after the noun: **Býur mín er við sjógvin** (My town is by the sea)."
   ],
   "ex": [
    [
     "Tann vakra konan er høg.",
     "The beautiful woman is tall."
    ],
    [
     "Tann høga konan er vøkur.",
     "The tall woman is beautiful."
    ],
    [
     "Tann vakri maðurin er høgur.",
     "The handsome man is tall."
    ],
    [
     "Býur mín er við sjógvin.",
     "My town is by the sea."
    ],
    [
     "Grikkaland er eitt gamalt land.",
     "Greece is an old country."
    ],
    [
     "Hansara familja er sera stór.",
     "His family is very large."
    ]
   ],
   "drills": [
    [
     "Say in Faroese: The beautiful woman is tall.",
     [
      "Tann vakra konan er høg."
     ]
    ],
    [
     "Say in Faroese: The tall woman is beautiful.",
     [
      "Tann høga konan er vøkur."
     ]
    ],
    [
     "Say in Faroese: The handsome man is tall.",
     [
      "Tann vakri maðurin er høgur."
     ]
    ],
    [
     "Say in Faroese: My town is by the sea.",
     [
      "Býur mín er við sjógvin."
     ]
    ],
    [
     "Say in Faroese: Greece is an old country.",
     [
      "Grikkaland er eitt gamalt land."
     ]
    ],
    [
     "Say in Faroese: His family is very large.",
     [
      "Hansara familja er sera stór."
     ]
    ]
   ],
   "mistake": [
    "Tann høg konan er vøkur.",
    "Tann høga konan er vøkur.",
    "After tann, before the noun, the adjective takes the weak ending -a."
   ]
  },
  "dialogue": {
   "title": "Where do you live?",
   "lines": [
    [
     "A",
     "Hvar býrt tú?",
     "Where do you live?"
    ],
    [
     "B",
     "Býur mín er við sjógvin. Tað eru oyggjar í sjónum.",
     "My town is by the sea. There are islands in the sea."
    ],
    [
     "A",
     "Hvør er tann høga konan?",
     "Who is the tall woman?"
    ],
    [
     "B",
     "Hatta er kona mín.",
     "That is my wife."
    ],
    [
     "A",
     "Tann høga konan er vøkur.",
     "The tall woman is beautiful."
    ],
    [
     "B",
     "Takk. Hon sær altíð fegin út.",
     "Thanks. She always looks happy."
    ],
    [
     "A",
     "Eg eri sera fegin at síggja teg.",
     "I am very glad to see you."
    ]
   ],
   "qs": [
    {
     "q": "Where is B's town?",
     "a": [
      "by the sea",
      "near the sea",
      "at the sea"
     ]
    },
    {
     "q": "Who is the tall woman?",
     "a": [
      "B's wife",
      "his wife",
      "the wife"
     ]
    }
   ]
  },
  "text": {
   "title": "Lily við sjógvin",
   "kind": "Story",
   "paras": [
    [
     "Eg eiti Lily. Býur mín er við sjógvin. Tað eru oyggjar í sjónum.",
     "I am Lily. My town is by the sea. There are islands in the sea."
    ],
    [
     "Vit búgva her. Eg havi tvær kettur. Vit elska útferðir.",
     "We live here. I have two cats. We love picnics."
    ],
    [
     "Í gjár gekk eg túr í fjøllunum. Tað regnaði ikki. Hatta var sera gott.",
     "Yesterday I went hiking in the mountains. It did not rain. That was very good."
    ]
   ],
   "qs": [
    {
     "q": "Where is Lily's town?",
     "a": [
      "by the sea",
      "near the sea"
     ]
    },
    {
     "q": "How many cats does she have?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "Where did she walk yesterday?",
     "a": [
      "in the mountains",
      "the mountains"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description of your town and the people in your family: where the town is, what it is like, and what one person looks like.",
   "sub": "Says where the town is; uses one weak adjective after tann (tann høga konan); uses a possessive after the noun (býur mín).",
   "use": [
    "sjógvin",
    "oyggjar",
    "fegin"
   ],
   "model": [
    "Býur mín er við sjógvin. Tað eru oyggjar í sjónum. Vit búgva her. Familja mín er sera stór. Tann høga konan er kona mín. Hon sær altíð fegin út.",
    "The model mixes a weak adjective before the noun (tann høga konan) with possessives after the noun (býur mín, kona mín)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Hann segði, at …: reporting what people said",
  "goal": "Report what someone said or told you, using segði, at and fortaldi.",
  "can": [
   "Report statements with segði, at and sigur at",
   "Report advice with segði við … at … skuldi",
   "Quote someone with “…,” segði hann"
  ],
  "words": [
   [
    "fortaldi",
    "told",
    "v"
   ],
   [
    "søgdu",
    "said (plural)",
    "v"
   ],
   [
    "sigur",
    "says",
    "v"
   ],
   [
    "segði við",
    "said to, told",
    "phrase"
   ],
   [
    "fjálturstungin",
    "nervous",
    "adj"
   ],
   [
    "bangin",
    "afraid",
    "adj"
   ],
   [
    "skuldi",
    "should, was to",
    "v"
   ],
   [
    "myndugleikar",
    "authorities",
    "n"
   ],
   [
    "vátta",
    "confirm",
    "v"
   ],
   [
    "kunngerð",
    "statement, announcement",
    "n"
   ],
   [
    "kanna",
    "investigate, examine",
    "v"
   ],
   [
    "málið",
    "the case, the matter",
    "n"
   ],
   [
    "mamman",
    "the mother",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech with segði, at",
   "summary": "Report a statement with a saying verb and at: Hann fortaldi mær at hann var fjálturstungin means 'He told me that he was nervous'.",
   "body": [
    "To report what someone said, use a saying verb (**segði**, **søgdu**, **sigur**, **fortaldi**) followed by **at** and a full clause: **Amerikanski herflotin segði eisini, at tey kanna málið** (The US Navy also said they were investigating the incident). In writing a comma often stands before **at**, but it can be left out: **Hann fortaldi mær at hann var fjálturstungin**.",
    "The reported clause may be in the past, as in **…at hann var fjálturstungin**, or stay in the present when it is still true, as in **…at tey kanna málið**. A present saying verb works the same way: **Landsódnarstøðin (NHC) sigur at Jerry higartil ikki hóttir land**.",
    "To report advice or a warning, use **segði við** + the person and **skuldi**: **Eg segði við Mary at hon ikki skuldi drekka hatta vatnið** (I told Mary that she shouldn't drink that water). In these examples **ikki** stands before the verb inside the at-clause (**ikki skuldi**, **ikki hóttir**).",
    "When you quote someone's exact words, the saying verb comes after the quote and before its subject: **“Vit vóru øll púra skelkað,” segði mamman**, and **Hann bygdi eina WiFi duraklokku, segði hann**."
   ],
   "ex": [
    [
     "Amerikanski herflotin segði eisini, at tey kanna málið.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Hann fortaldi mær at hann var fjálturstungin.",
     "He told me that he was nervous."
    ],
    [
     "Eg segði við Mary at hon ikki skuldi drekka hatta vatnið.",
     "I told Mary that she shouldn't drink that water."
    ],
    [
     "Landsódnarstøðin (NHC) sigur at Jerry higartil ikki hóttir land.",
     "The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "“Vit vóru øll púra skelkað,” segði mamman.",
     "\"We were all simply in shock,\" the mother stated."
    ],
    [
     "Myndugleikar søgdu lítið alment annað enn at vátta handtøkuna.",
     "Authorities said little officially beyond confirming today's arrest."
    ]
   ],
   "drills": [
    [
     "Say in Faroese: He told me that he was nervous.",
     [
      "Hann fortaldi mær at hann var fjálturstungin."
     ]
    ],
    [
     "Say in Faroese: I told Mary that she shouldn't drink that water.",
     [
      "Eg segði við Mary at hon ikki skuldi drekka hatta vatnið."
     ]
    ],
    [
     "Say in Faroese: The US Navy also said they were investigating the incident.",
     [
      "Amerikanski herflotin segði eisini, at tey kanna málið."
     ]
    ],
    [
     "Say in Faroese: Authorities said little officially beyond confirming the arrest.",
     [
      "Myndugleikar søgdu lítið alment annað enn at vátta handtøkuna."
     ]
    ],
    [
     "Say in Faroese: He built a WiFi door bell, he said.",
     [
      "Hann bygdi eina WiFi duraklokku, segði hann."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did Tom say?",
   "lines": [
    [
     "A",
     "Hvat segði Tom?",
     "What did Tom say?"
    ],
    [
     "B",
     "Hann fortaldi mær at hann var fjálturstungin.",
     "He told me that he was nervous."
    ],
    [
     "A",
     "Hví?",
     "Why?"
    ],
    [
     "B",
     "Hann segði, at hann má tosa við teg.",
     "He said that he has to speak with you."
    ],
    [
     "A",
     "Eg vóni at hatta er skemt.",
     "I hope that's a joke."
    ],
    [
     "B",
     "Nei. Hann segði eisini, at hann var bangin.",
     "No. He also said that he was afraid."
    ],
    [
     "A",
     "Tí trúgvi eg ikki!",
     "I don't believe it!"
    ]
   ],
   "qs": [
    {
     "q": "How did Tom say he felt?",
     "a": [
      "nervous",
      "afraid",
      "nervous and afraid"
     ]
    },
    {
     "q": "What does A hope?",
     "a": [
      "that it is a joke",
      "that it's a joke"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Tá ið, áðrenn, aftaná: telling events in order",
  "goal": "Narrate past events in sequence with time clauses and sequencing adverbs.",
  "can": [
   "Link events with tá ið (when) and áðrenn (before)",
   "Order a story with fyrst, síðan and aftaná",
   "Keep the verb second after a fronted time clause"
  ],
  "words": [
   [
    "tá ið",
    "when (a past event)",
    "conj"
   ],
   [
    "áðrenn",
    "before",
    "conj"
   ],
   [
    "aftaná",
    "after, afterwards",
    "adv"
   ],
   [
    "fyrst",
    "first",
    "adv"
   ],
   [
    "síðan",
    "then, since",
    "adv"
   ],
   [
    "seinni",
    "later",
    "adv"
   ],
   [
    "meðan",
    "while",
    "conj"
   ],
   [
    "byrjaði",
    "began",
    "v"
   ],
   [
    "komu",
    "came (plural)",
    "v"
   ],
   [
    "fram til",
    "until",
    "prep"
   ],
   [
    "gekk túr",
    "went for a walk, hiked",
    "phrase"
   ],
   [
    "sprongdi",
    "exploded",
    "v"
   ],
   [
    "eftir",
    "after",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Sequencing events with tá ið, áðrenn and aftaná",
   "summary": "Tá ið links an event to a moment in the past: Tá ið tænastufólkið kom, sprongdi íbúðin í luftina means 'When the official arrived, the apartment exploded'.",
   "body": [
    "**Tá ið** (or just **tá**) means 'when' for an event. If the tá ið clause comes first, the main clause starts with its verb, because the verb must be second in the sentence: **Tá ið tænastufólkið kom, sprongdi íbúðin í luftina**. The same happens in **Tá órættvísi gerst lóg, gerst mótstøða ein skylda**.",
    "**Áðrenn** means 'before'. Again the main clause verb follows straight after the fronted clause: **Áðrenn herliðini komu, hevði Haiti ikki havt trupulleikar við sjúkunum síðan 1800-talið**.",
    "**Aftaná** means 'after' before a noun and 'afterwards' on its own: **Piquet yngri var koyrdur aftaná ungarska grandprixið í 2009**. As a sentence opener it is followed by the verb: **Aftaná kom Istanbul State symfoniorkestur …**.",
    "To show a span of time use **fram til** (until) and **eftir** (after): **Hann fór í part við teimum í 1945 og varð verandi fram til 1958**; **Eftir bara tvær vikur høvdu amerikanarar og Fríu fronsku herliðini fríað Suðurfrakland og vendu sær móti Týsklandi**."
   ],
   "ex": [
    [
     "Tá ið tænastufólkið kom, sprongdi íbúðin í luftina.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Áðrenn herliðini komu, hevði Haiti ikki havt trupulleikar við sjúkunum síðan 1800-talið.",
     "Prior to the arrival of troops, Haiti had not encountered problems related to the disease since the 1800s."
    ],
    [
     "Piquet yngri var koyrdur aftaná ungarska grandprixið í 2009.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "Hann fór í part við teimum í 1945 og varð verandi fram til 1958.",
     "He joined them in 1945 and stayed until 1958."
    ],
    [
     "Eftir bara tvær vikur høvdu amerikanarar og Fríu fronsku herliðini fríað Suðurfrakland og vendu sær móti Týsklandi.",
     "In just two weeks the Americans and Free French forces had liberated southern France and were turning towards Germany."
    ]
   ],
   "drills": [
    [
     "Say in Faroese: When the official arrived, the apartment exploded.",
     [
      "Tá ið tænastufólkið kom, sprongdi íbúðin í luftina."
     ]
    ],
    [
     "Say in Faroese: He joined them in 1945 and stayed until 1958.",
     [
      "Hann fór í part við teimum í 1945 og varð verandi fram til 1958."
     ]
    ],
    [
     "Say in Faroese: Piquet Jr. was sacked after the 2009 Hungarian Grand Prix.",
     [
      "Piquet yngri var koyrdur aftaná ungarska grandprixið í 2009."
     ]
    ],
    [
     "Say in Faroese: Sprinkle sugar on when they are baked.",
     [
      "Dryssa sukur á tá tær eru bakaðar."
     ]
    ],
    [
     "Say in Faroese: When injustice becomes law, resistance becomes duty.",
     [
      "Tá órættvísi gerst lóg, gerst mótstøða ein skylda."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did you do yesterday?",
   "lines": [
    [
     "A",
     "Hvat gjørdi tú í gjár?",
     "What did you do yesterday?"
    ],
    [
     "B",
     "Fyrst fór eg í handilin.",
     "First I went to the shop."
    ],
    [
     "A",
     "Og síðan?",
     "And then?"
    ],
    [
     "B",
     "Síðan gekk eg túr í fjøllunum.",
     "Then I went hiking in the mountains."
    ],
    [
     "A",
     "Regnaði tað?",
     "Did it rain?"
    ],
    [
     "B",
     "Nei, men tá ið eg kom heim, regnaði tað.",
     "No, but when I came home, it rained."
    ],
    [
     "A",
     "Hvat gjørdi tú aftaná?",
     "What did you do afterwards?"
    ],
    [
     "B",
     "Aftaná drakk eg mjólk og fór at sova.",
     "Afterwards I drank milk and went to sleep."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go first?",
     "a": [
      "to the shop",
      "the shop",
      "shopping"
     ]
    },
    {
     "q": "When did it rain?",
     "a": [
      "when B came home",
      "when B got home",
      "when they came home"
     ]
    }
   ]
  },
  "text": {
   "title": "Ein dagur í fjøllunum",
   "kind": "Story",
   "paras": [
    [
     "Í gjár fór Lily í handilin. Áðrenn hon fór, drakk hon mjólk.",
     "Yesterday Lily went to the shop. Before she went, she drank milk."
    ],
    [
     "Síðan gekk hon túr í fjøllunum. Tá ið hon kom heim, regnaði tað.",
     "Then she went hiking in the mountains. When she came home, it rained."
    ],
    [
     "Aftaná fór hon at sova. Hatta var sera gott.",
     "Afterwards she went to sleep. That was very good."
    ]
   ],
   "qs": [
    {
     "q": "What did Lily do before she went to the shop?",
     "a": [
      "she drank milk",
      "drank milk"
     ]
    },
    {
     "q": "What happened when she came home?",
     "a": [
      "it rained",
      "it was raining"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Altíð, ofta, ongantíð: habits and frequency",
  "goal": "Say how often you do things and describe habits with frequency adverbs.",
  "can": [
   "Place altíð, ofta and vanliga after the verb",
   "Say never with ongantíð and almost never with næstan ongantíð",
   "Say every night, every time with hvørja nátt, hvørja ferð"
  ],
  "words": [
   [
    "altíð",
    "always",
    "adv"
   ],
   [
    "ongantíð",
    "never",
    "adv"
   ],
   [
    "næstan ongantíð",
    "almost never",
    "phrase"
   ],
   [
    "vanliga",
    "usually",
    "adv"
   ],
   [
    "dagliga",
    "daily",
    "adv"
   ],
   [
    "hvørja nátt",
    "every night",
    "phrase"
   ],
   [
    "hvørja ferð",
    "every time",
    "phrase"
   ],
   [
    "eti",
    "I eat",
    "v"
   ],
   [
    "etur",
    "eat, eats",
    "v"
   ],
   [
    "drekki",
    "I drink",
    "v"
   ],
   [
    "fisk",
    "fish",
    "n"
   ],
   [
    "gloymi",
    "forget",
    "v"
   ],
   [
    "allan morgunin",
    "all morning",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Frequency adverbs: altíð, ofta, ongantíð",
   "summary": "A frequency adverb usually follows the verb: Hann sær altíð fegin út means 'He always looks happy'.",
   "body": [
    "In a main clause the frequency adverb comes straight after the verb: **Hann sær altíð fegin út** (He always looks happy), **Eg eti næstan ongantíð fisk** (I almost never eat fish), **Fiskur doyr ofta av høga samandráttinum av eitrinum í sjónum**.",
    "**Ongantíð** means 'never' and is negative on its own, so no **ikki** is needed: **Eg gloymi teg ongantíð** (I'll never forget you). Add **næstan** for 'almost never'.",
    "**Vanliga** (usually) behaves the same way: **Ferðafólkaárstíðin hjá heygsstøðum er vanliga í hæddini um heystlýkku**. In a subordinate clause the adverb can stand before the verb: **Tað var eitt meistaraverk, teir ofta tosaðu um**.",
    "For something repeated at each occasion use **hvørja** + a time word: **hvørja nátt** (every night) in **Avleiðingin er treytað av, hvussu ofta heilin roynir at droyma klárt hvørja nátt**. For duration, use **allan**: **Eg græt allan morgunin** (I cried all morning)."
   ],
   "ex": [
    [
     "Hann sær altíð fegin út.",
     "He always looks happy."
    ],
    [
     "Eg eti næstan ongantíð fisk.",
     "I almost never eat fish."
    ],
    [
     "Eg gloymi teg ongantíð.",
     "I'll never forget you."
    ],
    [
     "Fiskur doyr ofta av høga samandráttinum av eitrinum í sjónum.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Tað var eitt meistaraverk, teir ofta tosaðu um.",
     "That was a masterpiece they often talked about."
    ],
    [
     "Ferðafólkaárstíðin hjá heygsstøðum er vanliga í hæddini um heystlýkku.",
     "The tourist season for the hill stations generally peaks during the Indian summer."
    ]
   ],
   "drills": [
    [
     "Say in Faroese: He always looks happy.",
     [
      "Hann sær altíð fegin út."
     ]
    ],
    [
     "Say in Faroese: I almost never eat fish.",
     [
      "Eg eti næstan ongantíð fisk."
     ]
    ],
    [
     "Say in Faroese: I'll never forget you.",
     [
      "Eg gloymi teg ongantíð."
     ]
    ],
    [
     "Say in Faroese: That was a masterpiece they often talked about.",
     [
      "Tað var eitt meistaraverk, teir ofta tosaðu um."
     ]
    ],
    [
     "Say in Faroese: I cried all morning.",
     [
      "Eg græt allan morgunin."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What do you usually eat?",
   "lines": [
    [
     "A",
     "Etur tú fisk?",
     "Do you eat fish?"
    ],
    [
     "B",
     "Nei, eg eti næstan ongantíð fisk.",
     "No, I almost never eat fish."
    ],
    [
     "A",
     "Hvat etur tú vanliga?",
     "What do you usually eat?"
    ],
    [
     "B",
     "Eg eti vanliga breyð, og eg drekki mjólk.",
     "I usually eat bread, and I drink milk."
    ],
    [
     "A",
     "Tú sært altíð fegin út!",
     "You always look happy!"
    ],
    [
     "B",
     "Takk! Eg eri sera fegin at síggja teg.",
     "Thanks! I am very glad to see you."
    ]
   ],
   "qs": [
    {
     "q": "How often does B eat fish?",
     "a": [
      "almost never",
      "nearly never"
     ]
    },
    {
     "q": "What does B usually drink?",
     "a": [
      "milk"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your everyday habits: what you usually eat and drink, what you often do, and something you never forget or never do.",
   "sub": "Uses at least three frequency adverbs (altíð, vanliga, ongantíð) in the right place after the verb; no ikki with ongantíð.",
   "use": [
    "vanliga",
    "ongantíð",
    "altíð"
   ],
   "model": [
    "Eg eti næstan ongantíð fisk. Eg drekki vanliga mjólk. Eg fari ofta í kirkju. Eg havi tvær kettur, og tær eru altíð í húsinum. Eg gloymi ongantíð at sløkkja ljósið.",
    "Each adverb follows the verb, and ongantíð needs no ikki."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Eg haldi, at …: giving opinions",
  "goal": "Give opinions, hopes and beliefs and react to what others say.",
  "can": [
   "Give an opinion with Eg haldi, (at) …",
   "Express hope and disbelief with Eg vóni at … and Tí trúgvi eg ikki!",
   "Evaluate with Tað er keðiligt at …"
  ],
  "words": [
   [
    "haldi",
    "I think",
    "v"
   ],
   [
    "vóni",
    "I hope",
    "v"
   ],
   [
    "trúgvi",
    "I believe",
    "v"
   ],
   [
    "trýrt",
    "you believe",
    "v"
   ],
   [
    "ávaring",
    "warning",
    "n"
   ],
   [
    "skemt",
    "joke",
    "n"
   ],
   [
    "keðiligt",
    "a pity, too bad",
    "adj"
   ],
   [
    "meining",
    "sense, meaning",
    "n"
   ],
   [
    "rættvíst",
    "fair",
    "adj"
   ],
   [
    "skilagott",
    "sensible",
    "adj"
   ],
   [
    "tykist",
    "seems",
    "v"
   ],
   [
    "tyktist",
    "seemed",
    "v"
   ],
   [
    "noyddur",
    "obliged, forced",
    "adj"
   ],
   [
    "mann",
    "one, people (impersonal)",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Opinions with haldi, vóni and trúgvi",
   "summary": "Eg haldi, tað er ein ávaring means 'I think it is a warning'.",
   "body": [
    "**Halda** (to think) gives an opinion. The word **at** may be left out after it: **Eg haldi, tað er ein ávaring** (I think it is a warning). With **at**: **Mann heldur, at hann fer at stilla upp til forseta í 2016**, where **mann** means 'one, people' (He is speculated to make a run for president).",
    "**Vóna** (to hope) works the same way: **Eg vóni at hatta er skemt** (I hope that's a joke).",
    "**Trúgva** (to believe) takes the person or thing believed directly: **Hví trýrt tú Tom?** (Why do you believe Tom?). In **Tí trúgvi eg ikki!** (I don't believe it!) the object **tí** comes first, so the verb comes second and the subject follows it.",
    "To evaluate a situation use **tað er** + adjective + **at**: **Tað er keðiligt at tú ert noyddur at fara** (It is a pity that you have to go). **Tykist** (seems) softens a judgement: **Tað tyktist mær ikki at geva meining** (That didn't seem to make sense to me)."
   ],
   "ex": [
    [
     "Eg haldi, tað er ein ávaring.",
     "I think it is a warning."
    ],
    [
     "Eg vóni at hatta er skemt.",
     "I hope that's a joke."
    ],
    [
     "Tí trúgvi eg ikki!",
     "I don't believe it!"
    ],
    [
     "Hví trýrt tú Tom?",
     "Why do you believe Tom?"
    ],
    [
     "Tað er keðiligt at tú ert noyddur at fara.",
     "It is a pity that you have to go."
    ],
    [
     "Mann heldur, at hann fer at stilla upp til forseta í 2016.",
     "He is speculated to make a run for president in 2016."
    ]
   ],
   "drills": [
    [
     "Say in Faroese: I think it is a warning.",
     [
      "Eg haldi, tað er ein ávaring.",
      "Eg haldi, at tað er ein ávaring."
     ]
    ],
    [
     "Say in Faroese: I hope that's a joke.",
     [
      "Eg vóni at hatta er skemt."
     ]
    ],
    [
     "Say in Faroese: I don't believe it!",
     [
      "Tí trúgvi eg ikki!"
     ]
    ],
    [
     "Ask in Faroese: Why do you believe Tom?",
     [
      "Hví trýrt tú Tom?"
     ]
    ],
    [
     "Say in Faroese: It is a pity that you have to go.",
     [
      "Tað er keðiligt at tú ert noyddur at fara."
     ]
    ],
    [
     "Say in Faroese: That didn't seem to make sense to me; it certainly wasn't fair.",
     [
      "Tað tyktist mær ikki at geva meining; tað var í hvussu er ikki rættvíst."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What do you think?",
   "lines": [
    [
     "A",
     "Hvat heldur tú um hetta?",
     "What do you think about this?"
    ],
    [
     "B",
     "Eg haldi, tað er ein ávaring.",
     "I think it is a warning."
    ],
    [
     "A",
     "Eg vóni at hatta er skemt.",
     "I hope that's a joke."
    ],
    [
     "B",
     "Nei. Tað tyktist mær ikki at geva meining; tað var í hvussu er ikki rættvíst.",
     "No. That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "A",
     "Tom sigur, at tað er í ordan.",
     "Tom says that it's all right."
    ],
    [
     "B",
     "Hví trýrt tú Tom?",
     "Why do you believe Tom?"
    ],
    [
     "A",
     "Eg veit ikki. Tað er keðiligt.",
     "I don't know. It's a pity."
    ]
   ],
   "qs": [
    {
     "q": "What does B think it is?",
     "a": [
      "a warning"
     ]
    },
    {
     "q": "What does Tom say?",
     "a": [
      "that it's all right",
      "that it is all right",
      "it's all right"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Varð bygdur, verður brúkt: the passive",
  "goal": "Understand and use passive sentences with verða and vera, and the impersonal mann.",
  "can": [
   "Form the passive with varð / vórðu / verður + participle",
   "Name the agent with av",
   "Use impersonal mann instead of a passive"
  ],
  "words": [
   [
    "dømdur",
    "condemned",
    "adj"
   ],
   [
    "bygdir",
    "built (masculine plural)",
    "adj"
   ],
   [
    "brúkt",
    "used",
    "adj"
   ],
   [
    "góðkent",
    "approved",
    "adj"
   ],
   [
    "grundað",
    "founded",
    "adj"
   ],
   [
    "rannsókn",
    "inquiry, investigation",
    "n"
   ],
   [
    "kikararnar",
    "the telescopes",
    "n"
   ],
   [
    "linsur",
    "lenses",
    "n"
   ],
   [
    "granskað",
    "studied, researched",
    "v"
   ],
   [
    "gjørd",
    "made",
    "adj"
   ],
   [
    "kennir",
    "knows",
    "v"
   ],
   [
    "sett í stovn",
    "established, set up",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The passive with verða and vera",
   "summary": "Verða + a past participle makes the passive: Tom varð dømdur til deyða means 'Tom was condemned to death'.",
   "body": [
    "For a single event in the past, use **varð** (singular) or **vórðu** (plural) + the past participle. The participle agrees with the subject: **Tom varð dømdur til deyða** (masculine singular **dømdur**), **Kortini vórðu teir fyrstu rættiligu kikararnar bygdir í Evropa seint í 16. øld** (masculine plural **bygdir**), **Ein rannsókn varð sett í stovn til at kanna málið**.",
    "For something that happens generally or now, use **verður** + participle: **Men spanskt verður eisini brúkt nógv í almennari ferðslu og øðrum støðum** (Spanish is also widely used in public transport).",
    "To say who did it, add **av**: **Framsetta broytingaruppskotið varð longu góðkent av báðum tingum í 2011** (neuter **góðkent**, agreeing with broytingaruppskotið). **Vera** + participle describes a state: **Tey flestu sjónvørpini eru gjørd fyri at gera almenninginum til vildar**.",
    "Instead of a passive Faroese often uses the impersonal **mann** (one, people): **Mann kennir bara hennara tilveru av, hvussu hon ávirkar víðkanina av alheiminum** (Its existence is known only because of its effects)."
   ],
   "ex": [
    [
     "Tom varð dømdur til deyða.",
     "Tom was condemned to death."
    ],
    [
     "Kortini vórðu teir fyrstu rættiligu kikararnar bygdir í Evropa seint í 16. øld.",
     "However, the first true telescopes were made in Europe in the late 16th century."
    ],
    [
     "Men spanskt verður eisini brúkt nógv í almennari ferðslu og øðrum støðum.",
     "Yet, Spanish is also widely used in public transport and other facilities."
    ],
    [
     "Framsetta broytingaruppskotið varð longu góðkent av báðum tingum í 2011.",
     "The proposed amendment already passed both houses in 2011."
    ],
    [
     "Ein rannsókn varð sett í stovn til at kanna málið.",
     "An inquiry was established to investigate."
    ],
    [
     "Mann kennir bara hennara tilveru av, hvussu hon ávirkar víðkanina av alheiminum.",
     "Its existence is known only because of its effects on the expansion of the universe."
    ]
   ],
   "drills": [
    [
     "Say in Faroese: Tom was condemned to death.",
     [
      "Tom varð dømdur til deyða."
     ]
    ],
    [
     "Say in Faroese: An inquiry was established to investigate.",
     [
      "Ein rannsókn varð sett í stovn til at kanna málið."
     ]
    ],
    [
     "Say in Faroese: The proposed amendment already passed both houses in 2011.",
     [
      "Framsetta broytingaruppskotið varð longu góðkent av báðum tingum í 2011."
     ]
    ],
    [
     "Say in Faroese: Yet, Spanish is also widely used in public transport and other facilities.",
     [
      "Men spanskt verður eisini brúkt nógv í almennari ferðslu og øðrum støðum."
     ]
    ],
    [
     "Say in Faroese: Most televisions are made in a way to please the general public.",
     [
      "Tey flestu sjónvørpini eru gjørd fyri at gera almenninginum til vildar."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the observatory museum",
   "lines": [
    [
     "A",
     "Nær vórðu teir fyrstu kikararnar bygdir?",
     "When were the first telescopes built?"
    ],
    [
     "B",
     "Teir fyrstu rættiligu kikararnar vórðu bygdir í Evropa seint í 16. øld.",
     "The first true telescopes were built in Europe in the late 16th century."
    ],
    [
     "A",
     "Og linsur?",
     "And lenses?"
    ],
    [
     "B",
     "Menniskjan hevur framleitt og brúkt linsur at størka við í fleiri túsund ár.",
     "Humans have been making and using lenses for magnification for thousands and thousands of years."
    ],
    [
     "A",
     "Hvør hevur granskað tíð?",
     "Who has studied time?"
    ],
    [
     "B",
     "Átrúnaðarligir, heimspekiligir og vísindaligir lærdir hava granskað tíð í fleiri túsund ár.",
     "Time has been studied by religious, philosophical, and scientific scholars for thousands of years."
    ],
    [
     "A",
     "Tíðin rennur sum streymur í á.",
     "Time runs like the river current."
    ]
   ],
   "qs": [
    {
     "q": "Where were the first true telescopes built?",
     "a": [
      "in Europe",
      "Europe"
     ]
    },
    {
     "q": "When were they built?",
     "a": [
      "in the late 16th century",
      "late 16th century",
      "the late 1500s"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph for a museum leaflet about the history of an instrument or a building, saying when it was made, what it is used for and what is known about it.",
   "sub": "Uses at least two passive forms (vórðu bygdir, verður brúkt) and one state with vera + participle; keeps a neutral, factual tone.",
   "use": [
    "bygdir",
    "brúkt",
    "linsur"
   ],
   "model": [
    "Menniskjan hevur framleitt og brúkt linsur at størka við í fleiri túsund ár. Teir fyrstu rættiligu kikararnar vórðu bygdir í Evropa seint í 16. øld. Stjørnukanningarstøðir frá undan nýtíðini eru vanliga avoldaðar í dag og standa eftir sum søvn ella útbúgvingarstøð.",
    "The model moves from active (hevur brúkt) to passive (vórðu bygdir) to a state (eru avoldaðar) on one topic."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Tískil, av tí at: cause and effect",
  "goal": "Link causes and effects across sentences in factual and advisory texts.",
  "can": [
   "Draw a consequence with tískil and so",
   "Give a cause with av tí at and tí at",
   "Name causes and effects with orsøkin and kemur av"
  ],
  "words": [
   [
    "tískil",
    "therefore, thus",
    "adv"
   ],
   [
    "av tí at",
    "because",
    "conj"
   ],
   [
    "tí at",
    "because",
    "conj"
   ],
   [
    "orsøkin",
    "the cause",
    "n"
   ],
   [
    "avleiðingin",
    "the effect",
    "n"
   ],
   [
    "óhapp",
    "accidents",
    "n"
   ],
   [
    "hálir",
    "slippery",
    "adj"
   ],
   [
    "vandar",
    "dangers",
    "n"
   ],
   [
    "ávirka",
    "affect",
    "v"
   ],
   [
    "kemur av",
    "comes from, is caused by",
    "phrase"
   ],
   [
    "harðveðri",
    "severe weather",
    "n"
   ],
   [
    "mynstrið",
    "the pattern, the tread",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: tískil, av tí at and orsøkin",
   "summary": "Tískil draws a consequence: Tískil var blýanturin ein kærkomin hentleiki hjá nógvum, tá ið hann kom fram means 'Thus, the pencil was a good friend to many people when it came out'.",
   "body": [
    "**Tískil** (therefore, thus) opens a sentence that follows from the previous one, and the verb comes next: **Tískil var blýanturin ein kærkomin hentleiki hjá nógvum, tá ið hann kom fram**.",
    "**So** joins a cause and its result inside one sentence: **Eingir stórir skógar vóru í Kána’anslandinum, so viður var ovurhonds dýrur** (There were no large forests, so wood was extremely expensive).",
    "**Tí at** and **av tí at** introduce the cause after the main statement: **Men, hetta er einki at stúra fyri, tí at ferðafólk verða ofta flutt runt fyri at fylla bilarnar**. A cause can also be a phrase with **við**: **Stálnálin flýtur oman á vatninum við yvirflataspenningi** (because of surface tension).",
    "In formal writing the cause is often named as a noun: **orsøkin** (the cause) in **Vanligasta orsøkin fyri óhapp um veturin eru hálir vegir, gongubreytir og serliga trappur**, or with **kemur av, at …** (comes from the fact that): **Yvirflataspenningurin kemur av, at vatnmýlini á yvirflatanum av vatninum eru sterkt bundin at hvørjum øðrum**."
   ],
   "ex": [
    [
     "Tískil var blýanturin ein kærkomin hentleiki hjá nógvum, tá ið hann kom fram.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Eingir stórir skógar vóru í Kána’anslandinum, so viður var ovurhonds dýrur.",
     "There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "Men, hetta er einki at stúra fyri, tí at ferðafólk verða ofta flutt runt fyri at fylla bilarnar.",
     "However, this shouldn't really be of concern, because often tourists are shuffled around to fill the cars."
    ],
    [
     "Vanligasta orsøkin fyri óhapp um veturin eru hálir vegir, gongubreytir og serliga trappur.",
     "The most common cause for accidents in winter is slippery roads, pavements (sidewalks) and especially steps."
    ],
    [
     "Stálnálin flýtur oman á vatninum við yvirflataspenningi.",
     "The steel needle floats on top of the water because of surface tension."
    ]
   ],
   "drills": [
    [
     "Say in Faroese: Thus, the pencil was a good friend to many people when it came out.",
     [
      "Tískil var blýanturin ein kærkomin hentleiki hjá nógvum, tá ið hann kom fram."
     ]
    ],
    [
     "Say in Faroese: There were no large forests in the land of Canaan, so wood was extremely expensive.",
     [
      "Eingir stórir skógar vóru í Kána’anslandinum, so viður var ovurhonds dýrur."
     ]
    ],
    [
     "Say in Faroese: The most common cause for accidents in winter is slippery roads, pavements and especially steps.",
     [
      "Vanligasta orsøkin fyri óhapp um veturin eru hálir vegir, gongubreytir og serliga trappur."
     ]
    ],
    [
     "Say in Faroese: The steel needle floats on top of the water because of surface tension.",
     [
      "Stálnálin flýtur oman á vatninum við yvirflataspenningi."
     ]
    ],
    [
     "Say in Faroese: That's why I was absent from school yesterday.",
     [
      "Tað er hví eg ikki var í skúla í gjár."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Driving in winter",
   "lines": [
    [
     "A",
     "Hví eru so nógv óhapp um veturin?",
     "Why are there so many accidents in winter?"
    ],
    [
     "B",
     "Vanligasta orsøkin fyri óhapp um veturin eru hálir vegir, gongubreytir og serliga trappur.",
     "The most common cause for accidents in winter is slippery roads, pavements and especially steps."
    ],
    [
     "A",
     "Kann eg koyra sum vanligt?",
     "Can I drive as usual?"
    ],
    [
     "B",
     "Nei. Á hálum og kavaklæddum breytum er gníggingarmótstøðan lág, og tú kanst ikki koyra, sum um tú vart á berum asfalti.",
     "No. On icy and snowy roadways, friction is low and you cannot drive as if you were on bare asphalt."
    ],
    [
     "A",
     "Hvat eigi eg at gera?",
     "What should I do?"
    ],
    [
     "B",
     "Ferðafólk verða staðiliga mæld til, at vera vitandi um vandar fyri harðveðri í teirra økjum, tí at teir kunnu ávirka ferðaætlanir.",
     "Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans."
    ]
   ],
   "qs": [
    {
     "q": "What is the most common cause of winter accidents?",
     "a": [
      "slippery roads",
      "slippery roads, pavements and steps",
      "icy roads"
     ]
    },
    {
     "q": "Why should travellers know about severe weather?",
     "a": [
      "it may affect travel plans",
      "because it can affect their travel plans",
      "it can affect travel plans"
     ]
    }
   ]
  },
  "text": {
   "title": "Vetur á vegunum",
   "kind": "Article",
   "paras": [
    [
     "Á hálum og kavaklæddum breytum er gníggingarmótstøðan lág, og tú kanst ikki koyra, sum um tú vart á berum asfalti. Undir kavaódnir kann nóg mikið av kava koma upp á heilt stutta tíð, til at tú ert fastur.",
     "On icy and snowy roadways, friction is low and you cannot drive as if you were on bare asphalt. During blizzards, enough snow to get you stuck can fall in very little time."
    ],
    [
     "Mynstrið eigur at vera nóg djúpt, 5 mm (1/5 tummar) ella meira, og tilfarið nóg bleytt til kuldastig. Øvut størri bilum, so ert tú helst longu kunnugur við tín bil og kennir avmarkingarnar.",
     "The tread pattern should be deep enough, 5 mm (1/5 inch) or more, and the material soft enough in cold temperatures. Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "Ferðafólk verða staðiliga mæld til, at vera vitandi um vandar fyri harðveðri í teirra økjum, tí at teir kunnu ávirka ferðaætlanir. Tak kortini ímóti ráðum frá myndugleikum, akta øll skelti og lurta eftir trygdarávaringum.",
     "Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans. Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ]
   ],
   "qs": [
    {
     "q": "Why can't you drive as you would on bare asphalt?",
     "a": [
      "friction is low",
      "because friction is low",
      "the friction is low"
     ]
    },
    {
     "q": "How deep should the tyre tread be?",
     "a": [
      "5 mm or more",
      "at least 5 mm",
      "5 mm"
     ]
    },
    {
     "q": "Whose advice should you take?",
     "a": [
      "the authorities'",
      "authorities",
      "the authorities"
     ]
    }
   ]
  }
 }
]);
