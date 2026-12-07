import { advBlock } from './_adv.js';

// Xhosa B1–C2 depth block: 14 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_XH_4 = advBlock('xh', 36, [
 {
  "level": "A1",
  "title": "Ibhola yam enkulu, ebomvu: colours and sizes",
  "goal": "Say what colour and size a thing is, and ask where it is.",
  "can": [
   "Describe a ball, a house or a cake with ebomvu, enkulu, entle, eluhlaza",
   "Say Indlu yam incinci (My house is small)",
   "Ask Iphi …? (Where is …?) and Ingakanani …? (How big is …?)"
  ],
  "words": [
   [
    "ebomvu",
    "red (said of ibhola)",
    "adj"
   ],
   [
    "enkulu",
    "big (said of ibhola)",
    "adj"
   ],
   [
    "entle",
    "pretty, beautiful (said of indlu)",
    "adj"
   ],
   [
    "incinci",
    "it is small (said of a house or a dog)",
    "adj"
   ],
   [
    "phezulu",
    "high up",
    "adv"
   ],
   [
    "inyanga",
    "moon; month",
    "n"
   ],
   [
    "isibhakabhaka",
    "sky",
    "n"
   ],
   [
    "ndikhaba",
    "I kick",
    "v"
   ],
   [
    "iphi",
    "where is it?",
    "phrase"
   ],
   [
    "imkile",
    "it is gone",
    "v"
   ],
   [
    "inja",
    "dog",
    "n"
   ],
   [
    "ingakanani",
    "how big is it?",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Colours and sizes after the noun",
   "summary": "The describing word follows the noun and takes a linking e-: ibhola yam ebomvu (my red ball).",
   "body": [
    "In isiXhosa the describing word comes after the noun. If there is a word for “my” or “your”, that comes first: **ibhola yam ebomvu** is literally “ball my red”. Two descriptions simply follow each other: **ibhola yam enkulu, ebomvu** (my big red ball).",
    "After nouns such as ibhola, indlu and ikeyiki the describing word begins with **e-**: **Yindlu entle** (It is a pretty house), **ikeyiki eluhlaza** (a blue cake). Learn the noun and its describing word together, because other noun classes use other beginnings.",
    "When the description is the whole message (“is small”), the linking e- is not there: **Indlu yam incinci** (My house is small). The same form answers a question about size: **Ingakanani inja yakho? Eyam incinci.** (How big is your dog? Mine is small.)",
    "To ask where one of these things is, start with **Iphi**: **Iphi ibhola yam?** (Where is my ball?)."
   ],
   "ex": [
    [
     "Ibhola yam ebomvu.",
     "My red ball."
    ],
    [
     "Ibhola yam enkulu, ebomvu.",
     "My big red ball."
    ],
    [
     "Yindlu entle.",
     "It's a pretty house."
    ],
    [
     "Ndifuna ikeyiki eluhlaza.",
     "I want a blue cake."
    ],
    [
     "Indlu yam incinci.",
     "My house is small."
    ],
    [
     "Ingakanani inja yakho? Eyam incinci.",
     "How big is your dog? Mine is small."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: My red ball.",
     [
      "Ibhola yam ebomvu."
     ]
    ],
    [
     "Say in Xhosa: I kick my red ball.",
     [
      "Ndikhaba ibhola yam ebomvu."
     ]
    ],
    [
     "Say in Xhosa: My house is small.",
     [
      "Indlu yam incinci."
     ]
    ],
    [
     "Say in Xhosa: It’s a pretty house.",
     [
      "Yindlu entle."
     ]
    ],
    [
     "Say in Xhosa: Where is my ball?",
     [
      "Iphi ibhola yam?"
     ]
    ],
    [
     "Say in Xhosa: How big is your house?",
     [
      "Ingakanani indlu yakho?"
     ]
    ]
   ],
   "mistake": [
    "Ndikhaba ibhola yam bomvu.",
    "Ndikhaba ibhola yam ebomvu.",
    "The bare stem bomvu cannot follow the noun as a description; after ibhola it needs the linking e-: ebomvu."
   ]
  },
  "dialogue": {
   "title": "Iphi ibhola yam?",
   "lines": [
    [
     "A",
     "Iphi ibhola yam?",
     "Where is my ball?"
    ],
    [
     "B",
     "Ingakanani ibhola yakho?",
     "How big is your ball?"
    ],
    [
     "A",
     "Ibhola yam enkulu, ebomvu.",
     "My big red ball."
    ],
    [
     "B",
     "Iphezulu kakhulu esibhakabhakeni.",
     "It is high up in the sky."
    ],
    [
     "A",
     "Iphi ibhola yam ebomvu ngoku?",
     "Where is my red ball now?"
    ],
    [
     "B",
     "Imkile!",
     "It is gone!"
    ]
   ],
   "qs": [
    {
     "q": "What colour is the ball?",
     "a": [
      "red"
     ]
    },
    {
     "q": "Where is the ball?",
     "a": [
      "high up in the sky",
      "in the sky"
     ]
    }
   ]
  },
  "text": {
   "title": "Ibhola yam ebomvu",
   "kind": "Story",
   "paras": [
    [
     "Ndikhaba ibhola yam. Ndikhaba ibhola yam ebomvu. Ndiyikhaba kakhulu ibhola yam ebomvu!",
     "I kick my ball. I kick my red ball. I kick my red ball hard!"
    ],
    [
     "Iphi ibhola yam? Iphi ibhola yam ebomvu ngoku?",
     "Where is my ball? Where is my red ball now?"
    ],
    [
     "Iphezulu kakhulu. Iphezulu kakhulu esibhakabhakeni, ngaphaya kwenyanga. Imkile!",
     "It is high up. It is high up in the sky. It is over the moon. It is gone!"
    ]
   ],
   "qs": [
    {
     "q": "What does the child do with the ball?",
     "a": [
      "kicks it",
      "kicks it hard"
     ]
    },
    {
     "q": "What is the ball higher than at the end?",
     "a": [
      "the moon"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about your home and something you own: the size of the house, the bedrooms, a friend you play with, and the colour of a ball.",
   "sub": "A good answer says what is small or big and puts each colour after its noun with e-.",
   "use": [
    "incinci",
    "ebomvu"
   ],
   "model": [
    "Indlu yam incinci. Indlu yam inamagumbi okulala amabini. Umhlobo wam uZuko uthanda ibhola. Ndidlala ibhola noZuko. Ndikhaba ibhola yam ebomvu.",
    "Short statements; incinci states a size and ebomvu follows its noun."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Kutheni ubhabha elila nje? Asking why about what you see",
  "goal": "Ask why someone is crying, laughing or smiling, and suggest a reason.",
  "can": [
   "Ask Kutheni … nje? about a person in front of you",
   "Ask Kutheni na le nto …? about colours and facts",
   "Answer with Ndicinga ukuba … (I think that …)"
  ],
  "words": [
   [
    "ubhabha",
    "baby",
    "n"
   ],
   [
    "intombazana",
    "girl",
    "n"
   ],
   [
    "indoda",
    "man",
    "n"
   ],
   [
    "endala",
    "old (said of indoda)",
    "adj"
   ],
   [
    "inenekazi",
    "lady",
    "n"
   ],
   [
    "abantwana",
    "children",
    "n"
   ],
   [
    "elila",
    "crying (said of ubhabha)",
    "v"
   ],
   [
    "ihleka",
    "he is laughing (said of indoda)",
    "v"
   ],
   [
    "lincumile",
    "she is smiling (said of inenekazi)",
    "v"
   ],
   [
    "yonwabile",
    "she is happy (said of intombazana)",
    "v"
   ],
   [
    "ulambile",
    "he or she is hungry",
    "v"
   ],
   [
    "ndicinga",
    "I think",
    "v"
   ],
   [
    "isiqhulo",
    "joke",
    "n"
   ],
   [
    "amagqabi",
    "leaves",
    "n"
   ]
  ],
  "grammar": {
   "title": "Kutheni … nje? Why is that happening?",
   "summary": "Put the person and the verb between kutheni and nje: Kutheni ubhabha elila nje? (Why is the baby crying?)",
   "body": [
    "To ask about something you can see, frame it with **kutheni** and **nje**: **Kutheni intombazana yonwabile nje?** (Why is the girl happy?). Nje comes last and has no separate English translation here.",
    "The verb still agrees with its noun: indoda takes i- (**indoda endala ihleka**), inenekazi takes li- (**inenekazi lincumile**). After kutheni, a person-noun such as ubhabha or uTom takes **e-**, not u-: **ubhabha elila**, and **Kutheni uTom esebenza ekhaya?** (Why does Tom work at home?).",
    "For facts and colours there is a longer opening, **Kutheni na le nto**: **Kutheni na le nto igazi libomvu?** (Why is blood red?). The sentences in this unit use **luhlaza** both for a blue sky and for green leaves.",
    "Offer a reason with **Ndicinga ukuba**: **Ndicinga ukuba ulambile** (I think she is hungry)."
   ],
   "ex": [
    [
     "Kutheni ubhabha elila nje?",
     "Why is the baby crying?"
    ],
    [
     "Kutheni intombazana yonwabile nje?",
     "Why is the girl happy?"
    ],
    [
     "Kutheni indoda endala ihleka nje?",
     "Why is the old man laughing?"
    ],
    [
     "Kutheni uTom esebenza ekhaya?",
     "Why does Tom work at home?"
    ],
    [
     "Kutheni na le nto igazi libomvu?",
     "Why is blood red?"
    ],
    [
     "Ndicinga ukuba ulambile.",
     "I think she is hungry."
    ]
   ],
   "drills": [
    [
     "Ask in Xhosa: Why is the baby crying? (kutheni … nje)",
     [
      "Kutheni ubhabha elila nje?"
     ]
    ],
    [
     "Ask in Xhosa: Why is the girl happy? (kutheni … nje)",
     [
      "Kutheni intombazana yonwabile nje?"
     ]
    ],
    [
     "Ask in Xhosa: Why is the lady smiling? (kutheni … nje)",
     [
      "Kutheni inenekazi lincumile nje?"
     ]
    ],
    [
     "Say in Xhosa: I think she is hungry.",
     [
      "Ndicinga ukuba ulambile."
     ]
    ],
    [
     "Ask in Xhosa: Why is blood red? (kutheni na le nto)",
     [
      "Kutheni na le nto igazi libomvu?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking at pictures",
   "lines": [
    [
     "A",
     "Kutheni ubhabha elila nje?",
     "Why is the baby crying?"
    ],
    [
     "B",
     "Ndicinga ukuba ulambile.",
     "I think she is hungry."
    ],
    [
     "A",
     "Kutheni indoda endala ihleka nje?",
     "Why is the old man laughing?"
    ],
    [
     "B",
     "Ifunde isiqhulo esilungileyo.",
     "He read a good joke."
    ],
    [
     "A",
     "Kutheni inenekazi lincumile nje?",
     "Why is the lady smiling?"
    ],
    [
     "B",
     "Abantwana balo bafunda ngokuthe cwaka.",
     "Her children are reading quietly."
    ]
   ],
   "qs": [
    {
     "q": "Why does B think the baby is crying?",
     "a": [
      "she is hungry",
      "hungry"
     ]
    },
    {
     "q": "What made the old man laugh?",
     "a": [
      "a joke",
      "he read a good joke"
     ]
    }
   ]
  },
  "text": {
   "title": "Imibala: why that colour?",
   "kind": "Article",
   "paras": [
    [
     "Kutheni na le nto isibhakabhaka siluhlaza? Asisoloko siluhlaza.",
     "Why is the sky blue? It is not always blue."
    ],
    [
     "Kutheni amagqabi eluhlaza nje? Akasoloko eluhlaza.",
     "Why are leaves green? They are not always green."
    ],
    [
     "Kutheni na le nto igazi libomvu? Kukho i-ayon egazini. Loo nto ilenza libe bomvu.",
     "Why is blood red? There is iron in the blood. That makes it red."
    ]
   ],
   "qs": [
    {
     "q": "Is the sky always blue, according to the text?",
     "a": [
      "no",
      "not always"
     ]
    },
    {
     "q": "What makes blood red?",
     "a": [
      "iron"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Yiza, uzodlala ibhola nathi: inviting friends",
  "goal": "Invite a friend to come and do something, and suggest going somewhere together.",
  "can": [
   "Invite with Yiza, uzo- … nathi (Come and … with us)",
   "Say what you are going off to do with -yo-: uyothengisa, siyokubukela",
   "Suggest with Masidibane khona and Masambe"
  ],
  "words": [
   [
    "nathi",
    "with us",
    "phrase"
   ],
   [
    "mhlobo",
    "friend! (speaking to a friend)",
    "n"
   ],
   [
    "uthandani",
    "what do you like?",
    "phrase"
   ],
   [
    "uzodlala",
    "(come) and play",
    "v"
   ],
   [
    "uzodada",
    "(come) and swim",
    "v"
   ],
   [
    "uzofunda",
    "(come) and read",
    "v"
   ],
   [
    "ndinabahlobo",
    "I have friends",
    "phrase"
   ],
   [
    "masidibane",
    "let’s meet",
    "v"
   ],
   [
    "masambe",
    "let’s go",
    "v"
   ],
   [
    "siyokubukela",
    "(let’s go) and watch",
    "v"
   ],
   [
    "umboniso bhanya bhanya",
    "film, movie",
    "n"
   ],
   [
    "ngokuhlwa",
    "in the evening",
    "adv"
   ],
   [
    "khona",
    "there",
    "adv"
   ],
   [
    "emarikeni",
    "at or to the market",
    "n"
   ]
  ],
  "grammar": {
   "title": "Come and …, go and …: -zo- and -yo-",
   "summary": "After “come” use -zo-, after “go” use -yo-: Yiza, uzodada nathi. (Come, swim with us.)",
   "body": [
    "An invitation is **Yiza** plus a verb with **uzo-**: **Yiza, uzodlala ibhola nathi** (Come, play soccer with us). The -zo- says that you come here in order to do it.",
    "When the movement is away from here, the second verb has **-yo-**: **UTom uya emarikeni uyothengisa iibhanana** (Tom goes to the market to sell bananas); **Bayahamba bayokufuna amanzi** (They go to look for water).",
    "**Nathi** is “with us”, beside **nawe** (with you), which you already know. You can also suggest a plan for both of you: **Masidibane khona** (Let’s meet there). **Masambe siyokubukela …** (let’s go and watch …) uses the same -yo-; masambe is a shorter form beside masihambe.",
    "Take care: uzo- can also simply be future, as in **Ndithemba ukuba uzofika ngoMgqibelo** (I hope she will arrive on Saturday). After Yiza it is an invitation."
   ],
   "ex": [
    [
     "Yiza, uzodlala ibhola nathi.",
     "Come, play soccer with us."
    ],
    [
     "Yiza, uzodada nathi.",
     "Come, swim with us."
    ],
    [
     "UTom uya emarikeni uyothengisa iibhanana.",
     "Tom goes to the market to sell bananas."
    ],
    [
     "Bayahamba bayokufuna amanzi.",
     "They go to look for water."
    ],
    [
     "Masidibane khona.",
     "Let's meet there."
    ],
    [
     "Uzakuya kwitheko ngokuhlwa nje? Ukuba awuyi, masambe siyokubukela umboniso bhanya bhanya.",
     "Will you be going to the party tonight? If not, let's go watch a movie."
    ]
   ],
   "drills": [
    [
     "Invite in Xhosa: Come, swim with us.",
     [
      "Yiza, uzodada nathi."
     ]
    ],
    [
     "Invite in Xhosa: Come, play soccer with us.",
     [
      "Yiza, uzodlala ibhola nathi."
     ]
    ],
    [
     "Invite in Xhosa: Come, read with us!",
     [
      "Yiza, uzofunda nathi!"
     ]
    ],
    [
     "Say in Xhosa: Let’s meet there.",
     [
      "Masidibane khona."
     ]
    ],
    [
     "Say in Xhosa: They go to look for water.",
     [
      "Bayahamba bayokufuna amanzi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tonight?",
   "lines": [
    [
     "A",
     "Yiza mhlobo. Wena, uthandani?",
     "Come, friend, what do you like?"
    ],
    [
     "B",
     "Ndiyathanda ukufunda.",
     "I like to read."
    ],
    [
     "A",
     "Yiza, uzofunda nathi!",
     "Come, read with us!"
    ],
    [
     "B",
     "Uzakuya kwitheko ngokuhlwa nje?",
     "Will you be going to the party tonight?"
    ],
    [
     "A",
     "Hayi. Masambe siyokubukela umboniso bhanya bhanya.",
     "No. Let’s go and watch a film."
    ],
    [
     "B",
     "Kulungile. Masidibane khona.",
     "All right. Let’s meet there."
    ]
   ],
   "qs": [
    {
     "q": "What does B like doing?",
     "a": [
      "reading",
      "to read"
     ]
    },
    {
     "q": "What does A suggest instead of the party?",
     "a": [
      "a film",
      "watching a movie",
      "a movie"
     ]
    }
   ]
  },
  "text": {
   "title": "Abahlobo",
   "kind": "Story",
   "paras": [
    [
     "Ndinabahlobo abane. Mna, ndithanda konke abakuthandayo.",
     "I have four friends. Me? I like to do all the things they like to do."
    ],
    [
     "Yiza mhlobo. Wena, uthandani? Yiza, uzodlala ibhola nathi. Yiza, uzodada nathi.",
     "Come, friend, what do you like? Come, play soccer with us. Come, swim with us."
    ],
    [
     "Ndiyathanda ukufunda. Ndingafundela bani? Yiza, uzofunda nathi!",
     "I like to read. Who can I read to? Come, read with us!"
    ]
   ],
   "qs": [
    {
     "q": "How many friends does the writer have?",
     "a": [
      "four",
      "4"
     ]
    },
    {
     "q": "Name one thing the friends invite someone to do.",
     "a": [
      "play soccer",
      "swim",
      "read"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message of 6–8 sentences to a friend. Say you are here for a few days, ask about tomorrow, invite your friend to play with you all, and suggest a film afterwards.",
   "sub": "A good answer uses Yiza with uzo-, nathi, and masambe with siyo-.",
   "use": [
    "uzodlala",
    "nathi",
    "masambe"
   ],
   "model": [
    "Molo, mhlobo. Ndilapha iintsuku ezimbalwa. Yintoni oza kuyenza ngomso? Yiza, uzodlala ibhola nathi. Emva koko, masambe siyokubukela umboniso bhanya bhanya. Sobonana ngomso!",
    "Greets, asks, invites with uzo- and suggests going out with siyo-."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite and informal requests: Vula, ndicela u- and ingaba unga-",
  "goal": "Choose between an order, a request and a polite question, and switch between them within one scene.",
  "can": [
   "Give a child or close friend a plain command: Vula ucango",
   "Ask a parent or a shopkeeper with ndicela / nceda + u-…-e",
   "Ask someone you hardly know with Ingaba unga-…?"
  ],
  "words": [
   [
    "vula",
    "open!",
    "v"
   ],
   [
    "ucango",
    "door",
    "n"
   ],
   [
    "cima",
    "switch off!",
    "v"
   ],
   [
    "isibane",
    "light, lamp",
    "n"
   ],
   [
    "khawuleza",
    "hurry up!",
    "v"
   ],
   [
    "undithengele",
    "(that) you buy for me",
    "v"
   ],
   [
    "uphothe",
    "(that) you braid",
    "v"
   ],
   [
    "iinwele",
    "hair",
    "n"
   ],
   [
    "undivumele",
    "(that) you allow me",
    "v"
   ],
   [
    "ndizilinganise",
    "(that) I try them on",
    "v"
   ],
   [
    "ungaluvula",
    "you can open it (said of ucango)",
    "v"
   ],
   [
    "unganceda",
    "you can help; could you please",
    "v"
   ],
   [
    "ugqithise",
    "(that) you pass (something)",
    "v"
   ],
   [
    "ityuwa",
    "salt",
    "n"
   ],
   [
    "iyunifomu",
    "uniform",
    "n"
   ]
  ],
  "grammar": {
   "title": "From order to polite question",
   "summary": "The same wish can be an order, Vula ucango (Open the door), or a question, Ingaba ungaluvula ucango? (Could you open the door?)",
   "body": [
    "**The plain command** is the bare verb: **Vula ucango** (Open the door), **Cima isibane** (Turn off the light). It is direct, so keep it for children, close friends and emergencies.",
    "**The request** begins with **ndicela** or **nceda**, and the next verb has u- and ends in **-e**. Children in the stories speak to their parents this way and name them first: **Tata, ndicela undithengele yona** (Dad, please buy one for me); **Mama, ndicela uphothe iinwele zam** (Mom, please braid my hair). The -ndi- in **undithengele** and **undivumele** is “me”.",
    "**The polite question** leaves the answer open: **Ingaba** + **unga-** (can you): **Ingaba ungaluvula ucango?** (Could you open the door?), **Ingaba unganceda ugqithise ityuwa?** (Could you please pass the salt?). For your own action use ndinga-: **Ingaba ndingasebenzisa ifowuni yakho?** (Can I maybe use your phone?).",
    "One scene may need two of these: the polite question from the visitor, then a plain **Vula ucango** to the child beside you."
   ],
   "ex": [
    [
     "Vula ucango.",
     "Open the door."
    ],
    [
     "Cima isibane.",
     "Turn off the light."
    ],
    [
     "\"Tata, ndicela undithengele yona.\"",
     "Dad, please buy one for me."
    ],
    [
     "Nceda undivumele ndizilinganise.",
     "Please let me try them on."
    ],
    [
     "Ingaba ungaluvula ucango?",
     "Could you open the door?"
    ],
    [
     "Ingaba unganceda ugqithise ityuwa?",
     "Could you please pass the salt?"
    ]
   ],
   "drills": [
    [
     "Tell a child in Xhosa: Open the door.",
     [
      "Vula ucango."
     ]
    ],
    [
     "Ask a stranger politely in Xhosa, with ingaba: Could you open the door?",
     [
      "Ingaba ungaluvula ucango?"
     ]
    ],
    [
     "Ask your father in Xhosa, with ndicela: Dad, please buy one for me. (the shirt: yona)",
     [
      "Tata, ndicela undithengele yona."
     ]
    ],
    [
     "Ask a shopkeeper in Xhosa, with nceda: Please let me try them on.",
     [
      "Nceda undivumele ndizilinganise."
     ]
    ],
    [
     "Ask politely at a table in Xhosa, with ingaba: Could you please pass the salt?",
     [
      "Ingaba unganceda ugqithise ityuwa?"
     ]
    ]
   ],
   "mistake": [
    "Mama, ndicela uphotha iinwele zam.",
    "Mama, ndicela uphothe iinwele zam.",
    "After ndicela the requested action ends in -e: uphothe, not uphotha."
   ]
  },
  "dialogue": {
   "title": "A visitor at the door",
   "lines": [
    [
     "B",
     "Uxolo! Ingaba ungaluvula ucango?",
     "Excuse me! Could you open the door?"
    ],
    [
     "A",
     "Ngubani lo?",
     "Who is this?"
    ],
    [
     "B",
     "NguJoe Carlton lo. Ingaba ndingasebenzisa ifowuni yakho?",
     "This is Joe Carlton. Can I maybe use your phone?"
    ],
    [
     "A",
     "Kulungile. Nomvula, vula ucango!",
     "All right. Nomvula, open the door!"
    ],
    [
     "B",
     "Enkosi kakhulu.",
     "Thank you very much."
    ],
    [
     "A",
     "Wamkelekile. Hlala phantsi.",
     "Welcome. Sit down."
    ]
   ],
   "qs": [
    {
     "q": "What does the visitor want to use?",
     "a": [
      "the phone",
      "a phone"
     ]
    },
    {
     "q": "Who gets the plain command to open the door?",
     "a": [
      "Nomvula"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two notes, 50–80 words in all. In the first, thank your father for his letter and ask him to buy you a new uniform and a shirt. In the second, introduce yourself to a neighbour you hardly know, Mr Johnson, and ask whether you can use his phone, whether he can open the door in the evening, and to see him tomorrow.",
   "sub": "A good answer uses ndicela u-…-e with the parent, and a title and Ingaba questions with the neighbour.",
   "use": [
    "undithengele",
    "ungaluvula"
   ],
   "model": [
    "Molo, Tata. Enkosi kakhulu ngeleta yakho. Ileta yakho ifike kwangexesha. Ndicela undithengele iyunifomu entsha. Ndicela undithengele nehempe. Enkosi, Tata. Sobonana ngomso. Uxolo, Mnumzana Johnson. Igama lam nguJabu. Ndivela eBhayi, ndifike kusasa. Ndilapha iintsuku ezimbalwa. Ndisebenza esibhedlele. Ingaba ndingasebenzisa ifowuni yakho? Ingaba ungaluvula ucango ngokuhlwa? Nceda, ndifuna ukukubona ngomso. Enkosi kakhulu. Sala kakuhle.",
    "The register changes with the reader: ndicela for the father, title and ingaba for the neighbour."
   ]
  },
  "situations": [
   {
    "prompt": "You are eating with your friend’s parents, whom you have just met. You need the salt. Ask for it.",
    "criteria": [
     "Asks with Ingaba unga- rather than a bare command",
     "Puts the second verb in the -e form: ugqithise"
    ],
    "model": [
     "Ingaba unganceda ugqithise ityuwa?",
     "Could you please pass the salt?"
    ],
    "evidence": [
     "Ingaba ungaluvula ucango?",
     "Could you open the door?"
    ]
   },
   {
    "prompt": "Your hands are full and your little brother is standing next to the door. Tell him to open it.",
    "criteria": [
     "Uses the plain command",
     "Does not add a formal title"
    ],
    "model": [
     "Vula ucango.",
     "Open the door."
    ],
    "evidence": [
     "Vula umlomo wakho!",
     "Open your mouth!"
    ]
   },
   {
    "prompt": "In a shop you want to try on some shoes. You do not know the shopkeeper. Ask for permission.",
    "criteria": [
     "Begins with nceda or ndicela",
     "Uses undivumele ending in -e",
     "Does not use a bare command"
    ],
    "model": [
     "Nceda undivumele ndizilinganise.",
     "Please let me try them on."
    ],
    "evidence": [
     "Nceda uvale ifestile.",
     "Please close the window."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal address: one person, a group, an official",
  "goal": "Address one person or several with the right form, and make a request casual, polite or tentative.",
  "can": [
   "Contrast u- and ni-: Uvela phi? / Nivela phi?",
   "Contrast Mamela and Mamelani",
   "Make a request tentative with Bendifuna ukubuza nokuba … na"
  ],
  "words": [
   [
    "mamela",
    "listen! (to one person)",
    "v"
   ],
   [
    "mamelani",
    "listen! (to several people)",
    "v"
   ],
   [
    "uvela",
    "you come from (one person)",
    "v"
   ],
   [
    "nivela",
    "you come from (several people)",
    "v"
   ],
   [
    "enithetha",
    "that you are talking (several people)",
    "v"
   ],
   [
    "ngayo",
    "about it",
    "phrase"
   ],
   [
    "sijongeni",
    "look at us! (to several people)",
    "v"
   ],
   [
    "uniphathele",
    "has brought you (several people)",
    "v"
   ],
   [
    "umzukulwana",
    "grandchild",
    "n"
   ],
   [
    "iilekese",
    "sweets",
    "n"
   ],
   [
    "ningathathi",
    "do not take (to several people)",
    "v"
   ],
   [
    "iinkuni",
    "firewood",
    "n"
   ],
   [
    "siyancokola",
    "we are chatting",
    "v"
   ],
   [
    "ukuncokola",
    "to chat",
    "v"
   ],
   [
    "bekumnandi",
    "it was nice",
    "phrase"
   ],
   [
    "wamkelekile",
    "welcome (to one person)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Addressing one or many, close or distant",
   "summary": "U- speaks to one person and ni- to several: Uvela phi? / Nivela phi? (Where do you come from?)",
   "body": [
    "**How many people?** The English “you” hides a choice. To one person: **Uvela phi?** To several: **Nivela phi?** Commands add **-ni** for a group: **Mamela** to one, **Mamelani** to several, and **Sijongeni!** (Look at us!). The negative command to a group has ni- too: **Ningathathi nenye into ehlathini ngaphandle kweenkuni** (Do not take anything from the forest except the wood).",
    "**How close are they?** The number does not settle the tone. **Hey, yintoni enithetha ngayo?** (Hey, what are you guys talking about?) is for friends. To people you do not know, open with **Molweni** or **Uxolo** instead of Hey.",
    "**How big is the request?** **Ndifuna …** states a want. **Nceda, ndifuna ukukubona** (I’d like to see you, please) softens it. **Bendifuna ukubuza nokuba ndingahlala na nawe iintsuku ezimbalwa** (I was wondering if you’d let me stay with you for a few days) puts the wish in the past with **be-** and asks indirectly with **nokuba … na**, which leaves the listener free to refuse.",
    "An earlier unit gave Yizani! as a plural and polite command. This unit practises ni- and -ni with several people; show respect to one person with Uxolo, a title such as Mnumzana, and the softer request."
   ],
   "ex": [
    [
     "Uvela phi?",
     "Where do you come from?"
    ],
    [
     "Nivela phi?",
     "Where do you come from?"
    ],
    [
     "Mamelani.",
     "Listen."
    ],
    [
     "Hey, yintoni enithetha ngayo?",
     "Hey, what are you guys talking about?"
    ],
    [
     "Nceda, ndifuna ukukubona.",
     "I'd like to see you, please."
    ],
    [
     "Bendifuna ukubuza nokuba ndingahlala na nawe iintsuku ezimbalwa.",
     "I was wondering if you'd let me stay with you for a few days."
    ]
   ],
   "drills": [
    [
     "Ask one person in Xhosa: Where do you come from?",
     [
      "Uvela phi?"
     ]
    ],
    [
     "Ask a group in Xhosa: Where do you come from?",
     [
      "Nivela phi?"
     ]
    ],
    [
     "Tell a group in Xhosa: Listen.",
     [
      "Mamelani."
     ]
    ],
    [
     "Tell one person in Xhosa: Listen.",
     [
      "Mamela."
     ]
    ],
    [
     "Say politely in Xhosa, with nceda: I’d like to see you, please.",
     [
      "Nceda, ndifuna ukukubona."
     ]
    ],
    [
     "Ask tentatively in Xhosa (begin with Bendifuna): I was wondering if you’d let me stay with you for a few days.",
     [
      "Bendifuna ukubuza nokuba ndingahlala na nawe iintsuku ezimbalwa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking an older host for a bed",
   "lines": [
    [
     "A",
     "Molweni. Nivela phi?",
     "Hello, everyone. Where do you come from?"
    ],
    [
     "B",
     "Molo. Ndivela eBhayi, ndifike kusasa.",
     "Hello. I come from P.E.; I arrived this morning."
    ],
    [
     "A",
     "Wamkelekile. Singabantu abadala apha kwaye siyancokola.",
     "Welcome. We are old people here and we’re chatting."
    ],
    [
     "B",
     "Uxolo. Bendifuna ukubuza nokuba ndingahlala na nawe iintsuku ezimbalwa.",
     "Excuse me. I was wondering if you’d let me stay with you for a few days."
    ],
    [
     "A",
     "Kulungile. Umzukulwana wam uniphathele ezi lekese.",
     "All right. My grandchild has brought you all these sweets."
    ],
    [
     "B",
     "Enkosi kakhulu. Bekumnandi ukuncokola nawe.",
     "Thank you very much. It was nice chatting with you."
    ]
   ],
   "qs": [
    {
     "q": "Does A first speak to one visitor or to several?",
     "a": [
      "several",
      "a group"
     ]
    },
    {
     "q": "What does B ask for?",
     "a": [
      "to stay for a few days",
      "a place to stay"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A group of visitors you have never met arrives at your community hall. Greet them all and ask where they come from.",
    "criteria": [
     "Greets the group with Molweni, not Molo or Hey",
     "Uses ni- for several people"
    ],
    "model": [
     "Molweni. Nivela phi?",
     "Hello, everyone. Where do you come from?"
    ],
    "evidence": [
     "Nivela phi?",
     "Where do you come from?"
    ]
   },
   {
    "prompt": "Your close friends are laughing together on a bench. Walk up and ask casually what they are talking about.",
    "criteria": [
     "Uses a casual opening such as Hey",
     "Uses the ni- form because there are several friends"
    ],
    "model": [
     "Hey, yintoni enithetha ngayo?",
     "Hey, what are you guys talking about?"
    ],
    "evidence": [
     "Hey, yintoni enithetha ngayo?",
     "Hey, what are you guys talking about?"
    ]
   },
   {
    "prompt": "You are visiting an older man you respect, and you need a place to sleep for a few days. Raise it carefully.",
    "criteria": [
     "Opens with Uxolo",
     "Uses tentative Bendifuna ukubuza instead of Ndifuna",
     "Speaks to one person: nawe"
    ],
    "model": [
     "Uxolo. Bendifuna ukubuza nokuba ndingahlala na nawe iintsuku ezimbalwa.",
     "Excuse me. I was wondering if you’d let me stay with you for a few days."
    ],
    "evidence": [
     "Bendifuna ukubuza nokuba ndingahlala na nawe iintsuku ezimbalwa.",
     "I was wondering if you'd let me stay with you for a few days."
    ]
   },
   {
    "prompt": "At a government office one official, Mr Smith, is passing your chair. Stop him and say that you would like to see him.",
    "criteria": [
     "Uses Uxolo and the title Mnumzana",
     "Softens the wish with nceda",
     "Uses the form for one person: ukukubona"
    ],
    "model": [
     "Uxolo, Mnumzana Smith. Nceda, ndifuna ukukubona.",
     "Excuse me, Mr Smith. I’d like to see you, please."
    ],
    "evidence": [
     "Nceda, ndifuna ukukubona.",
     "I'd like to see you, please."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Wacela … ukuba: reporting requests, orders and decisions",
  "goal": "Report what someone asked, ordered, insisted on or decided.",
  "can": [
   "Report a request with wacela … ukuba + -e",
   "Report orders with wayalela and wathuma",
   "Report a decision with -gqiba ekubeni"
  ],
  "words": [
   [
    "wacela",
    "he or she asked, requested",
    "v"
   ],
   [
    "abakhwelise",
    "(that) he take them aboard",
    "v"
   ],
   [
    "isikhephe",
    "boat",
    "n"
   ],
   [
    "umlambo",
    "river",
    "n"
   ],
   [
    "wathuma",
    "he or she sent",
    "v"
   ],
   [
    "ingxolo",
    "noise",
    "n"
   ],
   [
    "wayalela",
    "he or she instructed",
    "v"
   ],
   [
    "bagoduke",
    "(that) they go home",
    "v"
   ],
   [
    "wagqiba ekubeni",
    "he or she decided to",
    "phrase"
   ],
   [
    "wanyanzela",
    "he or she insisted",
    "v"
   ],
   [
    "wamema",
    "he or she invited",
    "v"
   ],
   [
    "wabuza",
    "he or she asked (a question)",
    "v"
   ],
   [
    "wavuma",
    "he or she agreed",
    "v"
   ],
   [
    "uyala",
    "he or she refuses",
    "v"
   ],
   [
    "abize",
    "(that) he call",
    "v"
   ],
   [
    "isaqhwithi",
    "storm",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported requests, orders and decisions",
   "summary": "The action asked for follows ukuba and ends in -e: Wayalela abantwana abancinci ukuba bagoduke. (She instructed the small children to go home.)",
   "body": [
    "English reports a request with “to”: “asked him to call”. IsiXhosa uses **ukuba** and a verb with its own subject, ending in **-e**: **wacela undlovu ukuba abize amasele** (asked the elephant to call the frogs). The a- of **abize** is the elephant; the king did the asking.",
    "Orders and pressure work the same way: **Wayalela abantwana abancinci ukuba bagoduke** (She instructed the small children to go home); **u-Akitela wanyanzela ukuba bahambe** (Akitela insisted that they should move).",
    "A decision uses **-gqiba ekubeni**, and the next verb ends in -e again: **Ugqiba ekubeni aye ekhaya nenja yakhe** (He decides to go home with his dog).",
    "Keep **wacela** (requested) apart from **wabuza** (asked a question). A reported yes/no question has ukuba … **na**: **UKhozi wabuza kuSikhukukazi ukuba angakwazi na naye ukwenza loo nto** (Eagle asked Hen whether he could do the same)."
   ],
   "ex": [
    [
     "Wayalela abantwana abancinci ukuba bagoduke.",
     "She instructed the small children to go home."
    ],
    [
     "UTrevor wacela uKategga ukuba abakhwelise kwisikhephe sakhe abawelise umlambo.",
     "Trevor asked Kategga to row them across the river."
    ],
    [
     "Ukumkani uNgonyama wacela undlovu ukuba abize amasele azotya izinambuzane.",
     "King Lion asked the elephant to call the frogs to come and eat the insects."
    ],
    [
     "Kodwa u-Akitela wanyanzela ukuba bahambe, bamshiye umama kaLodipo.",
     "But Akitela insisted that they should move and leave the old woman alone."
    ],
    [
     "Ugqiba ekubeni aye ekhaya nenja yakhe.",
     "He decides to go home with his dog."
    ],
    [
     "UKhozi wabuza kuSikhukukazi ukuba angakwazi na naye ukwenza loo nto.",
     "Eagle asked Hen whether he could do the same."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: She instructed the small children to go home.",
     [
      "Wayalela abantwana abancinci ukuba bagoduke."
     ]
    ],
    [
     "Say in Xhosa: He decides to go home with his dog.",
     [
      "Ugqiba ekubeni aye ekhaya nenja yakhe."
     ]
    ],
    [
     "Complete: Ukumkani uNgonyama wacela undlovu ukuba ___ amasele. (call)",
     [
      "abize"
     ]
    ],
    [
     "Complete: UTrevor ___ uKategga ukuba abakhwelise kwisikhephe sakhe. (asked, requested)",
     [
      "wacela"
     ]
    ],
    [
     "Complete: UKhozi ___ kuSikhukukazi ukuba angakwazi na naye ukwenza loo nto. (asked a question)",
     [
      "wabuza"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The king and the noise",
   "lines": [
    [
     "A",
     "Wenza ntoni ukumkani uNgonyama?",
     "What did King Lion do?"
    ],
    [
     "B",
     "Wathuma izilwanyana zakhe ukuba ziyokuphelisa ingxolo eyayisechibini apha ehlathini.",
     "He sent his animals to stop the noise coming from a small lake in the bush."
    ],
    [
     "A",
     "Kwenzeka ntoni?",
     "What happened?"
    ],
    [
     "B",
     "Kodwa zange ziphumelele.",
     "But they did not succeed!"
    ],
    [
     "A",
     "Wacela ntoni ke ukumkani?",
     "So what did the king ask for?"
    ],
    [
     "B",
     "Ukumkani uNgonyama wacela undlovu ukuba abize amasele azotya izinambuzane.",
     "King Lion asked the elephant to call the frogs to come and eat the insects."
    ]
   ],
   "qs": [
    {
     "q": "What did the king want to stop?",
     "a": [
      "the noise",
      "noise"
     ]
    },
    {
     "q": "Why were the frogs called?",
     "a": [
      "to eat the insects",
      "to eat insects"
     ]
    }
   ]
  },
  "text": {
   "title": "Ikumkani uKayanja nentombi yakhe",
   "kind": "Story",
   "paras": [
    [
     "Kudala-dala kwaye kukho ikumkani egama layo linguKayanja. U-Apenyo wayeyinkosazana entle, kangangokuba onke amadoda ayefuna ukumtshata. Kodwa ukumkani uKayanja wayefuna ilobola exabisa kakhulu ngentombi yakhe.",
     "Long, long ago there was a king called Kayanja. Princess Apenyo was such a beautiful young woman that every man wanted to marry her. But king Kayanja demanded a very high bride price for the princess."
    ],
    [
     "UTrevor wayelisoka likankosazana u-Apenyo. Kwakusiza isaqhwithi esikhulukazi.",
     "Trevor was princess Apenyo's boyfriend. A heavy storm was coming."
    ],
    [
     "UKategga umqhubi wesikhephe wayesabophelela isikhephe sakhe ngelixa aba bathandanayo befika kuye. UTrevor wacela uKategga ukuba abakhwelise kwisikhephe sakhe abawelise umlambo.",
     "Kategga the boatman was mooring his boat when the young couple approached him. Trevor asked Kategga to row them across the river."
    ]
   ],
   "qs": [
    {
     "q": "What did the king demand?",
     "a": [
      "a very high bride price",
      "a high bride price",
      "a bride price"
     ]
    },
    {
     "q": "What did Trevor ask the boatman to do?",
     "a": [
      "take them across the river",
      "row them across the river"
     ]
    },
    {
     "q": "What weather was coming?",
     "a": [
      "a storm",
      "a heavy storm"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "In 70–100 words, retell two short folk tales in which somebody sends, asks, agrees or decides. Report at least three requests, orders or questions.",
   "sub": "A good answer uses wathuma or wacela with ukuba and keeps clear who asks and who acts.",
   "use": [
    "wathuma",
    "ingxolo",
    "wacela"
   ],
   "model": [
    "Kudala-dala, umnumzana uNgonyama wayengukumkani wehlathi. Wathuma izilwanyana zakhe ukuba ziyokuphelisa ingxolo eyayisechibini apha ehlathini. Kodwa zange ziphumelele. Indlovu leyo yathunywa ukuba iyokugada. Kodwa emva kwenyanga, babona izinambuzane ezininzi entsimini yabo. Ukumkani uNgonyama wacela undlovu ukuba abize amasele azotya izinambuzane. Waze ukumkani waxelela zonke izilwanyana ukuba zisoloko zisenza ngqo into ayithethileyo. Kudala-dala, uSikhukukazi noKhozi babengabahlobo. UKhozi wabuza kuSikhukukazi, “Uphi omnye umlenze wakho?” UKhozi wabuza kuSikhukukazi ukuba angakwazi na naye ukwenza loo nto. USikhukukazi wavuma. UKhozi wangcileza ngomlenze omnye wade wayokufika ekhaya.",
    "Each request names the one asked and then, after ukuba, the action."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kangangokuba: so … that, and that is why",
  "goal": "Link a quality to its result, and look back from a result to its cause.",
  "can": [
   "Join a description to its result with kangangokuba",
   "Look back at a cause with Yiyo loo nto",
   "Say what something was able to do: yayinokukwazi uku-"
  ],
  "words": [
   [
    "kangangokuba",
    "so much so that",
    "conj"
   ],
   [
    "ilizwi",
    "voice",
    "n"
   ],
   [
    "lalimnandi",
    "it was sweet, pleasant (said of ilizwi)",
    "v"
   ],
   [
    "impumlo",
    "nose",
    "n"
   ],
   [
    "yayinde",
    "it was long (said of impumlo)",
    "v"
   ],
   [
    "yayinokukwazi",
    "it was able to (said of impumlo)",
    "v"
   ],
   [
    "iziqhamo",
    "fruit",
    "n"
   ],
   [
    "emasebeni",
    "on the branches",
    "n"
   ],
   [
    "umqolo",
    "back (of the body)",
    "n"
   ],
   [
    "inkosazana",
    "princess",
    "n"
   ],
   [
    "ukumtshata",
    "to marry her or him",
    "v"
   ],
   [
    "yiyo loo nto",
    "that is why",
    "phrase"
   ],
   [
    "esoloko",
    "always (doing)",
    "v"
   ],
   [
    "amantshontsho",
    "chicks",
    "n"
   ],
   [
    "iindlovu",
    "elephants",
    "n"
   ],
   [
    "intombi",
    "daughter; young woman",
    "n"
   ]
  ],
  "grammar": {
   "title": "Result clauses: kangangokuba and yiyo loo nto",
   "summary": "Kangangokuba joins a quality to what it led to: Impumlo yalo yayinde kangangokuba … (Her nose was so long that …)",
   "body": [
    "English wraps the quality in “so … that”. IsiXhosa states it plainly and then adds **kangangokuba**: **Ilizwi likaNangila lalimnandi kangangokuba iziporho zamcela …** (Nangila’s voice was so sweet that the spirits asked her …). In these sentences no separate word for “so” comes before the quality.",
    "A full clause with its own subject follows: **kangangokuba onke amadoda ayefuna ukumtshata** (so that all the men wanted to marry her).",
    "If the result is an ability, use **-nokukwazi**: **yayinokukwazi ukukha iziqhamo** (it was able to pick fruit).",
    "To start from the result instead, begin a new sentence with **Yiyo loo nto** (that is why). The verb for uKhozi then takes e-, as after kutheni: **Yiyo loo nto, uKhozi esoloko ekhangela amantshontsho** (That is why Eagle is always looking out for chicks). Where nothing is stressed, **ngoko ke** is enough: **UNonkungu wayesoyika ngoko ke wavuma** (Nonkungu was afraid, so she agreed)."
   ],
   "ex": [
    [
     "Impumlo yalo yayinde kangangokuba yayinokukwazi ukukha iziqhamo emasebeni aphezulu emithi.",
     "Her nose was so long she could pick fruit from high branches."
    ],
    [
     "Impumlo yalo yayinde kangangokuba yayinokukwazi nokuhlamba umqolo walo ngamanzi.",
     "Her nose was so long she could shower her back with water."
    ],
    [
     "U-Apenyo wayeyinkosazana entle, kangangokuba onke amadoda ayefuna ukumtshata.",
     "Princess Apenyo was such a beautiful young woman that every man wanted to marry her."
    ],
    [
     "Ilizwi likaNangila lalimnandi kangangokuba iziporho zamcela ukuba aziculele aphindaphinde amatyeli amaninzi.",
     "Nangila's voice was so sweet that the spirits asked her to sing for them again and again."
    ],
    [
     "Yiyo loo nto, uKhozi esoloko ekhangela amantshontsho kaSikhukukazi.",
     "That is why Eagle is always looking out for Hen’s chicks."
    ],
    [
     "UNonkungu wayesoyika ngoko ke wavuma.",
     "Nonkungu was afraid, so she agreed."
    ]
   ],
   "drills": [
    [
     "Complete: U-Apenyo wayeyinkosazana entle, ___ onke amadoda ayefuna ukumtshata. (so much so that)",
     [
      "kangangokuba"
     ]
    ],
    [
     "Complete: ___, uKhozi esoloko ekhangela amantshontsho kaSikhukukazi. (That is why; three words)",
     [
      "Yiyo loo nto"
     ]
    ],
    [
     "Complete: Ilizwi likaNangila ___ kangangokuba iziporho zamcela ukuba aziculele. (was sweet)",
     [
      "lalimnandi"
     ]
    ],
    [
     "Say in Xhosa: Nonkungu was afraid, so she agreed. (ngoko ke)",
     [
      "UNonkungu wayesoyika ngoko ke wavuma."
     ]
    ],
    [
     "Say in Xhosa: Her nose was so long she could pick fruit from high branches. (begin: Impumlo yalo)",
     [
      "Impumlo yalo yayinde kangangokuba yayinokukwazi ukukha iziqhamo emasebeni aphezulu emithi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "How the elephants got their trunks",
   "lines": [
    [
     "A",
     "Ngenye imini kwazalwa ithole lendlovu.",
     "One day a baby elephant was born."
    ],
    [
     "B",
     "Lalinomdla ngayo yonke into.",
     "She was curious about everything."
    ],
    [
     "A",
     "Kwenzeka ntoni?",
     "What happened?"
    ],
    [
     "B",
     "Ngenene ithole lendlovu lalandela unomyayi ukuya emlanjeni.",
     "So the baby elephant followed Crow down to the river."
    ],
    [
     "A",
     "Kwenzeka ntoni emlanjeni?",
     "What happened at the river?"
    ],
    [
     "B",
     "Impumlo yalo yayinde kangangokuba yayinokukwazi ukukha iziqhamo emasebeni aphezulu emithi.",
     "Her nose became so long that she could pick fruit from high branches."
    ],
    [
     "A",
     "Ukusukela ngaloo mini, zonke iindlovu zaba nemiboko emide eluncedo.",
     "From that day, all elephants had long and useful trunks."
    ]
   ],
   "qs": [
    {
     "q": "Whom did the baby elephant follow to the river?",
     "a": [
      "Crow",
      "the crow"
     ]
    },
    {
     "q": "What could she do with her long nose?",
     "a": [
      "pick fruit",
      "pick fruit from high branches"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ngabafazi bodwa abathengisa iziqhamo: putting the focus on one person or thing",
  "goal": "Stress who did something, or that it is only one thing, with “it is … who”.",
  "can": [
   "Focus a person with ng- and a relative verb: ngabafazi … abathengisa",
   "Limit with bodwa and kuphela",
   "Praise with ungoyena …"
  ],
  "words": [
   [
    "ngabafazi",
    "it is women",
    "phrase"
   ],
   [
    "bodwa",
    "only, alone (said of people)",
    "adj"
   ],
   [
    "abathengisa",
    "who sell",
    "v"
   ],
   [
    "ekuhlaleni",
    "in the community",
    "n"
   ],
   [
    "batsho",
    "they say so",
    "v"
   ],
   [
    "kuphela",
    "only",
    "adv"
   ],
   [
    "inye",
    "there is one (said of into)",
    "phrase"
   ],
   [
    "endiyicela",
    "that I ask for",
    "v"
   ],
   [
    "owayencedisa",
    "who was helping",
    "v"
   ],
   [
    "ungoyena",
    "he or she is the most …",
    "phrase"
   ],
   [
    "msasazi",
    "broadcaster, DJ (after ungoyena)",
    "n"
   ],
   [
    "obalaseleyo",
    "outstanding, best (said of a person)",
    "adj"
   ],
   [
    "oza kuhlawula",
    "who is going to pay",
    "phrase"
   ],
   [
    "akancami",
    "he or she does not give up",
    "v"
   ],
   [
    "ngononophelo",
    "carefully",
    "adv"
   ],
   [
    "esitendini",
    "at the stall",
    "n"
   ]
  ],
  "grammar": {
   "title": "It is … who: focus with ng- and a relative",
   "summary": "Put the focused person first with ng- and follow with a relative verb: Ngubani oza kuhlawula? (Who will pay?)",
   "body": [
    "English can stress a word with the voice alone. IsiXhosa often changes the sentence: the stressed noun comes first with “it is”, and the rest becomes a relative. **Ngabafazi bodwa abathengisa iziqhamo** is literally “it is women only who sell fruit”.",
    "You know the pattern from questions: **Ngubani oza kuhlawula?** (Who will pay?) is literally “it is who, who is going to pay?”.",
    "“Only” is **bodwa** for people in the plural, as with abafazi above, or **kuphela**, which does not change: **yayinguye kuphela owayencedisa umama kaLodipo** (she was the only one who helped Lodipo’s mother); **Inye kuphela into endiyicela kuwe** (Only one thing I beg of you).",
    "For “the most”, use **ungoyena** and a noun without its first vowel: **Ungoyena msasazi ndimthandayo kunabo bonke** (He is my favourite radio DJ). Compare the description **Ungumdlali wesoka obalaseleyo** (He is the best soccer player)."
   ],
   "ex": [
    [
     "“Ekuhlaleni, ngabafazi bodwa abathengisa iziqhamo,” batsho abantu.",
     "\"In our community, only women sell fruit,\" people say."
    ],
    [
     "Ngubani oza kuhlawula?",
     "Who will pay?"
    ],
    [
     "Unkosikazi kaLodipo wokuqala, u-Akai, yayinguye kuphela owayencedisa umama kaLodipo owayengasaboni.",
     "Lodipo's first wife, Akai, was the only one who helped his blind mother."
    ],
    [
     "“Inye kuphela into endiyicela kuwe,” yatsho kunkosikazi yayo.",
     "\"Only one thing I beg of you,\" he said to his wife."
    ],
    [
     "Ungoyena msasazi ndimthandayo kunabo bonke.",
     "He is my favourite radio DJ."
    ],
    [
     "Ungumdlali wesoka obalaseleyo esikolweni sam.",
     "He is the best soccer player at my school."
    ]
   ],
   "drills": [
    [
     "Ask in Xhosa: Who will pay?",
     [
      "Ngubani oza kuhlawula?"
     ]
    ],
    [
     "Complete: Ekuhlaleni, ngabafazi ___ abathengisa iziqhamo. (only: the form that agrees with abafazi)",
     [
      "bodwa"
     ]
    ],
    [
     "Complete: Inye ___ into endiyicela kuwe. (only)",
     [
      "kuphela"
     ]
    ],
    [
     "Say in Xhosa: He is my favourite radio DJ. (begin: Ungoyena)",
     [
      "Ungoyena msasazi ndimthandayo kunabo bonke."
     ]
    ],
    [
     "Say in Xhosa: He is the best soccer player at my school. (begin: Ungumdlali)",
     [
      "Ungumdlali wesoka obalaseleyo esikolweni sam."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nobody buys Tom’s bananas",
   "lines": [
    [
     "A",
     "UTom uya emarikeni uyothengisa iibhanana.",
     "Tom goes to the market to sell bananas."
    ],
    [
     "B",
     "Ingaba abantu bathenga iibhanana zikaTom?",
     "Do people buy Tom’s bananas?"
    ],
    [
     "A",
     "Kodwa akukho mntu ozithengayo iibhanana zikaTom.",
     "But no one is buying Tom's bananas."
    ],
    [
     "B",
     "Kutheni?",
     "Why?"
    ],
    [
     "A",
     "“Ekuhlaleni, ngabafazi bodwa abathengisa iziqhamo,” batsho abantu.",
     "\"In our community, only women sell fruit,\" people say."
    ],
    [
     "B",
     "UTom wenza ntoni ngoku?",
     "What does Tom do now?"
    ],
    [
     "A",
     "Kodwa uTom akancami.",
     "But Tom does not give up."
    ]
   ],
   "qs": [
    {
     "q": "Who usually sells fruit in this community?",
     "a": [
      "women",
      "only women"
     ]
    },
    {
     "q": "Does Tom give up?",
     "a": [
      "no"
     ]
    }
   ]
  },
  "text": {
   "title": "UTom, umthengisi webhanana",
   "kind": "Story",
   "paras": [
    [
     "UTom uya emarikeni uyothengisa iibhanana. Kodwa akukho mntu ozithengayo iibhanana zikaTom. Bakhetha ukuthenga iziqhamo ebafazini.",
     "Tom goes to the market to sell bananas. But no one is buying Tom's bananas. They prefer to buy fruit from women."
    ],
    [
     "“Ekuhlaleni, ngabafazi bodwa abathengisa iziqhamo,” batsho abantu. Kodwa uTom akancami.",
     "\"In our community, only women sell fruit,\" people say. But Tom does not give up."
    ],
    [
     "Lo mfazi uthenga iibhanana. Abantu abaninzi beza esitendini. UTom ubala imali ayenzileyo. Aze uTom athenge isepha, iswekile, nesonka.",
     "This woman buys the bananas. More people come to the stall. Tom counts the money he earned. Then Tom buys soap, sugar, and bread."
    ]
   ],
   "qs": [
    {
     "q": "From whom do people prefer to buy fruit?",
     "a": [
      "women",
      "from women"
     ]
    },
    {
     "q": "Who buys bananas before more people come?",
     "a": [
      "a woman",
      "the woman"
     ]
    },
    {
     "q": "Name one thing Tom buys at the end.",
     "a": [
      "soap",
      "sugar",
      "bread"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Wayesele esithathile isigqibo: background and events in a story",
  "goal": "Tell a story in which some things happen in order and others are already under way or already done.",
  "can": [
   "Move the story on with wa-: Walinda wabukela",
   "Give the background with forms such as wayeyintombazana and babelindele",
   "Say what had already happened with wayesele and zazisele"
  ],
  "words": [
   [
    "isilonda",
    "wound, sore",
    "n"
   ],
   [
    "emlenzeni",
    "on the leg",
    "n"
   ],
   [
    "uyise",
    "his or her father",
    "n"
   ],
   [
    "elalini",
    "in the village",
    "n"
   ],
   [
    "iziporho",
    "ghosts, spirits",
    "n"
   ],
   [
    "echibini",
    "in the lake",
    "n"
   ],
   [
    "wantywilela",
    "he or she dived",
    "v"
   ],
   [
    "enyeleni",
    "on the shore, on the bank",
    "n"
   ],
   [
    "wayesele",
    "he or she had already",
    "v"
   ],
   [
    "esithathile",
    "having taken it (said of isigqibo)",
    "v"
   ],
   [
    "isigqibo",
    "decision",
    "n"
   ],
   [
    "zazisele",
    "they had already (said of iziporho)",
    "v"
   ],
   [
    "zivukile",
    "awake (said of iziporho)",
    "v"
   ],
   [
    "babelindele",
    "they were waiting for",
    "v"
   ],
   [
    "ukubuya",
    "to return; the return",
    "v"
   ],
   [
    "walinda",
    "he or she waited",
    "v"
   ],
   [
    "wabukela",
    "he or she watched",
    "v"
   ]
  ],
  "grammar": {
   "title": "Foreground, background and “had already”",
   "summary": "Events take wa-, background takes waye- forms, and wayesele marks what was already done: uNangila wayesele esithathile isigqibo (Nangila had already made the decision).",
   "body": [
    "**Events** that carry the story forward are short past forms, one after another: **Walinda wabukela** (She waited and watched).",
    "**Background** is what was going on or was true at the time: **UNangila wayeyintombazana entle** (Nangila was a beautiful girl), **Bonke abantu babelindele ukubuya kukaNangila** (Everyone was waiting for Nangila to return). These forms do not move the clock.",
    "**Already done** combines the background with **sele**: **uNangila wayesele esithathile isigqibo** (Nangila had made up her mind). With the spirits the same form is **zazisele zivukile** (they were already awake).",
    "**Ngelixa** (while) ties two lines together: **Iziporho zazisele zivukile ngelixa uNangila efika enyeleni yechibi** (When Nangila reached the shore the spirits were awake). Note **efika**, not ufika, after ngelixa."
   ],
   "ex": [
    [
     "Walinda wabukela.",
     "She waited and watched."
    ],
    [
     "Bonke abantu babelindele ukubuya kukaNangila.",
     "Everyone was waiting for Nangila to return."
    ],
    [
     "Kodwa uNangila wayesele esithathile isigqibo, engasenakubuya ngamva.",
     "But Nangila had made up her mind."
    ],
    [
     "Kwathi xa sele zilele zonke, uNangila wantywilela echibini.",
     "Once the spirits were all sleeping Nangila dived into the lake."
    ],
    [
     "Iziporho zazisele zivukile ngelixa uNangila efika enyeleni yechibi.",
     "When Nangila reached the shore the spirits were awake."
    ],
    [
     "UNangila wayeyintombazana entle.",
     "Nangila was a beautiful girl."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: She waited and watched.",
     [
      "Walinda wabukela."
     ]
    ],
    [
     "Say in Xhosa: Everyone was waiting for Nangila to return.",
     [
      "Bonke abantu babelindele ukubuya kukaNangila."
     ]
    ],
    [
     "Complete: Kodwa uNangila ___ esithathile isigqibo. (had already)",
     [
      "wayesele"
     ]
    ],
    [
     "Complete: Iziporho ___ zivukile ngelixa uNangila efika enyeleni yechibi. (were already)",
     [
      "zazisele"
     ]
    ],
    [
     "Say in Xhosa: Nangila was a beautiful girl.",
     [
      "UNangila wayeyintombazana entle."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two storytellers",
   "lines": [
    [
     "A",
     "Kudala-dala, kwakukho indoda eyayinesilonda esibi emlenzeni.",
     "Long ago, there was a man who had a very serious wound on his leg."
    ],
    [
     "B",
     "Yayingakwazi ukuma nokuhamba.",
     "He could not stand or walk."
    ],
    [
     "A",
     "Umsebenzi kaNangila yayikukunakekela uyise.",
     "Her duty was to take care of her father."
    ],
    [
     "B",
     "Amanye amadoda azama ukuya kukha eli yeza kodwa abuya elambatha.",
     "Some men tried to get the herb but returned without it."
    ],
    [
     "A",
     "Ngoko wagqiba ekubeni ayokulikha ngokwakhe eli yeza.",
     "She decided to fetch the herb herself."
    ],
    [
     "B",
     "Bonke abantu babelindele ukubuya kukaNangila.",
     "Everyone was waiting for Nangila to return."
    ]
   ],
   "qs": [
    {
     "q": "Where was the man’s wound?",
     "a": [
      "on his leg",
      "his leg"
     ]
    },
    {
     "q": "Who went to fetch the herb in the end?",
     "a": [
      "Nangila"
     ]
    }
   ]
  },
  "text": {
   "title": "UNangila echibini",
   "kind": "Story",
   "paras": [
    [
     "UNangila wakhathazeka. Ngoko wagqiba ekubeni ayokulikha ngokwakhe eli yeza. Walinda wabukela.",
     "Nangila felt worried. She decided to fetch the herb herself. She waited and watched."
    ],
    [
     "Suke iziporho zabiwa bubuthongo ngasinye ngexesha. Kwathi xa sele zilele zonke, uNangila wantywilela echibini. Iziporho zazisele zivukile ngelixa uNangila efika enyeleni yechibi.",
     "One by one, the spirits fell asleep. Once the spirits were all sleeping Nangila dived into the lake. When Nangila reached the shore the spirits were awake."
    ],
    [
     "Ukucula kwakhe kwenza ukuba iziporho ziphinde zibiwe bubuthongo. Wasuka apho wathi ngqe-e-e-e ukugoduka ephindela elalini yakhe. Emva kokunyanga isilonda sakhe ngeyeza, uyise wakwazi ukuphakama kwakhona.",
     "Her singing sent the spirits back to sleep. Then Nangila ran very fast until she got to her village. After treating his wound with the herb her father was able to stand again."
    ]
   ],
   "qs": [
    {
     "q": "When did Nangila dive into the lake?",
     "a": [
      "when the spirits were asleep",
      "once the spirits were sleeping"
     ]
    },
    {
     "q": "What sent the spirits back to sleep?",
     "a": [
      "her singing",
      "singing"
     ]
    },
    {
     "q": "What could her father do at the end?",
     "a": [
      "stand",
      "stand again"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Watsho, waphendula, wakhwaza: letting the characters speak",
  "goal": "Quote speech and thought in a story and show how it was said.",
  "can": [
   "Place watsho, waphendula or wakhwaza after the quotation",
   "Quote a thought with wacinga njalo",
   "Add manner: ethethela phantsi, enoncumo"
  ],
  "words": [
   [
    "watsho",
    "he or she said so (after a quotation)",
    "v"
   ],
   [
    "yatsho",
    "he said so (said of indoda)",
    "v"
   ],
   [
    "waphendula",
    "he or she answered",
    "v"
   ],
   [
    "laphendula",
    "it answered (said of ilitye)",
    "v"
   ],
   [
    "wakhwaza",
    "he or she shouted",
    "v"
   ],
   [
    "wacinga",
    "he or she thought",
    "v"
   ],
   [
    "wacacisa",
    "he or she explained",
    "v"
   ],
   [
    "enoncumo",
    "with a smile",
    "phrase"
   ],
   [
    "ethethela phantsi",
    "speaking in a low voice",
    "phrase"
   ],
   [
    "ejinga",
    "hanging",
    "v"
   ],
   [
    "ndirhalela",
    "I long for, I wish",
    "v"
   ],
   [
    "ndiyakholwa",
    "I believe",
    "v"
   ],
   [
    "igqwethekile",
    "it is upside down",
    "v"
   ],
   [
    "ipensile",
    "pencil",
    "n"
   ],
   [
    "ilitye",
    "stone",
    "n"
   ],
   [
    "amabali",
    "stories",
    "n"
   ]
  ],
  "grammar": {
   "title": "Speech verbs after the quotation",
   "summary": "The quotation comes first, then the verb, then the speaker: “Xhuma,” watsho uZhoola. (“Jump,” said Zhoola.)",
   "body": [
    "You already introduce speech with wathi or report it with ukuba. Stories often do the opposite: the words come first, and **watsho** (said so) follows them with the speaker last: **“Xhuma,” watsho uZhoola.** Other verbs say more: **waphendula** (answered), **wakhwaza** (shouted).",
    "The verb agrees with the speaker even though the speaker comes later or is not named: a stone (ilitye) has la-, **laphendula ilitye**; a man (indoda) has ya-, **yatsho kunkosikazi yayo** (he said to his wife).",
    "A thought can be quoted as if it were spoken, with **wacinga njalo** (so he thought): **“Yaze yantle ke la hempe,” wacinga njalo uHamisi.** The reader hears Hamisi’s own admiring words instead of a summary.",
    "Add how it was said with a second verb or a phrase beginning with e-: **watsho uMagozwe ethethela phantsi** (said Magozwe quietly), **waphendula enoncumo** (answered with a smile), **watsho uZhoola ejinga esebeni** (said Zhoola, hanging by the branch)."
   ],
   "ex": [
    [
     "“Xhuma,” watsho uZhoola.",
     "\"Jump,\" said Zhoola."
    ],
    [
     "“Andilazi, andikwazi ukufunda,” watsho uMagozwe ethethela phantsi.",
     "\"I don't know, I can't read,\" said Magozwe quietly."
    ],
    [
     "“Igama layo nguMagozwe,” waphendula enoncumo uMagozwe.",
     "\"His name is Magozwe,\" said Magozwe with a smile."
    ],
    [
     "\"Yaze yantle ke la hempe,\" wacinga njalo uHamisi.",
     "\"That is a very fine shirt,\" thinks Hamisi."
    ],
    [
     "\"Goba uze ezantsi ndizokukuxelela,\" laphendula ilitye.",
     "\"Bend down and I will tell you,\" said the stone."
    ],
    [
     "“Igqwethekile, ndiyacinga,” watsho uZhoola ejinga esebeni.",
     "\"It is upside down, I think,\" said Zhoola hanging by the branch."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: “Jump,” said Zhoola.",
     [
      "“Xhuma,” watsho uZhoola."
     ]
    ],
    [
     "Complete: “Baleka, baleka, baleka, ngokukhawuleza,” ___ uDheema. (shouted)",
     [
      "wakhwaza"
     ]
    ],
    [
     "Complete: “Goba uze ezantsi ndizokukuxelela,” ___ ilitye. (answered)",
     [
      "laphendula"
     ]
    ],
    [
     "Complete: “Andilazi, andikwazi ukufunda,” watsho uMagozwe ___. (speaking in a low voice; two words)",
     [
      "ethethela phantsi"
     ]
    ],
    [
     "Complete: “Yaze yantle ke la hempe,” ___ njalo uHamisi. (thought)",
     [
      "wacinga"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "UThomas noMagozwe",
   "lines": [
    [
     "A",
     "Lithetha ngantoni ibali?",
     "What is the story about?"
    ],
    [
     "B",
     "Lithetha ngenkwenkwana eyaba ngumqhubi weenqwelo-moya.",
     "It’s about a boy who becomes a pilot."
    ],
    [
     "A",
     "Ngubani igama layo?",
     "What is his name?"
    ],
    [
     "B",
     "Andilazi, andikwazi ukufunda.",
     "I don’t know, I can’t read."
    ],
    [
     "A",
     "Lithetha ngantoni ibali ngoku?",
     "What is the story about now?"
    ],
    [
     "B",
     "Limalunga nenkwenkwana eyaba nguTitshala.",
     "It’s about a boy who becomes a teacher."
    ],
    [
     "A",
     "Ngubani igama layo?",
     "What is his name?"
    ],
    [
     "B",
     "Igama layo nguMagozwe.",
     "His name is Magozwe."
    ]
   ],
   "qs": [
    {
     "q": "Why does Magozwe not know the first boy’s name?",
     "a": [
      "he cannot read",
      "he can’t read"
     ]
    },
    {
     "q": "What does the boy in the second story become?",
     "a": [
      "a teacher"
     ]
    }
   ]
  },
  "text": {
   "title": "UMagozwe",
   "kind": "Story",
   "paras": [
    [
     "Ngenye imini uMagozwe wathi ekhangela emigqomeni wafumana incwadi endala yamabali. Wayeyikhupha mihla le abukele imifanekiso ekuloo ncwadi. Wayengakwazi ukufunda amagama.",
     "One day while Magozwe was looking through the dustbins, he found an old tattered storybook. Every day after that he would take out the book and look at the pictures. He did not know how to read the words."
    ],
    [
     "“Lithetha ngenkwenkwana eyaba ngumqhubi weenqwelo-moya,” waphendula uMagozwe. “Andilazi, andikwazi ukufunda,” watsho uMagozwe ethethela phantsi. Waxelela uThomas ngoloyiko lwakhe.",
     "\"It's about a boy who becomes a pilot,\" replied Magozwe. \"I don't know, I can't read,\" said Magozwe quietly. He shared his fears with Thomas."
    ],
    [
     "UMagozwe waqala isikolo kwaye kwakunzima. “Limalunga nenkwenkwana eyaba nguTitshala,” waphendula uMagozwe. “Igama layo nguMagozwe,” waphendula enoncumo uMagozwe.",
     "Magozwe started school and it was difficult. \"It's about a boy who becomes a teacher,\" replied Magozwe. \"His name is Magozwe,\" said Magozwe with a smile."
    ]
   ],
   "qs": [
    {
     "q": "Where did Magozwe find the book?",
     "a": [
      "in the dustbins",
      "in a dustbin"
     ]
    },
    {
     "q": "What did he look at every day?",
     "a": [
      "the pictures",
      "pictures"
     ]
    },
    {
     "q": "How did he give the name in the last line?",
     "a": [
      "with a smile",
      "smiling"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ixesha liyabaleka: proverbs, idioms and sound-picture words",
  "goal": "Understand and use a proverb, some figurative expressions and words that paint a sound or manner.",
  "can": [
   "Quote Umntu ngumntu ngabantu and Ixesha liyabaleka",
   "Understand zabiwa bubuthongo (were “stolen” by sleep)",
   "Use ngokuthe cwaka and ngqo"
  ],
  "words": [
   [
    "liyabaleka",
    "it runs (said of ixesha)",
    "v"
   ],
   [
    "ngumntu",
    "is a person",
    "phrase"
   ],
   [
    "ngabantu",
    "through people, by people",
    "phrase"
   ],
   [
    "zabiwa",
    "they were stolen (said of iziporho)",
    "v"
   ],
   [
    "bubuthongo",
    "by sleep",
    "n"
   ],
   [
    "ngokuthe cwaka",
    "quietly, in silence",
    "phrase"
   ],
   [
    "ngqo",
    "exactly, directly",
    "adv"
   ],
   [
    "ngokuthe ngqo",
    "directly",
    "phrase"
   ],
   [
    "ukugoduka",
    "to go home",
    "v"
   ],
   [
    "yimincili",
    "from excitement",
    "phrase"
   ],
   [
    "bozela",
    "they dozed off",
    "v"
   ],
   [
    "babekulangazelela",
    "they were longing for it",
    "v"
   ],
   [
    "umphako",
    "food for a journey",
    "n"
   ],
   [
    "uhambo",
    "journey, trip",
    "n"
   ],
   [
    "uligorha",
    "he or she is a hero",
    "phrase"
   ],
   [
    "unesibindi",
    "he or she is brave",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Figurative language and sound-picture words",
   "summary": "Some meanings are pictures: Ixesha liyabaleka. (Time flies; literally, time runs.)",
   "body": [
    "**Umntu ngumntu ngabantu** is a proverb: a person is a person through other people. The two similar words differ in meaning: **ngumntu** is “is a person”, **ngabantu** is “through people”.",
    "Where English time flies, isiXhosa time runs: **Ixesha liyabaleka**. Sleep is a thief: **iziporho zabiwa bubuthongo** is literally “the spirits were stolen by sleep”, that is, they fell asleep.",
    "Some words paint a manner or sound instead of naming it. They are often carried by the verb -thi: **wathi ngqe-e-e-e ukugoduka** (she ran home very fast), where the long vowel draws out the run. With **ngokuthe** they work as adverbs: **bafunda ngokuthe cwaka** (they are reading quietly), **ubhukishe ngokuthe ngqo** (book directly).",
    "**Ngqo** can also stand alone for “exactly”: **zisoloko zisenza ngqo into ayithethileyo** (that they always do exactly what he said). Learn these expressions whole; do not translate English idioms word for word."
   ],
   "ex": [
    [
     "Ixesha liyabaleka.",
     "Time flies."
    ],
    [
     "Umntu ngumntu ngabantu.",
     "A person is a person through other people."
    ],
    [
     "Suke iziporho zabiwa bubuthongo ngasinye ngexesha.",
     "One by one, the spirits fell asleep."
    ],
    [
     "Abantwana balo bafunda ngokuthe cwaka.",
     "Her children are reading quietly."
    ],
    [
     "Wasuka apho wathi ngqe-e-e-e ukugoduka ephindela elalini yakhe.",
     "Then Nangila ran very fast until she got to her village."
    ],
    [
     "Waze ukumkani waxelela zonke izilwanyana ukuba zisoloko zisenza ngqo into ayithethileyo.",
     "And the king told all the animals to always do exactly what he said."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: Time flies.",
     [
      "Ixesha liyabaleka."
     ]
    ],
    [
     "Give the proverb in Xhosa: A person is a person through other people.",
     [
      "Umntu ngumntu ngabantu."
     ]
    ],
    [
     "Complete: Suke iziporho zabiwa ___ ngasinye ngexesha. (by sleep)",
     [
      "bubuthongo"
     ]
    ],
    [
     "Complete: Abantwana balo bafunda ngokuthe ___. (quietly)",
     [
      "cwaka"
     ]
    ],
    [
     "Complete: Babengakwazi ukulala ___ baze bahlala bancokola ngeholide yabo ubusuku bonke. (from excitement)",
     [
      "yimincili"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The holiday at grandmother’s",
   "lines": [
    [
     "A",
     "Ixesha liyabaleka! Baphi abantwana?",
     "Time flies! Where are the children?"
    ],
    [
     "B",
     "Babekulangazelela kakhulu ukuya eholideyini.",
     "They were looking forward to going on holiday."
    ],
    [
     "A",
     "Balele?",
     "Are they asleep?"
    ],
    [
     "B",
     "Babengakwazi ukulala yimincili baze bahlala bancokola ngeholide yabo ubusuku bonke.",
     "They could not sleep and talked the whole night about the holiday."
    ],
    [
     "A",
     "Wenza ntoni umakhulu wabo?",
     "What did their grandmother do?"
    ],
    [
     "B",
     "Wabapakishela umphako elungiselela uhambo lwabo.",
     "She packed food for their journey."
    ],
    [
     "A",
     "Umntu ngumntu ngabantu.",
     "A person is a person through other people."
    ]
   ],
   "qs": [
    {
     "q": "Why could the children not sleep?",
     "a": [
      "excitement",
      "they were excited",
      "from excitement"
     ]
    },
    {
     "q": "What did grandmother pack?",
     "a": [
      "food",
      "food for the journey"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Isingxobo awayeza kufaka kuso izinto: long sentences with relatives inside",
  "goal": "Follow and build long sentences in which a relative clause ends in “in it”, “on it” or “along it”.",
  "can": [
   "End a relative with kuso, kuyo or kulo to match its noun",
   "Introduce a person with egama lingu-",
   "Follow a relative inside another relative"
  ],
  "words": [
   [
    "isingxobo",
    "bag",
    "n"
   ],
   [
    "awayeza",
    "that he or she was going to",
    "v"
   ],
   [
    "kuso",
    "in it, to it (said of isingxobo)",
    "phrase"
   ],
   [
    "kuyo",
    "on it, along it (said of indlela)",
    "phrase"
   ],
   [
    "kulo",
    "in it (said of ilizwe, ichibi)",
    "phrase"
   ],
   [
    "eluhambeni",
    "on the journey",
    "n"
   ],
   [
    "wazimela",
    "he or she hid",
    "v"
   ],
   [
    "elalikufutshane",
    "that was near (said of ilitye)",
    "v"
   ],
   [
    "ohlala",
    "that you live (in)",
    "v"
   ],
   [
    "ekulotywayo",
    "where people fish",
    "v"
   ],
   [
    "enechibi",
    "that has a lake (said of ilali)",
    "phrase"
   ],
   [
    "ekwakufuneka",
    "that it was necessary to",
    "v"
   ],
   [
    "ebumelwaneni",
    "in the neighbourhood",
    "n"
   ],
   [
    "egama",
    "whose name",
    "phrase"
   ],
   [
    "bamsikelela",
    "they blessed him or her",
    "v"
   ],
   [
    "eyayisaziwa",
    "who was known (said of inkosi)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Relatives with kuso, kuyo and kulo",
   "summary": "The relative clause keeps a pronoun for its noun: Leliphi ilizwe ohlala kulo? (Which country do you live in?)",
   "body": [
    "English says “the country you live in”. IsiXhosa says “the country that you live in it”: **Leliphi ilizwe ohlala kulo?** The pronoun stays in the clause and matches the noun.",
    "The shape depends on the noun class: isingxobo gives **kuso**, indlela gives **kuyo**, ilizwe and ichibi give **kulo**. Compare **isingxobo awayeza kufaka kuso izinto** (a bag in which she was going to put things) and **nendlela amantombazana ayeza kudlula kuyo** (the road along which the girls were going to pass).",
    "When the person in the relative is “he” or “she” and the noun described is something else, the past verb starts with **awaye-**: **kuhambo awayeza kuluthatha** (for the journey she was going to make). One relative can hold another: **Bamnika isingxobo awayeza kufaka kuso izinto awayeza kuzifumana eluhambeni.** Read it in steps: a bag / in which she would put things / that she would find on the journey.",
    "“Whose name is” has a short form of its own, **egama lingu-**: **inkwenkwe egama linguMagozwe** (a boy whose name was Magozwe)."
   ],
   "ex": [
    [
     "Leliphi ilizwe ohlala kulo?",
     "Which country do you live in?"
    ],
    [
     "Bamnika isingxobo awayeza kufaka kuso izinto awayeza kuzifumana eluhambeni.",
     "They gave her a bag to carry the things she would find."
    ],
    [
     "Wazimela phantsi kwelitye elikhulu elalikufutshane nendlela amantombazana ayeza kudlula kuyo.",
     "He hid under a rock next to the road where the girls would pass on their way back."
    ],
    [
     "Wayehlala elalini enechibi elikhulu ekulotywayo kulo.",
     "She lived in a village with a large lake where people fish."
    ],
    [
     "Kwakukho nemilambo emibini ekwakufuneka beyiwelile ukuya kufika ebumelwaneni.",
     "There were also two rivers to cross on the way."
    ],
    [
     "Phakathi kwala makhwenkwe kwakukho inkwenkwe egama linguMagozwe.",
     "Among these boys was a boy called Magozwe."
    ]
   ],
   "drills": [
    [
     "Ask in Xhosa: Which country do you live in?",
     [
      "Leliphi ilizwe ohlala kulo?"
     ]
    ],
    [
     "Complete: Bamnika isingxobo awayeza kufaka ___ izinto. (in it)",
     [
      "kuso"
     ]
    ],
    [
     "Complete: Indlela amantombazana ayeza kudlula ___. (along it)",
     [
      "kuyo"
     ]
    ],
    [
     "Complete: Wayehlala elalini enechibi elikhulu ekulotywayo ___. (in it)",
     [
      "kulo"
     ]
    ],
    [
     "Complete: Phakathi kwala makhwenkwe kwakukho inkwenkwe ___ linguMagozwe. (whose name)",
     [
      "egama"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Journeys in stories",
   "lines": [
    [
     "A",
     "Abantu abadala bamsikelela kuhambo awayeza kuluthatha.",
     "The elders gave Nkanyezi their blessing for the journey."
    ],
    [
     "B",
     "Bamnika ntoni?",
     "What did they give her?"
    ],
    [
     "A",
     "Bamnika isingxobo awayeza kufaka kuso izinto awayeza kuzifumana eluhambeni.",
     "They gave her a bag to carry the things she would find."
    ],
    [
     "B",
     "Wayehlala phi umakhulu wakhe?",
     "Where did her grandmother live?"
    ],
    [
     "A",
     "Wayehlala elalini enechibi elikhulu ekulotywayo kulo.",
     "She lived in a village with a large lake where people fish."
    ],
    [
     "B",
     "Leliphi ilizwe ohlala kulo wena?",
     "And which country do you live in?"
    ],
    [
     "A",
     "Ndihlala apho ikhephu likhithika khona.",
     "I live where it snows."
    ]
   ],
   "qs": [
    {
     "q": "What did the elders give her?",
     "a": [
      "a bag"
     ]
    },
    {
     "q": "What is the weather like where A lives?",
     "a": [
      "it snows",
      "snowy"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Andisokuze, akazange, ungaze: never and no longer",
  "goal": "Distinguish never in the past, never in the future, a solemn “never do this”, and “no longer”.",
  "can": [
   "Say never in the past with -zange: akazange amfumane",
   "Promise never with andisokuze",
   "Warn with ungaze and say no longer with -sa-"
  ],
  "words": [
   [
    "andisokuze",
    "I will never",
    "v"
   ],
   [
    "ayisokuze",
    "she, he or it will never (said of intombi, ikumkani)",
    "v"
   ],
   [
    "akazange",
    "he or she never (past)",
    "v"
   ],
   [
    "abazange",
    "they never (past)",
    "v"
   ],
   [
    "zange",
    "never (past)",
    "particle"
   ],
   [
    "ungaze",
    "never do … (to one person)",
    "v"
   ],
   [
    "amfumane",
    "find or catch him or her (after akazange)",
    "v"
   ],
   [
    "balwe",
    "fight (after abazange)",
    "v"
   ],
   [
    "ndinohlwaye",
    "punish you (after andisokuze)",
    "v"
   ],
   [
    "ndikuxolele",
    "I have forgiven you",
    "v"
   ],
   [
    "uxelele",
    "tell (after ungaze)",
    "v"
   ],
   [
    "nabani na",
    "anyone",
    "phrase"
   ],
   [
    "naphi na",
    "anywhere",
    "phrase"
   ],
   [
    "andisawuva",
    "I no longer hear it (said of umoya)",
    "v"
   ],
   [
    "owayengasaboni",
    "who could no longer see",
    "v"
   ],
   [
    "ukuhlupheka",
    "to suffer, to be poor",
    "v"
   ]
  ],
  "grammar": {
   "title": "Four ways not to: -zange, -sokuze, ungaze, -sa-",
   "summary": "Never has a past and a future form: akazange amfumane (he never caught her), andisokuze ndinohlwaye (I will never punish you).",
   "body": [
    "**Never, in the past:** a-…-zange, and the next verb ends in **-e**: **Kodwa akazange amfumane** (But he never caught her); **Abazange balwe omnye nomnye** (They never fought with each other). **Zange** may stand alone: **Kodwa zange ziphumelele** (But they did not succeed).",
    "**Never, in the future:** a-…-sokuze, again with **-e**: **andisokuze ndinohlwaye wena noTrevor** (I will never punish you or Trevor). It is a strong promise or prediction, as in **ayisokuze isithande esi sigqibo** (she would never like this decision).",
    "**Never do this:** **ungaze** and a verb in -e give a solemn warning: **Ungaze uxelele nabani na apho uvela khona** (Never tell anyone where you come from). **Nabani na** is “anyone”, **naphi na** “anywhere”.",
    "**No longer:** the negative with **-sa-**: **Andisawuva umoya** (I cannot hear the wind anymore). In a relative: **umama kaLodipo owayengasaboni** (Lodipo’s mother, who could no longer see). This says that it was once true; zange says that it did not happen."
   ],
   "ex": [
    [
     "Kodwa akazange amfumane.",
     "But he never caught her."
    ],
    [
     "Abazange balwe omnye nomnye.",
     "They never fought with each other."
    ],
    [
     "Ndikuxolele, kwaye andisokuze ndinohlwaye wena noTrevor.",
     "I have forgiven you and will never punish you or Trevor."
    ],
    [
     "Ikumkani yayisazi ukuba intombi yayo ayisokuze isithande esi sigqibo.",
     "The king knew that his daughter would not be happy with this decision."
    ],
    [
     "“Ungaze uxelele nabani na apho uvela khona.”",
     "\"Never tell anyone where you come from.\""
    ],
    [
     "Andisawuva umoya.",
     "I cannot hear the wind anymore."
    ]
   ],
   "drills": [
    [
     "Say in Xhosa: But he never caught her. (akazange)",
     [
      "Kodwa akazange amfumane."
     ]
    ],
    [
     "Say in Xhosa: They never fought with each other. (abazange)",
     [
      "Abazange balwe omnye nomnye."
     ]
    ],
    [
     "Say in Xhosa: I cannot hear the wind anymore.",
     [
      "Andisawuva umoya."
     ]
    ],
    [
     "Warn one person in Xhosa: Never tell anyone where you come from.",
     [
      "Ungaze uxelele nabani na apho uvela khona."
     ]
    ],
    [
     "Complete: Ndikuxolele, kwaye ___ ndinohlwaye wena noTrevor. (I will never)",
     [
      "andisokuze"
     ]
    ]
   ],
   "mistake": [
    "Kodwa akazange amfumana.",
    "Kodwa akazange amfumane.",
    "After -zange the main verb ends in -e: amfumane, not amfumana."
   ]
  },
  "dialogue": {
   "title": "A secret plan",
   "lines": [
    [
     "A",
     "Trevor, ndifuna ukutshata nawe nokuba awunanto.",
     "Trevor, I want to marry you even if you are poor."
    ],
    [
     "B",
     "Ikumkani ayisokuze isithande esi sigqibo.",
     "The king will never like this decision."
    ],
    [
     "A",
     "Ndikulungele ukuhlupheka.",
     "I am ready to suffer."
    ],
    [
     "B",
     "Ungaze uxelele nabani na.",
     "Never tell anyone."
    ],
    [
     "A",
     "Ndiyaqonda ngoku.",
     "I understand now."
    ],
    [
     "B",
     "Kulungile. Masihambe.",
     "All right. Let’s go."
    ]
   ],
   "qs": [
    {
     "q": "What does B think about the king?",
     "a": [
      "he will never like the decision",
      "he will not like it"
     ]
    },
    {
     "q": "What does B warn A never to do?",
     "a": [
      "tell anyone",
      "to tell anyone"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Igama elithi …, ekuthiwa …: defining terms in academic isiXhosa",
  "goal": "Define a term, give its origin and place it in a class, as in a textbook.",
  "can": [
   "Name a term with igama elithi …",
   "Say what something is called with ekuthiwa and elibizwa ngokuba",
   "Define a game with ngumdlalo apho …"
  ],
  "words": [
   [
    "elithi",
    "that says; called (said of igama)",
    "v"
   ],
   [
    "elithetha",
    "which means (said of igama)",
    "v"
   ],
   [
    "livela",
    "it comes from (said of igama)",
    "v"
   ],
   [
    "libhekisela",
    "it refers to (said of igama)",
    "v"
   ],
   [
    "ekuthiwa",
    "which are called",
    "v"
   ],
   [
    "elibizwa",
    "which is called (said of isuntswana)",
    "v"
   ],
   [
    "isuntswana",
    "particle",
    "n"
   ],
   [
    "lokukhanya",
    "of light",
    "phrase"
   ],
   [
    "iseli",
    "cell",
    "n"
   ],
   [
    "ingqokelela",
    "collection",
    "n"
   ],
   [
    "othile",
    "a certain (said of ummandla)",
    "adj"
   ],
   [
    "abemi",
    "inhabitants, population",
    "n"
   ],
   [
    "zasendle",
    "wild (said of izilwanyana)",
    "adj"
   ],
   [
    "abadlali",
    "players",
    "n"
   ],
   [
    "amaphini",
    "clubs (in golf)",
    "n"
   ],
   [
    "intliziyo",
    "heart",
    "n"
   ],
   [
    "igazi",
    "blood",
    "n"
   ]
  ],
  "grammar": {
   "title": "Definitions: elithi, elithetha, ekuthiwa",
   "summary": "Igama elithi introduces a term: Igama elithi safari libhekisela … (The term safari refers to …)",
   "body": [
    "**Introduce the term** with **igama elithi** (the word that says): **Igama elithi safari libhekisela ekuhambeni …** (The term safari refers to travelling …). The verb that follows agrees with igama: **libhekisela**, **livela**.",
    "**Give origin and meaning** with **livela** and **elithetha**: **livela kwigama lesiLatini “cella” elithetha “igumbi elincinci”** (comes from the Latin word “cella”, which means “small room”).",
    "**Attach the name after the description** with **ekuthiwa** or **elibizwa ngokuba**: **izinto ezincinane ekuthiwa zii-athom** (small things called atoms); **isuntswana lokukhanya elibizwa ngokuba yi “photon”** (a particle of light called a photon). You know **kuthiwa** as “it is said”; in a definition it means “is called”.",
    "**Define by class and difference**: say what kind of thing it is, then add **apho** (in which): **Igalufa ngumdlalo apho abadlali basebenzisa amaphini …** (Golf is a game in which players use clubs …)."
   ],
   "ex": [
    [
     "Igama elithi safari libhekisela ekuhambeni kwilizwe ukuze ubuke izilwanyana zasendle ezimangalisayo zaseAfrika, ingakumbi esavanna.",
     "The term safari in popular use refers to overland travel to view the stunning African wildlife, particularly on savanna."
    ],
    [
     "Yintoni iseli? Igama elithi iseli livela kwigama lesiLatini “cella” elithetha “igumbi elincinci,” yaye laqanjwa yinzululwazi eyabona indlela eme ngayo i-cork.",
     "What is a cell? The word cell comes from the Latin word \"cella\", meaning \"small room\", and it was first coined by a microscopist observing the structure of cork."
    ],
    [
     "Yonke into Emhlabeni yenziwe ngento. Izinto zenziwe ngezinto ezincinane ekuthiwa zii-athom.",
     "Everything in the Universe is made of matter. All matter is made of tiny particles called atoms."
    ],
    [
     "Benza oku ngokukhupha isuntswana lokukhanya elibizwa ngokuba yi \"photon\".",
     "They do this by emitting a tiny particle of light called a \"photon\"."
    ],
    [
     "Igalufa ngumdlalo apho abadlali basebenzisa amaphini ukuze babethe ibhola iyokungena emngxunyeni.",
     "Golf is a game in which players use clubs to hit balls into holes."
    ],
    [
     "Ingqokelela yohlobo olunye lwezinto kummandla othile kuthiwa ngabemi bakhona.",
     "A population is the collection of organisms of a particular species within a given geographic area."
    ]
   ],
   "drills": [
    [
     "Complete: Igama ___ iseli livela kwigama lesiLatini. (that says, called)",
     [
      "elithi"
     ]
    ],
    [
     "Complete: livela kwigama lesiLatini “cella” ___ “igumbi elincinci”. (which means)",
     [
      "elithetha"
     ]
    ],
    [
     "Complete: Izinto zenziwe ngezinto ezincinane ___ zii-athom. (which are called)",
     [
      "ekuthiwa"
     ]
    ],
    [
     "Complete: Igalufa ngumdlalo ___ abadlali basebenzisa amaphini. (in which)",
     [
      "apho"
     ]
    ],
    [
     "Ask in Xhosa: What is a cell?",
     [
      "Yintoni iseli?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Before the science test",
   "lines": [
    [
     "A",
     "Yintoni iseli?",
     "What is a cell?"
    ],
    [
     "B",
     "Igama elithi iseli livela kwigama lesiLatini.",
     "The word cell comes from a Latin word."
    ],
    [
     "A",
     "Lithetha ntoni?",
     "What does it mean?"
    ],
    [
     "B",
     "Igumbi elincinci.",
     "A small room."
    ],
    [
     "A",
     "Yintoni igalufa?",
     "What is golf?"
    ],
    [
     "B",
     "Igalufa ngumdlalo apho abadlali basebenzisa amaphini ukuze babethe ibhola iyokungena emngxunyeni.",
     "Golf is a game in which players use clubs to hit balls into holes."
    ]
   ],
   "qs": [
    {
     "q": "Which language does the word for cell come from?",
     "a": [
      "Latin"
     ]
    },
    {
     "q": "What do golf players use?",
     "a": [
      "clubs"
     ]
    }
   ]
  },
  "text": {
   "title": "Iseli, i-athom nentliziyo",
   "kind": "Article",
   "paras": [
    [
     "Yintoni iseli? Igama elithi iseli livela kwigama lesiLatini “cella” elithetha “igumbi elincinci,” yaye laqanjwa yinzululwazi eyabona indlela eme ngayo i-cork.",
     "What is a cell? The word cell comes from the Latin word \"cella\", meaning \"small room\", and it was first coined by a microscopist observing the structure of cork."
    ],
    [
     "Yonke into Emhlabeni yenziwe ngento. Izinto zenziwe ngezinto ezincinane ekuthiwa zii-athom.",
     "Everything in the Universe is made of matter. All matter is made of tiny particles called atoms."
    ],
    [
     "Elona lungu liphambili kwinkqubo yokujikeleza kwegazi yintliziyo, empompa igazi.",
     "The major organ of the circulatory system is the heart, which pumps the blood."
    ]
   ],
   "qs": [
    {
     "q": "What does the Latin word cella mean?",
     "a": [
      "small room",
      "a small room"
     ]
    },
    {
     "q": "What are the tiny particles of matter called?",
     "a": [
      "atoms"
     ]
    },
    {
     "q": "What does the heart pump?",
     "a": [
      "blood",
      "the blood"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a school glossary of 100–130 words defining at least six terms: one word with its origin and meaning, one travel term, one game, and terms for parts of matter, of the body and of nature.",
   "sub": "A good answer uses igama elithi, elithetha and apho, and keeps the agreement with the term defined.",
   "use": [
    "elithi",
    "elithetha",
    "abadlali"
   ],
   "model": [
    "Yintoni iseli? Igama elithi iseli livela kwigama lesiLatini “cella” elithetha “igumbi elincinci,” yaye laqanjwa yinzululwazi eyabona indlela eme ngayo i-cork. Iiseli zizinto ezisiseko nezibalulekileyo xa kufundwa ngobomi, enyanisweni kudla ngokuthiwa \"zizinto ezisisiseko ezakha ubomi.\" Igama elithi safari libhekisela ekuhambeni kwilizwe ukuze ubuke izilwanyana zasendle ezimangalisayo zaseAfrika, ingakumbi esavanna. Igalufa ngumdlalo apho abadlali basebenzisa amaphini ukuze babethe ibhola iyokungena emngxunyeni. Ukutya kweHangi kuphekwa kumngxunya owenziwe emhlabeni. Yonke into Emhlabeni yenziwe ngento. Izinto zenziwe ngezinto ezincinane ekuthiwa zii-athom. Iiatom zincinci ngendlela engathethekiyo kangangokuba iithriliyoni zazo xa zidityanisiwe zenza isiphumlisi esibekwa ekupheleni kwesivakalisi. Elona lungu liphambili kwinkqubo yokujikeleza kwegazi yintliziyo, empompa igazi. Ingqokelela yohlobo olunye lwezinto kummandla othile kuthiwa ngabemi bakhona.",
    "Each entry uses a fitting pattern: origin, reference, class plus apho, or the name after the description."
   ]
  }
 }
]);
