import { advBlock } from './_adv.js';

// Japanese B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_JA_4 = advBlock('ja', 51, [
 {
  "level": "A2",
  "title": "Informal or polite? ごめん and すみません, 電話するね and 電話します",
  "goal": "Say you are late, busy or calling later to a friend and to a teacher, and change style when the listener changes.",
  "can": [
   "Say sorry to a friend with 遅れてごめん and to a teacher with 遅れてすみません.",
   "Finish a whole message in one style: 電話するね for a friend, 電話します for a teacher.",
   "Switch from a friend to a teacher on the phone and back again."
  ],
  "words": [
   [
    "ごめん",
    "sorry (informal)",
    "phrase",
    "gomen"
   ],
   [
    "申し訳ありません",
    "I am very sorry (formal)",
    "phrase",
    "mōshiwake arimasen"
   ],
   [
    "遅れる",
    "to be late",
    "v",
    "okureru"
   ],
   [
    "遅くなる",
    "to be late; to get late",
    "v",
    "osoku naru"
   ],
   [
    "乗り遅れる",
    "to miss (a bus or train)",
    "v",
    "noriokureru"
   ],
   [
    "間違える",
    "to make a mistake",
    "v",
    "machigaeru"
   ],
   [
    "電話する",
    "to phone, to call",
    "v",
    "denwa suru"
   ],
   [
    "後で",
    "later",
    "adv",
    "ato de"
   ],
   [
    "あさって",
    "the day after tomorrow",
    "n",
    "asatte"
   ],
   [
    "用事",
    "something one has to do",
    "n",
    "yōji"
   ],
   [
    "忙しい",
    "busy",
    "adj",
    "isogashii"
   ],
   [
    "喜んで",
    "gladly, with pleasure",
    "adv",
    "yorokonde"
   ],
   [
    "もしもし",
    "hello (on the phone)",
    "phrase",
    "moshimoshi"
   ],
   [
    "じゃあ、またね",
    "see you (informal)",
    "phrase",
    "jā, mata ne"
   ]
  ],
  "grammar": {
   "title": "One message, two styles: friend and teacher",
   "summary": "The listener decides the ending: また後で電話するね (mata ato de denwa suru ne) to a friend, 後でまた電話します (ato de mata denwa shimasu) to a teacher; both mean “I'll call again later”.",
   "body": [
    "Start with the word for “sorry”. To a friend, say **ごめん**: **遅れてごめん。** To a teacher, a customer or a stranger, say **すみません**: **遅れてすみません。** Both mean “I'm sorry I'm late.” For a more formal apology there is **遅れて申し訳ありません。**",
    "Then make the verb match. **ごめん間違えた。** and **すみません、間違えました。** both mean “Sorry, I made a mistake.” The first has ごめん with the plain past **間違えた**; the second has すみません with the polite past **間違えました**. Choose one style and keep it to the end of the message.",
    "Adjectives and questions change with **です**. “I will be busy tomorrow” is **私は明日忙しい。** in the plain style and **明日は忙しいです。** in the polite style. “How about tomorrow night?” is **明日の夜とかどう？** to a friend and **明日の夜はどうですか。** in the polite style.",
    "Look at the word before **ね**, not at ね itself. **電話するね** is informal because する is plain. **今日は暑いですね。** (“It's hot today, isn't it?”) is polite because です comes before ね.",
    "When the listener changes, the style changes at once. You can say **ちょっと待ってね。** to the friend beside you, answer the teacher on the phone with **明日は用事があります。**, and then turn back to your friend with **待たせてごめん。** (“Sorry to have kept you waiting.”)"
   ],
   "ex": [
    [
     "遅れてごめん。",
     "okurete gomen. — I'm sorry I'm late. (to a friend)"
    ],
    [
     "遅れてすみません。",
     "okurete sumimasen. — I'm sorry I'm late. (polite)"
    ],
    [
     "ごめん間違えた。",
     "gomen machigaeta. — Sorry, I made a mistake. (to a friend)"
    ],
    [
     "すみません、間違えました。",
     "sumimasen, machigaemashita. — Sorry, I made a mistake. (polite)"
    ],
    [
     "また後で電話するね。",
     "mata ato de denwa suru ne. — I'll call again later. (to a friend)"
    ],
    [
     "後でまた電話します。",
     "ato de mata denwa shimasu. — I'll call again later. (polite)"
    ]
   ],
   "drills": [
    [
     "Your friend is waiting at the café. Say with ごめん: I'm sorry I'm late.",
     [
      "遅れてごめん",
      "遅れてごめんね"
     ]
    ],
    [
     "Your teacher has already started the lesson. Say with すみません: I'm sorry I'm late.",
     [
      "遅れてすみません"
     ]
    ],
    [
     "Make this polite, for a customer: ごめん間違えた。",
     [
      "すみません、間違えました"
     ]
    ],
    [
     "Make this informal, for a friend (keep ね at the end): 後でまた電話します。",
     [
      "また後で電話するね",
      "後でまた電話するね"
     ]
    ],
    [
     "Make this polite, for a teacher: 明日の夜とかどう？",
     [
      "明日の夜はどうですか"
     ]
    ],
    [
     "Make this polite (start with 明日は): 私は明日忙しい。",
     [
      "明日は忙しいです"
     ]
    ]
   ],
   "mistake": [
    "先生、遅れてごめん。",
    "先生、遅れてすみません。",
    "ごめん is for friends and family. With a teacher, use すみません and polite endings."
   ]
  },
  "dialogue": {
   "title": "先生から電話だ: a friend (B) at the table, the teacher (C) on the phone",
   "lines": [
    [
     "B",
     "遅れてごめん。",
     "okurete gomen. — Sorry I'm late."
    ],
    [
     "A",
     "いいよ。あ、先生から電話だ。ちょっと待ってね。",
     "ii yo. a, sensei kara denwa da. chotto matte ne. — That's OK. Oh, it's a call from the teacher. Wait a moment."
    ],
    [
     "C",
     "もしもし、田中です。明日来られますか。",
     "moshimoshi, Tanaka desu. ashita koraremasu ka. — Hello, this is Tanaka. Will you be able to come tomorrow?"
    ],
    [
     "A",
     "すみません、明日は用事があります。",
     "sumimasen, ashita wa yōji ga arimasu. — I'm sorry, I have something to do tomorrow."
    ],
    [
     "C",
     "じゃあ、あさってはどうですか。",
     "jā, asatte wa dō desu ka. — Then how about the day after tomorrow?"
    ],
    [
     "A",
     "はい、喜んで行きます。ありがとうございます。",
     "hai, yorokonde ikimasu. arigatō gozaimasu. — Yes, I'll be glad to come. Thank you."
    ],
    [
     "A",
     "待たせてごめん。今日は何食べる？",
     "matasete gomen. kyō wa nani taberu? — Sorry to have kept you waiting. What are you going to eat today?"
    ],
    [
     "B",
     "寿司が食べたい。",
     "sushi ga tabetai. — I want to eat sushi."
    ]
   ],
   "qs": [
    {
     "q": "Why can't A go to the teacher tomorrow?",
     "a": [
      "A has something to do",
      "has something to do",
      "busy"
     ]
    },
    {
     "q": "When will A go instead?",
     "a": [
      "the day after tomorrow",
      "day after tomorrow"
     ]
    },
    {
     "q": "Who hears 待たせてごめん, the friend or the teacher?",
     "a": [
      "the friend",
      "friend"
     ]
    }
   ]
  },
  "text": {
   "title": "バスに乗り遅れました: I missed the bus",
   "kind": "Story",
   "paras": [
    [
     "今日は先生の誕生日です。六時に友達のケンと一緒に先生の家に行きます。でも、私はバスに乗り遅れました。",
     "kyō wa sensei no tanjōbi desu. rokuji ni tomodachi no Ken to issho ni sensei no ie ni ikimasu. demo, watashi wa basu ni noriokuremashita. — Today is my teacher's birthday. At six o'clock I am going to the teacher's house with my friend Ken. But I missed the bus."
    ],
    [
     "ケンにメールを書きました。「ごめん、バスに乗り遅れた。少し遅くなる。駅で待っててね。」",
     "Ken ni mēru o kakimashita. “gomen, basu ni noriokureta. sukoshi osoku naru. eki de mattete ne.” — I wrote Ken a message. “Sorry, I missed the bus. I'll be a little late. Wait at the station, OK?”"
    ],
    [
     "それから、先生に電話しました。「すみません、バスに乗り遅れました。少し遅くなります。」先生は「大丈夫ですよ。ゆっくり来てください」と言いました。",
     "sore kara, sensei ni denwa shimashita. “sumimasen, basu ni noriokuremashita. sukoshi osoku narimasu.” sensei wa “daijōbu desu yo. yukkuri kite kudasai” to iimashita. — Then I phoned the teacher. “I'm sorry, I missed the bus. I'll be a little late.” The teacher said, “That's all right. Take your time.”"
    ]
   ],
   "qs": [
    {
     "q": "What is special about today?",
     "a": [
      "it is the teacher's birthday",
      "the teacher's birthday",
      "teacher's birthday"
     ]
    },
    {
     "q": "Where should Ken wait?",
     "a": [
      "at the station",
      "the station",
      "station"
     ]
    },
    {
     "q": "Which two facts does the writer tell both Ken and the teacher?",
     "a": [
      "the writer missed the bus and will be a little late",
      "missed the bus and will be late"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You cannot meet anyone tomorrow. Write two short messages: one to your friend Mari and one to your teacher, Tanaka-sensei. Apologise, give the reason, mention the day after tomorrow and say you will call later (four to eight short sentences in all).",
   "sub": "Plain endings and ごめん all through Mari's message; すみません and です/ます all through the teacher's message; the same reason in both.",
   "use": [
    "ごめん",
    "用事",
    "喜んで"
   ],
   "model": [
    "マリ、ごめん。明日は用事がある。あさっての夜とかどう？また後で電話するね。じゃあ、またね。\n\n田中先生、すみません。明日は用事があります。あさっては喜んで行きます。後でまた電話します。よろしくお願いします。",
    "The same news is given twice, and each message keeps its own style from the apology to the last verb."
   ]
  },
  "situations": [
   {
    "prompt": "You arrive late for a small class. First apologise to the teacher for being late. Then turn to your friend Mari, who waited for you at the door, and say sorry for keeping her waiting.",
    "criteria": [
     "Apologises to the teacher with すみません (or 申し訳ありません), not ごめん",
     "Uses informal ごめん to Mari",
     "Changes style when the listener changes"
    ],
    "model": [
     "先生、遅れてすみません。マリ、待たせてごめん。",
     "sensei, okurete sumimasen. Mari, matasete gomen. — I'm sorry I'm late, teacher. Mari, sorry to have kept you waiting."
    ],
    "evidence": [
     "遅れてすみません。",
     "okurete sumimasen. — I'm sorry I'm late."
    ]
   },
   {
    "prompt": "At work you have just told a customer the wrong price. Say sorry to the customer and say that you made a mistake. At that moment your friend Mari rings your mobile: tell her you will call again later.",
    "criteria": [
     "Uses すみません and the polite past 間違えました to the customer",
     "Uses a plain verb such as 電話するね to Mari",
     "Does not mix the two styles inside one sentence"
    ],
    "model": [
     "すみません、間違えました。マリ、また後で電話するね。",
     "sumimasen, machigaemashita. Mari, mata ato de denwa suru ne. — Sorry, I made a mistake. Mari, I'll call again later."
    ],
    "evidence": [
     "すみません、間違えました。",
     "sumimasen, machigaemashita. — Sorry, I made a mistake."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Professional register: refusing a client with ～かねます, then a plain aside",
  "goal": "Handle a complaint in which you refuse, promise and apologise in keigo to a client while settling the matter with a colleague in plain Japanese.",
  "can": [
   "Refuse without a blunt negative: お答えしかねます, 応じかねます, お支払いいたしかねます.",
   "Speak of your own colleague as 田中 to an outsider and as 田中さん inside the office.",
   "Move between respectful, humble, polite and plain forms within one exchange."
  ],
  "words": [
   [
    "かねます",
    "cannot, be unable to (formal, after a verb stem)",
    "v",
    "kanemasu"
   ],
   [
    "応じる",
    "to comply with, to accept (a request)",
    "v",
    "ōjiru"
   ],
   [
    "検討",
    "examination, consideration",
    "n",
    "kentō"
   ],
   [
    "値引き",
    "discount",
    "n",
    "nebiki"
   ],
   [
    "商品",
    "goods, product",
    "n",
    "shōhin"
   ],
   [
    "欠陥品",
    "defective goods",
    "n",
    "kekkanhin"
   ],
   [
    "全額",
    "the full amount",
    "n",
    "zengaku"
   ],
   [
    "払い戻し",
    "refund",
    "n",
    "haraimodoshi"
   ],
   [
    "貴社",
    "your company (respectful, written)",
    "n",
    "kisha"
   ],
   [
    "私ども",
    "we (humble)",
    "n",
    "watakushi-domo"
   ],
   [
    "手が離せない",
    "to be tied up, unable to leave what one is doing",
    "phrase",
    "te ga hanasenai"
   ],
   [
    "折り返し",
    "by return; (calling) back",
    "adv",
    "orikaeshi"
   ],
   [
    "改めて",
    "again, at another time",
    "adv",
    "aratamete"
   ],
   [
    "速やかに",
    "promptly (formal)",
    "adv",
    "sumiyaka ni"
   ],
   [
    "誠に",
    "truly, sincerely (formal)",
    "adv",
    "makoto ni"
   ]
  ],
  "grammar": {
   "title": "Formal refusal with ～かねます and the inside/outside switch",
   "summary": "その件についてはお答えしかねます (sono ken ni tsuite wa o-kotae shikanemasu) tells a client “I am afraid I cannot answer regarding that matter” without using ～ません.",
   "body": [
    "**～かねます** follows a verb stem and means “cannot”, although it contains no ない or ません. In **その件についてはお答えしかねます** it follows the humble お答えし; in **正確なところは申し上げかねます** (“I can't tell you exactly”) it follows the humble 申し上げ; in **ご招待に応じかねます** it follows the ordinary verb 応じる. Do not read it as a yes.",
    "The examples do not refuse abruptly. They put an apology or a reason first: **申し訳ありませんが、…お答えしかねます**; **先約がありますので残念ながら…応じかねます**; **欠陥品でしたので、…お支払いいたしかねます**. A letter can also present the refusal as the result of a process: **検討した結果、価格の値下げには応じられないという結論となりました**.",
    "Within one sentence, ask whose action each verb describes. In **内容をご覧になり、適切なご意見をいただければ幸いです**, the reader looks, so the verb is the respectful **ご覧になり**; the writer receives the opinion, so the verb is the humble **いただければ**. In **こちらからまた改めてご連絡申し上げます**, the speaker makes contact, so the verb is humble again.",
    "Your own colleague belongs to your side when you speak to an outsider. The caller hears **田中は今、手が離せないので**, with no さん. A company letter announces its own new manager in the same way: **大原孝一が技術部長として着任したことをお知らせいたします**. In this unit's dialogue the staff go back to **田中さん** as soon as they talk to each other.",
    "Two people in one exchange need not use the same register. In **「社長、明日お伺いしてもよろしいでしょうか？」「構わないよ」** the employee is humble and the president answers in the plain form. The employee cannot copy that よ back. Your own register follows the person you are addressing, so it can change in the middle of a call when you turn to a close colleague."
   ],
   "ex": [
    [
     "申し訳ありませんが、その件についてはお答えしかねます。",
     "mōshiwake arimasen ga, sono ken ni tsuite wa o-kotae shikanemasu. — I am terribly sorry, but I am afraid that I cannot answer your questions regarding that matter."
    ],
    [
     "先約がありますので残念ながらご招待に応じかねます。",
     "sen'yaku ga arimasu node zannen nagara go-shōtai ni ōjikanemasu. — I regret that a previous engagement prevents me from accepting your kind invitation."
    ],
    [
     "ご請求分の商品は欠陥品でしたので、私どもとしてはお支払いいたしかねます。",
     "go-seikyū-bun no shōhin wa kekkanhin deshita node, watakushi-domo to shite wa o-shiharai itashikanemasu. — As your goods for which you are charging us were imperfect, we will not pay this account."
    ],
    [
     "申し訳ありません。田中は今、手が離せないので、後でこちらから電話します。",
     "mōshiwake arimasen. Tanaka wa ima, te ga hanasenai node, ato de kochira kara denwa shimasu. — I'm sorry. Right now, Tanaka is unavailable, so he will call you from here later."
    ],
    [
     "この件につきましては、考えるお時間をいただけますか。こちらからまた改めてご連絡申し上げます。",
     "kono ken ni tsukimashite wa, kangaeru o-jikan o itadakemasu ka. kochira kara mata aratamete go-renraku mōshiagemasu. — Let me think about it and I'll get back to you."
    ],
    [
     "「社長、明日お伺いしてもよろしいでしょうか？」「構わないよ」",
     "“shachō, ashita o-ukagai shite mo yoroshii deshō ka?” “kamawanai yo.” — “President, is it okay for me to visit you tomorrow?” “I don't mind.”"
    ]
   ],
   "drills": [
    [
     "A client presses you about a confidential matter. Refuse with ～かねます, beginning 申し訳ありませんが、その件については…",
     [
      "申し訳ありませんが、その件についてはお答えしかねます"
     ]
    ],
    [
     "An outside caller asks for your colleague 田中さん. Complete your reply with the right form of the name: ＿＿は今、手が離せないので、後でこちらから電話します。",
     [
      "田中"
     ]
    ],
    [
     "Rewrite the ending of this refusal with the humble いたす + ～かねます: お支払いできません → お支払い＿＿",
     [
      "いたしかねます"
     ]
    ],
    [
     "Ask the president of your company humbly whether you may visit tomorrow. Begin 社長、明日… and use お伺いして.",
     [
      "社長、明日お伺いしてもよろしいでしょうか",
      "明日お伺いしてもよろしいでしょうか"
     ]
    ],
    [
     "Now you are the president, answering that employee in the plain form with よ: I don't mind.",
     [
      "構わないよ"
     ]
    ],
    [
     "Close a call with a client, using the humble 申し上げます: I'll get back to you. Begin こちらからまた改めて…",
     [
      "こちらからまた改めてご連絡申し上げます"
     ]
    ]
   ],
   "mistake": [
    "申し訳ありません。田中さんは今、手が離せないので、後でこちらから電話します。",
    "申し訳ありません。田中は今、手が離せないので、後でこちらから電話します。",
    "To an outside caller your own colleague is part of your side, so the name stands without さん. Inside the office you still say 田中さん."
   ]
  },
  "dialogue": {
   "title": "全額払い戻してほしいって: a client (C) on the phone, a colleague (B) beside you",
   "lines": [
    [
     "C",
     "本田と申しますが、田中さんはおいででしょうか。",
     "Honda to mōshimasu ga, Tanaka-san wa oide deshō ka. — My name is Honda. Is Mr Tanaka there?"
    ],
    [
     "A",
     "申し訳ございません。田中は今、手が離せないので、よろしければ私がご用件を伺います。",
     "mōshiwake gozaimasen. Tanaka wa ima, te ga hanasenai node, yoroshikereba watashi ga go-yōken o ukagaimasu. — I'm very sorry. Tanaka is tied up right now, so if you like, I will take the details."
    ],
    [
     "C",
     "先日届いた商品ですが、色がカタログのサンプルと違うんです。全額払い戻していただけませんか。",
     "senjitsu todoita shōhin desu ga, iro ga katarogu no sanpuru to chigau n desu. zengaku haraimodoshite itadakemasen ka. — It's about the goods that arrived the other day: the colour is different from the sample in the catalogue. Could you refund the full amount?"
    ],
    [
     "A",
     "ご迷惑をおかけし、誠に申し訳ございません。確認いたしますので、少々お待ちいただけますか。",
     "go-meiwaku o o-kake shi, makoto ni mōshiwake gozaimasen. kakunin itashimasu node, shōshō o-machi itadakemasu ka. — I am truly sorry for the trouble. I will check, so could you please wait a moment?"
    ],
    [
     "A",
     "ねえ、本田様が全額払い戻してほしいって。どうする？",
     "nē, Honda-sama ga zengaku haraimodoshite hoshii tte. dō suru? — Hey, Mr Honda says he wants a full refund. What shall we do?"
    ],
    [
     "B",
     "田中さんに聞かないと分からないよ。後で電話するって言って。",
     "Tanaka-san ni kikanai to wakaranai yo. ato de denwa suru tte itte. — We won't know unless we ask Tanaka. Say we'll call later."
    ],
    [
     "A",
     "大変お待たせいたしました。申し訳ございませんが、払い戻しについては、私ではお答えしかねます。田中が折り返しご連絡いたします。",
     "taihen o-matase itashimashita. mōshiwake gozaimasen ga, haraimodoshi ni tsuite wa, watashi de wa o-kotae shikanemasu. Tanaka ga orikaeshi go-renraku itashimasu. — Thank you for waiting. I am very sorry, but I am not able to answer about the refund. Tanaka will call you back."
    ],
    [
     "C",
     "分かりました。では、ご連絡をお待ちしています。",
     "wakarimashita. de wa, go-renraku o o-machi shite imasu. — I understand. Then I'll be waiting to hear from you."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the goods?",
     "a": [
      "the colour is different from the sample",
      "the color is different from the catalogue sample",
      "wrong colour",
      "wrong color"
     ]
    },
    {
     "q": "Does A agree to the refund, refuse it, or leave the decision to Tanaka?",
     "a": [
      "leaves the decision to Tanaka",
      "leaves it to Tanaka",
      "Tanaka will decide"
     ]
    },
    {
     "q": "Who says 田中さん although they work in the same company as Tanaka, and to whom?",
     "a": [
      "B says it to A",
      "B to A",
      "the colleague, to A"
     ]
    }
   ]
  },
  "text": {
   "title": "二通のメール: one to the client, one to a colleague",
   "kind": "Letter",
   "paras": [
    [
     "本田様　先日はお電話をいただき、誠にありがとうございました。商品の色がカタログのサンプルの色と異なっていた件につきまして、心よりお詫び申し上げます。",
     "Honda-sama. senjitsu wa o-denwa o itadaki, makoto ni arigatō gozaimashita. shōhin no iro ga katarogu no sanpuru no iro to kotonatte ita ken ni tsukimashite, kokoro yori o-wabi mōshiagemasu. — Dear Mr Honda, Thank you very much for your telephone call the other day. We sincerely apologise that the colour of the goods was different from the colour of the sample in the catalogue."
    ],
    [
     "商品を速やかにご返送いただければ、代金を全額払い戻しいたします。しかしながら、次回のご注文でご希望の値引きにつきましては、検討した結果、残念ながら応じかねるという結論となりました。ご質問等ございましたら、メールでお問い合わせください。　田中",
     "shōhin o sumiyaka ni go-hensō itadakereba, daikin o zengaku haraimodoshi itashimasu. shikashinagara, jikai no go-chūmon de go-kibō no nebiki ni tsukimashite wa, kentō shita kekka, zannen nagara ōjikaneru to iu ketsuron to narimashita. go-shitsumon-tō gozaimashitara, mēru de o-toiawase kudasai. Tanaka — If you return the goods promptly, we will refund the full price. However, as for the discount you would like on your next order, having considered it, we have concluded that we are unfortunately unable to agree. If you have any questions, please send us an email. Tanaka"
    ],
    [
     "鈴木さん、本田様にメールを送ったよ。お金は全額返すけど、値引きは断った。商品が届いたら、すぐ教えて。　田中",
     "Suzuki-san, Honda-sama ni mēru o okutta yo. o-kane wa zengaku kaesu kedo, nebiki wa kotowatta. shōhin ga todoitara, sugu oshiete. Tanaka — Suzuki, I've sent Mr Honda an email. We're giving all the money back, but I turned down the discount. When the goods arrive, let me know right away. Tanaka"
    ]
   ],
   "qs": [
    {
     "q": "What must Mr Honda do to get his money back?",
     "a": [
      "return the goods promptly",
      "return the goods",
      "send the goods back"
     ]
    },
    {
     "q": "Which request does the company refuse?",
     "a": [
      "a discount on the next order",
      "the discount",
      "a discount"
     ]
    },
    {
     "q": "Which plain verb in the note to Suzuki reports what 応じかねる says formally to the client?",
     "a": [
      "断った",
      "kotowatta"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A supplier has asked your company to accept a higher price. Write a formal email that thanks them for the proposal, refuses, gives or encloses the reason, and leaves the door open (80–150 words' worth of content). Then add a two-sentence plain note telling your close colleague Suzuki what you did.",
   "sub": "Respectful forms for the supplier's actions, humble forms for your own, one ～かねます refusal prepared by an apology or reason, and a plain-form note with no keigo towards Suzuki.",
   "use": [
    "貴社",
    "検討",
    "改めて"
   ],
   "model": [
    "この度は貴社からご提案をいただき、誠にありがとうございました。社内で検討した結果、申し訳ございませんが、値上げには応じかねるという結論となりました。理由を資料にまとめましたので、内容をご覧になり、ご意見をいただければ幸いです。来週、こちらから改めてご連絡申し上げます。\n\n鈴木さん、値上げは断ったよ。来週また連絡するから、資料を見ておいて。",
    "The refusal is presented as the result of 検討 and softened with 申し訳ございませんが; ご覧になり raises the reader, 申し上げます lowers the writer, and the note to Suzuki drops to 断ったよ and 見ておいて."
   ]
  },
  "situations": [
   {
    "prompt": "You are on the phone with a client who demands to know exactly how long a repair will take. You cannot say. Refuse formally, then cover the phone and ask your close colleague Suzuki whether he knows how long it will take.",
    "criteria": [
     "Apologises and refuses the client with a humble verb + ～かねます",
     "Does not use a blunt 分かりません or できません to the client",
     "Asks Suzuki in the plain form, with no です or ます"
    ],
    "model": [
     "申し訳ございませんが、正確なところは申し上げかねます。鈴木さん、どれくらいの時間がかかるか分かる？",
     "mōshiwake gozaimasen ga, seikaku na tokoro wa mōshiagekanemasu. Suzuki-san, dore kurai no jikan ga kakaru ka wakaru? — I am very sorry, but I can't tell you exactly. Suzuki, do you know how long it will take?"
    ],
    "evidence": [
     "どれくらいの時間がかかるのか、正確なところは申し上げかねます。",
     "dore kurai no jikan ga kakaru no ka, seikaku na tokoro wa mōshiagekanemasu. — I can't tell you exactly how long it will take."
    ]
   },
   {
    "prompt": "Mr Honda, a client, rings and asks for your department head, 田中部長, who is busy with another matter. Tell Mr Honda that Tanaka is tied up and will call back. After the call, report to the department head that there was a call from Mr Honda.",
    "criteria": [
     "Says 田中 to the client, without さん or 部長 after the name",
     "Uses a humble form such as ご連絡いたします for the return call",
     "Addresses the department head as 部長 or 田中部長 and reports in です/ます style",
     "Keeps 様 (or さん) on the client's name"
    ],
    "model": [
     "申し訳ございません。田中は今、手が離せないので、折り返しご連絡いたします。田中部長、本田様からお電話がありました。",
     "mōshiwake gozaimasen. Tanaka wa ima, te ga hanasenai node, orikaeshi go-renraku itashimasu. Tanaka-buchō, Honda-sama kara o-denwa ga arimashita. — I am very sorry. Tanaka is tied up right now, so he will call you back. Mr Tanaka, there was a call from Mr Honda."
    ],
    "evidence": [
     "申し訳ありません。田中は今、手が離せないので、後でこちらから電話します。",
     "mōshiwake arimasen. Tanaka wa ima, te ga hanasenai node, ato de kochira kara denwa shimasu. — I'm sorry. Right now, Tanaka is unavailable, so he will call you from here later."
    ]
   }
  ]
 }
]);
