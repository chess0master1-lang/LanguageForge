import { advBlock } from './_adv.js';

// Turkmen B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TK = advBlock('tk', 25, [
 {
  "level": "A2",
  "title": "Ol nähili? Describing people and places",
  "goal": "Describe what a person or place is like and say where someone lives.",
  "can": [
   "Describe people with örän uzyn, owadan, garry däl",
   "Say where someone lives with şäherde ýaşaýar",
   "Check a description with şeýle dälmi?"
  ],
  "words": [
   [
    "uzyn",
    "tall, long",
    "adj"
   ],
   [
    "owadan",
    "beautiful",
    "adj"
   ],
   [
    "garry",
    "old (of people)",
    "adj"
   ],
   [
    "ýaş",
    "young",
    "adj"
   ],
   [
    "ýetginjek",
    "teenage",
    "adj"
   ],
   [
    "örän",
    "very",
    "adv"
   ],
   [
    "gaty",
    "very, really",
    "adv"
   ],
   [
    "şäherde",
    "in the city",
    "phrase"
   ],
   [
    "ýaşaýar",
    "lives",
    "v"
   ],
   [
    "akylly",
    "clever",
    "adj"
   ],
   [
    "şeýle dälmi",
    "isn't it so? (tag question)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Describing with adjectives and saying where someone lives",
   "summary": "An adjective can stand as the whole predicate: Ol oglan örän uzyn! (That guy is so tall!)",
   "body": [
    "In the present tense Turkmen needs no verb for \"is\" when you describe someone: the adjective simply ends the sentence. Compare **Bu örän owadan.** (It's really gorgeous.) and **Ol oglan örän uzyn!** (That guy is so tall!).",
    "Words like **ol** (that) and adjectives come before the noun they describe, as Turkmen always puts the describing word first. In **Tomuň ýetginjek ýaşly gyzy bar.** (Tom has a teenage daughter.) the words **ýetginjek ýaşly** come before **gyzy**.",
    "To make a description stronger, put **örän** or **gaty** (very) before the adjective. To deny it, put **däl** after it: **Men gaty garry däl** (I'm not that old!). **Gaty** also works with a verb: **Gije gaty sowuk bolýar** (During the night it's very cold).",
    "To say where someone lives, add the location ending **-da / -de** to the place and finish with **ýaşaýar**: **Ol şäherde ýaşaýar.** (He lives in the city.) The verb ending changes with the person: **Biz öýde ýaşaýarys.** (We live in a house.)",
    "To check that a description is right, add **şeýle dälmi?** (isn't it so?) at the end: **Ol öz otagynda, şeýle dälmi?** (He's in his bedroom, isn't he?)"
   ],
   "ex": [
    [
     "Ol oglan örän uzyn!",
     "That guy is so tall!"
    ],
    [
     "Bu örän owadan.",
     "It's really gorgeous."
    ],
    [
     "Men gaty garry däl",
     "I'm not that old!"
    ],
    [
     "Ol şäherde ýaşaýar.",
     "He lives in the city."
    ],
    [
     "Tomuň ýetginjek ýaşly gyzy bar.",
     "Tom has a teenage daughter."
    ],
    [
     "Ol öz otagynda, şeýle dälmi?",
     "He's in his bedroom, isn't he?"
    ]
   ],
   "drills": [
    [
     "Say in Turkmen: That guy is so tall!",
     [
      "Ol oglan örän uzyn!"
     ]
    ],
    [
     "Say in Turkmen: He lives in the city.",
     [
      "Ol şäherde ýaşaýar."
     ]
    ],
    [
     "Say in Turkmen: I'm not that old!",
     [
      "Men gaty garry däl"
     ]
    ],
    [
     "Say in Turkmen: It's really gorgeous.",
     [
      "Bu örän owadan."
     ]
    ],
    [
     "Say in Turkmen: Tom has a teenage daughter.",
     [
      "Tomuň ýetginjek ýaşly gyzy bar."
     ]
    ],
    [
     "Say in Turkmen: We live in a house.",
     [
      "Biz öýde ýaşaýarys."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tomuň ejesi",
   "lines": [
    [
     "A",
     "Ol owadanmy?",
     "Is she beautiful?"
    ],
    [
     "B",
     "Hawa, ol örän owadan.",
     "Yes, she is very beautiful."
    ],
    [
     "A",
     "Ol nirede ýaşaýar?",
     "Where does she live?"
    ],
    [
     "B",
     "Ol şäherde ýaşaýar.",
     "She lives in the city."
    ],
    [
     "A",
     "Ol garry däl, şeýle dälmi?",
     "She isn't old, is she?"
    ],
    [
     "B",
     "Hawa, ol ýaş, emma ol örän akylly.",
     "Yes, she is young, but she is very clever."
    ]
   ],
   "qs": [
    {
     "q": "Where does the woman live?",
     "a": [
      "In the city",
      "the city"
     ]
    },
    {
     "q": "Is she old?",
     "a": [
      "No, she is young",
      "No"
     ]
    }
   ]
  },
  "text": {
   "title": "Meri we onuň gyzy",
   "kind": "Story",
   "paras": [
    [
     "Meri Tomuň ejesi. Ol şäherde ýaşaýar. Ol örän owadan.",
     "Mary is Tom's mother. She lives in the city. She is very beautiful."
    ],
    [
     "Tomuň ýetginjek ýaşly gyzy bar. Ol gyz örän uzyn. Ol her gün mekdebe gidýär.",
     "Tom has a teenage daughter. The girl is very tall. She goes to school every day."
    ],
    [
     "Şäher uly we owadan. Gije gaty sowuk bolýar.",
     "The city is big and beautiful. During the night it's very cold."
    ]
   ],
   "qs": [
    {
     "q": "Who is Mary?",
     "a": [
      "Tom's mother",
      "Tom's mum"
     ]
    },
    {
     "q": "What is Tom's daughter like?",
     "a": [
      "Very tall",
      "tall"
     ]
    },
    {
     "q": "What is the city like at night?",
     "a": [
      "Very cold",
      "cold"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a person you know and the place where they live. Say what the person looks like, whether they are young or old, and where they live. End with one sentence about the place.",
   "sub": "A good answer names the person, uses two or three adjectives with örän or gaty, uses däl once, and says where the person lives with ýaşaýar.",
   "use": [
    "uzyn",
    "owadan",
    "ýaşaýar"
   ],
   "model": [
    "Meri Tomuň ejesi. Ol şäherde ýaşaýar. Ol örän owadan. Ol garry däl. Onuň gyzy örän uzyn.",
    "The model puts the adjective at the end with no verb, uses däl for a negative and places the person with şäherde ýaşaýar."
   ]
  }
 },
 {
  "level": "B1",
  "title": "… aýtdy: reporting what someone said",
  "goal": "Report what someone said, thought or hoped.",
  "can": [
   "Report statements with -dygyny / -digini aýtdy",
   "Report thoughts with … diýip pikir etdim",
   "Quote words with … diýip jogap berer"
  ],
  "words": [
   [
    "aýtdy",
    "said, told",
    "v"
   ],
   [
    "aýt",
    "tell (command)",
    "v"
   ],
   [
    "diýip",
    "saying (closes a quotation)",
    "particle"
   ],
   [
    "pikir etdim",
    "I thought",
    "phrase"
   ],
   [
    "umyt edýärin",
    "I hope",
    "phrase"
   ],
   [
    "eşitýärin",
    "I hear",
    "v"
   ],
   [
    "ýeke",
    "alone",
    "adj"
   ],
   [
    "geljekdigini",
    "that (he) will come",
    "phrase"
   ],
   [
    "satyn alandygyny",
    "that (she) bought",
    "phrase"
   ],
   [
    "bilmeýändigini",
    "that (he) does not know",
    "phrase"
   ],
   [
    "jogap berer",
    "will answer",
    "phrase"
   ],
   [
    "yzyna",
    "back",
    "adv"
   ],
   [
    "öýe",
    "home (to the house)",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Reported speech with -dygyny and diýip",
   "summary": "A reported statement is turned into a noun before aýtdy: Tom 2:30-a çenli öýe geljekdigini aýtdy. (Tom said he'd get home by 2:30.)",
   "body": [
    "To report what someone said, Turkmen turns the reported verb into a noun with **-dygy / -digi**, adds the object ending **-ny / -ni**, and puts **aýtdy** (said) last, as in a normal SOV sentence. In **Tom 2:30-a çenli öýe geljekdigini aýtdy.** (Tom said he'd get home by 2:30.) the future form **geljek** becomes **geljekdigini**.",
    "The tense of the reported verb is kept inside that noun form. Past: **Mary maňa Bostonda öý satyn alandygyny aýtdy.** (Mary told me she bought a house in Boston.) Present negative: **Tom maňa Maryýi gowy bilmeýändigini aýtdy.** (Tom told me he didn't know Mary very well.) The person who hears it goes in the dative: **maňa** (to me).",
    "For thoughts and hopes, Turkmen keeps the original words and closes them with **diýip**, then adds the verb of thinking: **Men Tom ýeke geler diýip pikir etdim.** (I thought Tom would come alone.) and **Yzyňa dolanyp gelersiň diýip umyt edýärin.** (I hope you'll return.)",
    "**Diýip** also marks a direct quotation: **Aleks \"Reňk\" diýip jogap berer.** (Alex will answer, \"Color!\") With **eşitýärin** (I hear) it reports news: **Sen adaty bolmadyk ep-esli zatlary edipsiň diýip eşitýärin.** (I hear you've done some pretty extreme stuff.)"
   ],
   "ex": [
    [
     "Tom 2:30-a çenli öýe geljekdigini aýtdy.",
     "Tom said he'd get home by 2:30."
    ],
    [
     "Mary maňa Bostonda öý satyn alandygyny aýtdy.",
     "Mary told me she bought a house in Boston."
    ],
    [
     "Tom maňa Maryýi gowy bilmeýändigini aýtdy.",
     "Tom told me he didn't know Mary very well."
    ],
    [
     "Men Tom ýeke geler diýip pikir etdim.",
     "I thought Tom would come alone."
    ],
    [
     "Aleks \"Reňk\" diýip jogap berer.",
     "Alex will answer, \"Color!\""
    ],
    [
     "Sen adaty bolmadyk ep-esli zatlary edipsiň diýip eşitýärin.",
     "I hear you've done some pretty extreme stuff."
    ]
   ],
   "drills": [
    [
     "Say in Turkmen: Tom said he'd get home by 2:30.",
     [
      "Tom 2:30-a çenli öýe geljekdigini aýtdy."
     ]
    ],
    [
     "Say in Turkmen: I thought Tom would come alone.",
     [
      "Men Tom ýeke geler diýip pikir etdim."
     ]
    ],
    [
     "Say in Turkmen: I thought I'd be fine.",
     [
      "Men gowy bolaryn diýip pikir etdim.",
      "Men ýagşy bolaryn diýip pikir etdim."
     ]
    ],
    [
     "Say in Turkmen: Mary told me she bought a house in Boston.",
     [
      "Mary maňa Bostonda öý satyn alandygyny aýtdy."
     ]
    ],
    [
     "Say in Turkmen: I hope you'll return.",
     [
      "Yzyňa dolanyp gelersiň diýip umyt edýärin."
     ]
    ],
    [
     "Say in Turkmen: Tell Mary she can't go.",
     [
      "Merä aýt, ol gidip bilenok."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tom haçan geljek?",
   "lines": [
    [
     "A",
     "Tom haçan yzyna geljek?",
     "When will Tom come back?"
    ],
    [
     "B",
     "Tom 2:30-a çenli öýe geljekdigini aýtdy.",
     "Tom said he'd get home by 2:30."
    ],
    [
     "A",
     "Mary nirede?",
     "Where is Mary?"
    ],
    [
     "B",
     "Mary maňa Bostonda öý satyn alandygyny aýtdy.",
     "Mary told me she bought a house in Boston."
    ],
    [
     "A",
     "Bä! Men Tom ýeke geler diýip pikir etdim.",
     "Wow! I thought Tom would come alone."
    ],
    [
     "B",
     "Ýok. Ol Meri bilen geler.",
     "No. He will come with Mary."
    ],
    [
     "A",
     "Gowy! Tom seni ýene görmäge şat bolar.",
     "Fine! Tom is going to be happy to see you again."
    ]
   ],
   "qs": [
    {
     "q": "By what time will Tom get home?",
     "a": [
      "By 2:30",
      "by half past two"
     ]
    },
    {
     "q": "What did Mary buy?",
     "a": [
      "A house in Boston",
      "a house"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Eýýäm, entegem, hiç haçan: experiences and results",
  "goal": "Talk about what has or has never happened, what is already done and what still has not happened.",
  "can": [
   "Say never with hiç haçan … -ip görmedi",
   "Ask about experience with heý öň …?",
   "Use eýýäm (already) and entegem … -enok (still not)"
  ],
  "words": [
   [
    "eýýäm",
    "already",
    "adv"
   ],
   [
    "entegem",
    "still (with a negative: not yet)",
    "adv"
   ],
   [
    "hiç haçan",
    "never",
    "adv"
   ],
   [
    "öň",
    "before",
    "adv"
   ],
   [
    "heý",
    "ever",
    "particle"
   ],
   [
    "oýnap görmedi",
    "has never played (tried playing)",
    "phrase"
   ],
   [
    "okap çykdy",
    "read through",
    "phrase"
   ],
   [
    "ilkinji gezek",
    "for the first time",
    "phrase"
   ],
   [
    "şikaýat",
    "complaint",
    "n"
   ],
   [
    "ýaşadym",
    "I lived",
    "v"
   ],
   [
    "gelenok",
    "has not come",
    "v"
   ],
   [
    "garañky",
    "dark",
    "adj"
   ],
   [
    "hemmesini",
    "all of them",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Experience, already and still not",
   "summary": "Hiç haçan with a negative verb means never: Ol hiç haçan golf sportuny oýnap görmedi. (He has never played golf.)",
   "body": [
    "To say someone has never done something, use **hiç haçan** with a negative verb. The pattern **-ip görmedi** (literally \"did not try doing\") stresses that it has never been experienced: **Ol hiç haçan golf sportuny oýnap görmedi.** (He has never played golf.)",
    "To ask whether something has ever happened, use **heý** (ever) and **öň** (before) with the same **-ip gör-** pattern: **Bu heý öň bolup görüpdimi?** (Has it ever happened before?) Where English says \"have lived\", Turkmen can use the plain past with **öň**: **Öň Kobede ýaşadym.** (I've lived in Kobe before.)",
    "**Eýýäm** means already: **Daşary eýýäm garañky.** (It's already dark outside.) **Men näme etmelidigimi eýýäm bilýän.** (I already know what I should do.) For something that still has not happened, use **entegem** with a negative present form in **-enok**: **Tom entegem yzyna gelenok** (Tom still hasn't returned).",
    "A result reached in full can be shown with **-ip çykdy**: **Semi ol kitaplaryñ hemmesini okap çykdy.** (Sami read all those books.) For a first experience, say **ilkinji gezek**: **Bu Tom we Merinyň iýmit barada ilkinji gezek şikaýat etmekleridir.** (This is the first time Tom and Mary have ever complained about the food.)"
   ],
   "ex": [
    [
     "Ol hiç haçan golf sportuny oýnap görmedi.",
     "He has never played golf."
    ],
    [
     "Bu heý öň bolup görüpdimi?",
     "Has it ever happened before?"
    ],
    [
     "Öň Kobede ýaşadym.",
     "I've lived in Kobe before."
    ],
    [
     "Daşary eýýäm garañky.",
     "It's already dark outside."
    ],
    [
     "Tom entegem yzyna gelenok",
     "Tom still hasn't returned."
    ],
    [
     "Semi ol kitaplaryñ hemmesini okap çykdy.",
     "Sami read all those books."
    ]
   ],
   "drills": [
    [
     "Say in Turkmen: He has never played golf.",
     [
      "Ol hiç haçan golf sportuny oýnap görmedi."
     ]
    ],
    [
     "Say in Turkmen: I've lived in Kobe before.",
     [
      "Öň Kobede ýaşadym."
     ]
    ],
    [
     "Say in Turkmen: It's already dark outside.",
     [
      "Daşary eýýäm garañky."
     ]
    ],
    [
     "Say in Turkmen: Tom still hasn't returned.",
     [
      "Tom entegem yzyna gelenok",
      "Tom entegem yzyna gaýdyp gelenok"
     ]
    ],
    [
     "Say in Turkmen: Has it ever happened before?",
     [
      "Bu heý öň bolup görüpdimi?"
     ]
    ],
    [
     "Say in Turkmen: Sami read all those books.",
     [
      "Semi ol kitaplaryñ hemmesini okap çykdy."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ilkinji gezek",
   "lines": [
    [
     "A",
     "Bu heý öň bolup görüpdimi?",
     "Has it ever happened before?"
    ],
    [
     "B",
     "Ýok. Bu Tom we Merinyň iýmit barada ilkinji gezek şikaýat etmekleridir.",
     "No. This is the first time Tom and Mary have ever complained about the food."
    ],
    [
     "A",
     "Tom nirede?",
     "Where is Tom?"
    ],
    [
     "B",
     "Tom entegem yzyna gelenok.",
     "Tom still hasn't returned."
    ],
    [
     "A",
     "Semi näme etdi?",
     "What did Sami do?"
    ],
    [
     "B",
     "Semi ol kitaplaryñ hemmesini okap çykdy.",
     "Sami read all those books."
    ],
    [
     "A",
     "Daşary eýýäm garañky.",
     "It's already dark outside."
    ],
    [
     "B",
     "Hawa. Men näme etmelidigimi eýýäm bilýän.",
     "Yes. I already know what I should do."
    ]
   ],
   "qs": [
    {
     "q": "Have Tom and Mary complained about the food before?",
     "a": [
      "No",
      "No, it is the first time"
     ]
    },
    {
     "q": "Has Tom come back yet?",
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
  "title": "Her gün, adatça, kä wagt: habits and frequency",
  "goal": "Describe daily habits, how often things happen and what no longer happens.",
  "can": [
   "Say how often with her gün, adatça, hemişe, kä wagt",
   "Say never with hiçhaçan … -enok",
   "Say no longer with mundan beýläk … däl"
  ],
  "words": [
   [
    "her gün",
    "every day",
    "phrase"
   ],
   [
    "adatça",
    "usually",
    "adv"
   ],
   [
    "hemişe",
    "always",
    "adv"
   ],
   [
    "kä wagt",
    "sometimes",
    "phrase"
   ],
   [
    "günde",
    "daily, every day",
    "adv"
   ],
   [
    "hiçhaçan",
    "never",
    "adv"
   ],
   [
    "henizem",
    "still",
    "adv"
   ],
   [
    "mundan beýläk",
    "any more, from now on",
    "phrase"
   ],
   [
    "saglykly",
    "healthy",
    "adj"
   ],
   [
    "günortanlyk nahary",
    "lunch",
    "phrase"
   ],
   [
    "küýseýärin",
    "I long for, I miss",
    "v"
   ],
   [
    "süle ýarmasyny",
    "oatmeal (as object)",
    "phrase"
   ],
   [
    "göz-gulak bolýaryn",
    "I keep an eye on",
    "phrase"
   ],
   [
    "mekdebe",
    "to school",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Habits with the present tense and frequency words",
   "summary": "The present tense with a frequency word describes a habit: Men her gün mekdebe gidýärin. (I go to school every day.)",
   "body": [
    "Turkmen uses the ordinary present tense in **-ýär** for habits, with a frequency word placed before the verb: **Men her gün mekdebe gidýärin.** (I go to school every day.) **Men süle ýarmasyny günde iýýän.** (I eat oatmeal every day.)",
    "Other frequency words go in the same place: **Men hemişe Toma göz-gulak bolýaryn.** (I always keep an eye on Tom.) **Kä wagt öýi küýseýärin.** (I get homesick sometimes.) **Adatça** (usually) combines with **-jak bolýaryn** (try to): **Men adatça saglykly günortanlyk nahary iýjek bolýaryn.** (I usually try to eat a healthy lunch.)",
    "For never, **hiçhaçan** goes with a negative verb, and other words can be made negative too: **Tom hiçhaçan hiç ýere gidenok.** (Tom never walks anywhere.) Here **hiç ýere** (anywhere) and the negative ending **-enok** all point the same way.",
    "To ask whether a habit continues, use **henizem** (still): **Henizem tennis oýnaýarmysyňyz.** (Do you still play tennis?) To say something no longer holds, use **mundan beýläk** with **däl**: **Mundan beýläk men seniñ mugallymyñ däl.** (I'm not your teacher anymore.)"
   ],
   "ex": [
    [
     "Men her gün mekdebe gidýärin.",
     "I go to school every day."
    ],
    [
     "Men adatça saglykly günortanlyk nahary iýjek bolýaryn.",
     "I usually try to eat a healthy lunch."
    ],
    [
     "Men hemişe Toma göz-gulak bolýaryn.",
     "I always keep an eye on Tom."
    ],
    [
     "Kä wagt öýi küýseýärin.",
     "I get homesick sometimes."
    ],
    [
     "Tom hiçhaçan hiç ýere gidenok.",
     "Tom never walks anywhere."
    ],
    [
     "Mundan beýläk men seniñ mugallymyñ däl.",
     "I'm not your teacher anymore."
    ]
   ],
   "drills": [
    [
     "Say in Turkmen: I go to school every day.",
     [
      "Men her gün mekdebe gidýärin."
     ]
    ],
    [
     "Say in Turkmen: I usually try to eat a healthy lunch.",
     [
      "Men adatça saglykly günortanlyk nahary iýjek bolýaryn."
     ]
    ],
    [
     "Say in Turkmen: I get homesick sometimes.",
     [
      "Kä wagt öýi küýseýärin."
     ]
    ],
    [
     "Say in Turkmen: I eat oatmeal every day.",
     [
      "Men süle ýarmasyny günde iýýän."
     ]
    ],
    [
     "Say in Turkmen: I'm not your teacher anymore.",
     [
      "Mundan beýläk men seniñ mugallymyñ däl."
     ]
    ],
    [
     "Say in Turkmen: I always keep an eye on Tom.",
     [
      "Men hemişe Toma göz-gulak bolýaryn."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Henizem tennis oýnaýarmysyňyz?",
   "lines": [
    [
     "A",
     "Henizem tennis oýnaýarmysyňyz?",
     "Do you still play tennis?"
    ],
    [
     "B",
     "Hawa, hepdede bir gezek.",
     "Yes, once a week."
    ],
    [
     "B",
     "Men adatça saglykly günortanlyk nahary iýjek bolýaryn.",
     "I usually try to eat a healthy lunch."
    ],
    [
     "A",
     "Men süle ýarmasyny günde iýýän.",
     "I eat oatmeal every day."
    ],
    [
     "A",
     "Kä wagt öýi küýseýärin.",
     "I get homesick sometimes."
    ],
    [
     "B",
     "Men hem.",
     "Me too."
    ]
   ],
   "qs": [
    {
     "q": "How often does B play tennis?",
     "a": [
      "Once a week",
      "once a week"
     ]
    },
    {
     "q": "What does A eat every day?",
     "a": [
      "Oatmeal",
      "oatmeal porridge"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your normal week. Say what you do every day, what you usually do, what you sometimes feel and what you always do for someone else.",
   "sub": "A good answer uses at least three frequency words (her gün, adatça, kä wagt, hemişe) in the right place before the verb, all in the present tense.",
   "use": [
    "her gün",
    "adatça",
    "kä wagt"
   ],
   "model": [
    "Men her gün mekdebe gidýärin. Men adatça saglykly günortanlyk nahary iýjek bolýaryn. Men süle ýarmasyny günde iýýän. Kä wagt öýi küýseýärin. Men hemişe Toma göz-gulak bolýaryn.",
    "The model keeps every habit in the present tense and places each frequency word before the verb."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ilki bilen, soň: telling events in order",
  "goal": "Tell a short story in the order things happened, saying what came first, before and after.",
  "can": [
   "Order events with ilki bilen and soň",
   "Say before and after with -dan öň / -dan soň",
   "Say when with -anda / -ende and after with -ansoň"
  ],
  "words": [
   [
    "ilki bilen",
    "first, first of all",
    "phrase"
   ],
   [
    "soň",
    "then, later, after",
    "adv"
   ],
   [
    "agşam nahary",
    "dinner",
    "phrase"
   ],
   [
    "ýarym sagat",
    "half an hour",
    "phrase"
   ],
   [
    "gulplady",
    "locked",
    "v"
   ],
   [
    "gitdi",
    "went",
    "v"
   ],
   [
    "başlanda",
    "when (it) began",
    "v"
   ],
   [
    "gutaransoň",
    "after (it) was over",
    "v"
   ],
   [
    "uruş",
    "war",
    "n"
   ],
   [
    "kiçijek",
    "little",
    "adj"
   ],
   [
    "gündeligine",
    "in (her) diary",
    "n"
   ],
   [
    "ýazdy",
    "wrote",
    "v"
   ],
   [
    "geldi",
    "came",
    "v"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events",
   "summary": "Ilki bilen marks the first event: Ol ilki bilen naharyny iýip boldy. (He finished his meal first.)",
   "body": [
    "**Ilki bilen** (first of all) marks the first step of a story: **Ol ilki bilen naharyny iýip boldy.** (He finished his meal first.) **Soň** (then) introduces the next step. Two actions done one after another can simply be joined with **we**: **Anna mekdebiň gapysyny gulplady we öýüne gitdi** (Anne locked the school door and went home).",
    "Turkmen uses postpositions, not prepositions. **Öň** (before) and **soň** (after) follow a noun in the ablative **-dan / -den**: **Tom edil agşam naharyndan öň geldi.** (Tom came just before dinner.) **Tom,Marydan ýarym sagat soň geldi.** (Tom got here half an hour after Mary did.)",
    "To say \"when\" something happened, add **-anda / -ende** to the verb: **Uruş başlanda Tom kiçijek çagady.** (When the war began, Tom was a little kid.) The same ending appears in **Ulagym döwülende, meniň Bostona ýetmäge ýarty ýolum galypdy.** (I was halfway to Boston when my car broke down.)",
    "To say \"after\" something was finished, add **-ansoň** to the verb: **Fransiýa kampaniýasy gutaransoň, Germaniýa Britaniýa adasyny basyp almaga taýýarlanyp ugrady.** (With the battle for France over, Germany began to get ready to invade the island of Britain.)"
   ],
   "ex": [
    [
     "Ol ilki bilen naharyny iýip boldy.",
     "He finished his meal first."
    ],
    [
     "Tom edil agşam naharyndan öň geldi.",
     "Tom came just before dinner."
    ],
    [
     "Tom,Marydan ýarym sagat soň geldi.",
     "Tom got here a half an hour after Mary did."
    ],
    [
     "Anna mekdebiň gapysyny gulplady we öýüne gitdi",
     "Anne locked the school door and went home."
    ],
    [
     "Uruş başlanda Tom kiçijek çagady.",
     "When the war began, Tom was a little kid."
    ],
    [
     "Fransiýa kampaniýasy gutaransoň, Germaniýa Britaniýa adasyny basyp almaga taýýarlanyp ugrady.",
     "With the battle for France over, Germany began to get ready to invade the island of Britain."
    ]
   ],
   "drills": [
    [
     "Say in Turkmen: Tom came just before dinner.",
     [
      "Tom edil agşam naharyndan öň geldi."
     ]
    ],
    [
     "Say in Turkmen: Anne locked the school door and went home.",
     [
      "Anna mekdebiň gapysyny gulplady we öýüne gitdi"
     ]
    ],
    [
     "Say in Turkmen: When the war began, Tom was a little kid.",
     [
      "Uruş başlanda Tom kiçijek çagady."
     ]
    ],
    [
     "Say in Turkmen: He finished his meal first.",
     [
      "Ol ilki bilen naharyny iýip boldy."
     ]
    ],
    [
     "Say in Turkmen: Tom got here half an hour after Mary did.",
     [
      "Tom,Marydan ýarym sagat soň geldi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Düýn näme etdiň?",
   "lines": [
    [
     "A",
     "Düýn näme etdiň?",
     "What did you do yesterday?"
    ],
    [
     "B",
     "Ilki bilen bir kitap okadym.",
     "First I read a book."
    ],
    [
     "B",
     "Soň Tomy telewizorda gördüm.",
     "Then I saw Tom on TV."
    ],
    [
     "A",
     "Tom haçan geldi?",
     "When did Tom come?"
    ],
    [
     "B",
     "Tom edil agşam naharyndan öň geldi.",
     "Tom came just before dinner."
    ],
    [
     "A",
     "Mary hem geldimi?",
     "Did Mary come too?"
    ],
    [
     "B",
     "Hawa. Tom,Marydan ýarym sagat soň geldi.",
     "Yes. Tom got here half an hour after Mary did."
    ]
   ],
   "qs": [
    {
     "q": "What did B do first?",
     "a": [
      "Read a book",
      "B read a book"
     ]
    },
    {
     "q": "Who arrived first, Tom or Mary?",
     "a": [
      "Mary",
      "Mary arrived first"
     ]
    }
   ]
  },
  "text": {
   "title": "Annanyň güni",
   "kind": "Story",
   "paras": [
    [
     "Anna mekdebiň gapysyny gulplady we öýüne gitdi. Ol ilki bilen naharyny iýip boldy.",
     "Anne locked the school door and went home. First she finished her meal."
    ],
    [
     "Soň ol gündeligine bir zat ýazdy. Daşary eýýäm garañky.",
     "Then she wrote something in her diary. It is already dark outside."
    ],
    [
     "Tom edil agşam naharyndan öň geldi. Ol gyz örän şat boldy.",
     "Tom came just before dinner. The girl was very happy."
    ]
   ],
   "qs": [
    {
     "q": "What did Anne do before going home?",
     "a": [
      "She locked the school door",
      "locked the door"
     ]
    },
    {
     "q": "What did she do after her meal?",
     "a": [
      "She wrote in her diary",
      "wrote something in her diary"
     ]
    },
    {
     "q": "When did Tom come?",
     "a": [
      "Just before dinner",
      "before dinner"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "… bolan bolsadym: wishes and the unreal past",
  "goal": "Express wishes and regrets about the past and say what you would do in someone else's place.",
  "can": [
   "Express past regret with -an bolsadym / -an bolsadyñ",
   "Say what you would like or do with -ardym: islärdim, gaýdardym",
   "Give advice with seniň deregiňe bolan bolsadym"
  ],
  "words": [
   [
    "islärdim",
    "I would like (to)",
    "v"
   ],
   [
    "bolan bolsadym",
    "I wish I had been; if I had been",
    "phrase"
   ],
   [
    "aýdan bolsadyñ",
    "I wish you had told",
    "phrase"
   ],
   [
    "deregiňe",
    "in your place",
    "n"
   ],
   [
    "irräk",
    "earlier",
    "adv"
   ],
   [
    "gaýdardym",
    "I would leave",
    "v"
   ],
   [
    "uzynrak",
    "taller",
    "adj"
   ],
   [
    "isleýärdi",
    "wished, wanted",
    "v"
   ],
   [
    "betbagtçylyk",
    "tragedy",
    "n"
   ],
   [
    "bolardy",
    "would be",
    "v"
   ],
   [
    "hakykaty",
    "the truth",
    "n"
   ],
   [
    "ýanynda",
    "with, beside (him or her)",
    "postp"
   ],
   [
    "galmak",
    "to stay",
    "v"
   ]
  ],
  "grammar": {
   "title": "Unreal wishes and would",
   "summary": "A past participle with bolsadym expresses a regret: Şol wagt onuň ýanynda bolan bolsadym. (I wish I had been with her then.)",
   "body": [
    "To wish that something had been different in the past, use the participle in **-an** followed by **bolsadym** (for I): **Şol wagt onuň ýanynda bolan bolsadym.** (I wish I had been with her then.) The person ending changes for you: **Sen ol wagt maña hakykaty aýdan bolsadyñ.** (I wish you'd told me the truth then.)",
    "The ending **-ardy / -ärdi** with a person ending means would: **Men seniň bilen galmak islärdim.** (I wish I could stay with you.) **Bu betbagtçylyk bolardy.** (That would be a tragedy.)",
    "The same two parts combine to give advice: **Men seniň deregiňe bolan bolsadym, men irräk gaýdardym** (I would leave early if I were you). The first clause sets up the unreal situation (**seniň deregiňe**, in your place); the second says what would follow.",
    "The negative uses **-ma / -me** in both parts: **Pul üçin bolmasady etmezdik.** (Had it not been for the money, we would not have succeeded.)",
    "To report someone else's wish, use a verbal noun in **-magy / -megi** with **isleýärdi**: **Ol biraz uzynrak bolmagyny isleýärdi.** (He wished he were taller.)"
   ],
   "ex": [
    [
     "Men seniň bilen galmak islärdim.",
     "I wish I could stay with you."
    ],
    [
     "Şol wagt onuň ýanynda bolan bolsadym.",
     "I wish I had been with her then."
    ],
    [
     "Sen ol wagt maña hakykaty aýdan bolsadyñ.",
     "I wish you'd told me the truth then."
    ],
    [
     "Men seniň deregiňe bolan bolsadym, men irräk gaýdardym",
     "I would leave earlier if I were you."
    ],
    [
     "Ol biraz uzynrak bolmagyny isleýärdi.",
     "He wished he were taller."
    ],
    [
     "Bu betbagtçylyk bolardy.",
     "That would be a tragedy."
    ]
   ],
   "drills": [
    [
     "Say in Turkmen: I wish I could stay with you.",
     [
      "Men seniň bilen galmak islärdim."
     ]
    ],
    [
     "Say in Turkmen: I wish I had been with her then.",
     [
      "Şol wagt onuň ýanynda bolan bolsadym."
     ]
    ],
    [
     "Say in Turkmen: I wish you'd told me the truth then.",
     [
      "Sen ol wagt maña hakykaty aýdan bolsadyñ."
     ]
    ],
    [
     "Say in Turkmen: I would leave earlier if I were you.",
     [
      "Men seniň deregiňe bolan bolsadym, men irräk gaýdardym"
     ]
    ],
    [
     "Say in Turkmen: He wished he were taller.",
     [
      "Ol biraz uzynrak bolmagyny isleýärdi."
     ]
    ],
    [
     "Say in Turkmen: That would be a tragedy.",
     [
      "Bu betbagtçylyk bolardy."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tom ýaryşy gazandy",
   "lines": [
    [
     "A",
     "Tom ýaryşy gazandy.",
     "Tom won the race."
    ],
    [
     "B",
     "Ajaýyp! Şol wagt onuň ýanynda bolan bolsadym.",
     "Wonderful! I wish I had been with him then."
    ],
    [
     "A",
     "Men hem. Men seniň bilen galmak islärdim, emma men gitmeli boldum.",
     "Me too. I would have liked to stay with you, but I had to go."
    ],
    [
     "B",
     "Sen ol wagt maña hakykaty aýdan bolsadyñ.",
     "I wish you'd told me the truth then."
    ],
    [
     "A",
     "Hawa, bilýärin.",
     "Yes, I know."
    ],
    [
     "B",
     "Gowy. Tom seni ýene görmäge şat bolar.",
     "Fine. Tom is going to be happy to see you again."
    ]
   ],
   "qs": [
    {
     "q": "Who won the race?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What does B wish about the race?",
     "a": [
      "That B had been with Tom then",
      "to have been with him"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Rugsat, haýyş, maslahat: reported requests and permission",
  "goal": "Report requests, permission, encouragement and advice, and read a short article about what lets and forces people to do things.",
  "can": [
   "Report a command with -malaryny aýt",
   "Report permission and encouragement with -mäge rugsat bermek and -mäge ruhlandyrmak",
   "Report a request with -megini soramak"
  ],
  "words": [
   [
    "rugsat",
    "permission",
    "n"
   ],
   [
    "ruhlandyrdyň",
    "you encouraged",
    "v"
   ],
   [
    "ruhlandyrýar",
    "inspires",
    "v"
   ],
   [
    "soradylar",
    "they asked",
    "v"
   ],
   [
    "goýbermedi",
    "did not let (them) go",
    "v"
   ],
   [
    "ençeme sapar",
    "many times",
    "phrase"
   ],
   [
    "maslahat",
    "advice, suggestion",
    "n"
   ],
   [
    "edilmelidigini",
    "what should be done",
    "phrase"
   ],
   [
    "taşlamalaryny",
    "(for them) to drop",
    "v"
   ],
   [
    "ir",
    "early",
    "adv"
   ],
   [
    "mejbur edýär",
    "forces",
    "phrase"
   ],
   [
    "mümkinçilik berýär",
    "allows, gives the opportunity",
    "phrase"
   ],
   [
    "niýetine",
    "(to) the intention",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting requests, permission and advice",
   "summary": "A reported permission uses the dative verbal noun: Tom bize buny etmäge rugsat berjekdigini aýtdy. (Tom said that he was going to allow us to do that.)",
   "body": [
    "To pass on a command, turn the commanded verb into **-malaryny** form and add **aýt** (tell): **Adamlaryňa ýaraglaryny taşlamalaryny aýt.** (Tell your men to drop their guns.) The people told go in the dative: **adamlaryňa** (to your men).",
    "Permission, encouragement and force take the dative verbal noun in **-mäge / -maga**: **Tom bize buny etmäge rugsat berjekdigini aýtdy.** (Tom said that he was going to allow us to do that.) **Sen bizi şony etmäge ruhlandyrdyň.** (You encouraged us to do that.) In the article below, **mejbur edýär** (forces) and **mümkinçilik berýär** (allows) work the same way.",
    "A reported request uses **-megini / -magyny** with **soramak** (ask), and the person asked takes **-dan / -den**: **Tom we Mery öýlerine ir goýbermegini Jondan ençeme sapar soradylar emma ol goýbermedi.** (Tom and Mary asked John many times to let them go home early, but he wouldn't let them.)",
    "To ask for advice, use **-melidigini** (what should be done) with **aýdyň**: **Näme edilmelidigini maňa aýdyň.** (Tell me what should be done.) To decline to give advice: **Aslynda, men hiç zat maslahat beremok.** (Actually, I'm not suggesting anything.)"
   ],
   "ex": [
    [
     "Adamlaryňa ýaraglaryny taşlamalaryny aýt.",
     "Tell your men to drop their guns."
    ],
    [
     "Tom bize buny etmäge rugsat berjekdigini aýtdy.",
     "Tom said that he was going to allow us to do that."
    ],
    [
     "Sen bizi şony etmäge ruhlandyrdyň.",
     "You encouraged us to do that."
    ],
    [
     "Tom we Mery öýlerine ir goýbermegini Jondan ençeme sapar soradylar emma ol goýbermedi.",
     "Tom and Mary asked John many times to let them go home early, but he wouldn't let them."
    ],
    [
     "Näme edilmelidigini maňa aýdyň.",
     "Tell me what should be done."
    ],
    [
     "Aslynda, men hiç zat maslahat beremok.",
     "Actually, I'm not suggesting anything."
    ]
   ],
   "drills": [
    [
     "Say in Turkmen: Tell your men to drop their guns.",
     [
      "Adamlaryňa ýaraglaryny taşlamalaryny aýt."
     ]
    ],
    [
     "Say in Turkmen: Tom said that he was going to allow us to do that.",
     [
      "Tom bize buny etmäge rugsat berjekdigini aýtdy."
     ]
    ],
    [
     "Say in Turkmen: You encouraged us to do that.",
     [
      "Sen bizi şony etmäge ruhlandyrdyň."
     ]
    ],
    [
     "Say in Turkmen: Tell me what should be done.",
     [
      "Näme edilmelidigini maňa aýdyň."
     ]
    ],
    [
     "Say in Turkmen: Actually, I'm not suggesting anything.",
     [
      "Aslynda, men hiç zat maslahat beremok."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Näme edilmeli?",
   "lines": [
    [
     "A",
     "Näme edilmelidigini maňa aýdyň.",
     "Tell me what should be done."
    ],
    [
     "B",
     "Aslynda, men hiç zat maslahat beremok.",
     "Actually, I'm not suggesting anything."
    ],
    [
     "A",
     "Tom bize buny etmäge rugsat berjekdigini aýtdy.",
     "Tom said that he was going to allow us to do that."
    ],
    [
     "B",
     "Gowy! Sen bizi şony etmäge ruhlandyrdyň.",
     "Fine! You encouraged us to do that."
    ],
    [
     "A",
     "Tom we Mery hem gelmeli.",
     "Tom and Mary should come too."
    ],
    [
     "B",
     "Olar öýlerine ir goýbermegini Jondan ençeme sapar soradylar emma ol goýbermedi.",
     "They asked John many times to let them go home early, but he wouldn't let them."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say he would do?",
     "a": [
      "Allow them to do it",
      "let them do it"
     ]
    },
    {
     "q": "Did John let Tom and Mary go home early?",
     "a": [
      "No",
      "No, he did not"
     ]
    }
   ]
  },
  "text": {
   "title": "Mümkinçilik berýär",
   "kind": "Article",
   "paras": [
    [
     "Täze tehnologiýalaryň peýda bolmagy bize ozal görülmedik beýni gurluşlaryny we prosesleri görmäge hem-de barlamaga mümkinçilik berýär. Beýni patologiýasy bilen özüňi alyp barşyň arasyndaky baglanyşyk alymlara öz barlaglarynda goldaw berýär.",
     "The rise of new technologies allows us to see and investigate brain structures and processes never seen before. The correlation between brain pathology and behaviour supports scientists in their research."
    ],
    [
     "Bu ukyplaryň hatarynda başga adamlaryň niýetine düşünmek wajypdyr. Ol bize fiziki hereketleriň ähtimal düşnüksizliklerini çözmäge mümkinçilik berýär.",
     "Among these abilities, understanding the intention of others is crucial. It allows us to resolve possible ambiguities of physical actions."
    ],
    [
     "Üstesine, blog ýazmak \"okuwçylary degre-daşyndaky dünýä has gowy göz ýetirmäge mejbur edýär.\" Diňleýjileriň gyzyklanmasyny saklamak zerurlygy okuwçylary akylly we gyzykly bolmaga ruhlandyrýar (Toto, 2004).",
     "Also blogging \"forces students to become more savvy about the world around them.\" The need to feed the interest of the audience inspires students to be clever and interesting (Toto, 2004)."
    ]
   ],
   "qs": [
    {
     "q": "What do new technologies allow us to do?",
     "a": [
      "See and investigate brain structures",
      "see and study brain structures and processes"
     ]
    },
    {
     "q": "Which ability is called crucial?",
     "a": [
      "Understanding the intention of others",
      "understanding other people's intentions"
     ]
    },
    {
     "q": "What does blogging force students to do?",
     "a": [
      "Become more savvy about the world around them",
      "understand the world around them better"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a colleague reporting what happened at a meeting: what you asked for, what permission was given, who encouraged you and what request was refused.",
   "sub": "A good answer reports at least one permission with -mäge rugsat bermek, one encouragement with -mäge ruhlandyrmak and one request with -megini soramak, keeping the reported verb before the main verb.",
   "use": [
    "rugsat",
    "ruhlandyrdyň",
    "ençeme sapar"
   ],
   "model": [
    "Näme edilmelidigini maňa aýdyň. Tom bize buny etmäge rugsat berjekdigini aýtdy. Sen bizi şony etmäge ruhlandyrdyň. Tom we Mery öýlerine ir goýbermegini Jondan ençeme sapar soradylar emma ol goýbermedi.",
    "The model reports a permission, an encouragement and a refused request, each with the dative or accusative verbal noun before the main verb."
   ]
  }
 }
]);
