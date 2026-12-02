import { advBlock } from './_adv.js';

// Sepedi B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NSO = advBlock('nso', 29, [
 {
  "level": "A2",
  "title": "Maeto ka sekepe: travel and what you can do",
  "goal": "Talk about a trip and say what a traveller can and cannot do, using o ka and kgona go.",
  "can": [
   "Say what you can do on a trip with o ka kgona go etela",
   "Say what things can be done with e ka, di ka",
   "Say what cannot happen with ka se"
  ],
  "words": [
   [
    "ketelo",
    "visit",
    "n"
   ],
   [
    "sekepe",
    "ship, boat",
    "n"
   ],
   [
    "letsheng",
    "at or to the lake",
    "n"
   ],
   [
    "histori",
    "history",
    "n"
   ],
   [
    "maikhutšo",
    "holiday, rest",
    "n"
   ],
   [
    "sehlogo",
    "theme",
    "n"
   ],
   [
    "kgona",
    "be able",
    "v"
   ],
   [
    "etela",
    "visit",
    "v"
   ],
   [
    "boela morago",
    "go back, return",
    "phrase"
   ],
   [
    "robala",
    "sleep",
    "v"
   ],
   [
    "madulo",
    "accommodation",
    "n"
   ],
   [
    "hlakantšwa",
    "be combined",
    "v"
   ],
   [
    "banamedi",
    "passengers",
    "n"
   ]
  ],
  "grammar": {
   "title": "Saying what is possible: ka and kgona go",
   "summary": "The marker ka before the verb means can or may: o ka kgona go etela motse means you can visit the town.",
   "body": [
    "To say that something is possible, put **ka** between the subject marker and the verb. **o ka** means you can: in \"Se se ra gore **o ka kgona go etela** motse wo wa histori\" the traveller can visit the historic city.",
    "**kgona go** + verb means to be able to do something. It often follows **ka**, as in **o ka kgona go etela** (you can manage to visit).",
    "The subject marker before **ka** changes with the noun, just like in the present tense: **ketelo** takes **e ka** (\"Ketelo ya lefelo **e ka** hlakantšwa le leeto la sekepe\"), while **ditonamente** takes **di ka** (\"Ditonamente tše dinnyane le dipapadi **di ka** bonwa\").",
    "To say that something cannot happen, use **ka se**: \"difolamatšhene tše diswa **di ka se** rekwe\" means new aircraft cannot be bought. Notice that the verb then ends in **-e**: rekw**e**, not rekwa."
   ],
   "ex": [
    [
     "Ketelo ya lefelo e ka hlakantšwa le leeto la sekepe go ya letsheng.",
     "A visit to the site can be combined with a boat trip to the lake."
    ],
    [
     "Se se ra gore o ka kgona go etela motse wo wa histori matšatši a mmalwa mola o boela morago le go robala sekepeng bošego.",
     "This means you can visit the historic city for a few days while going back and sleeping on the ship at night."
    ],
    [
     "Nagabogare ya meetse e ka ba sehlogo se sebotse sa go thea maikhutšo go sona.",
     "Inland waterways can be a good theme to base a holiday around."
    ],
    [
     "Ditonamente tše dinnyane le dipapadi di ka bonwa mo dinakong tše dingwe tša ngwaga.",
     "Smaller tournaments and matches can also be seen here at other times of the year."
    ],
    [
     "Diletšo tša ditšhabatšhaba di ra gore difolamatšhene tše diswa di ka se rekwe.",
     "International sanctions mean that new aircraft cannot be bought."
    ]
   ],
   "drills": [
    [
     "Say in Sepedi: A visit to the site can be combined with a boat trip to the lake.",
     [
      "Ketelo ya lefelo e ka hlakantšwa le leeto la sekepe go ya letsheng."
     ]
    ],
    [
     "Say in Sepedi: Inland waterways can be a good theme to base a holiday around.",
     [
      "Nagabogare ya meetse e ka ba sehlogo se sebotse sa go thea maikhutšo go sona."
     ]
    ],
    [
     "Say in Sepedi: Smaller tournaments and matches can be seen here at other times of the year.",
     [
      "Ditonamente tše dinnyane le dipapadi di ka bonwa mo dinakong tše dingwe tša ngwaga."
     ]
    ],
    [
     "Say in Sepedi: International sanctions mean that new aircraft cannot be bought.",
     [
      "Diletšo tša ditšhabatšhaba di ra gore difolamatšhene tše diswa di ka se rekwe."
     ]
    ],
    [
     "Say in Sepedi: The walls and roofs of ice caves can collapse and cracks can get closed.",
     [
      "Maboto le dihlaka tša mawa a lehlwa a ka wa le go pharoga a ka tswalelwa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planning a boat trip",
   "lines": [
    [
     "A",
     "O nyaka go etela kae?",
     "Where do you want to visit?"
    ],
    [
     "B",
     "Ke nyaka go etela Saint Petersburg ka sekepe.",
     "I want to visit Saint Petersburg by ship."
    ],
    [
     "A",
     "Maeto a dikepe a Saint Petersburg a akaretša nako ka toropong. Banamedi ba dikepe ga ba hloke dinyakwa tša visa (lebelela melawana).",
     "Saint Petersburg cruises include time in town. Cruise passengers do not need visas (check the terms)."
    ],
    [
     "B",
     "Ke tla robala kae?",
     "Where will I sleep?"
    ],
    [
     "A",
     "Se se ra gore o ka kgona go etela motse wo wa histori matšatši a mmalwa mola o boela morago le go robala sekepeng bošego.",
     "This means you can visit the historic city for a few days while going back and sleeping on the ship at night."
    ],
    [
     "B",
     "Ke a leboga. Ke tla etela motse wo wa histori.",
     "Thank you. I will visit this historic city."
    ]
   ],
   "qs": [
    {
     "q": "Where does B want to go?",
     "a": [
      "Saint Petersburg",
      "To Saint Petersburg"
     ]
    },
    {
     "q": "Where will B sleep at night?",
     "a": [
      "On the ship",
      "on the boat"
     ]
    },
    {
     "q": "Do cruise passengers need a visa?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "text": {
   "title": "Maeto ka sekepe",
   "kind": "Article",
   "paras": [
    [
     "Bontši bja maeto a dikepe a go itlhaola a dula nako ye telele ka St. Petersburg, Russia. Maeto a dikepe a Saint Petersburg a akaretša nako ka toropong.",
     "Most Baltic cruises include a long stay in St. Petersburg, Russia. Saint Petersburg cruises include time in town."
    ],
    [
     "Banamedi ba dikepe ga ba hloke dinyakwa tša visa (lebelela melawana). Se se ra gore o ka kgona go etela motse wo wa histori matšatši a mmalwa mola o boela morago le go robala sekepeng bošego.",
     "Cruise passengers do not need visas (check the terms). This means you can visit the historic city for a few days while going back and sleeping on the ship at night."
    ],
    [
     "Nagabogare ya meetse e ka ba sehlogo se sebotse sa go thea maikhutšo go sona. Bakeng sa mohlala go etela mešate go la Moedi wa Loire, moedi wa Rhine goba go sepela ka sekepe go ya ditoropong tša go kgahliša go Danube goba go sepela ka sekepe lebopong la Erie Canal.",
     "Inland waterways can be a good theme to base a holiday around. For example, visiting castles in the Loire Valley or the Rhine valley, taking a boat to interesting cities on the Danube or boating along the Erie Canal."
    ]
   ],
   "qs": [
    {
     "q": "Where do most of these cruises stay a long time?",
     "a": [
      "In St. Petersburg",
      "St. Petersburg, Russia"
     ]
    },
    {
     "q": "Where do cruise passengers sleep?",
     "a": [
      "On the ship",
      "on the boat"
     ]
    },
    {
     "q": "Name one river mentioned for a boat holiday.",
     "a": [
      "The Danube",
      "the Rhine",
      "the Loire"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about a boat trip you would like to take: where you want to go, what you can do there and where you will sleep.",
   "sub": "A good answer names the place, uses o ka kgona go for what is possible, and says where you will sleep.",
   "use": [
    "sekepe",
    "etela"
   ],
   "model": [
    "Ke nyaka go etela Saint Petersburg ka sekepe. Maeto a dikepe a Saint Petersburg a akaretša nako ka toropong. O ka kgona go etela motse wo wa histori matšatši a mmalwa. Ke tla robala sekepeng bošego.",
    "The model names the destination and uses o ka kgona go to say what is possible."
   ]
  }
 },
 {
  "level": "B1",
  "title": "O boletše gore: reporting what was said",
  "goal": "Report what a person or an office said, and what someone wondered, using -rile, o boletše gore and ipotšiša gore.",
  "can": [
   "Report statements with a rile and e rile",
   "Report with o boletše gore",
   "Report a question with ipotšiša gore"
  ],
  "words": [
   [
    "boletše",
    "said, stated",
    "v"
   ],
   [
    "rile",
    "said",
    "v"
   ],
   [
    "kantoro",
    "office",
    "n"
   ],
   [
    "molaodi",
    "governor, manager",
    "n"
   ],
   [
    "setsebi",
    "expert",
    "n"
   ],
   [
    "dipego",
    "reports",
    "n"
   ],
   [
    "begilwego",
    "reported",
    "v"
   ],
   [
    "ipotšiša",
    "wonder, ask oneself",
    "v"
   ],
   [
    "nyakišiša",
    "investigate",
    "v"
   ],
   [
    "phatlalalo",
    "outbreak",
    "n"
   ],
   [
    "ditshenyago",
    "damages",
    "n"
   ],
   [
    "gobetšego",
    "injured",
    "v"
   ],
   [
    "moahlodi",
    "judge",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech: -rile and boletše gore",
   "summary": "To report speech, use a rile or o boletše gore: Maphodisa a rile mmele o bonagetše o be o le fao means the police said that the body appeared to have been there.",
   "body": [
    "The shortest way to report speech is the verb **-rile** (said), followed directly by what was said: \"Maphodisa **a rile** mmele o bonagetše o be o le fao bakeng sa tekano ya letšatši.\" No word for that is needed after **-rile**.",
    "The subject marker in front of **rile** agrees with the speaker: **maphodisa a rile** (the police said), but **kantoro ya molaodi e rile** (the governor's office said), because kantoro takes **e**.",
    "The verb **boletše** (said, stated) is followed by **gore** (that): \"Mr Costello **o boletše gore** ge go gogwa ga maatla a nuclear go thuša ekonomi, Australia e swanetše go ya go e šomiša.\"",
    "The reported clause keeps its own tense. In \"Kantoro ya molaodi e rile lesome-senyane la bao ba gobetšego **e be e le** maphodisa\" the past **e be e le** (were) stays inside the report.",
    "To report a question or a doubt, use **ipotšiša gore** (wonder): \"Motho a ka **ipotšiša gore** khiipoto e tla ba eng ge se sengwe se seswa se etla.\""
   ],
   "ex": [
    [
     "Maphodisa a rile mmele o bonagetše o be o le fao bakeng sa tekano ya letšatši.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Kantoro ya molaodi e rile lesome-senyane la bao ba gobetšego e be e le maphodisa.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "Mr Costello o boletše gore ge go gogwa ga maatla a nuclear go thuša ekonomi, Australia e swanetše go ya go e šomiša.",
     "Mr Costello said that when nuclear power generation helps the economy, Australia should pursue its use."
    ],
    [
     "Danielle Lantagne, setsebi sa bolwetši sa UN, o boletše gore phatlalalo e hlotšwe ke badirakhutšo.",
     "Danielle Lantagne, a UN expert on the disease, stated that the outbreak was caused by the peacekeepers."
    ],
    [
     "Motho a ka ipotšiša gore khiipoto e tla ba eng ge se sengwe se seswa se etla.",
     "One can only wonder what the keyboard will become when something newer comes along."
    ]
   ],
   "drills": [
    [
     "Say in Sepedi: Police said that the body appeared to have been there for about a day.",
     [
      "Maphodisa a rile mmele o bonagetše o be o le fao bakeng sa tekano ya letšatši."
     ]
    ],
    [
     "Say in Sepedi: Police said they suspect a Daesh (ISIL) militant of responsibility for the attack.",
     [
      "Maphodisa a rile ba gononela bošole bja maikarabelo bja Daesh (ISIL) bakeng sa hlaselo."
     ]
    ],
    [
     "Say in Sepedi: The Northern Marianas emergency management office said that there were no damages reported in the nation.",
     [
      "Kantoro ya taolo ya thušo ya ka pela ya Northern Marianas e rile go be go se na ditshenyago tšeo di begilwego ka nageng."
     ]
    ],
    [
     "Say in Sepedi: Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun.",
     [
      "Mengwaga ye dikete ya go feta, monna wa go bitšwa Aristarchus o rile Tshepedišo ya Sola e sepela go dukuluga Letšatši."
     ]
    ],
    [
     "Say in Sepedi: Danielle Lantagne, a UN expert on the disease, stated that the outbreak was caused by the peacekeepers.",
     [
      "Danielle Lantagne, setsebi sa bolwetši sa UN, o boletše gore phatlalalo e hlotšwe ke badirakhutšo."
     ]
    ]
   ],
   "mistake": [
    "Maphodisa o rile mmele o bonagetše o be o le fao bakeng sa tekano ya letšatši.",
    "Maphodisa a rile mmele o bonagetše o be o le fao bakeng sa tekano ya letšatši.",
    "Maphodisa (police) is a ma- noun, so the verb takes the subject marker a, not o."
   ]
  },
  "dialogue": {
   "title": "The news this morning",
   "lines": [
    [
     "A",
     "Maphodisa a rile eng?",
     "What did the police say?"
    ],
    [
     "B",
     "Maphodisa a rile mmele o bonagetše o be o le fao bakeng sa tekano ya letšatši.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "A",
     "Kantoro ya molaodi e rile eng?",
     "What did the governor's office say?"
    ],
    [
     "B",
     "Kantoro ya molaodi e rile lesome-senyane la bao ba gobetšego e be e le maphodisa.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "A",
     "Mr Costello o boletše eng?",
     "What did Mr Costello say?"
    ],
    [
     "B",
     "Mr Costello o boletše gore ge go gogwa ga maatla a nuclear go thuša ekonomi, Australia e swanetše go ya go e šomiša.",
     "Mr Costello said that when nuclear power generation helps the economy, Australia should pursue its use."
    ]
   ],
   "qs": [
    {
     "q": "How long had the body been there, according to the police?",
     "a": [
      "About a day",
      "a day"
     ]
    },
    {
     "q": "How many of the injured were police officers?",
     "a": [
      "Nineteen",
      "19"
     ]
    },
    {
     "q": "What kind of power was Mr Costello talking about?",
     "a": [
      "Nuclear power",
      "nuclear"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news summary in Sepedi. Report what two or three people or offices said, using a rile, e rile and o boletše gore.",
   "sub": "A good answer reports at least two statements, uses the right subject marker for each speaker, and uses gore after boletše.",
   "use": [
    "boletše",
    "rile"
   ],
   "model": [
    "Maphodisa a rile mmele o bonagetše o be o le fao bakeng sa tekano ya letšatši. Kantoro ya molaodi e rile lesome-senyane la bao ba gobetšego e be e le maphodisa. Danielle Lantagne o boletše gore phatlalalo e hlotšwe ke badirakhutšo.",
    "The model reports three statements and matches a and e to the speakers."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ka morago, mafelelong: telling events in order",
  "goal": "Narrate past events in sequence with ka morago, pele ga, ge, o ile a and mafelelong.",
  "can": [
   "Order events with ka morago, ka morago ga and pele ga",
   "Chain past events with o ile a and gomme a",
   "Close a story with mafelelong and go fihla"
  ],
  "words": [
   [
    "ka morago",
    "then, afterwards",
    "phrase"
   ],
   [
    "pele ga",
    "before",
    "phrase"
   ],
   [
    "mafelelong",
    "finally, in the end",
    "adv"
   ],
   [
    "go fihla",
    "until",
    "phrase"
   ],
   [
    "bagolegwa",
    "prisoners, inmates",
    "n"
   ],
   [
    "timile",
    "put out",
    "v"
   ],
   [
    "thomilwe",
    "was started",
    "v"
   ],
   [
    "seopedi",
    "singer",
    "n"
   ],
   [
    "feleseditše",
    "accompanied",
    "v"
   ],
   [
    "etile pele",
    "took the lead",
    "phrase"
   ],
   [
    "sefala",
    "stage",
    "n"
   ],
   [
    "khutšo",
    "peace",
    "n"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: ka morago, pele ga, o ile a",
   "summary": "Ka morago at the start of a sentence means then: Ka morago di Whirling Dervishes di nametše sefala means then the Whirling Dervishes took to the stage.",
   "body": [
    "**Ka morago** at the start of a sentence moves the story on: \"**Ka morago** di Whirling Dervishes di nametše sefala\" (Then the Whirling Dervishes took to the stage). With **ga** and a noun it means after something: \"khutšo **morago ga** poetšo ya Danelaw\" (peace after the reconquest of the Danelaw).",
    "**Pele ga** means before: \"**Pele ga** ba ga Simpsons Simon o be a šomile diponagatšong tše mmalwa\" (Before The Simpsons, Simon had worked on several shows).",
    "A second event in the same story is often linked with **o ile a** or **gomme a** + verb: \"O **ile a** napa a išwa Bookelong bja Addenbrooke\" (He was then taken to Addenbrooke's Hospital) and \"O bile le bona ka 1945 **gomme a dula go fihla** ka 1958\" (He joined them in 1945 and stayed until 1958). **go fihla** here means until.",
    "**Ge** opens a when-clause, and the main event follows: \"**Ge** mošomedi a fihla, ntlwana **e ile ya** thuthupa\" (When the official arrived, the apartment exploded). Note **e ile ya** with ntlwana, because the subject marker follows the noun.",
    "**Mafelelong** (finally, in the end) closes a sequence: \"Sehlopa sa bahlakodiši ba mollo **mafelelong** se timile mollo ka 11:35 pm.\""
   ],
   "ex": [
    [
     "Ka morago di Whirling Dervishes di nametše sefala.",
     "Then the Whirling Dervishes took to the stage."
    ],
    [
     "Pele ga ba ga Simpsons Simon o be a šomile diponagatšong tše mmalwa dikgobeng tša go fapanafapana.",
     "Before The Simpsons, Simon had worked on several shows in various positions."
    ],
    [
     "O bile le bona ka 1945 gomme a dula go fihla ka 1958.",
     "He joined them in 1945 and stayed until 1958."
    ],
    [
     "Ge mošomedi a fihla, ntlwana e ile ya thuthupa.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "England e itemogetše lebaka le letelele la khutšo morago ga poetšo ya Danelaw.",
     "England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "Sehlopa sa bahlakodiši ba mollo mafelelong se timile mollo ka 11:35 pm.",
     "Fire rescue crews eventually put out the fire by 11:35 pm."
    ]
   ],
   "drills": [
    [
     "Say in Sepedi: When the official arrived, the apartment exploded.",
     [
      "Ge mošomedi a fihla, ntlwana e ile ya thuthupa."
     ]
    ],
    [
     "Say in Sepedi: He was subsequently taken to Addenbrooke's Hospital in Cambridge.",
     [
      "O ile a napa a išwa Bookelong bja Addenbrooke go la Cambridge."
     ]
    ],
    [
     "Say in Sepedi: Then, Lakkha Singh took the lead in singing the bhajans.",
     [
      "Ka morago, Lakkha Singh o etile pele go opeleng di bhajans."
     ]
    ],
    [
     "Say in Sepedi: Fire rescue crews eventually put out the fire by 11:35 pm.",
     [
      "Sehlopa sa bahlakodiši ba mollo mafelelong se timile mollo ka 11:35 pm."
     ]
    ],
    [
     "Say in Sepedi: He joined them in 1945 and stayed until 1958.",
     [
      "O bile le bona ka 1945 gomme a dula go fihla ka 1958."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What happened at the bhajan evening?",
   "lines": [
    [
     "A",
     "Go diragetše eng?",
     "What happened?"
    ],
    [
     "B",
     "Ka morago, Lakkha Singh o etile pele go opeleng di bhajans.",
     "Then, Lakkha Singh took the lead in singing the bhajans."
    ],
    [
     "A",
     "Gomme ka morago ga moo?",
     "And after that?"
    ],
    [
     "B",
     "Lakkha Singh o file gape le chhappan bhog bhajan. Seopedi, Raju Khandelwal o be a mo feleseditše.",
     "Lakkha Singh presented the chhappan bhog bhajan as well. Singer Raju Khandelwal was accompanying him."
    ],
    [
     "A",
     "Raju Khandelwal o be a dira eng?",
     "What was Raju Khandelwal doing?"
    ],
    [
     "B",
     "O be a mo feleseditše.",
     "He was accompanying him."
    ]
   ],
   "qs": [
    {
     "q": "Who took the lead in singing the bhajans?",
     "a": [
      "Lakkha Singh"
     ]
    },
    {
     "q": "Who accompanied him?",
     "a": [
      "Raju Khandelwal",
      "the singer Raju Khandelwal"
     ]
    }
   ]
  },
  "text": {
   "title": "Mollo kgolegong",
   "kind": "Article",
   "paras": [
    [
     "Gare ga 10:00-11:00 pm MDT, mollo o thomilwe ke bagolegwa ka jarateng.",
     "Between 10:00 and 11:00 pm MDT, a fire was started by the inmates in the yard."
    ],
    [
     "Baboledišane ba lekile go phošolla seemo, efela dinyakwa tša bagolegwa ga se tša hlaka.",
     "Negotiators tried to rectify the situation, but the prisoners' demands are not clear."
    ],
    [
     "Sehlopa sa bahlakodiši ba mollo mafelelong se timile mollo ka 11:35 pm.",
     "Fire rescue crews eventually put out the fire by 11:35 pm."
    ]
   ],
   "qs": [
    {
     "q": "Who started the fire?",
     "a": [
      "The inmates",
      "the prisoners"
     ]
    },
    {
     "q": "Where was the fire started?",
     "a": [
      "In the yard",
      "the yard"
     ]
    },
    {
     "q": "When was the fire put out?",
     "a": [
      "By 11:35 pm",
      "11:35 pm"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ka lebaka la: giving reasons",
  "goal": "Give reasons with ka lebaka la, ka lebaka la gore and ka ge.",
  "can": [
   "Give a cause with ka lebaka la + noun",
   "Give a reason clause with ka lebaka la gore and ka ge",
   "Ask why with ka lebaka la eng?"
  ],
  "words": [
   [
    "ka lebaka la",
    "because of",
    "phrase"
   ],
   [
    "ka lebaka la gore",
    "because",
    "phrase"
   ],
   [
    "ka ge",
    "since, because",
    "phrase"
   ],
   [
    "dihlapi",
    "fish",
    "n"
   ],
   [
    "ditšhila",
    "dirt, toxins",
    "n"
   ],
   [
    "nalete",
    "needle",
    "n"
   ],
   [
    "tšhipi",
    "iron, steel",
    "n"
   ],
   [
    "papametše",
    "floats",
    "v"
   ],
   [
    "mantšu",
    "words",
    "n"
   ],
   [
    "pitšo",
    "pronunciation",
    "n"
   ],
   [
    "ngwadiwago",
    "written",
    "v"
   ],
   [
    "molato",
    "case, charge",
    "n"
   ],
   [
    "ahlotšwe",
    "was tried",
    "v"
   ],
   [
    "hwa",
    "die",
    "v"
   ]
  ],
  "grammar": {
   "title": "Giving reasons: ka lebaka la, ka ge",
   "summary": "Ka lebaka la + noun means because of: Dihlapi gantši di hwa ka lebaka la ditšhila means fish often die because of toxins.",
   "body": [
    "**Ka lebaka la** + a noun means because of: \"Nalete ya tšhipi e papametše ka godimo ga meetse **ka lebaka la** kgohlaganyo ya ka godimo\" (the steel needle floats because of surface tension).",
    "When the reason is a full clause with its own verb, add **gore**: **ka lebaka la gore**. \"Molato o ahlotšwe Virginia **ka lebaka la gore** ke legae go moabi wa go etapele wa tirelo ya inthanete AOL\" (because it is the home of AOL).",
    "**Ka ge** also introduces a reason clause (since, because): \"Pitšo ya mantšu e tloga e le bonolo ka se-Italian **ka ge** mantšu a mantši a bitšwa ka tsela yeo a ngwadiwago ka gona.\"",
    "An action can be the cause too: use **ka lebaka la go** + verb, as in \"**Ka lebaka la go** atlega ga bona ka dikepe tša ka fase ga meetse\" (because of their success with submarines). To ask why, the same phrase takes **eng**: **ka lebaka la eng?**"
   ],
   "ex": [
    [
     "Nalete ya tšhipi e papametše ka godimo ga meetse ka lebaka la kgohlaganyo ya ka godimo.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Dihlapi gantši di hwa ka lebaka la ditšhila tše ntši ka gare ga meetse.",
     "Fish often die because of the high concentration of toxins in the water."
    ],
    [
     "Pitšo ya mantšu e tloga e le bonolo ka se-Italian ka ge mantšu a mantši a bitšwa ka tsela yeo a ngwadiwago ka gona.",
     "Pronunciation is relatively easy in Italian since most words are pronounced exactly as they are written."
    ],
    [
     "Molato o ahlotšwe Virginia ka lebaka la gore ke legae go moabi wa go etapele wa tirelo ya inthanete AOL, khamphane yeo e tlišitšego ditatofatšo.",
     "The case was tried in Virginia because it is home to the leading internet service provider AOL, the company that brought the charges."
    ],
    [
     "Ka lebaka la go atlega ga bona ka dikepe tša ka fase ga meetse, ka morago ga ntwa ga go tshepšwe ge e ba maJeremane a sa na le tše ntšhi.",
     "Because of their success with submarines, after the war Germans are not trusted to have many of them."
    ]
   ],
   "drills": [
    [
     "Say in Sepedi: The steel needle floats on top of the water because of surface tension.",
     [
      "Nalete ya tšhipi e papametše ka godimo ga meetse ka lebaka la kgohlaganyo ya ka godimo."
     ]
    ],
    [
     "Say in Sepedi: Fish often die because of the high concentration of toxins in the water.",
     [
      "Dihlapi gantši di hwa ka lebaka la ditšhila tše ntši ka gare ga meetse."
     ]
    ],
    [
     "Say in Sepedi: Pronunciation is relatively easy in Italian since most words are pronounced exactly as they are written.",
     [
      "Pitšo ya mantšu e tloga e le bonolo ka se-Italian ka ge mantšu a mantši a bitšwa ka tsela yeo a ngwadiwago ka gona."
     ]
    ],
    [
     "Say in Sepedi: The case was tried in Virginia because it is home to the leading internet service provider AOL, the company that brought the charges.",
     [
      "Molato o ahlotšwe Virginia ka lebaka la gore ke legae go moabi wa go etapele wa tirelo ya inthanete AOL, khamphane yeo e tlišitšego ditatofatšo."
     ]
    ],
    [
     "Say in Sepedi: This seems sensible, because the Earth doesn't feel as if it's moving, does it?",
     [
      "Se se bonagala e le sa go ba le kgopolo, ka lebaka la gore Lefase ga le kwagale ikego le a šuta, go go bjalo?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking why",
   "lines": [
    [
     "A",
     "Pitšo ya mantšu ka se-Italian e bjang?",
     "What is pronunciation like in Italian?"
    ],
    [
     "B",
     "Pitšo ya mantšu e tloga e le bonolo ka se-Italian ka ge mantšu a mantši a bitšwa ka tsela yeo a ngwadiwago ka gona.",
     "Pronunciation is relatively easy in Italian since most words are pronounced exactly as they are written."
    ],
    [
     "A",
     "Dihlapi gantši di hwa ka lebaka la eng?",
     "Why do fish often die?"
    ],
    [
     "B",
     "Dihlapi gantši di hwa ka lebaka la ditšhila tše ntši ka gare ga meetse.",
     "Fish often die because of the high concentration of toxins in the water."
    ],
    [
     "A",
     "Nalete ya tšhipi e papametše ka godimo ga meetse ka lebaka la eng?",
     "Why does the steel needle float on top of the water?"
    ],
    [
     "B",
     "Nalete ya tšhipi e papametše ka godimo ga meetse ka lebaka la kgohlaganyo ya ka godimo.",
     "The steel needle floats on top of the water because of surface tension."
    ]
   ],
   "qs": [
    {
     "q": "Why is Italian pronunciation easy?",
     "a": [
      "Most words are pronounced as they are written",
      "words are pronounced as written"
     ]
    },
    {
     "q": "Why do fish often die?",
     "a": [
      "Because of toxins in the water",
      "toxins in the water"
     ]
    },
    {
     "q": "Why does the needle float?",
     "a": [
      "Because of surface tension",
      "surface tension"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Gantši, ka nako yengwe: how often",
  "goal": "Describe habits and how often things happen with gantši, ka nako yengwe and dula + verb.",
  "can": [
   "Say often with gantši",
   "Say sometimes with ka nako yengwe and ka dinako tše dingwe",
   "Say always or remains with e dula e and bo dula bo"
  ],
  "words": [
   [
    "ka nako yengwe",
    "sometimes",
    "phrase"
   ],
   [
    "ka dinako tše dingwe",
    "sometimes",
    "phrase"
   ],
   [
    "mmino",
    "music",
    "n"
   ],
   [
    "gatišwa",
    "be recorded",
    "v"
   ],
   [
    "dikhomphuthara",
    "computers",
    "n"
   ],
   [
    "medumo",
    "sounds",
    "n"
   ],
   [
    "maloko",
    "members",
    "n"
   ],
   [
    "sehlopa",
    "group, team",
    "n"
   ],
   [
    "gabjale",
    "now, nowadays",
    "adv"
   ],
   [
    "mosegare",
    "daytime",
    "n"
   ],
   [
    "sentara",
    "centre",
    "n"
   ],
   [
    "dihlakahlaka",
    "islands",
    "n"
   ],
   [
    "fetoga",
    "change",
    "v"
   ]
  ],
  "grammar": {
   "title": "Habits and frequency: gantši, ka nako yengwe, dula",
   "summary": "Gantši means often: Mmino o gatišwa gantši go šomišwa dikhomphuthara means music is often recorded using computers.",
   "body": [
    "**Gantši** (often) can come after the verb, as in \"Mmino o gatišwa **gantši** go šomišwa dikhomphuthara\", or between the subject and the verb, as in \"Maloko a sehlopa **gantši** a šoma bjalo ka lefelo la boikgokaganyo\".",
    "For sometimes, use **ka nako yengwe**: \"dihlakahlaka **ka nako yengwe** di naganwa bjale ka 'Hawaii ka fase'\" (the islands are sometimes thought of as Hawaii down under). The plural **ka dinako tše dingwe** is also used.",
    "To say that something always happens or keeps being so, use **dula** followed by a second verb with the same subject marker: \"e **dula e** na le dilo tše dintši\" (it always has a lot going on) and \"boemo bja yona bja khemikale **bo dula bo** tswana\" (its chemical state remains the same).",
    "**Gabjale** (now, nowadays) describes the present situation: \"**Gabjale** e šoma bjalo ka sentara ya plaza\" (It now functions as the central plaza)."
   ],
   "ex": [
    [
     "Mmino o gatišwa gantši go šomišwa dikhomphuthara tša go hlakahlakantšha go sepediša le go hlakanya medumo mmogo.",
     "Music is often recorded using sophisticated computers to process and mix sounds together."
    ],
    [
     "Maloko a sehlopa gantši a šoma bjalo ka lefelo la boikgokaganyo bakeng sa sehlopa sa ka pela sa go bonwa.",
     "Virtual team members often function as the point of contact for their immediate physical group."
    ],
    [
     "Ka nako ya go tswana le ya Hawaii, dihlakahlaka ka nako yengwe di naganwa bjale ka \"Hawaii ka fase\".",
     "With the same time zone as Hawaii, the islands are sometimes thought of as \"Hawaii down under\"."
    ],
    [
     "Gabjale e šoma bjalo ka sentara ya plaza, gomme e dula e na le dilo tše dintši tšeo di diregago, mosegare le bošego.",
     "It now functions as the central plaza, and always has a lot of things going on, day and night."
    ],
    [
     "Le ge boemo bja yona bo ka fetoga, boemo bja yona bja khemikale bo dula bo tswana.",
     "Although its physical state may change, its chemical state remains the same."
    ]
   ],
   "drills": [
    [
     "Say in Sepedi: Music is often recorded using sophisticated computers to process and mix sounds together.",
     [
      "Mmino o gatišwa gantši go šomišwa dikhomphuthara tša go hlakahlakantšha go sepediša le go hlakanya medumo mmogo."
     ]
    ],
    [
     "Say in Sepedi: Virtual team members often function as the point of contact for their immediate physical group.",
     [
      "Maloko a sehlopa gantši a šoma bjalo ka lefelo la boikgokaganyo bakeng sa sehlopa sa ka pela sa go bonwa."
     ]
    ],
    [
     "Say in Sepedi: It now functions as the central plaza, and always has a lot of things going on, day and night.",
     [
      "Gabjale e šoma bjalo ka sentara ya plaza, gomme e dula e na le dilo tše dintši tšeo di diregago, mosegare le bošego."
     ]
    ],
    [
     "Say in Sepedi: With the same time zone as Hawaii, the islands are sometimes thought of as \"Hawaii down under\".",
     [
      "Ka nako ya go tswana le ya Hawaii, dihlakahlaka ka nako yengwe di naganwa bjale ka \"Hawaii ka fase\"."
     ]
    ],
    [
     "Say in Sepedi: Although its physical state may change, its chemical state remains the same.",
     [
      "Le ge boemo bja yona bo ka fetoga, boemo bja yona bja khemikale bo dula bo tswana."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Work and town life",
   "lines": [
    [
     "A",
     "O šoma eng?",
     "What work do you do?"
    ],
    [
     "B",
     "Ke šoma ka dikhomphuthara.",
     "I work with computers."
    ],
    [
     "A",
     "O di šomiša gantši?",
     "Do you use them often?"
    ],
    [
     "B",
     "Mmino o gatišwa gantši go šomišwa dikhomphuthara tša go hlakahlakantšha go sepediša le go hlakanya medumo mmogo.",
     "Music is often recorded using sophisticated computers to process and mix sounds together."
    ],
    [
     "A",
     "Ka nako yengwe ke ya toropong bošego.",
     "Sometimes I go to town at night."
    ],
    [
     "B",
     "Gabjale e šoma bjalo ka sentara ya plaza, gomme e dula e na le dilo tše dintši tšeo di diregago, mosegare le bošego.",
     "It now functions as the central plaza, and always has a lot of things going on, day and night."
    ]
   ],
   "qs": [
    {
     "q": "What does B work with?",
     "a": [
      "Computers",
      "with computers"
     ]
    },
    {
     "q": "When are things going on in the plaza?",
     "a": [
      "Day and night",
      "always"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "O be o ka: hypothetical and unreal situations",
  "goal": "Talk about unreal situations and what could have happened with ge o be o, o be o ka, di be di ka se and a ka be a.",
  "can": [
   "Say what would happen in an unreal situation with ge o be o … o be o ka",
   "Say what would not have been possible with di be di ka se kgone",
   "Say what could have happened with a ka be a"
  ],
  "words": [
   [
    "lebopo",
    "shore",
    "n"
   ],
   [
    "maswikana",
    "pebbles",
    "n"
   ],
   [
    "mafenstere",
    "windows",
    "n"
   ],
   [
    "maboto",
    "walls",
    "n"
   ],
   [
    "hlaselo",
    "attack",
    "n"
   ],
   [
    "madira",
    "army, navy",
    "n"
   ],
   [
    "hlahlamolotše",
    "destroyed",
    "v"
   ],
   [
    "ekarego",
    "as if",
    "conj"
   ],
   [
    "lapiša",
    "tire, exhaust",
    "v"
   ],
   [
    "tsoga",
    "wake up",
    "v"
   ],
   [
    "dikgetho",
    "elections",
    "n"
   ],
   [
    "molaotheo",
    "constitution",
    "n"
   ],
   [
    "ganetša",
    "contradict",
    "v"
   ]
  ],
  "grammar": {
   "title": "Hypothetical and unreal conditions",
   "summary": "Ge o be o … o be o ka describes an unreal situation: ge o be o eme kgauswi le lebopo, o be o ka kgona go bona fase means if you were standing near the shore, you would be able to see the bottom.",
   "body": [
    "Real conditions use **ge** with the present. For an imagined situation, put **be** into both halves: **ge o be o** eme (if you were standing) and **o be o ka** kgona (you would be able to). See \"Kafao **ge o be o eme** kgauswi le lebopo, **o be o ka kgona** go bona fase\".",
    "In the negative, **ka se** follows **be**: \"Mafenstere a yona a magolo ... le maboto a masese **di be di ka se kgone** go lwantšha hlaselo\" (would not have been able to resist an attack).",
    "To say what could have happened in the past but did not, use **a ka be a** + the perfect form of the verb: \"Madira a Bogoši ... **a ka be a hlahlamolotše** sehlopha se sengwe le se sengwe sa hlaselo\" (could have destroyed any invasion fleet).",
    "**Go be go tlo ba** expresses what would have been, seen from the past: \"go phumula dikgetho **go be go tlo ba** kgahlanong le molaotheo\" (cancelling the runoff would have been against the constitution).",
    "**Ekarego** (as if) compares with an imagined case: \"Se se no lapiša tše **ekarego** o tlo tsoga metsotso ye masomepedi ... go lebelela TV.\""
   ],
   "ex": [
    [
     "Kafao ge o be o eme kgauswi le lebopo, o be o ka kgona go bona fase go ya mo go lego maswikana goba ditšhila tšeo di bego di le gona kua fase.",
     "So if you were standing by the shoreline, you would be able to see down to whatever pebbles or dirt were on the bottom."
    ],
    [
     "Mafenstere a yona a magolo a go bona tša ka gare le maboto a masese di be di ka se kgone go lwantšha hlaselo ya maikemišetšo sebaka se setelele.",
     "Its large glazed windows and thin walls would not have been able to resist a determined attack for long."
    ],
    [
     "Efela Madira a Bogoši a be a sa tiile kudu go feta Madira a German (“Kriegsmarine”) gape gomme a ka be a hlahlamolotše sehlopha se sengwe le se sengwe sa hlaselo seo se rometšwego go lefelo la English.",
     "But the Royal Navy was still much stronger than the German Navy (Kriegsmarine) and could have destroyed any invasion fleet sent across the English Channel."
    ],
    [
     "Se se ganetša dipego tša peleng, tšeo di rilego go phumula dikgetho go be go tlo ba kgahlanong le molaotheo.",
     "This contradicts earlier reports, which said that cancelling the runoff would have been against the constitution."
    ],
    [
     "Se se no lapiša tše ekarego o tlo tsoga metsotso ye masomepedi goba masometharo a mangwe le a mangwe go lebelela TV.",
     "This is just as exhausting as if you were to wake up every twenty or thirty minutes and watch TV."
    ]
   ],
   "drills": [
    [
     "Say in Sepedi: So if you were standing by the shoreline, you would be able to see down to whatever pebbles or dirt were on the bottom.",
     [
      "Kafao ge o be o eme kgauswi le lebopo, o be o ka kgona go bona fase go ya mo go lego maswikana goba ditšhila tšeo di bego di le gona kua fase."
     ]
    ],
    [
     "Say in Sepedi: Its large glazed windows and thin walls would not have been able to resist a determined attack for long.",
     [
      "Mafenstere a yona a magolo a go bona tša ka gare le maboto a masese di be di ka se kgone go lwantšha hlaselo ya maikemišetšo sebaka se setelele."
     ]
    ],
    [
     "Say in Sepedi: This contradicts earlier reports, which said that cancelling the runoff would have been against the constitution.",
     [
      "Se se ganetša dipego tša peleng, tšeo di rilego go phumula dikgetho go be go tlo ba kgahlanong le molaotheo."
     ]
    ],
    [
     "Say in Sepedi: This is just as exhausting as if you were to wake up every twenty or thirty minutes and watch TV.",
     [
      "Se se no lapiša tše ekarego o tlo tsoga metsotso ye masomepedi goba masometharo a mangwe le a mangwe go lebelela TV."
     ]
    ],
    [
     "Say in Sepedi: If you get hurt trying to help, you may only serve to make matters worse.",
     [
      "Ge o ka gobala o leka go thuša, o ka dira gore dilo di senyege le go feta."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What if?",
   "lines": [
    [
     "A",
     "Ge o be o eme kgauswi le lebopo, o be o ka bona eng?",
     "If you were standing near the shore, what would you see?"
    ],
    [
     "B",
     "Kafao ge o be o eme kgauswi le lebopo, o be o ka kgona go bona fase go ya mo go lego maswikana goba ditšhila tšeo di bego di le gona kua fase.",
     "So if you were standing by the shoreline, you would be able to see down to whatever pebbles or dirt were on the bottom."
    ],
    [
     "A",
     "Ntlo ye e be e ka kgona go lwantšha hlaselo?",
     "Would this house have been able to resist an attack?"
    ],
    [
     "B",
     "Mafenstere a yona a magolo a go bona tša ka gare le maboto a masese di be di ka se kgone go lwantšha hlaselo ya maikemišetšo sebaka se setelele.",
     "Its large glazed windows and thin walls would not have been able to resist a determined attack for long."
    ],
    [
     "A",
     "Madira a Bogoši a be a ka dira eng?",
     "What could the Royal Navy have done?"
    ],
    [
     "B",
     "Efela Madira a Bogoši a be a sa tiile kudu go feta Madira a German (“Kriegsmarine”) gape gomme a ka be a hlahlamolotše sehlopha se sengwe le se sengwe sa hlaselo seo se rometšwego go lefelo la English.",
     "But the Royal Navy was still much stronger than the German Navy (Kriegsmarine) and could have destroyed any invasion fleet sent across the English Channel."
    ]
   ],
   "qs": [
    {
     "q": "What would you see from the shoreline?",
     "a": [
      "Pebbles or dirt on the bottom",
      "the bottom"
     ]
    },
    {
     "q": "Could the house have resisted a determined attack for long?",
     "a": [
      "No"
     ]
    },
    {
     "q": "Which navy was stronger?",
     "a": [
      "The Royal Navy",
      "the British navy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph imagining a different past: describe what you would have seen, what would not have been possible, and what could have happened.",
   "sub": "A good answer uses ge o be o … o be o ka, one negative with di be di ka se, and one a ka be a + perfect.",
   "use": [
    "lebopo",
    "hlaselo"
   ],
   "model": [
    "Ge o be o eme kgauswi le lebopo, o be o ka kgona go bona fase. Mafenstere a magolo le maboto a masese di be di ka se kgone go lwantšha hlaselo. Madira a Bogoši a ka be a hlahlamolotše sehlopha sa hlaselo.",
    "The model combines an unreal condition, a negative hypothesis and a past possibility."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Go tšwa … go ya: describing processes",
  "goal": "Describe how a process unfolds step by step, from a source to a result, and how things changed over time.",
  "can": [
   "Describe stages with ka morago and relative clauses such as bjoo ka morago bo yago",
   "Describe source and direction with go tšwa and go iša",
   "Describe change with tlošitšwe and di ile tša tsebišwa"
  ],
  "words": [
   [
    "disele",
    "cells",
    "n"
   ],
   [
    "maekrosko",
    "microscope",
    "n"
   ],
   [
    "dibolo",
    "balls",
    "n"
   ],
   [
    "kamora",
    "room",
    "n"
   ],
   [
    "bolwetši",
    "disease",
    "n"
   ],
   [
    "dikolobe",
    "pigs",
    "n"
   ],
   [
    "menang",
    "mosquitoes",
    "n"
   ],
   [
    "tswaetša",
    "infect",
    "v"
   ],
   [
    "twatši",
    "virus, disease",
    "n"
   ],
   [
    "tsebišwa",
    "be introduced",
    "v"
   ],
   [
    "tlošitšwe",
    "were removed, replaced",
    "v"
   ],
   [
    "diporo",
    "rails",
    "n"
   ],
   [
    "dithuto",
    "studies",
    "n"
   ],
   [
    "šišinya",
    "suggest",
    "v"
   ]
  ],
  "grammar": {
   "title": "Describing processes and procedures",
   "summary": "A process is told step by step with ka morago and go tšwa: Bolwetši bo rwalwa ke dikolobe, bjoo ka morago bo yago bathong ka menang means the disease is carried by pigs and then passes to humans through mosquitoes.",
   "body": [
    "A relative clause with **ka morago** adds the next stage of a process to the same sentence: \"Bolwetši bo rwalwa ke dikolobe, **bjoo ka morago bo yago** bathong ka menang\" (which then goes to humans through mosquitoes). **Bjoo** agrees with **bolwetši**.",
    "Source and range are given with **go tšwa** (from) and **go iša go** (up to): \"mafolofolo a tlaleletšo ao di a hweditšego **go tšwa** seetšeng\" (the extra energy they got from the light) and \"a ka tswaetša 10 **go iša go** 15\" (may infect 10 to 15).",
    "Cause and result in a procedure: **ge** + condition, then **o tla bona gore** for the result: \"**Ge** o ka lebelela dilo tša go phela ka fase ga maekrosko, **o tla bona gore** di dirilwe ka disekwere goba dibolo tše nnyane.\"",
    "Change over time is told with passive perfects such as **tlošitšwe** (were removed) and the narrative **di ile tša** + verb: \"maotwana a kota **a tlošitšwe** legatong la maotwana a tšhipi. Ka 1767, diporo tša tšhipi **di ile tša tsebišwa**.\"",
    "Several effects of one cause can be chained with **gomme**: \"Di tšweletša memoya ya godimo ... **gomme** di ka kgona go phagamiša dili tša boima\" (they generate high winds and can lift heavy objects)."
   ],
   "ex": [
    [
     "Bolwetši bo rwalwa ke dikolobe, bjoo ka morago bo yago bathong ka menang.",
     "The disease is carried by pigs, and then passes to humans through mosquitoes."
    ],
    [
     "Go boele maemong a tšona a mafolofolo a morago, di swanetše di tloše mafolofolo a tlaleletšo ao di a hweditšego go tšwa seetšeng.",
     "To return to their previous energy level, they must get rid of the extra energy they got from the light."
    ],
    [
     "Ge o ka lebelela dilo tša go phela ka fase ga maekrosko, o tla bona gore di dirilwe ka disekwere goba dibolo tše nnyane.",
     "If you look at living things under a microscope, you will see that they are made of small squares or balls."
    ],
    [
     "Mafelelong, maotwana a kota a tlošitšwe legatong la maotwana a tšhipi. Ka 1767, diporo tša tšhipi di ile tša tsebišwa.",
     "Eventually, wooden wheels were replaced by iron wheels. In 1767, iron rails were introduced."
    ],
    [
     "Di tšweletša memoya ya godimo (gantši dimile/iri tše 100-200) gomme di ka kgona go phagamiša dili tša boima, go di rwala bjale ka ge ledimo le legolo la pula le šuta.",
     "They generate high winds (often 100-200 miles per hour) and can lift heavy objects into the air, carrying them as the tornado moves."
    ]
   ],
   "drills": [
    [
     "Say in Sepedi: The disease is carried by pigs, and then passes to humans through mosquitoes.",
     [
      "Bolwetši bo rwalwa ke dikolobe, bjoo ka morago bo yago bathong ka menang."
     ]
    ],
    [
     "Say in Sepedi: If you look at living things under a microscope, you will see that they are made of small squares or balls.",
     [
      "Ge o ka lebelela dilo tša go phela ka fase ga maekrosko, o tla bona gore di dirilwe ka disekwere goba dibolo tše nnyane."
     ]
    ],
    [
     "Say in Sepedi: Eventually, wooden wheels were replaced by iron wheels. In 1767, iron rails were introduced.",
     [
      "Mafelelong, maotwana a kota a tlošitšwe legatong la maotwana a tšhipi. Ka 1767, diporo tša tšhipi di ile tša tsebišwa."
     ]
    ],
    [
     "Say in Sepedi: To return to their previous energy level, they must get rid of the extra energy they got from the light.",
     [
      "Go boele maemong a tšona a mafolofolo a morago, di swanetše di tloše mafolofolo a tlaleletšo ao di a hweditšego go tšwa seetšeng."
     ]
    ],
    [
     "Say in Sepedi: Cell comes from the Latin word cella, which means small room.",
     [
      "Lentšu la sele le tšwa go lentšu la Latin la cella leo le rago gore kamora ye nnyane."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "How a disease spreads",
   "lines": [
    [
     "A",
     "Bolwetši bo rwalwa ke eng?",
     "What carries the disease?"
    ],
    [
     "B",
     "Bolwetši bo rwalwa ke dikolobe, bjoo ka morago bo yago bathong ka menang.",
     "The disease is carried by pigs, and then passes to humans through mosquitoes."
    ],
    [
     "A",
     "Gomme ka morago ga moo?",
     "And after that?"
    ],
    [
     "B",
     "Nakong ya go lekana ngwaga, motho yo wa tswaeditšwego a ka tswaetša 10 go iša go 15 ya dikgokaganyi tša kgauswi.",
     "In one year's time, an infected person may infect 10 to 15 close contacts."
    ],
    [
     "A",
     "Dithuto di šišinya eng?",
     "What do studies suggest?"
    ],
    [
     "B",
     "Dithuto tše dingwe di šišinya gore twatši e swanetše go okofala pele ga ge e ka hlola phulego ya bolwetše lefaseng ka bophara, o laeditše.",
     "Some studies suggest that the disease must become less lethal before it can cause a global epidemic, he noted."
    ]
   ],
   "qs": [
    {
     "q": "What carries the disease?",
     "a": [
      "Pigs"
     ]
    },
    {
     "q": "How does it reach humans?",
     "a": [
      "Through mosquitoes",
      "mosquitoes"
     ]
    },
    {
     "q": "How many close contacts may an infected person infect in a year?",
     "a": [
      "10 to 15",
      "ten to fifteen"
     ]
    }
   ]
  },
  "text": {
   "title": "Disele",
   "kind": "Article",
   "paras": [
    [
     "Lentšu la sele le tšwa go lentšu la Latin la cella leo le rago gore kamora ye nnyane.",
     "Cell comes from the Latin word cella, which means small room."
    ],
    [
     "Ge o ka lebelela dilo tša go phela ka fase ga maekrosko, o tla bona gore di dirilwe ka disekwere goba dibolo tše nnyane.",
     "If you look at living things under a microscope, you will see that they are made of small squares or balls."
    ],
    [
     "Disele ke motheo gape di bohlokwa kudu go thuto ya bophelo, ka therešo, gantši di bitšwa \"dikarolo tša go aga bophelo\".",
     "Cells are so basic and important to the study of life that, in fact, they are often called \"the building blocks of life\"."
    ]
   ],
   "qs": [
    {
     "q": "Which language does the word for cell come from?",
     "a": [
      "Latin",
      "from Latin"
     ]
    },
    {
     "q": "What does cella mean?",
     "a": [
      "Small room",
      "a small room"
     ]
    },
    {
     "q": "What are cells often called?",
     "a": [
      "The building blocks of life",
      "building blocks of life"
     ]
    }
   ]
  }
 }
]);
