import { advBlock } from './_adv.js';

// Cantonese B1–C2 depth block: 17 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_YUE_2 = advBlock('yue', 34, [
 {
  "level": "A1",
  "title": "係咪, 有冇, 鍾唔鍾意: yes/no questions",
  "goal": "Ask and answer simple yes/no questions about what someone has, drinks, eats and can do.",
  "can": [
   "Ask with verb–唔–verb: 你飲唔飲茶㗎？",
   "Ask with 有冇 and 係咪: 你有冇筆呀？ 呢把遮係咪你㗎？",
   "Answer by repeating the verb: 有 / 冇, 識 / 唔識"
  ],
  "words": [
   [
    "係咪",
    "is it …?; is it true that …?",
    "phrase",
    "hai6 mai6"
   ],
   [
    "有冇",
    "is there …?; do you have …?",
    "phrase",
    "jau5 mou5"
   ],
   [
    "茶",
    "tea",
    "n",
    "caa⁴"
   ],
   [
    "筆",
    "pen",
    "n",
    "bat¹"
   ],
   [
    "肉",
    "meat",
    "n",
    "juk⁶"
   ],
   [
    "識",
    "to know (a person); to know how to",
    "v",
    "sik1"
   ],
   [
    "揸車",
    "to drive a car",
    "v",
    "zaa1 ce1"
   ],
   [
    "安全",
    "safe",
    "adj",
    "on¹ cyun⁴"
   ],
   [
    "新嚟",
    "newly arrived",
    "phrase",
    "san1 lai4"
   ],
   [
    "食齋",
    "to be a vegetarian",
    "v",
    "sik6 zaai1"
   ],
   [
    "車",
    "car",
    "n",
    "ce1"
   ]
  ],
  "grammar": {
   "title": "Yes/no questions: verb–唔–verb, 有冇 and 係咪",
   "summary": "Say the verb, then 唔, then the verb again: 你飲唔飲茶㗎？ (Do you drink tea?)",
   "body": [
    "Cantonese has no word like English “do”. To ask a yes/no question, say the verb twice with **唔** in the middle: **飲唔飲** (drink or not drink). 你飲唔飲茶㗎？ means “Do you drink tea?”",
    "If the word has two syllables, repeat only the first one before **唔**: 鍾意 gives **鍾唔鍾意**, 安全 gives **安唔安全**. See 你鍾唔鍾意我㗎？ and 安唔安全㗎？",
    "Two verbs are special. 有 gives **有冇**: 你有冇筆呀？ And 係 gives **係咪**: 呢把遮係咪你㗎？ (Is this your umbrella?)",
    "There is no single word for “yes” or “no”. Answer with the verb from the question: **有** or **冇**, **識** or **唔識**, **係** or **唔係**. A full “no” sentence looks like 我唔飲茶。"
   ],
   "ex": [
    [
     "你飲唔飲茶㗎？",
     "nei5 jam2 m4 jam2 caa4 gaa3? — Do you drink tea?"
    ],
    [
     "你有冇筆呀？",
     "nei5 jau5 mou5 bat1 aa3? — Do you have a pen?"
    ],
    [
     "呢把遮係咪你㗎？",
     "ni1 baa2 ze1 hai6 mai6 nei5 gaa3? — Is this your umbrella?"
    ],
    [
     "你識唔識揸車㗎？",
     "nei5 sik1 m4 sik1 zaa1 ce1 gaa3? — Do you know how to drive a car?"
    ],
    [
     "安唔安全㗎？",
     "on1 m4 on1 cyun4 gaa3? — Is it safe?"
    ],
    [
     "你食唔食肉㗎？",
     "nei5 sik6 m4 sik6 juk6 gaa3? — Do you eat meat?"
    ]
   ],
   "drills": [
    [
     "Ask in Cantonese: Do you drink tea? (飲, ending in 㗎)",
     [
      "你飲唔飲茶㗎？"
     ]
    ],
    [
     "Ask in Cantonese: Do you have a pen? (ending in 呀)",
     [
      "你有冇筆呀？"
     ]
    ],
    [
     "Ask in Cantonese: Is it safe? (安全, ending in 㗎)",
     [
      "安唔安全㗎？"
     ]
    ],
    [
     "Ask in Cantonese: Do you eat meat? (ending in 㗎)",
     [
      "你食唔食肉㗎？"
     ]
    ],
    [
     "Ask in Cantonese: Are you new here? (係咪, 新嚟, ending in 㗎)",
     [
      "你係咪新嚟㗎？"
     ]
    ],
    [
     "Say in Cantonese: I don’t drink tea.",
     [
      "我唔飲茶。"
     ]
    ]
   ],
   "mistake": [
    "你有唔有筆呀？",
    "你有冇筆呀？",
    "The negative of 有 is 冇, not 唔有, so the question form is 有冇."
   ]
  },
  "dialogue": {
   "title": "你係咪新嚟㗎？",
   "lines": [
    [
     "A",
     "你係咪新嚟㗎？",
     "nei5 hai6 mai6 san1 lai4 gaa3? — Are you new here?"
    ],
    [
     "B",
     "係呀。我叫阿明。",
     "hai6 aa3. ngo5 giu3 aa3 ming4. — Yes. My name is Ming."
    ],
    [
     "A",
     "你飲唔飲茶㗎？",
     "nei5 jam2 m4 jam2 caa4 gaa3? — Do you drink tea?"
    ],
    [
     "B",
     "飲呀。我好鍾意飲茶。",
     "jam2 aa3. ngo5 hou2 zung1 ji3 jam2 caa4. — Yes. I like tea very much."
    ],
    [
     "A",
     "你食唔食肉㗎？",
     "nei5 sik6 m4 sik6 juk6 gaa3? — Do you eat meat?"
    ],
    [
     "B",
     "唔食。我係食齋嘅。",
     "m4 sik6. ngo5 hai6 sik6 zaai1 ge3. — No. I am a vegetarian."
    ],
    [
     "A",
     "你識唔識揸車㗎？",
     "nei5 sik1 m4 sik1 zaa1 ce1 gaa3? — Do you know how to drive a car?"
    ],
    [
     "B",
     "識，但係我冇車。",
     "sik1, daan6 hai6 ngo5 mou5 ce1. — Yes, but I don’t have a car."
    ]
   ],
   "qs": [
    {
     "q": "What does Ming not eat?",
     "a": [
      "meat"
     ]
    },
    {
     "q": "Does Ming have a car?",
     "a": [
      "no",
      "no, he can drive but has no car"
     ]
    }
   ]
  },
  "text": {
   "title": "我個朋友",
   "kind": "Story",
   "paras": [
    [
     "我有一個朋友，佢叫阿明。佢係新嚟嘅。",
     "ngo5 jau5 jat1 go3 pang4 jau5, keoi5 giu3 aa3 ming4. keoi5 hai6 san1 lai4 ge3. — I have a friend. His name is Ming. He is new here."
    ],
    [
     "阿明唔食肉，佢係食齋嘅。佢好鍾意飲茶。",
     "aa3 ming4 m4 sik6 juk6, keoi5 hai6 sik6 zaai1 ge3. keoi5 hou2 zung1 ji3 jam2 caa4. — Ming does not eat meat; he is a vegetarian. He likes tea very much."
    ],
    [
     "佢識揸車，但係佢冇車。今日佢問我：「你今晚得唔得閒呀？」我話：「得閒！」",
     "keoi5 sik1 zaa1 ce1, daan6 hai6 keoi5 mou5 ce1. gam1 jat6 keoi5 man6 ngo5: “nei5 gam1 maan5 dak1 m4 dak1 haan4 aa3?” ngo5 waa6: “dak1 haan4!” — He can drive, but he has no car. Today he asked me, “Are you free tonight?” I said, “Yes!”"
    ]
   ],
   "qs": [
    {
     "q": "What does Ming like to drink?",
     "a": [
      "tea"
     ]
    },
    {
     "q": "What did Ming ask today?",
     "a": [
      "are you free tonight",
      "if I am free tonight"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a new classmate (about 80 characters). Say who you are, tell them one or two things about yourself, and ask at least four yes/no questions.",
   "sub": "A name, one fact about you, and questions with verb–唔–verb and 有冇.",
   "use": [
    "食齋",
    "揸車",
    "新嚟"
   ],
   "model": [
    "你好！我叫阿明。我係新嚟嘅。我想問你，你飲唔飲茶㗎？你食唔食肉㗎？我係食齋嘅，我唔食肉。你有冇車呀？你識唔識揸車㗎？我識揸車，但係我冇車。你今晚得唔得閒呀？我想同你一齊飲茶。",
    "Short sentences; every question uses the verb twice with 唔, or 有冇."
   ]
  }
 },
 {
  "level": "A2",
  "title": "俾杯水我: giving, lending and phoning",
  "goal": "Ask for things, lend and return them, and leave a message about a phone call.",
  "can": [
   "Ask for something with 俾 + thing + person: 唔該俾杯水我吖",
   "Say who receives something with 俾: 借你本書俾我, 打電話俾我",
   "Give back with 返: 還返俾你"
  ],
  "words": [
   [
    "借",
    "to lend; to borrow",
    "v",
    "ze3"
   ],
   [
    "還",
    "to return, to give back",
    "v",
    "waan4"
   ],
   [
    "送",
    "to give (a present); to take someone somewhere",
    "v",
    "sung³"
   ],
   [
    "地址",
    "address",
    "n",
    "dei⁶ zi²"
   ],
   [
    "電話號碼",
    "telephone number",
    "n",
    "din6 waa2 hou6 maa5"
   ],
   [
    "短訊",
    "text message",
    "n",
    "dyun2 seon3"
   ],
   [
    "響",
    "to ring; loud",
    "v",
    "hoeng2"
   ],
   [
    "紙",
    "paper",
    "n",
    "zi2"
   ],
   [
    "生日禮物",
    "birthday present",
    "n",
    "saang1 jat6 lai5 mat6"
   ],
   [
    "肯",
    "to be willing to",
    "v",
    "hang2"
   ],
   [
    "啱啱",
    "just now, just",
    "adv",
    "ngaam1 ngaam1"
   ]
  ],
  "grammar": {
   "title": "Giving and receiving: 俾 + thing + person",
   "summary": "The thing comes before the person: 俾嗰本書我。 (Give me that book.)",
   "body": [
    "With **俾** (to give), say the thing first and the person last: **俾嗰本書我**. English “give me that book” has the opposite order.",
    "For a polite request, put **唔該** in front and **吖** at the end: 唔該俾杯水我吖。 (I’d like a glass of water.)",
    "With other verbs, such as 借 (lend) and 送 (give as a present), **俾** introduces the person at the end: 唔該借你本書俾我吖。 and 佢送咗對好靚嘅鞋俾我。",
    "Phone calls work the same way: **打電話俾** + person. 我叫佢五點打電話俾我。 means “I asked her to call me at five o’clock.” You will also see 俾 written 畀; it is the same word."
   ],
   "ex": [
    [
     "俾嗰本書我。",
     "bei2 go2 bun2 syu1 ngo5. — Give me that book."
    ],
    [
     "唔該俾杯水我吖。",
     "m4 goi1 bei2 bui1 seoi2 ngo5 aa1. — I'd like a glass of water."
    ],
    [
     "我俾咗我個地址佢。",
     "ngo5 bei2 zo2 ngo5 go3 dei6 zi2 keoi5. — I gave him my address."
    ],
    [
     "唔該借你本書俾我吖。",
     "m4 goi1 ze3 nei5 bun2 syu1 bei2 ngo5 aa1. — Lend me your book, please."
    ],
    [
     "佢送咗對好靚嘅鞋俾我。",
     "keoi5 sung3 zo2 deoi3 hou2 leng3 ge3 haai4 bei2 ngo5. — She gave me a nice pair of shoes."
    ],
    [
     "我叫佢五點打電話俾我。",
     "ngo5 giu3 keoi5 ng5 dim2 daa2 din6 waa2 bei2 ngo5. — I asked her to call me at five o'clock."
    ]
   ],
   "drills": [
    [
     "Say in Cantonese: Give me that book. (嗰本書)",
     [
      "俾嗰本書我。",
      "畀嗰本書我。"
     ]
    ],
    [
     "Say in Cantonese: Please give me a sheet of paper. (唔該 … 吖)",
     [
      "唔該俾張紙我吖。"
     ]
    ],
    [
     "Say in Cantonese: I gave him my address. (我個地址)",
     [
      "我俾咗我個地址佢。"
     ]
    ],
    [
     "Say in Cantonese: Nobody would lend me money. (冇人肯 …)",
     [
      "冇人肯借錢俾我。"
     ]
    ],
    [
     "Ask in Cantonese: Can I have your telephone number? (可唔可以 …, no final particle)",
     [
      "可唔可以俾你電話號碼我？"
     ]
    ],
    [
     "Say in Cantonese: I asked her to call me at five o’clock. (叫, 打電話)",
     [
      "我叫佢五點打電話俾我。"
     ]
    ]
   ],
   "mistake": [
    "借俾我你本書。",
    "借你本書俾我。",
    "With 借 the thing lent comes straight after the verb; 俾 and the person come last."
   ]
  },
  "dialogue": {
   "title": "冇人聽電話",
   "lines": [
    [
     "A",
     "喂，我啱啱打過俾你，但係冇人聽。",
     "wai2, ngo5 ngaam1 ngaam1 daa2 gwo3 bei2 nei5, daan6 hai6 mou5 jan4 teng1. — Hello, I just called you, but nobody answered."
    ],
    [
     "B",
     "對唔住呀，我頭先食緊嘢，聽唔到電話響。",
     "deoi3 m4 zyu6 aa3, ngo5 tau4 sin1 sik6 gan2 je5, teng1 m4 dou2 din6 waa2 hoeng2. — Sorry, I was eating just now and didn’t hear the phone ring."
    ],
    [
     "A",
     "可唔可以俾你個地址我呀？我想還返本書俾你。",
     "ho2 m4 ho2 ji5 bei2 nei5 go3 dei6 zi2 ngo5 aa3? ngo5 soeng2 waan4 faan1 bun2 syu1 bei2 nei5. — Could you give me your address? I want to return the book to you."
    ],
    [
     "B",
     "得。你有冇筆呀？",
     "dak1. nei5 jau5 mou5 bat1 aa3? — Sure. Do you have a pen?"
    ],
    [
     "A",
     "有。唔該你講啦。",
     "jau5. m4 goi1 nei5 gong2 laa1. — Yes. Please go ahead."
    ],
    [
     "B",
     "我今晚寫個短訊俾你啦。",
     "ngo5 gam1 maan5 se2 go3 dyun2 seon3 bei2 nei5 laa1. — I’ll write you a text message tonight instead."
    ],
    [
     "A",
     "好呀。我聽日五點打電話俾你。",
     "hou2 aa3. ngo5 ting1 jat6 ng5 dim2 daa2 din6 waa2 bei2 nei5. — Fine. I’ll call you at five tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to return?",
     "a": [
      "a book",
      "the book"
     ]
    },
    {
     "q": "When will A call again?",
     "a": [
      "tomorrow at five",
      "five o’clock tomorrow"
     ]
    }
   ]
  },
  "text": {
   "title": "一個短訊",
   "kind": "Letter",
   "paras": [
    [
     "阿John，你好！多謝你借嗰本書俾我。我已經睇完喇。",
     "aa3 John, nei5 hou2! do1 ze6 nei5 ze3 go2 bun2 syu1 bei2 ngo5. ngo5 ji5 ging1 tai2 jyun4 laa3. — Hello, John! Thank you for lending me that book. I have finished reading it."
    ],
    [
     "我想還返本書俾你，但係我唔知你個地址。可唔可以俾你個地址我呀？",
     "ngo5 soeng2 waan4 faan1 bun2 syu1 bei2 nei5, daan6 hai6 ngo5 m4 zi1 nei5 go3 dei6 zi2. ho2 m4 ho2 ji5 bei2 nei5 go3 dei6 zi2 ngo5 aa3? — I want to return the book to you, but I don’t know your address. Could you give me your address?"
    ],
    [
     "我啱啱打過電話俾你，不過冇人聽。今晚打俾我啦。",
     "ngo5 ngaam1 ngaam1 daa2 gwo3 din6 waa2 bei2 nei5, bat1 gwo3 mou5 jan4 teng1. gam1 maan5 daa2 bei2 ngo5 laa1. — I called you just now, but nobody answered. Give me a call tonight."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer not know?",
     "a": [
      "John’s address",
      "the address"
     ]
    },
    {
     "q": "What should John do tonight?",
     "a": [
      "call the writer",
      "phone the writer"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You borrowed something from a friend. Write a message (about 90 characters): thank them, say you want to return it, ask for their address, and say when they can call you.",
   "sub": "借 … 俾我, 還返俾你, one polite question and a phone arrangement.",
   "use": [
    "借",
    "地址",
    "生日禮物"
   ],
   "model": [
    "阿John，你好！多謝你上個禮拜借把遮俾我。我想還返把遮俾你，但係我唔知你個地址。可唔可以俾你個地址同電話號碼我呀？我尋日打過電話俾你，不過冇人聽。我仲買咗份生日禮物俾你。你今晚得閒就打俾我啦。唔該晒！",
    "Puts the thing before 俾 and the person every time, and ends with a friendly arrangement."
   ]
  }
 },
 {
  "level": "A2",
  "title": "跑得好快: how well someone does it",
  "goal": "Say how people do things (fast, well, too fast, better than someone else).",
  "can": [
   "Describe an action with verb + 得 + description: 隻馬跑得好快",
   "Repeat the verb after an object: 佢游水游得好叻",
   "Compare with 過: 佢彈琴彈得好過我"
  ],
  "words": [
   [
    "跑",
    "to run",
    "v",
    "paau²"
   ],
   [
    "馬",
    "horse",
    "n",
    "maa5"
   ],
   [
    "快",
    "fast, quick",
    "adj",
    "faai³"
   ],
   [
    "叻",
    "clever, good at something",
    "adj",
    "lek1"
   ],
   [
    "啱",
    "right, correct",
    "adj",
    "ngaam¹"
   ],
   [
    "彈琴",
    "to play the piano",
    "v",
    "taan4 kam4"
   ],
   [
    "唱歌",
    "to sing",
    "v",
    "coeng3 go1"
   ],
   [
    "好聽",
    "pleasant to hear",
    "adj",
    "hou2 teng1"
   ],
   [
    "清楚",
    "clear, clearly",
    "adj",
    "cing¹ co²"
   ],
   [
    "煮",
    "to cook",
    "v",
    "zyu²"
   ],
   [
    "慢慢嚟",
    "take your time",
    "phrase",
    "maan6 maan6 lai4"
   ],
   [
    "年紀",
    "age",
    "n",
    "nin4 gei2"
   ]
  ],
  "grammar": {
   "title": "Describing an action: verb + 得",
   "summary": "得 links a verb to a description of how it is done: 隻馬跑得好快。 (The horse ran fast.)",
   "body": [
    "Put **得** straight after the verb, then the description, usually with 好: **跑得好快**. 隻馬跑得好快。 means “The horse ran fast.”",
    "For “too”, use **太 … 喇**: 你揸得太快喇。 (You’re driving too fast.) Some short descriptions need no 好: 佢做得啱。 (She did the right thing.)",
    "If the verb has an object, say the verb again before 得: **游水游得**, **彈琴彈得**. See 佢游水游得好叻。 (She is a good swimmer.)",
    "To compare, put **過** after the description: 佢彈琴彈得好過我。 and 我今日寫得多過尋日。 (I wrote more today than yesterday.)",
    "To soften a negative, use **唔係好**: 聽嘢都聽得唔係好清楚喇 says that someone no longer hears very clearly."
   ],
   "ex": [
    [
     "隻馬跑得好快。",
     "zek3 maa5 paau2 dak1 hou2 faai3. — The horse ran fast."
    ],
    [
     "你揸得太快喇。",
     "nei5 zaa1 dak1 taai3 faai3 laa3. — You're driving too fast."
    ],
    [
     "佢做得啱。",
     "keoi5 zou6 dak1 ngaam1. — She did the right thing."
    ],
    [
     "佢游水游得好叻。",
     "keoi5 jau4 seoi2 jau4 dak1 hou2 lek1. — She is a good swimmer."
    ],
    [
     "佢彈琴彈得好過我。",
     "keoi5 taan4 kam4 taan4 dak1 hou2 gwo3 ngo5. — He plays the piano better than I do."
    ],
    [
     "我今日寫得多過尋日。",
     "ngo5 gam1 jat6 se2 dak1 do1 gwo3 cam4 jat6. — I wrote more today than yesterday."
    ]
   ],
   "drills": [
    [
     "Say in Cantonese: The horse ran fast. (隻馬)",
     [
      "隻馬跑得好快。"
     ]
    ],
    [
     "Say in Cantonese: You’re driving too fast. (揸, 喇)",
     [
      "你揸得太快喇。"
     ]
    ],
    [
     "Say in Cantonese: She is a good swimmer. (游水, 叻)",
     [
      "佢游水游得好叻。"
     ]
    ],
    [
     "Say in Cantonese: He plays the piano better than I do. (彈琴)",
     [
      "佢彈琴彈得好過我。"
     ]
    ],
    [
     "Say in Cantonese: She did the right thing. (做, 啱)",
     [
      "佢做得啱。"
     ]
    ],
    [
     "Say in Cantonese: I wrote more today than yesterday. (寫)",
     [
      "我今日寫得多過尋日。"
     ]
    ]
   ],
   "mistake": [
    "佢游水得好叻。",
    "佢游水游得好叻。",
    "得 follows the verb itself. After an object (水) the verb 游 has to be said again."
   ]
  },
  "dialogue": {
   "title": "你揸得太快喇！",
   "lines": [
    [
     "A",
     "你細佬游水游得好唔好呀？",
     "nei5 sai3 lou2 jau4 seoi2 jau4 dak1 hou2 m4 hou2 aa3? — Does your little brother swim well?"
    ],
    [
     "B",
     "好呀。佢游水游得好叻。",
     "hou2 aa3. keoi5 jau4 seoi2 jau4 dak1 hou2 lek1. — Yes. He is a good swimmer."
    ],
    [
     "A",
     "佢識唔識彈琴㗎？",
     "keoi5 sik1 m4 sik1 taan4 kam4 gaa3? — Can he play the piano?"
    ],
    [
     "B",
     "識。佢彈琴彈得好過我。",
     "sik1. keoi5 taan4 kam4 taan4 dak1 hou2 gwo3 ngo5. — Yes. He plays the piano better than I do."
    ],
    [
     "A",
     "喂，你揸得太快喇！",
     "wai3, nei5 zaa1 dak1 taai3 faai3 laa3! — Hey, you’re driving too fast!"
    ],
    [
     "B",
     "對唔住，我想六點之前返到屋企。",
     "deoi3 m4 zyu6, ngo5 soeng2 luk6 dim2 zi1 cin4 faan1 dou3 uk1 kei2. — Sorry, I want to get home before six."
    ],
    [
     "A",
     "慢慢嚟啦，唔急嘅。",
     "maan6 maan6 lai4 laa1, m4 gap1 ge3. — Take your time. There's no rush."
    ]
   ],
   "qs": [
    {
     "q": "Who plays the piano better, B or the brother?",
     "a": [
      "the brother",
      "B’s brother"
     ]
    },
    {
     "q": "Why is B driving fast?",
     "a": [
      "to get home before six",
      "B wants to be home before six"
     ]
    }
   ]
  },
  "text": {
   "title": "我屋企人",
   "kind": "Story",
   "paras": [
    [
     "我細佬好鍾意游水。佢游水游得好快，快過我好多。",
     "ngo5 sai3 lou2 hou2 zung1 ji3 jau4 seoi2. keoi5 jau4 seoi2 jau4 dak1 hou2 faai3, faai3 gwo3 ngo5 hou2 do1. — My little brother loves swimming. He swims fast, much faster than me."
    ],
    [
     "我家姐識彈琴。佢彈琴彈得好好聽，但係佢唱歌唱得唔係好好聽。",
     "ngo5 gaa1 ze1 sik1 taan4 kam4. keoi5 taan4 kam4 taan4 dak1 hou2 hou2 teng1, daan6 hai6 keoi5 coeng3 go1 coeng3 dak1 m4 hai6 hou2 hou2 teng1. — My older sister can play the piano. She plays beautifully, but her singing is not very nice to listen to."
    ],
    [
     "我阿爸好大年紀喇，聽嘢都聽得唔係好清楚喇。不過佢煮嘢食煮得好好食。",
     "ngo5 aa3 baa4 hou2 daai6 nin4 gei2 laa3, teng1 je5 dou1 teng1 dak1 m4 hai6 hou2 cing1 co2 laa3. bat1 gwo3 keoi5 zyu2 je5 sik6 zyu2 dak1 hou2 hou2 sik6. — My father is very old and doesn’t hear very clearly any more. But the food he cooks is delicious."
    ]
   ],
   "qs": [
    {
     "q": "What does the sister do well?",
     "a": [
      "play the piano",
      "piano"
     ]
    },
    {
     "q": "What is the father’s problem?",
     "a": [
      "he does not hear well",
      "his hearing",
      "he can’t hear clearly"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "睇唔到, 聽得明: can and can’t reach a result",
  "goal": "Say whether an action succeeds: what you can or cannot see, find, understand, afford or solve.",
  "can": [
   "Say “can’t manage to” with verb + 唔 + result: 搵唔到, 聽唔明",
   "Say “can” with verb + 得 + result: 聽得明, 買得起",
   "Report a problem that could not be solved"
  ],
  "words": [
   [
    "聽得明",
    "can understand (by listening)",
    "v",
    "teng1 dak1 ming4"
   ],
   [
    "睇唔到",
    "can’t see",
    "v",
    "tai2 m4 dou2"
   ],
   [
    "搵唔到",
    "can’t find",
    "v",
    "wan2 m4 dou2"
   ],
   [
    "買得起",
    "can afford to buy",
    "v",
    "maai5 dak1 hei2"
   ],
   [
    "幫唔到",
    "can’t help",
    "v",
    "bong1 m4 dou2"
   ],
   [
    "解決",
    "to solve",
    "v",
    "gaai2 kyut3"
   ],
   [
    "打交",
    "to fight",
    "v",
    "daa² gaau¹"
   ],
   [
    "登入",
    "to log in",
    "v",
    "dang1 jap6"
   ],
   [
    "帳號",
    "account (online)",
    "n",
    "zoeng3 hou6"
   ],
   [
    "行李篋",
    "suitcase",
    "n",
    "hang4 lei5 gip1"
   ],
   [
    "塞",
    "to stuff, to squeeze in; blocked",
    "v",
    "sak1"
   ],
   [
    "霧",
    "fog",
    "n",
    "mou6"
   ],
   [
    "完全",
    "completely",
    "adv",
    "jyun⁴ cyun⁴"
   ]
  ],
  "grammar": {
   "title": "Verb + 得 / 唔 + result",
   "summary": "得 in the middle means “can”, 唔 means “can’t”: 我聽得明你嘅廣東話。 (I understand your Cantonese.)",
   "body": [
    "Many verbs take a second word that names the result: **到** (get there, manage), **明** (understand), **起** (afford), **落** (fit in). 唔 goes between the two parts, not in front: **搵唔到**. See 我搵唔到我想搵嘅嘢。 (I couldn’t find what I was looking for.)",
    "**得** in the same place means “can”: **聽得明**, **買得起**. 佢買得起嗰架車。 means “He is rich enough to buy that car.”",
    "The opposite of 聽得明 is **聽唔明**: 我完全聽唔明佢講啲嘢。 (I did not understand him at all.)",
    "The pattern describes what is possible, not what is allowed. 打交解決唔到問題。 says that fighting does not succeed in solving anything. With a reason in front: 因為好大霧，所以乜都睇唔到。"
   ],
   "ex": [
    [
     "我聽得明你嘅廣東話。",
     "ngo5 teng1 dak1 ming4 nei5 ge3 gwong2 dung1 waa2. — I understand your Cantonese."
    ],
    [
     "我完全聽唔明佢講啲嘢。",
     "ngo5 jyun4 cyun4 teng1 m4 ming4 keoi5 gong2 di1 je5. — I did not understand him at all."
    ],
    [
     "佢買得起嗰架車。",
     "keoi5 maai5 dak1 hei2 go2 gaa3 ce1. — He is rich enough to buy that car."
    ],
    [
     "我搵唔到我想搵嘅嘢。",
     "ngo5 wan2 m4 dou2 ngo5 soeng2 wan2 ge3 je5. — I couldn't find what I was looking for."
    ],
    [
     "因為好大霧，所以乜都睇唔到。",
     "jan1 wai6 hou2 daai6 mou6, so2 ji5 mat1 dou1 tai2 m4 dou2. — You can't see anything because of the fog."
    ],
    [
     "呢嚿嘢太大，塞唔落行李篋。",
     "ni1 gau6 je5 taai3 daai6, sak1 m4 lok6 hang4 lei5 gip1. — This thing is too big; it won’t fit in the suitcase."
    ]
   ],
   "drills": [
    [
     "Say in Cantonese: I understand your Cantonese. (聽, 你嘅)",
     [
      "我聽得明你嘅廣東話。"
     ]
    ],
    [
     "Say in Cantonese: He was unable to help me. (幫)",
     [
      "佢幫唔到我。"
     ]
    ],
    [
     "Say in Cantonese: I couldn’t afford to rent a car. (租)",
     [
      "我租唔起車。"
     ]
    ],
    [
     "Say in Cantonese: Fighting won’t settle anything. (打交, 問題)",
     [
      "打交解決唔到問題。"
     ]
    ],
    [
     "Say in Cantonese: I can’t log in to my account. (登入, 我個帳號)",
     [
      "我登入唔到我個帳號。"
     ]
    ],
    [
     "Say in Cantonese: He is rich enough to buy that car. (嗰架車)",
     [
      "佢買得起嗰架車。"
     ]
    ]
   ],
   "mistake": [
    "我唔搵到我想搵嘅嘢。",
    "我搵唔到我想搵嘅嘢。",
    "唔 goes between the verb and the result word: 搵唔到."
   ]
  },
  "dialogue": {
   "title": "登入唔到",
   "lines": [
    [
     "A",
     "唔好意思，我登入唔到我個帳號。",
     "m4 hou2 ji3 si1, ngo5 dang1 jap6 m4 dou2 ngo5 go3 zoeng3 hou6. — Excuse me, I can’t log in to my account."
    ],
    [
     "B",
     "你收唔收到我哋嘅短訊呀？",
     "nei5 sau1 m4 sau1 dou2 ngo5 dei6 ge3 dyun2 seon3 aa3? — Can you receive our text messages?"
    ],
    [
     "A",
     "收唔到。我唔見咗部手提電話，搵咗好耐都搵唔到。",
     "sau1 m4 dou2. ngo5 m4 gin3 zo2 bou6 sau2 tai4 din6 waa2, wan2 zo2 hou2 noi6 dou1 wan2 m4 dou2. — No. I lost my mobile phone; I’ve looked for a long time and can’t find it."
    ],
    [
     "B",
     "呢個問題今日解決唔到，聽日先得。",
     "ni1 go3 man6 tai4 gam1 jat6 gaai2 kyut3 m4 dou2, ting1 jat6 sin1 dak1. — We can’t solve this problem today, only tomorrow."
    ],
    [
     "A",
     "唔好意思，你講得太快，我聽唔明。",
     "m4 hou2 ji3 si1, nei5 gong2 dak1 taai3 faai3, ngo5 teng1 m4 ming4. — Sorry, you’re speaking too fast; I don’t understand."
    ],
    [
     "B",
     "今日幫唔到你，唔該你聽日再嚟吖。",
     "gam1 jat6 bong1 m4 dou2 nei5, m4 goi1 nei5 ting1 jat6 zoi3 lai4 aa1. — We can’t help you today. Please come again tomorrow."
    ],
    [
     "A",
     "好，而家聽得明喇。唔該晒！",
     "hou2, ji4 gaa1 teng1 dak1 ming4 laa3. m4 goi1 saai3! — Good, now I understand. Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "Why can’t A receive text messages?",
     "a": [
      "A lost the phone",
      "the phone is lost"
     ]
    },
    {
     "q": "When should A come back?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You stayed in a hotel and now have two problems: you cannot log in to your account and you cannot find your suitcase. Write to the hotel (80–150 characters). Say what you have tried and ask for help.",
   "sub": "At least three verb + 唔 + result forms, a polite request, and how to reach you.",
   "use": [
    "登入",
    "行李篋",
    "解決"
   ],
   "model": [
    "你好！我登入唔到我個帳號，所以睇唔到你哋嘅短訊。我試咗好多次，都解決唔到呢個問題。我仲唔見咗個行李篋，喺間房度搵唔到。可唔可以幫我搵吓呀？我尋日打過電話俾你哋，不過冇人聽。我聽得明廣東話，你哋可以打電話俾我。唔該晒！",
    "Names each problem with verb + 唔到, says what was tried, then asks politely with 可唔可以."
   ]
  }
 },
 {
  "level": "B1",
  "title": "返, 埋, 晒: back, as well, all",
  "goal": "Add “back”, “as well / shut” and “all” to a verb with the small words 返, 埋 and 晒.",
  "can": [
   "Say something is finished or all gone with 晒: 我哋冇晒茶喇",
   "Include someone or something with 埋: 帶埋你老婆嚟吖",
   "Say “back” or “again as before” with 返: 俾返個袋我, 整返好"
  ],
  "words": [
   [
    "冇晒",
    "to have run out of",
    "v",
    "mou5 saai3"
   ],
   [
    "帶埋",
    "to bring along as well",
    "v",
    "daai3 maai4"
   ],
   [
    "閂埋",
    "to close, to shut",
    "v",
    "saan1 maai4"
   ],
   [
    "俾返",
    "to give back",
    "v",
    "bei2 faan1"
   ],
   [
    "好返",
    "to get well again",
    "v",
    "hou2 faan1"
   ],
   [
    "整",
    "to make; to repair",
    "v",
    "zing2"
   ],
   [
    "熄",
    "to turn off, to put out",
    "v",
    "sik1"
   ],
   [
    "燈",
    "light, lamp",
    "n",
    "dang¹"
   ],
   [
    "執",
    "to pack, to tidy; to pick up",
    "v",
    "zap1"
   ],
   [
    "蛋糕",
    "cake",
    "n",
    "daan⁶ gou¹"
   ],
   [
    "曲奇",
    "cookie",
    "n",
    "kuk¹ kei⁴"
   ],
   [
    "老婆",
    "wife",
    "n",
    "lou⁵ po⁴"
   ]
  ],
  "grammar": {
   "title": "Verb particles: 返 (back), 埋 (as well), 晒 (all)",
   "summary": "A small word after the verb adds “back”, “as well” or “all”: 我哋冇晒茶喇。 (We’ve run out of tea.)",
   "body": [
    "**晒** means “all, completely” and goes straight after the verb, before the object: 邊個食晒啲蛋糕？ (Who ate all the cake?) With 冇 it means something has run out: **冇晒**茶.",
    "**埋** adds one more person or thing, or finishes off what is left: 帶埋你老婆嚟吖。 (Bring your wife.) 我睇埋電視先去做功課。 (I’ll do my homework after I watch television.) With 閂 it means “shut”: 閂埋道門.",
    "**返** means “back” or “as it was before”: 俾返個袋我。 (Give me back my bag.) 佢架車啱啱整返好喇。 (His car has just been repaired.) 希望你快啲好返啦。 (I hope you’ll get better soon.)",
    "晒 can also follow a verb + result pair, as in 你執**好晒**啲嘢未呀？ (Have you finished packing yet?)"
   ],
   "ex": [
    [
     "邊個食晒啲蛋糕？",
     "bin1 go3 sik6 saai3 di1 daan6 gou1? — Who ate all the cake?"
    ],
    [
     "我哋冇晒茶喇。",
     "ngo5 dei6 mou5 saai3 caa4 laa3. — We've run out of tea."
    ],
    [
     "帶埋你老婆嚟吖。",
     "daai3 maai4 nei5 lou5 po4 lai4 aa1. — Bring your wife."
    ],
    [
     "我睇埋電視先去做功課。",
     "ngo5 tai2 maai4 din6 si6 sin1 heoi3 zou6 gung1 fo3. — I'll do my homework after I watch television."
    ],
    [
     "俾返個袋我。",
     "bei2 faan1 go3 doi2 ngo5. — Give me back my bag."
    ],
    [
     "佢架車啱啱整返好喇。",
     "keoi5 gaa3 ce1 ngaam1 ngaam1 zing2 faan1 hou2 laa3. — His car has just been repaired."
    ]
   ],
   "drills": [
    [
     "Ask in Cantonese: Who ate all the cake? (啲蛋糕)",
     [
      "邊個食晒啲蛋糕？"
     ]
    ],
    [
     "Say in Cantonese: We’ve run out of tea. (我哋, 喇)",
     [
      "我哋冇晒茶喇。"
     ]
    ],
    [
     "Say in Cantonese: Bring your wife. (帶, 嚟吖)",
     [
      "帶埋你老婆嚟吖。"
     ]
    ],
    [
     "Say in Cantonese: Give me back my bag. (個袋)",
     [
      "俾返個袋我。"
     ]
    ],
    [
     "Say in Cantonese: I hope you’ll get better soon. (希望你快啲 … 啦)",
     [
      "希望你快啲好返啦。"
     ]
    ],
    [
     "Ask in Cantonese: Have you finished packing yet? (執好, 啲嘢, 未呀)",
     [
      "你執好晒啲嘢未呀？"
     ]
    ]
   ],
   "mistake": [
    "我哋冇茶晒喇。",
    "我哋冇晒茶喇。",
    "晒 stays next to the verb; the object comes after it."
   ]
  },
  "dialogue": {
   "title": "出門之前",
   "lines": [
    [
     "A",
     "你執好晒啲嘢未呀？",
     "nei5 zap1 hou2 saai3 di1 je5 mei6 aa3? — Have you finished packing yet?"
    ],
    [
     "B",
     "未呀。邊個食晒啲曲奇？",
     "mei6 aa3. bin1 go3 sik6 saai3 di1 kuk1 kei4? — Not yet. Who has eaten all the cookies?"
    ],
    [
     "A",
     "唔知呀。我哋冇晒茶喇，要去買。",
     "m4 zi1 aa3. ngo5 dei6 mou5 saai3 caa4 laa3, jiu3 heoi3 maai5. — I don’t know. We’ve run out of tea; we need to buy some."
    ],
    [
     "B",
     "帶埋把遮啦，好似就嚟落雨。",
     "daai3 maai4 baa2 ze1 laa1, hou2 ci5 zau6 lai4 lok6 jyu5. — Bring the umbrella too; it looks as if it’s about to rain."
    ],
    [
     "A",
     "好。啲燈熄晒未呀？",
     "hou2. di1 dang1 sik1 saai3 mei6 aa3? — OK. Are all the lights off?"
    ],
    [
     "B",
     "我熄晒啲燈喇，都閂埋啲窗喇。",
     "ngo5 sik1 saai3 di1 dang1 laa3, dou1 saan1 maai4 di1 coeng1 laa3. — I’ve turned all the lights off and shut the windows too."
    ],
    [
     "A",
     "架車整返好未呀？",
     "gaa3 ce1 zing2 faan1 hou2 mei6 aa3? — Has the car been repaired?"
    ],
    [
     "B",
     "整返好喇。我哋行啦！",
     "zing2 faan1 hou2 laa3. ngo5 dei6 haang4 laa1! — Yes, it has. Let’s go!"
    ]
   ],
   "qs": [
    {
     "q": "What has run out?",
     "a": [
      "tea",
      "the tea and the cookies"
     ]
    },
    {
     "q": "Why should they bring the umbrella?",
     "a": [
      "it looks like rain",
      "it may rain"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "搞到, 令到: cause and effect",
  "goal": "Explain how one thing led to another, especially when the result was unwelcome.",
  "can": [
   "Introduce an unwelcome result with 搞到: 最尾搞到過咗站",
   "Say what made someone feel or do something with 令 / 令到",
   "Show how far a feeling goes with 到: 感動到喊咗"
  ],
  "words": [
   [
    "搞到",
    "to cause, to end up with (usually something bad)",
    "v",
    "gaau2 dou3"
   ],
   [
    "令到",
    "to make, to cause",
    "v",
    "ling6 dou3"
   ],
   [
    "感動",
    "to be moved, touched",
    "v",
    "gam2 dung6"
   ],
   [
    "噪音",
    "noise",
    "n",
    "cou³ jam¹"
   ],
   [
    "吠",
    "to bark",
    "v",
    "fai⁶"
   ],
   [
    "瞌着",
    "to doze off",
    "v",
    "hap6 zoek6"
   ],
   [
    "最尾",
    "in the end",
    "adv",
    "zeoi3 mei1"
   ],
   [
    "卒之",
    "finally, in the end",
    "adv",
    "zeot1 zi1"
   ],
   [
    "激到",
    "to enrage (someone) so much that …",
    "v",
    "gik1 dou3"
   ],
   [
    "紮紮跳",
    "hopping mad",
    "phrase",
    "zaat3 zaat3 tiu3"
   ],
   [
    "串錯",
    "to misspell",
    "v",
    "cyun3 co3"
   ],
   [
    "比賽",
    "competition, match",
    "n",
    "bei2 coi3"
   ],
   [
    "淘汰",
    "to eliminate, to knock out",
    "v",
    "tou4 taai3"
   ],
   [
    "失望",
    "disappointed",
    "adj",
    "sat1 mong6"
   ],
   [
    "日用品",
    "everyday goods",
    "n",
    "jat6 jung6 ban2"
   ],
   [
    "憂慮",
    "to worry; concern",
    "v",
    "jau1 leoi6"
   ]
  ],
  "grammar": {
   "title": "Cause and result: 搞到, 令(到) and verb + 到",
   "summary": "搞到 introduces the unwelcome result of what came before: 啲噪音搞到隻狗喺度吠。 (The noise set the dog barking.)",
   "body": [
    "**搞到** links a cause to what it ended up doing, normally something nobody wanted: 我喺火車度瞌着咗，最尾搞到過咗站。 (I dozed off in the train and slept right past my station.) **最尾** and **卒之** (in the end) often come just before it.",
    "**令** or **令到** also means “make, cause”, and it can be used for good or neutral results as well as bad ones. 我唔會令你失望。 (I won’t disappoint you.) 佢串錯咗嗰隻字，就令到佢喺比賽俾人淘汰咗。",
    "**到** after a verb or feeling shows how far it went; a result clause follows: 佢感動到喊咗。 (She was moved to tears.) In 激到佢紮紮跳 the person affected comes after 到.",
    "**得濟** after an adjective means “too, excessively”, and it often supplies the cause: 佢攰得濟，又唔夠瞓，卒之咪搞到病咗囉。 (What with fatigue and lack of sleep, he has fallen ill at last.)"
   ],
   "ex": [
    [
     "啲噪音搞到隻狗喺度吠。",
     "di1 cou3 jam1 gaau2 dou3 zek3 gau2 hai2 dou6 fai6. — The noise set the dog barking."
    ],
    [
     "我喺火車度瞌着咗，最尾搞到過咗站。",
     "ngo5 hai2 fo2 ce1 dou6 hap6 zoek6 zo2, zeoi3 mei1 gaau2 dou3 gwo3 zo2 zaam6. — I dozed off in the train and slept right past my station."
    ],
    [
     "佢攰得濟，又唔夠瞓，卒之咪搞到病咗囉。",
     "keoi5 gui6 dak1 zai6, jau6 m4 gau3 fan3, zeot1 zi1 mai6 gaau2 dou3 beng6 zo2 lo1. — What with fatigue and lack of sleep, he has fallen ill at last."
    ],
    [
     "佢串錯咗嗰隻字，就令到佢喺比賽俾人淘汰咗。",
     "keoi5 cyun3 co3 zo2 go2 zek3 zi6, zau6 ling6 dou3 keoi5 hai2 bei2 coi3 bei2 jan4 tou4 taai3 zo2. — His misspelling of that word eliminated him from the contest."
    ],
    [
     "佢感動到喊咗。",
     "keoi5 gam2 dung6 dou3 haam3 zo2. — She was moved to tears."
    ],
    [
     "我整壞咗亞當隻手錶，激到佢紮紮跳。",
     "ngo5 zing2 waai6 zo2 aa3 dong1 zek3 sau2 biu1, gik1 dou3 keoi5 zaat3 zaat3 tiu3. — Adam was furious with me when I broke his watch."
    ]
   ],
   "drills": [
    [
     "Say in Cantonese: The noise set the dog barking. (啲噪音, 搞到, 喺度)",
     [
      "啲噪音搞到隻狗喺度吠。"
     ]
    ],
    [
     "Say in Cantonese: She was moved to tears. (感動, 喊咗)",
     [
      "佢感動到喊咗。"
     ]
    ],
    [
     "Say in Cantonese: I won’t disappoint you. (令)",
     [
      "我唔會令你失望。"
     ]
    ],
    [
     "Say in Cantonese: We are short of everyday goods, which is worrying. (日用品唔夠, 令人)",
     [
      "日用品唔夠，令人憂慮。"
     ]
    ],
    [
     "Say in Cantonese: I dozed off in the train and ended up past my station. (瞌着, 最尾, 過咗站)",
     [
      "我喺火車度瞌着咗，最尾搞到過咗站。"
     ]
    ]
   ],
   "mistake": [
    "佢感動得喊咗。",
    "佢感動到喊咗。",
    "得 describes how an action is done; 到 shows the point a feeling or action reaches."
   ]
  },
  "dialogue": {
   "title": "過咗站",
   "lines": [
    [
     "A",
     "你做咩咁夜先到呀？",
     "nei5 zou6 me1 gam3 je6 sin1 dou3 aa3? — Why are you so late?"
    ],
    [
     "B",
     "唔好意思呀。我喺火車度瞌着咗，最尾搞到過咗站。",
     "m4 hou2 ji3 si1 aa3. ngo5 hai2 fo2 ce1 dou6 hap6 zoek6 zo2, zeoi3 mei1 gaau2 dou3 gwo3 zo2 zaam6. — Sorry. I dozed off in the train and slept right past my station."
    ],
    [
     "A",
     "你呢排係咪攰得濟呀？",
     "nei5 ni1 paai4 hai6 mai6 gui6 dak1 zai6 aa3? — Have you been overtired lately?"
    ],
    [
     "B",
     "係呀。隔籬屋隻狗成晚喺度吠，搞到我冇得瞓。",
     "hai6 aa3. gaak3 lei4 uk1 zek3 gau2 seng4 maan5 hai2 dou6 fai6, gaau2 dou3 ngo5 mou5 dak1 fan3. — Yes. The dog next door barks all night, so I can’t get any sleep."
    ],
    [
     "A",
     "噉真係煩到死。老闆知唔知呀？",
     "gam2 zan1 hai6 faan4 dou3 sei2. lou5 baan2 zi1 m4 zi1 aa3? — That’s really annoying. Does the boss know?"
    ],
    [
     "B",
     "知呀。佢嬲到紮紮跳。",
     "zi1 aa3. keoi5 niu5 dou3 zaat3 zaat3 tiu3. — He does. He was hopping mad."
    ],
    [
     "A",
     "唔使擔心，你聽日早啲出門就得㗎喇。",
     "m4 sai2 daam1 sam1, nei5 ting1 jat6 zou2 di1 ceot1 mun4 zau6 dak1 gaa3 laa3. — Don’t worry. Just leave home earlier tomorrow."
    ],
    [
     "B",
     "我唔會再令佢失望㗎喇。",
     "ngo5 m4 wui5 zoi3 ling6 keoi5 sat1 mong6 gaa3 laa3. — I won’t disappoint him again."
    ]
   ],
   "qs": [
    {
     "q": "Why did B miss the station?",
     "a": [
      "B dozed off",
      "B fell asleep on the train"
     ]
    },
    {
     "q": "What keeps B awake at night?",
     "a": [
      "the neighbour’s dog",
      "a barking dog"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "實係, 肯定, 冇可能: working out what happened",
  "goal": "Draw conclusions from evidence and say how sure you are.",
  "can": [
   "Give a confident deduction with 實係 … 如果唔係 …",
   "Rule something out with 冇可能: 冇可能係真嘅",
   "Describe an impression with 睇落好似 … 噉"
  ],
  "words": [
   [
    "實係",
    "must be, is bound to be",
    "adv",
    "sat6 hai6"
   ],
   [
    "肯定",
    "certain; to be sure",
    "adj",
    "hang2 ding6"
   ],
   [
    "冇可能",
    "impossible; there’s no way",
    "phrase",
    "mou5 ho2 nang4"
   ],
   [
    "睇落",
    "to look, to seem (from looking)",
    "v",
    "tai2 lok6"
   ],
   [
    "蕩失路",
    "to get lost",
    "v",
    "dong6 sat1 lou6"
   ],
   [
    "如果唔係",
    "otherwise, or else",
    "conj",
    "jyu4 gwo2 m4 hai6"
   ],
   [
    "意外",
    "accident; unexpected",
    "n",
    "ji3 ngoi6"
   ],
   [
    "誤會",
    "misunderstanding",
    "n",
    "ng6 wui6"
   ],
   [
    "着數",
    "good value; to one’s advantage",
    "adj",
    "zoek6 sou3"
   ],
   [
    "唔怪之得",
    "no wonder",
    "phrase",
    "m4 gwaai3 zi1 dak1"
   ],
   [
    "估",
    "to guess",
    "v",
    "gu2"
   ],
   [
    "辭",
    "to resign, to quit (a job)",
    "v",
    "ci4"
   ],
   [
    "鄰居",
    "neighbour",
    "n",
    "leon4 geoi1"
   ],
   [
    "鎖匙",
    "key",
    "n",
    "so² si⁴"
   ],
   [
    "賊",
    "thief",
    "n",
    "caak6"
   ]
  ],
  "grammar": {
   "title": "Deduction: 實係, 肯定, 冇可能 and 如果唔係",
   "summary": "實係 gives the conclusion and 如果唔係 gives the proof: 佢哋實係蕩失咗路啦，如果唔係佢哋應該到咗好耐㗎喇。 (They must have got lost; otherwise they would have arrived long ago.)",
   "body": [
    "**實係** (must be) marks a conclusion you have worked out. The evidence often follows with **如果唔係** (otherwise): 佢實係嬲得好犀利喇，如果唔係佢唔會講埋啲噉嘅嘢㗎。 (He must be very angry to say such a thing.)",
    "**肯定** can be a verb, “be sure that”: 我肯定佢會辭咗份工。 (I am certain that he will quit his job.) The negative is 我唔肯定。",
    "**冇可能** rules something out, and it comes first: 冇可能係真嘅。 (That can’t be true.) 冇可能咁着數嘅。 is said when an offer looks too good: there has to be a catch.",
    "**睇落好似 … 噉** reports only an impression: 嗰條裙睇落好似好貴噉。 When the explanation finally appears, say **唔怪之得啦** (well, that explains it)."
   ],
   "ex": [
    [
     "佢哋實係蕩失咗路啦，如果唔係佢哋應該到咗好耐㗎喇。",
     "keoi5 dei6 sat6 hai6 dong6 sat1 zo2 lou6 laa1, jyu4 gwo2 m4 hai6 keoi5 dei6 jing1 goi1 dou3 zo2 hou2 noi6 gaa3 laa3. — They lost their way; otherwise, they would have arrived long ago."
    ],
    [
     "佢實係嬲得好犀利喇，如果唔係佢唔會講埋啲噉嘅嘢㗎。",
     "keoi5 sat6 hai6 niu5 dak1 hou2 sai1 lei6 laa3, jyu4 gwo2 m4 hai6 keoi5 m4 wui5 gong2 maai4 di1 gam2 ge3 je5 gaa3. — He must be very angry to say such a thing."
    ],
    [
     "我肯定佢會辭咗份工。",
     "ngo5 hang2 ding6 keoi5 wui5 ci4 zo2 fan6 gung1. — I am certain that he will quit his job."
    ],
    [
     "冇可能係真嘅。",
     "mou5 ho2 nang4 hai6 zan1 ge3. — That can't be true."
    ],
    [
     "嗰條裙睇落好似好貴噉。",
     "go2 tiu4 kwan4 tai2 lok6 hou2 ci5 hou2 gwai3 gam2. — That dress seems to be very expensive."
    ],
    [
     "佢仲未到呀，唔知係咪發生咗啲咩意外呢？",
     "keoi5 zung6 mei6 dou3 aa3, m4 zi1 hai6 mai6 faat3 sang1 zo2 di1 me1 ji3 ngoi6 ne1? — He has not come yet. Something may have happened to him."
    ]
   ],
   "drills": [
    [
     "Say in Cantonese: That can’t be true. (係真嘅)",
     [
      "冇可能係真嘅。"
     ]
    ],
    [
     "Say in Cantonese: There has to be a catch (nothing can be such a good deal). (咁着數嘅)",
     [
      "冇可能咁着數嘅。"
     ]
    ],
    [
     "Say in Cantonese: I am certain that he will quit his job. (辭咗份工)",
     [
      "我肯定佢會辭咗份工。"
     ]
    ],
    [
     "Say in Cantonese: That dress seems to be very expensive. (睇落好似 … 噉)",
     [
      "嗰條裙睇落好似好貴噉。"
     ]
    ],
    [
     "Say in Cantonese: Well, that explains it. (啦)",
     [
      "唔怪之得啦。"
     ]
    ],
    [
     "Say in Cantonese: They must have got lost; otherwise they would have arrived long ago. (佢哋 … 啦, 應該 … 㗎喇)",
     [
      "佢哋實係蕩失咗路啦，如果唔係佢哋應該到咗好耐㗎喇。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "佢去咗邊？",
   "lines": [
    [
     "A",
     "阿John仲未到呀，唔知係咪發生咗啲咩意外呢？",
     "aa3 John zung6 mei6 dou3 aa3, m4 zi1 hai6 mai6 faat3 sang1 zo2 di1 me1 ji3 ngoi6 ne1? — John still isn’t here. I wonder whether something has happened to him."
    ],
    [
     "B",
     "佢實係蕩失咗路啦，如果唔係應該到咗好耐㗎喇。",
     "keoi5 sat6 hai6 dong6 sat1 zo2 lou6 laa1, jyu4 gwo2 m4 hai6 jing1 goi1 dou3 zo2 hou2 noi6 gaa3 laa3. — He must have got lost; otherwise he would have arrived long ago."
    ],
    [
     "A",
     "冇可能㗎。佢上個禮拜先嚟過。",
     "mou5 ho2 nang4 gaa3. keoi5 soeng6 go3 lai5 baai3 sin1 lai4 gwo3. — That can’t be. He was here only last week."
    ],
    [
     "B",
     "噉佢肯定係唔記得咗。",
     "gam2 keoi5 hang2 ding6 hai6 m4 gei3 dak1 zo2. — Then he has definitely forgotten."
    ],
    [
     "A",
     "你睇吓，佢部手提電話喺張枱度喎。",
     "nei5 tai2 haa5, keoi5 bou6 sau2 tai4 din6 waa2 hai2 zoeng1 toi2 dou6 wo3. — Look, his mobile phone is on the table."
    ],
    [
     "B",
     "唔怪之得啦！佢冇電話，打唔到俾我哋。",
     "m4 gwaai3 zi1 dak1 laa1! keoi5 mou5 din6 waa2, daa2 m4 dou2 bei2 ngo5 dei6. — That explains it! Without a phone he can’t call us."
    ],
    [
     "A",
     "有人嚟緊喇。聽把聲，一定係佢！",
     "jau5 jan4 lai4 gan2 laa3. teng1 baa2 seng1, jat1 ding6 hai6 keoi5! — Someone’s coming. From the voice, it must be him!"
    ]
   ],
   "qs": [
    {
     "q": "Why does A say John can’t be lost?",
     "a": [
      "he was here last week",
      "he came last week"
     ]
    },
    {
     "q": "What did they find on the table?",
     "a": [
      "his phone",
      "John’s mobile phone"
     ]
    }
   ]
  },
  "text": {
   "title": "門口嗰個男人",
   "kind": "Story",
   "paras": [
    [
     "尋晚我見到一個男人喺隔籬屋門口行嚟行去。佢睇落好似好擔心噉。",
     "cam4 maan5 ngo5 gin3 dou2 jat1 go3 naam4 jan2 hai2 gaak3 lei4 uk1 mun4 hau2 haang4 lai4 haang4 heoi3. keoi5 tai2 lok6 hou2 ci5 hou2 daam1 sam1 gam2. — Last night I saw a man walking back and forth at the door of the house next door. He looked very worried."
    ],
    [
     "我阿媽話佢肯定係賊。我覺得冇可能，因為佢仲帶住個細路。佢哋實係蕩失咗路啦，如果唔係唔會咁夜仲喺度行。",
     "ngo5 aa3 maa1 waa6 keoi5 hang2 ding6 hai6 caak6. ngo5 gok3 dak1 mou5 ho2 nang4, jan1 wai6 keoi5 zung6 daai3 zyu6 go3 sai3 lou6. keoi5 dei6 sat6 hai6 dong6 sat1 zo2 lou6 laa1, jyu4 gwo2 m4 hai6 m4 wui5 gam3 je6 zung6 hai2 dou6 haang4. — My mother said he was definitely a thief. I thought that was impossible, because he had a child with him. They must have got lost; otherwise they wouldn’t be walking about so late."
    ],
    [
     "最後我哋先知，原來佢係新嚟嘅鄰居。佢唔見咗條鎖匙，入唔到屋。唔怪之得啦！",
     "zeoi3 hau6 ngo5 dei6 sin1 zi1, jyun4 loi4 keoi5 hai6 san1 lai4 ge3 leon4 geoi1. keoi5 m4 gin3 zo2 tiu4 so2 si4, jap6 m4 dou2 uk1. m4 gwaai3 zi1 dak1 laa1! — Only in the end did we find out that he was our new neighbour. He had lost his key and couldn’t get into the house. That explained it!"
    ]
   ],
   "qs": [
    {
     "q": "Who did the mother think the man was?",
     "a": [
      "a thief"
     ]
    },
    {
     "q": "What had really happened?",
     "a": [
      "he lost his key",
      "he was a new neighbour who had lost his key"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A colleague did not come to work today and nobody has heard from him. Write to a friend (80–150 characters): say what you think has happened, what cannot be true, and why you think so.",
   "sub": "A deduction with 實係 and 如果唔係, something ruled out with 冇可能, and your evidence.",
   "use": [
    "實係",
    "冇可能",
    "誤會"
   ],
   "model": [
    "阿John今日冇返工，又冇打電話俾我哋。佢個人好準時，從來都唔會遲到，所以冇可能係唔記得返工。我估佢實係病咗，如果唔係佢一定會打電話嚟。佢尋日睇落好似好攰噉，又話頭痛。老闆以為佢想辭工，但係我肯定呢個只不過係誤會。我今晚會去佢屋企睇吓佢。",
    "Each conclusion comes with its evidence: 實係 … 如果唔係 …, 冇可能 …, 睇落好似 … 噉."
   ]
  }
 },
 {
  "level": "B2",
  "title": "越講越興奮, 一路行一路食: change and process",
  "goal": "Describe how things change step by step and what happens at the same time.",
  "can": [
   "Say “the more … the more …” with 越 … 越 …",
   "Say “more and more” with 愈嚟愈 …",
   "Describe two actions at once with 一路 … 一路 … or 一邊 … 一邊 …"
  ],
  "words": [
   [
    "越",
    "the more … (in pairs: 越 … 越 …)",
    "adv",
    "jyut6"
   ],
   [
    "愈嚟愈",
    "more and more",
    "adv",
    "jyu6 lai4 jyu6"
   ],
   [
    "一路",
    "while; all the way",
    "adv",
    "jat1 lou6"
   ],
   [
    "一邊",
    "one side; (in pairs) while",
    "adv",
    "jat1 bin1"
   ],
   [
    "興奮",
    "excited",
    "adj",
    "hing1 fan5"
   ],
   [
    "慢慢",
    "slowly, gradually",
    "adv",
    "maan6 maan6"
   ],
   [
    "傷",
    "wound, injury",
    "n",
    "soeng¹"
   ],
   [
    "感冒",
    "a cold, flu",
    "n",
    "gam² mou⁶"
   ],
   [
    "勁",
    "strong, powerful",
    "adj",
    "ging6"
   ],
   [
    "切",
    "to cut",
    "v",
    "cit³"
   ],
   [
    "洋葱",
    "onion",
    "n",
    "joeng4 cung1"
   ],
   [
    "眼淚",
    "tears",
    "n",
    "ngaan5 leoi6"
   ],
   [
    "結冰",
    "to freeze",
    "v",
    "git3 bing1"
   ],
   [
    "變做",
    "to turn into",
    "v",
    "bin3 zou6"
   ],
   [
    "固體",
    "solid",
    "n",
    "gu3 tai2"
   ],
   [
    "正常",
    "normal",
    "adj",
    "zing3 soeng4"
   ]
  ],
  "grammar": {
   "title": "Gradual change and simultaneous actions",
   "summary": "越 … 越 … pairs two changes: 佢越講越興奮。 (As he talked, he got more and more excited.)",
   "body": [
    "**越** + verb + **越** + adjective says that one thing grows with the other: 佢**越講越興奮**。 The character **愈** (jyu6) is used in the same way.",
    "**愈嚟愈** means “more and more” with no second verb: 如果唔係啲感冒就會**愈嚟愈勁**㗎啦 (or your cold will get worse). Before a noun it goes with 多: 呢排愈嚟愈多女人結咗婚都唔想改姓。",
    "For two actions at once, repeat **一路** or **一邊** in front of each verb: 我哋一路行一路食啦。 (We’ll eat on the way.) 唔好一邊行路一邊睇書。 (Do not read while walking.)",
    "**變做** names what something turns into: 水結咗冰就會變做固體。 **變返** means it goes back to how it was: 過咗六個月，佢隻腳就醫返好，變返正常喇。",
    "**慢慢** with 緊 shows a slow change that is still going on: 我隻腳個傷慢慢好緊。 (The wound on my leg is healing.)"
   ],
   "ex": [
    [
     "佢越講越興奮。",
     "keoi5 jyut6 gong2 jyut6 hing1 fan5. — As he talked, he got more and more excited."
    ],
    [
     "你都係快啲去瞓啦，如果唔係啲感冒就會愈嚟愈勁㗎啦。",
     "nei5 dou1 hai6 faai3 di1 heoi3 fan3 laa1, jyu4 gwo2 m4 hai6 di1 gam2 mou6 zau6 wui5 jyu6 lai4 jyu6 ging6 gaa3 laa1. — You had better go to bed right away, or your cold will get worse."
    ],
    [
     "我一路切洋葱，啲眼淚就一路滮出嚟。",
     "ngo5 jat1 lou6 cit3 joeng4 cung1, di1 ngaan5 leoi6 zau6 jat1 lou6 biu1 ceot1 lai4. — While I was chopping onions, the tears kept pouring out."
    ],
    [
     "唔好一邊行路一邊睇書。",
     "m4 hou2 jat1 bin1 haang4 lou6 jat1 bin1 tai2 syu1. — Do not read while walking."
    ],
    [
     "水結咗冰就會變做固體。",
     "seoi2 git3 zo2 bing1 zau6 wui5 bin3 zou6 gu3 tai2. — Water becomes solid when it freezes."
    ],
    [
     "過咗六個月，佢隻腳就醫返好，變返正常喇。",
     "gwo3 zo2 luk6 go3 jyut6, keoi5 zek3 goek3 zau6 ji1 faan1 hou2, bin3 faan1 zing3 soeng4 laa3. — After a six month period, his leg was healed and is normal again."
    ]
   ],
   "drills": [
    [
     "Say in Cantonese: As he talked, he got more and more excited. (越)",
     [
      "佢越講越興奮。"
     ]
    ],
    [
     "Say in Cantonese: We’ll eat on the way (eat while walking). (我哋, 一路, 啦)",
     [
      "我哋一路行一路食啦。"
     ]
    ],
    [
     "Say in Cantonese: Do not read while walking. (一邊, 行路, 睇書)",
     [
      "唔好一邊行路一邊睇書。"
     ]
    ],
    [
     "Say in Cantonese: Water becomes solid when it freezes. (結咗冰就會)",
     [
      "水結咗冰就會變做固體。"
     ]
    ],
    [
     "Say in Cantonese: The wound on my leg is healing. (我隻腳個傷)",
     [
      "我隻腳個傷慢慢好緊。"
     ]
    ]
   ],
   "mistake": [
    "佢越嚟越講興奮。",
    "佢越講越興奮。",
    "When the change depends on an action, put that verb after the first 越 and the adjective after the second."
   ]
  },
  "dialogue": {
   "title": "切洋葱",
   "lines": [
    [
     "A",
     "你做咩喊呀？",
     "nei5 zou6 me1 haam3 aa3? — Why are you crying?"
    ],
    [
     "B",
     "我唔係喊呀。我一路切洋葱，啲眼淚就一路滮出嚟。",
     "ngo5 m4 hai6 haam3 aa3. ngo5 jat1 lou6 cit3 joeng4 cung1, di1 ngaan5 leoi6 zau6 jat1 lou6 biu1 ceot1 lai4. — I’m not crying. While I’m chopping onions, the tears keep pouring out."
    ],
    [
     "A",
     "等我幫你吖。你隻腳個傷好返未呀？",
     "dang2 ngo5 bong1 nei5 aa1. nei5 zek3 goek3 go3 soeng1 hou2 faan1 mei6 aa3? — Let me help you. Is the wound on your leg better yet?"
    ],
    [
     "B",
     "慢慢好緊。醫生話下個月就會變返正常。",
     "maan6 maan6 hou2 gan2. ji1 sang1 waa6 haa6 go3 jyut6 zau6 wui5 bin3 faan1 zing3 soeng4. — It’s healing slowly. The doctor says it will be back to normal next month."
    ],
    [
     "A",
     "噉就好喇。出邊愈嚟愈凍喎。",
     "gam2 zau6 hou2 laa3. ceot1 bin1 jyu6 lai4 jyu6 dung3 wo3. — That’s good. It’s getting colder and colder outside."
    ],
    [
     "B",
     "係呀，呢排愈嚟愈多人感冒。",
     "hai6 aa3, ni1 paai4 jyu6 lai4 jyu6 do1 jan4 gam2 mou6. — Yes, more and more people are catching colds lately."
    ],
    [
     "A",
     "好喇，煮好喇。我哋一路食一路傾啦。",
     "hou2 laa3, zyu2 hou2 laa3. ngo5 dei6 jat1 lou6 sik6 jat1 lou6 king1 laa1. — Right, it’s ready. Let’s talk while we eat."
    ]
   ],
   "qs": [
    {
     "q": "Why are there tears in B’s eyes?",
     "a": [
      "B is chopping onions",
      "onions"
     ]
    },
    {
     "q": "What does the doctor say about the leg?",
     "a": [
      "it will be back to normal next month",
      "normal next month"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "無論, 就算, 寧願: whatever happens",
  "goal": "Say that something holds whatever the circumstances, and state a firm preference.",
  "can": [
   "Say “whatever / wherever / however” with 無論 … 都 …",
   "Say “even if” with 就算 … 都 …",
   "Prefer one thing to another with 寧願 … 都唔想 …"
  ],
  "words": [
   [
    "無論",
    "no matter (what, how, where)",
    "conj",
    "mou4 leon6"
   ],
   [
    "就算",
    "even if",
    "conj",
    "zau⁶ syun³"
   ],
   [
    "寧願",
    "would rather",
    "v",
    "ning4 jyun2"
   ],
   [
    "結果",
    "result; as a result",
    "n",
    "git3 gwo2"
   ],
   [
    "憎",
    "to hate",
    "v",
    "zang¹"
   ],
   [
    "望清楚",
    "to look carefully",
    "v",
    "mong6 cing1 co2"
   ],
   [
    "左右",
    "left and right; about, approximately",
    "n",
    "zo2 jau6"
   ],
   [
    "馬路",
    "road",
    "n",
    "maa5 lou6"
   ],
   [
    "滑雪",
    "to ski",
    "v",
    "waat6 syut3"
   ],
   [
    "小說",
    "novel",
    "n",
    "siu2 syut3"
   ],
   [
    "留",
    "to stay; to leave behind",
    "v",
    "lau4"
   ],
   [
    "渾渾噩噩",
    "aimlessly, in a muddle",
    "phrase",
    "wan4 wan4 ngok6 ngok6"
   ],
   [
    "除咗",
    "except; besides",
    "prep",
    "ceoi4 zo2"
   ],
   [
    "冇所謂",
    "it doesn’t matter",
    "phrase",
    "mou5 so2 wai6"
   ]
  ],
  "grammar": {
   "title": "Whatever the case: 無論 … 都, 就算 … 都, 寧願",
   "summary": "無論 needs a question word or a choice, and 都 in the second half: 無論個結果會係點，我都唔會改變我個計劃㗎喇。 (Whatever results may follow, I will carry out my plan.)",
   "body": [
    "**無論** + question word + **都** covers every case: 無論個結果會係**點**, 我**都**唔會改變我個計劃㗎喇。 The question word can be 點 (how), 咩 (what) or 幾 (how much): 無論黑暗有幾遼闊，我哋都要提供自己嘅光。",
    "**就算** … **都** means “even if” and takes a statement about one extreme case: 就算我幾咁憎一個人，我都唔會想佢受咁嘅苦。 (I wouldn’t wish it on my worst enemy.)",
    "**寧願** states a preference; what you refuse follows with **都唔想**: 我寧願去啲唔鍾意嘅公司度做嘢，都唔想渾渾噩噩噉又過多年。 (I would rather work for any company than waste another year.)",
    "**想 … 就 …** hands the choice to the other person: 你想去滑雪就去滑雪啦. And **除咗 … 之外** leaves one thing out: 我除咗洋葱之外咩都食。 (I can eat anything but onions.)"
   ],
   "ex": [
    [
     "無論個結果會係點，我都唔會改變我個計劃㗎喇。",
     "mou4 leon6 go3 git3 gwo2 wui5 hai6 dim2, ngo5 dou1 m4 wui5 goi2 bin3 ngo5 go3 gai3 waak6 gaa3 laa3. — Whatever results may follow, I will carry out my plan."
    ],
    [
     "無論喺咩地方，過馬路之前都應該望清楚左右先。",
     "mou4 leon6 hai2 me1 dei6 fong1, gwo3 maa5 lou6 zi1 cin4 dou1 jing1 goi1 mong6 cing1 co2 zo2 jau6 sin1. — It's a good rule to look both ways before you cross the street anywhere."
    ],
    [
     "就算我幾咁憎一個人，我都唔會想佢受咁嘅苦。",
     "zau6 syun3 ngo5 gei2 gam3 zang1 jat1 go3 jan4, ngo5 dou1 m4 wui5 soeng2 keoi5 sau6 gam2 ge3 fu2. — I wouldn't wish it on my worst enemy."
    ],
    [
     "你想去滑雪就去滑雪啦，我自己就寧願留喺屋企睇小說喇。",
     "nei5 soeng2 heoi3 waat6 syut3 zau6 heoi3 waat6 syut3 laa1, ngo5 zi6 gei2 zau6 ning4 jyun2 lau4 hai2 uk1 kei2 tai2 siu2 syut3 laa3. — You can go skiing if you like, but for my part I prefer to stay at home and read a novel."
    ],
    [
     "我寧願去啲唔鍾意嘅公司度做嘢，都唔想渾渾噩噩噉又過多年。",
     "ngo5 ning4 jyun2 heoi3 di1 m4 zung1 ji3 ge3 gung1 si1 dou6 zou6 je5, dou1 m4 soeng2 wan4 wan4 ngok6 ngok6 gam2 jau6 gwo3 do1 nin4. — I would rather work for any company than waste another year."
    ],
    [
     "我除咗洋葱之外咩都食。",
     "ngo5 ceoi4 zo2 joeng4 cung1 zi1 ngoi6 me1 dou1 sik6. — I can eat anything but onions."
    ]
   ],
   "drills": [
    [
     "Say in Cantonese: Whatever the result may be, I won’t change my plan. (個結果會係點, 㗎喇)",
     [
      "無論個結果會係點，我都唔會改變我個計劃㗎喇。"
     ]
    ],
    [
     "Say in Cantonese: I can eat anything but onions. (除咗 … 之外)",
     [
      "我除咗洋葱之外咩都食。"
     ]
    ],
    [
     "Say in Cantonese: However vast the darkness, we must supply our own light. (黑暗, 遼闊, 提供自己嘅光)",
     [
      "無論黑暗有幾遼闊，我哋都要提供自己嘅光。"
     ]
    ],
    [
     "Say in Cantonese: You can sit if you want. (four characters, 想 … 就 …)",
     [
      "想坐就坐。"
     ]
    ],
    [
     "Say in Cantonese: However much I hate someone, I wouldn’t want them to suffer like that. (就算, 幾咁憎, 受咁嘅苦)",
     [
      "就算我幾咁憎一個人，我都唔會想佢受咁嘅苦。"
     ]
    ]
   ],
   "mistake": [
    "無論個結果會係點，我唔會改變我個計劃。",
    "無論個結果會係點，我都唔會改變我個計劃。",
    "無論 and 就算 need 都 in the second half of the sentence."
   ]
  },
  "dialogue": {
   "title": "去唔去滑雪？",
   "lines": [
    [
     "A",
     "我哋去滑雪啦，好冇？",
     "ngo5 dei6 heoi3 waat6 syut3 laa1, hou2 mou5? — Let’s go skiing, OK?"
    ],
    [
     "B",
     "你想去就去啦，我寧願留喺屋企睇小說喇。",
     "nei5 soeng2 heoi3 zau6 heoi3 laa1, ngo5 ning4 jyun2 lau4 hai2 uk1 kei2 tai2 siu2 syut3 laa3. — Go if you like; I’d rather stay at home and read a novel."
    ],
    [
     "A",
     "就算你唔識滑雪，都可以學㗎。",
     "zau6 syun3 nei5 m4 sik1 waat6 syut3, dou1 ho2 ji5 hok6 gaa3. — Even if you can’t ski, you can learn."
    ],
    [
     "B",
     "上次我拗咗柴，搞到成個月行唔到路。",
     "soeng6 ci3 ngo5 aau2 zo2 caai4, gaau2 dou3 seng4 go3 jyut6 haang4 m4 dou2 lou6. — Last time I sprained my ankle and couldn’t walk for a whole month."
    ],
    [
     "A",
     "噉除咗滑雪之外，你想做咩呀？",
     "gam2 ceoi4 zo2 waat6 syut3 zi1 ngoi6, nei5 soeng2 zou6 me1 aa3? — Then what would you like to do, apart from skiing?"
    ],
    [
     "B",
     "無論做咩都冇所謂，總之唔使出街就得㗎喇。",
     "mou4 leon6 zou6 me1 dou1 mou5 so2 wai6, zung2 zi1 m4 sai2 ceot1 gaai1 zau6 dak1 gaa3 laa3. — I don’t mind what we do, as long as I don’t have to go out."
    ],
    [
     "A",
     "好啦，噉我哋留喺屋企睇戲啦。",
     "hou2 laa1, gam2 ngo5 dei6 lau4 hai2 uk1 kei2 tai2 hei3 laa1. — All right, then let’s stay in and watch a film."
    ]
   ],
   "qs": [
    {
     "q": "Why doesn’t B want to ski?",
     "a": [
      "B sprained an ankle last time",
      "an ankle injury"
     ]
    },
    {
     "q": "What do they decide to do?",
     "a": [
      "stay at home and watch a film",
      "watch a film at home"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "芝麻綠豆, 來龍去脈: idioms inside the sentence",
  "goal": "Use common idioms naturally, in the right place in the sentence and with the right particles.",
  "can": [
   "Use an idiom before a noun with 嘅: 芝麻綠豆嘅嘢",
   "Use an idiom as an adverb or a verb: 失驚無神問, 唔好嫌三嫌四",
   "Split verb–object idioms with 咗, 晒 or 埋: 肥咗佬, 拉埋天窗"
  ],
  "words": [
   [
    "芝麻綠豆",
    "trivial (literally: sesame seeds and mung beans)",
    "phrase",
    "zi1 maa4 luk6 dau6"
   ],
   [
    "嫌三嫌四",
    "to find fault with everything",
    "phrase",
    "jim4 saam1 jim4 sei3"
   ],
   [
    "失驚無神",
    "all of a sudden, out of the blue",
    "phrase",
    "sat1 ging1 mou4 san4"
   ],
   [
    "來龍去脈",
    "the whole story, how something came about",
    "phrase",
    "loi4 lung4 heoi3 mak6"
   ],
   [
    "拉埋天窗",
    "to get married (idiom)",
    "phrase",
    "laai1 maai4 tin1 coeng1"
   ],
   [
    "肥佬",
    "to fail (an exam); fat man",
    "v",
    "fei4 lou2"
   ],
   [
    "搏晒命",
    "with all one’s might (搏命 + 晒)",
    "phrase",
    "bok3 saai3 meng6"
   ],
   [
    "劈炮",
    "to quit a job on the spot (slang)",
    "v",
    "pek3 paau3"
   ],
   [
    "拍心口",
    "to guarantee (literally: to pat one’s chest)",
    "v",
    "paak3 sam1 hau2"
   ],
   [
    "硬頸",
    "stubborn",
    "adj",
    "ngaang6 geng2"
   ],
   [
    "牙煙",
    "dangerous, risky",
    "adj",
    "ngaa4 jin1"
   ],
   [
    "嗌交",
    "to quarrel",
    "v",
    "aai³ gaau¹"
   ],
   [
    "測驗",
    "test",
    "n",
    "caak1 jim6"
   ],
   [
    "溫書",
    "to revise, to study for a test",
    "v",
    "wan1 syu1"
   ],
   [
    "認真",
    "serious",
    "adj",
    "jing6 zan1"
   ]
  ],
  "grammar": {
   "title": "How idioms behave: modifier, adverb, verb and split idiom",
   "summary": "An idiom takes the grammar of the slot it fills: 為埋啲芝麻綠豆嘅嘢喺度嗌交 (keep arguing over trivial things).",
   "body": [
    "Before a noun, an idiom takes **嘅** like any other description: **芝麻綠豆嘅嘢**. See 我阿爸阿媽成日為埋啲芝麻綠豆嘅嘢喺度嗌交，真係煩到死呀！",
    "Some idioms act as verbs or adverbs and need no linking word. 唔好喺度**嫌三嫌四** uses one as a verb (stop complaining); **失驚無神**問 puts one straight before the verb (asked all of a sudden).",
    "**來龍去脈** is a noun and takes a possessor: 成件事**嘅來龍去脈** (the whole story of the matter).",
    "Verb–object idioms open up for particles: 肥佬 becomes **肥咗佬**, 搏命 becomes **搏晒命**, and 拉天窗 is said as **拉埋天窗**. See 雖然佢已經搏晒命溫書，但係測驗都係肥咗佬。 (With all his efforts, he failed the test.)"
   ],
   "ex": [
    [
     "我阿爸阿媽成日為埋啲芝麻綠豆嘅嘢喺度嗌交，真係煩到死呀！",
     "ngo5 aa3 baa4 aa3 maa1 seng4 jat6 wai6 maai4 di1 zi1 maa4 luk6 dau6 ge3 je5 hai2 dou6 aai3 gaau1, zan1 hai6 faan4 dou3 sei2 aa3! — My parents keep arguing about stupid things. It's so annoying!"
    ],
    [
     "唔好喺度嫌三嫌四，叫你點做就點做。",
     "m4 hou2 hai2 dou6 jim4 saam1 jim4 sei3, giu3 nei5 dim2 zou6 zau6 dim2 zou6. — Stop complaining and do as you're told."
    ],
    [
     "佢做咩失驚無神問埋啲咁認真嘅問題嘅？",
     "keoi5 zou6 me1 sat1 ging1 mou4 san4 man6 maai4 di1 gam3 jing6 zan1 ge3 man6 tai4 ge3? — Why all of a sudden did he ask me such a serious question?"
    ],
    [
     "雖然我淨係喺網上睇咗幾篇新聞，但係都大概知道咗成件事嘅來龍去脈。",
     "seoi1 jin4 ngo5 zing6 hai6 hai2 mong5 soeng6 tai2 zo2 gei2 pin1 san1 man2, daan6 hai6 dou1 daai6 koi3 zi1 dou3 zo2 seng4 gin6 si6 ge3 loi4 lung4 heoi3 mak6. — I'm only reading the scraps on news on the Internet, but, well, I get the general picture."
    ],
    [
     "雖然佢已經搏晒命溫書，但係測驗都係肥咗佬。",
     "seoi1 jin4 keoi5 ji5 ging1 bok3 saai3 meng6 wan1 syu1, daan6 hai6 caak1 jim6 dou1 hai6 fei4 zo2 lou2. — With all his efforts, he failed the test."
    ],
    [
     "佢哋好快就拉埋天窗喇。",
     "keoi5 dei6 hou2 faai3 zau6 laai1 maai4 tin1 coeng1 laa3. — It won't be long before they get married."
    ]
   ],
   "drills": [
    [
     "Say with the 天窗 idiom: It won’t be long before they get married. (佢哋好快就 … 喇)",
     [
      "佢哋好快就拉埋天窗喇。"
     ]
    ],
    [
     "Say in Cantonese: Stop complaining and do as you’re told. (唔好喺度 …, 叫你點做 …)",
     [
      "唔好喺度嫌三嫌四，叫你點做就點做。"
     ]
    ],
    [
     "Say in Cantonese: I wasn’t fired. I quit. (俾人炒魷魚, 係自己 … 唔撈嘅)",
     [
      "我唔係俾人炒魷魚，係自己劈炮唔撈嘅。"
     ]
    ],
    [
     "Ask in Cantonese: Why all of a sudden did he ask such a serious question? (佢做咩 …, 問埋啲咁 … 嘅)",
     [
      "佢做咩失驚無神問埋啲咁認真嘅問題嘅？"
     ]
    ],
    [
     "Say in Cantonese: Although he studied with all his might, he still failed the test. (雖然佢已經 …, 但係測驗都係 …)",
     [
      "雖然佢已經搏晒命溫書，但係測驗都係肥咗佬。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "佢哋又嗌交",
   "lines": [
    [
     "A",
     "聽講阿Mary同阿John又嗌交喎。",
     "teng1 gong2 aa3 Mary tung4 aa3 John jau6 aai3 gaau1 wo3. — I hear Mary and John have been quarrelling again."
    ],
    [
     "B",
     "又係為埋啲芝麻綠豆嘅嘢啦。兩個都咁硬頸。",
     "jau6 hai6 wai6 maai4 di1 zi1 maa4 luk6 dau6 ge3 je5 laa1. loeng5 go3 dou1 gam3 ngaang6 geng2. — Over something trivial again. They’re both so stubborn."
    ],
    [
     "A",
     "佢哋唔係就嚟拉埋天窗咩？",
     "keoi5 dei6 m4 hai6 zau6 lai4 laai1 maai4 tin1 coeng1 me1? — Aren’t they about to get married?"
    ],
    [
     "B",
     "係呀。不過阿John失驚無神話劈炮唔撈，激到阿Mary紮紮跳。",
     "hai6 aa3. bat1 gwo3 aa3 John sat1 ging1 mou4 san4 waa6 pek3 paau3 m4 lou1, gik1 dou3 aa3 Mary zaat3 zaat3 tiu3. — Yes. But out of the blue John said he was quitting his job, and Mary was furious."
    ],
    [
     "A",
     "真係好牙煙！佢而家搵到工作未呀？",
     "zan1 hai6 hou2 ngaa4 jin1! keoi5 ji4 gaa1 wan2 dou2 gung1 zok3 mei6 aa3? — That’s really risky! Has he found a job yet?"
    ],
    [
     "B",
     "未呀。佢拍心口話一個月之內實搵到。",
     "mei6 aa3. keoi5 paak3 sam1 hau2 waa6 jat1 go3 jyut6 zi1 noi6 sat6 wan2 dou2. — Not yet. He swears he’ll find one within a month."
    ],
    [
     "A",
     "而家我先知成件事嘅來龍去脈。",
     "ji4 gaa1 ngo5 sin1 zi1 seng4 gin6 si6 ge3 loi4 lung4 heoi3 mak6. — Now I finally know the whole story."
    ],
    [
     "B",
     "你唔好話俾人聽係我講㗎。",
     "nei5 m4 hou2 waa6 bei2 jan4 teng1 hai6 ngo5 gong2 gaa3. — Don’t tell anyone it came from me."
    ]
   ],
   "qs": [
    {
     "q": "What did John suddenly say?",
     "a": [
      "he was quitting his job",
      "that he would quit"
     ]
    },
    {
     "q": "What does John guarantee?",
     "a": [
      "he will find a job within a month",
      "a new job within a month"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "鬼唔知咩: irony and exaggeration",
  "goal": "Recognise and use irony: questions that mean the opposite, mock thanks and deliberate exaggeration.",
  "can": [
   "Deny something with a 咩 question: 有得你揀咩？",
   "State the obvious with 鬼唔知咩 and 咪 … 囉",
   "Exaggerate for effect: 切個頭落嚟俾你當凳坐"
  ],
  "words": [
   [
    "揀",
    "to choose",
    "v",
    "gaan2"
   ],
   [
    "誇張",
    "to exaggerate; exaggerated",
    "adj",
    "kwaa1 zoeng1"
   ],
   [
    "一百萬",
    "one million",
    "num",
    "jat1 baak3 maan6"
   ],
   [
    "多得",
    "thanks to (often ironic)",
    "v",
    "do1 dak1"
   ],
   [
    "唔少",
    "quite a lot",
    "adj",
    "m4 siu2"
   ],
   [
    "慳",
    "to save; thrifty",
    "v",
    "haan1"
   ],
   [
    "捨得",
    "to be willing to part with",
    "v",
    "se2 dak1"
   ],
   [
    "抌",
    "to throw away",
    "v",
    "dam²"
   ],
   [
    "茶包",
    "tea bag",
    "n",
    "caa4 baau1"
   ],
   [
    "凳",
    "stool, chair",
    "n",
    "dang³"
   ],
   [
    "應承",
    "to promise, to agree",
    "v",
    "jing1 sing4"
   ],
   [
    "信得過",
    "trustworthy, can be trusted",
    "adj",
    "seon3 dak1 gwo3"
   ]
  ],
  "grammar": {
   "title": "Meaning the opposite: ironic questions, mock thanks and hyperbole",
   "summary": "A 咩 question can state its opposite: 唓，有得你揀咩？ (Ha, as if you had a choice.)",
   "body": [
    "A statement with **咩** at the end can be a denial, not a question. 唓，有得你揀咩？ means you have no choice; 你估我唔想咩。 means of course I want to.",
    "**鬼唔知咩** literally asks whether even ghosts don’t know. It means everyone knows: that’s obvious. It is casual and can sound rude, so keep it for friends.",
    "**咪 … 囉** presents something as obvious or already said, here with an impossible number: 我咪叫咗你一百萬次講嘢唔好咁誇張囉。 (I’ve told you a million times not to exaggerate.) The joke is that the speaker exaggerates too.",
    "**多得 … 唔少** sounds like thanks but gives the blame: 而家啲細路唔鍾意睇書㗎喇，真係多得啲電視機唔少。 (Children no longer like reading, “thanks” to television.)",
    "Promising something absurd means you are sure it won’t happen: 如果佢準時嚟到，我就切個頭落嚟俾你當凳坐。 English says “I’ll eat my hat”; Cantonese offers one’s head as a stool."
   ],
   "ex": [
    [
     "鬼唔知咩。",
     "gwai2 m4 zi1 me1. — That's obvious."
    ],
    [
     "唓，有得你揀咩？",
     "ce1, jau5 dak1 nei5 gaan2 me1? — Ha, as if you had a choice."
    ],
    [
     "我咪叫咗你一百萬次講嘢唔好咁誇張囉。",
     "ngo5 mai6 giu3 zo2 nei5 jat1 baak3 maan6 ci3 gong2 je5 m4 hou2 gam3 kwaa1 zoeng1 lo1. — I've told you a million times not to exaggerate."
    ],
    [
     "而家啲細路唔鍾意睇書㗎喇，真係多得啲電視機唔少。",
     "ji4 gaa1 di1 sai3 lou6 m4 zung1 ji3 tai2 syu1 gaa3 laa3, zan1 hai6 do1 dak1 di1 din6 si6 gei1 m4 siu2. — Thanks to television, boys and girls are apt to neglect reading books."
    ],
    [
     "如果佢準時嚟到，我就切個頭落嚟俾你當凳坐。",
     "jyu4 gwo2 keoi5 zeon2 si4 lai4 dou3, ngo5 zau6 cit3 go3 tau4 lok6 lai4 bei2 nei5 dong3 dang3 co5. — I'll eat my hat if she turns up on time."
    ],
    [
     "佢慳到連茶包都要用三次先捨得抌。",
     "keoi5 haan1 dou3 lin4 caa4 baau1 dou1 jiu3 jung6 saam1 ci3 sin1 se2 dak1 dam2. — She's so cheap that she uses tea bags three times before she throws them away."
    ]
   ],
   "drills": [
    [
     "Say with irony: That’s obvious. (four characters, 鬼 …)",
     [
      "鬼唔知咩。"
     ]
    ],
    [
     "Say with scorn: Ha, as if you had a choice. (唓, 揀)",
     [
      "唓，有得你揀咩？"
     ]
    ],
    [
     "Say in Cantonese: Do you think I don’t want to? (你估 … 咩)",
     [
      "你估我唔想咩。"
     ]
    ],
    [
     "Say in Cantonese: I’ll eat my hat if she turns up on time. (如果佢準時嚟到, 凳)",
     [
      "如果佢準時嚟到，我就切個頭落嚟俾你當凳坐。"
     ]
    ],
    [
     "Say in Cantonese: I’ve told you a million times not to exaggerate. (我咪叫咗你 … 囉)",
     [
      "我咪叫咗你一百萬次講嘢唔好咁誇張囉。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "佢會準時咩？",
   "lines": [
    [
     "A",
     "阿Tom話佢今日會準時喎。",
     "aa3 Tom waa6 keoi5 gam1 jat6 wui5 zeon2 si4 wo3. — Tom says he’ll be on time today."
    ],
    [
     "B",
     "如果佢準時嚟到，我就切個頭落嚟俾你當凳坐。",
     "jyu4 gwo2 keoi5 zeon2 si4 lai4 dou3, ngo5 zau6 cit3 go3 tau4 lok6 lai4 bei2 nei5 dong3 dang3 co5. — I’ll eat my hat if he turns up on time."
    ],
    [
     "A",
     "你講嘢唔好咁誇張啦。佢應承咗我㗎。",
     "nei5 gong2 je5 m4 hou2 gam3 kwaa1 zoeng1 laa1. keoi5 jing1 sing4 zo2 ngo5 gaa3. — Don’t exaggerate. He promised me."
    ],
    [
     "B",
     "唓，佢講嘅嘢信得過咩？",
     "ce1, keoi5 gong2 ge3 je5 seon3 dak1 gwo3 me1? — Ha, can you trust anything he says?"
    ],
    [
     "A",
     "我估佢又會話唔夠錢搭車。",
     "ngo5 gu2 keoi5 jau6 wui5 waa6 m4 gau3 cin2 daap3 ce1. — I guess he’ll say again that he hasn’t enough money for the fare."
    ],
    [
     "B",
     "鬼唔知咩！佢慳到連茶包都要用三次先捨得抌。",
     "gwai2 m4 zi1 me1! keoi5 haan1 dou3 lin4 caa4 baau1 dou1 jiu3 jung6 saam1 ci3 sin1 se2 dak1 dam2. — That’s obvious! He’s so cheap that he uses tea bags three times before he throws them away."
    ],
    [
     "A",
     "噉今晚食飯邊個俾錢呀？",
     "gam2 gam1 maan5 sik6 faan6 bin1 go3 bei2 cin2 aa3? — So who’s paying for dinner tonight?"
    ],
    [
     "B",
     "唓，有得我揀咩？咪係我囉。",
     "ce1, jau5 dak1 ngo5 gaan2 me1? mai6 hai6 ngo5 lo1. — Ha, as if I had a choice. Me, of course."
    ]
   ],
   "qs": [
    {
     "q": "Does B believe Tom will be on time?",
     "a": [
      "no"
     ]
    },
    {
     "q": "How does B show that Tom is mean with money?",
     "a": [
      "he uses tea bags three times",
      "Tom reuses tea bags"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "呢個就係分別: holding a text together",
  "goal": "Refer back, leave words out and restate ideas so that several sentences read as one text.",
  "can": [
   "Sum up the sentence before with 呢個就係 …",
   "Let a classifier or 有啲 … 有啲 … stand for a noun already named",
   "Restate an idea with 啫係 (that is to say)"
  ],
  "words": [
   [
    "啫係",
    "that is to say, in other words",
    "conj",
    "zik1 hai6"
   ],
   [
    "分別",
    "difference",
    "n",
    "fan1 bit6"
   ],
   [
    "概念",
    "concept",
    "n",
    "koi³ nim⁶"
   ],
   [
    "抽象",
    "abstract",
    "adj",
    "cau1 zoeng6"
   ],
   [
    "標籤",
    "label",
    "n",
    "biu1 cim1"
   ],
   [
    "本質",
    "essence, true nature",
    "n",
    "bun2 zat1"
   ],
   [
    "方言",
    "dialect",
    "n",
    "fong1 jin4"
   ],
   [
    "溝通",
    "to communicate",
    "v",
    "kau1 tung1"
   ],
   [
    "母語",
    "mother tongue",
    "n",
    "mou⁵ jyu⁵"
   ],
   [
    "人工智能",
    "artificial intelligence",
    "n",
    "jan⁴ gung¹ zi³ nang⁴"
   ],
   [
    "模仿",
    "to imitate",
    "v",
    "mou4 fong2"
   ],
   [
    "純粹",
    "purely, simply",
    "adv",
    "seon4 seoi6"
   ],
   [
    "根本",
    "at all, fundamentally",
    "adv",
    "gan1 bun2"
   ],
   [
    "贊成",
    "to approve of, to agree with",
    "v",
    "zaan3 sing4"
   ],
   [
    "睇法",
    "view, opinion",
    "n",
    "tai² faat³"
   ],
   [
    "嚴格嚟講",
    "strictly speaking",
    "phrase",
    "jim4 gaak3 lai4 gong2"
   ]
  ],
  "grammar": {
   "title": "Cohesion: pointing back, leaving out, restating",
   "summary": "呢個 can stand for the whole sentence before it: 呢個就係人類同動物嘅分別喇。 (That is the difference between humans and animals.)",
   "body": [
    "**呢個就係** picks up a whole idea: 人類識得諗嘢同講嘢，但係動物就唔識。**呢個就係**人類同動物嘅分別喇。 In the first sentence, 動物就**唔識** leaves out “think and speak”, because the listener can supply it.",
    "Once a noun is known, number + classifier is enough: 佢養咗兩隻貓：**一隻**係黑色嘅，**一隻**係白色嘅。 For groups, use **有啲 … 有啲 …**: 我種咗好多花，有啲係紅色嘅，有啲係黃色嘅。",
    "A bare classifier points back like English “the”: 「語言」同「方言」只不過係標籤；改變咗**個**標籤，改變唔到**個**本質。",
    "**啫係** (also written 即係) restates or explains: 佢係一個好聰明嘅人。**啫係**我嘅意思係我贊成佢嘅睇法。 (By which I mean, I agree with his opinions.)"
   ],
   "ex": [
    [
     "人類識得諗嘢同講嘢，但係動物就唔識。呢個就係人類同動物嘅分別喇。",
     "jan4 leoi6 sik1 dak1 nam2 je5 tung4 gong2 je5, daan6 hai6 dung6 mat6 zau6 m4 sik1. ni1 go3 zau6 hai6 jan4 leoi6 tung4 dung6 mat6 ge3 fan1 bit6 laa3. — Human beings differ from animals in that they can think and speak."
    ],
    [
     "佢養咗兩隻貓：一隻係黑色嘅，一隻係白色嘅。",
     "keoi5 joeng5 zo2 loeng5 zek3 maau1: jat1 zek3 hai6 hak1 sik1 ge3, jat1 zek3 hai6 baak6 sik1 ge3. — He keeps two cats: one is black, and the other white."
    ],
    [
     "我種咗好多花，有啲係紅色嘅，有啲係黃色嘅。",
     "ngo5 zung3 zo2 hou2 do1 faa1, jau5 di1 hai6 hung4 sik1 ge3, jau5 di1 hai6 wong4 sik1 ge3. — I have a lot of flowers. Some are red and some are yellow."
    ],
    [
     "「語言」同「方言」只不過係標籤；改變咗個標籤，改變唔到個本質。",
     "“jyu5 jin4” tung4 “fong1 jin4” zi2 bat1 gwo3 hai6 biu1 cim1; goi2 bin3 zo2 go3 biu1 cim1, goi2 bin3 m4 dou2 go3 bun2 zat1. — \"Language\" and \"dialect\" are just labels; changing the label doesn't change the substance."
    ],
    [
     "佢係一個好聰明嘅人。啫係我嘅意思係我贊成佢嘅睇法。",
     "keoi5 hai6 jat1 go3 hou2 cung1 ming4 ge3 jan4. zik1 hai6 ngo5 ge3 ji3 si1 hai6 ngo5 zaan3 sing4 keoi5 ge3 tai2 faat3. — He is a smart person. By which I mean, I agree with his opinions."
    ],
    [
     "對佢嚟講，「肚餓」係一個抽象嘅概念，因為佢根本就無試過肚餓。",
     "deoi3 keoi5 lai4 gong2, “tou5 ngo6” hai6 jat1 go3 cau1 zoeng6 ge3 koi3 nim6, jan1 wai6 keoi5 gan1 bun2 zau6 mou5 si3 gwo3 tou5 ngo6. — To him, hunger was an abstract concept, because he had never been hungry at all."
    ]
   ],
   "drills": [
    [
     "Say in Cantonese: He keeps two cats: one is black, and the other white. (養咗)",
     [
      "佢養咗兩隻貓：一隻係黑色嘅，一隻係白色嘅。"
     ]
    ],
    [
     "Say in Cantonese: I have planted a lot of flowers. Some are red and some are yellow. (種咗)",
     [
      "我種咗好多花，有啲係紅色嘅，有啲係黃色嘅。"
     ]
    ],
    [
     "Finish the comparison in Cantonese: That is the difference between humans and animals. (呢個就係 … 喇)",
     [
      "呢個就係人類同動物嘅分別喇。"
     ]
    ],
    [
     "Say in Cantonese: Strictly speaking, the tomato is not a vegetable. It’s a fruit. (蕃茄, 蔬菜, 生果)",
     [
      "嚴格嚟講，蕃茄唔係蔬菜，係生果。"
     ]
    ],
    [
     "Say in Cantonese: Changing the label doesn’t change the essence. (改變咗 …, 改變唔到 …)",
     [
      "改變咗個標籤，改變唔到個本質。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "語言定係方言？",
   "lines": [
    [
     "A",
     "你話廣東話係語言定係方言呀？",
     "nei5 waa6 gwong2 dung1 waa2 hai6 jyu5 jin4 ding6 hai6 fong1 jin4 aa3? — Would you say Cantonese is a language or a dialect?"
    ],
    [
     "B",
     "「語言」同「方言」只不過係標籤。",
     "“jyu5 jin4” tung4 “fong1 jin4” zi2 bat1 gwo3 hai6 biu1 cim1. — “Language” and “dialect” are just labels."
    ],
    [
     "A",
     "噉啫係冇分別？",
     "gam2 zik1 hai6 mou5 fan1 bit6? — So you mean there’s no difference?"
    ],
    [
     "B",
     "我嘅意思係，改變咗個標籤，改變唔到個本質。",
     "ngo5 ge3 ji3 si1 hai6, goi2 bin3 zo2 go3 biu1 cim1, goi2 bin3 m4 dou2 go3 bun2 zat1. — I mean that changing the label doesn’t change the essence."
    ],
    [
     "A",
     "你講得太抽象喇。可唔可以講清楚啲呀？",
     "nei5 gong2 dak1 taai3 cau1 zoeng6 laa3. ho2 m4 ho2 ji5 gong2 cing1 co2 di1 aa3? — That’s too abstract. Could you put it more clearly?"
    ],
    [
     "B",
     "得。廣東話係我嘅母語，我用佢嚟同屋企人溝通。",
     "dak1. gwong2 dung1 waa2 hai6 ngo5 ge3 mou5 jyu5, ngo5 jung6 keoi5 lai4 tung4 uk1 kei2 jan4 kau1 tung1. — Sure. Cantonese is my mother tongue; I use it to communicate with my family."
    ],
    [
     "A",
     "明喇。叫佢做咩都冇所謂，啲人都係會用佢。",
     "ming4 laa3. giu3 keoi5 zou6 me1 dou1 mou5 so2 wai6, di1 jan4 dou1 hai6 wui5 jung6 keoi5. — I see. It doesn’t matter what you call it; people will still use it."
    ],
    [
     "B",
     "係喇，呢個就係我嘅睇法。",
     "hai6 laa3, ni1 go3 zau6 hai6 ngo5 ge3 tai2 faat3. — Yes, that is my view."
    ]
   ],
   "qs": [
    {
     "q": "What are “language” and “dialect”, according to B?",
     "a": [
      "just labels",
      "labels"
     ]
    },
    {
     "q": "What does B use Cantonese for?",
     "a": [
      "to communicate with family",
      "talking to family"
     ]
    }
   ]
  },
  "text": {
   "title": "人工智能識唔識中文？",
   "kind": "Article",
   "paras": [
    [
     "以前啲人以為淨係得人類先識用語言溝通。雖然啲猩猩唔識開口講嘢，但係佢哋可以用其他方法同人類溝通。",
     "ji5 cin4 di1 jan4 ji5 wai4 zing6 hai6 dak1 jan4 leoi6 sin1 sik1 jung6 jyu5 jin4 kau1 tung1. seoi1 jin4 di1 sing1 sing1 m4 sik1 hoi1 hau2 gong2 je5, daan6 hai6 keoi5 dei6 ho2 ji5 jung6 kei4 taa1 fong1 faat3 tung4 jan4 leoi6 kau1 tung1. — People used to think that only humans could communicate with language. Although gorillas cannot open their mouths and speak, they can communicate with humans in other ways."
    ],
    [
     "而家有咗人工智能。問題嚟喇：個人工智能係咪真係識中文呢？定係其實佢純粹係模仿緊呢種能力呢？",
     "ji4 gaa1 jau5 zo2 jan4 gung1 zi3 nang4. man6 tai4 lai4 laa3: go3 jan4 gung1 zi3 nang4 hai6 mai6 zan1 hai6 sik1 zung1 man4 ne1? ding6 hai6 kei4 sat6 keoi5 seon4 seoi6 hai6 mou4 fong2 gan2 ni1 zung2 nang4 lik6 ne1? — Now there is artificial intelligence. The question arises: does the AI really understand Chinese? Or is it in fact merely imitating this ability?"
    ],
    [
     "有啲人覺得識，有啲人覺得唔識。嚴格嚟講，我哋首先要講清楚「識」係咩意思。呢個就係最難嘅問題喇。",
     "jau5 di1 jan4 gok3 dak1 sik1, jau5 di1 jan4 gok3 dak1 m4 sik1. jim4 gaak3 lai4 gong2, ngo5 dei6 sau2 sin1 jiu3 gong2 cing1 co2 “sik1” hai6 me1 ji3 si1. ni1 go3 zau6 hai6 zeoi3 naan4 ge3 man6 tai4 laa3. — Some people think it does; some think it doesn’t. Strictly speaking, we first have to make clear what “know” means. That is the hardest question."
    ]
   ],
   "qs": [
    {
     "q": "What did people once think only humans could do?",
     "a": [
      "communicate with language",
      "use language"
     ]
    },
    {
     "q": "What must be made clear first?",
     "a": [
      "what knowing means",
      "the meaning of 識"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "唔係 … 而係 …: long sentences and real reasons",
  "goal": "Build long sentences that reject one explanation and put the right one in its place.",
  "can": [
   "Correct an idea with 唔係 … 而係 …",
   "Explain the true reason with 之所以 … 係因為 …",
   "Stress a cause with 就係因為 … 所以先 …"
  ],
  "words": [
   [
    "之所以",
    "the reason why (…)",
    "conj",
    "zi1 so2 ji5"
   ],
   [
    "而係",
    "but rather",
    "conj",
    "ji4 hai6"
   ],
   [
    "並唔係",
    "is not (contrary to what one thinks)",
    "phrase",
    "bing6 m4 hai6"
   ],
   [
    "探險家",
    "explorer",
    "n",
    "taam3 him2 gaa1"
   ],
   [
    "熱愛",
    "to love passionately",
    "v",
    "jit6 oi3"
   ],
   [
    "監獄",
    "prison",
    "n",
    "gaam¹ juk⁶"
   ],
   [
    "真正",
    "genuine, real",
    "adj",
    "zan1 zing3"
   ],
   [
    "擁有",
    "to possess",
    "v",
    "jung2 jau5"
   ],
   [
    "奢望",
    "to have extravagant hopes",
    "v",
    "ce1 mong6"
   ],
   [
    "畢業",
    "to graduate",
    "v",
    "bat1 jip6"
   ],
   [
    "重要",
    "important",
    "adj",
    "zung6 jiu3"
   ],
   [
    "奇跡",
    "miracle",
    "n",
    "kei⁴ zik¹"
   ],
   [
    "失戀",
    "to be disappointed in love",
    "v",
    "sat1 lyun2"
   ],
   [
    "選擇",
    "choice; to choose",
    "n",
    "syun2 zaak6"
   ],
   [
    "犧牲",
    "sacrifice",
    "n",
    "hei1 sang1"
   ],
   [
    "放棄",
    "to give up",
    "v",
    "fong3 hei3"
   ],
   [
    "獲得",
    "to gain, to obtain",
    "v",
    "wok6 dak1"
   ]
  ],
  "grammar": {
   "title": "Rejecting and replacing a reason: 唔係 … 而係 …, 之所以 …",
   "summary": "唔係 removes one idea and 而係 replaces it: 我做呢份工作唔係為錢而係為自己開心。 (I do this job not for the money, but for my own happiness.)",
   "body": [
    "**唔係** A **而係** B rejects A and puts B in its place. A and B should have the same shape, as in 唔係**為**錢而係**為**自己開心. The two halves can be very long: 真正窮嘅人，唔係嗰啲擁有好少嘅人，而係嗰啲奢望好多嘅人。",
    "To make “what matters” the subject, start with an adjective + **嘅**: **重要嘅**唔係你畢業於邊間大學，而係你喺學校期間學到啲乜嘢。",
    "Subject + **之所以** + result comes first; the reason follows with 因為: 哥倫布**之所以**成為探險家，**並唔係因為**佢熱愛大海，**而係因為**佢憎西班牙嘅監獄。 之所以 belongs to careful, rather formal speech.",
    "**就係因為 … 所以先 …** says that this and nothing else is the cause: 奇跡就係因為唔會發生，所以先叫做奇跡咖嘛！ (Miracles are called miracles because they don’t happen!)"
   ],
   "ex": [
    [
     "我做呢份工作唔係為錢而係為自己開心。",
     "ngo5 zou6 ni1 fan6 gung1 zok3 m4 hai6 wai6 cin2 ji4 hai6 wai6 zi6 gei2 hoi1 sam1. — I do this job not for the money, but rather for my happiness."
    ],
    [
     "真正窮嘅人，唔係嗰啲擁有好少嘅人，而係嗰啲奢望好多嘅人。",
     "zan1 zing3 kung4 ge3 jan4, m4 hai6 go2 di1 jung2 jau5 hou2 siu2 ge3 jan4, ji4 hai6 go2 di1 ce1 mong6 hou2 do1 ge3 jan4. — The poor are not those who have little but rather those who need much."
    ],
    [
     "重要嘅唔係你畢業於邊間大學，而係你喺學校期間學到啲乜嘢。",
     "zung6 jiu3 ge3 m4 hai6 nei5 bat1 jip6 jyu1 bin1 gaan1 daai6 hok6, ji4 hai6 nei5 hai2 hok6 haau6 kei4 gaan1 hok6 dou2 di1 mat1 je5. — What's important isn't which university you've graduated from, but what you learned while you were there."
    ],
    [
     "哥倫布之所以成為探險家，並唔係因為佢熱愛大海，而係因為佢憎西班牙嘅監獄。",
     "go1 leon4 bou3 zi1 so2 ji5 sing4 wai4 taam3 him2 gaa1, bing6 m4 hai6 jan1 wai6 keoi5 jit6 oi3 daai6 hoi2, ji4 hai6 jan1 wai6 keoi5 zang1 sai1 baan1 ngaa4 ge3 gaam1 juk6. — Christopher Columbus wasn't an explorer because he loved the sea. He was an explorer because he hated Spanish jails."
    ],
    [
     "奇跡就係因為唔會發生，所以先叫做奇跡咖嘛！",
     "kei4 zik1 zau6 hai6 jan1 wai6 m4 wui5 faat3 sang1, so2 ji5 sin1 giu3 zou6 kei4 zik1 gaa3 maa3! — Miracles are called miracles because they don't happen!"
    ],
    [
     "佢剪頭髮係因為佢鍾意短頭髮，唔係因為佢失戀。",
     "keoi5 zin2 tau4 faat3 hai6 jan1 wai6 keoi5 zung1 ji3 dyun2 tau4 faat3, m4 hai6 jan1 wai6 keoi5 sat1 lyun2. — She had her hair cut because she liked shorter hair, not because she had lost her love."
    ]
   ],
   "drills": [
    [
     "Say in Cantonese: I do this job not for the money, but for my own happiness. (呢份工作, 為)",
     [
      "我做呢份工作唔係為錢而係為自己開心。"
     ]
    ],
    [
     "Say in Cantonese: She had her hair cut because she likes short hair, not because of a broken heart. (剪頭髮, 失戀)",
     [
      "佢剪頭髮係因為佢鍾意短頭髮，唔係因為佢失戀。"
     ]
    ],
    [
     "Say in Cantonese: The truly poor are not those who have little, but those who crave much. (真正窮嘅人, 嗰啲)",
     [
      "真正窮嘅人，唔係嗰啲擁有好少嘅人，而係嗰啲奢望好多嘅人。"
     ]
    ],
    [
     "Say in Cantonese: What’s important isn’t which university you graduated from, but what you learned at school. (畢業於, 喺學校期間, 啲乜嘢)",
     [
      "重要嘅唔係你畢業於邊間大學，而係你喺學校期間學到啲乜嘢。"
     ]
    ],
    [
     "Say in Cantonese: Miracles are called miracles because they don’t happen! (就係因為 … 所以先 … 咖嘛)",
     [
      "奇跡就係因為唔會發生，所以先叫做奇跡咖嘛！"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "點解辭工？",
   "lines": [
    [
     "A",
     "你之所以辭工，係咪因為人工低呀？",
     "nei5 zi1 so2 ji5 ci4 gung1, hai6 mai6 jan1 wai6 jan4 gung1 dai1 aa3? — Did you quit because the pay was low?"
    ],
    [
     "B",
     "唔係。我辭工並唔係因為錢，而係因為我想有時間寫小說。",
     "m4 hai6. ngo5 ci4 gung1 bing6 m4 hai6 jan1 wai6 cin2, ji4 hai6 jan1 wai6 ngo5 soeng2 jau5 si4 gaan3 se2 siu2 syut3. — No. I quit not because of money, but because I want time to write a novel."
    ],
    [
     "A",
     "你唔驚冇錢咩？",
     "nei5 m4 geng1 mou5 cin2 me1? — Aren’t you afraid of having no money?"
    ],
    [
     "B",
     "作出選擇，就一定要作出犧牲。",
     "zok3 ceot1 syun2 zaak6, zau6 jat1 ding6 jiu3 zok3 ceot1 hei1 sang1. — Making a choice always means making a sacrifice."
    ],
    [
     "A",
     "你阿爸阿媽點睇呀？",
     "nei5 aa3 baa4 aa3 maa1 dim2 tai2 aa3? — What do your parents think?"
    ],
    [
     "B",
     "佢哋話，重要嘅唔係人工，而係我開唔開心。",
     "keoi5 dei6 waa6, zung6 jiu3 ge3 m4 hai6 jan4 gung1, ji4 hai6 ngo5 hoi1 m4 hoi1 sam1. — They say what matters isn’t the pay, but whether I’m happy."
    ],
    [
     "A",
     "噉你都幾好彩喎。",
     "gam2 nei5 dou1 gei2 hou2 coi2 wo3. — Then you’re quite lucky."
    ],
    [
     "B",
     "係呀。就係因為有佢哋支持，我先夠膽放棄份工。",
     "hai6 aa3. zau6 hai6 jan1 wai6 jau5 keoi5 dei6 zi1 ci4, ngo5 sin1 gau3 daam2 fong3 hei3 fan6 gung1. — Yes. It’s precisely because I have their support that I dared to give up the job."
    ]
   ],
   "qs": [
    {
     "q": "Why did B really quit?",
     "a": [
      "to have time to write a novel",
      "to write a novel"
     ]
    },
    {
     "q": "What matters most to B’s parents?",
     "a": [
      "that B is happy",
      "B’s happiness"
     ]
    }
   ]
  },
  "text": {
   "title": "咩叫成功？",
   "kind": "Opinion",
   "paras": [
    [
     "好多人覺得有錢就係成功。我唔係好同意。真正窮嘅人，唔係嗰啲擁有好少嘅人，而係嗰啲奢望好多嘅人。",
     "hou2 do1 jan4 gok3 dak1 jau5 cin2 zau6 hai6 sing4 gung1. ngo5 m4 hai6 hou2 tung4 ji3. zan1 zing3 kung4 ge3 jan4, m4 hai6 go2 di1 jung2 jau5 hou2 siu2 ge3 jan4, ji4 hai6 go2 di1 ce1 mong6 hou2 do1 ge3 jan4. — Many people think that having money is success. I don’t quite agree. The truly poor are not those who have little, but those who crave much."
    ],
    [
     "作出選擇，就一定要作出犧牲，啫係放棄一樣嘢，去獲得第二樣嘢。有啲人放棄咗自己嘅時間，獲得咗好多錢，但係佢哋並唔開心。",
     "zok3 ceot1 syun2 zaak6, zau6 jat1 ding6 jiu3 zok3 ceot1 hei1 sang1, zik1 hai6 fong3 hei3 jat1 joeng6 je5, heoi3 wok6 dak1 dai6 ji6 joeng6 je5. jau5 di1 jan4 fong3 hei3 zo2 zi6 gei2 ge3 si4 gaan3, wok6 dak1 zo2 hou2 do1 cin2, daan6 hai6 keoi5 dei6 bing6 m4 hoi1 sam1. — Making a choice always means making a sacrifice, that is, giving up one thing to gain another. Some people have given up their time and gained a lot of money, but they are not happy."
    ],
    [
     "所以我覺得，人生最重要嘅唔係勝利，而係過程。我哋之所以覺得開心，就係因為做緊自己鍾意嘅嘢。",
     "so2 ji5 ngo5 gok3 dak1, jan4 sang1 zeoi3 zung6 jiu3 ge3 m4 hai6 sing3 lei6, ji4 hai6 gwo3 cing4. ngo5 dei6 zi1 so2 ji5 gok3 dak1 hoi1 sam1, zau6 hai6 jan1 wai6 zou6 gan2 zi6 gei2 zung1 ji3 ge3 je5. — So I think the most important thing in life is not winning but the process. The reason we feel happy is that we are doing something we love."
    ]
   ],
   "qs": [
    {
     "q": "Who are the truly poor, according to the writer?",
     "a": [
      "those who crave much",
      "people who want too much"
     ]
    },
    {
     "q": "What does every choice require?",
     "a": [
      "a sacrifice",
      "giving something up"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Is it better to take a well-paid job or one that you love? Write an opinion text (150–180 characters). Reject at least one common reason and replace it with your own, and admit what your choice costs.",
   "sub": "唔係 … 而係 …, 之所以 …, one concession and a clear conclusion.",
   "use": [
    "之所以",
    "放棄",
    "犧牲"
   ],
   "model": [
    "好多人話人工係最重要嘅，但係我唔同意。我做呢份工唔係為錢，而係為自己開心。我之所以放棄嗰份人工好高嘅工作，並唔係因為工作好悶，而係因為我冇時間陪我屋企人。當然，作出選擇就一定要作出犧牲。我依家人工低咗，唔可以成日出街食飯，又冇錢去外國旅行。不過，就係因為我揀咗自己鍾意嘅嘢，所以我每日返工都好開心。如果你問我嘅話，我覺得開心重要過有錢。",
    "Rejects the expected reason twice with 唔係 / 並唔係 … 而係 …, concedes the cost, then closes with 就係因為 … 所以 …."
   ]
  }
 },
 {
  "level": "C1",
  "title": "二十倍, 三分二, 九七折: talking about figures",
  "goal": "Give proportions, averages, estimates and discounts precisely.",
  "can": [
   "Compare sizes with 有 … 倍咁大",
   "Give fractions and averages: 三分二時間, 平均飲",
   "Mark an estimate with 左右, 超過 or 差唔多"
  ],
  "words": [
   [
    "倍",
    "times (as much)",
    "n",
    "pui5"
   ],
   [
    "平均",
    "on average; average",
    "adv",
    "ping⁴ gwan¹"
   ],
   [
    "公升",
    "litre",
    "n",
    "gung1 sing1"
   ],
   [
    "酒精",
    "alcohol",
    "n",
    "zau2 zing1"
   ],
   [
    "超過",
    "to exceed; more than",
    "v",
    "ciu1 gwo3"
   ],
   [
    "訊息",
    "message",
    "n",
    "seon3 sik1"
   ],
   [
    "秒",
    "second (of time)",
    "n",
    "miu5"
   ],
   [
    "三分二",
    "two thirds",
    "num",
    "saam1 fan1 ji6"
   ],
   [
    "九七折",
    "a 3% discount (97% of the price)",
    "n",
    "gau2 cat1 zit3"
   ],
   [
    "據估計",
    "it is estimated that",
    "phrase",
    "geoi3 gu2 gai3"
   ],
   [
    "世紀",
    "century",
    "n",
    "sai3 gei2"
   ],
   [
    "大部份",
    "the greater part, most",
    "n",
    "daai⁶ bou⁶ fan⁶"
   ],
   [
    "紀錄",
    "record; to record",
    "v",
    "gei2 luk6"
   ]
  ],
  "grammar": {
   "title": "Figures: 倍, fractions, averages and estimates",
   "summary": "A 有 B + number + 倍咁大 gives a ratio: 中國有日本二十倍咁大。 (China is twenty times as large as Japan.)",
   "body": [
    "To give a ratio, say A **有** B + number + **倍咁** + adjective: 中國**有**日本二十**倍咁大**。",
    "In a fraction the whole comes first: **三分二** is “of three parts, two”. 你搭巴士去嘅話，可以慳返三分二時間。 means you save two thirds of the time. The full form uses 分之, as in 五分之四 (four fifths).",
    "**平均** goes before the verb, and a decimal point is read **點**: 歐洲人每年**平均**飲十二**點**五公升嘅純酒精。",
    "**超過** (more than) goes before the number; **左右** (about) goes after it: 超過一萬個訊息, but 三百個左右.",
    "A discount names the part you still pay. **九七折** is 97% of the price, so 3% off: 如果你肯買夠三千個，我哋就俾個九七折你。"
   ],
   "ex": [
    [
     "中國有日本二十倍咁大。",
     "zung1 gwok3 jau5 jat6 bun2 ji6 sap6 pui5 gam3 daai6. — China is twenty times as large as Japan."
    ],
    [
     "你搭巴士去嘅話，可以慳返三分二時間。",
     "nei5 daap3 baa1 si2 heoi3 ge3 waa6, ho2 ji5 haan1 faan1 saam1 fan1 ji6 si4 gaan3. — If you go by bus, you can save two thirds of the time."
    ],
    [
     "歐洲人每年平均飲十二點五公升嘅純酒精。",
     "au1 zau1 jan4 mui5 nin4 ping4 gwan1 jam2 sap6 ji6 dim2 ng5 gung1 sing1 ge3 seon4 zau2 zing1. — Europeans drink, on average, 12.5 liters of pure alcohol per year."
    ],
    [
     "喺Facebook每一秒都有超過一萬個訊息發出。",
     "hai2 Facebook mui5 jat1 miu5 dou1 jau5 ciu1 gwo3 jat1 maan6 go3 seon3 sik1 faat3 ceot1. — Over ten thousand messages are sent every second on Facebook."
    ],
    [
     "我哋倉到應該有三百個左右。",
     "ngo5 dei6 cong1 dou6 jing1 goi1 jau5 saam1 baak3 go3 zo2 jau6. — We have probably about three hundred of those in our warehouse."
    ],
    [
     "如果你肯買夠三千個，我哋就俾個九七折你。",
     "jyu4 gwo2 nei5 hang2 maai5 gau3 saam1 cin1 go3, ngo5 dei6 zau6 bei2 go3 gau2 cat1 zit3 nei5. — If you agree to buy 3,000 of them, we'll give you a 3 percent discount."
    ]
   ],
   "drills": [
    [
     "Say in Cantonese: China is twenty times as large as Japan. (倍咁大)",
     [
      "中國有日本二十倍咁大。"
     ]
    ],
    [
     "Say in Cantonese: If you go by bus, you can save two thirds of the time. (搭巴士去嘅話, 慳返)",
     [
      "你搭巴士去嘅話，可以慳返三分二時間。"
     ]
    ],
    [
     "Say in Cantonese: Europeans drink, on average, 12.5 litres of pure alcohol per year. (numbers in characters)",
     [
      "歐洲人每年平均飲十二點五公升嘅純酒精。"
     ]
    ],
    [
     "Say in Cantonese: We should have about three hundred in our warehouse. (我哋倉到, 左右)",
     [
      "我哋倉到應該有三百個左右。"
     ]
    ],
    [
     "Say in Cantonese: If you agree to buy 3,000, we’ll give you a 3 percent discount. (肯買夠, 我哋就)",
     [
      "如果你肯買夠三千個，我哋就俾個九七折你。"
     ]
    ]
   ],
   "mistake": [
    "我哋就俾個三折你。",
    "我哋就俾個九七折你。",
    "For 3% off, name what is still paid (97%). 三折 would mean paying only 30%."
   ]
  },
  "dialogue": {
   "title": "傾生意",
   "lines": [
    [
     "A",
     "你哋倉到仲有幾多個呀？",
     "nei5 dei6 cong1 dou6 zung6 jau5 gei2 do1 go3 aa3? — How many do you still have in your warehouse?"
    ],
    [
     "B",
     "應該有三百個左右。",
     "jing1 goi1 jau5 saam1 baak3 go3 zo2 jau6. — There should be about three hundred."
    ],
    [
     "A",
     "唔夠呀，我哋想要超過一千個。",
     "m4 gau3 aa3, ngo5 dei6 soeng2 jiu3 ciu1 gwo3 jat1 cin1 go3. — That’s not enough; we want more than a thousand."
    ],
    [
     "B",
     "下個月會有貨。如果你肯買夠三千個，我哋就俾個九七折你。",
     "haa6 go3 jyut6 wui5 jau5 fo3. jyu4 gwo2 nei5 hang2 maai5 gau3 saam1 cin1 go3, ngo5 dei6 zau6 bei2 go3 gau2 cat1 zit3 nei5. — We’ll have stock next month. If you agree to buy 3,000 of them, we’ll give you a 3 percent discount."
    ],
    [
     "A",
     "九七折？但係第二間公司平啲喎。",
     "gau2 cat1 zit3? daan6 hai6 dai6 ji6 gaan1 gung1 si1 peng4 di1 wo3. — Three percent off? But another company is cheaper."
    ],
    [
     "B",
     "我哋啲貨平均用到五年，佢哋嗰啲用兩年就壞咗。",
     "ngo5 dei6 di1 fo3 ping4 gwan1 jung6 dou3 ng5 nin4, keoi5 dei6 go2 di1 jung6 loeng5 nin4 zau6 waai6 zo2. — Our goods last five years on average; theirs break after two."
    ],
    [
     "A",
     "好，等我諗吓先。",
     "hou2, dang2 ngo5 nam2 haa5 sin1. — All right, let me think about it first."
    ]
   ],
   "qs": [
    {
     "q": "How many are in the warehouse now?",
     "a": [
      "about 300",
      "about three hundred"
     ]
    },
    {
     "q": "How long do B’s goods last on average?",
     "a": [
      "five years",
      "5 years"
     ]
    }
   ]
  },
  "text": {
   "title": "世界上嘅語言",
   "kind": "Article",
   "paras": [
    [
     "據估計，廿一世紀初嘅世界有超過 7,000 種語言咁多，不過大部份嘅語言都仲未畀學界詳細噉紀錄低。",
     "geoi3 gu2 gai3, jaa6 jat1 sai3 gei2 co1 ge3 sai3 gaai3 jau5 ciu1 gwo3 cat1 cin1 zung2 jyu5 jin4 gam3 do1, bat1 gwo3 daai6 bou6 fan6 ge3 jyu5 jin4 dou1 zung6 mei6 bei2 hok6 gaai3 coeng4 sai3 gam2 gei2 luk6 dai1. — It is estimated that at the beginning of the 21st century there were more than 7,000 languages in the world, but most of them have not yet been recorded in detail by scholars."
    ],
    [
     "喺呢二百年裏面，有好多人喺鄉下搬咗去市區度住。啲細路喺市區大，可能就唔再講阿爺嗰種語言。",
     "hai2 ni1 ji6 baak3 nin4 leoi5 min6, jau5 hou2 do1 jan4 hai2 hoeng1 haa2 bun1 zo2 heoi3 si5 keoi1 dou6 zyu6. di1 sai3 lou6 hai2 si5 keoi1 daai6, ho2 nang4 zau6 m4 zoi3 gong2 aa3 je4 go2 zung2 jyu5 jin4. — Over the last two hundred years, many people have moved from the countryside to the cities. Children who grow up in the city may no longer speak their grandfather’s language."
    ],
    [
     "如果我哋唔做啲嘢，有啲語言可能會慢慢消失。所以紀錄語言嘅工作真係好重要。",
     "jyu4 gwo2 ngo5 dei6 m4 zou6 di1 je5, jau5 di1 jyu5 jin4 ho2 nang4 wui5 maan6 maan6 siu1 sat1. so2 ji5 gei2 luk6 jyu5 jin4 ge3 gung1 zok3 zan1 hai6 hou2 zung6 jiu3. — If we don’t do something, some languages may slowly disappear. So the work of recording languages is really important."
    ]
   ],
   "qs": [
    {
     "q": "Roughly how many languages are there, according to the text?",
     "a": [
      "more than 7,000",
      "over 7,000"
     ]
    },
    {
     "q": "Where have many people moved from and to?",
     "a": [
      "from the countryside to the cities",
      "countryside to city"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "其實係咪真係咁難啫？ persuading people",
  "goal": "Persuade someone step by step: warn, concede, ask a leading question and call for action.",
  "can": [
   "Warn with 如果 … 就會 … 㗎喇",
   "Concede a point with 未必 …, 但係至少 …",
   "Push gently with a leading question: 其實 … 係咪真係咁難啫？"
  ],
  "words": [
   [
    "其實",
    "in fact, actually",
    "adv",
    "kei4 sat6"
   ],
   [
    "未必",
    "not necessarily",
    "adv",
    "mei6 bit1"
   ],
   [
    "至少",
    "at least",
    "adv",
    "zi³ siu²"
   ],
   [
    "夠膽",
    "to dare",
    "v",
    "gau3 daam2"
   ],
   [
    "生物",
    "living thing, species",
    "n",
    "sang1 mat6"
   ],
   [
    "絕種",
    "to become extinct",
    "v",
    "zyut6 zung2"
   ],
   [
    "練習",
    "to practise; practice",
    "v",
    "lin6 zaap6"
   ],
   [
    "花",
    "to spend (time); flower",
    "v",
    "faa¹"
   ],
   [
    "環境",
    "environment",
    "n",
    "waan4 ging2"
   ],
   [
    "關心",
    "to care about",
    "v",
    "gwaan¹ sam¹"
   ],
   [
    "污染",
    "pollution",
    "n",
    "wu¹ jim⁵"
   ],
   [
    "減低",
    "to reduce",
    "v",
    "gaam2 dai1"
   ],
   [
    "行動",
    "action",
    "n",
    "hang4 dung6"
   ],
   [
    "感激",
    "to be grateful",
    "v",
    "gam2 gik1"
   ],
   [
    "保持",
    "to keep, to maintain",
    "v",
    "bou² ci⁴"
   ],
   [
    "平衡",
    "balance",
    "n",
    "ping4 hang4"
   ],
   [
    "人生",
    "human life",
    "n",
    "jan⁴ sang¹"
   ]
  ],
  "grammar": {
   "title": "Persuasion: warning, concession, leading question, call to act",
   "summary": "Understate the effort in a question: 其實每日花一兩個鐘嚟練習係咪真係咁難啫？ (Is it really so hard to spare an hour or two for practice every day?)",
   "body": [
    "**Warn.** Show what follows if nothing changes, and close with 㗎喇: 如果我哋唔做啲嘢，呢種生物就會絕種**㗎喇**。 (If something isn’t done, this species will soon go extinct.)",
    "**Concede, then hold your ground.** **未必** admits that the listener may disagree; **但係至少** keeps one point: 你未必同意佢嘅睇法，但係至少佢夠膽為自己相信嘅嘢企出嚟。",
    "**Lead.** A question with **係咪真係咁 … 啫** expects the answer “no”: 其實每日花一兩個鐘嚟練習係咪真係咁難啫？ A negative question with **咩** expects “yes”: 你唔覺得我哋而家嘅生活比以前好咗咩？",
    "**Call for action.** **仲未夠 … 先至得** says that one thing is not enough without another: 喺心入面有感激之情仲未夠, 要喺行動上表現埋出嚟先至得。 An image can close the case: 人生就好似踩單車咁，想保持平衡，就一定要不斷向前進。"
   ],
   "ex": [
    [
     "如果我哋唔做啲嘢，呢種生物就會絕種㗎喇。",
     "jyu4 gwo2 ngo5 dei6 m4 zou6 di1 je5, ni1 zung2 sang1 mat6 zau6 wui5 zyut6 zung2 gaa3 laa3. — If something isn't done, this species will soon go extinct."
    ],
    [
     "你未必同意佢嘅睇法，但係至少佢夠膽為自己相信嘅嘢企出嚟。",
     "nei5 mei6 bit1 tung4 ji3 keoi5 ge3 tai2 faat3, daan6 hai6 zi3 siu2 keoi5 gau3 daam2 wai6 zi6 gei2 soeng1 seon3 ge3 je5 kei5 ceot1 lai4. — You may not agree with him, but at least he stands up for what he believes in."
    ],
    [
     "其實每日花一兩個鐘嚟練習係咪真係咁難啫？",
     "kei4 sat6 mui5 jat6 faa1 jat1 loeng5 go3 zung1 lai4 lin6 zaap6 hai6 mai6 zan1 hai6 gam3 naan4 ze1? — Is it really so hard to spare an hour or two for practice every day?"
    ],
    [
     "你唔覺得我哋而家嘅生活比以前好咗咩？",
     "nei5 m4 gok3 dak1 ngo5 dei6 ji4 gaa1 ge3 sang1 wut6 bei2 ji5 cin4 hou2 zo2 me1? — Don't you think we're better off than we used to be?"
    ],
    [
     "喺心入面有感激之情仲未夠, 要喺行動上表現埋出嚟先至得。",
     "hai2 sam1 jap6 min6 jau5 gam2 gik1 zi1 cing4 zung6 mei6 gau3, jiu3 hai2 hang4 dung6 soeng6 biu2 jin6 maai4 ceot1 lai4 sin1 zi3 dak1. — It is not enough to have gratitude in your heart, you have to show it in action."
    ],
    [
     "人生就好似踩單車咁，想保持平衡，就一定要不斷向前進。",
     "jan4 sang1 zau6 hou2 ci5 caai2 daan1 ce1 gam2, soeng2 bou2 ci4 ping4 hang4, zau6 jat1 ding6 jiu3 bat1 dyun6 hoeng3 cin4 zeon3. — Life is like riding a bicycle. To keep your balance you must keep moving."
    ]
   ],
   "drills": [
    [
     "Warn in Cantonese: If we don’t do something, this species will go extinct. (呢種生物, 㗎喇)",
     [
      "如果我哋唔做啲嘢，呢種生物就會絕種㗎喇。"
     ]
    ],
    [
     "Ask to persuade: Is it really so hard to spend an hour or two practising every day? (其實, 花, 嚟練習, 啫)",
     [
      "其實每日花一兩個鐘嚟練習係咪真係咁難啫？"
     ]
    ],
    [
     "Ask to persuade: Don’t you think our life now is better than before? (我哋而家嘅生活比以前好咗)",
     [
      "你唔覺得我哋而家嘅生活比以前好咗咩？"
     ]
    ],
    [
     "Say in Cantonese: If everyone cared about the environment, there would be no noise pollution. (如果人人都識得 … 嘅話, 啦)",
     [
      "如果人人都識得關心環境嘅話，就唔會有噪音污染啦。"
     ]
    ],
    [
     "Ask in Cantonese: What can I do to reduce the air pollution in this city? (做啲咩嚟, 呢)",
     [
      "我可以做啲咩嚟減低呢個城市嘅空氣污染呢？"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "少啲揸車",
   "lines": [
    [
     "A",
     "我哋可以做啲咩嚟減低呢個城市嘅空氣污染呢？",
     "ngo5 dei6 ho2 ji5 zou6 di1 me1 lai4 gaam2 dai1 ni1 go3 sing4 si5 ge3 hung1 hei3 wu1 jim5 ne1? — What can we do to reduce the air pollution in this city?"
    ],
    [
     "B",
     "我一個人改變唔到啲咩㗎。",
     "ngo5 jat1 go3 jan4 goi2 bin3 m4 dou2 di1 me1 gaa3. — I can’t change anything on my own."
    ],
    [
     "A",
     "如果人人都噉諗，啲污染就會愈嚟愈犀利㗎喇。",
     "jyu4 gwo2 jan4 jan4 dou1 gam2 nam2, di1 wu1 jim5 zau6 wui5 jyu6 lai4 jyu6 sai1 lei6 gaa3 laa3. — If everyone thinks like that, the pollution will get worse and worse."
    ],
    [
     "B",
     "但係搭巴士好逼，唔係好方便。",
     "daan6 hai6 daap3 baa1 si2 hou2 bik1, m4 hai6 hou2 fong1 bin6. — But the bus is crowded and not very convenient."
    ],
    [
     "A",
     "你未必同意我嘅睇法，但係至少試一個禮拜吖。",
     "nei5 mei6 bit1 tung4 ji3 ngo5 ge3 tai2 faat3, daan6 hai6 zi3 siu2 si3 jat1 go3 lai5 baai3 aa1. — You may not agree with me, but at least try it for a week."
    ],
    [
     "B",
     "唔揸車，噉我點返工呀？",
     "m4 zaa1 ce1, gam2 ngo5 dim2 faan1 gung1 aa3? — If I don’t drive, how do I get to work?"
    ],
    [
     "A",
     "其實每日行半個鐘係咪真係咁難啫？",
     "kei4 sat6 mui5 jat6 haang4 bun3 go3 zung1 hai6 mai6 zan1 hai6 gam3 naan4 ze1? — Is it really so hard to walk half an hour a day?"
    ],
    [
     "B",
     "好啦，你講得啱。我聽日開始試吓啦。",
     "hou2 laa1, nei5 gong2 dak1 ngaam1. ngo5 ting1 jat6 hoi1 ci2 si3 haa5 laa1. — All right, you’re right. I’ll give it a try from tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B to try for a week?",
     "a": [
      "not driving",
      "driving less",
      "not to drive"
     ]
    },
    {
     "q": "Does B agree in the end?",
     "a": [
      "yes",
      "yes, from tomorrow"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "我細個嗰陣: stories that move through time",
  "goal": "Tell a story that moves between childhood, later events and the present.",
  "can": [
   "Open a memory with 我細個嗰陣 and 我仲記得嗰陣時",
   "Report a mistaken belief with 以為 and a discovery with 原來",
   "Return to the present with 到咗而家"
  ],
  "words": [
   [
    "細個",
    "small, young (as a child)",
    "adj",
    "sai3 go3"
   ],
   [
    "以為",
    "to think (wrongly)",
    "v",
    "ji5 wai4"
   ],
   [
    "原來",
    "it turns out that",
    "adv",
    "jyun4 loi4"
   ],
   [
    "消失",
    "to disappear",
    "v",
    "siu¹ sat¹"
   ],
   [
    "自從",
    "since (a time)",
    "prep",
    "zi6 cung4"
   ],
   [
    "爺爺",
    "grandfather (father’s father)",
    "n",
    "je4 je4"
   ],
   [
    "過身",
    "to pass away",
    "v",
    "gwo3 san1"
   ],
   [
    "出國",
    "to go abroad",
    "v",
    "ceot1 gwok3"
   ],
   [
    "昆蟲",
    "insect",
    "n",
    "kwan1 cung4"
   ],
   [
    "企唔穩",
    "unable to stand steadily",
    "v",
    "kei5 m4 wan2"
   ],
   [
    "蔬菜",
    "vegetables",
    "n",
    "so1 coi3"
   ],
   [
    "種",
    "to plant, to grow; kind",
    "v",
    "zung3 (plant), zung2 (kind)"
   ],
   [
    "發現",
    "to discover",
    "v",
    "faat3 jin6"
   ],
   [
    "吉",
    "empty (said instead of 空); lucky",
    "adj",
    "gat¹"
   ],
   [
    "突然間",
    "suddenly",
    "adv",
    "dat6 jin4 gaan1"
   ],
   [
    "當初",
    "originally, at first",
    "adv",
    "dong1 co1"
   ],
   [
    "年代",
    "era, period",
    "n",
    "nin⁴ doi⁶"
   ]
  ],
  "grammar": {
   "title": "Moving through time: 細個嗰陣, 以為, 原來, 自從, 到咗而家",
   "summary": "以為 tells what you wrongly believed then: 我細個嗰陣，我以為如果我死咗，呢個世界就會消失。 (When I was a kid, I thought that if I died the world would just disappear.)",
   "body": [
    "Cantonese verbs have no past tense, so time phrases move the story. **我細個嗰陣** opens childhood; **我仲記得嗰陣時** signals that the narrator is looking back from now: 我仲記得嗰陣時我哋淨係會食自己種嘅蔬菜。",
    "**以為** is for a belief that proved wrong: 我以為如果我死咗，呢個世界就會消失。 **原來** gives what turned out to be true: 我急急腳噉趕咗去嗰間屋度，但係就發現裏面**原來**係吉嘅。",
    "**自從 … 之後** makes one event the starting point of a new period: 自從爺爺過咗身之後，佢就出咗國。 For something already over when another event happens, use **嗰陣 … 已經**: 佢去到個火車站嗰陣，班火車已經走咗差唔多半粒鐘。",
    "**到咗而家** brings the story back to the present and sets up a contrast: 到咗而家，我淨係望住佢哋啲相，就已經連企都企唔穩喇。"
   ],
   "ex": [
    [
     "我細個嗰陣，我以為如果我死咗，呢個世界就會消失。",
     "ngo5 sai3 go3 go2 zan6, ngo5 ji5 wai4 jyu4 gwo2 ngo5 sei2 zo2, ni1 go3 sai3 gaai3 zau6 wui5 siu1 sat1. — When I was a kid, I thought that if I died the world would just disappear."
    ],
    [
     "我仲記得嗰陣時我哋淨係會食自己種嘅蔬菜。",
     "ngo5 zung6 gei3 dak1 go2 zan6 si4 ngo5 dei6 zing6 hai6 wui5 sik6 zi6 gei2 zung3 ge3 so1 coi3. — I still remember that in those days we only ate vegetables we had grown ourselves."
    ],
    [
     "自從爺爺過咗身之後，佢就出咗國。",
     "zi6 cung4 je4 je4 gwo3 zo2 san1 zi1 hau6, keoi5 zau6 ceot1 zo2 gwok3. — He left the country after his grandfather's death."
    ],
    [
     "我急急腳噉趕咗去嗰間屋度，但係就發現裏面原來係吉嘅。",
     "ngo5 gap1 gap1 goek3 gam2 gon2 zo2 heoi3 go2 gaan1 uk1 dou6, daan6 hai6 zau6 faat3 jin6 leoi5 min6 jyun4 loi4 hai6 gat1 ge3. — I hurried to the house only to find it empty."
    ],
    [
     "佢去到個火車站嗰陣，班火車已經走咗差唔多半粒鐘。",
     "keoi5 heoi3 dou3 go3 fo2 ce1 zaam6 go2 zan6, baan1 fo2 ce1 ji5 ging1 zau2 zo2 caa1 m4 do1 bun3 nap1 zung1. — When he reached the station, the train had already left almost half an hour before."
    ],
    [
     "我細個嗰陣，搵隻手掂啲昆蟲都未驚過。到咗而家，我淨係望住佢哋啲相，就已經連企都企唔穩喇。",
     "ngo5 sai3 go3 go2 zan6, wan2 zek3 sau2 dim3 di1 kwan1 cung4 dou1 mei6 geng1 gwo3. dou3 zo2 ji4 gaa1, ngo5 zing6 hai6 mong6 zyu6 keoi5 dei6 di1 soeng2, zau6 ji5 ging1 lin4 kei5 dou1 kei5 m4 wan2 laa3. — When I was a kid, I was never afraid of touching insects with my hand. Now, just looking at pictures of them, I can’t even stand steadily."
    ]
   ],
   "drills": [
    [
     "Say in Cantonese: After his grandfather passed away, he went abroad. (自從 … 之後, 出咗國)",
     [
      "自從爺爺過咗身之後，佢就出咗國。"
     ]
    ],
    [
     "Say in Cantonese: When I was a kid, I thought that if I died the world would disappear. (我細個嗰陣，我以為 …, 呢個世界)",
     [
      "我細個嗰陣，我以為如果我死咗，呢個世界就會消失。"
     ]
    ],
    [
     "Say in Cantonese: I still remember that in those days we only ate vegetables we had grown ourselves. (嗰陣時, 淨係會食)",
     [
      "我仲記得嗰陣時我哋淨係會食自己種嘅蔬菜。"
     ]
    ],
    [
     "Say in Cantonese: When he reached the station, the train had already left almost half an hour before. (去到個火車站, 班火車, 半粒鐘)",
     [
      "佢去到個火車站嗰陣，班火車已經走咗差唔多半粒鐘。"
     ]
    ],
    [
     "Say in Cantonese: I hurried to the house only to find it was empty. (急急腳噉趕咗去嗰間屋度, 但係就發現裏面)",
     [
      "我急急腳噉趕咗去嗰間屋度，但係就發現裏面原來係吉嘅。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "一張舊相",
   "lines": [
    [
     "A",
     "你睇吓呢張相！你仲記唔記得呀？",
     "nei5 tai2 haa5 ni1 zoeng1 soeng2! nei5 zung6 gei3 m4 gei3 dak1 aa3? — Look at this photo! Do you still remember?"
    ],
    [
     "B",
     "梗係記得啦。嗰陣時你先得五歲咋。",
     "gang2 hai6 gei3 dak1 laa1. go2 zan6 si4 nei5 sin1 dak1 ng5 seoi3 zaa3. — Of course I do. You were only five then."
    ],
    [
     "A",
     "隔籬嗰個女仔係邊個嚟㗎？",
     "gaak3 lei4 go2 go3 neoi5 zai2 hai6 bin1 go3 lai4 gaa3? — Who is the girl next to us?"
    ],
    [
     "B",
     "佢係我哋以前嘅鄰居。我細個嗰陣以為佢係我家姐。",
     "keoi5 hai6 ngo5 dei6 ji5 cin4 ge3 leon4 geoi1. ngo5 sai3 go3 go2 zan6 ji5 wai4 keoi5 hai6 ngo5 gaa1 ze1. — She was our neighbour. When I was little, I thought she was my older sister."
    ],
    [
     "A",
     "真係㗎？佢而家喺邊呀？",
     "zan1 hai6 gaa3? keoi5 ji4 gaa1 hai2 bin1 aa3? — Really? Where is she now?"
    ],
    [
     "B",
     "自從佢爺爺過咗身之後，佢就出咗國。",
     "zi6 cung4 keoi5 je4 je4 gwo3 zo2 san1 zi1 hau6, keoi5 zau6 ceot1 zo2 gwok3. — After her grandfather passed away, she went abroad."
    ],
    [
     "A",
     "我突然間好掛住嗰個年代。",
     "ngo5 dat6 jin4 gaan1 hou2 gwaa3 zyu6 go2 go3 nin4 doi6. — Suddenly I really miss those days."
    ],
    [
     "B",
     "我都係呀。如果當初冇搬屋就好喇。",
     "ngo5 dou1 hai6 aa3. jyu4 gwo2 dong1 co1 mou5 bun1 uk1 zau6 hou2 laa3. — So do I. If only we hadn’t moved back then."
    ]
   ],
   "qs": [
    {
     "q": "Who is the girl in the photo?",
     "a": [
      "a former neighbour",
      "their old neighbour"
     ]
    },
    {
     "q": "What did B once believe about her?",
     "a": [
      "that she was B’s older sister",
      "she was B’s sister"
     ]
    }
   ]
  },
  "text": {
   "title": "爺爺個花園",
   "kind": "Story",
   "paras": [
    [
     "我細個嗰陣住喺鄉下。我仲記得嗰陣時我哋淨係會食自己種嘅蔬菜。爺爺成日帶我去花園捉昆蟲，我一啲都唔驚。",
     "ngo5 sai3 go3 go2 zan6 zyu6 hai2 hoeng1 haa2. ngo5 zung6 gei3 dak1 go2 zan6 si4 ngo5 dei6 zing6 hai6 wui5 sik6 zi6 gei2 zung3 ge3 so1 coi3. je4 je4 seng4 jat6 daai3 ngo5 heoi3 faa1 jyun4 zuk1 kwan1 cung4, ngo5 jat1 di1 dou1 m4 geng1. — When I was little I lived in the country. I still remember that in those days we only ate vegetables we had grown ourselves. Grandfather often took me into the garden to catch insects, and I wasn’t afraid at all."
    ],
    [
     "自從爺爺過咗身之後，我哋就搬咗去市區度住。我以為我好快就會唔記得晒鄉下啲嘢，點知到咗而家，我都仲會發夢見到嗰個花園。",
     "zi6 cung4 je4 je4 gwo3 zo2 san1 zi1 hau6, ngo5 dei6 zau6 bun1 zo2 heoi3 si5 keoi1 dou6 zyu6. ngo5 ji5 wai4 ngo5 hou2 faai3 zau6 wui5 m4 gei3 dak1 saai3 hoeng1 haa2 di1 je5, dim2 zi1 dou3 zo2 ji4 gaa1, ngo5 dou1 zung6 wui5 faat3 mung6 gin3 dou2 go2 go3 faa1 jyun4. — After Grandfather passed away, we moved to the city. I thought I would soon forget everything about the country, but even now I still see that garden in my dreams."
    ],
    [
     "上個月我返咗去。我發現間屋原來係吉嘅，已經冇人住喇。不過爺爺當初種嗰啲花，仲喺個花園度。",
     "soeng6 go3 jyut6 ngo5 faan1 zo2 heoi3. ngo5 faat3 jin6 gaan1 uk1 jyun4 loi4 hai6 gat1 ge3, ji5 ging1 mou5 jan4 zyu6 laa3. bat1 gwo3 je4 je4 dong1 co1 zung3 go2 di1 faa1, zung6 hai2 go3 faa1 jyun4 dou6. — Last month I went back. I found that the house was empty; nobody lived there any more. But the flowers Grandfather had planted long ago were still in the garden."
    ]
   ],
   "qs": [
    {
     "q": "When did the family move to the city?",
     "a": [
      "after the grandfather died",
      "after grandfather passed away"
     ]
    },
    {
     "q": "What was still there last month?",
     "a": [
      "the grandfather’s flowers",
      "the flowers"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "對於 …，我衷心道歉: professional register in speech",
  "goal": "Apologise, invite and inform in a professional register, and drop it again with friends.",
  "can": [
   "Apologise formally with 對於 …，我衷心道歉",
   "Use formal verbs (出席, 通知, 聯絡) with clients and colleagues",
   "Choose between the formal register and casual 對唔住呀"
  ],
  "words": [
   [
    "對於",
    "regarding, with regard to",
    "prep",
    "deoi3 jyu1"
   ],
   [
    "衷心",
    "heartfelt, sincerely",
    "adv",
    "cung1 sam1"
   ],
   [
    "道歉",
    "to apologise",
    "v",
    "dou⁶ hip³"
   ],
   [
    "事故",
    "accident, incident",
    "n",
    "si6 gu3"
   ],
   [
    "出席",
    "to attend (a meeting)",
    "v",
    "ceot1 zik6"
   ],
   [
    "聯絡",
    "to contact",
    "v",
    "lyun4 lok3"
   ],
   [
    "儲存",
    "to save, to store",
    "v",
    "cyu5 cyun4"
   ],
   [
    "記錄在案",
    "to put on record",
    "phrase",
    "gei3 luk6 zoi6 on3"
   ],
   [
    "保證",
    "to guarantee",
    "v",
    "bou2 zing3"
   ],
   [
    "負責",
    "to be responsible for",
    "v",
    "fu6 zaak3"
   ],
   [
    "方便",
    "convenient",
    "adj",
    "fong1 bin6"
   ],
   [
    "推行",
    "to carry out, to implement",
    "v",
    "teoi1 hang4"
   ],
   [
    "改革",
    "reform",
    "n",
    "goi2 gaak3"
   ],
   [
    "教育",
    "education",
    "n",
    "gaau³ juk⁶"
   ],
   [
    "議題",
    "topic for discussion, issue",
    "n",
    "ji5 tai4"
   ],
   [
    "文件",
    "document",
    "n",
    "man4 gin2"
   ],
   [
    "冇辦法",
    "to have no way to; nothing can be done",
    "phrase",
    "mou5 baan6 faat3"
   ]
  ],
  "grammar": {
   "title": "Professional register: formal openings and formal verbs",
   "summary": "對於 + matter opens a formal apology: 對於今日發生嘅事故，我衷心道歉。 (I sincerely apologise for the incident that happened today.)",
   "body": [
    "**對於** + the matter comes first, then the formal verb: **對於**今日發生嘅事故，我**衷心道歉**。 To a friend you would simply say 對唔住呀: 對唔住呀，我知我之前講過嘅嘢，就當我冇講過啦。",
    "Formal speech swaps everyday verbs for two-syllable ones: **出席** (attend) where friends say 嚟, **通知** (notify) where friends say 話俾我聽. See 如果冇辦法出席，唔該喺星期三之前通知我。",
    "The grammar stays Cantonese. Formal vocabulary still goes with 嘅, 喺, 唔 and 我哋: 養兒育女，係社會上下都關心**嘅**議題。**我哋**會推行教育改革。",
    "Polite business phrases protect the listener’s time. Ask 你而家會唔會唔方便呀？ before you start, and use **麻煩你** when the other person has to do something: 麻煩你試多次，或者聯絡我哋，等我哋可以記錄在案。"
   ],
   "ex": [
    [
     "對於今日發生嘅事故，我衷心道歉。",
     "deoi3 jyu1 gam1 jat6 faat3 sang1 ge3 si6 gu3, ngo5 cung1 sam1 dou6 hip3. — I sincerely apologize for the incident that happened today."
    ],
    [
     "如果冇辦法出席，唔該喺星期三之前通知我。",
     "jyu4 gwo2 mou5 baan6 faat3 ceot1 zik6, m4 goi1 hai2 sing1 kei4 saam1 zi1 cin4 tung1 zi1 ngo5. — Please let me know by Wednesday if you can't attend."
    ],
    [
     "儲存嗰陣出咗錯。麻煩你試多次，或者聯絡我哋，等我哋可以記錄在案。",
     "cyu5 cyun4 go2 zan6 ceot1 zo2 co3. maa4 faan4 nei5 si3 do1 ci3, waak6 ze2 lyun4 lok3 ngo5 dei6, dang2 ngo5 dei6 ho2 ji5 gei3 luk6 zoi6 on3. — An error occurred while saving. Please try again or contact us so that we can put it on record."
    ],
    [
     "養兒育女，係社會上下都關心嘅議題。我哋會推行教育改革。",
     "joeng5 ji4 juk6 neoi5, hai6 se5 wui2 soeng6 haa6 dou1 gwaan1 sam1 ge3 ji5 tai4. ngo5 dei6 wui5 teoi1 hang4 gaau3 juk6 goi2 gaak3. — The raising of children is something that concerns the entire community. There will be an education reform."
    ],
    [
     "你而家會唔會唔方便呀？我可以遲啲再打嚟喎。",
     "nei5 ji4 gaa1 wui5 m4 wui5 m4 fong1 bin6 aa3? ngo5 ho2 ji5 ci4 di1 zoi3 daa2 lai4 wo3. — Is this an inconvenient time for you? I can call back later."
    ],
    [
     "對唔住呀，我知我之前講過嘅嘢，就當我冇講過啦。",
     "deoi3 m4 zyu6 aa3, ngo5 zi1 ngo5 zi1 cin4 gong2 gwo3 ge3 je5, zau6 dong3 ngo5 mou5 gong2 gwo3 laa1. — I'm sorry, I know what I said earlier, but forget it."
    ]
   ],
   "drills": [
    [
     "Say formally in Cantonese: I sincerely apologise for the incident that happened today. (對於, 衷心)",
     [
      "對於今日發生嘅事故，我衷心道歉。"
     ]
    ],
    [
     "Say formally in Cantonese: Please let me know by Wednesday if you can’t attend. (冇辦法出席, 唔該喺 …)",
     [
      "如果冇辦法出席，唔該喺星期三之前通知我。"
     ]
    ],
    [
     "Say politely on the phone: Is this an inconvenient time for you? I can call back later. (會唔會 … 呀, 遲啲 … 喎)",
     [
      "你而家會唔會唔方便呀？我可以遲啲再打嚟喎。"
     ]
    ],
    [
     "Say formally in Cantonese: We will carry out an education reform. (我哋會)",
     [
      "我哋會推行教育改革。"
     ]
    ],
    [
     "Say politely to the emergency service: Someone in the house has fainted. Please send an ambulance. (暈低咗, 麻煩派)",
     [
      "屋企有人暈低咗，麻煩派救護車過嚟。"
     ]
    ]
   ],
   "mistake": [
    "對於今日發生的事故，我衷心道歉。",
    "對於今日發生嘅事故，我衷心道歉。",
    "Formal spoken Cantonese still uses 嘅; 的 belongs to written Chinese."
   ]
  },
  "dialogue": {
   "title": "公司打嚟道歉",
   "lines": [
    [
     "A",
     "你好，我係寫字樓嘅阿明。你而家會唔會唔方便呀？",
     "nei5 hou2, ngo5 hai6 se2 zi6 lau4 ge3 aa3 ming4. nei5 ji4 gaa1 wui5 m4 wui5 m4 fong1 bin6 aa3? — Hello, this is Ming from the office. Is this an inconvenient time for you?"
    ],
    [
     "B",
     "冇問題，你講啦。",
     "mou5 man6 tai4, nei5 gong2 laa1. — No problem, go ahead."
    ],
    [
     "A",
     "對於尋日發生嘅事故，我哋公司衷心道歉。",
     "deoi3 jyu1 cam4 jat6 faat3 sang1 ge3 si6 gu3, ngo5 dei6 gung1 si1 cung1 sam1 dou6 hip3. — Our company sincerely apologises for yesterday’s incident."
    ],
    [
     "B",
     "我啲文件仲未收到喎。",
     "ngo5 di1 man4 gin2 zung6 mei6 sau1 dou2 wo3. — I still haven’t received my documents."
    ],
    [
     "A",
     "我哋會負責，保證星期三之前送到俾你。",
     "ngo5 dei6 wui5 fu6 zaak3, bou2 zing3 sing1 kei4 saam1 zi1 cin4 sung3 dou3 bei2 nei5. — We take responsibility and guarantee to get them to you before Wednesday."
    ],
    [
     "B",
     "好。星期四個會，你哋會唔會出席呀？",
     "hou2. sing1 kei4 sei3 go3 wui2, nei5 dei6 wui5 m4 wui5 ceot1 zik6 aa3? — Good. Will you be attending the meeting on Thursday?"
    ],
    [
     "A",
     "會。如果冇辦法出席，我會即刻通知你。",
     "wui5. jyu4 gwo2 mou5 baan6 faat3 ceot1 zik6, ngo5 wui5 zik1 hak1 tung1 zi1 nei5. — Yes. If we are unable to attend, I will notify you at once."
    ],
    [
     "B",
     "唔該晒。有事再聯絡啦。",
     "m4 goi1 saai3. jau5 si6 zoi3 lyun4 lok3 laa1. — Thank you. Let’s stay in touch."
    ]
   ],
   "qs": [
    {
     "q": "What has B not received?",
     "a": [
      "documents",
      "the documents"
     ]
    },
    {
     "q": "What is happening on Thursday?",
     "a": [
      "a meeting"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You were rude to a close friend earlier and you meet again for a coffee. Say sorry and ask your friend to forget what you said.",
    "criteria": [
     "Uses casual 對唔住呀, not 衷心道歉",
     "Asks the friend to treat the words as unsaid (就當我冇講過)",
     "Ends with a softening particle such as 啦"
    ],
    "model": [
     "對唔住呀，就當我冇講過啦。",
     "deoi3 m4 zyu6 aa3, zau6 dong3 ngo5 mou5 gong2 gwo3 laa1. — I’m sorry, just forget I said it."
    ],
    "evidence": [
     "對唔住呀，我知我之前講過嘅嘢，就當我冇講過啦。",
     "deoi3 m4 zyu6 aa3, ngo5 zi1 ngo5 zi1 cin4 gong2 gwo3 ge3 je5, zau6 dong3 ngo5 mou5 gong2 gwo3 laa1. — I'm sorry, I know what I said earlier, but forget it."
    ]
   },
   {
    "prompt": "You are a company manager speaking to customers after an incident at your shop yesterday. Open your statement with an apology on behalf of the company.",
    "criteria": [
     "Opens with 對於 + the incident",
     "Uses the formal verb phrase 衷心道歉",
     "Speaks for the company with 我哋"
    ],
    "model": [
     "對於尋日發生嘅事故，我哋衷心道歉。",
     "deoi3 jyu1 cam4 jat6 faat3 sang1 ge3 si6 gu3, ngo5 dei6 cung1 sam1 dou6 hip3. — We sincerely apologise for the incident that happened yesterday."
    ],
    "evidence": [
     "對於今日發生嘅事故，我衷心道歉。",
     "deoi3 jyu1 gam1 jat6 faat3 sang1 ge3 si6 gu3, ngo5 cung1 sam1 dou6 hip3. — I sincerely apologize for the incident that happened today."
    ]
   },
   {
    "prompt": "You are organising a meeting with business clients you hardly know. Leave a message asking them to tell you before Monday if they are unable to come.",
    "criteria": [
     "Uses the formal verb 出席, not 嚟",
     "Uses 通知, not 話俾我聽",
     "Makes the request with 麻煩你 or 唔該"
    ],
    "model": [
     "如果冇辦法出席，麻煩你喺星期一之前通知我。",
     "jyu4 gwo2 mou5 baan6 faat3 ceot1 zik6, maa4 faan4 nei5 hai2 sing1 kei4 jat1 zi1 cin4 tung1 zi1 ngo5. — If you are unable to attend, please notify me before Monday."
    ],
    "evidence": [
     "如果冇辦法出席，唔該喺星期三之前通知我。",
     "jyu4 gwo2 mou5 baan6 faat3 ceot1 zik6, m4 goi1 hai2 sing1 kei4 saam1 zi1 cin4 tung1 zi1 ngo5. — Please let me know by Wednesday if you can't attend."
    ]
   }
  ]
 }
]);
