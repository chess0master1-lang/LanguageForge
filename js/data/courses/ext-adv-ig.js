import { advBlock } from './_adv.js';

// Igbo B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_IG = advBlock('ig', 25, [
 {
  "level": "A2",
  "title": "Ọ dị ka …: describing things and places",
  "goal": "Describe what a thing or place is like, what it looks like and what a word means, using bụ, dị, dị ka and nke pụtara.",
  "can": [
   "Name what something is with bụ: Mmiri bụ ọmụmaatụ ọzọ",
   "Say what something is like with dị + a describing word: ọ dị ala, ọ dị nso",
   "Compare appearance with dị ka and explain a word with nke pụtara"
  ],
  "words": [
   [
    "dị ka",
    "be like, look like",
    "phrase"
   ],
   [
    "dị iche",
    "be different",
    "phrase"
   ],
   [
    "dị mfe",
    "be easy",
    "phrase"
   ],
   [
    "dị ala",
    "be low",
    "phrase"
   ],
   [
    "dị elu",
    "be high",
    "phrase"
   ],
   [
    "dị nso",
    "be near",
    "phrase"
   ],
   [
    "yiri",
    "resemble, look like",
    "v"
   ],
   [
    "pụtara",
    "means",
    "v"
   ],
   [
    "ọmụmaatụ",
    "example",
    "n"
   ],
   [
    "isiobodo",
    "capital city",
    "n"
   ],
   [
    "ugwu",
    "hill, mountain",
    "n"
   ],
   [
    "osimiri",
    "river",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing with bụ, dị and dị ka",
   "summary": "Use dị to say what something is like and dị ka to say what it looks like: Ha dị ka obere ụlọ (They looked like small rooms).",
   "body": [
    "Igbo has more than one verb for English 'be'. **bụ** links two nouns and says what something *is*: **Isiobodo nke Moldova bụ Chișinău** (The capital of Moldova is Chişinău) and **Mmiri bụ ọmụmaatụ ọzọ** (Water is another example).",
    "To say what something is *like*, the attested sentences use **dị** followed by a describing word: **ọ dị ala** (it is low), **dị nso** (near), **dị mfe** (easy). One corpus sentence has two of them: **Enwere obere ọgba dị nso n’elu a na-aga-agaferịrị, ọ dị ala ma na-agbatị karịa** (There's a tiny cave near the top that must be passed through, it is quite low and a rather tight squeeze).",
    "**dị ka** means 'be like, look like': **Ha dị ka obere ụlọ** (They looked like small rooms). The verb **yiri** also means 'resemble': **Mana a ka nwere ọtụtụ ihe gbasara ụmụ nnụnụ ndị yiri nke daịnosọọ** (But there are a lot of things about birds that still look like a dinosaur). Its negative is **adịghị ka** (is not like): **Ụja agụ adịghị ka mgbọpụta n'uju ụja ọdụm** (The tiger's roar is not like the full-voiced roar of a lion).",
    "A **dị** phrase can follow a noun directly to describe it, because in Igbo describing words and clauses come after the noun (WALS: Noun-Adjective, Noun-Relative clause): **olulu dị ọkụ** (a hot pit) in **A na-esi Nri Hangi n’ime olulu dị ọkụ nọ n’ime ala** (A Hangi meal is cooked in a hot pit in the ground).",
    "To explain what a word means, use **nke pụtara** (which means): **Seelụ si n'okwu Latịn bụ sela nke pụtara obere ụlọ** (Cell comes from the Latin word cella, which means small room)."
   ],
   "ex": [
    [
     "Ha dị ka obere ụlọ.",
     "They looked like small rooms."
    ],
    [
     "Mmiri bụ ọmụmaatụ ọzọ.",
     "Water is another example."
    ],
    [
     "Isiobodo nke Moldova bụ Chișinău.",
     "The capital of Moldova is Chişinău."
    ],
    [
     "A na-esi Nri Hangi n’ime olulu dị ọkụ nọ n’ime ala.",
     "A Hangi meal is cooked in a hot pit in the ground."
    ],
    [
     "Seelụ si n'okwu Latịn bụ sela nke pụtara obere ụlọ.",
     "Cell comes from the Latin word cella, which means small room."
    ]
   ],
   "drills": [
    [
     "Say in Igbo: They looked like small rooms.",
     [
      "Ha dị ka obere ụlọ."
     ]
    ],
    [
     "Say in Igbo: Water is another example.",
     [
      "Mmiri bụ ọmụmaatụ ọzọ."
     ]
    ],
    [
     "Say in Igbo: My town is small.",
     [
      "Obodo m dị obere."
     ]
    ],
    [
     "Say in Igbo: No, it is different.",
     [
      "Mba, ọ dị iche."
     ]
    ],
    [
     "Say in Igbo: Is it near a river?",
     [
      "Ọ dị nso n'osimiri?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kedu ka obodo gị dị?",
   "lines": [
    [
     "A",
     "Kedu ka obodo gị dị?",
     "What is your town like?"
    ],
    [
     "B",
     "Obodo m dị obere, mana ọ dị mma.",
     "My town is small, but it is nice."
    ],
    [
     "A",
     "Ọ dị nso n'osimiri?",
     "Is it near a river?"
    ],
    [
     "B",
     "Ee, ọ dị nso. Ugwu dịkwa n'akụkụ ya.",
     "Yes, it is near. There is also a hill beside it."
    ],
    [
     "A",
     "Ugwu ahụ dị elu?",
     "Is the hill high?"
    ],
    [
     "B",
     "Mba, ọ dị ala.",
     "No, it is low."
    ],
    [
     "A",
     "Obodo gị dị ka Enugu?",
     "Is your town like Enugu?"
    ],
    [
     "B",
     "Mba, ọ dị iche. Enugu buru ibu karịa.",
     "No, it is different. Enugu is bigger."
    ]
   ],
   "qs": [
    {
     "q": "What is B's town like?",
     "a": [
      "small but nice",
      "it is small but nice"
     ]
    },
    {
     "q": "Is the hill high?",
     "a": [
      "no, it is low",
      "no"
     ]
    },
    {
     "q": "Which town is bigger?",
     "a": [
      "Enugu"
     ]
    }
   ]
  },
  "text": {
   "title": "Seelụ (Cells)",
   "kind": "Article",
   "paras": [
    [
     "Sel bụ ihe nhazi na ihe na-arụ ọrụ nke kachasị ntakịrị n'ihe ọbụla dị ndụ. Seelụ si n'okwu Latịn bụ sela nke pụtara obere ụlọ.",
     "A cell is the smallest structural and functional unit of any living thing. Cell comes from the Latin word cella, which means small room."
    ],
    [
     "I nyochaa ihe dị ndụ n'okpuru maịkroskopu, ị ga ahụta ọtụtụ obere bọọlụ. Robert Hooke, ọka mmụta ihe banyere ndụ si na Ịnglandị, hụrụ obere ǹkomgbaànoǹhà n’ime okwuchi n’iji otu mikroskopu.",
     "If you look at living things under a microscope, you will see many small balls. Robert Hooke, a biologist from England, saw small squares in cork with a microscope."
    ],
    [
     "Ha dị ka obere ụlọ. Ya bụ onye mbụ nyochara seelụ nwụrụ anwụ.",
     "They looked like small rooms. He was the first person to observe dead cells."
    ]
   ],
   "qs": [
    {
     "q": "What does the Latin word cella mean?",
     "a": [
      "small room",
      "a small room"
     ]
    },
    {
     "q": "What did Robert Hooke use to look at cork?",
     "a": [
      "a microscope",
      "microscope"
     ]
    },
    {
     "q": "What did the cells look like?",
     "a": [
      "small rooms",
      "rooms"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your town or village for a new friend: say what it is like, what is near it, and whether it is like a bigger town you know.",
   "sub": "A good answer has 4 to 6 short sentences: dị + a describing word for qualities, dị nso for what is near, and dị ka, adịghị ka or dị iche for a comparison.",
   "use": [
    "dị nso",
    "dị iche",
    "dị ala"
   ],
   "model": [
    "Obodo m dị obere, mana ọ dị mma. Ọ dị nso n'osimiri. Ugwu dịkwa n'akụkụ ya; ọ dị ala. Obodo m adịghị ka Enugu: ọ dị iche. Enugu buru ibu karịa.",
    "The model keeps bụ out of descriptions and uses dị for every quality, then ends with a clear comparison."
   ]
  }
 },
 {
  "level": "B1",
  "title": "O kwuru na …: reporting what people said",
  "goal": "Report what someone said, told you or asked, using kwuru na, sị na, gwa and jụ.",
  "can": [
   "Report a statement with O kwuru na …",
   "Report news with … sị na … and quote with kwuru sị",
   "Say who told or asked whom with gwara and jụrụ"
  ],
  "words": [
   [
    "kwuru",
    "said",
    "v"
   ],
   [
    "sị na",
    "say that",
    "phrase"
   ],
   [
    "gwara",
    "told",
    "v"
   ],
   [
    "igwa",
    "to tell",
    "v"
   ],
   [
    "jụrụ",
    "asked",
    "v"
   ],
   [
    "zara",
    "answered",
    "v"
   ],
   [
    "ozi",
    "message, statement",
    "n"
   ],
   [
    "ndị uwe ojii",
    "police",
    "n"
   ],
   [
    "ihe mere",
    "what happened",
    "phrase"
   ],
   [
    "mgbagwojuanya",
    "shock, confusion",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting speech with kwuru na, sị na and gwa",
   "summary": "A verb of saying plus na 'that' introduces reported speech: O kwuru na ọ rụrụ mgbịrịgba ụzọ ji WiFi arụ ọrụ (He said he built a WiFi doorbell).",
   "body": [
    "**kwuru** is the past form of 'say'. Add **na** ('that') and the reported clause follows in ordinary subject-verb-object order: **O kwuru na ọ rụrụ mgbịrịgba ụzọ ji WiFi arụ ọrụ** (He said that he built a WiFi doorbell). The reported verb **rụrụ** keeps its own past suffix because the building happened before the saying.",
    "**sị na** also introduces reported content and is very common in news: **Ndị agha mmiri mba US sị na ha na-eleba anya n'ihe mere** (The US Navy said they were investigating the incident). Here **ha** (they) refers back to the speakers, just as in English, and **na-** keeps the progressive.",
    "To quote words exactly, put **kwuru sị** before the quotation: **Nne ha kwuru sị, “Anyị niile nọ nnọọ na mgbagwojuanya”** (Their mother said, 'We were all simply in shock'). In news the speaker often comes after the quotation: **Ana m ele anya ịlaghachi n'ọrụ m niile n'ụbọchị Mọnde\", Arịas kwuru n'ozi ya** (I expect to return to all my duties on Monday, Arias said in a statement).",
    "To name the hearer, use **gwa** 'tell' with the hearer straight after it: **Amam na Tomu choro igwa m okwu** (I know Tom wants to talk to me). For questions and answers, **jụ** 'ask' and **za** 'answer' appear in **Mgbe a jụrụ ya ihe nna kwuru, ọ zara …** (When she was asked what the father said, she answered …)."
   ],
   "ex": [
    [
     "O kwuru na ọ rụrụ mgbịrịgba ụzọ ji WiFi arụ ọrụ.",
     "He said he built a WiFi doorbell."
    ],
    [
     "Ndị agha mmiri mba US sị na ha na-eleba anya n'ihe mere.",
     "The US Navy said they were investigating the incident."
    ],
    [
     "Nne ha kwuru sị, “Anyị niile nọ nnọọ na mgbagwojuanya”.",
     "Their mother said, 'We were all simply in shock.'"
    ],
    [
     "Ndị uwe ojii kwuru na ahụ ahụ dị ka ọ nọọla ebe ahụ ruo ihe dị ka otu ụbọchị.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Amam na Tomu choro igwa m okwu.",
     "I know Tom wants to talk to me."
    ]
   ],
   "drills": [
    [
     "Say in Igbo: He said he built a WiFi doorbell.",
     [
      "O kwuru na ọ rụrụ mgbịrịgba ụzọ ji WiFi arụ ọrụ."
     ]
    ],
    [
     "Say in Igbo: I know Tom wants to talk to me.",
     [
      "Amam na Tomu choro igwa m okwu."
     ]
    ],
    [
     "Say in Igbo: What did Tom say?",
     [
      "Gịnị ka Tomu kwuru?"
     ]
    ],
    [
     "Say in Igbo: He said he will tell you tomorrow.",
     [
      "O kwuru na ọ ga-agwa gị echi."
     ]
    ],
    [
     "Say in Igbo: The US Navy said they were investigating the incident.",
     [
      "Ndị agha mmiri mba US sị na ha na-eleba anya n'ihe mere."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Gịnị ka Tomu kwuru?",
   "lines": [
    [
     "A",
     "Ị hụrụ Tomu taa?",
     "Did you see Tom today?"
    ],
    [
     "B",
     "Ee. O kwuru na ọ chọrọ igwa gị okwu.",
     "Yes. He said he wants to talk to you."
    ],
    [
     "A",
     "Gịnị ka Tomu kwuru? O kwuru ihe mere?",
     "What did Tom say? Did he say what happened?"
    ],
    [
     "B",
     "Mba. O kwuru na ọ ga-agwa gị echi.",
     "No. He said he will tell you tomorrow."
    ],
    [
     "A",
     "Mari gwara m na Tomu na-arụ ọrụ ọhụrụ.",
     "Mary told me that Tom is doing a new job."
    ],
    [
     "B",
     "Ee, ọ gwara m ya ụnyaahụ.",
     "Yes, he told me yesterday."
    ],
    [
     "A",
     "Ọ dị mma. Ana m ele anya ya.",
     "Good. I look forward to it."
    ]
   ],
   "qs": [
    {
     "q": "What does Tom want?",
     "a": [
      "to talk to A",
      "to talk to you",
      "to talk"
     ]
    },
    {
     "q": "When will Tom explain?",
     "a": [
      "tomorrow"
     ]
    },
    {
     "q": "Who told A about Tom's new job?",
     "a": [
      "Mary"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Mgbe …, mgbe ahụ, e mechara: telling events in order",
  "goal": "Tell a past event in order, using mgbe, mgbe ahụ, wee, mechara, tupu and ruo.",
  "can": [
   "Set the scene with Mgbe … (when …)",
   "Move a story on with mgbe ahụ and wee",
   "Say what happened later with mechara + verb, and how long with ruo"
  ],
  "words": [
   [
    "mgbe ahụ",
    "then, at that time",
    "adv"
   ],
   [
    "tupu",
    "before",
    "conj"
   ],
   [
    "mechara",
    "later did, eventually did",
    "v"
   ],
   [
    "wee",
    "and then",
    "particle"
   ],
   [
    "ruo",
    "until",
    "prep"
   ],
   [
    "bịara",
    "came, arrived",
    "v"
   ],
   [
    "sonyere",
    "joined",
    "v"
   ],
   [
    "nọrọ",
    "stayed",
    "v"
   ],
   [
    "n’oge ahụ",
    "at that time",
    "phrase"
   ],
   [
    "ghọrọ",
    "became",
    "v"
   ],
   [
    "malitere",
    "began",
    "v"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events",
   "summary": "A mgbe clause sets one event against another: Mgbe onye si n'ụlọ ọrụ bịara, nkewa ụlọ ahụ enwuru ọkụ (When the official arrived, the apartment exploded).",
   "body": [
    "A clause starting with **mgbe** ('when') sets the scene, and the main event follows after a comma: **Mgbe onye si n'ụlọ ọrụ bịara, nkewa ụlọ ahụ enwuru ọkụ** (When the official arrived, the apartment exploded). The mgbe clause can also come second: **Anyị ghọrọ enyi mgbe m nọ na Taiwan** (We became friends when I was in Taiwan).",
    "**Mgbe ahụ** ('then') opens the next step of a story: **Mgbe ahụ ndị okpukpe ọgba egwu ntụgharị gbogotere n’elu nkwago** (Then the Whirling Dervishes took to the stage). The particle **wee** before a verb also means 'and then': **Lakkha Singh wee bido idu n'ịbụ abụ bajan gasị** (Then Lakkha Singh took the lead in singing the bhajans).",
    "**mechara** + a verb means 'later' or 'in the end': **Ndị otu mgbanyụ ọkụ mechara gbanyụọ ọkụ ahụ ebe 11:35 nke abalị** (Fire rescue crews eventually put out the fire by 11:35 pm). With the impersonal **E** it reports what was done to someone: **E mechara kwagarịa ya n’Ụlọ ọgwụ Addenbrooke na Kembriji** (He was later moved to Addenbrooke's Hospital in Cambridge).",
    "**tupu** ('before') and **ruo** ('until') mark the edges of a period: **Tupu Simpsons Simon Ahụ arụọla ọrụ n’ọtụtụ ihe nkiri** (Before The Simpsons, Simon had worked on several shows). In **O sonyere ha na 1945 ma nọrọ ruo 1958** (He joined them in 1945 and stayed until 1958), **ma** joins two past verbs, each with its -rV past suffix: **sonyere**, **nọrọ**."
   ],
   "ex": [
    [
     "Mgbe onye si n'ụlọ ọrụ bịara, nkewa ụlọ ahụ enwuru ọkụ.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Anyị ghọrọ enyi mgbe m nọ na Taiwan.",
     "We became friends when I was in Taiwan."
    ],
    [
     "Mgbe ahụ ndị okpukpe ọgba egwu ntụgharị gbogotere n’elu nkwago.",
     "Then the Whirling Dervishes took to the stage."
    ],
    [
     "Ndị otu mgbanyụ ọkụ mechara gbanyụọ ọkụ ahụ ebe 11:35 nke abalị.",
     "Fire rescue crews eventually put out the fire by 11:35 pm."
    ],
    [
     "O sonyere ha na 1945 ma nọrọ ruo 1958.",
     "He joined them in 1945 and stayed until 1958."
    ]
   ],
   "drills": [
    [
     "Say in Igbo: We became friends when I was in Taiwan.",
     [
      "Anyị ghọrọ enyi mgbe m nọ na Taiwan."
     ]
    ],
    [
     "Say in Igbo: He joined them in 1945 and stayed until 1958.",
     [
      "O sonyere ha na 1945 ma nọrọ ruo 1958."
     ]
    ],
    [
     "Say in Igbo: When the official arrived, the apartment exploded.",
     [
      "Mgbe onye si n'ụlọ ọrụ bịara, nkewa ụlọ ahụ enwuru ọkụ."
     ]
    ],
    [
     "Say in Igbo: He was later moved to Addenbrooke's Hospital in Cambridge.",
     [
      "E mechara kwagarịa ya n’Ụlọ ọgwụ Addenbrooke na Kembriji."
     ]
    ],
    [
     "Say in Igbo: Then Lakkha Singh took the lead in singing the bhajans.",
     [
      "Lakkha Singh wee bido idu n'ịbụ abụ bajan gasị."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Gịnị mere ụnyaahụ?",
   "lines": [
    [
     "A",
     "Gịnị mere ụnyaahụ?",
     "What happened yesterday?"
    ],
    [
     "B",
     "Ụnyaahụ, mụ na enyi m gara ahịa.",
     "Yesterday my friend and I went to the market."
    ],
    [
     "A",
     "Mgbe ahụ, gịnị mere?",
     "Then what happened?"
    ],
    [
     "B",
     "Mgbe anyị nọ n'ime ahịa, mmiri malitere izo.",
     "While we were at the market, it began to rain."
    ],
    [
     "A",
     "Unu nọrọ ebe ahụ?",
     "Did you stay there?"
    ],
    [
     "B",
     "Ee, anyị nọrọ ebe ahụ ruo elekere atọ.",
     "Yes, we stayed there until three o'clock."
    ],
    [
     "A",
     "Unu mechara laa n'ụlọ?",
     "Did you go home in the end?"
    ],
    [
     "B",
     "Ee. Mgbe mmiri kwụsịrị, anyị wee laa.",
     "Yes. When the rain stopped, we went home."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go yesterday?",
     "a": [
      "to the market",
      "the market"
     ]
    },
    {
     "q": "Until what time did they stay?",
     "a": [
      "three o'clock",
      "until three"
     ]
    },
    {
     "q": "When did they go home?",
     "a": [
      "when the rain stopped",
      "after the rain stopped"
     ]
    }
   ]
  },
  "text": {
   "title": "Gas explosion in Hammersmith",
   "kind": "Article",
   "paras": [
    [
     "Dị ka akụkọ kwuru, otu ụlọ n'ama Makbet gbariri n'ihi ohihi ikuku eji esi nri. Onye-oru ulo-oru mmanu-oku gas no na nzaghachi na ogige ahu mgbe otu onye-agbata-obi kpochara banyere mmiputa nke mmanu-oku gas.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak. An official with the gas company was reporting to the scene after a neighbour called about a gas leak."
    ],
    [
     "Mgbe onye si n'ụlọ ọrụ bịara, nkewa ụlọ ahụ enwuru ọkụ. Onweghi onye nọbụrụ n’ime ulo",
     "When the official arrived, the apartment exploded. No one was inside the apartment."
    ],
    [
     "O nweghị nnukwu mmerụ ahụ akọrọ, mana o pekata mpe ọ bụrụ mmadụ ise nọ n’ebe ahụ mgbe ihe mgbawa ahụ gbawara ka agwọrọ maka mgbaàmà nkụja. N’oge ahụ, ihe fọrọ obere ka o ruo 100 ndị bi ebe ahụ ka a kpọkpụrụ site n’ebe ahụ.",
     "No major injuries were reported, but at least five people on the scene at the time of the explosion were treated for symptoms of shock. At the time, nearly 100 residents were evacuated from the area."
    ]
   ],
   "qs": [
    {
     "q": "What caused the explosion?",
     "a": [
      "a gas leak",
      "gas leak"
     ]
    },
    {
     "q": "What happened when the official arrived?",
     "a": [
      "the apartment exploded",
      "it exploded"
     ]
    },
    {
     "q": "How many residents were evacuated?",
     "a": [
      "nearly 100",
      "about 100",
      "100"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tell the story of a day when something unexpected happened to you. Say where you were, what happened first, what happened next and how it ended.",
   "sub": "A good answer uses a mgbe clause to set the scene, mgbe ahụ or wee to move on, ruo for how long something lasted, and mechara for the ending.",
   "use": [
    "mgbe ahụ",
    "mechara",
    "ruo"
   ],
   "model": [
    "Ụnyaahụ, mụ na enyi m gara ahịa. Mgbe anyị nọ n'ime ahịa, mmiri malitere izo. Mgbe ahụ, anyị nọrọ ebe ahụ ruo elekere atọ. Anyị mechara laa n'ụlọ mgbe mmiri kwụsịrị.",
    "The model keeps strict time order and marks every step with a sequencing word."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Iji … and n'ihi …: purpose and cause",
  "goal": "Say why someone does something, using iji + verb for purpose, maka + noun for an occasion and n'ihi + noun for a cause.",
  "can": [
   "Give a purpose with iji: E tinyere nnyocha iji mee nchọpụta",
   "Name an occasion with maka: … gara Rom maka olili ahụ",
   "Give a cause with n'ihi + noun, and ask Gịnị mere … ji …?"
  ],
  "words": [
   [
    "iji",
    "in order to",
    "particle"
   ],
   [
    "n'ihi",
    "because of",
    "prep"
   ],
   [
    "maka",
    "for (a purpose or occasion)",
    "prep"
   ],
   [
    "hazie",
    "organize, plan",
    "v"
   ],
   [
    "zuo ike",
    "rest",
    "phrase"
   ],
   [
    "olili",
    "funeral",
    "n"
   ],
   [
    "isiokwu",
    "theme, topic",
    "n"
   ],
   [
    "nchekwa",
    "safety",
    "n"
   ],
   [
    "lelee",
    "look at, check on",
    "v"
   ],
   [
    "zụta",
    "buy",
    "v"
   ],
   [
    "ezinụlọ",
    "family, household",
    "n"
   ]
  ],
  "grammar": {
   "title": "Purpose with iji, cause with n'ihi",
   "summary": "iji + verb gives the purpose of an action: E tinyere nnyocha iji mee nchọpụta (An inquiry was set up to investigate).",
   "body": [
    "**iji** + verb expresses purpose, 'in order to'. The verb after iji has no subject of its own and, in the attested examples, usually ends in -e or -a: **iji mee**, **iji hazie**, **iji zuo ike**. Example: **E tinyere nnyocha iji mee nchọpụta** (An inquiry was set up in order to investigate).",
    "The purpose clause comes after the main action: **Nke a bụ mgbe ndị mmadụ na-aga ebe dị iche nke ukwu site n’ebe ha na-ebikarị ndụ ụbọchị-ruo-ụbọchị ha iji zuo ike ma nwee an̄ụrị** (This is when people go to a place very different from their everyday life to relax and have fun). Two purposes can share one iji, joined by **ma**: **iji zuo ike ma nwee an̄ụrị**.",
    "**n'ihi** + noun gives a cause, 'because of': **Agịga igwe n'ese n'elu mmiri n'ihi ike n'arụ ọrụ n'elu mmiri** (The steel needle floats on top of the water because of surface tension). Compare **n'ihi na** + a full clause, taught at A1: plain **n'ihi** is followed by a noun phrase.",
    "**maka** + noun names the occasion or goal: **Ihe karịrị nde mmadụ anọ gara Rom maka olili ahụ** (Over four million people went to Rome for the funeral). To ask about purpose, use the frame **Gịnị mere … ji …?**, as the course's **Gịnị kpatara i ji chọọ ịrụ ọrụ na anyị?** (Why do you want to work with us?) shows with kpatara."
   ],
   "ex": [
    [
     "E tinyere nnyocha iji mee nchọpụta.",
     "An inquiry was set up to investigate."
    ],
    [
     "Ụzọ mmiri ndị ime obodo nwere ike ịbụ ezigbo isiokwu iji hazie oge ezumike.",
     "Inland waterways can be a good theme to plan a holiday around."
    ],
    [
     "Agịga igwe n'ese n'elu mmiri n'ihi ike n'arụ ọrụ n'elu mmiri.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Ihe karịrị nde mmadụ anọ gara Rom maka olili ahụ.",
     "Over four million people went to Rome for the funeral."
    ],
    [
     "Tupu ị gaa lelee onye e merụrụ, i ga-ebu ụzọ nyochaa gburugburu ebe ihe mere iji hụ maka nchekwa gị.",
     "Before you go and check on the victim, you must first survey the scene to make sure you are safe."
    ]
   ],
   "drills": [
    [
     "Say in Igbo: An inquiry was set up to investigate.",
     [
      "E tinyere nnyocha iji mee nchọpụta."
     ]
    ],
    [
     "Say in Igbo: Over four million people went to Rome for the funeral.",
     [
      "Ihe karịrị nde mmadụ anọ gara Rom maka olili ahụ."
     ]
    ],
    [
     "Say in Igbo: I went to the market to buy food.",
     [
      "Agara m ahịa iji zụta nri."
     ]
    ],
    [
     "Say in Igbo: Why did you go to the market?",
     [
      "Gịnị mere i ji gaa ahịa?"
     ]
    ],
    [
     "Say in Igbo: The steel needle floats on top of the water because of surface tension.",
     [
      "Agịga igwe n'ese n'elu mmiri n'ihi ike n'arụ ọrụ n'elu mmiri."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Gịnị mere i ji gaa?",
   "lines": [
    [
     "A",
     "Gịnị mere i ji gaa ahịa ụnyaahụ?",
     "Why did you go to the market yesterday?"
    ],
    [
     "B",
     "Agara m ahịa iji zụta nri maka ezinụlọ m.",
     "I went to the market to buy food for my family."
    ],
    [
     "A",
     "Ị ga-aga Enugu echi?",
     "Will you go to Enugu tomorrow?"
    ],
    [
     "B",
     "Ee. Aga m aga Enugu iji lelee nne m.",
     "Yes. I will go to Enugu to check on my mother."
    ],
    [
     "A",
     "Gịnị mere?",
     "What happened?"
    ],
    [
     "B",
     "Ahụ adịghị ya mma n'ihi ahụ ọkụ.",
     "She is not well because of a fever."
    ],
    [
     "A",
     "Ndo. Ka emesịa!",
     "Sorry. Goodbye!"
    ],
    [
     "B",
     "Daalụ!",
     "Thanks!"
    ]
   ],
   "qs": [
    {
     "q": "Why did B go to the market?",
     "a": [
      "to buy food",
      "to buy food for the family"
     ]
    },
    {
     "q": "Why will B go to Enugu?",
     "a": [
      "to check on the mother",
      "to see the mother",
      "because the mother is ill"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Enwere m ike …? Ability, possibility and permission",
  "goal": "Say what someone can or may do, ask for permission and say what is not possible, using nwere ike and its negative.",
  "can": [
   "Say what is possible with … nwere ike + ị-verb",
   "Ask permission with Enwere m ike …?",
   "Say cannot with enweghị ike and nwebeghị ike"
  ],
  "words": [
   [
    "nwere ike",
    "can, may",
    "phrase"
   ],
   [
    "enweghị ike",
    "cannot",
    "phrase"
   ],
   [
    "ibiri",
    "to borrow",
    "v"
   ],
   [
    "diksonari",
    "dictionary",
    "n"
   ],
   [
    "ajụjụ",
    "question",
    "n"
   ],
   [
    "ịhọrọ",
    "to choose",
    "v"
   ],
   [
    "ịhụta",
    "to come across, to find",
    "v"
   ],
   [
    "ịda",
    "to fall, to collapse",
    "v"
   ],
   [
    "kwere omume",
    "be possible",
    "phrase"
   ],
   [
    "ndị njem",
    "travellers",
    "n"
   ]
  ],
  "grammar": {
   "title": "Can, may and cannot with nwere ike",
   "summary": "nwere ike + an ị-infinitive means 'can' or 'may': Ndị njem nwere ike ịhụta ụmụ anụ ọtapịa (Travellers may come across animal pests).",
   "body": [
    "**nwere ike** (literally 'has strength') + an infinitive in **ị-/i-** means 'can' or 'may': **Ndị njem nwere ike ịhụta ụmụ anụ ọtapịa ndị nke ha na-amaghị n'ebe ụlọ ha** (Travellers may come across animal pests that they do not know from their home regions). The verb does not change for person (WALS: no person marking on the verb).",
    "The same frame expresses possibility with things as subjects: **Mgbidi na mkpuchi elu nke ọgba akpụrụ mmiri nwere ike ịda ma mechie mgbawa** (The walls and roofs of ice caves can collapse and cracks can get closed). It also describes options: **Di na nwunye ndị a nwere ike ịhọrọ ime atụmatụ mkpọta nwa maka nwa ha** (These couples may choose to make an adoption plan for their baby).",
    "To ask permission, use **Enwere m ike …?** (May I …?): **Enwere m ike ibiri gi diksonari a?** (Can I borrow this dictionary?). Igbo marks yes/no questions by intonation only (WALS), so the word order is the same as in a statement.",
    "For 'cannot', the verb takes the negative: **enweghị ike** (cannot) and **nwebeghị ike** (has not yet been able): **O nwebeghị ike ịn̄ụ ọgwụ ndị ahụ o kwesịrị iji merie mgbu ya** (He has been unable to take the drugs he needs to overcome his pain). Something that is possible **kwere omume**: **Njem nnọgharị ụgbọala kwere omume ma I nwee nnukwu ụgbọala** (Car camping is possible if you have a large car)."
   ],
   "ex": [
    [
     "Enwere m ike ibiri gi diksonari a?",
     "Can I borrow this dictionary?"
    ],
    [
     "Ndị njem nwere ike ịhụta ụmụ anụ ọtapịa ndị nke ha na-amaghị n'ebe ụlọ ha.",
     "Travellers may come across animal pests that they do not know from their home regions."
    ],
    [
     "Mgbidi na mkpuchi elu nke ọgba akpụrụ mmiri nwere ike ịda ma mechie mgbawa.",
     "The walls and roofs of ice caves can collapse and cracks can get closed."
    ],
    [
     "Di na nwunye ndị a nwere ike ịhọrọ ime atụmatụ mkpọta nwa maka nwa ha.",
     "These couples may choose to make an adoption plan for their baby."
    ],
    [
     "O nwebeghị ike ịn̄ụ ọgwụ ndị ahụ o kwesịrị iji merie mgbu ya dị ka a machibidoro ha iwu site n’Egwuregwu.",
     "He has been unable to take the drugs needed to overcome his pain, as they are banned from the Games."
    ]
   ],
   "drills": [
    [
     "Say in Igbo: Can I borrow this dictionary?",
     [
      "Enwere m ike ibiri gi diksonari a?"
     ]
    ],
    [
     "Say in Igbo: Can I ask you another question?",
     [
      "Enwere m ike ịjụ gị ajụjụ ọzọ?"
     ]
    ],
    [
     "Say in Igbo: You can go.",
     [
      "Ị nwere ike ịga."
     ]
    ],
    [
     "Say in Igbo: I cannot come tomorrow.",
     [
      "Enweghị m ike ịbịa echi."
     ]
    ],
    [
     "Say in Igbo: These couples may choose to make an adoption plan for their baby.",
     [
      "Di na nwunye ndị a nwere ike ịhọrọ ime atụmatụ mkpọta nwa maka nwa ha."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Enwere m ike …?",
   "lines": [
    [
     "A",
     "Ndewo! Enwere m ike ibiri gi diksonari a?",
     "Hello! Can I borrow this dictionary?"
    ],
    [
     "B",
     "Ee. Ị nwere ike iji ya taa.",
     "Yes. You can use it today."
    ],
    [
     "A",
     "Daalụ! Enwere m ike ịjụ gị ajụjụ ọzọ?",
     "Thanks! Can I ask you another question?"
    ],
    [
     "B",
     "Ee, biko.",
     "Yes, please."
    ],
    [
     "A",
     "Ị nwere ike ịbịa ụlọ m echi?",
     "Can you come to my house tomorrow?"
    ],
    [
     "B",
     "Enweghị m ike ịbịa echi. Enwere m ọrụ.",
     "I cannot come tomorrow. I have work."
    ],
    [
     "A",
     "Ọ dị mma. Ka emesịa!",
     "All right. Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "What does A want to borrow?",
     "a": [
      "a dictionary",
      "the dictionary"
     ]
    },
    {
     "q": "Why can't B come tomorrow?",
     "a": [
      "B has work",
      "because B has work",
      "work"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ịmụta, mkpọpụta, nchọpụta: verbs as nouns",
  "goal": "Use infinitives as subjects and recognise abstract nouns made from verbs, so you can write in a more formal, compact style.",
  "can": [
   "Use an ị-infinitive as a subject: Ịtụ atụ nke boomerang bụ nka",
   "Recognise n-/m- nouns made from verbs: mkpọpụta from akpọpụta, nnyocha from nyocha",
   "Pair a verb with its noun in one sentence: kwadoro … ntinye"
  ],
  "words": [
   [
    "nchọpụta",
    "discovery, finding",
    "n"
   ],
   [
    "nnyocha",
    "investigation, inquiry",
    "n"
   ],
   [
    "mgbanwe",
    "change",
    "n"
   ],
   [
    "ịgbanwe",
    "to change",
    "v"
   ],
   [
    "kwadoro",
    "supported",
    "v"
   ],
   [
    "ntinye",
    "inclusion, putting in",
    "n"
   ],
   [
    "mkpọpụta",
    "pronunciation",
    "n"
   ],
   [
    "mmụta",
    "learning",
    "n"
   ],
   [
    "ịmụta",
    "to learn",
    "v"
   ],
   [
    "nka",
    "skill",
    "n"
   ],
   [
    "asụsụ",
    "language",
    "n"
   ],
   [
    "omenala",
    "culture, custom",
    "n"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: infinitives and abstract nouns",
   "summary": "An ị-infinitive can be a subject, like English '-ing': Ịtụ atụ nke boomerang bụ nka ama ama (Boomerang throwing is a popular skill).",
   "body": [
    "An infinitive with **ị-/i-** can stand as the subject of a sentence, like English '-ing': **Ịtụ atụ nke boomerang bụ nka ama ama nke ọtụtụ ndị njem nleta chọrọ inweta** (Boomerang throwing is a popular skill that many tourists want to acquire). Two infinitives can share one predicate, joined by **na**: **Ibi na ịrụ ọrụ afọ ofufo na mba ofesi bụ ezigbo ụzọ …** (Living and volunteering in a foreign country is a great way …).",
    "Many abstract nouns are made from verbs with a nasal **n-/m-** prefix. One attested sentence shows verb and noun side by side: **Mkpọpụta okwu dịtụ mfe n' Ịtalịan ebe ọtụtụ mkpụrụokwu bụ ndị a na-akpọpụta kpọmkwen etu esi dee ha**. Here **mkpọpụta** (pronunciation) is the noun and **a na-akpọpụta** (are pronounced) is the verb.",
    "The same pairing appears in **Ọbụghị mmadụ niile kwadoro ntinye ụmụ nwanyị n'ọkwa** (Not all were supportive of the inclusion of the women's ranks): **kwadoro** is the verb 'supported' and **ntinye** is the noun matching **tinye** 'put in'. In **E tinyere nnyocha iji mee nchọpụta** the verb **tinyere** sits beside two such nouns, **nnyocha** (inquiry; compare **I nyochaa** 'if you examine') and **nchọpụta** (finding).",
    "These nouns behave like any other noun: they take **ahụ** and **nke** after them, following Igbo's noun-first order (WALS: Noun-Demonstrative, Noun-Genitive): **Ihe nchọpụta ahụ nyekwara ntụziaka gbasara mmalite ipu nku n'ụmụ nnụnụ** (The find also grants insight into the evolution of feathers in birds)."
   ],
   "ex": [
    [
     "Ịtụ atụ nke boomerang bụ nka ama ama nke ọtụtụ ndị njem nleta chọrọ inweta.",
     "Boomerang throwing is a popular skill that many tourists want to acquire."
    ],
    [
     "Mkpọpụta okwu dịtụ mfe n' Ịtalịan ebe ọtụtụ mkpụrụokwu bụ ndị a na-akpọpụta kpọmkwen etu esi dee ha",
     "Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written."
    ],
    [
     "Ọbụghị mmadụ niile kwadoro ntinye ụmụ nwanyị n'ọkwa.",
     "Not all were supportive of the inclusion of the women's ranks."
    ],
    [
     "Ihe nchọpụta ahụ nyekwara ntụziaka gbasara mmalite ipu nku n'ụmụ nnụnụ.",
     "The find also grants insight into the evolution of feathers in birds."
    ],
    [
     "Ibi na ịrụ ọrụ afọ ofufo na mba ofesi bụ ezigbo ụzọ a ga-esi mata omenala dị iche, zute ndị mmadụ ọhụrụ, mụọ maka gị, nweta mmetụta nke echiche ma nwetakwa ụmụ nka ọhụrụ.",
     "Living and volunteering in a foreign country is a great way to get to know a different culture, meet new people, learn about yourself, get a sense of perspective and even gain new skills."
    ]
   ],
   "drills": [
    [
     "Say in Igbo: Boomerang throwing is a popular skill that many tourists want to acquire.",
     [
      "Ịtụ atụ nke boomerang bụ nka ama ama nke ọtụtụ ndị njem nleta chọrọ inweta."
     ]
    ],
    [
     "Say in Igbo: Not all were supportive of the inclusion of the women's ranks.",
     [
      "Ọbụghị mmadụ niile kwadoro ntinye ụmụ nwanyị n'ọkwa."
     ]
    ],
    [
     "Say in Igbo: Pronunciation is relatively easy in Italian.",
     [
      "Mkpọpụta okwu dịtụ mfe n' Ịtalịan."
     ]
    ],
    [
     "Say in Igbo: Learning a new language is not easy.",
     [
      "Ịmụta asụsụ ọhụrụ adịghị mfe."
     ]
    ],
    [
     "Say in Igbo: The find also grants insight into the evolution of feathers in birds.",
     [
      "Ihe nchọpụta ahụ nyekwara ntụziaka gbasara mmalite ipu nku n'ụmụ nnụnụ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ịmụta asụsụ ọhụrụ",
   "lines": [
    [
     "A",
     "Ịmụta asụsụ ọhụrụ dị mfe?",
     "Is learning a new language easy?"
    ],
    [
     "B",
     "Ọ dabeere n'asụsụ ahụ. Mkpọpụta okwu dịtụ mfe n' Ịtalịan.",
     "It depends on the language. Pronunciation is relatively easy in Italian."
    ],
    [
     "A",
     "Gịnị bụ ihe kachasị sie ike?",
     "What is the hardest thing?"
    ],
    [
     "B",
     "Ịghọta ndị mmadụ mgbe ha na-ekwu okwu ọsịsọ.",
     "Understanding people when they speak fast."
    ],
    [
     "A",
     "Ibi na mba ofesi ga-enyere gị aka?",
     "Will living abroad help you?"
    ],
    [
     "B",
     "Ee. Ibi na mba ofesi bụ ezigbo ụzọ a ga-esi mata omenala dị iche.",
     "Yes. Living abroad is a great way to get to know a different culture."
    ],
    [
     "A",
     "Ọ bụ eziokwu. Mgbanwe ahụ na-ara ahụ, mana ọ bara uru.",
     "That's true. The change is hard, but it is worthwhile."
    ]
   ],
   "qs": [
    {
     "q": "Which language has relatively easy pronunciation, according to B?",
     "a": [
      "Italian"
     ]
    },
    {
     "q": "What does B find hardest?",
     "a": [
      "understanding people who speak fast",
      "understanding fast speech"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion paragraph on learning a language abroad. Use at least one infinitive as a subject and at least two nouns made from verbs.",
   "sub": "A good answer opens with an ị-infinitive subject, uses nouns such as mmụta, mgbanwe or mkpọpụta, and closes with a balanced judgement.",
   "use": [
    "ịmụta",
    "mgbanwe",
    "omenala"
   ],
   "model": [
    "Ịmụta asụsụ ọhụrụ adịghị mfe. Mkpọpụta okwu na-ara ahụ mgbe ụfọdụ. Ibi na mba ofesi bụ ezigbo ụzọ a ga-esi mata omenala dị iche. Mgbanwe ahụ na-ara ahụ, mana ọ bara uru.",
    "The model puts the activities themselves (ịmụta, ibi) in subject position and uses abstract nouns to keep the style compact."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kpatara, butere, n'ihi nke ahụ: cause and effect",
  "goal": "Explain causes and results within and across sentences, using kpatara, butere, n'ihi + noun, N’ihi nke ahụ and nke a mere na.",
  "can": [
   "Name a cause with kpatara or butere",
   "Give a cause inside a sentence with n'ihi + noun",
   "Link a result to the previous sentence with N’ihi nke ahụ or nke a mere na"
  ],
  "words": [
   [
    "kpatara",
    "caused",
    "v"
   ],
   [
    "butere",
    "brought about, led to",
    "v"
   ],
   [
    "ibute",
    "to bring about, to contract (a disease)",
    "v"
   ],
   [
    "N’ihi nke ahụ",
    "as a result of that",
    "phrase"
   ],
   [
    "nke a mere na",
    "so that, with the result that",
    "phrase"
   ],
   [
    "mmetụta",
    "effect, impact",
    "n"
   ],
   [
    "imetụta",
    "to affect",
    "v"
   ],
   [
    "nsi",
    "poison, toxin",
    "n"
   ],
   [
    "ọnọdụ",
    "condition, situation",
    "n"
   ],
   [
    "ihe mberede",
    "accident",
    "n"
   ],
   [
    "merụrụ ahụ",
    "got injured",
    "phrase"
   ],
   [
    "ọrịa",
    "disease",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "kpatara makes the cause the subject: Gịnị kpatara ihe mberede ahụ? (What caused the accident?).",
   "body": [
    "**kpatara** ('caused') puts the cause in subject position and the result after the verb: **Otu ihu igwe ọjọọ nke kpatara ọdịda nlotu ahụ gbochikwara ọchịchọ ahụ** (The same bad weather that had caused the aborted landing also hampered the search). Igbo has no passive (WALS), so where English says 'is caused by', Igbo keeps the cause as subject: **Ọrịa na-efe efe bụ otu nke patoginụ kpatara** (An infectious disease is one that a pathogen causes).",
    "**butere** ('brought about, led to') works the same way: **Ndị ọka mmụta sayensị sị na mgbasa nkụkọta isi ahụ butere dị ukwu** (Scientists say the explosion caused by the collision was massive). With diseases, **ibute** means to contract or carry an illness: **Ụfọdụ ndị ọrịa enweela ike ibute ọrịa ahụ n'ụlọ ọgwụ** (Some patients might have contracted the bug in the hospital).",
    "To link a result to the previous sentence, start the new sentence with **N’ihi nke ahụ** or **N'ihi nke a** ('as a result'): **N’ihi nke ahụ, ụdị azụ abụọ ekpochapụla, ma abụọ ndị ọzọ abụrụla ndị nọ n’ihe ize ndụ** (As a result, two fish species have become extinct, and two others have become endangered).",
    "Inside one sentence, **n'ihi** + noun puts the cause after the result: **Azụ na anwụkwarị n'ihi ọnọdụ nsi dị oke elu n'ime mmiri** (Fish often die because of the high concentration of the toxin in the water). **nke a mere na** ('this made it that') adds a consequence: **Mosasaurus bụbu isi n'anụ na-eri anụ n’oge ya, nke a mere na onweghi ihe na-atụ ya egwu** (Mosasaurus was the apex predator of its time, so it feared nothing)."
   ],
   "ex": [
    [
     "Otu ihu igwe ọjọọ nke kpatara ọdịda nlotu ahụ gbochikwara ọchịchọ ahụ.",
     "The search had been hampered by the same bad weather that had caused the aborted landing."
    ],
    [
     "Ndị ọka mmụta sayensị sị na mgbasa nkụkọta isi ahụ butere dị ukwu.",
     "Scientists say the explosion caused by the collision was massive."
    ],
    [
     "N’ihi nke ahụ, ụdị azụ abụọ ekpochapụla, ma abụọ ndị ọzọ abụrụla ndị nọ n’ihe ize ndụ, gụnyere humpback chub.",
     "As a result, two fish species have become extinct, and two others have become endangered, including the humpback chub."
    ],
    [
     "Azụ na anwụkwarị n'ihi ọnọdụ nsi dị oke elu n'ime mmiri.",
     "Fish often die because of the high concentration of the toxin in the water."
    ],
    [
     "Mosasaurus bụbu isi n'anụ na-eri anụ n’oge ya, nke a mere na onweghi ihe na-atụ ya egwu, karịa mosasaurs ibe ya.",
     "Mosasaurus was the apex predator of its time, so it feared nothing, except other mosasaurs."
    ]
   ],
   "drills": [
    [
     "Say in Igbo: What caused the accident?",
     [
      "Gịnị kpatara ihe mberede ahụ?"
     ]
    ],
    [
     "Say in Igbo: Fish often die because of the high concentration of the toxin in the water.",
     [
      "Azụ na anwụkwarị n'ihi ọnọdụ nsi dị oke elu n'ime mmiri."
     ]
    ],
    [
     "Say in Igbo: Scientists say the explosion caused by the collision was massive.",
     [
      "Ndị ọka mmụta sayensị sị na mgbasa nkụkọta isi ahụ butere dị ukwu."
     ]
    ],
    [
     "Say in Igbo: As a result, two fish species have become extinct.",
     [
      "N’ihi nke ahụ, ụdị azụ abụọ ekpochapụla."
     ]
    ],
    [
     "Say in Igbo: However, the driver sustained serious injuries to the head.",
     [
      "N'agbanyeghị nke a, onye ọkwọ ụgbọ merụrụ ezigbo ahụ n'isi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Gịnị kpatara ihe mberede ahụ?",
   "lines": [
    [
     "A",
     "Ị maara maka ihe mberede ahụ?",
     "Do you know about the accident?"
    ],
    [
     "B",
     "Ee. Ụgbọ ala kụrụ otu ụlọ, mana onweghi onye nọ n'ime ụlọ ahụ merụrụ ahụ.",
     "Yes. A car hit a house, but no one inside the house was hurt."
    ],
    [
     "A",
     "Gịnị kpatara ihe mberede ahụ?",
     "What caused the accident?"
    ],
    [
     "B",
     "Ndị uwe ojii kwuru na ụzọ na-amị amị n'ihi mmiri ozuzo.",
     "The police said the road was slippery because of the rain."
    ],
    [
     "A",
     "Onye ọkwọ ụgbọ ahụ kwanụ?",
     "And the driver?"
    ],
    [
     "B",
     "N'agbanyeghị nke a, onye ọkwọ ụgbọ merụrụ ezigbo ahụ n'isi.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "A",
     "N'ihi nke a, e mechiri ụzọ ahụ?",
     "As a result, was the road closed?"
    ],
    [
     "B",
     "Ee. E mechiri nwa oge okporo ụzọ ahụ.",
     "Yes. The road was temporarily closed."
    ]
   ],
   "qs": [
    {
     "q": "What caused the accident, according to the police?",
     "a": [
      "a slippery road",
      "the road was slippery because of the rain",
      "rain"
     ]
    },
    {
     "q": "Who was injured?",
     "a": [
      "the driver"
     ]
    },
    {
     "q": "What happened to the road?",
     "a": [
      "it was temporarily closed",
      "it was closed"
     ]
    }
   ]
  },
  "text": {
   "title": "Red tide",
   "kind": "Article",
   "paras": [
    [
     "Ihe n’ebute taid n’acha uhie uhie bu oke Karenia brevis, otu single-celled organism n’agba na mmiri. Ihe okike nwere ike ịgbagha onwe ha iweta maka ezigbo ọnọdụ, nke ga eme ka nje a bụ alge mụbaa n'ụzọ dị egwu.",
     "Red tide is caused by a higher than normal concentration of Karenia brevis, a naturally occurring single-celled marine organism. Natural factors can intersect to produce ideal conditions, allowing this algae to increase in number dramatically."
    ],
    [
     "Algee na-emepụta nsi nke akwara ozi nke nwere ike ịgbanyụ akwara na ma mmadụ ma azụ. Azụ na anwụkwarị n'ihi ọnọdụ nsi dị oke elu n'ime mmiri.",
     "The algae produces a neurotoxin that can disable nerves in both humans and fish. Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Nke a nwere ike imetụta ndị mmadụ site n'ikuru mmiri o metụtara nke oke ikuku na ebili bugara n'ikuku.",
     "Humans can be affected by breathing affected water taken into the air by wind and waves."
    ]
   ],
   "qs": [
    {
     "q": "What causes red tide?",
     "a": [
      "Karenia brevis",
      "a high concentration of Karenia brevis"
     ]
    },
    {
     "q": "Why do fish die?",
     "a": [
      "because of the toxin",
      "because of high concentrations of the toxin in the water"
     ]
    },
    {
     "q": "How can people be affected?",
     "a": [
      "by breathing affected water carried into the air",
      "by breathing affected water"
     ]
    }
   ]
  }
 }
]);
