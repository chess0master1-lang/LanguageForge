import { advBlock } from './_adv.js';

// Hokkien (Taiwanese) B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NAN = advBlock('nan', 23, [
 {
  "level": "A1",
  "title": "Telling your day: 早起, 暗時, 逐工",
  "goal": "Describe your daily routine with time words and travel verbs.",
  "can": [
   "Say what I do in the morning (早起) and in the evening (暗時)",
   "Say what I do every day with 逐工",
   "Link two actions with 了後"
  ],
  "words": [
   [
    "早起",
    "morning",
    "n",
    "tsá-khí"
   ],
   [
    "暗時",
    "evening",
    "n",
    "àm-sî"
   ],
   [
    "逐工",
    "every day",
    "adv",
    "ta̍k-kang"
   ],
   [
    "下晡",
    "afternoon",
    "n",
    "ē-poo"
   ],
   [
    "中晝",
    "noon",
    "n",
    "tiong-tàu"
   ],
   [
    "上班",
    "to go to work",
    "v",
    "siōng-pan"
   ],
   [
    "公車",
    "bus",
    "n",
    "kong-tshia"
   ],
   [
    "了後",
    "afterwards; then",
    "conj",
    "liáu-āu"
   ],
   [
    "學校",
    "school",
    "n",
    "ha̍k-hāu"
   ],
   [
    "捷運",
    "MRT (metro)",
    "n",
    "tsia̍t-ūn"
   ],
   [
    "讀冊",
    "to study; to read books",
    "v",
    "tha̍k-tsheh"
   ],
   [
    "起床",
    "to get up",
    "v",
    "khí-tshn̂g"
   ]
  ],
  "grammar": {
   "title": "Time words and your daily routine",
   "summary": "Start with a time word, then say what you do: 早起我啉茶，了後坐公車去上班 (tsá-khí guá lim tê, liáu-āu tsē kong-tshia khì siōng-pan) means “In the morning I drink tea, then take the bus to work.”",
   "body": [
    "A sentence about your day starts with a time word. **早起** (tsá-khí) means “in the morning” and **暗時** (àm-sî) means “in the evening”. Both come first, before the subject: **早起我啉茶** and **暗時我佮朋友去夜市食物件**.",
    "**逐工** (ta̍k-kang) means “every day”. In **我蹛佇台北，逐工坐捷運去學校** it stands directly before the verb phrase 坐捷運去學校, after the comma.",
    "**了後** (liáu-āu) means “and then”. It opens the second action: **早起我啉茶，了後坐公車去上班**. The two actions are told in the order they happen.",
    "Travel is two verbs in a row, with no linking word: **坐公車去上班** (tsē kong-tshia khì siōng-pan), literally “sit bus go work”. The vehicle comes after 坐 and the destination or purpose after 去. Time words also work at the start of a simple statement, as in **今仔日是我的生日**."
   ],
   "ex": [
    [
     "早起我啉茶，了後坐公車去上班。",
     "tsá-khí guá lim tê, liáu-āu tsē kong-tshia khì siōng-pan. — In the morning I drink tea, then take the bus to work."
    ],
    [
     "暗時我佮朋友去夜市食物件。",
     "àm-sî guá kah pîng-iú khì iā-tshī tsia̍h mi̍h-kiānn. — In the evening I go to the night market with friends to eat."
    ],
    [
     "我蹛佇台北，逐工坐捷運去學校。",
     "guá tuà tī Tâi-pak, ta̍k-kang tsē tsia̍t-ūn khì ha̍k-hāu. — I live in Taipei and take the MRT to school every day."
    ],
    [
     "今仔日是我的生日。",
     "kin-á-ji̍t sī guá ê sing-ji̍t. — Today is my birthday."
    ]
   ],
   "drills": [
    [
     "Say in Hokkien: In the morning I drink tea, then take the bus to work.",
     [
      "早起我啉茶，了後坐公車去上班。"
     ]
    ],
    [
     "Say in Hokkien: In the evening I go to the night market with friends to eat.",
     [
      "暗時我佮朋友去夜市食物件。"
     ]
    ],
    [
     "Say in Hokkien: I live in Taipei and take the MRT to school every day.",
     [
      "我蹛佇台北，逐工坐捷運去學校。"
     ]
    ],
    [
     "Say in Hokkien: every day",
     [
      "逐工"
     ]
    ],
    [
     "Say in Hokkien: Today is my birthday.",
     [
      "今仔日是我的生日。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "你蹛佇佗位？",
   "lines": [
    [
     "A",
     "你好！你蹛佇佗位？",
     "lí hó! lí tuà tī tó-uī? — Hello! Where do you live?"
    ],
    [
     "B",
     "我蹛佇台北，逐工坐捷運去學校。",
     "guá tuà tī Tâi-pak, ta̍k-kang tsē tsia̍t-ūn khì ha̍k-hāu. — I live in Taipei and take the MRT to school every day."
    ],
    [
     "A",
     "你早起啉茶無？",
     "lí tsá-khí lim tê--bô? — Do you drink tea in the morning?"
    ],
    [
     "B",
     "有，我早起啉茶。",
     "ū, guá tsá-khí lim tê. — Yes, I drink tea in the morning."
    ],
    [
     "A",
     "暗時你做啥物？",
     "àm-sî lí tsò siánn-mih? — What do you do in the evening?"
    ],
    [
     "B",
     "暗時我佮朋友去夜市食物件。",
     "àm-sî guá kah pîng-iú khì iā-tshī tsia̍h mi̍h-kiānn. — In the evening I go to the night market with friends to eat."
    ]
   ],
   "qs": [
    {
     "q": "Where does B live?",
     "a": [
      "Taipei",
      "in Taipei"
     ]
    },
    {
     "q": "How does B get to school?",
     "a": [
      "by MRT",
      "the MRT"
     ]
    },
    {
     "q": "What does B do in the evening?",
     "a": [
      "goes to the night market with friends",
      "night market with friends"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences about your day: where you live, how you travel, what you do in the morning and in the evening. Use time words at the start of each sentence and join two actions with 了後 where you can. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer begins sentences with 早起 or 暗時, includes 逐工 once, and uses 坐 + vehicle + 去 for travel.",
   "use": [
    "早起",
    "暗時",
    "逐工"
   ],
   "model": [
    "我叫阿玲，我是老師，佇國小教冊。我蹛佇台北，逐工坐捷運去學校。早起我啉茶，了後坐公車去上班。暗時我佮朋友去夜市食物件。今仔日是我的生日。我二十歲。阮佇厝裡攏講台語。",
    "Uses time words first, 逐工 before the travel verbs, and quoted routine sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite and informal speech: 請問 and 對毋住",
  "goal": "Open a question politely, apologise, and thank people, while recognising the shorter informal style of shops and emergencies.",
  "can": [
   "Start a question to a stranger with 請問",
   "Say sorry with 對毋住 or excuse myself with 失禮",
   "Tell polite speech from the bare commands used in an emergency"
  ],
  "words": [
   [
    "請問",
    "excuse me; may I ask",
    "phrase",
    "tshiánn-mn̄g"
   ],
   [
    "失禮",
    "excuse me",
    "phrase",
    "sit-lé"
   ],
   [
    "對毋住",
    "sorry",
    "phrase",
    "tuì-m̄-tsū"
   ],
   [
    "先生",
    "sir; Mr; gentleman",
    "n",
    "sian-sinn"
   ],
   [
    "小姐",
    "Miss; young lady",
    "n",
    "sió-tsiá"
   ],
   [
    "頭家",
    "boss; shopkeeper",
    "n",
    "thâu-ke"
   ],
   [
    "拜託",
    "please; I beg you",
    "v",
    "pài-thok"
   ],
   [
    "再會",
    "goodbye",
    "phrase",
    "tsài-huē"
   ],
   [
    "邊仔",
    "beside; next to",
    "n",
    "pinn-á"
   ],
   [
    "無要緊",
    "never mind; it does not matter",
    "phrase",
    "bô iàu-kín"
   ]
  ],
  "grammar": {
   "title": "Polite and informal speech",
   "summary": "Open a question to a stranger with 請問 (tshiánn-mn̄g): 請問，銀行佇佗位？ means “Excuse me, where is the bank?”",
   "body": [
    "To ask a stranger something, begin with **請問** (tshiánn-mn̄g), “please, may I ask”: **請問，銀行佇佗位？** The polite opener comes first, then the question itself.",
    "The course corpus offers several ways to say sorry: **對毋住** (tuì-m̄-tsū), **失禮** (sit-lé) and **歹勢** (pháinn-sè). As a general guide, 失禮 excuses you before you interrupt or pass someone and 對毋住 apologises for a mistake. Both appear on their own as short sentences: **對毋住！** and **失禮……**. This register note is model-assisted and awaits native-speaker review.",
    "In a shop, speech is short and friendly rather than formal. You address the seller by the title **頭家** (boss) and close the deal with thanks: **頭家，這偌濟錢？** and **好，多謝！**",
    "In an emergency politeness drops away: **出車禍矣，緊叫警察！** is a bare command with 緊 (quickly) and no 請. Informal and urgent speech is short; polite speech to strangers adds 請問 or 失禮 first."
   ],
   "ex": [
    [
     "請問，銀行佇佗位？",
     "tshiánn-mn̄g, gîn-hâng tī tó-uī? — Excuse me, where is the bank?"
    ],
    [
     "頭家，這偌濟錢？",
     "thâu-ke, tse guā-tsē tsînn? — Boss, how much is this?"
    ],
    [
     "好，多謝！",
     "hó, to-siā! — OK, thank you!"
    ],
    [
     "對毋住！",
     "tuì-m̄-tsū! — Sorry!"
    ],
    [
     "出車禍矣，緊叫警察！",
     "tshut tshia-hō--ah, kín kiò kíng-tshat! — There’s been a crash; call the police, quick!"
    ]
   ],
   "drills": [
    [
     "Say in Hokkien: Excuse me, where is the bank?",
     [
      "請問，銀行佇佗位？"
     ]
    ],
    [
     "Say in Hokkien: Sorry!",
     [
      "對毋住！",
      "失禮……",
      "歹勢"
     ]
    ],
    [
     "Say in Hokkien: Boss, how much is this?",
     [
      "頭家，這偌濟錢？"
     ]
    ],
    [
     "Say in Hokkien: OK, thank you!",
     [
      "好，多謝！"
     ]
    ],
    [
     "Say in Hokkien: There’s been a crash; call the police, quick!",
     [
      "出車禍矣，緊叫警察！"
     ]
    ],
    [
     "Say in Hokkien: Goodbye!",
     [
      "再會！"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "失禮，請問……",
   "lines": [
    [
     "A",
     "失禮，請問，銀行佇佗位？",
     "sit-lé, tshiánn-mn̄g, gîn-hâng tī tó-uī? — Excuse me, may I ask where the bank is?"
    ],
    [
     "B",
     "對毋住，我毋知影。",
     "tuì-m̄-tsū, guá m̄ tsai-iánn. — Sorry, I don’t know."
    ],
    [
     "A",
     "無要緊。",
     "bô iàu-kín. — Never mind."
    ],
    [
     "B",
     "你愛問警察。",
     "lí ài mn̄g kíng-tshat. — You should ask the police."
    ],
    [
     "A",
     "好，多謝！",
     "hó, to-siā! — OK, thank you!"
    ],
    [
     "B",
     "再會！",
     "tsài-huē! — Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask?",
     "a": [
      "where the bank is",
      "the way to the bank"
     ]
    },
    {
     "q": "Who does B tell A to ask?",
     "a": [
      "the police"
     ]
    }
   ]
  },
  "text": {
   "title": "問路",
   "kind": "Story",
   "paras": [
    [
     "我是學生，今仔日我欲去銀行，毋過我揣無路。",
     "guá sī ha̍k-sing, kin-á-ji̍t guá beh khì gîn-hâng, m̄-koh guá tshuē bô lōo. — I’m a student; today I’m going to the bank, but I can’t find my way."
    ],
    [
     "我問先生：「請問，銀行佇佗位？」伊講：「對毋住，我毋知影。」",
     "guá mn̄g sian-sinn: “tshiánn-mn̄g, gîn-hâng tī tó-uī?” i kóng: “tuì-m̄-tsū, guá m̄ tsai-iánn.” — I ask a gentleman: “Excuse me, where is the bank?” He says: “Sorry, I don’t know.”"
    ],
    [
     "警察講：「銀行佇郵局邊仔。」我講：「多謝！」",
     "kíng-tshat kóng: “gîn-hâng tī iû-kio̍k pinn-á.” guá kóng: “to-siā!” — The police say: “The bank is next to the post office.” I say: “Thank you!”"
    ]
   ],
   "qs": [
    {
     "q": "Where does the student want to go?",
     "a": [
      "the bank",
      "to the bank"
     ]
    },
    {
     "q": "Why could the first man not help?",
     "a": [
      "he did not know",
      "he did not know where it was"
     ]
    },
    {
     "q": "Where is the bank?",
     "a": [
      "next to the post office",
      "beside the post office"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are lost in a town. Write four to six sentences: excuse yourself, politely ask a stranger where the post office is, say you cannot find your way, and thank the person. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer opens with 失禮 or 請問, says 我揣無路, includes an apology such as 對毋住 in the reply, and ends with thanks.",
   "use": [
    "請問",
    "失禮",
    "對毋住"
   ],
   "model": [
    "失禮，先生，請問，郵局佇佗位？我是學生，今仔日我欲去郵局，毋過我揣無路。先生講：「對毋住，我毋知影。」我閣問小姐，小姐講郵局佇銀行邊仔。好，多謝！我是學生，我毋知影，再會！",
    "Opens politely, states the problem, quotes the reply, and closes with thanks."
   ]
  },
  "situations": [
   {
    "prompt": "You stop a stranger in the street and need to find out where the bank is.",
    "criteria": [
     "Opens with the polite opener 請問",
     "Then asks where the bank is"
    ],
    "model": [
     "請問，銀行佇佗位？",
     "Excuse me, where is the bank?"
    ],
    "evidence": [
     "請問，銀行佇佗位？",
     "Excuse me, where is the bank?"
    ]
   },
   {
    "prompt": "You witness a road accident and must tell someone at once to call the police.",
    "criteria": [
     "Bare urgent command with 緊",
     "No polite opener 請"
    ],
    "model": [
     "出車禍矣，緊叫警察！",
     "There's been a crash; call the police, quick!"
    ],
    "evidence": [
     "出車禍矣，緊叫警察！",
     "There’s been a crash; call the police, quick!"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Before, after and finally: sequencing events",
  "goal": "Tell a series of events in order using 進前, 了後 and 煞尾.",
  "can": [
   "Say what must happen before an action with 進前",
   "Join events in order with 了後 and say what comes last with 煞尾",
   "Give the reason for doing something early with 按呢才"
  ],
  "words": [
   [
    "進前",
    "before",
    "adv",
    "tsìn-tsîng"
   ],
   [
    "以後",
    "after; later",
    "adv",
    "í-āu"
   ],
   [
    "後來",
    "later; afterwards",
    "adv",
    "āu-lâi"
   ],
   [
    "煞尾",
    "finally; in the end",
    "adv",
    "suah-bué"
   ],
   [
    "洗手",
    "to wash one’s hands",
    "v",
    "sé-tshiú"
   ],
   [
    "開始",
    "to begin",
    "v",
    "khai-sí"
   ],
   [
    "遲到",
    "to be late",
    "v",
    "tî-tò"
   ],
   [
    "早早",
    "early",
    "adv",
    "tsá-tsá"
   ],
   [
    "起來",
    "to get up; to rise",
    "v",
    "khí-lâi"
   ],
   [
    "文章",
    "essay; article",
    "n",
    "bûn-tsiong"
   ],
   [
    "啉茶",
    "to drink tea",
    "v",
    "lim-tê"
   ]
  ],
  "grammar": {
   "title": "Sequencing with 進前, 了後 and 煞尾",
   "summary": "食飯進前愛洗手 (tsia̍h-pn̄g tsìn-tsîng ài sé tshiú) means “Wash your hands before eating”.",
   "body": [
    "**進前** (tsìn-tsîng) means “before”. It follows the earlier action: in **食飯進前愛洗手** the first action, 食飯, is followed by 進前, and the action that must come first, 愛洗手, comes after it.",
    "**了後** (liáu-āu) means “after that”. It opens the next event: **早起我啉茶，了後坐公車去上班**. Put the events in the order they happen, separated by a comma.",
    "An early start can be the reason for a good result: **我早早起來，按呢才袂遲到** (guá tsá-tsá khí-lâi, án-ne tsiah buē tî-tò). **早早** means “early”, and **按呢才** (“only in this way”) links the early start to the result, not being late.",
    "**煞尾** (suah-bué) means “finally”. The corpus gives it as a one-word sentence: **煞尾！** It closes a series of events, after 進前 and 了後 have set the earlier steps."
   ],
   "ex": [
    [
     "食飯進前愛洗手。",
     "tsia̍h-pn̄g tsìn-tsîng ài sé tshiú. — Wash your hands before eating."
    ],
    [
     "早起我啉茶，了後坐公車去上班。",
     "tsá-khí guá lim tê, liáu-āu tsē kong-tshia khì siōng-pan. — In the morning I drink tea, then take the bus to work."
    ],
    [
     "我早早起來，按呢才袂遲到。",
     "guá tsá-tsá khí-lâi, án-ne tsiah buē tî-tò. — I get up early so that I won’t be late."
    ],
    [
     "煞尾！",
     "suah-bué! — Finally!"
    ]
   ],
   "drills": [
    [
     "Say in Hokkien: Wash your hands before eating.",
     [
      "食飯進前愛洗手。"
     ]
    ],
    [
     "Say in Hokkien: In the morning I drink tea, then take the bus to work.",
     [
      "早起我啉茶，了後坐公車去上班。"
     ]
    ],
    [
     "Say in Hokkien: I get up early so that I won’t be late.",
     [
      "我早早起來，按呢才袂遲到。"
     ]
    ],
    [
     "Say in Hokkien: Finally!",
     [
      "煞尾！"
     ]
    ],
    [
     "Say in Hokkien: before (put after the first action)",
     [
      "進前"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "食飯進前",
   "lines": [
    [
     "A",
     "你有食飯無？",
     "lí ū tsia̍h-pn̄g--bô? — Have you eaten yet?"
    ],
    [
     "B",
     "無，我欲去食飯。",
     "bô, guá beh khì tsia̍h-pn̄g. — No, I’m about to go and eat."
    ],
    [
     "A",
     "食飯進前愛洗手。",
     "tsia̍h-pn̄g tsìn-tsîng ài sé tshiú. — Wash your hands before eating."
    ],
    [
     "B",
     "好，多謝！",
     "hó, to-siā! — OK, thank you!"
    ],
    [
     "A",
     "了後去夜市，好無？",
     "liáu-āu khì iā-tshī, hó--bô? — Afterwards let’s go to the night market, OK?"
    ],
    [
     "B",
     "暗時我佮朋友去夜市食物件。",
     "àm-sî guá kah pîng-iú khì iā-tshī tsia̍h mi̍h-kiānn. — In the evening I go to the night market with friends to eat."
    ]
   ],
   "qs": [
    {
     "q": "What does A tell B to do before eating?",
     "a": [
      "wash his hands",
      "wash hands"
     ]
    },
    {
     "q": "What will B do in the evening?",
     "a": [
      "go to the night market with friends"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe the order of one ordinary day: what you do before eating, what you do afterwards, and how the day ends. Use 進前, 了後 and 煞尾. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer puts events in order, uses 進前 with the earlier action, and ends with 煞尾.",
   "use": [
    "進前",
    "洗手",
    "煞尾"
   ],
   "model": [
    "我早早起來，按呢才袂遲到。食飯進前我洗手，了後坐公車去上班。暗時我佮朋友去夜市食物件，煞尾我轉去厝。阮昨昏共文章寫完。我是老師，佇國小教冊。今仔日是我的生日。我二十歲。",
    "Orders events with 進前, 了後 and 煞尾 and gives a reason with 按呢才."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Experiences and results: 過 and 完",
  "goal": "Say what you have done in life and what has been finished.",
  "can": [
   "Say someone has been somewhere with 有去過",
   "Say an action is finished with 完",
   "Ask 你有 … 無？ about what someone has done"
  ],
  "words": [
   [
    "去過",
    "to have been to",
    "v",
    "khì-kuè"
   ],
   [
    "芬蘭",
    "Finland",
    "n",
    "Hun-lân"
   ],
   [
    "阿叔",
    "uncle (father’s younger brother)",
    "n",
    "a-tsik"
   ],
   [
    "寫完",
    "to finish writing",
    "v",
    "siá-uân"
   ],
   [
    "出國",
    "to go abroad",
    "v",
    "tshut-kok"
   ],
   [
    "外國",
    "foreign country",
    "n",
    "guā-kok"
   ],
   [
    "飛機",
    "aeroplane",
    "n",
    "hui-ki"
   ],
   [
    "台南",
    "Tainan",
    "n",
    "Tâi-lâm"
   ],
   [
    "食飯",
    "to eat",
    "v",
    "tsia̍h-pn̄g"
   ],
   [
    "國小",
    "primary school",
    "n",
    "kok-sió"
   ],
   [
    "教冊",
    "to teach",
    "v",
    "kà-tsheh"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: 過 and 完",
   "summary": "阮阿叔有去過芬蘭 (guán a-tsik ū khì-kuè Hun-lân) means “My uncle has been to Finland”.",
   "body": [
    "**過** (kuè) after a verb says that someone has had the experience: **阮阿叔有去過芬蘭**. The pattern is 有 + verb + 過, here 有去過, “has been to”.",
    "Compare **我昨昏有去夜市** (“Yesterday I went to the night market”). It uses 有 + verb for one event at a stated time. 有去過 reports an experience in general, without a fixed time.",
    "**完** (uân) after a verb says the action is finished: **阮昨昏共文章寫完** (“Yesterday we wrote our essays”). 寫完 is “write until finished”, and 共 puts the thing acted on, 文章 (essay), before the verb.",
    "To ask whether something has happened, put 有 before the verb and 無 at the end: **你有食飯無？** “Have you eaten yet?” Sentence-final **矣** marks a new result, as in **阮這隊贏矣！** (“Our team won!”)."
   ],
   "ex": [
    [
     "阮阿叔有去過芬蘭。",
     "guán a-tsik ū khì-kuè Hun-lân. — My uncle has been to Finland."
    ],
    [
     "我昨昏有去夜市。",
     "guá tsa-hng ū khì iā-tshī. — Yesterday I went to the night market."
    ],
    [
     "阮昨昏共文章寫完。",
     "guán tsa-hng kā bûn-tsiong siá-uân. — Yesterday we wrote our essays."
    ],
    [
     "你有食飯無？",
     "lí ū tsia̍h-pn̄g--bô? — Have you eaten yet?"
    ],
    [
     "阮這隊贏矣！",
     "guán tsit tuī iânn--ah! — Our team won!"
    ]
   ],
   "drills": [
    [
     "Say in Hokkien: My uncle has been to Finland.",
     [
      "阮阿叔有去過芬蘭。"
     ]
    ],
    [
     "Say in Hokkien: Yesterday we wrote our essays.",
     [
      "阮昨昏共文章寫完。"
     ]
    ],
    [
     "Say in Hokkien: Have you eaten yet?",
     [
      "你有食飯無？"
     ]
    ],
    [
     "Say in Hokkien: Our team won!",
     [
      "阮這隊贏矣！"
     ]
    ],
    [
     "Say in Hokkien: Yesterday I went to the night market.",
     [
      "我昨昏有去夜市。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "你有出國無？",
   "lines": [
    [
     "A",
     "你有去過芬蘭？",
     "lí ū khì-kuè Hun-lân? — Have you ever been to Finland?"
    ],
    [
     "B",
     "我無。阮阿叔有去過芬蘭。",
     "guá bô. guán a-tsik ū khì-kuè Hun-lân. — No. My uncle has been to Finland."
    ],
    [
     "A",
     "你有去過台南無？",
     "lí ū khì-kuè Tâi-lâm--bô? — Have you ever been to Tainan?"
    ],
    [
     "B",
     "有，我有去過台南。",
     "ū, guá ū khì-kuè Tâi-lâm. — Yes, I have been to Tainan."
    ],
    [
     "A",
     "你的文章寫完無？",
     "lí ê bûn-tsiong siá-uân--bô? — Have you finished your essay?"
    ],
    [
     "B",
     "阮昨昏共文章寫完。",
     "guán tsa-hng kā bûn-tsiong siá-uân. — Yesterday we wrote our essays."
    ]
   ],
   "qs": [
    {
     "q": "Has B been abroad?",
     "a": [
      "no"
     ]
    },
    {
     "q": "Who has been to Finland?",
     "a": [
      "B’s uncle",
      "his uncle",
      "the uncle"
     ]
    },
    {
     "q": "Has B been to Tainan?",
     "a": [
      "yes"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Habits and “every”: 逐 and 攏",
  "goal": "Describe what you or your family always do, and what holds for every one of something.",
  "can": [
   "Say what a household always does with 攏",
   "Say “every” with 逐 as in 逐工 and 逐間",
   "Say “many” with 真濟"
  ],
  "words": [
   [
    "逐間",
    "every (house, shop)",
    "adv",
    "ta̍k-king"
   ],
   [
    "厝裡",
    "at home; indoors",
    "n",
    "tshù-lāi"
   ],
   [
    "華語",
    "Mandarin",
    "n",
    "Huâ-gí"
   ],
   [
    "少年人",
    "young people",
    "n",
    "siàu-liân-lâng"
   ],
   [
    "真濟",
    "many; a lot",
    "adj",
    "tsin-tsē"
   ],
   [
    "庄跤",
    "countryside; village",
    "n",
    "tsng-kha"
   ],
   [
    "網路",
    "internet; network",
    "n",
    "bāng-lōo"
   ],
   [
    "學生",
    "student",
    "n",
    "ha̍k-sing"
   ],
   [
    "物食",
    "food",
    "n",
    "mi̍h-tsia̍h"
   ]
  ],
  "grammar": {
   "title": "Habits and “every”: 逐 and 攏",
   "summary": "阮佇厝裡攏講台語 (guán tī tshù-lāi lóng kóng Tâi-gí) means “We all speak Taiwanese at home”.",
   "body": [
    "To say what is always done, put **攏** (lóng, “all, always”) before the verb: **阮佇厝裡攏講台語**. The place phrase 佇厝裡 comes first, then 攏, then the verb 講.",
    "**逐** (ta̍k) means “every”: **逐工** is “every day”, as in **我蹛佇台北，逐工坐捷運去學校**. Later you will see **逐間厝**, “every house”, in the course reading text.",
    "**真濟** (tsin-tsē) means “many”: **雖然真濟少年人講華語，台語嘛閣真活** (“Although many young people speak Mandarin, Taiwanese is still very much alive”). 真濟 sits before the noun it counts.",
    "Routines are told with time words and no extra marker, as in **暗時我佮朋友去夜市食物件**. Together, 逐工, 攏 and 真濟 let you describe habits, groups and how common something is."
   ],
   "ex": [
    [
     "阮佇厝裡攏講台語。",
     "guán tī tshù-lāi lóng kóng Tâi-gí. — We all speak Taiwanese at home."
    ],
    [
     "我蹛佇台北，逐工坐捷運去學校。",
     "guá tuà tī Tâi-pak, ta̍k-kang tsē tsia̍t-ūn khì ha̍k-hāu. — I live in Taipei and take the MRT to school every day."
    ],
    [
     "雖然真濟少年人講華語，台語嘛閣真活。",
     "sui-jiân tsin tsē siàu-liân-lâng kóng Huâ-gí, Tâi-gí mā koh tsin ua̍h. — Although many young people speak Mandarin, Taiwanese is still very much alive."
    ],
    [
     "暗時我佮朋友去夜市食物件。",
     "àm-sî guá kah pîng-iú khì iā-tshī tsia̍h mi̍h-kiānn. — In the evening I go to the night market with friends to eat."
    ]
   ],
   "drills": [
    [
     "Say in Hokkien: We all speak Taiwanese at home.",
     [
      "阮佇厝裡攏講台語。"
     ]
    ],
    [
     "Say in Hokkien: I live in Taipei and take the MRT to school every day.",
     [
      "我蹛佇台北，逐工坐捷運去學校。"
     ]
    ],
    [
     "Say in Hokkien: Although many young people speak Mandarin, Taiwanese is still very much alive.",
     [
      "雖然真濟少年人講華語，台語嘛閣真活。"
     ]
    ],
    [
     "Say in Hokkien: In the evening I go to the night market with friends to eat.",
     [
      "暗時我佮朋友去夜市食物件。"
     ]
    ],
    [
     "Say in Hokkien: many",
     [
      "真濟"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "佇厝裡講啥物話？",
   "lines": [
    [
     "A",
     "你蹛佇台北？",
     "lí tuà tī Tâi-pak? — Do you live in Taipei?"
    ],
    [
     "B",
     "是，我蹛佇台北。",
     "sī, guá tuà tī Tâi-pak. — Yes, I live in Taipei."
    ],
    [
     "A",
     "你講華語？",
     "lí kóng Huâ-gí? — Do you speak Mandarin?"
    ],
    [
     "B",
     "阮佇厝裡攏講台語。",
     "guán tī tshù-lāi lóng kóng Tâi-gí. — We all speak Taiwanese at home."
    ],
    [
     "A",
     "真濟少年人講華語。",
     "tsin tsē siàu-liân-lâng kóng Huâ-gí. — Many young people speak Mandarin."
    ],
    [
     "B",
     "是，毋過台語嘛閣真活。",
     "sī, m̄-koh Tâi-gí mā koh tsin ua̍h. — Yes, but Taiwanese is still very much alive."
    ]
   ],
   "qs": [
    {
     "q": "What language does B’s family speak at home?",
     "a": [
      "Taiwanese",
      "Hokkien"
     ]
    },
    {
     "q": "Who speaks Mandarin, according to A?",
     "a": [
      "many young people"
     ]
    }
   ]
  },
  "text": {
   "title": "台語佇阮兜",
   "kind": "Article",
   "paras": [
    [
     "阮佇厝裡攏講台語。雖然真濟少年人講華語，阮猶是講台語。",
     "guán tī tshù-lāi lóng kóng Tâi-gí. sui-jiân tsin tsē siàu-liân-lâng kóng Huâ-gí, guán iáu-sī kóng Tâi-gí. — We all speak Taiwanese at home. Although many young people speak Mandarin, we still speak Taiwanese."
    ],
    [
     "我蹛佇台北，逐工坐捷運去學校。暗時我佮朋友去夜市食物件。",
     "guá tuà tī Tâi-pak, ta̍k-kang tsē tsia̍t-ūn khì ha̍k-hāu. àm-sî guá kah pîng-iú khì iā-tshī tsia̍h mi̍h-kiānn. — I live in Taipei and take the MRT to school every day. In the evening I go to the night market with friends to eat."
    ],
    [
     "雖然真濟少年人講華語，台語嘛閣真活。",
     "sui-jiân tsin tsē siàu-liân-lâng kóng Huâ-gí, Tâi-gí mā koh tsin ua̍h. — Although many young people speak Mandarin, Taiwanese is still very much alive."
    ]
   ],
   "qs": [
    {
     "q": "What does the family speak at home?",
     "a": [
      "Taiwanese",
      "Hokkien"
     ]
    },
    {
     "q": "How does the writer get to school?",
     "a": [
      "by MRT",
      "the MRT"
     ]
    },
    {
     "q": "What does the writer say about Taiwanese?",
     "a": [
      "it is still very much alive",
      "still alive"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Informal and formal: thanks and good wishes",
  "goal": "Choose between everyday and fuller forms of thanks, and use set phrases for celebrations.",
  "can": [
   "Thank someone informally with 多謝 and more formally with 感謝",
   "Congratulate with 恭喜 and propose a toast with 乾杯",
   "Welcome guests with 歡迎"
  ],
  "words": [
   [
    "感謝",
    "to thank; gratitude (fuller, more formal)",
    "v",
    "kám-siā"
   ],
   [
    "謝謝",
    "thanks",
    "phrase",
    "siā-siā"
   ],
   [
    "恭喜",
    "congratulations",
    "phrase",
    "kiong-hí"
   ],
   [
    "乾杯",
    "cheers; bottoms up",
    "phrase",
    "kan-pue"
   ],
   [
    "生日",
    "birthday",
    "n",
    "sing-ji̍t"
   ],
   [
    "歡迎",
    "welcome",
    "v",
    "huan-gîng"
   ],
   [
    "好暝",
    "good night",
    "phrase",
    "hó-mî"
   ],
   [
    "拜拜",
    "goodbye; to worship",
    "phrase",
    "pài-pài"
   ],
   [
    "再來",
    "again; come again",
    "adv",
    "tsài-lâi"
   ]
  ],
  "grammar": {
   "title": "Informal and formal: thanks and good wishes",
   "summary": "好，多謝！ (hó, to-siā!) is everyday thanks, and 感謝 (kám-siā) is the fuller, more formal word.",
   "body": [
    "In daily life, thanks is short: **好，多謝！** (“OK, thank you!”) closes a deal in a shop. **多謝** is the everyday spoken form.",
    "**感謝** (kám-siā) is the weightier word you hear in speeches and read in letters, and **謝謝** (siā-siā) is also common in speech. This register note is model-assisted and awaits native-speaker review; the three forms are all attested in the course corpus.",
    "Celebration phrases are fixed and short: **恭喜！** (“Congratulations!”) on good news, **乾杯！** (“Cheers!”) when raising glasses, **歡迎。** (“Welcome.”) for guests and **好暝！** (“Good night!”) at the end of the evening. They suit friends and family, such as when someone says **今仔日是我的生日**.",
    "Casual talk drops the subject and uses one-word calls such as **來啦！** (“Coming!”). Formal speech uses full sentences with connectors, for example **雖然真濟少年人講華語，台語嘛閣真活**, a statement about the language today."
   ],
   "ex": [
    [
     "好，多謝！",
     "hó, to-siā! — OK, thank you!"
    ],
    [
     "恭喜！",
     "kiong-hí! — Congratulations!"
    ],
    [
     "今仔日是我的生日。",
     "kin-á-ji̍t sī guá ê sing-ji̍t. — Today is my birthday."
    ],
    [
     "乾杯！",
     "kan-pue! — Cheers!"
    ],
    [
     "來啦！",
     "lâi--lah! — Coming!"
    ],
    [
     "雖然真濟少年人講華語，台語嘛閣真活。",
     "sui-jiân tsin tsē siàu-liân-lâng kóng Huâ-gí, Tâi-gí mā koh tsin ua̍h. — Although many young people speak Mandarin, Taiwanese is still very much alive."
    ]
   ],
   "drills": [
    [
     "Say in Hokkien: Congratulations!",
     [
      "恭喜！"
     ]
    ],
    [
     "Say in Hokkien: Cheers!",
     [
      "乾杯！"
     ]
    ],
    [
     "Say in Hokkien: Good night!",
     [
      "好暝！"
     ]
    ],
    [
     "Say in Hokkien: Welcome.",
     [
      "歡迎。"
     ]
    ],
    [
     "Say in Hokkien: OK, thank you! (everyday thanks)",
     [
      "好，多謝！"
     ]
    ],
    [
     "Say in Hokkien: Today is my birthday.",
     [
      "今仔日是我的生日。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "生日",
   "lines": [
    [
     "A",
     "歡迎，歡迎！今仔日是我的生日。",
     "huan-gîng, huan-gîng! kin-á-ji̍t sī guá ê sing-ji̍t. — Welcome, welcome! Today is my birthday."
    ],
    [
     "B",
     "恭喜！",
     "kiong-hí! — Congratulations!"
    ],
    [
     "A",
     "好，多謝！",
     "hó, to-siā! — OK, thank you!"
    ],
    [
     "B",
     "乾杯！",
     "kan-pue! — Cheers!"
    ],
    [
     "A",
     "乾杯！",
     "kan-pue! — Cheers!"
    ],
    [
     "B",
     "感謝你，好暝！",
     "kám-siā lí, hó-mî! — Thank you, good night!"
    ]
   ],
   "qs": [
    {
     "q": "What is the occasion?",
     "a": [
      "A’s birthday",
      "a birthday"
     ]
    },
    {
     "q": "What do they say when they raise their glasses?",
     "a": [
      "cheers",
      "乾杯"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A friend calls out to you and you answer casually with a one-word call that you are on your way.",
    "criteria": [
     "Short casual call, no subject",
     "Uses the call 來啦"
    ],
    "model": [
     "來啦！",
     "Coming!"
    ],
    "evidence": [
     "來啦！",
     "Coming!"
    ]
   },
   {
    "prompt": "In a formal speech, state with a full sentence and connector that although many young people speak Mandarin, Taiwanese is still very much alive.",
    "criteria": [
     "Full sentence with the connector 雖然",
     "Contrasts Mandarin and Taiwanese"
    ],
    "model": [
     "雖然真濟少年人講華語，台語嘛閣真活。",
     "Although many young people speak Mandarin, Taiwanese is still very much alive."
    ],
    "evidence": [
     "雖然真濟少年人講華語，台語嘛閣真活。",
     "Although many young people speak Mandarin, Taiwanese is still very much alive."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: addressing a group and announcing",
  "goal": "Address a group, announce a change and disagree without bluntness.",
  "can": [
   "Address a group with 各位",
   "Announce a change in plain full sentences such as 敢若會議欲改期矣",
   "Soften disagreement with 我無啥同意 instead of a blunt one-word reaction"
  ],
  "words": [
   [
    "各位",
    "everyone; ladies and gentlemen",
    "pron",
    "kok-uī"
   ],
   [
    "會議",
    "meeting",
    "n",
    "huē-gī"
   ],
   [
    "改期",
    "to reschedule",
    "v",
    "kái-kî"
   ],
   [
    "報告",
    "to report; a report",
    "v",
    "pò-kò"
   ],
   [
    "發表",
    "to present; to announce",
    "v",
    "huat-piáu"
   ],
   [
    "介紹",
    "to introduce",
    "v",
    "kài-siāu"
   ],
   [
    "學習",
    "to learn; study",
    "v",
    "ha̍k-si̍p"
   ],
   [
    "值得",
    "to be worth it",
    "v",
    "ta̍t-tit"
   ]
  ],
  "grammar": {
   "title": "Formal register: addressing a group and announcing",
   "summary": "敢若會議欲改期矣 (kánn-ná huē-gī beh kái-kî--ah) is a full-sentence announcement: “It seems the meeting is going to be rescheduled.”",
   "body": [
    "To speak to a group, use **各位** (kok-uī, “everyone”) instead of 你. A short opening such as **歡迎。** (“Welcome.”) then leads into the announcement.",
    "Announcements use full clauses with a named subject: **敢若會議欲改期矣** (“It seems the meeting is going to be rescheduled”). The soft opener 敢若, “it seems”, keeps the claim cautious, and 矣 at the end marks the new situation.",
    "In informal talk a one-word reaction such as **錯！** (“Wrong!”) is possible. Formal and polite speech disagrees with softeners: **我無啥同意** (“I don’t really agree”) and the concession **是較貴，毋過值得** (“It is pricier, but worth it”).",
    "Opinions are framed with **我感覺** (“in my view”): **我感覺教育上重要**. This register note is model-assisted and awaits native-speaker review."
   ],
   "ex": [
    [
     "敢若會議欲改期矣。",
     "kánn-ná huē-gī beh kái-kî--ah. — It seems the meeting is going to be rescheduled."
    ],
    [
     "我感覺教育上重要。",
     "guá kám-kak kàu-io̍k siōng tiōng-iàu. — In my view, education matters most."
    ],
    [
     "聽講這間廟有一千冬矣。",
     "thiann-kóng tsit king biō ū tsi̍t-tshing tang--ah. — I hear this temple is a thousand years old."
    ],
    [
     "錯！",
     "tshò! — Wrong!"
    ],
    [
     "歡迎。",
     "huan-gîng. — Welcome."
    ]
   ],
   "drills": [
    [
     "Say in Hokkien: It seems the meeting is going to be rescheduled.",
     [
      "敢若會議欲改期矣。"
     ]
    ],
    [
     "Say in Hokkien: I don’t really agree.",
     [
      "我無啥同意。"
     ]
    ],
    [
     "Say in Hokkien: It is pricier, but worth it.",
     [
      "是較貴，毋過值得。"
     ]
    ],
    [
     "Say in Hokkien: In my view, education matters most.",
     [
      "我感覺教育上重要。"
     ]
    ],
    [
     "Say in Hokkien: Welcome.",
     [
      "歡迎。"
     ]
    ],
    [
     "Say in Hokkien: Wrong! (a blunt, informal reaction)",
     [
      "錯！"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "會議",
   "lines": [
    [
     "A",
     "各位，歡迎！今仔日是會議。",
     "kok-uī, huan-gîng! kin-á-ji̍t sī huē-gī. — Everyone, welcome! Today is the meeting."
    ],
    [
     "B",
     "請問，會議欲改期矣？",
     "tshiánn-mn̄g, huē-gī beh kái-kî--ah? — May I ask, is the meeting going to be rescheduled?"
    ],
    [
     "A",
     "毋是，會議無改期。",
     "m̄-sī, huē-gī bô kái-kî. — No, the meeting is not rescheduled."
    ],
    [
     "B",
     "好，多謝！",
     "hó, to-siā! — OK, thank you!"
    ],
    [
     "A",
     "我感覺教育上重要。",
     "guá kám-kak kàu-io̍k siōng tiōng-iàu. — In my view, education matters most."
    ],
    [
     "B",
     "我無啥同意。",
     "guá bô siánn tông-ì. — I don’t really agree."
    ],
    [
     "A",
     "感謝各位。",
     "kám-siā kok-uī. — Thank you, everyone."
    ]
   ],
   "qs": [
    {
     "q": "What does B ask about?",
     "a": [
      "whether the meeting is rescheduled",
      "the meeting"
     ]
    },
    {
     "q": "How does B react to A’s opinion?",
     "a": [
      "does not really agree",
      "disagrees politely"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "At a formal gathering you tell the group, cautiously, that the meeting is likely to be rescheduled.",
    "criteria": [
     "Uses the soft opener 敢若",
     "Ends with 矣 marking the new situation"
    ],
    "model": [
     "敢若會議欲改期矣。",
     "It seems the meeting is going to be rescheduled."
    ],
    "evidence": [
     "敢若會議欲改期矣。",
     "It seems the meeting is going to be rescheduled."
    ]
   },
   {
    "prompt": "In a polite formal meeting you do not share a colleague's view. Disagree with a softener rather than a blunt one-word verdict.",
    "criteria": [
     "Uses a softener (無啥) to disagree",
     "Says the speaker does not really agree"
    ],
    "model": [
     "我無啥同意。",
     "I don’t really agree."
    ],
    "evidence": [
     "我無啥同意。",
     "I don’t really agree."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Degrees of agreement: 差毋多, 九成九 and 無啥",
  "goal": "Say how far you agree, from almost to not really, and support an opinion in a short text.",
  "can": [
   "Say “basically”, “actually” and “almost” with 基本上, 事實上 and 差毋多",
   "Say “probably” with 九成九",
   "Reduce agreement with 無啥"
  ],
  "words": [
   [
    "差毋多",
    "approximately; almost",
    "adv",
    "tsha-m̄-to"
   ],
   [
    "九成九",
    "probably (99 in 100)",
    "adv",
    "káu-sîng-káu"
   ],
   [
    "事實上",
    "actually; in fact",
    "adv",
    "sū-si̍t-siōng"
   ],
   [
    "基本上",
    "basically",
    "adv",
    "ki-pún-siōng"
   ],
   [
    "確實",
    "indeed; granted",
    "adv",
    "khak-si̍t"
   ],
   [
    "定着",
    "certainly",
    "adv",
    "tiānn-tio̍h"
   ],
   [
    "無啥",
    "not very; not really",
    "adv",
    "bô-siánn"
   ],
   [
    "重要",
    "important",
    "adj",
    "tiōng-iàu"
   ],
   [
    "教育",
    "education",
    "n",
    "kàu-io̍k"
   ],
   [
    "機會",
    "chance; opportunity",
    "n",
    "ki-huē"
   ],
   [
    "代替",
    "to replace",
    "v",
    "tāi-thè"
   ],
   [
    "影片",
    "video; film",
    "n",
    "iánn-phìnn"
   ]
  ],
  "grammar": {
   "title": "Degrees of agreement and certainty words",
   "summary": "差毋多 (tsha-m̄-to, “approximately”) and 九成九 (káu-sîng-káu, “probably”) place a view between yes and no; 我無啥同意 means “I don’t really agree”.",
   "body": [
    "The course corpus gives short answers that sit on a scale. **着** (“Correct”) is full agreement, **九成九** (“Probably”, literally 99 in 100) is nearly full, **差毋多** (“Approximately”) is partial, and **毋是** (“No”) is rejection.",
    "**基本上** (“Basically”) and **事實上** (“Actually”) open a sentence to say what holds in general or in fact. **確實** (“Granted”) and **定着** (“Indubitably”) concede a point before you add your own.",
    "**無啥** (bô-siánn, “not really”) lowers the force of a verb: **我無啥同意** (“I don’t really agree”). Compare the concession **是較貴，毋過值得** (“It is pricier, but worth it”), which accepts one point and keeps another.",
    "In a reading text these markers organise an opinion: first say what is true, then what you accept, then what you doubt, as in the passage about online learning below."
   ],
   "ex": [
    [
     "基本上。",
     "ki-pún-siōng. — Basically."
    ],
    [
     "差毋多。",
     "tsha-m̄-to. — Approximately."
    ],
    [
     "九成九。",
     "káu-sîng-káu. — Probably."
    ],
    [
     "我無啥同意。",
     "guá bô siánn tông-ì. — I don’t really agree."
    ],
    [
     "是較貴，毋過值得。",
     "sī khah kuì, m̄-koh ta̍t-tit. — It is pricier, but worth it."
    ]
   ],
   "drills": [
    [
     "Say in Hokkien: Probably.",
     [
      "九成九。"
     ]
    ],
    [
     "Say in Hokkien: Approximately.",
     [
      "差毋多。"
     ]
    ],
    [
     "Say in Hokkien: Actually.",
     [
      "事實上。"
     ]
    ],
    [
     "Say in Hokkien: I don’t really agree.",
     [
      "我無啥同意。"
     ]
    ],
    [
     "Say in Hokkien: It is pricier, but worth it.",
     [
      "是較貴，毋過值得。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "你同意無？",
   "lines": [
    [
     "A",
     "我感覺教育上重要。",
     "guá kám-kak kàu-io̍k siōng tiōng-iàu. — In my view, education matters most."
    ],
    [
     "B",
     "基本上，我同意。",
     "ki-pún-siōng, guá tông-ì. — Basically, I agree."
    ],
    [
     "A",
     "網路學習真重要。",
     "bāng-lōo ha̍k-si̍p tsin tiōng-iàu. — Online learning is very important."
    ],
    [
     "B",
     "差毋多。",
     "tsha-m̄-to. — More or less."
    ],
    [
     "A",
     "九成九，影片會當學真濟物件。",
     "káu-sîng-káu, iánn-phìnn ē-tàng o̍h tsin tsē mi̍h-kiānn. — Probably, you can learn a lot from videos."
    ],
    [
     "B",
     "我無啥同意。",
     "guá bô siánn tông-ì. — I don’t really agree."
    ]
   ],
   "qs": [
    {
     "q": "Does B agree about education?",
     "a": [
      "basically yes",
      "yes, basically"
     ]
    },
    {
     "q": "How does B respond about videos?",
     "a": [
      "does not really agree",
      "I don’t really agree"
     ]
    }
   ]
  },
  "text": {
   "title": "網路學習：我的看法",
   "kind": "Opinion",
   "paras": [
    [
     "我感覺網路學習真重要。事實上，看影片會當學真濟物件。",
     "guá kám-kak bāng-lōo ha̍k-si̍p tsin tiōng-iàu. sū-si̍t-siōng, khuànn iánn-phìnn ē-tàng o̍h tsin tsē mi̍h-kiānn. — I feel online learning is very important. In fact, you can learn a lot by watching videos."
    ],
    [
     "基本上，我同意，毋過無物件會當代替老師。",
     "ki-pún-siōng, guá tông-ì, m̄-koh bô mi̍h-kiānn ē-tàng tāi-thè lāu-su. — Basically I agree, but nothing can replace a teacher."
    ],
    [
     "差毋多逐間厝攏有網路，毋過毋是逐間厝攏有好的網路。",
     "tsha-m̄-to ta̍k king tshù lóng ū bāng-lōo, m̄-koh m̄-sī ta̍k king tshù lóng ū hó ê bāng-lōo. — Almost every house has internet, but not every house has a good connection."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer say you can learn from videos?",
     "a": [
      "a lot",
      "真濟物件",
      "many things"
     ]
    },
    {
     "q": "What can’t be replaced?",
     "a": [
      "the teacher",
      "a teacher"
     ]
    },
    {
     "q": "Does every house have a good connection?",
     "a": [
      "no",
      "not every house"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Give your opinion about learning from videos or online learning. Say what is true, what you accept and what you doubt, using 事實上, 基本上, 差毋多 or 無啥. Write four to six sentences. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer states a view with 我感覺, uses at least two degree words, and ends with a concession using 毋過.",
   "use": [
    "事實上",
    "基本上",
    "差毋多"
   ],
   "model": [
    "我感覺網路學習真重要。事實上，看影片會當學真濟物件。基本上，我同意，毋過無物件會當代替老師。差毋多逐間厝攏有網路，毋過毋是逐間厝攏有好的網路。我感覺教育上重要。我無啥同意。",
    "States a view, then moves from fact to agreement to doubt with the degree words."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Cohesion across sentences: 遐的, 按呢 and repeated nouns",
  "goal": "Keep a paragraph connected by pointing back to earlier items.",
  "can": [
   "Refer back to a place already mentioned with 遐的",
   "Summarise a clause with 按呢",
   "Repeat or replace nouns so that sentences link into a paragraph"
  ],
  "words": [
   [
    "遐的",
    "those (over there); those ones",
    "pron",
    "hia ê"
   ],
   [
    "大都市",
    "big city",
    "n",
    "tuā too-tshī"
   ],
   [
    "生活費",
    "cost of living",
    "n",
    "sing-ua̍h-huì"
   ],
   [
    "另外",
    "on the other hand; another",
    "adv",
    "līng-guā"
   ],
   [
    "兩種",
    "two kinds",
    "n",
    "nn̄g tsióng"
   ],
   [
    "做伙",
    "together",
    "adv",
    "tsò-hué"
   ],
   [
    "按呢",
    "like that; in this way",
    "adv",
    "án-ne"
   ],
   [
    "這間",
    "this (building)",
    "det",
    "tsit king"
   ],
   [
    "一千冬",
    "a thousand years",
    "n",
    "tsi̍t-tshing tang"
   ]
  ],
  "grammar": {
   "title": "Cohesion: pointing back with 遐的, 按呢 and repeated nouns",
   "summary": "一方面大都市較好揣頭路，另外一方面遐的生活費真貴 uses 遐的 to point back to 大都市: “those (cities)”.",
   "body": [
    "**遐的** (hia ê, “those”) points back to something named earlier. In **一方面大都市較好揣頭路，另外一方面遐的生活費真貴**, 遐的 refers back to 大都市, so the second half does not need to repeat the noun.",
    "**按呢** (án-ne, “like that”) sums up the previous clause: **我早早起來，按呢才袂遲到**. “Getting up early” is summed up as 按呢, and 才 links it to the result.",
    "A repeated name or noun with **的** keeps a comparison tied together: **台北比台南較大，毋過台南的物食較好食**. 台南 is named again and its food is attached to it with 的.",
    "Repeating a noun can also tie a contrast: in **雖然看影片會當學真濟物件，毋過無物件會當代替老師** the word 物件 comes back with 無. A new item is introduced with a demonstrative such as 這 in **聽講這間廟有一千冬矣**, which makes it available for later reference."
   ],
   "ex": [
    [
     "一方面大都市較好揣頭路，另外一方面遐的生活費真貴。",
     "it-hong-bīn tuā too-tshī khah hó tshuē thâu-lōo, līng-guā it-hong-bīn hia ê sing-ua̍h-huì tsin kuì. — On the one hand it’s easier to find work in a big city; on the other, the cost of living there is very high."
    ],
    [
     "我早早起來，按呢才袂遲到。",
     "guá tsá-tsá khí-lâi, án-ne tsiah buē tî-tò. — I get up early so that I won’t be late."
    ],
    [
     "台北比台南較大，毋過台南的物食較好食。",
     "Tâi-pak pí Tâi-lâm khah tuā, m̄-koh Tâi-lâm ê mi̍h-tsia̍h khah hó-tsia̍h. — Taipei is bigger than Tainan, but Tainan’s food is tastier."
    ],
    [
     "雖然看影片會當學真濟物件，毋過無物件會當代替老師。",
     "sui-jiân khuànn iánn-phìnn ē-tàng o̍h tsin tsē mi̍h-kiānn, m̄-koh bô mi̍h-kiānn ē-tàng tāi-thè lāu-su. — Although you can learn a lot from videos, nothing can replace a teacher."
    ],
    [
     "聽講這間廟有一千冬矣。",
     "thiann-kóng tsit king biō ū tsi̍t-tshing tang--ah. — I hear this temple is a thousand years old."
    ]
   ],
   "drills": [
    [
     "Say in Hokkien: On the one hand it’s easier to find work in a big city; on the other, the cost of living there is very high.",
     [
      "一方面大都市較好揣頭路，另外一方面遐的生活費真貴。"
     ]
    ],
    [
     "Say in Hokkien: I get up early so that I won’t be late.",
     [
      "我早早起來，按呢才袂遲到。"
     ]
    ],
    [
     "Say in Hokkien: Taipei is bigger than Tainan, but Tainan’s food is tastier.",
     [
      "台北比台南較大，毋過台南的物食較好食。"
     ]
    ],
    [
     "Say in Hokkien: Although you can learn a lot from videos, nothing can replace a teacher.",
     [
      "雖然看影片會當學真濟物件，毋過無物件會當代替老師。"
     ]
    ],
    [
     "Say in Hokkien: I hear this temple is a thousand years old.",
     [
      "聽講這間廟有一千冬矣。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "大都市抑是庄跤？",
   "lines": [
    [
     "A",
     "你蹛佇台北？",
     "lí tuà tī Tâi-pak? — Do you live in Taipei?"
    ],
    [
     "B",
     "是，我蹛佇台北。",
     "sī, guá tuà tī Tâi-pak. — Yes, I live in Taipei."
    ],
    [
     "A",
     "台北比台南較大，毋過台南的物食較好食。",
     "Tâi-pak pí Tâi-lâm khah tuā, m̄-koh Tâi-lâm ê mi̍h-tsia̍h khah hó-tsia̍h. — Taipei is bigger than Tainan, but Tainan’s food is tastier."
    ],
    [
     "B",
     "一方面大都市較好揣頭路，另外一方面遐的生活費真貴。",
     "it-hong-bīn tuā too-tshī khah hó tshuē thâu-lōo, līng-guā it-hong-bīn hia ê sing-ua̍h-huì tsin kuì. — On the one hand it’s easier to find work in a big city; on the other, the cost of living there is very high."
    ],
    [
     "A",
     "是較貴，毋過值得。",
     "sī khah kuì, m̄-koh ta̍t-tit. — It is pricier, but worth it."
    ],
    [
     "B",
     "我無啥同意。",
     "guá bô siánn tông-ì. — I don’t really agree."
    ]
   ],
   "qs": [
    {
     "q": "What does 遐的 in B’s second sentence refer to?",
     "a": [
      "big cities",
      "the big cities"
     ]
    },
    {
     "q": "Does A think the cost is worth it?",
     "a": [
      "yes",
      "yes, it is worth it"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph of four to six sentences comparing two places, for example a big city and another town. Keep the paragraph connected: refer back with 遐的 or 按呢, repeat a noun with 的, and use 另外 for the other side. Aim for 80–150 words if you can; short sentences are fine.",
   "sub": "A good answer introduces both places, uses 遐的 to point back, and closes with a concession using 毋過.",
   "use": [
    "遐的",
    "大都市",
    "生活費"
   ],
   "model": [
    "我蹛佇台北。台北比台南較大，毋過台南的物食較好食。一方面大都市較好揣頭路，另外一方面遐的生活費真貴。是較貴，毋過值得。聽講這間廟有一千冬矣。我早早起來，按呢才袂遲到。",
    "Introduces the place, compares with a repeated noun and 的, points back with 遐的, and concedes."
   ]
  }
 }
]);
