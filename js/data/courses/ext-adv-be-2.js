import { advBlock } from './_adv.js';

// Belarusian B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BE_2 = advBlock('be', 35, [
 {
  "level": "A1",
  "title": "Не, няма, ніколі: saying no",
  "goal": "Say that something is not so with не, that you have none with няма and that you never do something with ніколі.",
  "can": [
   "I can negate with не: Гэта не Том.",
   "I can say I have none: У мяне няма грошай.",
   "I can forbid with ніколі … не: Ніколі гэтага не рабі."
  ],
  "words": [
   [
    "грошай",
    "of money",
    "n",
    "hrošaj"
   ],
   [
    "гэтага",
    "this (genitive)",
    "pron",
    "hetaha"
   ],
   [
    "рабі",
    "do (command)",
    "verb",
    "rabi"
   ],
   [
    "хутка",
    "quickly",
    "adv",
    "xútka"
   ],
   [
    "сказаў",
    "said",
    "verb",
    "skazaŭ"
   ],
   [
    "студэнт",
    "student",
    "n",
    "studént"
   ],
   [
    "Том",
    "Tom",
    "n",
    "tom"
   ],
   [
    "нічога",
    "nothing",
    "pron",
    "ničoha"
   ],
   [
    "хіба",
    "really, surely (question)",
    "particle",
    "xíba"
   ],
   [
    "мой",
    "my",
    "pron",
    "moj"
   ]
  ],
  "grammar": {
   "title": "Negation with не, няма and ніколі",
   "summary": "Put не before the word you negate: Гэта не Том means “That is not Tom”.",
   "body": [
    "The particle **не** goes before the word it negates: **Гэта не Том** (“That is not Tom”), **Не так хутка!** (“Not so fast!”). As an answer **не** also means “no”: **Не, дзякуй** (“No, thank you”) and **Мой бацька сказаў не** (“My papa said no”).",
    "To say that you have none of something, use **няма** with the genitive: **У мяне няма грошай** (“I have no money”). The same word asks about absence: **Каго тут няма?** (“Who’s not here?”).",
    "**Ніколі** (“never”) comes together with не before the verb: **Ніколі гэтага не рабі** (“Never do that”). Two negatives in one clause are the normal pattern here, not an error.",
    "A question that expects agreement uses **хіба**: **Хіба ты не начальніца?** (“Aren’t you the boss?”)."
   ],
   "ex": [
    [
     "Гэта не Том.",
     "Heta nie tom. — That is not Tom."
    ],
    [
     "Не так хутка!",
     "Nie tak chutka! — Not so fast!"
    ],
    [
     "Не, дзякуй.",
     "Nie, dziakuj. — No, thank you."
    ],
    [
     "У мяне няма грошай.",
     "U mianie niama hrošaj. — I have no money."
    ],
    [
     "Ніколі гэтага не рабі.",
     "Nikoli hetaha nie rabi. — Never do that."
    ],
    [
     "Каго тут няма?",
     "Kaho tut niama? — Who's not here?"
    ]
   ],
   "drills": [
    [
     "Say in Belarusian: That is not Tom.",
     [
      "Гэта не Том."
     ]
    ],
    [
     "Say in Belarusian: Not so fast!",
     [
      "Не так хутка!"
     ]
    ],
    [
     "Say in Belarusian: No, thank you.",
     [
      "Не, дзякуй."
     ]
    ],
    [
     "Say in Belarusian: I have no money.",
     [
      "У мяне няма грошай."
     ]
    ],
    [
     "Say in Belarusian: Never do that.",
     [
      "Ніколі гэтага не рабі."
     ]
    ],
    [
     "Say in Belarusian: Who’s not here?",
     [
      "Каго тут няма?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Не, няма",
   "lines": [
    [
     "A",
     "Хіба ты не начальніца?",
     "Chiba ty nie načaĺnica? — Aren't you the boss?"
    ],
    [
     "B",
     "Не, я не начальніца.",
     "Nie, ja nie načaĺnica. — No, I am not the boss."
    ],
    [
     "A",
     "Ці ты студэнт?",
     "Ci ty student? — Are you a student?"
    ],
    [
     "B",
     "Не, дзякуй.",
     "Nie, dziakuj. — No, thank you."
    ],
    [
     "A",
     "У цябе ёсць грошы?",
     "U ciabie josć hrošy? — Do you have money?"
    ],
    [
     "B",
     "У мяне няма грошай.",
     "U mianie niama hrošaj. — I have no money."
    ],
    [
     "A",
     "Ніколі гэтага не рабі.",
     "Nikoli hetaha nie rabi. — Never do that."
    ],
    [
     "B",
     "Гэта не Том.",
     "Heta nie tom. — That is not Tom."
    ]
   ],
   "qs": [
    {
     "q": "Is B the boss?",
     "a": [
      "no",
      "she is not the boss"
     ]
    },
    {
     "q": "Does B have money?",
     "a": [
      "no",
      "she has no money"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Belarusian saying what is not so: that something is not Tom, that you have no money, that you never do something and that you say no to an offer.",
   "sub": "Each sentence uses не, няма or ніколі correctly before the word it negates.",
   "use": [],
   "model": [
    "Гэта не Том. У мяне няма грошай. Ніколі гэтага не рабі. Не так хутка! Не, дзякуй.",
    "Each sentence is negative, using не, няма and ніколі."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal ты and polite Вы",
  "goal": "Choose between ты and Вы when you ask a question or say what you feel.",
  "can": [
   "I can ask a friend Табе падабаецца спяваць? and a person I address politely Вам гэта падабаецца?",
   "I can tell Ты нядаўна прыехаў? from Вы нядаўна прыйшлі?",
   "I can say Я цябе кахаю and Я Вас кахаю."
  ],
  "words": [
   [
    "ты",
    "you (informal)",
    "pron",
    "ty"
   ],
   [
    "Вы",
    "you (polite)",
    "pron",
    "vy"
   ],
   [
    "табе",
    "to you (informal)",
    "pron",
    "tabie"
   ],
   [
    "Вам",
    "to you (polite)",
    "pron",
    "vam"
   ],
   [
    "цябе",
    "you (informal, object)",
    "pron",
    "cjabjé"
   ],
   [
    "Вас",
    "you (polite, object)",
    "pron",
    "vas"
   ],
   [
    "ведаеце",
    "you know (polite)",
    "verb",
    "viedajecie"
   ],
   [
    "размаўляеце",
    "you speak (polite)",
    "verb",
    "razmaŭliajecie"
   ],
   [
    "нядаўна",
    "recently",
    "adv",
    "njadáwna"
   ],
   [
    "слоўнік",
    "dictionary",
    "n",
    "sloŭnik"
   ],
   [
    "настаўніца",
    "teacher (woman)",
    "n",
    "nastaŭnica"
   ],
   [
    "Ваш",
    "your (polite)",
    "pron",
    "vaš"
   ]
  ],
  "grammar": {
   "title": "Register: ты for friends, Вы for polite address",
   "summary": "Belarusian says ты to a friend and Вы to a stranger: Ты нядаўна прыехаў? against Вы нядаўна прыйшлі?",
   "body": [
    "Belarusian has two ways of saying “you” to one person. Informal **ты** takes forms like **табе**, **цябе**, **твой**: **Табе падабаецца спяваць?** (“Do you like singing?”), **Я цябе кахаю** (“I love you”), **Твая жонка ведае?** (“Does your wife know?”). Polite **Вы** takes **Вам**, **Вас**, **Ваш**: **Вам гэта падабаецца?** (“Do you like it?”), **Я Вас кахаю**, **Можна пазычыць Ваш слоўнік?** (“May I borrow your dictionary?”).",
    "The verb changes too. Informal verbs end in **-еш**, polite verbs in **-еце**: **Ты не разумееш?** (“Don’t you understand?”) against **Вы ведаеце англійскую?** and **Вы размаўляеце па-англійску?** (both “Do you speak English?”).",
    "The pair **Ты нядаўна прыехаў?** and **Вы нядаўна прыйшлі?** has the same English gloss, “Are you new?”, so the difference is only register. Even with polite Вы addressed to one person the adjective stays singular: **Вы добрая начальніца** (“You’re a good boss”). In the corpus the polite singular Вы, Вас, Вам, Ваш is written with a capital, as in **Я ведаю, што Вы настаўніца** (“I know that you are a teacher”).",
    "Use ты with friends and family and Вы with strangers, older people and in service settings."
   ],
   "ex": [
    [
     "Ты нядаўна прыехаў?",
     "Ty niadaŭna pryjechaŭ? — Are you new?"
    ],
    [
     "Вы нядаўна прыйшлі?",
     "Vy niadaŭna pryjšli? — Are you new?"
    ],
    [
     "Табе падабаецца спяваць?",
     "Tabie padabajecca spiavać? — Do you like singing?"
    ],
    [
     "Вам гэта падабаецца?",
     "Vam heta padabajecca? — Do you like it?"
    ],
    [
     "Я цябе кахаю.",
     "Ja ciabie kachaju. — I love you."
    ],
    [
     "Я Вас кахаю.",
     "Ja vas kachaju. — I love you."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Belarusian: Are you new?",
     [
      "Ты нядаўна прыехаў?"
     ]
    ],
    [
     "Ask a stranger politely in Belarusian: Are you new?",
     [
      "Вы нядаўна прыйшлі?"
     ]
    ],
    [
     "Ask a friend in Belarusian: Do you like singing?",
     [
      "Табе падабаецца спяваць?"
     ]
    ],
    [
     "Ask a stranger politely in Belarusian: Do you like it?",
     [
      "Вам гэта падабаецца?"
     ]
    ],
    [
     "Say politely in Belarusian: I love you.",
     [
      "Я Вас кахаю.",
      "Я люблю Вас."
     ]
    ],
    [
     "Say to a friend in Belarusian: I love you.",
     [
      "Я цябе кахаю.",
      "Я кахаю цябе!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Знаёмства з Вамі",
   "lines": [
    [
     "A",
     "Добры дзень! Вы тут нядаўна?",
     "Dobry dzień! Vy tut niadaŭna? — Hello! Are you new here?"
    ],
    [
     "B",
     "Так. Вы ведаеце англійскую?",
     "Tak. Vy viedajecie anhlijskuju? — Yes. Do you speak English?"
    ],
    [
     "A",
     "Так. Што вам трэба?",
     "Tak. Što vam treba? — Yes. What do you need?"
    ],
    [
     "B",
     "Можна пазычыць Ваш слоўнік?",
     "Možna pazyčyć vaš sloŭnik? — May I borrow your dictionary?"
    ],
    [
     "A",
     "Калі ласка.",
     "Kali laska. — Please."
    ],
    [
     "B",
     "Дзякуй. Калі ў Вас дзень нараджэння?",
     "Dziakuj. Kali ŭ vas dzień naradžennia? — Thank you. When is your birthday?"
    ]
   ],
   "qs": [
    {
     "q": "What does B want to borrow?",
     "a": [
      "a dictionary"
     ]
    },
    {
     "q": "Do they address each other politely?",
     "a": [
      "yes",
      "they both use Вы"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet a stranger on the street and ask politely whether they like it.",
    "criteria": [
     "Uses the polite Вам",
     "Does not use табе"
    ],
    "model": [
     "Вам гэта падабаецца?",
     "Vam heta padabajecca? — Do you like it?"
    ],
    "evidence": [
     "Табе падабаецца спяваць?",
     "Tabie padabajecca spiavać? — Do you like singing?"
    ]
   },
   {
    "prompt": "You ask your close friend whether she likes singing.",
    "criteria": [
     "Uses the informal Табе",
     "Does not use Вам"
    ],
    "model": [
     "Табе падабаецца спяваць?",
     "Tabie padabajecca spiavać? — Do you like singing?"
    ],
    "evidence": [
     "Вам гэта падабаецца?",
     "Vam heta padabajecca? — Do you like it?"
    ]
   },
   {
    "prompt": "You ask a newcomer, whom you do not know, whether they came recently.",
    "criteria": [
     "Uses Вы and the -це style",
     "Does not use ты"
    ],
    "model": [
     "Вы нядаўна прыйшлі?",
     "Vy niadaŭna pryjšli? — Are you new?"
    ],
    "evidence": [
     "Ты нядаўна прыехаў?",
     "Ty niadaŭna pryjechaŭ? — Are you new?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite and informal requests: калі ласка and Вы не маглі б",
  "goal": "Ask for something with an informal imperative plus калі ласка, or politely with Вы не маглі б and можна.",
  "can": [
   "I can say Паглядзі на мяне, калі ласка to a friend.",
   "I can ask a stranger Вы не маглі б мне дапамагчы?",
   "I can ask Можна пазычыць Ваш слоўнік?"
  ],
  "words": [
   [
    "дай",
    "give (informal)",
    "verb",
    "daj"
   ],
   [
    "вады",
    "of water",
    "n",
    "vady"
   ],
   [
    "паглядзі",
    "look (informal)",
    "verb",
    "pahliadzi"
   ],
   [
    "ветлівым",
    "polite (instrumental)",
    "adj",
    "vietlivym"
   ],
   [
    "маглі",
    "could (plural, polite)",
    "verb",
    "mahli"
   ],
   [
    "пазычыць",
    "to borrow",
    "verb",
    "pazýčycʹ"
   ],
   [
    "чай",
    "tea",
    "n",
    "čaj"
   ],
   [
    "лімонам",
    "lemon (with)",
    "n",
    "limonam"
   ],
   [
    "патрэбна",
    "needed",
    "adj",
    "patrébna"
   ]
  ],
  "grammar": {
   "title": "Register: polite requests and informal commands",
   "summary": "A friend gets an imperative with калі ласка; a stranger gets a question: Вы не маглі б мне дапамагчы?",
   "body": [
    "With a friend the request is an informal imperative plus **калі ласка** (“please”): **Калі ласка, дай мне вады!** (“Please, give me water!”), **Паглядзі на мяне, калі ласка** (“Please look at me”), **Калі ласка, будзь ветлівым** (“Please be polite”). The place of калі ласка is free: at the start or the end.",
    "With a stranger or a superior the request becomes a question with polite **Вы** and the conditional particle: **Вы не маглі б мне дапамагчы?** (“Can you help me?”). The verb **маглі** is the plural form, as with polite Вы everywhere in this course.",
    "Another polite route is **можна** with an infinitive and the capitalised **Ваш**: **Можна пазычыць Ваш слоўнік?** (“May I borrow your dictionary?”). The polite question about a need uses **Вам**: **Калі Вам гэта патрэбна?** (“When do you need it by?”).",
    "In shops the short form is enough: **Чай з лімонам, калі ласка** (“A tea with lemon, please”)."
   ],
   "ex": [
    [
     "Калі ласка, дай мне вады!",
     "Kali laska, daj mnie vady! — Please, give me water!"
    ],
    [
     "Паглядзі на мяне, калі ласка.",
     "Pahliadzi na mianie, kali laska. — Please look at me."
    ],
    [
     "Калі ласка, будзь ветлівым.",
     "Kali laska, budź vietlivym. — Please be polite."
    ],
    [
     "Вы не маглі б мне дапамагчы?",
     "Vy nie mahli b mnie dapamahčy? — Can you help me?"
    ],
    [
     "Можна пазычыць Ваш слоўнік?",
     "Možna pazyčyć vaš sloŭnik? — May I borrow your dictionary?"
    ],
    [
     "Чай з лімонам, калі ласка.",
     "Čaj z limonam, kali laska. — A tea with lemon, please."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Belarusian: Please, give me water!",
     [
      "Калі ласка, дай мне вады!"
     ]
    ],
    [
     "Ask a friend in Belarusian: Please look at me.",
     [
      "Паглядзі на мяне, калі ласка."
     ]
    ],
    [
     "Ask a stranger politely in Belarusian: Can you help me?",
     [
      "Вы не маглі б мне дапамагчы?"
     ]
    ],
    [
     "Ask politely in Belarusian: May I borrow your dictionary?",
     [
      "Можна пазычыць Ваш слоўнік?"
     ]
    ],
    [
     "Ask politely in Belarusian: When do you need it by?",
     [
      "Калі Вам гэта патрэбна?"
     ]
    ],
    [
     "Order in Belarusian: A tea with lemon, please.",
     [
      "Чай з лімонам, калі ласка."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Прашу Вас",
   "lines": [
    [
     "A",
     "Вы не маглі б мне дапамагчы?",
     "Vy nie mahli b mnie dapamahčy? — Can you help me?"
    ],
    [
     "B",
     "Што вам трэба?",
     "Što vam treba? — What do you need?"
    ],
    [
     "A",
     "Можна пазычыць Ваш слоўнік?",
     "Možna pazyčyć vaš sloŭnik? — May I borrow your dictionary?"
    ],
    [
     "B",
     "Калі ласка.",
     "Kali laska. — Please."
    ],
    [
     "A",
     "Калі Вам гэта патрэбна?",
     "Kali vam heta patrebna? — When do you need it by?"
    ],
    [
     "B",
     "Чай з лімонам, калі ласка.",
     "Čaj z limonam, kali laska. — A tea with lemon, please."
    ],
    [
     "A",
     "Паглядзі на мяне, калі ласка.",
     "Pahliadzi na mianie, kali laska. — Please look at me."
    ],
    [
     "B",
     "Калі ласка, будзь ветлівым.",
     "Kali laska, budź vietlivym. — Please be polite."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to borrow?",
     "a": [
      "a dictionary"
     ]
    },
    {
     "q": "What does B order?",
     "a": [
      "tea with lemon"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at a train station and ask a stranger politely to help you.",
    "criteria": [
     "Uses Вы не маглі б",
     "Does not use an informal imperative"
    ],
    "model": [
     "Вы не маглі б мне дапамагчы?",
     "Vy nie mahli b mnie dapamahčy? — Can you help me?"
    ],
    "evidence": [
     "Калі ласка, дай мне вады!",
     "Kali laska, daj mnie vady! — Please, give me water!"
    ]
   },
   {
    "prompt": "You ask your younger brother to look at you.",
    "criteria": [
     "Uses the informal imperative паглядзі",
     "Adds калі ласка"
    ],
    "model": [
     "Паглядзі на мяне, калі ласка.",
     "Pahliadzi na mianie, kali laska. — Please look at me."
    ],
    "evidence": [
     "Калі ласка, дай мне вады!",
     "Kali laska, daj mnie vady! — Please, give me water!"
    ]
   },
   {
    "prompt": "You ask your teacher whether you may borrow her dictionary.",
    "criteria": [
     "Uses можна",
     "Uses the capitalised Ваш"
    ],
    "model": [
     "Можна пазычыць Ваш слоўнік?",
     "Možna pazyčyć vaš sloŭnik? — May I borrow your dictionary?"
    ],
    "evidence": [
     "У цябе ёсьць слоўнік?",
     "U ciabie jość sloŭnik? — Do you have a dictionary?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal writing: Вы, вы and notices",
  "goal": "Distinguish the capitalised Вы of a letter to one person from the general вы of notices and use formal wording.",
  "can": [
   "I can write to one person with Вы: Я ведаю, што Вы настаўніца.",
   "I can recognise the general вы in notices: дзе вы плануеце вучыцца.",
   "I can read formal advice: Раім правяраць …"
  ],
  "words": [
   [
    "раім",
    "we advise",
    "verb",
    "raim"
   ],
   [
    "правяраць",
    "to check",
    "verb",
    "praviarać"
   ],
   [
    "каюта",
    "cabin",
    "n",
    "kajuta"
   ],
   [
    "ваша",
    "your (notice)",
    "pron",
    "vaša"
   ],
   [
    "інфармацыю",
    "information",
    "n",
    "infarmacyju"
   ],
   [
    "патрабаванні",
    "requirements",
    "n",
    "patrabavanni"
   ],
   [
    "плануеце",
    "you plan",
    "verb",
    "planujecie"
   ],
   [
    "вучыцца",
    "to study",
    "verb",
    "vučýcca"
   ],
   [
    "афіцыйна",
    "officially",
    "adv",
    "aficyjna"
   ],
   [
    "прабачэння",
    "of an apology",
    "n",
    "prabačennia"
   ]
  ],
  "grammar": {
   "title": "Register: Вы in letters and вы in notices",
   "summary": "A letter to one person writes Вы with a capital: Я ведаю, што Вы настаўніца; a general notice writes вы and ваша.",
   "body": [
    "When a writer addresses one person with respect the corpus capitalises the pronoun: **Я ведаю, што Вы настаўніца** (“I know that you are a teacher”), **Калі Вам гэта патрэбна?** (“When do you need it by?”). The plural or generic **вы** has no capital: **Вы такія маладыя** (“You’re so young”) and **Вы ніколі не будзеце самотныя** (“You’ll never be alone”).",
    "Notices and guidebooks address any reader and use lower-case forms: **Падрабязную інфармацыю пра згаданыя патрабаванні можна атрымаць у навучальнай установе, а таксама ў іміграцыйнай службе той краіны, дзе вы плануеце вучыцца** (“Check with the institution … for detailed requirements”) and **Раім правяраць, дзе знаходзіцца ваша каюта, калі вы перасякаеце паўночную частку Балтыйскага мора ўзімку …**.",
    "Notice style prefers impersonal wording: **можна атрымаць** (“can be obtained”) and the editorial **Раім** (“we advise”) with an infinitive, rather than a command to a named person.",
    "Official apologies are also formal: **Паштовая служба … афіцыйна папрасіла прабачэння ў грамадзян** (“the post office released their apology to citizens”)."
   ],
   "ex": [
    [
     "Я ведаю, што Вы настаўніца.",
     "Ja viedaju, što vy nastaŭnica. — I know that you are a teacher."
    ],
    [
     "Калі Вам гэта патрэбна?",
     "Kali vam heta patrebna? — When do you need it by?"
    ],
    [
     "Вы такія маладыя.",
     "Vy takija maladyja. — You're so young."
    ],
    [
     "Падрабязную інфармацыю пра згаданыя патрабаванні можна атрымаць у навучальнай установе, а таксама ў іміграцыйнай службе той краіны, дзе вы плануеце вучыцца.",
     "Padrabiaznuju infarmacyju pra zhadanyja patrabavanni možna atrymać u navučaĺnaj ustanovie, a taksama ŭ imihracyjnaj službie toj krainy, dzie vy planujecie vučycca. — Check with the institution, as well as the immigration department for the country you wish to study in for detailed requirements."
    ],
    [
     "Вы ніколі не будзеце самотныя.",
     "Vy nikoli nie budziecie samotnyja. — You'll never be alone."
    ]
   ],
   "drills": [
    [
     "Write respectfully to one woman: I know that you are a teacher.",
     [
      "Я ведаю, што Вы настаўніца."
     ]
    ],
    [
     "Write respectfully: When do you need it by?",
     [
      "Калі Вам гэта патрэбна?"
     ]
    ],
    [
     "Say to several people: You’re so young.",
     [
      "Вы такія маладыя."
     ]
    ],
    [
     "Say to several people: You’ll never be alone.",
     [
      "Вы ніколі не будзеце самотныя."
     ]
    ],
    [
     "Say in Belarusian: I left you a message.",
     [
      "Я пакінуў вам паведамленне.",
      "Я пакінула вам паведамленне."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Афіцыйная размова",
   "lines": [
    [
     "A",
     "Што вы сказалі?",
     "Što vy skazali? — What did you say?"
    ],
    [
     "B",
     "Я пакінуў вам паведамленне.",
     "Ja pakinuŭ vam paviedamliennie. — I left you a message."
    ],
    [
     "A",
     "Калі Вам гэта патрэбна?",
     "Kali vam heta patrebna? — When do you need it by?"
    ],
    [
     "B",
     "Вы ведаеце чаму.",
     "Vy viedajecie čamu. — You know why."
    ],
    [
     "A",
     "Я ведаю, што Вы настаўніца.",
     "Ja viedaju, što vy nastaŭnica. — I know that you are a teacher."
    ],
    [
     "B",
     "Можна пазычыць Ваш слоўнік?",
     "Možna pazyčyć vaš sloŭnik? — May I borrow your dictionary?"
    ]
   ],
   "qs": [
    {
     "q": "What did B leave for A?",
     "a": [
      "a message"
     ]
    },
    {
     "q": "What does A know about B?",
     "a": [
      "that she is a teacher",
      "she is a teacher"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You write a respectful note to your teacher and say you know she is a teacher.",
    "criteria": [
     "Capitalises Вы",
     "Does not use ты"
    ],
    "model": [
     "Я ведаю, што Вы настаўніца.",
     "Ja viedaju, što vy nastaŭnica. — I know that you are a teacher."
    ],
    "evidence": [
     "Вы такія маладыя.",
     "Vy takija maladyja. — You're so young."
    ]
   },
   {
    "prompt": "You write a notice for any student telling them where to get detailed requirements.",
    "criteria": [
     "Uses the lower-case вы",
     "Uses the impersonal можна атрымаць"
    ],
    "model": [
     "Падрабязную інфармацыю пра згаданыя патрабаванні можна атрымаць у навучальнай установе, а таксама ў іміграцыйнай службе той краіны, дзе вы плануеце вучыцца.",
     "Padrabiaznuju infarmacyju pra zhadanyja patrabavanni možna atrymać u navučaĺnaj ustanovie, a taksama ŭ imihracyjnaj službie toj krainy, dzie vy planujecie vučycca. — Check with the institution, as well as the immigration department for the country you wish to study in for detailed requirements."
    ],
    "evidence": [
     "Я ведаю, што Вы настаўніца.",
     "Ja viedaju, što vy nastaŭnica. — I know that you are a teacher."
    ]
   },
   {
    "prompt": "You ask your boss in writing when she needs the work.",
    "criteria": [
     "Capitalises Вам",
     "Uses a polite question"
    ],
    "model": [
     "Калі Вам гэта патрэбна?",
     "Kali vam heta patrebna? — When do you need it by?"
    ],
    "evidence": [
     "Калі ў Вас дзень нараджэння?",
     "Kali ŭ vas dzień naradžennia? — When is your birthday?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Інакш кажучы: paraphrasing and summing up",
  "goal": "Restate, specify and conclude with нарэшце, інакш кажучы, гэта значыць and адным словам.",
  "can": [
   "I can restate: Я далёкі ад грошай; інакш кажучы, я бедны.",
   "I can specify: …, гэта значыць, 25 жніўня.",
   "I can conclude: Адным словам, …"
  ],
  "words": [
   [
    "нарэшце",
    "finally",
    "adv",
    "naréšcje"
   ],
   [
    "інакш кажучы",
    "in other words",
    "phrase",
    "inakš kažučy"
   ],
   [
    "гэта значыць",
    "that is to say",
    "phrase",
    "heta značyć"
   ],
   [
    "адным словам",
    "in a word",
    "phrase",
    "adnym slovam"
   ],
   [
    "па словах",
    "according to",
    "phrase",
    "pa slovach"
   ],
   [
    "больш за ўсё",
    "above all",
    "phrase",
    "boĺš za ŭsio"
   ],
   [
    "бедны",
    "poor",
    "adj",
    "biedny"
   ],
   [
    "вечарына",
    "party",
    "n",
    "viečaryna"
   ],
   [
    "наступную суботу",
    "next Saturday",
    "phrase",
    "nastupnuju subotu"
   ],
   [
    "знайшоў",
    "found",
    "verb",
    "znajšoŭ"
   ]
  ],
  "grammar": {
   "title": "Paraphrasing and summing up",
   "summary": "Belarusian restates with інакш кажучы, specifies with гэта значыць and concludes with адным словам.",
   "body": [
    "**Нарэшце** (“finally”) marks the end of a wait or search: **Цягнік нарэшце прыехаў** (“The train finally arrived”) and **Я нарэшце знайшоў рашэнне гэтай праблемы** (“I finally found the solution to the problem”).",
    "**Інакш кажучы** introduces a restatement after a semicolon: **Я далёкі ад грошай; інакш кажучы, я бедны** (“Money and I are strangers; in other words, I am poor”). **Гэта значыць** makes a statement exact: **Вечарына адбудзецца ў наступную суботу, гэта значыць, 25 жніўня** (“A party will be held next Saturday, that is to say, on August 25th”).",
    "**Адным словам** (“in a word”) opens a summary: **Адным словам, уласны аўтамабіль выдатна падыдзе для падарожжа, аднак …**. **Па словах** (“according to”) attributes a statement, as in **Па словах пацярпелага Францішака Коваля …**. Each connector is followed by a comma.",
    "Use these markers to keep long arguments clear: restate, then specify, then conclude."
   ],
   "ex": [
    [
     "Цягнік нарэшце прыехаў.",
     "Ciahnik narešcie pryjechaŭ. — The train finally arrived."
    ],
    [
     "Я нарэшце знайшоў рашэнне гэтай праблемы.",
     "Ja narešcie znajšoŭ rašennie hetaj prabliemy. — I finally found the solution to the problem."
    ],
    [
     "Я далёкі ад грошай; інакш кажучы, я бедны.",
     "Ja dalioki ad hrošaj; inakš kažučy, ja biedny. — Money and I are strangers; in other words, I am poor."
    ],
    [
     "Вечарына адбудзецца ў наступную суботу, гэта значыць, 25 жніўня.",
     "Viečaryna adbudziecca ŭ nastupnuju subotu, heta značyć, 25 žniŭnia. — A party will be held next Saturday, that is to say, on August 25th."
    ],
    [
     "Адным словам, уласны аўтамабіль выдатна падыдзе для падарожжа, аднак яго не вельмі зручна выкарыстоўваць у якасці палаткі для адпачынку.",
     "Adnym slovam, ulasny aŭtamabiĺ vydatna padydzie dlia padarožža, adnak jaho nie vieĺmi zručna vykarystoŭvać u jakasci palatki dlia adpačynku. — In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ]
   ],
   "drills": [
    [
     "Say in Belarusian: The train finally arrived.",
     [
      "Цягнік нарэшце прыехаў."
     ]
    ],
    [
     "Say in Belarusian: I finally found the solution to the problem.",
     [
      "Я нарэшце знайшоў рашэнне гэтай праблемы."
     ]
    ],
    [
     "Say in Belarusian: Money and I are strangers; in other words, I am poor.",
     [
      "Я далёкі ад грошай; інакш кажучы, я бедны."
     ]
    ],
    [
     "Say in Belarusian: A party will be held next Saturday, that is to say, on August 25th.",
     [
      "Вечарына адбудзецца ў наступную суботу, гэта значыць, 25 жніўня."
     ]
    ],
    [
     "Say in Belarusian: I love this book above all.",
     [
      "Я люблю гэтую кнігу больш за ўсё."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Што гэта значыць?",
   "lines": [
    [
     "A",
     "Цягнік нарэшце прыехаў.",
     "Ciahnik narešcie pryjechaŭ. — The train finally arrived."
    ],
    [
     "B",
     "Я нарэшце знайшоў рашэнне гэтай праблемы.",
     "Ja narešcie znajšoŭ rašennie hetaj prabliemy. — I finally found the solution to the problem."
    ],
    [
     "A",
     "Я далёкі ад грошай; інакш кажучы, я бедны.",
     "Ja dalioki ad hrošaj; inakš kažučy, ja biedny. — Money and I are strangers; in other words, I am poor."
    ],
    [
     "B",
     "Вечарына адбудзецца ў наступную суботу, гэта значыць, 25 жніўня.",
     "Viečaryna adbudziecca ŭ nastupnuju subotu, heta značyć, 25 žniŭnia. — A party will be held next Saturday, that is to say, on August 25th."
    ],
    [
     "A",
     "Я люблю гэтую кнігу больш за ўсё.",
     "Ja liubliu hetuju knihu boĺš za ŭsio. — I love this book above all."
    ],
    [
     "B",
     "Не, дзякуй.",
     "Nie, dziakuj. — No, thank you."
    ]
   ],
   "qs": [
    {
     "q": "When is the party?",
     "a": [
      "next Saturday, August 25th"
     ]
    },
    {
     "q": "What did B finally find?",
     "a": [
      "the solution to the problem"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short story in Belarusian (120–150 words): say that the train finally arrived, that you finally found a solution, restate your situation in other words and give an exact date with гэта значыць.",
   "sub": "Uses нарэшце, інакш кажучы and гэта значыць, each with its comma.",
   "use": [
    "нарэшце",
    "вечарына"
   ],
   "model": [
    "Увесь месяц я шукаў месца, дзе магла б прайсці вечарына для маіх старых сяброў. Рэстараны, якія мне падабаліся, каштавалі надта дорага, а я далёкі ад багацця; інакш кажучы, я бедны студэнт. Сябар параіў мне паглядзець стары дом за горадам, які належыць яго бабулі. Учора раніцай я пайшоў на вакзал, але майго цягніка не было. Я чакаў дзве гадзіны і ўжо збіраўся вярнуцца дадому. Цягнік нарэшце прыехаў, і ў вагоне я пазнаёміўся з жанчынай, якая працуе ў клубе ў суседняй вёсцы. Я расказаў ёй пра свой клопат, і яна адразу прапанавала нам вялікую залу, прычым зусім бясплатна. Так я нарэшце знайшоў рашэнне гэтай праблемы. Вечарына адбудзецца ў наступную суботу, гэта значыць 25 жніўня. Дом я так і не ўбачыў, але не шкадую. Інакш кажучы, гэтае спазненне прынесла мне ўдачу.",
    "The model tells a complete story, with a restatement after інакш кажучы and an exact date after гэта значыць."
   ]
  }
 }
]);
