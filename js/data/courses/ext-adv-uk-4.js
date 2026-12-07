import { advBlock } from './_adv.js';

// Ukrainian B1–C2 depth block: 14 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UK_4 = advBlock('uk', 46, [
 {
  "level": "A1",
  "title": "Моя родина: family and age",
  "goal": "Introduce your family and say how old people are.",
  "can": [
   "Name family members: батько, син, донька, бабуся, дідусь",
   "Ask Скільки йому років? and answer with рік, роки or років",
   "Say who is older: старший за мене, молодша за мене"
  ],
  "words": [
   [
    "родина",
    "family",
    "n",
    "rodýna"
   ],
   [
    "сім'я",
    "family",
    "n",
    "simia"
   ],
   [
    "батько",
    "father",
    "n",
    "bátʹko"
   ],
   [
    "чоловік",
    "husband; man",
    "n",
    "čolovík"
   ],
   [
    "син",
    "son",
    "n",
    "syn"
   ],
   [
    "донька",
    "daughter",
    "n",
    "dónʹka"
   ],
   [
    "дідусь",
    "grandfather",
    "n",
    "didus’"
   ],
   [
    "бабуся",
    "grandmother",
    "n",
    "babúsja"
   ],
   [
    "діти",
    "children",
    "n",
    "dity"
   ],
   [
    "двоє",
    "two (people)",
    "num",
    "dvóje"
   ],
   [
    "років",
    "years (after 5 and more)",
    "n",
    "rokiv"
   ],
   [
    "старший",
    "older, elder (of a man)",
    "adj",
    "stáršyj"
   ],
   [
    "молодша",
    "younger (of a woman)",
    "adj",
    "molodsha"
   ],
   [
    "одружений",
    "married (of a man)",
    "adj",
    "odrúženyj"
   ]
  ],
  "grammar": {
   "title": "Saying how old someone is: мені … років",
   "summary": "Age uses “to me, to him”, not “I am”: Мені сорок років (“I am forty”).",
   "body": [
    "In Ukrainian your age is something that is “to you”. The person is in the dative: **мені** (to me), **тобі**, **вам**, **йому** (to him), **їй** (to her), **Тому** (to Tom). Question: **Скільки Тому років?** (“How old is Tom?”). Answer: **Тому тридцять років.**",
    "The word for “year” changes with the number. After 1, and after numbers that end in the word один, use **рік**: **вісімдесят один рік** (81). After 2, 3 and 4 use **роки**: **три роки**. After 5 and more, and after 11 to 14, use **років**: **п'ять років**, **тринадцять років**.",
    "You can leave the word out when it is clear that you mean age: **Мені сорок.** For the past, add **було**: **коли йому було три роки** (“when he was three”).",
    "To compare ages, use **старший** or **старша** and **молодший** or **молодша** with **за** and the accusative: **Вона молодша за мене.** Say by how much with **на**: **Біл старший за мене на два роки** (“Bill is two years older than me”)."
   ],
   "ex": [
    [
     "Скільки Тому років?",
     "Skil’ky Tomu rokiv? — How old is Tom?"
    ],
    [
     "Мені також сімнадцять років.",
     "Meni takozh simnadtsiat’ rokiv. — I am seventeen years old, too."
    ],
    [
     "Тому тринадцять років, і Мері теж.",
     "Tomu trynadtsiat’ rokiv, i Meri tezh. — Tom is thirteen and Mary is, too."
    ],
    [
     "Їй виповнилося вісімдесят один рік.",
     "Yii vypovnylosia visimdesiat odyn rik. — She turned eighty-one."
    ],
    [
     "Біл старший за мене на два роки.",
     "Bil starshyi za mene na dva roky. — Bill is two years older than I."
    ],
    [
     "Я одружений, і у мене двоє синів.",
     "Ya odruzhenyi, i u mene dvoie syniv. — I am married and I have two sons."
    ]
   ],
   "drills": [
    [
     "Ask in Ukrainian: How old is Tom?",
     [
      "Скільки Тому років?",
      "Скільки років Тому?"
     ]
    ],
    [
     "Say in Ukrainian: Tom is now thirty years old.",
     [
      "Тому зараз тридцять років.",
      "Зараз Тому тридцять років."
     ]
    ],
    [
     "Say in Ukrainian: This is my grandmother.",
     [
      "Це моя бабуся."
     ]
    ],
    [
     "Say in Ukrainian (родина): Do you have a family? (polite)",
     [
      "У вас є родина?",
      "Ви маєте родину?"
     ]
    ],
    [
     "Say in Ukrainian: She is younger than me.",
     [
      "Вона молодша за мене.",
      "Вона молодша від мене.",
      "Вона молодша, ніж я."
     ]
    ],
    [
     "Say in Ukrainian: I am forty years old.",
     [
      "Мені сорок.",
      "Мені сорок років."
     ]
    ]
   ],
   "mistake": [
    "Я сорок років.",
    "Мені сорок років.",
    "Age takes the dative мені (“to me”), not я."
   ]
  },
  "dialogue": {
   "title": "Це мій старший брат (This is my older brother)",
   "lines": [
    [
     "A",
     "Хто це?",
     "Khto tse? — Who is this?"
    ],
    [
     "B",
     "Це мій старший брат.",
     "Tse mii starshyi brat. — This is my older brother."
    ],
    [
     "A",
     "Як його звати?",
     "Yak yoho zvaty? — What is his name?"
    ],
    [
     "B",
     "Його звати Том.",
     "Yoho zvaty Tom. — His name is Tom."
    ],
    [
     "A",
     "Скільки йому років?",
     "Skil’ky yomu rokiv? — How old is he?"
    ],
    [
     "B",
     "Йому тридцять років. Він старший за мене на два роки.",
     "Yomu trydtsiat’ rokiv. Vin starshyi za mene na dva roky. — He is thirty. He is two years older than me."
    ],
    [
     "A",
     "У нього є діти?",
     "U n’oho ye dity? — Does he have children?"
    ],
    [
     "B",
     "Так, у нього двоє синів.",
     "Tak, u n’oho dvoie syniv. — Yes, he has two sons."
    ]
   ],
   "qs": [
    {
     "q": "Who is Tom?",
     "a": [
      "B's older brother",
      "an older brother",
      "her brother",
      "his brother"
     ]
    },
    {
     "q": "How old is Tom?",
     "a": [
      "thirty",
      "30"
     ]
    },
    {
     "q": "How many sons does Tom have?",
     "a": [
      "two",
      "2"
     ]
    }
   ]
  },
  "text": {
   "title": "Моя родина (My family)",
   "kind": "Story",
   "paras": [
    [
     "Мене звати Мері. Мені сорок років. Я одружена.",
     "Mene zvaty Meri. Meni sorok rokiv. Ya odruzhena. — My name is Mary. I am forty years old. I'm married."
    ],
    [
     "Це мій чоловік. Його звати Том. Він старший за мене на три роки. У нас двоє дітей: син і донька. Синові вісім років, а доньці три роки.",
     "Tse mii cholovik. Yoho zvaty Tom. Vin starshyi za mene na try roky. U nas dvoie ditei: syn i don’ka. Synovi visim rokiv, a don’tsi try roky. — This is my husband. His name is Tom. He is three years older than me. We have two children: a son and a daughter. Our son is eight and our daughter is three."
    ],
    [
     "Мій дідусь живе у Києві. Йому вісімдесят один рік. Моя бабуся молодша за нього. Я дуже люблю свою родину.",
     "Mii didus’ zhyve u Kyievi. Yomu visimdesiat odyn rik. Moia babusia molodsha za n’oho. Ya duzhe liubliu svoiu rodynu. — My grandfather lives in Kyiv. He is eighty-one. My grandmother is younger than him. I love my family very much."
    ]
   ],
   "qs": [
    {
     "q": "How old is Mary?",
     "a": [
      "forty",
      "40"
     ]
    },
    {
     "q": "How old is Mary's daughter?",
     "a": [
      "three",
      "3"
     ]
    },
    {
     "q": "Where does the grandfather live?",
     "a": [
      "in Kyiv",
      "Kyiv"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your family: your name and age, two or three people in your family, their names and how old they are. Write 5–8 short sentences.",
   "sub": "A good answer uses the dative for age (мені, йому, їй) and the right word: рік, роки or років.",
   "use": [
    "років",
    "двоє",
    "батько"
   ],
   "model": [
    "Мене звати Том. Мені тридцять років. Я одружений, і в мене двоє дітей. Синові п'ять років, а доньці три роки. Мій батько старший за мою маму на два роки. Я дуже люблю свою родину.",
    "Age is always dative plus number, and the noun changes correctly: п'ять років, три роки, два роки."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Поїздом чи літаком? Travel and hotels",
  "goal": "Talk about a trip: how you travel, where you stay and what you take.",
  "can": [
   "Say how you travel: поїздом, автобусом, машиною, літаком",
   "Use на with the locative: на машині, на автобусі, на таксі",
   "Book and describe a stay: забронювати номер, зупинитися в готелі"
  ],
  "words": [
   [
    "подорожувати",
    "to travel",
    "v",
    "podorožuvaty"
   ],
   [
    "подорож",
    "journey, trip",
    "n",
    "pódorož"
   ],
   [
    "поїзд",
    "train",
    "n",
    "pójizd"
   ],
   [
    "поїздом",
    "by train",
    "adv",
    "poizdom"
   ],
   [
    "машина",
    "car",
    "n",
    "mašýna"
   ],
   [
    "машиною",
    "by car",
    "adv",
    "mashynoiu"
   ],
   [
    "літаком",
    "by plane",
    "adv",
    "litakom"
   ],
   [
    "таксі",
    "taxi",
    "n",
    "taksí"
   ],
   [
    "готель",
    "hotel",
    "n",
    "hotélʹ"
   ],
   [
    "номер",
    "hotel room; number",
    "n",
    "nómer"
   ],
   [
    "забронювати",
    "to book, to reserve",
    "v",
    "zabronjuváty"
   ],
   [
    "зупинитися",
    "to stop; to stay (at a hotel)",
    "v",
    "zupynýtysja"
   ],
   [
    "валіза",
    "suitcase",
    "n",
    "valíza"
   ],
   [
    "паспорт",
    "passport",
    "n",
    "pásport"
   ],
   [
    "відпустка",
    "holiday, leave from work",
    "n",
    "vidpústka"
   ],
   [
    "туди й назад",
    "there and back, return (ticket)",
    "phrase",
    "tudy y nazad"
   ]
  ],
  "grammar": {
   "title": "How you travel: поїздом, машиною, на автобусі",
   "summary": "The instrumental case says “by” a vehicle: Я поїхала поїздом (“I went by train”).",
   "body": [
    "To say how you travel, put the vehicle in the instrumental, with no preposition. Masculine nouns take **-ом**: **Я поїхала поїздом** (“I went by train”), **Ти їздиш до школи автобусом?** (“Do you go to school by bus?”), **літаком** (“by plane”).",
    "Feminine nouns in **-а** take **-ою**: машина becomes **машиною**. **Ми поїдемо машиною** means “We'll go by car”, or simply “We'll drive”.",
    "You can also use **на** with the locative: **Зазвичай я їжджу до школи на автобусі.** **Вони поїхали на станцію на машині.** The word **таксі** never changes its form: **Я приїхав на таксі** (“I came by taxi”).",
    "Use **до** with the genitive for the city or country you go to: **В неділю ми летимо до Німеччини** (“We are flying to Germany on Sunday”). For where you stay, use **зупинитися** and the locative: **Вона зупинилася в готелі.**"
   ],
   "ex": [
    [
     "Я поїхала поїздом.",
     "Ya poikhala poizdom. — I went by train."
    ],
    [
     "Ми поїдемо машиною.",
     "My poidemo mashynoiu. — We'll drive."
    ],
    [
     "Ти їздиш до школи автобусом?",
     "Ty yizdysh do shkoly avtobusom? — Do you go to school by bus?"
    ],
    [
     "Ми подорожували літаком.",
     "My podorozhuvaly litakom. — We traveled by plane."
    ],
    [
     "Зазвичай я їжджу до школи на автобусі.",
     "Zazvychai ya yizhdzhu do shkoly na avtobusi. — I usually go to school by bus."
    ],
    [
     "Я приїхав на таксі.",
     "Ya pryikhav na taksi. — I came by taxi."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian (подорожувати): We traveled by plane.",
     [
      "Ми подорожували літаком."
     ]
    ],
    [
     "Say in Ukrainian: We'll go by car.",
     [
      "Ми поїдемо машиною.",
      "Ми поїдемо на машині."
     ]
    ],
    [
     "You are a woman. Say: I went by train.",
     [
      "Я поїхала поїздом.",
      "Я поїхала на поїзді.",
      "Я поїхала потягом."
     ]
    ],
    [
     "Say in Ukrainian: She stayed at a hotel.",
     [
      "Вона зупинилася в готелі.",
      "Вона зупинилася у готелі."
     ]
    ],
    [
     "Ask a friend: Where are you going on vacation?",
     [
      "Куди ти поїдеш у відпустку?",
      "Куди ти їдеш у відпустку?"
     ]
    ],
    [
     "You are a man. Say politely: I would like to book a room in a hotel.",
     [
      "Я б хотів забронювати номер в готелі.",
      "Я хотів би забронювати номер в готелі.",
      "Я б хотів забронювати номер у готелі.",
      "Я хотів би забронювати номер у готелі."
     ]
    ]
   ],
   "mistake": [
    "Я поїхала з поїздом.",
    "Я поїхала поїздом.",
    "“By train” needs no preposition: the ending -ом does the work. З means “together with”."
   ]
  },
  "dialogue": {
   "title": "Куди ти поїдеш у відпустку? (Where are you going on holiday?)",
   "lines": [
    [
     "A",
     "Куди ти поїдеш у відпустку?",
     "Kudy ty poidesh u vidpustku? — Where are you going on vacation?"
    ],
    [
     "B",
     "Я поїду до Бостона.",
     "Ya poidu do Bostona. — I'm going to Boston."
    ],
    [
     "A",
     "Ти поїдеш автобусом?",
     "Ty poidesh avtobusom? — Will you go by bus?"
    ],
    [
     "B",
     "Ні, поїздом. Я вже купила квиток туди й назад.",
     "Ni, poizdom. Ya vzhe kupyla kvytok tudy y nazad. — No, by train. I've already bought a return ticket."
    ],
    [
     "A",
     "А де ти зупинишся?",
     "A de ty zupynyshsia? — And where will you stay?"
    ],
    [
     "B",
     "У готелі. У мене вже є номер.",
     "U hoteli. U mene vzhe ye nomer. — At a hotel. I already have a room."
    ],
    [
     "A",
     "Де твій паспорт?",
     "De tvii pasport? — Where is your passport?"
    ],
    [
     "B",
     "У валізі. Дякую!",
     "U valizi. Diakuiu! — In my suitcase. Thanks!"
    ]
   ],
   "qs": [
    {
     "q": "How will B travel?",
     "a": [
      "by train",
      "train"
     ]
    },
    {
     "q": "Where will B stay?",
     "a": [
      "at a hotel",
      "in a hotel",
      "hotel"
     ]
    },
    {
     "q": "Where is the passport?",
     "a": [
      "in the suitcase",
      "in her suitcase"
     ]
    }
   ]
  },
  "text": {
   "title": "Наша відпустка (Our holiday)",
   "kind": "Story",
   "paras": [
    [
     "Минулого року ми поїхали на море. Ми подорожували поїздом, бо літаком було дуже дорого.",
     "Mynuloho roku my poikhaly na more. My podorozhuvaly poizdom, bo litakom bulo duzhe doroho. — Last year we went to the seaside. We travelled by train, because by plane it was very expensive."
    ],
    [
     "Ми зупинилися в готелі біля пляжу. Готель був недорогий, але дуже затишний. З вікна ми бачили море.",
     "My zupynylysia v hoteli bilia pliazhu. Hotel’ buv nedorohyi, ale duzhe zatyshnyi. Z vikna my bachyly more. — We stayed at a hotel near the beach. The hotel was inexpensive but very cosy. We could see the sea from the window."
    ],
    [
     "Щодня ми ходили на пляж пішки. Одного разу ми поїхали автобусом у гори. Відпустка завжди минає дуже швидко!",
     "Shchodnia my khodyly na pliazh pishky. Odnoho razu my poikhaly avtobusom u hory. Vidpustka zavzhdy mynaie duzhe shvydko! — Every day we walked to the beach. Once we went to the mountains by bus. Holidays always go by so quickly!"
    ]
   ],
   "qs": [
    {
     "q": "Why did they not go by plane?",
     "a": [
      "it was very expensive",
      "it was expensive",
      "too expensive"
     ]
    },
    {
     "q": "What was the hotel like?",
     "a": [
      "inexpensive and cosy",
      "cosy",
      "cozy",
      "inexpensive but cosy"
     ]
    },
    {
     "q": "How did they get to the mountains?",
     "a": [
      "by bus",
      "bus"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ходімо в кіно! Invitations and arrangements",
  "goal": "Invite someone, accept or decline an invitation, and agree when and where to meet.",
  "can": [
   "Suggest going somewhere with Ходімо …",
   "Invite with Хочеш піти …? and Чи хотіли б ви піти …?",
   "Accept with з радістю, decline with на жаль, and arrange with зустрінемося"
  ],
  "words": [
   [
    "ходімо",
    "let's go",
    "v",
    "khodimo"
   ],
   [
    "вечірка",
    "party",
    "n",
    "vechirka"
   ],
   [
    "запросити",
    "to invite",
    "v",
    "zaprosýty"
   ],
   [
    "запрошення",
    "invitation",
    "n",
    "zaproshennia"
   ],
   [
    "кіно",
    "cinema; film",
    "n",
    "kinó"
   ],
   [
    "концерт",
    "concert",
    "n",
    "koncért"
   ],
   [
    "пляж",
    "beach",
    "n",
    "pljaž"
   ],
   [
    "день народження",
    "birthday",
    "phrase",
    "den’ narodzhennia"
   ],
   [
    "зайнятий",
    "busy (of a man)",
    "adj",
    "zainiatyi"
   ],
   [
    "вільний",
    "free",
    "adj",
    "vilʹnyj"
   ],
   [
    "на жаль",
    "unfortunately",
    "phrase",
    "na zhal’"
   ],
   [
    "з радістю",
    "gladly, with pleasure",
    "phrase",
    "z radistiu"
   ],
   [
    "зустрінемося",
    "we'll meet; let's meet",
    "v",
    "zustrinemosia"
   ],
   [
    "станція",
    "station",
    "n",
    "stantsiia"
   ],
   [
    "субота",
    "Saturday",
    "n",
    "subota"
   ],
   [
    "неділя",
    "Sunday",
    "n",
    "nedílja"
   ]
  ],
  "grammar": {
   "title": "Inviting and arranging: ходімо, хочеш піти, зустрінемося",
   "summary": "One word makes a suggestion: Ходімо на пляж (“Let's go to the beach”).",
   "body": [
    "**Ходімо** means “let's go”. It already contains “we”, so no pronoun is needed. The place follows with **на**, **в** or **до**: **Ходімо на пляж.** **Ходімо до зоопарку.** Other verbs make “let's” in the same way with **-мо**: **Запитаймо його** (“Let's ask him”).",
    "To invite someone, ask what they want. To a friend: **Хочеш піти …?** To several people or politely: **Хочете піти на футбольний матч?** Softer and more polite: **Чи хотіли б ви піти зі мною на пляж?** (“Would you like to go to the beach with me?”)",
    "To accept, say **Я з радістю прийду** (“I'll gladly come”) or **Чудова ідея** (“Great idea”). To decline, open with **на жаль**: **На жаль, я не можу прийняти вашого запрошення.**",
    "To agree on a meeting, use the future **зустрінемося**: **Зустрінемося на станції** (“We'll meet at the station”). Days take **в** or **у** and the accusative: неділя becomes **в неділю**, субота becomes **в суботу**: **Давайте зустрінемося в неділю.**"
   ],
   "ex": [
    [
     "Ходімо на пляж.",
     "Khodimo na pliazh. — Let's go to the beach."
    ],
    [
     "Чи хотіли б ви піти зі мною на пляж?",
     "Chy khotily b vy pity zi mnoiu na pliazh? — Would you like to go to the beach with me?"
    ],
    [
     "Я з радістю прийду.",
     "Ya z radistiu pryidu. — I'll gladly come."
    ],
    [
     "На жаль, я не можу прийняти вашого запрошення.",
     "Na zhal’, ya ne mozhu pryiniaty vashoho zaproshennia. — Unfortunately, I can't accept your invitation."
    ],
    [
     "Зустрінемося на станції.",
     "Zustrinemosia na stantsii. — We'll meet at the station."
    ],
    [
     "Давайте зустрінемося в неділю.",
     "Davaite zustrinemosia v nediliu. — Let's meet on Sunday."
    ]
   ],
   "drills": [
    [
     "Suggest in one verb (ходімо): Let's go to the beach.",
     [
      "Ходімо на пляж."
     ]
    ],
    [
     "Say in Ukrainian: I'll gladly come.",
     [
      "Я з радістю прийду.",
      "Я прийду з радістю."
     ]
    ],
    [
     "Say politely: Thank you for your invitation.",
     [
      "Дякую за ваше запрошення.",
      "Дякую вам за запрошення."
     ]
    ],
    [
     "Say in Ukrainian: We'll meet at the station.",
     [
      "Зустрінемося на станції.",
      "Ми зустрінемося на станції."
     ]
    ],
    [
     "Say in Ukrainian: Tomorrow is my birthday.",
     [
      "Завтра у мене день народження.",
      "Завтра в мене день народження.",
      "Завтра мій день народження."
     ]
    ],
    [
     "Say in Ukrainian (with в): I'm going to come on Saturday.",
     [
      "Я прийду в суботу.",
      "Я прийду у суботу."
     ]
    ]
   ],
   "mistake": [
    "Зустрінемося в неділя.",
    "Зустрінемося в неділю.",
    "“On Sunday” needs the accusative: неділя becomes неділю."
   ]
  },
  "dialogue": {
   "title": "Що ти робиш у суботу? (What are you doing on Saturday?)",
   "lines": [
    [
     "A",
     "Привіт, Мері! Що ти робиш у суботу?",
     "Pryvit, Meri! Shcho ty robysh u subotu? — Hi Mary! What are you doing on Saturday?"
    ],
    [
     "B",
     "Нічого. А що?",
     "Nichoho. A shcho? — Nothing. Why?"
    ],
    [
     "A",
     "У Тома день народження. Він запросив нас на вечірку.",
     "U Toma den’ narodzhennia. Vin zaprosyv nas na vechirku. — It's Tom's birthday. He has invited us to a party."
    ],
    [
     "B",
     "Я з радістю прийду! О котрій годині?",
     "Ya z radistiu pryidu! O kotrii hodyni? — I'll gladly come! At what time?"
    ],
    [
     "A",
     "О сьомій. Зустрінемося на станції?",
     "O s’omii. Zustrinemosia na stantsii? — At seven. Shall we meet at the station?"
    ],
    [
     "B",
     "Добре. А в неділю хочеш піти в кіно?",
     "Dobre. A v nediliu khochesh pity v kino? — OK. And on Sunday, do you want to go to the cinema?"
    ],
    [
     "A",
     "На жаль, у неділю я зайнята.",
     "Na zhal’, u nediliu ya zainiata. — Unfortunately, I'm busy on Sunday."
    ]
   ],
   "qs": [
    {
     "q": "Why is there a party on Saturday?",
     "a": [
      "it is Tom's birthday",
      "Tom's birthday",
      "it's Tom's birthday"
     ]
    },
    {
     "q": "Where will they meet?",
     "a": [
      "at the station",
      "the station"
     ]
    },
    {
     "q": "Can A go to the cinema on Sunday?",
     "a": [
      "no",
      "no, she is busy"
     ]
    }
   ]
  },
  "text": {
   "title": "Запрошення (An invitation)",
   "kind": "Letter",
   "paras": [
    [
     "Привіт, Мері! Завтра у мене день народження. Я хотів би запросити тебе на вечірку. Вечірка о сьомій. Том",
     "Pryvit, Meri! Zavtra u mene den’ narodzhennia. Ya khotiv by zaprosyty tebe na vechirku. Vechirka o s’omii. Tom — Hi Mary! Tomorrow is my birthday. I'd like to invite you to a party. The party is at seven. Tom"
    ],
    [
     "Привіт, Томе! Дякую за твоє запрошення. Чудова ідея! Я з радістю прийду. Мері",
     "Pryvit, Tome! Diakuiu za tvoie zaproshennia. Chudova ideia! Ya z radistiu pryidu. Meri — Hi Tom! Thank you for your invitation. Great idea! I'll gladly come. Mary"
    ],
    [
     "Привіт, Томе! Дякую за запрошення. На жаль, я не можу прийти, бо завтра я працюю. Давай зустрінемося в неділю. Джон",
     "Pryvit, Tome! Diakuiu za zaproshennia. Na zhal’, ya ne mozhu pryity, bo zavtra ya pratsiuiu. Davai zustrinemosia v nediliu. Dzhon — Hi Tom! Thanks for the invitation. Unfortunately, I can't come, because I'm working tomorrow. Let's meet on Sunday. John"
    ]
   ],
   "qs": [
    {
     "q": "What time is the party?",
     "a": [
      "at seven",
      "seven",
      "7"
     ]
    },
    {
     "q": "Who cannot come?",
     "a": [
      "John"
     ]
    },
    {
     "q": "Why can he not come?",
     "a": [
      "he is working",
      "he has to work",
      "he works tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has invited you to a concert on Friday, but you are busy. Write a short message: thank your friend, say you cannot come and why, suggest another day and say where and when to meet.",
   "sub": "A good answer thanks with за + accusative, declines with на жаль, gives a reason with бо and names a new day with в or у.",
   "use": [
    "запрошення",
    "на жаль",
    "зустрінемося"
   ],
   "model": [
    "Привіт, Томе! Дякую за запрошення на концерт. На жаль, у п'ятницю я не можу прийти, бо я працюю. А що ти робиш у суботу? Хочеш піти зі мною в кіно? Зустрінемося о шостій на станції. Мері",
    "The message thanks first, declines with a reason, and ends with a clear new plan: day, time and place."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Я звик рано вставати: habits and change",
  "goal": "Describe your habits, how they have changed, and what you have started or stopped doing.",
  "can": [
   "Say what you are used to with звик / звикла + infinitive or до + genitive",
   "Say what started or stopped with почав, перестав, кинув + imperfective infinitive",
   "Say “used to” with колись and “not any more” with більше не"
  ],
  "words": [
   [
    "звикнути",
    "to get used to",
    "v",
    "zvyknuty"
   ],
   [
    "звик",
    "got used, is used to (he)",
    "v",
    "zvyk"
   ],
   [
    "звичка",
    "habit",
    "n",
    "zvychka"
   ],
   [
    "почати",
    "to begin, to start",
    "v",
    "počáty"
   ],
   [
    "перестати",
    "to stop (doing something)",
    "v",
    "perestaty"
   ],
   [
    "кинути",
    "to throw; to give up (a habit)",
    "v",
    "kýnuty"
   ],
   [
    "палити",
    "to smoke",
    "v",
    "palýty"
   ],
   [
    "бігати",
    "to run (regularly)",
    "v",
    "bíhaty"
   ],
   [
    "вставати",
    "to get up",
    "v",
    "vstaváty"
   ],
   [
    "колись",
    "once, used to; ever",
    "adv",
    "kolýsʹ"
   ],
   [
    "зазвичай",
    "usually",
    "adv",
    "zazvyčáj"
   ],
   [
    "рідко",
    "rarely, seldom",
    "adv",
    "rídko"
   ],
   [
    "щодня",
    "every day",
    "adv",
    "ščodnjá"
   ],
   [
    "щоранку",
    "every morning",
    "adv",
    "ščoránku"
   ],
   [
    "змінити",
    "to change (something)",
    "v",
    "zminýty"
   ],
   [
    "здоров'я",
    "health",
    "n",
    "zdoróvʺja"
   ]
  ],
  "grammar": {
   "title": "Habits and change: звик, почав, перестав, більше не",
   "summary": "After verbs of starting, stopping and being used to, use an imperfective infinitive: Вона звикла вставати рано (“She is used to getting up early”).",
   "body": [
    "**Почати**, **перестати** and **кинути** say that an activity starts or stops. The second verb names the activity, so it is an imperfective infinitive: **Том почав учити французьку** (“Tom has started to study French”), **Том перестав ходити до школи**, **Вона кинула палити** (“She gave up smoking”). Кинути is for giving up a habit; перестати is neutral and works for things too: **Мій телевізор перестав працювати.**",
    "**Звикнути** means “to get used to”. Its past also describes the result, “to be used to”: **Я звик жити сам** (a man), **Вона звикла вставати рано** (a woman). Before a noun, use **до** with the genitive: **Він звик до таких ситуацій** (“He is used to such situations”).",
    "For “used to”, put **колись** before a past verb: **Том колись був худий** (“Tom used to be skinny”). **Раніше** does the same: **Раніше він працював каскадером** (“He used to work as a stuntman”). In a question, колись can also mean “ever”: **Ти колись грала у бейсбол?**",
    "For “not any more”, use **більше не** before the verb: **Білл більше не палить** (“Bill doesn't smoke anymore”). For what someone has become, use **стати** with the instrumental: **Він став знаменитим** (“He became famous”)."
   ],
   "ex": [
    [
     "Вона звикла вставати рано.",
     "Vona zvykla vstavaty rano. — She is used to getting up early."
    ],
    [
     "Він звик до таких ситуацій.",
     "Vin zvyk do takykh sytuatsii. — He is used to such situations."
    ],
    [
     "Том почав учити французьку.",
     "Tom pochav uchyty frantsuz’ku. — Tom has started to study French."
    ],
    [
     "Мій телевізор перестав працювати.",
     "Mii televizor perestav pratsiuvaty. — My TV has quit working."
    ],
    [
     "Том колись був худий.",
     "Tom kolys’ buv khudyi. — Tom used to be skinny."
    ],
    [
     "Білл більше не палить.",
     "Bill bil’she ne palyt’. — Bill doesn't smoke anymore."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian: She gave up smoking.",
     [
      "Вона кинула палити."
     ]
    ],
    [
     "You are a man. Say: I am used to living alone.",
     [
      "Я звик жити сам.",
      "Я звик жити один."
     ]
    ],
    [
     "Say in Ukrainian: Bill doesn't smoke anymore.",
     [
      "Білл більше не палить.",
      "Білл вже не палить."
     ]
    ],
    [
     "Say in Ukrainian (перестати): My TV has stopped working.",
     [
      "Мій телевізор перестав працювати."
     ]
    ],
    [
     "Say in Ukrainian (with колись): Tom used to be skinny.",
     [
      "Том колись був худий.",
      "Колись Том був худий."
     ]
    ],
    [
     "Say in Ukrainian (with звикнути до): He is used to such situations.",
     [
      "Він звик до таких ситуацій."
     ]
    ]
   ],
   "mistake": [
    "Том почав вивчити французьку.",
    "Том почав учити французьку.",
    "After почати the infinitive must be imperfective: учити or вивчати, never the perfective вивчити."
   ]
  },
  "dialogue": {
   "title": "Ви завжди так рано встаєте? (Do you always get up this early?)",
   "lines": [
    [
     "A",
     "Ви завжди так рано встаєте?",
     "Vy zavzhdy tak rano vstaiete? — Do you always get up this early?"
    ],
    [
     "B",
     "Так, я звикла вставати о шостій.",
     "Tak, ya zvykla vstavaty o shostii. — Yes, I'm used to getting up at six."
    ],
    [
     "A",
     "А раніше?",
     "A ranishe? — And before?"
    ],
    [
     "B",
     "Раніше я рідко вставала рано. Потім лікар порадив мені змінити звички.",
     "Ranishe ya ridko vstavala rano. Potim likar poradyv meni zminyty zvychky. — Before, I rarely got up early. Then the doctor advised me to change my habits."
    ],
    [
     "A",
     "І що ви змінили?",
     "I shcho vy zminyly? — And what did you change?"
    ],
    [
     "B",
     "Я кинула палити й почала бігати щоранку.",
     "Ya kynula palyty y pochala bihaty shchoranku. — I gave up smoking and started running every morning."
    ],
    [
     "A",
     "Це було важко?",
     "Tse bulo vazhko? — Was it hard?"
    ],
    [
     "B",
     "Спочатку так. Але ми до всього звикаємо.",
     "Spochatku tak. Ale my do vs’oho zvykaiemo. — At first, yes. But we get used to anything."
    ]
   ],
   "qs": [
    {
     "q": "What time does B get up?",
     "a": [
      "at six",
      "six",
      "6"
     ]
    },
    {
     "q": "Who advised B to change her habits?",
     "a": [
      "the doctor",
      "a doctor"
     ]
    },
    {
     "q": "What did B give up?",
     "a": [
      "smoking"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about how your habits have changed (80–150 words). Say what you used to do, what you gave up or started, why, and what you usually do now.",
   "sub": "A good answer contrasts колись or раніше with тепер, uses at least two of почати, перестати, кинути, звикнути with an imperfective infinitive, and gives a reason.",
   "use": [
    "зазвичай",
    "щоранку",
    "рідко"
   ],
   "model": [
    "Колись я був лінивий. Я рідко ходив пішки, багато їв і палив. Потім я почав турбуватися про своє здоров'я, бо дуже швидко втомлювався. Рік тому я кинув палити й почав бігати щоранку. Спочатку було важко, але я швидко звик. Тепер я зазвичай встаю о шостій, бігаю в парку, а потім снідаю разом із сім'єю. На роботу я ходжу пішки, хоча раніше завжди їздив автобусом. Увечері я не дивлюся телевізор, а читаю або гуляю з собакою. Я більше не їм солодощів і почуваюся набагато краще.",
    "The text moves clearly from колись to тепер, and every verb of starting or stopping is followed by an imperfective infinitive."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Шкода, що…: wishes and regrets",
  "goal": "Express regrets and unreal wishes, and say what you would do in someone else's place.",
  "can": [
   "Regret a fact with Шкода, що … and шкодую, що …",
   "Wish for the unreal with Якби ж (тільки) …!",
   "Advise with На твоєму місці я би … and criticise with Тобі слід було …"
  ],
  "words": [
   [
    "шкода",
    "it's a pity; I wish … not",
    "adv",
    "škóda"
   ],
   [
    "якби ж",
    "if only",
    "phrase",
    "yakby zh"
   ],
   [
    "на твоєму місці",
    "in your place, if I were you",
    "phrase",
    "na tvoiemu mistsi"
   ],
   [
    "шкодувати",
    "to regret",
    "v",
    "shkoduvaty"
   ],
   [
    "пошкодувати",
    "to come to regret",
    "v",
    "poshkoduvaty"
   ],
   [
    "послухався",
    "followed (advice), obeyed (he)",
    "v",
    "poslukhavsia"
   ],
   [
    "те саме",
    "the same thing",
    "phrase",
    "te same"
   ],
   [
    "обіцянка",
    "promise",
    "n",
    "obitsianka"
   ],
   [
    "стримати",
    "to keep (a promise); to hold back",
    "v",
    "strymaty"
   ],
   [
    "мрія",
    "dream, wish",
    "n",
    "mriia"
   ],
   [
    "здійснилося",
    "came true (it)",
    "v",
    "zdiisnylosia"
   ],
   [
    "терпіння",
    "patience",
    "n",
    "terpinnia"
   ],
   [
    "позичити",
    "to lend; to borrow",
    "v",
    "pozýčyty"
   ],
   [
    "достатньо",
    "enough",
    "adv",
    "dostátnʹo"
   ],
   [
    "вчасно",
    "on time",
    "adv",
    "včásno"
   ]
  ],
  "grammar": {
   "title": "Wishes and regrets: шкода, що; якби ж; на твоєму місці",
   "summary": "Ukrainian regrets the real fact where English wishes for the opposite: Шкода, що я не говорю французькою (“I wish I could speak French”).",
   "body": [
    "**Шкода, що** is followed by what is really true. English “I wish” states the opposite, so the negation flips. You do not speak French: **Шкода, що я не говорю французькою** (“I wish I could speak French”). You did it: **Шкода, що я це зробив** (“I wish I hadn't done that”).",
    "**Якби ж** or **якби ж тільки** does state the wish itself, with a past form: **Якби ж я вмів грати на гітарі!** (“I wish I could play guitar!”). The same past form serves for now and for earlier; the context decides: **Якби ж тільки він там був!** (“If only he had been there!”).",
    "In a full unreal sentence the result has **би** or **б** and a past form too. About now: **Якби він був тут, що б він сказав?** About the past: **Якби я це знав, я б не прийшов** (“If I'd known that, I wouldn't have come”). **На твоєму місці** replaces the whole if-clause: **На твоєму місці я зробив би те саме.**",
    "To say what someone should have done, put the person in the dative and use **слід було** with an infinitive: **Тобі слід було прийти раніше** (“You should have come earlier”). To name your own regret, use **шкодувати**: **Я шкодую, що не стримав обіцянку** (“I regret not having kept my promise”)."
   ],
   "ex": [
    [
     "Шкода, що я не говорю французькою.",
     "Shkoda, shcho ya ne hovoriu frantsuz’koiu. — I wish I could speak French."
    ],
    [
     "Шкода, що я це зробив.",
     "Shkoda, shcho ya tse zrobyv. — I wish that I hadn't done that."
    ],
    [
     "Якби ж тільки я послухався твоєї поради!",
     "Yakby zh til’ky ya poslukhavsia tvoiei porady! — If only I had taken your advice."
    ],
    [
     "На твоєму місці я зробив би те саме.",
     "Na tvoiemu mistsi ya zrobyv by te same. — If I were in your situation, I would do the same thing."
    ],
    [
     "Тобі слід було прийти раніше.",
     "Tobi slid bulo pryity ranishe. — You should have come earlier."
    ],
    [
     "Я шкодую, що не стримав обіцянку.",
     "Ya shkoduiu, shcho ne strymav obitsianku. — I regret not having kept my promise."
    ]
   ],
   "drills": [
    [
     "Say with шкода: I wish I could speak French.",
     [
      "Шкода, що я не говорю французькою.",
      "Шкода, що я не розмовляю французькою."
     ]
    ],
    [
     "You are a man. Say with шкода: I wish that I hadn't done that.",
     [
      "Шкода, що я це зробив.",
      "Шкода, що я зробив це."
     ]
    ],
    [
     "You are a man. Say with якби ж: I wish I could play guitar!",
     [
      "Якби ж я вмів грати на гітарі!",
      "Якби ж тільки я вмів грати на гітарі!"
     ]
    ],
    [
     "Tell a friend with слід: You should have come earlier.",
     [
      "Тобі слід було прийти раніше.",
      "Тобі слід було б прийти раніше."
     ]
    ],
    [
     "You are a man. Say to a friend: In your place I would have done the same.",
     [
      "На твоєму місці я зробив би те саме.",
      "На твоєму місці я би зробив те саме.",
      "На твоєму місці я б зробив те саме.",
      "Я б на твоєму місці зробив те саме.",
      "Я би на твоєму місці зробив те саме."
     ]
    ],
    [
     "Say: My wish came true. (бажання)",
     [
      "Моє бажання здійснилося.",
      "Здійснилося моє бажання."
     ]
    ]
   ],
   "mistake": [
    "Шкода, що я говорю французькою. (for “I wish I could speak French”)",
    "Шкода, що я не говорю французькою.",
    "After шкода, що comes the real fact. You do not speak French, so не is needed."
   ]
  },
  "dialogue": {
   "title": "Якби ж тільки… (If only…)",
   "lines": [
    [
     "A",
     "Що сталося?",
     "Shcho stalosia? — What happened?"
    ],
    [
     "B",
     "Я запізнилася на екзамен. Шкода, що я поїхала автобусом.",
     "Ya zapiznylasia na ekzamen. Shkoda, shcho ya poikhala avtobusom. — I was late for the exam. I wish I hadn't taken the bus."
    ],
    [
     "A",
     "Я ж казала, що тобі слід було поїхати поїздом.",
     "Ya zh kazala, shcho tobi slid bulo poikhaty poizdom. — I did say you should have gone by train."
    ],
    [
     "B",
     "Я знаю. Що б ти зробила на моєму місці?",
     "Ya znaiu. Shcho b ty zrobyla na moiemu mistsi? — I know. What would you do in my place?"
    ],
    [
     "A",
     "На твоєму місці я б поговорила з викладачем.",
     "Na tvoiemu mistsi ya b pohovoryla z vykladachem. — If I were you, I'd talk to the teacher."
    ],
    [
     "B",
     "А якби він запитав, чому я запізнилася?",
     "A yakby vin zapytav, chomu ya zapiznylasia? — And if he asked why I was late?"
    ],
    [
     "A",
     "Я б сказала правду. Він добра людина.",
     "Ya b skazala pravdu. Vin dobra liudyna. — I'd tell the truth. He is a kind person."
    ],
    [
     "B",
     "Добре. Сподіваюся, ти маєш рацію.",
     "Dobre. Spodivaiusia, ty maiesh ratsiiu. — All right. I hope you're right."
    ]
   ],
   "qs": [
    {
     "q": "Why was B late?",
     "a": [
      "she took the bus",
      "she went by bus",
      "because of the bus"
     ]
    },
    {
     "q": "Who should B talk to?",
     "a": [
      "the teacher",
      "her teacher"
     ]
    },
    {
     "q": "What would A say to him?",
     "a": [
      "the truth"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Через дощ, завдяки вам: cause and effect",
  "goal": "Explain causes and results precisely, and choose between через, завдяки and від.",
  "can": [
   "Name a cause with через + accusative and a helpful cause with завдяки + dative",
   "Say what someone dies, cries or suffers from with від + genitive",
   "Link cause and result with спричинити, призвести до and через те, що"
  ],
  "words": [
   [
    "через те, що",
    "because, due to the fact that",
    "conj",
    "cherez te, shcho"
   ],
   [
    "завдяки",
    "thanks to",
    "prep",
    "zavdjaký"
   ],
   [
    "спричинити",
    "to cause",
    "v",
    "spryčynýty"
   ],
   [
    "призвести",
    "to lead (to), to result (in)",
    "v",
    "pryzvesty"
   ],
   [
    "причина",
    "cause, reason",
    "n",
    "pryčýna"
   ],
   [
    "у результаті",
    "as a result",
    "phrase",
    "u rezul’tati"
   ],
   [
    "аварія",
    "accident, crash",
    "n",
    "avárija"
   ],
   [
    "катастрофа",
    "disaster",
    "n",
    "katastrófa"
   ],
   [
    "шторм",
    "storm",
    "n",
    "štorm"
   ],
   [
    "шум",
    "noise",
    "n",
    "šum"
   ],
   [
    "необачність",
    "carelessness",
    "n",
    "neobachnist’"
   ],
   [
    "спізнитися",
    "to be late",
    "v",
    "spiznytysia"
   ],
   [
    "скасувати",
    "to cancel",
    "v",
    "skasuvaty"
   ],
   [
    "змушений",
    "forced, obliged",
    "adj",
    "zmúšenyj"
   ],
   [
    "постраждати",
    "to be injured, to suffer",
    "v",
    "postrazhdaty"
   ],
   [
    "на щастя",
    "fortunately",
    "phrase",
    "na shchastia"
   ]
  ],
  "grammar": {
   "title": "Cause and result: через, завдяки, від, призвести до",
   "summary": "The preposition shows how you see the cause: через дощ (“because of the rain”) but завдяки вам (“thanks to you”).",
   "body": [
    "**Через** with the accusative gives the cause of a problem: **Я не зміг прийти через дощ** (“I couldn't come because of the rain”), **Ми не можемо спати через шум.** The case is easy to see in the feminine: погана погода becomes **через погану погоду**.",
    "**Завдяки** with the dative is for a cause you are grateful for: **Завдяки вам я багато чому навчився** (“Thanks to you I've learnt a lot”). **Від** with the genitive names what a person or animal dies of, or the feeling behind a reaction: **Тварина померла від голоду**, **Вона плакала від радості** (“She cried for joy”).",
    "When the cause is a whole clause, use **через те, що**: **Я живу тут лише через те, що тут дешево** (“I only live here because it's cheap”). The comma comes before що, as in the example.",
    "Two verbs go from cause to result. **Спричинити** takes a direct object: **Я спричинив аварію** (“I caused an accident”). **Призвести** needs **до** and the genitive: **Твоя необачність призведе до катастрофи** (“Your carelessness will lead to disaster”). With a noun you can say **бути причиною** and the genitive: **Перевищення швидкості є причиною аварій** (“Speeding causes accidents”)."
   ],
   "ex": [
    [
     "Через погану погоду він був змушений повернутися.",
     "Cherez pohanu pohodu vin buv zmushenyi povernutysia. — He was forced to go back because of the bad weather."
    ],
    [
     "Завдяки вам я багато чому навчився.",
     "Zavdiaky vam ya bahato chomu navchyvsia. — Thanks to you I've learnt a lot."
    ],
    [
     "Вона плакала від радості.",
     "Vona plakala vid radosti. — She cried for joy."
    ],
    [
     "Я живу тут лише через те, що тут дешево.",
     "Ya zhyvu tut lyshe cherez te, shcho tut deshevo. — I only live here because it's cheap."
    ],
    [
     "Твоя необачність призведе до катастрофи.",
     "Tvoia neobachnist’ pryzvede do katastrofy. — Your carelessness will lead to disaster."
    ],
    [
     "Перевищення швидкості є причиною аварій.",
     "Perevyshchennia shvydkosti ye prychynoiu avarii. — Speeding causes accidents."
    ]
   ],
   "drills": [
    [
     "You are a man. Say: I couldn't come because of the rain.",
     [
      "Я не зміг прийти через дощ.",
      "Через дощ я не зміг прийти."
     ]
    ],
    [
     "Say in Ukrainian: We can't sleep because of the noise.",
     [
      "Ми не можемо спати через шум.",
      "Через шум ми не можемо спати."
     ]
    ],
    [
     "You are a man. Say politely: Thanks to you I've learnt a lot.",
     [
      "Завдяки вам я багато чому навчився.",
      "Я багато чому навчився завдяки вам."
     ]
    ],
    [
     "Say in Ukrainian: She cried for joy.",
     [
      "Вона плакала від радості.",
      "Вона заплакала від радості."
     ]
    ],
    [
     "Tell a friend (with призвести): Your carelessness will lead to disaster.",
     [
      "Твоя необачність призведе до катастрофи."
     ]
    ],
    [
     "You are a man. Say: I caused an accident.",
     [
      "Я спричинив аварію.",
      "Це я спричинив аварію."
     ]
    ]
   ],
   "mistake": [
    "Завдяки погану погоду він був змушений повернутися.",
    "Через погану погоду він був змушений повернутися.",
    "Bad weather is a problem, not a help, so use через; and завдяки would need the dative."
   ]
  },
  "dialogue": {
   "title": "Чому ти спізнився? (Why were you late?)",
   "lines": [
    [
     "A",
     "Чому ти спізнився?",
     "Chomu ty spiznyvsia? — Why were you late?"
    ],
    [
     "B",
     "Через погану погоду. Наш поїзд зупинився, і ми довго чекали.",
     "Cherez pohanu pohodu. Nash poizd zupynyvsia, i my dovho chekaly. — Because of the bad weather. Our train stopped, and we waited for a long time."
    ],
    [
     "A",
     "Я чула, що трапилася ще й аварія.",
     "Ya chula, shcho trapylasia shche y avariia. — I heard that there was an accident too."
    ],
    [
     "B",
     "Так, на дорозі біля вокзалу.",
     "Tak, na dorozi bilia vokzalu. — Yes, on the road near the station."
    ],
    [
     "A",
     "Що її спричинило?",
     "Shcho yii sprychynylo? — What caused it?"
    ],
    [
     "B",
     "Кажуть, що перевищення швидкості. На щастя, ніхто не постраждав.",
     "Kazhut’, shcho perevyshchennia shvydkosti. Na shchastia, nikhto ne postrazhdav. — They say it was speeding. Luckily, no one was injured."
    ],
    [
     "A",
     "А як ти дістався сюди?",
     "A yak ty distavsia siudy? — And how did you get here?"
    ],
    [
     "B",
     "Завдяки Тому. Він підвіз мене.",
     "Zavdiaky Tomu. Vin pidviz mene. — Thanks to Tom. He gave me a lift."
    ]
   ],
   "qs": [
    {
     "q": "Why was the train late?",
     "a": [
      "bad weather",
      "because of the bad weather",
      "the weather"
     ]
    },
    {
     "q": "What probably caused the accident?",
     "a": [
      "speeding"
     ]
    },
    {
     "q": "Who helped B?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "Після шторму (After the storm)",
   "kind": "Article",
   "paras": [
    [
     "Учора через шторм скасували концерт у центрі міста. Багато людей були змушені чекати на вокзалі, бо поїзди зупинилися.",
     "Uchora cherez shtorm skasuvaly kontsert u tsentri mista. Bahato liudei buly zmusheni chekaty na vokzali, bo poizdy zupynylysia. — Yesterday a concert in the city centre was cancelled because of a storm. Many people were forced to wait at the station, because the trains had stopped."
    ],
    [
     "Дах школи було пошкоджено під час шторму. Завдяки поліції всі діти повернулися додому вчасно.",
     "Dakh shkoly bulo poshkodzheno pid chas shtormu. Zavdiaky politsii vsi dity povernulysia dodomu vchasno. — The roof of the school was damaged during the storm. Thanks to the police, all the children got home on time."
    ],
    [
     "Того ж дня на дорозі трапилася аварія. Поліція каже, що її спричинила не погода, а перевищення швидкості. На щастя, ніхто не постраждав.",
     "Toho zh dnia na dorozi trapylasia avariia. Politsiia kazhe, shcho yii sprychynyla ne pohoda, a perevyshchennia shvydkosti. Na shchastia, nikhto ne postrazhdav. — The same day there was an accident on the road. The police say that it was caused not by the weather but by speeding. Luckily, no one was injured."
    ]
   ],
   "qs": [
    {
     "q": "Why was the concert cancelled?",
     "a": [
      "because of the storm",
      "the storm",
      "a storm"
     ]
    },
    {
     "q": "Thanks to whom did the children get home on time?",
     "a": [
      "the police",
      "police"
     ]
    },
    {
     "q": "What caused the accident, according to the police?",
     "a": [
      "speeding"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Вивчення мов потребує часу: verbal nouns",
  "goal": "Turn actions into nouns, understand signs and formal statements built on them, and use them in an opinion.",
  "can": [
   "Form and recognise nouns in -ння: вивчення, паління, перебування",
   "Put the object of the action in the genitive: вивчення мов",
   "Choose between the noun (Паління заборонено) and the everyday infinitive (Палити шкідливо)"
  ],
  "words": [
   [
    "вивчення",
    "studying, learning",
    "n",
    "vyvčennja"
   ],
   [
    "плавання",
    "swimming",
    "n",
    "plávannja"
   ],
   [
    "паління",
    "smoking (the act)",
    "n",
    "palinnia"
   ],
   [
    "вживання",
    "consumption, eating, use",
    "n",
    "vžyvánnja"
   ],
   [
    "голосування",
    "voting",
    "n",
    "holosuvannia"
   ],
   [
    "запізнення",
    "being late, lateness",
    "n",
    "zapíznennja"
   ],
   [
    "існування",
    "existence",
    "n",
    "isnuvánnja"
   ],
   [
    "перебування",
    "stay (time spent somewhere)",
    "n",
    "perebuvánnja"
   ],
   [
    "пояснення",
    "explanation",
    "n",
    "pojásnennja"
   ],
   [
    "враження",
    "impression",
    "n",
    "vrážennja"
   ],
   [
    "задоволення",
    "pleasure, enjoyment",
    "n",
    "zadovolennia"
   ],
   [
    "бажання",
    "wish, desire",
    "n",
    "bažánnja"
   ],
   [
    "потребує",
    "needs, requires, takes (it)",
    "v",
    "potrebuie"
   ],
   [
    "займатися",
    "to be engaged in, to do",
    "v",
    "zaimatysia"
   ],
   [
    "заборонено",
    "it is forbidden",
    "adv",
    "zaboroneno"
   ],
   [
    "корисно",
    "it is good for, useful",
    "adv",
    "korýsno"
   ]
  ],
  "grammar": {
   "title": "Nouns from verbs: вивчення, паління, запізнення",
   "summary": "A verb can become a neuter noun in -ння: вивчати gives вивчення, as in Вивчення мов потребує часу (“Learning a language takes time”).",
   "body": [
    "Many verbs have a noun that names the action: вивчати gives **вивчення**, плавати gives **плавання**, палити gives **паління**. They are neuter and end in **-ння**: **Плавання — це класно** (“Swimming is fun”). English often uses an -ing form here.",
    "The object of the verb goes into the genitive after the noun. You say вивчати мови, but **вивчення мов**: **Вивчення мов потребує часу.** In the same way, **Вживання риби корисно для вашого здоров'я** (“Eating fish is good for your health”).",
    "As nouns they follow prepositions, where an infinitive cannot: **вибачитися за запізнення** (“to apologise for being late”), **утримався від голосування** (“abstained from voting”), **задоволення від вивчення французької**. The genitive looks like the dictionary form; the instrumental adds **-м**: **Він займається вивченням біології.**",
    "The choice is also one of style. Signs and rules prefer the noun: **Паління в цій зоні заборонено** (“Smoking is forbidden in this area”). Everyday advice prefers the infinitive: **Палити шкідливо для здоров'я** (“Smoking is not good for the health”). Too many nouns in -ння make a text heavy."
   ],
   "ex": [
    [
     "Вивчення мов потребує часу.",
     "Vyvchennia mov potrebuie chasu. — Learning a language takes time."
    ],
    [
     "Він займається вивченням біології майже десять років.",
     "Vin zaimaiet’sia vyvchenniam biolohii maizhe desiat’ rokiv. — He has been engaged in the study of biology for nearly ten years."
    ],
    [
     "Том вибачився перед нами за запізнення.",
     "Tom vybachyvsia pered namy za zapiznennia. — Tom apologized to us for being late."
    ],
    [
     "Том утримався від голосування.",
     "Tom utrymavsia vid holosuvannia. — Tom abstained from voting."
    ],
    [
     "Мері каже, що отримує задоволення від вивчення французької.",
     "Meri kazhe, shcho otrymuie zadovolennia vid vyvchennia frantsuz’koi. — Mary says she enjoys studying French."
    ],
    [
     "Паління в цій зоні заборонено.",
     "Palinnia v tsii zoni zaboroneno. — Smoking is forbidden in this area."
    ]
   ],
   "drills": [
    [
     "Say with a noun in -ння: Learning French takes time.",
     [
      "Вивчення французької потребує часу.",
      "Вивчення французької мови потребує часу."
     ]
    ],
    [
     "Read out the sign: Smoking is forbidden in this area.",
     [
      "Паління в цій зоні заборонено.",
      "Паління у цій зоні заборонено.",
      "У цій зоні паління заборонено.",
      "В цій зоні паління заборонено."
     ]
    ],
    [
     "Say in Ukrainian: Tom apologized to us for being late. (запізнення)",
     [
      "Том вибачився перед нами за запізнення."
     ]
    ],
    [
     "Say in Ukrainian: Tom abstained from voting.",
     [
      "Том утримався від голосування."
     ]
    ],
    [
     "Say in Ukrainian (with корисно): Eating fish is good for your health. (polite)",
     [
      "Вживання риби корисно для вашого здоров'я."
     ]
    ],
    [
     "Say in Ukrainian (with класно): Swimming is fun.",
     [
      "Плавання — це класно.",
      "Плавання це класно."
     ]
    ]
   ],
   "mistake": [
    "Вивчення мови французьку потребує часу.",
    "Вивчення французької мови потребує часу.",
    "The object of a verbal noun is genitive, not accusative."
   ]
  },
  "dialogue": {
   "title": "Чим ви займаєтеся? (What do you do?)",
   "lines": [
    [
     "A",
     "Чим ви займаєтеся?",
     "Chym vy zaimaietesia? — What do you do?"
    ],
    [
     "B",
     "Я займаюся вивченням мов.",
     "Ya zaimaiusia vyvchenniam mov. — I study languages."
    ],
    [
     "A",
     "Це важко?",
     "Tse vazhko? — Is it hard?"
    ],
    [
     "B",
     "Вивчення мов потребує часу, але я отримую від цього задоволення.",
     "Vyvchennia mov potrebuie chasu, ale ya otrymuiu vid ts’oho zadovolennia. — Learning languages takes time, but I enjoy it."
    ],
    [
     "A",
     "А які у вас враження від Києва?",
     "A yaki u vas vrazhennia vid Kyieva? — And what are your impressions of Kyiv?"
    ],
    [
     "B",
     "Чудові! Я отримав масу задоволення від перебування тут.",
     "Chudovi! Ya otrymav masu zadovolennia vid perebuvannia tut. — Wonderful! I have really enjoyed my stay here."
    ],
    [
     "A",
     "Перепрошую, тут можна палити?",
     "Pereproshuiu, tut mozhna palyty? — Excuse me, may one smoke here?"
    ],
    [
     "B",
     "Ні, паління в цій зоні заборонено.",
     "Ni, palinnia v tsii zoni zaboroneno. — No, smoking is forbidden in this area."
    ]
   ],
   "qs": [
    {
     "q": "What does B study?",
     "a": [
      "languages"
     ]
    },
    {
     "q": "What does learning languages take, according to B?",
     "a": [
      "time"
     ]
    },
    {
     "q": "May A smoke here?",
     "a": [
      "no",
      "no, it is forbidden"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an opinion text (80–150 words): what does learning a language require, and what gives you the most pleasure in it? Give two arguments and a conclusion.",
   "sub": "A good answer uses at least three nouns in -ння with the genitive, structures the argument (на мою думку, проте, отже) and keeps a balance of nouns and verbs.",
   "use": [
    "вивчення",
    "задоволення",
    "бажання"
   ],
   "model": [
    "На мою думку, вивчення мов потребує часу і терпіння. Багато людей кажуть, що в них немає часу. Проте навіть п'ятнадцять хвилин щодня можуть багато змінити. По-друге, важливо робити те, що подобається. Я люблю читати, тому отримую задоволення від вивчення французької: я щодня читаю книжки й газети. Моя сестра любить кіно, і воно їй теж дуже допомагає. Вона дивиться фільми без перекладу й записує нові слова. Отже, важливі не лише пояснення вчителя, але й власне бажання. Без нього не допоможе навіть найкращий підручник.",
    "Verbal nouns carry the general claims (вивчення, пояснення, бажання), while the personal examples stay simple and verbal."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Він попросив, щоб…: reporting requests and advice",
  "goal": "Report what people asked, told, advised or persuaded others to do.",
  "can": [
   "Use попросити + accusative and порадити + dative with an infinitive",
   "Report an order with сказати, щоб + past form",
   "Report suggestions and warnings with запропонувати, попередити, наполягати"
  ],
  "words": [
   [
    "попросити",
    "to ask (for something, someone to do)",
    "v",
    "poprosýty"
   ],
   [
    "порадити",
    "to advise",
    "v",
    "poradyty"
   ],
   [
    "наказав",
    "ordered (he)",
    "v",
    "nakazav"
   ],
   [
    "запропонувати",
    "to suggest, to offer",
    "v",
    "zaproponuváty"
   ],
   [
    "переконати",
    "to persuade, to convince",
    "v",
    "perekonáty"
   ],
   [
    "попередити",
    "to warn",
    "v",
    "poperédyty"
   ],
   [
    "наполягати",
    "to insist",
    "v",
    "napoliahaty"
   ],
   [
    "дозволити",
    "to allow",
    "v",
    "dozvólyty"
   ],
   [
    "поспішати",
    "to hurry",
    "v",
    "pospišáty"
   ],
   [
    "здаватися",
    "to give up; to seem",
    "v",
    "zdavátysja"
   ],
   [
    "вирушити",
    "to set off",
    "v",
    "vyrushyty"
   ],
   [
    "негайно",
    "immediately",
    "adv",
    "nehájno"
   ],
   [
    "замовкнути",
    "to fall silent",
    "v",
    "zamovknuty"
   ],
   [
    "відчинити",
    "to open (a door, window)",
    "v",
    "vidchynyty"
   ],
   [
    "почекати",
    "to wait (a little)",
    "v",
    "počekáty"
   ],
   [
    "посміхнутися",
    "to smile",
    "v",
    "posmikhnutysia"
   ]
  ],
  "grammar": {
   "title": "Reporting requests and advice: infinitive or щоб",
   "summary": "Сказати with щоб and a past form reports an order: Я сказав йому, щоб він не повертався (“I told him not to come back”).",
   "body": [
    "After **попросити** the person is in the accusative and the request is an infinitive: **Том попросив мене відчинити вікно** (“Tom asked me to open the window”). **Переконати** works the same way: **Том переконав Мері допомогти Джону.**",
    "After **порадити**, **наказав** (“ordered”) and **дозволити** the person is in the dative: **Я порадив йому відпочити** (“I advised him to take a rest”), **Капітан наказав своїм людям стріляти**, **Вона дозволила йому поїхати самому.** For “not to”, put **не** before the infinitive: **Я порадив Тому не здаватися.**",
    "**Сказати, що** reports a statement; **сказати, щоб** reports an order. After щоб the verb has its past form, although nothing is past: **Він сказав нам, щоб ми замовкли** (“He told us to keep quiet”). The negative is **щоб … не**: **Я сказав йому, щоб він не повертався.**",
    "**Щоб** also follows **наполягати** and **попередити**: **Вона наполягала, щоб я пішов туди** (“She insisted on my going there”). After **запропонувати** an infinitive is enough when the suggestion includes the speaker: **Він запропонував вирушити негайно** (“He suggested setting off immediately”)."
   ],
   "ex": [
    [
     "Том попросив мене відчинити вікно.",
     "Tom poprosyv mene vidchynyty vikno. — Tom asked me to open the window."
    ],
    [
     "Я порадив Тому не здаватися.",
     "Ya poradyv Tomu ne zdavatysia. — I advised Tom not to give up."
    ],
    [
     "Він сказав нам, щоб ми замовкли.",
     "Vin skazav nam, shchob my zamovkly. — He told us to keep quiet."
    ],
    [
     "Я сказав йому, щоб він не повертався.",
     "Ya skazav yomu, shchob vin ne povertavsia. — I told him not to come back."
    ],
    [
     "Вона наполягала, щоб я пішов туди.",
     "Vona napoliahala, shchob ya pishov tudy. — She insisted on my going there."
    ],
    [
     "Він запропонував вирушити негайно.",
     "Vin zaproponuvav vyrushyty nehaino. — He suggested setting off immediately."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian: Tom asked me to open the window.",
     [
      "Том попросив мене відчинити вікно."
     ]
    ],
    [
     "You are a man. Say with порадити: I advised him to take a rest.",
     [
      "Я порадив йому відпочити."
     ]
    ],
    [
     "Say with щоб: He told us to keep quiet. (замовкнути)",
     [
      "Він сказав нам, щоб ми замовкли."
     ]
    ],
    [
     "You are a man. Say with щоб: I told him not to come back.",
     [
      "Я сказав йому, щоб він не повертався."
     ]
    ],
    [
     "Say in Ukrainian: He suggested setting off immediately.",
     [
      "Він запропонував вирушити негайно.",
      "Він запропонував негайно вирушити."
     ]
    ],
    [
     "Say in Ukrainian: Tom persuaded Mary to help John.",
     [
      "Том переконав Мері допомогти Джону."
     ]
    ]
   ],
   "mistake": [
    "Я порадив його відпочити.",
    "Я порадив йому відпочити.",
    "Порадити takes the dative (йому). The accusative його belongs with попросити: Я попросив його прийти."
   ]
  },
  "dialogue": {
   "title": "Що сказав лікар? (What did the doctor say?)",
   "lines": [
    [
     "A",
     "До речі, а де Том?",
     "Do rechi, a de Tom? — By the way, where is Tom?"
    ],
    [
     "B",
     "Удома. Лікар порадив йому відпочити.",
     "Udoma. Likar poradyv yomu vidpochyty. — At home. The doctor advised him to rest."
    ],
    [
     "A",
     "А хто закінчить роботу?",
     "A khto zakinchyt’ robotu? — And who will finish the work?"
    ],
    [
     "B",
     "Том попросив мене допомогти.",
     "Tom poprosyv mene dopomohty. — Tom asked me to help."
    ],
    [
     "A",
     "Що сказав начальник?",
     "Shcho skazav nachal’nyk? — What did the boss say?"
    ],
    [
     "B",
     "Він сказав, щоб ми не поспішали.",
     "Vin skazav, shchob my ne pospishaly. — He told us to take our time."
    ],
    [
     "A",
     "Справді? Учора він наполягав, щоб ми все зробили сьогодні.",
     "Spravdi? Uchora vin napoliahav, shchob my vse zrobyly s’ohodni. — Really? Yesterday he insisted that we do everything today."
    ],
    [
     "B",
     "Я переконала його, що Тому треба відпочити.",
     "Ya perekonala yoho, shcho Tomu treba vidpochyty. — I convinced him that Tom needs to rest."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor advise Tom to do?",
     "a": [
      "rest",
      "to rest",
      "take a rest"
     ]
    },
    {
     "q": "What did the boss say today?",
     "a": [
      "not to hurry",
      "to take their time",
      "don't hurry"
     ]
    },
    {
     "q": "Who convinced the boss?",
     "a": [
      "B",
      "the woman",
      "speaker B"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Зросла на 20%: describing data and trends",
  "goal": "Describe figures, changes and proportions precisely, with the right case after each expression of quantity.",
  "can": [
   "Report change with збільшитися, зрости, знизитися and на + accusative",
   "Compare with вдвічі, втричі and в п'ять разів",
   "Approximate with приблизно, близько + genitive, понад and щонайменше"
  ],
  "words": [
   [
    "кількість",
    "number, quantity",
    "n",
    "kílʹkistʹ"
   ],
   [
    "населення",
    "population",
    "n",
    "nasélennja"
   ],
   [
    "відсоток",
    "per cent, percentage",
    "n",
    "vidsótok"
   ],
   [
    "збільшилася",
    "increased (she/it)",
    "v",
    "zbil’shylasia"
   ],
   [
    "зросла",
    "grew, rose (she/it)",
    "v",
    "zrosla"
   ],
   [
    "знизився",
    "fell, went down (he/it)",
    "v",
    "znyzyvsia"
   ],
   [
    "значно",
    "considerably, greatly",
    "adv",
    "znachno"
   ],
   [
    "вдвічі",
    "twice, two times",
    "adv",
    "vdvichi"
   ],
   [
    "втричі",
    "three times",
    "adv",
    "vtrýči"
   ],
   [
    "понад",
    "over, more than",
    "prep",
    "ponad"
   ],
   [
    "щонайменше",
    "at least",
    "adv",
    "ščonajménše"
   ],
   [
    "приблизно",
    "approximately, about",
    "adv",
    "pryblýzno"
   ],
   [
    "дорівнює",
    "equals",
    "v",
    "dorivniuie"
   ],
   [
    "виробництво",
    "production, output",
    "n",
    "vyrobnýctvo"
   ],
   [
    "рівень",
    "level",
    "n",
    "rívenʹ"
   ],
   [
    "дохід",
    "income",
    "n",
    "doxíd"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: збільшитися на, вдвічі, близько, понад",
   "summary": "The size of a change takes на: Виробництво на цьому заводі збільшилося на 20% (“The output at this factory has increased by 20%”).",
   "body": [
    "The size of a change is **на** with the accusative: **Виробництво на цьому заводі збільшилося на 20%**, **Ціни підскочили на 50% за останні 10 років.** The period is **за** with the accusative: **за останні роки** (“in recent years”). For steady change say **з року в рік**: **Населення світу збільшується з року в рік.**",
    "The verb agrees with **кількість**, which is feminine singular, not with the plural noun after it: **Кількість туристів значно збільшилася за останні роки.** The thing counted is in the genitive: туристи becomes **туристів**.",
    "For proportions use **вдвічі** and **втричі** with a comparative: **Мій дохід вдвічі більший, ніж ваш** (“My income is twice as large as yours”), **У вчителя втричі більше книг, ніж у мене.** For five times and more, use **в … разів**: **Населення Токіо приблизно в п'ять разів більше, ніж у нашого міста.** Вдвічі also works downwards: **Я вдвічі молодший за вас** (“I'm half your age”).",
    "Approximation words differ in grammar. **Приблизно** and **щонайменше** change nothing: **Я заплатила приблизно п'ятдесят доларів.** **Том має щонайменше триста книжок.** **Близько** puts the number itself in the genitive: **Близько тисячі людей відвідує гору Вінікунку щодня.** **Понад** takes the accusative: **Понад тисячу років** (“for over a thousand years”), **Ми не бачили його вже понад десять років.**"
   ],
   "ex": [
    [
     "Виробництво на цьому заводі збільшилося на 20%.",
     "Vyrobnytstvo na ts’omu zavodi zbil’shylosia na 20%. — The output at this factory has increased by 20%."
    ],
    [
     "Кількість туристів значно збільшилася за останні роки.",
     "Kil’kist’ turystiv znachno zbil’shylasia za ostanni roky. — The number of tourists has increased greatly in recent years."
    ],
    [
     "Рівень ділової активності знизився.",
     "Riven’ dilovoi aktyvnosti znyzyvsia. — The level of business activity has gone down."
    ],
    [
     "Мій дохід вдвічі більший, ніж ваш.",
     "Mii dokhid vdvichi bil’shyi, nizh vash. — My income is twice as large as yours is."
    ],
    [
     "Населення Японії — близько 120 мільйонів.",
     "Naselennia Yaponii – blyz’ko 120 mil’ioniv. — The population of Japan is about 120 million."
    ],
    [
     "Ми не бачили його вже понад десять років.",
     "My ne bachyly yoho vzhe ponad desiat’ rokiv. — We haven't seen him for over ten years."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian (збільшитися): The number of tourists has increased greatly in recent years.",
     [
      "Кількість туристів значно збільшилася за останні роки.",
      "За останні роки кількість туристів значно збільшилася."
     ]
    ],
    [
     "Say in Ukrainian (with дохід): My income is twice as large as yours. (polite)",
     [
      "Мій дохід вдвічі більший, ніж ваш.",
      "Мій дохід удвічі більший, ніж ваш.",
      "Мій дохід вдвічі більший за ваш."
     ]
    ],
    [
     "Say with понад: We haven't seen him for over ten years.",
     [
      "Ми не бачили його вже понад десять років.",
      "Ми не бачили його понад десять років."
     ]
    ],
    [
     "Say in Ukrainian: Tom has at least three hundred books. (щонайменше)",
     [
      "Том має щонайменше триста книжок.",
      "У Тома щонайменше триста книжок."
     ]
    ],
    [
     "Say with збільшуватися: The world's population is growing from year to year.",
     [
      "Населення світу збільшується з року в рік."
     ]
    ],
    [
     "You are a woman. Say with приблизно: I paid about fifty dollars.",
     [
      "Я заплатила приблизно п'ятдесят доларів."
     ]
    ]
   ],
   "mistake": [
    "Кількість туристів збільшилися.",
    "Кількість туристів збільшилася.",
    "The subject is кількість (feminine singular); туристів is only its genitive."
   ]
  },
  "dialogue": {
   "title": "Наше місто в цифрах (Our town in figures)",
   "lines": [
    [
     "A",
     "Як змінилася кількість туристів за останні роки?",
     "Yak zminylasia kil’kist’ turystiv za ostanni roky? — How has the number of tourists changed in recent years?"
    ],
    [
     "B",
     "Вона значно збільшилася. Минулого року тут було понад сто тисяч туристів.",
     "Vona znachno zbil’shylasia. Mynuloho roku tut bulo ponad sto tysiach turystiv. — It has increased considerably. Last year there were over a hundred thousand tourists here."
    ],
    [
     "A",
     "Це вдвічі більше, ніж десять років тому!",
     "Tse vdvichi bil’she, nizh desiat’ rokiv tomu! — That is twice as many as ten years ago!"
    ],
    [
     "B",
     "Так. Але ціни також підскочили приблизно на 50%.",
     "Tak. Ale tsiny takozh pidskochyly pryblyzno na 50%. — Yes. But prices have also risen by about 50%."
    ],
    [
     "A",
     "А зарплата?",
     "A zarplata? — And pay?"
    ],
    [
     "B",
     "На жаль, вона збільшилася лише на 20%.",
     "Na zhal’, vona zbil’shylasia lyshe na 20%. — Unfortunately, it has increased by only 20%."
    ],
    [
     "A",
     "Отже, життя стало дорожче.",
     "Otzhe, zhyttia stalo dorozhche. — So life has become more expensive."
    ],
    [
     "B",
     "Саме так. І кількість машин на дорогах теж збільшується з року в рік.",
     "Same tak. I kil’kist’ mashyn na dorohakh tezh zbil’shuiet’sia z roku v rik. — Exactly. And the number of cars on the roads is growing from year to year too."
    ]
   ],
   "qs": [
    {
     "q": "How many tourists were there last year?",
     "a": [
      "over a hundred thousand",
      "over 100,000",
      "more than a hundred thousand",
      "more than 100,000"
     ]
    },
    {
     "q": "By how much did prices rise?",
     "a": [
      "about 50%",
      "50%",
      "about fifty per cent"
     ]
    },
    {
     "q": "Did pay rise as fast as prices?",
     "a": [
      "no",
      "no, only by 20%"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Кіт у мішку: idioms and sayings",
  "goal": "Understand and use common idioms and sayings, and fit them into a sentence with the right case and person.",
  "can": [
   "Recognise idioms by their picture: біла ворона, кіт у мішку, остання крапля",
   "Inflect an idiom: стало останньою краплею, не купуй кота в мішку",
   "Introduce a saying with як то кажуть"
  ],
  "words": [
   [
    "біла ворона",
    "odd one out (literally: white crow)",
    "phrase",
    "bila vorona"
   ],
   [
    "кіт у мішку",
    "a pig in a poke (literally: a cat in a bag)",
    "phrase",
    "kit u mishku"
   ],
   [
    "крутиться на язиці",
    "is on the tip of one's tongue",
    "phrase",
    "krutyt’sia na yazytsi"
   ],
   [
    "остання крапля",
    "the last straw (literally: the last drop)",
    "phrase",
    "ostannia kraplia"
   ],
   [
    "близько до серця",
    "to heart (with брати: to take to heart)",
    "phrase",
    "blyz’ko do sertsia"
   ],
   [
    "притримайте язика",
    "hold your tongue (polite or plural form)",
    "phrase",
    "prytrymaite yazyka"
   ],
   [
    "по горло",
    "up to the throat: fed up, more than enough",
    "phrase",
    "po horlo"
   ],
   [
    "з глузду з'їхав",
    "went mad, has lost his mind",
    "phrase",
    "z hluzdu zikhav"
   ],
   [
    "здоровий глузд",
    "common sense",
    "phrase",
    "zdorovyi hluzd"
   ],
   [
    "мати рацію",
    "to be right",
    "phrase",
    "maty ratsiiu"
   ],
   [
    "взяти до уваги",
    "to take into account",
    "phrase",
    "vziaty do uvahy"
   ],
   [
    "срібло",
    "silver",
    "n",
    "sríblo"
   ],
   [
    "мовчання",
    "silence",
    "n",
    "movchannia"
   ],
   [
    "золото",
    "gold",
    "n",
    "zóloto"
   ],
   [
    "як то кажуть",
    "as the saying goes",
    "phrase",
    "jak to kažutʹ"
   ]
  ],
  "grammar": {
   "title": "How idioms behave: case, person and fixed sayings",
   "summary": "The picture is fixed but the grammar moves: остання крапля becomes Це стало останньою краплею (“That was the last straw”).",
   "body": [
    "Some idioms describe people and things. **Біла ворона** is someone who does not fit in: **Він - біла ворона в своїй родині** (the English version says “black sheep”). **Кіт у мішку** is something bought unseen: **Не купуй кота в мішку.** Кіт is animate, so its accusative is **кота**.",
    "Others are about speaking. **Його ім'я крутиться у мене на язиці** (“His name is on the tip of my tongue”) keeps the verb in the third person, and the speaker appears as **у мене**. **Будь ласка, притримайте язика** (“Please hold your tongue”) sounds sharp even with будь ласка. A name that is hard to pronounce is **язик зламаєш** (literally “you'll break your tongue”).",
    "Inside a sentence an idiom inflects like any other phrase. After стати the noun is instrumental: **Це стало останньою краплею.** The verb follows its subject: **Ти з глузду з'їхав?** to a man, **Вони з глузду з'їхали.** With **по горло** the thing you are tired of is instrumental: **Я сита Томом по горло** (“I'm fed up with Tom”).",
    "Sayings are the opposite: they are quoted whole. **Не кажи гоп, поки не перескочиш** warns against celebrating early (literally “don't say hop until you have jumped over”). **Собаки, що гавкають, не кусають** matches “Dogs that bark don't bite” word for word. Speakers often announce a saying: **Як то кажуть, слово - то срібло, а мовчання - золото.**"
   ],
   "ex": [
    [
     "Не купуй кота в мішку.",
     "Ne kupui kota v mishku. — Don't buy a pig in a poke."
    ],
    [
     "Його ім'я крутиться у мене на язиці.",
     "Yoho imia krutyt’sia u mene na yazytsi. — His name is on the tip of my tongue."
    ],
    [
     "Це стало останньою краплею.",
     "Tse stalo ostann’oiu krapleiu. — That was the straw that broke the camel's back."
    ],
    [
     "Не бери близько до серця!",
     "Ne bery blyz’ko do sertsia! — Don't take it to heart! Take it easy!"
    ],
    [
     "Не кажи гоп, поки не перескочиш.",
     "Ne kazhy hop, poky ne pereskochysh. — Don't celebrate too early. (literally: Don't say “hop” until you have jumped over.)"
    ],
    [
     "Як то кажуть, слово - то срібло, а мовчання - золото.",
     "Yak to kazhut’, slovo - to sriblo, a movchannia - zoloto. — As the saying goes: Speech is silver, silence is gold."
    ]
   ],
   "drills": [
    [
     "Warn a friend not to buy something unseen. Use the idiom with the cat.",
     [
      "Не купуй кота в мішку.",
      "Не купуй кота у мішку."
     ]
    ],
    [
     "Say with the idiom: His name is on the tip of my tongue.",
     [
      "Його ім'я крутиться у мене на язиці.",
      "Його ім'я крутиться в мене на язиці.",
      "У мене на язиці крутиться його ім'я."
     ]
    ],
    [
     "Say with the idiom: That was the last straw. (Це стало …)",
     [
      "Це стало останньою краплею."
     ]
    ],
    [
     "Comfort a friend who has been criticised: Don't take it to heart!",
     [
      "Не бери близько до серця!",
      "Не бери це близько до серця!",
      "Не бери цього близько до серця!"
     ]
    ],
    [
     "Quote the saying: Dogs that bark don't bite.",
     [
      "Собаки, що гавкають, не кусають."
     ]
    ],
    [
     "Quote the saying: Silence is golden.",
     [
      "Мовчання - золото.",
      "Мовчання — золото."
     ]
    ]
   ],
   "mistake": [
    "Не купуй кіт у мішку.",
    "Не купуй кота в мішку.",
    "The idiom still obeys grammar: кіт is the object and animate, so the accusative is кота."
   ]
  },
  "dialogue": {
   "title": "Остання крапля (The last straw)",
   "lines": [
    [
     "A",
     "Як звати нового начальника?",
     "Yak zvaty novoho nachal’nyka? — What is the new boss's name?"
    ],
    [
     "B",
     "Його ім'я крутиться у мене на язиці, але не можу згадати.",
     "Yoho imia krutyt’sia u mene na yazytsi, ale ne mozhu zghadaty. — His name is on the tip of my tongue, but I can't remember it."
    ],
    [
     "A",
     "Кажуть, у нього прізвище — язик зламаєш.",
     "Kazhut’, u n’oho prizvyshche – yazyk zlamaiesh. — They say his surname is a tongue-twister."
    ],
    [
     "B",
     "Так. До речі, я хочу звільнитися.",
     "Tak. Do rechi, ya khochu zvil’nytysia. — Yes. By the way, I want to quit."
    ],
    [
     "A",
     "Що? Ти з глузду з'їхала?",
     "Shcho? Ty z hluzdu zikhala? — What? Have you lost your mind?"
    ],
    [
     "B",
     "Ні. Учора він на мене кричав, і це стало останньою краплею.",
     "Ni. Uchora vin na mene krychav, i tse stalo ostann’oiu krapleiu. — No. Yesterday he shouted at me, and that was the last straw."
    ],
    [
     "A",
     "Не бери близько до серця! Собаки, що гавкають, не кусають.",
     "Ne bery blyz’ko do sertsia! Sobaky, shcho havkaiut’, ne kusaiut’. — Don't take it to heart! Dogs that bark don't bite."
    ],
    [
     "B",
     "Може, ти маєш рацію.",
     "Mozhe, ty maiesh ratsiiu. — Maybe you're right."
    ]
   ],
   "qs": [
    {
     "q": "What can B not remember?",
     "a": [
      "the boss's name",
      "his name",
      "the new boss's name"
     ]
    },
    {
     "q": "What was the last straw for B?",
     "a": [
      "the boss shouted at her",
      "he shouted at her",
      "shouting"
     ]
    },
    {
     "q": "What does A's saying suggest about the boss?",
     "a": [
      "he is not really dangerous",
      "he is harmless",
      "he only barks",
      "he won't do anything"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Щойно, перш ніж, поки не: time in long sentences",
  "goal": "Order events in long sentences with precise time conjunctions, in narrative and in plans.",
  "can": [
   "Link immediate events with щойно and як тільки",
   "Say “before” and “until” with перш ніж, перед тим, як and поки не",
   "Measure time since an event with з того часу, як"
  ],
  "words": [
   [
    "як тільки",
    "as soon as",
    "conj",
    "jak tilʹky"
   ],
   [
    "перш ніж",
    "before",
    "conj",
    "persh nizh"
   ],
   [
    "перед тим, як",
    "before",
    "conj",
    "pered tym, yak"
   ],
   [
    "після того, як",
    "after",
    "conj",
    "pislia toho, yak"
   ],
   [
    "поки",
    "while; until",
    "conj",
    "póky"
   ],
   [
    "допоки",
    "as long as; until",
    "conj",
    "dopoky"
   ],
   [
    "з того часу, як",
    "since",
    "conj",
    "z toho chasu, yak"
   ],
   [
    "минув",
    "passed (of time; he/it)",
    "v",
    "mynuv"
   ],
   [
    "відразу",
    "at once, right away",
    "adv",
    "vidrazu"
   ],
   [
    "заснути",
    "to fall asleep",
    "v",
    "zasnúty"
   ],
   [
    "вагався",
    "hesitated (he)",
    "v",
    "vahavsia"
   ],
   [
    "звільнитися",
    "to become free; to quit a job",
    "v",
    "zvilʹnýtysja"
   ],
   [
    "стемніло",
    "it got dark",
    "v",
    "stemnilo"
   ],
   [
    "пригнічений",
    "depressed, downcast",
    "adj",
    "pryhníčenyj"
   ],
   [
    "іспит",
    "examination",
    "n",
    "íspyt"
   ],
   [
    "здатний",
    "capable",
    "adj",
    "zdatnyj"
   ]
  ],
  "grammar": {
   "title": "Time conjunctions: щойно, перш ніж, поки не, з того часу, як",
   "summary": "Поки не means “until”, and its не does not negate: Я буду тут, поки не повернешся (“I'll stay here till you get back”).",
   "body": [
    "**Щойно** and **як тільки** mean “as soon as”. Щойно often has a partner in the main clause, **відразу** or **як**: **Щойно він ліг у ліжко, відразу заснув.** **Щойно він прийняв ліки, як жар почав спадати.** For plans, both verbs are future, where English has a present: **Я тобі зателефоную, як тільки звільнюся** (“I'll call you as soon as I'm free”).",
    "“Before” is **перш ніж** or **перед тим, як**. With the same subject an infinitive is common: **Зачішися, перш ніж йти надвір**, **Він вагався перед тим, як відповісти** (“He hesitated before answering”). With a different subject you need a full clause: **Тобі потрібно зробити це перед тим, як сюди прийде Том.**",
    "“Until” is **поки не** with a perfective verb. The **не** marks the limit and is not translated: **Ніколи не знаєш, на що ти здатний, поки не спробуєш** (“You never know what you can do till you try”). With “wait” the не can be left out: **Почекай тут, поки він повернеться.** Where there is no limit, **допоки** means “as long as”: **Допоки є життя, є надія.**",
    "“Since” is **з того часу, як**. To count the time that has gone by, start with **минув** (or минуло with numbers): **Минув приблизно тиждень з того часу, як я бачила Тома** (“It's been about a week since I've seen Tom”). “After” is **після того, як**: **Том був пригнічений після того, як не здав іспит.**"
   ],
   "ex": [
    [
     "Щойно він ліг у ліжко, відразу заснув.",
     "Shchoino vin lih u lizhko, vidrazu zasnuv. — As soon as he went to bed, he fell asleep."
    ],
    [
     "Я тобі зателефоную, як тільки звільнюся.",
     "Ya tobi zatelefonuiu, yak til’ky zvil’niusia. — I'll call you as soon as I'm free."
    ],
    [
     "Він вагався перед тим, як відповісти.",
     "Vin vahavsia pered tym, yak vidpovisty. — He hesitated before answering."
    ],
    [
     "Я буду тут, поки не повернешся.",
     "Ya budu tut, poky ne poverneshsia. — I'll stay here till you get back."
    ],
    [
     "Ніколи не знаєш, на що ти здатний, поки не спробуєш.",
     "Nikoly ne znaiesh, na shcho ty zdatnyi, poky ne sprobuiesh. — You never know what you can do till you try."
    ],
    [
     "Минув приблизно тиждень з того часу, як я бачила Тома.",
     "Mynuv pryblyzno tyzhden’ z toho chasu, yak ya bachyla Toma. — It's been about a week since I've seen Tom."
    ]
   ],
   "drills": [
    [
     "Tell a friend (with звільнитися): I'll call you as soon as I'm free.",
     [
      "Я тобі зателефоную, як тільки звільнюся.",
      "Я зателефоную тобі, як тільки звільнюся.",
      "Як тільки звільнюся, я тобі зателефоную."
     ]
    ],
    [
     "Say with щойно … відразу: As soon as he went to bed, he fell asleep.",
     [
      "Щойно він ліг у ліжко, відразу заснув.",
      "Щойно він ліг у ліжко, він відразу заснув."
     ]
    ],
    [
     "Say in Ukrainian (вагався): He hesitated before answering.",
     [
      "Він вагався перед тим, як відповісти.",
      "Він вагався, перш ніж відповісти."
     ]
    ],
    [
     "Say to a friend with поки не: I'll stay here till you get back. (Я буду …)",
     [
      "Я буду тут, поки не повернешся.",
      "Я буду тут, поки ти не повернешся."
     ]
    ],
    [
     "Say with допоки: As long as there is life, there is hope.",
     [
      "Допоки є життя, є надія."
     ]
    ],
    [
     "Say with як тільки: We'll come as soon as we can.",
     [
      "Ми прийдемо, як тільки зможемо."
     ]
    ]
   ],
   "mistake": [
    "Я тобі зателефоную, як тільки звільняюся.",
    "Я тобі зателефоную, як тільки звільнюся.",
    "English uses a present after “as soon as”; Ukrainian uses the perfective future."
   ]
  },
  "dialogue": {
   "title": "Як тільки звільнюся (As soon as I'm free)",
   "lines": [
    [
     "A",
     "Ти вже поговорила з Томом?",
     "Ty vzhe pohovoryla z Tomom? — Have you talked to Tom yet?"
    ],
    [
     "B",
     "Ні. Минув приблизно тиждень з того часу, як я бачила Тома.",
     "Ni. Mynuv pryblyzno tyzhden’ z toho chasu, yak ya bachyla Toma. — No. It's been about a week since I've seen Tom."
    ],
    [
     "A",
     "Він дуже пригнічений після того, як не здав іспит.",
     "Vin duzhe pryhnichenyi pislia toho, yak ne zdav ispyt. — He has been very down since he failed the exam."
    ],
    [
     "B",
     "Я не знала. Я йому зателефоную, як тільки звільнюся.",
     "Ya ne znala. Ya yomu zatelefonuiu, yak til’ky zvil’niusia. — I didn't know. I'll call him as soon as I'm free."
    ],
    [
     "A",
     "Краще поговори з ним, перш ніж піти додому.",
     "Krashche pohovory z nym, persh nizh pity dodomu. — Better talk to him before going home."
    ],
    [
     "B",
     "Добре. Я чекатиму тут, поки він повернеться.",
     "Dobre. Ya chekatymu tut, poky vin povernet’sia. — All right. I'll wait here till he comes back."
    ],
    [
     "A",
     "Тільки подумай перед тим, як щось сказати.",
     "Til’ky podumai pered tym, yak shchos’ skazaty. — Just think before you say anything."
    ],
    [
     "B",
     "Звичайно.",
     "Zvychaino. — Of course."
    ]
   ],
   "qs": [
    {
     "q": "How long is it since B saw Tom?",
     "a": [
      "about a week",
      "a week"
     ]
    },
    {
     "q": "Why is Tom down?",
     "a": [
      "he failed the exam",
      "he failed an exam"
     ]
    },
    {
     "q": "What will B do now?",
     "a": [
      "wait for Tom",
      "wait here",
      "wait till he comes back"
     ]
    }
   ]
  },
  "text": {
   "title": "Пізній дзвінок (A late call)",
   "kind": "Story",
   "paras": [
    [
     "Щойно Том ліг у ліжко, зателефонувала Мері. Він вагався перед тим, як відповісти. Минуло три роки з того часу, як вони розлучилися.",
     "Shchoino Tom lih u lizhko, zatelefonuvala Meri. Vin vahavsia pered tym, yak vidpovisty. Mynulo try roky z toho chasu, yak vony rozluchylysia. — Tom had only just gone to bed when Mary called. He hesitated before answering. Three years had passed since they got divorced."
    ],
    [
     "Поки Мері говорила, Том не сказав ані слова. Вона сказала, що не може заснути після того, як почула про аварію.",
     "Poky Meri hovoryla, Tom ne skazav ani slova. Vona skazala, shcho ne mozhe zasnuty pislia toho, yak pochula pro avariiu. — While Mary was talking, Tom did not say a word. She said that she couldn't fall asleep after she had heard about the accident."
    ],
    [
     "Том сказав, що приїде, як тільки зможе. Він вийшов із дому, перш ніж Мері змогла щось відповісти.",
     "Tom skazav, shcho pryide, yak til’ky zmozhe. Vin vyishov iz domu, persh nizh Meri zmohla shchos’ vidpovisty. — Tom said that he would come as soon as he could. He left the house before Mary was able to answer."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom do before he answered?",
     "a": [
      "he hesitated",
      "hesitated"
     ]
    },
    {
     "q": "When did Tom and Mary get divorced?",
     "a": [
      "three years ago",
      "three years before",
      "3 years ago"
     ]
    },
    {
     "q": "Why could Mary not fall asleep?",
     "a": [
      "she had heard about the accident",
      "she heard about an accident",
      "because of the accident"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Це називається…: defining terms in academic style",
  "goal": "Define terms and explain what things consist of and where a problem lies, in academic style.",
  "can": [
   "Define with називається + instrumental and означає + accusative",
   "Give composition with складатися з + genitive and містити + accusative",
   "State the core of a problem with полягає в тому, що"
  ],
  "words": [
   [
    "називається",
    "is called",
    "v",
    "nazyvaiet’sia"
   ],
   [
    "означає",
    "means",
    "v",
    "oznachaie"
   ],
   [
    "складається",
    "consists (of)",
    "v",
    "skladaiet’sia"
   ],
   [
    "полягає",
    "lies (in), consists (in)",
    "v",
    "poliahaie"
   ],
   [
    "містить",
    "contains",
    "v",
    "mistyt’"
   ],
   [
    "стверджує",
    "claims, asserts (he/she)",
    "v",
    "stverdzhuie"
   ],
   [
    "тобто",
    "that is, i.e.",
    "conj",
    "tóbto"
   ],
   [
    "процес",
    "process",
    "n",
    "procés"
   ],
   [
    "поняття",
    "concept, notion",
    "n",
    "ponjáttja"
   ],
   [
    "наслідок",
    "consequence",
    "n",
    "náslidok"
   ],
   [
    "утворення",
    "formation",
    "n",
    "utvorennia"
   ],
   [
    "складова",
    "component",
    "n",
    "skladova"
   ],
   [
    "еволюція",
    "evolution",
    "n",
    "evoliutsiia"
   ],
   [
    "популяція",
    "population (in biology)",
    "n",
    "populjácija"
   ],
   [
    "середовище",
    "environment",
    "n",
    "seredóvyšče"
   ],
   [
    "науковець",
    "scientist, scholar",
    "n",
    "naukovets’"
   ]
  ],
  "grammar": {
   "title": "Definitions: називається, означає, складається з, полягає в тому, що",
   "summary": "A term after називається is instrumental: Четвертий місяць називається квітнем (“The fourth month is called April”).",
   "body": [
    "**Називається** introduces a term. A term that is part of the sentence goes into the instrumental: **Четвертий місяць називається квітнем.** A title, a foreign word or a quoted label can stay in the nominative: **Моя проблема називається \"прокрастинація\"** (“My problem is called ‘procrastination’”).",
    "**Означає** (“means”) takes the accusative and fits a short definition with **це** and **що**: **\"Філософія\" - це грецьке слово, що означає любов до мудрості** (“'Philosophy' is a Greek word that means the love of wisdom”). **Тобто** adds an explanation in the same case as the term: **називається видоутворенням, тобто утворенням нових видів.**",
    "For composition there are two patterns. **Складається** gives all the parts, with **з** and the genitive: **Комітет складається з чотирьох членів.** **Містить** names something found inside, with a direct object: **Чорниця містить велику кількість антиоксидантів** (“Blueberries contain a large number of antioxidants”).",
    "**Полягає в** points to the essence of a problem, an idea or an advantage. It takes the locative: **Я розумію, в чому полягає проблема** (“I understand the problem”). Before a clause it becomes **полягає в тому, що** or **полягає у тому, що**: **Єдина проблема полягає у тому, що інші не розуміють моєї французької.**"
   ],
   "ex": [
    [
     "Четвертий місяць називається квітнем.",
     "Chetvertyi misiats’ nazyvaiet’sia kvitnem. — The fourth month is called April."
    ],
    [
     "\"Філософія\" - це грецьке слово, що означає любов до мудрості.",
     "\"Filosofiia\" - tse hrets’ke slovo, shcho oznachaie liubov do mudrosti. — 'Philosophy' is a Greek word that means the love of wisdom."
    ],
    [
     "Комітет складається з чотирьох членів.",
     "Komitet skladaiet’sia z chotyr’okh chleniv. — The committee consists of four members."
    ],
    [
     "Чорниця містить велику кількість антиоксидантів.",
     "Chornytsia mistyt’ velyku kil’kist’ antyoksydantiv. — Blueberries contain a large number of antioxidants."
    ],
    [
     "Я розумію, в чому полягає проблема.",
     "Ya rozumiiu, v chomu poliahaie problema. — I understand the problem."
    ],
    [
     "Том стверджує, що він нічого не знає про Мері.",
     "Tom stverdzhuie, shcho vin nichoho ne znaie pro Meri. — Tom claims he knows nothing about Mary."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian (називається): The fourth month is called April.",
     [
      "Четвертий місяць називається квітнем."
     ]
    ],
    [
     "Say in Ukrainian: The committee consists of four members.",
     [
      "Комітет складається з чотирьох членів."
     ]
    ],
    [
     "You understand where the problem lies. Say so with полягає.",
     [
      "Я розумію, в чому полягає проблема.",
      "Я розумію, у чому полягає проблема."
     ]
    ],
    [
     "Say with означає (you are a woman; use нещасна): That doesn't mean I'm not happy.",
     [
      "Це не означає, що я нещасна."
     ]
    ],
    [
     "Ask with називається: Excuse me, what is the name of this place?",
     [
      "Перепрошую, як називається це місце?"
     ]
    ],
    [
     "Say with стверджує: Tom claims that he's happy. (задоволений)",
     [
      "Том стверджує, що він задоволений.",
      "Том стверджує, що задоволений."
     ]
    ]
   ],
   "mistake": [
    "Комітет складається чотири члени.",
    "Комітет складається з чотирьох членів.",
    "Складається needs з and the genitive."
   ]
  },
  "dialogue": {
   "title": "На уроці (In class)",
   "lines": [
    [
     "A",
     "Перепрошую, що означає слово \"популяція\"?",
     "Pereproshuiu, shcho oznachaie slovo \"populiatsiia\"? — Excuse me, what does the word “population” mean?"
    ],
    [
     "B",
     "Це група живих істот одного виду.",
     "Tse hrupa zhyvykh istot odnoho vydu. — It is a group of living things of one species."
    ],
    [
     "A",
     "А як називається утворення нових видів?",
     "A yak nazyvaiet’sia utvorennia novykh vydiv? — And what is the formation of new species called?"
    ],
    [
     "B",
     "Цей процес називається видоутворенням.",
     "Tsei protses nazyvaiet’sia vydoutvorenniam. — This process is called speciation."
    ],
    [
     "A",
     "У чому полягає його причина?",
     "U chomu poliahaie yoho prychyna? — What is the cause of it?"
    ],
    [
     "B",
     "Невелика група може опинитися в новому середовищі. З часом вона починає змінюватися.",
     "Nevelyka hrupa mozhe opynytysia v novomu seredovyshchi. Z chasom vona pochynaie zminiuvatysia. — A small group may find itself in a new environment. Over time it begins to change."
    ],
    [
     "A",
     "Тобто вона стає новим видом?",
     "Tobto vona staie novym vydom? — That is, it becomes a new species?"
    ],
    [
     "B",
     "Так, але цей процес потребує часу: тисячі або навіть мільйони років.",
     "Tak, ale tsei protses potrebuie chasu: tysiachi abo navit’ mil’iony rokiv. — Yes, but this process takes time: thousands or even millions of years."
    ]
   ],
   "qs": [
    {
     "q": "What is the formation of new species called?",
     "a": [
      "speciation",
      "видоутворення"
     ]
    },
    {
     "q": "Where does the small group find itself before it begins to change?",
     "a": [
      "in a new environment",
      "a new environment"
     ]
    },
    {
     "q": "How long does the process take?",
     "a": [
      "thousands or even millions of years",
      "thousands or millions of years",
      "millions of years"
     ]
    }
   ]
  },
  "text": {
   "title": "Видоутворення (Speciation)",
   "kind": "Article",
   "paras": [
    [
     "Коли невелика група живих істот (невелика популяція) відокремлюється від основної популяції, від якої вони походять (наприклад, якщо вони переходять через гірський хребет чи річку, або якщо вони переходять на інший острів і таким чином не можуть легко повернутися), часто вони можуть опинитися в іншому середовищі, ніж те, в якому перебували раніше.",
     "Koly nevelyka hrupa zhyvykh istot (nevelyka populiatsiia) vidokremliuiet’sia vid osnovnoi populiatsii, vid yakoi vony pokhodiat’ (napryklad, yakshcho vony perekhodiat’ cherez hirs’kyi khrebet chy richku, abo yakshcho vony perekhodiat’ na inshyi ostriv i takym chynom ne mozhut’ lehko povernutysia), chasto vony mozhut’ opynytysia v inshomu seredovyshchi, nizh te, v yakomu perebuvaly ranishe. — When a small group of living things (a small population) gets separated from the main population that they came from (like if they move over a mountain range or a river, or if they move to a new island so that they can't easily move back) they will often find themselves in a different environment than they were in before."
    ],
    [
     "Врешті-решт, через тисячі або навіть мільйони років ці дві популяції будуть виглядати настільки різними, що їх не можна буде назвати одним і тим же видом.",
     "Vreshti-resht, cherez tysiachi abo navit’ mil’iony rokiv tsi dvi populiatsii budut’ vyhliadaty nastil’ky riznymy, shcho yikh ne mozhna bude nazvaty odnym i tym zhe vydom. — Eventually, after thousands or even millions of years, the two populations will look so different that they can't be called the same species."
    ],
    [
     "Цей процес називається видоутворенням, тобто утворенням нових видів. Видоутворення – це неминучий наслідок і надзвичайно важлива складова еволюції.",
     "Tsei protses nazyvaiet’sia vydoutvorenniam, tobto utvorenniam novykh vydiv. Vydoutvorennia – tse nemynuchyi naslidok i nadzvychaino vazhlyva skladova evoliutsii. — We call this process speciation, which just means the formation of new species. Speciation is an unavoidable consequence and a very important part of evolution."
    ]
   ],
   "qs": [
    {
     "q": "Name one thing that can separate a small group from the main population.",
     "a": [
      "a mountain range",
      "a river",
      "a new island",
      "an island",
      "mountains"
     ]
    },
    {
     "q": "After a very long time, can the two populations still be called the same species?",
     "a": [
      "no"
     ]
    },
    {
     "q": "What does the term видоутворення mean?",
     "a": [
      "the formation of new species",
      "formation of new species",
      "speciation"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Не лише…, але й…: paired connectors",
  "goal": "Balance two ideas in one sentence with paired connectors, and use them to persuade.",
  "can": [
   "Add with не лише / не тільки …, але й … and як …, так і …",
   "Exclude with ні …, ні … and offer alternatives with або …, або …",
   "Link growth with чим …, тим …"
  ],
  "words": [
   [
    "не лише",
    "not only",
    "conj",
    "ne lyshe"
   ],
   [
    "не тільки",
    "not only",
    "conj",
    "ne til’ky"
   ],
   [
    "але й",
    "but also",
    "conj",
    "ale y"
   ],
   [
    "так і",
    "and also (after як …,)",
    "conj",
    "tak i"
   ],
   [
    "ані",
    "not a, nor, neither",
    "particle",
    "aní"
   ],
   [
    "смак",
    "taste",
    "n",
    "smak"
   ],
   [
    "запах",
    "smell",
    "n",
    "zápax"
   ],
   [
    "успіх",
    "success",
    "n",
    "úspix"
   ],
   [
    "економно",
    "economical, thriftily",
    "adv",
    "ekonomno"
   ],
   [
    "весело",
    "fun, cheerfully",
    "adv",
    "véselo"
   ],
   [
    "розчарована",
    "disappointed (of a woman)",
    "adj",
    "rozcharovana"
   ],
   [
    "шафа",
    "wardrobe, cupboard",
    "n",
    "shafa"
   ],
   [
    "полиць",
    "of shelves",
    "n",
    "polyts’"
   ],
   [
    "виконати",
    "to carry out, to fulfil",
    "v",
    "výkonaty"
   ],
   [
    "план",
    "plan",
    "n",
    "plan"
   ],
   [
    "викладати",
    "to teach (a subject)",
    "v",
    "vykladáty"
   ]
  ],
  "grammar": {
   "title": "Paired connectors: не лише … але й, як … так і, ні … ні, чим … тим",
   "summary": "Each half of the pair stands directly before the word it joins: Йому подобається не тільки музика, але й спорт (“He not only likes music, but also sports”).",
   "body": [
    "**Не лише** and **не тільки** both mean “not only” and are answered by **але й**: **Вона може говорити не тільки англійською, але й французькою.** The pair can also join two verbs: **Мій брат не тільки склав план, але й виконав його.** There is always a comma before але.",
    "**Як …, так і …** (“both … and …”) is more formal than і. The two halves have the same case: **Він може говорити як англійською, так і німецькою** (two instrumentals), **Він може викладати як англійську, так і французьку** (two accusatives). You can also repeat і: **І Том, і Мері мало не потонули** (“Both Tom and Mary almost drowned”).",
    "**Ні …, ні …** excludes both. The verb still needs its own **не**, and its objects go into the genitive: **Успіх не має ні смаку, ні запаху**; **Ми не маємо ні шафи для одягу, ні полиць для книг.** **Ані …, ані …** works in the same way: **Я не була ані здивована, ані розчарована.** For a choice, repeat або: **Або Том бреше, або Мері.**",
    "**Чим …, тим …** with two comparatives means “the more …, the more …”: **Чим більше людина має, тим більше вона хоче.** The second half can be one word: **Чим швидше це закінчиться, тим краще** (“The sooner it's over, the better”)."
   ],
   "ex": [
    [
     "Йому подобається не тільки музика, але й спорт.",
     "Yomu podobaiet’sia ne til’ky muzyka, ale y sport. — He not only likes music, but also sports."
    ],
    [
     "Він не лише відмовився допомогти, але й насварився на мене.",
     "Vin ne lyshe vidmovyvsia dopomohty, ale y nasvaryvsia na mene. — Not only did he refuse to help me, but also he scolded me."
    ],
    [
     "Він може говорити як англійською, так і німецькою.",
     "Vin mozhe hovoryty yak anhliis’koiu, tak i nimets’koiu. — He can speak both English and German."
    ],
    [
     "Успіх не має ні смаку, ні запаху.",
     "Uspikh ne maie ni smaku, ni zapakhu. — Success has neither taste nor smell."
    ],
    [
     "Або Том бреше, або Мері.",
     "Abo Tom breshe, abo Meri. — Either Tom is lying or Mary is."
    ],
    [
     "Чим більше людина має, тим більше вона хоче.",
     "Chym bil’she liudyna maie, tym bil’she vona khoche. — The more one has, the more one wants."
    ]
   ],
   "drills": [
    [
     "Say with не тільки: He likes not only music, but also sport.",
     [
      "Йому подобається не тільки музика, але й спорт.",
      "Йому подобається не тільки музика, але і спорт.",
      "Йому подобається не тільки музика, а й спорт."
     ]
    ],
    [
     "Say with як …, так і …: Tom speaks both English and French.",
     [
      "Том говорить як англійською, так і французькою."
     ]
    ],
    [
     "Say in Ukrainian: Success has neither taste nor smell.",
     [
      "Успіх не має ні смаку, ні запаху.",
      "Успіх не має ані смаку, ані запаху."
     ]
    ],
    [
     "Say in Ukrainian: Either Tom is lying or Mary is.",
     [
      "Або Том бреше, або Мері."
     ]
    ],
    [
     "Say with чим …, тим …: The sooner it's over, the better.",
     [
      "Чим швидше це закінчиться, тим краще."
     ]
    ],
    [
     "Say with не тільки (Це …): It is not only economical but also fun.",
     [
      "Це не тільки економно, але й весело.",
      "Це не тільки економно, але і весело.",
      "Це не тільки економно, а й весело."
     ]
    ]
   ],
   "mistake": [
    "Успіх має ні смаку, ні запаху.",
    "Успіх не має ні смаку, ні запаху.",
    "Ні …, ні … does not replace не: the verb must be negated as well."
   ]
  },
  "dialogue": {
   "title": "Нова робота (A new job)",
   "lines": [
    [
     "A",
     "Ви говорите англійською?",
     "Vy hovoryte anhliis’koiu? — Do you speak English?"
    ],
    [
     "B",
     "Так, я говорю як англійською, так і німецькою.",
     "Tak, ya hovoriu yak anhliis’koiu, tak i nimets’koiu. — Yes, I speak both English and German."
    ],
    [
     "A",
     "Ви також викладаєте?",
     "Vy takozh vykladaiete? — Do you also teach?"
    ],
    [
     "B",
     "Так. Я викладаю не лише англійську, але й французьку.",
     "Tak. Ya vykladaiu ne lyshe anhliis’ku, ale y frantsuz’ku. — Yes. I teach not only English but also French."
    ],
    [
     "A",
     "Чому ви пішли з роботи?",
     "Chomu vy pishly z roboty? — Why did you quit your job?"
    ],
    [
     "B",
     "Там не було ні цікавих завдань, ні грошей.",
     "Tam ne bulo ni tsikavykh zavdan’, ni hroshei. — There were neither interesting tasks nor money there."
    ],
    [
     "A",
     "Коли ви можете почати?",
     "Koly vy mozhete pochaty? — When can you start?"
    ],
    [
     "B",
     "Чим швидше, тим краще.",
     "Chym shvydshe, tym krashche. — The sooner, the better."
    ]
   ],
   "qs": [
    {
     "q": "Which two languages does B name first?",
     "a": [
      "English and German"
     ]
    },
    {
     "q": "What two things were missing in the last job?",
     "a": [
      "interesting tasks and money",
      "interesting work and money"
     ]
    },
    {
     "q": "When does B want to start?",
     "a": [
      "as soon as possible",
      "the sooner the better",
      "soon"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Persuade a friend who always drives to take the bus or train instead (100–130 words). Give at least three arguments, admit one disadvantage and end with a strong conclusion.",
   "sub": "A good answer uses at least three different paired connectors, concedes a point with звісно … проте, and keeps the two halves of every pair grammatically parallel.",
   "use": [
    "не тільки",
    "економно",
    "весело"
   ],
   "model": [
    "Друже, ти щодня їздиш на роботу машиною, і я тебе розумію. Проте, на мою думку, їздити автобусом краще. По-перше, це не тільки економно, але й весело: я вже маю там кількох нових друзів. По-друге, в автобусі можна як читати, так і відпочивати, а в машині треба весь час дивитися на дорогу. По-третє, тобі не будуть потрібні ні гроші на бензин, ні місце для машини. Звісно, автобус іноді запізнюється, проте це трапляється рідко. Крім того, чим більше людей їздить автобусом, тим менше машин на дорозі і тим чистіше повітря в місті. Отже, вибір простий: або ти й далі щоранку шукаєш місце для машини, або завтра о восьмій їдеш разом зі мною. Я чекатиму на тебе на зупинці!",
    "Each argument has its own pair (не тільки … але й, як … так і, ні … ні, чим … тим), one weakness is admitted, and або … або makes the conclusion a choice."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Мало не, ледве, навряд чи: fine shades of meaning",
  "goal": "Say precisely that something almost happened, barely happened or will hardly happen.",
  "can": [
   "Say “almost, but not” with мало не and ледве не + past",
   "Say “barely, but yes” with ледве",
   "Express doubt with навряд чи + future"
  ],
  "words": [
   [
    "мало не",
    "almost, nearly (but it did not happen)",
    "adv",
    "malo ne"
   ],
   [
    "ледве",
    "barely, hardly",
    "adv",
    "lédve"
   ],
   [
    "ледве не",
    "very nearly (but it did not happen)",
    "adv",
    "ledve ne"
   ],
   [
    "навряд чи",
    "hardly, unlikely",
    "adv",
    "navriad chy"
   ],
   [
    "загинув",
    "was killed, perished (he)",
    "v",
    "zahynuv"
   ],
   [
    "запізнитися",
    "to be late",
    "v",
    "zapiznytysia"
   ],
   [
    "перемогти",
    "to win, to defeat",
    "v",
    "peremohtý"
   ],
   [
    "пробачити",
    "to forgive",
    "v",
    "probachyty"
   ],
   [
    "встигнути",
    "to have time, to be in time",
    "v",
    "vstýhnuty"
   ],
   [
    "здати",
    "to pass (an exam); to hand in",
    "v",
    "zdáty"
   ],
   [
    "екзамен",
    "exam",
    "n",
    "ekzámen"
   ],
   [
    "забути",
    "to forget",
    "v",
    "zabúty"
   ],
   [
    "парасолька",
    "umbrella",
    "n",
    "parasólʹka"
   ],
   [
    "задоволений",
    "pleased, satisfied",
    "adj",
    "zadovólenyj"
   ],
   [
    "замінити",
    "to replace",
    "v",
    "zaminyty"
   ]
  ],
  "grammar": {
   "title": "Almost, barely, hardly: мало не, ледве (не), навряд чи",
   "summary": "One small не changes the facts: Я ледве здала екзамен (“I barely passed”) but Ви ледве не загинули (“You almost died”).",
   "body": [
    "**Мало не** with a past verb means that something nearly happened but did not: **Я мало не забув купити молоко** (“I almost forgot to buy milk”, so he did remember), **Вона мало не запізнилася до школи.** The **не** belongs to the expression and must not be left out.",
    "**Ледве** alone means that something did happen, with difficulty: **Я ледве встиг на потяг** (“I barely caught the train”, so he caught it). With a verb of ability or understanding it shows how hard something is: **Я ледве можу ходити**, **Я ледве розумів його.**",
    "**Ледве не** is different again. It means the same as мало не: **Він ледве не загинув** (“He narrowly escaped being killed”). So check for не before you decide what happened: **ледве здала** means she passed; **ледве не загинув** means he survived.",
    "**Навряд чи** expresses doubt, often about the future. It already contains the negative idea, so the verb has no не: **Том навряд чи переможе** (“Tom is unlikely to win”). It can open the sentence: **Навряд чи це трапиться у найближчий час** (“That's not likely to happen anytime soon”). On its own it is a sceptical answer, “I doubt it”."
   ],
   "ex": [
    [
     "Я мало не забув купити молоко.",
     "Ya malo ne zabuv kupyty moloko. — I almost forgot to buy milk."
    ],
    [
     "Вона мало не запізнилася до школи.",
     "Vona malo ne zapiznylasia do shkoly. — She was almost late for school."
    ],
    [
     "Я ледве встиг на потяг.",
     "Ya ledve vstyh na potiah. — I barely caught the train."
    ],
    [
     "Я ледве здала екзамен.",
     "Ya ledve zdala ekzamen. — I barely passed the exam."
    ],
    [
     "Він ледве не загинув.",
     "Vin ledve ne zahynuv. — He narrowly escaped being killed."
    ],
    [
     "Том навряд чи переможе.",
     "Tom navriad chy peremozhe. — Tom is unlikely to win."
    ]
   ],
   "drills": [
    [
     "You are a man. Say with мало не: I almost forgot to buy milk.",
     [
      "Я мало не забув купити молоко.",
      "Я мало не забув купити молока."
     ]
    ],
    [
     "You are a woman. Say: I barely passed the exam.",
     [
      "Я ледве здала екзамен.",
      "Я ледве здала іспит."
     ]
    ],
    [
     "You are a man. Say: I barely caught the train.",
     [
      "Я ледве встиг на потяг.",
      "Я ледве встиг на поїзд."
     ]
    ],
    [
     "Say with навряд чи: Tom is unlikely to win.",
     [
      "Том навряд чи переможе.",
      "Навряд чи Том переможе."
     ]
    ],
    [
     "Say with ледве не: He narrowly escaped being killed.",
     [
      "Він ледве не загинув."
     ]
    ],
    [
     "Say with навряд чи: I'm unlikely to be late.",
     [
      "Я навряд чи запізнюся.",
      "Навряд чи я запізнюся."
     ]
    ]
   ],
   "mistake": [
    "Том навряд чи не переможе. (for “Tom is unlikely to win”)",
    "Том навряд чи переможе.",
    "Навряд чи is already negative in meaning. Adding не turns it around: “Tom will hardly fail to win”."
   ]
  },
  "dialogue": {
   "title": "Після екзамену (After the exam)",
   "lines": [
    [
     "A",
     "Як пройшов екзамен?",
     "Yak proishov ekzamen? — How did the exam go?"
    ],
    [
     "B",
     "Я ледве здала. А ти?",
     "Ya ledve zdala. A ty? — I barely passed. And you?"
    ],
    [
     "A",
     "Я теж здав, але мало не запізнився.",
     "Ya tezh zdav, ale malo ne zapiznyvsia. — I passed too, but I was almost late."
    ],
    [
     "B",
     "Чому? Що сталося?",
     "Chomu? Shcho stalosia? — Why? What happened?"
    ],
    [
     "A",
     "Я ледве встиг на потяг. І мало не лишив у ньому парасольку!",
     "Ya ledve vstyh na potiah. I malo ne lyshyv u n’omu parasol’ku! — I barely caught the train. And I almost left my umbrella on it!"
    ],
    [
     "B",
     "А Том? Думаєш, він теж здав?",
     "A Tom? Dumaiesh, vin tezh zdav? — And Tom? Do you think he passed too?"
    ],
    [
     "A",
     "Навряд чи. Учора він цілий день грав у футбол.",
     "Navriad chy. Uchora vin tsilyi den’ hrav u futbol. — I doubt it. Yesterday he played football all day."
    ],
    [
     "B",
     "Його батьки навряд чи будуть задоволені.",
     "Yoho bat’ky navriad chy budut’ zadovoleni. — His parents will hardly be pleased."
    ]
   ],
   "qs": [
    {
     "q": "Did B pass the exam?",
     "a": [
      "yes",
      "yes, barely",
      "barely"
     ]
    },
    {
     "q": "Did A leave his umbrella on the train?",
     "a": [
      "no",
      "no, almost"
     ]
    },
    {
     "q": "Does A think that Tom passed?",
     "a": [
      "no",
      "he doubts it",
      "probably not"
     ]
    }
   ]
  }
 }
]);
