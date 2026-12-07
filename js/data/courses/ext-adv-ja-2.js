import { advBlock } from './_adv.js';

// Japanese B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_JA_2 = advBlock('ja', 35, [
 {
  "level": "A1",
  "title": "Asking who, what and where: だれ, なに, どこ",
  "goal": "Ask short questions with a question word in casual and polite Japanese.",
  "can": [
   "Ask これ誰のですか？ and 何を食べた？ with a question word.",
   "Ask where something or someone is with どこ.",
   "End a question with ですか, ますか, の or a rising tone."
  ],
  "words": [
   [
    "誰",
    "who",
    "pron",
    "dare"
   ],
   [
    "何",
    "what",
    "pron",
    "nan"
   ],
   [
    "どこ",
    "where",
    "pron",
    "doko"
   ],
   [
    "これ",
    "this",
    "pron",
    "kore"
   ],
   [
    "食べた",
    "ate",
    "v",
    "tabeta"
   ],
   [
    "言った",
    "said",
    "v",
    "itta"
   ],
   [
    "新聞",
    "newspaper",
    "n",
    "shinbun"
   ],
   [
    "お父さん",
    "father (another person's)",
    "n",
    "otōsan"
   ],
   [
    "お元気",
    "well, healthy (polite)",
    "adj",
    "ogenki"
   ],
   [
    "英語",
    "English",
    "n",
    "Eigo"
   ],
   [
    "わかります",
    "I understand",
    "v",
    "wakarimasu"
   ],
   [
    "そんなこと",
    "such a thing",
    "n",
    "sonna koto"
   ]
  ],
  "grammar": {
   "title": "Question words and question endings",
   "summary": "これ誰のですか？ (kore dare no desu ka? ) means Whose is this?",
   "body": [
    "A question word stands where the answer would stand. In **これ誰のですか？** (Whose is this?) the word **誰** replaces the owner, and in **何を食べた？** (What did you eat?) the word **何** sits before を and the verb.",
    "**誰が** asks who does something: **誰がそんなこと言ったの？** (Who said that?). **どこ** asks where: **新聞どこ？** (Where's the newspaper?) and **どこ行ってきたの？** (Where did you go?).",
    "The ending shows how polite the question is. **ですか** and **ますか** are polite: **お父さんはお元気ですか？** (How's your dad?) and **英語、わかりますか？** (Do you understand English?). **の** is casual and soft: **どこ行ってきたの？**. A bare rising tone is the most casual: **何を食べた？**.",
    "You can leave particles out in casual speech: **新聞どこ？** has no は, and **どこ行ってきたの？** has no に."
   ],
   "ex": [
    [
     "これ誰のですか？",
     "kore dare no desu ka? — Whose is this?"
    ],
    [
     "誰がそんなこと言ったの？",
     "dare ga sonna koto itta no? — Who said that?"
    ],
    [
     "何を食べた？",
     "nani o tabeta? — What did you eat?"
    ],
    [
     "どこ行ってきたの？",
     "doko itte kita no? — Where did you go?"
    ],
    [
     "新聞どこ？",
     "shinbun doko? — Where's the newspaper?"
    ],
    [
     "お父さんはお元気ですか？",
     "otōsan wa ogenki desu ka? — How's your dad?"
    ],
    [
     "英語、わかりますか？",
     "eigo, wakarimasu ka? — Do you understand English?"
    ]
   ],
   "drills": [
    [
     "Say in Japanese: Whose is this?",
     [
      "これ誰のですか？"
     ]
    ],
    [
     "Say in Japanese to a friend: What did you eat?",
     [
      "何を食べた？"
     ]
    ],
    [
     "Say in Japanese to a friend: Where did you go?",
     [
      "どこ行ってきたの？"
     ]
    ],
    [
     "Say in Japanese: Who said that?",
     [
      "誰がそんなこと言ったの？"
     ]
    ],
    [
     "Ask politely: How's your dad?",
     [
      "お父さんはお元気ですか？"
     ]
    ],
    [
     "Say in Japanese: Where's the newspaper?",
     [
      "新聞どこ？"
     ]
    ]
   ],
   "mistake": [
    "食べた何？",
    "何を食べた？",
    "The question word goes where the answer would go, before the verb, and the verb stays last."
   ]
  },
  "dialogue": {
   "title": "Questions at home",
   "lines": [
    [
     "A",
     "これ誰のですか？",
     "kore dare no desu ka? — Whose is this?"
    ],
    [
     "B",
     "それ、私のです。",
     "sore, watashi no desu. — That is mine."
    ],
    [
     "A",
     "何を食べた？",
     "nani o tabeta? — What did you eat?"
    ],
    [
     "B",
     "パンを食べた。",
     "pan o tabeta. — I ate bread."
    ],
    [
     "A",
     "どこ行ってきたの？",
     "doko itte kita no? — Where did you go?"
    ],
    [
     "B",
     "学校に行ってきた。",
     "gakkō ni itte kita. — I went to school."
    ],
    [
     "A",
     "お父さんはお元気ですか？",
     "otōsan wa ogenki desu ka? — How's your dad?"
    ],
    [
     "B",
     "はい、元気です。",
     "hai, genki desu. — Yes, he is well."
    ]
   ],
   "qs": [
    {
     "q": "What did B eat?",
     "a": [
      "Bread"
     ]
    },
    {
     "q": "Where did B go?",
     "a": [
      "To school"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5 to 6 short questions you would ask a new friend, each with a question word, mixing casual and polite endings.",
   "sub": "A good answer uses 誰, 何 and どこ and ends questions with ですか, ますか, の or a rising tone.",
   "use": [
    "誰",
    "何",
    "どこ"
   ],
   "model": [
    "お名前は何ですか？今、日本のどこに住んでいますか？いつも誰と日本語を話しますか？一番好きな食べ物は何？昨日は誰と晩ご飯を食べたの？日曜日は友達とどこへ遊びに行くの？",
    "One question word in each sentence; the three polite questions come first and the three casual ones after them."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Feelings and character: とても, 大変, 自信がある",
  "goal": "Describe how people feel and what they are like with intensifiers.",
  "can": [
   "Say トムはとても親切だ and 私は大変疲れています.",
   "Say 怖い and 自信がある for feelings.",
   "Say 後ろめたかった for a past feeling."
  ],
  "words": [
   [
    "大変",
    "very, extremely",
    "adv",
    "taihen"
   ],
   [
    "親切",
    "kind",
    "adj",
    "shinsetsu"
   ],
   [
    "疲れています",
    "I am tired",
    "v",
    "tsukarete imasu"
   ],
   [
    "頼もしい",
    "reliable",
    "adj",
    "tanomoshii"
   ],
   [
    "怖い",
    "scary, afraid",
    "adj",
    "kowai"
   ],
   [
    "自信",
    "confidence",
    "n",
    "jishin"
   ],
   [
    "後ろめたかった",
    "felt guilty",
    "adj",
    "ushirometakatta"
   ],
   [
    "健康",
    "healthy",
    "adj",
    "kenkō"
   ],
   [
    "彼",
    "he",
    "pron",
    "kare"
   ],
   [
    "ゆっくり休んでね",
    "have a good rest",
    "phrase",
    "yukkuri yasunde ne"
   ]
  ],
  "grammar": {
   "title": "Feelings, character and intensifiers",
   "summary": "トムはとても親切だ。 (Tomu wa totemo shinsetsu da.) means Tom is very kind.",
   "body": [
    "**とても** and **大変** make a quality stronger: **トムはとても親切だ。** (Tom is very kind) and **私は大変疲れています。** (I'm exhausted). Put them directly before the word they strengthen.",
    "A bare い-adjective states a feeling or a judgement in casual speech: **怖い。** (I'm scared) and **トムって、頼もしい。** (Tom is reliable). A noun-like word takes だ: **彼は健康だ。** (He enjoys good health).",
    "Confidence is something you have: **自信があるんだ。** (I have confidence) and **彼、自信があるね。** (He has a lot of confidence), with the ある pattern the course already teaches.",
    "A past feeling uses the past form of the adjective: **後ろめたかった。** (I felt guilty)."
   ],
   "ex": [
    [
     "トムはとても親切だ。",
     "Tomu wa totemo shinsetsu da. — Tom is very kind."
    ],
    [
     "私は大変疲れています。",
     "watashi wa taihen tsukarete imasu. — I'm exhausted."
    ],
    [
     "怖い。",
     "kowai. — I'm scared."
    ],
    [
     "トムって、頼もしい。",
     "Tomu tte, tanomoshii. — Tom is reliable."
    ],
    [
     "彼は健康だ。",
     "kare wa kenkō da. — He enjoys good health."
    ],
    [
     "自信があるんだ。",
     "jishin ga aru n da. — I have confidence."
    ],
    [
     "彼、自信があるね。",
     "kare, jishin ga aru ne. — He has a lot of confidence."
    ],
    [
     "後ろめたかった。",
     "ushirometakatta. — I felt guilty."
    ]
   ],
   "drills": [
    [
     "Say in Japanese: Tom is very kind.",
     [
      "トムはとても親切だ。"
     ]
    ],
    [
     "Say in Japanese: I'm exhausted (polite).",
     [
      "私は大変疲れています。"
     ]
    ],
    [
     "Say in Japanese: I'm scared.",
     [
      "怖い。"
     ]
    ],
    [
     "Say in Japanese: Tom is reliable.",
     [
      "トムって、頼もしい。"
     ]
    ],
    [
     "Say in Japanese: I have confidence.",
     [
      "自信があるんだ。"
     ]
    ],
    [
     "Say in Japanese: I felt guilty.",
     [
      "後ろめたかった。"
     ]
    ]
   ],
   "mistake": [
    "私は大変疲れる。",
    "私は大変疲れています。",
    "疲れています says that you are tired now; the dictionary form does not describe a present state."
   ]
  },
  "dialogue": {
   "title": "Talking about Tom",
   "lines": [
    [
     "A",
     "彼は健康だ。",
     "kare wa kenkō da. — He enjoys good health."
    ],
    [
     "B",
     "トムはとても親切だ。",
     "Tomu wa totemo shinsetsu da. — Tom is very kind."
    ],
    [
     "A",
     "トムって、頼もしい。",
     "Tomu tte, tanomoshii. — Tom is reliable."
    ],
    [
     "B",
     "彼、自信があるね。",
     "kare, jishin ga aru ne. — He has a lot of confidence."
    ],
    [
     "A",
     "私は大変疲れています。",
     "watashi wa taihen tsukarete imasu. — I'm exhausted."
    ],
    [
     "B",
     "ゆっくり休んでね。",
     "yukkuri yasunde ne. — Have a good rest!"
    ]
   ],
   "qs": [
    {
     "q": "What does B say about Tom?",
     "a": [
      "He is very kind",
      "kind"
     ]
    },
    {
     "q": "How does A feel at the end?",
     "a": [
      "Exhausted",
      "Tired"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 6 to 8 short sentences about a friend's character and your own feeling today. Use an intensifier and one feeling or a past feeling.",
   "sub": "A good answer uses とても or 大変, a bare い-adjective, 自信がある and one past feeling.",
   "use": [
    "大変",
    "自信"
   ],
   "model": [
    "友達のトムはとても親切で、頼もしい。いつも元気で、自分に自信がある。トムは目が悪いから、眼鏡をかけている。昨日、私はトムの前で日本語の歌を歌った。とても恥ずかしかった。今日は大変疲れている。でも、気分はいい。明日はもっと上手に歌う自信がある。",
    "Describes a person and then a feeling, with an intensifier in each part."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Describing nouns: relative clauses and のは",
  "goal": "Describe a noun with a clause and point out who or what with のは.",
  "can": [
   "Put a plain-form clause before a noun: 俺が見つけた財布.",
   "Say it was X that happened with …のは X だった.",
   "Say that something is a pity with …のは残念だ."
  ],
  "words": [
   [
    "財布",
    "wallet",
    "n",
    "saifu"
   ],
   [
    "見つけた",
    "found",
    "v",
    "mitsuketa"
   ],
   [
    "怪我した",
    "got hurt",
    "v",
    "kega shita"
   ],
   [
    "選手",
    "player",
    "n",
    "senshu"
   ],
   [
    "女の子",
    "girl",
    "n",
    "onna no ko"
   ],
   [
    "盗まれた",
    "was stolen",
    "v",
    "nusumareta"
   ],
   [
    "ノート",
    "notebook",
    "n",
    "nōto"
   ],
   [
    "命",
    "life",
    "n",
    "inochi"
   ],
   [
    "救った",
    "saved",
    "v",
    "sukutta"
   ],
   [
    "閉めた",
    "closed",
    "v",
    "shimeta"
   ],
   [
    "ドア",
    "door",
    "n",
    "doa"
   ],
   [
    "残念",
    "a pity",
    "n",
    "zannen"
   ]
  ],
  "grammar": {
   "title": "Relative clauses and the のは pattern",
   "summary": "これは、俺が見つけた財布だぞ。 (kore wa, ore ga mitsuketa saifu da zo.) means This is the wallet that I found.",
   "body": [
    "A clause in the plain form goes straight in front of the noun it describes: **怪我した選手** (the player who got hurt) and **俺が見つけた財布** (the wallet that I found). The clause can have its own subject with が: **俺が**見つけた.",
    "The same pattern describes a person: **私は上手に英語を話す女の子を知っている。** (I know a girl who speaks English well). The clause **上手に英語を話す** sits before 女の子.",
    "With **のは** you point at who or what: **盗まれたのは彼のノートだった。** (It was his notebook that was stolen) and **メアリーの命を救ったのはトムだった。** (Tom was the one who saved Mary's life). A question works too: **ドアを閉めたのは、お前らか？** (Were you the ones who shut the door?).",
    "A clause plus **のは** can also be the topic of a comment: **彼が来れないのは残念だ。** (It is a pity that he can't come)."
   ],
   "ex": [
    [
     "これは、俺が見つけた財布だぞ。",
     "kore wa, ore ga mitsuketa saifu da zo. — This is the wallet that I found."
    ],
    [
     "怪我した選手はどうしてる？",
     "kega shita senshu wa dō shiteru? — How's the player that got hurt?"
    ],
    [
     "私は上手に英語を話す女の子を知っている。",
     "watashi wa jōzu ni eigo o hanasu onna no ko o shitte iru. — I know a girl who speaks English well."
    ],
    [
     "盗まれたのは彼のノートだった。",
     "nusumareta no wa kare no nōto datta. — It was his notebook that was stolen."
    ],
    [
     "ドアを閉めたのは、お前らか？",
     "doa o shimeta no wa, omaera ka? — Were you the ones who shut the door?"
    ],
    [
     "メアリーの命を救ったのはトムだった。",
     "Mearī no inochi o sukutta no wa Tomu datta. — Tom was the one who saved Mary's life."
    ],
    [
     "彼が来れないのは残念だ。",
     "kare ga korenai no wa zannen da. — It is a pity that he can't come."
    ]
   ],
   "drills": [
    [
     "Say in Japanese: This is the wallet that I found.",
     [
      "これは、俺が見つけた財布だぞ。"
     ]
    ],
    [
     "Say in Japanese: How's the player that got hurt?",
     [
      "怪我した選手はどうしてる？"
     ]
    ],
    [
     "Say in Japanese: I know a girl who speaks English well.",
     [
      "私は上手に英語を話す女の子を知っている。"
     ]
    ],
    [
     "Say in Japanese: It was his notebook that was stolen.",
     [
      "盗まれたのは彼のノートだった。"
     ]
    ],
    [
     "Say in Japanese: Tom was the one who saved Mary's life.",
     [
      "メアリーの命を救ったのはトムだった。"
     ]
    ],
    [
     "Say in Japanese: It is a pity that he can't come.",
     [
      "彼が来れないのは残念だ。"
     ]
    ]
   ],
   "mistake": [
    "これは、俺が見つけたの財布だぞ。",
    "これは、俺が見つけた財布だぞ。",
    "The describing clause goes directly before the noun, with no の in between."
   ]
  },
  "dialogue": {
   "title": "Who did what?",
   "lines": [
    [
     "A",
     "盗まれたのは彼のノートだった。",
     "nusumareta no wa kare no nōto datta. — It was his notebook that was stolen."
    ],
    [
     "B",
     "これは、俺が見つけた財布だぞ。",
     "kore wa, ore ga mitsuketa saifu da zo. — This is the wallet that I found."
    ],
    [
     "A",
     "ドアを閉めたのは、お前らか？",
     "doa o shimeta no wa, omaera ka? — Were you the ones who shut the door?"
    ],
    [
     "B",
     "怪我した選手はどうしてる？",
     "kega shita senshu wa dō shiteru? — How's the player that got hurt?"
    ],
    [
     "A",
     "彼が来れないのは残念だ。",
     "kare ga korenai no wa zannen da. — It is a pity that he can't come."
    ],
    [
     "B",
     "メアリーの命を救ったのはトムだった。",
     "Mearī no inochi o sukutta no wa Tomu datta. — Tom was the one who saved Mary's life."
    ]
   ],
   "qs": [
    {
     "q": "What was stolen?",
     "a": [
      "His notebook"
     ]
    },
    {
     "q": "Who saved Mary's life?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report of an incident: say what was found, who was hurt, what was stolen and who helped. Aim for 80 to 150 words in your own notes.",
   "sub": "A good answer puts clauses before nouns and uses のは to name who or what.",
   "use": [
    "財布",
    "選手",
    "残念"
   ],
   "model": [
    "昨日の夕方、駅の近くのスポーツクラブに泥棒が入りました。練習をしていた選手たちは、大きな音を聞いて外に出ました。泥棒を止めようとした選手が一人、足に怪我をしました。怪我をした選手を病院に連れて行ったのは、近くにいたトムさんです。盗まれたのは、コーチのかばんと財布でした。今朝、公園で財布が見つかりましたが、中に入っていたお金はなくなっていました。怪我は軽いそうですが、その選手が次の試合に出られないのは残念です。",
    "Clauses before nouns (練習をしていた選手, 中に入っていたお金) identify people and things; のは names who helped and what was stolen. The incident is invented."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Register under pressure: plain, polite and keigo in one conversation",
  "goal": "Choose among plain, ます/です and respectful or humble forms for each person in a demanding situation.",
  "can": [
   "Choose plain, polite or respectful forms of the same question by listener.",
   "Use respectful forms for the listener's actions and humble forms for your own.",
   "Switch register inside one answer and repair a slip from plain to polite."
  ],
  "words": [
   [
    "おかけになって",
    "please sit (respectful)",
    "phrase",
    "o-kake ni natte"
   ],
   [
    "召し上がって",
    "eat (respectful)",
    "v",
    "meshiagatte"
   ],
   [
    "お伺いします",
    "I will visit (humble)",
    "v",
    "o-ukagai shimasu"
   ],
   [
    "教えていただけます",
    "could you tell me (humble)",
    "phrase",
    "oshiete itadakemasu"
   ],
   [
    "下さいませんか",
    "would you please",
    "phrase",
    "kudasaimasen ka"
   ],
   [
    "失礼",
    "rudeness, excuse me",
    "n",
    "shitsurei"
   ],
   [
    "お話中",
    "while you are speaking",
    "n",
    "ohanashi-chū"
   ],
   [
    "お好き",
    "fond of (respectful)",
    "adj",
    "osuki"
   ],
   [
    "飲み物",
    "drink",
    "n",
    "nomimono"
   ],
   [
    "直接",
    "directly",
    "adv",
    "chokusetsu"
   ],
   [
    "お支払い",
    "payment (respectful)",
    "n",
    "o-shiharai"
   ]
  ],
  "grammar": {
   "title": "Register: plain, polite and respectful forms of one request",
   "summary": "ここにはよくいらっしゃるんですか？ (koko ni wa yoku irassharu n desu ka?) is the respectful way to ask Do you often come here?",
   "body": [
    "The course already teaches plain forms, ます/です and the keigo of B2. At mastery level the choice is made for each listener. The same question about coming here often appears three ways: casual **ここよく来るの？**, polite **ここにはよく来られるんですか？** and respectful **ここにはよくいらっしゃるんですか？** (Do you come here often?).",
    "Permission shows the same split. **電気消してもいい？** (Do you mind if I turn off the light?) is casual, and **これ触ってもいいですか？** (May I touch this?) is polite with ですか.",
    "Requests grow softer with respectful forms: **どうぞおかけになってください。** (Sit down, please) uses おかけになる, and **道を教えていただけますか。** (Would you tell me the way?) uses いただく. Respect goes to the listener's action: **自由に召し上がって下さい。** (Please help yourself) uses 召し上がる. Your own action is humble: **私が直接お伺いします。** (I'll personally visit you) uses お伺いする.",
    "The most careful written style adds お to the other party's actions: **お支払いいただいて、この問題を早急に片づけさせてください。** (please send us the amount due and let us solve the problem immediately). A cushion plus a negative question softens a request: **お話中失礼ですが、窓を開けて下さいませんか。** (Excuse me for interrupting you, but would you mind opening the window?)."
   ],
   "ex": [
    [
     "ここよく来るの？",
     "koko yoku kuru no? — Do you come here often?"
    ],
    [
     "ここにはよくいらっしゃるんですか？",
     "koko ni wa yoku irassharu n desu ka? — Do you often come here?"
    ],
    [
     "電気消してもいい？",
     "denki keshite mo ii? — Do you mind if I turn off the light?"
    ],
    [
     "これ触ってもいいですか？",
     "kore sawatte mo ii desu ka? — May I touch this?"
    ],
    [
     "どうぞおかけになってください。",
     "dōzo o-kake ni natte kudasai. — Sit down, please."
    ],
    [
     "自由に召し上がって下さい。",
     "jiyū ni meshiagatte kudasai. — Please help yourself to anything you like."
    ],
    [
     "私が直接お伺いします。",
     "watashi ga chokusetsu o-ukagai shimasu. — I'll personally visit you."
    ]
   ],
   "drills": [
    [
     "Ask a close friend: Do you come here often?",
     [
      "ここよく来るの？"
     ]
    ],
    [
     "Ask an older stranger, respectfully: Do you often come here?",
     [
      "ここにはよくいらっしゃるんですか？"
     ]
    ],
    [
     "Ask a friend: Do you mind if I turn off the light?",
     [
      "電気消してもいい？"
     ]
    ],
    [
     "Ask a shop clerk politely: May I touch this?",
     [
      "これ触ってもいいですか？"
     ]
    ],
    [
     "Tell a guest, respectfully: Please help yourself.",
     [
      "自由に召し上がって下さい。"
     ]
    ],
    [
     "Say humbly that you will visit someone personally.",
     [
      "私が直接お伺いします。"
     ]
    ]
   ],
   "mistake": [
    "これ触ってもいい？",
    "これ触ってもいいですか？",
    "To a clerk or stranger the casual question is a slip; end it with ですか."
   ]
  },
  "dialogue": {
   "title": "Receiving a client",
   "lines": [
    [
     "A",
     "どうぞおかけになってください。",
     "dōzo o-kake ni natte kudasai. — Sit down, please."
    ],
    [
     "B",
     "お話中失礼ですが、窓を開けて下さいませんか。",
     "ohanashi-chū shitsurei desu ga, mado o akete kudasaimasen ka. — Excuse me for interrupting you, but would you mind opening the window?"
    ],
    [
     "A",
     "お飲み物はどうなさいますか。",
     "o-nomimono wa dō nasaimasu ka. — Would you like something to drink?"
    ],
    [
     "B",
     "ここにはよくいらっしゃるんですか？",
     "koko ni wa yoku irassharu n desu ka? — Do you often come here?"
    ],
    [
     "A",
     "ちょっとお待ち下さい。",
     "chotto o-machi kudasai. — Hold on, please."
    ]
   ],
   "qs": [
    {
     "q": "What does B politely ask A to do?",
     "a": [
      "Open the window"
     ]
    },
    {
     "q": "Which respectful verb does B use to ask about coming here?",
     "a": [
      "いらっしゃる",
      "irassharu"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal business letter to a customer whose bill is unpaid. Ask them politely to send the payment and say you will settle the problem at once.",
    "criteria": [
     "Uses お支払いいただいて for the customer's payment",
     "Ends with a request, not a plain command",
     "Keeps the whole sentence in formal style"
    ],
    "model": [
     "もし見落としのために未払いになっているのでしたら、お支払いいただいて、この問題を早急に片づけさせてください。",
     "moshi minogoshi no tame ni mibarai ni natte iru no deshitara, o-shiharai itadaite, kono mondai o sōkyū ni katazukesasete kudasai. — If an oversight is the reason why you have not paid, please send us the amount due, and let us solve the problem immediately."
    ],
    "evidence": [
     "もし見落としのために未払いになっているのでしたら、お支払いいただいて、この問題を早急に片づけさせてください。",
     "moshi minogoshi no tame ni mibarai ni natte iru no deshitara, o-shiharai itadaite, kono mondai o sōkyū ni katazukesasete kudasai. — If an oversight is the reason why you have not paid, please send us the amount due, and let us solve the problem immediately."
    ]
   },
   {
    "prompt": "In a business negotiation someone is speaking and the window is open. Interrupt politely to ask them to open the window.",
    "criteria": [
     "Opens with a cushion phrase meaning excuse me",
     "Uses a negative polite request with下さいませんか",
     "Does not use a bare command"
    ],
    "model": [
     "お話中失礼ですが、窓を開けて下さいませんか。",
     "ohanashi-chū shitsurei desu ga, mado o akete kudasaimasen ka. — Excuse me for interrupting you, but would you mind opening the window?"
    ],
    "evidence": [
     "お話中失礼ですが、窓を開けて下さいませんか。",
     "ohanashi-chū shitsurei desu ga, mado o akete kudasaimasen ka. — Excuse me for interrupting you, but would you mind opening the window?"
    ]
   },
   {
    "prompt": "You host an important guest at dinner. Invite the guest to eat as they like, then tell them you will visit them personally.",
    "criteria": [
     "Uses 召し上がって for the guest's eating",
     "Uses お伺いします for your own visit",
     "Keeps respectful and humble forms apart"
    ],
    "model": [
     "自由に召し上がって下さい。私が直接お伺いします。",
     "jiyū ni meshiagatte kudasai. watashi ga chokusetsu o-ukagai shimasu. — Please help yourself to anything you like. I'll personally visit you."
    ],
    "evidence": [
     "自由に召し上がって下さい。",
     "jiyū ni meshiagatte kudasai. — Please help yourself to anything you like."
    ]
   },
   {
    "prompt": "You asked a shop owner You may touch this in casual style by mistake. Repair the slip with the polite question.",
    "criteria": [
     "Ends the question with ですか",
     "Keeps これ触って",
     "Drops the casual rising-tone question"
    ],
    "model": [
     "これ触ってもいいですか？",
     "kore sawatte mo ii desu ka? — May I touch this?"
    ],
    "evidence": [
     "これ試着してもいいですか？",
     "kore shichaku shite mo ii desu ka? — May I try this on?"
    ]
   },
   {
    "prompt": "You are at a café with a close friend and an older stranger, the owner, joins you. Ask your friend casually whether they come here often, then ask the owner respectfully the same question in one turn.",
    "criteria": [
     "Asks the friend in casual form",
     "Asks the owner with いらっしゃる",
     "Keeps the two registers apart in one answer"
    ],
    "model": [
     "ここよく来るの？ここにはよくいらっしゃるんですか？",
     "koko yoku kuru no? koko ni wa yoku irassharu n desu ka? — Do you come here often? Do you often come here?"
    ],
    "evidence": [
     "ここよく来るの？",
     "koko yoku kuru no? — Do you come here often?"
    ]
   }
  ]
 }
]);
