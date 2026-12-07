import { advBlock } from './_adv.js';

// Ukrainian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UK = advBlock('uk', 32, [
 {
  "level": "B1",
  "title": "Я мушу: obligation, advice and permission",
  "goal": "Say what you or others must, should or may do, and ask whether someone minds.",
  "can": [
   "I can say what must be done with мушу, мусимо, повинен and маєте + infinitive.",
   "I can use нам треба and мені потрібна for needs.",
   "I can ask for and give permission with Не заперечуєте? and може."
  ],
  "words": [
   [
    "мушу",
    "I must",
    "v",
    "mushu"
   ],
   [
    "мусимо",
    "we must",
    "v",
    "musymo"
   ],
   [
    "повинен",
    "obliged, must (masculine)",
    "adj",
    "povynen"
   ],
   [
    "маєте",
    "you have to (with an infinitive)",
    "v",
    "maiete"
   ],
   [
    "треба",
    "it is necessary, one needs to",
    "adv",
    "treba"
   ],
   [
    "потрібна",
    "needed (feminine)",
    "adj",
    "potribna"
   ],
   [
    "порада",
    "advice",
    "n",
    "porada"
   ],
   [
    "відпочити",
    "to rest",
    "v",
    "vidpochyty"
   ],
   [
    "сховатися",
    "to hide",
    "v",
    "skhovatysia"
   ],
   [
    "діяти",
    "to act",
    "v",
    "diiaty"
   ],
   [
    "поговорити",
    "to talk, have a talk",
    "v",
    "pohovoryty"
   ],
   [
    "заперечуєте",
    "you mind, you object (formal)",
    "v",
    "zaperechuiete"
   ],
   [
    "обов'язок",
    "duty",
    "n",
    "oboviazok"
   ]
  ],
  "grammar": {
   "title": "Obligation and advice: мушу, повинен, маєте, треба",
   "summary": "Ukrainian has several ways to say “must”: **Я повинен відпочити.** means “I must rest.”",
   "body": [
    "The verb **мусити** states plainly that something has to be done. It takes an infinitive: **Мусимо йти.** “We must go.”, **Ми мусимо діяти.** “We must act.”, **Мушу бігти.** “I must run.” The forms here are **мушу** (I) and **мусимо** (we).",
    "**повинен** also takes an infinitive, but it behaves like an adjective: it agrees with the subject, and the attested sentences show the masculine form after a man’s **я**: **Я повинен відпочити.** “I must rest.”, **Я повинен сховатися.** “I must hide.”",
    "The everyday verb **мати** “to have” plus an infinitive also means “must, have to”: **Ви маєте піти.** “You must go.” In formal writing you will meet the same pattern: **Відтак, ми маємо піклуватися самі про себе.** “Hence, we have to take care of ourselves.”",
    "With **треба** the person who needs to do something is in the dative and there is no subject: **Послухай-но, нам треба поговорити.** “Listen, we’ve got to talk.” (**нам** = to us). For a needed thing, **потрібна** agrees with the noun: **Мені потрібна твоя порада.** “I need your advice.” (**порада** is feminine).",
    "To ask permission politely, **Не заперечуєте?** “Do you mind?” is enough. To give permission, use **може** / **можеш**: **Том може їхати, якщо хоче.** “Tom may go if he wants.”, **Можеш взяти.** “You may have it.”"
   ],
   "ex": [
    [
     "Мусимо йти.",
     "Musymo yty. — We must go."
    ],
    [
     "Я повинен відпочити.",
     "Ya povynen vidpochyty. — I must rest."
    ],
    [
     "Ви маєте піти.",
     "Vy maiete pity. — You must go."
    ],
    [
     "Послухай-но, нам треба поговорити.",
     "Poslukhai-no, nam treba pohovoryty. — Listen, we’ve got to talk."
    ],
    [
     "Мені потрібна твоя порада.",
     "Meni potribna tvoia porada. — I need your advice."
    ],
    [
     "Том може їхати, якщо хоче.",
     "Tom mozhe yikhaty, yakshcho khoche. — Tom may go if he wants."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian, using мусити: We must act.",
     [
      "Ми мусимо діяти.",
      "Мусимо діяти."
     ]
    ],
    [
     "Say in Ukrainian, using повинен (a man speaking): I must hide.",
     [
      "Я повинен сховатися."
     ]
    ],
    [
     "Say in Ukrainian, using мати + infinitive: You (formal) must go.",
     [
      "Ви маєте піти."
     ]
    ],
    [
     "Say in Ukrainian: I need your advice.",
     [
      "Мені потрібна твоя порада."
     ]
    ],
    [
     "Ask politely in Ukrainian: Do you mind?",
     [
      "Не заперечуєте?",
      "Ви не заперечуєте?"
     ]
    ],
    [
     "Say in Ukrainian, using треба: Listen, we’ve got to talk.",
     [
      "Послухай-но, нам треба поговорити."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Нам треба поговорити",
   "lines": [
    [
     "A",
     "Послухай-но, нам треба поговорити.",
     "Poslukhai-no, nam treba pohovoryty. — Listen, we’ve got to talk."
    ],
    [
     "B",
     "Мушу бігти.",
     "Mushu bihty. — I must run."
    ],
    [
     "A",
     "Залишись ще на трохи. Мені потрібна твоя порада.",
     "Zalyshys’ shche na trokhy. Meni potribna tvoia porada. — Stay a while. I need your advice."
    ],
    [
     "B",
     "Що сталося?",
     "Shcho stalosia? — What happened?"
    ],
    [
     "A",
     "Мусимо діяти. Це наш обов'язок.",
     "Musymo diiaty. Tse nash oboviazok. — We must act. It’s our duty."
    ],
    [
     "B",
     "Давайте спробуємо зробити це з Томом.",
     "Davaite sprobuiemo zrobyty tse z Tomom. — Let’s try to do that with Tom."
    ],
    [
     "A",
     "Том може їхати, якщо хоче.",
     "Tom mozhe yikhaty, yakshcho khoche. — Tom may go if he wants."
    ]
   ],
   "qs": [
    {
     "q": "Why does B want to leave at first?",
     "a": [
      "B must run",
      "B has to run"
     ]
    },
    {
     "q": "What does A need from B?",
     "a": [
      "advice",
      "B’s advice"
     ]
    },
    {
     "q": "Who does B suggest doing it with?",
     "a": [
      "Tom",
      "with Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Якщо піде дощ: real conditions",
  "goal": "Talk about real, possible conditions and their results with якщо.",
  "can": [
   "I can make real conditions with якщо and a future verb: Якщо піде дощ, зателефонуйте мені.",
   "I can put the якщо clause first or second, with a comma.",
   "I can ask “what if…?” with А що, якщо…?"
  ],
  "words": [
   [
    "якщо",
    "if",
    "conj",
    "yakshcho"
   ],
   [
    "зможеш",
    "you (sg.) will be able, you can",
    "v",
    "zmozhesh"
   ],
   [
    "піде",
    "will go; (of rain) will start",
    "v",
    "pide"
   ],
   [
    "зателефонуйте",
    "call! (formal or plural)",
    "v",
    "zatelefonuite"
   ],
   [
    "приходь",
    "come! (informal)",
    "v",
    "prykhod’"
   ],
   [
    "піду",
    "I will go (on foot)",
    "v",
    "pidu"
   ],
   [
    "підете",
    "you (formal or plural) will go",
    "v",
    "pidete"
   ],
   [
    "поїду",
    "I will go (by transport)",
    "v",
    "poidu"
   ],
   [
    "поїдеш",
    "you (sg.) will go (by transport)",
    "v",
    "poidesh"
   ],
   [
    "злови",
    "catch! (informal)",
    "v",
    "zlovy"
   ],
   [
    "відмовлюся",
    "I will refuse",
    "v",
    "vidmovliusia"
   ],
   [
    "погодиться",
    "he / she will agree",
    "v",
    "pohodyt’sia"
   ]
  ],
  "grammar": {
   "title": "Real conditions with якщо",
   "summary": "**Якщо піде дощ, зателефонуйте мені.** means “If it rains, call me.”",
   "body": [
    "**якщо** introduces a real, possible condition: something that may well happen. **Якщо піде дощ, зателефонуйте мені.** “If it rains, call me.” This is different from the unreal **якби … би** you met earlier.",
    "When the condition is about the future, Ukrainian puts the future in the **якщо** clause too, where English uses the present: **Я поїду, якщо ти поїдеш.** “I’ll go if you go.”, **Я піду, якщо ви підете.** “I’ll go if you go.” Both **поїдеш** and **підете** are future (perfective) forms. For something true now, the present is used: **Том може їхати, якщо хоче.**",
    "The **якщо** clause can come first or second; a comma always separates the two clauses: **Якщо піде дощ, зателефонуйте мені.** but **Приходь, якщо зможеш.** “Come if possible.”, **Злови мене, якщо зможеш.** “Catch me if you can.”",
    "To ask “what if…?”, start with **А що, якщо …?**: **А що, якщо Том не погодиться?** “What if Tom disagrees?”, **А що якщо я відмовлюся?** “What if I refuse?”"
   ],
   "ex": [
    [
     "Якщо піде дощ, зателефонуйте мені.",
     "Yakshcho pide doshch, zatelefonuite meni. — If it rains, call me."
    ],
    [
     "Я поїду, якщо ти поїдеш.",
     "Ya poidu, yakshcho ty poidesh. — I’ll go if you go."
    ],
    [
     "Я піду, якщо ви підете.",
     "Ya pidu, yakshcho vy pidete. — I’ll go if you go."
    ],
    [
     "Приходь, якщо зможеш.",
     "Prykhod’, yakshcho zmozhesh. — Come if possible."
    ],
    [
     "А що, якщо Том не погодиться?",
     "A shcho, yakshcho Tom ne pohodyt’sia? — What if Tom disagrees?"
    ],
    [
     "Том може їхати, якщо хоче.",
     "Tom mozhe yikhaty, yakshcho khoche. — Tom may go if he wants."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian: If it rains, call me (formal).",
     [
      "Якщо піде дощ, зателефонуйте мені."
     ]
    ],
    [
     "Say in Ukrainian, to a friend: Come if you can.",
     [
      "Приходь, якщо зможеш."
     ]
    ],
    [
     "Say in Ukrainian, using поїхати and ти: I’ll go if you go.",
     [
      "Я поїду, якщо ти поїдеш."
     ]
    ],
    [
     "Say in Ukrainian, using піти and ви: I’ll go if you go.",
     [
      "Я піду, якщо ви підете."
     ]
    ],
    [
     "Say in Ukrainian: What if Tom disagrees?",
     [
      "А що, якщо Том не погодиться?"
     ]
    ],
    [
     "Say in Ukrainian: Catch me if you can.",
     [
      "Злови мене, якщо зможеш."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Якщо зможеш",
   "lines": [
    [
     "A",
     "Коли ти їдеш?",
     "Koly ty yidesh? — When are you off?"
    ],
    [
     "B",
     "Я поїду, якщо ти поїдеш.",
     "Ya poidu, yakshcho ty poidesh. — I’ll go if you go."
    ],
    [
     "A",
     "А що, якщо Том не погодиться?",
     "A shcho, yakshcho Tom ne pohodyt’sia? — What if Tom disagrees?"
    ],
    [
     "B",
     "Том може їхати, якщо хоче.",
     "Tom mozhe yikhaty, yakshcho khoche. — Tom may go if he wants."
    ],
    [
     "A",
     "А що якщо я відмовлюся?",
     "A shcho yakshcho ya vidmovliusia? — What if I refuse?"
    ],
    [
     "B",
     "Приходь, якщо зможеш. Якщо піде дощ, зателефонуйте мені.",
     "Prykhod’, yakshcho zmozhesh. Yakshcho pide doshch, zatelefonuite meni. — Come if possible. If it rains, call me (both of you)."
    ]
   ],
   "qs": [
    {
     "q": "Under what condition will B go?",
     "a": [
      "if A goes",
      "if A goes too"
     ]
    },
    {
     "q": "What should they do if it rains?",
     "a": [
      "call B",
      "phone B"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Я це зробила: experiences and results",
  "goal": "Say what you have done, have just done, have not done yet and have never done.",
  "can": [
   "I can render English “have done” with the past tense: Ми купили нову автівку.",
   "I can use щойно, ще не and ніколи раніше не.",
   "I can describe a result with a form like зроблена."
  ],
  "words": [
   [
    "щойно",
    "just (a moment ago)",
    "adv",
    "shchoino"
   ],
   [
    "злетів",
    "took off (masculine)",
    "v",
    "zletiv"
   ],
   [
    "зроблена",
    "done (feminine)",
    "adj",
    "zroblena"
   ],
   [
    "бачили",
    "saw, have seen (plural)",
    "v",
    "bachyly"
   ],
   [
    "купили",
    "bought, have bought (plural)",
    "v",
    "kupyly"
   ],
   [
    "виграли",
    "won, have won (plural)",
    "v",
    "vyhraly"
   ],
   [
    "раніше",
    "before, earlier",
    "adv",
    "ranishe"
   ],
   [
    "вчинив",
    "acted, did (masculine)",
    "v",
    "vchynyv"
   ],
   [
    "ніхто",
    "nobody",
    "pron",
    "nikhto"
   ],
   [
    "очікувала",
    "expected (feminine)",
    "v",
    "ochikuvala"
   ],
   [
    "разу",
    "time, occasion (genitive: цього разу “this time”)",
    "n",
    "razu"
   ],
   [
    "затемнення",
    "eclipse",
    "n",
    "zatemnennia"
   ],
   [
    "автівку",
    "car (accusative)",
    "n",
    "avtivku"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: the past, щойно, ще не, ніколи раніше",
   "summary": "**Літак ще не злетів.** means “The plane still hasn’t taken off.”",
   "body": [
    "The attested sentences render English “have done” with the ordinary past tense, usually a perfective verb that names a finished result: **Я це зробила.** “I’ve done it.”, **Ми купили нову автівку.** “We’ve bought a new car.”, **Ми це бачили.** “We have seen it.”",
    "For something that has only just happened, add **щойно** “just”: **Вона щойно пішла.** “She’s just left.”",
    "For something that has not happened yet, use **ще не** with the past: **Літак ще не злетів.** “The plane still hasn’t taken off.” For an experience you have never had, use **ніколи раніше не**: **Я ніколи раніше не бачила затемнення.** “I’ve never seen an eclipse before.” The ending shows the speaker: **бачила**, **очікувала** for a woman, **злетів**, **вчинив** for a masculine subject.",
    "A result can also be described as a state with a form that agrees like an adjective: **Моя робота зроблена.** “My work is done.” (**зроблена** agrees with feminine **робота**). To praise a result, say **Ти добре вчинив.** “You’ve done good.”"
   ],
   "ex": [
    [
     "Я це зробила.",
     "Ya tse zrobyla. — I’ve done it."
    ],
    [
     "Вона щойно пішла.",
     "Vona shchoino pishla. — She’s just left."
    ],
    [
     "Літак ще не злетів.",
     "Litak shche ne zletiv. — The plane still hasn’t taken off."
    ],
    [
     "Ми купили нову автівку.",
     "My kupyly novu avtivku. — We’ve bought a new car."
    ],
    [
     "Я ніколи раніше не бачила затемнення.",
     "Ya nikoly ranishe ne bachyla zatemnennia. — I’ve never seen an eclipse before."
    ],
    [
     "Моя робота зроблена.",
     "Moia robota zroblena. — My work is done."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian (a woman speaking): I’ve done it.",
     [
      "Я це зробила."
     ]
    ],
    [
     "Say in Ukrainian, using щойно: She’s just left.",
     [
      "Вона щойно пішла."
     ]
    ],
    [
     "Say in Ukrainian: The plane still hasn’t taken off.",
     [
      "Літак ще не злетів."
     ]
    ],
    [
     "Say in Ukrainian: We’ve bought a new car.",
     [
      "Ми купили нову автівку."
     ]
    ],
    [
     "Say in Ukrainian (a woman speaking): I’ve never seen an eclipse before.",
     [
      "Я ніколи раніше не бачила затемнення."
     ]
    ],
    [
     "Say in Ukrainian: This time we won.",
     [
      "Цього разу ми виграли."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "В аеропорту",
   "lines": [
    [
     "A",
     "Літак ще не злетів.",
     "Litak shche ne zletiv. — The plane still hasn’t taken off."
    ],
    [
     "B",
     "Я очікувала більшого.",
     "Ya ochikuvala bil’shoho. — I expected more."
    ],
    [
     "A",
     "А де Мері?",
     "A de Meri? — And where is Mary?"
    ],
    [
     "B",
     "Вона щойно пішла.",
     "Vona shchoino pishla. — She’s just left."
    ],
    [
     "A",
     "А Том?",
     "A Tom? — And Tom?"
    ],
    [
     "B",
     "Його ніхто не бачив.",
     "Yoho nikhto ne bachyv. — Nobody’s seen him."
    ]
   ],
   "qs": [
    {
     "q": "Has the plane taken off?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "Where is Mary?",
     "a": [
      "She has just left",
      "She just left"
     ]
    },
    {
     "q": "Who has seen Tom?",
     "a": [
      "Nobody",
      "No one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short update (80–150 words) for a friend: what you have done recently, what has just happened, and what you have never done before.",
   "sub": "A good answer uses past-tense verbs for results (купили, виграли), a result state (зроблена), and ще не or ніколи раніше не.",
   "use": [
    "купили",
    "виграли",
    "зроблена"
   ],
   "model": [
    "Привіт, Оксано! Маю багато новин. Минулого тижня ми купили нову автівку. У суботу ми з братом грали у футбол проти сусідів і цього разу виграли! Моя робота зроблена, тому я нарешті у відпустці. Пишу тобі з аеропорту, бо наш літак ще не злетів. Щойно подзвонила мама й побажала нам гарної дороги. Ми летимо дивитися на затемнення. Я ніколи раніше не бачила затемнення! Я дуже хвилююся, а брат спокійно читає газету. Коли повернуся, покажу тобі всі фотографії. А які новини в тебе?",
    "The model mixes finished results, a result state (зроблена), “not yet”, something that has just happened (щойно) and a never-before experience."
   ]
  }
 },
 {
  "level": "B1",
  "title": "А потім: telling a story in sequence",
  "goal": "Tell a short story in order, moving it on with потім, по тому and нарешті.",
  "can": [
   "I can chain completed past actions with perfective verbs.",
   "I can move a story on with потім, рік по тому, нарешті and врешті-решт.",
   "I can give a cause in a story with тому “so”."
  ],
  "words": [
   [
    "потім",
    "then, afterwards",
    "adv",
    "potim"
   ],
   [
    "спочатку",
    "at first, in the first place",
    "adv",
    "spochatku"
   ],
   [
    "нарешті",
    "finally, at last",
    "adv",
    "nareshti"
   ],
   [
    "врешті-решт",
    "eventually, finally",
    "adv",
    "vreshti-resht"
   ],
   [
    "прокинулася",
    "woke up (feminine)",
    "v",
    "prokynulasia"
   ],
   [
    "вирішив",
    "decided (masculine)",
    "v",
    "vyrishyv"
   ],
   [
    "знайшов",
    "found (masculine)",
    "v",
    "znaishov"
   ],
   [
    "повернув",
    "gave back (masculine)",
    "v",
    "povernuv"
   ],
   [
    "загубила",
    "lost (feminine)",
    "v",
    "zahubyla"
   ],
   [
    "пішки",
    "on foot",
    "adv",
    "pishky"
   ],
   [
    "переповнений",
    "crowded",
    "adj",
    "perepovnenyi"
   ],
   [
    "трамвай",
    "tram",
    "n",
    "tramvai"
   ],
   [
    "намисто",
    "necklace",
    "n",
    "namysto"
   ],
   [
    "побралися",
    "got married (plural)",
    "v",
    "pobralysia"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: потім, по тому, нарешті",
   "summary": "**А потім я прокинулася.** means “Then I woke up.”",
   "body": [
    "A story is a chain of finished actions, so each step is usually a perfective past verb: **Том знайшов намисто, яке загубила Мері.** “Tom found the necklace Mary had lost.” and then **Том повернув його Мері.** “Tom gave it back to Mary.”",
    "**потім** “then, afterwards” moves the story to the next step; a leading **А** ties it to what came before: **А потім я прокинулася.** “Then I woke up.”",
    "After a length of time, **по тому** means “later”: **Рік по тому він відвідав Радянський Союз.** “A year later, he visited the Soviet Union.”",
    "To reach the end of a story, use **нарешті** or **врешті-решт** “finally”: **Нарешті я знайшла роботу.** “Finally, I found a job.”, **Школа врешті-решт закінчилася.** “School is finally over.”",
    "A cause that leads to the next event can be linked with **тому** “so”: **Трамвай був переповнений, тому я вирішив піти пішки.** “The tram was crowded, so I decided to walk.”"
   ],
   "ex": [
    [
     "А потім я прокинулася.",
     "A potim ya prokynulasia. — Then I woke up."
    ],
    [
     "Рік по тому він відвідав Радянський Союз.",
     "Rik po tomu vin vidvidav Radians’kyi Soiuz. — A year later, he visited the Soviet Union."
    ],
    [
     "Нарешті я знайшла роботу.",
     "Nareshti ya znaishla robotu. — Finally, I found a job."
    ],
    [
     "Школа врешті-решт закінчилася.",
     "Shkola vreshti-resht zakinchylasia. — School is finally over."
    ],
    [
     "Трамвай був переповнений, тому я вирішив піти пішки.",
     "Tramvai buv perepovnenyi, tomu ya vyrishyv pity pishky. — The tram was crowded, so I decided to walk."
    ],
    [
     "Том повернув його Мері.",
     "Tom povernuv yoho Meri. — Tom gave it back to Mary."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian (a woman speaking): Then I woke up.",
     [
      "А потім я прокинулася.",
      "Потім я прокинулася."
     ]
    ],
    [
     "Say in Ukrainian: A year later, he visited the Soviet Union.",
     [
      "Рік по тому він відвідав Радянський Союз."
     ]
    ],
    [
     "Say in Ukrainian, using нарешті (a woman speaking): Finally, I found a job.",
     [
      "Нарешті я знайшла роботу."
     ]
    ],
    [
     "Say in Ukrainian, using врешті-решт: School is finally over.",
     [
      "Школа врешті-решт закінчилася."
     ]
    ],
    [
     "Say in Ukrainian (a man speaking): The tram was crowded, so I decided to walk.",
     [
      "Трамвай був переповнений, тому я вирішив піти пішки."
     ]
    ],
    [
     "Say in Ukrainian: Tom gave it back to Mary.",
     [
      "Том повернув його Мері."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "А потім?",
   "lines": [
    [
     "A",
     "Що сталося?",
     "Shcho stalosia? — What happened?"
    ],
    [
     "B",
     "Трамвай був переповнений, тому я вирішив піти пішки.",
     "Tramvai buv perepovnenyi, tomu ya vyrishyv pity pishky. — The tram was crowded, so I decided to walk."
    ],
    [
     "A",
     "А потім?",
     "A potim? — And then?"
    ],
    [
     "B",
     "Том знайшов намисто, яке загубила Мері.",
     "Tom znaishov namysto, yake zahubyla Meri. — Tom found the necklace Mary had lost."
    ],
    [
     "A",
     "І що?",
     "I shcho? — And?"
    ],
    [
     "B",
     "Том повернув його Мері.",
     "Tom povernuv yoho Meri. — Tom gave it back to Mary."
    ],
    [
     "A",
     "Він добре вчинив.",
     "Vin dobre vchynyv. — He did the right thing."
    ]
   ],
   "qs": [
    {
     "q": "Why did B walk?",
     "a": [
      "the tram was crowded",
      "because the tram was crowded"
     ]
    },
    {
     "q": "What did Tom find?",
     "a": [
      "Mary’s necklace",
      "a necklace"
     ]
    },
    {
     "q": "What did Tom do with it?",
     "a": [
      "gave it back to Mary",
      "returned it to Mary"
     ]
    }
   ]
  },
  "text": {
   "title": "Один сон",
   "kind": "Story",
   "paras": [
    [
     "Трамвай був переповнений, тому Том вирішив піти пішки. Том пішов погуляти до парку.",
     "Tramvai buv perepovnenyi, tomu Tom vyrishyv pity pishky. Tom pishov pohuliaty do parku. — The tram was crowded, so Tom decided to walk. Tom went for a walk in the park."
    ],
    [
     "Том знайшов намисто, яке загубила Мері. Том повернув його Мері.",
     "Tom znaishov namysto, yake zahubyla Meri. Tom povernuv yoho Meri. — Tom found the necklace Mary had lost. Tom gave it back to Mary."
    ],
    [
     "Рік по тому Том і Мері побралися. А потім я прокинулася.",
     "Rik po tomu Tom i Meri pobralysia. A potim ya prokynulasia. — A year later, Tom and Mary got married. Then I woke up."
    ]
   ],
   "qs": [
    {
     "q": "How did Tom get to the park?",
     "a": [
      "on foot",
      "he walked"
     ]
    },
    {
     "q": "What happened a year later?",
     "a": [
      "Tom and Mary got married",
      "they got married"
     ]
    },
    {
     "q": "What do we learn in the last sentence?",
     "a": [
      "it was a dream",
      "the narrator woke up"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Пожежа, що лютує: journalistic style",
  "goal": "Read and reproduce the dense sentence patterns of Ukrainian news reports.",
  "can": [
   "I can follow a news lead that packs background into a що clause after the noun.",
   "I can recognise verb-before-subject order that puts the news at the end, and contrast figures with тоді як.",
   "I can write dates with the month in the genitive: 8 липня."
  ],
  "words": [
   [
    "лютує",
    "rages",
    "v",
    "liutuie"
   ],
   [
    "продовжує",
    "continues",
    "v",
    "prodovzhuie"
   ],
   [
    "розширюватись",
    "to expand, spread",
    "v",
    "rozshyriuvatys’"
   ],
   [
    "рятувальним",
    "rescue (dative plural)",
    "adj",
    "riatuval’nym"
   ],
   [
    "заважають",
    "hamper, hinder (plural)",
    "v",
    "zavazhaiut’"
   ],
   [
    "умови",
    "conditions",
    "n",
    "umovy"
   ],
   [
    "опитаних",
    "of those surveyed",
    "n",
    "opytanykh"
   ],
   [
    "вважають",
    "believe, consider (plural)",
    "v",
    "vvazhaiut’"
   ],
   [
    "тоді",
    "then; тоді як “while, whereas”",
    "adv",
    "todi"
   ],
   [
    "кандидати",
    "candidates",
    "n",
    "kandydaty"
   ],
   [
    "представників",
    "representatives (genitive / accusative plural)",
    "n",
    "predstavnykiv"
   ],
   [
    "видатки",
    "expenses, costs",
    "n",
    "vydatky"
   ],
   [
    "національне",
    "national (neuter)",
    "adj",
    "natsional’ne"
   ]
  ],
  "grammar": {
   "title": "News-report style: background clauses, inversion, contrast and dates",
   "summary": "**Пожежа, що вже більше тижня лютує на сході Каліфорнії, продовжує розширюватись.** means “The fire, which has been raging for over a week in eastern California, continues to expand.”",
   "body": [
    "A news lead often packs the background into a clause with **що** placed straight after its noun and closed off by commas: **Пожежа, що вже більше тижня лютує на сході Каліфорнії, продовжує розширюватись.** Note the present **лютує** with **вже більше тижня**: where English says “has been raging for over a week”, Ukrainian uses the present tense plus the duration.",
    "The basic word order of Ukrainian is SVO (WALS), but reports often open with the circumstances and put the subject after the verb, at the end, where the news is: **Крім крихкого льоду, рятувальним роботам заважають екстремальні погодні умови.** “In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.” The subject is **екстремальні погодні умови**; **рятувальним роботам** is a dative object.",
    "Figures are set against each other with **тоді як** “while, whereas”, and “those surveyed” is the genitive plural **опитаних** after a percentage: **…29% опитаних вважають, що Австралія повинна стати республікою якомога швидше, тоді як 31% вважає, що Австралія взагалі не має ставати республікою.**",
    "Reports also state who may do what in neutral, impersonal terms: **Кандидати можуть відряджати представників, щоб спостерігати за кожним етапом процесу.** “Candidates can send representatives to witness every part of the process.” Short neutral statements carry the facts: **Сьогодні національне свято.** “Today is a national holiday.”",
    "In dates the month name follows the day number in the genitive: **8 липня** “on 8 July”; the core word **березня** is likewise the genitive of **березень** “March”."
   ],
   "ex": [
    [
     "Пожежа, що вже більше тижня лютує на сході Каліфорнії, продовжує розширюватись.",
     "Pozhezha, shcho vzhe bil’she tyzhnia liutuie na skhodi Kalifornii, prodovzhuie rozshyriuvatys’. — The fire, which has been raging for over a week in eastern California, continues to expand."
    ],
    [
     "Крім крихкого льоду, рятувальним роботам заважають екстремальні погодні умови.",
     "Krim krykhkoho l’odu, riatuval’nym robotam zavazhaiut’ ekstremal’ni pohodni umovy. — In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "Якщо розглядати категоричні відповіді на опитування, то 29% опитаних вважають, що Австралія повинна стати республікою якомога швидше, тоді як 31% вважає, що Австралія взагалі не має ставати республікою.",
     "Yakshcho rozghliadaty katehorychni vidpovidi na opytuvannia, to 29% opytanykh vvazhaiut’, shcho Avstraliia povynna staty respublikoiu yakomoha shvydshe, todi yak 31% vvazhaie, shcho Avstraliia vzahali ne maie stavaty respublikoiu. — At the extremes of the poll, 29 per cent of those surveyed believe Australia should become a republic as soon as possible, while 31 per cent believe Australia should never become a republic."
    ],
    [
     "Кандидати можуть відряджати представників, щоб спостерігати за кожним етапом процесу.",
     "Kandydaty mozhut’ vidriadzhaty predstavnykiv, shchob sposterihaty za kozhnym etapom protsesu. — Candidates can send representatives to witness every part of the process."
    ],
    [
     "Сьогодні Тімбукту — збідніле місто, хоча має аеропорт і приваблює туристів своєю історією.",
     "S’ohodni Timbuktu — zbidnile misto, khocha maie aeroport i pryvabliuie turystiv svoieiu istoriieiu. — Today, Timbuktu is an impoverished town, although its reputation makes it a tourist attraction, and it has an airport."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian, as a news headline sentence: Today is a national holiday.",
     [
      "Сьогодні національне свято."
     ]
    ],
    [
     "Write in Ukrainian, in news style with a що clause: The fire, which has been raging for over a week in eastern California, continues to expand.",
     [
      "Пожежа, що вже більше тижня лютує на сході Каліфорнії, продовжує розширюватись."
     ]
    ],
    [
     "Say in Ukrainian: We’re cutting our costs.",
     [
      "Ми скорочуємо видатки."
     ]
    ],
    [
     "Write in Ukrainian, putting the subject at the end: In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.",
     [
      "Крім крихкого льоду, рятувальним роботам заважають екстремальні погодні умови."
     ]
    ],
    [
     "Write in Ukrainian: Candidates can send representatives to witness every part of the process.",
     [
      "Кандидати можуть відряджати представників, щоб спостерігати за кожним етапом процесу."
     ]
    ]
   ],
   "mistake": [
    "8 липень",
    "8 липня",
    "In a date the month name after the day number is in the genitive (липня), not the nominative (липень); березня is likewise the genitive of березень."
   ]
  },
  "dialogue": {
   "title": "На головній сторінці",
   "lines": [
    [
     "A",
     "Ви потрапили на головну сторінку.",
     "Vy potrapyly na holovnu storinku. — You made the front page."
    ],
    [
     "B",
     "Ненавиджу несподіванки.",
     "Nenavydzhu nespodivanky. — I hate surprises."
    ],
    [
     "A",
     "Якщо розглядати категоричні відповіді на опитування, то 29% опитаних вважають, що Австралія повинна стати республікою якомога швидше, тоді як 31% вважає, що Австралія взагалі не має ставати республікою.",
     "Yakshcho rozghliadaty katehorychni vidpovidi na opytuvannia, to 29% opytanykh vvazhaiut’, shcho Avstraliia povynna staty respublikoiu yakomoha shvydshe, todi yak 31% vvazhaie, shcho Avstraliia vzahali ne maie stavaty respublikoiu. — At the extremes of the poll, 29 per cent of those surveyed believe Australia should become a republic as soon as possible, while 31 per cent believe Australia should never become a republic."
    ],
    [
     "B",
     "В якомусь сенсі це так.",
     "V yakomus’ sensi tse tak. — In a sense, it is true."
    ],
    [
     "A",
     "Ми на вірному шляху.",
     "My na virnomu shliakhu. — We’re on the right track."
    ],
    [
     "B",
     "Будьте уважні.",
     "Bud’te uvazhni. — Stay alert."
    ]
   ],
   "qs": [
    {
     "q": "Where did B’s report appear?",
     "a": [
      "on the front page",
      "the front page"
     ]
    },
    {
     "q": "What share of those surveyed want a republic as soon as possible?",
     "a": [
      "29%",
      "29 per cent"
     ]
    }
   ]
  },
  "text": {
   "title": "День виборів",
   "kind": "Article",
   "paras": [
    [
     "Якщо розглядати категоричні відповіді на опитування, то 29% опитаних вважають, що Австралія повинна стати республікою якомога швидше, тоді як 31% вважає, що Австралія взагалі не має ставати республікою.",
     "Yakshcho rozghliadaty katehorychni vidpovidi na opytuvannia, to 29% opytanykh vvazhaiut’, shcho Avstraliia povynna staty respublikoiu yakomoha shvydshe, todi yak 31% vvazhaie, shcho Avstraliia vzahali ne maie stavaty respublikoiu. — At the extremes of the poll, 29 per cent of those surveyed believe Australia should become a republic as soon as possible, while 31 per cent believe Australia should never become a republic."
    ],
    [
     "Сьогодні національне свято. Кандидати можуть відряджати представників, щоб спостерігати за кожним етапом процесу.",
     "S’ohodni natsional’ne sviato. Kandydaty mozhut’ vidriadzhaty predstavnykiv, shchob sposterihaty za kozhnym etapom protsesu. — Today is a national holiday. Candidates can send representatives to witness every part of the process."
    ],
    [
     "Ввечері голоси підраховуються волонтерами під пильним керівництвом, з дотриманням певних процедур.",
     "Vvecheri holosy pidrakhovuiut’sia volonteramy pid pyl’nym kerivnytstvom, z dotrymanniam pevnykh protsedur. — In the evening, votes are counted by volunteers under heavy supervision, following specific procedures."
    ]
   ],
   "qs": [
    {
     "q": "What percentage believe Australia should never become a republic?",
     "a": [
      "31%",
      "31 per cent"
     ]
    },
    {
     "q": "Who counts the votes?",
     "a": [
      "volunteers"
     ]
    },
    {
     "q": "When are the votes counted?",
     "a": [
      "in the evening"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Під пильним керівництвом: scientific and administrative registers",
  "goal": "Read and write the noun-heavy, impersonal Ukrainian of science and administration.",
  "can": [
   "I can use nominal phrases such as з дотриманням певних процедур and під пильним керівництвом.",
   "I can express the doer of a -ся passive with the bare instrumental: підраховуються волонтерами.",
   "I can follow scientific description with participles and у тому числі."
  ],
  "words": [
   [
    "зафіксовані",
    "recorded, documented (plural)",
    "adj",
    "zafiksovani"
   ],
   [
    "ритми",
    "rhythms",
    "n",
    "rytmy"
   ],
   [
    "істот",
    "beings (genitive plural)",
    "n",
    "istot"
   ],
   [
    "процедур",
    "procedures (genitive plural)",
    "n",
    "protsedur"
   ],
   [
    "дотриманням",
    "observance, compliance (instrumental)",
    "n",
    "dotrymanniam"
   ],
   [
    "керівництвом",
    "supervision, guidance (instrumental)",
    "n",
    "kerivnytstvom"
   ],
   [
    "підраховуються",
    "are counted",
    "v",
    "pidrakhovuiut’sia"
   ],
   [
    "наслідки",
    "consequences",
    "n",
    "naslidky"
   ],
   [
    "потягне",
    "will entail (потягне за собою)",
    "v",
    "potiahne"
   ],
   [
    "кислота",
    "acid",
    "n",
    "kyslota"
   ],
   [
    "обпекти",
    "to burn",
    "v",
    "obpekty"
   ],
   [
    "спонукає",
    "encourages, prompts",
    "v",
    "sponukaie"
   ],
   [
    "роздумам",
    "reflection (dative plural)",
    "n",
    "rozdumam"
   ],
   [
    "спілкування",
    "communication",
    "n",
    "spilkuvannia"
   ]
  ],
  "grammar": {
   "title": "Specialist register: nominal style and the instrumental agent",
   "summary": "**Голоси підраховуються волонтерами.** means “Votes are counted by volunteers.”",
   "body": [
    "Administrative and scientific prose prefers nouns where everyday speech uses verbs. In **Ввечері голоси підраховуються волонтерами під пильним керівництвом, з дотриманням певних процедур.** English says “following specific procedures”, but Ukrainian says **з дотриманням певних процедур**, literally “with the observance of certain procedures”, and **під пильним керівництвом** “under heavy supervision”.",
    "The same sentence shows a passive with **-ся**: **голоси підраховуються** “votes are counted”. The doer is in the bare instrumental, with no preposition: **волонтерами** “by volunteers”. A B2 sentence shows the same agent marking with a past passive form: **…було зроблене Джоном Ніксоном** “was done by John Nixon”.",
    "Scientific description uses participles and precise listing: **Періодичні ритми, які є не просто відповіддю на зовнішні періодичні фактори, зафіксовані у більшості живих істот, у тому числі у бактерій, грибів, рослин і тварин.** Here **зафіксовані** “documented” is the predicate, and **у тому числі** “including” introduces a list in the genitive after **у**.",
    "Consequences are stated with an infinitive condition that has no subject, which makes it general: **Ба більше, якщо цього не зробити, це потягне за собою серйозні наслідки…** “Moreover, failure to do so has serious consequences…”. **потягне за собою** means “will entail”.",
    "Abstract nouns take the dative after **приділити** “to devote”: **Асинхронне спілкування спонукає приділити час роздумам та реакції на інших.** and **Цим сайтам було приділено багато уваги, особливо у системі освіти.**"
   ],
   "ex": [
    [
     "Ввечері голоси підраховуються волонтерами під пильним керівництвом, з дотриманням певних процедур.",
     "Vvecheri holosy pidrakhovuiut’sia volonteramy pid pyl’nym kerivnytstvom, z dotrymanniam pevnykh protsedur. — In the evening, votes are counted by volunteers under heavy supervision, following specific procedures."
    ],
    [
     "Періодичні ритми, які є не просто відповіддю на зовнішні періодичні фактори, зафіксовані у більшості живих істот, у тому числі у бактерій, грибів, рослин і тварин.",
     "Periodychni rytmy, yaki ye ne prosto vidpoviddiu na zovnishni periodychni faktory, zafiksovani u bil’shosti zhyvykh istot, u tomu chysli u bakterii, hrybiv, roslyn i tvaryn. — Periodic rhythms, which are not simply responses to external periodic cues, have been documented for most living beings, including bacteria, fungi, plants, and animals."
    ],
    [
     "Ба більше, якщо цього не зробити, це потягне за собою серйозні наслідки: зростання депресії, недоїдання і зрештою смерть.",
     "Ba bil’she, yakshcho ts’oho ne zrobyty, tse potiahne za soboiu seriozni naslidky: zrostannia depresii, nedoidannia i zreshtoiu smert’. — Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death."
    ],
    [
     "Асинхронне спілкування спонукає приділити час роздумам та реакції на інших.",
     "Asynkhronne spilkuvannia sponukaie prydilyty chas rozdumam ta reaktsii na inshykh. — Asynchronous communication encourages time for reflection and reaction to others."
    ],
    [
     "Соляна кислота може обпекти шкіру.",
     "Soliana kyslota mozhe obpekty shkiru. — Hydrochloric acid can burn the skin."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian: Hydrochloric acid can burn the skin.",
     [
      "Соляна кислота може обпекти шкіру."
     ]
    ],
    [
     "Write in Ukrainian, administrative register: In the evening, votes are counted by volunteers under heavy supervision, following specific procedures.",
     [
      "Ввечері голоси підраховуються волонтерами під пильним керівництвом, з дотриманням певних процедур."
     ]
    ],
    [
     "Write in Ukrainian: Asynchronous communication encourages time for reflection and reaction to others.",
     [
      "Асинхронне спілкування спонукає приділити час роздумам та реакції на інших."
     ]
    ],
    [
     "Write in Ukrainian, using приділити: These websites have gotten a lot of attention, especially in the education setting.",
     [
      "Цим сайтам було приділено багато уваги, особливо у системі освіти."
     ]
    ],
    [
     "Write in Ukrainian, starting with Ба більше: Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death.",
     [
      "Ба більше, якщо цього не зробити, це потягне за собою серйозні наслідки: зростання депресії, недоїдання і зрештою смерть."
     ]
    ]
   ],
   "mistake": [
    "Голоси підраховуються від волонтерів.",
    "Ввечері голоси підраховуються волонтерами під пильним керівництвом, з дотриманням певних процедур.",
    "The doer of a passive is the bare instrumental (волонтерами, as in зроблене Джоном Ніксоном); do not translate English “by” with a preposition."
   ]
  },
  "dialogue": {
   "title": "Процедура",
   "lines": [
    [
     "A",
     "Кандидати можуть відряджати представників, щоб спостерігати за кожним етапом процесу.",
     "Kandydaty mozhut’ vidriadzhaty predstavnykiv, shchob sposterihaty za kozhnym etapom protsesu. — Candidates can send representatives to witness every part of the process."
    ],
    [
     "B",
     "А голоси?",
     "A holosy? — And the votes?"
    ],
    [
     "A",
     "Ввечері голоси підраховуються волонтерами під пильним керівництвом, з дотриманням певних процедур.",
     "Vvecheri holosy pidrakhovuiut’sia volonteramy pid pyl’nym kerivnytstvom, z dotrymanniam pevnykh protsedur. — In the evening, votes are counted by volunteers under heavy supervision, following specific procedures."
    ],
    [
     "B",
     "Це здається добрим планом.",
     "Tse zdaiet’sia dobrym planom. — It seems like a good plan."
    ],
    [
     "A",
     "Мені потрібно, щоб ви підписали ці папери.",
     "Meni potribno, shchob vy pidpysaly tsi papery. — I need you to sign these papers."
    ],
    [
     "B",
     "Дозвольте мені перевірити.",
     "Dozvol’te meni pereviryty. — Let me check."
    ]
   ],
   "qs": [
    {
     "q": "Whom can candidates send?",
     "a": [
      "representatives"
     ]
    },
    {
     "q": "What does A need B to do?",
     "a": [
      "sign the papers",
      "sign these papers"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Надія — це не стратегія: rhetoric and maxims",
  "goal": "Build persuasive, quotable statements for a speech: aphorisms, maxims and rhetorical questions.",
  "can": [
   "I can write verbless noun statements with a dash, including — це: Надія — це не стратегія.",
   "I can state absolute generalisations such as Дурних питань не буває.",
   "I can address one listener or an audience with ніколи не + imperative."
  ],
  "words": [
   [
    "стратегія",
    "strategy",
    "n",
    "stratehiia"
   ],
   [
    "надія",
    "hope",
    "n",
    "nadiia"
   ],
   [
    "необхідність",
    "necessity",
    "n",
    "neobkhidnist’"
   ],
   [
    "винаходу",
    "invention (genitive)",
    "n",
    "vynakhodu"
   ],
   [
    "світи",
    "worlds",
    "n",
    "svity"
   ],
   [
    "відкриває",
    "opens",
    "v",
    "vidkryvaie"
   ],
   [
    "дурних",
    "stupid (genitive plural)",
    "adj",
    "durnykh"
   ],
   [
    "питань",
    "questions (genitive plural)",
    "n",
    "pytan’"
   ],
   [
    "буває",
    "happens, there is (as a rule)",
    "v",
    "buvaie"
   ],
   [
    "неминуча",
    "inevitable (feminine)",
    "adj",
    "nemynucha"
   ],
   [
    "помилки",
    "mistakes",
    "n",
    "pomylky"
   ],
   [
    "бійся",
    "be afraid (imperative, singular)",
    "v",
    "biisia"
   ],
   [
    "довіряйте",
    "trust (imperative, plural or formal)",
    "v",
    "doviriaite"
   ],
   [
    "ворогові",
    "enemy (dative)",
    "n",
    "vorohovi"
   ]
  ],
  "grammar": {
   "title": "Rhetoric: the dash in noun statements, maxims and rhetorical questions",
   "summary": "**Надія — це не стратегія.** means “Hope is not a strategy.”",
   "body": [
    "In the present tense a statement linking two nouns has no verb “to be”; in writing a dash stands between subject and predicate: **Необхідність — мати винаходу.** “Necessity is the mother of invention.”, **Париж — столиця Франції.** “Paris is the capital of France.” This compact shape is why such lines sound quotable.",
    "Adding **це** before the predicate makes the statement a definition and gives it weight; the dash then comes before **це**: **Надія — це не стратегія.** “Hope is not a strategy.” Compare **…найбільш розповсюджений тип туризму – це те, що люди пов’язують із подорожжю…**",
    "Absolute generalisations persuade by leaving no exception: **Дурних питань не буває.** “There are no stupid questions.” As with **немає**, the negated **не буває** puts what does not exist in the genitive (**дурних питань**). **Смерть неминуча.** “Death is inescapable.” works the same way with an adjective.",
    "Maxims use **ніколи не** with an ordinary imperative (Ukrainian forms prohibitions from the normal imperative plus the negative, WALS). Choose the form for your audience: one listener, **Ніколи не бійся робити помилки.** “Never be afraid to make mistakes.”; an audience, **Ніколи не довіряйте ворогові.** “Never trust your enemy.”",
    "A rhetorical question with **хіба** expects the listener to agree: **Хіба не ясно?** “Is that not clear?” A bold metaphor can close a speech: **Мова відкриває світи.** “Language opens worlds.”"
   ],
   "ex": [
    [
     "Надія — це не стратегія.",
     "Nadiia — tse ne stratehiia. — Hope is not a strategy."
    ],
    [
     "Необхідність — мати винаходу.",
     "Neobkhidnist’ — maty vynakhodu. — Necessity is the mother of invention."
    ],
    [
     "Дурних питань не буває.",
     "Durnykh pytan’ ne buvaie. — There are no stupid questions."
    ],
    [
     "Ніколи не бійся робити помилки.",
     "Nikoly ne biisia robyty pomylky. — Never be afraid to make mistakes."
    ],
    [
     "Ніколи не довіряйте ворогові.",
     "Nikoly ne doviriaite vorohovi. — Never trust your enemy."
    ],
    [
     "Мова відкриває світи.",
     "Mova vidkryvaie svity. — Language opens worlds."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian, with це: Hope is not a strategy.",
     [
      "Надія — це не стратегія."
     ]
    ],
    [
     "Say the Ukrainian proverb: Necessity is the mother of invention.",
     [
      "Необхідність — мати винаходу."
     ]
    ],
    [
     "Say in Ukrainian: There are no stupid questions.",
     [
      "Дурних питань не буває."
     ]
    ],
    [
     "Say in Ukrainian, to one listener: Never be afraid to make mistakes.",
     [
      "Ніколи не бійся робити помилки."
     ]
    ],
    [
     "Say in Ukrainian, to an audience: Never trust your enemy.",
     [
      "Ніколи не довіряйте ворогові."
     ]
    ],
    [
     "Say in Ukrainian: Language opens worlds.",
     [
      "Мова відкриває світи."
     ]
    ]
   ],
   "mistake": [
    "Надія це не стратегія.",
    "Надія — це не стратегія.",
    "When a noun subject is linked to a noun predicate by це, written Ukrainian puts a dash before це, as in тип туризму – це те, що…"
   ]
  },
  "dialogue": {
   "title": "Перед виступом",
   "lines": [
    [
     "A",
     "Дозвольте мені висловитися.",
     "Dozvol’te meni vyslovytysia. — Let me talk."
    ],
    [
     "B",
     "Будь ласка, говори якомога чіткіше.",
     "Bud’ laska, hovory yakomoha chitkishe. — Please speak as clearly as possible."
    ],
    [
     "A",
     "Мова відкриває світи. Дурних питань не буває.",
     "Mova vidkryvaie svity. Durnykh pytan’ ne buvaie. — Language opens worlds. There are no stupid questions."
    ],
    [
     "B",
     "Це здається добрим планом.",
     "Tse zdaiet’sia dobrym planom. — It seems like a good plan."
    ],
    [
     "A",
     "Надія — це не стратегія. Ніколи не бійся робити помилки.",
     "Nadiia — tse ne stratehiia. Nikoly ne biisia robyty pomylky. — Hope is not a strategy. Never be afraid to make mistakes."
    ],
    [
     "B",
     "В якомусь сенсі ти маєш рацію.",
     "V yakomus’ sensi ty maiesh ratsiiu. — In a sense, you are right."
    ],
    [
     "A",
     "Я тут, щоб спробувати перемогти.",
     "Ya tut, shchob sprobuvaty peremohty. — I am here to try to win."
    ]
   ],
   "qs": [
    {
     "q": "What does B ask A to do?",
     "a": [
      "speak as clearly as possible",
      "speak clearly"
     ]
    },
    {
     "q": "How does B react to the line about hope?",
     "a": [
      "B partly agrees",
      "says A is right in a sense"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write the opening of a short speech (80–150 words) welcoming new members to a language club. Persuade them to speak without fear.",
   "sub": "A good answer uses at least one noun statement with a dash, an absolute generalisation, a maxim with ніколи не and a closing line of purpose.",
   "use": [
    "стратегія",
    "необхідність",
    "помилки"
   ],
   "model": [
    "Дорогі друзі! Вітаю вас у нашому мовному клубі. Мова відкриває світи, але ці двері не відчиняються самі. Можна роками чекати дня, коли ми заговоримо без жодної помилки. Такого дня не буває. Надія — це не стратегія. Стратегія — це говорити вже сьогодні, тими словами, які ми маємо. Кажуть, що необхідність — мати винаходу. Тож коли забудете слово, покажіть його руками, намалюйте або придумайте нове! Дурних питань не буває, є лише питання, яких ніхто не поставив. Ніколи не бійтеся робити помилки: кожна з них означає, що ви спробували сказати більше, ніж учора. Я теж колись боявся і мовчав, і мені досі шкода того часу. Ми тут не для того, щоб говорити ідеально. Ми тут, щоб говорити.",
    "The model alternates dash statements, absolute generalisations and a maxim with ніколи не, and closes with a statement of purpose built on two parallel sentences."
   ]
  }
 }
]);
