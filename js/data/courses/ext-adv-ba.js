import { advBlock } from './_adv.js';

// Bashkir B1–C2 depth block: 12 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BA = advBlock('ba', 15, [
 {
  "level": "A1",
  "title": "Түгел and -ма-: saying no",
  "goal": "Say what someone is not and what they do not do.",
  "can": [
   "Negate a noun with түгел: Табип түгелмен",
   "Negate a verb with -ма- / -мә-: ашамайҙар, теләмәйем, яҙманым"
  ],
  "words": [
   [
    "түгел",
    "not (negates a noun or adjective)",
    "particle",
    "tügel"
   ],
   [
    "проблема",
    "problem",
    "n",
    "problema"
   ],
   [
    "яҙыу",
    "handwriting, writing",
    "n",
    "yaðıw"
   ],
   [
    "икейөҙлө",
    "hypocrite",
    "n",
    "ikeyöðlö"
   ],
   [
    "бесәй",
    "cat",
    "n",
    "besäy"
   ],
   [
    "банан",
    "banana",
    "n",
    "banan"
   ],
   [
    "ашамайҙар",
    "they do not eat",
    "v",
    "aşamayðar"
   ],
   [
    "теләмәйем",
    "I do not want",
    "v",
    "telämäyem"
   ],
   [
    "яҙманым",
    "I did not write",
    "v",
    "yaðmanım"
   ],
   [
    "үлмәйәсәкмен",
    "I will not die",
    "v",
    "ülmäyäsäkmen"
   ],
   [
    "мәктәп",
    "school",
    "n",
    "mäktäp"
   ],
   [
    "ашнаҡсы",
    "cook",
    "n",
    "aşnaqsı"
   ]
  ],
  "grammar": {
   "title": "Negation with түгел and -ма- / -мә-",
   "summary": "Табип түгелмен means \"I'm not a doctor\": түгел comes after the noun it denies.",
   "body": [
    "To say that something **is not** something, put **түгел** after the noun or adjective: **Был уның яҙыуы түгел** (This is not his handwriting) and **Был беҙҙең проблема түгел** (The problem isn't ours).",
    "The person can be marked on **түгел** itself: in **Табип түгелмен** (I'm not a doctor) the ending **-мен** means \"I\". When the pronoun is said, the attested sentence **Мин икейөҙлө түгел** (I'm not a hypocrite) has no ending.",
    "Verbs are not negated with a separate word: Bashkir puts a negative suffix on the verb, **-ма- / -мә-**, straight after the stem. **Бесәйҙәр банан ашамайҙар** (Cats don't eat bananas) has аша- \"eat\" + **-ма-**; compare **теләй** \"wants\" in **Ул китапты уҡырға теләй** with **теләмәйем** \"I don't want\" in **Мин быңа ҡул ҡуйырға теләмәйем**.",
    "The same suffix works in every tense, before the tense ending: past **яҙманым** in **Был һөйләмде мин яҙманым** (It wasn't me who wrote this sentence; compare **яҙҙы** \"wrote\"), future **үлмәйәсәкмен** in **Мин үлмәйәсәкмен** (I won't die)."
   ],
   "ex": [
    [
     "Табип түгелмен.",
     "Tabip tügelmen. — I'm not a doctor."
    ],
    [
     "Был уның яҙыуы түгел.",
     "Bıl unıñ yaðıwı tügel. — This is not his handwriting."
    ],
    [
     "Бесәйҙәр банан ашамайҙар.",
     "Besäyðär banan aşamayðar. — Cats don't eat bananas."
    ],
    [
     "Мин быңа ҡул ҡуйырға теләмәйем.",
     "Min bıña qul quyırğa telämäyem. — I don't want to sign it."
    ],
    [
     "Был һөйләмде мин яҙманым.",
     "Bıl höylämde min yaðmanım. — It wasn't me who wrote this sentence."
    ],
    [
     "Мин үлмәйәсәкмен.",
     "Min ülmäyäsäkmen. — I won't die."
    ]
   ],
   "drills": [
    [
     "Say in Bashkir: I'm not a doctor (one word for \"not a doctor-I\").",
     [
      "Табип түгелмен."
     ]
    ],
    [
     "Say in Bashkir: The problem isn't ours.",
     [
      "Был беҙҙең проблема түгел."
     ]
    ],
    [
     "Say in Bashkir: Cats don't eat bananas.",
     [
      "Бесәйҙәр банан ашамайҙар."
     ]
    ],
    [
     "Say in Bashkir: I don't want to go to school.",
     [
      "Минең мәктәпкә барғым килмәй."
     ]
    ],
    [
     "Say in Bashkir, with the pronoun мин: I'm not a hypocrite.",
     [
      "Мин икейөҙлө түгел."
     ]
    ],
    [
     "Say in Bashkir: This is not his handwriting.",
     [
      "Был уның яҙыуы түгел."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who wrote this?",
   "lines": [
    [
     "A",
     "Был һөйләмде кем яҙҙы?",
     "Bıl höylämde kem yaððı? — Who wrote this sentence?"
    ],
    [
     "B",
     "Был һөйләмде мин яҙманым.",
     "Bıl höylämde min yaðmanım. — It wasn't me who wrote this sentence."
    ],
    [
     "A",
     "Был уның яҙыуы түгел.",
     "Bıl unıñ yaðıwı tügel. — This is not his handwriting."
    ],
    [
     "B",
     "Был беҙҙең проблема түгел.",
     "Bıl beððeñ problema tügel. — The problem isn't ours."
    ],
    [
     "A",
     "Миңә уны уҡырға кәрәк.",
     "Miñä unı uqırğa käräk. — I've got to read it."
    ],
    [
     "B",
     "Мин беренсе тәржемәне генә уҡыным.",
     "Min berense tärjemäne genä uqınım. — I read only the first translation."
    ]
   ],
   "qs": [
    {
     "q": "Did speaker B write the sentence?",
     "a": [
      "No",
      "No, B did not"
     ]
    },
    {
     "q": "Whose handwriting is it, according to A?",
     "a": [
      "Not his",
      "It is not his handwriting"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short self-introduction that says what your job is, what you are not, and one thing you do not want to do.",
   "sub": "A good answer states a job with булып эшләйем, uses түгел at least twice and one verb with -ма- / -мә-.",
   "use": [
    "түгел",
    "икейөҙлө",
    "мәктәп"
   ],
   "model": [
    "Мин ашнаҡсы булып эшләйем. Табип түгелмен. Мин икейөҙлө түгел. Минең мәктәпкә барғым килмәй. Мин китап уҡырға яратам.",
    "The model pairs a job statement with two different uses of түгел and a negated wish (килмәй)."
   ]
  }
 },
 {
  "level": "A1",
  "title": "Questions: -мы / -ме, кем, ҡайҙа, нисә",
  "goal": "Ask yes/no questions and questions with who, where, how many and what kind.",
  "can": [
   "Ask a yes/no question with -мы / -ме: Ҡыҙымды күрҙеңме?",
   "Ask with кем, ҡайҙа, нисә and ниндәй"
  ],
  "words": [
   [
    "кем",
    "who",
    "n",
    "kem"
   ],
   [
    "ҡайҙа",
    "where",
    "adv",
    "qayða"
   ],
   [
    "нисә",
    "how many",
    "adv",
    "nisä"
   ],
   [
    "ниндәй",
    "what kind of, which",
    "adj",
    "nindäy"
   ],
   [
    "ҡыҙ",
    "girl, daughter",
    "n",
    "qıð"
   ],
   [
    "һүрәт",
    "picture",
    "n",
    "hürät"
   ],
   [
    "магазин",
    "shop, store",
    "n",
    "magazin"
   ],
   [
    "сәғәт",
    "hour, o'clock",
    "n",
    "säğät"
   ],
   [
    "валюта",
    "currency",
    "n",
    "valyuta"
   ],
   [
    "ябыла",
    "closes",
    "v",
    "yabıla"
   ],
   [
    "һөйләм",
    "sentence",
    "n",
    "höyläm"
   ],
   [
    "ярҙам",
    "help",
    "n",
    "yarðam"
   ]
  ],
  "grammar": {
   "title": "Questions with -мы / -ме and question words",
   "summary": "Ҡыҙымды күрҙеңме? means \"Did you see my daughter?\": -ме turns the statement into a question.",
   "body": [
    "Yes/no questions use a question particle, written joined to the end of the verb: **-мы / -ме**. **Ҡыҙымды күрҙеңме?** (Did you see my daughter?) is **күрҙең** \"you saw\" + **-ме**; said politely or to several people it is **Ҡыҙымды күрҙегеҙме?**",
    "The particle comes last, after the tense ending: **Европа Францияға ярҙам итәсәкме?** (Will Europe help France?) is the future **итәсәк** + **-ме**. A back-vowel word takes **-мы**, as in the tag **шулаймы?** \"isn't it so?\".",
    "Question words stand where the answer would stand, and the verb stays at the end: **Был һөйләмде кем яҙҙы?** (Who wrote this sentence?), **Атайың ҡайҙа эшләй?** (Where does your father work?).",
    "**Нисә** \"how many\" is followed by a noun without a plural ending: **Был һүрәттә нисә ҡыҙ бар?** (How many girls are there in this picture?). With the locative ending it asks the hour: **Магазин сәғәт нисәлә ябыла?** (What time does the store close?). **Ниндәй** asks \"which, what kind\": **Англияла ниндәй валюта ҡулланыла?**"
   ],
   "ex": [
    [
     "Ҡыҙымды күрҙеңме?",
     "Qıðımdı kürðeñme? — Did you see my daughter?"
    ],
    [
     "Европа Францияға ярҙам итәсәкме?",
     "Yevropa Frantsiyağa yarðam itäsäkme? — Will Europe help France?"
    ],
    [
     "Атайың ҡайҙа эшләй?",
     "Atayıñ qayða eşläy? — Where does your father work?"
    ],
    [
     "Был һүрәттә нисә ҡыҙ бар?",
     "Bıl hürättä nisä qıð bar? — How many girls are there in this picture?"
    ],
    [
     "Магазин сәғәт нисәлә ябыла?",
     "Magazin säğät nisälä yabıla? — What time does the store close?"
    ],
    [
     "Англияла ниндәй валюта ҡулланыла?",
     "Angliyala nindäy valyuta qullanıla? — What currency do you use in England?"
    ]
   ],
   "drills": [
    [
     "Ask a friend in Bashkir: Did you see my daughter?",
     [
      "Ҡыҙымды күрҙеңме?"
     ]
    ],
    [
     "Ask politely (or ask several people): Did you see my daughter?",
     [
      "Ҡыҙымды күрҙегеҙме?"
     ]
    ],
    [
     "Ask in Bashkir: Where does your father work?",
     [
      "Атайың ҡайҙа эшләй?"
     ]
    ],
    [
     "Ask in Bashkir: Who wrote this sentence?",
     [
      "Был һөйләмде кем яҙҙы?"
     ]
    ],
    [
     "Ask in Bashkir: How many girls are there in this picture?",
     [
      "Был һүрәттә нисә ҡыҙ бар?",
      "Бу һүрәттә нисә ҡыҙ бар?"
     ]
    ],
    [
     "Ask in Bashkir: What time does the store close?",
     [
      "Магазин сәғәт нисәлә ябыла?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Questions in class",
   "lines": [
    [
     "A",
     "Был һөйләмде кем яҙҙы?",
     "Bıl höylämde kem yaððı? — Who wrote this sentence?"
    ],
    [
     "B",
     "Мэри. Мэри - китап ҡорто.",
     "Meri. Meri - kitap qorto. — Mary. Mary is a bookworm."
    ],
    [
     "A",
     "Атайың ҡайҙа эшләй?",
     "Atayıñ qayða eşläy? — Where does your father work?"
    ],
    [
     "B",
     "Ул ашнаҡсы булып эшләй.",
     "Ul aşnaqsı bulıp eşläy. — He works as a cook."
    ],
    [
     "A",
     "Был һүрәттә нисә ҡыҙ бар?",
     "Bıl hürättä nisä qıð bar? — How many girls are there in this picture?"
    ],
    [
     "B",
     "Ике. Ул – Лори, ә ул – Эмили.",
     "Ike. Ul – Lori, ä ul – Emili. — Two. She's Laurie, and she's Emily."
    ]
   ],
   "qs": [
    {
     "q": "Who wrote the sentence?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "What is B's father's job?",
     "a": [
      "A cook",
      "He is a cook",
      "cook"
     ]
    },
    {
     "q": "How many girls are in the picture?",
     "a": [
      "Two",
      "2"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Instructions: уйлағыҙ, онотмағыҙ, ашыҡма",
  "goal": "Give instructions and warnings to one person or to a group.",
  "can": [
   "Tell a friend not to do something: Ашыҡма",
   "Give polite or plural instructions with -ығыҙ / -егеҙ and -мағыҙ: уйлағыҙ, онотмағыҙ"
  ],
  "words": [
   [
    "ашыҡма",
    "don't rush",
    "phrase",
    "aşıqma"
   ],
   [
    "уйлағыҙ",
    "think (polite or plural)",
    "v",
    "uylağıð"
   ],
   [
    "тырышығыҙ",
    "try (polite or plural)",
    "v",
    "tırışığıð"
   ],
   [
    "онотмағыҙ",
    "don't forget (polite or plural)",
    "v",
    "onotmağıð"
   ],
   [
    "боҙмағыҙ",
    "don't spoil (polite or plural)",
    "v",
    "boðmağıð"
   ],
   [
    "ышанығыҙ",
    "be sure, believe (polite or plural)",
    "v",
    "ışanığıð"
   ],
   [
    "ҡарағыҙ",
    "try, look (polite or plural)",
    "v",
    "qarağıð"
   ],
   [
    "иғтибар",
    "attention",
    "n",
    "iğtibar"
   ],
   [
    "кәңәш",
    "advice",
    "n",
    "käñäş"
   ],
   [
    "урын",
    "place",
    "n",
    "urın"
   ],
   [
    "һаҡ булығыҙ",
    "be careful",
    "phrase",
    "haq bulığıð"
   ],
   [
    "ҡағиҙә",
    "rule",
    "n",
    "qağiðä"
   ]
  ],
  "grammar": {
   "title": "Giving instructions: imperative and prohibitive",
   "summary": "Ашыҡма means \"Don't rush\": the bare verb stem is a command and -ма forbids.",
   "body": [
    "To one person you know well, the bare verb stem is the command, and **-ма / -мә** added to it forbids the action: **Ашыҡма** \"Don't rush\" is ашыҡ- \"hurry\" + **-ма** (compare **Беҙ ашығабыҙ** \"We're in a hurry\"). This matches the documented pattern for Bashkir: the prohibitive is the normal imperative plus the normal negative.",
    "To several people, or politely to one, add **-ығыҙ / -егеҙ / -оғоҙ** after a consonant and **-ғыҙ / -геҙ** after a vowel: **тырышығыҙ** \"try\", **ышанығыҙ** \"be sure\", **тотоғоҙ** \"keep\", **уйлағыҙ** \"think\", **ҡарағыҙ** \"try\". You already know one: **һау булығыҙ**.",
    "The polite prohibitive puts **-ма- / -мә-** before that ending: **онотмағыҙ** \"don't forget\", **боҙмағыҙ** \"don't spoil\", as in **Ҡоролмаларға билдәләр ҡуйып йәки граффити сыймаҡлап, был урынды боҙмағыҙ** (Do not deface the site by marking or scratching graffiti into structures).",
    "In compound verbs made with **ит-** the ending goes on **ит-**: **иғтибар итегеҙ** \"pay attention\", as in **... хәүефһеҙлек буйынса киҫәтеүҙәргә ныҡ иғтибар итегеҙ** (pay close attention to safety warnings)."
   ],
   "ex": [
    [
     "Ашыҡма.",
     "Aşıqma. — Don't rush."
    ],
    [
     "Йәйәүлеләр маршрутына оҡшаш саңғы маршруты хаҡында уйлағыҙ.",
     "Yäyäwlelär marşrutına oqşaş sañğı marşrutı xaqında uylağıð. — Think of the skiing route as of a similar hiking route."
    ],
    [
     "Ҡоролмаларға билдәләр ҡуйып йәки граффити сыймаҡлап, был урынды боҙмағыҙ.",
     "Qorolmalarğa bildälär quyıp yäki graffiti sıymaqlap, bıl urındı boðmağıð. — Do not deface the site by marking or scratching graffiti into structures."
    ],
    [
     "Шулай да администрацияның кәңәшен тотоғоҙ, бөтә күрһәтмәләргә буйһоноғоҙ, хәүефһеҙлек буйынса киҫәтеүҙәргә ныҡ иғтибар итегеҙ.",
     "Şulay da administratsiyanıñ käñäşen totoğoð, bötä kürhätmälärgä buyhonoğoð, xäwyefheðlek buyınsa kiśätewðärgä nıq iğtibar itegeð. — Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "Теләгегеҙ бар икән, ниндәйҙер һут йә смузи яһап ҡарағыҙ.",
     "Telägegeð bar ikän, nindäyðer hut yä smuzi yahap qarağıð. — If you're feeling more adventurous, try making some juice or a smoothie."
    ]
   ],
   "drills": [
    [
     "Tell a friend in Bashkir: Don't rush.",
     [
      "Ашыҡма."
     ]
    ],
    [
     "Tell a group in Bashkir: Don't forget!",
     [
      "Онотмағыҙ!"
     ]
    ],
    [
     "Tell a group in Bashkir: Be careful!",
     [
      "Һаҡ булығыҙ!"
     ]
    ],
    [
     "Tell visitors in Bashkir: Don't spoil this place.",
     [
      "Был урынды боҙмағыҙ."
     ]
    ],
    [
     "Tell a group in Bashkir: Keep it in mind! (lit. hold it in your memory)",
     [
      "Иҫегеҙҙә тотоғоҙ!"
     ]
    ],
    [
     "Say politely in Bashkir: Rest assured of that.",
     [
      "Шуға ышанығыҙ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the site",
   "lines": [
    [
     "A",
     "Хәйерле иртә! Был урынды боҙмағыҙ.",
     "Xäyerle irtä! Bıl urındı boðmağıð. — Good morning! Please don't spoil this place."
    ],
    [
     "B",
     "Рәхмәт! Беҙ ашығабыҙ. Ниндәй ҡағиҙәләр бар?",
     "Räxmät! Beð aşığabıð. Nindäy qağiðälär bar? — Thanks! We're in a hurry. What rules are there?"
    ],
    [
     "A",
     "Хәүефһеҙлек буйынса киҫәтеүҙәргә ныҡ иғтибар итегеҙ.",
     "Xäwyefheðlek buyınsa kiśätewðärgä nıq iğtibar itegeð. — Pay close attention to safety warnings."
    ],
    [
     "B",
     "Тағы берәй нәмә?",
     "Tağı beräy nämä? — Anything else?"
    ],
    [
     "A",
     "Һаҡ булығыҙ! Иҫегеҙҙә тотоғоҙ.",
     "Haq bulığıð! Iśegeððä totoğoð. — Be careful! Keep it in mind."
    ],
    [
     "B",
     "Рәхмәт! Һау булығыҙ!",
     "Räxmät! Haw bulığıð! — Thanks! Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "What must the visitors not do to the place?",
     "a": [
      "Spoil it",
      "Damage it",
      "Deface it"
     ]
    },
    {
     "q": "What should they pay close attention to?",
     "a": [
      "Safety warnings",
      "The safety warnings"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a sign for visitors to a historic site, telling them politely not to deface the site by scratching graffiti.",
    "criteria": [
     "Uses the polite prohibitive ending -ғыҙ",
     "Includes the negative -ма-",
     "Says not to deface the site"
    ],
    "model": [
     "Ҡоролмаларға билдәләр ҡуйып йәки граффити сыймаҡлап, был урынды боҙмағыҙ.",
     "Do not deface the site by marking or scratching graffiti into structures."
    ],
    "evidence": [
     "Ҡоролмаларға билдәләр ҡуйып йәки граффити сыймаҡлап, был урынды боҙмағыҙ.",
     "Do not deface the site by marking or scratching graffiti into structures."
    ]
   },
   {
    "prompt": "You tell a close friend, who is hurrying around, not to rush.",
    "criteria": [
     "Uses the bare verb stem with -ма",
     "Does not add the polite ending",
     "Says not to rush"
    ],
    "model": [
     "Ашыҡма.",
     "Don't rush."
    ],
    "evidence": [
     "Ашыҡма.",
     "Don't rush."
    ]
   }
  ]
 },
 {
  "level": "A2",
  "title": "Describing places: донъяның иң бейек бинаһы",
  "goal": "Describe where you live and what places and things are like.",
  "can": [
   "Put an adjective before its noun: иҫке ил, матур ҡала",
   "Link possessor and possessed: донъяның … бинаһы, Минең өйөм"
  ],
  "words": [
   [
    "иҫке",
    "old",
    "adj",
    "iśke"
   ],
   [
    "матур",
    "beautiful",
    "adj",
    "matur"
   ],
   [
    "бейек",
    "tall, high",
    "adj",
    "beyek"
   ],
   [
    "бина",
    "building",
    "n",
    "bina"
   ],
   [
    "ауыл",
    "village",
    "n",
    "awıl"
   ],
   [
    "машина",
    "car",
    "n",
    "maşina"
   ],
   [
    "велосипед",
    "bicycle",
    "n",
    "velosiped"
   ],
   [
    "тапшырыу",
    "gear",
    "n",
    "tapşırıw"
   ],
   [
    "донъя",
    "world",
    "n",
    "donya"
   ],
   [
    "дин",
    "religion",
    "n",
    "din"
   ],
   [
    "әлифба",
    "alphabet",
    "n",
    "älifba"
   ],
   [
    "хәреф",
    "letter (of the alphabet)",
    "n",
    "xäref"
   ]
  ],
  "grammar": {
   "title": "Genitive and possessive: describing people, places and things",
   "summary": "Минең өйөм ошо ауылда means \"My house is in this village\": минең + өй + -өм.",
   "body": [
    "An adjective stands before its noun and never changes; case endings go on the noun only: **иҫке ил** \"an old country\" in **Греция иҫке ил**, and **матур ҡалала** \"in a beautiful city\" in **Беҙ матур ҡалала йәшәйбеҙ**. A simple description needs no verb \"to be\".",
    "The possessor comes first with a genitive ending (**-ның / -нең / -дың / -тың / -ҙың / -ҙең**), and the possessed noun takes a possessive ending (**-ы / -е / -һы / -һе**): **донъяның ... бинаһы** \"the world's building\" in **Бурдж-Хәлифә әле донъяның иң бейек бинаһы**; **Рәсәйҙең Силәбе ҡалаһында** \"in Russia's city of Chelyabinsk\".",
    "For \"my\", use **минең** and the ending **-ым / -ем / -өм / -м**: **Минең өйөм ошо ауылда** (My house is in this village), **Минең ҙур машинам бар** (I have a big car). With **бар** this is how Bashkir says \"have\": **Минең велосипедтың өс тапшырыуы бар** (My bike has three gears).",
    "Between two nouns a dash can stand for \"is\": **Молдовала төп дин – православие христианлығы** (The major religion in Moldova is Orthodox Christianity). Numbers come before a singular noun: **Эсперанто әлифбаһында егерме һигеҙ хәреф бар**."
   ],
   "ex": [
    [
     "Греция иҫке ил.",
     "Gretsiya iśke il. — Greece is an old country."
    ],
    [
     "Беҙ матур ҡалала йәшәйбеҙ.",
     "Beð matur qalala yäşäybeð. — We live in a beautiful city."
    ],
    [
     "Бурдж-Хәлифә әле донъяның иң бейек бинаһы.",
     "Burdj-Xälifä äle donyanıñ iñ beyek binahı. — Burj Khalifa is currently the tallest skyscraper in the world."
    ],
    [
     "Минең өйөм ошо ауылда.",
     "Mineñ öyöm oşo awılda. — My house is in this village."
    ],
    [
     "Эсперанто әлифбаһында егерме һигеҙ хәреф бар.",
     "Esperanto älifbahında yegerme higeð xäref bar. — The Esperanto alphabet has 28 letters."
    ],
    [
     "Молдовала төп дин – православие христианлығы.",
     "Moldovala töp din – pravoslaviye xristianlığı. — The major religion in Moldova is Orthodox Christianity."
    ]
   ],
   "drills": [
    [
     "Say in Bashkir: Greece is an old country.",
     [
      "Греция иҫке ил."
     ]
    ],
    [
     "Say in Bashkir: We live in a beautiful city.",
     [
      "Беҙ матур ҡалала йәшәйбеҙ."
     ]
    ],
    [
     "Say in Bashkir: My house is in this village.",
     [
      "Минең өйөм ошо ауылда."
     ]
    ],
    [
     "Say in Bashkir: I have a big car.",
     [
      "Минең ҙур машинам бар."
     ]
    ],
    [
     "Say in Bashkir: My bike has three gears.",
     [
      "Минең велосипедтың өс тапшырыуы бар.",
      "Велосипедымдың өс тапшырыуы бар.",
      "Минең велосипедта өс тапшырыу бар."
     ]
    ],
    [
     "Say in Bashkir: The Esperanto alphabet has 28 letters (write the number as a word).",
     [
      "Эсперанто әлифбаһында егерме һигеҙ хәреф бар."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where do you live?",
   "lines": [
    [
     "A",
     "Һеҙ ҡайҙа йәшәйһегеҙ?",
     "Heð qayða yäşäyhegeð? — Where do you live?"
    ],
    [
     "B",
     "Беҙ матур ҡалала йәшәйбеҙ. Ә һеҙ?",
     "Beð matur qalala yäşäybeð. Ä heð? — We live in a beautiful city. And you?"
    ],
    [
     "A",
     "Минең өйөм ошо ауылда.",
     "Mineñ öyöm oşo awılda. — My house is in this village."
    ],
    [
     "B",
     "Был ауыл бик матур!",
     "Bıl awıl bik matur! — This village is very beautiful!"
    ],
    [
     "A",
     "Рәхмәт! Ауыл иҫке, ләкин матур.",
     "Räxmät! Awıl iśke, läkin matur. — Thanks! The village is old but beautiful."
    ],
    [
     "B",
     "Беҙҙең ҡала ла иҫке.",
     "Beððeñ qala la iśke. — Our city is old too."
    ]
   ],
   "qs": [
    {
     "q": "Where does B live?",
     "a": [
      "In a beautiful city",
      "In a city"
     ]
    },
    {
     "q": "How does A describe the village?",
     "a": [
      "Old but beautiful"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe where you live and one or two things you own, using adjectives before nouns and минең with possessive endings.",
   "sub": "A good answer says where your home is, describes the place with an adjective, and uses минең … бар at least once.",
   "use": [
    "ауыл",
    "матур",
    "иҫке"
   ],
   "model": [
    "Минең өйөм ошо ауылда. Был ауыл бик матур. Ауыл иҫке, ләкин матур. Минең ҙур машинам бар. Минең велосипедтың өс тапшырыуы бар.",
    "The model moves from place to possessions and uses both possessive ending and genitive (велосипедтың … тапшырыуы)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Feelings and opinions: миңә … тойолдо",
  "goal": "Say how things seem to you, what matters to you and what you like.",
  "can": [
   "Say how something seems with миңә … тойолдо",
   "Say what matters with … өсөн мөһим and what you like with яратам"
  ],
  "words": [
   [
    "тойолдо",
    "seemed",
    "v",
    "toyoldo"
   ],
   [
    "мәғәнәһеҙ",
    "meaningless, senseless",
    "adj",
    "mäğänäheð"
   ],
   [
    "ғәҙелһеҙ",
    "unfair",
    "adj",
    "ğäðelheð"
   ],
   [
    "мөһим",
    "important",
    "adj",
    "möhim"
   ],
   [
    "барыбер",
    "all the same (миңә барыбер: I don't care)",
    "adv",
    "barıber"
   ],
   [
    "шат",
    "glad",
    "adj",
    "şat"
   ],
   [
    "риза",
    "agreeing, in agreement",
    "adj",
    "riza"
   ],
   [
    "яратам",
    "I love, I like",
    "v",
    "yaratam"
   ],
   [
    "яңғырай",
    "sounds",
    "v",
    "yañğıray"
   ],
   [
    "тәбиғийерәк",
    "more natural",
    "adj",
    "täbiğiyeräk"
   ],
   [
    "әлбиттә",
    "certainly, of course",
    "adv",
    "älbittä"
   ],
   [
    "ышанырға",
    "to believe, to trust",
    "v",
    "ışanırğa"
   ]
  ],
  "grammar": {
   "title": "Saying how things seem and what matters to you",
   "summary": "Миңә был мәғәнәһеҙ тойолдо means \"That didn't seem to make sense to me\": the person who feels is in the dative.",
   "body": [
    "With verbs of seeming, the person who has the impression is in the dative: **миңә** \"to me\" + **тойолдо** \"seemed\": **Миңә был мәғәнәһеҙ тойолдо; был, әлбиттә, ғәҙелһеҙ булды** (That didn't seem to make sense to me; it certainly wasn't fair). The same dative appears in **миңә барыбер** \"I don't care\": **Ҡайһы берәүҙәр риза булмаҫҡа мөмкин, ләкин миңә барыбер**.",
    "To say something matters to someone, use **өсөн мөһим** \"important for\", with the possessor form of the pronoun before **өсөн**: **Конфиденциаллек беҙҙең өсөн мөһим** (Privacy is important to us).",
    "**Шат** \"glad\" takes the reason in the dative: **Миңә булышлыҡ итергә әҙер торған кешеләр булыуына мин шат** (I am happy that there are people willing to support me) — **булыуына** is \"to there being\".",
    "**Яратам** \"I love / I like\" takes a person or an infinitive in **-ырға / -ергә**: **Мин һине яратам** (I love you), **Мин китап уҡырға яратам** (I like to read books). **Яңғырай** \"sounds\" gives a judgement: **Тәбиғийерәк яңғырай** (It sounds more natural)."
   ],
   "ex": [
    [
     "Миңә был мәғәнәһеҙ тойолдо; был, әлбиттә, ғәҙелһеҙ булды.",
     "Miñä bıl mäğänäheð toyoldo; bıl, älbittä, ğäðelheð buldı. — That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "Конфиденциаллек беҙҙең өсөн мөһим.",
     "Konfidentsiallek beððeñ ösön möhim. — Privacy is important to us."
    ],
    [
     "Ҡайһы берәүҙәр риза булмаҫҡа мөмкин, ләкин миңә барыбер.",
     "Qayhı beräwðär riza bulmaśqa mömkin, läkin miñä barıber. — Some may not agree, but I don't care."
    ],
    [
     "Миңә булышлыҡ итергә әҙер торған кешеләр булыуына мин шат.",
     "Miñä bulışlıq itergä äðer torğan keşelär bulıwına min şat. — I am happy that there are people willing to support me."
    ],
    [
     "Тәбиғийерәк яңғырай.",
     "Täbiğiyeräk yañğıray. — It sounds more natural."
    ],
    [
     "Мин китап уҡырға яратам.",
     "Min kitap uqırğa yaratam. — I like to read books."
    ]
   ],
   "drills": [
    [
     "Say in Bashkir: That didn't seem to make sense to me.",
     [
      "Миңә был мәғәнәһеҙ тойолдо."
     ]
    ],
    [
     "Say in Bashkir: Privacy is important to us.",
     [
      "Конфиденциаллек беҙҙең өсөн мөһим."
     ]
    ],
    [
     "Say in Bashkir: It sounds more natural.",
     [
      "Тәбиғийерәк яңғырай."
     ]
    ],
    [
     "Say in Bashkir: I like to read books.",
     [
      "Мин китап уҡырға яратам."
     ]
    ],
    [
     "Say in Bashkir: I love you.",
     [
      "Мин һине яратам."
     ]
    ],
    [
     "Say in Bashkir: I don't know who to believe anymore.",
     [
      "Инде кемгә ышанырға ла белмәйем."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two translations",
   "lines": [
    [
     "A",
     "Мин беренсе тәржемәне генә уҡыным.",
     "Min berense tärjemäne genä uqınım. — I read only the first translation."
    ],
    [
     "B",
     "Миңә был мәғәнәһеҙ тойолдо.",
     "Miñä bıl mäğänäheð toyoldo. — That didn't seem to make sense to me."
    ],
    [
     "A",
     "Икенсе тәржемә тәбиғийерәк яңғырай.",
     "Ikense tärjemä täbiğiyeräk yañğıray. — The second translation sounds more natural."
    ],
    [
     "B",
     "Ҡайһы берәүҙәр риза булмаҫҡа мөмкин, ләкин миңә барыбер.",
     "Qayhı beräwðär riza bulmaśqa mömkin, läkin miñä barıber. — Some may not agree, but I don't care."
    ],
    [
     "A",
     "Беҙгә тулы һөйләмдәр кәрәк.",
     "Beðgä tulı höylämdär käräk. — We want complete sentences."
    ],
    [
     "B",
     "Эйе. Был беҙҙең өсөн мөһим.",
     "Eye. Bıl beððeñ ösön möhim. — Yes. This is important to us."
    ]
   ],
   "qs": [
    {
     "q": "Which translation did A read?",
     "a": [
      "Only the first one",
      "The first"
     ]
    },
    {
     "q": "What does A say about the second translation?",
     "a": [
      "It sounds more natural",
      "More natural"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Reasons: арҡаһында, сөнки, шунлыҡтан",
  "goal": "Give a cause and a result, and read a short text that explains why things happen.",
  "can": [
   "Give a cause with noun + арҡаһында and a reason clause with сөнки",
   "State a result with шуға күрә, шунлыҡтан and шуға … шунан"
  ],
  "words": [
   [
    "арҡаһында",
    "because of",
    "prep",
    "arqahında"
   ],
   [
    "сөнки",
    "because",
    "conj",
    "sönki"
   ],
   [
    "шунлыҡтан",
    "therefore, so",
    "conj",
    "şunlıqtan"
   ],
   [
    "балыҡ",
    "fish",
    "n",
    "balıq"
   ],
   [
    "урман",
    "forest",
    "n",
    "urman"
   ],
   [
    "ағас",
    "wood, tree",
    "n",
    "ağas"
   ],
   [
    "йорт",
    "house",
    "n",
    "yort"
   ],
   [
    "тормош",
    "life",
    "n",
    "tormoş"
   ],
   [
    "йылы",
    "warm",
    "adj",
    "yılı"
   ],
   [
    "күл",
    "lake",
    "n",
    "kül"
   ],
   [
    "атама",
    "name",
    "n",
    "atama"
   ],
   [
    "абай",
    "careful",
    "adj",
    "abay"
   ]
  ],
  "grammar": {
   "title": "Cause and result: арҡаһында, сөнки, шунлыҡтан",
   "summary": "Балыҡ … юғары концентрацияһы арҡаһында үлә means \"Fish die because of the high concentration\": арҡаһында follows its noun.",
   "body": [
    "**Арҡаһында** \"because of\" is a postposition (Bashkir uses postpositions, not prepositions): it follows the noun phrase that names the cause. **Балыҡ йыш ҡына һыуҙа токсиндарҙың юғары концентрацияһы арҡаһында үлә** (Fish often die because of the high concentrations of the toxin in the waters).",
    "To give a result, state the fact first and then **шуға күрә** or **шунлыҡтан** \"so, therefore\": **Ҡәнғән ерендә ҙур урмандар булмаған, шуға күрә ағас үтә ҡиммәт булған** (There were no large forests in the land of Canaan, so wood was extremely expensive); **Онега күле лә Волга менән тоташҡан, шунлыҡтан Каспий диңгеҙенән Рәсәй аша әле лә килергә мөмкин**.",
    "Short **шуға** \"so\" can pair with **шунан** \"from there\": **Цивилизация Һинд йылғаһы бассейнында сәскә ата, шуға атамаһын шунан ала** (The civilisation flourished in the basins of the Indus River, so it takes its name from there).",
    "**Сөнки** \"because\" opens a reason clause that comes after the main statement: **... абай булығыҙ, сөнки бик тиҙ хәүефле булып китеүе ихтимал** (take care, because it can become dangerous quickly)."
   ],
   "ex": [
    [
     "Балыҡ йыш ҡына һыуҙа токсиндарҙың юғары концентрацияһы арҡаһында үлә.",
     "Balıq yış qına hıwða toksindarðıñ yuğarı kontsentratsiyahı arqahında ülä. — Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Ҡәнғән ерендә ҙур урмандар булмаған, шуға күрә ағас үтә ҡиммәт булған.",
     "Qänğän yerendä ður urmandar bulmağan, şuğa kürä ağas ütä qimmät bulğan. — There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "Онега күле лә Волга менән тоташҡан, шунлыҡтан Каспий диңгеҙенән Рәсәй аша әле лә килергә мөмкин.",
     "Onega küle lä Volga menän totaşqan, şunlıqtan Kaspiy diñgeðenän Räsäy aşa äle lä kilergä mömkin. — Lake Onega is also connected to the Volga, so coming from the Caspian Sea through Russia is still possible."
    ],
    [
     "Цивилизация Һинд йылғаһы бассейнында сәскә ата, шуға атамаһын шунан ала.",
     "Tsivilizatsiya Hind yılğahı basseynında säskä ata, şuğa atamahın şunan ala. — The civilisation flourished in the basins of the Indus River, so it takes its name from there."
    ],
    [
     "Яҡын Көнсығыштың йылы климатында йорт улай уҡ мөһим булмаған.",
     "Yaqın Könsığıştıñ yılı klimatında yort ulay uq möhim bulmağan. — In the warm climate of the Middle East, the house was not so important."
    ]
   ],
   "drills": [
    [
     "Give the Bashkir postposition meaning \"because of\" (it follows the noun).",
     [
      "арҡаһында"
     ]
    ],
    [
     "Give the Bashkir word meaning \"because\" that opens a reason clause.",
     [
      "сөнки"
     ]
    ],
    [
     "Give the one-word Bashkir connector meaning \"therefore\" used in the sentence about Lake Onega.",
     [
      "шунлыҡтан"
     ]
    ],
    [
     "Say in Bashkir: There were no large forests in the land of Canaan, so wood was extremely expensive.",
     [
      "Ҡәнғән ерендә ҙур урмандар булмаған, шуға күрә ағас үтә ҡиммәт булған."
     ]
    ],
    [
     "Say in Bashkir: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "Балыҡ йыш ҡына һыуҙа токсиндарҙың юғары концентрацияһы арҡаһында үлә."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Why?",
   "lines": [
    [
     "A",
     "Ни өсөн ағас ҡиммәт булған?",
     "Ni ösön ağas qimmät bulğan? — Why was wood expensive?"
    ],
    [
     "B",
     "Ҡәнғән ерендә ҙур урмандар булмаған.",
     "Qänğän yerendä ður urmandar bulmağan. — There were no large forests in the land of Canaan."
    ],
    [
     "A",
     "Ә ни өсөн йорт мөһим булмаған?",
     "Ä ni ösön yort möhim bulmağan? — And why wasn't the house important?"
    ],
    [
     "B",
     "Йәһүд ғаиләһенең күпселек тормошо асыҡ һауала үткән.",
     "Yähüd ğailäheneñ küpselek tormoşo asıq hawala ütkän. — Most of the life of the Hebrew family happened in the open air."
    ],
    [
     "A",
     "Ә балыҡ ни өсөн үлә?",
     "Ä balıq ni ösön ülä? — And why do fish die?"
    ],
    [
     "B",
     "Балыҡ йыш ҡына һыуҙа токсиндарҙың юғары концентрацияһы арҡаһында үлә.",
     "Balıq yış qına hıwða toksindarðıñ yuğarı kontsentratsiyahı arqahında ülä. — Fish often die because of the high concentrations of the toxin in the waters."
    ]
   ],
   "qs": [
    {
     "q": "Why was wood expensive in Canaan?",
     "a": [
      "There were no large forests",
      "No big forests"
     ]
    },
    {
     "q": "Why do fish often die?",
     "a": [
      "Because of toxins in the water",
      "High concentrations of toxin"
     ]
    }
   ]
  },
  "text": {
   "title": "Why things are the way they are",
   "kind": "Article",
   "paras": [
    [
     "Яҡын Көнсығыштың йылы климатында йорт улай уҡ мөһим булмаған. Йәһүд ғаиләһенең күпселек тормошо асыҡ һауала үткән.",
     "Yaqın Könsığıştıñ yılı klimatında yort ulay uq möhim bulmağan. Yähüd ğailäheneñ küpselek tormoşo asıq hawala ütkän. — In the warm climate of the Middle East, the house was not so important. Most of the life of the Hebrew family happened in the open air."
    ],
    [
     "Ҡәнғән ерендә ҙур урмандар булмаған, шуға күрә ағас үтә ҡиммәт булған. Цивилизация Һинд йылғаһы бассейнында сәскә ата, шуға атамаһын шунан ала.",
     "Qänğän yerendä ður urmandar bulmağan, şuğa kürä ağas ütä qimmät bulğan. Tsivilizatsiya Hind yılğahı basseynında säskä ata, şuğa atamahın şunan ala. — There were no large forests in the land of Canaan, so wood was extremely expensive. The civilisation flourished in the basins of the Indus River, so it takes its name from there."
    ],
    [
     "Онега күле лә Волга менән тоташҡан, шунлыҡтан Каспий диңгеҙенән Рәсәй аша әле лә килергә мөмкин. Балыҡ йыш ҡына һыуҙа токсиндарҙың юғары концентрацияһы арҡаһында үлә.",
     "Onega küle lä Volga menän totaşqan, şunlıqtan Kaspiy diñgeðenän Räsäy aşa äle lä kilergä mömkin. Balıq yış qına hıwða toksindarðıñ yuğarı kontsentratsiyahı arqahında ülä. — Lake Onega is also connected to the Volga, so coming from the Caspian Sea through Russia is still possible. Fish often die because of the high concentrations of the toxin in the waters."
    ]
   ],
   "qs": [
    {
     "q": "Where did most of the Hebrew family's life happen?",
     "a": [
      "In the open air",
      "Outdoors"
     ]
    },
    {
     "q": "Where does the Indus civilisation get its name from?",
     "a": [
      "The Indus River",
      "From the river"
     ]
    },
    {
     "q": "Which river is Lake Onega connected to?",
     "a": [
      "The Volga",
      "Volga"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Reporting: әйтеүенсә, тип, тине",
  "goal": "Report what people said, thought or asked, as news reports do.",
  "can": [
   "Quote with тине and былай тине",
   "Report with … тип and with X әйтеүенсә / хәбәр итеүенсә"
  ],
  "words": [
   [
    "әйтеүенсә",
    "according to (what someone says)",
    "adv",
    "äytewyensä"
   ],
   [
    "тине",
    "said",
    "v",
    "tine"
   ],
   [
    "тип",
    "that (closes reported words)",
    "particle",
    "tip"
   ],
   [
    "белдерҙе",
    "stated, announced",
    "v",
    "belderðe"
   ],
   [
    "әйтте",
    "said, told",
    "v",
    "äytte"
   ],
   [
    "һорағас",
    "when asked",
    "v",
    "horağas"
   ],
   [
    "яуап",
    "answer",
    "n",
    "yawap"
   ],
   [
    "ғалимдар",
    "scientists",
    "n",
    "ğalimdar"
   ],
   [
    "полиция",
    "police",
    "n",
    "politsiya"
   ],
   [
    "фараз",
    "estimate, supposition (фараз итә: estimates)",
    "n",
    "faraz"
   ],
   [
    "матбуғат",
    "press",
    "n",
    "matbuğat"
   ],
   [
    "былай",
    "like this, as follows",
    "adv",
    "bılay"
   ],
   [
    "хәбәр",
    "news, report",
    "n",
    "xäbär"
   ]
  ],
  "grammar": {
   "title": "Reporting speech: тине, тип and -ыуынса",
   "summary": "Ғалимдар әйтеүенсә, … means \"Scientists say …\": the source is named first with -ыуынса.",
   "body": [
    "A direct quotation comes first, then **тине** \"said\" and the speaker: **“Ябай тетрәнеүҙә булдыҡ беҙ”, - тине әсәһе** (We were all simply in shock, the mother stated). To introduce the quote instead, use **былай тине:** \"said as follows\": **Артабан ул былай тине: “Был етди эш.”**",
    "In indirect reporting the reported words end with **тип**, and the verb of saying or thinking follows: **Берлинда полиция яҡынса 6500 протест күрһәтеүсе булған тип фараз итә** (In Berlin, police estimated 6,500 protestors); **Ул был имеш-мимештәрҙе \"сәйәси һүҙ бутҡаһы һәм иҫәрләнгән\" тип атаны**.",
    "News reports name their source with a verbal noun + possessive + **-нса**: **әйтеүенсә** \"as X says\", **хәбәр итеүенсә** \"as X reports\", **күрһәтеүенсә** \"as X shows\": **Ғалимдар әйтеүенсә, бәрелеш һөҙөмтәһендәге шартлау ҡеүәтле булған**.",
    "A reported fact can also be turned into a noun with **-ыуын / -еүен**: **Судья Блейкка уны төрмәгә ебәреүҙәре \"ҡотолғоһоҙ тиерлек\" булыуын әйтте** (The judge told Blake it was \"almost inevitable\" he was going to be sent to jail). A reported question is quoted with **тип** before **һорағас** \"when asked\": **Атаһы нимә әйтте тип һорағас, ул былай тип яуап бирҙе: ...**"
   ],
   "ex": [
    [
     "“Ябай тетрәнеүҙә булдыҡ беҙ”, - тине әсәһе.",
     "“Yabay tetränewðä buldıq beð”, - tine äsähe. — \"We were all simply in shock,\" the mother stated."
    ],
    [
     "Ғалимдар әйтеүенсә, бәрелеш һөҙөмтәһендәге шартлау ҡеүәтле булған.",
     "Ğalimdar äytewyensä, bäreleş höðömtähendäge şartlaw qewätle bulğan. — Scientists say the explosion caused by the collision was massive."
    ],
    [
     "Берлинда полиция яҡынса 6500 протест күрһәтеүсе булған тип фараз итә.",
     "Berlinda politsiya yaqınsa 6500 protest kürhätewse bulğan tip faraz itä. — In Berlin, police estimated 6,500 protestors."
    ],
    [
     "Урындағы матбуғат саралары хәбәр итеүенсә, аэропорттың янғын һүндереү машинаһы килә ятҡанда ауған.",
     "Urındağı matbuğat saraları xäbär itewyensä, aeroporttıñ yanğın hünderew maşinahı kilä yatqanda awğan. — Local media report that an airport fire vehicle rolled over while responding."
    ],
    [
     "Судья Блейкка уны төрмәгә ебәреүҙәре \"ҡотолғоһоҙ тиерлек\" булыуын әйтте.",
     "Sudya Bleykka unı törmägä yebärewðäre \"qotolğohoð tiyerlek\" bulıwın äytte. — The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "Ул был имеш-мимештәрҙе \"сәйәси һүҙ бутҡаһы һәм иҫәрләнгән\" тип атаны.",
     "Ul bıl imeş-mimeştärðe \"säyäsi hüð butqahı häm iśärlängän\" tip atanı. — He referred to the rumors as \"political chatter and silliness\"."
    ]
   ],
   "drills": [
    [
     "Give the Bashkir form meaning \"as (they) say, according to\" that follows a source such as Ғалимдар.",
     [
      "әйтеүенсә"
     ]
    ],
    [
     "Give the Bashkir word that closes indirect speech before the verb of saying or thinking.",
     [
      "тип"
     ]
    ],
    [
     "Give the Bashkir verb \"said\" that follows a direct quotation and comes before the speaker.",
     [
      "тине"
     ]
    ],
    [
     "Say in Bashkir: Scientists say the explosion caused by the collision was massive.",
     [
      "Ғалимдар әйтеүенсә, бәрелеш һөҙөмтәһендәге шартлау ҡеүәтле булған."
     ]
    ],
    [
     "Say in Bashkir, quote first: \"We were all simply in shock,\" the mother stated.",
     [
      "“Ябай тетрәнеүҙә булдыҡ беҙ”, - тине әсәһе."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Did you hear the news?",
   "lines": [
    [
     "A",
     "Мәғлүмәттәргә ярашлы, Макбет-стриттағы фатир газ сыҡҡандан шартлаған.",
     "Mäğlümättärgä yaraşlı, Makbet-strittağı fatir gaz sıqqandan şartlağan. — According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "B",
     "Фатирҙа кем булған?",
     "Fatirða kem bulğan? — Who was in the apartment?"
    ],
    [
     "A",
     "Бер кем дә фатирҙа булманы.",
     "Ber kem dä fatirða bulmanı. — No one was inside the apartment."
    ],
    [
     "B",
     "Ә әсәһе нимә әйтте?",
     "Ä äsähe nimä äytte? — And what did the mother say?"
    ],
    [
     "A",
     "“Ябай тетрәнеүҙә булдыҡ беҙ”, - тине әсәһе.",
     "“Yabay tetränewðä buldıq beð”, - tine äsähe. — \"We were all simply in shock,\" the mother stated."
    ],
    [
     "B",
     "Ә атаһы?",
     "Ä atahı? — And the father?"
    ],
    [
     "A",
     "Атаһы нимә әйтте тип һорағас, ул былай тип яуап бирҙе: “Ул бер нәмә лә әйтә алманы”.",
     "Atahı nimä äytte tip horağas, ul bılay tip yawap birðe: “Ul ber nämä lä äytä almanı”. — When asked what the father said, she answered: \"He couldn't say a thing.\""
    ]
   ],
   "qs": [
    {
     "q": "What caused the explosion, according to reports?",
     "a": [
      "A gas leak",
      "Gas"
     ]
    },
    {
     "q": "Who said they were in shock?",
     "a": [
      "The mother"
     ]
    }
   ]
  },
  "text": {
   "title": "An apartment explodes",
   "kind": "Article",
   "paras": [
    [
     "Мәғлүмәттәргә ярашлы, Макбет-стриттағы фатир газ сыҡҡандан шартлаған. Чиновниктар килгәс, фатир шартлаған. Бер кем дә фатирҙа булманы.",
     "Mäğlümättärgä yaraşlı, Makbet-strittağı fatir gaz sıqqandan şartlağan. Çinovniktar kilgäs, fatir şartlağan. Ber kem dä fatirða bulmanı. — According to reports, an apartment on Macbeth Street exploded due to a gas leak. When the official arrived, the apartment exploded. No one was inside the apartment."
    ],
    [
     "Шул уҡ ваҡытта был райондан 100-гә яҡын кеше эвакуацияланған. “Ябай тетрәнеүҙә булдыҡ беҙ”, - тине әсәһе.",
     "Şul uq vaqıtta bıl rayondan 100-gä yaqın keşe evakuatsiyalanğan. “Yabay tetränewðä buldıq beð”, - tine äsähe. — At the time, nearly 100 residents were evacuated from the area. \"We were all simply in shock,\" the mother stated."
    ],
    [
     "Атаһы нимә әйтте тип һорағас, ул былай тип яуап бирҙе: “Ул бер нәмә лә әйтә алманы, баҫып тик торҙо һәм күҙҙәрен бер асты, бер йомдо”.",
     "Atahı nimä äytte tip horağas, ul bılay tip yawap birðe: “Ul ber nämä lä äytä almanı, baśıp tik torðo häm küððären ber astı, ber yomdo”. — When asked what the father said, she answered: \"He couldn't say a thing - he just stood there blinking.\""
    ]
   ],
   "qs": [
    {
     "q": "What caused the explosion?",
     "a": [
      "A gas leak",
      "Gas"
     ]
    },
    {
     "q": "About how many people were evacuated?",
     "a": [
      "Nearly 100",
      "About 100",
      "100"
     ]
    },
    {
     "q": "What did the father do?",
     "a": [
      "He just stood there blinking",
      "He stood and blinked"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Sequence: -ғандан һуң, -ғас, алдынан",
  "goal": "Narrate past events in order: first, then, after, when and before.",
  "can": [
   "Order events with беренсенән, унан һуң, шунан һуң, һуңынан",
   "Link clauses with -ғандан һуң, -ғас, -ғанда and -ыр алдынан"
  ],
  "words": [
   [
    "унан һуң",
    "after that, then",
    "phrase",
    "unan huñ"
   ],
   [
    "шунан һуң",
    "after that, then",
    "phrase",
    "şunan huñ"
   ],
   [
    "һуңынан",
    "later, afterwards",
    "adv",
    "huñınan"
   ],
   [
    "беренсенән",
    "first(ly)",
    "adv",
    "berensenän"
   ],
   [
    "алдынан",
    "before",
    "prep",
    "aldınan"
   ],
   [
    "килгәс",
    "when (they) arrived",
    "v",
    "kilgäs"
   ],
   [
    "тамамлағандан",
    "after finishing (with һуң)",
    "v",
    "tamamlağandan"
   ],
   [
    "төҙөгәндән",
    "after making (with һуң)",
    "v",
    "töðögändän"
   ],
   [
    "шылтратҡанда",
    "when (you) call",
    "v",
    "şıltratqanda"
   ],
   [
    "юғалды",
    "disappeared",
    "v",
    "yuğaldı"
   ],
   [
    "еңде",
    "defeated, won",
    "v",
    "yeñde"
   ],
   [
    "барҙым",
    "I went",
    "v",
    "barðım"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: -ғандан һуң, -ғас, -ғанда, алдынан",
   "summary": "Чиновниктар килгәс, фатир шартлаған means \"When the official arrived, the apartment exploded\".",
   "body": [
    "Sequence words open the sentence: **Беренсенән** \"first\", **Унан һуң** \"after that\", **шунан һуң** \"then\", **Һуңынан** \"later\": **Унан һуң Маручидор алдағы финалда Кабултураны еңде** (Maroochydore then defeated Caboolture in the Preliminary Final); **Ауырыуҙы сусҡалар йөрөтә, шунан һуң ул серәкәйҙәр аша кешеләргә күсә**.",
    "\"After doing\" is the participle **-ған / -гән** + ablative **-дан / -дән** + **һуң**: **Диңгеҙ төбө картаһын төҙөгәндән һуң, батҡан судно ROV ярҙамында табыла** (Following seabed mapping the wreck was found using an ROV). Adding **уҡ** makes it \"straight after\": **мәктәпте тамамлағандан һуң уҡ**.",
    "\"When\" uses **-ғас / -гәс** for one event triggering the next: **Чиновниктар килгәс, фатир шартлаған**. **-ғанда / -ҡанда** marks the time during which something happens: **Меңдән ашыу миль йыраҡлыҡта торған берәй кемгә шылтратҡанда, һеҙ юлдаш селтәрен ҡулланаһығыҙ**.",
    "\"Before\" is **-ыр алдынан** after a verb: **ултырыр алдынан** \"before landing\" in **Яҡынса ун минут эсендә икенсе инеүендә ултырыр алдынан ул юғалды**. With a noun use the dative + **тиклем**: **“Симпсондар”ға тиклем** \"before The Simpsons\"."
   ],
   "ex": [
    [
     "Унан һуң Маручидор алдағы финалда Кабултураны еңде.",
     "Unan huñ Maruçidor aldağı finalda Kabulturanı yeñde. — Maroochydore then defeated Caboolture in the Preliminary Final."
    ],
    [
     "Диңгеҙ төбө картаһын төҙөгәндән һуң, батҡан судно ROV ярҙамында табыла.",
     "Diñgeð töbö kartahın töðögändän huñ, batqan sudno ROV yarðamında tabıla. — Following seabed mapping, the wreck was found using an ROV."
    ],
    [
     "Традиция буйынса, тәхет вариҫы мәктәпте тамамлағандан һуң уҡ армияға китә.",
     "Traditsiya buyınsa, täxet variśı mäktäpte tamamlağandan huñ uq armiyağa kitä. — Traditionally, the heir to the throne would go straight into the military after finishing school."
    ],
    [
     "Чиновниктар килгәс, фатир шартлаған.",
     "Çinovniktar kilgäs, fatir şartlağan. — When the official arrived, the apartment exploded."
    ],
    [
     "Яҡынса ун минут эсендә икенсе инеүендә ултырыр алдынан ул юғалды.",
     "Yaqınsa un minut esendä ikense inewyendä ultırır aldınan ul yuğaldı. — About ten minutes before it was due to land from its second approach, it disappeared."
    ],
    [
     "“Симпсондар”ға тиклем Саймон бер нисә шоуҙа төрлө вазифаларҙа эшләй.",
     "“Simpsondar”ğa tiklem Saymon ber nisä şowða törlö vazifalarða eşläy. — Before The Simpsons, Simon had worked on several shows in various positions."
    ]
   ],
   "drills": [
    [
     "Say in Bashkir: When the official arrived, the apartment exploded.",
     [
      "Чиновниктар килгәс, фатир шартлаған."
     ]
    ],
    [
     "Say in Bashkir: Maroochydore then defeated Caboolture in the Preliminary Final.",
     [
      "Унан һуң Маручидор алдағы финалда Кабултураны еңде."
     ]
    ],
    [
     "Complete \"straight after finishing school\": мәктәпте тамамлағандан ___ уҡ",
     [
      "һуң"
     ]
    ],
    [
     "Complete \"before landing\": ултырыр ___",
     [
      "алдынан"
     ]
    ],
    [
     "Say in Bashkir: The disease is carried by pigs, and then it passes to humans through mosquitoes.",
     [
      "Ауырыуҙы сусҡалар йөрөтә, шунан һуң ул серәкәйҙәр аша кешеләргә күсә."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What happened next?",
   "lines": [
    [
     "A",
     "Самолет ҡайҙа?",
     "Samolet qayða? — Where is the plane?"
    ],
    [
     "B",
     "Яҡынса ун минут эсендә икенсе инеүендә ултырыр алдынан ул юғалды.",
     "Yaqınsa un minut esendä ikense inewyendä ultırır aldınan ul yuğaldı. — About ten minutes before it was due to land from its second approach, it disappeared."
    ],
    [
     "A",
     "Ә судно?",
     "Ä sudno? — And the ship?"
    ],
    [
     "B",
     "Диңгеҙ төбө картаһын төҙөгәндән һуң, батҡан судно ROV ярҙамында табыла.",
     "Diñgeð töbö kartahın töðögändän huñ, batqan sudno ROV yarðamında tabıla. — Following seabed mapping, the wreck was found using an ROV."
    ],
    [
     "A",
     "Ә финал?",
     "Ä final? — And the final?"
    ],
    [
     "B",
     "Унан һуң Маручидор алдағы финалда Кабултураны еңде.",
     "Unan huñ Maruçidor aldağı finalda Kabulturanı yeñde. — Maroochydore then defeated Caboolture in the Preliminary Final."
    ]
   ],
   "qs": [
    {
     "q": "When did the plane disappear?",
     "a": [
      "About ten minutes before landing",
      "Before it landed"
     ]
    },
    {
     "q": "How was the wreck found?",
     "a": [
      "Using an ROV",
      "With an ROV"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your day in the order things happened: what you did first, what you did after that, and what you did later.",
   "sub": "A good answer uses at least two sequence words (унан һуң, һуңынан) and past-tense verbs in -ды / -ҙы.",
   "use": [
    "унан һуң",
    "һуңынан",
    "барҙым"
   ],
   "model": [
    "Бөгөн ҡар яуҙы. Мин музейға барҙым. Унан һуң мин беренсе тәржемәне генә уҡыным. Беҙ итте ашаныҡ. Һуңынан мин әсәйемә хат яҙҙым.",
    "The model keeps strict time order and marks each step with a sequence word or a new past-tense verb."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Results and experiences: -ған",
  "goal": "Say what has happened, what someone has experienced, and what was found to be the case.",
  "can": [
   "Use the finite -ған past: онотҡан, булған, осраған",
   "Negate it with -маған / -мәгән and use күп тапҡырҙар, … уҡ"
  ],
  "words": [
   [
    "онотҡан",
    "has forgotten, forgot",
    "v",
    "onotqan"
   ],
   [
    "вафат",
    "deceased (вафат булған: died)",
    "adj",
    "vafat"
   ],
   [
    "осраған",
    "ran into, encountered",
    "v",
    "osrağan"
   ],
   [
    "ҡыйынлыҡ",
    "difficulty, trouble",
    "n",
    "qıyınlıq"
   ],
   [
    "тапҡыр",
    "time, occasion",
    "n",
    "tapqır"
   ],
   [
    "сәфәр",
    "trip, journey",
    "n",
    "säfär"
   ],
   [
    "яндырылған",
    "was set alight",
    "v",
    "yandırılğan"
   ],
   [
    "зыян",
    "harm, damage",
    "n",
    "zıyan"
   ],
   [
    "авария",
    "accident, crash",
    "n",
    "avariya"
   ],
   [
    "водитель",
    "driver",
    "n",
    "voditel"
   ],
   [
    "тасуирлаған",
    "described, documented",
    "v",
    "tasuirlağan"
   ],
   [
    "пациент",
    "patient",
    "n",
    "patsiyent"
   ]
  ],
  "grammar": {
   "title": "The -ған past: results and experiences",
   "summary": "Том өй эштәрен эшләргә онотҡан means \"Tom forgot to do his homework\".",
   "body": [
    "The participle **-ған / -гән / -ҡан / -кән** also ends a sentence as a past tense. In the attested sentences it reports results and facts learned from others, as in news: **Том өй эштәрен эшләргә онотҡан** (Tom forgot to do his homework), **Ул шишәмбе көндө Осакала вафат булған** (He died in Osaka on Tuesday).",
    "It describes a state that results from an event, often with the passive **-ыл- / -ел-**: **Ираҡтың Әбү Грейб төрмәһе тәртипһеҙлектәр ваҡытында яндырылған** (Iraq's Abu Ghraib prison has been set alight during a riot).",
    "It also states experiences: **Пациент Нигерияла булған** (The patient had been to Nigeria) and **Үҙенең сәфәре ваҡытында Ивасаки күп тапҡырҙар ҡыйынлыҡтарға осраған** (During his trip, Iwasaki ran into trouble on many occasions), where **күп тапҡырҙар** means \"many times\".",
    "The negative is **-маған / -мәгән**: **64 йәшлек йөк машинаһы водителе аварияла зыян күрмәгән** (The truck driver, aged 64, was not injured in the crash). After a date, **уҡ** means \"already\": **Тәҡдим ителгән төҙәтмәләрҙең ике палатаһы 2011 йылда уҡ ҡабул ителгән** (already passed in 2011)."
   ],
   "ex": [
    [
     "Том өй эштәрен эшләргә онотҡан.",
     "Tom öy eştären eşlärgä onotqan. — Tom forgot to do his homework."
    ],
    [
     "Ул шишәмбе көндө Осакала вафат булған.",
     "Ul şişämbe köndö Osakala vafat bulğan. — He died in Osaka on Tuesday."
    ],
    [
     "Ираҡтың Әбү Грейб төрмәһе тәртипһеҙлектәр ваҡытында яндырылған.",
     "Iraqtıñ Äbü Greyb törmähe tärtipheðlektär vaqıtında yandırılğan. — Iraq's Abu Ghraib prison has been set alight during a riot."
    ],
    [
     "Үҙенең сәфәре ваҡытында Ивасаки күп тапҡырҙар ҡыйынлыҡтарға осраған.",
     "Üðeneñ säfäre vaqıtında Ivasaki küp tapqırðar qıyınlıqtarğa osrağan. — During his trip, Iwasaki ran into trouble on many occasions."
    ],
    [
     "64 йәшлек йөк машинаһы водителе аварияла зыян күрмәгән.",
     "64 yäşlek yök maşinahı voditele avariyala zıyan kürmägän. — The truck driver, who is aged 64, was not injured in the crash."
    ],
    [
     "Пациент Нигерияла булған, унда бер нисә Эбола вирусы осрағы булған.",
     "Patsiyent Nigeriyala bulğan, unda ber nisä Ebola virusı osrağı bulğan. — The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ]
   ],
   "drills": [
    [
     "Say in Bashkir: Tom forgot to do his homework.",
     [
      "Том өй эштәрен эшләргә онотҡан."
     ]
    ],
    [
     "Say in Bashkir: He died in Osaka on Tuesday.",
     [
      "Ул шишәмбе көндө Осакала вафат булған."
     ]
    ],
    [
     "Say in Bashkir: The truck driver, aged 64, was not injured in the crash.",
     [
      "64 йәшлек йөк машинаһы водителе аварияла зыян күрмәгән."
     ]
    ],
    [
     "Say in Bashkir: He documented himself in a 1998 book.",
     [
      "Ул үҙен 1998 йылғы китапта тасуирлаған."
     ]
    ],
    [
     "Give the two Bashkir words for \"many times\" from the sentence about Iwasaki.",
     [
      "күп тапҡырҙар"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After the crash",
   "lines": [
    [
     "A",
     "Бында авария булған.",
     "Bında avariya bulğan. — There has been an accident here."
    ],
    [
     "B",
     "Водитель ҡайҙа?",
     "Voditel qayða? — Where is the driver?"
    ],
    [
     "A",
     "Водитель башына етди йәрәхәттәр алған.",
     "Voditel başına yetdi yäräxättär alğan. — The driver sustained serious injuries to the head."
    ],
    [
     "B",
     "Ә йөк машинаһы водителе?",
     "Ä yök maşinahı voditele? — And the truck driver?"
    ],
    [
     "A",
     "64 йәшлек йөк машинаһы водителе аварияла зыян күрмәгән.",
     "64 yäşlek yök maşinahı voditele avariyala zıyan kürmägän. — The truck driver, who is aged 64, was not injured in the crash."
    ],
    [
     "B",
     "Ә башҡа кешеләр?",
     "Ä başqa keşelär? — And the other people?"
    ],
    [
     "A",
     "Улар барыһы ла авария булған урындан боролоп ҡасып киткән.",
     "Ular barıhı la avariya bulğan urından borolop qasıp kitkän. — They all ran back from where the accident had happened."
    ]
   ],
   "qs": [
    {
     "q": "Who was seriously injured?",
     "a": [
      "The driver",
      "The first driver"
     ]
    },
    {
     "q": "Was the truck driver hurt?",
     "a": [
      "No",
      "He was not injured"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Habits and change: йыш, ғәҙәттә, көн һайын",
  "goal": "Describe how often things happen and how they change.",
  "can": [
   "Say how often with йыш, һәр саҡ, ҡайһы ваҡыт, ғәҙәттә, көн һайын",
   "Describe change with арта, үҙгәрмәй and -а бара"
  ],
  "words": [
   [
    "йыш",
    "often",
    "adv",
    "yış"
   ],
   [
    "ғәҙәттә",
    "usually",
    "adv",
    "ğäðättä"
   ],
   [
    "һәр саҡ",
    "always",
    "phrase",
    "här saq"
   ],
   [
    "ҡайһы ваҡыт",
    "sometimes",
    "phrase",
    "qayhı vaqıt"
   ],
   [
    "көн һайын",
    "every day",
    "phrase",
    "kön hayın"
   ],
   [
    "даими",
    "regularly",
    "adv",
    "daimi"
   ],
   [
    "арта",
    "grows, increases",
    "v",
    "arta"
   ],
   [
    "үҙгәрмәй",
    "does not change",
    "v",
    "üðgärmäy"
   ],
   [
    "ҡулланалар",
    "(they) use",
    "v",
    "qullanalar"
   ],
   [
    "туҡтай",
    "stops",
    "v",
    "tuqtay"
   ],
   [
    "автобус",
    "bus",
    "n",
    "avtobus"
   ],
   [
    "такси",
    "taxi",
    "n",
    "taksi"
   ],
   [
    "ғаилә",
    "family",
    "n",
    "ğailä"
   ]
  ],
  "grammar": {
   "title": "Habits and frequency: йыш, ғәҙәттә, көн һайын",
   "summary": "Хангиҙы … йыш ҡулланалар means \"The hangi is often used …\": йыш goes before the present-tense verb.",
   "body": [
    "Habits use the present tense with a frequency word before the verb: **йыш** \"often\" (**йыш ҡына** \"quite often\"): **Хангиҙы традицион ҡыҙҙырылған киске аш әҙерләү өсөн йыш ҡулланалар** (The hangi is often used to cook a traditional roast dinner). **Даими** \"regularly\": **403-сө Скоттурб автобусы Синтраға даими йөрөй, Кабо да Рокала туҡтай**.",
    "**Һәр саҡ** \"always\", **ҡайһы ваҡыт** \"sometimes\" and **ғәҙәттә** \"usually\" (often at the start, followed by a comma): **... унда көндөҙ ҙә, төндә лә һәр саҡ күп нәмәләр булып тора**; **Ғәҙәттә, Шарлотта ғаиләләр такси ҡулланмай** (Taxis are not generally used by families in Charlotte).",
    "**Һайын** \"every\" follows its noun: **көн һайын** \"every day\" in **колония көн һайын алмашынып торған ваҡытлыса оялар ҡора**; **һәр егерме йә утыҙ минут һайын** \"every twenty or thirty minutes\". After a participle it means \"the more ... \": **Һеҙ Ҡояштың үҙәгенән алыҫлашҡан һайын газ шыйығая бара** (The gas becomes thinner as you go farther from the centre of the Sun).",
    "For change, **-а бара** (as in **шыйығая бара**) presents a gradual process; **арта** \"grows\": **Шул ваҡыттан алып 90 тапҡыр Ҡытай иҡтисади күләме арта**; and **үҙгәрмәй** \"does not change\": **Уның физик хәле үҙгәрһә лә, химик төҙөлөшө үҙгәрмәй**."
   ],
   "ex": [
    [
     "Хангиҙы традицион ҡыҙҙырылған киске аш әҙерләү өсөн йыш ҡулланалар.",
     "Xangiðı traditsion qıððırılğan kiske aş äðerläw ösön yış qullanalar. — The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "403-сө Скоттурб автобусы Синтраға даими йөрөй, Кабо да Рокала туҡтай.",
     "403-sö Skotturb avtobusı Sintrağa daimi yöröy, Kabo da Rokala tuqtay. — Scotturb Bus 403 travels regularly to Sintra, stopping at Cabo da Roca."
    ],
    [
     "Гавай менән бер үк ваҡыт бүлкәтендә урынлашҡан был утрауҙарҙы ҡайһы ваҡыт “Аҫтағы Гавай” тип атайҙар.",
     "Gavay menän ber ük vaqıt bülkätendä urınlaşqan bıl utrawðarðı qayhı vaqıt “Aśtağı Gavay” tip atayðar. — With the same time zone as Hawaii, the islands are sometimes thought of as \"Hawaii down under\"."
    ],
    [
     "Хәҙер ул Үҙәк майҙан хеҙмәтен үтәй һәм унда көндөҙ ҙә, төндә лә һәр саҡ күп нәмәләр булып тора.",
     "Xäðer ul Üðäk mayðan xeðmäten ütäy häm unda köndöð ðä, töndä lä här saq küp nämälär bulıp tora. — It now functions as the central plaza, and always has a lot of things going on, day and night."
    ],
    [
     "Һеҙ Ҡояштың үҙәгенән алыҫлашҡан һайын газ шыйығая бара.",
     "Heð Qoyaştıñ üðägenän alıślaşqan hayın gaz şıyığaya bara. — The gas becomes thinner as you go farther from the center of the Sun."
    ],
    [
     "Уның физик хәле үҙгәрһә лә, химик төҙөлөшө үҙгәрмәй.",
     "Unıñ fizik xäle üðgärhä lä, ximik töðölöşö üðgärmäy. — Although its physical state may change, its chemical state remains the same."
    ]
   ],
   "drills": [
    [
     "Give the Bashkir word for \"usually\" that opens a sentence.",
     [
      "ғәҙәттә"
     ]
    ],
    [
     "Give the two Bashkir words for \"always\".",
     [
      "һәр саҡ"
     ]
    ],
    [
     "Give the two Bashkir words for \"every day\".",
     [
      "көн һайын"
     ]
    ],
    [
     "Say in Bashkir: Bus 403 travels regularly to Sintra, stopping at Cabo da Roca.",
     [
      "403-сө Скоттурб автобусы Синтраға даими йөрөй, Кабо да Рокала туҡтай."
     ]
    ],
    [
     "Say in Bashkir: Although its physical state may change, its chemical state remains the same.",
     [
      "Уның физик хәле үҙгәрһә лә, химик төҙөлөшө үҙгәрмәй."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Getting to Sintra",
   "lines": [
    [
     "A",
     "Синтраға нисек барырға?",
     "Sintrağa nisek barırğa? — How do I get to Sintra?"
    ],
    [
     "B",
     "403-сө Скоттурб автобусы Синтраға даими йөрөй, Кабо да Рокала туҡтай.",
     "403-sö Skotturb avtobusı Sintrağa daimi yöröy, Kabo da Rokala tuqtay. — Scotturb Bus 403 travels regularly to Sintra, stopping at Cabo da Roca."
    ],
    [
     "A",
     "Ә такси?",
     "Ä taksi? — And taxis?"
    ],
    [
     "B",
     "Ғәҙәттә, ғаиләләр такси ҡулланмай.",
     "Ğäðättä, ğailälär taksi qullanmay. — Usually families don't use taxis."
    ],
    [
     "A",
     "Автобус ҡасан йөрөй?",
     "Avtobus qasan yöröy? — When does the bus run?"
    ],
    [
     "B",
     "Көн һайын.",
     "Kön hayın. — Every day."
    ]
   ],
   "qs": [
    {
     "q": "Which bus goes to Sintra?",
     "a": [
      "Bus 403",
      "403"
     ]
    },
    {
     "q": "Where does it stop?",
     "a": [
      "At Cabo da Roca",
      "Cabo da Roca"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Speculation: моғайын … -дыр, ихтимал",
  "goal": "Make guesses and deductions about present and past events.",
  "can": [
   "Guess with моғайын and the suffix -дыр / -лыр / -ҙер: урынылыр, булғандыр",
   "Say something is likely with -ыуы ихтимал and is expected with … тип көтөлә"
  ],
  "words": [
   [
    "моғайын",
    "probably",
    "adv",
    "moğayın"
   ],
   [
    "ихтимал",
    "likely, possible",
    "adv",
    "ixtimal"
   ],
   [
    "көтөлә",
    "is expected",
    "v",
    "kötölä"
   ],
   [
    "тамға",
    "mark, notation",
    "n",
    "tamğa"
   ],
   [
    "ылыҡтырғыс",
    "attractive",
    "adj",
    "ılıqtırğıs"
   ],
   [
    "ваҡиға",
    "event",
    "n",
    "vaqiğa"
   ],
   [
    "ауырыу",
    "disease, illness",
    "n",
    "awırıw"
   ],
   [
    "ҡәһүә",
    "coffee",
    "n",
    "qähüä"
   ],
   [
    "хәүеф",
    "danger",
    "n",
    "xäwyef"
   ],
   [
    "һайланыр",
    "will be elected",
    "v",
    "haylanır"
   ],
   [
    "иркенлек",
    "freedom",
    "n",
    "irkenlek"
   ],
   [
    "белгес",
    "expert",
    "n",
    "belges"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: моғайын, -дыр and ихтимал",
   "summary": "Сафари, моғайын, Африканың иң ылыҡтырғыс урынылыр means \"Safaris are probably the greatest draw in Africa\".",
   "body": [
    "A guess pairs **моғайын** \"probably\" with a probability suffix at the end of the predicate. The attested shapes are **-лыр** after a vowel (**урынылыр**, **ваҡиғалыр** in **Сафари, моғайын, Африканың иң ылыҡтырғыс урынылыр һәм күп ҡунаҡтар өсөн иң сағыу ваҡиғалыр**), **-дыр** after н, **-ҙер / -ҙыр** after ҙ (**беләһегеҙҙер**) and **-тер** after ф (**хәүефтер**).",
    "For a guess about the past, add the suffix to **-ған булған**: **Шулай итеп, моғайын, был тамға билдә булараҡ ҡына өҫтәлгән булғандыр** (So, it is likely that the notation was added simply as a label); **... суҡышын ҡулланған булғандыр** \"could have used its beak\". A guess can rest on a source: **... әйтеүенсә, был ауырыуҙы, моғайын, тыныслыҡ һаҡлаусылар таратҡандыр**.",
    "**Ихтимал** \"likely, possible\" follows a verbal noun with a possessive ending (**-ыуы / -уы**): **Ике тиҫтә йыл эсендә Ҡытайҙың тулайым эске продукты АҠШ-тыҡына ҡарағанда күберәк булыуы ихтимал** (China's GDP could be larger than that of the United States within two decades); **Бындай килешеүҙән һуң был иркенлектең тамамланыуы ихтимал**.",
    "An expectation is reported with **тип көтөлә** \"is expected\": **Ул 2016 йылда президент посына һайланыр тип көтөлә** (He is expected to run for president in 2016), with the future in **-ыр** inside the reported part."
   ],
   "ex": [
    [
     "Сафари, моғайын, Африканың иң ылыҡтырғыс урынылыр һәм күп ҡунаҡтар өсөн иң сағыу ваҡиғалыр.",
     "Safari, moğayın, Afrikanıñ iñ ılıqtırğıs urınılır häm küp qunaqtar ösön iñ sağıw vaqiğalır. — Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors."
    ],
    [
     "Шулай итеп, моғайын, был тамға билдә булараҡ ҡына өҫтәлгән булғандыр.",
     "Şulay itep, moğayın, bıl tamğa bildä bularaq qına öśtälgän bulğandır. — So, it is likely that the notation was added simply as a label."
    ],
    [
     "Һауа торошоноң һыуыҡлығы, моғайын, әҙерлекһеҙ кеше тап буласаҡ берҙән-бер хәүефтер.",
     "Hawa toroşonoñ hıwıqlığı, moğayın, äðerlekheð keşe tap bulasaq berðän-ber xäwyefter. — Cold weather is perhaps the only real danger the unprepared will face."
    ],
    [
     "БМО-ның был ауырыу буйынса белгесе Даниэль Лантань әйтеүенсә, был ауырыуҙы, моғайын, тыныслыҡ һаҡлаусылар таратҡандыр.",
     "BMO-nıñ bıl awırıw buyınsa belgese Daniel Lantan äytewyensä, bıl awırıwðı, moğayın, tınıslıq haqlawsılar taratqandır. — Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "Ике тиҫтә йыл эсендә Ҡытайҙың тулайым эске продукты АҠШ-тыҡына ҡарағанда күберәк булыуы ихтимал.",
     "Ike tiśtä yıl esendä Qıtayðıñ tulayım eske produktı AQŞ-tıqına qarağanda küberäk bulıwı ixtimal. — China's GDP could be larger than the United States' within two decades."
    ],
    [
     "Бындай килешеүҙән һуң был иркенлектең тамамланыуы ихтимал.",
     "Bınday kileşewðän huñ bıl irkenlekteñ tamamlanıwı ixtimal. — With this arrangement in place, this freedom might end."
    ]
   ],
   "drills": [
    [
     "Give the Bashkir word for \"probably\" that opens a guess.",
     [
      "моғайын"
     ]
    ],
    [
     "Give the Bashkir word that follows a verbal noun in -ыуы to say \"is likely\".",
     [
      "ихтимал"
     ]
    ],
    [
     "Say in Bashkir: So, it is likely that the notation was added simply as a label.",
     [
      "Шулай итеп, моғайын, был тамға билдә булараҡ ҡына өҫтәлгән булғандыр."
     ]
    ],
    [
     "Say in Bashkir: With this arrangement in place, this freedom might end.",
     [
      "Бындай килешеүҙән һуң был иркенлектең тамамланыуы ихтимал."
     ]
    ],
    [
     "Say in Bashkir: He is expected to run for president in 2016 (lit. it is expected that he will be elected to the post of president).",
     [
      "Ул 2016 йылда президент посына һайланыр тип көтөлә."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Guessing",
   "lines": [
    [
     "A",
     "Был ауырыуҙы кем таратҡан?",
     "Bıl awırıwðı kem taratqan? — Who spread this disease?"
    ],
    [
     "B",
     "БМО-ның белгесе әйтеүенсә, был ауырыуҙы, моғайын, тыныслыҡ һаҡлаусылар таратҡандыр.",
     "BMO-nıñ belgese äytewyensä, bıl awırıwðı, moğayın, tınıslıq haqlawsılar taratqandır. — According to the UN expert, the peacekeepers probably spread this disease."
    ],
    [
     "A",
     "Африкаға барғым килә.",
     "Afrikağa barğım kilä. — I want to go to Africa."
    ],
    [
     "B",
     "Сафари, моғайын, Африканың иң ылыҡтырғыс урынылыр.",
     "Safari, moğayın, Afrikanıñ iñ ılıqtırğıs urınılır. — Safaris are probably the greatest draw in Africa."
    ],
    [
     "A",
     "Ә ҡәһүә?",
     "Ä qähüä? — And coffee?"
    ],
    [
     "B",
     "Һеҙ, моғайын, үҙ төбәгегеҙҙә уның күп төрҙәрен таба алырһығыҙ.",
     "Heð, moğayın, üð töbägegeððä unıñ küp törðären taba alırhığıð. — You can probably find many types of it in your home region."
    ]
   ],
   "qs": [
    {
     "q": "Who probably spread the disease, according to the expert?",
     "a": [
      "The peacekeepers",
      "Peacekeepers"
     ]
    },
    {
     "q": "What is probably the greatest draw in Africa?",
     "a": [
      "Safaris",
      "Safari"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Verbal nouns: йөрөү, ырғытыу, ҡушылыу",
  "goal": "Turn actions into nouns to talk about activities, processes and abstract ideas.",
  "can": [
   "Make and use verbal nouns in -ыу / -еү / -у / -ү as subjects and objects",
   "Recognise abstract nouns in -лыҡ / -лек: хәүефһеҙлек, мөмкинлек"
  ],
  "words": [
   [
    "йөрөү",
    "going about, travelling",
    "n",
    "yöröw"
   ],
   [
    "ырғытыу",
    "throwing",
    "n",
    "ırğıtıw"
   ],
   [
    "һүрәтләү",
    "describing, description",
    "n",
    "hürätläw"
   ],
   [
    "ҡушылыу",
    "joining",
    "n",
    "quşılıw"
   ],
   [
    "тикшереү",
    "investigation",
    "n",
    "tikşerew"
   ],
   [
    "айырыу",
    "distinguishing",
    "n",
    "ayırıw"
   ],
   [
    "ҡуйыу",
    "putting, setting up",
    "n",
    "quyıw"
   ],
   [
    "хәүефһеҙлек",
    "safety",
    "n",
    "xäwyefheðlek"
   ],
   [
    "мөмкинлек",
    "possibility, opportunity",
    "n",
    "mömkinlek"
   ],
   [
    "тыныслыҡ",
    "peace",
    "n",
    "tınıslıq"
   ],
   [
    "уңайлы",
    "convenient",
    "adj",
    "uñaylı"
   ],
   [
    "ысул",
    "method, way",
    "n",
    "ısul"
   ],
   [
    "күнекмә",
    "skill",
    "n",
    "künekmä"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: verbal nouns in -ыу / -еү and abstract nouns in -лыҡ / -лек",
   "summary": "Бумеранг ырғытыу means \"throwing boomerangs\": ырғыт- + -ыу makes a noun.",
   "body": [
    "Verb stem + **-ыу / -еү** (after a vowel **-у / -ү**) names the action as a noun, and it can be the subject of an adjective: **Ял итер өсөн эске һыу юлдары буйлап йөрөү яҡшы** (Travelling along inland waterways is good for a holiday); **Был урында булғанда күл буйлап кәмәлә йөрөү уңайлы**.",
    "The verbal noun keeps its own object before it, in the accusative when definite: **сәйәси хәлде ҡыҫҡаса һүрәтләү** \"briefly describing the political situation\" in **Консультациялар - ул бер илдәге сәйәси хәлде ҡыҫҡаса һүрәтләү генә**; **Бумеранг ырғытыу - күп туристар үҙләштерергә теләгән популяр күнекмә**.",
    "It takes case and possessive endings like any noun: dative **тикшереүгә** in **Тикшереүгә үтенес бирелде** (An inquiry was established to investigate); **ҡушылыу процесын** \"the process of joining\" in **Латвия һәм Словакия АСТА-ға ҡушылыу процесын кисектерҙе**; genitive **айырыуҙың** in **Был ҡайһы бер ҡылымдар һәм объекттарҙы айырыуҙың мөһим ысулы**.",
    "Abstract nouns are made with **-лыҡ / -лек**: **мөмкин** \"possible\" gives **мөмкинлек** \"opportunity\", and **хәүефһеҙлек** \"safety\" is хәүеф \"danger\" + **-һеҙ** \"without\" + **-лек**, as in **хәүефһеҙлек буйынса киҫәтеүҙәр** \"safety warnings\"."
   ],
   "ex": [
    [
     "Ял итер өсөн эске һыу юлдары буйлап йөрөү яҡшы.",
     "Yal iter ösön eske hıw yuldarı buylap yöröw yaqşı. — Travelling along inland waterways is good for a holiday."
    ],
    [
     "Бумеранг ырғытыу - күп туристар үҙләштерергә теләгән популяр күнекмә.",
     "Bumerang ırğıtıw - küp turistar üðläşterergä telägän populyar künekmä. — Boomerang throwing is a popular skill that many tourists want to acquire."
    ],
    [
     "Консультациялар - ул бер илдәге сәйәси хәлде ҡыҫҡаса һүрәтләү генә.",
     "Konsultatsiyalar - ul ber ildäge säyäsi xälde qıśqasa hürätläw genä. — Advisories are merely a brief summary of the political situation in one country."
    ],
    [
     "Тикшереүгә үтенес бирелде.",
     "Tikşerewgä ütenes birelde. — An inquiry was established to investigate."
    ],
    [
     "Латвия һәм Словакия АСТА-ға ҡушылыу процесын кисектерҙе.",
     "Latviya häm Slovakiya ASTA-ğa quşılıw protsesın kisekterðe. — Latvia and Slovakia have both delayed the process of joining ACTA."
    ],
    [
     "Был ҡайһы бер ҡылымдар һәм объекттарҙы айырыуҙың мөһим ысулы.",
     "Bıl qayhı ber qılımdar häm obyekttarðı ayırıwðıñ möhim ısulı. — This is an important way to distinguish between some verbs and objects."
    ]
   ],
   "drills": [
    [
     "Give the Bashkir verbal noun meaning \"going about, travelling\" (from йөрө-).",
     [
      "йөрөү"
     ]
    ],
    [
     "Give the Bashkir abstract noun meaning \"safety\" (from хәүеф \"danger\").",
     [
      "хәүефһеҙлек"
     ]
    ],
    [
     "Give the Bashkir abstract noun meaning \"opportunity\" (from мөмкин \"possible\").",
     [
      "мөмкинлек"
     ]
    ],
    [
     "Say in Bashkir: An inquiry was established to investigate.",
     [
      "Тикшереүгә үтенес бирелде."
     ]
    ],
    [
     "Say in Bashkir: Latvia and Slovakia have both delayed the process of joining ACTA.",
     [
      "Латвия һәм Словакия АСТА-ға ҡушылыу процесын кисектерҙе."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planning a holiday",
   "lines": [
    [
     "A",
     "Ял итер өсөн нимә яҡшы?",
     "Yal iter ösön nimä yaqşı? — What is good for a holiday?"
    ],
    [
     "B",
     "Ял итер өсөн эске һыу юлдары буйлап йөрөү яҡшы.",
     "Yal iter ösön eske hıw yuldarı buylap yöröw yaqşı. — Travelling along inland waterways is good for a holiday."
    ],
    [
     "A",
     "Ә күл буйлап?",
     "Ä kül buylap? — And along the lake?"
    ],
    [
     "B",
     "Был урында булғанда күл буйлап кәмәлә йөрөү уңайлы.",
     "Bıl urında bulğanda kül buylap kämälä yöröw uñaylı. — A visit to the site can be conveniently combined with a boat trip on the lake."
    ],
    [
     "A",
     "Ә палатка?",
     "Ä palatka? — And a tent?"
    ],
    [
     "B",
     "Шәхси биләмәлә палатка ҡуйыу кәрәкһеҙ иғтибарҙы йәлеп итәсәк.",
     "Şäxsi bilämälä palatka quyıw käräkheð iğtibarðı yälep itäsäk. — Setting up a tent on private property will attract unwanted attention."
    ],
    [
     "A",
     "Рәхмәт! Бумеранг ырғытыу ҡыҙыҡлы.",
     "Räxmät! Bumerang ırğıtıw qıðıqlı. — Thanks! Boomerang throwing is interesting."
    ]
   ],
   "qs": [
    {
     "q": "What does B say about pitching a tent on private property?",
     "a": [
      "It will attract unwanted attention",
      "It attracts attention"
     ]
    },
    {
     "q": "What is convenient near the lake?",
     "a": [
      "A boat trip",
      "Going by boat"
     ]
    }
   ]
  },
  "text": {
   "title": "Active holidays",
   "kind": "Article",
   "paras": [
    [
     "Йәйәүле туризм - тәбиғәттә ял итеү өсөн йыш ҡына йәйәүлеләр һуҡмаҡтары буйлап саф һауала ойошторолған әүҙем ял. Еңел һуҡмаҡ буйлап бер көнлөк поход өсөн ҙур әҙерлек кәрәкмәй, һәм үҙен яҡшы формала тойған һәр кем уның менән зауыҡлана ала.",
     "Yäyäwle turizm - täbiğättä yal itew ösön yış qına yäyäwlelär huqmaqtarı buylap saf hawala oyoştorolğan äwðem yal. Yeñel huqmaq buylap ber könlök poxod ösön ður äðerlek käräkmäy, häm üðen yaqşı formala toyğan här kem unıñ menän zawıqlana ala. — Hiking is an outdoor activity which consists of walking in natural environments, often on hiking trails. For a day hike along an easy trail little preparation is needed, and any moderately fit person can enjoy it."
    ],
    [
     "Каньонинг - ул йә ҡоро, йәки һыу тулы каньондың төбөнә сумыу. Саңғыла сәйәхәт: был шулай уҡ саңғы шыуыу йәки саңғы туризмы тип атала.",
     "Kanoning - ul yä qoro, yäki hıw tulı kanondıñ töbönä sumıw. Sañğıla säyäxät: bıl şulay uq sañğı şıwıw yäki sañğı turizmı tip atala. — Canyoning is about going into the bottom of a canyon, which is either dry or full of water. Backpacking by ski: this activity is also called backcountry ski, ski touring or ski hiking."
    ],
    [
     "Бумеранг ырғытыу - күп туристар үҙләштерергә теләгән популяр күнекмә. Ял итер өсөн эске һыу юлдары буйлап йөрөү яҡшы.",
     "Bumerang ırğıtıw - küp turistar üðläşterergä telägän populyar künekmä. Yal iter ösön eske hıw yuldarı buylap yöröw yaqşı. — Boomerang throwing is a popular skill that many tourists want to acquire. Travelling along inland waterways is good for a holiday."
    ]
   ],
   "qs": [
    {
     "q": "What does a day hike on an easy trail not need?",
     "a": [
      "Much preparation",
      "Big preparation"
     ]
    },
    {
     "q": "What is canyoning?",
     "a": [
      "Going into the bottom of a canyon",
      "Going down into a canyon"
     ]
    },
    {
     "q": "What skill do many tourists want to learn?",
     "a": [
      "Boomerang throwing",
      "Throwing boomerangs"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Recommend two or three holiday activities and say what to avoid, using verbal nouns in -ыу / -еү as subjects.",
   "sub": "A good answer names each activity with a verbal noun, judges it with an adjective such as яҡшы or уңайлы, and adds one warning.",
   "use": [
    "йөрөү",
    "ырғытыу",
    "уңайлы"
   ],
   "model": [
    "Ял итер өсөн эске һыу юлдары буйлап йөрөү яҡшы. Был урында булғанда күл буйлап кәмәлә йөрөү уңайлы. Бумеранг ырғытыу - күп туристар үҙләштерергә теләгән популяр күнекмә. Шәхси биләмәлә палатка ҡуйыу кәрәкһеҙ иғтибарҙы йәлеп итәсәк.",
    "Every sentence has a verbal noun as its subject, and the last one turns the pattern into a warning."
   ]
  }
 }
]);
