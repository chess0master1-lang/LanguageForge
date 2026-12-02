import { advBlock } from './_adv.js';

// Kurdish (Kurmanji) B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KMR = advBlock('kmr', 25, [
 {
  "level": "A2",
  "title": "Bi çavên qehweyî: describing people and places",
  "goal": "Describe what a person looks like and say what a city is the capital of.",
  "can": [
   "Say what someone looks like with bi: Ew bi çavên qehweyî ye",
   "Describe a feature with a possessed noun: Porê wê kin e",
   "Say Parîs serbajarê Fransayê ye"
  ],
  "words": [
   [
    "qehweyî",
    "brown",
    "adj"
   ],
   [
    "şîn",
    "blue",
    "adj"
   ],
   [
    "kin",
    "short",
    "adj"
   ],
   [
    "sor",
    "red",
    "adj"
   ],
   [
    "pak",
    "pure, clean",
    "adj"
   ],
   [
    "lawaz",
    "weak",
    "adj"
   ],
   [
    "bihêz",
    "strong",
    "adj"
   ],
   [
    "xweşik",
    "nice, beautiful",
    "adj"
   ],
   [
    "kesayetîya",
    "the personality of",
    "n"
   ],
   [
    "serbajarê",
    "the capital of",
    "n"
   ],
   [
    "paytexta",
    "the capital of",
    "n"
   ],
   [
    "çavên",
    "the eyes of",
    "n"
   ],
   [
    "porê",
    "the hair of",
    "n"
   ],
   [
    "wêneyê",
    "the picture of",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing looks with bi and the ezafe",
   "summary": "Kurmanji describes looks with bi plus a feature: Ew bi çavên qehweyî ye means He has brown eyes.",
   "body": [
    "One way to describe a person is **bi** (with) + the feature + the verb to be. **Ew bi çavên qehweyî ye** is literally \"he is with brown eyes\", that is, He has brown eyes. In the same way **Tom bi porê sor e** means Tom has red hair.",
    "The feature is a noun joined to its adjective by the ezafe you already know: **por** becomes **porê** before an adjective (**porê sor**, red hair), and the plural **çav** becomes **çavên** (**çavên şîn**, blue eyes). The copula agrees with the person described: **Tom bi çavên şîn e**, but **Ew bi çavên qehweyî ye** after a vowel.",
    "A second pattern puts the owner after the feature and the adjective at the end: **Porê wê kin e** (Her hair is short, She has short hair) and **Dilê min lawaz e** (My heart is weak). For something a person has, use **heye**: **Dilek wê yê pak heye** (She has a pure heart).",
    "Places work the same way. **Parîs serbajarê Fransayê ye** means Paris is the capital of France: the country name takes **-ê** after the ezafe. **Bêrût paytexta Libnanê ye** uses the word **paytext** with the feminine ezafe **-a**."
   ],
   "ex": [
    [
     "Ew bi çavên qehweyî ye.",
     "He has brown eyes."
    ],
    [
     "Tom bi porê sor e.",
     "Tom has red hair."
    ],
    [
     "Porê wê kin e.",
     "She has short hair."
    ],
    [
     "Dilek wê yê pak heye.",
     "She has a pure heart."
    ],
    [
     "Parîs serbajarê Fransayê ye.",
     "Paris is the capital of France."
    ],
    [
     "Bêrût paytexta Libnanê ye.",
     "Beirut is the capital of Lebanon."
    ]
   ],
   "drills": [
    [
     "Say in Kurmanji: Tom has blue eyes.",
     [
      "Tom bi çavên şîn e."
     ]
    ],
    [
     "Say in Kurmanji: He has brown eyes.",
     [
      "Ew bi çavên qehweyî ye."
     ]
    ],
    [
     "Say in Kurmanji: She has short hair.",
     [
      "Porê wê kin e."
     ]
    ],
    [
     "Say in Kurmanji: Moscow is the capital of Russia.",
     [
      "Mosko serbajarê Rûsyayê ye."
     ]
    ],
    [
     "Say in Kurmanji: She has a strong personality.",
     [
      "kesayetîya wê bihêz e."
     ]
    ],
    [
     "Say in Kurmanji: My heart is weak.",
     [
      "Dilê min lawaz e."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ew kî ye?",
   "lines": [
    [
     "A",
     "Ew kî ye?",
     "Who is that?"
    ],
    [
     "B",
     "Ev hevalê min e. Navê wî Tom e.",
     "This is my friend. His name is Tom."
    ],
    [
     "A",
     "Tom bi porê sor e.",
     "Tom has red hair."
    ],
    [
     "B",
     "Belê, û ew bi çavên şîn e.",
     "Yes, and he has blue eyes."
    ],
    [
     "A",
     "Ev wêneyê Tom û pisîka wî ye?",
     "Is this a picture of Tom and his cat?"
    ],
    [
     "B",
     "Belê. Tom mamoste ye. Dilek wî yê pak heye.",
     "Yes. Tom is a teacher. He has a pure heart."
    ]
   ],
   "qs": [
    {
     "q": "What colour is Tom's hair?",
     "a": [
      "Red",
      "It is red"
     ]
    },
    {
     "q": "What is Tom's job?",
     "a": [
      "He is a teacher",
      "Teacher"
     ]
    }
   ]
  },
  "text": {
   "title": "My friend Tom",
   "kind": "Story",
   "paras": [
    [
     "Ev hevalê min e. Navê wî Tom e. Tom mamoste ye.",
     "This is my friend. His name is Tom. Tom is a teacher."
    ],
    [
     "Tom bi porê sor e û bi çavên şîn e. Dilek wî yê pak heye.",
     "Tom has red hair and blue eyes. He has a pure heart."
    ],
    [
     "Ev wêneyê Tom û pisîka wî ye. Tom bi sê sala ji min mezintir e, lê ji min kintir e.",
     "This is a picture of Tom and his cat. Tom is three years older than I am, but he's shorter than I am."
    ]
   ],
   "qs": [
    {
     "q": "What colour are Tom's eyes?",
     "a": [
      "Blue",
      "They are blue"
     ]
    },
    {
     "q": "Who is older, Tom or the writer?",
     "a": [
      "Tom",
      "Tom is older"
     ]
    },
    {
     "q": "What is in the picture?",
     "a": [
      "Tom and his cat",
      "Tom and the cat"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a friend or family member: who they are, what they do, what their hair and eyes look like, and one thing about their character.",
   "sub": "Names the person, gives a job, describes hair and eyes with bi or a possessed noun, and adds one quality such as a pure heart.",
   "use": [
    "şîn",
    "pak",
    "porê"
   ],
   "model": [
    "Ev birayê min e. Navê wî Tom e. Ew xwendekar e. Tom bi porê sor e û bi çavên şîn e. Dilek wî yê pak heye.",
    "The model combines both description patterns and ends with a quality, not only looks."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Wî got ku …: reporting what people say",
  "goal": "Report what someone said, says or asked, and say what you know.",
  "can": [
   "Report speech with got ku and dibêje ku",
   "Say who was told with ji min re got",
   "Embed a question: Ji min ra bêje ew çima digirî?"
  ],
  "words": [
   [
    "got",
    "said",
    "v"
   ],
   [
    "gote",
    "said to",
    "v"
   ],
   [
    "dibêje",
    "says",
    "v"
   ],
   [
    "ko",
    "that (variant of ku)",
    "conj"
   ],
   [
    "tiştekî",
    "something",
    "n"
   ],
   [
    "dîtibû",
    "had seen",
    "v"
   ],
   [
    "girî",
    "cried",
    "v"
   ],
   [
    "digirî",
    "is crying",
    "v"
   ],
   [
    "zanim",
    "I know",
    "v"
   ],
   [
    "gelekî",
    "very, very much",
    "adv"
   ],
   [
    "venegere",
    "will not go back",
    "v"
   ],
   [
    "bergiriya",
    "the immunity of",
    "n"
   ],
   [
    "nexweşiyê",
    "disease (oblique)",
    "n"
   ],
   [
    "hevdu",
    "each other",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Reported speech with got ku",
   "summary": "Report words with got ku: Wê got ku ew her roj girî means She said she cried every day.",
   "body": [
    "**got** is the past of **gotin** (to say). Because it is a transitive past verb, the speaker is in the oblique form, just as in **min pirtûk xwend**: **Wî got ku ew her roj girî** (He said he cried every day), **Wê got ku wê ji bo me kir** (She said she did that for us).",
    "The reported words follow **ku** (that), also spelt **ko**: **Tom ji min re got ko bergiriya wî heye ji bo wê nexweşiyê** (Tom told me that he's immune to that disease). **ku** can be left out: **Tom got ew tiştekî dîtibû** (Tom said he saw something).",
    "The person told goes in **ji … re**: **Tom'î ji min re got ku ew ê venegere Boston'ê** (Tom told me that he wasn't going back to Boston). Notice the reported future **ew ê venegere** keeps its future form.",
    "In the present, use **dibêje ku**: **Ew dibêje ku ew wan nas dike** (She says she knows them). The same **ku** follows verbs of knowing: **Ez zanim ku Tom gelekî dixebite** (I know Tom works very hard).",
    "A reported question keeps its question word in place: **Ji min ra bêje ew çima digirî?** (Tell me why she is crying.)"
   ],
   "ex": [
    [
     "Wê got ku ew her roj girî.",
     "She said she cried every day."
    ],
    [
     "Tom got ew tiştekî dîtibû.",
     "Tom said he saw something."
    ],
    [
     "Ew dibêje ku ew wan nas dike.",
     "She says she knows them."
    ],
    [
     "Tom'î ji min re got ku ew ê venegere Boston'ê.",
     "Tom told me that he wasn't going back to Boston."
    ],
    [
     "Ez zanim ku Tom gelekî dixebite.",
     "I know Tom works very hard."
    ],
    [
     "Ji min ra bêje ew çima digirî?",
     "Tell me why she is crying."
    ]
   ],
   "drills": [
    [
     "Say in Kurmanji: He said he cried every day.",
     [
      "Wî got ku ew her roj girî."
     ]
    ],
    [
     "Say in Kurmanji: She says she knows them.",
     [
      "Ew dibêje ku ew wan nas dike."
     ]
    ],
    [
     "Say in Kurmanji: Tom said he saw something.",
     [
      "Tom got ew tiştekî dîtibû."
     ]
    ],
    [
     "Say in Kurmanji: She said she did that for us.",
     [
      "Wê got ku wê ji bo me kir."
     ]
    ],
    [
     "Say in Kurmanji: I know Tom works very hard.",
     [
      "Ez zanim ku Tom gelekî dixebite."
     ]
    ],
    [
     "Say in Kurmanji: Tell me why she is crying.",
     [
      "Ji min ra bêje ew çima digirî?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Çi bû?",
   "lines": [
    [
     "A",
     "Çi bû? Ew çima xemgîn e?",
     "What happened? Why is she sad?"
    ],
    [
     "B",
     "Wê got ku ew her roj girî.",
     "She said she cried every day."
    ],
    [
     "A",
     "Ji min ra bêje ew çima digirî?",
     "Tell me why she is crying."
    ],
    [
     "B",
     "Tom û Marî hevdu berdan.",
     "Tom and Mary broke up."
    ],
    [
     "A",
     "Tom çi got?",
     "What did Tom say?"
    ],
    [
     "B",
     "Tom'î ji min re got ku ew ê venegere Boston'ê.",
     "Tom told me that he wasn't going back to Boston."
    ],
    [
     "A",
     "Ez zanim ku Tom gelekî dixebite.",
     "I know Tom works very hard."
    ]
   ],
   "qs": [
    {
     "q": "Why is Mary sad?",
     "a": [
      "Tom and Mary broke up",
      "She broke up with Tom"
     ]
    },
    {
     "q": "Where is Tom not going back to?",
     "a": [
      "Boston",
      "To Boston"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Qet … dîtine? Experiences and not yet",
  "goal": "Ask about experiences, say you have never or not yet done something, and say how long you have done something.",
  "can": [
   "Ask We qet … dîtine? with the present perfect",
   "Say Min ti carî … nedîtîye and Min hê … nekirîye",
   "Say Ez bi salan e … dikim"
  ],
  "words": [
   [
    "qet",
    "ever (in questions)",
    "adv"
   ],
   [
    "dîtine",
    "have seen (plural object)",
    "v"
   ],
   [
    "çiyayên",
    "the mountains of",
    "n"
   ],
   [
    "axa",
    "the land of",
    "n"
   ],
   [
    "pîroz",
    "holy",
    "adj"
   ],
   [
    "carî",
    "time (in ti carî, never)",
    "n"
   ],
   [
    "nedîtîye",
    "has not seen",
    "v"
   ],
   [
    "xeletîyek",
    "a mistake",
    "n"
   ],
   [
    "nekirîye",
    "has not done",
    "v"
   ],
   [
    "girtiye",
    "has taken, has captured",
    "v"
   ],
   [
    "wêran",
    "ruined, destroyed",
    "adj"
   ],
   [
    "salan",
    "years (oblique plural)",
    "n"
   ],
   [
    "karî",
    "work (oblique)",
    "n"
   ],
   [
    "ecêb",
    "wonderful, strange",
    "adj"
   ]
  ],
  "grammar": {
   "title": "The present perfect: qet, ti carî, hê",
   "summary": "The present perfect talks about experience: We qet çiyayên axa me ya pîroz dîtine? means Have you ever seen the mountains of our holy land?",
   "body": [
    "The present perfect is built on the past stem with an ending: **dîtin** gives **dîtine**, **kirin** gives **kirîye**, **girtin** gives **girtiye**, **bûn** gives **bûye**. As in the simple past, the doer of a transitive verb is oblique: **We qet çiyayên axa me ya pîroz dîtine?** (Have you ever seen the mountains of our holy land?).",
    "With the plural object **çiyayên** the verb ends **-ine**; with a singular object it ends **-iye** or **-îye**: **Kî dilê wî girtiye?** (Who has captured his heart?). An intransitive verb agrees with its subject: **Dilê min wêran bûye** (My heart has been destroyed).",
    "**qet** in a question means ever: **We qet … dîtine?**. For never, use **ti carî** with a negative verb: **Min ti carî wî nedîtîye** (I haven't met him before). The negative **ne-** attaches to the verb.",
    "**hê** with a negative perfect means not yet: **Min hê xeletîyek nekirîye** (I haven't made a mistake yet). Compare **Tu hê birçî nebî?** (Aren't you hungry yet?).",
    "For something that started in the past and still goes on, Kurmanji uses the present tense with **bi salan e**: **Ez bi salan e vî karî dikim** (I've been doing that for years)."
   ],
   "ex": [
    [
     "We qet çiyayên axa me ya pîroz dîtine?",
     "Have you ever seen the mountains of our holy land?"
    ],
    [
     "Min ti carî wî nedîtîye.",
     "I haven't met him before."
    ],
    [
     "Min hê xeletîyek nekirîye.",
     "I haven't made a mistake yet."
    ],
    [
     "Kî dilê wî girtiye?",
     "Who has captured his heart?"
    ],
    [
     "Dilê min wêran bûye",
     "My heart has been destroyed."
    ],
    [
     "Ez bi salan e vî karî dikim.",
     "I've been doing that for years."
    ]
   ],
   "drills": [
    [
     "Say in Kurmanji: Have you (plural) ever seen the mountains of our holy land?",
     [
      "We qet çiyayên axa me ya pîroz dîtine?"
     ]
    ],
    [
     "Say in Kurmanji: I haven't met him before.",
     [
      "Min ti carî wî nedîtîye."
     ]
    ],
    [
     "Say in Kurmanji: I haven't made a mistake yet.",
     [
      "Min hê xeletîyek nekirîye."
     ]
    ],
    [
     "Say in Kurmanji: Who has captured his heart?",
     [
      "Kî dilê wî girtiye?"
     ]
    ],
    [
     "Say in Kurmanji: I've been doing that for years.",
     [
      "Ez bi salan e vî karî dikim."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Çiyayên axa me",
   "lines": [
    [
     "A",
     "We qet çiyayên axa me ya pîroz dîtine?",
     "Have you ever seen the mountains of our holy land?"
    ],
    [
     "B",
     "Na, hê na. Ez ê bi balafirê biçim wê derê.",
     "No, not yet. I will go there by plane."
    ],
    [
     "A",
     "Çiqas ecêb!",
     "How wonderful!"
    ],
    [
     "B",
     "Tu çi karî dikî?",
     "What work do you do?"
    ],
    [
     "A",
     "Ez mamoste me. Ez bi salan e vî karî dikim.",
     "I'm a teacher. I've been doing that for years."
    ],
    [
     "B",
     "Ez xwendekar im. Min hê xeletîyek nekirîye!",
     "I'm a student. I haven't made a mistake yet!"
    ]
   ],
   "qs": [
    {
     "q": "How will B travel to the mountains?",
     "a": [
      "By plane",
      "Plane"
     ]
    },
    {
     "q": "How long has A been a teacher?",
     "a": [
      "For years",
      "Years"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Dema, çaxê, piştê: when and after",
  "goal": "Link two events in time with when, after, before and since.",
  "can": [
   "Use dema and çaxê for when",
   "Use piştê / piştî and berî with a noun",
   "Say ji wê gavê ve (since then)"
  ],
  "words": [
   [
    "dema",
    "when; the time of",
    "conj"
   ],
   [
    "çaxê",
    "when",
    "conj"
   ],
   [
    "piştê",
    "after",
    "prep"
   ],
   [
    "bûz",
    "ice",
    "n"
   ],
   [
    "dihele",
    "melts",
    "v"
   ],
   [
    "xûn",
    "blood",
    "n"
   ],
   [
    "gedeya",
    "the stomach of",
    "n"
   ],
   [
    "xwarinê",
    "meal (oblique)",
    "n"
   ],
   [
    "hembêz",
    "embrace, hug",
    "n"
   ],
   [
    "raketinê",
    "sleeping (oblique)",
    "n"
   ],
   [
    "avjenî",
    "swimming",
    "n"
   ],
   [
    "gihîştî",
    "arrived",
    "v"
   ],
   [
    "gavê",
    "moment (oblique)",
    "n"
   ],
   [
    "silametî",
    "safety",
    "n"
   ]
  ],
  "grammar": {
   "title": "Time clauses: dema, çaxê, piştê",
   "summary": "Join events with when: Çaxê wê xûn dît, ji bîr va çû means She fainted when she saw blood.",
   "body": [
    "**dema** (or **dema ku**) introduces a when clause, usually first: **Dema bûz dihele dibe çi?** (What does ice become when it melts?). It can also follow the main clause: **Ez ciwan bûm dema ku avjenî çawa dibe hîn bûm** (I learned how to swim when I was young).",
    "**çaxê** is another word for when, common in telling past events: **Çaxê wê xûn dît, ji bîr va çû** (She fainted when she saw blood). The when clause keeps normal past grammar: **wê … dît** is oblique because **dîtin** is transitive.",
    "**dema** can also stand before a noun: **dema raketinê** (while sleeping), as in **ez dixwazim te hembêz bikim dema raketinê** (I want to cuddle you while we sleep).",
    "**piştê** / **piştî** (after) and **berî** (before) take a noun, often a verbal noun, in the oblique: **Piştê xwarinê, gedeya min diêşe** (My stomach hurts after meals); **Berî hatina leşkeran** (Prior to the arrival of troops).",
    "**ji … ve** marks a starting point in time: **Ji wê gavê ve, mezinahîya aborîya Çînê 90 qat mezin bû** (Since then, China's economic size has grown by 90 times)."
   ],
   "ex": [
    [
     "Çaxê wê xûn dît, ji bîr va çû.",
     "She fainted when she saw blood."
    ],
    [
     "Dema bûz dihele dibe çi?",
     "What does ice become when it melts?"
    ],
    [
     "Piştê xwarinê, gedeya min diêşe",
     "My stomach hurts after meals."
    ],
    [
     "Ez ciwan bûm dema ku avjenî çawa dibe hîn bûm",
     "I learned how to swim when I was young."
    ],
    [
     "ez dixwazim te hembêz bikim dema raketinê",
     "I want to cuddle you while we sleep."
    ],
    [
     "Ji wê gavê ve, mezinahîya aborîya Çînê 90 qat mezin bû.",
     "Since then, China's economic size has grown by 90 times."
    ]
   ],
   "drills": [
    [
     "Say in Kurmanji: She fainted when she saw blood.",
     [
      "Çaxê wê xûn dît, ji bîr va çû."
     ]
    ],
    [
     "Ask in Kurmanji: What does ice become when it melts?",
     [
      "Dema bûz dihele dibe çi?"
     ]
    ],
    [
     "Say in Kurmanji: My stomach hurts after meals.",
     [
      "Piştê xwarinê, gedeya min diêşe"
     ]
    ],
    [
     "Say in Kurmanji: I want to cuddle you while we sleep.",
     [
      "ez dixwazim te hembêz bikim dema raketinê"
     ]
    ],
    [
     "Say in Kurmanji: We safely arrived at the hospital.",
     [
      "Em bi silametî gihiştin nexweşxaneyê."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Li nexweşxaneyê",
   "lines": [
    [
     "A",
     "Çi bû?",
     "What happened?"
    ],
    [
     "B",
     "Çaxê wê xûn dît, ji bîr va çû.",
     "She fainted when she saw blood."
    ],
    [
     "A",
     "Niha ew çawa ye?",
     "How is she now?"
    ],
    [
     "B",
     "Ew baş e. Em bi silametî gihiştin nexweşxaneyê.",
     "She's fine. We safely arrived at the hospital."
    ],
    [
     "A",
     "Min re binvîse dema gihîştî malê.",
     "Text me when you get home."
    ],
    [
     "B",
     "Belê.",
     "Yes."
    ]
   ],
   "qs": [
    {
     "q": "Why did she faint?",
     "a": [
      "She saw blood",
      "Because she saw blood"
     ]
    },
    {
     "q": "What does A ask B to do?",
     "a": [
      "Text when B gets home",
      "Send a message when home"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Dikarim, nikarim, ne mecbûr im: ability, permission and no obligation",
  "goal": "Say what you can and cannot do, ask for permission, and say you do not have to do something.",
  "can": [
   "Use dikarim / nikarim + subjunctive",
   "Say Min nekarî bêm for could not",
   "Say Ez ne mecbûr im biçim and Tu ne neçarî wisa bikî"
  ],
  "words": [
   [
    "nikare",
    "cannot (he, she)",
    "v"
   ],
   [
    "nikarim",
    "I cannot",
    "v"
   ],
   [
    "nekarî",
    "could not",
    "v"
   ],
   [
    "bilîzim",
    "(that) I play",
    "v"
   ],
   [
    "basketbolê",
    "basketball (oblique)",
    "n"
   ],
   [
    "menûyê",
    "the menu (oblique)",
    "n"
   ],
   [
    "biaxivim",
    "(that) I speak",
    "v"
   ],
   [
    "beşdar",
    "taking part, attending",
    "adj"
   ],
   [
    "mecbûr",
    "obliged",
    "adj"
   ],
   [
    "neçarî",
    "you are obliged",
    "adj"
   ],
   [
    "cejna",
    "the party of",
    "n"
   ],
   [
    "rojbûna",
    "the birthday of",
    "n"
   ],
   [
    "bêm",
    "(that) I come",
    "v"
   ],
   [
    "bimînim",
    "(that) I stay",
    "v"
   ]
  ],
  "grammar": {
   "title": "Can, may and don't have to",
   "summary": "Ability uses dikarim plus a bi- verb: Ez dikarim vê bixwim means I can eat this.",
   "body": [
    "**dikarim** (I can) is followed by a subjunctive verb with **bi-**, the same form you met after **divê**: **Ez dikarim vê bixwim** (I can eat this), **Ez dikarim bi Tom re biaxivim?** is built like **Ez dikarim bi Piotr re biaxivim?** (Can I talk to Piotr?).",
    "The negative is **nikarim**, **nikare**: **Samî nikare bê** (Sami can't come); **Ez ji basketbolê hez dikim, lê ez nikarim bilîzim** (I like basketball, but I can't play).",
    "In the past the person is oblique, as with other past verbs: **Min nekarî bêm cejna rojbûna te** (I could not come to your birthday party).",
    "To ask permission, ask a **dikarim** question: **Ez dikarim menûyê bibînim?** (Can I see the menu?). **Dibe ez beşdar bim** is another way: May I attend?",
    "To say something is not necessary, use **ne mecbûr** or **ne neçar** with the verb to be and a subjunctive: **Ez ne mecbûr im biçim** (I don't have to go), **Tu ne neçarî wisa bikî** (You don't have to do this). This is different from **Divê ez biçim** (I must go)."
   ],
   "ex": [
    [
     "Ez dikarim menûyê bibînim?",
     "Can I see the menu?"
    ],
    [
     "Samî nikare bê.",
     "Sami can't come."
    ],
    [
     "Ez ji basketbolê hez dikim, lê ez nikarim bilîzim.",
     "I like basketball, but I can't play."
    ],
    [
     "Min nekarî bêm cejna rojbûna te.",
     "I could not come to your birthday party."
    ],
    [
     "Ez ne mecbûr im biçim.",
     "I don't have to go."
    ],
    [
     "Tu ne neçarî wisa bikî.",
     "You don't have to do this."
    ]
   ],
   "drills": [
    [
     "Ask in Kurmanji: Can I see the menu?",
     [
      "Ez dikarim menûyê bibînim?"
     ]
    ],
    [
     "Say in Kurmanji: I like basketball, but I can't play.",
     [
      "Ez ji basketbolê hez dikim, lê ez nikarim bilîzim."
     ]
    ],
    [
     "Say in Kurmanji: I could not come to your birthday party.",
     [
      "Min nekarî bêm cejna rojbûna te."
     ]
    ],
    [
     "Say in Kurmanji: I don't have to go.",
     [
      "Ez ne mecbûr im biçim."
     ]
    ],
    [
     "Say in Kurmanji: You don't have to do this.",
     [
      "Tu ne neçarî wisa bikî."
     ]
    ],
    [
     "Ask in Kurmanji: Can I talk to Piotr?",
     [
      "Ez dikarim bi Piotr re biaxivim?",
      "Ez dikarim bi Piotrî re biaxivim?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Li çayxaneyê",
   "lines": [
    [
     "A",
     "Ev cih vala ye?",
     "Is this seat empty?"
    ],
    [
     "B",
     "Belê.",
     "Yes."
    ],
    [
     "A",
     "Ez dikarim menûyê bibînim?",
     "Can I see the menu?"
    ],
    [
     "B",
     "Belê, ji kerema xwe.",
     "Yes, please."
    ],
    [
     "A",
     "Ez dikarim bi Piotr re biaxivim?",
     "Can I talk to Piotr?"
    ],
    [
     "B",
     "Ew naka li derva ye. Ew nikare bê.",
     "He is out now. He can't come."
    ],
    [
     "A",
     "Baş e. Ez ne mecbûr im biçim.",
     "Fine. I don't have to go."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask to see?",
     "a": [
      "The menu",
      "Menu"
     ]
    },
    {
     "q": "Why can't A talk to Piotr?",
     "a": [
      "He is out",
      "Piotr is out now"
     ]
    }
   ]
  },
  "text": {
   "title": "A note to a friend",
   "kind": "Letter",
   "paras": [
    [
     "Silav! Min nekarî bêm cejna rojbûna te. Ez nexweş im.",
     "Hello! I could not come to your birthday party. I'm not well."
    ],
    [
     "Taya min heye û serê min diêşe. Divê ez li malê bimînim.",
     "I have a fever and my head hurts. I have to stay at home."
    ],
    [
     "Ez dikarim sibê bêm mala te? Ez hêvî dikim tu kêfxweş î.",
     "Can I come to your house tomorrow? I hope you are happy."
    ]
   ],
   "qs": [
    {
     "q": "What did the writer miss?",
     "a": [
      "The birthday party",
      "A birthday party"
     ]
    },
    {
     "q": "Why must the writer stay at home?",
     "a": [
      "They are ill",
      "They have a fever"
     ]
    },
    {
     "q": "When does the writer want to visit?",
     "a": [
      "Tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a friend whose party you missed. Say that you could not come and why, say what you can and cannot do now, and ask if you can visit.",
   "sub": "Uses nekarî for the past, nikarim or dikarim for the present, and a dikarim question asking permission.",
   "use": [
    "nekarî",
    "nikarim",
    "bimînim"
   ],
   "model": [
    "Min nekarî bêm cejna rojbûna te. Ez nexweş im. Taya min heye û ez nikarim bilîzim. Divê ez li malê bimînim. Ez dikarim sibê bêm mala te?",
    "The model moves from past (nekarî) to present (nikarim) and closes with a polite permission question."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Xwezî: wishes and unreal conditions",
  "goal": "Express wishes and talk about situations that are not real, now or in the past.",
  "can": [
   "Wish with xwezî + -a: Xwezî ew êş biçûya",
   "Say Minê bikira ger min bixwesta",
   "Say Ez li şona wê bama"
  ],
  "words": [
   [
    "xwezî",
    "if only, I wish",
    "particle"
   ],
   [
    "biçûya",
    "would go",
    "v"
   ],
   [
    "bixwesta",
    "(if) wanted",
    "v"
   ],
   [
    "bikira",
    "would do",
    "v"
   ],
   [
    "şona",
    "the place of",
    "n"
   ],
   [
    "bama",
    "(if) I were",
    "v"
   ],
   [
    "biçûma",
    "I would go",
    "v"
   ],
   [
    "nerawestandama",
    "(if) had not stopped me",
    "v"
   ],
   [
    "gîtara",
    "the guitar",
    "n"
   ],
   [
    "awqas",
    "so (much)",
    "adv"
   ],
   [
    "diranê",
    "the tooth of",
    "n"
   ]
  ],
  "grammar": {
   "title": "Wishes and unreal situations with -a",
   "summary": "Unreal wishes use a verb ending in -a: Xwezî ew êş biçûya means I wish the pain would go away.",
   "body": [
    "**xwezî** (if only) introduces a wish that is not true now. Its verb takes **bi-** and the ending **-a**: **Xwezî ew êş biçûya** (I wish the pain would go away), from **çûn** (to go).",
    "Unreal conditions use the same **-a** forms on both sides. **Minê bikira ger min bixwesta** means I could do that if I wanted to: **bikira** in the result, **bixwesta** after **ger**. The doer is oblique (**min**) because **kirin** and **xwestin** are transitive.",
    "With an intransitive verb, the subject stays direct and the ending shows the person: **Ez li şona wê bama, ez bawer dikim ezê biçûma nexweşxanakê din** (If it were me, I think I'd try going to a different hospital). **bama** is if I were; **li şona wê** is in her place.",
    "For an unreal past, the same pattern is used: **Min ê bi dawî bikira ger wî ez nerawestandama** (I would've done it if you hadn't stopped me). Compare a real condition from earlier units, **Ger baran lênekir, emê hane bikin** (If it doesn't rain, we'll do that), which has no **-a**.",
    "Negation goes inside the condition: **Ger ew gîtara ne awqas biha ba, minê kanîba bikiřîya** (If that guitar weren't so expensive, I could buy it)."
   ],
   "ex": [
    [
     "Xwezî ew êş biçûya.",
     "I wish the pain would go away."
    ],
    [
     "Minê bikira ger min bixwesta.",
     "I could do that if I wanted to."
    ],
    [
     "Ez li şona wê bama, ez bawer dikim ezê biçûma nexweşxanakê din.",
     "If it were me, I think I'd try going to a different hospital."
    ],
    [
     "Min ê bi dawî bikira ger wî ez nerawestandama.",
     "I would've done it if you hadn't stopped me."
    ],
    [
     "Ger ew gîtara ne awqas biha ba, minê kanîba bikiřîya.",
     "If that guitar weren't so expensive, I could buy it."
    ]
   ],
   "drills": [
    [
     "Say in Kurmanji: I wish the pain would go away.",
     [
      "Xwezî ew êş biçûya."
     ]
    ],
    [
     "Say in Kurmanji: I could do that if I wanted to.",
     [
      "Minê bikira ger min bixwesta."
     ]
    ],
    [
     "Say in Kurmanji: I would've done it if you hadn't stopped me.",
     [
      "Min ê bi dawî bikira ger wî ez nerawestandama."
     ]
    ],
    [
     "Say in Kurmanji: If that guitar weren't so expensive, I could buy it.",
     [
      "Ger ew gîtara ne awqas biha ba, minê kanîba bikiřîya."
     ]
    ],
    [
     "Say in Kurmanji: If it were me, I think I'd try going to a different hospital.",
     [
      "Ez li şona wê bama, ez bawer dikim ezê biçûma nexweşxanakê din."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Diranê min diêşe",
   "lines": [
    [
     "A",
     "Diranê min diêşe. Xwezî ew êş biçûya.",
     "I have a toothache. I wish the pain would go away."
    ],
    [
     "B",
     "Ez li şona te bama, ez ê biçûma nexweşxaneyê.",
     "If I were you, I would go to the hospital."
    ],
    [
     "A",
     "Ger ew ne awqas biha ba, ez ê biçûma.",
     "If it weren't so expensive, I would go."
    ],
    [
     "B",
     "Divê tu hema biçî.",
     "You must go at once."
    ],
    [
     "A",
     "Minê bikira ger min bixwesta, lê ez ditirsim.",
     "I could do that if I wanted to, but I'm afraid."
    ],
    [
     "B",
     "Metirse!",
     "Don't be afraid!"
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with A?",
     "a": [
      "A toothache",
      "Their tooth hurts"
     ]
    },
    {
     "q": "Why does A not go?",
     "a": [
      "It is expensive and A is afraid",
      "Because A is afraid"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about a wish you have and a situation you would handle differently if things were not as they are. Use xwezî, a ger clause with -a, and say what you would do in someone else's place.",
   "sub": "Contains a xwezî wish, an unreal ger condition with -a on both verbs, and a li şona … bama sentence.",
   "use": [
    "xwezî",
    "bama",
    "şona"
   ],
   "model": [
    "Diranê min diêşe. Xwezî ew êş biçûya. Ger ew ne awqas biha ba, ez ê biçûma nexweşxaneyê. Ez li şona te bama, ez ê biçûma. Minê bikira ger min bixwesta.",
    "The model keeps the -a forms consistent in every unreal clause."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Dibe ku, teqez, min digot qey: speculation and certainty",
  "goal": "Say how likely something is, state certainty, and report what you thought.",
  "can": [
   "Speculate with dibe ku: Dibe ku çêtir be",
   "State certainty with teqez",
   "Say what you thought with min digot qey and ji min e"
  ],
  "words": [
   [
    "teqez",
    "certainly",
    "adv"
   ],
   [
    "qey",
    "(I thought) that, apparently",
    "particle"
   ],
   [
    "digot",
    "was saying, used to say",
    "v"
   ],
   [
    "alîkarîya",
    "the help of",
    "n"
   ],
   [
    "çêtir",
    "better",
    "adj"
   ],
   [
    "ajansekê",
    "an agency (oblique)",
    "n"
   ],
   [
    "safarî",
    "safari",
    "n"
   ],
   [
    "balkêş",
    "interesting, attractive",
    "adj"
   ],
   [
    "geşta",
    "the trip of",
    "n"
   ],
   [
    "serdêran",
    "visitors (oblique plural)",
    "n"
   ],
   [
    "adilane",
    "fair",
    "adj"
   ],
   [
    "kartên",
    "the cards of",
    "n"
   ],
   [
    "kredîyê",
    "credit (oblique)",
    "n"
   ],
   [
    "qebûlkirin",
    "accepting, accepted",
    "n"
   ]
  ],
  "grammar": {
   "title": "Speculation and certainty: dibe ku and teqez",
   "summary": "Kurmanji speculates with dibe ku: Dibe ku çêtir be means It may be better.",
   "body": [
    "**dibe ku** (literally it becomes that) means may, perhaps. It is often followed by the subjunctive: **Dibe ku çêtir be, tu herî ajansekê** (It can be better to use an agent). It can also stand after the subject: **Li giravên dûr kartên kredîyê dibe ku neyên qebûlkirin** (On the outlying islands credit cards will probably not be accepted).",
    "**dibe ku** can soften a statement of fact too: **Safarî, dibe ku tiştê herî balkêş a geşta Efrîqayê ye** (Safaris are perhaps the greatest tourism draw in Africa).",
    "For certainty, use **teqez** (certainly): **Ev yek ji bo min bê wate xuya dike; ev yek teqez ne adilane bû** (That didn't seem to make sense to me; it certainly wasn't fair).",
    "To say what you thought, often wrongly, use **min digot qey**: **Min digot qey ez dikarim alîkarîya te bikim** (I was thinking maybe I could help you). Another pattern is **ji min e**: **Ji min e jî navê dîya Tomî Marî bû** (I thought Tom's mother's name was Mary).",
    "For a simple opinion, **ez bawer dikim** is enough: **Ez jî bawer dikim wisa** (I think so, too)."
   ],
   "ex": [
    [
     "Dibe ku çêtir be, tu herî ajansekê, ku gerên wekî ya te difiroşe.",
     "It can be better to use an agent who frequently books similar trips to yours."
    ],
    [
     "Safarî, dibe ku tiştê herî balkêş a geşta Efrîqayê ye û cihê herî giring ê gelek serdêran e.",
     "Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors."
    ],
    [
     "Ev yek ji bo min bê wate xuya dike; ev yek teqez ne adilane bû.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "Min digot qey ez dikarim alîkarîya te bikim.",
     "I was thinking maybe I could help you."
    ],
    [
     "Ji min e jî navê dîya Tomî Marî bû.",
     "I thought Tom's mother's name was Mary."
    ]
   ],
   "drills": [
    [
     "Say in Kurmanji: I was thinking maybe I could help you.",
     [
      "Min digot qey ez dikarim alîkarîya te bikim."
     ]
    ],
    [
     "Say in Kurmanji: I thought Tom's mother's name was Mary.",
     [
      "Ji min e jî navê dîya Tomî Marî bû."
     ]
    ],
    [
     "Say in Kurmanji: That didn't seem to make sense to me; it certainly wasn't fair.",
     [
      "Ev yek ji bo min bê wate xuya dike; ev yek teqez ne adilane bû."
     ]
    ],
    [
     "Say in Kurmanji: I think so, too.",
     [
      "Ez jî bawer dikim wisa."
     ]
    ],
    [
     "Say in Kurmanji (start with Dibe ku): It can be better to use an agent who books trips like yours.",
     [
      "Dibe ku çêtir be, tu herî ajansekê, ku gerên wekî ya te difiroşe."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Geşta Efrîqayê",
   "lines": [
    [
     "A",
     "Min digot qey ez dikarim alîkarîya te bikim.",
     "I was thinking maybe I could help you."
    ],
    [
     "B",
     "Spas. Ez dixwazim biçim Efrîqayê.",
     "Thanks. I want to go to Africa."
    ],
    [
     "A",
     "Safarî, dibe ku tiştê herî balkêş a geşta Efrîqayê ye.",
     "Safaris are perhaps the greatest draw of a trip to Africa."
    ],
    [
     "B",
     "Ez jî bawer dikim wisa.",
     "I think so, too."
    ],
    [
     "A",
     "Dibe ku çêtir be, tu herî ajansekê.",
     "It may be better for you to go to an agency."
    ],
    [
     "B",
     "Kartên kredîyê li wir tên qebûlkirin?",
     "Are credit cards accepted there?"
    ],
    [
     "A",
     "Dibe ku neyên qebûlkirin.",
     "They may not be accepted."
    ]
   ],
   "qs": [
    {
     "q": "Where does B want to go?",
     "a": [
      "Africa",
      "To Africa"
     ]
    },
    {
     "q": "What does A advise?",
     "a": [
      "Going to an agency",
      "Use an agent"
     ]
    }
   ]
  },
  "text": {
   "title": "Travelling in Africa",
   "kind": "Article",
   "paras": [
    [
     "Safarî, dibe ku tiştê herî balkêş a geşta Efrîqayê ye û cihê herî giring ê gelek serdêran e. Dîtina gelek ajalên ecêb bi zehmet e, û parkan carinan ji bo kişandina wêneyan ji bo armancên bazirganî hinek rêzik hene.",
     "Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors. Many exotic animals are hard to find, and parks sometimes have rules about taking photographs for commercial purposes."
    ],
    [
     "Dibe ku çêtir be, tu herî ajansekê, ku gerên wekî ya te difiroşe. Hewaya serma yekane xeter e ku dibe yên nekarbûyî pê re rûbirû bimînin.",
     "It can be better to use an agent who frequently books similar trips to yours. Cold weather is perhaps the only real danger the unprepared will face."
    ],
    [
     "Li giravên dûr kartên kredîyê dibe ku neyên qebûlkirin, lê dibe cûrê pereyê Britanî û Dewletên Yekbûyî bê qebûlkirin; ji bo hûn hîn bibin ka kîjan awayê peredayînê tê qebûlkirin, bi xwedîyên wê re pêşîn biaxifin.",
     "On the outlying islands credit cards will probably not be accepted, although British and United States currency may be taken; check with the owners in advance to determine what is an acceptable payment method."
    ]
   ],
   "qs": [
    {
     "q": "What is perhaps the biggest draw for visitors?",
     "a": [
      "Safaris",
      "Safari"
     ]
    },
    {
     "q": "What may not be accepted on the outlying islands?",
     "a": [
      "Credit cards"
     ]
    },
    {
     "q": "Who should you ask about payment?",
     "a": [
      "The owners",
      "The owners in advance"
     ]
    }
   ]
  }
 }
]);
