import { advBlock } from './_adv.js';

// Japanese B1–C2 depth block: 12 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_JA_3 = advBlock('ja', 39, [
 {
  "level": "A1",
  "title": "家族: こちらは母です — family and people",
  "goal": "Introduce the members of your family, say how many people are in it, and ask politely after someone else's family.",
  "can": [
   "Introduce family members with こちらは母です and 彼は私の兄です",
   "Say how many people are in the family with うちは4人家族です and say who you have with 息子がいます",
   "Choose 母 / 父 for your own parents and お母さん / お父さん for other people's parents"
  ],
  "words": [
   [
    "家族",
    "family",
    "n",
    "kazoku"
   ],
   [
    "母",
    "mother (one's own, when speaking to others)",
    "n",
    "haha"
   ],
   [
    "父",
    "father (one's own, when speaking to others)",
    "n",
    "chichi"
   ],
   [
    "お母さん",
    "mother (someone else's, or addressing your own)",
    "n",
    "okāsan"
   ],
   [
    "兄",
    "older brother",
    "n",
    "ani"
   ],
   [
    "弟",
    "younger brother",
    "n",
    "otōto"
   ],
   [
    "姉",
    "older sister",
    "n",
    "ane"
   ],
   [
    "妹",
    "younger sister",
    "n",
    "imōto"
   ],
   [
    "息子",
    "son",
    "n",
    "musuko"
   ],
   [
    "両親",
    "parents",
    "n",
    "ryōshin"
   ],
   [
    "兄弟",
    "siblings, brothers",
    "n",
    "kyōdai"
   ],
   [
    "高校",
    "high school",
    "n",
    "kōkō"
   ],
   [
    "台所",
    "kitchen",
    "n",
    "daidokoro"
   ]
  ],
  "grammar": {
   "title": "Family words and ～人家族です",
   "summary": "うちは4人家族です (uchi wa yo-nin kazoku desu) — there are four people in my family.",
   "body": [
    "Japanese has two sets of family words. When you talk about your own family to other people you use the plain words **母** (haha, mother), **父** (chichi, father), **兄** (ani), **弟** (otōto), **姉** (ane), **妹** (imōto): *こちらは母です* (this is my mother), *母は高校の先生です* (my mother is a high-school teacher). When you talk about someone else's parents, or call your own parents, you use the respectful forms **お母さん** and **お父さん**: *お父さんはお元気ですか？* (how is your dad?).",
    "To say how many people are in your family, name the family as the topic and add the number with the people counter 人 and the word 家族: **うちは4人家族です** (ours is a four-person family; うち = our household). The corpus has the same pattern with わが家: *わが家は4人家族です*. Japanese counts people with an obligatory counter (WALS: numeral classifiers obligatory), so 4人 reads yo-nin.",
    "To say who you have, use **(person) に … がいます / いる**, the verb for living things taught at A1: *私には家族がいます* (I have a family), *13歳の息子がいます* (I have a 13-year-old son). The negative is いない / いません: *トムに兄弟はいない* (Tom has no siblings), *彼女には兄弟はいない*.",
    "Questions about the family: *三人兄弟なの？* (are you three siblings?) ends in の with rising tone; *ご家族はお元気ですか？* uses the polite prefix ご before 家族 because it is the listener's family. In both the question word or question particle stays at the end of the sentence, after the predicate (WALS: question particle; SOV order).",
    "Describing family members uses the A1 and A2 patterns you know: *息子は５歳です* (my son is five), *弟は私より背が高い* (my younger brother is taller than I), *家族一同元気です* (the whole family is well), *お父さんは台所ですか。* (is Father in the kitchen?)."
   ],
   "ex": [
    [
     "こちらは母です。",
     "kochira wa haha desu — This is my mother."
    ],
    [
     "うちは4人家族です。",
     "uchi wa yo-nin kazoku desu — There are four people in my family."
    ],
    [
     "母は高校の先生です。",
     "haha wa kōkō no sensei desu — My mother is a high school teacher."
    ],
    [
     "13歳の息子がいます。",
     "jūsan-sai no musuko ga imasu — I have a 13-year-old son."
    ],
    [
     "トムに兄弟はいない。",
     "Tomu ni kyōdai wa inai — Tom doesn't have any siblings."
    ],
    [
     "お父さんはお元気ですか？",
     "otōsan wa o-genki desu ka — How's your dad?"
    ]
   ],
   "drills": [
    [
     "Say in Japanese: This is my mother.",
     [
      "こちらは母です。"
     ]
    ],
    [
     "Say in Japanese: There are four people in my family.",
     [
      "うちは4人家族です。",
      "わが家は4人家族です。"
     ]
    ],
    [
     "Say in Japanese: I have a family.",
     [
      "私には家族がいます。"
     ]
    ],
    [
     "Say in Japanese: My son is five years old.",
     [
      "息子は５歳です。"
     ]
    ],
    [
     "Ask politely: How is your family?",
     [
      "ご家族はお元気ですか？",
      "ご家族はいかがですか。"
     ]
    ],
    [
     "Say in Japanese: Tom doesn't have any siblings.",
     [
      "トムに兄弟はいない。"
     ]
    ]
   ],
   "mistake": [
    "こちらはお母さんです。",
    "こちらは母です。",
    "When you introduce your own mother to someone else, use the plain 母; お母さん is for another person's mother or for speaking to your own mother."
   ]
  },
  "dialogue": {
   "title": "家族の話",
   "lines": [
    [
     "A",
     "ご家族はお元気ですか？",
     "go-kazoku wa o-genki desu ka — How is your family?"
    ],
    [
     "B",
     "家族一同元気です。",
     "kazoku ichidō genki desu — All my family is very well."
    ],
    [
     "A",
     "三人兄弟なの？",
     "san-nin kyōdai na no — Are you three siblings?"
    ],
    [
     "B",
     "うちは4人家族です。",
     "uchi wa yo-nin kazoku desu — There are four people in my family."
    ],
    [
     "A",
     "お母さんは何をなさってるんですか？",
     "okāsan wa nani o nasatte 'ru n desu ka — What does your mother do?"
    ],
    [
     "B",
     "母は高校の先生です。",
     "haha wa kōkō no sensei desu — My mother is a high school teacher."
    ],
    [
     "A",
     "弟さんは何歳ですか？",
     "otōto-san wa nan-sai desu ka — How old is your younger brother?"
    ],
    [
     "B",
     "弟は１３歳です。弟は私より背が高い。",
     "otōto wa jūsan-sai desu. otōto wa watashi yori se ga takai — My brother is thirteen. He is taller than I am."
    ]
   ],
   "qs": [
    {
     "q": "How many people are in B's family?",
     "a": [
      "Four",
      "4",
      "four people"
     ]
    },
    {
     "q": "What does B's mother do?",
     "a": [
      "She is a high school teacher",
      "high school teacher",
      "teacher"
     ]
    },
    {
     "q": "Who is taller, B or B's brother?",
     "a": [
      "The brother",
      "B's younger brother",
      "brother"
     ]
    }
   ]
  },
  "text": {
   "title": "私の家族",
   "kind": "Story",
   "paras": [
    [
     "うちは4人家族です。父と母と弟がいます。",
     "uchi wa yo-nin kazoku desu. chichi to haha to otōto ga imasu — There are four people in my family. I have a father, a mother and a younger brother."
    ],
    [
     "母は高校の先生です。父は今不在です。弟は私より背が高い。",
     "haha wa kōkō no sensei desu. chichi wa ima fuzai desu. otōto wa watashi yori se ga takai — My mother is a high school teacher. My father is away now. My younger brother is taller than I am."
    ],
    [
     "私の家族は全員、早起きだ。毎年、家族で旅行に行きます。",
     "watashi no kazoku wa zen'in, hayaoki da. maitoshi, kazoku de ryokō ni ikimasu — My family are all early risers. Every year we travel as a family."
    ]
   ],
   "qs": [
    {
     "q": "How many people are in the writer's family?",
     "a": [
      "Four",
      "4"
     ]
    },
    {
     "q": "Where is the father now?",
     "a": [
      "Away",
      "not at home",
      "absent"
     ]
    },
    {
     "q": "What does the family do every year?",
     "a": [
      "They travel together",
      "go on a trip",
      "travel"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "買い物: これいくらですか — prices and shopping",
  "goal": "Ask how much something costs, understand a price in dollars or yen, and ask for an item politely.",
  "can": [
   "Ask the price with これいくらですか and この時計いくらですか",
   "Give a price with ３ドルかかります and understand ドル and 円",
   "Ask for something with コーヒーをください and 大人２枚ください"
  ],
  "words": [
   [
    "いくら",
    "how much",
    "adv",
    "ikura"
   ],
   [
    "ドル",
    "dollar",
    "n",
    "doru"
   ],
   [
    "円",
    "yen",
    "n",
    "en"
   ],
   [
    "値段",
    "price",
    "n",
    "nedan"
   ],
   [
    "かかります",
    "it costs; it takes (time, money)",
    "v",
    "kakarimasu"
   ],
   [
    "売り物",
    "item for sale",
    "n",
    "urimono"
   ],
   [
    "買う",
    "to buy",
    "v",
    "kau"
   ],
   [
    "売る",
    "to sell",
    "v",
    "uru"
   ],
   [
    "時計",
    "watch, clock",
    "n",
    "tokei"
   ],
   [
    "入場料",
    "admission fee",
    "n",
    "nyūjōryō"
   ],
   [
    "コーヒー",
    "coffee",
    "n",
    "kōhī"
   ],
   [
    "枚",
    "counter for flat things (tickets, sheets)",
    "n",
    "mai"
   ],
   [
    "大人",
    "adult",
    "n",
    "otona"
   ]
  ],
  "grammar": {
   "title": "Asking prices: いくらですか and Xをください",
   "summary": "これいくらですか？ (kore ikura desu ka) — How much is this?",
   "body": [
    "**いくら** means 'how much'. Name the item first, then add **いくらですか**: *これいくらですか？* (how much is this?), *この時計いくらですか？* (how much is this watch?), *入場料はいくらですか？* (how much is the admission?). In casual speech the particle after the item is dropped (これいくら…); in careful speech は appears (入場料は…). The question word stays in the middle of the sentence, where the answer would go, and か closes the question (WALS: not initial interrogative phrase; question particle).",
    "A price is a number plus the currency: **３ドル** (three dollars), **５ドル**, **１０円** (ten yen). *３ドルかかります* means 'it costs three dollars' — **かかります** is the polite form of かかる, to cost or take. With the noun **値段** (price) you can say *その本の値段は５ドルでした* (the price of the book was five dollars), using the polite past でした from A1.",
    "To ask for something, say the **noun + を + ください** (please give me): *コーヒーをください*, *水をください*. Casual speech drops を: *コーヒーください*. With a counter the pattern is **noun + number + counter + ください**: *大人２枚ください* (two adult tickets, please) — **枚** counts flat things such as tickets and sheets, and the counter is obligatory (WALS: numeral classifiers obligatory).",
    "**買う** (to buy) and **売る** (to sell): *何を買いましたか。* (what did you buy? polite past), *何買ったの？* (same, casual), *その本どこで買ったの？* (where did you buy that book?). *もう売っちゃったよ* means 'I already sold it' (～ちゃった is casual for ～てしまった, taught later). *それは売り物ですか？* asks whether something is for sale.",
    "Reacting to a price uses the A2 adjectives: *それは安いですね。* (that's cheap, isn't it?), *この車はとても高い。* (this car is very expensive). *これ全部買いたい。* says 'I want to buy them all' with ～たい from A2."
   ],
   "ex": [
    [
     "これいくらですか？",
     "kore ikura desu ka — How much is this?"
    ],
    [
     "この時計いくらですか？",
     "kono tokei ikura desu ka — How much is this watch?"
    ],
    [
     "３ドルかかります。",
     "san-doru kakarimasu — It costs three dollars."
    ],
    [
     "コーヒーをください。",
     "kōhī o kudasai — Could I have a cup of coffee?"
    ],
    [
     "大人２枚ください。",
     "otona ni-mai kudasai — Two adults, please."
    ],
    [
     "それは売り物ですか？",
     "sore wa urimono desu ka — Is that for sale?"
    ]
   ],
   "drills": [
    [
     "Ask in Japanese: How much is this?",
     [
      "これいくらですか？"
     ]
    ],
    [
     "Ask in Japanese: How much is the admission?",
     [
      "入場料はいくらですか？"
     ]
    ],
    [
     "Say in Japanese: It costs three dollars.",
     [
      "３ドルかかります。"
     ]
    ],
    [
     "Say in Japanese: Please give me a coffee.",
     [
      "コーヒーをください。",
      "コーヒーください。"
     ]
    ],
    [
     "Say in Japanese: Two adults, please.",
     [
      "大人２枚ください。"
     ]
    ],
    [
     "Ask politely in Japanese: What did you buy?",
     [
      "何を買いましたか。"
     ]
    ]
   ],
   "mistake": [
    "いくらこれですか？",
    "これいくらですか？",
    "Japanese question words stay where the answer would be: the item comes first, then いくら, then ですか."
   ]
  },
  "dialogue": {
   "title": "店で",
   "lines": [
    [
     "A",
     "いらっしゃいませ。",
     "irasshaimase — Welcome."
    ],
    [
     "B",
     "すみません、これいくらですか？",
     "sumimasen, kore ikura desu ka — Excuse me, how much is this?"
    ],
    [
     "A",
     "３ドルです。",
     "san-doru desu — It's three dollars."
    ],
    [
     "B",
     "それは安いですね。",
     "sore wa yasui desu ne — That's cheap, isn't it?"
    ],
    [
     "A",
     "この時計は３００ドルです。",
     "kono tokei wa sanbyaku-doru desu — This watch is three hundred dollars."
    ],
    [
     "B",
     "高いですね。",
     "takai desu ne — That's expensive."
    ],
    [
     "A",
     "コーヒーはいかがですか？",
     "kōhī wa ikaga desu ka — Would you like some coffee?"
    ],
    [
     "B",
     "コーヒーをください。",
     "kōhī o kudasai — A coffee, please."
    ]
   ],
   "qs": [
    {
     "q": "How much is the first item?",
     "a": [
      "Three dollars",
      "$3",
      "3 dollars"
     ]
    },
    {
     "q": "How much is the watch?",
     "a": [
      "Three hundred dollars",
      "$300",
      "300 dollars"
     ]
    },
    {
     "q": "What does B order at the end?",
     "a": [
      "A coffee",
      "coffee"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences about a shopping trip: say what you bought and where, how much each thing cost, and whether it was cheap or expensive.",
   "sub": "Names at least two items, gives a price with ドル or 円, uses 買いました or 買った, and reacts to a price with 安い or 高い.",
   "use": [
    "値段",
    "ドル",
    "コーヒー"
   ],
   "model": [
    "昨日、店で時計を買いました。値段は３０ドルでした。安いですね。コーヒーも買いました。コーヒーは３ドルかかります。全部で３３ドルでした。この時計はとてもいいです。また店に行きたいです。",
    "Names two items, gives each price in dollars with 値段 and かかります, reacts with 安い, totals with 全部で, and ends with an opinion and a wish."
   ]
  }
 },
 {
  "level": "A2",
  "title": "旅行: ボストン行きの電車ですか — journeys and stays",
  "goal": "Ask about trains and buses, say when you leave and arrive, and ask for a seat or a room at a hotel.",
  "can": [
   "Ask これはボストン行きの電車ですか？ and 何番のバスに乗ればいいの？",
   "Say 私は５時ごろここに着いた and ask 明日は何時に着くの？",
   "Say 席を予約したいのですが and understand 何泊のご予定でしょうか"
  ],
  "words": [
   [
    "旅行",
    "trip, travel",
    "n",
    "ryokō"
   ],
   [
    "駅",
    "station",
    "n",
    "eki"
   ],
   [
    "行き",
    "bound for (after a place name)",
    "n",
    "yuki"
   ],
   [
    "バス",
    "bus",
    "n",
    "basu"
   ],
   [
    "列車",
    "train (railway)",
    "n",
    "ressha"
   ],
   [
    "飛行機",
    "aeroplane",
    "n",
    "hikōki"
   ],
   [
    "切符",
    "ticket",
    "n",
    "kippu"
   ],
   [
    "ホテル",
    "hotel",
    "n",
    "hoteru"
   ],
   [
    "予約",
    "reservation, booking",
    "n",
    "yoyaku"
   ],
   [
    "泊まる",
    "to stay overnight",
    "v",
    "tomaru"
   ],
   [
    "乗る",
    "to get on, to ride",
    "v",
    "noru"
   ],
   [
    "乗り換える",
    "to change (trains, buses)",
    "v",
    "norikaeru"
   ],
   [
    "着く",
    "to arrive",
    "v",
    "tsuku"
   ],
   [
    "出る",
    "to leave, to depart",
    "v",
    "deru"
   ]
  ],
  "grammar": {
   "title": "Journeys: ～行き, 何時に出る / 着く, ～ごろ",
   "summary": "これはボストン行きの電車ですか？ (kore wa Bosuton-yuki no densha desu ka) — Is this the train for Boston?",
   "body": [
    "**Place + 行き** (yuki) means 'bound for': *これはボストン行きの電車ですか？* (is this the train for Boston?), *彼は金沢行きの列車に乗った* (he got on a train bound for Kanazawa). 行き is joined to the following noun with の, in the usual possessor-noun order (WALS: Genitive-Noun). Getting on a vehicle is **(vehicle) に乗る**: 列車に乗った; *何番のバスに乗ればいいの？* (which number bus should I take?) is a set question worth learning whole.",
    "Leaving and arriving use **出る** (to leave) and **着く** (to arrive). *何時に出る？* (what time are we leaving?), *君、何時に出るの。*, *明日は何時に着くの？* (what time do you arrive tomorrow?). A clock time takes に (A1); an approximate time takes **ごろ** instead: *私は５時ごろここに着いた* (I arrived here about five o'clock).",
    "Distance and duration: **まで** marks the end point and **どれくらい** asks 'how much, how far': *ニューヨークまでどれくらいの距離があるの？* (how far is it to New York?). The answer gives a time or a distance: *駅までは歩いて1時間です* (it is an hour on foot to the station); *バスでは時間がかかるぞ* (the bus takes time).",
    "Booking: **予約** (reservation) combines with する: *席を予約したいのですが。* (I would like to reserve a seat — ～のですが leaves the request open and polite), *座席を予約しました* (I booked a seat). At the desk you will hear *ご予約はいただいていますか。* (do you have a reservation?) and *何泊のご予定でしょうか。* (how many nights?). To stay the night is **泊まる**: *彼は叔父のところに泊まっている* (he is staying at his uncle's).",
    "Changing trains is **乗り換える**: *池袋駅で乗り換えて下さい。* (please change at Ikebukuro Station; で marks the place of the action). Talking about the trip afterwards: *旅行は楽しかったですか。* (did you enjoy your trip?), *海外旅行は初めてですか？* (is this your first trip abroad?), *私は夏休みに旅行しました。*"
   ],
   "ex": [
    [
     "これはボストン行きの電車ですか？",
     "kore wa Bosuton-yuki no densha desu ka — Is this the train for Boston?"
    ],
    [
     "何番のバスに乗ればいいの？",
     "nan-ban no basu ni noreba ii no — What number bus do I take?"
    ],
    [
     "明日は何時に着くの？",
     "ashita wa nan-ji ni tsuku no — What time do you arrive tomorrow?"
    ],
    [
     "私は５時ごろここに着いた。",
     "watashi wa go-ji goro koko ni tsuita — I arrived here about five o'clock."
    ],
    [
     "席を予約したいのですが。",
     "seki o yoyaku shitai no desu ga — I'd like to reserve a seat."
    ],
    [
     "何泊のご予定でしょうか。",
     "nan-paku no go-yotei deshō ka — How many nights would you like the room for?"
    ]
   ],
   "drills": [
    [
     "Ask in Japanese: Is this the train for Boston?",
     [
      "これはボストン行きの電車ですか？"
     ]
    ],
    [
     "Ask in Japanese: What time do you arrive tomorrow?",
     [
      "明日は何時に着くの？"
     ]
    ],
    [
     "Say in Japanese: I arrived here about five o'clock.",
     [
      "私は５時ごろここに着いた。"
     ]
    ],
    [
     "Say in Japanese: I'd like to reserve a seat.",
     [
      "席を予約したいのですが。"
     ]
    ],
    [
     "Ask in Japanese: How far is it to New York?",
     [
      "ニューヨークまでどれくらいの距離があるの？"
     ]
    ],
    [
     "Ask in Japanese: Did you enjoy your trip?",
     [
      "旅行は楽しかったですか。"
     ]
    ]
   ],
   "mistake": [
    "ボストンの行き電車ですか？",
    "これはボストン行きの電車ですか？",
    "行き attaches straight to the destination (ボストン行き); の then links that whole unit to 電車."
   ]
  },
  "dialogue": {
   "title": "駅で",
   "lines": [
    [
     "A",
     "すみません、これは金沢行きの列車ですか？",
     "sumimasen, kore wa Kanazawa-yuki no ressha desu ka — Excuse me, is this the train for Kanazawa?"
    ],
    [
     "B",
     "いいえ、違います。池袋駅で乗り換えて下さい。",
     "iie, chigaimasu. Ikebukuro-eki de norikaete kudasai — No, it isn't. Please change at Ikebukuro Station."
    ],
    [
     "A",
     "金沢までどれくらいかかりますか？",
     "Kanazawa made dore kurai kakarimasu ka — How long does it take to Kanazawa?"
    ],
    [
     "B",
     "２時間ぐらいです。",
     "ni-jikan gurai desu — About two hours."
    ],
    [
     "A",
     "何時に着きますか？",
     "nan-ji ni tsukimasu ka — What time does it arrive?"
    ],
    [
     "B",
     "５時ごろ着きますよ。",
     "go-ji goro tsukimasu yo — It arrives around five."
    ],
    [
     "A",
     "ありがとうございます。切符はどこで買えますか？",
     "arigatō gozaimasu. kippu wa doko de kaemasu ka — Thank you. Where can I buy a ticket?"
    ],
    [
     "B",
     "あそこです。楽しいご旅行を。",
     "asoko desu. tanoshii go-ryokō o — Over there. Have a nice trip!"
    ]
   ],
   "qs": [
    {
     "q": "Where does A have to change trains?",
     "a": [
      "Ikebukuro Station",
      "Ikebukuro",
      "at Ikebukuro"
     ]
    },
    {
     "q": "How long does the journey take?",
     "a": [
      "About two hours",
      "two hours",
      "2 hours"
     ]
    },
    {
     "q": "What time does the train arrive?",
     "a": [
      "Around five",
      "about five o'clock",
      "5"
     ]
    }
   ]
  },
  "text": {
   "title": "初めての旅行",
   "kind": "Story",
   "paras": [
    [
     "私は夏休みに旅行しました。海外旅行は初めてでした。私は飛行機で旅行しました。",
     "watashi wa natsuyasumi ni ryokō shimashita. kaigai ryokō wa hajimete deshita. watashi wa hikōki de ryokō shimashita — I travelled during my summer vacation. It was my first trip abroad. I travelled by plane."
    ],
    [
     "飛行機は１０時に出ました。空港からホテルまでバスに乗りました。私は５時ごろホテルに着きました。",
     "hikōki wa jū-ji ni demashita. kūkō kara hoteru made basu ni norimashita. watashi wa go-ji goro hoteru ni tsukimashita — The plane left at ten. From the airport to the hotel I took a bus. I arrived at the hotel around five."
    ],
    [
     "ホテルは予約してありました。三泊泊まりました。旅行はとても楽しかったです。",
     "hoteru wa yoyaku shite arimashita. san-paku tomarimashita. ryokō wa totemo tanoshikatta desu — The hotel was booked. I stayed three nights. The trip was very enjoyable."
    ]
   ],
   "qs": [
    {
     "q": "How did the writer travel?",
     "a": [
      "By plane",
      "plane",
      "aeroplane"
     ]
    },
    {
     "q": "What time did the plane leave?",
     "a": [
      "At ten",
      "10 o'clock",
      "ten"
     ]
    },
    {
     "q": "How many nights did the writer stay?",
     "a": [
      "Three",
      "3",
      "three nights"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message (four to six sentences) to a friend about a trip you took: how you travelled, when you left and arrived, where you stayed, and whether you enjoyed it.",
   "sub": "Uses 行き or に乗る for the transport, gives times with ごろ or 何時に, mentions a ホテル or a 予約, and ends with an opinion of the trip.",
   "use": [
    "旅行",
    "ホテル",
    "予約"
   ],
   "model": [
    "先週、京都に旅行しました。朝８時の列車に乗りました。１１時ごろ京都に着きました。ホテルは駅の近くでした。予約してあったので、すぐに部屋に入れました。旅行はとても楽しかったです。",
    "Names the transport with に乗る, gives departure and arrival times with ごろ, mentions the hotel and the reservation, and closes with an opinion."
   ]
  }
 },
 {
  "level": "B1",
  "title": "経験: ～たことがある — experiences and results so far",
  "goal": "Say what you have and have never done, ask others about their experiences, and say whether something has already happened or not yet.",
  "can": [
   "Ask 以前、オーストラリアに行ったことある？ and say 一度も食べたことがありません",
   "Say トムはもう家に帰った and お昼はもう食べたよ",
   "Say まだ来ていません and 借りた本をまだ返していない"
  ],
  "words": [
   [
    "一度",
    "once, one time",
    "adv",
    "ichido"
   ],
   [
    "一度も",
    "not even once (with a negative)",
    "adv",
    "ichido mo"
   ],
   [
    "今まで",
    "until now, so far",
    "adv",
    "ima-made"
   ],
   [
    "以前",
    "before, previously",
    "adv",
    "izen"
   ],
   [
    "外国",
    "foreign country",
    "n",
    "kokugai"
   ],
   [
    "経験",
    "experience",
    "n",
    "keiken"
   ],
   [
    "訪れる",
    "to visit",
    "v",
    "otozureru"
   ],
   [
    "寿司",
    "sushi",
    "n",
    "sushi"
   ],
   [
    "海苔",
    "nori, dried seaweed",
    "n",
    "nori"
   ],
   [
    "洗濯機",
    "washing machine",
    "n",
    "sentakuki"
   ],
   [
    "借りる",
    "to borrow",
    "v",
    "kariru"
   ],
   [
    "返す",
    "to return, give back",
    "v",
    "kaesu"
   ],
   [
    "届く",
    "to arrive, be delivered",
    "v",
    "todoku"
   ],
   [
    "終わる",
    "to end, to finish",
    "v",
    "owaru"
   ],
   [
    "掃除",
    "cleaning",
    "n",
    "sōji"
   ],
   [
    "知らせ",
    "news, notice",
    "n",
    "shirase"
   ]
  ],
  "grammar": {
   "title": "Experience and results so far: ～たことがある, もう, まだ",
   "summary": "あなたは今までに外国へ行ったことがありますか。 (anata wa ima made ni gaikoku e itta koto ga arimasu ka) — Have you ever visited a foreign country?",
   "body": [
    "**Plain past + ことがある** means 'have (ever) done': *あなたは今までに外国へ行ったことがありますか。* (have you ever visited a foreign country?). Literally 'the fact (こと) of having gone exists (ある)' — こと turns the past clause into a noun, and ある says that such an occasion exists. Casual speech drops が: *以前、オーストラリアに行ったことある？*, *メキシコ料理って食べたことある？*",
    "The negative **～たことがない / ありません** says you have never done something, often with **一度も** (not even once) or **今まで**: *今までに一度もマンゴーを食べたことがありません。*, *トムは洗濯機を使ったことがないのよ。*, *海苔は食べたことないな。* Counting occasions: *オーストラリアには、２回以上行ったことあるよ。* (more than once), *そこへは何回行ったことがありますか。* (how many times?).",
    "**もう** with a past form means 'already': *お昼はもう食べたよ。* (I have already eaten lunch), *トムはもう家に帰った。* With ～ている it marks a state that has already begun: *トムはもう始めている。* (Tom has already begun). As a question: *あなたはもう自分の部屋を掃除し終わりましたか。* (have you finished cleaning your room yet?) — 掃除し終わる 'finish cleaning'.",
    "**まだ ～ていない** means 'not yet': *彼は図書館から借りた本をまだ返していない。* (he still has not returned the book he borrowed), *私が頼んだものがまだ届いていません。* (what I ordered has not arrived yet), *彼女はまだその知らせを耳にしていません。* Question and answer: *「子供達はもう来ていますか」「いいえ、まだ来ていません」*. Note that 'not yet' takes the ～ている form with ない, not the plain past.",
    "Reporting someone's experience quotes the whole clause: *トムが寿司を食べたことがないって言ってた。* (Tom said he has never eaten sushi) — って is the casual quoting particle. A past experience can also explain present ease: *以前そういう立場に置かれたことがあったので、どうしたら良いのかはっきりと分かった。*"
   ],
   "ex": [
    [
     "あなたは今までに外国へ行ったことがありますか。",
     "anata wa ima made ni gaikoku e itta koto ga arimasu ka — Have you ever visited a foreign country?"
    ],
    [
     "今までに一度もマンゴーを食べたことがありません。",
     "ima made ni ichido mo mangō o tabeta koto ga arimasen — I have never eaten a mango before."
    ],
    [
     "オーストラリアには、２回以上行ったことあるよ。",
     "Ōsutoraria ni wa, ni-kai ijō itta koto aru yo — I've been to Australia more than once."
    ],
    [
     "お昼はもう食べたよ。",
     "o-hiru wa mō tabeta yo — I have already eaten lunch."
    ],
    [
     "彼は図書館から借りた本をまだ返していない。",
     "kare wa toshokan kara karita hon o mada kaeshite inai — He still hasn't returned the book he borrowed from the library."
    ],
    [
     "私が頼んだものがまだ届いていません。",
     "watashi ga tanonda mono ga mada todoite imasen — I'm still waiting for my order."
    ]
   ],
   "drills": [
    [
     "Ask politely in Japanese: Have you ever visited Kyoto?",
     [
      "あなたは今までに京都を訪れたことがありますか。"
     ]
    ],
    [
     "Say casually in Japanese: I've never eaten seaweed.",
     [
      "海苔は食べたことないな。"
     ]
    ],
    [
     "Say in Japanese: Tom has never used a washing machine.",
     [
      "トムは洗濯機を使ったことがないのよ。"
     ]
    ],
    [
     "Say in Japanese: Tom has already gone home.",
     [
      "トムはもう家に帰った。"
     ]
    ],
    [
     "Say in Japanese: What I ordered hasn't arrived yet.",
     [
      "私が頼んだものがまだ届いていません。"
     ]
    ],
    [
     "Ask in Japanese: Have you finished cleaning your room yet?",
     [
      "あなたはもう自分の部屋を掃除し終わりましたか。"
     ]
    ]
   ],
   "mistake": [
    "まだ来なかった。",
    "まだ来ていません。",
    "'Not yet' describes a state that continues up to now, so Japanese uses ～ていない / ～ていません, not the simple past ～なかった."
   ]
  },
  "dialogue": {
   "title": "海外旅行の経験",
   "lines": [
    [
     "A",
     "以前、オーストラリアに行ったことある？",
     "izen, Ōsutoraria ni itta koto aru — Have you been to Australia before?"
    ],
    [
     "B",
     "オーストラリアには、２回以上行ったことあるよ。",
     "Ōsutoraria ni wa, ni-kai ijō itta koto aru yo — I've been to Australia more than once."
    ],
    [
     "A",
     "いいなあ。私は一度も外国へ行ったことがない。",
     "ii nā. watashi wa ichido mo gaikoku e itta koto ga nai — Lucky you. I've never been abroad."
    ],
    [
     "B",
     "今度一緒に行こうよ。",
     "kondo issho ni ikō yo — Let's go together next time."
    ],
    [
     "A",
     "トムは寿司を食べたことある？",
     "Tomu wa sushi o tabeta koto aru — Has Tom ever eaten sushi?"
    ],
    [
     "B",
     "トムが寿司を食べたことがないって言ってた。",
     "Tomu ga sushi o tabeta koto ga nai tte itte 'ta — Tom said he's never eaten sushi."
    ],
    [
     "A",
     "お昼はもう食べた？",
     "o-hiru wa mō tabeta — Have you had lunch yet?"
    ],
    [
     "B",
     "まだ食べてないよ。寿司を食べに行こう。",
     "mada tabete nai yo. sushi o tabe ni ikō — Not yet. Let's go and eat sushi."
    ]
   ],
   "qs": [
    {
     "q": "How many times has B been to Australia?",
     "a": [
      "More than once",
      "two or more times",
      "at least twice"
     ]
    },
    {
     "q": "Has A ever been abroad?",
     "a": [
      "No, never",
      "no"
     ]
    },
    {
     "q": "What do they decide to do at the end?",
     "a": [
      "Go and eat sushi",
      "eat sushi",
      "have lunch"
     ]
    }
   ]
  },
  "text": {
   "title": "初めての経験",
   "kind": "Story",
   "paras": [
    [
     "私は今まで一度も外国へ行ったことがなかった。先週、初めて飛行機に乗った。",
     "watashi wa ima made ichido mo gaikoku e itta koto ga nakatta. senshū, hajimete hikōki ni notta — Until now I had never been abroad. Last week I took a plane for the first time."
    ],
    [
     "駅に着いたら列車はもうすでに出てしまっていた。ホテルに着いたのは夜の１０時だった。",
     "eki ni tsuitara ressha wa mō sude ni dete shimatte ita. hoteru ni tsuita no wa yoru no jū-ji datta — When I got to the station the train had already left. It was ten at night when I reached the hotel."
    ],
    [
     "旅行はとても楽しかった。寿司を食べたことがなかったので、毎日食べた。来年もまた行くつもりだ。",
     "ryokō wa totemo tanoshikatta. sushi o tabeta koto ga nakatta node, mainichi tabeta. rainen mo mata iku tsumori da — The trip was great fun. I had never eaten sushi, so I ate it every day. I intend to go again next year."
    ]
   ],
   "qs": [
    {
     "q": "Had the writer been abroad before this trip?",
     "a": [
      "No, never",
      "no"
     ]
    },
    {
     "q": "Why did the writer reach the hotel so late?",
     "a": [
      "The train had already left",
      "missed the train",
      "the train had gone"
     ]
    },
    {
     "q": "What did the writer eat every day?",
     "a": [
      "Sushi"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your experiences in four to six sentences: two things you have done, one thing you have never done, and one thing you have not done yet but plan to do.",
   "sub": "Uses ～たことがある and ～たことがない, one of 一度も or 今まで, もう or まだ～ていない, and one plan with つもり.",
   "use": [
    "外国",
    "一度も",
    "経験"
   ],
   "model": [
    "外国へは二回行ったことがある。寿司を食べたことも、着物を着たこともある。でも、富士山には一度も登ったことがない。日本語の試験はまだ受けていない。来年受けるつもりだ。経験はいつも役に立つと思う。",
    "Gives two experiences with ～たことがある, one with 一度も～たことがない, one 'not yet' with まだ～ていない, and a plan with つもり."
   ]
  }
 },
 {
  "level": "B2",
  "title": "逆接: のに, ても, それでも — concession and contrast",
  "goal": "Link a fact to an unexpected outcome with のに, ～ても, それでも and にしても, and say 'no matter how much'.",
  "can": [
   "Join contrasting clauses with が / けれども and それでも",
   "Use のに and それなのに for 'even though'",
   "Use たとえ～ても, いくら～ても and にしても for 'even if' and 'no matter how'"
  ],
  "words": [
   [
    "それでも",
    "even so, nevertheless",
    "conj",
    "sore de mo"
   ],
   [
    "それなのに",
    "and yet, in spite of that",
    "conj",
    "sore na noni"
   ],
   [
    "にしても",
    "even granting that, even if",
    "particle",
    "ni shite mo"
   ],
   [
    "たとえ",
    "even if (with ～ても)",
    "adv",
    "tatoe"
   ],
   [
    "どんなに",
    "no matter how",
    "adv",
    "donna ni"
   ],
   [
    "約束",
    "promise",
    "n",
    "yakusoku"
   ],
   [
    "現れる",
    "to appear, turn up",
    "v",
    "arawareru"
   ],
   [
    "多忙",
    "very busy",
    "adj",
    "tabō"
   ],
   [
    "事実",
    "fact",
    "n",
    "jijitsu"
   ],
   [
    "信じる",
    "to believe",
    "v",
    "shinjiru"
   ],
   [
    "若い",
    "young",
    "adj",
    "wakai"
   ],
   [
    "養う",
    "to support (a family), to provide for",
    "v",
    "yashinau"
   ],
   [
    "報告書",
    "report",
    "n",
    "hōkokusho"
   ],
   [
    "満足",
    "satisfaction",
    "n",
    "manzoku"
   ],
   [
    "誤り",
    "error, mistake",
    "n",
    "ayamari"
   ],
   [
    "口論",
    "quarrel, argument",
    "n",
    "kōron"
   ]
  ],
  "grammar": {
   "title": "Concession: のに, ても, それでも, にしても",
   "summary": "彼は多忙だったが、それでも私たちを手伝いに来てくれた。 (kare wa tabō datta ga, soredemo watashitachi o tetsudai ni kite kureta) — He was busy, and yet he came to help us.",
   "body": [
    "The plainest contrast is **が** or **けれども** between two clauses ('but'); **それでも** ('even so') can open the second clause to stress that the outcome goes against the first: *彼は多忙だったが、それでも私たちを手伝いに来てくれた。*, *一生懸命やったのはわかるが、それでも君の報告書は満足できるものではない。*, *スミスさんは来る事を約束したけれどもまだ現れてはいない。*",
    "**のに** after a plain-form clause means 'although, even though' and carries surprise or complaint about the mismatch: *彼はあのように若いのに、養わなければならない大家族を抱えている。* (young as he is, he has a large family to support), *話すのを止めるようにお願いしたのに、あの人たち、ずっと話してたわ。* Between separate sentences the same job is done by **それなのに**: *彼は帰ってくると約束した。それなのに帰ってこなかった。*",
    "**～ても** (the て-form + も) means 'even if': *真相を知っていても今は知らないふりをしていた方がいいよ。* **たとえ** announces the 'even if' in advance: *たとえ何が起こっても、あなたは９時までにここに来なければならない。* With **いくら** or **どんなに** before the verb, ～ても means 'no matter how (much)': *いくらやってみても、２、３ヶ月で英語を習得することはできない。*, *友人を選ぶときはどんなに注意してもしすぎることはない。*",
    "**にしても** after a plain form means 'even granting that, even supposing': *あなたの作文には誤りが、もしあるにしてもほとんどない。* (there are few errors, if any), *優れた書物はどんなに注意深く読むにしても、１度読むだけでは十分ではない。*",
    "**やはり** ('after all, nonetheless') often closes a contrast opened with が: *あなたは信じないかもしれないが、それはやはり事実だ。* A softer everyday contrast: *口論もよくするけれども、たいていは皆とても仲良くやっている。* (they argue a lot, but mostly get along)."
   ],
   "ex": [
    [
     "彼は多忙だったが、それでも私たちを手伝いに来てくれた。",
     "kare wa tabō datta ga, soredemo watashitachi o tetsudai ni kite kureta — He was busy, and yet he came to help us."
    ],
    [
     "彼は帰ってくると約束した。それなのに帰ってこなかった。",
     "kare wa kaette kuru to yakusoku shita. sore na noni kaette konakatta — He promised to return, and yet he didn't."
    ],
    [
     "彼はあのように若いのに、養わなければならない大家族を抱えている。",
     "kare wa ano yō ni wakai noni, yashinawanakereba naranai daikazoku o kakaete iru — Young as he is, he has a large family to support."
    ],
    [
     "たとえ何が起こっても、あなたは９時までにここに来なければならない。",
     "tatoe nani ga okotte mo, anata wa ku-ji made ni koko ni konakereba naranai — No matter what happens, you must be here by nine."
    ],
    [
     "あなたの作文には誤りが、もしあるにしてもほとんどない。",
     "anata no sakubun ni wa ayamari ga, moshi aru ni shite mo hotondo nai — There are few, if any, errors in your composition."
    ],
    [
     "あなたは信じないかもしれないが、それはやはり事実だ。",
     "anata wa shinjinai kamoshirenai ga, sore wa yahari jijitsu da — You may not believe it, but it is nonetheless true."
    ]
   ],
   "drills": [
    [
     "Say in Japanese: He promised to return, and yet he didn't.",
     [
      "彼は帰ってくると約束した。それなのに帰ってこなかった。"
     ]
    ],
    [
     "Say in Japanese: You may not believe it, but it is nonetheless true.",
     [
      "あなたは信じないかもしれないが、それはやはり事実だ。"
     ]
    ],
    [
     "Say in Japanese: No matter what happens, you must be here by nine.",
     [
      "たとえ何が起こっても、あなたは９時までにここに来なければならない。"
     ]
    ],
    [
     "Say in Japanese: Mr Smith promised to come, but he hasn't turned up yet.",
     [
      "スミスさんは来る事を約束したけれどもまだ現れてはいない。"
     ]
    ],
    [
     "Say in Japanese: I know you worked hard on it, but still your report is not satisfactory.",
     [
      "一生懸命やったのはわかるが、それでも君の報告書は満足できるものではない。"
     ]
    ],
    [
     "Say in Japanese: They argue a lot, but for the most part they all get along very well.",
     [
      "口論もよくするけれども、たいていは皆とても仲良くやっている。"
     ]
    ]
   ],
   "mistake": [
    "たとえ何が起こったら",
    "たとえ何が起こっても",
    "たとえ pairs with the concessive ～ても ('even if'); the conditional ～たら does not express 'even if'."
   ]
  },
  "dialogue": {
   "title": "約束",
   "lines": [
    [
     "A",
     "トムまだ来てないの？",
     "Tomu mada kite nai no — Hasn't Tom arrived yet?"
    ],
    [
     "B",
     "うん。来ると約束したのに、まだ現れていない。",
     "un. kuru to yakusoku shita noni, mada arawarete inai — No. He promised to come, but he hasn't turned up."
    ],
    [
     "A",
     "彼は多忙だから、仕方がないよ。",
     "kare wa tabō da kara, shikata ga nai yo — He's very busy, so it can't be helped."
    ],
    [
     "B",
     "多忙でも、約束は約束だよ。",
     "tabō demo, yakusoku wa yakusoku da yo — Busy or not, a promise is a promise."
    ],
    [
     "A",
     "たとえ遅れても、きっと来るよ。",
     "tatoe okurete mo, kitto kuru yo — Even if he's late, he'll surely come."
    ],
    [
     "B",
     "あなたは信じないかもしれないが、彼はいつも遅れるんだ。",
     "anata wa shinjinai kamoshirenai ga, kare wa itsumo okureru n da — You may not believe it, but he is always late."
    ],
    [
     "A",
     "それでも、私は彼を信じるよ。",
     "soredemo, watashi wa kare o shinjiru yo — Even so, I believe in him."
    ],
    [
     "B",
     "口論もよくするけれども、たいていは皆とても仲良くやっている。",
     "kōron mo yoku suru keredomo, taitei wa mina totemo nakayoku yatte iru — We argue a lot, but for the most part we all get along very well."
    ]
   ],
   "qs": [
    {
     "q": "Why does A excuse Tom?",
     "a": [
      "He is very busy",
      "busy"
     ]
    },
    {
     "q": "What does B say Tom always does?",
     "a": [
      "He is always late",
      "comes late",
      "late"
     ]
    },
    {
     "q": "Does A stop believing in Tom?",
     "a": [
      "No, A still believes in him",
      "no"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "推量: かもしれない, はずだ, に違いない — deduction and speculation",
  "goal": "Express how sure you are of a guess, from かもしれない (might) through はずだ (should be) to に違いない (must be), and report hearsay with そうだ and らしい.",
  "can": [
   "Say 虫歯があるかもしれない and 本当かもしれないし、本当でないかもしれない",
   "Say 誰もいないはずだ and 空腹であるはずがない",
   "Say 蛇にかまれたに違いない and report hearsay with 渡米したそうだ"
  ],
  "words": [
   [
    "かもしれない",
    "might, may (possibility)",
    "phrase",
    "kamoshirenai"
   ],
   [
    "はず",
    "should be, is supposed to (expectation)",
    "n",
    "hazu"
   ],
   [
    "に違いない",
    "must be, there is no doubt that",
    "phrase",
    "ni chigainai"
   ],
   [
    "そうだ",
    "I hear that, they say (hearsay, after a plain form)",
    "phrase",
    "sōda"
   ],
   [
    "らしい",
    "it seems, apparently",
    "adj",
    "rashii"
   ],
   [
    "きっと",
    "surely, certainly",
    "adv",
    "kitto"
   ],
   [
    "もしかしたら",
    "perhaps, possibly",
    "adv",
    "moshi ka shitara"
   ],
   [
    "ひょっとすると",
    "possibly, by some chance",
    "adv",
    "hyotto suru to"
   ],
   [
    "虫歯",
    "cavity, tooth decay",
    "n",
    "mushiba"
   ],
   [
    "空腹",
    "hunger, empty stomach",
    "n",
    "kūfuku"
   ],
   [
    "誤解",
    "misunderstanding",
    "n",
    "gokai"
   ],
   [
    "判断",
    "judgement",
    "n",
    "handan"
   ],
   [
    "腫れ",
    "swelling",
    "n",
    "hare"
   ],
   [
    "原因",
    "cause",
    "n",
    "gen'in"
   ],
   [
    "高血圧",
    "high blood pressure",
    "n",
    "kōketsuatsu"
   ],
   [
    "効果",
    "effect, efficacy",
    "n",
    "kōka"
   ]
  ],
  "grammar": {
   "title": "Deduction: かもしれない, はずだ, に違いない, hearsay そうだ",
   "summary": "そのうわさは本当かもしれないし、本当でないかもしれない。 (sono uwasa wa hontō kamoshirenai shi, hontō de nai kamoshirenai) — The rumor may or may not be true.",
   "body": [
    "**かもしれない** after a plain form or a noun means 'might, may' — a possibility you cannot rule out: *アイス食べた時、歯がしみたんだ。虫歯があるかもしれないな。*, *塩分の高い食事をとると、高血圧の原因になるかもしれない。* The polite form is **かもしれません**: *私、幹事をやるのが初めてだから要領が悪いかもしれません。* A past guess uses the past form before it: *私の友人はアフリカでひどい目にあったかもしれない。* **もしかしたら** or **ひょっとすると** often announces it: *ひょっとするとジョンはブラックさんについて何か知っているかもしれない。*",
    "**はずだ** says something should be so, given what you know: *誰もいないはずだと言ったのに。* (you said nobody was supposed to be here). The negative **はずがない** means 'cannot be': *君が空腹であるはずがない。今、夕食を食べたばかりだもの。* — the second sentence supplies the grounds (もの = because, you see).",
    "**に違いない** is a strong conclusion, 'must be': *トムは、メアリーがそんなことをしたくないと思ったに違いない。* The evidence is often named with **から判断すると** ('judging from') and the adverb **きっと** reinforces it: *その腫れから判断すると、その人はきっと蛇にかまれたに違いありません。* The chain *このことから当然彼は潔白にちがいないということになる* shows に違いない used in reasoning.",
    "Hearsay: **plain form + そうだ** or **らしい** reports what you heard rather than what you infer: *聞いたところでは、彼は生物を勉強するために渡米したそうだ。*, *朝勉強した方が効率がいいらしい。* The source goes in **によれば**: *とあるサイトによれば、糖質制限ダイエットは効果があるそうだ。* Do not confuse this with appearance そう after a verb stem (面白そう), taught earlier.",
    "Weighing possibilities: *そのうわさは本当かもしれないし、本当でないかもしれない。* joins two guesses with し. Guessing a cause for what you see: *バス停で待っている人はいません。私達はバスに乗り遅れたのかもしれません。*; checking your own assumptions: *もしかしたら君を誤解していたのかもしれないとふと思う。*"
   ],
   "ex": [
    [
     "アイス食べた時、歯がしみたんだ。虫歯があるかもしれないな。",
     "aisu tabeta toki, ha ga shimita n da. mushiba ga aru kamoshirenai na — My tooth ached when I had ice cream, so I might have a cavity."
    ],
    [
     "君が空腹であるはずがない。今、夕食を食べたばかりだもの。",
     "kimi ga kūfuku de aru hazu ga nai. ima, yūshoku o tabeta bakari da mono — You can't be hungry. You've just had dinner."
    ],
    [
     "トムは、メアリーがそんなことをしたくないと思ったに違いない。",
     "Tomu wa, Mearī ga sonna koto o shitakunai to omotta ni chigainai — Tom must have thought Mary wouldn't want to do that."
    ],
    [
     "その腫れから判断すると、その人はきっと蛇にかまれたに違いありません。",
     "sono hare kara handan suru to, sono hito wa kitto hebi ni kamareta ni chigai arimasen — Judging by the swelling, the man must have been bitten by a snake."
    ],
    [
     "聞いたところでは、彼は生物を勉強するために渡米したそうだ。",
     "kiita tokoro de wa, kare wa seibutsu o benkyō suru tame ni tobei shita sō da — According to what I heard, he went over to America to study biology."
    ],
    [
     "そのうわさは本当かもしれないし、本当でないかもしれない。",
     "sono uwasa wa hontō kamoshirenai shi, hontō de nai kamoshirenai — The rumor may or may not be true."
    ]
   ],
   "drills": [
    [
     "Say in Japanese: The rumor may or may not be true.",
     [
      "そのうわさは本当かもしれないし、本当でないかもしれない。"
     ]
    ],
    [
     "Say in Japanese: You can't be hungry. You've just had dinner.",
     [
      "君が空腹であるはずがない。今、夕食を食べたばかりだもの。"
     ]
    ],
    [
     "Say in Japanese: John might possibly know something about Mr Black.",
     [
      "ひょっとするとジョンはブラックさんについて何か知っているかもしれない。"
     ]
    ],
    [
     "Say in Japanese: Tom must have thought Mary wouldn't want to do that.",
     [
      "トムは、メアリーがそんなことをしたくないと思ったに違いない。"
     ]
    ],
    [
     "Say in Japanese: According to one website, low-carb diets do work.",
     [
      "とあるサイトによれば、糖質制限ダイエットは効果があるそうだ。"
     ]
    ],
    [
     "Say in Japanese: No one is waiting at the bus stop. We may have missed the bus.",
     [
      "バス停で待っている人はいません。私達はバスに乗り遅れたのかもしれません。"
     ]
    ]
   ],
   "mistake": [
    "虫歯があるかもしれないに違いない。",
    "虫歯があるかもしれないな。",
    "かもしれない (might) and に違いない (must) state opposite degrees of certainty and cannot be stacked; choose the one that matches how sure you are."
   ]
  },
  "dialogue": {
   "title": "メアリーはどこ？",
   "lines": [
    [
     "A",
     "メアリーはまだ来てないの？",
     "Mearī wa mada kite nai no — Hasn't Mary come yet?"
    ],
    [
     "B",
     "メアリーが無断欠勤なんて、ありえないよ。きっとあの子の身に何かあったんだよ。",
     "Mearī ga mudan kekkin nante, arienai yo. kitto ano ko no mi ni nani ka atta n da yo — Mary taking a day off without permission is unthinkable. Something must have happened to her."
    ],
    [
     "A",
     "病気かもしれないね。",
     "byōki kamoshirenai ne — She might be ill."
    ],
    [
     "B",
     "昨日は元気だったから、病気のはずがない。",
     "kinō wa genki datta kara, byōki no hazu ga nai — She was fine yesterday, so she can't be ill."
    ],
    [
     "A",
     "もしかしたら、バスに乗り遅れたのかもしれない。",
     "moshikashitara, basu ni noriokureta no kamoshirenai — Perhaps she missed the bus."
    ],
    [
     "B",
     "聞いたところでは、今朝は事故で電車が遅れているらしい。",
     "kiita tokoro de wa, kesa wa jiko de densha ga okurete iru rashii — From what I heard, the trains are delayed this morning because of an accident."
    ],
    [
     "A",
     "それなら、遅れているに違いない。",
     "sore nara, okurete iru ni chigainai — In that case she must simply be late."
    ],
    [
     "B",
     "あ、電話だ。メアリーに違いない。",
     "a, denwa da. Mearī ni chigainai — Oh, the phone. That must be Mary."
    ]
   ],
   "qs": [
    {
     "q": "Why does B reject the idea that Mary is ill?",
     "a": [
      "She was fine yesterday",
      "she was well yesterday"
     ]
    },
    {
     "q": "What has B heard about the trains?",
     "a": [
      "They are delayed because of an accident",
      "delayed",
      "an accident"
     ]
    },
    {
     "q": "Who does B think is phoning?",
     "a": [
      "Mary"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "因果: だから, その結果, おかげで, せいで — cause and effect across sentences",
  "goal": "State a cause in one sentence and its result in the next, credit a good outcome with おかげで and blame a bad one with せいで.",
  "can": [
   "Link cause and result with だから, その結果 and それゆえに",
   "Credit a good result with Nのおかげで and blame a bad one with Nのせいで",
   "Deny a conclusion with というわけではない and name grounds with という理由で"
  ],
  "words": [
   [
    "おかげで",
    "thanks to (a good result)",
    "phrase",
    "okage de"
   ],
   [
    "せいで",
    "because of, through the fault of (a bad result)",
    "phrase",
    "sei de"
   ],
   [
    "その結果",
    "as a result",
    "conj",
    "sono kekka"
   ],
   [
    "それゆえに",
    "therefore, hence",
    "conj",
    "sore yue ni"
   ],
   [
    "というわけ",
    "that is to say, which means (～というわけではない: it is not that)",
    "phrase",
    "to iu wake"
   ],
   [
    "忠告",
    "advice, warning",
    "n",
    "chūkoku"
   ],
   [
    "無視",
    "ignoring, disregard",
    "n",
    "mushi"
   ],
   [
    "倒産",
    "bankruptcy",
    "n",
    "tōsan"
   ],
   [
    "会社",
    "company",
    "n",
    "kaisha"
   ],
   [
    "地下鉄",
    "subway, underground",
    "n",
    "chikatetsu"
   ],
   [
    "事故",
    "accident",
    "n",
    "jiko"
   ],
   [
    "不注意",
    "carelessness",
    "n",
    "fuchūi"
   ],
   [
    "運転",
    "driving",
    "n",
    "unten"
   ],
   [
    "心配",
    "worry, anxiety",
    "n",
    "shinpai"
   ],
   [
    "利益",
    "profit",
    "n",
    "rieki"
   ],
   [
    "協力",
    "cooperation",
    "n",
    "kyōryoku"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: だから, その結果, おかげで, せいで",
   "summary": "彼らは彼の忠告を無視した。その結果彼らの会社は倒産した。 (karera wa kare no chūkoku o mushi shita. sono kekka karera no kaisha wa tōsan shita) — They neglected his advice; as a result their company went bankrupt.",
   "body": [
    "Inside one sentence a reason is given with から or ので (taught at A2 and B1). **だから** can also follow a noun or adjective with だ: *太りすぎだから、あなたはダイエットをしなければいけません。* (because you are too fat, you must diet), *あいつは約束は守る男だから、協力するって言ったのなら、やってくれるよ。*",
    "Across two sentences the result is introduced by **その結果** ('as a result') or the formal **それゆえに** ('therefore'): *彼らは彼の忠告を無視した。その結果彼らの会社は倒産した。*, *それゆえに一年の残りの期間は閉鎖される事になるだろう。* The first sentence states the cause in full; the connector opens the consequence.",
    "**N のおかげで** credits a welcome result to N: *新しい地下鉄のおかげで２０分で学校へ行くことができる。*, *母親の援助のおかげで、私はマウンテンバイクを買うことができた。*, *抜本的な合理化のおかげで、わが社の利益は３倍に増えた。*, *コンピューターのおかげで多くの時間と手間が省ける。*",
    "**N のせいで** blames an unwelcome result on N: *ケンの不注意な運転のせいで彼の母親は大変心配になった。*, *コロナのせいで、突然熱を出したら恐れられるようになった。* To reject one cause and give the real one: *彼が戻ってきたのはホームシックのせいではなくて、財布が軽くなったからだ。* (…のは…からだ frames the reason).",
    "**というわけではない** denies a conclusion someone might draw: *自分にとっては、お金が人生で１番大切というわけではない。*, *彼は私が忠告するからといってそれだけよく勉強するというわけでもない。* Grounds are named with **という理由で**: *彼は健康が衰えつつあるという理由で辞職したがっている。*"
   ],
   "ex": [
    [
     "彼らは彼の忠告を無視した。その結果彼らの会社は倒産した。",
     "karera wa kare no chūkoku o mushi shita. sono kekka karera no kaisha wa tōsan shita — They neglected his advice, with the result that their company went bankrupt."
    ],
    [
     "新しい地下鉄のおかげで２０分で学校へ行くことができる。",
     "atarashii chikatetsu no okage de nijuppun de gakkō e iku koto ga dekiru — The new subway enables me to get to school in 20 minutes."
    ],
    [
     "ケンの不注意な運転のせいで彼の母親は大変心配になった。",
     "Ken no fuchūi na unten no sei de kare no hahaoya wa taihen shinpai ni natta — Ken's careless driving has caused his mother great anxiety."
    ],
    [
     "太りすぎだから、あなたはダイエットをしなければいけません。",
     "futorisugi da kara, anata wa daietto o shinakereba ikemasen — You must go on a diet because you are too fat."
    ],
    [
     "彼が戻ってきたのはホームシックのせいではなくて、財布が軽くなったからだ。",
     "kare ga modotte kita no wa hōmushikku no sei de wa nakute, saifu ga karuku natta kara da — He came back not because he was homesick, but because he was running short of money."
    ],
    [
     "それゆえに一年の残りの期間は閉鎖される事になるだろう。",
     "sore yue ni ichinen no nokori no kikan wa heisa sareru koto ni naru darō — Therefore it will be closed for the rest of the year."
    ]
   ],
   "drills": [
    [
     "Say in Japanese: They neglected his advice; as a result their company went bankrupt.",
     [
      "彼らは彼の忠告を無視した。その結果彼らの会社は倒産した。"
     ]
    ],
    [
     "Say in Japanese: Thanks to the new subway I can get to school in 20 minutes.",
     [
      "新しい地下鉄のおかげで２０分で学校へ行くことができる。"
     ]
    ],
    [
     "Say in Japanese: Ken's careless driving caused his mother great anxiety.",
     [
      "ケンの不注意な運転のせいで彼の母親は大変心配になった。"
     ]
    ],
    [
     "Say in Japanese: Thanks to my mother's help, I was able to buy a mountain bike.",
     [
      "母親の援助のおかげで、私はマウンテンバイクを買うことができた。"
     ]
    ],
    [
     "Say in Japanese: Thanks to computers, a lot of time and trouble is saved.",
     [
      "コンピューターのおかげで多くの時間と手間が省ける。"
     ]
    ],
    [
     "Say in Japanese: For me, money isn't the most important thing in life.",
     [
      "自分にとっては、お金が人生で１番大切というわけではない。"
     ]
    ]
   ],
   "mistake": [
    "新しい地下鉄のせいで２０分で学校へ行くことができる。",
    "新しい地下鉄のおかげで２０分で学校へ行くことができる。",
    "せいで blames a cause for a bad result; a welcome result such as a shorter journey takes おかげで."
   ]
  },
  "dialogue": {
   "title": "遅刻の理由",
   "lines": [
    [
     "A",
     "どうして遅れたの？",
     "dōshite okureta no — Why were you late?"
    ],
    [
     "B",
     "事故のせいで、電車が止まったんだ。",
     "jiko no sei de, densha ga tomatta n da — Because of an accident, the trains stopped."
    ],
    [
     "A",
     "大変だったね。",
     "taihen datta ne — That must have been hard."
    ],
    [
     "B",
     "新しい地下鉄のおかげで２０分で学校へ行くことができる。",
     "atarashii chikatetsu no okage de nijuppun de gakkō e iku koto ga dekiru — Thanks to the new subway, I can get to school in twenty minutes."
    ],
    [
     "A",
     "だから、そんなに遅れなかったんだね。",
     "dakara, sonna ni okurenakatta n da ne — So that's why you weren't so late."
    ],
    [
     "B",
     "うん。トムも事故のせいで遅れたらしい。",
     "un. Tomu mo jiko no sei de okureta rashii — Right. Apparently Tom was late because of the accident too."
    ],
    [
     "A",
     "その結果、二人とも遅刻か。",
     "sono kekka, futari tomo chikoku ka — So as a result you were both late."
    ],
    [
     "B",
     "心配しないで。先生は怒っていなかったよ。",
     "shinpai shinai de. sensei wa okotte inakatta yo — Don't worry. The teacher wasn't angry."
    ]
   ],
   "qs": [
    {
     "q": "Why did the trains stop?",
     "a": [
      "Because of an accident",
      "an accident"
     ]
    },
    {
     "q": "Thanks to what did B still get to school quickly?",
     "a": [
      "The new subway",
      "subway"
     ]
    },
    {
     "q": "Was the teacher angry?",
     "a": [
      "No",
      "no, the teacher was not angry"
     ]
    }
   ]
  },
  "text": {
   "title": "会社の倒産",
   "kind": "Article",
   "paras": [
    [
     "その会社は小さかったが、利益は年々増えていた。しかし、社長は同僚の忠告を無視した。",
     "sono kaisha wa chiisakatta ga, rieki wa nennen fuete ita. shikashi, shachō wa dōryō no chūkoku o mushi shita — The company was small, but its profits grew year by year. However, the president ignored his colleagues' advice."
    ],
    [
     "彼らは彼の忠告を無視した。その結果彼らの会社は倒産した。",
     "karera wa kare no chūkoku o mushi shita. sono kekka karera no kaisha wa tōsan shita — They neglected his advice, with the result that their company went bankrupt."
    ],
    [
     "不注意な判断のせいで、多くの人が仕事を失った。しかし、同僚たちの協力のおかげで、彼らは新しい仕事を見つけることができた。",
     "fuchūi na handan no sei de, ōku no hito ga shigoto o ushinatta. shikashi, dōryō-tachi no kyōryoku no okage de, karera wa atarashii shigoto o mitsukeru koto ga dekita — Because of a careless decision, many people lost their jobs. But thanks to the cooperation of their colleagues, they were able to find new work."
    ]
   ],
   "qs": [
    {
     "q": "What happened to the company?",
     "a": [
      "It went bankrupt",
      "bankruptcy",
      "it failed"
     ]
    },
    {
     "q": "What is blamed for people losing their jobs?",
     "a": [
      "A careless decision",
      "careless judgement",
      "the president's decision"
     ]
    },
    {
     "q": "Thanks to what did people find new work?",
     "a": [
      "The cooperation of colleagues",
      "their colleagues' cooperation",
      "colleagues"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "依頼の伝達: ～ように言う / 頼む / 求める — reported requests and advice",
  "goal": "Report who asked, told or advised whom to do what, including instructions not to do something and requests you received.",
  "can": [
   "Report instructions with ～ように言った and requests with ～ように頼んだ / ～よう求めた",
   "Report a negative instruction with ～ないように",
   "Report what you were asked with ～ように言われた / 頼まれた and persuasion with ～よう説得した"
  ],
  "words": [
   [
    "頼む",
    "to ask (a favour), to request",
    "v",
    "tanomu"
   ],
   [
    "求める",
    "to request, to demand",
    "v",
    "motomeru"
   ],
   [
    "説得",
    "persuasion",
    "n",
    "settoku"
   ],
   [
    "注意",
    "warning, caution, attention",
    "n",
    "chūi"
   ],
   [
    "許可証",
    "permit",
    "n",
    "kyokashō"
   ],
   [
    "提示",
    "presenting, showing (a document)",
    "n",
    "teiji"
   ],
   [
    "裁判官",
    "judge",
    "n",
    "saibankan"
   ],
   [
    "弁護人",
    "defence counsel",
    "n",
    "bengonin"
   ],
   [
    "被告人",
    "defendant, the accused",
    "n",
    "hikokunin"
   ],
   [
    "考慮",
    "consideration",
    "n",
    "kōryo"
   ],
   [
    "家主",
    "landlord",
    "n",
    "yanushi"
   ],
   [
    "家賃",
    "rent",
    "n",
    "yachin"
   ],
   [
    "残業",
    "overtime work",
    "n",
    "zangyō"
   ],
   [
    "上役",
    "superior, boss",
    "n",
    "uwayaku"
   ],
   [
    "喫煙",
    "smoking",
    "n",
    "kitsuen"
   ],
   [
    "練習",
    "practice",
    "n",
    "renshū"
   ]
  ],
  "grammar": {
   "title": "Reported requests: ～ように言う, 頼む, 求める, 説得する",
   "summary": "先生は私に、できるだけたくさん本を読むように言った。 (sensei wa watashi ni, dekiru dake takusan hon o yomu yō ni itta) — My teacher told me to read as much as I could.",
   "body": [
    "A request or instruction is reported as **plain verb + ように + 言う / 頼む / 求める**. The person addressed takes に; the content ends in ように: *先生は私に、できるだけたくさん本を読むように言った。*, *私は彼にドアを開けるように頼んだが、彼はどうしても開けなかった。*, *弁護人は裁判官に被告人たちの年齢を考慮するように求めた。* 言う reports an instruction, 頼む a favour asked, 求める a formal demand.",
    "A negative instruction uses **～ないように**: *彼は私に、彼女の言うことを信じないようにと忠告した。*, *彼は私にパスポートを忘れないように注意してくれた。* (注意する here = remind, warn), *私はまったく外出しなかった、というのは君がそうしないように言ったから。*",
    "When the request is for a favour to the speaker's side, **～てくれる** stays inside the reported clause: *智子は友人に彼女のパーティーに来てくれるよう頼んだ。*, *彼は彼女に結婚してくれるよう頼んで彼女も受け入れた。* The shorter **よう** (without に) is common in writing.",
    "What you were asked is reported in the passive: *上役に残業するように言われたら、そうするしか仕方がない。* (if your boss tells you to work overtime…), *私たちが会議で使用した書類をすべてかたづけるように頼まれた。*, *このセンターに入るには許可証を提示するよう求められている。*",
    "Persuasion is **～ように説得する**, success or failure stated after: *私たちは彼に喫煙をやめるよう説得したが無駄だった。* A reason for the instruction goes before it with ので: *家主は彼が家賃を払っていなかったので出ていくように言った。* A suggestion to ask someone: *彼女に手伝いに来てくれるように頼んでみてはどうですか。*"
   ],
   "ex": [
    [
     "先生は私に、できるだけたくさん本を読むように言った。",
     "sensei wa watashi ni, dekiru dake takusan hon o yomu yō ni itta — My teacher told me to read as much as I could."
    ],
    [
     "私は彼にドアを開けるように頼んだが、彼はどうしても開けなかった。",
     "watashi wa kare ni doa o akeru yō ni tanonda ga, kare wa dōshitemo akenakatta — I asked him to open the door, but he would not do so."
    ],
    [
     "弁護人は裁判官に被告人たちの年齢を考慮するように求めた。",
     "bengonin wa saibankan ni hikokunin-tachi no nenrei o kōryo suru yō ni motometa — The lawyer asked the judge to make allowance for the age of the accused."
    ],
    [
     "彼は私にパスポートを忘れないように注意してくれた。",
     "kare wa watashi ni pasupōto o wasurenai yō ni chūi shite kureta — He reminded me not to forget my passport."
    ],
    [
     "上役に残業するように言われたら、そうするしか仕方がない。",
     "uwayaku ni zangyō suru yō ni iwaretara, sō suru shika shikata ga nai — If the boss says you've got to work overtime, then there's no choice but to do so."
    ],
    [
     "私たちは彼に喫煙をやめるよう説得したが無駄だった。",
     "watashitachi wa kare ni kitsuen o yameru yō settoku shita ga muda datta — We tried in vain to talk him out of smoking."
    ]
   ],
   "drills": [
    [
     "Say in Japanese: My teacher told me to read as much as I could.",
     [
      "先生は私に、できるだけたくさん本を読むように言った。"
     ]
    ],
    [
     "Say in Japanese: Tomoko asked her friends to come to her party.",
     [
      "智子は友人に彼女のパーティーに来てくれるよう頼んだ。"
     ]
    ],
    [
     "Say in Japanese: He reminded me not to forget my passport.",
     [
      "彼は私にパスポートを忘れないように注意してくれた。"
     ]
    ],
    [
     "Say in Japanese: The landlord told him to leave because he hadn't paid his rent.",
     [
      "家主は彼が家賃を払っていなかったので出ていくように言った。"
     ]
    ],
    [
     "Say in Japanese: We tried in vain to talk him out of smoking.",
     [
      "私たちは彼に喫煙をやめるよう説得したが無駄だった。"
     ]
    ],
    [
     "Say in Japanese: The teacher asked the students to practice the dialogue in pairs.",
     [
      "先生は生徒に、２人一組になって対話の練習をするように言った。"
     ]
    ]
   ],
   "mistake": [
    "先生は私に本を読んでように言った。",
    "先生は私に本を読むように言った。",
    "ように follows the plain dictionary form of the verb (読む), never the て-form."
   ]
  },
  "dialogue": {
   "title": "先生の指示",
   "lines": [
    [
     "A",
     "先生は何て言ってた？",
     "sensei wa nan te itte 'ta — What did the teacher say?"
    ],
    [
     "B",
     "先生は私に、できるだけたくさん本を読むように言った。",
     "sensei wa watashi ni, dekiru dake takusan hon o yomu yō ni itta — The teacher told me to read as much as I could."
    ],
    [
     "A",
     "それだけ？",
     "sore dake — That's all?"
    ],
    [
     "B",
     "それから、２人一組になって対話の練習をするように言われた。",
     "sore kara, futari hitokumi ni natte taiwa no renshū o suru yō ni iwareta — And we were told to practise the dialogue in pairs."
    ],
    [
     "A",
     "トムに手伝ってくれるように頼んでみようか。",
     "Tomu ni tetsudatte kureru yō ni tanonde miyō ka — Shall we ask Tom to help us?"
    ],
    [
     "B",
     "トムは昨日、上役に残業するように言われたんだよ。",
     "Tomu wa kinō, uwayaku ni zangyō suru yō ni iwareta n da yo — Tom was told by his boss yesterday to work overtime."
    ],
    [
     "A",
     "じゃあ、メアリーに頼もう。",
     "jā, Mearī ni tanomō — Then let's ask Mary."
    ],
    [
     "B",
     "彼女に手伝いに来てくれるように頼んでみてはどうですか。",
     "kanojo ni tetsudai ni kite kureru yō ni tanonde mite wa dō desu ka — What do you say to asking her to come and help us?"
    ]
   ],
   "qs": [
    {
     "q": "What did the teacher tell B to do?",
     "a": [
      "Read as many books as possible",
      "read a lot",
      "read as much as possible"
     ]
    },
    {
     "q": "Why can't Tom help?",
     "a": [
      "His boss told him to work overtime",
      "overtime",
      "he has to work overtime"
     ]
    },
    {
     "q": "Who do they decide to ask instead?",
     "a": [
      "Mary"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report (four to six sentences) of a meeting at work or school: who asked or told whom to do what, one instruction not to do something, and what you yourself were asked to do.",
   "sub": "Uses ～ように言った / 頼んだ / 求めた at least twice, one ～ないように, and the passive ～ように言われた or 頼まれた.",
   "use": [
    "残業",
    "注意",
    "練習"
   ],
   "model": [
    "昨日の会議で、上役は私たちに今週中に報告書を書くように言った。残業はしないように、とも注意した。私は同僚に手伝ってくれるように頼んだ。彼女は、資料を早く送るように求めた。練習のために、私は新しい対話を書くように言われた。みんな協力すると言った。",
    "Reports two instructions with ように言った and 求めた, a negative one with ないように, a favour asked with ～てくれるように頼んだ, and a passive ように言われた."
   ]
  }
 },
 {
  "level": "C1",
  "title": "データと傾向: 増加, 減少, 年々, 割合 — describing data and trends",
  "goal": "Describe figures and trends precisely: what is rising or falling, how fast, what share it accounts for, and what follows from it.",
  "can": [
   "Report change with 増加 / 減少, 増える / 減る and 上昇 / 下落",
   "Give shares with パーセント, 割合 and 占める",
   "Mark pace and tendency with 徐々に, 急速に, 年々, につれて and 傾向がある"
  ],
  "words": [
   [
    "増加",
    "increase (noun)",
    "n",
    "zōka"
   ],
   [
    "減少",
    "decrease (noun)",
    "n",
    "genshō"
   ],
   [
    "増える",
    "to increase, to grow",
    "v",
    "fueru"
   ],
   [
    "減る",
    "to decrease, to fall",
    "v",
    "heru"
   ],
   [
    "上昇",
    "rise (of a rate, price, level)",
    "n",
    "jōshō"
   ],
   [
    "下落",
    "fall, decline (of prices, wages)",
    "n",
    "geraku"
   ],
   [
    "割合",
    "proportion, ratio",
    "n",
    "wariai"
   ],
   [
    "パーセント",
    "percent",
    "n",
    "pāsento"
   ],
   [
    "傾向",
    "tendency, trend",
    "n",
    "keikō"
   ],
   [
    "徐々に",
    "gradually",
    "adv",
    "jojo ni"
   ],
   [
    "年々",
    "year by year",
    "adv",
    "nennen"
   ],
   [
    "急速に",
    "rapidly",
    "adv",
    "kyūsoku ni"
   ],
   [
    "平均",
    "average",
    "n",
    "heikin"
   ],
   [
    "失業率",
    "unemployment rate",
    "n",
    "shitsugyōritsu"
   ],
   [
    "占める",
    "to account for, to occupy (a share)",
    "v",
    "shimeru"
   ],
   [
    "達する",
    "to reach (a level, a conclusion)",
    "v",
    "tassuru"
   ]
  ],
  "grammar": {
   "title": "Describing data and trends: 増加 / 減少, 割合, につれて",
   "summary": "タバコを吸う人の数は、増えている。 (tabako o suu hito no kazu wa, fuete iru) — The number of people who smoke is increasing.",
   "body": [
    "Change is named with the nouns **増加** (increase) and **減少** (decrease), which take する or stand as subjects: *海外との取引は増加しており、東洋コンピューターの名前は世界に広まりつつあります。* (～ており is the formal continuative; つつある = 'in the process of'), *産婦人科医が減っているのは出生数の減少で医療ニーズが低減したのを反映している。*",
    "The everyday verbs are **増える / 減る**: *タバコを吸う人の数は、増えている。だから、ガンは間もなく、一番多い死因となるだろう。* — the trend is stated with ～ている and its consequence follows with だから. A trend and its result in one sentence: *結婚している人々の間では、離婚や離別が増え、その結果、片親の家庭がますます多くなっている。*",
    "Rates and prices rise and fall with **上昇 / 下落**: *失業率が上昇の一途をたどる昨今の景気動向を勘案して、政府は追加の経済対策を打ち出した。* (上昇の一途をたどる = keep on rising), *不況とは経済活動の低下、失業の広がり、物価や賃金などの下落が目立つ時期のことである。* (とは…のことである defines a term).",
    "Shares are given with **パーセント / ％**, **割合** and **占める** (to account for): *雨林は地表のわずか２％をしめるに過ぎないが、世界の野生の動植物、及び昆虫の半分以上の種類がそこで生息している。* (わずか…に過ぎない = a mere…), *過去６年間でＣＦＩＴは墜落事故の３分の１を若干越えるくらいの割合を占めているが、死亡件数の５３％の原因となっている。*, *商務省の報告によれば、先月の小売り販売は０．７％増加しましたが、これはもっぱら好調な自動車販売によるものです。* An average is **平均**: *我が街の路面電車は、１日平均15万人以上が利用しているそうです。*",
    "Pace and direction: **徐々に** (gradually), **急速に** (rapidly), **年々** (year by year), **ますます** (more and more). **につれて** means 'as … (changes), in step with': *だが、徐々に生活水準が高まるようになるにつれて、ますます大勢の人が我が家に浴室を持つようになった。*; *オゾン層は年々破壊が進んでいる。* A general tendency is **傾向がある**: *日本人が安全な人生のコースを選ぶ傾向がある*; a conclusion is reached with **結論に達する**: *私たちはアンドリューの計画が一番だという結論に達した。*"
   ],
   "ex": [
    [
     "タバコを吸う人の数は、増えている。だから、ガンは間もなく、一番多い死因となるだろう。",
     "tabako o suu hito no kazu wa, fuete iru. dakara, gan wa mamonaku, ichiban ōi shiin to naru darō — The number of people who smoke is increasing, so cancer will soon be the most common cause of death."
    ],
    [
     "海外との取引は増加しており、東洋コンピューターの名前は世界に広まりつつあります。",
     "kaigai to no torihiki wa zōka shite ori, Tōyō Konpyūtā no namae wa sekai ni hiromari tsutsu arimasu — Our international sales continue to grow, bringing the name of Toyo Computer into businesses world-wide."
    ],
    [
     "失業率が上昇の一途をたどる昨今の景気動向を勘案して、政府は追加の経済対策を打ち出した。",
     "shitsugyōritsu ga jōshō no itto o tadoru sakkon no keiki dōkō o kan'an shite, seifu wa tsuika no keizai taisaku o uchidashita — Taking into account the continued steady rise of unemployment in the current economic climate, the government issued some new economic measures."
    ],
    [
     "雨林は地表のわずか２％をしめるに過ぎないが、世界の野生の動植物、及び昆虫の半分以上の種類がそこで生息している。",
     "urin wa chihyō no wazuka ni-pāsento o shimeru ni suginai ga, sekai no yasei no dōshokubutsu, oyobi konchū no hanbun ijō no shurui ga soko de seisoku shite iru — Although rainforests make up only two percent of the earth's surface, over half the world's wild plant, animal and insect species live there."
    ],
    [
     "だが、徐々に生活水準が高まるようになるにつれて、ますます大勢の人が我が家に浴室を持つようになった。",
     "da ga, jojo ni seikatsu suijun ga takamaru yō ni naru ni tsurete, masumasu ōzei no hito ga wagaya ni yokushitsu o motsu yō ni natta — However, as living standards gradually came to rise, more and more people began to have their own bathrooms at home."
    ],
    [
     "オゾン層は年々破壊が進んでいる。",
     "ozon-sō wa nennen hakai ga susunde iru — The ozone layer continues to be further destroyed every year."
    ]
   ],
   "drills": [
    [
     "Say in Japanese: The ozone layer continues to be further destroyed every year.",
     [
      "オゾン層は年々破壊が進んでいる。"
     ]
    ],
    [
     "Say in Japanese: The number of people who smoke is increasing, so cancer will soon be the most common cause of death.",
     [
      "タバコを吸う人の数は、増えている。だから、ガンは間もなく、一番多い死因となるだろう。"
     ]
    ],
    [
     "Say in Japanese: Our international sales continue to grow, bringing the name of Toyo Computer into businesses worldwide.",
     [
      "海外との取引は増加しており、東洋コンピューターの名前は世界に広まりつつあります。"
     ]
    ],
    [
     "Say in Japanese: According to the Commerce Department, retail sales rose 0.7% last month, mainly thanks to strong car sales.",
     [
      "商務省の報告によれば、先月の小売り販売は０．７％増加しましたが、これはもっぱら好調な自動車販売によるものです。"
     ]
    ],
    [
     "Say in Japanese: Among married couples, divorce and separation have increased, with the result that there are many more one-parent families.",
     [
      "結婚している人々の間では、離婚や離別が増え、その結果、片親の家庭がますます多くなっている。"
     ]
    ],
    [
     "Say in Japanese: The storm has gradually abated.",
     [
      "嵐がしだいにおさまってきた。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "報告書の数字",
   "lines": [
    [
     "A",
     "この報告書を見た？喫煙者の数が増えているらしい。",
     "kono hōkokusho o mita? kitsuensha no kazu ga fuete iru rashii — Have you seen this report? Apparently the number of smokers is increasing."
    ],
    [
     "B",
     "タバコを吸う人の数は、増えている。だから、ガンは間もなく、一番多い死因となるだろう。",
     "tabako o suu hito no kazu wa, fuete iru. dakara, gan wa mamonaku, ichiban ōi shiin to naru darō — The number of people who smoke is increasing, so cancer will soon be the most common cause of death."
    ],
    [
     "A",
     "一方、出生数は年々減少している。",
     "ippō, shusseisū wa nennen genshō shite iru — Meanwhile, the number of births is falling year by year."
    ],
    [
     "B",
     "その結果、片親の家庭も増えているそうだ。",
     "sono kekka, kataoya no katei mo fuete iru sō da — As a result, one-parent families are increasing too, they say."
    ],
    [
     "A",
     "失業率はどう？",
     "shitsugyōritsu wa dō — What about the unemployment rate?"
    ],
    [
     "B",
     "先月は０．７％上昇した。",
     "sengetsu wa rei-ten-nana pāsento jōshō shita — It rose 0.7 percent last month."
    ],
    [
     "A",
     "徐々にではなく、急速に悪くなっているね。",
     "jojo ni de wa naku, kyūsoku ni waruku natte iru ne — It's getting worse rapidly, not gradually."
    ],
    [
     "B",
     "そのため、政府は追加の経済対策を打ち出した。",
     "sono tame, seifu wa tsuika no keizai taisaku o uchidashita — That is why the government issued additional economic measures."
    ]
   ],
   "qs": [
    {
     "q": "What does A say is falling year by year?",
     "a": [
      "The number of births",
      "births",
      "birth numbers"
     ]
    },
    {
     "q": "By how much did the unemployment rate rise last month?",
     "a": [
      "0.7 percent",
      "0.7%"
     ]
    },
    {
     "q": "What did the government do?",
     "a": [
      "Issued additional economic measures",
      "new economic measures",
      "economic measures"
     ]
    }
   ]
  },
  "text": {
   "title": "路面電車の利用",
   "kind": "Article",
   "paras": [
    [
     "我が街の路面電車は、１日平均15万人以上が利用しているそうです（2019年3月末現在）。私たちの生活に欠かせない交通手段です。",
     "wagamachi no romen densha wa, ichinichi heikin jūgoman-nin ijō ga riyō shite iru sō desu (nisen-jūkyū-nen sangatsu-matsu genzai). watashitachi no seikatsu ni kakasenai kōtsū shudan desu — On average, over 150,000 people use our city's trams each day (as of the end of March 2019). It's an indispensable mode of transport in our everyday lives."
    ],
    [
     "しかし、利用者の数は年々減少している。十年前に比べて、約２０パーセント減った。",
     "shikashi, riyōsha no kazu wa nennen genshō shite iru. jūnen mae ni kurabete, yaku nijū pāsento hetta — However, the number of users is falling year by year. Compared with ten years ago, it has dropped by about 20 percent."
    ],
    [
     "一方、車を持つ人の割合は増加しており、道路はますます混んでいる。このままでは、路面電車は将来なくなるかもしれない。",
     "ippō, kuruma o motsu hito no wariai wa zōka shite ori, dōro wa masumasu konde iru. kono mama de wa, romen densha wa shōrai nakunaru kamoshirenai — Meanwhile, the proportion of people who own cars is increasing and the roads are more and more crowded. If this goes on, the trams may disappear in future."
    ]
   ],
   "qs": [
    {
     "q": "How many people use the trams each day on average?",
     "a": [
      "Over 150,000",
      "more than 150,000",
      "150,000"
     ]
    },
    {
     "q": "By how much has the number of users fallen compared with ten years ago?",
     "a": [
      "About 20 percent",
      "20%",
      "around 20 percent"
     ]
    },
    {
     "q": "What proportion is increasing?",
     "a": [
      "The proportion of people who own cars",
      "car owners",
      "people with cars"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "異論の述べ方: 確かに…が, 必ずしも…ない — conceding and disagreeing politely",
  "goal": "Acknowledge the other side's point before stating a reservation, soften a denial with 必ずしも and とは言えない, and disagree without giving offence.",
  "can": [
   "Concede with 確かに…が and おっしゃることはもっともだが before a reservation",
   "Soften denials with 必ずしも～とは限らない and ～とは言えない",
   "Disagree with そうは思わない after reporting the other view, and promise to listen with 耳を傾ける"
  ],
  "words": [
   [
    "確かに",
    "certainly, admittedly",
    "adv",
    "tashika ni"
   ],
   [
    "もっとも",
    "reasonable, fair enough (もっともだ)",
    "adj",
    "mottomo"
   ],
   [
    "必ずしも",
    "not necessarily (with a negative)",
    "adv",
    "kanarazushimo"
   ],
   [
    "とは限らない",
    "is not necessarily the case",
    "phrase",
    "to wa kagiranai"
   ],
   [
    "とは言えない",
    "one cannot say that",
    "phrase",
    "to wa ienai"
   ],
   [
    "同意",
    "agreement, consent",
    "n",
    "dōi"
   ],
   [
    "反対",
    "opposition, objection",
    "n",
    "hantai"
   ],
   [
    "言い分",
    "one's side of the story, what one has to say",
    "n",
    "iibun"
   ],
   [
    "耳を傾ける",
    "to listen attentively",
    "phrase",
    "mimi o katamukeru"
   ],
   [
    "弁解",
    "excuse, justification",
    "n",
    "benkai"
   ],
   [
    "余地",
    "room (for), margin",
    "n",
    "yochi"
   ],
   [
    "割り切れない",
    "cannot quite accept, leaves one unsatisfied",
    "adj",
    "warikirenai"
   ],
   [
    "非合理的",
    "irrational, unreasonable",
    "adj",
    "higōriteki"
   ],
   [
    "理想主義的",
    "idealistic",
    "adj",
    "risōshugiteki"
   ],
   [
    "非現実的",
    "unrealistic",
    "adj",
    "higenjitsuteki"
   ],
   [
    "食い違う",
    "to differ, to conflict (of opinions)",
    "v",
    "kuichigau"
   ]
  ],
  "grammar": {
   "title": "Conceding and disagreeing: 確かに…が, 必ずしも, とは言えない",
   "summary": "あなたのおっしゃることはもっともだけれど、何か割り切れないものがありますねえ。 (anata no ossharu koto wa mottomo da keredo, nani ka warikirenai mono ga arimasu nē) — What you're saying is perfectly reasonable, but I can't shake off my unease.",
   "body": [
    "Concede first, then turn with が or けれど. **確かに** ('certainly') grants the point: *彼は確かにハンサムで頭もいいかもしれないけど、どこか虫の好かないところがあるの。* **おっしゃることはもっともだ** ('what you say is fair') acknowledges the listener's argument with the respectful verb おっしゃる (taught in the keigo unit) before the reservation: *あなたのおっしゃることはもっともだけれど、何か割り切れないものがありますねえ。*",
    "Partial agreement is stated with a limit and a denial of the rest: *私はある程度彼と同じ意見だが、まったく同じというわけではない。* (ある程度 = to some extent, taught earlier; というわけではない = it is not that…).",
    "**必ずしも** must be completed by a negative — **～ない**, **～とは限らない** ('not necessarily'), **～とは言えない** ('one cannot say that'): *理想主義的に聞こえるかもしれないが、だからといって必ずしも非現実的であるとは限らない。* (だからといって = but that does not mean…), *利益追求に必死のブローカーは、必ずしもルールブックにのっとっているとは限らないのです。*, *これらの人々がコミュニティから排除されたのだと考えることは非合理的だとは言えない。*",
    "To disagree outright, first report the other view neutrally with **と考える人もいる**, then say **私はそうは思わない**: *英語ネイティヴには中国語の習得は難しいと考える人もいるけど、私はそうは思わない。* To hold a judgement while still granting a hearing: *彼の行為に弁解の余地があるとは思えないが、それでも彼の言い分に耳を傾けるべきだ。* (とは思えない = I cannot think that…; それでも = even so).",
    "Why the softening matters: *余りよく知り合っていない人に反対するのは、礼儀正しくないことだと考えるのである。* (disagreeing with someone you barely know is felt to be impolite). A public promise to hear dissent: *私は必ず、皆さんの声に耳を傾けます。意見が食い違うときは、特にじっくりと。*"
   ],
   "ex": [
    [
     "あなたのおっしゃることはもっともだけれど、何か割り切れないものがありますねえ。",
     "anata no ossharu koto wa mottomo da keredo, nani ka warikirenai mono ga arimasu nē — What you're saying is perfectly viable, but I can't shake off my unease."
    ],
    [
     "彼は確かにハンサムで頭もいいかもしれないけど、どこか虫の好かないところがあるの。",
     "kare wa tashika ni hansamu de atama mo ii kamoshirenai kedo, dokoka mushi no sukanai tokoro ga aru no — Certainly he is handsome and intelligent, but there is something about him that I can't like."
    ],
    [
     "理想主義的に聞こえるかもしれないが、だからといって必ずしも非現実的であるとは限らない。",
     "risōshugiteki ni kikoeru kamoshirenai ga, dakara to itte kanarazushimo higenjitsuteki de aru to wa kagiranai — It may sound idealistic, but that doesn't necessarily mean it's unrealistic."
    ],
    [
     "英語ネイティヴには中国語の習得は難しいと考える人もいるけど、私はそうは思わない。",
     "eigo neitivu ni wa chūgokugo no shūtoku wa muzukashii to kangaeru hito mo iru kedo, watashi wa sō wa omowanai — Some people think that it is difficult for a native speaker of English to learn Chinese, but I disagree."
    ],
    [
     "彼の行為に弁解の余地があるとは思えないが、それでも彼の言い分に耳を傾けるべきだ。",
     "kare no kōi ni benkai no yochi ga aru to wa omoenai ga, soredemo kare no iibun ni mimi o katamukeru beki da — I don't think there is any excuse for his behavior. At the same time, we should listen to what he has to say."
    ],
    [
     "私はある程度彼と同じ意見だが、まったく同じというわけではない。",
     "watashi wa aru teido kare to onaji iken da ga, mattaku onaji to iu wake de wa nai — I agree with him to a certain extent, but not entirely."
    ]
   ],
   "drills": [
    [
     "Say in Japanese: What you're saying is perfectly reasonable, but there's something I can't quite accept.",
     [
      "あなたのおっしゃることはもっともだけれど、何か割り切れないものがありますねえ。"
     ]
    ],
    [
     "Say in Japanese: It may sound idealistic, but that doesn't necessarily mean it's unrealistic.",
     [
      "理想主義的に聞こえるかもしれないが、だからといって必ずしも非現実的であるとは限らない。"
     ]
    ],
    [
     "Say in Japanese: Some people think Chinese is hard for a native English speaker to learn, but I disagree.",
     [
      "英語ネイティヴには中国語の習得は難しいと考える人もいるけど、私はそうは思わない。"
     ]
    ],
    [
     "Say in Japanese: I agree with him to a certain extent, but not entirely.",
     [
      "私はある程度彼と同じ意見だが、まったく同じというわけではない。"
     ]
    ],
    [
     "Say in Japanese: I don't think there is any excuse for his behaviour; even so, we should listen to what he has to say.",
     [
      "彼の行為に弁解の余地があるとは思えないが、それでも彼の言い分に耳を傾けるべきだ。"
     ]
    ],
    [
     "Say in Japanese: Brokers struggling to make a profit don't always play by the book.",
     [
      "利益追求に必死のブローカーは、必ずしもルールブックにのっとっているとは限らないのです。"
     ]
    ]
   ],
   "mistake": [
    "必ずしも非現実的である。",
    "必ずしも非現実的であるとは限らない。",
    "必ずしも needs a negative ending such as ～ない or ～とは限らない; it cannot close with a plain affirmative."
   ]
  },
  "dialogue": {
   "title": "会議での意見",
   "lines": [
    [
     "A",
     "この計画は理想主義的すぎると思います。",
     "kono keikaku wa risōshugiteki sugiru to omoimasu — I think this plan is too idealistic."
    ],
    [
     "B",
     "理想主義的に聞こえるかもしれないが、だからといって必ずしも非現実的であるとは限らない。",
     "risōshugiteki ni kikoeru kamoshirenai ga, dakara to itte kanarazushimo higenjitsuteki de aru to wa kagiranai — It may sound idealistic, but that doesn't necessarily mean it's unrealistic."
    ],
    [
     "A",
     "おっしゃることはもっともですが、予算が足りません。",
     "ossharu koto wa mottomo desu ga, yosan ga tarimasen — What you say is fair, but the budget is not enough."
    ],
    [
     "B",
     "私はある程度あなたと同じ意見だが、まったく同じというわけではない。",
     "watashi wa aru teido anata to onaji iken da ga, mattaku onaji to iu wake de wa nai — I agree with you to a certain extent, but not entirely."
    ],
    [
     "A",
     "では、どこが違いますか？",
     "de wa, doko ga chigaimasu ka — Then where do we differ?"
    ],
    [
     "B",
     "予算が足りないとは言えないと思います。",
     "yosan ga tarinai to wa ienai to omoimasu — I don't think one can say the budget is insufficient."
    ],
    [
     "A",
     "なるほど。意見が食い違うときは、特にじっくり話しましょう。",
     "naruhodo. iken ga kuichigau toki wa, toku ni jikkuri hanashimashō — I see. When our opinions differ, let's talk it through especially carefully."
    ],
    [
     "B",
     "私も皆さんの声に耳を傾けます。",
     "watashi mo minasan no koe ni mimi o katamukemasu — I too will listen to everyone's views."
    ]
   ],
   "qs": [
    {
     "q": "What is A's objection to the plan?",
     "a": [
      "It is too idealistic and the budget is not enough",
      "too idealistic",
      "the budget is insufficient"
     ]
    },
    {
     "q": "Does B agree completely with A?",
     "a": [
      "No, only to a certain extent",
      "partly",
      "no"
     ]
    },
    {
     "q": "What do they agree to do when opinions differ?",
     "a": [
      "Talk it through carefully",
      "discuss carefully",
      "listen to each other"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "結束性: これら, こうした, 前者 / 後者, 同様に — cohesion across paragraphs",
  "goal": "Refer back to and forward across sentences and paragraphs with plural demonstratives, summarising demonstratives, 前者 / 後者, 同様に and 以下 / 以上.",
  "can": [
   "Refer back to a group of things with これら / それら and sum up a description with こうした / そうした / このような",
   "Distinguish two items just named with 前者 and 後者",
   "Link parallel points with 同様に and point forward or back with 以下 / 以上 and このように"
  ],
  "words": [
   [
    "これら",
    "these (plural reference)",
    "pron",
    "korera"
   ],
   [
    "それら",
    "those (plural reference)",
    "pron",
    "sorera"
   ],
   [
    "こうした",
    "such, of this kind (summing up what was just said)",
    "adj",
    "kōshita"
   ],
   [
    "そうした",
    "such, of that kind",
    "adj",
    "sō shita"
   ],
   [
    "前者",
    "the former",
    "n",
    "zensha"
   ],
   [
    "後者",
    "the latter",
    "n",
    "kōsha"
   ],
   [
    "同様に",
    "similarly, in the same way",
    "adv",
    "dōyō ni"
   ],
   [
    "以下",
    "the following, below",
    "n",
    "ika"
   ],
   [
    "以上",
    "the above; more than",
    "n",
    "ijō"
   ],
   [
    "このような",
    "such, like this",
    "adj",
    "kono yō na"
   ],
   [
    "このように",
    "in this way, thus",
    "adv",
    "kono yō ni"
   ],
   [
    "現象",
    "phenomenon",
    "n",
    "genshō"
   ],
   [
    "引用",
    "quotation",
    "n",
    "in'yō"
   ],
   [
    "区別",
    "distinction",
    "n",
    "kubetsu"
   ],
   [
    "図表",
    "chart, diagram",
    "n",
    "zuhyō"
   ],
   [
    "見直し",
    "review, reconsideration",
    "n",
    "minaoshi"
   ]
  ],
  "grammar": {
   "title": "Cohesion: これら / それら, こうした, 前者 / 後者, 同様に",
   "summary": "これらのすべての現象を説明するにはまったくの異なるパラダイムを立てる必要がある。 (korera no subete no genshō o setsumei suru ni wa mattaku no kotonaru paradaimu o tateru hitsuyō ga aru) — We need to postulate a completely different paradigm to explain all these phenomena.",
   "body": [
    "**これら / それら** are the plural demonstratives ('these / those') used in writing to refer back to a set of things already named: *これらのすべての現象を説明するにはまったくの異なるパラダイムを立てる必要がある。*, *図表２を見ると、これらの貿易サイクルのいくつかは非常に短期のものであることが判明する。*, *幸不幸というものは、人生における出来事自体の性質によるのではなく、それらにどう対するかにずっと多くかかっている*. Japanese marks plurality on pronouns with a suffix (WALS: plural suffix), here ら.",
    "**こうした / そうした / このような** ('such, of this kind') condense a whole preceding description into a modifier and carry it into the next sentence: *こうした引用は友人に込み入った内容の連絡を行うのに効果的であった。*, *そうした人たちからも、本からも、大いに役に立つようなことはあまり学んでいないように思う。*, *このような問題を扱ったことがないので、彼らはどうしたらよいかわからないでいる。* Demonstratives precede the noun (WALS: Demonstrative-Noun).",
    "**前者 / 後者** ('the former / the latter') pick out two items just mentioned, often with **のに対して** ('whereas') between them: *フランス人もイギリス人も飲むのが好きだが、後者はビールを好むのに対して前者は赤ワインが好きだ。*, *果てがないものは二つだけある。宇宙と人間の愚かさだ。前者については確かではないが。* A formal 区別 (distinction) is drawn the same way: *アリストテレスが暴君と君主を区別するのに、前者は自らの利益のために統治を行い、後者は臣民のために統治を行う…*",
    "**同様に** ('similarly') opens a parallel point; **このように** ('in this way, thus') draws the threads together: *同様に、禁煙する最大の理由はたいてい、短期的な利点（例えば、以前より健康で魅力的になった気がするということなど）なのである。*, *このように、名詞の変化のパターンがある他に、動詞の語形変化も現代英語よりもいろいろな種類がありました。*",
    "**以下** points forward to what follows, **以上** back to what precedes (or means 'more than'): *以下の説明は多くの異なる理論を比較的対照することによって得られたものである。* (the explanation below), *これ以上の値引きがご要望でしたら、支払い条件の変更をご提案させていただかなくてはなりません。* (any further discount). A call for a 見直し (review) often follows such a summary: *教育制度や社会の仕組みといった根本的なものの見直しが、今、真剣に考えられるようになってきている。*"
   ],
   "ex": [
    [
     "これらのすべての現象を説明するにはまったくの異なるパラダイムを立てる必要がある。",
     "korera no subete no genshō o setsumei suru ni wa mattaku no kotonaru paradaimu o tateru hitsuyō ga aru — We need to postulate a completely different paradigm to explain all these phenomena."
    ],
    [
     "こうした引用は友人に込み入った内容の連絡を行うのに効果的であった。彼の時代では理解してもらえることを充分に期待してそうした作家から引用できたからである。",
     "kō shita in'yō wa yūjin ni komiitta naiyō no renraku o okonau no ni kōkateki de atta. kare no jidai de wa rikai shite moraeru koto o jūbun ni kitai shite sō shita sakka kara in'yō dekita kara de aru — These quotations were effective in sending complex messages to his friends, because, in his day, people could quote from such authors with every expectation of being understood."
    ],
    [
     "フランス人もイギリス人も飲むのが好きだが、後者はビールを好むのに対して前者は赤ワインが好きだ。",
     "furansujin mo igirisujin mo nomu no ga suki da ga, kōsha wa bīru o konomu no ni taishite zensha wa aka wain ga suki da — The French and the English like drinking, but the latter prefer beer whereas the former go in for red wine."
    ],
    [
     "同様に、禁煙する最大の理由はたいてい、短期的な利点（例えば、以前より健康で魅力的になった気がするということなど）なのである。",
     "dōyō ni, kin'en suru saidai no riyū wa taitei, tankiteki na riten (tatoeba, izen yori kenkō de miryokuteki ni natta ki ga suru to iu koto nado) na no de aru — Similarly, the strongest reasons for stopping smoking are usually the short-term benefits (for example, feeling healthier and more attractive)."
    ],
    [
     "以下の説明は多くの異なる理論を比較的対照することによって得られたものである。",
     "ika no setsumei wa ōku no kotonaru riron o hikakuteki taishō suru koto ni yotte erareta mono de aru — The explanation below was achieved by comparing and contrasting a variety of different theories."
    ],
    [
     "このような問題を扱ったことがないので、彼らはどうしたらよいかわからないでいる。",
     "kono yō na mondai o atsukatta koto ga nai node, karera wa dō shitara yoi ka wakaranai de iru — Not having dealt with such a problem, they don't know what to do."
    ]
   ],
   "drills": [
    [
     "Say in Japanese: We need to postulate a completely different paradigm to explain all these phenomena.",
     [
      "これらのすべての現象を説明するにはまったくの異なるパラダイムを立てる必要がある。"
     ]
    ],
    [
     "Say in Japanese: The French and the English like drinking, but the latter prefer beer whereas the former go in for red wine.",
     [
      "フランス人もイギリス人も飲むのが好きだが、後者はビールを好むのに対して前者は赤ワインが好きだ。"
     ]
    ],
    [
     "Say in Japanese: The explanation below was achieved by comparing and contrasting a variety of different theories.",
     [
      "以下の説明は多くの異なる理論を比較的対照することによって得られたものである。"
     ]
    ],
    [
     "Say in Japanese: Not having dealt with such a problem, they don't know what to do.",
     [
      "このような問題を扱ったことがないので、彼らはどうしたらよいかわからないでいる。"
     ]
    ],
    [
     "Say in Japanese: A glance at Chart 2 will reveal that some of these trade cycles are very short-lived.",
     [
      "図表２を見ると、これらの貿易サイクルのいくつかは非常に短期のものであることが判明する。"
     ]
    ],
    [
     "Say in Japanese: Only two things are infinite, the universe and human stupidity, and I'm not sure about the former.",
     [
      "果てがないものは二つだけある。宇宙と人間の愚かさだ。前者については確かではないが。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "二つの理論",
   "lines": [
    [
     "A",
     "二つの理論を読んだ？",
     "futatsu no riron o yonda — Did you read the two theories?"
    ],
    [
     "B",
     "うん。前者は分かりやすいけど、後者は難しい。",
     "un. zensha wa wakariyasui kedo, kōsha wa muzukashii — Yes. The former is easy to follow, but the latter is hard."
    ],
    [
     "A",
     "私は後者の方が好きだ。これらの現象をよく説明している。",
     "watashi wa kōsha no hō ga suki da. korera no genshō o yoku setsumei shite iru — I prefer the latter. It explains these phenomena well."
    ],
    [
     "B",
     "確かに。でも、こうした理論は図表がないと分かりにくい。",
     "tashika ni. demo, kō shita riron wa zuhyō ga nai to wakarinikui — True. But theories like these are hard to grasp without charts."
    ],
    [
     "A",
     "図表２を見ると、これらの貿易サイクルのいくつかは非常に短期のものであることが判明する。",
     "zuhyō ni o miru to, korera no bōeki saikuru no ikutsuka wa hijō ni tanki no mono de aru koto ga hanmei suru — A glance at Chart 2 will reveal that some of these trade cycles are very short-lived."
    ],
    [
     "B",
     "同様に、図表３も重要だ。",
     "dōyō ni, zuhyō san mo jūyō da — Similarly, Chart 3 is important too."
    ],
    [
     "A",
     "このように、二つの理論は補い合っている。",
     "kono yō ni, futatsu no riron wa oginaiatte iru — In this way, the two theories complement each other."
    ],
    [
     "B",
     "そうした見方は面白いね。",
     "sō shita mikata wa omoshiroi ne — That's an interesting way of looking at it."
    ]
   ],
   "qs": [
    {
     "q": "Which theory does B find difficult?",
     "a": [
      "The latter",
      "the second one",
      "the latter theory"
     ]
    },
    {
     "q": "What does B say the theories need to be understood?",
     "a": [
      "Charts",
      "diagrams",
      "figures"
     ]
    },
    {
     "q": "What does Chart 2 reveal?",
     "a": [
      "Some trade cycles are very short-lived",
      "trade cycles are short",
      "short trade cycles"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "要約と言い換え: つまり, すなわち, 言い換えれば, 結局 — summarising and paraphrasing",
  "goal": "Restate a point in other words, compress an argument into its thesis, and mark the bottom line with つまり, すなわち, 言い換えれば, 簡潔に言うと and 結局.",
  "can": [
   "Restate with つまり and the formal すなわち",
   "Paraphrase with 言い換えれば … ということだ",
   "State a thesis compactly with 簡潔に言うと and 一言で, and the bottom line with 結局 and 肝心なのは"
  ],
  "words": [
   [
    "つまり",
    "in other words, that is",
    "conj",
    "tsumari"
   ],
   [
    "すなわち",
    "namely, that is to say (formal)",
    "conj",
    "sunawachi"
   ],
   [
    "言い換えれば",
    "put differently, in other words",
    "conj",
    "iikaereba"
   ],
   [
    "要するに",
    "in short, to sum up",
    "conj",
    "yōsuru ni"
   ],
   [
    "簡潔に",
    "concisely, briefly",
    "adv",
    "kanketsu ni"
   ],
   [
    "一言で",
    "in a word",
    "adv",
    "hitokoto de"
   ],
   [
    "要約",
    "summary",
    "n",
    "yōyaku"
   ],
   [
    "結局",
    "in the end, after all",
    "adv",
    "kekkyoku"
   ],
   [
    "ということだ",
    "that is to say; it means that (closing a restatement)",
    "phrase",
    "to iu koto da"
   ],
   [
    "論点",
    "point at issue, thesis",
    "n",
    "ronten"
   ],
   [
    "肝心",
    "crucial, essential (肝心なのは: the crux is)",
    "adj",
    "kanjin"
   ],
   [
    "明確",
    "clear, definite",
    "adj",
    "meikaku"
   ],
   [
    "境界線",
    "boundary line",
    "n",
    "kyōkaisen"
   ],
   [
    "消失",
    "disappearance",
    "n",
    "shōshitsu"
   ],
   [
    "衰退",
    "decline",
    "n",
    "suitai"
   ],
   [
    "取り引き",
    "business dealings, transactions",
    "n",
    "torihiki"
   ]
  ],
  "grammar": {
   "title": "Summarising and paraphrasing: つまり, すなわち, 言い換えれば, ということだ",
   "summary": "私に買える余裕などありませんでした。言い換えれば、それだけ貧乏だったということです。 (watashi ni kaeru yoyū nado arimasen deshita. iikaereba, sore dake binbō datta to iu koto desu) — I couldn't afford it. In other words, I was too poor to buy it.",
   "body": [
    "**つまり** ('that is, in other words') restates what was just said or draws out its point: *つまり彼らは数百ポンド持っていて、その金で着いたらすぐ家を買うつもりであった。* It can sit inside a sentence to gloss a term: *選択をするということは、常に犠牲を、つまり、ある物をあきらめて別のものを取ることを意味する。* (making a choice means a sacrifice, that is, giving up one thing for another).",
    "**すなわち** is the formal written equivalent ('namely, that is to say'): *多くの国々が失業問題に苦しんでいる。すなわちそこには将来が保障されず、人生という汽車に乗り遅れてしまう多くの若者達がいる。*, *さらに時間がたつとこれらの「クリオール」は独立した言語になった：すなわち、スペイン語、フランス語、イタリア語、などである。*",
    "**言い換えれば** ('put differently') introduces a paraphrase that usually closes with **ということだ / ということです**, which packages the restated content as a conclusion: *私に買える余裕などありませんでした。言い換えれば、それだけ貧乏だったということです。* The same ending marks a drawn inference: *これはつまり、私たちがどんな状況を知覚する場合でも、私たちの知覚は、その時に五感が知覚する信号だけに依存しているわけではないということである。*",
    "To compress a whole argument into its thesis use **簡潔に言うと** ('briefly stated') or **一言で** ('in a word'): *簡潔に言うと、ホブボームの論点は２０世紀の歴史は文化衰退の歴史であるということだ。*, *フェミニストカウンセリングを一言で説明するなら、女性の視点にたったカウンセリングということになるでしょうか。* The point to be made explicit is announced with **明確にしなければならない点は**: *ここで明確にしなければならない点は、スポーツにおいてアマチュアとプロフェッショナルの境界線が消失しつつあるということだ。*",
    "The bottom line: **結局 / 結局のところ** ('in the end, when all is said'): *浪費する人を守るために倹約する人に税金をかけるのは、賢明なことではないし、結局はためにならないのである。*; **肝心なのは** ('what matters is'): *なるほど君の計画はもっともらしく聞こえるが、肝心なのは、それで取り引きが増えるのかどうかということだ。* A 要約 (summary) can also be refused: *私の仕事は複雑なので一言では要約できません*."
   ],
   "ex": [
    [
     "つまり彼らは数百ポンド持っていて、その金で着いたらすぐ家を買うつもりであった。",
     "tsumari karera wa sūhyaku pondo motte ite, sono kane de tsuitara sugu ie o kau tsumori de atta — That is to say, they had a few hundred pounds, with which they had intended to buy a house as soon as they arrived."
    ],
    [
     "多くの国々が失業問題に苦しんでいる。すなわちそこには将来が保障されず、人生という汽車に乗り遅れてしまう多くの若者達がいる。",
     "ōku no kuniguni ga shitsugyō mondai ni kurushinde iru. sunawachi soko ni wa shōrai ga hoshō sarezu, jinsei to iu kisha ni noriokurete shimau ōku no wakamono-tachi ga iru — There are many countries that are suffering unemployment. In other words, there are many young people that are not guaranteed a future and are late for the train called life."
    ],
    [
     "私に買える余裕などありませんでした。言い換えれば、それだけ貧乏だったということです。",
     "watashi ni kaeru yoyū nado arimasen deshita. iikaereba, sore dake binbō datta to iu koto desu — I couldn't afford it. In other words, I was too poor to buy it."
    ],
    [
     "簡潔に言うと、ホブボームの論点は２０世紀の歴史は文化衰退の歴史であるということだ。",
     "kanketsu ni iu to, Hobubōmu no ronten wa nijusseiki no rekishi wa bunka suitai no rekishi de aru to iu koto da — Briefly stated, Hobsbawm's thesis is that the history of the twentieth century is that of the decline of civilization."
    ],
    [
     "なるほど君の計画はもっともらしく聞こえるが、肝心なのは、それで取り引きが増えるのかどうかということだ。",
     "naruhodo kimi no keikaku wa mottomorashiku kikoeru ga, kanjin na no wa, sore de torihiki ga fueru no ka dō ka to iu koto da — Your plan sounds good, but the bottom line is: will it bring us more business?"
    ],
    [
     "選択をするということは、常に犠牲を、つまり、ある物をあきらめて別のものを取ることを意味する。",
     "sentaku o suru to iu koto wa, tsune ni gisei o, tsumari, aru mono o akiramete betsu no mono o toru koto o imi suru — Making a choice always means making a sacrifice, giving up one thing for another."
    ]
   ],
   "drills": [
    [
     "Say in Japanese: I couldn't afford it. In other words, I was too poor to buy it.",
     [
      "私に買える余裕などありませんでした。言い換えれば、それだけ貧乏だったということです。"
     ]
    ],
    [
     "Say in Japanese: Briefly stated, Hobsbawm's thesis is that the history of the twentieth century is that of the decline of civilization.",
     [
      "簡潔に言うと、ホブボームの論点は２０世紀の歴史は文化衰退の歴史であるということだ。"
     ]
    ],
    [
     "Say in Japanese: Your plan sounds plausible, but the bottom line is whether it will bring us more business.",
     [
      "なるほど君の計画はもっともらしく聞こえるが、肝心なのは、それで取り引きが増えるのかどうかということだ。"
     ]
    ],
    [
     "Say in Japanese: Making a choice always means a sacrifice, that is, giving up one thing to take another.",
     [
      "選択をするということは、常に犠牲を、つまり、ある物をあきらめて別のものを取ることを意味する。"
     ]
    ],
    [
     "Say in Japanese: The point we must clarify here is that the line between amateur and professional in sport is disappearing.",
     [
      "ここで明確にしなければならない点は、スポーツにおいてアマチュアとプロフェッショナルの境界線が消失しつつあるということだ。"
     ]
    ],
    [
     "Say in Japanese: If you sum up feminist counselling in a word, I suppose it would be counselling from a woman's standpoint.",
     [
      "フェミニストカウンセリングを一言で説明するなら、女性の視点にたったカウンセリングということになるでしょうか。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "論点を要約する",
   "lines": [
    [
     "A",
     "君の報告書の論点を一言で言うと？",
     "kimi no hōkokusho no ronten o hitokoto de iu to — What is the thesis of your report, in a word?"
    ],
    [
     "B",
     "簡潔に言うと、取り引きは増えているが、利益は減っているということだ。",
     "kanketsu ni iu to, torihiki wa fuete iru ga, rieki wa hette iru to iu koto da — Briefly, business is growing but profits are falling."
    ],
    [
     "A",
     "つまり、売れば売るほど損をするということか。",
     "tsumari, ureba uru hodo son o suru to iu koto ka — In other words, the more we sell, the more we lose?"
    ],
    [
     "B",
     "そうだ。言い換えれば、値段の見直しが必要だということだ。",
     "sō da. iikaereba, nedan no minaoshi ga hitsuyō da to iu koto da — Yes. Put differently, prices need to be reviewed."
    ],
    [
     "A",
     "なるほど君の計画はもっともらしく聞こえるが、肝心なのは、それで取り引きが増えるのかどうかということだ。",
     "naruhodo kimi no keikaku wa mottomorashiku kikoeru ga, kanjin na no wa, sore de torihiki ga fueru no ka dō ka to iu koto da — Your plan sounds plausible, but the bottom line is whether it will bring us more business."
    ],
    [
     "B",
     "結局のところ、値段を上げるしかない。",
     "kekkyoku no tokoro, nedan o ageru shika nai — In the end, there is no choice but to raise prices."
    ],
    [
     "A",
     "要するに、安く売るのをやめる、ということだね。",
     "yōsuru ni, yasuku uru no o yameru, to iu koto da ne — In short, we stop selling cheaply."
    ],
    [
     "B",
     "すなわち、量より質だ。",
     "sunawachi, ryō yori shitsu da — Namely, quality over quantity."
    ]
   ],
   "qs": [
    {
     "q": "What is the thesis of B's report?",
     "a": [
      "Business is growing but profits are falling",
      "sales up, profits down",
      "profits are falling"
     ]
    },
    {
     "q": "What does B say is needed?",
     "a": [
      "A review of prices",
      "reviewing prices",
      "raise prices"
     ]
    },
    {
     "q": "How does B sum it up at the end?",
     "a": [
      "Quality over quantity",
      "quality rather than quantity"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Summarise an article, a lecture or a book you know in four to six sentences (120–150 words): state its thesis in one sentence, restate it in other words, give the crucial point, and conclude.",
   "sub": "Uses 簡潔に言うと or 一言で, つまり or すなわち, 言い換えれば with ということだ, and 結局 or 肝心なのは.",
   "use": [
    "論点",
    "つまり",
    "結局"
   ],
   "model": [
    "簡潔に言うと、この記事の論点は、都市の人口は増えているのに、地方は衰退し続けているということだ。筆者によれば、多くの若者は都会の生活にあこがれているというより、仕事を求めて仕方なく故郷を離れているのである。つまり、地方には若者が安心して働ける場所が足りないのだ。言い換えれば、いくら道路や建物を新しくしても、働く場所がなければ若者は戻ってこないということだ。肝心なのは、その土地の自然や伝統を生かして、地方に新しい仕事を作れるかどうかだ。結局、人口の問題は仕事の問題なのである。",
    "Opens with 簡潔に言うと and the 論点, restates with つまり and 言い換えれば…ということだ, names the crux with 肝心なのは, and concludes with 結局. The article is invented for the exercise."
   ]
  }
 }
]);
