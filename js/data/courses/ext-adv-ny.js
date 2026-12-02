import { advBlock } from './_adv.js';

// Chichewa B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NY = advBlock('ny', 24, [
 {
  "level": "A1",
  "title": "Ndifuna: saying what you want",
  "goal": "Say what you want to have, eat, drink, buy or do with ndifuna and tikufuna.",
  "can": [
   "Say Ndifuna + a thing: Ndifuna madzi ozizira",
   "Say Ndifuna + ku- verb: Ndifuna kugula malalanje",
   "Say what we want with Tikufuna"
  ],
  "words": [
   [
    "ndifuna",
    "I want",
    "v"
   ],
   [
    "tikufuna",
    "we want",
    "v"
   ],
   [
    "kugona",
    "to sleep",
    "v"
   ],
   [
    "kugula",
    "to buy",
    "v"
   ],
   [
    "nthoci",
    "bananas",
    "n"
   ],
   [
    "malalanje",
    "oranges",
    "n"
   ],
   [
    "zinanadzi",
    "pineapples",
    "n"
   ],
   [
    "ozizira",
    "cold (of water)",
    "adj"
   ],
   [
    "akupya",
    "hot (of water)",
    "adj"
   ],
   [
    "ziganizo",
    "sentences",
    "n"
   ],
   [
    "zanthunthu",
    "complete (of sentences)",
    "adj"
   ],
   [
    "njala",
    "hunger",
    "n"
   ],
   [
    "timvera",
    "we feel",
    "v"
   ]
  ],
  "grammar": {
   "title": "Wanting things and actions: ndifuna",
   "summary": "Put what you want straight after ndifuna: Ndifuna madzi ozizira means I want cold water.",
   "body": [
    "**Ndifuna** means I want. It is one word: the prefix **ndi-** (I) on the verb **-funa** (want). Chichewa puts the subject on the verb as a prefix, so you do not need a separate word for I: **Ndifuna kugona.** (I want to sleep.)",
    "To want a thing, put the noun straight after the verb: **Ndifuna madzi ozizira.** (I want cold water.) The describing word comes after the noun, as Chichewa always orders noun and adjective: **madzi ozizira** (cold water), **madzi akupya** (hot water).",
    "To want to do something, use the **ku-** form of a verb after **ndifuna**: **Ndifuna kugula malalanje.** (I want to buy oranges.) Swap the last word for other fruit: **Ndifuna kugula zinanadzi.** (pineapples). The sentence **Ndifuna kugula nthoci.** (bananas) shows an older spelling: written **c** here is the sound spelled **ch** today.",
    "For we, the prefix is **ti-**: **Tikufuna ziganizo zanthunthu.** (We want complete sentences.) To say you do not want something, the verb starts with **si-**: **Sindikufuna kupita kusukulu.** (I don't want to go to school.)"
   ],
   "ex": [
    [
     "Ndifuna kugona.",
     "I want to sleep."
    ],
    [
     "Ndifuna madzi ozizira.",
     "I want cold water."
    ],
    [
     "Ndifuna madzi akupya.",
     "I want hot water."
    ],
    [
     "Ndifuna kugula malalanje.",
     "I want to buy oranges."
    ],
    [
     "Tikufuna ziganizo zanthunthu.",
     "We want complete sentences."
    ],
    [
     "Sindikufuna kupita kusukulu.",
     "I don't want to go to school."
    ]
   ],
   "drills": [
    [
     "Say in Chichewa: I want to sleep.",
     [
      "Ndifuna kugona."
     ]
    ],
    [
     "Say in Chichewa: I want cold water.",
     [
      "Ndifuna madzi ozizira."
     ]
    ],
    [
     "Say in Chichewa: I want hot water.",
     [
      "Ndifuna madzi akupya."
     ]
    ],
    [
     "Say in Chichewa: I want to buy pineapples.",
     [
      "Ndifuna kugula zinanadzi."
     ]
    ],
    [
     "Say in Chichewa: I want to buy bananas.",
     [
      "Ndifuna kugula nthoci."
     ]
    ],
    [
     "Say in Chichewa: We want complete sentences.",
     [
      "Tikufuna ziganizo zanthunthu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Madzulo: what do you want?",
   "lines": [
    [
     "A",
     "Kodi muli kumva bwanji tsopano?",
     "How are you feeling now?"
    ],
    [
     "B",
     "Timvera njala.",
     "We feel hungry."
    ],
    [
     "A",
     "Ana akupangilani cakudya?",
     "Have the children fixed food for you?"
    ],
    [
     "B",
     "Ayi. Ndifuna kugula nthoci.",
     "No. I want to buy bananas."
    ],
    [
     "A",
     "Ndifuna kugula malalanje.",
     "I want to buy oranges."
    ],
    [
     "B",
     "Ndifuna madzi ozizira.",
     "I want cold water."
    ],
    [
     "A",
     "Ndifuna kugona. Usiku wabwino!",
     "I want to sleep. Good night!"
    ]
   ],
   "qs": [
    {
     "q": "What does B want to buy?",
     "a": [
      "Bananas",
      "nthoci"
     ]
    },
    {
     "q": "What does A want to do at the end?",
     "a": [
      "Sleep",
      "To sleep"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a friend saying how you feel and what you want this evening: food, a drink, things to buy and what you want to do.",
   "sub": "A good answer uses ndifuna with a noun and with a ku- verb at least twice each, and puts adjectives after the noun.",
   "use": [
    "nthoci",
    "ozizira",
    "kugona"
   ],
   "model": [
    "Timvera njala. Ndifuna kugula nthoci. Ndifuna kugula malalanje. Ndifuna madzi ozizira. Ndifuna kugona.",
    "The model uses ndifuna both with a noun and with ku- verbs, and keeps the adjective after madzi."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Pano, kuno, muno: this place",
  "goal": "Say on, at or in this place with pano, kuno and muno, and ask where something is.",
  "can": [
   "Say panjinga pano, kutauni kuno, munyumba muno",
   "Use -mo for a place already mentioned: m'nyumbamo",
   "Ask Mukudziwako kucipatala? and Kodi cimbudzi cili kuti?"
  ],
  "words": [
   [
    "pano",
    "here, on this (place)",
    "adv"
   ],
   [
    "kuno",
    "here, this (area)",
    "adv"
   ],
   [
    "muno",
    "in here, inside this",
    "adv"
   ],
   [
    "panjinga",
    "on a bicycle",
    "n"
   ],
   [
    "kutauni",
    "to town, in town",
    "n"
   ],
   [
    "munyumba",
    "in the house",
    "n"
   ],
   [
    "m'nyumbamo",
    "inside that house",
    "n"
   ],
   [
    "anafika",
    "he arrived, he came",
    "v"
   ],
   [
    "akubwela",
    "he is coming back",
    "v"
   ],
   [
    "munalibe",
    "there was nobody inside",
    "v"
   ],
   [
    "aliyense",
    "anyone, everyone",
    "n"
   ],
   [
    "kucipatala",
    "to the hospital (older spelling)",
    "n"
   ],
   [
    "cimbudzi",
    "toilet (older spelling)",
    "n"
   ]
  ],
  "grammar": {
   "title": "This place: pano, kuno, muno",
   "summary": "The word for this place copies the place prefix: Ali munyumba muno means He is inside this house.",
   "body": [
    "You already know the place prefixes **pa-** (on, at), **ku-** (to, at) and **mu-** (in). To say this place, add a word after the noun that repeats the same prefix with **-no**. In Chichewa the demonstrative follows the noun. **Anafika panjinga pano.** (He came on this bicycle.)",
    "With **ku-** the word is **kuno**: **Akubwela kutauni kuno.** (He is returning to this town.) With **mu-** the word is **muno**: **Ali munyumba muno.** (He is inside this house.) Match the pair: **pa ... pano**, **ku ... kuno**, **mu ... muno**.",
    "When the place has already been mentioned, the noun can take the ending **-mo**: **Munalibe aliyense m'nyumbamo.** (No one was inside the house.) Notice the verb **munalibe** also starts with **mu-**: inside there was nobody. The prefix **mu-** is often written **m'** before a noun, so both **munyumba** and **m'nyumba** appear.",
    "To ask whether someone knows where a place is, the verb can take **-ko**, which points to a place, as **ku-** does: **Mukudziwako kucipatala?** (Do you know where the hospital is?) For where something is, use **kuti** at the end: **Kodi cimbudzi cili kuti?** These sentences use the older spelling **c** for today's **ch**."
   ],
   "ex": [
    [
     "Anafika panjinga pano.",
     "He came on this bicycle."
    ],
    [
     "Akubwela kutauni kuno.",
     "He is returning to this town."
    ],
    [
     "Ali munyumba muno.",
     "He is inside this house."
    ],
    [
     "Munalibe aliyense m'nyumbamo.",
     "No one was inside the house."
    ],
    [
     "Mukudziwako kucipatala?",
     "Do you know where the hospital is?"
    ],
    [
     "Kodi cimbudzi cili kuti?",
     "Where is the toilet?"
    ]
   ],
   "drills": [
    [
     "Say in Chichewa: He is inside this house.",
     [
      "Ali munyumba muno."
     ]
    ],
    [
     "Say in Chichewa: He came on this bicycle.",
     [
      "Anafika panjinga pano."
     ]
    ],
    [
     "Say in Chichewa: He is returning to this town.",
     [
      "Akubwela kutauni kuno."
     ]
    ],
    [
     "Say in Chichewa: No one was inside the house.",
     [
      "Munalibe aliyense m'nyumbamo."
     ]
    ],
    [
     "Ask in Chichewa: Do you know where the hospital is?",
     [
      "Mukudziwako kucipatala?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kutauni kuno: a new arrival",
   "lines": [
    [
     "A",
     "Ndinabwela dzulo.",
     "I came yesterday."
    ],
    [
     "B",
     "Kodi muli kumva bwanji tsopano?",
     "How are you feeling now?"
    ],
    [
     "A",
     "Ndili kumva bwino. Kodi cimbudzi cili kuti?",
     "I'm feeling fine. Where is the toilet?"
    ],
    [
     "B",
     "Cili munyumba muno.",
     "It is inside this house."
    ],
    [
     "A",
     "Zikomo. Mukudziwako kucipatala?",
     "Thank you. Do you know where the hospital is?"
    ],
    [
     "B",
     "Inde. Kucipatala kuli kutauni kuno.",
     "Yes. The hospital is here in this town."
    ]
   ],
   "qs": [
    {
     "q": "When did A arrive?",
     "a": [
      "Yesterday",
      "dzulo"
     ]
    },
    {
     "q": "Where is the toilet?",
     "a": [
      "Inside this house",
      "In the house"
     ]
    }
   ]
  },
  "text": {
   "title": "Munyumba muno",
   "kind": "Story",
   "paras": [
    [
     "Anafika panjinga pano. Akubwela kutauni kuno.",
     "He came on this bicycle. He is returning to this town."
    ],
    [
     "Ali ndi nyumba. Munalibe aliyense m'nyumbamo.",
     "He has a house. No one was inside the house."
    ],
    [
     "Ali munyumba muno. Afuna kugona.",
     "He is inside this house. He wants to sleep."
    ]
   ],
   "qs": [
    {
     "q": "How did he come?",
     "a": [
      "On a bicycle",
      "On this bicycle"
     ]
    },
    {
     "q": "Was anyone in the house?",
     "a": [
      "No",
      "No one"
     ]
    },
    {
     "q": "What does he want to do?",
     "a": [
      "Sleep",
      "To sleep"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You have just arrived in a new town. Write a short message home: when you came, how you came, where you are now, and who was or was not there.",
   "sub": "A good answer uses at least two of pano, kuno and muno with the matching prefix, and one -mo form.",
   "use": [
    "panjinga",
    "muno",
    "m'nyumbamo"
   ],
   "model": [
    "Ndinabwela dzulo. Anafika panjinga pano. Ndili kumva bwino. Ali munyumba muno. Munalibe aliyense m'nyumbamo.",
    "The model pairs each place prefix with its matching word: panjinga pano, munyumba muno, m'nyumbamo."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Adati, adatero: reporting what was said",
  "goal": "Report what someone said or was asked, with adati, ati, adanena kuti, adauza ... kuti and adatero after a quotation.",
  "can": [
   "Report speech with adati, ati, ananena kuti",
   "Close a quotation with adatero or anatelo",
   "Report a question with atamufunsa kuti"
  ],
  "words": [
   [
    "adati",
    "he/she said",
    "v"
   ],
   [
    "ati",
    "they said",
    "v"
   ],
   [
    "adatero",
    "she said so",
    "v"
   ],
   [
    "anatelo",
    "he said so",
    "v"
   ],
   [
    "ananenanso",
    "they also said",
    "v"
   ],
   [
    "adauza",
    "told",
    "v"
   ],
   [
    "atamufunsa",
    "when they asked her",
    "v"
   ],
   [
    "mayiyo",
    "the mother",
    "n"
   ],
   [
    "akufufuza",
    "they are investigating",
    "v"
   ],
   [
    "nkhaniyi",
    "this matter, this incident",
    "n"
   ],
   [
    "sabata yamawa",
    "next week",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reported speech: adati, adanena kuti, adatero",
   "summary": "The verb -ti introduces what someone said: Pittman adati zinthu sizichita bwino means Pittman said things would not go well.",
   "body": [
    "The verb **-ti** (say) takes subject and tense prefixes and is followed directly by what was said: **Pittman adati zinthu sizichita bwino mpaka sabata yamawa.** (Pittman suggested that conditions wouldn't improve until next week.) The short form **ati** reports what a group said: **A polisi ati thupilo likuoneka kuti lakhalapo pafupifupi kwa tsiku limodzi.**",
    "With the verb **-nena** (say), the report is introduced by **kuti** (that): **Asilikali ankhondo aku America ananenanso kuti akufufuza za nkhaniyi.** The **-nso** in **ananenanso** means also. To say who was told, use **-uza** with the person and then **kuti**: **Woweruza mlandu adauza a Blake kuti ...** (The judge told Blake that ...).",
    "After a direct quotation, Chichewa often closes with **-tero** or **-telo** (said so): **“Tonse tidali wodabwa”, mayiyo adatero.** The same works after a plain statement: **Anapanga belu la WiFi, anatelo.** (He built a WiFi door bell, he said.)",
    "Past forms appear with **-da-** and with **-na-** in the corpus (**adati**, **anati**; **adatero**, **anatelo**); both mean the same here. To report a question, use **-funsa kuti**: **Atamufunsa kuti bambo anati chani, adati ...** (When asked what the father said, she said ...)."
   ],
   "ex": [
    [
     "Pittman adati zinthu sizichita bwino mpaka sabata yamawa.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "A polisi ati thupilo likuoneka kuti lakhalapo pafupifupi kwa tsiku limodzi.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Asilikali ankhondo aku America ananenanso kuti akufufuza za nkhaniyi.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "“Tonse tidali wodabwa”, mayiyo adatero.",
     "\"We were all simply in shock,\" the mother stated."
    ],
    [
     "Anapanga belu la WiFi, anatelo.",
     "He built a WiFi door bell, he said."
    ],
    [
     "Woweruza mlandu adauza a Blake kuti “ndizachidziwikiretu” kuti akagwira ukayidi ku ndende.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ]
   ],
   "drills": [
    [
     "Say in Chichewa: Pittman suggested that conditions wouldn't improve until next week.",
     [
      "Pittman adati zinthu sizichita bwino mpaka sabata yamawa."
     ]
    ],
    [
     "Say in Chichewa: He built a WiFi door bell, he said.",
     [
      "Anapanga belu la WiFi, anatelo."
     ]
    ],
    [
     "Say in Chichewa: The US Navy also said they were investigating the incident.",
     [
      "Asilikali ankhondo aku America ananenanso kuti akufufuza za nkhaniyi."
     ]
    ],
    [
     "Say in Chichewa, closing with adatero: \"We were all in shock,\" the mother said.",
     [
      "“Tonse tidali wodabwa”, mayiyo adatero."
     ]
    ],
    [
     "Say in Chichewa: Police said that the body appeared to have been there for about a day.",
     [
      "A polisi ati thupilo likuoneka kuti lakhalapo pafupifupi kwa tsiku limodzi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Anati chani? What did they say?",
   "lines": [
    [
     "A",
     "Mayiyo anati chani?",
     "What did the mother say?"
    ],
    [
     "B",
     "“Tonse tidali wodabwa”, mayiyo adatero.",
     "\"We were all in shock,\" the mother said."
    ],
    [
     "A",
     "Bambo anati chani?",
     "What did the father say?"
    ],
    [
     "B",
     "Atamufunsa kuti bambo anati chani, adati “sadayakhepo kalikonse, adangoima ndikuphethira”.",
     "When asked what the father said, she answered: \"He couldn't say a thing, he just stood there blinking.\""
    ],
    [
     "A",
     "Ndizokuti kwaine sizinali za nzeru, ndipo zinali zosayenera.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "B",
     "Inde, sizinali za nzeru.",
     "Yes, it didn't make sense."
    ]
   ],
   "qs": [
    {
     "q": "How did the mother describe the family's reaction?",
     "a": [
      "They were all in shock",
      "All in shock"
     ]
    },
    {
     "q": "What did the father do?",
     "a": [
      "He said nothing and stood blinking",
      "He just stood there blinking"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Pamene, asanayambe, atagonjetsa: when, before, after",
  "goal": "Put past events in order with pamene (when, while), asana- (before), ata- (after) and mpaka (until).",
  "can": [
   "Say when or while with pamene",
   "Say before with asana- ... -e and after with ata-",
   "Say until with mpaka and mpakana"
  ],
  "words": [
   [
    "asanayambe",
    "before he began",
    "v"
   ],
   [
    "atagonjetsanso",
    "after it reconquered",
    "v"
   ],
   [
    "mpaka",
    "until",
    "prep"
   ],
   [
    "mpakana",
    "until",
    "prep"
   ],
   [
    "apaulendo",
    "passengers, travellers",
    "n"
   ],
   [
    "anapatsidwa",
    "were given",
    "v"
   ],
   [
    "amadikira",
    "they were waiting",
    "v"
   ],
   [
    "ankagwira",
    "was working",
    "v"
   ],
   [
    "idagudubuzika",
    "it rolled over",
    "v"
   ],
   [
    "pamtendere",
    "at peace",
    "adv"
   ],
   [
    "nthawi yayitali",
    "a long time",
    "phrase"
   ],
   [
    "madzulo",
    "evening",
    "n"
   ]
  ],
  "grammar": {
   "title": "Time clauses: pamene, asana-, ata-, mpaka",
   "summary": "Pamene joins two events in time: Apaulendo anapatsidwa madzi pamene amadikira means The passengers were given water while they waited.",
   "body": [
    "**Pamene** introduces a clause meaning when or while: **Apaulendo anapatsidwa madzi pamene amadikira kunali kutentha madigiri 90 (F).** (Passengers were given water as they waited in 90-degree heat.) The clause can also come first: **Pamene mukuyimbira munthu wakutali zedi, ndiye kuti mukugwiritsa makina a satellite.**",
    "For before, the verb takes **-sana-** after the subject prefix and ends in **-e**: **Asanayambe ma Simpsons, Simon ankagwira ntchito ...** (Before The Simpsons, Simon had worked ...). The same shape appears in **asanadye** (before eating) in **... kugwetsa masamba asanadye mtengo wonse**.",
    "For after, the verb takes **-ta-** after the subject prefix: **England idakhala pamtendere kwa nthawi yayitali atagonjetsanso Danelaw.** (England had a long peace after the reconquest of the Danelaw.) The same **ata-** opens **Atamufunsa kuti ...** (when she was asked ...).",
    "**Mpaka** and **mpakana** mean until: **Gulu la nyimbo za rock limayenera kupita ku United States ndi Canada mpaka pa 16 Seputembala.** With a noun of time, **mpakana usiku** means until night."
   ],
   "ex": [
    [
     "Apaulendo anapatsidwa madzi pamene amadikira kunali kutentha madigiri 90 (F).",
     "Passengers were given water as they waited in 90(F)-degree heat."
    ],
    [
     "Atolankhani akonko akuti galimoto yozimitsa moto kubwalo la ndege idagudubuzika pamene imagwira ntchito.",
     "Local media reports an airport fire vehicle rolled over while responding."
    ],
    [
     "Asanayambe ma Simpsons, Simon ankagwira ntchito mzionetselo zosiyananasiyana m'maudindonso osiyanasiyana.",
     "Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "England idakhala pamtendere kwa nthawi yayitali atagonjetsanso Danelaw.",
     "England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "Gulu la nyimbo za rock limayenera kupita ku United States ndi Canada mpaka pa 16 Seputembala.",
     "The rock band was due to tour the United States and Canada until September 16."
    ],
    [
     "Pamene mukuyimbira munthu wakutali zedi, ndiye kuti mukugwiritsa makina a satellite.",
     "When you call someone who is thousands of miles away, you are using a satellite."
    ]
   ],
   "drills": [
    [
     "Say in Chichewa: England had a long period of peace after the reconquest of the Danelaw.",
     [
      "England idakhala pamtendere kwa nthawi yayitali atagonjetsanso Danelaw."
     ]
    ],
    [
     "Say in Chichewa: Passengers were given water as they waited in 90(F)-degree heat.",
     [
      "Apaulendo anapatsidwa madzi pamene amadikira kunali kutentha madigiri 90 (F)."
     ]
    ],
    [
     "Say in Chichewa: The rock band was due to tour the United States and Canada until September 16.",
     [
      "Gulu la nyimbo za rock limayenera kupita ku United States ndi Canada mpaka pa 16 Seputembala."
     ]
    ],
    [
     "Say in Chichewa: When you call someone who is very far away, you are using a satellite.",
     [
      "Pamene mukuyimbira munthu wakutali zedi, ndiye kuti mukugwiritsa makina a satellite."
     ]
    ],
    [
     "Say in Chichewa: Local media reports an airport fire vehicle rolled over while responding.",
     [
      "Atolankhani akonko akuti galimoto yozimitsa moto kubwalo la ndege idagudubuzika pamene imagwira ntchito."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Pa bwalo la ndege: at the airport",
   "lines": [
    [
     "A",
     "Kodi apaulendo anapatsidwa madzi?",
     "Were the passengers given water?"
    ],
    [
     "B",
     "Inde. Apaulendo anapatsidwa madzi pamene amadikira kunali kutentha madigiri 90 (F).",
     "Yes. The passengers were given water as they waited in 90-degree heat."
    ],
    [
     "A",
     "Kodi galimoto yozimitsa moto idagudubuzika?",
     "Did the fire vehicle roll over?"
    ],
    [
     "B",
     "Atolankhani akonko akuti galimoto yozimitsa moto kubwalo la ndege idagudubuzika pamene imagwira ntchito.",
     "Local media report that an airport fire vehicle rolled over while responding."
    ],
    [
     "A",
     "Apaulendo amadikira mpaka usiku?",
     "Were the passengers waiting until night?"
    ],
    [
     "B",
     "Ayi, mpaka madzulo.",
     "No, until the evening."
    ]
   ],
   "qs": [
    {
     "q": "What were the passengers given while they waited?",
     "a": [
      "Water"
     ]
    },
    {
     "q": "Until when did the passengers wait?",
     "a": [
      "Until the evening",
      "Evening"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kawirikawiri, nthawi zina: habits and change",
  "goal": "Say how often things happen and how habits have changed, with kawirikawiri, nthawi zambiri, nthawi zina, nthawi zonse and tsopano ... -nso.",
  "can": [
   "Use kawirikawiri, nthawi zambiri, nthawi zina and nthawi zonse with habitual -ma-",
   "Say no longer with a negative verb + -nso: sagwiritsanso",
   "Contrast kale (in the past) and tsopano (now)"
  ],
  "words": [
   [
    "kawirikawiri",
    "often",
    "adv"
   ],
   [
    "nthawi zambiri",
    "often, many times",
    "phrase"
   ],
   [
    "nthawi zina",
    "sometimes",
    "phrase"
   ],
   [
    "nthawi zonse",
    "always, all the time",
    "phrase"
   ],
   [
    "amalemba",
    "they write (habitually)",
    "v"
   ],
   [
    "mauthenga",
    "messages",
    "n"
   ],
   [
    "makina akompuyuta",
    "computers",
    "phrase"
   ],
   [
    "sagwiritsanso ntchito",
    "they no longer use",
    "phrase"
   ],
   [
    "chosongolera",
    "pencil sharpener",
    "n"
   ],
   [
    "pensulo",
    "pencil",
    "n"
   ],
   [
    "zimachitika",
    "(things) happen",
    "v"
   ],
   [
    "m'mawa",
    "morning",
    "n"
   ]
  ],
  "grammar": {
   "title": "How often and what has changed",
   "summary": "Frequency words go with the habitual -ma- verb: Chida cha Hangi kawirikawiri chimagwiritsidwa ntchito means The hangi is often used.",
   "body": [
    "**Kawirikawiri** means often. It can stand before the verb, after the subject: **Chida cha Hangi kawirikawiri chimagwiritsidwa ntchito pophika chakudya chowotcha chamadzulo.** The verb carries the habitual **-ma-** you know from A1: **chi-ma-gwiritsidwa**.",
    "**Nthawi** (time) builds the other frequency phrases: **nthawi zambiri** (many times, often), **nthawi zina** (sometimes) and **nthawi zonse** (always). **Mikango, nyalugwe ndi akambuku nthawi zina amakhala amanyazi ...** (Lions, cheetahs and leopards are sometimes shy ...). In a negative sentence **nthawi zonse** gives not always: **... siabwino kuchezako nthawi zonse ...**",
    "To talk about change, Chichewa sets **tsopano** (now) against what was before, and the ending **-nso** (also, again) on a negative verb gives no longer: **Anthu tsopano amalemba mauthenga pa makina akompuyuta, sagwiritsanso ntchito chosongolera.** (People now write messages on computers; they no longer use a sharpener.)",
    "Habitual **-ma-** also describes what regularly happens in a place: **Ili ngati malo apakati, ndipo zinthu zambiri zimachitika, m'mawa ndi madzulo.** (It is like a central square, and many things happen morning and evening.)"
   ],
   "ex": [
    [
     "Chida cha Hangi kawirikawiri chimagwiritsidwa ntchito pophika chakudya chowotcha chamadzulo.",
     "The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "Mikango, nyalugwe ndi akambuku nthawi zina amakhala amanyazi ndipo mutha kuwaona bwino pogwiritsa ntchito zoonera patali zotchedwa ma bayinokulazi.",
     "Lions, cheetahs and leopards are sometimes shy and you will see them better with binoculars."
    ],
    [
     "Chenjezo: malo omwerako mowa opezeka mtimizinda ting'onoting'ono siabwino kuchezako nthawi zonse kwa alendo omwe akuchokera kunja.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "Mamembala atimu amene amalumikizana kudzera njira zamakono nthawi zambiri amagwira ntchito molumikizana pazofunikira zagulu lawo.",
     "Virtual team members often function as the point of contact for their immediate physical group."
    ],
    [
     "Anthu tsopano amalemba mauthenga pa makina akompuyuta, sagwiritsanso ntchito chosongolera.",
     "People now write messages on computer screens, never having to come close to a sharpener."
    ],
    [
     "Ili ngati malo apakati , ndipo zinthu zambiri zimachitika , m'mawa ndi madzulo.",
     "It now functions as the central plaza, and always has a lot of things going on, day and night."
    ]
   ],
   "drills": [
    [
     "Say in Chichewa: The hangi is often used to cook a roast-style evening meal.",
     [
      "Chida cha Hangi kawirikawiri chimagwiritsidwa ntchito pophika chakudya chowotcha chamadzulo."
     ]
    ],
    [
     "Say in Chichewa: People now write messages on computers; they no longer use a sharpener.",
     [
      "Anthu tsopano amalemba mauthenga pa makina akompuyuta, sagwiritsanso ntchito chosongolera."
     ]
    ],
    [
     "Say in Chichewa: Beware: small-town bars are not always good places for visitors from outside.",
     [
      "Chenjezo: malo omwerako mowa opezeka mtimizinda ting'onoting'ono siabwino kuchezako nthawi zonse kwa alendo omwe akuchokera kunja."
     ]
    ],
    [
     "Say in Chichewa: It is like a central square, and many things happen morning and evening.",
     [
      "Ili ngati malo apakati , ndipo zinthu zambiri zimachitika , m'mawa ndi madzulo."
     ]
    ],
    [
     "Say in Chichewa: Lions, cheetahs and leopards are sometimes shy and you can see them well with binoculars.",
     [
      "Mikango, nyalugwe ndi akambuku nthawi zina amakhala amanyazi ndipo mutha kuwaona bwino pogwiritsa ntchito zoonera patali zotchedwa ma bayinokulazi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kutauni usiku: the town at night",
   "lines": [
    [
     "A",
     "Kodi zinthu zambiri zimachitika kuno?",
     "Do many things happen here?"
    ],
    [
     "B",
     "Inde. Ili ngati malo apakati , ndipo zinthu zambiri zimachitika , m'mawa ndi madzulo.",
     "Yes. It is like a central square, and many things happen morning and evening."
    ],
    [
     "A",
     "Kodi malo omwerako mowa ndi abwino?",
     "Are the bars good?"
    ],
    [
     "B",
     "Chenjezo: malo omwerako mowa opezeka mtimizinda ting'onoting'ono siabwino kuchezako nthawi zonse kwa alendo omwe akuchokera kunja.",
     "Beware: small-town bars are not always good places for visitors from outside."
    ],
    [
     "A",
     "Kodi madzi apampopi ndi abwino kumwa?",
     "Is the tap water good to drink?"
    ],
    [
     "B",
     "Madzi apampopi amudera ndi abwino kumwa, koma madzi a mubotolo ndiwosavuta kuwapeza ngati mukuda nkhawa.",
     "The local tap water is safe to drink, but bottled water is easy to find if you are worried."
    ]
   ],
   "qs": [
    {
     "q": "When do many things happen in the square?",
     "a": [
      "Morning and evening",
      "Morning and night"
     ]
    },
    {
     "q": "Are the small-town bars always good for visitors?",
     "a": [
      "No",
      "Not always"
     ]
    }
   ]
  },
  "text": {
   "title": "Pensulo ndi kompyuta",
   "kind": "Article",
   "paras": [
    [
     "Kale anthu ambiri amalemba pa pepala. Choncho, pensulo lidali bwenzi labwino kwa anthu ambiri pamene idabwera.",
     "In the past many people wrote on paper. So the pencil was a good friend to many people when it came out."
    ],
    [
     "Anthu tsopano amalemba mauthenga pa makina akompuyuta, sagwiritsanso ntchito chosongolera. Nthawi zina amalemba pa pepala.",
     "People now write messages on computers; they no longer use a sharpener. Sometimes they write on paper."
    ],
    [
     "Zinthu zambiri zimasintha. Wina atha kudabwa kuti kibodi ingakhale chani.",
     "Many things change. One may wonder what the keyboard will become."
    ]
   ],
   "qs": [
    {
     "q": "Why was the pencil a good friend to many people?",
     "a": [
      "Because people wrote on paper",
      "People wrote on paper"
     ]
    },
    {
     "q": "What do people no longer use?",
     "a": [
      "A sharpener",
      "A pencil sharpener"
     ]
    },
    {
     "q": "Where do people now write messages?",
     "a": [
      "On computers",
      "On computer screens"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about how a habit of yours has changed: what you did in the past, what you do now, what you do often, sometimes or always, and what you no longer do.",
   "sub": "A good answer contrasts kale and tsopano, uses at least two frequency phrases with -ma- verbs, and one negative verb with -nso.",
   "use": [
    "mauthenga",
    "chosongolera",
    "nthawi zina"
   ],
   "model": [
    "Kale anthu ambiri amalemba pa pepala. Anthu tsopano amalemba mauthenga pa makina akompuyuta, sagwiritsanso ntchito chosongolera. Nthawi zina amalemba pa pepala. Nthawi zambiri zinthu zambiri zimachitika m'mawa ndi madzulo.",
    "The model sets kale against tsopano, uses sagwiritsanso for no longer, and adds nthawi zina and nthawi zambiri with habitual verbs."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Wadya, analiko, iyenerabe: results so far",
  "goal": "Describe results and experiences up to now with the perfect -a-, past experience, pakadali pano (so far) and -be (still).",
  "can": [
   "Report a present result with -a-: wadya, yayatsidwa, apulumutsidwa",
   "Say so far with pakadali pano and until today with mpaka lero",
   "Say still with -be: iyenerabe"
  ],
  "words": [
   [
    "wadya",
    "has eaten",
    "v"
   ],
   [
    "wagona",
    "is asleep, has gone to sleep",
    "v"
   ],
   [
    "yayatsidwa",
    "has been set alight",
    "v"
   ],
   [
    "apulumutsidwa",
    "have been rescued",
    "v"
   ],
   [
    "amwalira",
    "have died",
    "v"
   ],
   [
    "pakadali pano",
    "so far, for now",
    "phrase"
   ],
   [
    "wodwalayo",
    "the patient",
    "n"
   ],
   [
    "analiko",
    "were there, had occurred there",
    "v"
   ],
   [
    "iyenerabe",
    "must still",
    "v"
   ],
   [
    "atabwezeretsedwa",
    "had been restored",
    "v"
   ],
   [
    "mpaka lero",
    "until today",
    "phrase"
   ],
   [
    "ndende",
    "prison",
    "n"
   ],
   [
    "chatsatira",
    "has followed",
    "v"
   ]
  ],
  "grammar": {
   "title": "Results, so far and still",
   "summary": "The tense prefix -a- presents a result that holds now: Mwana wadya ndipo wagona means The child has eaten and is asleep.",
   "body": [
    "You met **-a-** at A2 for something just done. It also reports a result that is true now: **Mwana wadya ndipo wagona.** (The child has eaten and is asleep.) With a passive verb it reports what has happened to something: **Ndende ya Abu Ghraib ku Iraq yayatsidwa moto pa chiwawa.** (The prison has been set alight.)",
    "News reports use **-a-** with **pakadali pano** (so far, for now) to give a running total: **... apulumutsidwa ndipo pakadali pano osaposera asanu ndi m'modzi amwalira.** (... have been rescued and so far at least six have died.)",
    "To say something had already happened before a past moment, the corpus uses **anali ata-**: **Pofika chaka cha 1976, gawo makumi atatu a Machu Picchu anali atabwezeretsedwa, ndiponso akupitilira kubwezeretsedwa mpaka lero.** (By 1976 thirty percent had been restored, and restoration continues until today.)",
    "The ending **-be** on a verb means still: **Voti imeneyi iyenerabe kuti ikavomerezedwe ...** (This vote must still be ratified ...). For an experience somewhere, a plain past with **-ko** (there) works: **Wodwalayo anafika ku Nigeria, komwe matenda a Ebola analiko.** (The patient had been to Nigeria, where Ebola cases had occurred.)"
   ],
   "ex": [
    [
     "Mwana wadya ndipo wagona.",
     "The child has eaten and is asleep."
    ],
    [
     "Ndende ya Abu Ghraib ku Iraq yayatsidwa moto pa chiwawa.",
     "Iraq's Abu Ghraib prison has been set alight during a riot."
    ],
    [
     "Womwe adagwidwa ukapolo angapo apulumutsidwa ndipo pakadali pano osaposera asanu ndi m'modzi amwalira.",
     "Several hostages have been rescued and least six have been confirmed dead so far."
    ],
    [
     "Pofika chaka cha 1976, gawo makumi atatu a Machu Picchu anali atabwezeretsedwa, ndiponso akupitilira kubwezeretsedwa mpaka lero.",
     "By 1976, thirty percent of Machu Picchu had been restored and restoration continues till today."
    ],
    [
     "Voti imeneyi iyenerabe kuti ikavomerezedwe ndi IOC yonse pa mkumano wawo wa mwezi wa Okutobala ku Copenhagen.",
     "The vote must still be ratified by the full IOC at its October meeting in Copenhagen."
    ],
    [
     "Wodwalayo anafika ku Nigeria, komwe matenda a Ebola analiko.",
     "The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ]
   ],
   "drills": [
    [
     "Say in Chichewa: The child has eaten and is asleep.",
     [
      "Mwana wadya ndipo wagona."
     ]
    ],
    [
     "Say in Chichewa: Iraq's Abu Ghraib prison has been set alight during a riot.",
     [
      "Ndende ya Abu Ghraib ku Iraq yayatsidwa moto pa chiwawa."
     ]
    ],
    [
     "Say in Chichewa: The patient had been to Nigeria, where cases of Ebola had occurred.",
     [
      "Wodwalayo anafika ku Nigeria, komwe matenda a Ebola analiko."
     ]
    ],
    [
     "Say in Chichewa: The vote must still be ratified by the full IOC at its October meeting in Copenhagen.",
     [
      "Voti imeneyi iyenerabe kuti ikavomerezedwe ndi IOC yonse pa mkumano wawo wa mwezi wa Okutobala ku Copenhagen."
     ]
    ],
    [
     "Say in Chichewa: By 1976, thirty percent of Machu Picchu had been restored and restoration continues until today.",
     [
      "Pofika chaka cha 1976, gawo makumi atatu a Machu Picchu anali atabwezeretsedwa, ndiponso akupitilira kubwezeretsedwa mpaka lero."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kuchipatala: news so far",
   "lines": [
    [
     "A",
     "Kodi mwana wadya?",
     "Has the child eaten?"
    ],
    [
     "B",
     "Mwana wadya ndipo wagona.",
     "The child has eaten and is asleep."
    ],
    [
     "A",
     "Kodi wodwalayo anafika ku Nigeria?",
     "Had the patient been to Nigeria?"
    ],
    [
     "B",
     "Inde. Wodwalayo anafika ku Nigeria, komwe matenda a Ebola analiko.",
     "Yes. The patient had been to Nigeria, where cases of Ebola had occurred."
    ],
    [
     "A",
     "Kodi chipatala chatsatira ndondomeko zoyenera?",
     "Has the hospital followed the proper procedures?"
    ],
    [
     "B",
     "Chipatala chatsatira ndondomeko zoyenera zothana ndikupewa matenda, kuphatikizapo kuchotsa odwala kukhala pawokha kuti asapatsire anzawo.",
     "The hospital has followed protocol for infection control, including separating the patient from others to prevent infecting them."
    ]
   ],
   "qs": [
    {
     "q": "What has the child done?",
     "a": [
      "Eaten and gone to sleep",
      "Eaten and is asleep"
     ]
    },
    {
     "q": "What has the hospital done with the patient?",
     "a": [
      "Separated the patient from others",
      "Kept the patient apart"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kubedwa kwazinthu: verbs as nouns",
  "goal": "Use infinitives and derived nouns (ku-, ka- ... -idwe, ma- ... -idwe) as subjects and objects, with the agreement they trigger.",
  "can": [
   "Use a ku- infinitive as a subject with ku-/ko- agreement: kubedwa ... kunapitilira, nkophweka",
   "Recognise manner nouns in ka-: kasamalidwe kabwino",
   "Recognise ma- ... -idwe nouns: mavalidwe, mawonekedwe"
  ],
  "words": [
   [
    "kubedwa",
    "looting, being stolen",
    "n"
   ],
   [
    "kunapitilira",
    "(it) continued",
    "v"
   ],
   [
    "kutchula",
    "pronouncing, pronunciation",
    "n"
   ],
   [
    "nkophweka",
    "it is easy",
    "adj"
   ],
   [
    "ndikotheka",
    "it is possible",
    "adj"
   ],
   [
    "kusefukira",
    "flooding, overflowing",
    "n"
   ],
   [
    "kasamalidwe",
    "management, way of looking after",
    "n"
   ],
   [
    "kasinthasintha",
    "rotation, diversification",
    "n"
   ],
   [
    "mavalidwe",
    "way of dressing, dress",
    "n"
   ],
   [
    "chifuniro",
    "willingness, will",
    "n"
   ],
   [
    "ndikosiyana",
    "it varies, it is different",
    "adj"
   ],
   [
    "mugalimoto",
    "in a car",
    "n"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: infinitives and -idwe nouns",
   "summary": "A ku- infinitive can be the subject of a sentence: Kubedwa kwazinthu kunapitilira mpakana usiku means The looting continued overnight.",
   "body": [
    "A verb in its **ku-** form can work as a noun, the way English uses -ing: **Kubedwa kwazinthu kunapitilira mpakana usiku, chifukwa apolisi kunalibe mu misewu ya Bishkek.** Literally: the being-stolen of things continued until night. Everything that agrees with it takes **ku-** or **kw-**: **kwa** (of) becomes **kwazinthu**, and the verb is **ku-napitilira**.",
    "A description of a **ku-** noun also takes **ko-** or **ku-** agreement: **Kutchula mau a chi Taliyana nkophweka ...** (Pronouncing Italian words is easy), **Kukhala mugalimoto ndikotheka ...** (Car camping is possible). The same shows when the infinitive follows another noun: **Chifuniro cha maboma akunja kulemekeza zikalatazi ndikosiyana kwambiri.**",
    "Nouns in **ka-** ending in **-idwe** or with a doubled stem name a way of doing something: **kasamalidwe kabwino kamadzi** (good water management), **kasinthasintha wambewu** (crop rotation). Words agreeing with **kasamalidwe** repeat **ka-**: **kabwino**, **kamadzi**. The same sentence uses an infinitive as a noun too: **kusefukira kwa madzi** (flooding).",
    "Nouns in **ma-** ending in **-idwe** or **-edwe** describe manner or appearance: **Pachiyambi mavalidwe ake amakhudzana zedi ku chikhalidwe chakum'mawa kwa Byzantine.** (At first the way of dressing was heavily influenced by Byzantine culture.) Compare **mawonekedwe** (appearance) from **-oneka** (be seen)."
   ],
   "ex": [
    [
     "Kubedwa kwazinthu kunapitilira mpakana usiku, chifukwa apolisi kunalibe mu misewu ya Bishkek.",
     "Widespread looting reportedly continued overnight, as law enforcement officers were not present on Bishkek's streets."
    ],
    [
     "Kutchula mau a chi Taliyana nkophweka chifukwa mau amatchulidwa monga m'mene alembedwela.",
     "Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written."
    ],
    [
     "Kukhala mugalimoto ndikotheka ngati muli ndi galimoto lokulirapo la minivan, SUV, Sedan kapena Station Wagon ndi mipando yoti itha kugonekedwa.",
     "Car camping is possible if you have a large minivan, SUV, Sedan or Station Wagon with seats that lay down."
    ],
    [
     "Ndalamazo zikhoza kuthandizila kumanga nyumba zothana ndi kusefukira kwa madzi, kasamalidwe kabwino kamadzi, ndi kasinthasintha wambewu.",
     "The money could go toward flood-proof houses, better water management, and crop diversification."
    ],
    [
     "Pachiyambi mavalidwe ake amakhudzana zedi ku chikhalidwe chakum'mawa kwa Byzantine.",
     "At the beginning dress was heavily influenced by the Byzantine culture in the east."
    ],
    [
     "Chifuniro cha maboma akunja kulemekeza zikalatazi ndikosiyana kwambiri.",
     "Willingness of foreign governments to honour these documents is just as widely variable."
    ]
   ],
   "drills": [
    [
     "Say in Chichewa: Looting continued overnight, because the police were not on Bishkek's streets.",
     [
      "Kubedwa kwazinthu kunapitilira mpakana usiku, chifukwa apolisi kunalibe mu misewu ya Bishkek."
     ]
    ],
    [
     "Say in Chichewa: Pronouncing Italian words is easy because words are pronounced as they are written.",
     [
      "Kutchula mau a chi Taliyana nkophweka chifukwa mau amatchulidwa monga m'mene alembedwela."
     ]
    ],
    [
     "Say in Chichewa: The willingness of foreign governments to honour these documents varies greatly.",
     [
      "Chifuniro cha maboma akunja kulemekeza zikalatazi ndikosiyana kwambiri."
     ]
    ],
    [
     "Say in Chichewa: At first the way of dressing was heavily influenced by the culture of the eastern Byzantine lands.",
     [
      "Pachiyambi mavalidwe ake amakhudzana zedi ku chikhalidwe chakum'mawa kwa Byzantine."
     ]
    ],
    [
     "Say in Chichewa: The money could help build flood-proof houses, good water management and crop rotation.",
     [
      "Ndalamazo zikhoza kuthandizila kumanga nyumba zothana ndi kusefukira kwa madzi, kasamalidwe kabwino kamadzi, ndi kasinthasintha wambewu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ndikotheka? Planning a trip",
   "lines": [
    [
     "A",
     "Kodi kutchula mau a chi Taliyana nkophweka?",
     "Is pronouncing Italian words easy?"
    ],
    [
     "B",
     "Inde. Kutchula mau a chi Taliyana nkophweka chifukwa mau amatchulidwa monga m'mene alembedwela.",
     "Yes. Pronouncing Italian is easy because words are pronounced as they are written."
    ],
    [
     "A",
     "Kodi kukhala mugalimoto ndikotheka?",
     "Is car camping possible?"
    ],
    [
     "B",
     "Kukhala mugalimoto ndikotheka ngati muli ndi galimoto lokulirapo la minivan, SUV, Sedan kapena Station Wagon ndi mipando yoti itha kugonekedwa.",
     "Car camping is possible if you have a large minivan, SUV, Sedan or Station Wagon with seats that lay down."
    ],
    [
     "A",
     "Kodi madzi apampopi ndi abwino kumwa?",
     "Is the tap water good to drink?"
    ],
    [
     "B",
     "Madzi apampopi amudera ndi abwino kumwa, koma madzi a mubotolo ndiwosavuta kuwapeza ngati mukuda nkhawa.",
     "The local tap water is safe to drink, but bottled water is easy to find if you are worried."
    ]
   ],
   "qs": [
    {
     "q": "Why is Italian pronunciation easy?",
     "a": [
      "Words are pronounced as they are written",
      "Because words sound as written"
     ]
    },
    {
     "q": "When is car camping possible?",
     "a": [
      "If you have a large car with seats that lay down",
      "With a big car whose seats lie flat"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Chifukwa cha, kamba ka, motero: cause and effect",
  "goal": "Link causes and effects across clauses and sentences with chifukwa cha, kamba ka, chifukwa chake, motero and -pangitsa kuti.",
  "can": [
   "Give a cause with chifukwa cha + noun or kamba ka/ko",
   "Draw a consequence with chifukwa chake and motero",
   "Say what causes something with -pangitsa kuti"
  ],
  "words": [
   [
    "chifukwa cha",
    "because of",
    "prep"
   ],
   [
    "kamba kochuluka",
    "because of the large amount of",
    "phrase"
   ],
   [
    "chifukwa chake",
    "so, therefore",
    "conj"
   ],
   [
    "motero",
    "and so, consequently",
    "conj"
   ],
   [
    "zikupangitsa",
    "are causing",
    "v"
   ],
   [
    "singano",
    "needle",
    "n"
   ],
   [
    "amayandama",
    "floats",
    "v"
   ],
   [
    "ziletso",
    "sanctions, bans",
    "n"
   ],
   [
    "kuchedwa",
    "slowness, delay",
    "n"
   ],
   [
    "sinthanitsani",
    "exchange! (plural/polite)",
    "v"
   ],
   [
    "musanachoke",
    "before you leave",
    "v"
   ],
   [
    "poizoni",
    "poison, toxin",
    "n"
   ],
   [
    "zilumbazi",
    "these islands",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "Chifukwa cha + noun gives a cause: Singano amayandama pamwamba pa madzi chifukwa cha surface tension means The needle floats because of surface tension.",
   "body": [
    "**Chifukwa cha** (because of) is followed by a noun, not a clause: **Singano amayandama pamwamba pa madzi chifukwa cha surface tension.** It can open the sentence: **Komabe, chifukwa cha kuchedwa kwa njira zotumizira mauthenga, ...** where the cause is the noun **kuchedwa** (slowness), a **ku-** noun as in the previous unit.",
    "**Kamba** works the same way and agrees with what follows: **Kawirikawiri nsomba zikumafa kamba kochuluka poizoni m'madzi.** (Fish often die because of the high amount of toxin in the water.) Here **ko-** links to **kuchuluka** (being many).",
    "To draw a consequence, use **chifukwa chake** (so, therefore) before the result: **Ndizosatheka kusintha ndalama za Falklands kunja kwa zilumbazi, chifukwa chake sinthanitsani ndalama musanachoke kuzilumbazi.** **Motero** (and so) does the same job: **Nthawi ndi chinthu chimene chili pakati pathu, motero yimakhudza zonse zomwe timachita ...**",
    "To say that one thing causes another, use **-pangitsa kuti** (make it that): **Ziletso zochokera kumayiko ena akunja zikupangitsa kuti kusagulidweso ndege yatsopano.** (International sanctions have meant that new aircraft cannot be bought.)"
   ],
   "ex": [
    [
     "Singano amayandama pamwamba pa madzi chifukwa cha surface tension.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Kawirikawiri nsomba zikumafa kamba kochuluka poizoni m'madzi.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Ndizosatheka kusintha ndalama za Falklands kunja kwa zilumbazi, chifukwa chake sinthanitsani ndalama musanachoke kuzilumbazi.",
     "It is nearly impossible to exchange Falklands currency outside of the islands, so exchange money prior to leaving the islands."
    ],
    [
     "Nthawi ndi chinthu chimene chili pakati pathu, motero yimakhudza zonse zomwe timachita, ngakhale ndiyovuta kuyimvetsetsa.",
     "Time is something that is all around us, and affects everything we do, yet is difficult to understand."
    ],
    [
     "Ziletso zochokera kumayiko ena akunja zikupangitsa kuti kusagulidweso ndege yatsopano.",
     "International sanctions have meant that new aircraft cannot be purchased."
    ],
    [
     "Komabe, chifukwa cha kuchedwa kwa njira zotumizira mauthenga, njira zina zakumadzulo zikhoza kubwerera m'mbuyo ndi zaka 25 mpaka 30.",
     "However, due to the slow communication channels, styles in the west could lag behind by 25 to 30 years."
    ]
   ],
   "drills": [
    [
     "Say in Chichewa: The needle floats on top of the water because of surface tension.",
     [
      "Singano amayandama pamwamba pa madzi chifukwa cha surface tension."
     ]
    ],
    [
     "Say in Chichewa, using kamba: Fish often die because of the high amount of toxin in the water.",
     [
      "Kawirikawiri nsomba zikumafa kamba kochuluka poizoni m'madzi."
     ]
    ],
    [
     "Say in Chichewa: International sanctions have meant that new aircraft cannot be bought.",
     [
      "Ziletso zochokera kumayiko ena akunja zikupangitsa kuti kusagulidweso ndege yatsopano."
     ]
    ],
    [
     "Say in Chichewa: It is impossible to exchange Falklands money outside the islands, so exchange money before you leave the islands.",
     [
      "Ndizosatheka kusintha ndalama za Falklands kunja kwa zilumbazi, chifukwa chake sinthanitsani ndalama musanachoke kuzilumbazi."
     ]
    ],
    [
     "Say in Chichewa: However, because of slow communication channels, some western styles could lag behind by 25 to 30 years.",
     [
      "Komabe, chifukwa cha kuchedwa kwa njira zotumizira mauthenga, njira zina zakumadzulo zikhoza kubwerera m'mbuyo ndi zaka 25 mpaka 30."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Chifukwa chiyani? Asking why",
   "lines": [
    [
     "A",
     "Chifukwa chiyani nsomba zikumafa?",
     "Why are the fish dying?"
    ],
    [
     "B",
     "Kawirikawiri nsomba zikumafa kamba kochuluka poizoni m'madzi.",
     "Fish often die because of the high amount of toxin in the water."
    ],
    [
     "A",
     "Poizoni amachokera kuti?",
     "Where does the toxin come from?"
    ],
    [
     "B",
     "Ndere zimatulutsa poyizoni otchedwa neurotoxin amene amatha kuononga mitsepha ya anthu ndi nsomba.",
     "The algae produce a neurotoxin that can disable nerves in both humans and fish."
    ],
    [
     "A",
     "Kodi madzi apampopi ndi abwino kumwa?",
     "Is the tap water good to drink?"
    ],
    [
     "B",
     "Madzi apampopi amudera ndi abwino kumwa, koma madzi a mubotolo ndiwosavuta kuwapeza ngati mukuda nkhawa.",
     "The local tap water is safe to drink, but bottled water is easy to find if you are worried."
    ]
   ],
   "qs": [
    {
     "q": "Why are the fish dying?",
     "a": [
      "Because of the toxin in the water",
      "Too much toxin"
     ]
    },
    {
     "q": "What produces the toxin?",
     "a": [
      "Algae",
      "The algae"
     ]
    }
   ]
  },
  "text": {
   "title": "Ndalama ya Falklands",
   "kind": "Article",
   "paras": [
    [
     "Ndalama ya Falklands ndi Falkland paundi (FKP) omwe mtengo wake uli wofanana ndi paundi yaku Britain (GBP).",
     "The official Falklands currency is the Falkland pound (FKP), whose value is set equal to the British pound (GBP)."
    ],
    [
     "Ndizosatheka kusintha ndalama za Falklands kunja kwa zilumbazi, chifukwa chake sinthanitsani ndalama musanachoke kuzilumbazi.",
     "It is nearly impossible to exchange Falklands currency outside the islands, so exchange money before leaving the islands."
    ],
    [
     "Motero, mukuyenera kusintha ndalama zanu musanachoke kuzilumbazi.",
     "So you should exchange your money before you leave the islands."
    ]
   ],
   "qs": [
    {
     "q": "What is the Falkland pound worth?",
     "a": [
      "The same as the British pound",
      "Equal to one British pound"
     ]
    },
    {
     "q": "Why should you exchange money before leaving the islands?",
     "a": [
      "Because it is almost impossible to exchange it outside the islands",
      "It cannot be exchanged outside"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Explain a problem and its consequences: say what causes it, what follows from it, and what people should do about it. Link your sentences with chifukwa cha or kamba, motero and chifukwa chake.",
   "sub": "A good answer names a cause, gives at least two consequences across separate sentences, and ends with advice introduced by chifukwa chake.",
   "use": [
    "motero",
    "chifukwa chake",
    "poizoni"
   ],
   "model": [
    "Ndere zimatulutsa poyizoni otchedwa neurotoxin amene amatha kuononga mitsepha ya anthu ndi nsomba. Kawirikawiri nsomba zikumafa kamba kochuluka poizoni m'madzi. Motero, madzi amenewa ndi owopsa kwa anthu. Chifukwa chake, ndizothandiza kumwa madzi a mubotolo.",
    "The model states a cause, a result with kamba, a consequence with motero and advice with chifukwa chake."
   ]
  }
 }
]);
