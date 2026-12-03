import { advBlock } from './_adv.js';

// Estonian B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ET_2 = advBlock('et', 36, [
 {
  "level": "A1",
  "title": "Describing people: Mees on tugev",
  "goal": "Describe a person with olema and an adjective, and say who someone is in the family.",
  "can": [
   "Say Mees on tugev and Ta on õnnelik with olema plus an adjective",
   "Say a person is not something with ei ole: Ma ei ole hea inimene",
   "Name family members: ema, isa, vanemad"
  ],
  "words": [
   [
    "mees",
    "man",
    "n"
   ],
   [
    "tugev",
    "strong",
    "adj"
   ],
   [
    "ilus",
    "beautiful",
    "adj"
   ],
   [
    "tüdruk",
    "girl",
    "n"
   ],
   [
    "inimene",
    "person",
    "n"
   ],
   [
    "hea",
    "good",
    "adj"
   ],
   [
    "laulja",
    "singer",
    "n"
   ],
   [
    "vanemad",
    "parents",
    "n"
   ],
   [
    "valge",
    "white",
    "adj"
   ],
   [
    "kass",
    "cat",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing people with olema and an adjective",
   "summary": "Put the describing word after olema: Mees on tugev means The man is strong.",
   "body": [
    "To say what someone is like, use **olema** (to be) and then the describing word: **Mees on tugev.** (The man is strong.) and **Ta on õnnelik.** (He's happy.) In these sentences the adjective stands in its dictionary form after **on**.",
    "With a noun, the describing word comes first and the noun follows: **Sa oled ilus tüdruk.** (You're a beautiful girl.) and **Tomil on valge kass.** (Tom has a white cat.) The family words **ema** (mother) and **isa** (father) work the same way: **Minu ema on vihane.** (My mother is angry.)",
    "To deny it, use **ei ole**: **Ma ei ole hea inimene.** (I'm not a good person.) For the past, use **oli**: **Tomi ema oli laulja.** (Tom's mother was a singer.)"
   ],
   "ex": [
    [
     "Mees on tugev.",
     "The man is strong."
    ],
    [
     "Ta on õnnelik.",
     "He's happy."
    ],
    [
     "Sa oled ilus tüdruk.",
     "You're a beautiful girl."
    ],
    [
     "Ma ei ole hea inimene.",
     "I'm not a good person."
    ],
    [
     "Minu ema on vihane.",
     "My mother is angry."
    ],
    [
     "Tomil on valge kass.",
     "Tom has a white cat."
    ]
   ],
   "drills": [
    [
     "Say in Estonian: The man is strong.",
     [
      "Mees on tugev."
     ]
    ],
    [
     "Say in Estonian: He's happy.",
     [
      "Ta on õnnelik."
     ]
    ],
    [
     "Say in Estonian: My mother is angry.",
     [
      "Minu ema on vihane."
     ]
    ],
    [
     "Say in Estonian: I'm not a good person.",
     [
      "Ma ei ole hea inimene."
     ]
    ],
    [
     "Say in Estonian: You're a beautiful girl.",
     [
      "Sa oled ilus tüdruk."
     ]
    ],
    [
     "Say in Estonian: My father is a good man.",
     [
      "Mu isa on hea mees."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who is Tom?",
   "lines": [
    [
     "A",
     "Kes on Tom?",
     "Who is Tom?"
    ],
    [
     "B",
     "Tom on hea inimene.",
     "Tom is a good person."
    ],
    [
     "A",
     "Kes on Mary?",
     "Who is Mary?"
    ],
    [
     "B",
     "Mary on Tomi ema.",
     "Mary is Tom's mother."
    ],
    [
     "A",
     "Kas ta on õnnelik?",
     "Is she happy?"
    ],
    [
     "B",
     "Jah, ta on õnnelik.",
     "Yes, she is happy."
    ]
   ],
   "qs": [
    {
     "q": "Who is Mary?",
     "a": [
      "Tom's mother",
      "Mary is Tom's mother"
     ]
    },
    {
     "q": "How is Tom described?",
     "a": [
      "A good person",
      "good"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences about your family or about people you know: say who they are and what they are like.",
   "sub": "A good answer names the person (ema, isa) and gives one describing word after on or oli.",
   "use": [
    "hea"
   ],
   "model": [
    "Mu isa on hea mees. Minu ema on õnnelik. Tomil on valge kass. Me oleme Tomi vanemad. Tomi ema oli laulja.",
    "Each sentence names a person or thing and describes it with olema, using only attested forms."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: sa or te, informal and polite you",
  "goal": "Choose between informal sa and polite te when you ask someone a question.",
  "can": [
   "Ask a friend Kas sa räägid eesti keelt? with sa and the ending -d",
   "Ask a stranger Kas te räägite eesti keelt? with te and the ending -te",
   "Say Kas olete kindel? to address one person politely"
  ],
  "words": [
   [
    "sa",
    "you (informal, one person)",
    "pron"
   ],
   [
    "te",
    "you (polite, or several people)",
    "pron"
   ],
   [
    "teie",
    "you (polite or plural, stressed form)",
    "pron"
   ],
   [
    "räägid",
    "you speak (with sa)",
    "v"
   ],
   [
    "räägite",
    "you speak (with te)",
    "v"
   ],
   [
    "olete",
    "you are (with te)",
    "v"
   ],
   [
    "oled",
    "you are (with sa)",
    "v"
   ],
   [
    "tead",
    "you know (with sa)",
    "v"
   ],
   [
    "kindel",
    "sure",
    "adj"
   ],
   [
    "prantsuse",
    "French",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Register: informal sa and polite te",
   "summary": "Use sa with friends and te to be polite: Kas sa räägid eesti keelt? versus Kas te räägite eesti keelt?",
   "body": [
    "Estonian has two ways to say you to one person. **sa** (also **sina**) is the informal word: **Kas sa oled väsinud?** (Are you tired?) The verb ends in -d: **räägid**, **oled**, **tead**.",
    "**te** (also **teie**) is the polite word, and it is also the word for several people. The verb then ends in -te: **Kas te räägite eesti keelt?** (Do you speak Estonian?) and **Kas olete kindel, et Tom läks Austraaliasse?** (Are you sure that Tom went to Australia?) The same question with sa is **Kas sa räägid eesti keelt?**",
    "The corpus shows te used to one person: **Teie, mu kuninganna, olete kauneim kogu maal.** speaks to a single queen, and the verb is **olete**. Learners who are unsure with a stranger can choose the te forms."
   ],
   "ex": [
    [
     "Kas sa räägid eesti keelt?",
     "Do you speak Estonian?"
    ],
    [
     "Kas te räägite eesti keelt?",
     "Do you speak Estonian?"
    ],
    [
     "Kas sa oled väsinud?",
     "Are you tired?"
    ],
    [
     "Kas olete kindel, et Tom läks Austraaliasse?",
     "Are you sure that Tom went to Australia?"
    ],
    [
     "Kas sa tead, kus Tom on?",
     "Do you know where Tom is?"
    ],
    [
     "Kas te räägite prantsuse keelt?",
     "Do you speak French?"
    ]
   ],
   "drills": [
    [
     "Ask a friend in Estonian: Do you speak Estonian?",
     [
      "Kas sa räägid eesti keelt?"
     ]
    ],
    [
     "Ask a stranger politely in Estonian: Do you speak Estonian?",
     [
      "Kas te räägite eesti keelt?",
      "Kas teie räägite eesti keelt?"
     ]
    ],
    [
     "Ask a friend in Estonian: Are you tired?",
     [
      "Kas sa oled väsinud?"
     ]
    ],
    [
     "Ask an older stranger politely: Are you sure that Tom went to Australia?",
     [
      "Kas olete kindel, et Tom läks Austraaliasse?"
     ]
    ],
    [
     "Ask a friend in Estonian: Do you know where Tom is?",
     [
      "Kas sa tead, kus Tom on?"
     ]
    ],
    [
     "Ask a stranger politely in Estonian: Do you speak French?",
     [
      "Kas te räägite prantsuse keelt?"
     ]
    ]
   ],
   "mistake": [
    "Kas te räägid eesti keelt?",
    "Kas te räägite eesti keelt?",
    "With the polite te, the verb takes the ending -te (räägite), not the sa ending -d."
   ]
  },
  "dialogue": {
   "title": "Asking a stranger",
   "lines": [
    [
     "A",
     "Tere! Kas te räägite eesti keelt?",
     "Hello! Do you speak Estonian?"
    ],
    [
     "B",
     "Jah, ma räägin eesti keelt.",
     "Yes, I speak Estonian."
    ],
    [
     "A",
     "Kes te olete?",
     "Who are you?"
    ],
    [
     "B",
     "Ma olen Tomi sõber. Kas te teate, kus Tom on?",
     "I am Tom's friend. Do you know where Tom is?"
    ],
    [
     "A",
     "Ma ei tea, kus Tom on.",
     "I don't know where Tom is."
    ],
    [
     "B",
     "Aitäh!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Does A use sa or te to the stranger?",
     "a": [
      "te",
      "te, the polite form"
     ]
    },
    {
     "q": "Does A know where Tom is?",
     "a": [
      "No",
      "no, A does not know"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet a friend your own age at school and see that she looks sleepy. Ask her whether she is tired.",
    "criteria": [
     "Uses the informal sa, not te",
     "Uses the sa verb form oled, not olete"
    ],
    "model": [
     "Kas sa oled väsinud?",
     "Are you tired?"
    ],
    "evidence": [
     "Kas sa oled väsinud?",
     "Are you tired?"
    ]
   },
   {
    "prompt": "You are at a conference and a stranger stands next to you. Ask the stranger politely whether they speak Estonian.",
    "criteria": [
     "Uses the polite te, not sa",
     "Uses the te verb form räägite"
    ],
    "model": [
     "Kas te räägite eesti keelt?",
     "Do you speak Estonian?"
    ],
    "evidence": [
     "Kas te räägite eesti keelt?",
     "Do you speak Estonian?"
    ]
   },
   {
    "prompt": "You are speaking to an older official you have never met. Ask the official politely whether they are sure that Tom went to Australia.",
    "criteria": [
     "Uses the polite verb form olete",
     "Does not use the informal sa"
    ],
    "model": [
     "Kas olete kindel, et Tom läks Austraaliasse?",
     "Are you sure that Tom went to Australia?"
    ],
    "evidence": [
     "Kas olete kindel, et Tom läks Austraaliasse?",
     "Are you sure that Tom went to Australia?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: sul or teil, sinu or teie",
  "goal": "Use the informal or polite forms of you in cases and possessives: sul, sulle, su versus teil, teile, teie.",
  "can": [
   "Ask a friend Kas sul on leiba? and a shopkeeper Kas teil on leiba?",
   "Say su or sinu with a friend and teie with a polite listener: su koer, teie koer",
   "Use sind or teid as the object: Tom ei näinud sind, Tom ei näinud teid"
  ],
  "words": [
   [
    "sul",
    "you have, at you (informal)",
    "pron"
   ],
   [
    "teil",
    "you have, at you (polite or plural)",
    "pron"
   ],
   [
    "sulle",
    "to you (informal)",
    "pron"
   ],
   [
    "teile",
    "to you (polite or plural)",
    "pron"
   ],
   [
    "sind",
    "you (object, informal)",
    "pron"
   ],
   [
    "teid",
    "you (object, polite or plural)",
    "pron"
   ],
   [
    "õlut",
    "beer (partitive)",
    "n"
   ],
   [
    "sõnastik",
    "dictionary",
    "n"
   ],
   [
    "loomad",
    "animals",
    "n"
   ],
   [
    "abikaasa",
    "husband or wife",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register in cases and possessives: sul or teil",
   "summary": "Each form of sa has a polite twin from te: Kas sul on raamat? and Kas teil on inglise sõnastik?",
   "body": [
    "Both pronouns have case forms, and the register choice carries through. For having: **Kas sul õlut on?** (Do you have any beer? informal) and **Kas teil õlut on?** (polite). For liking: **Kas sulle meeldivad loomad?** and **Kas teile meeldivad loomad?** (Do you like animals?)",
    "For your: **Kuidas su esimene abikaasa suri?** (informal) and **Kuidas teie esimene abikaasa suri?** (polite) both mean How did your first husband die? Likewise **Ma ei karda su koera.** and **Ma ei karda teie koera.** (I'm not afraid of your dog.) The informal word may be **su** or **sinu**.",
    "As an object: **Tom ei näinud sind.** (informal) and **Tom ei näinud teid.** (polite or plural) both mean Tom didn't see you. **teil** and **teie** also serve groups: **Kuidas teil kõigil läheb?** (How is everybody?)"
   ],
   "ex": [
    [
     "Kas sul õlut on?",
     "Do you have any beer?"
    ],
    [
     "Kas teil õlut on?",
     "Do you have any beer?"
    ],
    [
     "Kas sulle meeldivad loomad?",
     "Do you like animals?"
    ],
    [
     "Kas teile meeldivad loomad?",
     "Do you like animals?"
    ],
    [
     "Kuidas teie esimene abikaasa suri?",
     "How did your first husband die?"
    ],
    [
     "Tom ei näinud teid.",
     "Tom didn't see you."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Estonian: Do you have any bread?",
     [
      "Kas sul on leiba?"
     ]
    ],
    [
     "Ask a shopkeeper politely: Do you have an English dictionary?",
     [
      "Kas teil on inglise sõnastik?"
     ]
    ],
    [
     "Ask a friend in Estonian: Do you like animals?",
     [
      "Kas sulle meeldivad loomad?"
     ]
    ],
    [
     "Ask a guest politely in Estonian: Do you like the plan?",
     [
      "Kas teile meeldib see plaan?"
     ]
    ],
    [
     "Tell a friend: Tom didn't see you.",
     [
      "Tom ei näinud sind."
     ]
    ],
    [
     "Tell a stranger politely: Tom didn't see you.",
     [
      "Tom ei näinud teid."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the shop",
   "lines": [
    [
     "A",
     "Tere! Kas teil on prantsuse veini?",
     "Hello! Do you have any French wine?"
    ],
    [
     "B",
     "Jah, meil on.",
     "Yes, we do."
    ],
    [
     "A",
     "Kas teil on ka leiba?",
     "Do you have bread too?"
    ],
    [
     "B",
     "Jah, meil on ka leiba.",
     "Yes, we have bread too."
    ],
    [
     "A",
     "Aitäh!",
     "Thank you!"
    ],
    [
     "B",
     "Palun.",
     "You're welcome."
    ]
   ],
   "qs": [
    {
     "q": "Does A say sul or teil to the shopkeeper?",
     "a": [
      "teil",
      "teil, the polite form"
     ]
    },
    {
     "q": "What does A ask for besides wine?",
     "a": [
      "Bread",
      "leiba"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at a friend's flat and want to know whether she has any bread. Ask her in the informal way.",
    "criteria": [
     "Uses the informal sul, not teil",
     "Asks about bread with leiba"
    ],
    "model": [
     "Kas sul on leiba?",
     "Do you have any bread?"
    ],
    "evidence": [
     "Kas sul on leiba?",
     "Do you have any bread?"
    ]
   },
   {
    "prompt": "You are in a shop and the assistant is a stranger. Politely ask whether they have an English dictionary.",
    "criteria": [
     "Uses the polite teil, not sul",
     "Names the dictionary with sõnastik"
    ],
    "model": [
     "Kas teil on inglise sõnastik?",
     "Do you have an English dictionary?"
    ],
    "evidence": [
     "Kas teil on inglise sõnastik?",
     "Do you have an English dictionary?"
    ]
   },
   {
    "prompt": "You are hosting a group of older guests you have just met. Politely ask whether they like the plan.",
    "criteria": [
     "Uses the polite teile, not sulle",
     "Uses meeldib with the plan"
    ],
    "model": [
     "Kas teile meeldib see plaan?",
     "Do you like the plan?"
    ],
    "evidence": [
     "Kas teile meeldib see plaan?",
     "Do you like the plan?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: polite and informal requests with palun",
  "goal": "Make requests and excuses in the informal or the polite register: Palun tule siia versus Palun aidake mind.",
  "can": [
   "Use palun with the informal imperative: Palun kiirusta",
   "Use palun with the polite -ge imperative: Palun kiirustage!",
   "Open a polite question with Vabandage mind, aga kas te teate …"
  ],
  "words": [
   [
    "vabandage",
    "excuse me (polite)",
    "v"
   ],
   [
    "vabandust",
    "sorry (informal)",
    "n"
   ],
   [
    "kiirusta",
    "hurry (informal)",
    "v"
   ],
   [
    "kiirustage",
    "hurry (polite or plural)",
    "v"
   ],
   [
    "aidake",
    "help (polite or plural)",
    "v"
   ],
   [
    "võtke",
    "take (polite or plural)",
    "v"
   ],
   [
    "tähelepanu",
    "attention",
    "n"
   ],
   [
    "saaksin",
    "I could, may I",
    "v"
   ],
   [
    "tänan",
    "I thank",
    "v"
   ],
   [
    "kirja",
    "letter (genitive)",
    "n"
   ],
   [
    "kuninganna",
    "queen",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register in requests: palun, vabandage, saaksin",
   "summary": "Add palun to a request, and choose tule or aidake by register: Palun tule siia versus Palun aidake mind.",
   "body": [
    "With a friend, **palun** goes with the plain imperative: **Palun tule siia.** (Please come here.) and **Palun kiirusta.** (Please hurry.) With a stranger, or with several people, the imperative takes -ge: **Palun kiirustage!** (Please hurry up!), **Palun aidake mind.** (Please help me.) and **Palun võtke kingad jalast.** (Please take off your shoes.)",
    "To say excuse me, the informal choice is **Vabandust, ma ei kuulnud sind.** (Sorry, I didn't hear you.) The polite choice uses the -ge form and te: **Vabandage mind, aga kas te teate, mis kell on?** (Excuse me, do you know what time it is?)",
    "To request attention, **saaksin** softens the request in both registers, and the pronoun marks the register: **Kas ma saaksin su tähelepanu?** (informal) and **Kas ma saaksin teie tähelepanu?** (polite). In writing, thanks use teie: **Tänan väga teie kirja eest.** (Thank you very much for your letter.)"
   ],
   "ex": [
    [
     "Palun tule siia.",
     "Please come here."
    ],
    [
     "Palun kiirustage!",
     "Please hurry up!"
    ],
    [
     "Palun aidake mind.",
     "Please help me."
    ],
    [
     "Palun võtke kingad jalast.",
     "Please take off your shoes."
    ],
    [
     "Vabandage mind, aga kas te teate, mis kell on?",
     "Excuse me, do you know what time it is?"
    ],
    [
     "Kas ma saaksin teie tähelepanu?",
     "May I have your attention?"
    ]
   ],
   "drills": [
    [
     "Say to a friend in Estonian: Please hurry.",
     [
      "Palun kiirusta."
     ]
    ],
    [
     "Say to a group or a stranger politely: Please hurry up!",
     [
      "Palun kiirustage!"
     ]
    ],
    [
     "Say politely: Please help me.",
     [
      "Palun aidake mind."
     ]
    ],
    [
     "Say to a friend: Please come here.",
     [
      "Palun tule siia."
     ]
    ],
    [
     "Ask a stranger politely: Excuse me, do you know what time it is?",
     [
      "Vabandage mind, aga kas te teate, mis kell on?"
     ]
    ],
    [
     "Ask a friend: May I have your attention?",
     [
      "Kas ma saaksin su tähelepanu?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking a stranger for help",
   "lines": [
    [
     "A",
     "Vabandage mind, aga kas te teate, mis kell on?",
     "Excuse me, do you know what time it is?"
    ],
    [
     "B",
     "Vabandust, ma ei tea.",
     "Sorry, I don't know."
    ],
    [
     "A",
     "Palun aidake mind. Kas teil on inglise sõnastik?",
     "Please help me. Do you have an English dictionary?"
    ],
    [
     "B",
     "Jah, mul on.",
     "Yes, I do."
    ],
    [
     "A",
     "Aitäh! Tänan väga.",
     "Thank you! Thank you very much."
    ],
    [
     "B",
     "Palun.",
     "You're welcome."
    ]
   ],
   "qs": [
    {
     "q": "How does A address the stranger: with sa or te?",
     "a": [
      "te",
      "with te"
     ]
    },
    {
     "q": "What does A ask the stranger to give or lend?",
     "a": [
      "An English dictionary",
      "a dictionary"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are with a close friend and need her to come to you. Tell her, with please, to come here.",
    "criteria": [
     "Uses the informal imperative tule",
     "Adds palun"
    ],
    "model": [
     "Palun tule siia.",
     "Please come here."
    ],
    "evidence": [
     "Palun tule siia.",
     "Please come here."
    ]
   },
   {
    "prompt": "You stop a stranger on the street and want to know the time. Ask politely whether they know what time it is.",
    "criteria": [
     "Opens with the polite vabandage",
     "Uses te in the question"
    ],
    "model": [
     "Vabandage mind, aga kas te teate, mis kell on?",
     "Excuse me, do you know what time it is?"
    ],
    "evidence": [
     "Vabandage mind, aga kas te teate, mis kell on?",
     "Excuse me, do you know what time it is?"
    ]
   },
   {
    "prompt": "Two elderly visitors have arrived at your door. Ask them politely to take off their shoes.",
    "criteria": [
     "Uses the -ge imperative võtke",
     "Adds palun"
    ],
    "model": [
     "Palun võtke kingad jalast.",
     "Please take off your shoes."
    ],
    "evidence": [
     "Palun võtke kingad jalast.",
     "Please take off your shoes."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing facts and figures: asub, elab, üle, alla",
  "goal": "Describe a place precisely: where it is, its size and its population, with üle, alla, umbes and kõige.",
  "can": [
   "Say where a place is with asub and a place name ending in -l: asub Upolu saarel",
   "Give approximate figures with üle, alla, umbes and napilt",
   "Say what is most common with kõige: kõige levinum"
  ],
  "words": [
   [
    "asub",
    "is located",
    "v"
   ],
   [
    "saarel",
    "on the island",
    "n"
   ],
   [
    "pealinn",
    "capital",
    "n"
   ],
   [
    "elab",
    "lives",
    "v"
   ],
   [
    "napilt",
    "just, narrowly",
    "adv"
   ],
   [
    "alla",
    "under, below",
    "prep"
   ],
   [
    "üle",
    "over, more than",
    "prep"
   ],
   [
    "inimese",
    "of a person",
    "n"
   ],
   [
    "umbes",
    "about",
    "adv"
   ],
   [
    "kilomeetri",
    "of a kilometre",
    "n"
   ],
   [
    "pikk",
    "long",
    "adj"
   ],
   [
    "lai",
    "wide",
    "adj"
   ],
   [
    "levinum",
    "more common",
    "adj"
   ],
   [
    "tavaliselt",
    "usually",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Precise description: asub, elab, üle, alla, umbes",
   "summary": "Describe a place with asub and approximate figures: Linn asub Upolu saarel ja seal elab napilt alla 40 000 inimese.",
   "body": [
    "To give a fact about a place, name it with **olema**: **Apia on Samoa pealinn.** (Apia is the capital of Samoa.) Then say where it is with **asub**; the place ends in the on-case -l, as in **saarel** (on the island): **Linn asub Upolu saarel.**",
    "Figures are made precise with small words placed before the number. **üle** means over: **üle 1600 kilomeetri pikk** (more than 1,600 kilometres long). **alla** means under, and **napilt** sharpens it: **napilt alla 40 000 inimese** (just under 40,000 people). **umbes** means about: **umbes ristkülikukujuline** (roughly rectangular).",
    "To say what is most usual, use **kõige** with the comparative form as you learned at A2: **Standardne 35 mm film on kõige levinum.** (The standard 35 mm film is the most common.)"
   ],
   "ex": [
    [
     "Apia on Samoa pealinn. Linn asub Upolu saarel ja seal elab napilt alla 40 000 inimese.",
     "Apia is the capital of Samoa. The town is on the island of Upolu and has a population of just under 40,000."
    ],
    [
     "Türgi territoorium on üle 1600 kilomeetri (1000 miili) pikk ja 800 km (500 miili) lai ning umbes ristkülikukujuline.",
     "The territory of Turkey is more than 1,600 kilometres (1,000 mi) long and 800 km (500 mi) wide and roughly rectangular."
    ],
    [
     "Aastate jooksul on kasutatud mitmeid erinevaid filmiformaate. Standardne 35 mm film (36 x 24 mm negatiiv) on kõige levinum.",
     "There are many different film formats that have been used over the years. Standard 35 mm film (36 x 24 mm negative) is the most common."
    ],
    [
     "Linn on ilus.",
     "The town is beautiful."
    ]
   ],
   "drills": [
    [
     "Say in Estonian: Apia is the capital of Samoa.",
     [
      "Apia on Samoa pealinn."
     ]
    ],
    [
     "Say in Estonian: The town is on the island of Upolu.",
     [
      "Linn asub Upolu saarel."
     ]
    ],
    [
     "Say in Estonian: The territory of Turkey is more than 1600 kilometres long.",
     [
      "Türgi territoorium on üle 1600 kilomeetri pikk."
     ]
    ],
    [
     "Say in Estonian: Standard 35 mm film is the most common.",
     [
      "Standardne 35 mm film on kõige levinum."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where is Apia?",
   "lines": [
    [
     "A",
     "Kus Apia asub?",
     "Where is Apia?"
    ],
    [
     "B",
     "Linn asub Upolu saarel.",
     "The town is on the island of Upolu."
    ],
    [
     "A",
     "Mis linn see on?",
     "What town is it?"
    ],
    [
     "B",
     "Apia on Samoa pealinn.",
     "Apia is the capital of Samoa."
    ],
    [
     "A",
     "Kui palju inimesi seal elab?",
     "How many people live there?"
    ],
    [
     "B",
     "Seal elab napilt alla 40 000 inimese.",
     "Just under 40,000 people live there."
    ]
   ],
   "qs": [
    {
     "q": "What is Apia?",
     "a": [
      "The capital of Samoa",
      "capital"
     ]
    },
    {
     "q": "How many people live there?",
     "a": [
      "Just under 40,000",
      "under 40,000"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six sentences describing a town or country: say what it is, where it is and give one figure with üle, alla or umbes.",
   "sub": "A good answer names the place, says where it is with asub, and gives one approximate figure.",
   "use": [
    "pealinn",
    "asub",
    "alla"
   ],
   "model": [
    "Apia on Samoa pealinn. Linn asub Upolu saarel ja seal elab napilt alla 40 000 inimese. Türgi territoorium on üle 1600 kilomeetri pikk ja umbes ristkülikukujuline.",
    "The model states what a place is, where it is and a figure with alla, üle and umbes."
   ]
  }
 }
]);
