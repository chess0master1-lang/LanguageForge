import { advBlock } from './_adv.js';

// Swahili B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SW_2 = advBlock('sw', 51, [
 {
  "level": "A1",
  "title": "Nahitaji, ninapenda, nina: needs, loves and having",
  "goal": "Say what you need, want, love and have with nahitaji, ninataka, napenda and nina.",
  "can": [
   "Say Nahitaji hii for a need",
   "Say Ninataka mkate and Ninapenda bacon!",
   "Say Nina paka and Nina mbwa for what you have"
  ],
  "words": [
   [
    "nahitaji",
    "I need",
    "v"
   ],
   [
    "ninataka",
    "I want",
    "v"
   ],
   [
    "ninapenda",
    "I love, I like",
    "v"
   ],
   [
    "napenda",
    "I like",
    "v"
   ],
   [
    "nina",
    "I have",
    "v"
   ],
   [
    "mkate",
    "bread",
    "n"
   ],
   [
    "mchezo",
    "game",
    "n"
   ],
   [
    "hii",
    "this",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Needs, loves and having",
   "summary": "Put the verb first and the thing after it: Nahitaji hii means I need this.",
   "body": [
    "In Swahili the subject I is inside the verb. **Nahitaji hii** (I need this) has no separate word for I; the thing needed follows the verb. In the same way **Ninataka mkate** (I want bread) is a whole sentence.",
    "To say you love or like something use **napenda** or **ninapenda**: **Ninapenda bacon!** (I love bacon!) and **Napenda mchezo wa chess** (I like chess). With a verb after it the meaning is to like doing something: **Napenda kula** (I like to eat).",
    "To say what you have use **nina** and the thing: **Nina paka** (I have a cat) and **Nina mbwa** (I have a dog)."
   ],
   "ex": [
    [
     "Nahitaji hii.",
     "I need this."
    ],
    [
     "Ninataka mkate.",
     "I want bread."
    ],
    [
     "Ninapenda bacon!",
     "I love bacon!"
    ],
    [
     "Napenda mchezo wa chess.",
     "I like chess."
    ],
    [
     "Nina paka.",
     "I have a cat."
    ],
    [
     "Nina mbwa.",
     "I have a dog."
    ]
   ],
   "drills": [
    [
     "Say in Swahili: I need this.",
     [
      "Nahitaji hii."
     ]
    ],
    [
     "Say in Swahili: I want bread.",
     [
      "Ninataka mkate."
     ]
    ],
    [
     "Say in Swahili: I love bacon!",
     [
      "Ninapenda bacon!"
     ]
    ],
    [
     "Say in Swahili: I like chess.",
     [
      "Napenda mchezo wa chess."
     ]
    ],
    [
     "Say in Swahili: I have a cat.",
     [
      "Nina paka."
     ]
    ],
    [
     "Say in Swahili: I have a dog.",
     [
      "Nina mbwa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Una nini?",
   "lines": [
    [
     "A",
     "Ninataka mkate.",
     "I want bread."
    ],
    [
     "B",
     "Nahitaji hii.",
     "I need this."
    ],
    [
     "A",
     "Nina paka.",
     "I have a cat."
    ],
    [
     "B",
     "Nina mbwa.",
     "I have a dog."
    ],
    [
     "A",
     "Napenda kula.",
     "I like to eat."
    ],
    [
     "B",
     "Ninapenda bacon!",
     "I love bacon!"
    ]
   ],
   "qs": [
    {
     "q": "What does A want?",
     "a": [
      "bread"
     ]
    },
    {
     "q": "What pet does B have?",
     "a": [
      "a dog"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about what you need, want, love and have. Use nahitaji, ninataka, ninapenda and nina.",
   "sub": "A good answer uses each verb once with a clear object.",
   "use": [
    "nahitaji",
    "ninapenda",
    "nina"
   ],
   "model": [
    "Nahitaji maji. Ninataka mkate. Ninapenda samaki. Napenda mchezo wa chess. Nina paka. Nina mbwa mdogo.",
    "Each sentence is a verb with the subject inside it and one object."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Kuliko: comparing with than",
  "goal": "Compare two things or people with kuliko and say more with zaidi.",
  "can": [
   "Say Napenda samaki kuliko nyama",
   "Say Yeye ni maarufu kuliko mimi",
   "Say Tunahitaji wakati zaidi for more of something"
  ],
  "words": [
   [
    "kuliko",
    "than",
    "conj"
   ],
   [
    "zaidi",
    "more",
    "adv"
   ],
   [
    "bora",
    "better",
    "adj"
   ],
   [
    "maarufu",
    "famous",
    "adj"
   ],
   [
    "mwerevu",
    "clever",
    "adj"
   ],
   [
    "samaki",
    "fish",
    "n"
   ],
   [
    "nyama",
    "meat",
    "n"
   ],
   [
    "filamu",
    "film",
    "n"
   ],
   [
    "wakati",
    "time",
    "n"
   ],
   [
    "niondoke",
    "that I go",
    "v"
   ],
   [
    "mimi",
    "I, me",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Comparing with kuliko",
   "summary": "Put kuliko between the two things compared: Napenda samaki kuliko nyama means I like fish more than meat.",
   "body": [
    "Swahili has no ending like -er. The adjective stays the same and **kuliko** introduces the thing compared: **Ni bora kuliko filamu** (It's better than the movie) and **Yeye ni maarufu kuliko mimi** (She's more popular than me).",
    "It works with verbs too: **Napenda samaki kuliko nyama** (I like fish more than meat). One attested sentence has a form of kuliko joined to the pronoun: **Wewe ni mwerevu kuniliko** (You're much smarter than I am).",
    "For more of something use **zaidi** after the noun: **Tunahitaji wakati zaidi** (We need some more time). A related fixed phrase is **Ni bora nami niondoke** (I'd better go, too)."
   ],
   "ex": [
    [
     "Yeye ni maarufu kuliko mimi.",
     "She's more popular than me."
    ],
    [
     "Ni bora kuliko filamu.",
     "It's better than the movie."
    ],
    [
     "Napenda samaki kuliko nyama.",
     "I like fish more than meat."
    ],
    [
     "Wewe ni mwerevu kuniliko.",
     "You're much smarter than I am."
    ],
    [
     "Tunahitaji wakati zaidi.",
     "We need some more time."
    ],
    [
     "Ni bora nami niondoke.",
     "I'd better go, too."
    ]
   ],
   "drills": [
    [
     "Say in Swahili: She's more popular than me.",
     [
      "Yeye ni maarufu kuliko mimi."
     ]
    ],
    [
     "Say in Swahili: It's better than the movie.",
     [
      "Ni bora kuliko filamu."
     ]
    ],
    [
     "Say in Swahili: I like fish more than meat.",
     [
      "Napenda samaki kuliko nyama."
     ]
    ],
    [
     "Say in Swahili: You're much smarter than I am.",
     [
      "Wewe ni mwerevu kuniliko."
     ]
    ],
    [
     "Say in Swahili: We need some more time.",
     [
      "Tunahitaji wakati zaidi."
     ]
    ],
    [
     "Say in Swahili: I'd better go, too.",
     [
      "Ni bora nami niondoke."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Samaki au nyama?",
   "lines": [
    [
     "A",
     "Napenda samaki kuliko nyama.",
     "I like fish more than meat."
    ],
    [
     "B",
     "Tunahitaji wakati zaidi.",
     "We need some more time."
    ],
    [
     "A",
     "Ni bora kuliko filamu.",
     "It's better than the movie."
    ],
    [
     "B",
     "Yeye ni maarufu kuliko mimi.",
     "She's more popular than me."
    ],
    [
     "A",
     "Ni bora nami niondoke.",
     "I'd better go, too."
    ],
    [
     "B",
     "Wewe ni mwerevu kuniliko.",
     "You're much smarter than I am."
    ]
   ],
   "qs": [
    {
     "q": "What does A like more than meat?",
     "a": [
      "fish"
     ]
    },
    {
     "q": "What does A say they had better do?",
     "a": [
      "go"
     ]
    }
   ]
  },
  "text": {
   "title": "Nyumbani kwetu",
   "kind": "Story",
   "paras": [
    [
     "Nina paka. Nina mbwa. Napenda kula.",
     "I have a cat. I have a dog. I like to eat."
    ],
    [
     "Napenda samaki kuliko nyama. Tunahitaji wakati zaidi.",
     "I like fish more than meat. We need some more time."
    ],
    [
     "Yeye ni maarufu kuliko mimi. Ni bora nami niondoke.",
     "She's more popular than me. I'd better go, too."
    ]
   ],
   "qs": [
    {
     "q": "Which does the writer like more, fish or meat?",
     "a": [
      "fish"
     ]
    },
    {
     "q": "Who is more popular?",
     "a": [
      "she",
      "the other person"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note of six to eight sentences comparing two foods, two people and two things you need. Use kuliko in at least three sentences and zaidi once. Short sentences are fine.",
   "sub": "A good answer uses kuliko between the two things compared and zaidi after a noun.",
   "use": [
    "kuliko",
    "zaidi",
    "bora"
   ],
   "model": [
    "Napenda samaki kuliko nyama. Chai ni tamu kuliko kahawa. Dada yangu ni mrefu kuliko mimi. Kwangu, kitabu hiki ni bora kuliko filamu. Tunahitaji pesa na wakati. Wakati ni muhimu kuliko pesa. Tunahitaji wakati zaidi. Sasa ni bora niondoke.",
    "The model uses kuliko five times, between the two things compared, and zaidi once, after a noun."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite requests and titles: bwana, mama, tafadhali, samahani",
  "goal": "Ask politely and address people respectfully with samahani, tafadhali and the titles bwana, mama and mheshimiwa.",
  "can": [
   "Open a request with Samahani and add tafadhali",
   "Ask Naweza kupata … tafadhali? as a polite question",
   "Address people with Bwana, Mama or Mheshimiwa"
  ],
  "words": [
   [
    "samahani",
    "excuse me, sorry",
    "phrase"
   ],
   [
    "tafadhali",
    "please",
    "adv"
   ],
   [
    "bwana",
    "sir, Mr",
    "n"
   ],
   [
    "mheshimiwa",
    "Sir (title)",
    "n"
   ],
   [
    "naweza",
    "I can, may I",
    "v"
   ],
   [
    "unaweza",
    "can you",
    "v"
   ],
   [
    "sanduku",
    "box",
    "n"
   ],
   [
    "jitambulishe",
    "introduce yourself",
    "v"
   ],
   [
    "kipimo",
    "measurement, size",
    "n"
   ],
   [
    "sahihi",
    "autograph, signature",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite requests and titles",
   "summary": "Open with samahani or tafadhali, ask with a question and name the person with a title: Naweza kupata bili, tafadhali? means Could I have the bill, please?",
   "body": [
    "To ask a favour politely the attested sentences use a question with a form of the verb for can: **Samahani, unaweza kuniinulia sanduku tafadhali?** (Excuse me but, would you kindly lift that box for me?) and **Naweza kupata bili, tafadhali?** (Could I have the bill, please?). Tafadhali can stand at the end after the request; it also opens a sentence, as in **Tafadhali jitambulishe, bwana** (Please introduce yourself, sir).",
    "The title shows respect and comes at the end of a request or before the name. **Bwana** is sir or Mr: **Tafadhali jitambulishe, bwana** and **Bwana Smith yupo karibu** (Mr Smith is within shouting distance). **Mama** is madam: **Naweza chukua kipimo chako, Mama?** (May I take your size, madam?). **Mheshimiwa** is an honorific: **Niambie juu yako mwenyewe, tafadhali, Mheshimiwa Anthony.**",
    "The endings -ko and -ako (yako, wako, chako) point to the person you are addressing: **Bwana, mimi ni shabiki wako mkubwa. Je! Ninaweza kupata sahihi yako?** (Sir, I'm a great fan of yours. Could I have your autograph?)."
   ],
   "ex": [
    [
     "Samahani, unaweza kuniinulia sanduku tafadhali?",
     "Excuse me but, would you kindly lift that box for me?"
    ],
    [
     "Naweza kupata bili, tafadhali?",
     "Could I have the bill, please?"
    ],
    [
     "Tafadhali jitambulishe, bwana. Unafanya kazi gani?",
     "Please introduce yourself, sir. What's your profession?"
    ],
    [
     "Naweza chukua kipimo chako, Mama?",
     "May I take your size, madam?"
    ],
    [
     "Niambie juu yako mwenyewe, tafadhali, Mheshimiwa Anthony.",
     "Tell me about yourself, please, Sir Anthony."
    ],
    [
     "Bwana, mimi ni shabiki wako mkubwa. Je! Ninaweza kupata sahihi yako?",
     "Sir, I'm a great fan of yours. Could I have your autograph?"
    ]
   ],
   "drills": [
    [
     "Say in Swahili to a stranger: Excuse me but, would you kindly lift that box for me?",
     [
      "Samahani, unaweza kuniinulia sanduku tafadhali?"
     ]
    ],
    [
     "Say in Swahili to a waiter: Could I have the bill, please?",
     [
      "Naweza kupata bili, tafadhali?"
     ]
    ],
    [
     "Say in Swahili to a man: Please introduce yourself, sir. What's your profession?",
     [
      "Tafadhali jitambulishe, bwana. Unafanya kazi gani?"
     ]
    ],
    [
     "Say in Swahili to a woman customer: May I take your size, madam?",
     [
      "Naweza chukua kipimo chako, Mama?"
     ]
    ],
    [
     "Say in Swahili to Sir Anthony: Tell me about yourself, please.",
     [
      "Niambie juu yako mwenyewe, tafadhali, Mheshimiwa Anthony."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Dukani",
   "lines": [
    [
     "A",
     "Samahani, unaweza kuniinulia sanduku tafadhali?",
     "Excuse me but, would you kindly lift that box for me?"
    ],
    [
     "B",
     "Naweza chukua kipimo chako, Mama?",
     "May I take your size, madam?"
    ],
    [
     "A",
     "Tafadhali jitambulishe, bwana.",
     "Please introduce yourself, sir."
    ],
    [
     "B",
     "Bwana Smith yupo karibu.",
     "Mr Smith is within shouting distance."
    ],
    [
     "A",
     "Naweza kupata bili, tafadhali?",
     "Could I have the bill, please?"
    ],
    [
     "B",
     "Samahani, ndiyo.",
     "Sorry, yes."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B to lift?",
     "a": [
      "a box"
     ]
    },
    {
     "q": "What does A ask for at the end?",
     "a": [
      "the bill"
     ]
    }
   ]
  },
  "text": {
   "title": "Heshima dukani",
   "kind": "Story",
   "paras": [
    [
     "Samahani, unaweza kuniinulia sanduku tafadhali? Naweza kupata bili, tafadhali?",
     "Excuse me but, would you kindly lift that box for me? Could I have the bill, please?"
    ],
    [
     "Naweza chukua kipimo chako, Mama? Tafadhali jitambulishe, bwana.",
     "May I take your size, madam? Please introduce yourself, sir."
    ]
   ],
   "qs": [
    {
     "q": "Which title is used for a woman?",
     "a": [
      "Mama"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write what you say, in short polite sentences, during a visit to a shop: ask a stranger for help, ask for the bill and address a man and a woman with a title. Use samahani, tafadhali and a title. Write about 80 words.",
   "sub": "A good answer opens with samahani or tafadhali, asks with naweza or unaweza and ends with a title.",
   "use": [
    "samahani",
    "tafadhali",
    "bwana"
   ],
   "model": [
    "Samahani, bwana, unaweza kunisaidia? Sanduku hili ni zito sana. Unaweza kuniinulia, tafadhali? Asante sana, bwana. Samahani, mama, ninatafuta shati jeupe kwa ajili ya kaka yangu. Naweza kuona lile, tafadhali? Ni zuri, lakini ni dogo kidogo. Tafadhali nionyeshe shati kubwa zaidi, mama. Hili ni bei gani? Sawa, nitalichukua. Unaweza kuliweka kwenye mfuko, tafadhali? Naweza kupata bili, tafadhali? Samahani, mama, naweza kulipa kwa simu? Asante kwa msaada wako. Samahani, bwana, mlango wa kutokea uko wapi? Asante, bwana. Kwaheri, mama, na siku njema!",
    "The model opens with samahani or tafadhali, asks with naweza or unaweza, and addresses the man as bwana and the woman as mama."
   ]
  },
  "situations": [
   {
    "prompt": "You are in a street and need a stranger to lift a heavy box for you. Ask politely.",
    "criteria": [
     "Opens with Samahani",
     "Asks with unaweza as a question",
     "Adds tafadhali"
    ],
    "model": [
     "Samahani, unaweza kuniinulia sanduku tafadhali?",
     "Excuse me but, would you kindly lift that box for me?"
    ],
    "evidence": [
     "Samahani, unaweza kuniinulia sanduku tafadhali?",
     "Excuse me but, would you kindly lift that box for me?"
    ]
   },
   {
    "prompt": "You meet a famous man and want his autograph. Address him respectfully and ask for it.",
    "criteria": [
     "Addresses him as Bwana",
     "Asks with Je! Ninaweza as a question"
    ],
    "model": [
     "Bwana, mimi ni shabiki wako mkubwa. Je! Ninaweza kupata sahihi yako?",
     "Sir, I'm a great fan of yours. Could I have your autograph?"
    ],
    "evidence": [
     "Bwana, mimi ni shabiki wako mkubwa. Je! Ninaweza kupata sahihi yako?",
     "Sir, I'm a great fan of yours. Could I have your autograph?"
    ]
   },
   {
    "prompt": "You finish a meal in a restaurant and ask the waiter for the bill politely.",
    "criteria": [
     "Asks with Naweza as a question",
     "Ends with tafadhali"
    ],
    "model": [
     "Naweza kupata bili, tafadhali?",
     "Could I have the bill, please?"
    ],
    "evidence": [
     "Naweza kupata bili, tafadhali?",
     "Could I have the bill, please?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal requests and apologies: ningependa, naomba radhi, samahani kwa",
  "goal": "Express wishes and apologies in a formal register with ningependa, naomba radhi and samahani kwa.",
  "can": [
   "Say Ningependa kukupa ushauri for I would like to",
   "Apologise with Naomba radhi and Samahani kwa kukufanya usubiri",
   "Open a formal request with Tafadhali pokea …"
  ],
  "words": [
   [
    "ningependa",
    "I would like",
    "v"
   ],
   [
    "naomba",
    "I ask",
    "v"
   ],
   [
    "radhi",
    "pardon",
    "n"
   ],
   [
    "usubiri",
    "that you wait",
    "v"
   ],
   [
    "pongezi",
    "congratulations",
    "n"
   ],
   [
    "mafanikio",
    "success",
    "n"
   ],
   [
    "ushauri",
    "advice",
    "n"
   ],
   [
    "kukujulisha",
    "to introduce you",
    "v"
   ],
   [
    "rafiki",
    "friend",
    "n"
   ],
   [
    "pokea",
    "accept (command)",
    "v"
   ],
   [
    "tazama",
    "watch",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal requests and apologies",
   "summary": "Use ningependa for a polite wish and naomba radhi or samahani kwa for an apology: Ningependa kukupa ushauri means I would like to give you a piece of advice.",
   "body": [
    "The attested sentences gloss **ningependa** as I would like. It is followed by the infinitive: **Ningependa kukujulisha kwa rafiki yangu Luis** (I'd like to introduce my good friend Luis) and **Ningependa kukupa ushauri** (I would like to give you a piece of advice). Compare the plain **Ninataka mkate** (I want bread) from the first unit, which names the want without a softened form.",
    "To apologise the attested sentences use **Naomba radhi** (I beg your pardon) and **Samahani kwa** + infinitive: **Samahani kwa kukufanya usubiri** (We're sorry that we've kept you waiting). The shorter Samahani opens a request, as you saw in the previous unit.",
    "In formal writing a courteous command opens with tafadhali: **Tafadhali pokea pongezi zangu kwa mafanikio yako leo** (Please accept my sincere congratulations on your success today). The same word softens a request addressed to someone you respect."
   ],
   "ex": [
    [
     "Ningependa kukujulisha kwa rafiki yangu Luis.",
     "I'd like to introduce my good friend Luis."
    ],
    [
     "Ningependa kukupa ushauri.",
     "I would like to give you a piece of advice."
    ],
    [
     "Ningependa kutazama filamu ya sita ya Harry Potter.",
     "I'd like to see the sixth film of Harry Potter."
    ],
    [
     "Naomba radhi. Nikufikiria hiki kilikuwa kiti chako.",
     "I beg your pardon. I didn't think this was your seat."
    ],
    [
     "Samahani kwa kukufanya usubiri.",
     "We're sorry that we've kept you waiting."
    ],
    [
     "Tafadhali pokea pongezi zangu kwa mafanikio yako leo.",
     "Please accept my sincere congratulations on your success today."
    ]
   ],
   "drills": [
    [
     "Say in Swahili: I'd like to introduce my good friend Luis.",
     [
      "Ningependa kukujulisha kwa rafiki yangu Luis."
     ]
    ],
    [
     "Say in Swahili: I would like to give you a piece of advice.",
     [
      "Ningependa kukupa ushauri."
     ]
    ],
    [
     "Say in Swahili: I'd like to see the sixth film of Harry Potter.",
     [
      "Ningependa kutazama filamu ya sita ya Harry Potter."
     ]
    ],
    [
     "Say in Swahili: We're sorry that we've kept you waiting.",
     [
      "Samahani kwa kukufanya usubiri."
     ]
    ],
    [
     "Say in Swahili in a formal letter: Please accept my sincere congratulations on your success today.",
     [
      "Tafadhali pokea pongezi zangu kwa mafanikio yako leo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mkutano rasmi",
   "lines": [
    [
     "A",
     "Ningependa kukujulisha kwa rafiki yangu Luis.",
     "I'd like to introduce my good friend Luis."
    ],
    [
     "B",
     "Samahani kwa kukufanya usubiri.",
     "We're sorry that we've kept you waiting."
    ],
    [
     "A",
     "Ningependa kukupa ushauri.",
     "I would like to give you a piece of advice."
    ],
    [
     "B",
     "Tafadhali pokea pongezi zangu kwa mafanikio yako leo.",
     "Please accept my sincere congratulations on your success today."
    ],
    [
     "A",
     "Asante, bwana.",
     "Thank you, sir."
    ],
    [
     "B",
     "Naomba radhi.",
     "I beg your pardon."
    ]
   ],
   "qs": [
    {
     "q": "Whom does A want to introduce?",
     "a": [
      "Luis",
      "a friend"
     ]
    },
    {
     "q": "What does B congratulate A on?",
     "a": [
      "success"
     ]
    }
   ]
  },
  "text": {
   "title": "Barua ya heshima",
   "kind": "Letter",
   "paras": [
    [
     "Ningependa kukupa ushauri. Samahani kwa kukufanya usubiri.",
     "I would like to give you a piece of advice. We're sorry that we've kept you waiting."
    ],
    [
     "Tafadhali pokea pongezi zangu kwa mafanikio yako leo. Ningependa kukujulisha kwa rafiki yangu Luis.",
     "Please accept my sincere congratulations on your success today. I'd like to introduce my good friend Luis."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer congratulate?",
     "a": [
      "the reader's success"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal message to a guest you respect. Introduce a friend, apologise for a delay and congratulate them. Use ningependa, samahani kwa and tafadhali. About 80 words if you can.",
   "sub": "A good answer uses ningependa + infinitive, samahani kwa + infinitive and a courteous command with tafadhali.",
   "use": [
    "ningependa",
    "pongezi",
    "usubiri"
   ],
   "model": [
    "Mheshimiwa mgeni wetu, habari za jioni. Samahani kwa kukufanya usubiri; gari letu lilichelewa kwa sababu ya mvua kubwa. Naomba radhi pia kwa sababu sikukupigia simu mapema. Ningependa kumtambulisha kwako rafiki yangu Luis, ambaye atakuwa mwenyeji wako leo. Yeye ni mwalimu na anaujua mji huu vizuri. Tafadhali pokea pongezi zangu kwa mafanikio yako leo; hotuba yako ya asubuhi ilitufundisha mengi. Luis amesoma kitabu chako na angependa kuuliza maswali machache, kama una nafasi. Baada ya chakula, ningependa kukuonyesha maktaba yetu. Tafadhali tuambie kama unahitaji chochote. Kwa heshima, Amina.",
    "The model uses ningependa + infinitive to introduce and offer, samahani kwa and naomba radhi to apologise, and tafadhali before each courteous command."
   ]
  },
  "situations": [
   {
    "prompt": "At a formal event you want to present your friend Luis to a guest of honour. Say it politely.",
    "criteria": [
     "Uses ningependa with an infinitive",
     "Uses kukujulisha kwa to introduce"
    ],
    "model": [
     "Ningependa kukujulisha kwa rafiki yangu Luis.",
     "I'd like to introduce my good friend Luis."
    ],
    "evidence": [
     "Ningependa kukujulisha kwa rafiki yangu Luis.",
     "I'd like to introduce my good friend Luis."
    ]
   },
   {
    "prompt": "You have kept a client waiting at the office. Apologise formally.",
    "criteria": [
     "Uses Samahani kwa",
     "Follows with an infinitive: kukufanya usubiri"
    ],
    "model": [
     "Samahani kwa kukufanya usubiri.",
     "We're sorry that we've kept you waiting."
    ],
    "evidence": [
     "Samahani kwa kukufanya usubiri.",
     "We're sorry that we've kept you waiting."
    ]
   },
   {
    "prompt": "You are writing a formal note to a senior colleague whose success you want to praise. Write the opening sentence.",
    "criteria": [
     "Opens with Tafadhali and a command",
     "Uses pongezi zangu"
    ],
    "model": [
     "Tafadhali pokea pongezi zangu kwa mafanikio yako leo.",
     "Please accept my sincere congratulations on your success today."
    ],
    "evidence": [
     "Tafadhali pokea pongezi zangu kwa mafanikio yako leo.",
     "Please accept my sincere congratulations on your success today."
    ]
   }
  ]
 }
]);
