import { advBlock } from './_adv.js';

// Minangkabau B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MIN_2 = advBlock('min', 32, [
 {
  "level": "A2",
  "title": "Ang jo dunsanak: informal and polite you",
  "goal": "Choose between ang (you, informal) and dunsanak (you, polite) and ask a favour politely.",
  "can": [
   "Say Ang talaik pai karajo to a friend",
   "Say Den sangko ang sedang flu",
   "Ask Buliah ndak wak bukak jendela? and say maaf bana yo"
  ],
  "words": [
   [
    "ang",
    "you (informal, to someone close)",
    "phrase"
   ],
   [
    "den",
    "I (informal)",
    "phrase"
   ],
   [
    "sangko",
    "to think, to suppose",
    "v"
   ],
   [
    "maaf",
    "sorry",
    "phrase"
   ],
   [
    "pinjam",
    "to borrow, to lend",
    "v"
   ],
   [
    "sedang",
    "currently, in the middle of",
    "adv"
   ],
   [
    "flu",
    "flu",
    "n"
   ],
   [
    "bisa",
    "can, to be able",
    "v"
   ]
  ],
  "grammar": {
   "title": "Two ways to say you: ang and dunsanak",
   "summary": "Minangkabau has more than one word for you, as in Ang talaik pai karajo (You were late for work).",
   "body": [
    "In the course sentences, a friendly remark to one person uses **ang**: **Ang talaik pai karajo.** (You were late for work.) The same word appears in **Den sangko ang sedang flu.** (I think you've got the flu), where the speaker calls himself **den**, the informal I.",
    "When the writer addresses a reader, visitor or stranger politely, the corpus uses **dunsanak** instead: **Dunsanak dijamin akan basah jikok manyubarangi jambatan atau bajalan di sapanjang jalan nan bakelok-kelok di dakek aia tajun.** (You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls.) Nothing else in the sentence changes: only the pronoun marks how close the speaker is to the listener.",
    "A request can also leave the pronoun out. **Bisa pinjam pitih 10.000 yen?** (Can you lend me 10,000 yen?) has no word for you at all, which fits the documented feature that subject pronouns are optional. Use **maaf bana yo.** (I'm so sorry.) to apologise, whoever you are speaking to.",
    "Learner note: this unit describes how the sentences in the course behave. Fine points of who may say ang to whom depend on age and family, and are awaiting native-speaker review."
   ],
   "ex": [
    [
     "Ang talaik pai karajo.",
     "You were late for work."
    ],
    [
     "Den sangko ang sedang flu.",
     "I think you've got the flu."
    ],
    [
     "Bisa pinjam pitih 10.000 yen?",
     "Can you lend me 10,000 yen?"
    ],
    [
     "Buliah ndak wak bukak jendela?",
     "Can I open the window?"
    ],
    [
     "maaf bana yo.",
     "I'm so sorry."
    ],
    [
     "Dunsanak dijamin akan basah jikok manyubarangi jambatan atau bajalan di sapanjang jalan nan bakelok-kelok di dakek aia tajun.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ]
   ],
   "drills": [
    [
     "Say in Minangkabau, to a friend: You were late for work.",
     [
      "Ang talaik pai karajo."
     ]
    ],
    [
     "Say in Minangkabau: I think you've got the flu.",
     [
      "Den sangko ang sedang flu."
     ]
    ],
    [
     "Say in Minangkabau: Can you lend me 10,000 yen?",
     [
      "Bisa pinjam pitih 10.000 yen?"
     ]
    ],
    [
     "Say in Minangkabau: Can I open the window?",
     [
      "Buliah ndak wak bukak jendela?"
     ]
    ],
    [
     "Say in Minangkabau: I'm so sorry.",
     [
      "maaf bana yo.",
      "Maaf bana yo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Talaik pai karajo",
   "lines": [
    [
     "A",
     "Ang talaik pai karajo.",
     "You were late for work."
    ],
    [
     "B",
     "maaf bana yo.",
     "I'm so sorry."
    ],
    [
     "A",
     "Den sangko ang sedang flu.",
     "I think you've got the flu."
    ],
    [
     "B",
     "Buliah ndak wak bukak jendela?",
     "Can I open the window?"
    ],
    [
     "A",
     "Lah tibonyo?",
     "Has he arrived yet?"
    ],
    [
     "B",
     "Hujan bana hari, inyo ka main golf juo.",
     "Even though it is raining, he will play golf."
    ]
   ],
   "qs": [
    {
     "q": "Who was late for work?",
     "a": [
      "The person A is speaking to",
      "B"
     ]
    },
    {
     "q": "What does A think is wrong with B?",
     "a": [
      "B has the flu",
      "the flu"
     ]
    },
    {
     "q": "Which word means you in A's first line?",
     "a": [
      "ang"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note of apology to a friend you kept waiting. Say that you were late, say that you are sorry, and say what you think is the matter. Then ask a polite favour, for example whether you may open a window. Use ang when you speak to your friend and keep the sentences short. Aim for about 80 to 100 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer uses ang for your friend, den for yourself, an apology with maaf, and one polite question.",
   "use": [
    "ang",
    "maaf"
   ],
   "model": [
    "Ang talaik pai karajo. maaf bana yo. Den sangko ang sedang flu. Buliah ndak wak bukak jendela?",
    "The model uses ang and den between friends, apologises with maaf, and ends with a polite question."
   ]
  },
  "situations": [
   {
    "prompt": "A close colleague of your own age arrives late again. Make a friendly remark to them that they were late.",
    "criteria": [
     "Addresses the colleague with the informal word for you",
     "Says they were late for work"
    ],
    "model": [
     "Ang talaik pai karajo.",
     "You were late for work."
    ],
    "evidence": [
     "Ang talaik pai karajo.",
     "You were late for work."
    ]
   },
   {
    "prompt": "You are writing a guide for visitors you do not know, warning them they will get wet at the waterfall bridge and trails.",
    "criteria": [
     "Addresses the reader with the polite pronoun rather than the informal one",
     "Says the reader is guaranteed to get wet"
    ],
    "model": [
     "Dunsanak dijamin akan basah jikok manyubarangi jambatan atau bajalan di sapanjang jalan nan bakelok-kelok di dakek aia tajun.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ],
    "evidence": [
     "Dunsanak dijamin akan basah jikok manyubarangi jambatan atau bajalan di sapanjang jalan nan bakelok-kelok di dakek aia tajun.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Rasmi jo indak resmi: formal and informal reporting",
  "goal": "Tell apart formal, official wording and informal, joking talk, and report official statements.",
  "can": [
   "Say Acara ulang taun rasmi dijadwalan untuak tanggal barikuiknyo, kecek patugeh",
   "Ask Ang ko sedang bagarah ato serius?",
   "Say Inyo manyabuikan kaba tu sabagai ota politik"
  ],
  "words": [
   [
    "rasmi",
    "official, formal",
    "adj"
   ],
   [
    "resmi",
    "official (variant spelling)",
    "adj"
   ],
   [
    "pihak bawajib",
    "the authorities",
    "phrase"
   ],
   [
    "sacaro umum",
    "publicly, in general",
    "phrase"
   ],
   [
    "acara",
    "event, programme",
    "n"
   ],
   [
    "ota",
    "chatter, idle talk",
    "n"
   ],
   [
    "serius",
    "serious",
    "adj"
   ],
   [
    "kaba",
    "news, rumour",
    "n"
   ],
   [
    "dijadwalan",
    "was scheduled",
    "v"
   ],
   [
    "mamastian",
    "to confirm",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal wording and informal talk",
   "summary": "Official events and statements are described with rasmi or resmi, as in Acara ulang taun rasmi dijadwalan untuak tanggal barikuiknyo (A formal anniversary event was scheduled for a later date).",
   "body": [
    "Announcements about events and authorities use official vocabulary and name the speaker at the end with kecek: **Acara ulang taun rasmi dijadwalan untuak tanggal barikuiknyo, kecek patugeh.** (A formal anniversary event was scheduled for a later date, officials said.) The verb **dijadwalan** is a di- form, so the doer is not named in the clause.",
    "A second example shows the same style: **Pihak bawajib sacaro satangah resmi lah mamastian panangkokan nan tajadi hari iko.** (Authorities said little officially beyond confirming today's arrest.) Note that the course texts spell the word both **rasmi** and **resmi**; treat them as variant spellings of one word.",
    "Informal talk is closer to the speaker. It addresses the listener with **ang** and asks directly: **Ang ko sedang bagarah ato serius katiko mangecek an ko?** (Are you joking or are you serious when you say this?) A speaker can also dismiss something as chatter: **Inyo manyabuikan kaba tu sabagai \"ota politik dan indak masuak aka\".** (He referred to the rumors as \"political chatter and silliness\".)",
    "Direct speech between people can open with **Sabananyo** (to be honest), as in **\"Sabananyo\", kato Dima. \"Aden sabana ndak ingek sia urang-urang tu...\"** Learner note: the register labels here describe the sentences in the course and are awaiting native-speaker review."
   ],
   "ex": [
    [
     "Acara ulang taun rasmi dijadwalan untuak tanggal barikuiknyo, kecek patugeh.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "Pihak bawajib sacaro satangah resmi lah mamastian panangkokan nan tajadi hari iko.",
     "Authorities said little officially beyond confirming today's arrest."
    ],
    [
     "Ang ko sedang bagarah ato serius katiko mangecek an ko?",
     "Are you joking or are you serious when you say this?"
    ],
    [
     "Inyo manyabuikan kaba tu sabagai \"ota politik dan indak masuak aka\".",
     "He referred to the rumors as \"political chatter and silliness\"."
    ],
    [
     "\"Sabananyo\", kato Dima. \"Aden sabana ndak ingek sia urang-urang tu...\"",
     "\"To be honest,\" said Dima. \"I really can't remember who they were...\""
    ]
   ],
   "drills": [
    [
     "Say in Minangkabau: A formal anniversary event was scheduled for a later date, officials said.",
     [
      "Acara ulang taun rasmi dijadwalan untuak tanggal barikuiknyo, kecek patugeh."
     ]
    ],
    [
     "Say in Minangkabau: Authorities said little officially beyond confirming today's arrest.",
     [
      "Pihak bawajib sacaro satangah resmi lah mamastian panangkokan nan tajadi hari iko."
     ]
    ],
    [
     "Say in Minangkabau, to a friend: Are you joking or are you serious when you say this?",
     [
      "Ang ko sedang bagarah ato serius katiko mangecek an ko?"
     ]
    ],
    [
     "Say in Minangkabau: He referred to the rumors as \"political chatter and silliness\".",
     [
      "Inyo manyabuikan kaba tu sabagai \"ota politik dan indak masuak aka\"."
     ]
    ],
    [
     "Say in Minangkabau: \"To be honest,\" said Dima. \"I really can't remember who they were...\"",
     [
      "\"Sabananyo\", kato Dima. \"Aden sabana ndak ingek sia urang-urang tu...\""
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kaba dari patugeh",
   "lines": [
    [
     "A",
     "Pihak bawajib sacaro satangah resmi lah mamastian panangkokan nan tajadi hari iko.",
     "Authorities said little officially beyond confirming today's arrest."
    ],
    [
     "B",
     "Ang ko sedang bagarah ato serius katiko mangecek an ko?",
     "Are you joking or are you serious when you say this?"
    ],
    [
     "A",
     "Sabananyo.",
     "To be honest."
    ],
    [
     "B",
     "Inyo manyabuikan kaba tu sabagai \"ota politik dan indak masuak aka\".",
     "He referred to the rumors as \"political chatter and silliness\"."
    ],
    [
     "A",
     "Acara ulang taun rasmi dijadwalan untuak tanggal barikuiknyo, kecek patugeh.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "B",
     "maaf bana yo.",
     "I'm so sorry."
    ]
   ],
   "qs": [
    {
     "q": "What did the authorities confirm?",
     "a": [
      "Today's arrest",
      "an arrest"
     ]
    },
    {
     "q": "Which of B's lines is a casual question to a friend?",
     "a": [
      "Are you joking or are you serious",
      "the joking or serious question"
     ]
    },
    {
     "q": "Who said the anniversary event was formal and rescheduled?",
     "a": [
      "Officials",
      "the officials"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message in two registers about the same news. First report it formally, as an official would, by naming an official source and using rasmi or resmi. Then write one informal line to a friend asking whether the news is a joke or serious, using ang. Aim for about 80 to 100 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer has one formal sentence that ends with kecek patugeh, one informal question with ang, and a closing remark such as Sabananyo.",
   "use": [
    "rasmi"
   ],
   "model": [
    "Acara ulang taun rasmi dijadwalan untuak tanggal barikuiknyo, kecek patugeh. Ang ko sedang bagarah ato serius katiko mangecek an ko? Sabananyo.",
    "The model puts the official source at the end of a formal sentence and then switches to a direct question to a friend."
   ]
  },
  "situations": [
   {
    "prompt": "A friend has just said something startling. Ask them directly whether they are joking or serious.",
    "criteria": [
     "Addresses the friend with the informal word for you",
     "Asks joking or serious in one question"
    ],
    "model": [
     "Ang ko sedang bagarah ato serius katiko mangecek an ko?",
     "Are you joking or are you serious when you say this?"
    ],
    "evidence": [
     "Ang ko sedang bagarah ato serius katiko mangecek an ko?",
     "Are you joking or are you serious when you say this?"
    ]
   },
   {
    "prompt": "You are writing an official news report that an anniversary event has been scheduled for a later date, and you name the source at the end.",
    "criteria": [
     "Uses the formal word for the event",
     "Ends by naming the speaker with the reporting word"
    ],
    "model": [
     "Acara ulang taun rasmi dijadwalan untuak tanggal barikuiknyo, kecek patugeh.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    "evidence": [
     "Acara ulang taun rasmi dijadwalan untuak tanggal barikuiknyo, kecek patugeh.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register in announcements: di- verbs and awak",
  "goal": "Recognise and use the formal register of announcements, with di- verbs and the impersonal awak, against direct address with dunsanak.",
  "can": [
   "Say Sabab kamatiannyo diumuman dek kanker saluran ampadu intrahepatik",
   "Say Pilot ko ditandoi sabagai Katuo Skuadron Dilokrit Pattavee",
   "Say Awak hanyo bisa mangiro-ngiro"
  ],
  "words": [
   [
    "labiah sahnyo",
    "more formally",
    "phrase"
   ],
   [
    "diumuman",
    "was announced",
    "v"
   ],
   [
    "ditandoi",
    "was identified",
    "v"
   ],
   [
    "disiarkan",
    "was broadcast",
    "v"
   ],
   [
    "dilaporan",
    "was reported",
    "v"
   ],
   [
    "awak",
    "one, people in general, we",
    "phrase"
   ],
   [
    "mangiro-ngiro",
    "to wonder, to guess",
    "v"
   ],
   [
    "manular",
    "to infect, to spread",
    "v"
   ],
   [
    "tasabuik",
    "the aforementioned",
    "adj"
   ],
   [
    "kacamehan",
    "concern, worry",
    "n"
   ],
   [
    "kamatiannyo",
    "his or her death",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal announcements: di- verbs, labiah sahnyo and awak",
   "summary": "Formal prose names events with di- verbs and no doer, as in Sabab kamatiannyo diumuman dek kanker saluran ampadu intrahepatik (The cause of death was announced as intrahepatic bile duct cancer).",
   "body": [
    "Official announcements prefer the di- passive, which puts the event first. **Sabab kamatiannyo diumuman dek kanker saluran ampadu intrahepatik.** (The cause of death was announced as intrahepatic bile duct cancer.) Compare **Pilot ko ditandoi sabagai Katuo Skuadron Dilokrit Pattavee.** (The pilot was identified as Squadron Leader Dilokrit Pattavee.) Neither sentence names who announced or identified.",
    "Formal writing can also restate a plain term in its technical or formal name with **atau labiah sahnyo** (or more formally): **Plu buruang, atau labiah sahnyo avian influenza, bisa manular ka buruang jo mamalia.** (Bird flu, or more formally avian influenza, can infect both birds and mammals.)",
    "Reports of what is known use **dilaporan** and similar forms: **Dilaporan bahaso kurang labiah 9400 rumah di wilayah tasabuik indak ado aia dan kurang labiah 100 indak ado listrik.** (It is reported that some 9400 homes in the region are without water and approximately 100 without electricity.)",
    "Impersonal speech uses **awak** for one or people in general: **Awak hanyo bisa mangiro-ngiro ka jadi apo papan ketik ko jikok tibo sasuatu nan labih baru.** (One can only wonder what the keyboard will become when something newer comes along.) By contrast, **dunsanak** speaks directly to the reader. Learner note: these register descriptions are awaiting native-speaker review."
   ],
   "ex": [
    [
     "Sabab kamatiannyo diumuman dek kanker saluran ampadu intrahepatik.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "Pilot ko ditandoi sabagai Katuo Skuadron Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "Plu buruang, atau labiah sahnyo avian influenza, bisa manular ka buruang jo mamalia.",
     "Bird flu, or more formally avian influenza, can infect both birds and mammals."
    ],
    [
     "Dilaporan bahaso kurang labiah 9400 rumah di wilayah tasabuik indak ado aia dan kurang labiah 100 indak ado listrik.",
     "It is reported that some 9400 homes in the region are without water and approximately 100 without electricity."
    ],
    [
     "Awak hanyo bisa mangiro-ngiro ka jadi apo papan ketik ko jikok tibo sasuatu nan labih baru.",
     "One can only wonder what the keyboard will become when something newer comes along."
    ]
   ],
   "drills": [
    [
     "Say in Minangkabau: The cause of death was announced as intrahepatic bile duct cancer.",
     [
      "Sabab kamatiannyo diumuman dek kanker saluran ampadu intrahepatik."
     ]
    ],
    [
     "Say in Minangkabau: The pilot was identified as Squadron Leader Dilokrit Pattavee.",
     [
      "Pilot ko ditandoi sabagai Katuo Skuadron Dilokrit Pattavee."
     ]
    ],
    [
     "Say in Minangkabau: Bird flu, or more formally avian influenza, can infect both birds and mammals.",
     [
      "Plu buruang, atau labiah sahnyo avian influenza, bisa manular ka buruang jo mamalia."
     ]
    ],
    [
     "Say in Minangkabau: It is reported that some 9400 homes in the region are without water and approximately 100 without electricity.",
     [
      "Dilaporan bahaso kurang labiah 9400 rumah di wilayah tasabuik indak ado aia dan kurang labiah 100 indak ado listrik."
     ]
    ],
    [
     "Say in Minangkabau: One can only wonder what the keyboard will become when something newer comes along.",
     [
      "Awak hanyo bisa mangiro-ngiro ka jadi apo papan ketik ko jikok tibo sasuatu nan labih baru."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Pangumuman rasmi",
   "lines": [
    [
     "A",
     "Pilot ko ditandoi sabagai Katuo Skuadron Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "B",
     "Sabab kamatiannyo diumuman dek kanker saluran ampadu intrahepatik.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "A",
     "maaf bana yo.",
     "I'm so sorry."
    ],
    [
     "B",
     "Dilaporan bahaso kurang labiah 9400 rumah di wilayah tasabuik indak ado aia dan kurang labiah 100 indak ado listrik.",
     "It is reported that some 9400 homes in the region are without water and approximately 100 without electricity."
    ],
    [
     "A",
     "Awak hanyo bisa mangiro-ngiro ka jadi apo papan ketik ko jikok tibo sasuatu nan labih baru.",
     "One can only wonder what the keyboard will become when something newer comes along."
    ],
    [
     "B",
     "Plu buruang, atau labiah sahnyo avian influenza, bisa manular ka buruang jo mamalia.",
     "Bird flu, or more formally avian influenza, can infect both birds and mammals."
    ]
   ],
   "qs": [
    {
     "q": "How was the pilot identified?",
     "a": [
      "As Squadron Leader Dilokrit Pattavee"
     ]
    },
    {
     "q": "What was announced as the cause of death?",
     "a": [
      "Intrahepatic bile duct cancer",
      "cancer"
     ]
    },
    {
     "q": "What does labiah sahnyo introduce?",
     "a": [
      "A more formal name",
      "the formal name"
     ]
    }
   ]
  },
  "text": {
   "title": "Basa jo pangumuman",
   "kind": "Article",
   "paras": [
    [
     "Plu buruang, atau labiah sahnyo avian influenza, bisa manular ka buruang jo mamalia. Ado kacamehan bahaso urang-urang sakik dapek manulaan labiah banyak urang malalui kagiatan saari-ari kok gajala plu tatap ringan.",
     "Bird flu, or more formally avian influenza, can infect both birds and mammals. There is concern that patients may continue to infect more people by going through their daily routines if the flu symptoms remain mild."
    ],
    [
     "Dilaporan bahaso kurang labiah 9400 rumah di wilayah tasabuik indak ado aia dan kurang labiah 100 indak ado listrik.",
     "It is reported that some 9400 homes in the region are without water and approximately 100 without electricity."
    ],
    [
     "Awak hanyo bisa mangiro-ngiro ka jadi apo papan ketik ko jikok tibo sasuatu nan labih baru.",
     "One can only wonder what the keyboard will become when something newer comes along."
    ]
   ],
   "qs": [
    {
     "q": "What is the formal name for bird flu in the first paragraph?",
     "a": [
      "Avian influenza"
     ]
    },
    {
     "q": "What was reported about homes in the region?",
     "a": [
      "Some 9400 homes had no water and about 100 had no electricity"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal announcement in the register of a news report. State one event with a di- verb and no named doer, give a formal name introduced by labiah sahnyo, and end with one impersonal remark using awak. Aim for about 100 to 120 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer has a di- sentence, a labiah sahnyo restatement, and an awak sentence, in an impersonal tone.",
   "use": [
    "diumuman",
    "labiah sahnyo",
    "awak"
   ],
   "model": [
    "Sabab kamatiannyo diumuman dek kanker saluran ampadu intrahepatik. Plu buruang, atau labiah sahnyo avian influenza, bisa manular ka buruang jo mamalia. Awak hanyo bisa mangiro-ngiro ka jadi apo papan ketik ko jikok tibo sasuatu nan labih baru.",
    "The model keeps an impersonal tone: a di- announcement, a formal rewording, and a general awak remark."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal article and want to give the technical name of bird flu right after the everyday name.",
    "criteria": [
     "Gives the plain term first",
     "Introduces the formal name with the formal restatement phrase"
    ],
    "model": [
     "Plu buruang, atau labiah sahnyo avian influenza, bisa manular ka buruang jo mamalia.",
     "Bird flu, or more formally avian influenza, can infect both birds and mammals."
    ],
    "evidence": [
     "Plu buruang, atau labiah sahnyo avian influenza, bisa manular ka buruang jo mamalia.",
     "Bird flu, or more formally avian influenza, can infect both birds and mammals."
    ]
   },
   {
    "prompt": "In a formal piece of writing, say impersonally that people in general can only wonder what the keyboard will become.",
    "criteria": [
     "Uses the impersonal word for one or people in general",
     "Does not address the reader directly"
    ],
    "model": [
     "Awak hanyo bisa mangiro-ngiro ka jadi apo papan ketik ko jikok tibo sasuatu nan labih baru.",
     "One can only wonder what the keyboard will become when something newer comes along."
    ],
    "evidence": [
     "Awak hanyo bisa mangiro-ngiro ka jadi apo papan ketik ko jikok tibo sasuatu nan labih baru.",
     "One can only wonder what the keyboard will become when something newer comes along."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Tolong diingek: formal advice and requests to dunsanak",
  "goal": "Write courteous formal advice to a reader with tolong, jikok and dunsanak.",
  "can": [
   "Say Tolong diingek karano dunsanak mangunjuangi pandan pakuburan massal",
   "Say Dalam satiok situasi, dunsanak paralu mamasan malalui talepon langsuang ka maskapai",
   "Say Dunsanak mungkin mambutuhannyo kalau nio bamalam di Sirena"
  ],
  "words": [
   [
    "diingek",
    "to be remembered, kept in mind",
    "v"
   ],
   [
    "mamasan",
    "to book, to reserve",
    "v"
   ],
   [
    "talabiah daulu",
    "in advance, beforehand",
    "phrase"
   ],
   [
    "surek izin",
    "permit",
    "phrase"
   ],
   [
    "maskapai",
    "airline",
    "n"
   ],
   [
    "panundaan",
    "postponement",
    "n"
   ],
   [
    "rumik",
    "tricky, complicated",
    "adj"
   ],
   [
    "mangunjuangi",
    "to visit",
    "v"
   ],
   [
    "mambutuhannyo",
    "to need it",
    "v"
   ],
   [
    "langsuang",
    "directly",
    "adv"
   ],
   [
    "sabalun",
    "before",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Courteous formal advice: tolong, paralu and dunsanak",
   "summary": "A formal request opens with tolong and addresses the reader as dunsanak, as in Tolong diingek karano dunsanak mangunjuangi pandan pakuburan massal (Please remember that you are essentially visiting a mass grave site).",
   "body": [
    "Formal advice to a reader is built from three signals. **Tolong diingek** (please remember) opens a request politely: **Tolong diingek karano dunsanak mangunjuangi pandan pakuburan massal, baitu juo jo situs nan maimpun jumlah populasi dunia nan hampia indak tahituang.** (Please remember that you are essentially visiting a mass grave site, as well as a site that has an almost incalculable meaning to a significant portion of the world's population.)",
    "Obligation is stated with **paralu** (must) and the polite pronoun **dunsanak**: **Dalam satiok situasi, dunsanak paralu mamasan malalui talepon langsuang ka maskapai.** (In all cases, you must book by phone directly with the airline.) A permit is a typical thing to arrange in advance: **Biasonyo surek izin harus dipasan talabiah daulu.** (Permits must be reserved in advance.)",
    "Possibility is hedged with **mungkin** (may) and conditions with **jikok** (if): **Jikok dunsanak mamasan panabangan dan akomodasinyo pado 2020 sabalun panundaan di umuman, dunsanak mungkin akan maadoki situasi nan rumik.** (If you booked your flights and accommodation for 2020 before the postponement was announced, you may have a tricky situation.) Compare the shorter **Dunsanak mungkin mambutuhannyo kalau nio bamalam di Sirena.** (You may need it if you want to stay overnight at Sirena.)",
    "Learner note: this unit describes the register of the course sentences, which come from travel advice. It is awaiting native-speaker review before any claim is made about letters or complaints."
   ],
   "ex": [
    [
     "Tolong diingek karano dunsanak mangunjuangi pandan pakuburan massal, baitu juo jo situs nan maimpun jumlah populasi dunia nan hampia indak tahituang.",
     "Please remember that you are essentially visiting a mass grave site, as well as a site that has an almost incalculable meaning to a significant portion of the world's population."
    ],
    [
     "Dalam satiok situasi, dunsanak paralu mamasan malalui talepon langsuang ka maskapai.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Biasonyo surek izin harus dipasan talabiah daulu.",
     "Permits must be reserved in advance."
    ],
    [
     "Dunsanak mungkin mambutuhannyo kalau nio bamalam di Sirena.",
     "You must have a permit to stay overnight at Sirena."
    ],
    [
     "Jikok dunsanak mamasan panabangan dan akomodasinyo pado 2020 sabalun panundaan di umuman, dunsanak mungkin akan maadoki situasi nan rumik.",
     "If you booked your flights and accommodation for 2020 before the postponement was announced, you may have a tricky situation."
    ]
   ],
   "drills": [
    [
     "Say in Minangkabau: Please remember that you are essentially visiting a mass grave site, as well as a site that has an almost incalculable meaning to a significant portion of the world's population.",
     [
      "Tolong diingek karano dunsanak mangunjuangi pandan pakuburan massal, baitu juo jo situs nan maimpun jumlah populasi dunia nan hampia indak tahituang."
     ]
    ],
    [
     "Say in Minangkabau: In all cases, you must book by phone directly with the airline.",
     [
      "Dalam satiok situasi, dunsanak paralu mamasan malalui talepon langsuang ka maskapai."
     ]
    ],
    [
     "Say in Minangkabau: Permits must be reserved in advance.",
     [
      "Biasonyo surek izin harus dipasan talabiah daulu."
     ]
    ],
    [
     "Say in Minangkabau: You may need it if you want to stay overnight at Sirena.",
     [
      "Dunsanak mungkin mambutuhannyo kalau nio bamalam di Sirena."
     ]
    ],
    [
     "Say in Minangkabau: If you booked your flights and accommodation for 2020 before the postponement was announced, you may have a tricky situation.",
     [
      "Jikok dunsanak mamasan panabangan dan akomodasinyo pado 2020 sabalun panundaan di umuman, dunsanak mungkin akan maadoki situasi nan rumik."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Surek izin",
   "lines": [
    [
     "A",
     "Biasonyo surek izin harus dipasan talabiah daulu.",
     "Permits must be reserved in advance."
    ],
    [
     "B",
     "Lah tibonyo?",
     "Has it arrived yet?"
    ],
    [
     "A",
     "Dunsanak mungkin mambutuhannyo kalau nio bamalam di Sirena.",
     "You may need it if you want to stay overnight at Sirena."
    ],
    [
     "B",
     "maaf bana yo.",
     "I'm so sorry."
    ],
    [
     "A",
     "Dalam satiok situasi, dunsanak paralu mamasan malalui talepon langsuang ka maskapai.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "B",
     "Tolong diingek.",
     "Please keep it in mind."
    ]
   ],
   "qs": [
    {
     "q": "When must permits be reserved?",
     "a": [
      "In advance",
      "beforehand"
     ]
    },
    {
     "q": "Where might the visitor need a permit?",
     "a": [
      "Sirena",
      "to stay overnight at Sirena"
     ]
    },
    {
     "q": "How must the booking be made?",
     "a": [
      "By phone directly with the airline",
      "by phone"
     ]
    }
   ]
  },
  "text": {
   "title": "Tolong diingek untuak pangunjuang",
   "kind": "Letter",
   "paras": [
    [
     "Jikok dunsanak mamasan panabangan dan akomodasinyo pado 2020 sabalun panundaan di umuman, dunsanak mungkin akan maadoki situasi nan rumik. Dalam satiok situasi, dunsanak paralu mamasan malalui talepon langsuang ka maskapai.",
     "If you booked your flights and accommodation for 2020 before the postponement was announced, you may have a tricky situation. In all cases, you must book by phone directly with the airline."
    ],
    [
     "Biasonyo surek izin harus dipasan talabiah daulu. Dunsanak mungkin mambutuhannyo kalau nio bamalam di Sirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ],
    [
     "Tolong diingek karano dunsanak mangunjuangi pandan pakuburan massal, baitu juo jo situs nan maimpun jumlah populasi dunia nan hampia indak tahituang.",
     "Please remember that you are essentially visiting a mass grave site, as well as a site that has an almost incalculable meaning to a significant portion of the world's population."
    ]
   ],
   "qs": [
    {
     "q": "Who must book directly with the airline?",
     "a": [
      "The reader",
      "you"
     ]
    },
    {
     "q": "What does the letter ask the visitor to remember?",
     "a": [
      "That they are visiting a mass grave site",
      "the meaning of the site"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal note of advice to a visitor, as a guide would. Open with tolong, give one obligation with paralu, mention something to arrange in advance, and hedge one point with mungkin. Address the reader as dunsanak throughout. Aim for about 120 to 150 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer addresses dunsanak consistently, uses tolong, paralu, talabiah daulu and mungkin, and keeps a courteous tone.",
   "use": [
    "talabiah daulu"
   ],
   "model": [
    "Tolong diingek karano dunsanak mangunjuangi pandan pakuburan massal, baitu juo jo situs nan maimpun jumlah populasi dunia nan hampia indak tahituang. Dalam satiok situasi, dunsanak paralu mamasan malalui talepon langsuang ka maskapai. Biasonyo surek izin harus dipasan talabiah daulu. Dunsanak mungkin mambutuhannyo kalau nio bamalam di Sirena.",
    "The model opens politely with tolong, states an obligation, then hedges with mungkin, addressing dunsanak throughout."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing courteous travel advice to a reader you do not know, asking them to bear in mind that they are visiting a mass grave site.",
    "criteria": [
     "Opens with the polite request word",
     "Addresses the reader with the polite pronoun"
    ],
    "model": [
     "Tolong diingek karano dunsanak mangunjuangi pandan pakuburan massal, baitu juo jo situs nan maimpun jumlah populasi dunia nan hampia indak tahituang.",
     "Please remember that you are essentially visiting a mass grave site, as well as a site that has an almost incalculable meaning to a significant portion of the world's population."
    ],
    "evidence": [
     "Tolong diingek karano dunsanak mangunjuangi pandan pakuburan massal, baitu juo jo situs nan maimpun jumlah populasi dunia nan hampia indak tahituang.",
     "Please remember that you are essentially visiting a mass grave site, as well as a site that has an almost incalculable meaning to a significant portion of the world's population."
    ]
   },
   {
    "prompt": "In formal travel advice to the reader, state that in every case they must book by phone directly with the airline.",
    "criteria": [
     "Addresses the reader with the polite pronoun",
     "States the obligation with the formal word for must"
    ],
    "model": [
     "Dalam satiok situasi, dunsanak paralu mamasan malalui talepon langsuang ka maskapai.",
     "In all cases, you must book by phone directly with the airline."
    ],
    "evidence": [
     "Dalam satiok situasi, dunsanak paralu mamasan malalui talepon langsuang ka maskapai.",
     "In all cases, you must book by phone directly with the airline."
    ]
   }
  ]
 }
]);
