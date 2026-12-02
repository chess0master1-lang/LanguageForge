import { advBlock } from './_adv.js';

// Oromo B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_OM = advBlock('om', 24, [
 {
  "level": "A1",
  "title": "Ganama, galgala: times of day and days of the week",
  "goal": "Say when something happens: in the morning or evening, on a weekday, last week or next week.",
  "can": [
   "Use ganama, guyyaa, galgala and halkan",
   "Say gaafa Kibxataa (on Tuesday) and torban dhufu (next week)",
   "Say torban lama dura (two weeks ago) and ji’a darbe (last month)"
  ],
  "words": [
   [
    "ganama",
    "morning; in the morning",
    "n"
   ],
   [
    "guyyaa",
    "day; daytime",
    "n"
   ],
   [
    "galgala",
    "evening; in the evening",
    "n"
   ],
   [
    "halkan",
    "night; at night",
    "n"
   ],
   [
    "torban",
    "week",
    "n"
   ],
   [
    "ji’a",
    "month",
    "n"
   ],
   [
    "Wiixata",
    "Monday",
    "n"
   ],
   [
    "Kibxata",
    "Tuesday",
    "n"
   ],
   [
    "Roobii",
    "Wednesday",
    "n"
   ],
   [
    "Sanbata",
    "Saturday",
    "n"
   ],
   [
    "darbe",
    "last, past (after a time word)",
    "adj"
   ],
   [
    "dhufu",
    "next, coming (after a time word)",
    "adj"
   ],
   [
    "dura",
    "before; ago",
    "prep"
   ],
   [
    "booda",
    "after; later",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Times of day, weekdays and clock times",
   "summary": "Time words usually come early in the sentence: Osaakaa keessatti gaafa Kibxataa du’e (he died in Osaka on Tuesday).",
   "body": [
    "The four parts of the day are **ganama** (morning), **guyyaa** (day, daytime), **galgala** (evening) and **halkan** (night). They are used on their own as adverbs: in **Ganaman mana keessan buna furdaan guutaa akkasumas galgala ammoo shaayii urgaa’aan of boharsaa** the sentence contrasts the morning (here written **Ganaman**) with **galgala**, the evening.",
    "For a clock time, Oromo adds **ganama keessaa** (a.m.) or **galgala keessaa** (p.m.) and puts **-tti** (at) after the number: **galgala keessaa 8:30 tti jalqabe** means it started at 8:30 p.m., and **ganama keessaa 07:19** is 7:19 a.m.",
    "Weekdays include **Wiixata** (Monday), **Kibxata** (Tuesday), **Roobii** (Wednesday) and **Sanbata** (Saturday). To say “on” a day, put **gaafa** (on the day of) in front: **gaafa Kibxataa** (on Tuesday), as in **Osaakaa keessatti gaafa Kibxataa du’e**.",
    "**darbe** after a time word means “last”: **Ji’a darbe** (last month), **Adoolessa darbe** (last July). **dhufu** means “next, coming”: **torban dhufu** (next week). A number of units plus **dura** means “ago”: **torban lama dura** (two weeks ago); **booda** means “after”: **11:00 booda** (after 11:00)."
   ],
   "ex": [
    [
     "Osaakaa keessatti gaafa Kibxataa du’e.",
     "He died in Osaka on Tuesday."
    ],
    [
     "Sagantichi sa’aati nuti fayyadamnu galgala keessaa 8:30 tti jalqabe (15.00 UTC).",
     "The program started at 8:30 p.m. local time (15.00 UTC)."
    ],
    [
     "Ganaman mana keessan buna furdaan guutaa akkasumas galgala ammoo shaayii urgaa’aan of boharsaa.",
     "Fill your home with a rich coffee in the morning and some relaxing tea in the evening."
    ],
    [
     "Hanga torban dhufu keessaa yeroo tokkootti haalonni waan fooyya’an miti jedhee yaada kenne Pitmaan.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "11:00 booda, mormitoonni sochii tiraafikaa daangaa kaaba Waayithool keessaa cufan.",
     "Just after 11:00, protesters blocked traffic on the northbound carriage in Whitehall."
    ]
   ],
   "drills": [
    [
     "Say in Oromo: on Tuesday",
     [
      "gaafa Kibxataa"
     ]
    ],
    [
     "Say in Oromo: next week",
     [
      "torban dhufu"
     ]
    ],
    [
     "Say in Oromo: last month",
     [
      "ji’a darbe"
     ]
    ],
    [
     "Say in Oromo: two weeks ago",
     [
      "torban lama dura"
     ]
    ],
    [
     "Say in Oromo: evening",
     [
      "galgala"
     ]
    ],
    [
     "Say in Oromo: after 11:00",
     [
      "11:00 booda"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ganama moo galgala?",
   "lines": [
    [
     "A",
     "Akkam jirta?",
     "How are you?"
    ],
    [
     "B",
     "Nagaa dha. Galatoomi.",
     "Fine. Thank you."
    ],
    [
     "A",
     "Boru Adaamaa nan deema.",
     "Tomorrow I'll go to Adama."
    ],
    [
     "B",
     "Ganama moo galgala?",
     "In the morning or in the evening?"
    ],
    [
     "A",
     "Ganama. Galgala manatti nan deebi’a.",
     "In the morning. In the evening I'll come back home."
    ],
    [
     "B",
     "Nagaatti!",
     "Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "When does A leave for Adama?",
     "a": [
      "in the morning",
      "tomorrow morning"
     ]
    },
    {
     "q": "When will A come back home?",
     "a": [
      "in the evening",
      "tomorrow evening"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe an ordinary day: what you do in the morning and in the evening, and where you are going tomorrow.",
   "sub": "A good answer uses ganama and galgala, at least one day or week expression, and short verb-final sentences.",
   "use": [
    "ganama",
    "galgala"
   ],
   "model": [
    "Ganama buna dhuga, achii awtobusiin hojii deema. Galgala kitaaba dubbisa ykn televizhinii ilaala. Boru Adaamaa nan deema. Galgala manatti nan deebi’a.",
    "The model places the time word first in each sentence and keeps the verb at the end."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Imala: travel and what you can do",
  "goal": "Understand travel advice and say what is possible or allowed with danda’a, dandeessa and ni danda’ama.",
  "can": [
   "Say daangaa darbuu dandeessa (you can cross the border)",
   "Recognise ni danda’ama (it is possible) and … malu (they may)",
   "Read short travel advice about tickets, permits and documents"
  ],
  "words": [
   [
    "imala",
    "trip, journey",
    "n"
   ],
   [
    "imaltoonni",
    "travellers",
    "n"
   ],
   [
    "dandeessa",
    "you can",
    "v"
   ],
   [
    "danda’a",
    "can, may (he, it)",
    "v"
   ],
   [
    "ni danda’ama",
    "it is possible",
    "phrase"
   ],
   [
    "malu",
    "may (they)",
    "v"
   ],
   [
    "tikeeta",
    "ticket",
    "n"
   ],
   [
    "paaspoortii",
    "passport",
    "n"
   ],
   [
    "daangaa",
    "border, boundary",
    "n"
   ],
   [
    "haayyama",
    "permit, permission",
    "n"
   ],
   [
    "paarkii",
    "park",
    "n"
   ],
   [
    "daawwachuu",
    "to visit",
    "v"
   ],
   [
    "hoteelonni",
    "hotels",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ability and possibility with danda’a",
   "summary": "An infinitive in -uu plus a form of danda’- means “can”: daangaa darbuu dandeessa (you can cross the border).",
   "body": [
    "To say that someone **can** do something, Oromo puts the infinitive (ending in **-uu**) before a form of **danda’-**. With “you” the form is **dandeessa**: **Hamma zoonii kana keessa turtutti, osoo bakka itti paaspoortii gaafatanitti hin gaafatamiin ammas daangaa darbuu dandeessa** (as long as you stay in this zone, you can cross borders without passport checks).",
    "With “he” or “it” the form is **danda’a**: **Daawwannaan bakkee sanaa haala mijataa ta’een imala bidiruudhaan gara galaanichaatti godhamu waliin walitti dabalamuu danda’a** (a visit to the site can be combined with a boat trip to the lake).",
    "**ni danda’ama** means “it is possible” without naming who does it. The action comes first as a noun in **-uun**: **Haayyama paarkingii … irraa fudhachuun ni danda’ama** (it is possible to obtain park permits from the station).",
    "**malu** (they may) expresses possibility rather than ability: **Imaltoonni miidhaa bineensotaa kan naannoo isaan jiraatanitti hin beekne muudachuu malu** (travellers may meet animal pests they do not know at home)."
   ],
   "ex": [
    [
     "Hamma zoonii kana keessa turtutti, osoo bakka itti paaspoortii gaafatanitti hin gaafatamiin ammas daangaa darbuu dandeessa.",
     "As long as you stay in this zone, you can generally cross borders without going through passport control checkpoints again."
    ],
    [
     "Daawwannaan bakkee sanaa haala mijataa ta’een imala bidiruudhaan gara galaanichaatti godhamu waliin walitti dabalamuu danda’a.",
     "A visit to the site can be conveniently combined with a boat trip to the lake."
    ],
    [
     "Haayyama paarkingii Reenjeri buufata Poortoo Jimeenezii eegu irraa fudhachuun ni danda’ama, garuu kaardii liqaa hin fudhatan.",
     "It is possible to secure park permits directly from the Ranger Station in Puerto Jiménez, but they do not accept credit cards."
    ],
    [
     "Imaltoonni miidhaa bineensotaa kan naannoo isaan jiraatanitti hin beekne muudachuu malu.",
     "Travellers may encounter animal pests that they are not familiar with in their home regions."
    ]
   ],
   "drills": [
    [
     "Say in Oromo: you can cross the border",
     [
      "daangaa darbuu dandeessa"
     ]
    ],
    [
     "Say in Oromo: it is possible",
     [
      "ni danda’ama"
     ]
    ],
    [
     "Which word completes “travellers may encounter”: Imaltoonni … muudachuu ___",
     [
      "malu"
     ]
    ],
    [
     "Say in Oromo: you can (the form used with “you”)",
     [
      "dandeessa"
     ]
    ],
    [
     "Say in Oromo: ticket",
     [
      "tikeeta"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Paarkii daawwachuu",
   "lines": [
    [
     "A",
     "Boru paarkii daawwachuu barbaada.",
     "Tomorrow I want to visit the park."
    ],
    [
     "B",
     "Haayyama paarkingii Reenjeri buufata Poortoo Jimeenezii eegu irraa fudhachuun ni danda’ama, garuu kaardii liqaa hin fudhatan.",
     "It is possible to get park permits directly from the Ranger Station in Puerto Jiménez, but they do not accept credit cards."
    ],
    [
     "A",
     "Galatoomi!",
     "Thank you!"
    ],
    [
     "B",
     "Daawwannaan bakkee sanaa haala mijataa ta’een imala bidiruudhaan gara galaanichaatti godhamu waliin walitti dabalamuu danda’a.",
     "A visit to the site can be conveniently combined with a boat trip to the lake."
    ],
    [
     "A",
     "Gaarii dha.",
     "That's good."
    ],
    [
     "B",
     "Bineensota adda ta’an arguun kan rakkisuu fi paarkiiwwan immoo yeroo tokko tokko dhimmoota daldalaatiif suuraa kaasuu ilaalchisee seerota qabu.",
     "Many exotic animals are hard to find, and parks sometimes have rules about taking photographs for commercial purposes."
    ],
    [
     "A",
     "Tikeeta har’a bituu qaba. Nagaatti!",
     "I have to buy the ticket today. Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "What does the ranger station not accept?",
     "a": [
      "credit cards",
      "credit card"
     ]
    },
    {
     "q": "What can the visit be combined with?",
     "a": [
      "a boat trip to the lake",
      "a boat trip"
     ]
    }
   ]
  },
  "text": {
   "title": "Imala qopheessuu",
   "kind": "Article",
   "paras": [
    [
     "Yeroo bakkaa bakkatti imaaluuf yaaddan duraafi yeroo imalaa wantoota ilaalcha keessa galchuu qabdan hedduutu jiru. Imaammata kee fi teessoo qaama inshuraansii si seensisee koppii godhadhuutii qabadhuu deemi.",
     "There are many things you have to take into consideration before and when you travel somewhere. Make and carry copies of your policy and your insurer's contact details with you."
    ],
    [
     "Awutoobusiin qaxxaamuraa waan yeroo hundaa guutaniif guyyaa muraasa dursanii tikeeta murachuun ni gorfama. Imaltoonni miidhaa bineensotaa kan naannoo isaan jiraatanitti hin beekne muudachuu malu.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance. Travellers may encounter animal pests that they are not familiar with in their home regions."
    ],
    [
     "Zooniin Shengen, garuu, gama kanaan akka waan biyya tokko ta’eetti hojjeta. Hamma zoonii kana keessa turtutti, osoo bakka itti paaspoortii gaafatanitti hin gaafatamiin ammas daangaa darbuu dandeessa.",
     "The Schengen zone, however, works somewhat like one country in this respect. As long as you stay in this zone, you can generally cross borders without going through passport control checkpoints again."
    ]
   ],
   "qs": [
    {
     "q": "Why is it advisable to buy bus tickets a few days early?",
     "a": [
      "because the buses are often full",
      "the buses are usually full"
     ]
    },
    {
     "q": "What should you carry copies of?",
     "a": [
      "your insurance policy and your insurer's contact details",
      "your insurance policy"
     ]
    },
    {
     "q": "What can you do inside the Schengen zone?",
     "a": [
      "cross borders without passport checks",
      "cross borders"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about a trip you are planning: where you want to go, what is possible there and what you must do first.",
   "sub": "A good answer names the destination, uses ni danda’ama or danda’a for what is possible, and says what you have to do with … qaba.",
   "use": [
    "ni danda’ama",
    "imala"
   ],
   "model": [
    "Boru paarkii daawwachuu barbaada. Haayyama paarkingii Reenjeri buufata Poortoo Jimeenezii eegu irraa fudhachuun ni danda’ama, garuu kaardii liqaa hin fudhatan. Daawwannaan bakkee sanaa haala mijataa ta’een imala bidiruudhaan gara galaanichaatti godhamu waliin walitti dabalamuu danda’a. Tikeeta har’a bituu qaba.",
    "The model moves from a wish (barbaada) to what is possible (ni danda’ama, danda’a) to an obligation (bituu qaba)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Akka jedhetti: reporting what people said",
  "goal": "Report what someone said with jedhe, jette and jedhan, and attribute information with akka … jedhetti.",
  "can": [
   "Report a quote with jedhe (he said), jette (she said), jedhan (they said)",
   "Attribute a claim with Poolisiin akka jedhetti (according to the police)",
   "Ask Poolisiin maal jedhe? (what did the police say?)"
  ],
  "words": [
   [
    "jedhe",
    "he said",
    "v"
   ],
   [
    "jette",
    "she said",
    "v"
   ],
   [
    "jedhan",
    "they said",
    "v"
   ],
   [
    "akka jedhetti",
    "according to what (he) said",
    "phrase"
   ],
   [
    "akka jedhanitti",
    "according to what (they) said",
    "phrase"
   ],
   [
    "akkas",
    "thus, like this",
    "adv"
   ],
   [
    "poolisiin",
    "the police (as subject)",
    "n"
   ],
   [
    "haati",
    "the mother (as subject)",
    "n"
   ],
   [
    "aangawootni",
    "the authorities, officials (as subject)",
    "n"
   ],
   [
    "gabaasaaleen",
    "reports (as subject)",
    "n"
   ],
   [
    "gaafatan",
    "they asked",
    "v"
   ],
   [
    "maal",
    "what",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Reporting speech with jedhe, jette and jedhan",
   "summary": "The verb of saying comes after the words reported: Bilbila balbalaa WiFi irra hojjate, jedhe (he built a WiFi door bell, he said).",
   "body": [
    "The words someone said come first and the verb of saying follows them: **jedhe** (he said), **jette** (she said), **jedhan** (they said). Compare **Bilbila balbalaa WiFi irra hojjate, jedhe** with **Humni waraana Galaanarraa Yuunaayitid Isteetsi illee balaa san qorachaa turre jedhan** (the US Navy also said they were investigating the incident).",
    "The speaker can be named after the verb, with the subject ending: **jette haati** (the mother said), **jedhe poolisiin** (the police said). See **\"Nuti hundi salphaamatti naasuu keessa turre,\" jette haati**.",
    "To attribute information, use **akka** + speaker + **jedhetti / jedhanitti** (according to what … said): **Poolisiin akka jedhetti** (according to the police), **aangawootni akka jedhanitti** (officials said), and with another verb **Akka gabaasaaleen himanitti** (according to reports).",
    "Reported questions use **gaafatan** (they asked): **Wanta abbaan ishee jedhe yeroo gaafatanu akkas jette …** (when asked what the father said, she answered …). **akkas** (thus) introduces the words that follow."
   ],
   "ex": [
    [
     "\"Nuti hundi salphaamatti naasuu keessa turre,\" jette haati.",
     "\"We were all simply in shock,\" the mother stated."
    ],
    [
     "Reeffichi naannoo guyyaa tokkootiif achi akka oole ni mullata jedhe poolisiin.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Sagantaan guyyan ayyaanaa waggaa seeraa guyya biraatti darbeera, aangawootni akka jedhanitti.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "Waggoota kumaatama dura, namni Aristarkaas jedhamuu akka jedhetti sirni soolaarii aduutti naanna’a.",
     "Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun."
    ],
    [
     "Wanta abbaan ishee jedhe yeroo gaafatanu akkas jette “inni homaa illee hin dubbanne dhaabbatee ilaalaa ture.”",
     "When asked what the father said, she answered \"He couldn't say a thing; he just stood there blinking.\""
    ]
   ],
   "drills": [
    [
     "Complete with “she said”: \"Nuti hundi salphaamatti naasuu keessa turre,\" ___ haati.",
     [
      "jette"
     ]
    ],
    [
     "Say in Oromo: they said",
     [
      "jedhan"
     ]
    ],
    [
     "Say in Oromo: he said",
     [
      "jedhe"
     ]
    ],
    [
     "Say in Oromo: according to what the police said",
     [
      "Poolisiin akka jedhetti"
     ]
    ],
    [
     "Say in Oromo: according to what the officials said",
     [
      "aangawootni akka jedhanitti"
     ]
    ],
    [
     "Say in Oromo: What did the police say?",
     [
      "Poolisiin maal jedhe?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Oduu: maal jedhan?",
   "lines": [
    [
     "A",
     "Poolisiin maal jedhe?",
     "What did the police say?"
    ],
    [
     "B",
     "Reeffichi naannoo guyyaa tokkootiif achi akka oole ni mullata jedhe poolisiin.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "A",
     "Aangawootni maal jedhan?",
     "What did the officials say?"
    ],
    [
     "B",
     "To’annaa seeraa har’a raawwatame raggaasisuun alatti aangawootni seeraan waan jedhan muraasa.",
     "Authorities said little officially beyond confirming today's arrest."
    ],
    [
     "A",
     "Haati maal jette?",
     "What did the mother say?"
    ],
    [
     "B",
     "\"Nuti hundi salphaamatti naasuu keessa turre,\" jette haati.",
     "\"We were all simply in shock,\" the mother stated."
    ],
    [
     "A",
     "Galatoomi.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "According to the police, how long had the body been there?",
     "a": [
      "about a day",
      "one day"
     ]
    },
    {
     "q": "How did the mother describe the family's reaction?",
     "a": [
      "they were all in shock",
      "in shock"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "San booda: telling events in order",
  "goal": "Narrate past events in sequence with booda, san booda, erga … booda, dura and hanga.",
  "can": [
   "Use San booda (then) and waggaa sadii booda (three years later)",
   "Use erga … booda (after) and hanga (until)",
   "Follow a short life story told in sequence"
  ],
  "words": [
   [
    "San booda",
    "then, after that",
    "phrase"
   ],
   [
    "erga",
    "after; since (with booda)",
    "conj"
   ],
   [
    "hanga",
    "until; up to",
    "prep"
   ],
   [
    "waggaa sadii booda",
    "three years later",
    "phrase"
   ],
   [
    "jalqabe",
    "(he) began",
    "v"
   ],
   [
    "dhaqe",
    "(he) went",
    "v"
   ],
   [
    "makamee",
    "having joined; joined and",
    "v"
   ],
   [
    "ture",
    "was; stayed",
    "v"
   ],
   [
    "hordofuun",
    "by following",
    "v"
   ],
   [
    "gale",
    "(he) entered",
    "v"
   ],
   [
    "fudhate",
    "(he) took",
    "v"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events with booda, erga and hanga",
   "summary": "San booda opens the next event: San booda Wiirliingi Deerviishis waltajjii fudhate (then the Whirling Dervishes took to the stage).",
   "body": [
    "**San booda** (after that, then) starts a sentence that continues a story: **San booda Wiirliingi Deerviishis waltajjii fudhate**.",
    "**booda** after a stretch of time means “later”: **waggaa sadii boodas** (and three years later) in **Bara 1956 Silaaniyaan gara Iswiidinotaa dhaqe, waggaa sadii boodas, Mana Poostaa Iswiidotaa hojjechuu jalqabe**.",
    "**erga … booda** wraps around an event to say “after”: **Ingilaandi erga weerara irra deebii Daaneelaw booda nagaa yeroo dheeraa argattee turte** (England had peace after the reconquest of the Danelaw).",
    "**hanga** means “until”, and a verb in **-ee** links two events done one after the other: **Inni bara 1945 isaanitti makamee hanga 1958 achi ture** (he joined them in 1945 and stayed until 1958).",
    "**dura** after a time span means “ago”: **ganna sadii dura dabalame** (had joined three seasons ago)."
   ],
   "ex": [
    [
     "San booda Wiirliingi Deerviishis waltajjii fudhate.",
     "Then Whirling Dervishes took to the stage."
    ],
    [
     "Inni bara 1945 isaanitti makamee hanga 1958 achi ture.",
     "He joined them in 1945 and stayed until 1958."
    ],
    [
     "Ingilaandi erga weerara irra deebii Daaneelaw booda nagaa yeroo dheeraa argattee turte.",
     "England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "Vidal kan umuriin isaa 28, garee Seviilaa irraa gara Baarsaatti ganna sadii dura dabalame.",
     "28-year-old Vidal had joined Barça three seasons ago, from Sevilla."
    ],
    [
     "Liigiins daandii abbaasaa hordofuun hojii fayyaa keessa gale.",
     "Liggins followed in his father’s footsteps and entered a career in medicine."
    ]
   ],
   "drills": [
    [
     "Say in Oromo: then, after that",
     [
      "San booda"
     ]
    ],
    [
     "Say in Oromo: three years later",
     [
      "waggaa sadii booda",
      "waggaa sadii boodas"
     ]
    ],
    [
     "Say in Oromo: until 1958",
     [
      "hanga 1958"
     ]
    ],
    [
     "Say in Oromo: three seasons ago",
     [
      "ganna sadii dura"
     ]
    ],
    [
     "Say in Oromo: He joined them in 1945 and stayed until 1958.",
     [
      "Inni bara 1945 isaanitti makamee hanga 1958 achi ture."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Seenaa jireenyaa",
   "lines": [
    [
     "A",
     "Vidal kan umuriin isaa 28, garee Seviilaa irraa gara Baarsaatti ganna sadii dura dabalame.",
     "28-year-old Vidal had joined Barça three seasons ago, from Sevilla."
    ],
    [
     "B",
     "San booda maal ta’e?",
     "What happened after that?"
    ],
    [
     "A",
     "Erga magaala guddaa Kaatalaanitti darbaani, Viidaal kilaabii isaaf taphaa 49 taasisee.",
     "Since moving to the Catalan capital, Vidal had played 49 games for the club."
    ],
    [
     "B",
     "Gaarii dha. Liigiins maal hojjeta?",
     "Good. What does Liggins do?"
    ],
    [
     "A",
     "Liigiins daandii abbaasaa hordofuun hojii fayyaa keessa gale.",
     "Liggins followed in his father’s footsteps and entered a career in medicine."
    ],
    [
     "B",
     "Galatoomi!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "How long ago did Vidal join Barça?",
     "a": [
      "three seasons ago",
      "three seasons"
     ]
    },
    {
     "q": "How many games has Vidal played for the club?",
     "a": [
      "49",
      "forty-nine"
     ]
    }
   ]
  },
  "text": {
   "title": "Silaaniyaa: hojii istaampii",
   "kind": "Story",
   "paras": [
    [
     "Bara 1956 Silaaniyaan gara Iswiidinotaa dhaqe, waggaa sadii boodas, Mana Poostaa Iswiidotaa hojjechuu jalqabe achumatti itti gaafatama oolanaas ta’e.",
     "In 1956 Słania moved to Sweden, where three years later he began work for the Swedish Post Office and became their chief engraver."
    ],
    [
     "Hojiin isaa qulqullina akkasii kan qabuufi gadi fagoodha inni isaan “maqaalee manaa” sassaabduu istaampii muraasa keessaa isa tokkodha. Kaan hojii isaa sana qofa sassaabuuf adda of baasaniiru.",
     "His work is of such recognized quality and detail that he is one of the very few \"household names\" among philatelists. Some specialize in collecting his work alone."
    ],
    [
     "Inni maxxansuu noottiiwwan baankii biyyoota hedduu irrattis hirmaatee ture, fakkeenyi hojiiwwan isaa yeroo dhiyoo suuraa Muummicha Ministeeraa fuula biilii $5 fi $100 warra Kaanaadaa isa haaraa irrattii dabalata.",
     "He was also engaged in engraving banknotes for many countries; recent examples of his work include the Prime Ministerial portraits on the front of the new Canadian $5 and $100 bills."
    ]
   ],
   "qs": [
    {
     "q": "When did Słania move to Sweden?",
     "a": [
      "in 1956",
      "1956"
     ]
    },
    {
     "q": "What happened three years later?",
     "a": [
      "he began work for the Swedish Post Office",
      "he started working for the Swedish Post Office"
     ]
    },
    {
     "q": "What do some collectors do with his work?",
     "a": [
      "collect only his work",
      "they specialise in collecting his work alone"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Guddateera: what has happened so far",
  "goal": "Report results and experiences with the -eera and -aniiru forms, and say what had happened with -ee ture.",
  "can": [
   "Use guddateera (has grown) and fideera (has brought)",
   "Use baraaramaniiru (have been rescued) for plural subjects",
   "Use deemee ture (had gone) and amma yoonaa (so far)"
  ],
  "words": [
   [
    "guddateera",
    "has grown",
    "v"
   ],
   [
    "fideera",
    "has brought",
    "v"
   ],
   [
    "mirkanaayeera",
    "has been confirmed",
    "v"
   ],
   [
    "baraaramaniiru",
    "have been rescued",
    "v"
   ],
   [
    "ibsataniiru",
    "have expressed",
    "v"
   ],
   [
    "fayyadamanii jiru",
    "have been using",
    "phrase"
   ],
   [
    "deemee ture",
    "had gone, had been (to)",
    "phrase"
   ],
   [
    "amma yoonaa",
    "so far, until now",
    "phrase"
   ],
   [
    "Yeroo sanaa kaasee",
    "since then",
    "phrase"
   ],
   [
    "butamtoonni",
    "hostages",
    "n"
   ],
   [
    "dhukkubsatichi",
    "the patient",
    "n"
   ],
   [
    "kabaja",
    "respect, honour",
    "n"
   ]
  ],
  "grammar": {
   "title": "Results so far: -eera, -aniiru and -ee ture",
   "summary": "A verb ending in -eera reports a result that still holds: Yeroo sanaa kaasee, hammi guddinii dinagdee Chaayinaa harka 90n guddateera (since then, China's economy has grown 90 times).",
   "body": [
    "With a singular subject, the ending **-eera** says that something has happened and its result still counts: **guddateera** (has grown), **fideera** (has brought), **mirkanaayeera** (has been confirmed). Example: **Wantichi baabura, konkolaataa fi meeshaalee geejjibaa biroo hedduu nuuf fideera** (it has brought us the train, the car and many other transportation devices).",
    "With a plural subject the ending is **-aniiru**: **Butamtoonni baayyeen baraaramaniiru** (several hostages have been rescued), **Hiriyoonni isa waliin wal’aansoo qaban kabaja Luunaaf qaban ibsataniiru** (fellow wrestlers have paid tribute to Luna).",
    "A longer form, **-anii jiru**, is used for something that has gone on over time: **Namootni waggoottan kumaafi kumaatamaaf guddisanii arguuf leensiiwwan fayyadamanii jiru** (humans have been using lenses for thousands of years).",
    "For an earlier past (had done), the verb in **-ee** is followed by **ture**: **Dhukkubsatichi Naayijeeriyaa … deemee ture** (the patient had been to Nigeria). Time phrases that go with these forms include **Yeroo sanaa kaasee** (since then) and **amma yoonaa** (so far)."
   ],
   "ex": [
    [
     "Yeroo sanaa kaasee, hammi guddinii dinagdee Chaayinaa harka 90n guddateera.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Butamtoonni baayyeen baraaramaniiru akkasumaan immoo xiqqeenyaan amma yoonaa namni jaha du’uun mirkanaayeera.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "Hiriyoonni isa waliin wal’aansoo qaban kabaja Luunaaf qaban ibsataniiru.",
     "Fellow wrestlers also paid tribute to Luna."
    ],
    [
     "Namootni waggoottan kumaafi kumaatamaaf guddisanii arguuf leensiiwwan fayyadamanii jiru.",
     "Humans have been making and using lenses for magnification for thousands and thousands of years."
    ],
    [
     "Dhukkubsatichi Naayijeeriyaa, bakka dhukkubsattoonni vaayirasii Iboolaa muraasni itti argaman deemee ture.",
     "The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ]
   ],
   "drills": [
    [
     "Say in Oromo: has grown",
     [
      "guddateera"
     ]
    ],
    [
     "Say in Oromo: have been rescued",
     [
      "baraaramaniiru"
     ]
    ],
    [
     "Say in Oromo: so far",
     [
      "amma yoonaa"
     ]
    ],
    [
     "Say in Oromo: since then",
     [
      "Yeroo sanaa kaasee"
     ]
    ],
    [
     "Say in Oromo: had been to (he had gone)",
     [
      "deemee ture"
     ]
    ],
    [
     "Say in Oromo: has been confirmed",
     [
      "mirkanaayeera"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Oduu har’aa",
   "lines": [
    [
     "A",
     "Dhukkubsatichi eessa deemee ture?",
     "Where had the patient been?"
    ],
    [
     "B",
     "Dhukkubsatichi Naayijeeriyaa, bakka dhukkubsattoonni vaayirasii Iboolaa muraasni itti argaman deemee ture.",
     "The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ],
    [
     "A",
     "Butamtoonni baraaramaniiru?",
     "Have the hostages been rescued?"
    ],
    [
     "B",
     "Butamtoonni baayyeen baraaramaniiru akkasumaan immoo xiqqeenyaan amma yoonaa namni jaha du’uun mirkanaayeera.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "A",
     "Eeyyee, dhugaa dha. Galatoomi!",
     "Yes, that's true. Thank you!"
    ],
    [
     "B",
     "Nagaatti!",
     "Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "Which country had the patient been to?",
     "a": [
      "Nigeria"
     ]
    },
    {
     "q": "How many deaths have been confirmed so far?",
     "a": [
      "at least six",
      "six"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Yeroo baay’ee: habits, frequency and gradual change",
  "goal": "Say how often things happen and describe gradual change with -aa deema.",
  "can": [
   "Use yeroo baay’ee (often), yeroo hundaa (always), yeroo tokko tokko (at times)",
   "Use yeroo hedduu (many times)",
   "Describe gradual change: qal’ataa deema (becomes thinner and thinner)"
  ],
  "words": [
   [
    "yeroo baay’ee",
    "often, usually",
    "phrase"
   ],
   [
    "yeroo hundaa",
    "always",
    "phrase"
   ],
   [
    "yeroo tokko tokko",
    "at times, sometimes",
    "phrase"
   ],
   [
    "yeroo hedduu",
    "many times, often",
    "phrase"
   ],
   [
    "qal’ataa deema",
    "becomes thinner (gradually)",
    "phrase"
   ],
   [
    "fagaataa",
    "getting farther",
    "v"
   ],
   [
    "socho’uu",
    "to move; moving",
    "v"
   ],
   [
    "du’u",
    "(they) die",
    "v"
   ],
   [
    "dhuga",
    "I drink",
    "v"
   ],
   [
    "achii",
    "then, from there",
    "adv"
   ],
   [
    "awtobusiin",
    "by bus",
    "n"
   ],
   [
    "shaayii",
    "tea",
    "n"
   ]
  ],
  "grammar": {
   "title": "Frequency phrases and gradual change",
   "summary": "Frequency is expressed with yeroo (time) and a quantity word: Qurxummin yeroo baay’ee sababa kuusaa summii bishaan keessaatiin du’u (fish often die because of the toxin in the water).",
   "body": [
    "**yeroo baay’ee** (literally “many times”) means “often, usually”: **Qurxummin yeroo baay’ee … du’u** (fish often die …). **yeroo hedduu** is similar: **Imala isaa keessatti, Iwaasaakiin yeroo hedduu balaarra bu’ee ture** (during his trip, Iwasaki ran into trouble on many occasions).",
    "**yeroo hunda** or **yeroo hundaa** (all the time) means “always, constantly”: **Humni dukkanaa humna hin mul’anne kan addunyaa guutummaa irra yeroo hunda socho’uu dha** (dark energy is an invisible force constantly acting on the universe).",
    "**yeroo tokko tokko** (some times) means “at times”: **Amaazoon akkasuma laga ballicha lafa kanarraa dha, yeroo tokko tokko maayilii ja’a bal’aata** (the Amazon is also the widest river on Earth, at times six miles wide).",
    "Gradual change is shown by a verb in **-aa** followed by **deema** (goes): **Gaaziin akkuma giddugala aduu irraa fagaataa deemtaniin qal’ataa deema** (the gas becomes thinner as you go farther from the centre of the Sun)."
   ],
   "ex": [
    [
     "Qurxummin yeroo baay’ee sababa kuusaa summii bishaan keessaatiin du’u.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Imala isaa keessatti, Iwaasaakiin yeroo hedduu balaarra bu’ee ture.",
     "During his trip, Iwasaki ran into trouble on many occasions."
    ],
    [
     "Amaazoon akkasuma laga ballicha lafa kanarraa dha, yeroo tokko tokko maayilii ja’a bal’aata.",
     "The Amazon is also the widest river on Earth, at times six miles wide."
    ],
    [
     "Humni dukkanaa humna hin mul’anne kan addunyaa guutummaa irra yeroo hunda socho’uu dha.",
     "Dark energy is a completely invisible force that is constantly acting upon the universe."
    ],
    [
     "Gaaziin akkuma giddugala aduu irraa fagaataa deemtaniin qal’ataa deema.",
     "The gas becomes thinner as you go farther from the center of the Sun."
    ]
   ],
   "drills": [
    [
     "Say in Oromo: often",
     [
      "yeroo baay’ee"
     ]
    ],
    [
     "Say in Oromo: always",
     [
      "yeroo hundaa",
      "yeroo hunda"
     ]
    ],
    [
     "Say in Oromo: at times",
     [
      "yeroo tokko tokko"
     ]
    ],
    [
     "Say in Oromo: on many occasions",
     [
      "yeroo hedduu"
     ]
    ],
    [
     "Say in Oromo: (it) becomes thinner and thinner",
     [
      "qal’ataa deema"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Guyyaa koo",
   "lines": [
    [
     "A",
     "Yeroo baay’ee ganama buna dhuga, achii awtobusiin hojii deema.",
     "Usually I drink coffee in the morning, then I go to work by bus."
    ],
    [
     "B",
     "Awutoobusiin qaxxaamuraa waan yeroo hundaa guutaniif guyyaa muraasa dursanii tikeeta murachuun ni gorfama.",
     "As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance."
    ],
    [
     "A",
     "Eeyyee, dhugaa dha. Galgala kitaaba dubbisa ykn televizhinii ilaala.",
     "Yes, that's true. In the evening I read a book or watch television."
    ],
    [
     "B",
     "Ganaman mana keessan buna furdaan guutaa akkasumas galgala ammoo shaayii urgaa’aan of boharsaa.",
     "Fill your home with a rich coffee in the morning and some relaxing tea in the evening."
    ],
    [
     "A",
     "Gaarii dha. Galatoomi!",
     "That's good. Thank you!"
    ],
    [
     "B",
     "Nagaatti!",
     "Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "How does A usually get to work?",
     "a": [
      "by bus"
     ]
    },
    {
     "q": "What does B suggest drinking in the evening?",
     "a": [
      "tea",
      "relaxing tea"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your usual week: what you do often, what you always do, and what you do only at times. Add one piece of advice for a friend.",
   "sub": "A good answer uses at least two frequency phrases with yeroo, keeps verbs at the end of each sentence, and includes one obligation with … qaba.",
   "use": [
    "yeroo baay’ee",
    "yeroo hundaa"
   ],
   "model": [
    "Yeroo baay’ee ganama buna dhuga, achii awtobusiin hojii deema. Awutoobusiin qaxxaamuraa waan yeroo hundaa guutaniif guyyaa muraasa dursanii tikeeta murachuun ni gorfama. Galgala kitaaba dubbisa ykn televizhinii ilaala. Har'a hin hojjedhu, garuu gabaa deemuu qaba.",
    "The model combines a habit (yeroo baay’ee), a fact that always holds (yeroo hundaa) and an obligation (deemuu qaba)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Bilcheeffama, ijaarame: the passive",
  "goal": "Understand and use passive verbs in -ama and -ame, and impersonal phrases such as jedhamee yaadama.",
  "can": [
   "Recognise present passives such as bilcheeffama (is cooked) and beekama (is known)",
   "Use past passives such as ijaarame (was built) and argame (was found)",
   "Use naming and impersonal phrases: … jedhama (is called), ni gorfama (it is advised)"
  ],
  "words": [
   [
    "bilcheeffama",
    "is cooked",
    "v"
   ],
   [
    "ijaarame",
    "was built",
    "v"
   ],
   [
    "godhame",
    "was done, was made",
    "v"
   ],
   [
    "argame",
    "was found",
    "v"
   ],
   [
    "beekama",
    "is known",
    "v"
   ],
   [
    "yaadama",
    "is thought, is expected",
    "v"
   ],
   [
    "gorfama",
    "is advised",
    "v"
   ],
   [
    "kabajama",
    "is celebrated",
    "v"
   ],
   [
    "tolfaman",
    "(that are) made",
    "v"
   ],
   [
    "dhiyaatu",
    "(they) are served",
    "v"
   ],
   [
    "nyaati",
    "food, meal (as subject)",
    "n"
   ]
  ],
  "grammar": {
   "title": "The passive in -ama and -ame",
   "summary": "A passive verb has -am- before the ending: Nyaati Hangii boolla gubaa lafa keessaa keessatti bilcheeffama (a Hangi meal is cooked in a hot pit in the ground).",
   "body": [
    "In the present, a passive verb ends in **-ama**: **bilcheeffama** (is cooked), **beekama** (is known), **kabajama** (is celebrated). Example: **Nyaati Hangii boolla gubaa lafa keessaa keessatti bilcheeffama**.",
    "In the past, it ends in **-ame**: **ijaarame** (was built), **godhame** (was made), **argame** (was found). Examples: **Karaan waagonii Ingilaandii keessatti barii jaarraa 16ffaa keessa ijaarame** and **Haaromsii dinagdee jalqabaa hoggansa Dengi Ziaaying jalatti godhame**.",
    "Names are given with **jedhama** (is called): **Dooniin bishaan keessaa Jarmani Doonii-U jedhama** (German submarines were called U-Boats). **jedhamee** can also link to another passive: **Kun pH keemikaalaa jedhamee waamama** (this is called a chemical's pH).",
    "Impersonal statements use the same forms without a stated doer: **ni gorfama** (it is advised), **jedhamee yaadama** (it is expected): **Yoo xiqqaate namoota 15tu du’e, lakkoofsi kun immoo ni dabala jedhamee yaadama** (the death toll is at least 15, a figure which is expected to rise).",
    "When the doer is named, it can carry **-n/-aan**: **Nyaatonni Jarmanootaan tolfaman** (baked goods made by Germans)."
   ],
   "ex": [
    [
     "Nyaati Hangii boolla gubaa lafa keessaa keessatti bilcheeffama.",
     "A Hangi Meal is cooked in a hot pit in the ground."
    ],
    [
     "Karaan waagonii Ingilaandii keessatti barii jaarraa 16ffaa keessa ijaarame.",
     "Wagonways were built in England as early as the 16th Century."
    ],
    [
     "Kaartaa galaana jalaa hordofee, hafteen caccabaan ROV fayyadamuun argame.",
     "Following seabed mapping the wreck was found using an ROV."
    ],
    [
     "Dooniin bishaan keessaa Jarmani Doonii-U jedhama. Jarmanoonni doonii bishaan isaanii imalchiisuu fi hojjachiisuu irratti baay’ee gaariidha.",
     "German submarines were called U-Boats. The Germans were very good at navigating and operating their submarines."
    ],
    [
     "Yoo xiqqaate namoota 15tu du’e, lakkoofsi kun immoo ni dabala jedhamee yaadama.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Gannaan ayyaanota amantaa kiristaana baay'ee barbaachisan keessaa isa tokkoodha, akka guyyaa dhalootaa Yasuusitti kabajama.",
     "Christmas is one of the most important holidays of Christianity, and is celebrated as the birthday of Jesus."
    ]
   ],
   "drills": [
    [
     "Say in Oromo: is cooked",
     [
      "bilcheeffama"
     ]
    ],
    [
     "Say in Oromo: was built",
     [
      "ijaarame"
     ]
    ],
    [
     "Say in Oromo: was found",
     [
      "argame"
     ]
    ],
    [
     "Say in Oromo: is known",
     [
      "beekama"
     ]
    ],
    [
     "Say in Oromo: it is advised",
     [
      "ni gorfama"
     ]
    ],
    [
     "Say in Oromo: is expected (impersonal, with jedhamee)",
     [
      "jedhamee yaadama"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nyaata addunyaa",
   "lines": [
    [
     "A",
     "Nyaati Hangii maali?",
     "What is a Hangi meal?"
    ],
    [
     "B",
     "Nyaati Hangii boolla gubaa lafa keessaa keessatti bilcheeffama.",
     "A Hangi Meal is cooked in a hot pit in the ground."
    ],
    [
     "A",
     "Kaariin maali?",
     "What is a curry?"
    ],
    [
     "B",
     "Kaariin nyaata biqiltuu baala qofaafi mi’eessituuwwan irratti hundaa’e, kan foon yookaan muduraa waliin walitti makamuudhaan.",
     "A curry is a dish based on herbs and spices, together with either meat or vegetables."
    ],
    [
     "A",
     "Gaarii dha.",
     "That's good."
    ],
    [
     "B",
     "Nyaatonni Jarmanootaan tolfaman aalmondii, haazelnaat akkasumas ija mukaa kanneen biroo of keessaa qabu. Keekonni bebbeekamoon yeroo baayyee buna cimaa isaa waliin dhiyaatu.",
     "Many German baked goods also feature almonds, hazelnuts, and other tree nuts. Popular cakes often pair particularly well with a cup of strong coffee."
    ],
    [
     "A",
     "Galatoomi!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Where is a Hangi meal cooked?",
     "a": [
      "in a hot pit in the ground",
      "in a pit in the ground"
     ]
    },
    {
     "q": "What are popular German cakes often served with?",
     "a": [
      "strong coffee",
      "a cup of strong coffee"
     ]
    }
   ]
  },
  "text": {
   "title": "Akkamitti bilcheeffama?",
   "kind": "Article",
   "paras": [
    [
     "Nyaati Hangii boolla gubaa lafa keessaa keessatti bilcheeffama. Boolli midhaan itti bilcheessan yeroo baay’ee dhiyana akkaataa waaddii aadaa bilcheessuuf gargaara.",
     "A Hangi Meal is cooked in a hot pit in the ground. The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "Kaariin nyaata biqiltuu baala qofaafi mi’eessituuwwan irratti hundaa’e, kan foon yookaan muduraa waliin walitti makamuudhaan. Kaariin “gogaa” yookin “jiidhaa”ta’u ni danda’a hammamtaa dhangala’aa irratti hundaa’uun.",
     "A curry is a dish based on herbs and spices, together with either meat or vegetables. A curry can be either \"dry\" or \"wet\" depending on the amount of liquid."
    ],
    [
     "Nyaatonni Jarmanootaan tolfaman aalmondii, haazelnaat akkasumas ija mukaa kanneen biroo of keessaa qabu. Keekonni bebbeekamoon yeroo baayyee buna cimaa isaa waliin dhiyaatu.",
     "Many German baked goods also feature almonds, hazelnuts, and other tree nuts. Popular cakes often pair particularly well with a cup of strong coffee."
    ]
   ],
   "qs": [
    {
     "q": "What kind of dinner is the hangi often used to cook?",
     "a": [
      "a traditional roast style dinner",
      "a traditional roast"
     ]
    },
    {
     "q": "What decides whether a curry is dry or wet?",
     "a": [
      "the amount of liquid",
      "how much liquid it has"
     ]
    },
    {
     "q": "Which nuts are mentioned in German baked goods?",
     "a": [
      "almonds and hazelnuts",
      "almonds, hazelnuts and other tree nuts"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Sababa … -tiin, waan … -uuf: cause and effect",
  "goal": "Explain causes and results across sentences with waan … -uuf, sababa … -tiin, sababnisaas and … -rraa kan ka’e.",
  "can": [
   "Give a reason with waan … qabuuf (because it has)",
   "Name a cause with sababa … -tiin (because of, due to)",
   "Link sentences with sababnisaas (the reason is) and Kanarraa kan ka’e (as a result of this)"
  ],
  "words": [
   [
    "sababa",
    "cause, reason; because of",
    "n"
   ],
   [
    "sababni",
    "the reason (as subject)",
    "n"
   ],
   [
    "sababnisaas",
    "and the reason for it (is)",
    "phrase"
   ],
   [
    "Kanarraa kan ka’e",
    "as a result of this",
    "phrase"
   ],
   [
    "waan",
    "thing; because (with a verb in -f)",
    "conj"
   ],
   [
    "qabuuf",
    "because it has",
    "v"
   ],
   [
    "dhorkamaniif",
    "because they are banned",
    "v"
   ],
   [
    "rakkisaadha",
    "is difficult",
    "adj"
   ],
   [
    "dhoye",
    "exploded",
    "v"
   ],
   [
    "uumame",
    "was caused, was created",
    "v"
   ],
   [
    "bololi’a",
    "floats",
    "v"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: waan … -f, sababa … -tiin, sababnisaas",
   "summary": "waan + verb + -f gives a reason: Lilmoon sibilaa ulfaatina salphaa waan qabuuf bishaan gubbaa bololi’a (the steel needle floats on the water because of surface tension).",
   "body": [
    "**waan** + a verb ending in **-(u)uf / -aniif** means “because”: **waan qabuuf** (because it has) in **Lilmoon sibilaa ulfaatina salphaa waan qabuuf bishaan gubbaa bololi’a**, and **waan dhorkamaniif** (because they are banned) in **Taphoota irraa waan dhorkamaniif dhukkubbii isaa to’achuuf qoricha barbaachisu fudhachuu hin dandeenye**.",
    "**sababa** + a noun phrase + **-(t)iin** means “because of, due to”: **sababa yaa’uu gaasiitiin** (due to a gas leak) in **Akka gabaasaaleen himanitti, manneen appaartaamaa Daandii Maakbeet sababa yaa’uu gaasiitiin dhoye**.",
    "To state the reason in a separate clause, use **sababnisaas** (and the reason is): **Akka carraa ta’ee, akkaataa sochii tiraafikaa qo’achuun rakkisaadha, sababnisaas amalli konkolaachistootaa parsantii dhibbaan tilmaamuuf nama rakkisa**. **Sababni guddaan** means “the main reason”.",
    "**Kanarraa kan ka’e** (arising from this) introduces a result: **Kanarraa kan ka’e, rakkoo mo’achuudhaaf adeemsi dhaabbati tokko walitti dhufee hojjechuu … geessuu danda’a** (as a result, an organisation working together can lead to a new process)."
   ],
   "ex": [
    [
     "Lilmoon sibilaa ulfaatina salphaa waan qabuuf bishaan gubbaa bololi’a.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Akka gabaasaaleen himanitti, manneen appaartaamaa Daandii Maakbeet sababa yaa’uu gaasiitiin dhoye.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "Akka carraa ta’ee, akkaataa sochii tiraafikaa qo’achuun rakkisaadha, sababnisaas amalli konkolaachistootaa parsantii dhibbaan tilmaamuuf nama rakkisa.",
     "Unfortunately, studying traffic flow is difficult because driver behavior cannot be predicted with one-hundred percent certainty."
    ],
    [
     "Taphoota irraa waan dhorkamaniif dhukkubbii isaa to’achuuf qoricha barbaachisu fudhachuu hin dandeenye.",
     "He has been unable to take the drugs needed to overcome his pain as they are banned from the Games."
    ],
    [
     "Sababni guddaan taatee kanaa bu’aa abjuu ifa galaa kan dheerina yeroo biyyoota REM gidduu jiruu babal’isuuti.",
     "The main reason for this phenomenon is the result of the lucid dreams expanding the length of time between REM states."
    ]
   ],
   "drills": [
    [
     "Say in Oromo: due to a gas leak",
     [
      "sababa yaa’uu gaasiitiin"
     ]
    ],
    [
     "Say in Oromo: the main reason",
     [
      "Sababni guddaan"
     ]
    ],
    [
     "Say in Oromo: as a result of this",
     [
      "Kanarraa kan ka’e"
     ]
    ],
    [
     "Say in Oromo: because they are banned",
     [
      "waan dhorkamaniif"
     ]
    ],
    [
     "Say in Oromo: because it has",
     [
      "waan qabuuf"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Maaltu ta’e?",
   "lines": [
    [
     "A",
     "Maaltu ta’e?",
     "What happened?"
    ],
    [
     "B",
     "Akka gabaasaaleen himanitti, manneen appaartaamaa Daandii Maakbeet sababa yaa’uu gaasiitiin dhoye.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "A",
     "Namni tokko illee mana keessa hin turre?",
     "Was no one inside the house?"
    ],
    [
     "B",
     "Namni tokko illee mana waliin jireenyaa keessa hin turre.",
     "No one was inside the apartment."
    ],
    [
     "A",
     "Gaarii dha. Poolisiin maal jedhe?",
     "Good. What did the police say?"
    ],
    [
     "B",
     "Gaaffiin dhiyaateera akka qoratamuuf.",
     "An inquiry was established to investigate."
    ],
    [
     "A",
     "Galatoomi!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What caused the explosion, according to reports?",
     "a": [
      "a gas leak",
      "gas leak"
     ]
    },
    {
     "q": "Was anyone inside the apartment?",
     "a": [
      "no",
      "no one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short explanatory paragraph about why things happen: give at least three causes and their effects, linking them with the cause markers from this unit.",
   "sub": "A good answer uses waan … -uuf, sababa … -tiin and sababnisaas or Kanarraa kan ka’e, and keeps each cause next to its effect.",
   "use": [
    "sababa",
    "waan"
   ],
   "model": [
    "Lilmoon sibilaa ulfaatina salphaa waan qabuuf bishaan gubbaa bololi’a. Qurxummin yeroo baay’ee sababa kuusaa summii bishaan keessaatiin du’u. Akka carraa ta’ee, akkaataa sochii tiraafikaa qo’achuun rakkisaadha, sababnisaas amalli konkolaachistootaa parsantii dhibbaan tilmaamuuf nama rakkisa. Akka gabaasaaleen himanitti, manneen appaartaamaa Daandii Maakbeet sababa yaa’uu gaasiitiin dhoye.",
    "The model uses three different cause markers: waan … -uuf, sababa … -tiin and sababnisaas."
   ]
  }
 }
]);
