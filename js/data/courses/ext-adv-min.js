import { advBlock } from './_adv.js';

// Minangkabau B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MIN = advBlock('min', 24, [
 {
  "level": "A1",
  "title": "Ma, kama, ndak? Asking simple questions",
  "goal": "Ask where something is, which way to go and simple yes/no questions.",
  "can": [
   "Ask where something is with ma: Ma koran wak?",
   "Ask which way with kama: Kama arah pantai?",
   "Make a yes/no question with ndak: Buliah ndak wak bukak jendela?"
  ],
  "words": [
   [
    "ma",
    "where (is)",
    "adv"
   ],
   [
    "kama",
    "where to; which way",
    "adv"
   ],
   [
    "koran",
    "newspaper",
    "n"
   ],
   [
    "arah",
    "direction, way",
    "n"
   ],
   [
    "ndak",
    "not; question tag (… or not?)",
    "particle"
   ],
   [
    "buliah",
    "may, be allowed to",
    "v"
   ],
   [
    "bukak",
    "open",
    "v"
   ],
   [
    "jendela",
    "window",
    "n"
   ],
   [
    "ngarati",
    "understand",
    "v"
   ],
   [
    "makasuik",
    "meaning, what someone means",
    "n"
   ],
   [
    "paralu",
    "necessary, urgent",
    "adj"
   ],
   [
    "makan malam",
    "dinner",
    "phrase"
   ],
   [
    "kini ko",
    "now, tonight",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Question words and the ndak question",
   "summary": "Put ma before a thing to ask where it is: Ma koran wak? means Where is my newspaper?",
   "body": [
    "To ask where something is, put **ma** (where) in front of the thing: **Ma koran wak?** (Where is my newspaper?). The verb \"is\" is not needed.",
    "To ask about a direction or destination, use **kama** (where to, which way): **Kama arah pantai?** (Which way is the beach?). **Kama** can also come after the topic: **Makan malam kama wak kini ko?** (Where are we going to dinner tonight?).",
    "For a yes/no question you can put **ndak** (not) straight after the verb, a little like English \"… or not?\": **Buliah ndak wak bukak jendela?** (Can I open the window?) and **Tom, ngarati ndak makasuik wak?** (Do you understand me, Tom?).",
    "**Apo** (what) also opens questions: **Apo itu paralu?** (Is it that urgent?). In writing, every question simply ends with a question mark; the word order does not change."
   ],
   "ex": [
    [
     "Ma koran wak?",
     "Where is my newspaper?"
    ],
    [
     "Kama arah pantai?",
     "Which way is the beach?"
    ],
    [
     "Makan malam kama wak kini ko?",
     "Where are we going to dinner tonight?"
    ],
    [
     "Buliah ndak wak bukak jendela?",
     "Can I open the window?"
    ],
    [
     "Tom, ngarati ndak makasuik wak?",
     "Do you understand me, Tom?"
    ],
    [
     "Apo itu paralu?",
     "Is it that urgent?"
    ]
   ],
   "drills": [
    [
     "Say in Minangkabau: Where is my newspaper?",
     [
      "Ma koran wak?"
     ]
    ],
    [
     "Say in Minangkabau: Which way is the beach?",
     [
      "Kama arah pantai?"
     ]
    ],
    [
     "Say in Minangkabau: Can I open the window?",
     [
      "Buliah ndak wak bukak jendela?"
     ]
    ],
    [
     "Say in Minangkabau: Do you understand me, Tom?",
     [
      "Tom, ngarati ndak makasuik wak?"
     ]
    ],
    [
     "Say in Minangkabau: Where are we going to dinner tonight?",
     [
      "Makan malam kama wak kini ko?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Makan malam kama?",
   "lines": [
    [
     "A",
     "Ma koran wak?",
     "Where is my newspaper?"
    ],
    [
     "B",
     "Ambo indak tau.",
     "I don't know."
    ],
    [
     "A",
     "Makan malam kama wak kini ko?",
     "Where are we going to dinner tonight?"
    ],
    [
     "B",
     "Ambo nio sate Padang. Ang nio apo?",
     "I want sate Padang. What do you want?"
    ],
    [
     "A",
     "Ambo nio sate Padang juo. Buliah ndak wak bukak jendela?",
     "I want sate Padang too. Can I open the window?"
    ],
    [
     "B",
     "Buliah.",
     "You may."
    ]
   ],
   "qs": [
    {
     "q": "What is A looking for?",
     "a": [
      "The newspaper",
      "A newspaper",
      "His newspaper"
     ]
    },
    {
     "q": "What does B want for dinner?",
     "a": [
      "Sate Padang",
      "sate"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are staying with a host family in West Sumatra. Write five short questions you would ask your host on the first evening: where things are, which way to go, and whether you may do something.",
   "sub": "A good answer uses ma or kama for places and directions and at least one question with ndak after the verb.",
   "use": [
    "kama",
    "buliah",
    "jendela"
   ],
   "model": [
    "Ma koran wak? Kama arah pantai? Makan malam kama wak kini ko? Buliah ndak wak bukak jendela? Apo itu paralu?",
    "Mixes ma, kama and a ndak question, each quoted from attested sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ado lapau dakek rumah wak: describing places",
  "goal": "Say what there is and is not near your home and describe a place simply.",
  "can": [
   "Say what there is with ado: Ado lapau dakek rumah wak",
   "Say what there is not with indak ado: Indak ado urang di dalam apartemen",
   "Describe a place with a noun and adjective: Laman wak ketek"
  ],
  "words": [
   [
    "ado",
    "there is, there are; have",
    "v"
   ],
   [
    "lapau",
    "shop, small coffee shop",
    "n"
   ],
   [
    "dakek",
    "near",
    "prep"
   ],
   [
    "laman",
    "garden, yard",
    "n"
   ],
   [
    "apartemen",
    "apartment",
    "n"
   ],
   [
    "palabuhan",
    "harbour",
    "n"
   ],
   [
    "tanamo",
    "famous, popular",
    "adj"
   ],
   [
    "aman",
    "safe",
    "adj"
   ],
   [
    "baranang",
    "swim",
    "v"
   ],
   [
    "ramai",
    "crowded, busy",
    "adj"
   ],
   [
    "kadai-kadai",
    "shops",
    "n"
   ]
  ],
  "grammar": {
   "title": "There is and there is not: ado and indak ado",
   "summary": "Use ado for there is: Ado lapau dakek rumah wak means There are some shops near my house.",
   "body": [
    "**Ado** at the start of a sentence means \"there is\" or \"there are\": **Ado lapau dakek rumah wak.** (There are some shops near my house.). Minangkabau has no plural marking, so **lapau** can mean one shop or several.",
    "Put **indak** in front to say there is none: **Indak ado urang di dalam apartemen.** (No one was inside the apartment.). The same pattern says a place lacks something: **Kapulauan Cook indak mampunyoi kota** (The Cook Islands do not have any cities).",
    "Adjectives follow the noun they describe and need no verb \"to be\": **Laman wak ketek.** (My garden is small.). The owner also follows the thing owned: **laman wak** (my garden), **rumah wak** (my house).",
    "**Ado pulo** adds \"there is also\": **Ado pulo suku lain di Pulau Chatham namonyo Maori nan pindah dari Selandia Baru.** (There was also another tribe on the Chatham islands, the Maori, who migrated from New Zealand.)."
   ],
   "ex": [
    [
     "Ado lapau dakek rumah wak.",
     "There are some shops near my house."
    ],
    [
     "Laman wak ketek.",
     "My garden is small."
    ],
    [
     "Indak ado urang di dalam apartemen.",
     "No one was inside the apartment."
    ],
    [
     "Ado pulo suku lain di Pulau Chatham namonyo Maori nan pindah dari Selandia Baru.",
     "There was also another tribe on the Chatham islands, the Maori, who migrated away from New Zealand."
    ],
    [
     "Kapulauan Cook indak mampunyoi kota tatapi tadapek 15 pulau nan babeda. Salah satunyo adolah pulau Rarotonga jo Aitutaki.",
     "The Cook Islands do not have any cities but are composed of 15 different islands. The main ones are Rarotonga and Aitutaki."
    ]
   ],
   "drills": [
    [
     "Say in Minangkabau: There are some shops near my house.",
     [
      "Ado lapau dakek rumah wak."
     ]
    ],
    [
     "Say in Minangkabau: My garden is small.",
     [
      "Laman wak ketek."
     ]
    ],
    [
     "Say in Minangkabau: No one was inside the apartment.",
     [
      "Indak ado urang di dalam apartemen."
     ]
    ],
    [
     "Say in Minangkabau (one sentence): Swimming there is safe.",
     [
      "Baranang di situ lai aman."
     ]
    ],
    [
     "Say in Minangkabau: Which way is the beach?",
     [
      "Kama arah pantai?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Rumah baru",
   "lines": [
    [
     "A",
     "Ado lapau dakek rumah ang?",
     "Are there shops near your house?"
    ],
    [
     "B",
     "Ado lapau dakek rumah wak.",
     "There are some shops near my house."
    ],
    [
     "A",
     "Laman ang gadang?",
     "Is your garden big?"
    ],
    [
     "B",
     "Laman wak ketek.",
     "My garden is small."
    ],
    [
     "A",
     "Ado pantai dakek rumah ang?",
     "Is there a beach near your house?"
    ],
    [
     "B",
     "Indak ado pantai dakek rumah wak.",
     "There is no beach near my house."
    ]
   ],
   "qs": [
    {
     "q": "What is near B's house?",
     "a": [
      "Shops",
      "Some shops"
     ]
    },
    {
     "q": "Is there a beach near B's house?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "text": {
   "title": "Pantai-pantai di Auckland",
   "kind": "Article",
   "paras": [
    [
     "Ado banyak pantai, karano duo palabuhan yang ado di Auckland. Nan paliang tanamo ado di tigo area.",
     "There are many beaches, due to Auckland's straddling of two harbours. The most popular ones are in three areas."
    ],
    [
     "Ampia sadonyo marupokan pantai-pantai bakasiak nan aman untuak baranang dan kabanyakan ado batang-batang pohutukawa sabagai tampek bataduah.",
     "They are almost all sandy beaches with safe swimming, and most have shade provided by pohutukawa trees."
    ],
    [
     "Iko marupokan pantai-pantai kaluarga nan kadang ramai dan ado kadai-kadai di sapanjang pantai. Baranang di situ lai aman.",
     "These are sometimes-crowded family beaches with a good range of shops lining the shore. Swimming is safe."
    ]
   ],
   "qs": [
    {
     "q": "Why are there many beaches in Auckland?",
     "a": [
      "Because of its two harbours",
      "Two harbours"
     ]
    },
    {
     "q": "Is it safe to swim at the family beaches?",
     "a": [
      "Yes"
     ]
    },
    {
     "q": "What gives shade on the sandy beaches?",
     "a": [
      "Pohutukawa trees",
      "Trees"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description of the place where you live for a new pen friend: what there is near your home, what there is not, and what your garden or street is like.",
   "sub": "A good answer uses ado and indak ado, places adjectives after the noun and names at least three places.",
   "use": [
    "lapau",
    "laman",
    "dakek"
   ],
   "model": [
    "Ado lapau dakek rumah wak. Laman wak ketek. Indak ado pantai dakek rumah wak. Ado banyak urang di kota. Indak ado urang di dalam apartemen.",
    "Uses ado and indak ado for what is and is not there, with adjectives after the noun."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Mulonyo, sasudah tu, kamudian: telling events in order",
  "goal": "Narrate a past event step by step with sequence words.",
  "can": [
   "Open a sequence with mulonyo (at first)",
   "Move the story on with sasudah tu, sasudah itu and kamudian (then)",
   "Close it with akianyo (eventually) and salapeh (following)"
  ],
  "words": [
   [
    "mulonyo",
    "at first, initially",
    "adv"
   ],
   [
    "sasudah",
    "after",
    "conj"
   ],
   [
    "kamudian",
    "then, afterwards",
    "adv"
   ],
   [
    "akianyo",
    "eventually, in the end",
    "adv"
   ],
   [
    "salapeh",
    "following, after",
    "prep"
   ],
   [
    "dipindahan",
    "be moved, be transferred",
    "v"
   ],
   [
    "naiak",
    "go up, climb",
    "v"
   ],
   [
    "pangguang",
    "stage",
    "n"
   ],
   [
    "balapan",
    "race",
    "n"
   ],
   [
    "mamimpin",
    "lead",
    "v"
   ],
   [
    "mangalahan",
    "defeat",
    "v"
   ],
   [
    "unggul",
    "be ahead, lead",
    "v"
   ],
   [
    "taluko",
    "be injured",
    "v"
   ]
  ],
  "grammar": {
   "title": "Sequencing a past narrative",
   "summary": "Use sasudah tu for then: Inyo sasudah tu dipindahan ka Addenbrooke's Hospital di Cambridge means He was subsequently relocated to Addenbrooke's Hospital in Cambridge.",
   "body": [
    "Minangkabau verbs do not change for tense, so the order of events is carried by time words. **Mulonyo** (at first) opens a sequence and sits after the subject: **Inyo mulonyo masuak rumah sakik di James Paget Hospital di Great Yarmouth.** (He was initially hospitalised in the James Paget Hospital.)",
    "**Sasudah tu** or **sasudah itu** (after that, then) moves the story on and also follows the subject: **Inyo sasudah tu dipindahan ka Addenbrooke's Hospital di Cambridge.** and **Maroochydore sasudah itu mangalahan Caboolture di Preliminary Final.**",
    "**Kamudian** (then) usually starts the sentence, with or without a comma: **Kamudian Darwis Baputa naiak ka pangguang.** (Then Whirling Dervishes took to the stage.)",
    "To end a sequence use **akianyo** (eventually): **Patugeh pamadam kebakaran akianyo baasia mamadaman api pado pukua 23.35.** (Fire rescue crews eventually doused the fire by 11:35 pm.). **Salapeh** + a noun means \"following\": **Salapeh balapan, Keselowski tatap mamimpin ...** (Following the race, Keselowski remains the leader ...)."
   ],
   "ex": [
    [
     "Inyo mulonyo masuak rumah sakik di James Paget Hospital di Great Yarmouth.",
     "He was initially hospitalised in the James Paget Hospital in Great Yarmouth."
    ],
    [
     "Inyo sasudah tu dipindahan ka Addenbrooke's Hospital di Cambridge.",
     "He was subsequently relocated to Addenbrooke's Hospital in Cambridge."
    ],
    [
     "Kamudian Darwis Baputa naiak ka pangguang.",
     "Then Whirling Dervishes took to the stage."
    ],
    [
     "Patugeh pamadam kebakaran akianyo baasia mamadaman api pado pukua 23.35.",
     "Fire rescue crews eventually doused the fire by 11:35 pm."
    ],
    [
     "Salapeh balapan, Keselowski tatap mamimpin Klasemen Pambalap jo 2.250 poin.",
     "Following the race, Keselowski remains the Drivers' Championship leader with 2,250 points."
    ]
   ],
   "drills": [
    [
     "Say in Minangkabau: Then, Lakkha Singh took the lead in singing the bhajans.",
     [
      "Kamudian, Lakkha Singh mamimpin dalam manyanyian bhajan."
     ]
    ],
    [
     "Say in Minangkabau: Maroochydore then defeated Caboolture in the Preliminary Final.",
     [
      "Maroochydore sasudah itu mangalahan Caboolture di Preliminary Final."
     ]
    ],
    [
     "Say in Minangkabau: Then Whirling Dervishes took to the stage.",
     [
      "Kamudian Darwis Baputa naiak ka pangguang."
     ]
    ],
    [
     "Say in Minangkabau: He was subsequently relocated to Addenbrooke's Hospital in Cambridge.",
     [
      "Inyo sasudah tu dipindahan ka Addenbrooke's Hospital di Cambridge."
     ]
    ],
    [
     "Say in Minangkabau: Fire rescue crews eventually doused the fire by 11:35 pm.",
     [
      "Patugeh pamadam kebakaran akianyo baasia mamadaman api pado pukua 23.35."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sia nan manang?",
   "lines": [
    [
     "A",
     "Sia nan manang?",
     "Who won?"
    ],
    [
     "B",
     "Maroochydore nan manyalasaian di puncak tangga, unggul anam angko dari Noosa di urutan kaduo.",
     "Maroochydore had finished on top of the ladder, six points clear of Noosa in second."
    ],
    [
     "A",
     "Kamudian?",
     "And then?"
    ],
    [
     "B",
     "Kaduo balah pihak akan batamu di semi final utamo di tampek Noosa manang dengan 11 angko.",
     "The two sides would meet in the major semi final, where Noosa ran out winners by 11 points."
    ],
    [
     "A",
     "Sasudah tu?",
     "After that?"
    ],
    [
     "B",
     "Maroochydore sasudah itu mangalahan Caboolture di Preliminary Final.",
     "Maroochydore then defeated Caboolture in the Preliminary Final."
    ]
   ],
   "qs": [
    {
     "q": "By how many points did Noosa win the major semi final?",
     "a": [
      "11",
      "Eleven",
      "11 points"
     ]
    },
    {
     "q": "Whom did Maroochydore defeat in the Preliminary Final?",
     "a": [
      "Caboolture"
     ]
    }
   ]
  },
  "text": {
   "title": "Oto malantak rumah",
   "kind": "Article",
   "paras": [
    [
     "Walaupun tigo urang di dalam rumah katiko oto tu malantak, indak ado di antaronyo nan taluko. Namun, si pambaok oto manangguang luko-luko parah di kapalo.",
     "Although three people were inside the house when the car impacted it, none of them were hurt. However, the driver sustained serious injuries to the head."
    ],
    [
     "Jalan di mano kajadian balangga tu tajadi samantaro ditutuik samantaro patugeh layanan daruraik mambebasan si pambaok oto dari Audi TT sirah tu.",
     "The road where the crash happened was temporarily closed while emergency services freed the driver from the red Audi TT."
    ],
    [
     "Inyo mulonyo masuak rumah sakik di James Paget Hospital di Great Yarmouth. Inyo sasudah tu dipindahan ka Addenbrooke's Hospital di Cambridge.",
     "He was initially hospitalised in the James Paget Hospital in Great Yarmouth. He was subsequently relocated to Addenbrooke's Hospital in Cambridge."
    ]
   ],
   "qs": [
    {
     "q": "Was anyone inside the house hurt?",
     "a": [
      "No",
      "No one"
     ]
    },
    {
     "q": "Where was the driver hospitalised first?",
     "a": [
      "James Paget Hospital",
      "In Great Yarmouth"
     ]
    },
    {
     "q": "Where was he moved afterwards?",
     "a": [
      "Addenbrooke's Hospital",
      "To Cambridge"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kecek, mangatoan bahaso: reporting what people said",
  "goal": "Report what someone said, quoting directly or retelling it.",
  "can": [
   "Quote someone with kecek or kato after the quotation",
   "Retell a statement with mangatoan bahaso or manyatoan bahasonyo"
  ],
  "words": [
   [
    "kato",
    "said (introducing a speaker)",
    "v"
   ],
   [
    "mangatoan",
    "state, say",
    "v"
   ],
   [
    "manyatoan",
    "state, declare",
    "v"
   ],
   [
    "takajuik",
    "shocked, startled",
    "adj"
   ],
   [
    "hakim",
    "judge",
    "n"
   ],
   [
    "pinjaro",
    "prison",
    "n"
   ],
   [
    "sidang",
    "trial, court session",
    "n"
   ],
   [
    "basalah",
    "guilty",
    "adj"
   ],
   [
    "patugeh",
    "official, officer",
    "n"
   ],
   [
    "ingek",
    "remember",
    "v"
   ],
   [
    "sabananyo",
    "to be honest, actually",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Direct and reported speech",
   "summary": "Put kecek and the speaker after a quotation: \"Kami sadoannyo takajuik,\" kecek ibuk tu means \"We were all simply in shock,\" the mother stated.",
   "body": [
    "For a direct quotation, give the words first and then **kecek** (said) or **kato** (said) with the speaker: **\"Kami sadoannyo takajuik,\" kecek ibuk tu.** and **\"Sabananyo\", kato Dima.** No change of word order is needed.",
    "The same tag works after a plain statement, without quotation marks, to name a source: **Acara ulang taun rasmi dijadwalan untuak tanggal barikuiknyo, kecek patugeh.** (A formal anniversary event was scheduled for a later date, officials said.)",
    "To retell what someone stated, put the speaker first, then **mangatoan** or **manyatoan** (state), then **bahaso**, **baso** or **bahasonyo** (that) and the reported clause: **Polisi manyatoan bahasonyo jasaik iko tampaknyo alah ado di sinan salamo sakitar satu hari.**",
    "The person spoken to follows **ka**: **Hakim mangatoan ka Blake bahaso inyo \"ampia pasti\" ka masuak pinjaro.** (The judge told Blake it was \"almost inevitable\" he was going to be sent to jail.)"
   ],
   "ex": [
    [
     "\"Kami sadoannyo takajuik,\" kecek ibuk tu.",
     "\"We were all simply in shock,\" the mother stated."
    ],
    [
     "\"Sabananyo\", kato Dima. \"Aden sabana ndak ingek sia urang-urang tu...\"",
     "\"To be honest,\" said Dima. \"I really can't remember who they were...\""
    ],
    [
     "Acara ulang taun rasmi dijadwalan untuak tanggal barikuiknyo, kecek patugeh.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "Polisi manyatoan bahasonyo jasaik iko tampaknyo alah ado di sinan salamo sakitar satu hari.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Hakim mangatoan ka Blake bahaso inyo \"ampia pasti\" ka masuak pinjaro.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "Ribuan taun nan lampau, saurang laki-laki banamo Aristarchus mangatoan baso Tata Surya bagarik mangaliliangi Matoari.",
     "Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun."
    ]
   ],
   "drills": [
    [
     "Say in Minangkabau: \"We were all simply in shock,\" the mother stated.",
     [
      "\"Kami sadoannyo takajuik,\" kecek ibuk tu."
     ]
    ],
    [
     "Say in Minangkabau: Police said that the body appeared to have been there for about a day.",
     [
      "Polisi manyatoan bahasonyo jasaik iko tampaknyo alah ado di sinan salamo sakitar satu hari."
     ]
    ],
    [
     "Say in Minangkabau: The US Navy also said they were investigating the incident.",
     [
      "Angkatan Lauik AS juo mangecek urang tu sadang manyalidiki insiden nan tun."
     ]
    ],
    [
     "Say in Minangkabau: The Northern Marianas emergency management office said that there were no damages reported in the nation.",
     [
      "Kantua manajemen kadaruratan Mariana Utara mangatoan bahaso indak ado karusakan nan dilaporkan di negara tu."
     ]
    ],
    [
     "Say in Minangkabau: A formal anniversary event was scheduled for a later date, officials said.",
     [
      "Acara ulang taun rasmi dijadwalan untuak tanggal barikuiknyo, kecek patugeh."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Apo kecek hakim?",
   "lines": [
    [
     "A",
     "Apo kecek hakim?",
     "What did the judge say?"
    ],
    [
     "B",
     "Hakim mangatoan ka Blake bahaso inyo \"ampia pasti\" ka masuak pinjaro.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "A",
     "Inyo basalah?",
     "Was he guilty?"
    ],
    [
     "B",
     "Blake diputuihan pulo basalah karano manodai jalannyo pasidangan.",
     "Blake was also convicted of attempting to pervert the course of justice."
    ],
    [
     "A",
     "Pambao acara tu mangecek apo?",
     "What did the presenter say?"
    ],
    [
     "B",
     "Pambao acara, nan ditangkok di lokasi, mambantah sarangan tu jo mangatoan bahaso dirinyo mamakai tiang tu untuak malinduangi dirinyo dari boto-boto nan dibaean ka inyo dek ampia tigo puluah urang.",
     "The presenter, who was arrested at the scene, denied the attack and claimed he used the pole to protect himself from bottles being thrown at him by up to thirty people."
    ]
   ],
   "qs": [
    {
     "q": "What did the judge tell Blake?",
     "a": [
      "That jail was almost inevitable",
      "He would almost certainly go to prison"
     ]
    },
    {
     "q": "Why did the presenter say he used the pole?",
     "a": [
      "To protect himself",
      "To protect himself from bottles"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Pernah and alun: experiences and not yet",
  "goal": "Talk about what has or has never happened and what has not happened yet.",
  "can": [
   "Say you have done something with alah pernah",
   "Say something has not happened yet with alun",
   "Ask Lah tibonyo? (Has he arrived yet?)"
  ],
  "words": [
   [
    "pernah",
    "ever, have once (done)",
    "adv"
   ],
   [
    "alun",
    "not yet",
    "adv"
   ],
   [
    "masiah",
    "still",
    "adv"
   ],
   [
    "tibo",
    "arrive, come",
    "v"
   ],
   [
    "talaik",
    "late",
    "adj"
   ],
   [
    "cubo",
    "try",
    "v"
   ],
   [
    "taruih",
    "continuously, keep (doing)",
    "adv"
   ],
   [
    "elok",
    "good, working properly",
    "adj"
   ],
   [
    "pasien",
    "patient",
    "n"
   ],
   [
    "tajadi",
    "happen, occur",
    "v"
   ],
   [
    "muncua",
    "appear",
    "v"
   ],
   [
    "dikataui",
    "be known",
    "v"
   ]
  ],
  "grammar": {
   "title": "Experience and not yet: pernah, alun, masiah",
   "summary": "Use alah pernah for have been: Pasien tu alah pernah pai ka Nigeria means The patient had been to Nigeria.",
   "body": [
    "**Pernah** marks that something has happened at least once, and it often follows **alah**: **Pasien tu alah pernah pai ka Nigeria, di mano babarapo kasus virus Ebola alah tajadi.** (The patient had been to Nigeria, where some cases of the Ebola virus have occurred.)",
    "With a negative, **pernah** gives \"never\" or \"no one ever\": **Indak ado urang lain nan pernah labiah banyak muncua atau mambuek gol untuak klub sabanyak nan dilakuan dek Bobek.** (No one else has ever made more appearances or scored more goals for the club than Bobek.)",
    "**Alun** means \"not yet\": **Wak lah cubo mamelok annyo taruih, tapi nyo alun elok juo lai.** (I keep trying to fix it, but it's still not working.). Its opposite is short **lah** (already): **Lah tibonyo?** (Has he arrived yet?)",
    "**Masiah alun** stresses that something is still not the case: **Namonyo masiah alun dikataui dek aparaik pamarintah** (His name is still unknown to authorities)."
   ],
   "ex": [
    [
     "Lah tibonyo?",
     "Has he arrived yet?"
    ],
    [
     "Pasien tu alah pernah pai ka Nigeria, di mano babarapo kasus virus Ebola alah tajadi.",
     "The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ],
    [
     "Indak ado urang lain nan pernah labiah banyak muncua atau mambuek gol untuak klub sabanyak nan dilakuan dek Bobek.",
     "No one else has ever made more appearances or scored more goals for the club than Bobek."
    ],
    [
     "Wak lah cubo mamelok annyo taruih, tapi nyo alun elok juo lai.",
     "I keep trying to fix it, but it's still not working."
    ],
    [
     "Namonyo masiah alun dikataui dek aparaik pamarintah, walaupun mareka tau inyo anggota kalompok etnis Uighur.",
     "His name is still unknown to authorities, although they do know he is a member of the Uighur ethnic group."
    ]
   ],
   "drills": [
    [
     "Say in Minangkabau: Has he arrived yet?",
     [
      "Lah tibonyo?"
     ]
    ],
    [
     "Say in Minangkabau: I keep trying to fix it, but it's still not working.",
     [
      "Wak lah cubo mamelok annyo taruih, tapi nyo alun elok juo lai."
     ]
    ],
    [
     "Say in Minangkabau: The patient had been to Nigeria, where some cases of the Ebola virus have occurred.",
     [
      "Pasien tu alah pernah pai ka Nigeria, di mano babarapo kasus virus Ebola alah tajadi."
     ]
    ],
    [
     "Say in Minangkabau: Humans have been making and using lenses for magnification for thousands and thousands of years.",
     [
      "Manusia alah mambuek jo manggunoan lensa untuak panggadang salamo baribu-ribu taun."
     ]
    ],
    [
     "Say in Minangkabau: Moldova is a multi-ethnic republic that has suffered from ethnic conflict.",
     [
      "Moldova adolah suatu republik multi-etnis nan alah marasai dek konflik etnis."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Alah pernah ka Padang?",
   "lines": [
    [
     "A",
     "Ang alah pernah pai ka Padang?",
     "Have you ever been to Padang?"
    ],
    [
     "B",
     "Alun. Ambo alun pernah pai ka Padang.",
     "Not yet. I have not been to Padang yet."
    ],
    [
     "A",
     "Ambo alah pernah. Sate Padang lamak bana!",
     "I have. Sate Padang is delicious!"
    ],
    [
     "B",
     "Kawan ang? Lah tibonyo?",
     "Your friend? Has he arrived yet?"
    ],
    [
     "A",
     "Alun. Inyo talaik.",
     "Not yet. He is late."
    ],
    [
     "B",
     "Inyo alun pernah talaik.",
     "He has never been late before."
    ]
   ],
   "qs": [
    {
     "q": "Has B been to Padang?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "Has A's friend arrived?",
     "a": [
      "No",
      "Not yet"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Acok, biasonyo, jarang: habits and change",
  "goal": "Say how often things happen and describe gradual change.",
  "can": [
   "Say how often with acok, biasonyo, jarang and kadang-kadang",
   "Describe growing change with makin and samakin"
  ],
  "words": [
   [
    "acok",
    "often",
    "adv"
   ],
   [
    "biasonyo",
    "usually",
    "adv"
   ],
   [
    "jarang",
    "seldom, rarely",
    "adv"
   ],
   [
    "kadang-kadang",
    "sometimes",
    "adv"
   ],
   [
    "makin",
    "increasingly, more and more",
    "adv"
   ],
   [
    "samakin",
    "the more, increasingly",
    "adv"
   ],
   [
    "ikan",
    "fish",
    "n"
   ],
   [
    "mati",
    "die",
    "v"
   ],
   [
    "mamasak",
    "cook",
    "v"
   ],
   [
    "musik",
    "music",
    "n"
   ],
   [
    "kaluahan",
    "complaint",
    "n"
   ],
   [
    "siang",
    "daytime",
    "n"
   ],
   [
    "batambah",
    "grow, increase",
    "v"
   ]
  ],
  "grammar": {
   "title": "Frequency and gradual change",
   "summary": "Put acok before the verb for often: Ikan acok mati means Fish often die.",
   "body": [
    "Frequency words come before the verb: **Ikan acok mati dek karano tingginyo konsentrasi racun di dalam air.** (Fish often die because of the high concentrations of the toxin.). **Acok** can also open a clause: **dan acok tajadi hal-hal di sinan, siang jo malam** (and always has a lot of things going on, day and night).",
    "**Biasonyo** (usually) works the same way: **Hangi biasonyo digunoan untuak mamasak makanan tradisional jo caro dipanggang.** (The hangi is often used to cook a traditional roast style dinner.)",
    "**Jarang** (seldom) is the opposite of **acok**: **Di negara maju dunsanak jarang mandanga kaluahan sarupo tantang kualitas aia atau jambatan nan runtuah.** (In developed countries you seldom hear similar complaints.). **Kadang-kadang** means \"sometimes\": **... dan kadang-kadang latian sanjato** (and sometimes weapons training).",
    "For growing change use **makin** or **samakin** before the verb or adjective: **Samanjak itu, gadangnyo ekonomi Cino makin batambah sampai 90 kali lipek.** Doubled **samakin ... samakin** means \"the more ... the more\": **Gas tu jadi samakin tipih pado saat dunsanak samakin pai manjauah dari inti Matoari.**"
   ],
   "ex": [
    [
     "Ikan acok mati dek karano tingginyo konsentrasi racun di dalam air.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Hangi biasonyo digunoan untuak mamasak makanan tradisional jo caro dipanggang.",
     "The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "Di negara maju dunsanak jarang mandanga kaluahan sarupo tantang kualitas aia atau jambatan nan runtuah.",
     "In developed countries you seldom hear similar levels of complaints about water quality or bridges falling down."
    ],
    [
     "Samanjak itu, gadangnyo ekonomi Cino makin batambah sampai 90 kali lipek.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Gas tu jadi samakin tipih pado saat dunsanak samakin pai manjauah dari inti Matoari.",
     "The gas becomes thinner as you go farther from the center of the Sun."
    ],
    [
     "Kini digunoan sabagai pusek medan nan bapaneh, dan acok tajadi hal-hal di sinan, siang jo malam.",
     "It now functions as the central plaza, and always has a lot of things going on, day and night."
    ]
   ],
   "drills": [
    [
     "Say in Minangkabau: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "Ikan acok mati dek karano tingginyo konsentrasi racun di dalam air."
     ]
    ],
    [
     "Say in Minangkabau: Music is often recorded using sophisticated computers to process and mix sounds together.",
     [
      "Musik acok direkam manggunoan komputer nan canggih untuak mangolah sarato manggabuangan suaro."
     ]
    ],
    [
     "Say in Minangkabau: Since then, China's economic size has grown by 90 times.",
     [
      "Samanjak itu, gadangnyo ekonomi Cino makin batambah sampai 90 kali lipek."
     ]
    ],
    [
     "Say in Minangkabau: The hangi is often used to cook a traditional roast style dinner.",
     [
      "Hangi biasonyo digunoan untuak mamasak makanan tradisional jo caro dipanggang."
     ]
    ],
    [
     "Say in Minangkabau: The gas becomes thinner as you go farther from the center of the Sun.",
     [
      "Gas tu jadi samakin tipih pado saat dunsanak samakin pai manjauah dari inti Matoari."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Acok pai ka pasa?",
   "lines": [
    [
     "A",
     "Ang acok pai ka pasa?",
     "Do you often go to the market?"
    ],
    [
     "B",
     "Biasonyo ambo pai ka pasa pagi.",
     "I usually go to the market in the morning."
    ],
    [
     "A",
     "Ang acok makan sate Padang?",
     "Do you often eat sate Padang?"
    ],
    [
     "B",
     "Jarang. Kadang-kadang ambo makan di rumah makan.",
     "Rarely. Sometimes I eat at a restaurant."
    ],
    [
     "A",
     "Ambo acok bana makan ikan.",
     "I eat fish very often."
    ],
    [
     "B",
     "Ambo jarang makan ikan.",
     "I rarely eat fish."
    ]
   ],
   "qs": [
    {
     "q": "When does B usually go to the market?",
     "a": [
      "In the morning",
      "Morning"
     ]
    },
    {
     "q": "How often does B eat fish?",
     "a": [
      "Rarely",
      "Seldom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph about your weekly routine for a language exchange partner: what you usually do, what you often do, what you rarely do and one thing that is changing.",
   "sub": "A good answer uses at least three frequency words (acok, biasonyo, jarang, kadang-kadang) placed before the verb.",
   "use": [
    "acok",
    "biasonyo",
    "jarang"
   ],
   "model": [
    "Biasonyo ambo pai ka pasa pagi. Ambo acok makan ikan. Kadang-kadang ambo makan di rumah makan. Ambo jarang makan sate Padang. Ambo indak pernah talaik pai karajo.",
    "Places every frequency word before the verb and varies acok, biasonyo, jarang and kadang-kadang."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Karano, sahinggo, makonyo: cause and effect",
  "goal": "Link causes and results across clauses and sentences in factual texts.",
  "can": [
   "Give a cause with karano, dek karano or sabab",
   "Give a result with sahinggo or makonyo"
  ],
  "words": [
   [
    "karano",
    "because",
    "conj"
   ],
   [
    "sabab",
    "because, since",
    "conj"
   ],
   [
    "sahinggo",
    "so that, with the result that",
    "conj"
   ],
   [
    "makonyo",
    "therefore, so",
    "conj"
   ],
   [
    "kabocoran",
    "leak",
    "n"
   ],
   [
    "malatuih",
    "explode",
    "v"
   ],
   [
    "kayu",
    "wood",
    "n"
   ],
   [
    "rimbo",
    "forest",
    "n"
   ],
   [
    "batu",
    "stone",
    "n"
   ],
   [
    "iklim",
    "climate",
    "n"
   ],
   [
    "panduduak",
    "resident, inhabitant",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and result connectors",
   "summary": "Put karano before a cause: Jarum baja maapuang di ateh aia karano tagangan pamukoan means The steel needle floats on top of the water because of surface tension.",
   "body": [
    "**Karano** (because) introduces a cause, either a noun phrase or a whole clause: **Jarum baja maapuang di ateh aia karano tagangan pamukoan.** It can also open the sentence: **Karano kapa salamnyo barasia, sasudah parang pun Jerman indak dipicayokan untuak punyo kapa salam nan banyak.**",
    "**Dek karano** (due to) is common in reports: **Sasuai jo laporan, apartemen di Jalan Macbeth malatuih dek karano kabocoran gas.** **Sabab** (as, since) opens a clause of cause: **Sabab pangatahuan tantang Yunani alah manurun, Baraik mandapeki dirinyo taputuih ...**",
    "To present the result instead, use **sahinggo** (so that, giving rise to) after a comma: **Caka kaduonyo labiah gadang, sahinggo timbua namo Hesperonychus nan artinyo \"caka baraik.\"**",
    "**Makonyo** (therefore, so) links a fact to its consequence: **Indak ado rimbo laweh di daratan Kan’an, makonyo kayu iyo maha bana.** It can start a new sentence: **Makonyo labiah banyak pilihan tampek ketek baginyo untuak manyuruak dari pamangso.**"
   ],
   "ex": [
    [
     "Jarum baja maapuang di ateh aia karano tagangan pamukoan.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Sasuai jo laporan, apartemen di Jalan Macbeth malatuih dek karano kabocoran gas.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "Caka kaduonyo labiah gadang, sahinggo timbua namo Hesperonychus nan artinyo \"caka baraik.\"",
     "Its second claw was larger, giving rise to the name Hesperonychus which means \"western claw.\""
    ],
    [
     "Indak ado rimbo laweh di daratan Kan’an, makonyo kayu iyo maha bana.",
     "There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "Karano kapa salamnyo barasia, sasudah parang pun Jerman indak dipicayokan untuak punyo kapa salam nan banyak.",
     "Because of their success with submarines, after the war Germans aren't trusted to have many of them."
    ]
   ],
   "drills": [
    [
     "Say in Minangkabau: The steel needle floats on top of the water because of surface tension.",
     [
      "Jarum baja maapuang di ateh aia karano tagangan pamukoan."
     ]
    ],
    [
     "Say in Minangkabau: There were no large forests in the land of Canaan, so wood was extremely expensive.",
     [
      "Indak ado rimbo laweh di daratan Kan’an, makonyo kayu iyo maha bana."
     ]
    ],
    [
     "Say in Minangkabau: Its second claw was larger, giving rise to the name Hesperonychus which means \"western claw.\"",
     [
      "Caka kaduonyo labiah gadang, sahinggo timbua namo Hesperonychus nan artinyo \"caka baraik.\""
     ]
    ],
    [
     "Say in Minangkabau: According to reports, an apartment on Macbeth Street exploded due to a gas leak.",
     [
      "Sasuai jo laporan, apartemen di Jalan Macbeth malatuih dek karano kabocoran gas."
     ]
    ],
    [
     "Say in Minangkabau: This gives them a wider range of small places to hide from predators.",
     [
      "Makonyo labiah banyak pilihan tampek ketek baginyo untuak manyuruak dari pamangso."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Rumah urang Yahudi dulu",
   "lines": [
    [
     "A",
     "Manga kayu maha bana di Kan’an?",
     "Why was wood so expensive in Canaan?"
    ],
    [
     "B",
     "Indak ado rimbo laweh di daratan Kan’an, makonyo kayu iyo maha bana.",
     "There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "A",
     "Jadi, rumah dibuek dari apo?",
     "So what were houses built from?"
    ],
    [
     "B",
     "Batu digunoan untuak pambangun rumah.",
     "Stone was used for building houses."
    ],
    [
     "A",
     "Rumah tu paralu bana?",
     "Was the house very important?"
    ],
    [
     "B",
     "Pado iklim angek Timua Tangah, rumahnyo indak bana paralu.",
     "In the warm climate of the Middle East, the house was not so important."
    ],
    [
     "A",
     "Karano iklim angek?",
     "Because of the warm climate?"
    ],
    [
     "B",
     "Iyo. Sabagian gadang iduik kaluarga urang Yahudi balangsuang di udaro tabukak.",
     "Yes. Most of the life of the Hebrew family happened in the open air."
    ]
   ],
   "qs": [
    {
     "q": "Why was wood expensive in Canaan?",
     "a": [
      "There were no large forests",
      "No large forests"
     ]
    },
    {
     "q": "What were houses built from?",
     "a": [
      "Stone"
     ]
    }
   ]
  },
  "text": {
   "title": "Gas malatuih di Hammersmith",
   "kind": "Article",
   "paras": [
    [
     "Sasuai jo laporan, apartemen di Jalan Macbeth malatuih dek karano kabocoran gas. Surang patugas dari parusahaan gas tu malapor ka tampek kajadian sasudah tetangga mamanggia soal kabocoran gas.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak. An official with the gas company was reporting to the scene after a neighbor called about a gas leak."
    ],
    [
     "Katiko patugas tibo, apartemen tu malatuih. Indak ado cedera barek nan dilaporan, tapi paliang indak limo urang di tampek latuihan tu dirawat karano ado gejala taguncang jiwa.",
     "When the official arrived, the apartment exploded. No major injuries were reported, but at least five people on scene at the time of the explosion were treated for symptoms of shock."
    ],
    [
     "Indak ado urang di dalam apartemen. Pado wakatu tu, ampia 100 panduduak dievakausi dari wilayah tu.",
     "No one was inside the apartment. At the time, nearly 100 residents were evacuated from the area."
    ]
   ],
   "qs": [
    {
     "q": "What caused the explosion?",
     "a": [
      "A gas leak",
      "Gas leak"
     ]
    },
    {
     "q": "Why were at least five people treated?",
     "a": [
      "For symptoms of shock",
      "Shock"
     ]
    },
    {
     "q": "How many residents were evacuated?",
     "a": [
      "Nearly 100",
      "About 100",
      "100"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ikolah, itulah, indaklah: emphasis with -lah",
  "goal": "Highlight the key word of a sentence with -lah and build \"it is X that …\" sentences with nan.",
  "can": [
   "Stress a word with -lah: ikolah, itulah, indaklah, bukanlah",
   "Say \"it is X that …\" with X-lah nan …",
   "Soften an instruction with -lah: Yakinlah"
  ],
  "words": [
   [
    "ikolah",
    "this is (emphatic)",
    "phrase"
   ],
   [
    "itulah",
    "that is (emphatic)",
    "phrase"
   ],
   [
    "indaklah",
    "is not at all (emphatic)",
    "adv"
   ],
   [
    "bukanlah",
    "is not (emphatic)",
    "adv"
   ],
   [
    "yakinlah",
    "rest assured, believe me",
    "v"
   ],
   [
    "hanyo",
    "only",
    "adv"
   ],
   [
    "peta",
    "map",
    "n"
   ],
   [
    "harato karun",
    "treasure",
    "phrase"
   ],
   [
    "dokumen",
    "document",
    "n"
   ],
   [
    "tatulih",
    "written",
    "v"
   ],
   [
    "kuciang",
    "cat",
    "n"
   ],
   [
    "mangaum",
    "roar",
    "v"
   ],
   [
    "bagarah",
    "joke",
    "v"
   ]
  ],
  "grammar": {
   "title": "Focus with -lah and nan",
   "summary": "Add -lah to the word in focus: Ikolah CEP kalimo Martelly dalam ampek taun means It is Martelly's fifth CEP in four years.",
   "body": [
    "The suffix **-lah** marks the word that carries the point of the sentence. On **iko** (this) and **itu** (that) it gives an emphatic \"this is\" or \"that is\": **Ikolah CEP kalimo Martelly dalam ampek taun.** and **Baitu barado di dalam gua, itulah isolasi total.** (Once inside the cave, it is a total isolation.)",
    "On a negative it makes the denial firm: **Akan tatapi, itu indaklah batua.** (However, that is not true.) and **itu bukanlah peta harato karun** (it is not a treasure map).",
    "To say \"it is X (and nothing else) that …\", put the focused phrase first, add **-lah**, then **nan** and the rest: **Hanyo kaampek kuciang ikolah nan bisa mangaum.** (These four cats are the only ones who can roar.). Without **-lah**, **inyo nan manang** at the end of a long subject also points at who wins: **Pamain nan paliang saketek manokok bola, ... inyo nan manang.**",
    "On a verb at the start of a sentence, **-lah** turns it into an urging or reassuring instruction: **Yakinlah bahaso sistem awak bakarajo bantuak baa saarusnyo.** (Rest assured that our system is working as well as it should.)"
   ],
   "ex": [
    [
     "Ikolah CEP kalimo Martelly dalam ampek taun.",
     "It is Martelly's fifth CEP in four years."
    ],
    [
     "Akan tatapi, itu indaklah batua. Walau pun ado nan tatulih di baliak dokumen tu, itu bukanlah peta harato karun.",
     "However, that is not true. Although there is something written on the back of the document, it is not a treasure map."
    ],
    [
     "Arimau barado dalam kalompok nan samo (Genus Panthera) jo singo, macan tutul, jo jaguar. Hanyo kaampek kuciang ikolah nan bisa mangaum.",
     "The tiger is in the same group (Genus Panthera) as lions, leopards, and jaguars. These four cats are the only ones who can roar."
    ],
    [
     "Bahkan indak mudah untuak manamukan samo sakali, sakali pun jiko urang tau itu ado. Baitu barado di dalam gua, itulah isolasi total.",
     "In fact, it is not easy to find at all even if one knew it existed. Once inside the cave, it is a total isolation."
    ],
    [
     "Inyo kamudian mangecek, \"Pakaro ko indak main-main. Yakinlah bahaso sistem awak bakarajo bantuak baa saarusnyo.\"",
     "He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\""
    ]
   ],
   "drills": [
    [
     "Say in Minangkabau: It is Martelly's fifth CEP in four years.",
     [
      "Ikolah CEP kalimo Martelly dalam ampek taun."
     ]
    ],
    [
     "Say in Minangkabau: However, that is not true. Although there is something written on the back of the document, it is not a treasure map.",
     [
      "Akan tatapi, itu indaklah batua. Walau pun ado nan tatulih di baliak dokumen tu, itu bukanlah peta harato karun."
     ]
    ],
    [
     "Say in Minangkabau: He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\"",
     [
      "Inyo kamudian mangecek, \"Pakaro ko indak main-main. Yakinlah bahaso sistem awak bakarajo bantuak baa saarusnyo.\""
     ]
    ],
    [
     "Say in Minangkabau: The player who takes the fewest strokes, or swings of the club, to complete the course wins.",
     [
      "Pamain nan paliang saketek manokok bola, atau paliang saketek jumlah ayunan tungkeknyo, untuak manyalasaian pamainan di lapangan, inyo nan manang."
     ]
    ],
    [
     "Say in Minangkabau: In fact, it is not easy to find at all even if one knew it existed. Once inside the cave, it is a total isolation.",
     [
      "Bahkan indak mudah untuak manamukan samo sakali, sakali pun jiko urang tau itu ado. Baitu barado di dalam gua, itulah isolasi total."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Peta harato karun?",
   "lines": [
    [
     "A",
     "Kecek urang, iko peta harato karun.",
     "People say this is a treasure map."
    ],
    [
     "B",
     "Akan tatapi, itu indaklah batua. Walau pun ado nan tatulih di baliak dokumen tu, itu bukanlah peta harato karun.",
     "However, that is not true. Although there is something written on the back of the document, it is not a treasure map."
    ],
    [
     "A",
     "Jadi, apo nan tatulih di baliak dokumen tu?",
     "So what is written on the back of the document?"
    ],
    [
     "B",
     "Ambo indak tau.",
     "I don't know."
    ],
    [
     "A",
     "Ang bagarah?",
     "Are you joking?"
    ],
    [
     "B",
     "Yakinlah, ambo indak bagarah.",
     "Believe me, I am not joking."
    ]
   ],
   "qs": [
    {
     "q": "Is the document a treasure map?",
     "a": [
      "No"
     ]
    },
    {
     "q": "Does B know what is written on the back?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has posted online that an old document found in your town is a treasure map. Write a short reply that firmly corrects the claim and stresses the key facts with -lah.",
   "sub": "A good answer denies the claim with indaklah or bukanlah, reassures with Yakinlah and highlights one fact with ikolah or itulah.",
   "use": [
    "indaklah",
    "bukanlah",
    "yakinlah"
   ],
   "model": [
    "Kecek urang, iko peta harato karun. Akan tatapi, itu indaklah batua. Walau pun ado nan tatulih di baliak dokumen tu, itu bukanlah peta harato karun. Yakinlah, ambo indak bagarah.",
    "Reports the rumour, then denies it twice with -lah and closes with a reassuring Yakinlah."
   ]
  }
 }
]);
