import { advBlock } from './_adv.js';

// siSwati B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SS = advBlock('ss', 29, [
 {
  "level": "A2",
  "title": "Lidolobha lelikhulu: describing places",
  "goal": "Describe a place as big or small, hot or cold, and say what it lacked, with describing words that agree with their nouns.",
  "can": [
   "I can make -khulu and -ncane agree with a noun: emahlatsi lamakhulu, likamelo lelincane.",
   "I can describe a place with lebandza and leshisako.",
   "I can say that something was missing with bekute."
  ],
  "words": [
   [
    "lelikhulu",
    "big (with li- nouns)",
    "adj"
   ],
   [
    "lamakhulu",
    "big (with ema- nouns)",
    "adj"
   ],
   [
    "lelincane",
    "small (with li- nouns)",
    "adj"
   ],
   [
    "lesincane",
    "small (with si- nouns)",
    "adj"
   ],
   [
    "lebandza",
    "cold (that is cold)",
    "adj"
   ],
   [
    "leshisako",
    "hot (that is hot)",
    "adj"
   ],
   [
    "emahlatsi",
    "forests",
    "n"
   ],
   [
    "sihlahla",
    "tree",
    "n"
   ],
   [
    "tinkhuni",
    "firewood, wood",
    "n"
   ],
   [
    "ebaleni",
    "in the yard, in the open air",
    "adv"
   ],
   [
    "bekute",
    "there was not, there were no",
    "phrase"
   ],
   [
    "kangako",
    "so much, to that extent",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Describing places: agreeing -khulu and -ncane",
   "summary": "A describing word takes a prefix that matches its noun: **emahlatsi lamakhulu** means 'big forests'.",
   "body": [
    "In the examples of this unit the describing word follows the noun, and it begins with a prefix that echoes the noun's class. Compare **emahlatsi lamakhulu** (big forests) in 'Bekute emahlatsi lamakhulu endzaweni yaseKhenani' with **lidolobha lelikhulu** (the big town, the capital) in 'Lidolobha lelikhulu laseMoldova yiChisinau'. The stem **-khulu** (big) stays the same; ema- nouns take **lama-** and li- nouns take **leli-**.",
    "The stem **-ncane** (small) works the same way. In 'Ingcamuza ligama lesitsatselwa kwelesiLathini lelitsi cella lelisho likamelo lelincane' the li- noun likamelo gives **likamelo lelincane** (a small room). In 'Letitjalo betibukeka njengesihlahla lesincane selusundvu' the si- noun sihlahla gives **sihlahla lesincane** (a small tree).",
    "Verbs can describe places too, again with a le- prefix: **indzawo lebandza kakhulu** (a very cold place) in 'I-Antarctica yindzawo lebandza kakhulu Emhlabeni', and **endzaweni leshisako** (in a hot area) in the reading text about the Hebrews.",
    "To say that a place lacked something, use **bekute** (there were no) before the noun: 'Bekute emahlatsi lamakhulu endzaweni yaseKhenani, ngako tinkhuni betibita kakhulu.' (There were no large forests in Canaan, so wood was very expensive.)"
   ],
   "ex": [
    [
     "I-Antarctica yindzawo lebandza kakhulu Emhlabeni futsi itungeletwe yi-South Pole.",
     "Antarctica is the coldest place on Earth, and surrounds the South Pole."
    ],
    [
     "Bekute emahlatsi lamakhulu endzaweni yaseKhenani, ngako tinkhuni betibita kakhulu.",
     "There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "Lidolobha lelikhulu laseMoldova yiChisinau. Lulwimi lwalesigodzi isiRoma, kodvwa lulwimi lwaseRussia lusetjentiswa kakhulu.",
     "The capital of Moldova is Chisinau. The local language is Romanian, but Russian is widely used."
    ],
    [
     "Ingcamuza ligama lesitsatselwa kwelesiLathini lelitsi cella lelisho likamelo lelincane.",
     "Cell comes from the Latin word cella which means small room."
    ],
    [
     "Letitjalo betibukeka njengesihlahla lesincane selusundvu tinemchele locijile, nemacembe lahlabako.",
     "These plants look like a small palm tree with a crown of sharp, spiky leaves."
    ]
   ],
   "drills": [
    [
     "Say in siSwati: a small room",
     [
      "likamelo lelincane"
     ]
    ],
    [
     "Say in siSwati: big forests",
     [
      "emahlatsi lamakhulu"
     ]
    ],
    [
     "Say in siSwati: the big town (the capital)",
     [
      "lidolobha lelikhulu"
     ]
    ],
    [
     "Say in siSwati: a small tree",
     [
      "sihlahla lesincane"
     ]
    ],
    [
     "Say in siSwati: a cold place",
     [
      "indzawo lebandza"
     ]
    ],
    [
     "Say in siSwati: in a hot area",
     [
      "endzaweni leshisako"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A geography quiz",
   "lines": [
    [
     "A",
     "Lidolobha lelikhulu laseMoldova yiChisinau. Lulwimi lwalesigodzi isiRoma, kodvwa lulwimi lwaseRussia lusetjentiswa kakhulu.",
     "The capital of Moldova is Chisinau. The local language is Romanian, but Russian is widely used."
    ],
    [
     "B",
     "Inkholo levamile eMoldova ngemaKhristu ebu-Orthodox.",
     "The major religion in Moldova is Orthodox Christian."
    ],
    [
     "A",
     "Nyalo yiJapane. IJapane beyilive lelisichingi, njengeBrithani nje.",
     "Now for Japan. Japan was an island country, just like Britain."
    ],
    [
     "B",
     "Bese?",
     "And then?"
    ],
    [
     "A",
     "I-Antarctica yindzawo lebandza kakhulu Emhlabeni futsi itungeletwe yi-South Pole.",
     "Antarctica is the coldest place on Earth, and surrounds the South Pole."
    ],
    [
     "B",
     "Ngiyabonga.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What is the capital of Moldova?",
     "a": [
      "Chisinau",
      "Chişinău"
     ]
    },
    {
     "q": "What kind of country was Japan, like Britain?",
     "a": [
      "an island country",
      "island country"
     ]
    },
    {
     "q": "Which is the coldest place on Earth?",
     "a": [
      "Antarctica"
     ]
    }
   ]
  },
  "text": {
   "title": "Homes of the Hebrews",
   "kind": "Article",
   "paras": [
    [
     "Endzaweni leshisako yaseMphumalanga Lesekhatsi, indlu bekungasiyo intfo lebaluleke kangako. Kaningi imphilo yemndeni wemaHebheru yentaka ebaleni.",
     "In the warm climate of the Middle East, the house was not so important. Most of the life of the Hebrew family happened in the open air."
    ],
    [
     "Bafati bebapheka ebaleni; titolo betivuliwe tibuke esitaladini. Ematje bekasetjentiselwa kwakha tindlu.",
     "Women did the cooking in the yard; stores were just open counters looking into the street. Stone was used for building houses."
    ],
    [
     "Bekute emahlatsi lamakhulu endzaweni yaseKhenani, ngako tinkhuni betibita kakhulu.",
     "There were no large forests in the land of Canaan, so wood was extremely expensive."
    ]
   ],
   "qs": [
    {
     "q": "Where did most of the family's life happen?",
     "a": [
      "in the open air",
      "outdoors",
      "in the yard"
     ]
    },
    {
     "q": "What was used to build houses?",
     "a": [
      "stone",
      "stones"
     ]
    },
    {
     "q": "Why was wood expensive?",
     "a": [
      "there were no large forests",
      "no big forests in Canaan"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a place you have read about or know well. Say whether it is hot or cold, name something big or small there, and say what the place has or lacks.",
   "sub": "A good answer names the place, uses at least two describing words with the right prefix (lebandza, lelincane, lamakhulu) and adds one fact about the people who live there.",
   "use": [
    "lebandza",
    "lelincane"
   ],
   "model": [
    "I-Antarctica yindzawo lebandza kakhulu Emhlabeni futsi itungeletwe yi-South Pole. I-Antarctica yindzawo lembonywe lichwa lelingu-2-3 km. Tisebenti letitinkhulungwane tihlala lapha ehlobo kumabhesi langemadazini lamane ikakhulu kuletindlu kuletindzawo leti; linani lelincane labo liyahlala nangesikhatsi sasebusika. Kuvasha kwetivakashi takulamanye emave kuyadula, kudzinga kutsi ube nemandla ngokwemtimba, kungenteka kuphela ehlobo kusuka kuLweti kuya kuNdlovana, futsi kakhulu kugcila ePeninsula, Tichingi naseRoss Sea.",
    "Describes one place in order: what it is like, who lives there (linani lelincane, a small number) and when visitors can come."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Sowudlale, kuze kube ngunyalo: experiences and results",
  "goal": "Say what has ever happened, what someone has already done and what the result is so far.",
  "can": [
   "I can say 'ever' with -ke: lesake saba khona, leke yabakhona.",
   "I can say 'already' with so-: soyakwati, sowudlale.",
   "I can report a result so far with kuze kube ngunyalo."
  ],
  "words": [
   [
    "lesake",
    "that has ever (with si- nouns)",
    "particle"
   ],
   [
    "leke",
    "that has ever (with li- nouns)",
    "particle"
   ],
   [
    "kuze kube ngunyalo",
    "so far, until now",
    "phrase"
   ],
   [
    "sowudlale",
    "he had already played",
    "v"
   ],
   [
    "soyakwati",
    "you already know (how to)",
    "v"
   ],
   [
    "besiye",
    "it had gone, had been to",
    "v"
   ],
   [
    "basisindzisiwe",
    "they have been rescued",
    "v"
   ],
   [
    "bafile",
    "they have died",
    "v"
   ],
   [
    "eminyakeni",
    "in the years",
    "n"
   ],
   [
    "leyengcile",
    "past, gone by",
    "adj"
   ],
   [
    "tinkhulungwane",
    "thousands",
    "n"
   ],
   [
    "usikisele",
    "he suggested",
    "v"
   ]
  ],
  "grammar": {
   "title": "Experiences and results so far",
   "summary": "The form **-ke** marks something that has ever happened: **siphepho lesinemandla lesake saba khona** means 'the strongest storm ever recorded'.",
   "body": [
    "To say that something has **ever** happened, siSwati puts **-ke** before the verb. 'Fred siphepho lesinemandla lesake saba khona eningizimu nasemphumalanga ye-Atlantic' means Fred is the strongest storm that has ever existed so far south and east in the Atlantic. With a li- noun the form is **leke**: 'ngulembi kakhulu leke yabakhona kubavali balo eminyakeni lengu-15 leyengcile' (the worst it has been in the past 15 years).",
    "To say that something has **already** happened, the verb starts with **so-**: 'Vidal sowudlale imidlalo lengu-49 kulelicembu' (Vidal had already played 49 games for the club) and 'soyakwati kushayela imoto yakho' (you already know how to drive your car).",
    "To give a running total, add **kuze kube ngunyalo** (so far, until now): 'Labanyenti kulaba bebatfunjiwe basisindzisiwe lokungenani labasitfupha bafile kuze kube ngunyalo.' The perfect forms **basisindzisiwe** (they have been rescued) and **bafile** (they have died) give the results.",
    "To say where someone had been, use **be-** with the verb of going: 'Lesigulane besiye e-Nigeria' (The patient had been to Nigeria)."
   ],
   "ex": [
    [
     "Fred siphepho lesinemandla lesake saba khona eningizimu nasemphumalanga ye-Atlantic kusukela ngesikhatsi lokwentiwa ngaso emasethelayithi, futsi sisiphepho sesitsatfu lesikhulu lesike sabikwa emphumalanga lesingu-35°W.",
     "Fred is the strongest tropical cyclone ever recorded so far south and east in the Atlantic since the advent of satellite imagery, and only the third major hurricane on record east of 35°W."
    ],
    [
     "Kusukela ahamba waya enhloko dolobha lebitwa ngekutsi yiCatalan, Vidal sowudlale imidlalo lengu-49 kulelicembu.",
     "Since moving to the Catalan capital, Vidal had played 49 games for the club."
    ],
    [
     "Labanyenti kulaba bebatfunjiwe basisindzisiwe lokungenani labasitfupha bafile kuze kube ngunyalo.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "Lesigulane besiye e-Nigeria, lapho kutfolakele khona bantfu labahlaselwe ligciwane le-Ebola.",
     "The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ],
    [
     "Ngalokungefani netimoto letinkhulu, ngalokungangabateki soyakwati kushayela imoto yakho futsi uyatati tinkinga tayo.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "Bantfu bebenta futsi basebentisa tibuko kubukela tintfo madvute tinkhulungwane tetinkhulungwane teminyaka.",
     "Humans have been making and using lenses for magnification for thousands and thousands of years."
    ]
   ],
   "drills": [
    [
     "Say in siSwati: so far, until now",
     [
      "kuze kube ngunyalo"
     ]
    ],
    [
     "Say in siSwati: you already know how to drive",
     [
      "soyakwati kushayela"
     ]
    ],
    [
     "Say in siSwati: Vidal had already played 49 games",
     [
      "Vidal sowudlale imidlalo lengu-49"
     ]
    ],
    [
     "Say in siSwati: the patient had been to Nigeria",
     [
      "Lesigulane besiye e-Nigeria"
     ]
    ],
    [
     "Say in siSwati: a storm that has ever existed",
     [
      "siphepho lesake saba khona"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Stuck in the ice",
   "lines": [
    [
     "A",
     "Kwentekani elichweni?",
     "What is happening on the ice?"
    ],
    [
     "B",
     "Bukhulu kanye nebududla balelichwa lelihlanganisiwe, ngekuya kwaPittman, ngulembi kakhulu leke yabakhona kubavali balo eminyakeni lengu-15 leyengcile.",
     "The amount and thickness of the pack ice, according to Pittman, is the worst it has been for sealers in the past 15 years."
    ],
    [
     "A",
     "Utsini Pittman?",
     "What does Pittman say?"
    ],
    [
     "B",
     "Pittman usikisele kutsi timo angeke titfutfuke kute kube emkhatsini weliviki lelitako.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "A",
     "Nesimo selitulu?",
     "And the weather?"
    ],
    [
     "B",
     "Ngalokwengetiwe ekuphihlitekeni kwelichwa, simo selitulu lesibi kakhulu sibambetele imitamo yekusindzisa.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ]
   ],
   "qs": [
    {
     "q": "According to Pittman, how bad is the ice?",
     "a": [
      "the worst in 15 years",
      "the worst it has been in the past 15 years"
     ]
    },
    {
     "q": "When will conditions improve?",
     "a": [
      "not until sometime next week",
      "next week"
     ]
    },
    {
     "q": "What is hampering rescue efforts besides the ice?",
     "a": [
      "extreme weather",
      "bad weather"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Utsi, watsi, washo: reporting what people said",
  "goal": "Report what a person, an office or the police said, with -tsi, -tse, -sho and kutsi.",
  "can": [
   "I can report speech with utsi, watsi, atsi and litse.",
   "I can report a claim with ubike kutsi and kwabikwa kutsi.",
   "I can put the speaker after a quotation with washo or kusho."
  ],
  "words": [
   [
    "watsi",
    "he/she said",
    "v"
   ],
   [
    "atsi",
    "they said (with ema- nouns such as emaphoyisa)",
    "v"
   ],
   [
    "utse",
    "he/she said",
    "v"
   ],
   [
    "litse",
    "it said (with li- nouns such as lihhovisi)",
    "v"
   ],
   [
    "washo",
    "he/she said so",
    "v"
   ],
   [
    "ubike",
    "he/she reported",
    "v"
   ],
   [
    "kwabikwa",
    "it was reported",
    "v"
   ],
   [
    "kutsi",
    "that",
    "conj"
   ],
   [
    "lihhovisi",
    "office",
    "n"
   ],
   [
    "lombusi",
    "the governor",
    "n"
   ],
   [
    "wachubeka",
    "he went on (to)",
    "v"
   ],
   [
    "insimbi",
    "bell",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech with -tsi, -tse and -sho",
   "summary": "The verb **-tsi** (say) introduces reported words: **Emaphoyisa atsi asola kutsi...** means 'The police said they suspect...'.",
   "body": [
    "The verb stem **-tsi** means 'say' and takes the speaker's subject prefix: **utsi** (he/she says), **watsi** (he/she said), **atsi** with emaphoyisa (the police said), **yatsi** with indvodza (the man said). Example: 'Tinkhulungwane teminyaka letindlulile, indvodza lebebitwa ngekutsi ngu-Aristarchus yatsi iSolar System ihamba emaceleni kweLilanga.'",
    "News reports also use **-tse** for 'said'. The prefix still agrees with the speaker, so an office (lihhovisi, a li- noun) gives **litse**: 'Lihhovisi letingoti letiphutfumako iNyakatfo Marianas litse kute umonakalo lobikiwe kulesive.' A person gives **utse**: 'Danielle Lantagne, solwati wase-UN wetifo, utse lokubhedvuka kwentiwe bantfu labagcina kutfula.'",
    "Other reporting verbs link the reported clause with **kutsi** (that): 'Xinhua ubike kutsi baphenyi bahulumende batfole emabhokisi lamnyama lamabili' (Xinhua reported that...). When nobody is named, the passive **kwabikwa kutsi** means 'it was reported that'.",
    "To name the speaker after a quotation, use **washo** (he/she said so) or **kusho** followed by the speaker: '\"Sonkhe besetfukile\" lomake washo.' and 'Arias utfolwe kutsi unalo kancane leligciwane, kusho longuMphathiswa waMengameli Rodrigo Arias.'"
   ],
   "ex": [
    [
     "Tinkhulungwane teminyaka letindlulile, indvodza lebebitwa ngekutsi ngu-Aristarchus yatsi iSolar System ihamba emaceleni kweLilanga.",
     "Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun."
    ],
    [
     "Lihhovisi letingoti letiphutfumako iNyakatfo Marianas litse kute umonakalo lobikiwe kulesive.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "Danielle Lantagne, solwati wase-UN wetifo, utse lokubhedvuka kwentiwe bantfu labagcina kutfula.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "Xinhua ubike kutsi baphenyi bahulumende batfole 'emabhokisi lamnyama' lamabili ngaLesitsatfu.",
     "Xinhua reported that government investigators recovered two 'black box' flight recorders on Wednesday."
    ],
    [
     "\"Sonkhe besetfukile\" lomake washo.",
     "\"We were all simply in shock,\" the mother stated."
    ],
    [
     "Arias utfolwe kutsi unalo kancane leligciwane, kusho longuMphathiswa waMengameli Rodrigo Arias.",
     "Arias tested positive for a mild case of the virus, Presidential Minister Rodrigo Arias said."
    ]
   ],
   "drills": [
    [
     "Say in siSwati: the police said (the -tsi form for emaphoyisa)",
     [
      "emaphoyisa atsi"
     ]
    ],
    [
     "Say in siSwati: the mother said so",
     [
      "lomake washo"
     ]
    ],
    [
     "Say in siSwati: he reported that",
     [
      "ubike kutsi"
     ]
    ],
    [
     "Say in siSwati: it was reported that",
     [
      "kwabikwa kutsi"
     ]
    ],
    [
     "Say in siSwati: he went on to say",
     [
      "wachubeka watsi"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "News from Gaziantep",
   "lines": [
    [
     "A",
     "Kwentekeni eGaziantep?",
     "What happened in Gaziantep?"
    ],
    [
     "B",
     "Ibhomu yemoto lebeyentelwe kuchumisa indlunkhulu yemaphoyisa eGaziantep eTurkey itolo ekuseni, ibulele emaphoyisa lamabili yalimata bantfu labangetulu kwemashumi lamabili.",
     "A car bomb detonated at police headquarters in Gaziantep, Turkey yesterday morning killed two police officers and injured more than twenty other people."
    ],
    [
     "A",
     "Lihhovisi lalombusi litsini?",
     "What does the governor's office say?"
    ],
    [
     "B",
     "Lihhovisi lalombusi litse labalishumi nemfica balabalimele bekumaphoyisa.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "A",
     "Nemaphoyisa?",
     "And the police?"
    ],
    [
     "B",
     "Emaphoyisa atsi asola kutsi libutfo leDaesh (ISIL) leli lelihlasele.",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ]
   ],
   "qs": [
    {
     "q": "How many police officers did the bomb kill?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "According to the governor's office, how many of the injured were police officers?",
     "a": [
      "nineteen",
      "19"
     ]
    },
    {
     "q": "Whom do the police suspect?",
     "a": [
      "a Daesh (ISIL) militant",
      "Daesh",
      "ISIL"
     ]
    }
   ]
  },
  "text": {
   "title": "How Ring began",
   "kind": "Article",
   "paras": [
    [
     "Esikhatsini lesendlulile, CEO weRing's, Jamie Siminoff, watsi lenkapane yacala ngesikhatsi insimbi lesemnyango wakhe bewungavakali kahle umsindvo wayo esitolo sakhe nawusegaraji. Utsi wakhe ibheli ye-WiFi yasemnyango.",
     "Previously, Ring's CEO, Jamie Siminoff, remarked the company started when his doorbell wasn't audible from his shop in his garage. He built a WiFi door bell, he said."
    ],
    [
     "Siminoff utsi kutsengiswa kukhuphukile ngemuva kwekuvela kwakhe nga-2013 eluhlelweni lolutsi Shark Tank lapho loluhlelo belukhuluma ngekwehla lobekubonake ekusekeleni.",
     "Siminoff said sales boosted after his 2013 appearance in a Shark Tank episode where the show panel declined funding the startup."
    ],
    [
     "Ngasekupheleni kwa-2017, Siminoff savela esikhangisweni lesikumabonakudze esiteshini i-QVC. IRing iphindze yalilungisa licala nenkapane yabogadzi, i-ADT Corparation.",
     "In late 2017, Siminoff appeared on shopping television channel QVC. Ring also settled a lawsuit with competing security company, the ADT Corporation."
    ]
   ],
   "qs": [
    {
     "q": "Why did the company start, according to Siminoff?",
     "a": [
      "his doorbell could not be heard from his shop in the garage",
      "his doorbell wasn't audible"
     ]
    },
    {
     "q": "What did he build?",
     "a": [
      "a WiFi door bell",
      "a WiFi doorbell"
     ]
    },
    {
     "q": "Which company did Ring settle a lawsuit with?",
     "a": [
      "ADT",
      "the ADT Corporation"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Wacale, wabese, kucedzela: telling events in order",
  "goal": "Narrate a sequence of past events: what happened first, what followed and how it ended.",
  "can": [
   "I can mark a first and a next event with wacale and wabese.",
   "I can say what an event began with (ucale nga-) and what followed (yalandzelwa).",
   "I can close a sequence with kucedzela or bagcine, and use ngembi kwe- for 'before'."
  ],
  "words": [
   [
    "ucale",
    "it began",
    "v"
   ],
   [
    "wacale",
    "he first (did)",
    "v"
   ],
   [
    "wabese",
    "he then (did)",
    "v"
   ],
   [
    "yalandzelwa",
    "it was followed",
    "v"
   ],
   [
    "kucedzela",
    "to finish, finally",
    "adv"
   ],
   [
    "bagcine",
    "they finally (did)",
    "v"
   ],
   [
    "ngembi",
    "before",
    "adv"
   ],
   [
    "utfutselwa",
    "he is moved, transferred",
    "v"
   ],
   [
    "lomcimbi",
    "this ceremony, this event",
    "n"
   ],
   [
    "ngembukiso",
    "with a show",
    "n"
   ],
   [
    "esiteji",
    "onto the stage",
    "n"
   ],
   [
    "yangena",
    "it entered",
    "v"
   ]
  ],
  "grammar": {
   "title": "Narrating events in sequence",
   "summary": "Mark the first and next events with **wacale** and **wabese**: **Wacale wafakwa esibhedlela** means 'He was first taken to hospital'.",
   "body": [
    "To present the first of several events, the auxiliary **-cale** comes before the main verb: **Wacale wafakwa esibhedlela** (He was first taken to hospital). The next step uses **-bese**: **Wabese utfutselwa esibhedlela** (He was then moved to another hospital). Both sentences come from one news report about a car crash.",
    "To say what an event began with, use **ucale nga-**: 'Lomcimbi ucale ngembukiso lokhetsekile...' (The celebrations started with a special show). The next item can follow with the passive **yalandzelwa yi-** (it was followed by), as in 'Yalandzelwa yi-Instanbul State Symphony Orchestra'.",
    "To close the sequence, use **kucedzela** (to finish): 'Kucedzela, licembu lekudansa iFire of Anatolia lenta lombukiso i\"Troy\".' **bagcine** (they finally) reports how an effort ended: 'Labacisha umlilo bagcine bakhonile kuwucisha nga-11:35 pm.'",
    "For 'before', use **ngembi kwe-** with a verb noun: 'Ngembi kwekusebentela iSimpsons, Simon bekasebente emicimbini lembalwa...' (Before The Simpsons Simon had worked on several shows)."
   ],
   "ex": [
    [
     "Wacale wafakwa esibhedlela iJames Paget lesiseGreat Yarmouth.",
     "He was initially hospitalised in the James Paget Hospital in Great Yarmouth."
    ],
    [
     "Wabese utfutselwa esibhedlela i-Addenbrooke lesiseCambridge.",
     "He was subsequently relocated to Addenbrooke's Hospital in Cambridge."
    ],
    [
     "Lomcimbi ucale ngembukiso lokhetsekile welicembu lelatiwako emhlabeni iCirque du Soleil.",
     "The celebrations started with a special show by the world-renowned group Cirque du Soleil."
    ],
    [
     "Kucedzela, licembu lekudansa iFire of Anatolia lenta lombukiso i\"Troy\".",
     "To finish, Turkish dance group Fire of Anatolia performed the show \"Troy\"."
    ],
    [
     "Labacisha umlilo bagcine bakhonile kuwucisha nga-11:35 pm.",
     "Fire rescue crews eventually doused the fire by 11:35 pm."
    ],
    [
     "Ngembi kwekusebentela iSimpsons, Simon bekasebente emicimbini lembalwa etikhudleni letihlukahlukene.",
     "Before The Simpsons Simon had worked on several shows in various positions."
    ]
   ],
   "drills": [
    [
     "Say in siSwati: he was first taken to hospital",
     [
      "wacale wafakwa esibhedlela"
     ]
    ],
    [
     "Say in siSwati: he was then moved to hospital",
     [
      "wabese utfutselwa esibhedlela"
     ]
    ],
    [
     "Say in siSwati: it was followed (by)",
     [
      "yalandzelwa"
     ]
    ],
    [
     "Say in siSwati: to finish (closing a list of events)",
     [
      "kucedzela"
     ]
    ],
    [
     "Say in siSwati: before working for The Simpsons",
     [
      "ngembi kwekusebentela iSimpsons"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The opening ceremony",
   "lines": [
    [
     "A",
     "Lomcimbi ucale njani?",
     "How did the ceremony start?"
    ],
    [
     "B",
     "Lomcimbi ucale ngembukiso lokhetsekile welicembu lelatiwako emhlabeni iCirque du Soleil.",
     "The celebrations started with a special show by the world-renowned group Cirque du Soleil."
    ],
    [
     "A",
     "Bese?",
     "And then?"
    ],
    [
     "B",
     "Yalandzelwa yi-Instanbul State Symphony Orchestra, ibhendi yeJanissary, nebaculi beFatih Erkor neMüslüm Gürses.",
     "It was followed by the Istanbul State Symphony Orchestra, a Janissary band, and the singers Fatih Erkoç and Müslüm Gürses."
    ],
    [
     "A",
     "Ngemuva kwaloko?",
     "After that?"
    ],
    [
     "B",
     "IWhirling Dervishes yangena esiteji.",
     "Then Whirling Dervishes took to the stage."
    ],
    [
     "A",
     "Kucedzela?",
     "And to finish?"
    ],
    [
     "B",
     "Kucedzela, licembu lekudansa iFire of Anatolia lenta lombukiso i\"Troy\".",
     "To finish, Turkish dance group Fire of Anatolia performed the show \"Troy\"."
    ]
   ],
   "qs": [
    {
     "q": "What did the celebrations start with?",
     "a": [
      "a special show by Cirque du Soleil",
      "Cirque du Soleil"
     ]
    },
    {
     "q": "Who took to the stage after the orchestra?",
     "a": [
      "the Whirling Dervishes",
      "Whirling Dervishes"
     ]
    },
    {
     "q": "What was the last show?",
     "a": [
      "Troy",
      "Troy by Fire of Anatolia"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news report of an accident or an event in the order it happened: what happened first, what came next, and how it ended.",
   "sub": "A good answer sets the scene, then marks the steps with wacale and wabese (or ucale, yalandzelwa, kucedzela) so the reader can follow the order.",
   "use": [
    "wacale",
    "wabese",
    "utfutselwa"
   ],
   "model": [
    "Ngisho noma bekunebantfu labatsatfu kulendlu ngesikhatsi ishayiswa ngulemoto, kute kubo lolimele. Kodvwa, lomshayela walimala kakhulu lapha enhloko. Umgwaco lapho kwenteke khona lengoti bowuvaliwe sikhashana njengoba belusito lobuphutfumako bebasatama kukhipha umshayeli wale-Audi TT lebovu. Wacale wafakwa esibhedlela iJames Paget lesiseGreat Yarmouth. Wabese utfutselwa esibhedlela i-Addenbrooke lesiseCambridge.",
    "Sets the scene, gives the injury, then orders the two hospital stays with wacale and wabese."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ngalokuvamile, imvamisa: habits and frequency",
  "goal": "Say how often things happen and at what time of day, using frequency adverbs and -vame.",
  "can": [
   "I can say 'usually' with ngalokuvamile and imvamisa.",
   "I can say 'sometimes' with ngaletinye tikhatsi.",
   "I can say what usually happens with kuvame ku- and name times of day: ekuseni, emini, ntsambama, ebusuku."
  ],
  "words": [
   [
    "ngalokuvamile",
    "usually, often",
    "adv"
   ],
   [
    "imvamisa",
    "usually, as a rule",
    "adv"
   ],
   [
    "ngaletinye tikhatsi",
    "sometimes, at other times",
    "phrase"
   ],
   [
    "esikhatsini lesinyenti",
    "most of the time, often",
    "phrase"
   ],
   [
    "kuvame",
    "it usually (happens)",
    "v"
   ],
   [
    "emini",
    "by day, in the daytime",
    "adv"
   ],
   [
    "ntsambama",
    "in the afternoon",
    "adv"
   ],
   [
    "nasebusuku",
    "and at night",
    "adv"
   ],
   [
    "likhofi",
    "coffee",
    "n"
   ],
   [
    "litiya",
    "tea",
    "n"
   ],
   [
    "nemakhonsathi",
    "and concerts, concerts (with 'have')",
    "n"
   ],
   [
    "tekudlela",
    "for eating (places to eat)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Habits and frequency",
   "summary": "Put **ngalokuvamile** (usually) at the start of a statement about habits: **Ngalokuvamile inhlanti iyafa...** means 'Fish often die...'.",
   "body": [
    "**Ngalokuvamile** (usually, often) normally opens the sentence and the verb stays in the present: 'Ngalokuvamile inhlanti iyafa ngenca yelizinga leliphakeme lebutsi lobusemantini.' (Fish often die because of the high concentrations of the toxin.)",
    "**Imvamisa** (usually) can stand after the subject: 'Emalunga elicembu labonakalako imvamisa asebenta njengendlela yekuchumana...' **Esikhatsini lesinyenti** (most of the time) works like an adverb phrase: 'Esikhatsini lesinyenti lokosa usebentisa ematje kwentiwa nawosela bantfu ngendlela lesidzala.'",
    "For 'sometimes', say **ngaletinye tikhatsi** (literally 'at other times'): 'tichingi ngaletinye tikhatsi kucatjangwa kutsi \"tase-Hawaii\"' (the islands are sometimes thought of as Hawaii down under).",
    "The verb **-vame** followed by an infinitive says what usually happens: **kuvame kuba nemakhonsathi** (there are often concerts) in 'ntsambama nasebusuku kuvame kuba nemakhonsathi amahhala'. Times of day are adverbs: **ekuseni** (in the morning), **emini** (by day), **ntsambama** (in the afternoon), **ebusuku** (at night), as in 'Ekhaya kakho akunatfwe likhofi lelimnandzi ekuseni bese kunatfwa litiya ebusuku.'"
   ],
   "ex": [
    [
     "Ngalokuvamile inhlanti iyafa ngenca yelizinga leliphakeme lebutsi lobusemantini.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Emalunga elicembu labonakalako imvamisa asebenta njengendlela yekuchumana yalelicembu lelingokocobo lanyalo.",
     "Virtual team members often function as the point of contact for their immediate physical group."
    ],
    [
     "Njengoba tihambisana ngetikhatsi neHawaii, tichingi ngaletinye tikhatsi kucatjangwa kutsi \"tase-Hawaii\".",
     "With the same time zone as Hawaii, the islands are sometimes thought of as \"Hawaii down under\"."
    ],
    [
     "Esikhatsini lesinyenti lokosa usebentisa ematje kwentiwa nawosela bantfu ngendlela lesidzala.",
     "The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "Ekhaya kakho akunatfwe likhofi lelimnandzi ekuseni bese kunatfwa litiya ebusuku.",
     "Fill your home with a rich coffee in the morning and some relaxing chamomile tea at night."
    ]
   ],
   "drills": [
    [
     "Say in siSwati: usually, fish die",
     [
      "ngalokuvamile inhlanti iyafa"
     ]
    ],
    [
     "Say in siSwati: sometimes (literally 'at other times')",
     [
      "ngaletinye tikhatsi"
     ]
    ],
    [
     "Say in siSwati: by day and at night",
     [
      "emini nasebusuku"
     ]
    ],
    [
     "Say in siSwati: coffee in the morning",
     [
      "likhofi ekuseni"
     ]
    ],
    [
     "Say in siSwati: there are usually concerts",
     [
      "kuvame kuba nemakhonsathi"
     ]
    ],
    [
     "Say in siSwati: most of the time",
     [
      "esikhatsini lesinyenti"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What goes on in the square",
   "lines": [
    [
     "A",
     "Kwentekani lapha ebusuku?",
     "What happens here at night?"
    ],
    [
     "B",
     "Nyalo kusebenta njengeplaza lesemkhatsini, futsi kunetintfo letinyenti letentekako, emini nasebusuku.",
     "It now functions as the central plaza, and always has a lot of things going on, day and night."
    ],
    [
     "A",
     "Kunetidzawo tekudlela?",
     "Are there places to eat?"
    ],
    [
     "B",
     "Kunetidzawo letinyenti tekudlela letiseceleni kwalengadze, futsi ntsambama nasebusuku kuvame kuba nemakhonsathi amahhala laba khona kuletindzawo.",
     "There are a number of restaurants surrounding the garden, and in the afternoons and evening free concerts are often given there."
    ],
    [
     "A",
     "Caphela: tindzawo tetjwala letincane lapha atisikahle kumuntfu losivakashi kutsi acitse sikhatsi khona.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "B",
     "Ngiyabonga.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "When are there things going on in the plaza?",
     "a": [
      "day and night",
      "by day and at night"
     ]
    },
    {
     "q": "When are there often free concerts?",
     "a": [
      "in the afternoons and evenings",
      "afternoon and night"
     ]
    },
    {
     "q": "What does A warn about?",
     "a": [
      "small bars",
      "small-town bars"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ngenca ye-, kubangela, kwaholela: cause and effect",
  "goal": "Explain causes and consequences across clauses and sentences with ngenca ye-, -bangela, loko lokwaholela, ngoba and ngako.",
  "can": [
   "I can give a cause with ngenca ye- and ngenca yekutsi.",
   "I can use -bangela (cause) and -bangelwa (be caused by) and the noun imbangela.",
   "I can link a consequence to a whole earlier sentence with loko lokwaholela ku-."
  ],
  "words": [
   [
    "ngenca",
    "because of (with ye-, ya-)",
    "prep"
   ],
   [
    "kubangela",
    "to cause",
    "v"
   ],
   [
    "kubangelwe",
    "it was caused (by)",
    "v"
   ],
   [
    "lokubangela",
    "what causes",
    "n"
   ],
   [
    "lokwaholela",
    "which led (to)",
    "v"
   ],
   [
    "imbangela",
    "cause",
    "n"
   ],
   [
    "imiphumela",
    "results, effects",
    "n"
   ],
   [
    "tingoti",
    "accidents, dangers",
    "n"
   ],
   [
    "leshelelako",
    "slippery",
    "adj"
   ],
   [
    "ebusika",
    "in winter",
    "adv"
   ],
   [
    "kuze",
    "so that, in order to",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "**ngenca ye-** gives a cause: **Kunemabhishi lamanyenti, ngenca yekuvalwa kwetikhumulo...** means 'There are many beaches, due to the closing of the harbours...'.",
   "body": [
    "**Ngenca ye-** (because of) is followed by a noun or a verb noun: 'Kunemabhishi lamanyenti, ngenca yekuvalwa kwetikhumulo temikhumbi letimbili e-Auckland.' With a full clause, use **ngenca yekutsi** (because): 'Ngenca yekutsi ngaphansi lolusingo lutjekile kancane, ... lesiphetfo sawo ... naso siyagobeka.'",
    "The verb **-bangela** means 'cause', and the passive **-bangelwa** means 'be caused by': 'Lokubhikisha lokuneludlame kubangelwe kwehluleka kubamba lukhetfo' (The violent protests were caused by the failure to hold elections). The noun is **imbangela** (cause): 'Kumenyetelwe kutsi imbangela yekufa bekungumdlavuza wesibindzi.'",
    "To make a whole previous clause the cause of what follows, use **loko lokwaholela ku-** (that which led to): 'IJalimane beyisitsa ngeMphi Yelive 2, loko lokwaholela ekubambisaneni kwe-USSR kanye ne-USA.'",
    "**Ngoba** puts the reason after the main statement: '...kudadisha kuhamba kwetimoto kulikhuni ngoba lokwentiwa bashayeli ngeke sekucombakaleke...' **Ngako** introduces the result instead: 'Bekute emahlatsi lamakhulu endzaweni yaseKhenani, ngako tinkhuni betibita kakhulu.'"
   ],
   "ex": [
    [
     "Kunemabhishi lamanyenti, ngenca yekuvalwa kwetikhumulo temikhumbi letimbili e-Auckland. Letinyenti letidvumile tindzawo tisetindzaweni letintsatfu.",
     "There are many beaches, due to Auckland's straddling of two harbours. The most popular ones are in three areas."
    ],
    [
     "Lokubhikisha lokuneludlame kubangelwe kwehluleka kubamba lukhetfo, lolunye lobekufanele lube khona nga-2011.",
     "The sometimes-violent protests were triggered by failure to hold elections, some due since 2011."
    ],
    [
     "Kumenyetelwe kutsi imbangela yekufa bekungumdlavuza wesibindzi.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "IJalimane beyisitsa ngeMphi Yelive 2, loko lokwaholela ekubambisaneni kwe-USSR kanye ne-USA. Ekupheleni kwemphi kwaba khona kungevani, futsi inchubo nemasiko kwenta kutsi lamave acabane.",
     "Germany was a common enemy in World War 2, leading to cooperation between the USSR and USA. With the end of the war the clashes of system, process and culture led to the countries falling out."
    ],
    [
     "Kodvwa-ke, kudadisha kuhamba kwetimoto kulikhuni ngoba lokwentiwa bashayeli ngeke sekucombakaleke ngekukholwa lokuphelele.",
     "Unfortunately, studying traffic flow is difficult because driver behavior cannot be predicted with one-hundred percent certainty."
    ],
    [
     "Emanti labovu aselwandle abangelwa kukhuphuka ngendlela lengaketayeleki kwe-Kerenia, intfo lengekwemvelo lebitwa ngekutsi yi-marine organism.",
     "Red tide is caused by a higher than normal concentration of Karenia brevis, a naturally-occurring single-celled marine organism."
    ]
   ],
   "drills": [
    [
     "Say in siSwati: the cause of death",
     [
      "imbangela yekufa"
     ]
    ],
    [
     "Give the passive form 'it was caused (by)' of kubangela, as in the sentence about the protests",
     [
      "kubangelwe"
     ]
    ],
    [
     "Say in siSwati: that which led to",
     [
      "loko lokwaholela"
     ]
    ],
    [
     "Say in siSwati: because of the closing",
     [
      "ngenca yekuvalwa"
     ]
    ],
    [
     "Say in siSwati: slippery roads",
     [
      "imigwaco leshelelako"
     ]
    ],
    [
     "Say in siSwati: what causes the most accidents",
     [
      "lokubangela tingoti kakhulu"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A winter journey",
   "lines": [
    [
     "A",
     "Ngifuna kuhamba ebusika.",
     "I want to travel in winter."
    ],
    [
     "B",
     "Nangabe uwela leNyakatfo Baltic ebusika, hlola indzawo yalendlwana, ngoba kuhamba elichweni kubangela umsindvo lomubi kakhulu kulabo labatsintseka kakhulu.",
     "If crossing the Northern Baltic in winter, check the cabin location, as going through ice causes quite horrible noise for those most affected."
    ],
    [
     "A",
     "Kwentekani nawushayela imoto?",
     "What happens when you drive a car?"
    ],
    [
     "B",
     "Lokwenta kutsi kungabonakali kahle kungahle kube kutsi liyakhitsika, noma liyahhusha liphephule lichwa noma- ke kugucuka kwemoya ube ngemanti ngalesinye sikhatsi kube lichwa lelisemafasitelweni emoto.",
     "Visibility may also be restricted by falling or blowing snow or by condensation or ice on vehicle windows."
    ],
    [
     "A",
     "Simo selitulu lesibi sihlanganisa tentakalo letifaka ekhatsi tiphepho letinkhulu, siphepho lesihambisana nelichwa, sangcotfo kanye nesivunguvungu selitfuli.",
     "Regional and seasonal severe weather phenomena include blizzards, snowstorms, ice storms, and dust storms."
    ],
    [
     "B",
     "Tivakashi tikhutsatwa kakhulu kutsi tinake bungoti besimo selitulu lesishubile lesitsintsa lendzawo yekuvakasha ngoba singaphatamisa emalungiselelo eluvakasho.",
     "Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans."
    ]
   ],
   "qs": [
    {
     "q": "Why should you check your cabin location when crossing the Baltic in winter?",
     "a": [
      "because going through ice causes a horrible noise",
      "the noise of the ice"
     ]
    },
    {
     "q": "What can restrict visibility when driving?",
     "a": [
      "falling or blowing snow, condensation or ice on the windows",
      "snow or ice on the windows"
     ]
    },
    {
     "q": "Why should travellers watch for severe weather?",
     "a": [
      "it may affect their travel plans",
      "it can disrupt travel plans"
     ]
    }
   ]
  },
  "text": {
   "title": "Cold weather",
   "kind": "Article",
   "paras": [
    [
     "Lokubangela tingoti kakhulu ebusika yimigwaco leshelelako, netindlela letiseceleni kwemgcwaco (tindlela talabahamba ngetinyawo) futsi kakhulu titebhisi. Ngalokufushanisiwe, udzinga ticatfulo letinesoli lefanele. Ticatfulo telihlobo tivamile kushelela elichweni nasesitfwatfweni, nemabhudzi asebusika anekuhluleka.",
     "The most common cause for accidents in winter is slippery roads, pavements (sidewalks) and especially steps. At a minimum, you need footwear with suitable soles. Summer shoes are usually very slippery on ice and snow, even some winter boots are deficient."
    ],
    [
     "Lephethini kufanele ibe ngu-5mm (1/5 inch) noma ngetulu, futsi lendvwangu itsambe ngalokwenele etindzaweni letibandzako. Lamanye emabhudze anetintfo lapha ngephansi letiwenta angasheleli nawuwagcokile, futsi leyontfo ihlala kahle eticatfulweni letinyenti nasemabhudzeni, etitsendzeni nakusoyili yesicatfulo.",
     "The pattern should be deep enough, 5 mm (1/5 inch) or more, and the material soft enough in cold temperatures. Some boots have studs and there is studded add-on equipment for slippery conditions, suitable for most shoes and boots, for the heels or heels and sole."
    ],
    [
     "Titsendze kufanele tibe phansi futsi tivuleke. Sihlabatsi, indzawo lelibhucu noma leneluswayi (lokuyi-calcium chloride) ngalokuvamile lugcwala emigwacweni etindleleni kuze likwente kube lula kunyatsela.",
     "Heels should be low and wide. Sand, gravel or salt (calcium chloride) is often scattered on roads or paths to improve traction."
    ]
   ],
   "qs": [
    {
     "q": "What is the most common cause of accidents in winter?",
     "a": [
      "slippery roads, pavements and steps",
      "slippery roads"
     ]
    },
    {
     "q": "How deep should the sole pattern be?",
     "a": [
      "5 mm or more",
      "at least 5 mm"
     ]
    },
    {
     "q": "Why are sand, gravel or salt scattered on roads?",
     "a": [
      "to improve traction",
      "to make walking easier"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Hlanganisa … bese: describing processes",
  "goal": "Describe a process or procedure step by step, with commands, bese, kuze and time markers such as kucala and ngekuhamba kwesikhatsi.",
  "can": [
   "I can give the steps of a procedure with a command and bese: Hlanganisa ... bese ...",
   "I can describe a natural process with present-tense verbs chained by futsi and kuze.",
   "I can mark stages with kucala, nakufika and ngekuhamba kwesikhatsi."
  ],
  "words": [
   [
    "hlanganisa",
    "mix, combine",
    "v"
   ],
   [
    "ndzawonye",
    "together",
    "adv"
   ],
   [
    "takhiwa",
    "they are made (of)",
    "v"
   ],
   [
    "tidla",
    "they eat",
    "v"
   ],
   [
    "titigaye",
    "and digest them",
    "v"
   ],
   [
    "tiyahlangana",
    "they combine, react together",
    "v"
   ],
   [
    "emakristalu",
    "crystals",
    "n"
   ],
   [
    "lishile",
    "it has burned out",
    "v"
   ],
   [
    "nakufika",
    "when it reaches",
    "v"
   ],
   [
    "ngemangcamzane",
    "of cells, with cells",
    "n"
   ],
   [
    "tikhicita",
    "they produce",
    "v"
   ],
   [
    "ebholeni",
    "into a ball",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing processes and procedures",
   "summary": "Give a step as a command and join the next with **bese**: **Hlanganisa lokuyimpuphu lokubili ndzawonye bese...** means 'Swirl the two dry powders together and then...'.",
   "body": [
    "A set of instructions opens with the verb as a command, such as **hlanganisa** (mix), and the next step follows **bese** (and then): 'Hlanganisa lokuyimpuphu lokubili ndzawonye bese, ngetandla letihlobile letimanti, ukuputjutela ebholeni.'",
    "A natural process is described in the present tense, one step per verb, chained with **futsi** (and): 'Tilwane takhiwa ngemangcamzane lamanyenti. Tidla tintfo letsite futsi titigaye etiswini.' Note the passive **takhiwa** (they are made of) for what something consists of.",
    "**Kuze** (so that) introduces what a step leads to: 'letinhlanganisela letimbili tiyahlangana kuze takhe emakristalu' (the two compounds react to form crystals). The same word marks a goal that must be reached: 'Kuze abuyele akhanye ngelizinga lebekakhanya ngalo ngaphambili kufanele alahle emandla lengetiwe.'",
    "Stages in time are marked with **kucala** (at first), **bese** (then) and **nakufika** (when it reaches): 'Kucala kungimisinga kusuka esibhakabhakeni, bese kuba \"siphepho lesinemandla\" nakufika emhlabeni.' **Ngekuhamba kwesikhatsi** (eventually) marks the final stage: '...ngekuhamba kwesikhatsi lelilambu lishile futsi langasasebenti.'"
   ],
   "ex": [
    [
     "Hlanganisa lokuyimpuphu lokubili ndzawonye bese, ngetandla letihlobile letimanti, ukuputjutela ebholeni.",
     "Swirl the two dry powders together and then, with clean wet hands, squeeze them into a ball."
    ],
    [
     "Tilwane takhiwa ngemangcamzane lamanyenti. Tidla tintfo letsite futsi titigaye etiswini. Tilwane letinyenti tiyakhona kuhamba.",
     "Animals are made of many cells. They eat things and digest them inside. Most animals can move."
    ],
    [
     "Bacwaningi kulenyuvesi batsi letinhlanganisela letimbili tiyahlangana kuze takhe emakristalu lokungenteka avale tinso.",
     "The two compounds react with one another to form crystals that may block kidney function, researchers at the university said."
    ],
    [
     "Kucala kungimisinga kusuka esibhakabhakeni, bese kuba \"siphepho lesinemandla\" nakufika emhlabeni.",
     "They begin as funnels descending from storm clouds, and become \"tornadoes\" when they touch the ground."
    ],
    [
     "Ngemuva kwema-awa lamanyenti alungisa intsambo elambini ngekuhamba kwesikhatsi lelilambu lishile futsi langasasebenti.",
     "After hundreds of hours of operation the filament in the bulb eventually burns out and the light bulb no longer works."
    ],
    [
     "Kuze abuyele akhanye ngelizinga lebekakhanya ngalo ngaphambili kufanele alahle emandla lengetiwe lawatfole kulokukhanya.",
     "To return to their previous energy level, they must get rid of the extra energy they got from the light."
    ]
   ],
   "drills": [
    [
     "Say in siSwati: mix the two powders together",
     [
      "Hlanganisa lokuyimpuphu lokubili ndzawonye"
     ]
    ],
    [
     "Say in siSwati: animals are made of many cells",
     [
      "Tilwane takhiwa ngemangcamzane lamanyenti"
     ]
    ],
    [
     "Say in siSwati: they eat certain things and digest them inside",
     [
      "Tidla tintfo letsite futsi titigaye etiswini"
     ]
    ],
    [
     "Say in siSwati: they react together to form crystals",
     [
      "tiyahlangana kuze takhe emakristalu"
     ]
    ],
    [
     "Say in siSwati: eventually the bulb burned out",
     [
      "ngekuhamba kwesikhatsi lelilambu lishile"
     ]
    ],
    [
     "Say in siSwati: when it reaches the ground",
     [
      "nakufika emhlabeni"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Making a ball",
   "lines": [
    [
     "A",
     "Kwentiwa njani?",
     "How is it done?"
    ],
    [
     "B",
     "Hlanganisa lokuyimpuphu lokubili ndzawonye bese, ngetandla letihlobile letimanti, ukuputjutela ebholeni.",
     "Swirl the two dry powders together and then, with clean wet hands, squeeze them into a ball."
    ],
    [
     "A",
     "Bese?",
     "And then?"
    ],
    [
     "B",
     "Kuba manti kwesandla sakho kusebentelana nelingaphandle laso lokuvakala ngendlela lehlukile futsi kwakha lokusasheli.",
     "The moisture on your hands will react with the outer layers, which will feel funny and form a sort of shell."
    ],
    [
     "A",
     "Kulula?",
     "Is it easy?"
    ],
    [
     "B",
     "Yebo, kulula.",
     "Yes, it's easy."
    ]
   ],
   "qs": [
    {
     "q": "What should your hands be like?",
     "a": [
      "clean and wet",
      "wet and clean"
     ]
    },
    {
     "q": "What does the moisture on your hands form?",
     "a": [
      "a sort of shell",
      "a shell"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Explain a natural process or an everyday procedure step by step for a reader who has never seen it: what it is made of, what happens first, and what each step leads to.",
   "sub": "A good answer states what the thing is made of, gives the steps in order with present-tense verbs, and links causes to results with futsi, bese or kuze.",
   "use": [
    "takhiwa",
    "tidla",
    "tikhicita"
   ],
   "model": [
    "Tilwane takhiwa ngemangcamzane lamanyenti. Tidla tintfo letsite futsi titigaye etiswini. Tilwane letinyenti tiyakhona kuhamba. Tihlahla tikhicita umoya mphilo lophefumulwa bantfu, tona titsatse umoya lophuma ebantfwini lobitwa ngekutsi yi-carbon-dioxide (lokhishwa bantfu).",
    "Moves from what animals are made of to what they do, then contrasts plants, each step in the present tense."
   ]
  }
 }
]);
