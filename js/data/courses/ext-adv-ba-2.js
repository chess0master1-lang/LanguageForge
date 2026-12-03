import { advBlock } from './_adv.js';

// Bashkir B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BA_2 = advBlock('ba', 27, [
 {
  "level": "B1",
  "title": "Informal and polite address: һин and һеҙ",
  "goal": "I can choose between familiar һин and polite һеҙ and match the verb and possessive endings to the person I address.",
  "can": [
   "I can address one friend with һин, һине and -ың: Һин – Эмили., Атайың ҡайҙа эшләй?",
   "I can address a customer or reader politely with һеҙ, һеҙгә and тейешһегеҙ: Һеҙгә ҡағиҙәне аңлата алмайым.",
   "I can tell familiar from polite wording in a short written text."
  ],
  "words": [
   [
    "һин",
    "you (familiar, one person)",
    "pron",
    "Hin"
   ],
   [
    "һеҙ",
    "you (polite)",
    "pron",
    "Heð"
   ],
   [
    "һине",
    "you (familiar, object)",
    "pron",
    "Hine"
   ],
   [
    "һеҙгә",
    "to you (polite)",
    "pron",
    "Heðgä"
   ],
   [
    "ҡағиҙәне",
    "the rule (object)",
    "n",
    "Qaghiðäne"
   ],
   [
    "аңлата",
    "explains",
    "v",
    "Anglata"
   ],
   [
    "тейешһегеҙ",
    "you must (polite)",
    "v",
    "Teyeshhegeð"
   ],
   [
    "атайың",
    "your father",
    "n",
    "Atayyng"
   ],
   [
    "һайларға",
    "to choose",
    "v",
    "Haylargha"
   ],
   [
    "шылтыратып",
    "by phoning",
    "v",
    "Shyltyratyp"
   ],
   [
    "бронь",
    "booking",
    "n",
    "Bron"
   ],
   [
    "тирә-яғығыҙҙы",
    "your surroundings (polite, object)",
    "n",
    "Tirä-yaghyghyððy"
   ]
  ],
  "grammar": {
   "title": "Familiar and polite you: һин and һеҙ",
   "summary": "Һин – Эмили. addresses one friend (You're Emily.), while Һеҙгә ҡағиҙәне аңлата алмайым. speaks politely (I can't explain the rule to you.).",
   "body": [
    "Bashkir has two words for you. **һин** is the familiar form for one person you know well, as in **Һин – Эмили.** (You're Emily.) and **Мин һине яратам.** (I love you), where **һине** is һин with the object ending.",
    "The polite form is **һеҙ**, with the object form **һеҙгә** (to you): **Һеҙгә ҡағиҙәне аңлата алмайым.** (I can't explain the rule to you.) Advice written for a general reader uses һеҙ as well: **Һеҙ Альянста йыш осоусы авиакомпанияны иғтибар менән һайларға тейешһегеҙ.** (You should choose your Frequent Flyer airline in an alliance carefully.)",
    "The verb and the possessive show the register too, because Bashkir marks the person with suffixes (the documented feature \"subject affixes on verb\"). A polite verb ends in **-һегеҙ**: **тейешһегеҙ** (you must) in **Бөтә осраҡтарҙа ла һеҙ, авиакомпанияға тура шылтыратып, бронь яһарға тейешһегеҙ.** (In all cases, you must book by phone directly with the airline.) The polite possessive ends in **-егеҙ / -ығыҙ**: **үҙегеҙҙең именлегегеҙ өсөн тирә-яғығыҙҙы** (for your own safety ... your surroundings).",
    "The familiar possessive ends in **-ың**: **Атайың ҡайҙа эшләй?** (Where does your father work?). So use һин, һине and -ың with a friend or relative; use һеҙ, һеҙгә, -һегеҙ and -егеҙ / -ығыҙ with a stranger, a customer or a reader, as in the polite greeting **Һаумыһығыҙ!** you already know."
   ],
   "ex": [
    [
     "Һин – Эмили.",
     "Hin – emili. — You're Emily."
    ],
    [
     "Мин һине яратам.",
     "Min hine yaratam. — I love you."
    ],
    [
     "Атайың ҡайҙа эшләй?",
     "Atayyng qayða eshläy? — Where does your father work?"
    ],
    [
     "Һеҙгә ҡағиҙәне аңлата алмайым.",
     "Heðgä qaghiðäne anglata almayym. — I can't explain the rule to you."
    ],
    [
     "Һеҙ Альянста йыш осоусы авиакомпанияны иғтибар менән һайларға тейешһегеҙ.",
     "Heð alyansta yysh osousy aviakompaniyany ightibar menän haylargha teyeshhegeð. — You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "Ҡорбанды тикшереү өсөн, һеҙ тәүҙә үҙегеҙҙең именлегегеҙ өсөн тирә-яғығыҙҙы ҡарап сығырға тейешһегеҙ.",
     "Qorbandy tikshereü ösön, heð täüðä üðegeððeng imenlegegeð ösön tirä-yaghyghyððy qarap syghyrgha teyeshhegeð. — To Check the victim, you must first survey the scene to ensure your safety."
    ]
   ],
   "drills": [
    [
     "Say in Bashkir (to a friend): You're Emily.",
     [
      "Һин – Эмили."
     ]
    ],
    [
     "Say in Bashkir (to a friend): I love you.",
     [
      "Мин һине яратам."
     ]
    ],
    [
     "Say in Bashkir (to a friend): Where does your father work?",
     [
      "Атайың ҡайҙа эшләй?"
     ]
    ],
    [
     "Say in Bashkir (polite): I can't explain the rule to you.",
     [
      "Һеҙгә ҡағиҙәне аңлата алмайым."
     ]
    ],
    [
     "Say in Bashkir (polite): In all cases, you must book by phone directly with the airline.",
     [
      "Бөтә осраҡтарҙа ла һеҙ, авиакомпанияға тура шылтыратып, бронь яһарға тейешһегеҙ."
     ]
    ],
    [
     "Say in Bashkir (polite): You should choose your Frequent Flyer airline in an alliance carefully.",
     [
      "Һеҙ Альянста йыш осоусы авиакомпанияны иғтибар менән һайларға тейешһегеҙ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the airline desk (polite address)",
   "lines": [
    [
     "A",
     "Һаумыһығыҙ!",
     "Haumyhyghyð! — Hello!"
    ],
    [
     "B",
     "Һаумыһығыҙ!",
     "Haumyhyghyð! — Hello!"
    ],
    [
     "A",
     "Һеҙгә ҡағиҙәне аңлата алмайым.",
     "Heðgä qaghiðäne anglata almayym. — I can't explain the rule to you."
    ],
    [
     "B",
     "Бөтә осраҡтарҙа ла һеҙ, авиакомпанияға тура шылтыратып, бронь яһарға тейешһегеҙ.",
     "Bötä osraqtarða la heð, aviakompaniyagha tura shyltyratyp, bron yahargha teyeshhegeð. — In all cases, you must book by phone directly with the airline."
    ],
    [
     "A",
     "Һеҙ Альянста йыш осоусы авиакомпанияны иғтибар менән һайларға тейешһегеҙ.",
     "Heð alyansta yysh osousy aviakompaniyany ightibar menän haylargha teyeshhegeð. — You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "B",
     "Ҡорбанды тикшереү өсөн, һеҙ тәүҙә үҙегеҙҙең именлегегеҙ өсөн тирә-яғығыҙҙы ҡарап сығырға тейешһегеҙ.",
     "Qorbandy tikshereü ösön, heð täüðä üðegeððeng imenlegegeð ösön tirä-yaghyghyððy qarap syghyrgha teyeshhegeð. — To Check the victim, you must first survey the scene to ensure your safety."
    ]
   ],
   "qs": [
    {
     "q": "Which word for you do the speakers use, familiar or polite?",
     "a": [
      "polite (һеҙ)",
      "һеҙ",
      "polite"
     ]
    },
    {
     "q": "What ending shows the polite you in \"you must\"?",
     "a": [
      "-һегеҙ",
      "тейешһегеҙ"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are a clerk talking to a customer you have never met, and you need to say that you cannot explain the rule to the customer. Use the polite form of you.",
    "criteria": [
     "Uses the polite һеҙгә, not һиңә",
     "Says you cannot explain",
     "Mentions the rule"
    ],
    "model": [
     "Һеҙгә ҡағиҙәне аңлата алмайым.",
     "I can't explain the rule to you."
    ],
    "evidence": [
     "Һеҙгә ҡағиҙәне аңлата алмайым.",
     "I can't explain the rule to you."
    ]
   },
   {
    "prompt": "You are speaking to a close friend whose name is Emily and you say who she is, using the familiar form of you.",
    "criteria": [
     "Uses the familiar һин",
     "Does not use һеҙ",
     "Names Emily"
    ],
    "model": [
     "Һин – Эмили.",
     "You're Emily."
    ],
    "evidence": [
     "Һин – Эмили.",
     "You're Emily."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: official wording against everyday speech",
  "goal": "I can tell official, written wording (passives, announcements) from everyday speech and choose the right one for the situation.",
  "can": [
   "I can recognise official wording with ҡулланыла, иғлан ителде, аныҡланған and белдерҙе.",
   "I can contrast it with everyday sentences built on мин, һин and a direct verb: Мин һине яратам.",
   "I can read a short news-style text and say what makes it formal."
  ],
  "words": [
   [
    "иғлан",
    "announcement",
    "n",
    "Ighlan"
   ],
   [
    "ителде",
    "was done (passive auxiliary)",
    "v",
    "Itelde"
   ],
   [
    "рәсми",
    "official",
    "adj",
    "Räsmi"
   ],
   [
    "бәйләнештә",
    "in communication, in contact",
    "n",
    "Bäyläneshtä"
   ],
   [
    "ҡулланыла",
    "is used",
    "v",
    "Qullanyla"
   ],
   [
    "закон",
    "law",
    "n",
    "Zakon"
   ],
   [
    "сығарыу",
    "issuing, producing",
    "n",
    "Sygharyu"
   ],
   [
    "идаралыҡ",
    "administration, office",
    "n",
    "Idaralyq"
   ],
   [
    "аныҡланған",
    "was identified, was established",
    "v",
    "Anyqlanghan"
   ],
   [
    "тураһында",
    "about",
    "postp",
    "Turahynda"
   ],
   [
    "хаҡында",
    "concerning",
    "postp",
    "Xaqynda"
   ],
   [
    "аҡсаһы",
    "his or her money",
    "n",
    "Aqsahy"
   ]
  ],
  "grammar": {
   "title": "Official and everyday register",
   "summary": "Итальян теле Ватиканда закон сығарыу өсөн һәм рәсми бәйләнештә ҡулланыла. is official wording (Vatican City uses Italian in its legislation and official communications), while Мин һине яратам. is everyday speech.",
   "body": [
    "Official and written Bashkir prefers the passive and the verbal noun to a plain active verb. **Итальян теле Ватиканда закон сығарыу өсөн һәм рәсми бәйләнештә ҡулланыла.** (Vatican City uses Italian in its legislation and official communications.) has the passive **ҡулланыла** (is used), the verbal noun **сығарыу** (issuing) and the word **рәсми** (official).",
    "Announcements use the same tools: **Үлем сәбәбе-эстәге үт юлынның яман шеше ауылыуы тип иғлан ителде.** (The cause of death was announced as intrahepatic bile duct cancer.) has the passive **иғлан ителде**, and **Осоусының эскадрилья командиры Дилокрит Паттави икәне аныҡланған.** (The pilot was identified as Squadron Leader Dilokrit Pattavee.) has **аныҡланған**. Official bodies are named as the source with **белдерҙе** (announced), as in the sentence about **идаралыҡ** (the administration).",
    "Everyday speech is the opposite: a speaker or a listener is named and the verb is active. **Мин һине яратам.** (I love you.), **Һин – Эмили.** (You're Emily.) and **Атайың ҡайҙа эшләй?** (Where does your father work?) use мин, һин and -ың directly, with no passive and no verbal noun.",
    "So the choice of register shows in the structure. Use the passive, verbal nouns and **рәсми** vocabulary in official or written reports, and personal pronouns with active verbs in conversation. When you must address a stranger directly, remember һеҙ from the previous unit."
   ],
   "ex": [
    [
     "Итальян теле Ватиканда закон сығарыу өсөн һәм рәсми бәйләнештә ҡулланыла.",
     "Italyan tele vatikanda zakon sygharyu ösön häm räsmi bäyläneshtä qullanyla. — Vatican City uses Italian in its legislation and official communications."
    ],
    [
     "Үлем сәбәбе-эстәге үт юлынның яман шеше ауылыуы тип иғлан ителде.",
     "Ülem säbäbe-estäge üt yulynnyng yaman sheshe auylyuy tip ighlan itelde. — The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "Осоусының эскадрилья командиры Дилокрит Паттави икәне аныҡланған.",
     "Osousynyng eskadrilya komandiry dilokrit pattavi ikäne anyqlanghan. — The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "Мин һине яратам.",
     "Min hine yaratam. — I love you."
    ],
    [
     "Атайың ҡайҙа эшләй?",
     "Atayyng qayða eshläy? — Where does your father work?"
    ],
    [
     "Һин – Эмили.",
     "Hin – emili. — You're Emily."
    ]
   ],
   "drills": [
    [
     "Say in Bashkir (official wording): Vatican City uses Italian in its legislation and official communications.",
     [
      "Итальян теле Ватиканда закон сығарыу өсөн һәм рәсми бәйләнештә ҡулланыла."
     ]
    ],
    [
     "Say in Bashkir (official wording): The cause of death was announced as intrahepatic bile duct cancer.",
     [
      "Үлем сәбәбе-эстәге үт юлынның яман шеше ауылыуы тип иғлан ителде."
     ]
    ],
    [
     "Say in Bashkir (official wording): The pilot was identified as Squadron Leader Dilokrit Pattavee.",
     [
      "Осоусының эскадрилья командиры Дилокрит Паттави икәне аныҡланған."
     ]
    ],
    [
     "Say in Bashkir (everyday speech): I love you.",
     [
      "Мин һине яратам."
     ]
    ],
    [
     "Say in Bashkir (everyday speech): Where does your father work?",
     [
      "Атайың ҡайҙа эшләй?"
     ]
    ],
    [
     "Say in Bashkir (official wording): Computers today are used to manipulate pictures and videos.",
     [
      "Бөгөн компьютерҙар һүрәттәр һәм видеолар менән эш итеү өсөн ҡулланыла."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An official statement and a friendly reply",
   "lines": [
    [
     "A",
     "Полиция әйтеүенсә, мәйет, күрәһең. унда бер тәүлек самаһы ятҡан.",
     "Politsiya äyteüyensä, mäyet, küräheng. unda ber täülek samahy yatqan. — Police said that the body appeared to have been there for about a day."
    ],
    [
     "B",
     "Осоусының эскадрилья командиры Дилокрит Паттави икәне аныҡланған.",
     "Osousynyng eskadrilya komandiry dilokrit pattavi ikäne anyqlanghan. — The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "A",
     "Үлем сәбәбе-эстәге үт юлынның яман шеше ауылыуы тип иғлан ителде.",
     "Ülem säbäbe-estäge üt yulynnyng yaman sheshe auylyuy tip ighlan itelde. — The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "B",
     "Һин – Эмили.",
     "Hin – emili. — You're Emily."
    ],
    [
     "A",
     "Мин һине яратам.",
     "Min hine yaratam. — I love you."
    ],
    [
     "B",
     "Атайың ҡайҙа эшләй?",
     "Atayyng qayða eshläy? — Where does your father work?"
    ]
   ],
   "qs": [
    {
     "q": "Which lines sound official, and which sound like everyday speech?",
     "a": [
      "the first three are official; the last three are everyday speech",
      "official: police, pilot, cause of death; everyday: Emily, love, father"
     ]
    }
   ]
  },
  "text": {
   "title": "Reading the news: official wording",
   "kind": "Article",
   "paras": [
    [
     "Төньяҡ Мариан утрауҙарындағы ғәҙәттән тыш хәлдәр буйынса идаралыҡ илдә зыян күрелеү тураһында хәбәр ителмәүе хаҡында белдерҙе. Полиция әйтеүенсә, мәйет, күрәһең. унда бер тәүлек самаһы ятҡан.",
     "Tönyaq marian utrauðaryndaghy ghäðättän tysh xäldär buyynsa idaralyq ildä zyyan küreleü turahynda xäbär itelmäüye xaqynda belderðe. Politsiya äyteüyensä, mäyet, küräheng. unda ber täülek samahy yatqan. — The Northern Marianas emergency management office said that there were no damages reported in the nation. Police said that the body appeared to have been there for about a day."
    ],
    [
     "Итальян теле Ватиканда закон сығарыу өсөн һәм рәсми бәйләнештә ҡулланыла. Бөгөн компьютерҙар һүрәттәр һәм видеолар менән эш итеү өсөн ҡулланыла.",
     "Italyan tele vatikanda zakon sygharyu ösön häm räsmi bäyläneshtä qullanyla. Bögön kompyuterðar hürättär häm videolar menän esh iteü ösön qullanyla. — Vatican City uses Italian in its legislation and official communications. Computers today are used to manipulate pictures and videos."
    ],
    [
     "Үлем сәбәбе-эстәге үт юлынның яман шеше ауылыуы тип иғлан ителде. Осоусының эскадрилья командиры Дилокрит Паттави икәне аныҡланған.",
     "Ülem säbäbe-estäge üt yulynnyng yaman sheshe auylyuy tip ighlan itelde. Osousynyng eskadrilya komandiry dilokrit pattavi ikäne anyqlanghan. — The cause of death was announced as intrahepatic bile duct cancer. The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ]
   ],
   "qs": [
    {
     "q": "Which passive verb in the second paragraph means \"is used\"?",
     "a": [
      "ҡулланыла",
      "qullanıla"
     ]
    },
    {
     "q": "Which word says the administration \"announced\" something?",
     "a": [
      "белдерҙе",
      "beldereðe"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing an official report on a death and announce the cause in the official register, without naming a speaker.",
    "criteria": [
     "Uses the passive иғлан ителде",
     "Does not use мин or һин",
     "States that the cause of death was announced"
    ],
    "model": [
     "Үлем сәбәбе-эстәге үт юлынның яман шеше ауылыуы тип иғлан ителде.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    "evidence": [
     "Үлем сәбәбе-эстәге үт юлынның яман шеше ауылыуы тип иғлан ителде.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ]
   },
   {
    "prompt": "You are chatting with a friend and want to ask where the friend's father works, in everyday speech.",
    "criteria": [
     "Uses the familiar possessive -ың",
     "Uses an active verb",
     "Asks where"
    ],
    "model": [
     "Атайың ҡайҙа эшләй?",
     "Where does your father work?"
    ],
    "evidence": [
     "Атайың ҡайҙа эшләй?",
     "Where does your father work?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures and trends: яҡынса, кәмендә, тапҡыр",
  "goal": "I can report numbers precisely, saying approximately, at least, over and how many times.",
  "can": [
   "I can give an estimate with яҡынса and a minimum with кәмендә.",
   "I can state a multiple with 90 тапҡыр and a surplus with -дән ашыу.",
   "I can write a short factual report with a model answer."
  ],
  "words": [
   [
    "яҡынса",
    "approximately",
    "adv",
    "Yaqynsa"
   ],
   [
    "кәмендә",
    "at least",
    "adv",
    "Kämendä"
   ],
   [
    "ашыу",
    "over, more than",
    "postp",
    "Ashyu"
   ],
   [
    "тәшкил",
    "constitute, make up",
    "n",
    "Täshkil"
   ],
   [
    "мәрәй",
    "point (in a score)",
    "n",
    "Märäy"
   ],
   [
    "артта",
    "behind",
    "adv",
    "Artta"
   ],
   [
    "иҡтисади",
    "economic",
    "adj",
    "Iqtisadi"
   ],
   [
    "күләме",
    "size, volume",
    "n",
    "Küläme"
   ],
   [
    "марка",
    "stamp",
    "n",
    "Marka"
   ],
   [
    "осрағы",
    "case",
    "n",
    "Osraghy"
   ],
   [
    "асыҡланған",
    "was found, was established",
    "v",
    "Asyqlanghan"
   ],
   [
    "һәләк",
    "dead, killed",
    "adj",
    "Häläk"
   ]
  ],
  "grammar": {
   "title": "Precise description of figures",
   "summary": "Берлинда полиция яҡынса 6500 протест күрһәтеүсе булған тип фараз итә. gives an estimate (In Berlin, police estimated 6,500 protestors.).",
   "body": [
    "An estimate is marked by **яҡынса** (approximately) before the number: **Берлинда полиция яҡынса 6500 протест күрһәтеүсе булған тип фараз итә.** (In Berlin, police estimated 6,500 protestors.) The estimate is reported with **тип фараз итә**, the reporting pattern from the B1 units.",
    "A minimum is marked by **кәмендә** (at least): **Һәләк булғандар кәмендә 15 кеше тәшкил итә, һәм был һан артасаҡ тип көтөлә.** (The death toll is at least 15, a figure which is expected to rise.) The verb **тәшкил итә** (makes up) states the total, and **артасаҡ** gives the expected trend.",
    "A multiple uses **тапҡыр** (times) after the number: **Шул ваҡыттан алып 90 тапҡыр Ҡытай иҡтисади күләме арта.** (Since then, China's economic size has grown by 90 times.) More than a number is shown with **-дән ашыу**: **Ул Швеция һәм башҡа 28 ил өсөн 1000-дән ашыу марка сығара.** (He produced over 1,000 stamps for Sweden and 28 other countries.)",
    "A gap in a ranking uses a dative number and **артта ҡалып**: **Джонсон, ете мәрәйгә артта ҡалып, 2243 мәрәй менән икенсе урында тора.** (Seven points behind, Johnson is second with 2,243.) Combine these markers to describe data in full sentences."
   ],
   "ex": [
    [
     "Берлинда полиция яҡынса 6500 протест күрһәтеүсе булған тип фараз итә.",
     "Berlinda politsiya yaqynsa 6500 protest kürhäteüse bulghan tip faraz itä. — In Berlin, police estimated 6,500 protestors."
    ],
    [
     "Һәләк булғандар кәмендә 15 кеше тәшкил итә, һәм был һан артасаҡ тип көтөлә.",
     "Häläk bulghandar kämendä 15 keshe täshkil itä, häm byl han artasaq tip kötölä. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Шул ваҡыттан алып 90 тапҡыр Ҡытай иҡтисади күләме арта.",
     "Shul vaqyttan alyp 90 tapqyr qytay iqtisadi küläme arta. — Since then, China's economic size has grown by 90 times."
    ],
    [
     "Ул Швеция һәм башҡа 28 ил өсөн 1000-дән ашыу марка сығара.",
     "Ul shvetsiya häm bashqa 28 il ösön 1000-dän ashyu marka syghara. — He produced over 1,000 stamps for Sweden and 28 other countries."
    ],
    [
     "Джонсон, ете мәрәйгә артта ҡалып, 2243 мәрәй менән икенсе урында тора.",
     "Djonson, yete märäygä artta qalyp, 2243 märäy menän ikense urynda tora. — Seven points behind, Johnson is second with 2,243."
    ],
    [
     "Америка Ҡушма Штаттары территорияһында тарҡау склероздың (ТС) яҡынса 400 000 осрағы асыҡланған, шулай итеп, был ауырыу йәш һәм урта йәштәге кешеләр араһында бик киң таралған неврологик ауырыу тип һанала.",
     "Amerika qushma shtattary territoriyahynda tarqau sklerozdyng (ts) yaqynsa 400 000 osraghy asyqlanghan, shulay itep, byl auyryu yäsh häm urta yäshtäge keshelär arahynda bik king taralghan nevrologik auyryu tip hanala. — Across the United States of America, there are approximately 400,000 known cases of Multiple Sclerosis (MS), leaving it as the leading neurological disease in younger and middle aged adults."
    ]
   ],
   "drills": [
    [
     "Say in Bashkir: In Berlin, police estimated 6,500 protestors.",
     [
      "Берлинда полиция яҡынса 6500 протест күрһәтеүсе булған тип фараз итә."
     ]
    ],
    [
     "Say in Bashkir: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Һәләк булғандар кәмендә 15 кеше тәшкил итә, һәм был һан артасаҡ тип көтөлә."
     ]
    ],
    [
     "Say in Bashkir: Since then, China's economic size has grown by 90 times.",
     [
      "Шул ваҡыттан алып 90 тапҡыр Ҡытай иҡтисади күләме арта."
     ]
    ],
    [
     "Say in Bashkir: He produced over 1,000 stamps for Sweden and 28 other countries.",
     [
      "Ул Швеция һәм башҡа 28 ил өсөн 1000-дән ашыу марка сығара."
     ]
    ],
    [
     "Say in Bashkir: Seven points behind, Johnson is second with 2,243.",
     [
      "Джонсон, ете мәрәйгә артта ҡалып, 2243 мәрәй менән икенсе урында тора."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reading out the figures",
   "lines": [
    [
     "A",
     "Берлинда полиция яҡынса 6500 протест күрһәтеүсе булған тип фараз итә.",
     "Berlinda politsiya yaqynsa 6500 protest kürhäteüse bulghan tip faraz itä. — In Berlin, police estimated 6,500 protestors."
    ],
    [
     "B",
     "Һәләк булғандар кәмендә 15 кеше тәшкил итә, һәм был һан артасаҡ тип көтөлә.",
     "Häläk bulghandar kämendä 15 keshe täshkil itä, häm byl han artasaq tip kötölä. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "A",
     "Шул ваҡыттан алып 90 тапҡыр Ҡытай иҡтисади күләме арта.",
     "Shul vaqyttan alyp 90 tapqyr qytay iqtisadi küläme arta. — Since then, China's economic size has grown by 90 times."
    ],
    [
     "B",
     "Джонсон, ете мәрәйгә артта ҡалып, 2243 мәрәй менән икенсе урында тора.",
     "Djonson, yete märäygä artta qalyp, 2243 märäy menän ikense urynda tora. — Seven points behind, Johnson is second with 2,243."
    ],
    [
     "A",
     "Ул Швеция һәм башҡа 28 ил өсөн 1000-дән ашыу марка сығара.",
     "Ul shvetsiya häm bashqa 28 il ösön 1000-dän ashyu marka syghara. — He produced over 1,000 stamps for Sweden and 28 other countries."
    ],
    [
     "B",
     "Америка Ҡушма Штаттары территорияһында тарҡау склероздың (ТС) яҡынса 400 000 осрағы асыҡланған, шулай итеп, был ауырыу йәш һәм урта йәштәге кешеләр араһында бик киң таралған неврологик ауырыу тип һанала.",
     "Amerika qushma shtattary territoriyahynda tarqau sklerozdyng (ts) yaqynsa 400 000 osraghy asyqlanghan, shulay itep, byl auyryu yäsh häm urta yäshtäge keshelär arahynda bik king taralghan nevrologik auyryu tip hanala. — Across the United States of America, there are approximately 400,000 known cases of Multiple Sclerosis (MS), leaving it as the leading neurological disease in younger and middle aged adults."
    ]
   ],
   "qs": [
    {
     "q": "Which word marks an estimate in the first line?",
     "a": [
      "яҡынса",
      "approximately"
     ]
    },
    {
     "q": "Which word marks \"at least\" in the second line?",
     "a": [
      "кәмендә",
      "at least"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "Берлинда полиция яҡынса 6500 протест күрһәтеүсе булған тип фараз итә. Һәләк булғандар кәмендә 15 кеше тәшкил итә, һәм был һан артасаҡ тип көтөлә.",
     "Berlinda politsiya yaqynsa 6500 protest kürhäteüse bulghan tip faraz itä. Häläk bulghandar kämendä 15 keshe täshkil itä, häm byl han artasaq tip kötölä. — In Berlin, police estimated 6,500 protestors. The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Шул ваҡыттан алып 90 тапҡыр Ҡытай иҡтисади күләме арта. Ул Швеция һәм башҡа 28 ил өсөн 1000-дән ашыу марка сығара.",
     "Shul vaqyttan alyp 90 tapqyr qytay iqtisadi küläme arta. Ul shvetsiya häm bashqa 28 il ösön 1000-dän ashyu marka syghara. — Since then, China's economic size has grown by 90 times. He produced over 1,000 stamps for Sweden and 28 other countries."
    ],
    [
     "Джонсон, ете мәрәйгә артта ҡалып, 2243 мәрәй менән икенсе урында тора. Америка Ҡушма Штаттары территорияһында тарҡау склероздың (ТС) яҡынса 400 000 осрағы асыҡланған, шулай итеп, был ауырыу йәш һәм урта йәштәге кешеләр араһында бик киң таралған неврологик ауырыу тип һанала.",
     "Djonson, yete märäygä artta qalyp, 2243 märäy menän ikense urynda tora. Amerika qushma shtattary territoriyahynda tarqau sklerozdyng (ts) yaqynsa 400 000 osraghy asyqlanghan, shulay itep, byl auyryu yäsh häm urta yäshtäge keshelär arahynda bik king taralghan nevrologik auyryu tip hanala. — Seven points behind, Johnson is second with 2,243. Across the United States of America, there are approximately 400,000 known cases of Multiple Sclerosis (MS), leaving it as the leading neurological disease in younger and middle aged adults."
    ]
   ],
   "qs": [
    {
     "q": "How many times has China's economic size grown?",
     "a": [
      "90 times",
      "90"
     ]
    },
    {
     "q": "How many cases of multiple sclerosis were identified in the United States?",
     "a": [
      "approximately 400,000",
      "400,000"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short factual report of four to six sentences in Bashkir that gives figures: an estimate with яҡынса, a minimum with кәмендә, a multiple with тапҡыр and a surplus with ашыу. Use only the patterns practised in this unit.",
   "sub": "A good answer states each number with its marker (approximately, at least, times, over) and names who or what the number describes.",
   "use": [
    "яҡынса",
    "кәмендә"
   ],
   "model": [
    "Берлинда полиция яҡынса 6500 протест күрһәтеүсе булған тип фараз итә. Һәләк булғандар кәмендә 15 кеше тәшкил итә, һәм был һан артасаҡ тип көтөлә. Шул ваҡыттан алып 90 тапҡыр Ҡытай иҡтисади күләме арта. Ул Швеция һәм башҡа 28 ил өсөн 1000-дән ашыу марка сығара. Джонсон, ете мәрәйгә артта ҡалып, 2243 мәрәй менән икенсе урында тора.",
    "The model gives an estimate (яҡынса), a minimum (кәмендә), a multiple (тапҡыр), a surplus (ашыу) and a ranking gap in five attested sentences."
   ]
  }
 }
]);
