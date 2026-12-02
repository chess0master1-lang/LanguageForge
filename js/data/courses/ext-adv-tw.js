import { advBlock } from './_adv.js';

// Twi (Akan) B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TW = advBlock('tw', 30, [
 {
  "level": "A2",
  "title": "Wobetumi: what you can and cannot do",
  "goal": "Say what is and is not possible on a trip with betumi, tumi and ntumi.",
  "can": [
   "Say what someone can do with betumi + a-: wobetumi akɔ hɔ",
   "Say what cannot happen with ntumi + n-: wɔntumi nkɔtɔ",
   "Use worentumi for 'you will not be able to'"
  ],
  "words": [
   [
    "akwantu",
    "journey, trip",
    "n"
   ],
   [
    "akwamma",
    "holiday, leisure trip",
    "n"
   ],
   [
    "nsrahwɛ",
    "visit, sightseeing",
    "n"
   ],
   [
    "nsrahwɛfo",
    "tourists, visitors",
    "n"
   ],
   [
    "ɔkoro",
    "canoe, boat",
    "n"
   ],
   [
    "ahɔhogyebea",
    "hotel, guest house",
    "n"
   ],
   [
    "akwantufo",
    "travellers",
    "n"
   ],
   [
    "ntamadan",
    "tent",
    "n"
   ],
   [
    "betumi",
    "will be able to, can",
    "v"
   ],
   [
    "ntumi",
    "cannot (negative of tumi)",
    "v"
   ],
   [
    "worentumi",
    "you will not be able to",
    "v"
   ],
   [
    "nwonu",
    "cool, cold",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Ability and possibility: betumi, tumi, ntumi",
   "summary": "Wobetumi akɔ hɔ means 'you can go there': betumi is followed by a verb with a-.",
   "body": [
    "To say that something **can** happen, Twi uses the verb **tumi** 'be able'. For a possibility it usually carries the future prefix: **wobetumi** 'you can, you will be able to' (wo- 'you' + be- + tumi). The verb that follows then takes the prefix **a-**: **wobetumi akɔ hɔ** 'you can go there', as in *Nsase a ɛwɔ nsu ho no nso yɛ mmeae a wobetumi akɔ hɔ akwamma.*",
    "Other subjects work the same way: **wɔbɛtumi** 'they, people can' and **ɛbɛtumi** 'it can'. In *Wɔbɛtumi de sikakɔɔ ayeyɛ sheepu ahorow bebree. Ɛbɛtumi ayeyɛ sheepu nkenkete.* both sentences continue with **ayeyɛ** (a- + yeyɛ 'make, shape').",
    "To say that something **cannot** happen, use **ntumi** and give the next verb the negative prefix **n-** as well: *Ɛso a International de wɔn so no kyerɛ sɛ wɔntumi nkɔtɔ wimhyɛn foforo.* 'they cannot buy new aircraft'. The same thing happens in *Pittman kaa sɛ saa tebea wei ntumi ntu mpɔn …*: **ntumi ntu mpɔn** 'cannot improve'.",
    "For 'will not be able to' the corpus shows **worentumi** 'you will not be able to', again followed by n-: *… asabo ma worentumi nsi gyinae pa* 'drunkenness means you cannot make good decisions'. Without be-, plain **tumi** states a general ability and the next verb has no a-: *Sɛ eduru anadwo a wɔtumi hunu ade yiye* 'at night they can see well'."
   ],
   "ex": [
    [
     "Nsase a ɛwɔ nsu ho no nso yɛ mmeae a wobetumi akɔ hɔ akwamma.",
     "Land beside the water is also a place you can go to on holiday."
    ],
    [
     "Nsrahwɛ kɔ bea hɔ no wobetumi de ɔkoro so akwantu aka ho a ɔhaw biara mma.",
     "A visit to the site can easily be combined with a boat trip."
    ],
    [
     "Wɔbɛtumi de sikakɔɔ ayeyɛ sheepu ahorow bebree. Ɛbɛtumi ayeyɛ sheepu nkenkete.",
     "Gold can be worked into all sorts of shapes. It can be made into tiny shapes."
    ],
    [
     "Ɛso a International de wɔn so no kyerɛ sɛ wɔntumi nkɔtɔ wimhyɛn foforo.",
     "International sanctions mean that new aircraft cannot be bought."
    ],
    [
     "Pittman kaa sɛ saa tebea wei ntumi ntu mpɔn nkɔsi nnawɔtwe a edi hɔ baabi.",
     "Pittman said that these conditions cannot improve until sometime next week."
    ],
    [
     "Wobetumi anom wɔn pipe ano nsu a hwee renyɛ wo, nanso wobenya nsu a wɔde agu toa mu wɔ baabiara sɛ wosuro a.",
     "You can drink their tap water and nothing will happen to you, but you will find bottled water everywhere if you are afraid."
    ]
   ],
   "drills": [
    [
     "Fill the gap with 'you can go': Nsase a ɛwɔ nsu ho no nso yɛ mmeae a ___ hɔ akwamma.",
     [
      "wobetumi akɔ"
     ]
    ],
    [
     "Fill the gap with 'they cannot buy': Ɛso a International de wɔn so no kyerɛ sɛ ___ wimhyɛn foforo.",
     [
      "wɔntumi nkɔtɔ"
     ]
    ],
    [
     "Fill the gap with 'cannot improve': Pittman kaa sɛ saa tebea wei ___ nkɔsi nnawɔtwe a edi hɔ baabi.",
     [
      "ntumi ntu mpɔn"
     ]
    ],
    [
     "Say in Twi: 'You can drink their tap water.' (wobetumi + a-nom)",
     [
      "Wobetumi anom wɔn pipe ano nsu"
     ]
    ],
    [
     "Say in Twi: 'you will not be able to make good decisions' (worentumi + n-)",
     [
      "worentumi nsi gyinae pa"
     ]
    ],
    [
     "Fill the gap with 'they can see well' (plain tumi, no be-): Sɛ eduru anadwo a ___.",
     [
      "wɔtumi hunu ade yiye"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Yɛbɛkɔ mpoano",
   "lines": [
    [
     "A",
     "Wobetumi akɔ mpoano ɔkyena?",
     "Can you go to the coast tomorrow?"
    ],
    [
     "B",
     "Aane, mɛtumi akɔ.",
     "Yes, I can go."
    ],
    [
     "A",
     "Nsrahwɛ kɔ bea hɔ no wobetumi de ɔkoro so akwantu aka ho a ɔhaw biara mma.",
     "A visit there can easily be combined with a boat trip."
    ],
    [
     "B",
     "Wobetumi anom wɔn pipe ano nsu?",
     "Can you drink their tap water?"
    ],
    [
     "A",
     "Wobetumi anom wɔn pipe ano nsu a hwee renyɛ wo, nanso wobenya nsu a wɔde agu toa mu wɔ baabiara sɛ wosuro a.",
     "You can drink their tap water and nothing will happen to you, but you will find bottled water everywhere if you are afraid."
    ],
    [
     "B",
     "Yɛbɛtumi ada ntamadan mu?",
     "Can we sleep in a tent?"
    ],
    [
     "A",
     "Aane, nanso ɛhɔ yɛ nwonu anadwo.",
     "Yes, but it is cool there at night."
    ],
    [
     "B",
     "Medaase. Yɛbɛhyia ɔkyena anɔpa.",
     "Thank you. See you tomorrow morning."
    ]
   ],
   "qs": [
    {
     "q": "What can a visit to the coast be combined with?",
     "a": [
      "a boat trip",
      "boat trip"
     ]
    },
    {
     "q": "What is it like there at night?",
     "a": [
      "cool",
      "it is cool",
      "cold"
     ]
    }
   ]
  },
  "text": {
   "title": "Akwantu wɔ wo kaa mu",
   "kind": "Article",
   "paras": [
    [
     "Wobɛtena wo kaa mu na woasim akɔ kwan tenten akwantu yɛ ade a ɛyɛ anika kɛkɛ na ɛnyɛ kyɛnkyerɛkyɛnn biara. Wonim w’ankasa kaa a woka no yiye ne nea etumi yɛ ne nea entumi nyɛ, nanso ɛnte saa wɔ kaa akɛse ho.",
     "Getting into your own car and heading off on a long road trip is simply appealing and not complicated at all. You know your own car well, what it can do and what it cannot do, but it is not like that with larger vehicles."
    ],
    [
     "Ntamadan a wobesi wɔ ankorɛankorɛ agyapade so anaasɛ wɔ kurom, ɛmfa ho sɛnea ne kɛse te no betumi atwetwe adwen a ɛmfata aba wo so.",
     "A tent that you put up on private property or in a town of any size can easily attract unwanted attention to you."
    ],
    [
     "Ne tiatwa mu no, sɛ wode w’ankasa wo kaa no yɛ ɔkwan pa a wobetumi afa so de atu saa kwan yi nanso ɛtɔ mmere bi a eno ara nso yɛ ɔkwan a wɔfa so “soeɛ wɔ abɔnten”.",
     "In short, using your own car is a good way to make such a trip, but only sometimes is it in itself a way to 'camp'."
    ]
   ],
   "qs": [
    {
     "q": "What can a tent on private property or in a town attract?",
     "a": [
      "unwanted attention",
      "attention"
     ]
    },
    {
     "q": "What does the writer say you already know about your own car?",
     "a": [
      "what it can and cannot do",
      "its limitations"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about a trip you are planning. Say what visitors can do at the place, what they can eat or drink there, and one thing to be careful about.",
   "sub": "Uses wobetumi with an a- verb at least twice, names the place and the trip, and adds a contrast with nanso.",
   "use": [
    "nsrahwɛ",
    "ɔkoro",
    "akwantu"
   ],
   "model": [
    "Mepɛ sɛ mekɔ mpoano. Nsrahwɛ kɔ bea hɔ no wobetumi de ɔkoro so akwantu aka ho a ɔhaw biara mma. Wobetumi anom wɔn pipe ano nsu a hwee renyɛ wo. Nanso ɛhɔ yɛ nwonu anadwo.",
    "Combines an attested travel tip with two betumi + a- forms and closes with a contrast."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ɔkaa sɛ: reporting what people said",
  "goal": "Report what someone said, stated or told another person with kaa sɛ, kyerɛɛ sɛ and ka kyerɛ … sɛ.",
  "can": [
   "Report a statement with kaa sɛ or kae sɛ",
   "Report an official statement with kyerɛɛ sɛ and bɔɔ amanneɛ sɛ",
   "Say who was told with ka kyerɛ … sɛ"
  ],
  "words": [
   [
    "amanneɛ",
    "news, report",
    "n"
   ],
   [
    "amannebɔ",
    "report, announcement",
    "n"
   ],
   [
    "otemmufo",
    "judge",
    "n"
   ],
   [
    "polisifo",
    "police officers",
    "n"
   ],
   [
    "mpaninfo",
    "officials, elders",
    "n"
   ],
   [
    "adansefo",
    "witnesses",
    "n"
   ],
   [
    "kyerɛɛ",
    "stated, showed (past of kyerɛ)",
    "v"
   ],
   [
    "nhwehwɛmu",
    "investigation, inquiry",
    "n"
   ],
   [
    "baguaku",
    "committee, commission",
    "n"
   ],
   [
    "toa so",
    "continue",
    "phrase"
   ],
   [
    "ka kyerɛ",
    "tell (someone)",
    "phrase"
   ],
   [
    "nkaedi",
    "commemoration, anniversary event",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting speech: kaa sɛ, kyerɛɛ sɛ, ka kyerɛ",
   "summary": "Mpaninfo no kaa sɛ … means 'the officials said that …': the verb of saying is followed by sɛ.",
   "body": [
    "To report what someone said, put a verb of saying before **sɛ** 'that' and then the reported words: *Mpaninfo no kaa sɛ wɔde nkaedi no a wɔbɛdi no ahyɛ bere foforo.* 'The officials said that the commemoration has been moved to a later date.' The past of **ka** 'say' is **kaa**; the corpus also has **kae** in the same use: *Ɔkae sɛ, ɔyɛɛ WiFi pono dɔn.* 'He said he built a WiFi doorbell.'",
    "Official statements often use **kyerɛɛ sɛ** 'stated, indicated' (past of **kyerɛ** 'show'): *Polisifo kyerɛɛ sɛ wɔsusu sɛ Daes (ISIL) akofo na wɔdii sa dwuma yi.* News reports use **bɔɔ amanneɛ sɛ** 'reported that': *Aban no asoe bɔɔ amanneɛ sɛ wɔn a wɔpirae no mu du nkron yɛ apolisifo.*",
    "To say who was told, use **ka kyerɛ** + person + **sɛ**: *Otemmufo no ka kyerɛ Blake se ɔrentumi nsiw nneduadan a wɔde no kɔto ano kwan.* 'The judge told Blake that he could not avoid being sent to prison.' Some writers spell sɛ as **se**, as here. Notice that the reported clause keeps its own tense: **ɔrentumi** 'he will not be able'.",
    "A direct quotation also follows **sɛ**, with the words in quotation marks: *Maame no kaa sɛ, “Yɛn ho adwiri yɛn”.* 'The mother said, \"We were all simply in shock.\"' To report that someone went on speaking, use **toa so ka sɛ** 'continued to say': *Ɔtoa so ka sɛ, “Asɛm yi yɛ hu …”* 'He went on to say, \"This case is serious …\"'"
   ],
   "ex": [
    [
     "Mpaninfo no kaa sɛ wɔde nkaedi no a wɔbɛdi no ahyɛ bere foforo.",
     "The officials said that the commemoration has been set for a later date."
    ],
    [
     "Polisifo kyerɛɛ sɛ wɔsusu sɛ Daes (ISIL) akofo na wɔdii sa dwuma yi.",
     "Police said they suspect that Daesh (ISIL) fighters carried out this attack."
    ],
    [
     "Aban no asoe bɔɔ amanneɛ sɛ wɔn a wɔpirae no mu du nkron yɛ apolisifo.",
     "The governor's office reported that nineteen of the injured were police officers."
    ],
    [
     "Otemmufo no ka kyerɛ Blake se ɔrentumi nsiw nneduadan a wɔde no kɔto ano kwan.",
     "The judge told Blake that he could not avoid being sent to prison."
    ],
    [
     "Maame no kaa sɛ, “Yɛn ho adwiri yɛn”.",
     "The mother said, \"We were all simply in shock.\""
    ]
   ],
   "drills": [
    [
     "Fill the gap with 'said': Mpaninfo no ___ sɛ wɔde nkaedi no a wɔbɛdi no ahyɛ bere foforo.",
     [
      "kaa",
      "kae"
     ]
    ],
    [
     "Fill the gap with 'stated' (past of kyerɛ): Polisifo ___ sɛ wɔsusu sɛ Daes (ISIL) akofo na wɔdii sa dwuma yi.",
     [
      "kyerɛɛ"
     ]
    ],
    [
     "Fill the gap with 'reported that': Aban no asoe ___ wɔn a wɔpirae no mu du nkron yɛ apolisifo.",
     [
      "bɔɔ amanneɛ sɛ"
     ]
    ],
    [
     "Fill the gap with 'told Blake': Otemmufo no ___ se ɔrentumi nsiw nneduadan a wɔde no kɔto ano kwan.",
     [
      "ka kyerɛ Blake"
     ]
    ],
    [
     "Say in Twi: The mother said, \"We were all simply in shock.\"",
     [
      "Maame no kaa sɛ, “Yɛn ho adwiri yɛn”."
     ]
    ],
    [
     "Say in Twi: He went on to say that this matter is serious. (Start with Ɔtoa so …)",
     [
      "Ɔtoa so ka sɛ asɛm yi yɛ hu"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nnɛ amanneɛ",
   "lines": [
    [
     "A",
     "Maakye! Ɛdeɛn na polisifo no kae?",
     "Good morning! What did the police say?"
    ],
    [
     "B",
     "Polisifo kyerɛɛ sɛ wɔsusu sɛ Daes (ISIL) akofo na wɔdii sa dwuma yi.",
     "Police said they suspect that Daesh (ISIL) fighters carried out this attack."
    ],
    [
     "A",
     "Ɛdeɛn na aban no asoe kae?",
     "What did the governor's office say?"
    ],
    [
     "B",
     "Aban no asoe bɔɔ amanneɛ sɛ wɔn a wɔpirae no mu du nkron yɛ apolisifo.",
     "The governor's office reported that nineteen of the injured were police officers."
    ],
    [
     "A",
     "Asɛm yi yɛ hu.",
     "This matter is serious."
    ],
    [
     "B",
     "Aane. Wɔtee baguaku sɛ wɔnyɛ nhwehwɛmu.",
     "Yes. A committee was set up to investigate."
    ],
    [
     "A",
     "Medaase. Yɛbɛhyia bio.",
     "Thank you. See you again."
    ]
   ],
   "qs": [
    {
     "q": "Whom do the police suspect?",
     "a": [
      "Daesh (ISIL) fighters",
      "ISIL fighters",
      "Daesh"
     ]
    },
    {
     "q": "How many of the injured were police officers?",
     "a": [
      "nineteen",
      "19"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Report a piece of news you heard this week: who gave the information, what each person said, and what happens next. Use at least three different reporting expressions.",
   "sub": "Uses kaa sɛ, kyerɛɛ sɛ and bɔɔ amanneɛ sɛ, keeps the tense of each reported clause, and ends with a direct quotation.",
   "use": [
    "kyerɛɛ",
    "mpaninfo",
    "nhwehwɛmu"
   ],
   "model": [
    "Polisifo kyerɛɛ sɛ wɔsusu sɛ Daes (ISIL) akofo na wɔdii sa dwuma yi. Aban no asoe bɔɔ amanneɛ sɛ wɔn a wɔpirae no mu du nkron yɛ apolisifo. Mpaninfo no kaa sɛ wɔreyɛ nhwehwɛmu. Ɔtoa so ka sɛ, “Asɛm yi yɛ hu.”",
    "Uses three reporting verbs, a present-progressive reported clause and a closing direct quotation."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Atu mpɔn: experiences and results",
  "goal": "Say what has happened, how things have changed since a point in time, and what someone has never done.",
  "can": [
   "Use the perfect prefix a- for results: akɔ, atu mpɔn",
   "Use ɛfiri … with the perfect for 'since'",
   "Ask about experience with pɛn and say 'never' with a negative past + bi da"
  ],
  "words": [
   [
    "ɔyarefo",
    "patient, sick person",
    "n"
   ],
   [
    "apuepue",
    "have broken out, appeared",
    "v"
   ],
   [
    "ɛfiri",
    "since, from",
    "conj"
   ],
   [
    "tu mpɔn",
    "improve, grow, develop",
    "phrase"
   ],
   [
    "kɔnsɛɛte",
    "concert",
    "n"
   ],
   [
    "ntoabɔ",
    "tour, series",
    "n"
   ],
   [
    "nsa aka",
    "obtain, get hold of",
    "phrase"
   ],
   [
    "mpɔtam",
    "area, neighbourhood",
    "n"
   ],
   [
    "wonhuu",
    "did not see (they, you)",
    "v"
   ],
   [
    "sikasɛm",
    "economy, financial matters",
    "n"
   ],
   [
    "asesa",
    "has changed",
    "v"
   ]
  ],
  "grammar": {
   "title": "The perfect: results and experiences",
   "summary": "Ɔyarefo no akɔ Nigeria means 'the patient has been to Nigeria': a- marks a past event that still matters now.",
   "body": [
    "The prefix **a-** on the verb marks the perfect: something has happened and its result still matters. *Ɔyarefo no akɔ Nigeria* 'the patient has been to Nigeria' uses **akɔ** (a- + kɔ 'go'), and the same sentence ends with **apuepue** 'have broken out': *Ɔyarefo no akɔ Nigeria, ɛyɛ beae a Ebola yare no bi apuepue hɔ.*",
    "With the pronoun ɔ- 'he, she' the perfect appears as **wa-**: *Truck drɔba a na wadi mfe 64* 'the truck driver, who is 64' uses **wadi** (literally 'has eaten' years). With a noun subject it is simply a-: *Aerosmith atwa kɔnsɛɛte no mu wɔ wɔn ntoabɔ no mu.* 'Aerosmith have cancelled the concerts on their tour.'",
    "To say how much has changed **since** a point in time, start with **ɛfiri** 'since, from' and use the perfect: *Ɛfiri saa bere no, China sikasɛ atu mpɔn mmɔho 90.* 'Since then, China's economy has grown 90 times.' *Ɛfiri bere a ɔtu kɔɔ Catalan-ahenkuro mu, Vidal asi akan 49 ama kuo no.* shows the same pattern with **asi** 'has played'.",
    "**pɛn** 'before, ever' can follow a perfect verb, as in *… sɛ wato copyright ho mmara pɛn …* 'that he had broken copyright law before'. For something never experienced, the corpus uses a negative past verb with **bi da**: *… mmoa a wɔsɛe ade a wonhuu bi da* 'pests that they have never seen', and *Sɛ wo pɛ biribi a wonyɛɛ bi da a …* 'if you want something you have never done'."
   ],
   "ex": [
    [
     "Ɔyarefo no akɔ Nigeria, ɛyɛ beae a Ebola yare no bi apuepue hɔ.",
     "The patient has been to Nigeria, where some cases of Ebola have broken out."
    ],
    [
     "Ɛfiri saa bere no, China sikasɛ atu mpɔn mmɔho 90.",
     "Since then, China's economy has grown 90 times."
    ],
    [
     "Ɛfiri bere a ɔtu kɔɔ Catalan-ahenkuro mu, Vidal asi akan 49 ama kuo no.",
     "Since moving to the Catalan capital, Vidal has played 49 games for the club."
    ],
    [
     "Aerosmith atwa kɔnsɛɛte no mu wɔ wɔn ntoabɔ no mu.",
     "Aerosmith have cancelled the remaining concerts on their tour."
    ],
    [
     "Akwantufo betumi ahyia mmoa a wɔsɛe ade a wonhuu bi da wɔ mpɔtam a wofi.",
     "Travellers may meet animal pests that they have never seen in the area they come from."
    ],
    [
     "Madhya Pradesh Polisi asoe nsa aka laptop ne mobaa foon a wɔwiaae no.",
     "The Madhya Pradesh Police have recovered the stolen laptop and mobile phone."
    ]
   ],
   "drills": [
    [
     "Fill the gap with 'has been to' (perfect of kɔ): Ɔyarefo no ___ Nigeria, ɛyɛ beae a Ebola yare no bi apuepue hɔ.",
     [
      "akɔ"
     ]
    ],
    [
     "Fill the gap with 'has grown' (perfect of tu mpɔn): Ɛfiri saa bere no, China sikasɛ ___ mmɔho 90.",
     [
      "atu mpɔn"
     ]
    ],
    [
     "Fill the gap with 'since': ___ saa bere no, China sikasɛ atu mpɔn mmɔho 90.",
     [
      "Ɛfiri"
     ]
    ],
    [
     "Say in Twi: 'Have you ever been to Kumasi?'",
     [
      "Woakɔ Kumasi pɛn"
     ]
    ],
    [
     "Fill the gap with 'have never seen': Akwantufo betumi ahyia mmoa a wɔsɛe ade a ___ wɔ mpɔtam a wofi.",
     [
      "wonhuu bi da"
     ]
    ],
    [
     "Fill the gap with 'have cancelled' (perfect of twa … mu): Aerosmith ___ kɔnsɛɛte no mu wɔ wɔn ntoabɔ no mu.",
     [
      "atwa"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Woakɔ Kumasi pɛn?",
   "lines": [
    [
     "A",
     "Woakɔ Kumasi pɛn?",
     "Have you ever been to Kumasi?"
    ],
    [
     "B",
     "Aane, mekɔɔ hɔ afe a atwam no.",
     "Yes, I went there last year."
    ],
    [
     "A",
     "Kuro no asesa?",
     "Has the town changed?"
    ],
    [
     "B",
     "Aane, kuro no atu mpɔn.",
     "Yes, the town has developed."
    ],
    [
     "A",
     "Wobɛsan akɔ hɔ bio?",
     "Will you go back there again?"
    ],
    [
     "B",
     "Aane, mɛsan akɔ ɔkyena.",
     "Yes, I will go back tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "When did B go to Kumasi?",
     "a": [
      "last year"
     ]
    },
    {
     "q": "How has the town changed?",
     "a": [
      "it has developed",
      "it has improved"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Esiane … nti: giving reasons",
  "goal": "Explain causes with esiane … nti and esiane sɛ, and give reasons with efisɛ.",
  "can": [
   "Wrap a cause in esiane … nti: esiane surface tension nti",
   "Give a cause clause with esiane sɛ",
   "Add a reason clause with efisɛ or efiri sɛ"
  ],
  "words": [
   [
    "esiane",
    "because of (with nti)",
    "conj"
   ],
   [
    "efisɛ",
    "because",
    "conj"
   ],
   [
    "awuduru",
    "poison",
    "n"
   ],
   [
    "mpataa",
    "fish",
    "n"
   ],
   [
    "wuwu",
    "die (many)",
    "v"
   ],
   [
    "nkwanhyia",
    "crash, accident",
    "n"
   ],
   [
    "mmɔden",
    "effort",
    "n"
   ],
   [
    "nsɛmfua",
    "words",
    "n"
   ],
   [
    "atɛntrenee",
    "justice, fairness",
    "n"
   ],
   [
    "wim tebea",
    "weather",
    "phrase"
   ],
   [
    "adɛn",
    "why",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Cause and reason: esiane … nti, efisɛ",
   "summary": "Esiane surface tension nti means 'because of surface tension': the cause sits between esiane and nti.",
   "body": [
    "**esiane … nti** 'because of …' frames a noun phrase: the cause sits between the two words. *Pan a ɛyɛ steel no tɛ nsuo ani esiane surface tension nti.* 'The steel needle floats on the water because of surface tension.'",
    "The frame can hold a long noun phrase, even one with a relative clause: *Mpataa taa wuwu esiane awuduru a ɛtaa wowɔ nsuo no mu nti.* 'Fish often die because of the poison that is often in the water.' Likewise *… esiane wim tebea a ɛnyɛ papa nti* 'because of the bad weather'.",
    "When the cause is a whole clause, **esiane sɛ** introduces it: *Nneɛma wɔfom fa buu so anadwo fa yi, esiane sɛ na banbɔfo nni Bishkek sitiriit.* 'Looting continued overnight, because security forces were not on Bishkek's streets.'",
    "**efisɛ** (also written **efiri sɛ**) 'because' adds a reason clause after the main statement: *Wɔbuu Blake nso fɔ efisɛ ɔmpɛ sɛ otemmufo no bu atɛntrenee.* and *Nyansa wɔ eyi mu, efiri sɛ yɛnte nka sɛ Asase no twa ne ho, anaa wote?* 'This makes sense, because we don't feel the Earth moving, do we?' To ask 'why?', the corpus uses **Adɛn nti na …?**"
   ],
   "ex": [
    [
     "Pan a ɛyɛ steel no tɛ nsuo ani esiane surface tension nti.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Mpataa taa wuwu esiane awuduru a ɛtaa wowɔ nsuo no mu nti.",
     "Fish often die because of the poison that is often in the water."
    ],
    [
     "Mmɔden wɔrebɔ sɛ wɔbɛhunu beae a nkwanhyia no sii no nyɛ yiye esiane wim tebea a ɛnyɛ papa nti.",
     "Efforts to find the crash site are not going well because of the bad weather."
    ],
    [
     "Nneɛma wɔfom fa buu so anadwo fa yi, esiane sɛ na banbɔfo nni Bishkek sitiriit.",
     "Looting continued overnight, because security forces were not on Bishkek's streets."
    ],
    [
     "Wɔbuu Blake nso fɔ efisɛ ɔmpɛ sɛ otemmufo no bu atɛntrenee.",
     "Blake was also convicted because he tried to stop the judge from delivering justice."
    ],
    [
     "Sɛnea wɔbɔ nsɛmfua so wɔ Italy kasa mu no nyɛ den, efisɛ sɛnea wɔbɔ nsɛmfua no so ne sɛnea wɔkyerɛw nsɛmfua no nyinaa yɛ pɛ",
     "Pronunciation is easy in Italian, because most words are pronounced exactly as they are written."
    ]
   ],
   "drills": [
    [
     "Say in Twi: 'because of surface tension'",
     [
      "esiane surface tension nti"
     ]
    ],
    [
     "Say in Twi: 'because of the bad weather'",
     [
      "esiane wim tebea a ɛnyɛ papa nti"
     ]
    ],
    [
     "Fill the gap with 'because': Wɔbuu Blake nso fɔ ___ ɔmpɛ sɛ otemmufo no bu atɛntrenee.",
     [
      "efisɛ",
      "efiri sɛ"
     ]
    ],
    [
     "Fill the gap with 'because' introducing a whole clause (esiane …): Nneɛma wɔfom fa buu so anadwo fa yi, ___ na banbɔfo nni Bishkek sitiriit.",
     [
      "esiane sɛ"
     ]
    ],
    [
     "Say in Twi: 'Fish often die because of the poison that is often in the water.'",
     [
      "Mpataa taa wuwu esiane awuduru a ɛtaa wowɔ nsuo no mu nti"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Adɛn nti na mpataa no wuwu?",
   "lines": [
    [
     "A",
     "Adɛn nti na mpataa taa wuwu wɔ ha?",
     "Why do fish often die here?"
    ],
    [
     "B",
     "Mpataa taa wuwu esiane awuduru a ɛtaa wowɔ nsuo no mu nti.",
     "Fish often die because of the poison that is often in the water."
    ],
    [
     "A",
     "Yɛbɛtumi anom nsuo no?",
     "Can we drink the water?"
    ],
    [
     "B",
     "Ɛnsɛ sɛ wɔnom.",
     "People should not drink it."
    ],
    [
     "A",
     "Adɛn nti?",
     "Why?"
    ],
    [
     "B",
     "Efisɛ awuduru wɔ mu.",
     "Because there is poison in it."
    ],
    [
     "A",
     "Medaase.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Why do the fish die?",
     "a": [
      "because of poison in the water",
      "poison"
     ]
    },
    {
     "q": "Should they drink the water?",
     "a": [
      "no"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Mfiase … akyi yi: telling events in order",
  "goal": "Narrate events in order with mfiase, akyi yi, ɛno akyi, afei and bere a … no.",
  "can": [
   "Open a sequence with mfiase and continue with akyi yi",
   "Say 'after X' with X akyi no and 'after that' with ɛno akyi",
   "Link events with afei and bere a … no"
  ],
  "words": [
   [
    "mfiase",
    "at first, beginning",
    "adv"
   ],
   [
    "akyi yi",
    "after this",
    "phrase"
   ],
   [
    "ɛno akyi",
    "after that",
    "phrase"
   ],
   [
    "drɔba",
    "driver",
    "n"
   ],
   [
    "ɔwui",
    "he, she died",
    "v"
   ],
   [
    "piraa",
    "was injured",
    "v"
   ],
   [
    "ampira",
    "was not hurt",
    "v"
   ],
   [
    "prama",
    "stage",
    "n"
   ],
   [
    "adwumayɛfo",
    "workers",
    "n"
   ]
  ],
  "grammar": {
   "title": "Narrating events in sequence",
   "summary": "Mfiase … Akyi yi … means 'At first … After this …': the two words mark the first and next step of a story.",
   "body": [
    "**Mfiase** 'at first, initially' opens a story: *Mfiase wɔgyee no too James Paget ayaresabea wɔ Great Yarmouth.* 'At first he was admitted to the James Paget Hospital in Great Yarmouth.' The next step can follow with **akyi yi** 'after this': *Akyi yi wɔyii no kɔɔ Addenbrooke ayaresabea wɔ Cambridge.*",
    "To say 'after X', put **akyi** after the noun and close with **no**: *Akwanhyia no akyi no, wɔde Gibson kɔɔ ayaresabea …* 'After the accident, Gibson was taken to hospital'. **Ɛno akyi** 'after that' points back to the event just mentioned: the same sentence ends *… nanso ɛno akyi ankyɛ koraa na ɔwui* 'but not long after that he died'.",
    "**Afei** 'then, now' moves the story on to the next event: *Afei Whirling Dervishes baa prama no so.* 'Then the Whirling Dervishes came onto the stage.'",
    "**bere a … no** 'when, while' places one event inside another: *Ɛwom na nnipa baasa na wɔwɔ fie hɔ bere a kaa no bɛbɔɔ mu no, nanso obiara ampira.* 'Although three people were in the house when the car hit it, none of them was hurt.'"
   ],
   "ex": [
    [
     "Mfiase wɔgyee no too James Paget ayaresabea wɔ Great Yarmouth.",
     "At first he was admitted to the James Paget Hospital in Great Yarmouth."
    ],
    [
     "Akyi yi wɔyii no kɔɔ Addenbrooke ayaresabea wɔ Cambridge.",
     "After this he was moved to Addenbrooke's Hospital in Cambridge."
    ],
    [
     "Akwanhyia no akyi no,wɔde Gibson kɔɔ ayaresabea nanso ɛno akyi ankyɛ koraa na ɔwui.",
     "After the accident, Gibson was taken to hospital, but he died shortly afterwards."
    ],
    [
     "Afei Whirling Dervishes baa prama no so.",
     "Then the Whirling Dervishes came onto the stage."
    ],
    [
     "Ɛwom na nnipa baasa na wɔwɔ fie hɔ bere a kaa no bɛbɔɔ mu no, nanso obiara ampira.",
     "Although three people were in the house when the car hit it, none of them was hurt."
    ]
   ],
   "drills": [
    [
     "Fill the gap with 'at first': ___ wɔgyee no too James Paget ayaresabea wɔ Great Yarmouth.",
     [
      "Mfiase"
     ]
    ],
    [
     "Fill the gap with 'after this': ___ wɔyii no kɔɔ Addenbrooke ayaresabea wɔ Cambridge.",
     [
      "Akyi yi"
     ]
    ],
    [
     "Say in Twi: 'after the accident'",
     [
      "akwanhyia no akyi no",
      "akwanhyia no akyi"
     ]
    ],
    [
     "Fill the gap with 'then': ___ Whirling Dervishes baa prama no so.",
     [
      "Afei"
     ]
    ],
    [
     "Say in Twi: 'after that' (pointing back to the last event)",
     [
      "ɛno akyi"
     ]
    ],
    [
     "Fill the gap with 'when' (… no): Ɛwom na nnipa baasa na wɔwɔ fie hɔ ___ kaa no bɛbɔɔ mu no, nanso obiara ampira.",
     [
      "bere a"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ɛdeɛn na esii?",
   "lines": [
    [
     "A",
     "Ɛdeɛn na esii?",
     "What happened?"
    ],
    [
     "B",
     "Ɛwom na nnipa baasa na wɔwɔ fie hɔ bere a kaa no bɛbɔɔ mu no, nanso obiara ampira.",
     "Although three people were in the house when the car hit it, none of them was hurt."
    ],
    [
     "A",
     "Na drɔba no nso?",
     "And the driver?"
    ],
    [
     "B",
     "Nanso drɔba no piraa piratorofo wɔ ne ti ho.",
     "The driver, however, was seriously injured in the head."
    ],
    [
     "A",
     "Wɔde no kɔɔ he?",
     "Where did they take him?"
    ],
    [
     "B",
     "Mfiase wɔgyee no too James Paget ayaresabea wɔ Great Yarmouth.",
     "At first he was admitted to the James Paget Hospital in Great Yarmouth."
    ],
    [
     "A",
     "Ɛno akyi nso?",
     "And after that?"
    ],
    [
     "B",
     "Akyi yi wɔyii no kɔɔ Addenbrooke ayaresabea wɔ Cambridge.",
     "After this he was moved to Addenbrooke's Hospital in Cambridge."
    ]
   ],
   "qs": [
    {
     "q": "Was anyone in the house hurt?",
     "a": [
      "no",
      "none of them",
      "no one"
     ]
    },
    {
     "q": "Where was the driver taken after the first hospital?",
     "a": [
      "Addenbrooke's Hospital",
      "to Cambridge",
      "Addenbrooke's Hospital in Cambridge"
     ]
    }
   ]
  },
  "text": {
   "title": "Kaa bi bɔɔ fie mu",
   "kind": "Article",
   "paras": [
    [
     "Ɛwom na nnipa baasa na wɔwɔ fie hɔ bere a kaa no bɛbɔɔ mu no, nanso obiara ampira. Nanso drɔba no piraa piratorofo wɔ ne ti ho.",
     "Although three people were inside the house when the car hit it, none of them were hurt. However, the driver suffered serious injuries to the head."
    ],
    [
     "Kwan no akwanyia no siiɛ no wɔsii kwan no kakra bere a atɔyerɛnkyɛm bere mu adwumayɛfo bɔɔ mmɔden yii drɔba no firii Audi TT kɔkɔɔ no mu no.",
     "The road where the crash happened was closed for a while as emergency workers freed the driver from the red Audi TT."
    ],
    [
     "Mfiase wɔgyee no too James Paget ayaresabea wɔ Great Yarmouth. Akyi yi wɔyii no kɔɔ Addenbrooke ayaresabea wɔ Cambridge.",
     "He was first admitted to the James Paget Hospital in Great Yarmouth. After this he was moved to Addenbrooke's Hospital in Cambridge."
    ]
   ],
   "qs": [
    {
     "q": "How many people were in the house?",
     "a": [
      "three",
      "3"
     ]
    },
    {
     "q": "Who freed the driver from the car?",
     "a": [
      "emergency workers",
      "the emergency services"
     ]
    },
    {
     "q": "What colour was the car?",
     "a": [
      "red"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Wɔgye di sɛ: reporting beliefs and expectations",
  "goal": "Report what people believe, suppose and expect with gye di sɛ, susuu sɛ and hwɛ kwan sɛ.",
  "can": [
   "Report a belief with gye di sɛ, also impersonally with wɔgye di",
   "Report a supposition with susu sɛ / susuu sɛ",
   "Report an expectation with hwɛ kwan sɛ and its negative nhwɛ kwan"
  ],
  "words": [
   [
    "gye di",
    "believe",
    "phrase"
   ],
   [
    "susuu",
    "thought, supposed (past of susu)",
    "v"
   ],
   [
    "hwɛ kwan",
    "expect, hope",
    "phrase"
   ],
   [
    "nhwehwɛmufoɔ",
    "researchers",
    "n"
   ],
   [
    "ntakra",
    "feathers",
    "n"
   ],
   [
    "abotare",
    "patience",
    "n"
   ],
   [
    "ntease",
    "understanding",
    "n"
   ],
   [
    "abɔdemunyansapɛfo",
    "scientists",
    "n"
   ],
   [
    "ɔbrɛ",
    "exhaustion, tiredness",
    "n"
   ],
   [
    "dae",
    "dream",
    "n"
   ],
   [
    "kɔ anim",
    "go up, increase",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reporting beliefs, suppositions and expectations",
   "summary": "Nnipa pii gye di sɛ … means 'many people believe that …': gye di sɛ introduces a reported belief.",
   "body": [
    "**gye di sɛ** 'believe that' reports a belief: *Nnipa pii gye di sɛ artificially induced lucid dae a obi bɛso pii no bɛtumi ayɛ ɔbrɛ.* 'Many people believe that having many artificially induced lucid dreams can be exhausting.' The believed clause keeps its own tense and modality: **bɛtumi ayɛ** 'can be'.",
    "With the general subject **wɔ-** 'people, they' the belief becomes impersonal, close to English 'it is believed': *Wei yɛ deɛ wɔgye di sɛ wei ne deɛ ɛtɔ so mprɛ nnum …* 'This is believed to be the fifth time …'. A group can also be named as the believers: *Wɔn a wɔ sua neama a ɛtenaa ase tete no ho ade no gye di sɛ …* 'Those who study ancient living things believe that …'.",
    "**susu sɛ** 'think, suppose that' reports a more cautious view; its past is **susuu**: *Nhwehwɛmufoɔ yi susuu sɛ, ɛwom sɛ wei yɛ dinasour a ɔsua no tua de, ɛkyerɛ n’atabu …* 'The researchers suggested that, although this is the tail of a young dinosaur, it shows adult plumage'. Police statements use the same verb: *Polisifo kyerɛɛ sɛ wɔsusu sɛ …* 'Police said they suspect that …'.",
    "**hwɛ kwan sɛ** 'expect, hope that' (literally 'look at the road') reports an expectation, usually about the future: *Nnipa a wɔwuwu no ano si 15, na yɛhwɛ kwan sɛ ɛbɛkɔ anim.* 'The death toll is at least 15, and we expect it to rise.' The negative **nhwɛ kwan** means 'do not expect': *Nnipa pii nhwɛ kwan da sɛ …* 'Many people never expect that …'."
   ],
   "ex": [
    [
     "Nnipa pii gye di sɛ artificially induced lucid dae a obi bɛso pii no bɛtumi ayɛ ɔbrɛ.",
     "Many people believe that having many artificially induced lucid dreams can be very exhausting."
    ],
    [
     "Wɔn a wɔ sua neama a ɛtenaa ase tete no ho ade no gye di sɛ mmoa wɔferɛ wɔn dinosaurs no kuw bi tenaa ase na wɔda so te ase nnɛ. Yɛferɛ wɔn nnomaa.",
     "Many paleontologists believe that one group of dinosaurs survived and is still alive today. We call them birds."
    ],
    [
     "Nhwehwɛmufoɔ yi susuu sɛ, ɛwom sɛ wei yɛ dinasour a ɔsua no tua de, ɛkyerɛ n’atabu na ɛnyɛ sɛ ɔbɛtumi de abɔ ne ho ban.",
     "The researchers suggested that, although this is the tail of a young dinosaur, the sample shows adult plumage."
    ],
    [
     "Arias de too gua sɛ, “Mehwɛ kwan sɛ mɛsan afi m’adwuma ase Dwoada.”",
     "Arias announced, \"I expect to return to my duties on Monday.\""
    ],
    [
     "Nnipa a wɔwuwu no ano si 15, na yɛhwɛ kwan sɛ ɛbɛkɔ anim.",
     "The death toll is at least 15, and it is expected to rise."
    ],
    [
     "Nnipa pii nhwɛ kwan da sɛ wↄn a wofi akwantuo mu san ba wↄn man mu no behia abotare ne ntease.",
     "Many people never expect that travellers returning home will need patience and understanding too."
    ]
   ],
   "drills": [
    [
     "Fill the gap with 'believe that': Nnipa pii ___ artificially induced lucid dae a obi bɛso pii no bɛtumi ayɛ ɔbrɛ.",
     [
      "gye di sɛ"
     ]
    ],
    [
     "Fill the gap with 'suggested that' (past of susu): Nhwehwɛmufoɔ yi ___, ɛwom sɛ wei yɛ dinasour a ɔsua no tua de …",
     [
      "susuu sɛ"
     ]
    ],
    [
     "Say in Twi: 'I expect to return to my work on Monday.' (Start with Mehwɛ kwan sɛ …)",
     [
      "Mehwɛ kwan sɛ mɛsan afi m’adwuma ase Dwoada"
     ]
    ],
    [
     "Say in Twi: 'we expect that it will rise' (yɛ- + hwɛ kwan sɛ)",
     [
      "yɛhwɛ kwan sɛ ɛbɛkɔ anim"
     ]
    ],
    [
     "Fill the gap with 'do not expect': Nnipa pii ___ da sɛ wↄn a wofi akwantuo mu san ba wↄn man mu no behia abotare ne ntease.",
     [
      "nhwɛ kwan"
     ]
    ],
    [
     "Say in Twi: 'people believe' (impersonal wɔ- + gye di)",
     [
      "wɔgye di"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Dinosaur ntakra",
   "lines": [
    [
     "A",
     "Woahu amanneɛ a ɛfa dinosaur ntakra ho no?",
     "Have you seen the news about dinosaur feathers?"
    ],
    [
     "B",
     "Aane. Abɔdemunyansapɛfo ka sɛ na saa mmoa yi ntakra ɛyɛ chestnut-brown wɔ soro a ɛyɛ hoyaa anaasɛ carotenoid-colored a ɛwɔ ase.",
     "Yes. Scientists say this animal's feathers were chestnut-brown on top and pale or carotenoid-coloured underneath."
    ],
    [
     "A",
     "Wogye di sɛ dinosaurs bi da so te ase nnɛ?",
     "Do you believe that some dinosaurs are still alive today?"
    ],
    [
     "B",
     "Wɔn a wɔ sua neama a ɛtenaa ase tete no ho ade no gye di sɛ mmoa wɔferɛ wɔn dinosaurs no kuw bi tenaa ase na wɔda so te ase nnɛ. Yɛferɛ wɔn nnomaa.",
     "Many paleontologists believe that one group of dinosaurs survived and is still alive today. We call them birds."
    ],
    [
     "A",
     "Mesusu sɛ ɛyɛ nokorɛ.",
     "I think that is true."
    ],
    [
     "B",
     "Me nso. Nhwehwɛmufoɔ no hwɛ kwan sɛ wɔbɛhunu pii.",
     "So do I. The researchers expect that they will find more."
    ]
   ],
   "qs": [
    {
     "q": "What colour were the feathers on top?",
     "a": [
      "chestnut-brown",
      "brown"
     ]
    },
    {
     "q": "What do paleontologists believe about one group of dinosaurs?",
     "a": [
      "it survived as birds",
      "they are alive today as birds",
      "they survived"
     ]
    }
   ]
  },
  "text": {
   "title": "Ntakra a wɔhunuu wɔ amber mu",
   "kind": "Article",
   "paras": [
    [
     "Abɔdemunyansapɛfo ka sɛ na saa mmoa yi ntakra ɛyɛ chestnut-brown wɔ soro a ɛyɛ hoyaa anaasɛ carotenoid-colored a ɛwɔ ase. Adida wei nso ma yɛhunu kwan a nnomaa ntakra bae.",
     "Scientists say this animal's feathers were chestnut-brown on top with a pale or carotenoid-coloured underside. The find also gives insight into how birds' feathers developed."
    ],
    [
     "Esiane sɛ dinosaur ntakra nni shaft a anyini awie, a yɛfrɛ no rachis, nanso enni ntakra nnoɔma nkae, barbɔ ne barbules, nhwehwɛmufo kaa sɛ rachis no baa akyire yi wɔ nnoɔma nkae no ho.",
     "Because the dinosaur feathers have no fully developed shaft, called a rachis, but do have the other parts of feathers, barbs and barbules, the researchers inferred that the rachis came later than those other parts."
    ],
    [
     "Nhwehwɛmufoɔ yi susuu sɛ, ɛwom sɛ wei yɛ dinasour a ɔsua no tua de, ɛkyerɛ n’atabu na ɛnyɛ sɛ ɔbɛtumi de abɔ ne ho ban.",
     "The researchers suggested that, although this is the tail of a young dinosaur, the sample shows adult plumage."
    ]
   ],
   "qs": [
    {
     "q": "What colour do the scientists say the feathers were on top?",
     "a": [
      "chestnut-brown",
      "brown"
     ]
    },
    {
     "q": "What did the researchers infer about the rachis?",
     "a": [
      "it developed later",
      "it came later than the other parts"
     ]
    },
    {
     "q": "Whose tail is it?",
     "a": [
      "a young dinosaur's",
      "a young dinosaur"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report on a scientific discovery or a news story. Say what the experts believe, what they suppose about the evidence, and what they expect to happen next.",
   "sub": "Uses gye di sɛ, susuu sɛ and hwɛ kwan sɛ, keeps the tense of each reported clause, and separates belief from expectation.",
   "use": [
    "gye di",
    "susuu",
    "hwɛ kwan"
   ],
   "model": [
    "Abɔdemunyansapɛfo ka sɛ na saa mmoa yi ntakra ɛyɛ chestnut-brown wɔ soro. Nhwehwɛmufoɔ yi susuu sɛ wei yɛ dinasour a ɔsua no tua. Nnipa pii gye di sɛ dinosaurs no kuw bi da so te ase nnɛ. Nhwehwɛmufoɔ no hwɛ kwan sɛ wɔbɛhunu pii.",
    "Moves from a reported fact to a supposition, a belief and an expectation, each with its own reporting verb."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ɛbɛyɛ sɛ: deduction and probability",
  "goal": "Say what is likely, possible or evident with ɛbɛyɛ sɛ, bɛtumi + a- and ɛda adi sɛ, and draw conclusions with kyerɛ sɛ.",
  "can": [
   "Say 'it seems, it is likely that' with ɛbɛyɛ sɛ",
   "Say 'it is evident that' with ɛda adi sɛ and 'shows that' with kyerɛ sɛ",
   "Mark a possibility with bɛtumi ayɛ 'could be'"
  ],
  "words": [
   [
    "ɛbɛyɛ sɛ",
    "it seems that, it is likely that",
    "phrase"
   ],
   [
    "ɛda adi",
    "it is evident, it appears",
    "phrase"
   ],
   [
    "ɔbenfo",
    "expert, professor",
    "n"
   ],
   [
    "banbɔfo",
    "peacekeepers, security forces",
    "n"
   ],
   [
    "mpɔnkye",
    "goats",
    "n"
   ],
   [
    "fie mmoa",
    "domestic animals",
    "phrase"
   ],
   [
    "imfoni",
    "images, pictures",
    "n"
   ],
   [
    "bodan",
    "cave",
    "n"
   ],
   [
    "adekyee",
    "daytime, morning",
    "n"
   ],
   [
    "mmepɔ",
    "mountains",
    "n"
   ],
   [
    "agyiraehyɛde",
    "label, mark",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction and probability",
   "summary": "Ɛbɛyɛ sɛ mpɔnkye bɛyɛ fie mmoa … means 'it seems that goats became domestic animals …': ɛbɛyɛ sɛ marks a careful conclusion.",
   "body": [
    "**Ɛbɛyɛ sɛ** 'it seems that, it is likely that' introduces a careful conclusion: *Ɛbɛyɛ sɛ mpɔnkye bɛyɛ fie mmoa bɛyɛ mfe 10,000 a atwam no wɔ Zagros Mmepɔ no so wɔ Iran.* 'Goats seem to have become domestic animals about 10,000 years ago in the Zagros Mountains of Iran.' It can follow a connector that draws the conclusion: *Ɛnti, ɛbɛyɛ sɛ …* 'So it is likely that …'.",
    "**Ɛda adi sɛ** 'it is evident that' (da adi 'come out, appear') states a stronger conclusion that rests on evidence: *… ɔbenfo kae se, ɛda adi sɛ, banbɔfo no na ɛde yare no bae.* 'the expert said it was evident that the peacekeepers had brought the disease.'",
    "**bɛtumi** + a- verb, which you met for ability, also marks a possibility 'could, may': *China's GDP bɛtumi ayɛ kɛse asene United states wɔ mfe adunu ntam.* 'China's GDP could be larger than that of the United States within two decades.' and *Safari betumi ayɛ nea ɛtwe nsrahwɛ ba Afrika paa …* 'Safaris are perhaps the main tourist attraction in Africa'.",
    "Conclusions drawn from evidence often use **kyerɛ sɛ** 'show that' with the evidence as subject: *Infrared imfoni kyerɛ sɛ tɛmperekya a ɛda nso firi anadwo ne adekyee no kyerɛ sɛ ɛbɛtumi ayɛ bodan.* 'Infrared images show that the temperature differences between night and day show that they are likely caves.'"
   ],
   "ex": [
    [
     "Ɛbɛyɛ sɛ mpɔnkye bɛyɛ fie mmoa bɛyɛ mfe 10,000 a atwam no wɔ Zagros Mmepɔ no so wɔ Iran.",
     "Goats seem to have become domestic animals roughly 10,000 years ago in the Zagros Mountains of Iran."
    ],
    [
     "Danielle Langtagne, a ɔyɛ UN yare no mu ɔbenfo kae se, ɛda adi sɛ, banbɔfo no na ɛde yare no bae.",
     "Danielle Lantagne, a UN expert on the disease, said it was evident that the peacekeepers had brought the disease."
    ],
    [
     "China's GDP bɛtumi ayɛ kɛse asene United states wɔ mfe adunu ntam.",
     "China's GDP could be larger than that of the United States within two decades."
    ],
    [
     "Infrared imfoni kyerɛ sɛ tɛmperekya a ɛda nso firi anadwo ne adekyee no kyerɛ sɛ ɛbɛtumi ayɛ bodan.",
     "Infrared images show that the temperature differences between night and day indicate that they are likely caves."
    ],
    [
     "Safari betumi ayɛ nea ɛtwe nsrahwɛ ba Afrika paa na ɛno nti na nsrahwɛfo pii ba hɔ.",
     "Safaris are perhaps the greatest tourist draw in Africa, and that is why many visitors come."
    ],
    [
     "Ɛnti, ɛbɛyɛ sɛ wɔde nkyerεwde no kaa ho te sɛ agyiraehyɛde.",
     "So it is likely that the notation was added simply as a label."
    ]
   ],
   "drills": [
    [
     "Fill the gap with 'it seems that': ___ mpɔnkye bɛyɛ fie mmoa bɛyɛ mfe 10,000 a atwam no wɔ Zagros Mmepɔ no so wɔ Iran.",
     [
      "Ɛbɛyɛ sɛ"
     ]
    ],
    [
     "Fill the gap with 'it is evident that': Danielle Langtagne, a ɔyɛ UN yare no mu ɔbenfo kae se, ___, banbɔfo no na ɛde yare no bae.",
     [
      "ɛda adi sɛ"
     ]
    ],
    [
     "Fill the gap with 'could be' (bɛtumi + a-): China's GDP ___ kɛse asene United states wɔ mfe adunu ntam.",
     [
      "bɛtumi ayɛ",
      "betumi ayɛ"
     ]
    ],
    [
     "Fill the gap with 'show that': Infrared imfoni ___ tɛmperekya a ɛda nso firi anadwo ne adekyee no kyerɛ sɛ ɛbɛtumi ayɛ bodan.",
     [
      "kyerɛ sɛ"
     ]
    ],
    [
     "Say in Twi: 'It seems that the hotel will be full.'",
     [
      "Ɛbɛyɛ sɛ ahɔhogyebea no bɛyɛ ma"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nsrahwɛfo bɛba",
   "lines": [
    [
     "A",
     "Ɛbɛyɛ sɛ nsrahwɛfo pii bɛba ha afe yi.",
     "It seems that many tourists will come here this year."
    ],
    [
     "B",
     "Aane. Safari betumi ayɛ nea ɛtwe nsrahwɛ ba Afrika paa na ɛno nti na nsrahwɛfo pii ba hɔ.",
     "Yes. Safaris are perhaps the greatest tourist draw in Africa, and that is why many visitors come."
    ],
    [
     "A",
     "Ɛbɛyɛ sɛ ahɔhogyebea no bɛyɛ ma.",
     "It seems that the hotel will be full."
    ],
    [
     "B",
     "Ɛda adi sɛ ɛbɛyɛ ma.",
     "It is clear that it will be full."
    ],
    [
     "A",
     "Ɛnde ɛsɛ sɛ yɛyɛ ntɛm.",
     "Then we must hurry."
    ],
    [
     "B",
     "Ɛyɛ nokorɛ.",
     "That is true."
    ]
   ],
   "qs": [
    {
     "q": "Why do many visitors come to Africa, according to B?",
     "a": [
      "safaris",
      "because of safaris"
     ]
    },
    {
     "q": "What do they conclude about the hotel?",
     "a": [
      "it will be full",
      "that it will be full"
     ]
    }
   ]
  }
 }
]);
