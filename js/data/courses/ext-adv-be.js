import { advBlock } from './_adv.js';

// Belarusian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BE = advBlock('be', 28, [
 {
  "level": "A2",
  "title": "Патэлефануй мне: calls, messages and letters",
  "goal": "Phone someone, leave and answer messages, and write a short personal letter.",
  "can": [
   "Say who you call with патэлефанаваць + dative: Іра патэлефанавала жонцы",
   "Talk about letters and messages: напісаць ліст, атрымаць ліст, пакінуць паведамленне",
   "Apologise for not calling back: Выбачаюся, я забыўся табе ператэлефанаваць"
  ],
  "words": [
   [
    "патэлефанаваць",
    "to call, to phone (perfective)",
    "v",
    "pateliefanavać"
   ],
   [
    "тэлефанаваць",
    "to call, to phone (imperfective)",
    "v",
    "teliefanavać"
   ],
   [
    "ператэлефанаваць",
    "to call back",
    "v",
    "pierateliefanavać"
   ],
   [
    "ліст",
    "letter",
    "n",
    "list"
   ],
   [
    "паведамленне",
    "message",
    "n",
    "paviedamliennie"
   ],
   [
    "нумар тэлефону",
    "phone number",
    "phrase",
    "numar teliefonu"
   ],
   [
    "адрас",
    "address",
    "n",
    "adras"
   ],
   [
    "адказ",
    "answer, reply",
    "n",
    "adkaz"
   ],
   [
    "адказваць",
    "to answer, to reply",
    "v",
    "adkazvać"
   ],
   [
    "даслаць",
    "to send",
    "v",
    "daslać"
   ],
   [
    "адправіць",
    "to send, to post",
    "v",
    "adpravić"
   ],
   [
    "атрымаць",
    "to receive, to get",
    "v",
    "atrymać"
   ],
   [
    "выбачаюся",
    "I'm sorry, I apologise",
    "phrase",
    "vybačajusia"
   ]
  ],
  "grammar": {
   "title": "Calls, messages and letters",
   "summary": "The person you call is in the dative: Іра патэлефанавала жонцы — Ira called her wife.",
   "body": [
    "The verb **патэлефанаваць** (perfective) or **тэлефанаваць** (imperfective) means to phone. The person you phone goes in the **dative**, the same case as мне and табе: **Іра патэлефанавала жонцы** (Ira called her wife), **Даніэла патэлефанавала мне дадому** (Daniela called me at home). When you phone an institution, use **у** + accusative: **Фадзіль патэлефанаваў у міліцыю** (Fadil called the police).",
    "To ask someone to call you, use the imperative: **Патэлефануй мне** to a friend and **Патэлефануйце мне** to someone you address as вы. A useful offer is **Калі табе штосьці спатрэбіцца, проста патэлефануй** (If you need something, just call). To call back is **ператэлефанаваць**: **Выбачаюся, я забыўся ўчора табе ператэлефанаваць** (I'm sorry I forgot to call you back yesterday).",
    "For letters, you **напісаць** (write), **даслаць** or **адправіць** (send) and **атрымаць** (receive) a **ліст**: **Учора вечарам я напісаў ліст** (I wrote a letter last night), **Не забудзь адправіць ліст** (Don't forget to post the letter). The sender comes after **ад** + genitive: **Учора я атрымаў ад яе ліст** (I had a letter from her yesterday).",
    "A message is **паведамленне**, and you leave it to someone in the dative: **Я пакінуў вам паведамленне** (I left you a message; a woman says **пакінула**). To thank someone for a letter or an answer, use **дзякуй за** + accusative: **Дзякуй за Ваш ліст**, **Дзякуй за адказ!**"
   ],
   "ex": [
    [
     "Іра патэлефанавала жонцы.",
     "Ira pateliefanavala žoncy. — Ira called her wife."
    ],
    [
     "Патэлефануйце мне.",
     "Pateliefanujcie mnie. — Call me."
    ],
    [
     "Учора я атрымаў ад яе ліст.",
     "Učora ja atrymaŭ ad jaje list. — I had a letter from her yesterday."
    ],
    [
     "Я пакінуў вам паведамленне.",
     "Ja pakinuŭ vam paviedamliennie. — I left you a message."
    ],
    [
     "Выбачаюся, я забылася ўчора табе ператэлефанаваць.",
     "Vybačajusia, ja zabylasia ŭčora tabie pierateliefanavać. — I'm sorry I forgot to call you back yesterday."
    ],
    [
     "Не забудзь адправіць ліст.",
     "Nie zabudź adpravić list. — Don't forget to post the letter."
    ]
   ],
   "drills": [
    [
     "Say in Belarusian, to a friend (ты): Call me.",
     [
      "Патэлефануй мне."
     ]
    ],
    [
     "Say in Belarusian, to someone you address as вы: Call me.",
     [
      "Патэлефануйце мне."
     ]
    ],
    [
     "Ask in Belarusian, using вы: Did you receive the letter?",
     [
      "Вы атрымалі ліст?"
     ]
    ],
    [
     "Say in Belarusian (a man speaking, to a friend): I left you a message.",
     [
      "Я пакінуў табе паведамленне."
     ]
    ],
    [
     "Say in Belarusian (a woman speaking): I forgot your phone number.",
     [
      "Я забыла твой нумар тэлефону.",
      "Я забылася на твой нумар тэлефону."
     ]
    ],
    [
     "Say in Belarusian: Don't forget to post the letter.",
     [
      "Не забудзь адправіць ліст."
     ]
    ]
   ],
   "mistake": [
    "Іра патэлефанавала жонку.",
    "Іра патэлефанавала жонцы.",
    "The person you phone goes in the dative (жонцы, мне, табе), not the accusative."
   ]
  },
  "dialogue": {
   "title": "Ты атрымаў мой ліст?",
   "lines": [
    [
     "A",
     "Прывітанне, як ты?",
     "Pryvitannie, jak ty? — Hello, how are you?"
    ],
    [
     "B",
     "У мяне ўсё ў парадку, дзякуй. Я пакінула табе паведамленне.",
     "U mianie ŭsio ŭ paradku, dziakuj. Ja pakinula tabie paviedamliennie. — I'm fine, thanks. I left you a message."
    ],
    [
     "A",
     "Выбачаюся, я забыўся ўчора табе ператэлефанаваць.",
     "Vybačajusia, ja zabyŭsia ŭčora tabie pierateliefanavać. — I'm sorry, I forgot to call you back yesterday."
    ],
    [
     "B",
     "Не важна. Ты ўжо атрымаў мой ліст?",
     "Nie važna. Ty ŭžo atrymaŭ moj list? — Never mind. Have you already received my letter?"
    ],
    [
     "A",
     "Так, я атрымаў учора твой ліст. Дзякуй!",
     "Tak, ja atrymaŭ učora tvoj list. Dziakuj! — Yes, I received your letter yesterday. Thank you!"
    ],
    [
     "B",
     "Няма неабходнасці адказваць на гэты ліст. Проста патэлефануй мне.",
     "Niama nieabchodnasci adkazvać na hety list. Prosta pateliefanuj mnie. — There is no need to reply to that letter. Just call me."
    ],
    [
     "A",
     "Добра. Але я забыў твой нумар тэлефону.",
     "Dobra. Alie ja zabyŭ tvoj numar teliefonu. — All right. But I've forgotten your phone number."
    ],
    [
     "B",
     "Няма праблем. Я напішу табе.",
     "Niama prabliem. Ja napišu tabie. — No problem. I'll write to you."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't A call B back?",
     "a": [
      "he forgot",
      "he forgot to call back"
     ]
    },
    {
     "q": "What did A receive yesterday?",
     "a": [
      "B's letter",
      "a letter"
     ]
    },
    {
     "q": "What has A forgotten?",
     "a": [
      "B's phone number",
      "the phone number"
     ]
    }
   ]
  },
  "text": {
   "title": "A letter to Tom",
   "kind": "Letter",
   "paras": [
    [
     "Прывітанне, Том! Я атрымаў учора твой ліст. Я так доўга гэтага чакаў.",
     "Pryvitannie, Tom! Ja atrymaŭ učora tvoj list. Ja tak doŭha hetaha čakaŭ. — Hello, Tom! I received your letter yesterday. I've waited so long for this."
    ],
    [
     "Я ўсё яшчэ даволі заняты: я вывучаю казахскую мову. Я не маю часу на чытанне кніг.",
     "Ja ŭsio jašče davoli zaniaty: ja vyvučaju kazachskuju movu. Ja nie maju času na čytannie knih. — I'm still quite busy: I'm learning Kazakh. I have no time to read books."
    ],
    [
     "Я забыў твой нумар тэлефону. Калі табе штосьці спатрэбіцца, проста напішы мне. Жадаю поспехаў!",
     "Ja zabyŭ tvoj numar teliefonu. Kali tabie štości spatrebicca, prosta napišy mnie. Žadaju pospiechaŭ! — I've forgotten your phone number. If you need something, just write to me. Good luck!"
    ]
   ],
   "qs": [
    {
     "q": "When did the writer receive Tom's letter?",
     "a": [
      "yesterday"
     ]
    },
    {
     "q": "Why is the writer busy?",
     "a": [
      "he is learning Kazakh",
      "learning Kazakh"
     ]
    },
    {
     "q": "Why should Tom write rather than phone?",
     "a": [
      "the writer forgot his phone number",
      "he forgot Tom's number"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message or letter to a friend: thank them for their letter, apologise that you forgot to call back, and ask them to phone or write.",
   "sub": "A greeting, thanks with дзякуй за, an apology with выбачаюся, a mention of a message you left, and a request with the imperative патэлефануй.",
   "use": [
    "ліст",
    "ператэлефанаваць",
    "паведамленне"
   ],
   "model": [
    "Прывітанне, як ты? Дзякуй за твой ліст. Выбачаюся, я забыўся ўчора табе ператэлефанаваць. Я пакінуў табе паведамленне. Калі табе штосьці спатрэбіцца, проста патэлефануй.",
    "The model thanks, apologises and asks for a call, using the dative табе throughout."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ён сказаў, што…: reporting speech and questions",
  "goal": "Report what someone said, asked or requested.",
  "can": [
   "Report statements with сказаць, што: Яна сказала, што баялася",
   "Report questions with ці and question words: Я спытаў у Тома, ці добра ён ведае яе",
   "Report requests with папрасіць + infinitive: Том папрасіў мяне даць яму грошай"
  ],
  "words": [
   [
    "спытаў",
    "asked (a question; masculine past of спытаць)",
    "v",
    "spytaŭ"
   ],
   [
    "папрасіў",
    "asked, requested (masculine past)",
    "v",
    "paprasiŭ"
   ],
   [
    "расказаць",
    "to tell, to recount",
    "v",
    "raskazać"
   ],
   [
    "адказаць",
    "to answer",
    "v",
    "adkazać"
   ],
   [
    "пытанне",
    "question",
    "n",
    "pytannie"
   ],
   [
    "гісторыя",
    "story; history",
    "n",
    "historyja"
   ],
   [
    "цікавы",
    "interesting",
    "adj",
    "cikavy"
   ],
   [
    "чуць",
    "to hear",
    "v",
    "čuć"
   ],
   [
    "куды",
    "where (to)",
    "adv",
    "kudy"
   ],
   [
    "крыху",
    "a little, a bit",
    "adv",
    "krychu"
   ],
   [
    "здарыцца",
    "to happen",
    "v",
    "zdarycca"
   ],
   [
    "хвалявацца",
    "to worry",
    "v",
    "chvaliavacca"
   ]
  ],
  "grammar": {
   "title": "Reporting what people said and asked",
   "summary": "Report a statement with сказаць, што: Яна сказала, што баялася — She said that she was scared.",
   "body": [
    "To report a statement, use a verb of saying and **што** after a comma: **Яна сказала, што баялася** (She said that she was scared), **Яны сказалі, што ім трэба яшчэ крыху часу** (They said they needed some more time). In the present, **кажа, што** works the same way: **Яна кажа, што любіць кветкі**.",
    "Belarusian keeps the tense of the original words. English shifts 'is going' to 'was going', but Belarusian keeps the present: **Я спытаў яго, куды ён ідзе** (I asked him where he was going: literally 'where he is going').",
    "To report a yes/no question, use **ці** (whether, if): **Я спытаў у Тома, ці добра ён ведае яе** (I asked Tom if he knew her well). Other questions keep their question word: **Я спытаў Тома, чаму ён гэта зрабіў**. Notice that **спытаць** takes either the accusative (**спытаў Тома**, **спытаў яго**) or **у** + genitive (**спытаў у Тома**).",
    "To report a request, use **папрасіць** + accusative + infinitive: **Том папрасіў мяне даць яму грошай** (Tom asked me to give him money), **Лектарка папрасіла слухачоў не размаўляць** (The speaker asked the audience not to talk). **Сказаць** + dative + infinitive reports an instruction: **Том сказаў Мэры не хвалявацца** (Tom told Mary not to worry)."
   ],
   "ex": [
    [
     "Яна сказала, што баялася.",
     "Jana skazala, što bajalasia. — She said that she was scared."
    ],
    [
     "Яны сказалі, што ім трэба яшчэ крыху часу.",
     "Jany skazali, što im treba jašče krychu času. — They said they needed some more time."
    ],
    [
     "Я спытаў яго, куды ён ідзе.",
     "Ja spytaŭ jaho, kudy jon idzie. — I asked him where he was going."
    ],
    [
     "Я спытаў у Тома, ці добра ён ведае яе.",
     "Ja spytaŭ u Toma, ci dobra jon viedaje jaje. — I asked Tom if he knew her well."
    ],
    [
     "Том папрасіў мяне даць яму грошай.",
     "Tom paprasiŭ mianie dać jamu hrošaj. — Tom asked me to give him money."
    ],
    [
     "Лектарка папрасіла слухачоў не размаўляць.",
     "Liektarka paprasila sluchačoŭ nie razmaŭliać. — The speaker asked the audience not to talk."
    ]
   ],
   "drills": [
    [
     "Report in Belarusian (a man speaking): I asked him where he was going.",
     [
      "Я спытаў яго, куды ён ідзе."
     ]
    ],
    [
     "Say in Belarusian: She said that she was scared.",
     [
      "Яна сказала, што баялася."
     ]
    ],
    [
     "Say in Belarusian: They said they needed some more time.",
     [
      "Яны сказалі, што ім трэба яшчэ крыху часу."
     ]
    ],
    [
     "Say in Belarusian (a man speaking), with у + genitive: I asked Tom if he knew her well.",
     [
      "Я спытаў у Тома, ці добра ён ведае яе."
     ]
    ],
    [
     "Say in Belarusian: Tom asked me to give him money.",
     [
      "Том папрасіў мяне даць яму грошай."
     ]
    ],
    [
     "Say in Belarusian: She told me an interesting story.",
     [
      "Яна расказала мне цікавую гісторыю."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Што ён сказаў?",
   "lines": [
    [
     "A",
     "Ты сказаў Тому?",
     "Ty skazaŭ Tomu? — Have you told Tom?"
    ],
    [
     "B",
     "Так. Я спытаў Тома, чаму ён гэта зрабіў.",
     "Tak. Ja spytaŭ Toma, čamu jon heta zrabiŭ. — Yes. I asked Tom why he did it."
    ],
    [
     "A",
     "І што ён сказаў?",
     "I što jon skazaŭ? — And what did he say?"
    ],
    [
     "B",
     "Ён сказаў, што яму трэба яшчэ крыху часу.",
     "Jon skazaŭ, što jamu treba jašče krychu času. — He said he needed some more time."
    ],
    [
     "A",
     "Том папрасіў мяне даць яму грошай.",
     "Tom paprasiŭ mianie dać jamu hrošaj. — Tom asked me to give him money."
    ],
    [
     "B",
     "Што ты яму сказаў?",
     "Što ty jamu skazaŭ? — What did you tell him?"
    ],
    [
     "A",
     "Я сказаў тое, што трэба было сказаць.",
     "Ja skazaŭ toje, što treba bylo skazać. — I said what had to be said."
    ]
   ],
   "qs": [
    {
     "q": "What did B ask Tom?",
     "a": [
      "why he did it",
      "why he had done it"
     ]
    },
    {
     "q": "What did Tom say to B?",
     "a": [
      "that he needed more time",
      "he needed a little more time"
     ]
    },
    {
     "q": "What did Tom ask A for?",
     "a": [
      "money"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Трэба, павінен, варта: must, may and should",
  "goal": "Say what you must, may, should and must not do, and give advice.",
  "can": [
   "Express need and obligation with трэба + dative and павінен / павінна / павінны",
   "Give advice with варта and лепш: Табе варта адпачыць",
   "Ask permission with можна and forbid with нельга"
  ],
  "words": [
   [
    "трэба",
    "(one) must, (one) needs to",
    "adv",
    "treba"
   ],
   [
    "павінен",
    "must, obliged (masculine)",
    "adj",
    "pavinien"
   ],
   [
    "мушу",
    "I must",
    "phrase",
    "mušu"
   ],
   [
    "варта",
    "(one) should; worth",
    "adv",
    "varta"
   ],
   [
    "лепш",
    "better; (you) had better",
    "adv",
    "liepš"
   ],
   [
    "нельга",
    "(one) may not, (one) cannot",
    "adv",
    "nieĺha"
   ],
   [
    "адпачыць",
    "to rest",
    "v",
    "adpačyć"
   ],
   [
    "сысці",
    "to leave, to go away",
    "v",
    "sysci"
   ],
   [
    "парасон",
    "umbrella",
    "n",
    "parason"
   ],
   [
    "ежа",
    "food",
    "n",
    "ježa"
   ],
   [
    "кінуць паліць",
    "to quit smoking",
    "phrase",
    "kinuć palić"
   ],
   [
    "наведаць",
    "to visit",
    "v",
    "naviedać"
   ],
   [
    "дапамагчы",
    "to help",
    "v",
    "dapamahčy"
   ]
  ],
  "grammar": {
   "title": "Obligation, permission and advice",
   "summary": "Use трэба with the dative for what someone needs to do: Мне трэба ісці — I have to go.",
   "body": [
    "**Трэба** never changes. The person who must act goes in the **dative**, followed by an infinitive: **Мне трэба ісці** (I have to go), **Табе трэба ёй дапамагчы** (You need to help her). With **не** it means 'there is no need': **Ёй не трэба працаваць** (She doesn't need to work).",
    "**Павінен** agrees with the subject like an adjective: **Я павінен ісці** (a man: I must go), **Ты павінна прыйсці** (to a woman: You must come), **Вы павінны спаць** (You must sleep). **Мушу** is a close synonym: **Я мушу ісці** (I must go).",
    "For advice, use **варта** + dative + infinitive: **Табе варта адпачыць** (You should rest). **Лепш** suggests the better option: **Табе лепш сысці** (You should go). **Варта** also means 'worth (doing)': **Кіёта варта наведаць** (Kyoto is worth visiting).",
    "Ask permission with **можна**: **Можна ўзяць твой парасон?** (Can I borrow your umbrella?). The opposite is **нельга** (not allowed, impossible): **У бібліятэку нельга праносіць ежу** (You're not allowed to carry food into the library), **Паветра нельга ўбачыць вачыма** (You can't see air with your eyes)."
   ],
   "ex": [
    [
     "Мне трэба ісці.",
     "Mnie treba isci. — I have to go."
    ],
    [
     "Ты павінна прыйсці.",
     "Ty pavinna pryjsci. — You must come."
    ],
    [
     "Табе варта адпачыць.",
     "Tabie varta adpačyć. — You should rest."
    ],
    [
     "Табе лепш сысці.",
     "Tabie liepš sysci. — You should go."
    ],
    [
     "Можна ўзяць твой парасон?",
     "Možna ŭziać tvoj parason? — Can I borrow your umbrella?"
    ],
    [
     "У бібліятэку нельга праносіць ежу.",
     "U biblijateku nieĺha pranosić ježu. — You're not allowed to carry food into the library."
    ]
   ],
   "drills": [
    [
     "Say in Belarusian, using трэба: I have to go.",
     [
      "Мне трэба ісці."
     ]
    ],
    [
     "Say in Belarusian to a woman, using павінна: You must come.",
     [
      "Ты павінна прыйсці."
     ]
    ],
    [
     "Give advice in Belarusian with варта: You should rest.",
     [
      "Табе варта адпачыць."
     ]
    ],
    [
     "Ask a friend in Belarusian: Can I borrow your umbrella?",
     [
      "Можна ўзяць твой парасон?"
     ]
    ],
    [
     "Say in Belarusian: She doesn't need to work.",
     [
      "Ёй не трэба працаваць."
     ]
    ],
    [
     "Say in Belarusian with нельга: You can't see air with your eyes.",
     [
      "Паветра нельга ўбачыць вачыма."
     ]
    ]
   ],
   "mistake": [
    "Я трэба ісці.",
    "Мне трэба ісці.",
    "трэба does not take a subject: the person who must act goes in the dative (мне, табе, ёй)."
   ]
  },
  "dialogue": {
   "title": "Табе варта адпачыць",
   "lines": [
    [
     "A",
     "Я стаміўся ад паўсякдзённай жыццёвай рутыны.",
     "Ja stamiŭsia ad paŭsiakdzionnaj žycciovaj rutyny. — I'm tired of the day-to-day routine of life."
    ],
    [
     "B",
     "Табе варта адпачыць. Кіёта варта наведаць.",
     "Tabie varta adpačyć. Kijota varta naviedać. — You should rest. Kyoto is worth visiting."
    ],
    [
     "A",
     "Але мне трэба працаваць.",
     "Alie mnie treba pracavać. — But I need to work."
    ],
    [
     "B",
     "Табе трэба адпачыць. І ты павінен кінуць паліць.",
     "Tabie treba adpačyć. I ty pavinien kinuć palić. — You need a rest. And you should quit smoking."
    ],
    [
     "A",
     "Можна я гэта зраблю потым?",
     "Možna ja heta zrabliu potym? — Can I do this later?"
    ],
    [
     "B",
     "Можна. Але табе лепш не чакаць.",
     "Možna. Alie tabie liepš nie čakać. — You can. But you'd better not wait."
    ],
    [
     "A",
     "Добра. Можна ўзяць твой парасон? Ідзе дождж.",
     "Dobra. Možna ŭziać tvoj parason? Idzie doždž. — All right. Can I borrow your umbrella? It's raining."
    ]
   ],
   "qs": [
    {
     "q": "What is A tired of?",
     "a": [
      "the daily routine",
      "routine"
     ]
    },
    {
     "q": "What two pieces of advice does B give?",
     "a": [
      "to rest and to quit smoking",
      "rest and stop smoking"
     ]
    },
    {
     "q": "What does A want to borrow?",
     "a": [
      "an umbrella",
      "B's umbrella"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ты калісьці…? Experiences and results",
  "goal": "Talk about experiences, things already done, not yet done and just done.",
  "can": [
   "Ask about experiences with калісьці and answer with ніколі не",
   "Say what is already done or not yet done with ужо and яшчэ не",
   "Say what has just happened with толькі што and how long something has lasted with ужо"
  ],
  "words": [
   [
    "калісьці",
    "ever; once",
    "adv",
    "kaliści"
   ],
   [
    "ужо",
    "already",
    "adv",
    "užo"
   ],
   [
    "яшчэ не",
    "not yet",
    "phrase",
    "jašče nie"
   ],
   [
    "толькі што",
    "just (a moment ago)",
    "phrase",
    "toĺki što"
   ],
   [
    "ніколі",
    "never",
    "adv",
    "nikoli"
   ],
   [
    "снедаць",
    "to have breakfast",
    "v",
    "sniedać"
   ],
   [
    "білет",
    "ticket",
    "n",
    "biliet"
   ],
   [
    "творы",
    "works (of a writer)",
    "n",
    "tvory"
   ],
   [
    "даўно",
    "long ago; for a long time",
    "adv",
    "daŭno"
   ],
   [
    "закаханы",
    "in love",
    "adj",
    "zakachany"
   ],
   [
    "блог",
    "blog",
    "n",
    "bloh"
   ],
   [
    "чакаць",
    "to wait",
    "v",
    "čakać"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: ever, already, not yet, just",
   "summary": "Ask about experiences with the past tense and калісьці: Вы калісьці былі ў Мексіцы? — Have you ever been to Mexico?",
   "body": [
    "Belarusian has no separate perfect tense. Experiences use the ordinary past tense, often with **калісьці** (ever): **Вы калісьці былі ў Мексіцы?** (Have you ever been to Mexico?), **Ты калісьці чытала творы Мілтана?** (Have you ever read Milton's works?).",
    "To say 'never', use **ніколі** and keep **не** before the verb, a double negative: **Я ніколі не была закаханая** (I've never been in love), **Асабіста я ніколі не бачыў НЛА** (I myself have never seen a UFO).",
    "**Ужо** (written **ўжо** after a vowel) means 'already': **Я ўжо зрабіў гэта** (I did that already), **Ты ўжо купіла білет?** (Have you already bought your ticket?). **Яшчэ не** means 'not yet': **Я яшчэ не снедаў** (I haven't eaten breakfast yet).",
    "**Толькі што** means 'just, a moment ago': **Цягнік толькі што паехаў** (The train just left). For something that started in the past and is still going on, Belarusian uses the **present tense** with **ужо**: **Я чакаю цябе ўжо тры гадзіны** (I've been waiting for you for three hours), **Я тут ужо дзве гадзіны** (I have been here for two hours)."
   ],
   "ex": [
    [
     "Вы калісьці былі ў Мексіцы?",
     "Vy kaliści byli ŭ Mieksicy? — Have you ever been to Mexico?"
    ],
    [
     "Я ніколі не была закаханая.",
     "Ja nikoli nie byla zakachanaja. — I've never been in love."
    ],
    [
     "Ты ўжо купіла білет?",
     "Ty ŭžo kupila biliet? — Have you already bought your ticket?"
    ],
    [
     "Я яшчэ не снедаў.",
     "Ja jašče nie sniedaŭ. — I haven't eaten breakfast yet."
    ],
    [
     "Цягнік толькі што паехаў.",
     "Ciahnik toĺki što pajechaŭ. — The train just left."
    ],
    [
     "Я чакаю цябе ўжо тры гадзіны.",
     "Ja čakaju ciabie ŭžo try hadziny. — I've been waiting for you for three hours."
    ]
   ],
   "drills": [
    [
     "Ask in Belarusian, using вы: Have you ever been to Mexico?",
     [
      "Вы калісьці былі ў Мексіцы?"
     ]
    ],
    [
     "Say in Belarusian (a woman speaking): I've never been in love.",
     [
      "Я ніколі не была закаханая."
     ]
    ],
    [
     "Say in Belarusian (a man speaking): I haven't eaten breakfast yet.",
     [
      "Я яшчэ не снедаў."
     ]
    ],
    [
     "Say in Belarusian: The train just left.",
     [
      "Цягнік толькі што паехаў."
     ]
    ],
    [
     "Say in Belarusian: I've been waiting for you for three hours.",
     [
      "Я чакаю цябе ўжо тры гадзіны."
     ]
    ],
    [
     "Ask a woman in Belarusian: Have you already bought your ticket?",
     [
      "Ты ўжо купіла білет?"
     ]
    ]
   ],
   "mistake": [
    "Я ніколі была закаханая.",
    "Я ніколі не была закаханая.",
    "With ніколі the verb keeps the negative particle не: Belarusian uses a double negative."
   ]
  },
  "dialogue": {
   "title": "Ты калісьці чытала Мілтана?",
   "lines": [
    [
     "A",
     "Ты калісьці чытала творы Мілтана?",
     "Ty kaliści čytala tvory Miltana? — Have you ever read Milton's works?"
    ],
    [
     "B",
     "Не, ніколі. Я не маю часу на чытанне кніг.",
     "Nie, nikoli. Ja nie maju času na čytannie knih. — No, never. I have no time to read books."
    ],
    [
     "A",
     "Гэта найлепшая кніга, якую я калісьці чытала.",
     "Heta najliepšaja kniha, jakuju ja kaliści čytala. — This is the best book I have ever read."
    ],
    [
     "B",
     "Толькі што глянуў на твой блог — здаецца, ён цікавы.",
     "Toĺki što hlianuŭ na tvoj bloh – zdajecca, jon cikavy. — I just had a look at your blog: it looks interesting."
    ],
    [
     "A",
     "Дзякуй! А ты калісьці быў у Мексіцы?",
     "Dziakuj! A ty kaliści byŭ u Mieksicy? — Thanks! And have you ever been to Mexico?"
    ],
    [
     "B",
     "Не, ніколі. Але я ўжо купіў білет!",
     "Nie, nikoli. Alie ja ŭžo kupiŭ biliet! — No, never. But I've already bought a ticket!"
    ],
    [
     "A",
     "Клас!",
     "Klas! — Terrific!"
    ]
   ],
   "qs": [
    {
     "q": "Has B read Milton?",
     "a": [
      "no",
      "no, never"
     ]
    },
    {
     "q": "What did B just look at?",
     "a": [
      "A's blog",
      "the blog"
     ]
    },
    {
     "q": "Has B been to Mexico?",
     "a": [
      "no, but he has bought a ticket",
      "no"
     ]
    }
   ]
  },
  "text": {
   "title": "A day at the station",
   "kind": "Story",
   "paras": [
    [
     "Учора я пайшоў на вакзал. Калі я ішоў па вуліцы, я сустрэў старога сябра. Мы знаёмыя шмат гадоў.",
     "Učora ja pajšoŭ na vakzal. Kali ja išoŭ pa vulicy, ja sustreŭ staroha siabra. My znajomyja šmat hadoŭ. — Yesterday I went to the station. Walking along the street, I met an old friend. We've known each other for years."
    ],
    [
     "Калі мы дабраліся да вакзала, цягнік ужо адышоў. Даўно ўжо я гэтага не рабіў!",
     "Kali my dabralisia da vakzala, ciahnik užo adyšoŭ. Daŭno ŭžo ja hetaha nie rabiŭ! — When we got to the station, the train had already left. It's been a while since I've done that!"
    ],
    [
     "Цягнік нарэшце прыехаў. «Мы яшчэ сустрэнемся», — сказаў мой сябар. Я ніколі не забуду гэты дзень.",
     "Ciahnik narešcie pryjechaŭ. «My jašče sustreniemsia», – skazaŭ moj siabar. Ja nikoli nie zabudu hety dzień. — The train finally arrived. \"We will see each other again,\" my friend said. I will never forget this day."
    ]
   ],
   "qs": [
    {
     "q": "Whom did the narrator meet on the way?",
     "a": [
      "an old friend"
     ]
    },
    {
     "q": "What had happened when they reached the station?",
     "a": [
      "the train had already left"
     ]
    },
    {
     "q": "What did the friend say?",
     "a": [
      "that they would see each other again",
      "we will meet again"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write to a friend about your experiences: something you have never done, something you have already done, and something you have just done. Ask them about one experience too. (80–100 words)",
   "sub": "Past tense with калісьці, ніколі не with a double negative, ужо / ўжо, and толькі што, plus one question to the friend.",
   "use": [
    "калісьці",
    "ніколі",
    "толькі што"
   ],
   "model": [
    "Прывітанне, Ганна! Як твае справы? У мяне шмат навін. Я ніколі не быў у Мексіцы, але вельмі хачу туды паехаць. Я ўжо купіў білет і нават пачаў вучыць іспанскую мову. Праўда, я яшчэ ніколі не лятаў на самалёце, таму крыху хвалююся. А ты калісьці была ў Мексіцы? Можа, ты ведаеш, што там варта паглядзець? Я толькі што прачытаў твой блог — ён вельмі цікавы. Асабліва мне спадабаліся здымкі з гор. Я таксама калісьці хадзіў у горы, але гэта было вельмі даўно. Напішы мне, калі будзеш мець час. Твой Алесь",
    "The model combines a never, an already, a just and an ever question in a complete friendly letter."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Калі будзеш поруч…: real conditions",
  "goal": "Talk about real conditions and what will happen if or when something happens.",
  "can": [
   "Make real conditions with калі + future without бы",
   "Follow a калі clause with an imperative or a future: Калі будзеш поруч, заходзь у госці",
   "State general truths with калі and the present: Кожны раз, калі ідзе дождж, дах працякае"
  ],
  "words": [
   [
    "спатрэбіцца",
    "to be needed",
    "v",
    "spatrebicca"
   ],
   [
    "поруч",
    "nearby, around",
    "adv",
    "poruč"
   ],
   [
    "заходзь у госці",
    "drop in, come and visit",
    "phrase",
    "zachodź u hosci"
   ],
   [
    "абавязкова",
    "be sure to, definitely",
    "adv",
    "abaviazkova"
   ],
   [
    "дабрацца",
    "to get to, to reach",
    "v",
    "dabracca"
   ],
   [
    "паведамлю",
    "I will let (you) know",
    "v",
    "paviedamliu"
   ],
   [
    "гатовы",
    "ready",
    "adj",
    "hatovy"
   ],
   [
    "кожны раз",
    "every time",
    "phrase",
    "kožny raz"
   ],
   [
    "дах",
    "roof",
    "n",
    "dach"
   ],
   [
    "штосьці",
    "something",
    "pron",
    "štości"
   ],
   [
    "сумаваць",
    "to miss (someone)",
    "v",
    "sumavać"
   ]
  ],
  "grammar": {
   "title": "Real conditions with калі",
   "summary": "Use калі + future for a real condition: Калі табе штосьці спатрэбіцца, проста патэлефануй — If you need something, just call.",
   "body": [
    "You already know **калі б** for unreal situations. For a **real** condition, use **калі** without **бы**, and put the verb in the **future**: **Калі табе штосьці спатрэбіцца, проста патэлефануй** (If you need something, just call). English uses the present after 'if', but Belarusian uses the future form **спатрэбіцца**.",
    "The main clause is often an imperative: **Калі будзеш поруч, заходзь у госці** (If you're ever around, drop in). It can also be a future: **Я буду сумаваць па табе, калі цябе не будзе** (I'll miss you when you're gone).",
    "**Калі** covers both 'if' and 'when', and the калі clause can come second: **Абавязкова напішы нам, калі дабярэшся да Лондана** (Be sure to drop us a line as soon as you get to London), **Я паведамлю вам, калі будзе гатова** (I'll let you know when it's done).",
    "For things that are always true, use the present tense: **Кожны раз, калі ідзе дождж, дах працякае** (Every time it rains, the roof leaks). With a negative: **Калі ты не ўмееш любіць самоту, ты не ўмееш любіць кампанію іншых** (If you cannot enjoy solitude, you cannot enjoy the company of others)."
   ],
   "ex": [
    [
     "Калі табе штосьці спатрэбіцца, проста патэлефануй.",
     "Kali tabie štości spatrebicca, prosta pateliefanuj. — If you need something, just call."
    ],
    [
     "Калі будзеш поруч, заходзь у госці.",
     "Kali budzieš poruč, zachodź u hosci. — If you're ever around, drop in."
    ],
    [
     "Абавязкова напішы нам, калі дабярэшся да Лондана.",
     "Abaviazkova napišy nam, kali dabiarešsia da Londana. — Be sure to drop us a line as soon as you get to London."
    ],
    [
     "Я паведамлю вам, калі будзе гатова.",
     "Ja paviedamliu vam, kali budzie hatova. — I'll let you know when it's done."
    ],
    [
     "Кожны раз, калі ідзе дождж, дах працякае.",
     "Kožny raz, kali idzie doždž, dach praciakaje. — Every time it rains, the roof leaks."
    ]
   ],
   "drills": [
    [
     "Say in Belarusian, to a friend: If you need something, just call.",
     [
      "Калі табе штосьці спатрэбіцца, проста патэлефануй."
     ]
    ],
    [
     "Say in Belarusian, to a friend: If you're ever around, drop in.",
     [
      "Калі будзеш поруч, заходзь у госці."
     ]
    ],
    [
     "Say in Belarusian, using вам: I'll let you know when it's ready.",
     [
      "Я паведамлю вам, калі будзе гатова."
     ]
    ],
    [
     "Say in Belarusian, to a friend: I'll miss you when you're gone.",
     [
      "Я буду сумаваць па табе, калі цябе не будзе."
     ]
    ],
    [
     "Say in Belarusian: Every time it rains, the roof leaks.",
     [
      "Кожны раз, калі ідзе дождж, дах працякае."
     ]
    ]
   ],
   "mistake": [
    "Калі б табе штосьці спатрэбілася, проста патэлефануй.",
    "Калі табе штосьці спатрэбіцца, проста патэлефануй.",
    "A real condition takes калі + future with no бы; калі б is for unreal situations."
   ]
  },
  "dialogue": {
   "title": "Напішы нам",
   "lines": [
    [
     "A",
     "Ты паедзеш цягніком?",
     "Ty pajedzieš ciahnikom? — Will you go by train?"
    ],
    [
     "B",
     "Так, заўтра.",
     "Tak, zaŭtra. — Yes, tomorrow."
    ],
    [
     "A",
     "Абавязкова напішы нам, калі дабярэшся да Лондана.",
     "Abaviazkova napišy nam, kali dabiarešsia da Londana. — Be sure to drop us a line as soon as you get to London."
    ],
    [
     "B",
     "Добра. А калі табе штосьці спатрэбіцца, проста патэлефануй.",
     "Dobra. A kali tabie štości spatrebicca, prosta pateliefanuj. — All right. And if you need something, just call."
    ],
    [
     "A",
     "Я буду сумаваць па табе, калі цябе не будзе.",
     "Ja budu sumavać pa tabie, kali ciabie nie budzie. — I'll miss you when you're gone."
    ],
    [
     "B",
     "Калі будзеш поруч, заходзь у госці!",
     "Kali budzieš poruč, zachodź u hosci! — If you're ever around, drop in!"
    ],
    [
     "A",
     "Дзякуй. Жадаю поспехаў!",
     "Dziakuj. Žadaju pospiechaŭ! — Thank you. Good luck!"
    ]
   ],
   "qs": [
    {
     "q": "How will B travel?",
     "a": [
      "by train"
     ]
    },
    {
     "q": "What should B do on reaching London?",
     "a": [
      "write to them",
      "drop them a line"
     ]
    },
    {
     "q": "What does B invite A to do?",
     "a": [
      "drop in if nearby",
      "visit"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Шкада, што… and вось бы: wishes and regrets",
  "goal": "Express regrets, wishes contrary to fact and missed chances.",
  "can": [
   "Express regret with мне шкада, што + past",
   "Make wishes with вось бы, хай бы and хацеў бы",
   "Talk about missed chances with трэба было, варта было and мог бы"
  ],
  "words": [
   [
    "шкада",
    "a pity; sorry",
    "adv",
    "škada"
   ],
   [
    "вось бы",
    "if only",
    "phrase",
    "voś by"
   ],
   [
    "хай бы",
    "if only, I wish",
    "phrase",
    "chaj by"
   ],
   [
    "загадзя",
    "in advance",
    "adv",
    "zahadzia"
   ],
   [
    "вакацыі",
    "holidays, vacation",
    "n",
    "vakacyji"
   ],
   [
    "гатаваць",
    "to cook",
    "v",
    "hatavać"
   ],
   [
    "спяваць",
    "to sing",
    "v",
    "spiavać"
   ],
   [
    "пашкадаваць",
    "to regret",
    "v",
    "paškadavać"
   ],
   [
    "рашэнне",
    "decision; solution",
    "n",
    "rašennie"
   ],
   [
    "застацца",
    "to stay",
    "v",
    "zastacca"
   ],
   [
    "даўжэй",
    "longer",
    "adv",
    "daŭžej"
   ]
  ],
  "grammar": {
   "title": "Wishes, regrets and missed chances",
   "summary": "Express a regret with мне шкада, што: Мне шкада, што я туды пайшоў — I regret going there.",
   "body": [
    "**Мне шкада, што** + past tense says what you regret: **Мне шкада, што я туды пайшоў** (I regret going there), **Мне шкада, што я пацалаваў Тома** (I regret kissing Tom). Without мне, **шкада, што** is a wish about the present: **Шкада, што я не ўмею спяваць** (If only I could sing well).",
    "For a wish contrary to fact, use **вось бы** or **хай бы** with the past-tense form, even when the wish is about now: **Вось бы ты была тут** (Wish you were here), **Хай бы зімовыя вакацыі ніколі не канчаліся** (I wish winter vacation would never end).",
    "**Хацеў бы** (a woman says **хацела б**) also expresses a wish: **Хацеў бы я лепш размаўляць па-французску** (I wish I could speak French better). For a wish about someone else, add **каб** + past: **Я б хацела, каб мая жонка ўмела гатаваць ежу** (I wish my wife could cook).",
    "For missed chances, put **трэба было** or **варта было** before an infinitive: **Табе трэба было патэлефанаваць загадзя** (You should have telephoned in advance), **Табе варта было пацалаваць Тома** (You should've kissed Tom). **Мог бы** says what was possible: **Фадзіль мог бы патэлефанаваць у міліцыю** (Fadil could have called the police)."
   ],
   "ex": [
    [
     "Мне шкада, што я туды пайшоў.",
     "Mnie škada, što ja tudy pajšoŭ. — I regret going there."
    ],
    [
     "Вось бы ты была тут.",
     "Voś by ty byla tut. — Wish you were here."
    ],
    [
     "Хай бы зімовыя вакацыі ніколі не канчаліся.",
     "Chaj by zimovyja vakacyji nikoli nie kančalisia. — I wish winter vacation would never end."
    ],
    [
     "Я б хацела, каб мая жонка ўмела гатаваць ежу.",
     "Ja b chaciela, kab maja žonka ŭmiela hatavać ježu. — I wish my wife could cook."
    ],
    [
     "Табе трэба было патэлефанаваць загадзя.",
     "Tabie treba bylo pateliefanavać zahadzia. — You should have telephoned in advance."
    ],
    [
     "Фадзіль мог бы патэлефанаваць у міліцыю.",
     "Fadziĺ moh by pateliefanavać u milicyju. — Fadil could have called the police."
    ]
   ],
   "drills": [
    [
     "Say in Belarusian (a man speaking): I regret going there.",
     [
      "Мне шкада, што я туды пайшоў."
     ]
    ],
    [
     "Write on a postcard to a woman, in Belarusian: Wish you were here.",
     [
      "Вось бы ты была тут."
     ]
    ],
    [
     "Say in Belarusian, with хай бы: I wish winter vacation would never end.",
     [
      "Хай бы зімовыя вакацыі ніколі не канчаліся."
     ]
    ],
    [
     "Say in Belarusian, to a friend: You should have telephoned in advance.",
     [
      "Табе трэба было патэлефанаваць загадзя."
     ]
    ],
    [
     "Say in Belarusian (a man speaking): I wish I could speak French better.",
     [
      "Хацеў бы я лепш размаўляць па-французску."
     ]
    ],
    [
     "Say in Belarusian, starting with шкада: If only I could sing well.",
     [
      "Шкада, што я не ўмею спяваць."
     ]
    ]
   ],
   "mistake": [
    "Вось бы ты будзеш тут.",
    "Вось бы ты была тут.",
    "Вось бы and хай бы take the past-tense form, like every construction with бы, even for a wish about now."
   ]
  },
  "dialogue": {
   "title": "Трэба было патэлефанаваць",
   "lines": [
    [
     "A",
     "Мне шкада, што я туды пайшоў.",
     "Mnie škada, što ja tudy pajšoŭ. — I regret going there."
    ],
    [
     "B",
     "Чаму? Гэта ж найлепшы рэстаран, які я ведаю.",
     "Čamu? Heta ž najliepšy restaran, jaki ja viedaju. — Why? It's the best restaurant I know."
    ],
    [
     "A",
     "Там не было месца. Мне сказалі, што трэба было патэлефанаваць загадзя.",
     "Tam nie bylo miesca. Mnie skazali, što treba bylo pateliefanavać zahadzia. — There was no room. They told me I should have phoned in advance."
    ],
    [
     "B",
     "Шкада. Табе варта было спытаць у мяне.",
     "Škada. Tabie varta bylo spytać u mianie. — What a pity. You should have asked me."
    ],
    [
     "A",
     "Ведаю. Вось бы ты была там са мной.",
     "Viedaju. Voś by ty byla tam sa mnoj. — I know. I wish you had been there with me."
    ],
    [
     "B",
     "Я б з радасцю пайшла, але мне трэба было працаваць.",
     "Ja b z radasciu pajšla, alie mnie treba bylo pracavać. — I'd have gladly gone, but I had to work."
    ]
   ],
   "qs": [
    {
     "q": "Why does A regret going to the restaurant?",
     "a": [
      "there was no room",
      "there was no table"
     ]
    },
    {
     "q": "What should A have done?",
     "a": [
      "phoned in advance",
      "called ahead"
     ]
    },
    {
     "q": "Why didn't B go?",
     "a": [
      "she had to work"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message to a friend about an evening that went wrong: say what you regret, what you should have done differently, and what you wish had happened. (100–130 words)",
   "sub": "A regret with мне шкада, што, a missed chance with трэба было or варта было, and a wish with вось бы.",
   "use": [
    "шкада",
    "загадзя",
    "вось бы"
   ],
   "model": [
    "Прывітанне! Учора ўвечары ўсё пайшло не так. Мы з Паўлам вырашылі павячэраць у новым рэстаране, і цяпер мне шкада, што я туды пайшоў. Спачатку я спазніўся на аўтобус і пайшоў пешшу, а потым пачаўся дождж. Трэба было ўзяць парасон! Калі я нарэшце прыйшоў, вольных месцаў не было: мне сказалі, што трэба было патэлефанаваць загадзя. Павел чакаў мяне амаль гадзіну, пакрыўдзіўся і паехаў дадому. Мне вельмі шкада, што я не папярэдзіў яго. У выніку я вячэраў адзін на кухні, мокры і злы. Табе варта было пайсці з намі: ты заўсёды ўсё плануеш загадзя. Вось бы ты была там! Мы б хоць смяяліся разам. Давай павячэраем утраіх у наступную суботу. На гэты раз я ўжо заказаў месцы!",
    "The model moves from regret to a missed chance to a wish, each with its own construction."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Гэта я…, нават, менавіта: emphasis and focus",
  "goal": "Single out a person or detail for emphasis with гэта, нават, менавіта, ж and сам.",
  "can": [
   "Focus on who did something with гэта + person: Гэта я пацалаваў Тома",
   "Add emphasis with нават and менавіта",
   "Add insistence with ж / жа and stress 'oneself' with сам / сама"
  ],
  "words": [
   [
    "нават",
    "even",
    "particle",
    "navat"
   ],
   [
    "менавіта",
    "precisely, exactly, it is ... that",
    "particle",
    "mienavita"
   ],
   [
    "ж",
    "particle of emphasis (after vowels)",
    "particle",
    "ž"
   ],
   [
    "сам",
    "oneself, by oneself (masculine)",
    "pron",
    "sam"
   ],
   [
    "гультай",
    "lazybones",
    "n",
    "huĺtaj"
   ],
   [
    "імя",
    "name",
    "n",
    "imia"
   ],
   [
    "дзеля",
    "for the sake of",
    "prep",
    "dzielia"
   ],
   [
    "змагацца",
    "to fight, to struggle",
    "v",
    "zmahacca"
   ],
   [
    "расказваць",
    "to tell",
    "v",
    "raskazvać"
   ],
   [
    "зразумець",
    "to understand, to realise",
    "v",
    "zrazumieć"
   ],
   [
    "моцна",
    "strongly, very much",
    "adv",
    "mocna"
   ],
   [
    "начальніца",
    "boss (female)",
    "n",
    "načaĺnica"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus",
   "summary": "Put гэта before a person to single them out: Гэта я пацалаваў Тома — I'm the one who kissed Tom.",
   "body": [
    "To stress **who** did something, put **гэта** before the person and keep the normal verb, with no relative word: **Гэта я пацалаваў Тома** (I'm the one who kissed Tom). It works with **не** and in questions: **Гэта не я напісала гэты ліст** (I'm not the one who wrote this letter), **Гэта ты яму сказаў?** (You told him that?).",
    "**Нават** (even) stands right before the word it highlights: **Яна нават не ведае майго імя** (She doesn't even know my name), **Я нават жонцы ніколі не расказвала** (I've never even told my wife), where **нават** picks out **жонцы**.",
    "**Менавіта** (precisely) points to the one thing that matters: **І менавіта дзеля гэтага мы мусім змагацца** (That's why we have to fight). **Толькі калі** puts a time in focus: **Толькі калі Тікако пайшла ад мяне, я зразумеў, як моцна я яе кахаў** (It was not until Chikako left me that I realised how much I loved her).",
    "The particle **ж** (after vowels) or **жа** adds insistence: **Ты ж можаш гэта зрабіць, так?** (You can do it, can't you?), **Які ж ты гультай!** (How lazy you are!). **Сам / сама** stresses 'oneself': **Я сама сабе начальніца** (I'm my own boss). Because Belarusian has no fixed word order, you can also move a word to the front to stress it: **Даўно ўжо я гэтага не рабіла** (It's been a while since I've done that)."
   ],
   "ex": [
    [
     "Гэта я пацалаваў Тома.",
     "Heta ja pacalavaŭ Toma. — I'm the one who kissed Tom."
    ],
    [
     "Гэта не я напісала гэты ліст.",
     "Heta nie ja napisala hety list. — I'm not the one who wrote this letter."
    ],
    [
     "Яна нават не ведае майго імя.",
     "Jana navat nie viedaje majho imia. — She doesn't even know my name."
    ],
    [
     "Я нават жонцы ніколі не расказвала.",
     "Ja navat žoncy nikoli nie raskazvala. — I've never even told my wife."
    ],
    [
     "І менавіта дзеля гэтага мы мусім змагацца.",
     "I mienavita dzielia hetaha my musim zmahacca. — That's why we have to fight."
    ],
    [
     "Ты ж можаш гэта зрабіць, так?",
     "Ty ž možaš heta zrabić, tak? — You can do it, can't you?"
    ]
   ],
   "drills": [
    [
     "Say in Belarusian, stressing who did it (a man speaking): I'm the one who kissed Tom.",
     [
      "Гэта я пацалаваў Тома."
     ]
    ],
    [
     "Say in Belarusian (a woman speaking): I'm not the one who wrote this letter.",
     [
      "Гэта не я напісала гэты ліст."
     ]
    ],
    [
     "Say in Belarusian: She doesn't even know my name.",
     [
      "Яна нават не ведае майго імя."
     ]
    ],
    [
     "Say in Belarusian, with менавіта: That's why we have to fight.",
     [
      "І менавіта дзеля гэтага мы мусім змагацца.",
      "Менавіта дзеля гэтага мы мусім змагацца."
     ]
    ],
    [
     "Say in Belarusian, with ж: How lazy you are!",
     [
      "Які ж ты гультай!"
     ]
    ],
    [
     "Say in Belarusian (a woman speaking): I'm my own boss.",
     [
      "Я сама сабе начальніца."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Хто напісаў гэты ліст?",
   "lines": [
    [
     "A",
     "Хто напісаў гэты ліст?",
     "Chto napisaŭ hety list? — Who wrote this letter?"
    ],
    [
     "B",
     "Гэта не я напісала гэты ліст.",
     "Heta nie ja napisala hety list. — I'm not the one who wrote this letter."
    ],
    [
     "A",
     "Але ж гэта ты яму сказала?",
     "Alie ž heta ty jamu skazala? — But you were the one who told him?"
    ],
    [
     "B",
     "Не! Я яго нават не ведаю.",
     "Nie! Ja jaho navat nie viedaju. — No! I don't even know him."
    ],
    [
     "A",
     "Ён нават не напісаў сваё імя.",
     "Jon navat nie napisaŭ svajo imia. — He didn't even write his name."
    ],
    [
     "B",
     "Гэта вельмі дзіўная справа.",
     "Heta vieĺmi dziŭnaja sprava. — It's a very strange case."
    ],
    [
     "A",
     "Менавіта таму я хачу ведаць, хто гэта.",
     "Mienavita tamu ja chaču viedać, chto heta. — That's exactly why I want to know who it is."
    ],
    [
     "B",
     "Спытай у Тома. Ён ведае ўсе адказы.",
     "Spytaj u Toma. Jon viedaje ŭsie adkazy. — Ask Tom. He knows all the answers."
    ]
   ],
   "qs": [
    {
     "q": "Did B write the letter?",
     "a": [
      "no"
     ]
    },
    {
     "q": "What did the writer of the letter leave out?",
     "a": [
      "his name"
     ]
    },
    {
     "q": "Whom does B suggest asking?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "What a friend is",
   "kind": "Opinion",
   "paras": [
    [
     "Няма нічога даражэйшага за сяброўства. Адзіны спосаб мець сябра — быць сябрам.",
     "Niama ničoha daražejšaha za siabroŭstva. Adziny sposab mieć siabra – być siabram. — Nothing is as precious as friendship. The only way to have a friend is to be one."
    ],
    [
     "Мы з ім браты. Мы знаёмыя шмат гадоў, і менавіта таму я яму веру.",
     "My z im braty. My znajomyja šmat hadoŭ, i mienavita tamu ja jamu vieru. — He and I are brothers. We've known each other for years, and that is exactly why I trust him."
    ],
    [
     "Толькі калі ў цябе нічога няма, ты разумееш, хто твой сябар. Менавіта таму сяброўства — гэта найлепшае, што ў нас ёсць.",
     "Toĺki kali ŭ ciabie ničoha niama, ty razumieješ, chto tvoj siabar. Mienavita tamu siabroŭstva – heta najliepšaje, što ŭ nas josć. — Only when you have nothing do you understand who your friend is. That is exactly why friendship is the best we have."
    ]
   ],
   "qs": [
    {
     "q": "According to the text, what is the only way to have a friend?",
     "a": [
      "to be one",
      "to be a friend"
     ]
    },
    {
     "q": "Why does the writer trust his friend?",
     "a": [
      "they have known each other for years",
      "they are like brothers"
     ]
    },
    {
     "q": "When do you understand who your friend is?",
     "a": [
      "when you have nothing"
     ]
    }
   ]
  }
 }
]);
