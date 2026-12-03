import { advBlock } from './_adv.js';

// Basque B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_EU_2 = advBlock('eu', 32, [
 {
  "level": "A1",
  "title": "Maite dut, atsegin dut, gorroto dut: loving, liking, hating",
  "goal": "Say what you love, like and hate, and say that someone loves you.",
  "can": [
   "Say what you love or like with maite dut and atsegin dut: Euskara maite dut.",
   "Say what you hate with gorroto dut and use plural objects with ditut: Txakurrak gorroto ditut.",
   "Say I love you with maite zaitut and he loved me with maite nau."
  ],
  "words": [
   [
    "maite dut",
    "I love",
    "phrase"
   ],
   [
    "atsegin dut",
    "I like",
    "phrase"
   ],
   [
    "gorroto dut",
    "I hate",
    "phrase"
   ],
   [
    "maite ditut",
    "I love them",
    "phrase"
   ],
   [
    "gorroto ditut",
    "I hate them",
    "phrase"
   ],
   [
    "maite zaitut",
    "I love you",
    "phrase"
   ],
   [
    "maite nau",
    "he or she loves me",
    "phrase"
   ],
   [
    "euskara",
    "Basque (language)",
    "n"
   ],
   [
    "zientzia",
    "science",
    "n"
   ],
   [
    "txakurrak",
    "dogs",
    "n"
   ],
   [
    "katuak",
    "the cats",
    "n"
   ]
  ],
  "grammar": {
   "title": "Maite dut, atsegin dut, gorroto dut: loving, liking, hating",
   "summary": "Put the thing you love before maite dut: Euskara maite dut. (I love Basque.)",
   "body": [
    "To say what you **love**, name the thing and then add **maite dut**: **Euskara maite dut.** (I love Basque.) To say what you **like**, use **atsegin dut**: **Zure liburua atsegin dut.** (I like your book.) To say what you **hate**, use **gorroto dut**: **Gorroto dut nire lana.** (I hate my job.)",
    "For a negative sentence put **ez** before **dut**: **Ez dut zientzia atsegin.** (I do not like science.) The thing liked still stands before the verb.",
    "When you love or hate several things, the verb changes from **dut** to **ditut**: **Txakurrak gorroto ditut.** (I hate dogs.) and **Gure katuak maite ditut.** (I love our cats.) With one thing it stays **dut**: **Gure ama maite dut.** (I love my mom.)",
    "A person can also be the object, shown on the verb itself. **Maite zaitut** means “I love you”: **Asko maite zaitut!** (I love you so much!) **Maite nau** means “he or she loves me”: **Hark izugarri maite nau.** (He really loved me.)"
   ],
   "ex": [
    [
     "Euskara maite dut.",
     "I love Basque."
    ],
    [
     "Zure liburua atsegin dut.",
     "I like your book."
    ],
    [
     "Gorroto dut nire lana.",
     "I hate my job."
    ],
    [
     "Ez dut zientzia atsegin.",
     "I do not like science."
    ],
    [
     "Gure katuak maite ditut.",
     "I love our cats."
    ],
    [
     "Hark izugarri maite nau.",
     "He really loved me."
    ]
   ],
   "drills": [
    [
     "Say in Basque: I love Basque.",
     [
      "Euskara maite dut."
     ]
    ],
    [
     "Say in Basque: I like your book.",
     [
      "Zure liburua atsegin dut."
     ]
    ],
    [
     "Say in Basque: I hate my job.",
     [
      "Gorroto dut nire lana."
     ]
    ],
    [
     "Say in Basque: I hate dogs.",
     [
      "Txakurrak gorroto ditut."
     ]
    ],
    [
     "Say in Basque: I love you so much!",
     [
      "Asko maite zaitut!"
     ]
    ],
    [
     "Say in Basque: I do not like science.",
     [
      "Ez dut zientzia atsegin."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Zer maite duzu?",
   "lines": [
    [
     "A",
     "Zure lana atsegin al duzu?",
     "Do you like your work?"
    ],
    [
     "B",
     "Gorroto dut nire lana. Zer maite duzu?",
     "I hate my job. What do you love?"
    ],
    [
     "A",
     "Euskara maite dut. Eta zuk?",
     "I love Basque. And you?"
    ],
    [
     "B",
     "Nik txakurrak maite ditut.",
     "I love dogs."
    ],
    [
     "A",
     "Nik gure katuak maite ditut.",
     "I love our cats."
    ],
    [
     "B",
     "Ez dut zientzia atsegin.",
     "I do not like science."
    ]
   ],
   "qs": [
    {
     "q": "What does A love?",
     "a": [
      "Basque",
      "the Basque language"
     ]
    },
    {
     "q": "What does B love?",
     "a": [
      "dogs"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences about yourself. Say what you love, what you like and what you hate. Use maite dut, atsegin dut and gorroto dut, and use ditut once with several things.",
   "sub": "A good answer has one sentence each with maite, atsegin and gorroto, names each thing before the verb, and uses ditut with a plural object.",
   "use": [
    "maite dut",
    "atsegin dut",
    "gorroto dut"
   ],
   "model": [
    "Euskara maite dut. Zure liburua atsegin dut. Gorroto dut nire lana. Txakurrak gorroto ditut. Gure katuak maite ditut.",
    "The model uses maite, atsegin and gorroto and switches from dut to ditut for plural objects."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Zu and hi: informal and polite “you”",
  "goal": "Choose between the polite zu forms and the informal hi forms when you say your, you are or please.",
  "can": [
   "Say your with zure (polite) or hire (informal): Zure liburua / hire liburua.",
   "Recognise the informal verb endings -k and -n: duk, dun, nagok, nagon.",
   "Say your for several people with zuen: Zuen alaba drogazalea da."
  ],
  "words": [
   [
    "hire",
    "your (informal, one person)",
    "pron"
   ],
   [
    "zure",
    "your (polite, one person)",
    "pron"
   ],
   [
    "zuen",
    "your (several people)",
    "pron"
   ],
   [
    "duk",
    "you have (informal)",
    "v"
   ],
   [
    "dun",
    "you have (informal)",
    "v"
   ],
   [
    "nagok",
    "I am (to an informal friend)",
    "v"
   ],
   [
    "nagon",
    "I am (to an informal friend)",
    "v"
   ],
   [
    "iezadak",
    "lend me (informal)",
    "v"
   ],
   [
    "iezadazu",
    "lend me (polite)",
    "v"
   ],
   [
    "alaba",
    "daughter",
    "n"
   ],
   [
    "drogazalea",
    "the drug addict",
    "n"
   ],
   [
    "lekuan",
    "at the place",
    "n"
   ],
   [
    "tokian",
    "at the place",
    "n"
   ]
  ],
  "grammar": {
   "title": "Informal and polite “you”: zu and hi",
   "summary": "The polite Zure alaba drogazalea da. becomes informal as Hire alaba drogazalea duk. (Your daughter is a drug addict.)",
   "body": [
    "Basque has a binary politeness distinction in its pronouns: **zu** is the polite “you” and **hi** is the informal “you”. The possessive shows it: **zure** is polite, **hire** is informal. Compare **Zure alaba drogazalea da.** (polite) and **Hire alaba drogazalea duk.** (informal): both mean “Your daughter is a drug addict.”",
    "The verb changes too. The informal sentence uses **duk** where the polite one uses **da**, and the informal request **Utz iezadak, mesedez, hire liburua.** uses **iezadak** where the polite one has **iezadazu**: **Utz iezadazu, mesedez, zure liburua.** (Please lend me your book.)",
    "The informal ending has two variants, **-k** and **-n**. The corpus gives both for the same sentence: **Hire alaba drogazalea duk.** and **Hire alaba drogazalea dun.** (Your daughter is a drug addict); **Hire lekuan nagok.** and **Hire tokian nagon.** (I’m at your place). The polite counterpart is **Zure pisuan nago.**",
    "To speak to several people use **zuen**: **Zuen alaba drogazalea da.** (Your daughter is a drug addict.) Keep one register in a sentence: **zure** goes with polite verb forms, **hire** with the informal -k / -n forms."
   ],
   "ex": [
    [
     "Zure alaba drogazalea da.",
     "Your daughter is a drug addict."
    ],
    [
     "Hire alaba drogazalea duk.",
     "Your daughter is a drug addict."
    ],
    [
     "Utz iezadazu, mesedez, zure liburua.",
     "Please lend me your book."
    ],
    [
     "Utz iezadak, mesedez, hire liburua.",
     "Please lend me your book."
    ],
    [
     "Zure pisuan nago.",
     "I'm at your place."
    ],
    [
     "Hire lekuan nagok.",
     "I'm at your place."
    ]
   ],
   "drills": [
    [
     "Say politely (zu): Your daughter is a drug addict.",
     [
      "Zure alaba drogazalea da."
     ]
    ],
    [
     "Say to an informal friend (hi): Your daughter is a drug addict.",
     [
      "Hire alaba drogazalea duk.",
      "Hire alaba drogazalea dun."
     ]
    ],
    [
     "Say politely (zu): Please lend me your book.",
     [
      "Utz iezadazu, mesedez, zure liburua."
     ]
    ],
    [
     "Say to an informal friend (hi): Please lend me your book.",
     [
      "Utz iezadak, mesedez, hire liburua."
     ]
    ],
    [
     "Say politely (zu): I'm at your place.",
     [
      "Zure pisuan nago."
     ]
    ],
    [
     "Say to several people: Your daughter is a drug addict.",
     [
      "Zuen alaba drogazalea da."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Zu edo hi?",
   "lines": [
    [
     "A",
     "Zure alaba drogazalea da.",
     "Your daughter is a drug addict."
    ],
    [
     "B",
     "Hire alaba drogazalea duk.",
     "Your daughter is a drug addict."
    ],
    [
     "A",
     "Utz iezadazu, mesedez, zure liburua.",
     "Please lend me your book."
    ],
    [
     "B",
     "Utz iezadak, mesedez, hire liburua.",
     "Please lend me your book."
    ],
    [
     "A",
     "Zure pisuan nago.",
     "I'm at your place."
    ],
    [
     "B",
     "Hire lekuan nagok.",
     "I'm at your place."
    ]
   ],
   "qs": [
    {
     "q": "Which words show the informal register in B's lines?",
     "a": [
      "hire and the -k forms",
      "hire, duk, iezadak, nagok"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You ask a close childhood friend, whom you address informally, to lend you their book.",
    "criteria": [
     "Uses the informal verb form -k (iezadak)",
     "Uses hire, not zure"
    ],
    "model": [
     "Utz iezadak, mesedez, hire liburua.",
     "Please lend me your book."
    ],
    "evidence": [
     "Utz iezadak, mesedez, hire liburua.",
     "Please lend me your book."
    ]
   },
   {
    "prompt": "You ask a new neighbour you address politely to lend you their book.",
    "criteria": [
     "Uses the polite verb form iezadazu",
     "Uses zure, not hire"
    ],
    "model": [
     "Utz iezadazu, mesedez, zure liburua.",
     "Please lend me your book."
    ],
    "evidence": [
     "Utz iezadazu, mesedez, zure liburua.",
     "Please lend me your book."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite and plain: requests and thanks",
  "goal": "Make a request politely instead of giving a bare command, and thank one person or several people.",
  "can": [
   "Soften a request with mesedez and the polite question Irekiko zenuke, mesedez, atea?",
   "Get attention politely with Barkatu, non dago liburutegia?",
   "Thank one person with zure arretagatik and several people with zuen arretagatik."
  ],
  "words": [
   [
    "barkatu",
    "excuse me, sorry",
    "v"
   ],
   [
    "milesker",
    "thank you very much",
    "phrase"
   ],
   [
    "irekiko zenuke",
    "would you open",
    "v"
   ],
   [
    "esaidazu",
    "tell me",
    "v"
   ],
   [
    "arretagatik",
    "for the attention",
    "n"
   ],
   [
    "zure arretagatik",
    "for your attention (one person)",
    "phrase"
   ],
   [
    "zuen arretagatik",
    "for your attention (several people)",
    "phrase"
   ],
   [
    "atea",
    "the door",
    "n"
   ],
   [
    "liburutegia",
    "the library",
    "n"
   ],
   [
    "zuri",
    "to you (reply to thanks)",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Polite and plain: requests, apologies and thanks",
   "summary": "The plain command Dei iezadazu! (Call me!) becomes polite with a question and mesedez: Irekiko zenuke, mesedez, atea? (Would you please open the door?)",
   "body": [
    "A plain command is short and direct: **Dei iezadazu!** (Call me!), **Lasai zaitez!** (Calm down!) and **Egin, baina orain!** (Do it right now!). Between friends this is normal, but with a stranger it sounds blunt.",
    "To be polite add **mesedez** (please): **Mesedez, esaidazu nola egin hori.** (Please tell me how to do that.) A question is gentler still. **Irekiko zenuke, mesedez, atea?** (Would you please open the door?) uses the ending **-ke** for “would you”, and **Norbaitek atea ireki ahal du, mesedez?** (Can someone open the door, please?) asks with **ahal**.",
    "To get someone’s attention or say sorry use **barkatu**: **Barkatu, non dago liburutegia?** (Excuse me, where is the library?)",
    "To thank use **eskerrik asko** or **milesker**. The thing you thank for takes **-gatik**: **Milesker zure arretagatik.** (Thank you for your attention.) For several people say **zuen**: **Eskerrik asko zuen arretagatik.** The usual reply is short: **“Eskerrik asko.” “Zuri.”** (“Thank you.” “You’re welcome.”)"
   ],
   "ex": [
    [
     "Dei iezadazu!",
     "Call me!"
    ],
    [
     "Mesedez, esaidazu nola egin hori.",
     "Please tell me how to do that."
    ],
    [
     "Irekiko zenuke, mesedez, atea?",
     "Would you please open the door?"
    ],
    [
     "Barkatu, non dago liburutegia?",
     "Excuse me, where is the library?"
    ],
    [
     "Milesker zure arretagatik.",
     "Thank you for your attention."
    ],
    [
     "Eskerrik asko zuen arretagatik.",
     "Thank you for your attention."
    ]
   ],
   "drills": [
    [
     "Say politely: Please tell me how to do that.",
     [
      "Mesedez, esaidazu nola egin hori."
     ]
    ],
    [
     "Ask politely: Would you please open the door?",
     [
      "Irekiko zenuke, mesedez, atea?"
     ]
    ],
    [
     "Say in Basque: Excuse me, where is the library?",
     [
      "Barkatu, non dago liburutegia?"
     ]
    ],
    [
     "Thank one person for their attention.",
     [
      "Milesker zure arretagatik."
     ]
    ],
    [
     "Thank several people for their attention.",
     [
      "Eskerrik asko zuen arretagatik."
     ]
    ],
    [
     "Give the plain command: Call me!",
     [
      "Dei iezadazu!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Atea irekitzea: opening the door",
   "lines": [
    [
     "A",
     "Barkatu!",
     "Sorry!"
    ],
    [
     "B",
     "Zer nahi duzu?",
     "What do you want?"
    ],
    [
     "A",
     "Irekiko zenuke, mesedez, atea?",
     "Would you please open the door?"
    ],
    [
     "B",
     "Ireki dut.",
     "I have opened it."
    ],
    [
     "A",
     "Eskerrik asko.",
     "Thank you."
    ],
    [
     "B",
     "Zuri.",
     "You're welcome."
    ]
   ],
   "qs": [
    {
     "q": "What does A politely ask B to do?",
     "a": [
      "open the door"
     ]
    },
    {
     "q": "How does B answer the thanks?",
     "a": [
      "Zuri",
      "you're welcome"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are in a public building and need a stranger to open the door for you.",
    "criteria": [
     "Includes mesedez",
     "Asks as a question with -ke rather than a bare command"
    ],
    "model": [
     "Irekiko zenuke, mesedez, atea?",
     "Would you please open the door?"
    ],
    "evidence": [
     "Irekiko zenuke, mesedez, atea?",
     "Would you please open the door?"
    ]
   },
   {
    "prompt": "You stop a passer-by in the street and want to find the library.",
    "criteria": [
     "Opens with barkatu to get attention",
     "Asks where the library is"
    ],
    "model": [
     "Barkatu, non dago liburutegia?",
     "Excuse me, where is the library?"
    ],
    "evidence": [
     "Barkatu, non dago liburutegia?",
     "Excuse me, where is the library?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "-az gain, are gehiago, hortaz: adding and concluding",
  "goal": "Link sentences and paragraphs by adding a point and drawing a conclusion in formal written Basque.",
  "can": [
   "Add a point with -az gain and Horretaz gain: Fisikari ezaguna izateaz gain, nobelagile bikaina da.",
   "Strengthen it with Are gehiago and Halaber.",
   "Conclude with Hortaz and finish with Azkenik."
  ],
  "words": [
   [
    "izateaz gain",
    "in addition to being",
    "phrase"
   ],
   [
    "horretaz gain",
    "in addition to that",
    "phrase"
   ],
   [
    "are gehiago",
    "moreover",
    "phrase"
   ],
   [
    "halaber",
    "likewise, also",
    "adv"
   ],
   [
    "hortaz",
    "thus",
    "adv"
   ],
   [
    "azkenik",
    "finally",
    "adv"
   ],
   [
    "beste hitzetan",
    "in other words",
    "phrase"
   ],
   [
    "hori esan ondoren",
    "that said",
    "phrase"
   ],
   [
    "ondorio larriak",
    "serious consequences",
    "phrase"
   ],
   [
    "nobelagile",
    "novelist",
    "n"
   ],
   [
    "fisikari",
    "physicist",
    "n"
   ],
   [
    "heriotza",
    "death",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adding and concluding: -az gain, are gehiago, hortaz",
   "summary": "Fisikari ezaguna izateaz gain, nobelagile bikaina da. (In addition to being a famous physicist, he is a great novelist.)",
   "body": [
    "To add a point, put **gain** after a noun or a verbal noun with **-az**: **Fisikari ezaguna izateaz gain, nobelagile bikaina da.** (In addition to being a famous physicist, he is a great novelist.) and **Izotz suntsitzaileaz gain, muturreko eguraldiak zaildu egin ditu erreskate-lanak.** (In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.) For a whole previous sentence use **Horretaz gain**: **Horretaz gain, lan egiteko ordu malguen aukerarekin, denbora-muga gutxiago daude.** (In addition, there are fewer time restrictions with flexible working hours.)",
    "To make the added point stronger use **Are gehiago** (moreover): **Are gehiago, ez lortzeak ondorio larriak izan ditzake: hazkuntza murriztua, malnutrizioa eta, azkenik, heriotza.** (Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death.) **Halaber** adds a further point: **Halaber, kontuz ibili tarte maldatsuetan …** (Also, take care in the steeper portions …)",
    "To draw a conclusion use **Hortaz**: **Hortaz, arkatza asmatu zenean, jende askoren lagun min bihurtu zen.** (Thus, the pencil was a good friend to many people when it came out.) To restate, use **Beste hitzetan**: **Beste hitzetan, alferra da.** (In other words, he is lazy.)",
    "In a longer text the order is usually: first point, **-az gain** or **Horretaz gain**, **Are gehiago** for the strongest point, **Hortaz** for the conclusion and **azkenik** for the last item of a list."
   ],
   "ex": [
    [
     "Fisikari ezaguna izateaz gain, nobelagile bikaina da.",
     "In addition to being a famous physicist, he is a great novelist."
    ],
    [
     "Izotz suntsitzaileaz gain, muturreko eguraldiak zaildu egin ditu erreskate-lanak.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "Horretaz gain, lan egiteko ordu malguen aukerarekin, denbora-muga gutxiago daude (Bremer, 1998).",
     "In addition, there are fewer time restrictions with the possibility of flexible working hours. (Bremer, 1998)"
    ],
    [
     "Are gehiago, ez lortzeak ondorio larriak izan ditzake: hazkuntza murriztua, malnutrizioa eta, azkenik, heriotza.",
     "Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death."
    ],
    [
     "Hortaz, arkatza asmatu zenean, jende askoren lagun min bihurtu zen.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Beste hitzetan, alferra da.",
     "In other words, he is lazy."
    ]
   ],
   "drills": [
    [
     "Say with -az gain: In addition to being a famous physicist, he is a great novelist.",
     [
      "Fisikari ezaguna izateaz gain, nobelagile bikaina da."
     ]
    ],
    [
     "Say with -az gain: In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.",
     [
      "Izotz suntsitzaileaz gain, muturreko eguraldiak zaildu egin ditu erreskate-lanak."
     ]
    ],
    [
     "Say with Are gehiago: Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death.",
     [
      "Are gehiago, ez lortzeak ondorio larriak izan ditzake: hazkuntza murriztua, malnutrizioa eta, azkenik, heriotza."
     ]
    ],
    [
     "Conclude with Hortaz: Thus, the pencil was a good friend to many people when it came out.",
     [
      "Hortaz, arkatza asmatu zenean, jende askoren lagun min bihurtu zen."
     ]
    ],
    [
     "Restate with Beste hitzetan: In other words, he is lazy.",
     [
      "Beste hitzetan, alferra da."
     ]
    ],
    [
     "Add with Horretaz gain: In addition, there are fewer time restrictions with the possibility of flexible working hours.",
     [
      "Horretaz gain, lan egiteko ordu malguen aukerarekin, denbora-muga gutxiago daude."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Gain eta hortaz",
   "lines": [
    [
     "A",
     "Tom fisikari ezaguna da.",
     "Tom is a famous physicist."
    ],
    [
     "B",
     "Fisikari ezaguna izateaz gain, nobelagile bikaina da.",
     "In addition to being a famous physicist, he is a great novelist."
    ],
    [
     "A",
     "Horretaz gain, euskara maite du.",
     "In addition to that, he loves Basque."
    ],
    [
     "B",
     "Beste hitzetan, ezaguna da.",
     "In other words, he is famous."
    ],
    [
     "A",
     "Hortaz, jende askoren lagun da.",
     "Thus, he is a friend to many people."
    ],
    [
     "B",
     "Azkenik, Tom atsegin dut.",
     "Finally, I like Tom."
    ]
   ],
   "qs": [
    {
     "q": "What does Tom do besides being a physicist?",
     "a": [
      "he is a novelist",
      "he is a great novelist"
     ]
    },
    {
     "q": "Which word does A use to draw a conclusion?",
     "a": [
      "Hortaz",
      "thus"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal paragraph of four to six sentences. Add points with -az gain and Are gehiago, restate one idea with Beste hitzetan and finish with Hortaz. Use only the patterns and facts of this unit.",
   "sub": "A good answer uses izateaz gain or horretaz gain to add a point, are gehiago for the strongest point, and hortaz for the conclusion, each followed by a comma.",
   "use": [
    "are gehiago",
    "hortaz",
    "beste hitzetan"
   ],
   "model": [
    "Fisikari ezaguna izateaz gain, nobelagile bikaina da. Are gehiago, ez lortzeak ondorio larriak izan ditzake: hazkuntza murriztua, malnutrizioa eta, azkenik, heriotza. Beste hitzetan, alferra da. Hortaz, arkatza asmatu zenean, jende askoren lagun min bihurtu zen.",
    "The model adds a point with -az gain, strengthens it with are gehiago, restates with beste hitzetan and concludes with hortaz."
   ]
  }
 }
]);
